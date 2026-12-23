let ctx: AudioContext | null = null;

export function unlockSound() {
  if (typeof window === "undefined") return;
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return;
  if (!ctx) ctx = new Ctor();
  if (ctx.state === "suspended") void ctx.resume();
}

export function tone(freq: number, dur = 0.08, type: OscillatorType = "sine", vol = 0.045) {
  if (!ctx) return;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = type;
  o.frequency.value = freq;
  g.gain.setValueAtTime(vol, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
  o.connect(g);
  g.connect(ctx.destination);
  o.start();
  o.stop(ctx.currentTime + dur);
}

export function playCue(kind: "ok" | "bad" | "sun" | "plant" | "boom" | "mower" | "win" | "lose") {
  if (kind === "ok") {
    tone(523, 0.07);
    setTimeout(() => tone(659, 0.08), 70);
    setTimeout(() => tone(784, 0.12), 140);
  } else if (kind === "bad") {
    tone(196, 0.14, "triangle", 0.05);
    tone(155, 0.18, "triangle", 0.04);
  } else if (kind === "sun") {
    tone(880, 0.06, "sine", 0.04);
  } else if (kind === "plant") {
    tone(392, 0.05, "triangle", 0.04);
  } else if (kind === "boom") {
    tone(140, 0.2, "sawtooth", 0.03);
  } else if (kind === "mower") {
    tone(220, 0.12, "square", 0.02);
  } else if (kind === "win") {
    tone(523, 0.1);
    setTimeout(() => tone(659, 0.1), 110);
    setTimeout(() => tone(784, 0.18), 220);
  } else if (kind === "lose") {
    tone(330, 0.16, "triangle", 0.05);
    setTimeout(() => tone(220, 0.22, "triangle", 0.05), 160);
  }
}

let voice: HTMLAudioElement | null = null;
let voiceToken = 0;

function speakFallback(text: string, accent: 1 | 2) {
  if (typeof window === "undefined" || !window.speechSynthesis) return;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = accent === 1 ? "en-GB" : "en-US";
  u.rate = 0.9;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(u);
}

/** Dictionary recordings cover words and short phrases, not full sentences. */
function useDictionaryVoice(text: string) {
  if (text.length > 48) return false;
  return !/[.?!]/.test(text);
}

export function speak(text: string, accent: 1 | 2 = 2) {
  const q = text.trim();
  if (!q || typeof window === "undefined") return;
  const mine = ++voiceToken;
  if (!useDictionaryVoice(q)) {
    speakFallback(q, accent);
    return;
  }
  const url = `https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(q)}&type=${accent}`;
  if (!voice) voice = new Audio();
  const clip = voice;
  let handed = false;
  const fail = () => {
    if (handed || mine !== voiceToken) return;
    handed = true;
    speakFallback(q, accent);
  };
  clip.onerror = fail;
  clip.src = url;
  void clip.play().catch(fail);
}
