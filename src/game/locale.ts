import { useEffect, useState } from "react";

export type Locale = "zh" | "en";

const KEY = "ciya-locale";

const zh = {
  appTitle: "词芽草坪",
  book: "人教版 · 七年级下册",
  tagline: "八个单元，每单元四关。打过才开下一关。阳光只从答题、拼写、朗读和填空来。",
  todayNone: "还没答题",
  todayScore: "今天 {score}",
  totalAcc: "累计正确 {n}%",
  wins: "守住 {n} 次",
  goal: "今日目标 15 题 · 已答 {n}",
  pickUnits: "选单元",
  wrongBook: "错题本",
  wrongCount: "错题 {n}",
  back: "返回",
  wrongEmpty: "还没有错题。去草坪答错的词会留在这里，答对两次就划掉。",
  missed: "错过 {n} 次",
  flipHint: "点开看英文，并听读音",
  reviewBattle: "用错题再守一园",
  newWords: "{n} 个新词",
  reviewWords: "附带小学已学词",
  wrongOnly: "只练错题",
  hearOne: "听一个词",
  pickGarden: "选园子",
  mapTitle: "闯关",
  clearedLevels: "已过 {n} / 32",
  starRule: "守住得 1 星。正确率到 80% 得 2 星。到 90%，而且家园最多被冲破 1 次，得 3 星。",
  plantNote: "豆荚和栗壳一开始就有。霜铃从第 2 单元开，双荚第 4 单元，爆莓第 6 单元。",
  gate1: "词芽",
  gate2: "词叶",
  gate3: "词干",
  gate4: "守园",
  gate1ask: "英选中",
  gate2ask: "中选英",
  gate3ask: "拼写",
  gate4ask: "综合",
  thisStars: "本关 {n} 星",
  campaignDone: "八个单元都守住了。",
  practiceDone: "错题练习不解锁关卡。",
  stage1: "晨读园",
  stage2: "午练园",
  stage3: "夜闯园",
  stage1ask: "看英文，选中文",
  stage2ask: "看中文，选英文",
  stage3ask: "拼写，外加语法",
  stage1note: "五行草坪，从容起步",
  stage2note: "跳虫和壳虫会来",
  stage3note: "双荚、爆莓，最后是墨团",
  needMore: "词太少了，再勾一个单元",
  start: "开始{name} · {n} 词",
  source: "词表来自《英语七年级下册 · 人教版》。答错不给阳光，要看讲解。",
  hearts: "还剩 {n} 点家园",
  prep: "准备",
  wave: "第 {n} / {total} 波",
  secs: "{n} 秒",
  pause: "暂停",
  startWave: "开始出波",
  rushWave: "提前出波",
  shovel: "铲子，铲掉植物",
  locked: "未解锁",
  answer: "答题",
  hint: "先点卡片再点草坪。豆荚打本行，栗壳挡路。阳光来自答题、拼写、朗读和填空，限时 5 秒。",
  listen: "听发音",
  typeEn: "写出英文",
  grammar: "语法",
  placeholder: "输入英文",
  confirm: "确认",
  noSun: "这题没有阳光",
  remember: "记住它，下次阳光会更稳。",
  gotIt: "听懂了，继续守园",
  right: "答对了，阳光 +{n}",
  pauseTitle: "暂停",
  tip1: "墨虫普通，跳虫很快，壳虫很厚。",
  tip2: "每行一把割草机，用过就没了。",
  tip3: "家园被突破 5 次就失败。",
  resume: "继续",
  home: "回关卡",
  win: "草坪守住了",
  lose: "墨虫进家了",
  runLine: "这一局答对 {right} / {asked}{pct}，消灭 {kills} 只。",
  nextOpen: "下一关已经打开。",
  tryAgain: "错题记在本子上了，再守一次会更容易。",
  weak: "本局薄弱词",
  plantSun: "日芽",
  plantPea: "豆荚",
  plantNut: "栗壳",
  plantFrost: "霜铃",
  plantTwin: "双荚",
  plantBurst: "爆莓",
  floatSun: "阳光不够",
  floatCool: "冷却中",
  floatTaken: "这里有植物",
  floatLocked: "第 {n} 单元解锁",
  floatBoom: "爆！",
  floatLeak: "漏了",
  localeLabel: "界面语言",
  answerLimit: "限时 {n} 秒",
  readWord: "读词",
  readLine: "读句",
  clozeBtn: "填空",
  spellBtn: "拼写",
  clozeSub: "句子填空",
  rec: "请对着麦克风读",
  scoring: "正在打分",
  heard: "听到：{text}",
  scoreLine: "{score} 分 · 阳光 +{sun}",
  noSunVoice: "{score} 分 · 这次没有阳光",
  micNeed: "麦克风用不了",
  aiDown: "打分暂时不可用",
  quiet: "没听到声音",
  ladder: "90+ 得 40 · 75+ 得 25 · 60+ 得 15 · 40+ 得 8",
  autoClose: "{n} 秒后继续",
} as const;

