import type { ReactNode } from "react";

type Variant = "neutral" | "accent";

const variants: Record<Variant, string> = {
  neutral: "border-line bg-surface text-muted",
  accent: "border-accent/30 bg-accent/10 text-accent",
};

export function Pill({
  children,
  variant = "neutral",
}: {
  children: ReactNode;
  variant?: Variant;
}) {
  return (
    <span
      className={`label inline-flex items-center rounded-pill border px-3 py-1.5 ${variants[variant]}`}
    >
      {children}
    </span>
  );
}
