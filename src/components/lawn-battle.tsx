import { useEffect, useRef, useState } from "react";
import { Heart, Pause, Shovel, Sun, Volume2 } from "lucide-react";
import { LocaleSwitch } from "@/components/locale-switch";
import { answerMatches, clozeExplainEn, makeGateQuestion, makeSpell, makeWordCloze, spokenLine, type Question, type Word } from "@/game/curriculum";
import { rateStars } from "@/game/campaign";
import { t, useLocale, getLocale } from "@/game/locale";
import { recordClip } from "@/game/mic";
import { scoreReading } from "@/game/score-speech";
import {
  COLS,
  PLANT_INFO,
  ROWS,
  addFloat,
  addSun,
  collectAt,
  createSim,
  digAt,
  forceWave,
  resetQuiz,
  stepSim,
  tryPlace,
  type BattleSetup,
  type Fx,
  type PlantType,
  type Sim,
} from "@/game/engine";
import { playCue, speak, tone, unlockSound } from "@/game/sound";

const PLANT_LABEL = {
  pea: "plantPea",
  nut: "plantNut",
  frost: "plantFrost",
  twin: "plantTwin",
  burst: "plantBurst",
} as const;

const ORDER = ["pea", "nut", "frost", "twin", "burst"] as const;

const SPRITE: Record<string, string> = {
  sun: "/sprites/sunflower.png",
  pea: "/sprites/pea.png",
  nut: "/sprites/nut.png",
  frost: "/sprites/frost.png",
  twin: "/sprites/twin.png",
  burst: "/sprites/berry.png",
  ink: "/sprites/ink.png",
  dash: "/sprites/dash.png",
  shell: "/sprites/shell.png",
  boss: "/sprites/shell.png",
  drop: "/sprites/sun.png",
};

type Layout = { padL: number; padT: number; cw: number; ch: number; w: number; h: number };

type Voice = {
  token: number;
  kind: "word" | "line";
  target: string;
  gloss: string;
  word: string;
  left: number;
  status: "rec" | "score" | "done" | "err";
  score?: number;
  sun?: number;
  note?: string;
  heard?: string;
};

type Hud = {
  sun: number;
  hearts: number;
  wave: number;
  waveCount: number;
  waiting: boolean;
  prep: number;
  over: Sim["over"];
  kills: number;
  recharge: Record<PlantType, number>;
};

function loadImages() {
  const map = new Map<string, HTMLImageElement>();
  for (const [key, src] of Object.entries(SPRITE)) {
    if (map.has(src) && key !== "boss") {
      const existing = [...map.entries()].find(([, img]) => img.src.endsWith(src.replace("/", "")));
      if (existing) {
        map.set(key, existing[1]);
        continue;
      }
    }
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = src;
    map.set(key, img);
  }
  map.set("boss", map.get("shell")!);
  return map;
}

