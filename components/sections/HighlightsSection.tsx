import { metrics } from "@/content/profile";
import { sections } from "@/content/ui";
import { t, type Locale } from "@/lib/i18n";
import { Section } from "@/components/ui/Section";
import { MetricCounter } from "@/components/motion/MetricCounter";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";

export function HighlightsSection({ lang }: { lang: Locale }) {
  const title = t(sections.find((s) => s.id === "highlights")!.title, lang);

  return (
    <Section id="highlights" title={title}>
      <dl>
        <RevealGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric) => (
            <RevealItem key={metric.label.en} className="h-full">
              <div className="flex h-full flex-col justify-between rounded-card border border-line bg-surface p-6">
                <dt className="order-2 mt-4 text-[15px] leading-snug text-muted">
                  {t(metric.label, lang)}
                </dt>
                <dd className="order-1 font-mono text-4xl font-semibold tracking-tight text-ink">
                  <MetricCounter
                    value={metric.value}
                    decimals={metric.decimals}
                    prefix={metric.prefix}
                    suffix={metric.suffix}
                    lang={lang}
                  />
                </dd>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </dl>
    </Section>
  );
}
