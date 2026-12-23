import { n as TSS_SERVER_FUNCTION, t as createServerFn } from "./ssr.mjs";
// node_modules/.nitro/vite/services/ssr/assets/score-speech-BB1qmY78.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
function sunForScore(score) {
	if (score >= 90) return 40;
	if (score >= 75) return 25;
	if (score >= 60) return 15;
	if (score >= 40) return 8;
	return 0;
}
function norm(s) {
	return s.trim().toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9' ]+/g, " ").replace(/\s+/g, " ").trim();
}
function editDistance(a, b) {
	const row = Array.from({ length: b.length + 1 }, (_, i) => i);
	for (let i = 1; i <= a.length; i++) {
		let prev = row[0];
		row[0] = i;
		for (let j = 1; j <= b.length; j++) {
			const cur = row[j];
			const cost = a[i - 1] === b[j - 1] ? 0 : 1;
			row[j] = Math.min(cur + 1, row[j - 1] + 1, prev + cost);
			prev = cur;
		}
	}
	return row[b.length];
}
function localScore(target, heard) {
	const a = norm(target);
	const b = norm(heard);
	if (!b) return 0;
	if (a === b) return 98;
	const ratio = 1 - editDistance(a, b) / Math.max(a.length, b.length, 1);
	return Math.round(Math.max(0, Math.min(100, ratio * 100)));
}
var scoreReading_createServerFn_handler = createServerRpc({
	id: "20082f6f5575490a382bc761547835a90d09a0d4f0e79030202225a77752b6fe",
	name: "scoreReading",
	filename: "src/game/score-speech.ts"
}, (opts) => scoreReading.__executeServer(opts));
var scoreReading = createServerFn({ method: "POST" }).validator((input) => {
	if (!input || typeof input.audioBase64 !== "string" || input.audioBase64.length < 8 || input.audioBase64.length > 8e5) throw new Error("bad audio");
	const mime = typeof input.mime === "string" && input.mime.startsWith("audio/") ? input.mime.split(";")[0] : "audio/webm";
	const target = String(input.target ?? "").slice(0, 180);
	if (!target) throw new Error("bad target");
	return {
		audioBase64: input.audioBase64,
		mime,
		target,
		keyterm: String(input.keyterm ?? target).slice(0, 50),
		locale: input.locale === "en" ? "en" : "zh"
	};
}).handler(scoreReading_createServerFn_handler, async ({ data }) => {
	const apiKey = process.env.XAI_API_KEY;
	if (!apiKey) return {
		ok: false,
		error: "ai"
	};
	const bytes = Buffer.from(data.audioBase64, "base64");
	if (bytes.length < 800) return {
		ok: true,
		score: 0,
		sun: 0,
		heard: "",
		note: data.locale === "en" ? "Too quiet" : "没听到声音"
	};
	if (bytes.length > 6e5) return {
		ok: false,
		error: "big"
	};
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
			signal: AbortSignal.timeout(12e3)
		});
		if (!stt.ok) return {
			ok: false,
			error: "stt"
		};
		heard = ((await stt.json()).text ?? "").trim();
	} catch {
		return {
			ok: false,
			error: "stt"
		};
	}
	if (!heard) return {
		ok: true,
		score: 0,
		sun: 0,
		heard: "",
		note: data.locale === "en" ? "Too quiet" : "没听到声音"
	};
	const lang = data.locale === "en" ? "English, at most 8 words" : "简体中文，不超过16个字";
	try {
		const chat = await fetch("https://api.x.ai/v1/chat/completions", {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				Authorization: `Bearer ${apiKey}`
			},
			signal: AbortSignal.timeout(12e3),
			body: JSON.stringify({
				model: "grok-4.5",
				temperature: 0,
				max_tokens: 80,
				messages: [{
					role: "user",
					content: `Score a Grade 7 learner reading English aloud.\nTarget: ${data.target}\nHeard: ${heard}\nReturn JSON only: {"score":0-100,"note":"${lang}"}.\nExact, or only an article/punctuation difference: 95-100. Same words with a small mishearing: 70-89. Partial: 40-69. Wrong or unrelated: 0-39.`
				}]
			})
		});
		if (chat.ok) {
			const match = ((await chat.json()).choices?.[0]?.message?.content ?? "").match(/\{[\s\S]*\}/);
			if (match) {
				const parsed = JSON.parse(match[0]);
				const score = Math.max(0, Math.min(100, Math.round(Number(parsed.score))));
				if (Number.isFinite(score)) {
					const note = String(parsed.note ?? "").replace(/\s+/g, " ").trim().slice(0, 42);
					return {
						ok: true,
						score,
						sun: sunForScore(score),
						heard,
						note
					};
				}
			}
		}
	} catch {}
	const score = localScore(data.target, heard);
	return {
		ok: true,
		score,
		sun: sunForScore(score),
		heard,
		note: data.locale === "en" ? "Scored from the transcript" : "按听写结果打分"
	};
});
export { scoreReading_createServerFn_handler };
