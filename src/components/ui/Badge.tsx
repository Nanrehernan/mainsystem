import type { ReactNode } from "react";

type BadgeVariant = "accent" | "neutral" | "brand" | "dark";

const variantClasses: Record<BadgeVariant, string> = {
  accent: "bg-ms-accent-soft text-ms-accent-text border-ms-accent-border",
  neutral: "bg-ms-surface-alt text-ms-ink-muted border-ms-border",
  brand: "bg-ms-brand-soft text-ms-brand border-ms-brand-border",
  dark: "bg-ms-ink text-white border-ms-ink",
};

interface BadgeProps {
  variant?: BadgeVariant;
  className?: string;
  children: ReactNode;
}

export function Badge({
  variant = "neutral",
  className = "",
  children,
}: BadgeProps) {
  return (
    <span
      className={`font-mono-label inline-flex items-center gap-1.5 rounded-full border px-3 py-1 leading-none ${variantClasses[variant]} ${className}`.trim()}
    >
      {children}
    </span>
  );
}