export function LawnBattle({
  setup,
  gate,
  title,
  pool,
  all,
  records,
  hasNext,
  onAnswer,
  onWin,
  onExit,
}: {
  setup: BattleSetup;
  gate: 1 | 2 | 3 | 4;
  title: string;
  pool: Word[];
  all: Word[];
  records: boolean;
  hasNext: boolean;
  onAnswer: (item: {
    key: string;
    en: string;
    cn: string;
    pos: string;
    unit: number;
    correct: boolean;
    book?: boolean;
  }) => void;
  onWin: (stars: 1 | 2 | 3) => void;
  onExit: () => void;
}) {
  const locale = useLocale();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const simRef = useRef<Sim | null>(null);
  if (!simRef.current) simRef.current = createSim(setup);
  const imagesRef = useRef<Map<string, HTMLImageElement> | null>(null);
  if (!imagesRef.current) imagesRef.current = loadImages();
  const layoutRef = useRef<Layout>({ padL: 52, padT: 8, cw: 40, ch: 40, w: 320, h: 220 });
  const pausedRef = useRef(false);
  const toolRef = useRef<{ plant: PlantType | null; shovel: boolean }>({ plant: "pea", shovel: false });
  const hoverRef = useRef<{ row: number; col: number; x: number; y: number } | null>(null);
  const recentRef = useRef<string[]>([]);
  const wonRef = useRef(false);
  const reduceRef = useRef(false);

  const [tool, setTool] = useState<{ plant: PlantType | null; shovel: boolean }>({ plant: "pea", shovel: false });
  const [hud, setHud] = useState<Hud>(() => snap(simRef.current!));
  const [paused, setPaused] = useState(false);
  const [quiz, setQuiz] = useState<Question | null>(null);
  const [phase, setPhase] = useState<"ask" | "wrong" | "right">("ask");
  const [picked, setPicked] = useState<string | null>(null);
  const [spell, setSpell] = useState("");
  const [left, setLeft] = useState(5);
  const [noteLeft, setNoteLeft] = useState(5);
  const [voice, setVoice] = useState<Voice | null>(null);
  const [run, setRun] = useState({ asked: 0, right: 0, wrongs: [] as { en: string; cn: string; pos: string }[] });
  const [earned, setEarned] = useState<0 | 1 | 2 | 3>(0);
  const closeTimer = useRef<number>(0);
  const settledRef = useRef(false);
  const deadlineRef = useRef(0);
  const noteEndRef = useRef(0);
  const phaseRef = useRef(phase);
  const voiceRef = useRef<Voice | null>(null);
  const quizTickRef = useRef<(now: number) => void>(() => {});
  const runRef = useRef(run);
  const onWinRef = useRef(onWin);
  const spellTurnRef = useRef(true);
  onWinRef.current = onWin;
  phaseRef.current = phase;
  voiceRef.current = voice;

  useEffect(() => {
    toolRef.current = tool;
  }, [tool]);

  useEffect(() => {
    pausedRef.current = paused || quiz !== null || voice !== null;
  }, [paused, quiz, voice]);

  useEffect(() => {
    reduceRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const sim = simRef.current!;
    const images = imagesRef.current!;
    let raf = 0;
    let last = performance.now();
    let acc = 0;
    let frames = 0;
    let lastSnap = "";

    const paint = (now: number) => {
      const raw = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!pausedRef.current && !sim.over) {
        acc += raw;
        let guard = 0;
        while (acc >= 1 / 60 && guard < 4) {
          const result = stepSim(sim, 1 / 60);
          acc -= 1 / 60;
          guard += 1;
          if (result.quiz) openQuiz();
          for (const ev of result.events) handleFx(ev);
        }
      } else {
        acc = 0;
      }
      draw(canvas, sim, images, layoutRef.current, hoverRef.current, toolRef.current, now / 1000, reduceRef.current);
      quizTickRef.current(now);
      frames += 1;
      const key = `${sim.sun}|${sim.hearts}|${sim.wave}|${sim.waiting ? 1 : 0}|${Math.ceil(sim.prep)}|${sim.over ?? ""}`;
      if (key !== lastSnap || frames % 8 === 0) {
        lastSnap = key;
        setHud(snap(sim));
      }
      raf = requestAnimationFrame(paint);
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      layoutRef.current = {
        w: rect.width,
        h: rect.height,
        padL: Math.max(44, rect.width * 0.07),
        padT: 6,
        cw: 1,
        ch: 1,
      };
      const L = layoutRef.current;
      L.cw = (L.w - L.padL - 8) / COLS;
      L.ch = (L.h - L.padT - 8) / ROWS;
    };
    resize();
    const obs = new ResizeObserver(resize);
    obs.observe(canvas);
    raf = requestAnimationFrame(paint);
    return () => {
      cancelAnimationFrame(raf);
      obs.disconnect();
    };
    // openQuiz closes over latest pool via ref set below
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gate]);

  const openQuizRef = useRef<() => void>(() => {});
  openQuizRef.current = () => {
    openQuiz();
  };

  function present(q: Question) {
    const sim = simRef.current;
    if (!sim || sim.over || quizRef.current || voiceRef.current) return;
    pausedRef.current = true;
    settledRef.current = false;
    deadlineRef.current = performance.now() + 5000;
    setLeft(5);
    quizRef.current = q;
    setQuiz(q);
    setPhase("ask");
    setPicked(null);
    setSpell("");
    if (q.kind === "mc" && q.pos !== "语法") speak(q.speak);
  }

  function openQuiz() {
    const sim = simRef.current;
    if (!sim || sim.over || quizRef.current || voiceRef.current) return;
    const q = makeGateQuestion(gate, pool, all, recentRef.current, spellTurnRef.current);
    if (gate === 4) spellTurnRef.current = !spellTurnRef.current;
    if (!q) return;
    recentRef.current = [...recentRef.current, q.wordKey].slice(-12);
    present(q);
  }

  function openSpell() {
    const sim = simRef.current;
    if (!sim || sim.over || quizRef.current || voiceRef.current) return;
    const q = makeSpell(pool, recentRef.current);
    if (!q) return;
    recentRef.current = [...recentRef.current, q.wordKey].slice(-12);
    present(q);
  }

  function openCloze() {
    const sim = simRef.current;
    if (!sim || sim.over || quizRef.current || voiceRef.current) return;
    const q = makeWordCloze(pool, all, recentRef.current);
    if (!q) return;
    recentRef.current = [...recentRef.current, q.wordKey].slice(-12);
    present(q);
  }

  function beginVoice(kind: "word" | "line") {
    const sim = simRef.current;
    if (!sim || sim.over || quizRef.current || voiceRef.current) return;
    const news = pool.filter((word) => !word.review);
    const src = news.length ? news : pool;
    if (!src.length) return;
    const word = src[Math.floor(Math.random() * src.length)]!;
    const target = kind === "word" ? word.en : spokenLine(word.en, word.pos).full;
    const next: Voice = {
      token: performance.now(),
      kind,
      target,
      gloss: `${word.cn}`,
      word: word.en,
      left: 5,
      status: "rec",
    };
    voiceRef.current = next;
    pausedRef.current = true;
    setVoice(next);
  }

  const quizRef = useRef<Question | null>(null);
  useEffect(() => {
    quizRef.current = quiz;
  }, [quiz]);

  function handleFx(ev: Fx) {
    if (ev === "win") {
      playCue("win");
      if (!wonRef.current) {
        wonRef.current = true;
        const tally = runRef.current;
        const live = simRef.current;
        const stars = rateStars(live?.hearts ?? 5, tally.right, tally.asked);
        setEarned(stars);
        onWinRef.current(stars);
      }
    } else if (ev === "lose") playCue("lose");
    else if (ev === "boom") playCue("boom");
    else if (ev === "mower") playCue("mower");
    else if (ev === "leak") tone(180, 0.12, "triangle", 0.04);
  }

  // Rebind openQuiz used by rAF. The effect captured the first openQuiz,
  // so the loop calls openQuizRef via a stable wrapper installed once.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const prev = canvas.dataset.bound;
    if (prev === "1") return;
    canvas.dataset.bound = "1";
  }, []);

  function finishQuiz(correct: boolean, q: Question) {
    if (settledRef.current) return;
    settledRef.current = true;
    onAnswer({
      key: q.wordKey,
      en: q.en,
      cn: q.pos === "语法" ? q.explain : q.cn,
      pos: q.pos,
      unit: q.unit,
      correct,
      book: q.pos !== "语法",
    });
    const prev = runRef.current;
    const next = {
      asked: prev.asked + 1,
      right: prev.right + (correct ? 1 : 0),
      wrongs: correct
        ? prev.wrongs
        : [...prev.wrongs, { en: q.en, cn: q.pos === "语法" ? q.explain : q.cn, pos: q.pos }].slice(-8),
    };
    runRef.current = next;
    setRun(next);
    const sim = simRef.current;
    if (!sim) return;
    if (correct) {
      addSun(sim, q.reward, 1, 0.2);
      playCue("ok");
      setPhase("right");
      window.clearTimeout(closeTimer.current);
      closeTimer.current = window.setTimeout(() => closeQuiz(), 700);
    } else {
      playCue("bad");
      speak(q.speak);
      noteEndRef.current = performance.now() + 5000;
      setNoteLeft(5);
      setPhase("wrong");
    }
  }

  function closeQuiz() {
    const sim = simRef.current;
    if (sim) resetQuiz(sim);
    quizRef.current = null;
    setQuiz(null);
    setPhase("ask");
    if (!paused && !voiceRef.current) pausedRef.current = false;
  }

  quizTickRef.current = (now: number) => {
    const q = quizRef.current;
    if (!q) return;
    if (phaseRef.current === "ask") {
      const remain = Math.max(0, (deadlineRef.current - now) / 1000);
      setLeft((prev) => (Math.abs(prev - remain) >= 0.2 ? remain : prev));
      if (remain <= 0 && !settledRef.current) finishQuiz(false, q);
      return;
    }
    if (phaseRef.current === "wrong" && noteEndRef.current) {
      const remain = Math.max(0, (noteEndRef.current - now) / 1000);
      setNoteLeft((prev) => (Math.abs(prev - remain) >= 0.2 ? remain : prev));
      if (remain <= 0) closeQuiz();
    }
  };

  useEffect(() => {
    if (!quiz || phase !== "ask") return;
    const id = window.setInterval(() => {
      const remain = Math.max(0, (deadlineRef.current - performance.now()) / 1000);
      setLeft(remain);
      const q = quizRef.current;
      if (remain <= 0 && phaseRef.current === "ask" && q && !settledRef.current) finishQuiz(false, q);
    }, 100);
    return () => window.clearInterval(id);
  }, [quiz, phase]);

  useEffect(() => {
    if (!quiz || phase !== "wrong") return;
    const end = performance.now() + 5000;
    setNoteLeft(5);
    const id = window.setInterval(() => {
      const remain = Math.max(0, (end - performance.now()) / 1000);
      setNoteLeft(remain);
      if (remain <= 0) closeQuiz();
    }, 100);
    return () => window.clearInterval(id);
  }, [quiz, phase]);

  useEffect(() => {
    if (!voice || voice.status !== "rec") return;
    const token = voice.token;
    const target = voice.target;
    const word = voice.word;
    const started = performance.now();
    const clip = recordClip(5000);
    const tick = window.setInterval(() => {
      const remain = Math.max(0, 5 - (performance.now() - started) / 1000);
      setVoice((current) => (current && current.token === token && current.status === "rec" ? { ...current, left: remain } : current));
    }, 100);
    let cancel = false;
    void clip.promise.then(async (result) => {
      if (cancel || voiceRef.current?.token !== token) return;
      window.clearInterval(tick);
      if ("error" in result) {
        const note = result.error === "empty" ? t("quiet") : t("micNeed");
        setVoice((current) => (current && current.token === token ? { ...current, status: "err", note, left: 0 } : current));
        return;
      }
      setVoice((current) => (current && current.token === token ? { ...current, status: "score", left: 0 } : current));
      try {
        const scored = await scoreReading({
          data: { audioBase64: result.base64, mime: result.mime, target, keyterm: word, locale: getLocale() },
        });
        if (cancel || voiceRef.current?.token !== token) return;
        if (!scored.ok) {
          setVoice((current) => (current && current.token === token ? { ...current, status: "err", note: t("aiDown") } : current));
          return;
        }
        const sim = simRef.current;
        if (sim && scored.sun > 0) {
          addSun(sim, scored.sun, 1, 0.2);
          playCue("ok");
          setHud(snap(sim));
        } else playCue("bad");
        setVoice((current) =>
          current && current.token === token
            ? { ...current, status: "done", score: scored.score, sun: scored.sun, heard: scored.heard, note: scored.note }
            : current,
        );
      } catch {
        if (!cancel) setVoice((current) => (current && current.token === token ? { ...current, status: "err", note: t("aiDown") } : current));
      }
    });
    return () => {
      cancel = true;
      clip.stop();
      window.clearInterval(tick);
    };
  }, [voice?.token]);

  useEffect(() => {
    if (!voice || (voice.status !== "done" && voice.status !== "err")) return;
    const token = voice.token;
    const id = window.setTimeout(() => {
      if (voiceRef.current?.token !== token) return;
      voiceRef.current = null;
      setVoice(null);
      if (!paused && !quizRef.current) pausedRef.current = false;
    }, 2200);
    return () => window.clearTimeout(id);
  }, [voice?.token, voice?.status, paused]);

  function choose(id: string) {
    if (!quiz || quiz.kind !== "mc" || phase !== "ask") return;
    setPicked(id);
    finishQuiz(id === quiz.answerId, quiz);
  }

  function submitSpell() {
    if (!quiz || quiz.kind !== "spell" || phase !== "ask") return;
    finishQuiz(answerMatches(spell, quiz.answer, quiz.also), quiz);
  }

  function onPointer(kind: "down" | "move", clientX: number, clientY: number) {
    const canvas = canvasRef.current;
    const sim = simRef.current;
    if (!canvas || !sim || quiz || voice || paused || sim.over) return;
    const rect = canvas.getBoundingClientRect();
    const px = clientX - rect.left;
    const py = clientY - rect.top;
    const L = layoutRef.current;
    const x = (px - L.padL) / L.cw;
    const y = (py - L.padT) / L.ch;
    const col = Math.floor(x);
    const row = Math.floor(y);
    hoverRef.current = { row, col, x, y };
    if (kind !== "down") return;
    unlockSound();
    if (collectAt(sim, x, y) > 0) {
      playCue("sun");
      setHud(snap(sim));
      return;
    }
    if (row < 0 || col < 0 || row >= ROWS || col >= COLS) return;
    if (toolRef.current.shovel) {
      if (digAt(sim, row, col)) tone(240, 0.06, "triangle", 0.03);
      return;
    }
    const plant = toolRef.current.plant;
    if (!plant) return;
    const result = tryPlace(sim, plant, row, col);
    if (result === "ok") {
      playCue("plant");
      setHud(snap(sim));
    } else if (result === "sun") addFloat(sim, col + 0.5, row + 0.3, t("floatSun"), "#c94b46");
    else if (result === "cooldown") addFloat(sim, col + 0.5, row + 0.3, t("floatCool"), "#8a5a10");
    else if (result === "occupied") addFloat(sim, col + 0.5, row + 0.3, t("floatTaken"), "#243028");
    else if (result === "locked") addFloat(sim, col + 0.5, row + 0.3, t("floatLocked", { n: PLANT_INFO[plant].unlock }), "#243028");
  }

  const rewardLabel = gate === 4 ? "+30–40" : gate === 3 ? "+40" : "+25";
  const note =
    quiz && quiz.pos === "语法" && locale === "en" ? (clozeExplainEn(quiz.prompt) ?? quiz.explain) : quiz?.explain;
  const quizSub = !quiz
    ? ""
    : quiz.wordKey.startsWith("cloze|")
      ? `${t("clozeSub")} · Unit ${quiz.unit}`
      : quiz.pos === "语法"
        ? `Unit ${quiz.unit} · ${t("grammar")}`
        : quiz.kind === "spell"
          ? `${quiz.pos} · Unit ${quiz.unit} · ${t("typeEn")}`
          : quiz.sub;

  return (
    <div className="fixed inset-0 z-10 flex flex-col bg-meadow-deep text-cream" onPointerDown={unlockSound}>
      <header className="flex items-center gap-2 px-3 pt-3 pb-2">
        <div className="flex items-center gap-1 rounded-full bg-cream px-3 py-1 text-ink">
          <Sun className="size-4 text-gold-deep" aria-hidden />
          <span className="min-w-8 font-display text-lg font-bold">{hud.sun}</span>
        </div>
        <div className="flex items-center gap-1" aria-label={t("hearts", { n: hud.hearts })}>
          {Array.from({ length: 5 }, (_, i) => (
            <Heart
              key={i}
              className={`size-4 ${i < hud.hearts ? "fill-berry text-berry" : "text-cream/30"}`}
              aria-hidden
            />
          ))}
        </div>
        <div className="ml-auto text-right text-sm">
          <div className="font-display text-base font-bold">{title}</div>
          <div className="text-cream/80">
            {hud.wave === 0 ? t("prep") : t("wave", { n: hud.wave, total: hud.waveCount })}
            {hud.waiting && hud.wave > 0 ? ` · ${t("secs", { n: Math.ceil(hud.prep) })}` : ""}
          </div>
        </div>
        <button
          type="button"
          className="ml-1 grid size-11 place-items-center rounded-full bg-cream text-ink"
          onClick={() => {
            setPaused(true);
            pausedRef.current = true;
          }}
          aria-label={t("pause")}
        >
          <Pause className="size-5" />
        </button>
        <LocaleSwitch />
      </header>

      <div className="relative min-h-0 flex-1 px-2">
        <canvas
          ref={canvasRef}
          className="h-full w-full touch-none rounded-2xl bg-leaf"
          onPointerDown={(e) => onPointer("down", e.clientX, e.clientY)}
          onPointerMove={(e) => onPointer("move", e.clientX, e.clientY)}
          onPointerLeave={() => {
            hoverRef.current = null;
          }}
          onContextMenu={(e) => e.preventDefault()}
        />
        {hud.waiting && !quiz && !paused && !hud.over && (
          <button
            type="button"
            className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-gold px-4 py-2 text-sm font-bold text-ink"
            onClick={() => {
              const sim = simRef.current;
              if (!sim) return;
              if (forceWave(sim)) {
                playCue("sun");
                setHud(snap(sim));
              }
            }}
          >
            {hud.wave === 0 ? t("startWave") : t("rushWave")}
          </button>
        )}
      </div>

      <div className="flex items-stretch gap-2 px-2 pt-2">
        <button
          type="button"
          className={`grid w-14 shrink-0 place-items-center rounded-2xl border ${tool.shovel ? "border-gold bg-gold text-ink" : "border-cream/20 bg-cream/10 text-cream"}`}
          onClick={() => setTool({ plant: null, shovel: true })}
          aria-label={t("shovel")}
          aria-pressed={tool.shovel}
        >
          <Shovel className="size-5" />
        </button>
        <div className="flex min-w-0 flex-1 gap-2 overflow-x-auto pb-1">
          {ORDER.map((type, index) => {
            const info = PLANT_INFO[type];
            const locked = setup.plantUnit < info.unlock;
            const left = hud.recharge[type];
            const poor = hud.sun < info.cost;
            const on = tool.plant === type && !tool.shovel;
            return (
              <button
                key={type}
                type="button"
                disabled={locked}
                aria-pressed={on}
                onClick={() => setTool({ plant: type, shovel: false })}
                className={`relative h-[4.6rem] w-[4.6rem] shrink-0 overflow-hidden rounded-2xl border text-left ${on ? "border-gold bg-cream text-ink" : "border-cream/15 bg-cream/10 text-cream"} ${locked || poor ? "opacity-60" : ""}`}
              >
                <img src={SPRITE[type]} alt="" className="absolute right-0.5 bottom-4 size-10 object-contain" />
                <span className="absolute top-1 left-1.5 text-[10px] opacity-70">{index + 1}</span>
                <span className="absolute bottom-5 left-1.5 text-xs font-bold">{t(PLANT_LABEL[type])}</span>
                <span className={`absolute bottom-1 left-1.5 text-[10px] font-bold ${on ? "text-gold-deep" : "text-gold"}`}>{info.cost}</span>
                {left > 0 && (
                  <span
                    className="absolute inset-x-0 bottom-0 bg-ink/55"
                    style={{ height: `${Math.min(100, (left / info.recharge) * 100)}%` }}
                  />
                )}
                {locked && <span className="absolute inset-0 grid place-items-center bg-ink/55 text-xs">{t("locked")}</span>}
              </button>
            );
          })}
        </div>
        <button
          type="button"
          className="w-16 shrink-0 rounded-2xl bg-gold px-1 text-sm font-bold text-ink"
          onClick={() => {
            unlockSound();
            openQuiz();
          }}
        >
          {t("answer")}
          <span className="block text-xs font-semibold">{rewardLabel}</span>
        </button>
      </div>
      <p className="px-3 pt-1 text-center text-xs text-cream/75">{t("hint")}</p>
      <div className="grid grid-cols-2 gap-2 px-2 pt-2 pb-3 sm:grid-cols-4">
        <button
          type="button"
          className="min-h-11 rounded-2xl bg-gold text-sm font-bold text-ink"
          onClick={() => {
            unlockSound();
            openSpell();
          }}
        >
          {t("spellBtn")}
          <span className="block text-[10px] font-semibold">+40</span>
        </button>
        <button
          type="button"
          className="min-h-11 rounded-2xl bg-cream/15 text-sm font-bold text-cream"
          onClick={() => {
            unlockSound();
            beginVoice("word");
          }}
        >
          {t("readWord")}
        </button>
        <button
          type="button"
          className="min-h-11 rounded-2xl bg-cream/15 text-sm font-bold text-cream"
          onClick={() => {
            unlockSound();
            beginVoice("line");
          }}
        >
          {t("readLine")}
        </button>
        <button
          type="button"
          className="min-h-11 rounded-2xl bg-gold text-sm font-bold text-ink"
          onClick={() => {
            unlockSound();
            openCloze();
          }}
        >
          {t("clozeBtn")}
        </button>
      </div>

      {quiz && (
        <div className="absolute inset-0 z-20 flex items-end justify-center bg-ink/55 p-3 sm:items-center">
          <div className="w-full max-w-lg rounded-3xl bg-cream p-4 text-ink shadow-xl">
            <div className="mb-2 flex items-center justify-between gap-2">
              <p className="text-sm text-muted">{quizSub}</p>
              <button
                type="button"
                className="inline-flex min-h-11 items-center gap-1 rounded-full bg-leaf px-3 text-sm font-bold text-meadow"
                onClick={() => speak(quiz.speak)}
              >
                <Volume2 className="size-4" />
                {t("listen")}
              </button>
            </div>
            <p className="font-display text-3xl leading-tight font-bold text-balance">{quiz.prompt}</p>
            {phase === "ask" && (
              <div className="mt-3">
                <div className="h-1.5 overflow-hidden rounded-full bg-line">
                  <div className="h-full rounded-full bg-gold" style={{ width: `${Math.max(0, (left / 5) * 100)}%` }} />
                </div>
                <p className="mt-1 text-xs font-bold text-muted">{t("answerLimit", { n: Math.ceil(left) })}</p>
              </div>
            )}
            {quiz.kind === "mc" ? (
              <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {quiz.choices.map((c) => {
                  const show = phase !== "ask";
                  const isAnswer = c.id === quiz.answerId;
                  const isPicked = c.id === picked;
                  let toneClass = "border-line bg-cream-2";
                  if (show && isAnswer) toneClass = "border-meadow bg-leaf";
                  else if (show && isPicked) toneClass = "border-berry bg-berry/10";
                  return (
                    <button
                      key={c.id}
                      type="button"
                      disabled={phase !== "ask"}
                      onClick={() => choose(c.id)}
                      className={`min-h-14 rounded-2xl border px-3 py-2 text-left text-base font-bold ${toneClass}`}
                    >
                      {c.label}
                    </button>
                  );
                })}
              </div>
            ) : (
              <form
                className="mt-4 flex gap-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  submitSpell();
                }}
              >
                <input
                  autoFocus
                  value={spell}
                  disabled={phase !== "ask"}
                  onChange={(e) => setSpell(e.target.value)}
                  placeholder={t("placeholder")}
                  className="min-h-12 flex-1 rounded-2xl border border-line bg-cream-2 px-3 text-lg outline-none focus:border-meadow"
                  autoCapitalize="off"
                  autoCorrect="off"
                  spellCheck={false}
                />
                <button type="submit" disabled={phase !== "ask"} className="min-h-12 rounded-2xl bg-meadow px-4 font-bold text-cream">
                  {t("confirm")}
                </button>
              </form>
            )}
            {phase === "wrong" && (
              <div className="mt-3 rounded-2xl bg-berry/10 p-3">
                <p className="font-bold text-berry">{t("noSun")}</p>
                <p className="mt-1 text-base">{note}</p>
                <p className="mt-2 text-sm text-muted">{t("remember")}</p>
                <button type="button" className="mt-3 min-h-11 w-full rounded-full bg-ink font-bold text-cream" onClick={closeQuiz}>
                  {t("gotIt")} · {t("autoClose", { n: Math.ceil(noteLeft) })}
                </button>
              </div>
            )}
            {phase === "right" && <p className="mt-3 font-bold text-meadow">{t("right", { n: quiz.reward })}</p>}
          </div>
        </div>
      )}

      {voice && (
        <div className="absolute inset-0 z-20 flex items-end justify-center bg-ink/55 p-3 sm:items-center">
          <div className="w-full max-w-lg rounded-3xl bg-cream p-4 text-ink shadow-xl">
            <p className="text-sm text-muted">{voice.kind === "word" ? t("readWord") : t("readLine")}</p>
            <p className="mt-1 font-display text-3xl leading-tight font-bold text-balance">{voice.target}</p>
            <p className="mt-1 text-sm text-muted">{voice.gloss}</p>
            {voice.status === "rec" && (
              <div className="mt-3">
                <div className="h-1.5 overflow-hidden rounded-full bg-line">
                  <div className="h-full rounded-full bg-berry" style={{ width: `${Math.max(0, (voice.left / 5) * 100)}%` }} />
                </div>
                <p className="mt-1 text-sm font-bold text-berry">{t("rec")} · {Math.ceil(voice.left)}s</p>
                <p className="mt-2 text-xs text-muted">{t("ladder")}</p>
              </div>
            )}
            {voice.status === "score" && <p className="mt-3 font-bold text-meadow">{t("scoring")}</p>}
            {voice.status === "done" && (
              <div className="mt-3">
                <p className="font-bold text-meadow">
                  {(voice.sun ?? 0) > 0
                    ? t("scoreLine", { score: voice.score ?? 0, sun: voice.sun ?? 0 })
                    : t("noSunVoice", { score: voice.score ?? 0 })}
                </p>
                {voice.heard ? <p className="mt-1 text-sm text-muted">{t("heard", { text: voice.heard })}</p> : null}
                {voice.note ? <p className="mt-1 text-sm">{voice.note}</p> : null}
              </div>
            )}
            {voice.status === "err" && <p className="mt-3 font-bold text-berry">{voice.note}</p>}
          </div>
        </div>
      )}

      {paused && !hud.over && (
        <div className="absolute inset-0 z-30 grid place-items-center bg-ink/60 p-4">
          <div className="w-full max-w-sm rounded-3xl bg-cream p-5 text-ink">
            <h2 className="font-display text-3xl font-bold">{t("pauseTitle")}</h2>
            <ul className="mt-3 space-y-1 text-sm text-muted">
              <li>{t("tip1")}</li>
              <li>{t("tip2")}</li>
              <li>{t("tip3")}</li>
            </ul>
            <button
              type="button"
              className="mt-4 min-h-11 w-full rounded-full bg-meadow font-bold text-cream"
              onClick={() => {
                setPaused(false);
                pausedRef.current = quizRef.current !== null;
              }}
            >
              {t("resume")}
            </button>
            <button type="button" className="mt-2 min-h-11 w-full rounded-full text-muted" onClick={onExit}>
              {t("home")}
            </button>
          </div>
        </div>
      )}

      {hud.over && (
        <div className="absolute inset-0 z-30 grid place-items-center bg-ink/60 p-4">
          <div className="w-full max-w-sm rounded-3xl bg-cream p-5 text-ink">
            <h2 className="font-display text-3xl font-bold">{hud.over === "win" ? t("win") : t("lose")}</h2>
            <p className="mt-2 text-muted">
              {t("runLine", {
                right: run.right,
                asked: run.asked || 0,
                pct: run.asked ? ` (${Math.round((run.right / run.asked) * 100)}%)` : "",
                kills: hud.kills,
              })}
            </p>
            {hud.over === "win" && records && earned > 0 && (
              <p className="mt-2 font-display text-2xl tracking-widest text-gold-deep">
                {"★".repeat(earned)}
                {"☆".repeat(3 - earned)}
                <span className="ml-2 font-sans text-base font-bold tracking-normal text-ink">{t("thisStars", { n: earned })}</span>
              </p>
            )}
            {hud.over === "win" && records && hasNext && <p className="mt-2 text-meadow">{t("nextOpen")}</p>}
            {hud.over === "win" && records && !hasNext && <p className="mt-2 text-meadow">{t("campaignDone")}</p>}
            {hud.over === "win" && !records && <p className="mt-2 text-meadow">{t("practiceDone")}</p>}
            {hud.over === "lose" && <p className="mt-2">{t("tryAgain")}</p>}
            {run.wrongs.length > 0 && (
              <div className="mt-3 max-h-40 overflow-y-auto rounded-2xl bg-cream-2 p-3 text-sm">
                <p className="mb-1 font-bold text-berry">{t("weak")}</p>
                <ul className="space-y-1">
                  {run.wrongs.map((w, i) => (
                    <li key={i} className="flex justify-between gap-2">
                      <span className="font-bold">{w.en}</span>
                      <span className="text-muted">{w.cn}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <button type="button" className="mt-4 min-h-11 w-full rounded-full bg-gold font-bold text-ink" onClick={onExit}>
              {t("home")}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function snap(sim: Sim): Hud {
  return {
    sun: sim.sun,
    hearts: sim.hearts,
    wave: sim.wave,
    waveCount: sim.waveCount,
    waiting: sim.waiting,
    prep: sim.prep,
    over: sim.over,
    kills: sim.kills,
    recharge: { ...sim.recharge },
  };
}

function draw(
  canvas: HTMLCanvasElement,
  sim: Sim,
  images: Map<string, HTMLImageElement>,
  L: Layout,
  hover: { row: number; col: number; x: number; y: number } | null,
  tool: { plant: PlantType | null; shovel: boolean },
  time: number,
  reduce: boolean,
) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const dpr = canvas.width / Math.max(1, L.w);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, L.w, L.h);
  const mag = reduce ? 0 : sim.shake * 7;
  ctx.save();
  ctx.translate(Math.sin(time * 42) * mag, Math.cos(time * 36) * mag);

  ctx.fillStyle = "#6b4428";
  ctx.fillRect(0, 0, L.padL, L.h);
  for (let r = 0; r < ROWS; r++) {
    const y = L.padT + r * L.ch;
    ctx.fillStyle = r % 2 === 0 ? "#6db85a" : "#5aa64c";
    ctx.fillRect(L.padL, y, L.cw * COLS, L.ch);
    ctx.fillStyle = "rgba(20,61,40,0.08)";
    for (let c = 0; c < COLS; c++) {
      if ((c + r) % 2 === 0) ctx.fillRect(L.padL + c * L.cw, y, L.cw, L.ch);
    }
    ctx.strokeStyle = "rgba(20,61,40,0.18)";
    ctx.beginPath();
    ctx.moveTo(L.padL, y + L.ch - 0.5);
    ctx.lineTo(L.padL + L.cw * COLS, y + L.ch - 0.5);
    ctx.stroke();
    const m = sim.mowers[r]!;
    if (m.state !== "gone") {
      const mx = m.state === "ready" ? L.padL * 0.55 : L.padL + m.x * L.cw;
      drawMower(ctx, mx, y + L.ch * 0.78, L.ch);
    }
  }

  if (hover && tool.plant && hover.col >= 0 && hover.col < COLS && hover.row >= 0 && hover.row < ROWS) {
    const info = PLANT_INFO[tool.plant];
    if (tool.plant === "pea" || tool.plant === "frost" || tool.plant === "twin") {
      ctx.fillStyle = "rgba(255,250,241,0.28)";
      ctx.fillRect(L.padL + hover.col * L.cw, L.padT + hover.row * L.ch, (COLS - hover.col) * L.cw, L.ch);
    }
    if (tool.plant === "burst") {
      ctx.fillStyle = "rgba(201,75,70,0.2)";
      ctx.beginPath();
      ctx.arc(L.padL + (hover.col + 0.5) * L.cw, L.padT + (hover.row + 0.5) * L.ch, 1.55 * Math.min(L.cw, L.ch), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = sim.sun >= info.cost ? "#e2a322" : "#c94b46";
    ctx.lineWidth = 2;
    ctx.strokeRect(L.padL + hover.col * L.cw + 2, L.padT + hover.row * L.ch + 2, L.cw - 4, L.ch - 4);
  }

  const img = (name: string) => images.get(name);

  for (let r = 0; r < ROWS; r++) {
    for (const p of sim.plants) {
      if (p.row !== r) continue;
      const bob = reduce ? 0 : Math.sin(time * 3 + p.id) * 2;
      const cx = L.padL + (p.col + 0.5) * L.cw;
      const foot = L.padT + (p.row + 1) * L.ch - 4 + bob;
      blit(ctx, img(p.type), cx, foot, L.cw * 0.86, L.ch * 0.92);
      if (p.hp < p.maxHp) bar(ctx, cx, foot - L.ch * 0.92, L.cw * 0.55, p.hp / p.maxHp);
    }
    for (const e of sim.enemies) {
      if (e.row !== r) continue;
      const bob = reduce ? 0 : Math.sin(time * 6 + e.id) * 2;
      const w = e.type === "boss" ? L.cw * 1.15 : e.type === "dash" ? L.cw * 0.95 : L.cw * 0.82;
      const h = e.type === "boss" ? L.ch * 1.12 : L.ch * 0.88;
      const cx = L.padL + (e.x + 0.38) * L.cw;
      const foot = L.padT + (e.row + 1) * L.ch - 2 + bob;
      blit(ctx, img(e.type), cx, foot, w, h, e.flash > 0 ? 0.65 : 1);
      if (e.slow > 0) {
        ctx.fillStyle = "rgba(180,220,240,0.35)";
        ctx.fillRect(cx - w / 2, foot - h, w, h);
      }
      if (e.hp < e.maxHp) bar(ctx, cx, foot - h - 4, w * 0.7, e.hp / e.maxHp);
    }
    for (const pr of sim.projs) {
      if (pr.row !== r) continue;
      const cx = L.padL + pr.x * L.cw;
      const cy = L.padT + (pr.row + 0.48) * L.ch;
      ctx.fillStyle = pr.color === "frost" ? "#d7f3ff" : "#6eaf3e";
      ctx.beginPath();
      ctx.arc(cx, cy, Math.max(5, L.ch * 0.08), 0, Math.PI * 2);
      ctx.fill();
    }
  }

  for (const d of sim.drops) {
    const bob = reduce ? 0 : Math.sin(time * 4 + d.id) * 3;
    blit(ctx, img("drop"), L.padL + d.x * L.cw, L.padT + d.y * L.ch + L.ch * 0.35 + bob, L.cw * 0.42, L.cw * 0.42);
  }
  for (const s of sim.sparks) {
    ctx.globalAlpha = Math.max(0, s.life * 2);
    ctx.fillStyle = s.color;
    ctx.fillRect(L.padL + s.x * L.cw, L.padT + s.y * L.ch, 4, 4);
    ctx.globalAlpha = 1;
  }
  ctx.font = "700 14px Fraunces, Noto Sans SC, sans-serif";
  ctx.textAlign = "center";
  for (const f of sim.floats) {
    ctx.globalAlpha = Math.max(0, f.life / f.max);
    ctx.fillStyle = f.color;
    const y = L.padT + f.y * L.ch - (1 - f.life / f.max) * 16;
    ctx.fillText(f.text, L.padL + f.x * L.cw, y);
    ctx.globalAlpha = 1;
  }

  if (hover && tool.plant && hover.col >= 0 && hover.col < COLS && hover.row >= 0 && hover.row < ROWS) {
    const cx = L.padL + (hover.col + 0.5) * L.cw;
    const foot = L.padT + (hover.row + 1) * L.ch - 4;
    blit(ctx, img(tool.plant), cx, foot, L.cw * 0.86, L.ch * 0.92, 0.55);
  }

  ctx.restore();
}

function blit(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement | undefined,
  cx: number,
  foot: number,
  w: number,
  h: number,
  alpha = 1,
) {
  ctx.save();
  ctx.globalAlpha = alpha;
  if (img && img.complete && img.naturalWidth) {
    ctx.drawImage(img, cx - w / 2, foot - h, w, h);
  } else {
    ctx.fillStyle = "#1f6b45";
    ctx.beginPath();
    ctx.arc(cx, foot - h * 0.45, Math.min(w, h) * 0.22, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function bar(ctx: CanvasRenderingContext2D, cx: number, y: number, w: number, ratio: number) {
  ctx.fillStyle = "rgba(20,30,24,0.45)";
  ctx.fillRect(cx - w / 2, y, w, 4);
  ctx.fillStyle = ratio > 0.35 ? "#e7f5ea" : "#e2a322";
  ctx.fillRect(cx - w / 2, y, w * Math.max(0, ratio), 4);
}

function drawMower(ctx: CanvasRenderingContext2D, x: number, y: number, ch: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = "#d98a45";
  ctx.fillRect(-14, -ch * 0.28, 30, ch * 0.2);
  ctx.fillStyle = "#243028";
  ctx.beginPath();
  ctx.arc(-6, -ch * 0.08, 5, 0, Math.PI * 2);
  ctx.arc(12, -ch * 0.08, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#e7f5ea";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(6, -ch * 0.28);
  ctx.lineTo(-4, -ch * 0.55);
  ctx.stroke();
  ctx.restore();
}
