export type Save = {
  v: 2;
  stars: Record<string, 1 | 2 | 3>;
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
  v: 2,
  stars: {},
  wrong: {},
  wins: 0,
  answered: 0,
  correct: 0,
  today: { date: "", answered: 0, correct: 0 },
};

const KEY = "ciya-lawn-save-v2";
const OLD_KEY = "ciya-lawn-save-v1";

function localToday() {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

function cleanStars(raw: unknown): Save["stars"] {
  const stars: Save["stars"] = {};
  if (!raw || typeof raw !== "object") return stars;
  for (const [key, value] of Object.entries(raw as Record<string, unknown>)) {
    if (!/^[1-8]-[1-4]$/.test(key)) continue;
    if (value === 1 || value === 2 || value === 3) stars[key] = value;
  }
  return stars;
}

function fromParsed(parsed: { stars?: unknown; wrong?: Save["wrong"]; wins?: number; answered?: number; correct?: number; today?: Save["today"] }): Save {
  const today = parsed.today?.date ? parsed.today : { date: localToday(), answered: 0, correct: 0 };
  return {
    v: 2,
    stars: cleanStars(parsed.stars),
    wrong: parsed.wrong && typeof parsed.wrong === "object" ? parsed.wrong : {},
    wins: typeof parsed.wins === "number" ? parsed.wins : 0,
    answered: typeof parsed.answered === "number" ? parsed.answered : 0,
    correct: typeof parsed.correct === "number" ? parsed.correct : 0,
    today,
  };
}

export function loadSave(): Save {
  if (typeof window === "undefined") return { ...DEFAULT_SAVE, today: { date: localToday(), answered: 0, correct: 0 } };
  try {
    const raw = window.localStorage.getItem(KEY) ?? window.localStorage.getItem(OLD_KEY);
    if (!raw) return { ...DEFAULT_SAVE, today: { date: localToday(), answered: 0, correct: 0 } };
    const parsed = JSON.parse(raw) as { v?: number; stars?: unknown; wrong?: Save["wrong"]; wins?: number; answered?: number; correct?: number; today?: Save["today"] };
    if (!parsed || (parsed.v !== 1 && parsed.v !== 2)) return { ...DEFAULT_SAVE, today: { date: localToday(), answered: 0, correct: 0 } };
    return fromParsed(parsed);
  } catch {
    return { ...DEFAULT_SAVE, today: { date: localToday(), answered: 0, correct: 0 } };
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
  const today = save.today.date === date ? { ...save.today } : { date, answered: 0, correct: 0 };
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
