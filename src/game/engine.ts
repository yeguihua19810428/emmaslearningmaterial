export type PlantType = "sun" | "pea" | "nut" | "frost" | "twin" | "burst";
export type EnemyType = "ink" | "dash" | "shell" | "boss";
export type StageId = 1 | 2 | 3;

export const COLS = 9;
export const ROWS = 5;

export const PLANT_INFO: Record<
  PlantType,
  { name: string; cost: number; hp: number; recharge: number; unlock: StageId; role: string; blurb: string }
> = {
  sun: { name: "日芽", cost: 50, hp: 80, recharge: 5.5, unlock: 1, role: "产阳光", blurb: "过一会儿结一颗阳光" },
  pea: { name: "豆荚", cost: 100, hp: 120, recharge: 6.5, unlock: 1, role: "直射", blurb: "朝这一行射出豆子" },
  nut: { name: "栗壳", cost: 50, hp: 460, recharge: 9, unlock: 1, role: "硬挡", blurb: "很耐咬，帮豆荚争取时间" },
  frost: { name: "霜铃", cost: 175, hp: 110, recharge: 7.5, unlock: 1, role: "减速", blurb: "冰豆让墨虫变慢" },
  twin: { name: "双荚", cost: 200, hp: 120, recharge: 7.5, unlock: 2, role: "连射", blurb: "一前一后两颗豆子" },
  burst: { name: "爆莓", cost: 150, hp: 220, recharge: 12, unlock: 3, role: "清场", blurb: "种下后爆开，伤一片" },
};

const SHOOT: Partial<Record<PlantType, { dmg: number; rate: number; slow: number }>> = {
  pea: { dmg: 22, rate: 1.45, slow: 0 },
  frost: { dmg: 16, rate: 1.7, slow: 3.2 },
  twin: { dmg: 20, rate: 1.45, slow: 0 },
};

const ENEMY_INFO: Record<EnemyType, { hp: number; speed: number; dps: number; name: string }> = {
  ink: { hp: 86, speed: 0.24, dps: 16, name: "墨虫" },
  dash: { hp: 52, speed: 0.46, dps: 14, name: "跳虫" },
  shell: { hp: 250, speed: 0.15, dps: 18, name: "壳虫" },
  boss: { hp: 820, speed: 0.12, dps: 28, name: "墨团" },
};

export function enemyName(type: EnemyType) {
  return ENEMY_INFO[type].name;
}

type Group = { type: EnemyType; count: number; gap: number };

const WAVES: Record<StageId, Group[][]> = {
  1: [
    [{ type: "ink", count: 4, gap: 5.2 }],
    [{ type: "ink", count: 6, gap: 4.1 }],
    [
      { type: "ink", count: 5, gap: 3.5 },
      { type: "dash", count: 2, gap: 4.4 },
    ],
    [
      { type: "ink", count: 7, gap: 3 },
      { type: "dash", count: 3, gap: 3.6 },
    ],
    [
      { type: "ink", count: 6, gap: 2.5 },
      { type: "dash", count: 5, gap: 2.7 },
    ],
  ],
  2: [
    [{ type: "ink", count: 5, gap: 4 }],
    [
      { type: "ink", count: 4, gap: 3.4 },
      { type: "dash", count: 3, gap: 3.2 },
    ],
    [
      { type: "shell", count: 2, gap: 5 },
      { type: "ink", count: 5, gap: 3 },
    ],
    [{ type: "dash", count: 7, gap: 2.4 }],
    [
      { type: "shell", count: 3, gap: 4.2 },
      { type: "dash", count: 4, gap: 2.6 },
    ],
    [
      { type: "ink", count: 6, gap: 2.4 },
      { type: "dash", count: 5, gap: 2.2 },
    ],
    [
      { type: "shell", count: 4, gap: 3.4 },
      { type: "dash", count: 6, gap: 2 },
      { type: "ink", count: 4, gap: 2.2 },
    ],
  ],
  3: [
    [
      { type: "ink", count: 5, gap: 3.2 },
      { type: "dash", count: 3, gap: 2.6 },
    ],
    [
      { type: "shell", count: 3, gap: 4 },
      { type: "dash", count: 4, gap: 2.2 },
    ],
    [{ type: "dash", count: 8, gap: 1.8 }],
    [
      { type: "shell", count: 4, gap: 3.2 },
      { type: "ink", count: 6, gap: 2 },
    ],
    [
      { type: "dash", count: 6, gap: 1.7 },
      { type: "shell", count: 3, gap: 3 },
    ],
    [
      { type: "ink", count: 8, gap: 1.8 },
      { type: "dash", count: 6, gap: 1.6 },
    ],
    [
      { type: "shell", count: 5, gap: 2.8 },
      { type: "dash", count: 6, gap: 1.5 },
    ],
    [
      { type: "ink", count: 6, gap: 1.6 },
      { type: "shell", count: 4, gap: 2.4 },
      { type: "dash", count: 6, gap: 1.4 },
    ],
  ],
};

