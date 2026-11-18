"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { buttonClass } from "./Button";

type Props = {
  email: string;
  label: string;
  copiedLabel: string;
};

export function CopyEmailButton({ email, label, copiedLabel }: Props) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const id = window.setTimeout(() => setCopied(false), 2400);
    return () => window.clearTimeout(id);
  }, [copied]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      // Clipboard API can be blocked in non-secure contexts; ignore silently.
    }
  }

  return (
    <div className="relative inline-flex items-center">
      <button type="button" onClick={handleCopy} className={buttonClass("secondary")}>
        {copied ? (
          <Check aria-hidden className="size-4 text-accent" strokeWidth={2} />
        ) : (
          <Copy aria-hidden className="size-4" strokeWidth={1.75} />
        )}
        <span>{copied ? copiedLabel : label}</span>
      </button>

      {copied && (
        <span
          role="status"
          aria-live="polite"
          className="label absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-pill border border-line bg-surface px-3 py-1.5 text-ink"
        >
          {copiedLabel}
        </span>
      )}
    </div>
  );
}
