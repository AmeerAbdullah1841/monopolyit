import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

interface IconBadgeProps {
  icon: LucideIcon;
  accent?: "brand" | "sky";
  shape?: "square" | "circle";
  className?: string;
}

/** Tinted square (or circle) holding an icon. */
export function IconBadge({ icon: Icon, accent = "brand", shape = "square", className }: IconBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex size-12 shrink-0 items-center justify-center border transition-colors duration-300",
        shape === "circle" ? "rounded-full" : "rounded-md",
        accent === "brand"
          ? "border-brand-400/35 bg-brand-400/10 text-brand-600"
          : "border-sky-400/40 bg-sky-400/10 text-sky-700",
        className,
      )}
    >
      <Icon className="size-5" strokeWidth={1.75} aria-hidden />
    </span>
  );
}
