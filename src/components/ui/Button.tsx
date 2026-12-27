import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "brand" | "secondary" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-ms-accent text-ms-on-accent border border-ms-accent hover:bg-ms-accent-hover hover:border-ms-accent-hover shadow-sm focus-visible:outline-ms-accent",
  brand:
    "bg-ms-brand text-ms-on-brand border border-ms-brand hover:bg-ms-brand-hover hover:border-ms-brand-hover shadow-sm focus-visible:outline-ms-brand",
  secondary:
    "bg-ms-surface text-ms-ink border border-ms-border hover:border-ms-accent hover:text-ms-accent-text hover:bg-ms-accent-soft focus-visible:outline-ms-accent",
  ghost:
    "bg-transparent text-ms-ink border border-transparent hover:bg-ms-surface-alt hover:text-ms-accent-text focus-visible:outline-ms-accent",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-3.5 py-2 text-sm gap-2",
  md: "px-5 py-2.5 text-sm sm:text-[15px] gap-2",
  lg: "px-6 py-3.5 text-sm sm:text-base gap-2.5",
};

const baseClasses =
  "inline-flex items-center justify-center rounded-xl font-semibold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50 disabled:pointer-events-none cursor-pointer whitespace-nowrap";

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

type LinkButtonProps = BaseProps & {
  href: string;
  external?: boolean;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className" | "children">;

type NativeButtonProps = BaseProps & {
  href?: undefined;
  external?: undefined;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">;

export type ButtonProps = LinkButtonProps | NativeButtonProps;

export function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", className = "", children } = props;
  const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`.trim();

  if (props.href !== undefined) {
    const {
      href,
      external,
      variant: _v,
      size: _s,
      className: _c,
      children: _ch,
      ...anchorProps
    } = props;
    if (external || href.startsWith("http") || href.startsWith("mailto:")) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
          {...anchorProps}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...anchorProps}>
        {children}
      </Link>
    );
  }

  const {
    variant: _v,
    size: _s,
    className: _c,
    children: _ch,
    ...buttonProps
  } = props;
  return (
    <button className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