const STAGE_SUN: Record<StageId, number> = { 1: 225, 2: 175, 3: 125 };
const STAGE_QUIZ: Record<StageId, number> = { 1: 20, 2: 17, 3: 15 };

export type Plant = {
  id: number;
  type: PlantType;
  row: number;
  col: number;
  hp: number;
  maxHp: number;
  cd: number;
  fuse: number;
  alive: boolean;
};

export type Enemy = {
  id: number;
  type: EnemyType;
  row: number;
  x: number;
  hp: number;
  maxHp: number;
  slow: number;
  flash: number;
  alive: boolean;
};

export type Proj = {
  id: number;
  row: number;
  x: number;
  dmg: number;
  slow: number;
  color: "pea" | "frost";
  alive: boolean;
};

export type Drop = {
  id: number;
  x: number;
  y: number;
  vy: number;
  land: number;
  value: number;
  life: number;
  alive: boolean;
};

export type Mower = { row: number; x: number; state: "ready" | "run" | "gone" };

export type FloatText = { x: number; y: number; text: string; life: number; max: number; color: string };

export type Spark = { x: number; y: number; vx: number; vy: number; life: number; color: string };

type Spawn = { t: number; type: EnemyType; row: number; done: boolean };

export type Fx = "mower" | "boom" | "leak" | "win" | "lose";

export type Sim = {
  stage: StageId;
  time: number;
  sun: number;
  hearts: number;
  plants: Plant[];
  enemies: Enemy[];
  projs: Proj[];
  drops: Drop[];
  sparks: Spark[];
  mowers: Mower[];
  floats: FloatText[];
  shake: number;
  recharge: Record<PlantType, number>;
  spawns: Spawn[];
  waiting: boolean;
  prep: number;
  wave: number;
  waveCount: number;
  over: null | "win" | "lose";
  quizTimer: number;
  quizInterval: number;
  quizArmed: boolean;
  sky: number;
  waveClock: number;
  nextId: number;
  kills: number;
};

export type PlaceResult = "ok" | "locked" | "sun" | "cooldown" | "occupied" | "bad";

function nid(sim: Sim) {
  sim.nextId += 1;
  return sim.nextId;
}

function schedule(groups: Group[], rowOffset: number): Spawn[] {
  let t = 0.35;
  let i = 0;
  const spawns: Spawn[] = [];
  for (const g of groups) {
    for (let n = 0; n < g.count; n++) {
      spawns.push({ t, type: g.type, row: (i + rowOffset) % ROWS, done: false });
      t += g.gap;
      i += 1;
    }
  }
  return spawns;
}

export function createSim(stage: StageId): Sim {
  const recharge = { sun: 0, pea: 0, nut: 0, frost: 0, twin: 0, burst: 0 };
  return {
    stage,
    time: 0,
    sun: STAGE_SUN[stage],
    hearts: 5,
    plants: [],
    enemies: [],
    projs: [],
    drops: [],
    sparks: [],
    mowers: Array.from({ length: ROWS }, (_, row) => ({ row, x: -0.55, state: "ready" as const })),
    floats: [],
    shake: 0,
    recharge,
    spawns: [],
    waiting: true,
    prep: stage === 1 ? 12 : stage === 2 ? 10 : 9,
    wave: 0,
    waveCount: WAVES[stage].length,
    over: null,
    quizTimer: 8,
    quizInterval: STAGE_QUIZ[stage],
    quizArmed: false,
    sky: 6.5,
    waveClock: 0,
    nextId: 1,
    kills: 0,
  };
}

