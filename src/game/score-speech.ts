import { createServerFn } from "@tanstack/react-start";
import { localScore, sunForScore } from "@/game/speech-score";

type In = { audioBase64: string; mime: string; target: string; keyterm: string; locale: "zh" | "en" };

export const scoreReading = createServerFn({ method: "POST" })
  .validator((input: In) => {
    if (!input || typeof input.audioBase64 !== "string" || input.audioBase64.length < 8 || input.audioBase64.length > 800_000) {
      throw new Error("bad audio");
    }
    const mime = typeof input.mime === "string" && input.mime.startsWith("audio/") ? input.mime.split(";")[0]! : "audio/webm";
    const target = String(input.target ?? "").slice(0, 180);
    if (!target) throw new Error("bad target");
    return {
      audioBase64: input.audioBase64,
      mime,
      target,
      keyterm: String(input.keyterm ?? target).slice(0, 50),
      locale: input.locale === "en" ? ("en" as const) : ("zh" as const),
    };
  })
  .handler(async ({ data }) => {
    const apiKey = process.env.XAI_API_KEY;
    if (!apiKey) return { ok: false as const, error: "ai" };

    const bytes = Buffer.from(data.audioBase64, "base64");
    if (bytes.length < 800) {
      return { ok: true as const, score: 0, sun: 0, heard: "", note: data.locale === "en" ? "Too quiet" : "没听到声音" };
    }
    if (bytes.length > 600_000) return { ok: false as const, error: "big" };

    const ext = data.mime.includes("mp4") ? "m4a" : data.mime.includes("ogg") ? "ogg" : "webm";
    const form = new FormData();
    form.append("model", "grok-voice-transcribe-2.0");
    form.append("language", "en");
    if (data.keyterm) form.append("keyterm", data.keyterm);
    form.append("file", new Blob([bytes], { type: data.mime }), `speech.${ext}`);

    let heard = "";
    try {
      const stt = await fetch("https://api.x.ai/v1/stt", {
        method: "POST",
        headers: { Authorization: `Bearer ${apiKey}` },
        body: form,
        signal: AbortSignal.timeout(12000),
      });
      if (!stt.ok) return { ok: false as const, error: "stt" };
      const body = (await stt.json()) as { text?: string };
      heard = (body.text ?? "").trim();
    } catch {
      return { ok: false as const, error: "stt" };
    }

    if (!heard) {
      return { ok: true as const, score: 0, sun: 0, heard: "", note: data.locale === "en" ? "Too quiet" : "没听到声音" };
    }

    const lang = data.locale === "en" ? "English, at most 8 words" : "简体中文，不超过16个字";
    try {
      const chat = await fetch("https://api.x.ai/v1/chat/completions", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
        signal: AbortSignal.timeout(12000),
        body: JSON.stringify({
          model: "grok-4.5",
          temperature: 0,
          max_tokens: 80,
          messages: [
            {
              role: "user",
              content:
                `Score a Grade 7 learner reading English aloud.\nTarget: ${data.target}\nHeard: ${heard}\n` +
                `Return JSON only: {"score":0-100,"note":"${lang}"}.\n` +
                `Exact, or only an article/punctuation difference: 95-100. Same words with a small mishearing: 70-89. Partial: 40-69. Wrong or unrelated: 0-39.`,
            },
          ],
        }),
      });
      if (chat.ok) {
        const body = (await chat.json()) as { choices?: { message?: { content?: string } }[] };
        const text = body.choices?.[0]?.message?.content ?? "";
        const match = text.match(/\{[\s\S]*\}/);
        if (match) {
          const parsed = JSON.parse(match[0]) as { score?: unknown; note?: unknown };
          const score = Math.max(0, Math.min(100, Math.round(Number(parsed.score))));
          if (Number.isFinite(score)) {
            const note = String(parsed.note ?? "").replace(/\s+/g, " ").trim().slice(0, 42);
            return { ok: true as const, score, sun: sunForScore(score), heard, note };
          }
        }
      }
    } catch {
      // fall through to a local comparison of the transcript
    }

    const score = localScore(data.target, heard);
    return {
      ok: true as const,
      score,
      sun: sunForScore(score),
      heard,
      note: data.locale === "en" ? "Scored from the transcript" : "按听写结果打分",
    };
  });
