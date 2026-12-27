import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
}

export function Card({
  children,
  className = "",
  interactive = false,
}: CardProps) {
  return (
    <div
      className={`rounded-2xl border border-ms-border bg-ms-surface ${
        interactive
          ? "transition-all duration-150 hover:border-ms-border-strong hover:shadow-sm"
          : ""
      } ${className}`.trim()}
    >
      {children}
    </div>
  );
}
