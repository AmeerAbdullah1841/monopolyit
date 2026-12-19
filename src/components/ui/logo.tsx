import Image from "next/image";
import Link from "next/link";

import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

import logoMark from "../../../public/logo-mark.png";

export function LogoMark({ className, priority = false }: { className?: string; priority?: boolean }) {
  return <Image src={logoMark} alt="" priority={priority} sizes="56px" className={cn("h-11 w-auto", className)} />;
}

/**
 * Wordmark colours sampled from the brand logo. `tone` is the background it
 * sits on: "light" pages get a navy "Poly", the dark hero and footer a white one.
 */
export function Logo({
  className,
  priority = false,
  tone = "light",
}: {
  className?: string;
  priority?: boolean;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";

  return (
    <Link href="/#home" className={cn("group flex items-center gap-3", className)} aria-label={`${site.name} home`}>
      <LogoMark
        priority={priority}
        className="transition-transform duration-500 group-hover:scale-105 group-hover:rotate-[-4deg]"
      />
      <span className="leading-tight">
        <span className="block text-[1.1rem] font-bold tracking-tight">
          <span className={dark ? "text-brand-400" : "text-brand-500"}>Mono</span>
          <span className={cn("transition-colors duration-300", dark ? "text-white" : "text-ink-900")}>Poly</span>{" "}
          <span className={dark ? "text-sky-400" : "text-sky-600"}>IT</span>
        </span>
        <span
          className={cn(
            "block text-[0.62rem] font-semibold tracking-[0.22em] uppercase transition-colors duration-300",
            dark ? "text-white/60" : "text-subtle",
          )}
        >
          {site.tagline}
        </span>
      </span>
    </Link>
  );
}
