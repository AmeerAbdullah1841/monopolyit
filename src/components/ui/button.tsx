import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/lib/utils";

const base =
  "group/btn relative inline-flex items-center justify-center gap-3 rounded-full text-[0.95rem] font-semibold whitespace-nowrap transition-[transform,filter,background-color,border-color,color] duration-300 ease-out hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60";

const variants = {
  /** Navy → blue gradient pill, the main call to action on light sections. */
  primary:
    "bg-[linear-gradient(100deg,var(--color-ink-900)_0%_40%,var(--color-brand-600)_78%,var(--color-brand-400)_100%)] text-white hover:brightness-110",
  /** White pill for use on the dark hero and footer. */
  light: "bg-white text-ink-900 hover:bg-brand-50",
  outline: "border border-line-strong bg-white text-fg hover:border-brand-500 hover:text-brand-600",
  /** Outline for dark backgrounds. */
  ghost: "border border-white/25 text-white hover:border-white/60 hover:bg-white/10",
} as const;

export type ButtonVariant = keyof typeof variants;

interface StyleOptions {
  variant?: ButtonVariant;
  /** Adds the round arrow badge on the right (tighter right padding). */
  arrow?: boolean;
  className?: string;
}

export function buttonStyles({ variant = "primary", arrow = false, className }: StyleOptions = {}) {
  return cn(base, variants[variant], arrow ? "py-2 pr-2 pl-7" : "px-6 py-3", className);
}

/** Round badge holding an arrow; nudges right when the button is hovered. */
function ArrowBadge({ variant }: { variant: ButtonVariant }) {
  const tone = variant === "light" ? "bg-brand-600 text-white" : variant === "outline" ? "bg-brand-50 text-brand-600" : "bg-white/20 text-white";
  return (
    <span className={cn("inline-flex size-9 items-center justify-center rounded-full", tone)} aria-hidden>
      <ArrowRight className="size-4 transition-transform duration-300 group-hover/btn:translate-x-0.5" />
    </span>
  );
}

type Shared = { variant?: ButtonVariant; arrow?: boolean; children?: ReactNode };

export function ButtonLink({ variant = "primary", arrow, className, children, ...props }: ComponentProps<typeof Link> & Shared) {
  return (
    <Link className={buttonStyles({ variant, arrow, className })} {...props}>
      {children}
      {arrow && <ArrowBadge variant={variant} />}
    </Link>
  );
}

export function Button({ variant = "primary", arrow, className, type = "button", children, ...props }: ComponentProps<"button"> & Shared) {
  return (
    <button type={type} className={buttonStyles({ variant, arrow, className })} {...props}>
      {children}
      {arrow && <ArrowBadge variant={variant} />}
    </button>
  );
}
