export type ButtonVariant = "primary" | "secondary";

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-pill px-6 py-2.5 text-[15px] font-medium";

const styles: Record<ButtonVariant, string> = {
  primary: `${base} bg-accent text-accent-ink hover:opacity-90`,
  secondary: `${base} border border-line bg-surface text-ink hover:border-ink`,
};

export function buttonClass(variant: ButtonVariant = "primary", extra = "") {
  return extra ? `${styles[variant]} ${extra}` : styles[variant];
}