const en: Record<keyof typeof zh, string> = {
  appTitle: "Word Sprout Lawn",
  book: "PEP · Grade 7, Book 2",
  tagline: "Eight units, four levels each. Clear one to open the next. Sun comes only from quizzes, spelling, reading aloud, and cloze.",
  todayNone: "Nothing answered yet",
  todayScore: "Today {score}",
  totalAcc: "Overall {n}% correct",
  wins: "Held the lawn {n} times",
  goal: "Daily goal 15 · answered {n}",
  pickUnits: "Choose units",
  wrongBook: "Missed words",
  wrongCount: "Missed {n}",
  back: "Back",
  wrongEmpty: "No misses yet. Words you get wrong on the lawn stay here, and two correct answers clear one.",
  missed: "Missed {n} times",
  flipHint: "Tap to see the English and hear it",
  reviewBattle: "Defend with missed words",
  newWords: "{n} new words",
  reviewWords: "Include primary-school words",
  wrongOnly: "Missed words only",
  hearOne: "Hear a word",
  pickGarden: "Choose a garden",
  mapTitle: "Levels",
  clearedLevels: "Cleared {n} / 32",
  starRule: "Survive for 1 star. 80% correct for 2 stars. 90% correct and at most one leak for 3 stars.",
  plantNote: "Pea and nut are ready now. Frost opens in unit 2, twin in unit 4, berry in unit 6.",
  gate1: "Sprout",
  gate2: "Leaf",
  gate3: "Stem",
  gate4: "Guard",
  gate1ask: "EN to CN",
  gate2ask: "CN to EN",
  gate3ask: "Spell",
  gate4ask: "Mixed",
  thisStars: "{n} stars",
  campaignDone: "All eight units are clear.",
  practiceDone: "Practice does not unlock a level.",
  stage1: "Morning Garden",
  stage2: "Noon Garden",
  stage3: "Night Garden",
  stage1ask: "See English, pick Chinese",
  stage2ask: "See Chinese, pick English",
  stage3ask: "Spelling, plus grammar",
  stage1note: "Five rows, an easy start",
  stage2note: "Dashers and shells arrive",
  stage3note: "Twin pods, burst berries, then the ink boss",
  needMore: "Too few words. Tick another unit.",
  start: "Start {name} · {n} words",
  source: "Words are from PEP Grade 7, Book 2. A wrong answer gives no sun, and shows the note.",
  hearts: "{n} home points left",
  prep: "Ready",
  wave: "Wave {n} / {total}",
  secs: "{n}s",
  pause: "Pause",
  startWave: "Start wave",
  rushWave: "Call the wave",
  shovel: "Shovel, dig up a plant",
  locked: "Locked",
  answer: "Quiz",
  hint: "Tap a card, then the lawn. Peas shoot the row, nuts block. Sun comes from quizzes, spelling, reading, and cloze. 5 seconds.",
  listen: "Listen",
  typeEn: "Type the English",
  grammar: "Grammar",
  placeholder: "Type the English",
  confirm: "Check",
  noSun: "No sun for this one",
  remember: "Keep it. The next sun will come easier.",
  gotIt: "Got it. Back to the lawn",
  right: "Correct. Sun +{n}",
  pauseTitle: "Paused",
  tip1: "Ink-bugs are ordinary, dashers are fast, shells are thick.",
  tip2: "Each row has one mower. Once it runs, it is gone.",
  tip3: "Five breakthroughs and the lawn is lost.",
  resume: "Resume",
  home: "Levels",
  win: "Lawn held",
  lose: "The bugs got in",
  runLine: "This round {right} / {asked} correct{pct}. Defeated {kills}.",
  nextOpen: "The next level is open.",
  tryAgain: "Misses are in the book. Another try will be easier.",
  weak: "Shaky words this round",
  plantSun: "Sprout",
  plantPea: "Pea",
  plantNut: "Nut",
  plantFrost: "Frost",
  plantTwin: "Twin",
  plantBurst: "Berry",
  floatSun: "Need sun",
  floatCool: "Cooling",
  floatTaken: "Occupied",
  floatLocked: "Unlocks in unit {n}",
  floatBoom: "Boom",
  floatLeak: "Leak",
  localeLabel: "Interface language",
  answerLimit: "{n}s left",
  readWord: "Read word",
  readLine: "Read line",
  clozeBtn: "Cloze",
  spellBtn: "Spell",
  clozeSub: "Sentence cloze",
  rec: "Read into the mic",
  scoring: "Scoring",
  heard: "Heard: {text}",
  scoreLine: "{score} · sun +{sun}",
  noSunVoice: "{score} · no sun this time",
  micNeed: "Microphone unavailable",
  aiDown: "Scoring is unavailable",
  quiet: "Nothing heard",
  ladder: "90+ gives 40 · 75+ gives 25 · 60+ gives 15 · 40+ gives 8",
  autoClose: "Continuing in {n}s",
};

export type Msg = keyof typeof zh;

let locale: Locale = "zh";
const listeners = new Set<() => void>();

export function getLocale() {
  return locale;
}

export function initLocale() {
  if (typeof window === "undefined") return;
  const saved = window.localStorage.getItem(KEY);
  if (saved === "en" || saved === "zh") locale = saved;
  document.documentElement.lang = locale === "en" ? "en" : "zh-CN";
}

export function setLocale(next: Locale) {
  locale = next;
  if (typeof window !== "undefined") {
    window.localStorage.setItem(KEY, next);
    document.documentElement.lang = next === "en" ? "en" : "zh-CN";
    document.title = t("appTitle");
  }
  listeners.forEach((fn) => fn());
}

export function subscribeLocale(fn: () => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

export function useLocale() {
  const [loc, setLoc] = useState<Locale>(locale);
  useEffect(() => {
    initLocale();
    setLoc(getLocale());
    document.title = t("appTitle");
    return subscribeLocale(() => setLoc(getLocale()));
  }, []);
  return loc;
}

export function t(key: Msg, vars?: Record<string, string | number>) {
  const table = locale === "en" ? en : zh;
  let text: string = table[key] ?? zh[key];
  if (vars) {
    for (const [name, value] of Object.entries(vars)) {
      text = text.replaceAll(`{${name}}`, String(value));
    }
  }
  return text;
}
