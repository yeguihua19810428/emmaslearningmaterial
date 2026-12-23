import { useEffect, useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { BookOpen, Check, Lock, Volume2 } from "lucide-react";
import { LawnBattle } from "@/components/lawn-battle";
import { UNITS, WORDS, poolFor, wordKey, type Word } from "@/game/curriculum";
import { applyAnswer, loadSave, persistSave, type Save } from "@/game/save";
import { speak, unlockSound } from "@/game/sound";
import type { StageId } from "@/game/engine";

export const Route = createFileRoute("/")({ component: Home });

const STAGES: { id: StageId; name: string; ask: string; note: string }[] = [
  { id: 1, name: "晨读园", ask: "看英文，选中文", note: "五行草坪，从容起步" },
  { id: 2, name: "午练园", ask: "看中文，选英文", note: "跳虫和壳虫会来" },
  { id: 3, name: "夜闯园", ask: "拼写，外加语法", note: "双荚、爆莓，最后是墨团" },
];

function Home() {
  const [save, setSave] = useState<Save | null>(null);
  const [ready, setReady] = useState(false);
  const [stage, setStage] = useState<StageId>(1);
  const [screen, setScreen] = useState<"home" | "review">("home");
  const [battle, setBattle] = useState<{ stage: StageId; pool: Word[] } | null>(null);
  const [flip, setFlip] = useState<string | null>(null);

  useEffect(() => {
    setSave(loadSave());
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready && save) persistSave(save);
  }, [save, ready]);

  const data = save ?? {
    v: 1 as const,
    unlocked: 1 as const,
    units: [1],
    includeReview: false,
    wrongOnly: false,
    wrong: {},
    wins: 0,
    answered: 0,
    correct: 0,
    today: { date: "", answered: 0, correct: 0 },
  };

  const pool = useMemo(
    () => poolFor(data.units, data.includeReview, data.wrongOnly, data.wrong),
    [data.units, data.includeReview, data.wrongOnly, data.wrong],
  );

  const wrongList = Object.entries(data.wrong).sort((a, b) => b[1].miss - a[1].miss || a[1].unit - b[1].unit);

  function patch(partial: Partial<Save>) {
    setSave((prev) => ({ ...(prev ?? data), ...partial }));
  }

  function toggleUnit(id: number) {
    const has = data.units.includes(id);
    const units = has ? data.units.filter((n) => n !== id) : [...data.units, id].sort((a, b) => a - b);
    if (!units.length) return;
    patch({ units });
  }

  if (battle && save) {
    return (
      <LawnBattle
        stage={battle.stage}
        pool={battle.pool}
        all={WORDS.filter((w) => !w.review || save.includeReview)}
        onAnswer={(item) => setSave((prev) => (prev ? applyAnswer(prev, item) : prev))}
        onWin={() =>
          setSave((prev) => {
            if (!prev) return prev;
            const unlocked = (Math.max(prev.unlocked, Math.min(3, battle.stage + 1)) || 1) as StageId;
            return { ...prev, unlocked, wins: prev.wins + 1 };
          })
        }
        onExit={() => setBattle(null)}
      />
    );
  }

  return (
    <main className="min-h-dvh bg-meadow-deep text-ink">
      <header className="px-5 pt-7 pb-5 text-cream">
        <p className="text-sm font-bold tracking-wide text-gold">人教版 · 七年级下册</p>
        <h1 className="mt-1 font-display text-5xl font-bold text-cream">词芽草坪</h1>
        <p className="mt-1 text-sm font-medium tracking-wide text-gold/90">Rose · Arrow · Bamboo Acre</p>
        <p className="mt-2 max-w-xl text-base text-leaf">
          五行草坪，六种词芽。墨虫从右边来，答对课本单词，阳光才会落下。
        </p>
        <p className="mt-3 text-sm text-cream/75">
          今天 {data.today.answered ? `${data.today.correct}/${data.today.answered}` : "还没答题"}
          {data.answered > 0 ? ` · 累计正确 ${Math.round((data.correct / data.answered) * 100)}%` : ""}
          {data.wins > 0 ? ` · 守住 ${data.wins} 次` : ""}
        </p>
        {data.today.answered > 0 && (
          <div className="mt-2 max-w-xs">
            <div className="h-1.5 overflow-hidden rounded-full bg-cream/20">
              <div
                className="h-full rounded-full bg-gold"
                style={{ width: `${Math.min(100, (data.today.answered / 15) * 100)}%` }}
              />
            </div>
            <p className="mt-1 text-xs text-cream/60">今日目标 15 题 · 已答 {data.today.answered}</p>
          </div>
        )}
      </header>

      <section className="min-h-[70dvh] rounded-t-[2rem] bg-cream px-4 pt-5 pb-10">
        {screen === "review" ? (
          <div>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-3xl font-bold">错题本</h2>
              <button type="button" className="min-h-11 rounded-full px-3 text-sm font-bold text-meadow" onClick={() => setScreen("home")}>
                返回
              </button>
            </div>
            {wrongList.length === 0 ? (
              <p className="rounded-2xl bg-leaf p-4 text-meadow">还没有错题。去草坪答错的词会留在这里，答对两次就划掉。</p>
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
                        <span className="text-xs font-bold text-muted">Unit {item.unit} · {item.pos} · 错过 {item.miss} 次</span>
                        <span className="mt-1 block font-display text-2xl font-bold">{open ? item.en : item.cn}</span>
                        <span className="mt-1 block text-sm text-muted">{open ? item.cn : "点开看英文，并听读音"}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
            {wrongList.length > 0 && (
              <button
                type="button"
                className="mt-4 min-h-12 w-full rounded-full bg-meadow font-bold text-cream"
                onClick={() => {
                  const units = [...new Set(wrongList.map(([, item]) => item.unit))].sort((a, b) => a - b);
                  const next = { ...data, units, wrongOnly: true, includeReview: true };
                  patch({ units, wrongOnly: true, includeReview: true });
                  const nextPool = poolFor(units, true, true, data.wrong);
                  setScreen("home");
                  setStage(data.unlocked >= 2 ? 2 : 1);
                  setBattle({ stage: data.unlocked >= 2 ? 2 : 1, pool: nextPool });
                  void next;
                }}
              >
                用错题再守一园
              </button>
            )}
          </div>
        ) : (
          <div>
            <div className="mb-3 flex items-end justify-between gap-3">
              <h2 className="font-display text-2xl font-bold">选单元</h2>
              <button
                type="button"
                className="inline-flex min-h-11 items-center gap-1 text-sm font-bold text-meadow"
                onClick={() => setScreen("review")}
              >
                <BookOpen className="size-4" />
                错题 {wrongList.length}
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {UNITS.map((unit) => {
                const on = data.units.includes(unit.id);
                const count = WORDS.filter((w) => w.unit === unit.id && !w.review).length;
                return (
                  <button
                    key={unit.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => toggleUnit(unit.id)}
                    className={`min-h-20 rounded-2xl border px-3 py-2 text-left ${on ? "border-meadow bg-leaf" : "border-line bg-cream-2"}`}
                  >
                    <span className="flex items-center justify-between text-xs font-bold text-muted">
                      Unit {unit.id}
                      {on ? <Check className="size-4 text-meadow" /> : null}
                    </span>
                    <span className="mt-1 block font-bold">{unit.title}</span>
                    <span className="mt-0.5 block text-xs text-muted">{count} 个新词</span>
                  </button>
                );
              })}
            </div>
            <p className="mt-3 text-sm text-muted">
              {UNITS.filter((u) => data.units.includes(u.id)).map((u) => u.grammar).join("  ·  ")}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                aria-pressed={data.includeReview}
                onClick={() => patch({ includeReview: !data.includeReview })}
                className={`min-h-11 rounded-full border px-3 text-sm font-bold ${data.includeReview ? "border-meadow bg-leaf text-meadow" : "border-line bg-cream-2"}`}
              >
                附带小学已学词
              </button>
              <button
                type="button"
                aria-pressed={data.wrongOnly}
                onClick={() => patch({ wrongOnly: !data.wrongOnly })}
                className={`min-h-11 rounded-full border px-3 text-sm font-bold ${data.wrongOnly ? "border-meadow bg-leaf text-meadow" : "border-line bg-cream-2"}`}
              >
                只练错题
              </button>
              <button
                type="button"
                className="inline-flex min-h-11 items-center gap-1 rounded-full px-3 text-sm font-bold text-meadow"
                onClick={() => {
                  const sample = pool[0];
                  if (sample) {
                    unlockSound();
                    speak(sample.en);
                  }
                }}
              >
                <Volume2 className="size-4" />
                听一个词
              </button>
            </div>

            <h2 className="mt-6 font-display text-2xl font-bold">选园子</h2>
            <div className="mt-2 grid gap-2 sm:grid-cols-3">
              {STAGES.map((item) => {
                const locked = item.id > data.unlocked;
                const on = stage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    disabled={locked}
                    onClick={() => setStage(item.id)}
                    className={`min-h-24 rounded-2xl border px-3 py-3 text-left ${on && !locked ? "border-meadow bg-meadow text-cream" : "border-line bg-cream-2"} ${locked ? "opacity-60" : ""}`}
                  >
                    <span className="flex items-center gap-1 font-display text-xl font-bold">
                      {locked ? <Lock className="size-4" /> : null}
                      {item.name}
                    </span>
                    <span className={`mt-1 block text-sm ${on && !locked ? "text-cream/85" : "text-muted"}`}>{item.ask}</span>
                    <span className={`mt-1 block text-xs ${on && !locked ? "text-cream/75" : "text-muted"}`}>{item.note}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              disabled={pool.length < 4}
              onClick={() => {
                unlockSound();
                setBattle({ stage, pool });
              }}
              className="mt-5 min-h-12 w-full rounded-full bg-gold text-lg font-bold text-ink disabled:opacity-50"
            >
              {pool.length < 4 ? "词太少了，再勾一个单元" : `开始${STAGES[stage - 1]!.name} · ${pool.length} 词`}
            </button>
            <p className="mt-3 text-center text-xs text-muted">词表来自你仓库里的《英语七年级下册 · 人教版》词汇表。答错不给阳光，要看讲解。</p>
          </div>
        )}
      </section>
    </main>
  );
}
