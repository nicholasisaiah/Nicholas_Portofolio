import type { ReactNode } from "react";
import type { SectionId } from "@/content/ui";
import { Reveal } from "@/components/motion/Reveal";

type Props = {
  id: SectionId;
  title: string;
  eyebrow?: string;
  children: ReactNode;
};

/**
 * Editorial section wrapper: generous vertical rhythm (64-96px mobile,
 * 96-160px desktop per PRD 2.3), hairline divider, and scroll reveal.
 */
export function Section({ id, title, eyebrow, children }: Props) {
  const titleId = `${id}-title`;

  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className="container-content border-t border-line py-16 md:py-24 lg:py-32"
    >
      <Reveal>
        <div className="mb-10 md:mb-14">
          {eyebrow && <p className="label mb-3 text-muted">{eyebrow}</p>}
          <h2 id={titleId} className="text-section font-semibold text-ink">
            {title}
          </h2>
        </div>
        {children}
      </Reveal>
    </section>
  );
}
