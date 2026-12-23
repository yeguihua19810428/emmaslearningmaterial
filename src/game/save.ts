export type Save = {
  v: 1;
  unlocked: 1 | 2 | 3;
  units: number[];
  includeReview: boolean;
  wrongOnly: boolean;
  wrong: Record<string, WrongItem>;
  wins: number;
  answered: number;
  correct: number;
  today: { date: string; answered: number; correct: number };
};

export type WrongItem = {
  en: string;
  cn: string;
  pos: string;
  unit: number;
  miss: number;
};

export const DEFAULT_SAVE: Save = {
  v: 1,
  unlocked: 1,
  units: [1],
  includeReview: false,
  wrongOnly: false,
  wrong: {},
  wins: 0,
  answered: 0,
  correct: 0,
  today: { date: "", answered: 0, correct: 0 },
};

const KEY = "ciya-lawn-save-v1";

function localToday() {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

export function loadSave(): Save {
  if (typeof window === "undefined") return DEFAULT_SAVE;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return { ...DEFAULT_SAVE, today: { date: localToday(), answered: 0, correct: 0 } };
    const parsed = JSON.parse(raw) as Save;
    if (!parsed || parsed.v !== 1 || !Array.isArray(parsed.units)) return DEFAULT_SAVE;
    const units = parsed.units.filter((n) => n >= 1 && n <= 8);
    return {
      ...DEFAULT_SAVE,
      ...parsed,
      units: units.length ? units : [1],
      wrong: parsed.wrong && typeof parsed.wrong === "object" ? parsed.wrong : {},
      unlocked: parsed.unlocked === 2 || parsed.unlocked === 3 ? parsed.unlocked : 1,
    };
  } catch {
    return DEFAULT_SAVE;
  }
}

export function persistSave(save: Save) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY, JSON.stringify(save));
}

export function applyAnswer(
  save: Save,
  item: { key: string; en: string; cn: string; pos: string; unit: number; correct: boolean; book?: boolean },
): Save {
  const date = localToday();
  const today =
    save.today.date === date ? { ...save.today } : { date, answered: 0, correct: 0 };
  today.answered += 1;
  if (item.correct) today.correct += 1;
  const wrong = { ...save.wrong };
  const track = item.book !== false;
  if (track && item.correct) {
    const prev = wrong[item.key];
    if (prev) {
      const miss = prev.miss - 1;
      if (miss <= 0) delete wrong[item.key];
      else wrong[item.key] = { ...prev, miss };
    }
  } else if (track && !item.correct) {
    const prev = wrong[item.key];
    wrong[item.key] = {
      en: item.en,
      cn: item.cn,
      pos: item.pos,
      unit: item.unit,
      miss: (prev?.miss ?? 0) + 1,
    };
  }
  return {
    ...save,
    wrong,
    today,
    answered: save.answered + 1,
    correct: save.correct + (item.correct ? 1 : 0),
  };
}
