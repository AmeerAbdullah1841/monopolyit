"use client";

import { useRef, type ComponentProps, type PointerEvent } from "react";

import { cn } from "@/lib/utils";

type SpotlightCardProps = ComponentProps<"div"> & {
  /** CSS color of the soft glow that follows the pointer. */
  glow?: string;
};

/**
 * White card that lifts on hover, with a faint highlight that tracks the
 * pointer. Position is written to CSS variables so hovering never triggers a
 * React re-render.
 */
export function SpotlightCard({
  glow = "rgb(91 127 220 / 0.08)",
  className,
  children,
  onPointerMove,
  ...rest
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  function handleMove(event: PointerEvent<HTMLDivElement>) {
    const el = ref.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
      el.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
    }
    onPointerMove?.(event);
  }

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      className={cn(
        "surface group/card relative isolate overflow-hidden rounded-lg transition-[transform,box-shadow,border-color,background-color,color] duration-300 ease-[cubic-bezier(.2,.7,.3,1)] hover:-translate-y-1.5 hover:border-brand-400 hover:shadow-card",
        className,
      )}
      {...rest}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover/card:opacity-100"
        style={{
          background: `radial-gradient(420px circle at var(--spot-x, 50%) var(--spot-y, 0%), ${glow}, transparent 65%)`,
        }}
      />
      {children}
    </div>
  );
}