export function addFloat(sim: Sim, x: number, y: number, text: string, color: string) {
  sim.floats.push({ x, y, text, life: 1.15, max: 1.15, color });
  if (sim.floats.length > 14) sim.floats.shift();
}

function burstSparks(sim: Sim, x: number, y: number, color: string, n: number) {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2;
    const s = 0.4 + Math.random() * 1.4;
    sim.sparks.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 0.35 + Math.random() * 0.3, color });
  }
  if (sim.sparks.length > 90) sim.sparks.splice(0, sim.sparks.length - 90);
}

function explode(sim: Sim, p: Plant, events: Fx[]) {
  const cx = p.col + 0.5;
  const cy = p.row + 0.5;
  for (const e of sim.enemies) {
    if (!e.alive) continue;
    const ex = e.x + 0.35;
    const ey = e.row + 0.5;
    const dist = Math.hypot(ex - cx, ey - cy);
    if (dist < 1.55) {
      e.hp -= 260;
      e.flash = 0.15;
      if (e.hp <= 0) {
        e.alive = false;
        sim.kills += 1;
      }
    }
  }
  p.alive = false;
  sim.shake = Math.max(sim.shake, 0.45);
  burstSparks(sim, cx, cy, "#e25b4a", 18);
  addFloat(sim, cx, cy, "爆！", "#c94b46");
  events.push("boom");
}

function launch(sim: Sim) {
  if (sim.wave >= sim.waveCount) return false;
  const groups = WAVES[sim.stage][sim.wave]!;
  const spawns = schedule(groups, sim.wave);
  if (sim.stage === 3 && sim.wave === sim.waveCount - 1) {
    const last = spawns[spawns.length - 1]?.t ?? 1;
    spawns.push({ t: last + 2, type: "boss", row: 2, done: false });
  }
  sim.spawns = spawns;
  sim.wave += 1;
  sim.waiting = false;
  sim.prep = 0;
  sim.waveClock = 0;
  return true;
}

export function forceWave(sim: Sim) {
  if (sim.over || !sim.waiting) return false;
  if (sim.wave > 0) sim.sun += 25;
  else sim.sun += 15;
  return launch(sim);
}

export function tryPlace(sim: Sim, type: PlantType, row: number, col: number): PlaceResult {
  if (sim.over) return "bad";
  if (row < 0 || col < 0 || row >= ROWS || col >= COLS) return "bad";
  const info = PLANT_INFO[type];
  if (sim.stage < info.unlock) return "locked";
  if (sim.plants.some((p) => p.alive && p.row === row && p.col === col)) return "occupied";
  if (sim.recharge[type] > 0) return "cooldown";
  if (sim.sun < info.cost) return "sun";
  sim.sun -= info.cost;
  sim.recharge[type] = info.recharge;
  const fuse = type === "burst" ? 0.85 : 0;
  const cd = type === "sun" ? 5 : SHOOT[type] ? 0.35 : 0;
  sim.plants.push({
    id: nid(sim),
    type,
    row,
    col,
    hp: info.hp,
    maxHp: info.hp,
    cd,
    fuse,
    alive: true,
  });
  return "ok";
}

export function digAt(sim: Sim, row: number, col: number) {
  const p = sim.plants.find((item) => item.alive && item.row === row && item.col === col);
  if (!p || sim.over) return false;
  p.alive = false;
  return true;
}

export function collectAt(sim: Sim, x: number, y: number) {
  let gained = 0;
  for (const d of sim.drops) {
    if (!d.alive) continue;
    if (Math.hypot(d.x - x, d.y - y) <= 0.72) {
      d.alive = false;
      gained += d.value;
      burstSparks(sim, d.x, d.y, "#e2a322", 4);
    }
  }
  if (gained) {
    sim.sun += gained;
    addFloat(sim, x, y, `+${gained}`, "#8a5a10");
  }
  return gained;
}

