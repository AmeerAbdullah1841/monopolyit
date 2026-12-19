"use client";

import { Menu, X } from "lucide-react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { ButtonLink } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import { useActiveSection } from "@/hooks/use-active-section";
import { EASE_OUT, spring } from "@/lib/motion";
import { navItems } from "@/lib/site";
import { cn } from "@/lib/utils";

const sectionIds = navItems.map((item) => item.id);

export function Navbar() {
  const active = useActiveSection(sectionIds);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  // Over the dark hero at the top of the home page the bar is see-through with
  // white text; everywhere else it is a solid white bar.
  const overHero = usePathname() === "/" && !scrolled && !open;

  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  // Lock page scroll and allow Escape to close while the mobile menu is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: EASE_OUT }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300",
        overHero
          ? "border-white/10 bg-transparent"
          : "border-line bg-white/95 shadow-[0_1px_24px_rgb(11_21_38/0.07)] backdrop-blur-md",
      )}
    >
      <nav aria-label="Primary" className="container-page flex h-[4.5rem] items-center justify-between gap-6">
        <Logo priority tone={overHero ? "dark" : "light"} />

        <ul className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => {
            const isActive = active === item.id;
            return (
              <li key={item.id}>
                <Link
                  href={`/#${item.id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "relative block py-1.5 text-[0.95rem] font-medium transition-colors duration-300",
                    overHero
                      ? isActive ? "text-white" : "text-white/75 hover:text-white"
                      : isActive ? "text-fg" : "text-muted hover:text-fg",
                  )}
                >
                  {/* Blue underline slides between links as the active section changes. */}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      transition={spring}
                      className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-brand-400"
                    />
                  )}
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <ButtonLink
            href="/#contact"
            variant={overHero ? "light" : "primary"}
            className="hidden px-5 py-2.5 text-sm hover:translate-y-0 sm:inline-flex"
          >
            Book a consult
          </ButtonLink>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className={cn(
              "inline-flex size-10 items-center justify-center rounded-full border transition-colors lg:hidden",
              overHero ? "border-white/25 text-white hover:border-white/60" : "border-line text-fg hover:border-brand-400",
            )}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={open ? "close" : "open"}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {open ? <X className="size-5" /> : <Menu className="size-5" />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
            className="overflow-hidden border-t border-line lg:hidden"
          >
            <motion.ul
              className="container-page flex flex-col gap-1 py-6"
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.05, delayChildren: 0.1 } } }}
            >
              {navItems.map((item) => (
                <motion.li
                  key={item.id}
                  variants={{ hidden: { opacity: 0, x: -16 }, show: { opacity: 1, x: 0 } }}
                >
                  <Link
                    href={`/#${item.id}`}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "block rounded-md px-4 py-3 text-lg font-medium transition-colors",
                      active === item.id ? "bg-brand-50 text-brand-600" : "text-muted hover:bg-paper hover:text-fg",
                    )}
                  >
                    {item.label}
                  </Link>
                </motion.li>
              ))}
              <motion.li variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }} className="pt-4">
                <ButtonLink href="/#contact" onClick={() => setOpen(false)} arrow className="w-full justify-between">
                  Book a consult
                </ButtonLink>
              </motion.li>
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        aria-hidden
        style={{ scaleX: progress }}
        className="absolute inset-x-0 bottom-0 h-px origin-left bg-gradient-to-r from-brand-500 to-sky-400"
      />
    </motion.header>
  );
}
