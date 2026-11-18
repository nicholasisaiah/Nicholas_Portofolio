import { metrics } from "@/content/profile";
import { sections } from "@/content/ui";
import { t, type Locale } from "@/lib/i18n";
import { Section } from "@/components/ui/Section";

function formatMetric(value: number, decimals: number | undefined, lang: Locale) {
  const localeCode = lang === "id" ? "id-ID" : "en-US";
  return new Intl.NumberFormat(localeCode, {
    minimumFractionDigits: decimals ?? 0,
    maximumFractionDigits: decimals ?? 0,
  }).format(value);
}

export function HighlightsSection({ lang }: { lang: Locale }) {
  const title = t(sections.find((s) => s.id === "highlights")!.title, lang);

  return (
    <Section id="highlights" title={title}>
      <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric) => (
          <div
            key={metric.label.en}
            className="flex flex-col justify-between rounded-card border border-line bg-surface p-6"
          >
            <dt className="order-2 mt-4 text-[15px] leading-snug text-muted">
              {t(metric.label, lang)}
            </dt>
            <dd className="order-1 font-mono text-4xl font-semibold tracking-tight text-ink tabular-nums">
              {metric.prefix}
              {formatMetric(metric.value, metric.decimals, lang)}
              {metric.suffix}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