export function addSun(sim: Sim, n: number, x = 4.5, y = 0.4) {
  sim.sun += n;
  addFloat(sim, x, y, `+${n}`, "#8a5a10");
}

function spawnEnemy(sim: Sim, type: EnemyType, row: number) {
  const info = ENEMY_INFO[type];
  sim.enemies.push({
    id: nid(sim),
    type,
    row,
    x: COLS + 0.15,
    hp: info.hp,
    maxHp: info.hp,
    slow: 0,
    flash: 0,
    alive: true,
  });
}

function fire(sim: Sim, p: Plant, color: "pea" | "frost", dmg: number, slow: number, x: number) {
  sim.projs.push({ id: nid(sim), row: p.row, x, dmg, slow, color, alive: true });
}

export function stepSim(sim: Sim, dt: number): { quiz: boolean; events: Fx[] } {
  const events: Fx[] = [];
  if (sim.over) return { quiz: false, events };
  sim.time += dt;
  sim.shake = Math.max(0, sim.shake - dt * 1.4);

  (Object.keys(sim.recharge) as PlantType[]).forEach((k) => {
    if (sim.recharge[k] > 0) sim.recharge[k] = Math.max(0, sim.recharge[k] - dt);
  });

  if (sim.waiting) {
    sim.prep -= dt;
    if (sim.prep <= 0) launch(sim);
  } else {
    sim.waveClock += dt;
    for (const s of sim.spawns) {
      if (!s.done && s.t <= sim.waveClock) {
        s.done = true;
        spawnEnemy(sim, s.type, s.row);
      }
    }
  }

  sim.sky -= dt;
  if (sim.sky <= 0) {
    sim.sky = 8 + Math.random() * 3.5;
    const landRow = Math.floor(Math.random() * ROWS);
    sim.drops.push({
      id: nid(sim),
      x: 0.4 + Math.random() * (COLS - 0.8),
      y: -0.4,
      vy: 0.85,
      land: landRow + 0.42,
      value: 25,
      life: 8,
      alive: true,
    });
  }

  for (const p of sim.plants) {
    if (!p.alive) continue;
    if (p.type === "burst") {
      p.fuse -= dt;
      if (p.fuse <= 0) explode(sim, p, events);
      continue;
    }
    if (p.type === "sun") {
      p.cd -= dt;
      if (p.cd <= 0) {
        p.cd = 8.5;
        sim.drops.push({
          id: nid(sim),
          x: p.col + 0.55,
          y: p.row + 0.35,
          vy: 0,
          land: p.row + 0.35,
          value: 25,
          life: 7.5,
          alive: true,
        });
      }
      continue;
    }
    const shot = SHOOT[p.type];
    if (!shot) continue;
    const threat = sim.enemies.some((e) => e.alive && e.row === p.row && e.x > p.col + 0.45);
    if (!threat) continue;
    p.cd -= dt;
    if (p.cd > 0) continue;
    p.cd = shot.rate;
    const color = p.type === "frost" ? "frost" : "pea";
    fire(sim, p, color, shot.dmg, shot.slow, p.col + 0.82);
    if (p.type === "twin") fire(sim, p, color, shot.dmg, 0, p.col + 0.48);
  }

  for (const d of sim.drops) {
    if (!d.alive) continue;
    if (d.vy > 0) {
      d.y += d.vy * dt;
      if (d.y >= d.land) {
        d.y = d.land;
        d.vy = 0;
        d.life = 8;
      }
    } else {
      d.life -= dt;
      d.y -= dt * 0.05;
      if (d.life <= 0) d.alive = false;
    }
  }

  for (const pr of sim.projs) {
    if (!pr.alive) continue;
    pr.x += 3.5 * dt;
    if (pr.x > COLS + 1.2) {
      pr.alive = false;
      continue;
    }
    let hit: Enemy | null = null;
    for (const e of sim.enemies) {
      if (!e.alive || e.row !== pr.row) continue;
      if (pr.x >= e.x && pr.x <= e.x + 0.78) {
        if (!hit || e.x < hit.x) hit = e;
      }
    }
    if (hit) {
      hit.hp -= pr.dmg;
      if (pr.slow) hit.slow = Math.max(hit.slow, pr.slow);
      hit.flash = 0.12;
      pr.alive = false;
      burstSparks(sim, pr.x, hit.row + 0.45, pr.color === "frost" ? "#9fd7ef" : "#7dbe4a", 3);
      if (hit.hp <= 0) {
        hit.alive = false;
        sim.kills += 1;
      }
    }
  }

  for (const e of sim.enemies) {
    if (!e.alive) continue;
    e.flash = Math.max(0, e.flash - dt);
    e.slow = Math.max(0, e.slow - dt);
    let meal: Plant | null = null;
    for (const p of sim.plants) {
      if (!p.alive || p.row !== e.row) continue;
      if (e.x < p.col + 0.8 && e.x + 0.62 > p.col) {
        if (!meal || p.col > meal.col) meal = p;
      }
    }
    if (meal) {
      meal.hp -= ENEMY_INFO[e.type].dps * dt;
      if (meal.hp <= 0) {
        if (meal.type === "burst") explode(sim, meal, events);
        else meal.alive = false;
      }
    } else {
      const slowMul = e.slow > 0 ? 0.42 : 1;
      e.x -= ENEMY_INFO[e.type].speed * slowMul * dt;
    }
    if (e.x < -0.02) {
      const mower = sim.mowers[e.row]!;
      if (mower.state === "ready") {
        mower.state = "run";
        mower.x = -0.45;
        events.push("mower");
        sim.shake = Math.max(sim.shake, 0.28);
      } else if (mower.state === "gone") {
        leak(sim, e, events);
      }
    }
  }

  for (const m of sim.mowers) {
    if (m.state !== "run") continue;
    m.x += 7.8 * dt;
    for (const e of sim.enemies) {
      if (e.alive && e.row === m.row && e.x < m.x + 0.25) {
        e.alive = false;
        sim.kills += 1;
        burstSparks(sim, e.x, e.row + 0.5, "#f2e2b6", 4);
      }
    }
    if (m.x > COLS + 1) m.state = "gone";
  }

  for (const s of sim.sparks) s.life -= dt;
  sim.sparks = sim.sparks.filter((s) => s.life > 0);
  for (const s of sim.sparks) {
    s.x += s.vx * dt;
    s.y += s.vy * dt;
  }
  for (const f of sim.floats) f.life -= dt;
  sim.floats = sim.floats.filter((f) => f.life > 0);
  sim.plants = sim.plants.filter((p) => p.alive);
  sim.enemies = sim.enemies.filter((e) => e.alive);
  sim.projs = sim.projs.filter((p) => p.alive);
  sim.drops = sim.drops.filter((d) => d.alive);

  if (!sim.waiting && sim.spawns.every((s) => s.done) && sim.enemies.length === 0 && sim.projs.length === 0) {
    if (sim.wave >= sim.waveCount) {
      sim.over = "win";
      events.push("win");
    } else {
      sim.waiting = true;
      sim.prep = 6.5;
      sim.spawns = [];
    }
  }

  let quiz = false;
  if (!sim.quizArmed) {
    sim.quizTimer -= dt;
    if (sim.quizTimer <= 0) {
      sim.quizArmed = true;
      quiz = true;
    }
  }
  return { quiz, events };
}

function leak(sim: Sim, e: Enemy, events: Fx[]) {
  e.alive = false;
  if (sim.over) return;
  sim.hearts -= 1;
  sim.shake = Math.max(sim.shake, 0.5);
  addFloat(sim, 0.2, e.row + 0.4, "漏了", "#c94b46");
  events.push("leak");
  if (sim.hearts <= 0) {
    sim.hearts = 0;
    sim.over = "lose";
    events.push("lose");
  }
}

export function resetQuiz(sim: Sim) {
  sim.quizArmed = false;
  sim.quizTimer = sim.quizInterval;
}
