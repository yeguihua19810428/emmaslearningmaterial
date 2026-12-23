export function sunForScore(score: number) {
  if (score >= 90) return 40;
  if (score >= 75) return 25;
  if (score >= 60) return 15;
  if (score >= 40) return 8;
  return 0;
}

function norm(s: string) {
  return s
    .trim()
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/[^a-z0-9' ]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function editDistance(a: string, b: string) {
  const row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = row[0]!;
    row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const cur = row[j]!;
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      row[j] = Math.min(cur + 1, row[j - 1]! + 1, prev + cost);
      prev = cur;
    }
  }
  return row[b.length]!;
}

export function localScore(target: string, heard: string) {
  const a = norm(target);
  const b = norm(heard);
  if (!b) return 0;
  if (a === b) return 98;
  const dist = editDistance(a, b);
  const ratio = 1 - dist / Math.max(a.length, b.length, 1);
  return Math.round(Math.max(0, Math.min(100, ratio * 100)));
}
