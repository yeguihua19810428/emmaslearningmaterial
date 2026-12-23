function toBase64(buf: ArrayBuffer) {
  const bytes = new Uint8Array(buf);
  let bin = "";
  const step = 0x8000;
  for (let i = 0; i < bytes.length; i += step) {
    bin += String.fromCharCode(...bytes.subarray(i, i + step));
  }
  return btoa(bin);
}

function pickMime() {
  if (typeof MediaRecorder === "undefined") return "";
  const list = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", "audio/ogg"];
  return list.find((item) => MediaRecorder.isTypeSupported(item)) ?? "";
}

export type Clip = { base64: string; mime: string } | { error: "denied" | "unsupported" | "empty" };

export function recordClip(ms: number) {
  let stop = () => {};
  const promise = new Promise<Clip>((resolve) => {
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
      resolve({ error: "unsupported" });
      return;
    }
    navigator.mediaDevices
      .getUserMedia({ audio: true })
      .then((stream) => {
        const mime = pickMime();
        let rec: MediaRecorder;
        try {
          rec = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream);
        } catch {
          stream.getTracks().forEach((track) => track.stop());
          resolve({ error: "unsupported" });
          return;
        }
        const chunks: Blob[] = [];
        const finish = () => {
          stream.getTracks().forEach((track) => track.stop());
        };
        rec.ondataavailable = (event) => {
          if (event.data.size) chunks.push(event.data);
        };
        rec.onerror = () => {
          finish();
          resolve({ error: "unsupported" });
        };
        rec.onstop = () => {
          finish();
          const blob = new Blob(chunks, { type: rec.mimeType || mime || "audio/webm" });
          if (blob.size < 400) {
            resolve({ error: "empty" });
            return;
          }
          void blob.arrayBuffer().then((buf) => {
            resolve({ base64: toBase64(buf), mime: blob.type || "audio/webm" });
          });
        };
        stop = () => {
          if (rec.state !== "inactive") rec.stop();
        };
        rec.start(200);
        window.setTimeout(stop, ms);
      })
      .catch(() => resolve({ error: "denied" }));
  });
  return { promise, stop: () => stop() };
}
