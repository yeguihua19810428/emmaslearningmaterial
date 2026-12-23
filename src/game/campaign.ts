import type { BattleSetup } from "@/game/engine";
import { WORDS, type Word } from "@/game/curriculum";

export type Gate = 1 | 2 | 3 | 4;

export const GATES: Gate[] = [1, 2, 3, 4];

export type LevelRef = { unit: number; gate: Gate; key: string };

export const LEVELS: LevelRef[] = Array.from({ length: 8 }, (_, i) => i + 1).flatMap((unit) =>
  GATES.map((gate) => ({ unit, gate, key: `${unit}-${gate}` })),
);

const SUN: Record<Gate, number> = { 1: 225, 2: 175, 3: 140, 4: 110 };
const QUIZ: Record<Gate, number> = { 1: 22, 2: 18, 3: 16, 4: 14 };
const PREP: Record<Gate, number> = { 1: 12, 2: 10, 3: 9, 4: 8 };

const WAVES: Record<Gate, BattleSetup["waves"]> = {
  1: [
    [{ type: "ink", count: 3, gap: 5.4 }],
    [{ type: "ink", count: 5, gap: 4.2 }],
    [{ type: "ink", count: 6, gap: 3.2 }],
  ],
  2: [
    [{ type: "ink", count: 4, gap: 4.4 }],
    [
      { type: "ink", count: 4, gap: 3.5 },
      { type: "dash", count: 2, gap: 3.8 },
    ],
    [
      { type: "ink", count: 5, gap: 3.1 },
      { type: "dash", count: 3, gap: 3 },
    ],
    [
      { type: "dash", count: 5, gap: 2.5 },
      { type: "ink", count: 4, gap: 2.8 },
    ],
  ],
  3: [
    [
      { type: "ink", count: 4, gap: 3.8 },
      { type: "dash", count: 2, gap: 3.2 },
    ],
    [
      { type: "shell", count: 2, gap: 5 },
      { type: "ink", count: 4, gap: 3 },
    ],
    [{ type: "dash", count: 5, gap: 2.3 }],
    [
      { type: "shell", count: 2, gap: 4.2 },
      { type: "dash", count: 3, gap: 2.5 },
    ],
    [
      { type: "ink", count: 5, gap: 2.5 },
      { type: "shell", count: 2, gap: 3.4 },
      { type: "dash", count: 3, gap: 2.2 },
    ],
  ],
  4: [
    [
      { type: "ink", count: 4, gap: 3.4 },
      { type: "dash", count: 2, gap: 2.8 },
    ],
    [
      { type: "shell", count: 2, gap: 4.4 },
      { type: "ink", count: 4, gap: 2.8 },
    ],
    [{ type: "dash", count: 6, gap: 2 }],
    [
      { type: "shell", count: 3, gap: 3.6 },
      { type: "dash", count: 3, gap: 2.3 },
    ],
    [
      { type: "ink", count: 5, gap: 2.2 },
      { type: "shell", count: 2, gap: 3.2 },
    ],
    [
      { type: "dash", count: 4, gap: 1.8 },
      { type: "shell", count: 2, gap: 2.8 },
      { type: "ink", count: 4, gap: 2 },
    ],
  ],
};

export function newWords(unit: number) {
  return WORDS.filter((w) => w.unit === unit && !w.review);
}

export function wordsForLevel(unit: number, gate: Gate): Word[] {
  const words = newWords(unit);
  const mid = Math.ceil(words.length / 2);
  if (gate === 1) return words.slice(0, Math.max(1, mid));
  if (gate === 2) {
    const rest = words.slice(mid);
    return rest.length ? rest : words;
  }
  return words;
}

export function distractorsFor(unit: number): Word[] {
  const unitWords = newWords(unit);
  return unitWords.length >= 4 ? unitWords : WORDS.filter((w) => !w.review);
}

export function setupFor(unit: number, gate: Gate): BattleSetup {
  return {
    waves: WAVES[gate],
    sun: SUN[gate],
    quizInterval: QUIZ[gate],
    prep: PREP[gate],
    boss: gate === 4,
    plantUnit: unit,
  };
}

export function practiceSetup(plantUnit: number): BattleSetup {
  return {
    waves: WAVES[2],
    sun: 175,
    quizInterval: 18,
    prep: 10,
    boss: false,
    plantUnit,
  };
}

export function isPlayable(stars: Record<string, number>, unit: number, gate: Gate) {
  const idx = LEVELS.findIndex((level) => level.unit === unit && level.gate === gate);
  if (idx <= 0) return true;
  const prev = LEVELS[idx - 1]!;
  return (stars[prev.key] ?? 0) >= 1;
}

export function hasNextLevel(unit: number, gate: Gate) {
  const idx = LEVELS.findIndex((level) => level.unit === unit && level.gate === gate);
  return idx >= 0 && idx < LEVELS.length - 1;
}

export function unlockedUnit(stars: Record<string, number>) {
  let unit = 1;
  for (let u = 1; u < 8; u++) {
    if ((stars[`${u}-4`] ?? 0) >= 1) unit = u + 1;
  }
  return unit;
}

export function rateStars(hearts: number, right: number, asked: number): 1 | 2 | 3 {
  const acc = asked > 0 ? right / asked : 0;
  if (acc >= 0.9 && 5 - hearts <= 1) return 3;
  if (acc >= 0.8) return 2;
  return 1;
}

export function gateKey(gate: Gate): "gate1" | "gate2" | "gate3" | "gate4" {
  if (gate === 1) return "gate1";
  if (gate === 2) return "gate2";
  if (gate === 3) return "gate3";
  return "gate4";
}

export function gateAskKey(gate: Gate): "gate1ask" | "gate2ask" | "gate3ask" | "gate4ask" {
  if (gate === 1) return "gate1ask";
  if (gate === 2) return "gate2ask";
  if (gate === 3) return "gate3ask";
  return "gate4ask";
}
