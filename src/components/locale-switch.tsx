import { setLocale, t, useLocale, type Locale } from "@/game/locale";

export function LocaleSwitch({ tone = "cream" }: { tone?: "cream" | "ink" }) {
  const loc = useLocale();
  const item = (id: Locale, label: string) => {
    const on = loc === id;
    const onClass = tone === "cream" ? "bg-gold text-ink" : "bg-meadow text-cream";
    const offClass = tone === "cream" ? "text-cream/80" : "text-muted";
    return (
      <button
        type="button"
        aria-pressed={on}
        onClick={() => setLocale(id)}
        className={`min-h-9 min-w-11 rounded-full px-2.5 text-sm font-bold ${on ? onClass : offClass}`}
      >
        {label}
      </button>
    );
  };
  return (
    <div
      className={`inline-flex rounded-full p-0.5 ${tone === "cream" ? "bg-cream/15" : "border border-line bg-cream-2"}`}
      role="group"
      aria-label={t("localeLabel")}
    >
      {item("zh", "中文")}
      {item("en", "EN")}
    </div>
  );
}
