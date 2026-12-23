import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { BookOpen, Lock } from "lucide-react";
import { LawnBattle } from "@/components/lawn-battle";
import { LocaleSwitch } from "@/components/locale-switch";
import {
  distractorsFor,
  gateAskKey,
  gateKey,
  GATES,
  hasNextLevel,
  isPlayable,
  LEVELS,
  newWords,
  practiceSetup,
  setupFor,
  unlockedUnit,
  wordsForLevel,
  type Gate,
} from "@/game/campaign";
import { UNITS, WORDS, type Word } from "@/game/curriculum";
import { t, useLocale } from "@/game/locale";
import { applyAnswer, loadSave, persistSave, type Save } from "@/game/save";
import { speak, unlockSound } from "@/game/sound";

export const Route = createFileRoute("/")({ component: Home });

type Battle =
  | { kind: "level"; unit: number; gate: Gate }
  | { kind: "practice"; pool: Word[] };

function Home() {
  const locale = useLocale();
  const [save, setSave] = useState<Save | null>(null);
  const [ready, setReady] = useState(false);
  const [screen, setScreen] = useState<"home" | "review">("home");
  const [battle, setBattle] = useState<Battle | null>(null);
  const [flip, setFlip] = useState<string | null>(null);

  useEffect(() => {
    setSave(loadSave());
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready && save) persistSave(save);
  }, [save, ready]);

  const data = save ?? {
    v: 2 as const,
    stars: {},
    wrong: {},
    wins: 0,
    answered: 0,
    correct: 0,
    today: { date: "", answered: 0, correct: 0 },
  };

  const wrongList = Object.entries(data.wrong).sort((a, b) => b[1].miss - a[1].miss || a[1].unit - b[1].unit);
  const practicePool = practiceWords(wrongList);
  const cleared = LEVELS.filter((level) => (data.stars[level.key] ?? 0) >= 1).length;

  if (battle && save) {
    const level = battle.kind === "level";
    const unit = level ? battle.unit : unlockedUnit(save.stars);
    const gate: Gate = level ? battle.gate : 2;
    const pool = level ? wordsForLevel(battle.unit, battle.gate) : battle.pool;
    const all = level ? distractorsFor(battle.unit) : WORDS.filter((word) => !word.review);
    const title = level ? `Unit ${battle.unit} · ${t(gateKey(battle.gate))}` : t("reviewBattle");
    return (
      <LawnBattle
        key={level ? `${battle.unit}-${battle.gate}` : "practice"}
        setup={level ? setupFor(battle.unit, battle.gate) : practiceSetup(unit)}
        gate={gate}
        title={title}
        pool={pool}
        all={all.length >= 4 ? all : WORDS.filter((word) => !word.review)}
        records={level}
        hasNext={level ? hasNextLevel(battle.unit, battle.gate) : false}
        onAnswer={(item) => setSave((prev) => (prev ? applyAnswer(prev, item) : prev))}
        onWin={(stars) =>
          setSave((prev) => {
            if (!prev) return prev;
            if (battle.kind !== "level") return { ...prev, wins: prev.wins + 1 };
            const key = `${battle.unit}-${battle.gate}`;
            const best = Math.max(prev.stars[key] ?? 0, stars) as 1 | 2 | 3;
            return { ...prev, wins: prev.wins + 1, stars: { ...prev.stars, [key]: best } };
          })
        }
        onExit={() => setBattle(null)}
      />
    );
  }

  const todayLine = data.today.answered
    ? t("todayScore", { score: `${data.today.correct}/${data.today.answered}` })
    : t("todayNone");

  return (
    <main className="min-h-dvh bg-meadow-deep text-ink">
      <header className="px-5 pt-7 pb-5 text-cream">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-bold tracking-wide text-gold">{t("book")}</p>
          <LocaleSwitch />
        </div>
        <h1 className="mt-1 font-display text-5xl font-bold text-cream">{t("appTitle")}</h1>
        <p className="mt-1 text-sm font-medium tracking-wide text-gold/90">Rose · Arrow · Bamboo Acre</p>
        <p className="mt-2 max-w-xl text-base text-leaf">{t("tagline")}</p>
        <p className="mt-3 text-sm text-cream/75">
          {todayLine}
          {data.answered > 0 ? ` · ${t("totalAcc", { n: Math.round((data.correct / data.answered) * 100) })}` : ""}
          {data.wins > 0 ? ` · ${t("wins", { n: data.wins })}` : ""}
          {` · ${t("clearedLevels", { n: cleared })}`}
        </p>
        {data.today.answered > 0 && (
          <div className="mt-2 max-w-xs">
            <div className="h-1.5 overflow-hidden rounded-full bg-cream/20">
              <div className="h-full rounded-full bg-gold" style={{ width: `${Math.min(100, (data.today.answered / 15) * 100)}%` }} />
            </div>
            <p className="mt-1 text-xs text-cream/60">{t("goal", { n: data.today.answered })}</p>
          </div>
        )}
      </header>

      <section className="min-h-[70dvh] rounded-t-[2rem] bg-cream px-4 pt-5 pb-10">
        {screen === "review" ? (
          <div>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-3xl font-bold">{t("wrongBook")}</h2>
              <button type="button" className="min-h-11 rounded-full px-3 text-sm font-bold text-meadow" onClick={() => setScreen("home")}>
                {t("back")}
              </button>
            </div>
            {wrongList.length === 0 ? (
              <p className="rounded-2xl bg-leaf p-4 text-meadow">{t("wrongEmpty")}</p>
            ) : (
              <ul className="space-y-2">
                {wrongList.map(([key, item]) => {
                  const open = flip === key;
                  return (
                    <li key={key}>
                      <button
                        type="button"
                        className="w-full rounded-2xl border border-line bg-cream-2 px-4 py-3 text-left"
                        onClick={() => {
                          setFlip(open ? null : key);
                          speak(item.en);
                        }}
                      >
                        <span className="text-xs font-bold text-muted">
                          Unit {item.unit} · {item.pos} · {t("missed", { n: item.miss })}
                        </span>
                        <span className="mt-1 block font-display text-2xl font-bold">{open ? item.en : item.cn}</span>
                        <span className="mt-1 block text-sm text-muted">{open ? item.cn : t("flipHint")}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
            {practicePool.length > 0 && (
              <button
                type="button"
                className="mt-4 min-h-12 w-full rounded-full bg-meadow font-bold text-cream"
                onClick={() => {
                  unlockSound();
                  setScreen("home");
                  setBattle({ kind: "practice", pool: practicePool });
                }}
              >
                {t("reviewBattle")}
              </button>
            )}
          </div>
        ) : (
          <div>
            <div className="mb-2 flex items-end justify-between gap-3">
              <h2 className="font-display text-2xl font-bold">{t("mapTitle")}</h2>
              <button
                type="button"
                className="inline-flex min-h-11 items-center gap-1 text-sm font-bold text-meadow"
                onClick={() => setScreen("review")}
              >
                <BookOpen className="size-4" />
                {t("wrongCount", { n: wrongList.length })}
              </button>
            </div>
            <p className="text-sm text-muted">{t("starRule")}</p>
            <div className="mt-4 space-y-4">
              {UNITS.map((unit) => {
                const count = newWords(unit.id).length;
                return (
                  <div key={unit.id}>
                    <div className="mb-1 flex items-baseline justify-between gap-2">
                      <h3 className="font-bold">
                        Unit {unit.id} · {locale === "en" ? unit.en : unit.title}
                      </h3>
                      <span className="shrink-0 text-xs text-muted">{t("newWords", { n: count })}</span>
                    </div>
                    <div className="grid grid-cols-4 gap-2">
                      {GATES.map((gate) => {
                        const open = isPlayable(data.stars, unit.id, gate);
                        const stars = data.stars[`${unit.id}-${gate}`];
                        const current = open && !stars;
                        return (
                          <button
                            key={gate}
                            type="button"
                            disabled={!open}
                            onClick={() => {
                              unlockSound();
                              setBattle({ kind: "level", unit: unit.id, gate });
                            }}
                            className={`min-h-20 rounded-2xl border px-1.5 py-2 text-left ${
                              current ? "border-meadow bg-leaf" : "border-line bg-cream-2"
                            } ${open ? "" : "opacity-55"}`}
                          >
                            <span className="flex items-center gap-1 text-[11px] font-bold text-muted">
                              {!open ? <Lock className="size-3" /> : null}
                              {t(gateKey(gate))}
                            </span>
                            <span className="mt-1 block text-xs font-bold">{stars ? starMarks(stars) : t(gateAskKey(gate))}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
            <p className="mt-4 text-xs text-muted">{t("plantNote")}</p>
            <p className="mt-2 text-center text-xs text-muted">{t("source")}</p>
          </div>
        )}
      </section>
    </main>
  );
}

function starMarks(n: number) {
  return `${"★".repeat(n)}${"☆".repeat(3 - n)}`;
}

function practiceWords(wrongList: [string, { en: string; cn: string; pos: string; unit: number }][]) {
  const seen = new Set<string>();
  const pool: Word[] = [];
  for (const [, item] of wrongList) {
    if (item.pos === "语法") continue;
    const key = `${item.unit}|${item.en}`;
    if (seen.has(key)) continue;
    seen.add(key);
    pool.push({ unit: item.unit, en: item.en, cn: item.cn, pos: item.pos });
  }
  return pool;
}
