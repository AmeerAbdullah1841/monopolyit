"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue, type Variants } from "motion/react";
import { Fragment } from "react";

import { ButtonLink } from "@/components/ui/button";
import { HeroEmblem } from "@/components/ui/hero-emblem";
import { Magnetic } from "@/components/ui/magnetic";
import { STRIP_HEIGHT } from "@/lib/layout";
import { EASE_OUT } from "@/lib/motion";

type Word = { text: string; accent?: boolean };

const headline: Word[] = [
  { text: "The" },
  { text: "partner" },
  { text: "for" },
  { text: "IT" },
  { text: "strategy," },
  { text: "expert" },
  { text: "talent" },
  { text: "and" },
  { text: "delivery," },
  { text: "without", accent: true },
  { text: "the", accent: true },
  { text: "guesswork.", accent: true },
];

const wordVariants: Variants = {
  hidden: { opacity: 0, y: "0.6em", filter: "blur(10px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease: EASE_OUT } },
};

export function Hero() {
  const reduce = useReducedMotion();
  // Driven by the page scroll in pixels, so the hero is fully visible until
  // the user actually starts scrolling.
  const { scrollY } = useScroll();
  const contentY = useTransform(scrollY, [0, 800], [0, reduce ? 0 : 120]);
  const artY = useTransform(scrollY, [0, 800], [0, reduce ? 0 : -80]);
  const fade = useTransform(scrollY, [80, 640], [1, 0]);

  // Fade in one block after another once the headline has finished.
  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: EASE_OUT, delay },
  });

  return (
    <section
      id="home"
      style={{ minHeight: `calc(100svh - ${STRIP_HEIGHT})` }}
      className="relative isolate flex items-center overflow-hidden bg-ink-900 pt-32 pb-20 text-white"
    >
      <HeroBackdrop artY={artY} />

      <motion.div style={{ y: contentY, opacity: fade }} className="container-page w-full">
        <motion.p {...rise(0.1)} className="eyebrow !text-white">
          Consulting &amp; Staffing
        </motion.p>

        <motion.h1
          className="mt-8 max-w-[17ch] text-[clamp(2.5rem,6.6vw,5rem)] leading-[1.02] font-bold tracking-[-0.033em] text-balance"
          initial={reduce ? false : "hidden"}
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.055, delayChildren: 0.25 } } }}
        >
          {headline.map((word, i) => (
            <Fragment key={i}>
              <span className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                <motion.span variants={wordVariants} className={`inline-block ${word.accent ? "text-brand-300" : ""}`}>
                  {word.text}
                </motion.span>
              </span>
              {/* Space sits outside the inline-block so the browser doesn't trim it. */}
              {i < headline.length - 1 && " "}
            </Fragment>
          ))}
        </motion.h1>

        <motion.p
          {...rise(0.9)}
          className="mt-8 max-w-[62ch] text-[clamp(1.05rem,1.4vw,1.2rem)] leading-[1.7] text-pretty text-white/75"
        >
          Senior consultants to shape the plan, vetted engineers to execute it. We help teams modernise systems and
          fill critical roles in days, with pricing and progress you can actually audit.
        </motion.p>

        <motion.div {...rise(1.05)} className="mt-10 flex flex-wrap items-center gap-4">
          <Magnetic>
            <ButtonLink href="/#contact" variant="light" arrow>
              Start a project
            </ButtonLink>
          </Magnetic>
          <ButtonLink href="/#staffing" variant="ghost" className="py-3.5">
            Hire talent
          </ButtonLink>
        </motion.div>
      </motion.div>
    </section>
  );
}

function HeroBackdrop({ artY }: { artY: MotionValue<number> }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <div className="bg-grid mask-radial absolute inset-0" />

      {/* Blueprint animation, large and faint on the right like a background video. */}
      <motion.div
        style={{ y: artY }}
        className="absolute top-1/2 right-[-18rem] w-[min(68rem,110vw)] -translate-y-1/2 opacity-35 sm:right-[-12rem] lg:right-[-6rem] lg:opacity-60"
      >
        <HeroEmblem className="h-auto w-full" />
      </motion.div>

      {/* Dark scrim, heaviest behind the text on the left. */}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(11_21_38/0.96)_0%,rgb(11_21_38/0.78)_45%,rgb(11_21_38/0.35)_100%)]" />

      {/* Soft blue glow in the top-right corner. */}
      <motion.div
        className="absolute -top-72 -right-40 size-[47rem] rounded-full bg-[radial-gradient(circle,rgb(91_127_220/0.3)_0%,rgb(91_127_220/0.06)_45%,transparent_70%)]"
        animate={{ x: [0, -40, 0], y: [0, 30, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="absolute inset-x-0 bottom-0 h-px bg-white/10" />
    </div>
  );
}
