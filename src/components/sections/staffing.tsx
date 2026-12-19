"use client";

import { CircleCheck, Clock, Target } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useId, useState, type KeyboardEvent } from "react";

import { ButtonLink } from "@/components/ui/button";
import { Marquee } from "@/components/ui/marquee";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { engagementModels, roles } from "@/lib/content";
import { EASE_OUT, spring } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function Staffing() {
  const [activeIndex, setActiveIndex] = useState(0);
  const baseId = useId();
  const model = engagementModels[activeIndex];

  // Roving arrow-key navigation per the WAI-ARIA tabs pattern.
  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const delta = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
    if (delta === undefined) return;
    event.preventDefault();
    const next = (activeIndex + delta + engagementModels.length) % engagementModels.length;
    setActiveIndex(next);
    document.getElementById(`${baseId}-tab-${next}`)?.focus();
  }

  return (
    <section id="staffing" className="section-pad relative overflow-hidden bg-white">
      <div className="container-page">
        <SectionHeading
          align="center"
          eyebrow="Staffing models"
          title={
            <>
              The right people, on the <span className="text-brand-500">terms</span> that fit.
            </>
          }
          description="From a single specialist for a sprint to a fully managed delivery pod—every engagement comes with practitioner-led vetting and a replacement guarantee."
        />

        <Reveal delay={0.1} className="mt-16 grid gap-6 lg:grid-cols-[18rem_1fr]">
          <div
            role="tablist"
            aria-label="Engagement models"
            aria-orientation="vertical"
            onKeyDown={handleKeyDown}
            className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0"
          >
            {engagementModels.map((m, i) => {
              const selected = i === activeIndex;
              return (
                <button
                  key={m.id}
                  id={`${baseId}-tab-${i}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls={`${baseId}-panel`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveIndex(i)}
                  className={cn(
                    "relative isolate flex shrink-0 items-center gap-4 rounded-lg px-5 py-4 text-left transition-colors duration-300",
                    selected ? "text-fg" : "text-muted hover:bg-paper hover:text-fg",
                  )}
                >
                  {selected && (
                    <motion.span
                      layoutId="staffing-tab"
                      transition={spring}
                      className="surface absolute inset-0 -z-10 rounded-lg !border-brand-400 shadow-card"
                    />
                  )}
                  <span
                    className={cn(
                      "font-mono text-xs transition-colors",
                      selected ? "text-brand-600" : "text-subtle",
                    )}
                  >
                    0{i + 1}
                  </span>
                  <span className="font-semibold">{m.label}</span>
                </button>
              );
            })}
          </div>

          <div
            id={`${baseId}-panel`}
            role="tabpanel"
            aria-labelledby={`${baseId}-tab-${activeIndex}`}
            className="relative min-h-[22rem] overflow-hidden rounded-lg border border-line bg-paper p-8 md:p-10"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={model.id}
                initial={{ opacity: 0, x: 24, filter: "blur(6px)" }}
                animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, x: -24, filter: "blur(6px)" }}
                transition={{ duration: 0.45, ease: EASE_OUT }}
                className="relative grid gap-10 md:grid-cols-[1.3fr_1fr]"
              >
                <div>
                  <p className="eyebrow">{model.label}</p>
                  <h3 className="mt-5 text-2xl font-bold tracking-[-0.02em] text-fg md:text-3xl">{model.title}</h3>
                  <p className="mt-4 leading-relaxed text-muted">{model.description}</p>

                  <ul className="mt-8 flex flex-col gap-3">
                    {model.points.map((point, i) => (
                      <motion.li
                        key={point}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.15 + i * 0.07, duration: 0.4, ease: EASE_OUT }}
                        className="flex items-center gap-3 text-fg/85"
                      >
                        <CircleCheck className="size-4.5 shrink-0 text-brand-500" aria-hidden />
                        {point}
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-4">
                  <InfoTile icon={Target} label="Best for" value={model.bestFor} />
                  <InfoTile icon={Clock} label="Speed" value={model.timeline} accent />
                  <ButtonLink href="/#contact" arrow className="mt-auto w-full justify-between">
                    Request talent
                  </ButtonLink>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>

      <div className="mt-24 flex flex-col gap-4">
        <Reveal>
          <p className="container-page mb-4 text-center text-xs font-bold tracking-[0.2em] text-subtle uppercase">Roles we place</p>
        </Reveal>
        <Marquee duration={45}>
          {roles.map((role) => (
            <Chip key={role} tone="brand">
              {role}
            </Chip>
          ))}
        </Marquee>
      </div>
    </section>
  );
}

function InfoTile({
  icon: Icon,
  label,
  value,
  accent = false,
}: {
  icon: typeof Clock;
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div className="rounded-md border border-line bg-white p-5">
      <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-subtle uppercase">
        <Icon className={cn("size-3.5", accent ? "text-sky-600" : "text-brand-500")} aria-hidden />
        {label}
      </p>
      <p className={cn("mt-2 font-semibold", accent ? "text-sky-700" : "text-fg")}>{value}</p>
    </div>
  );
}

function Chip({ children, tone }: { children: string; tone?: "brand" }) {
  return (
    <span
      className={cn(
        "rounded-full border px-5 py-2.5 text-sm whitespace-nowrap transition-colors",
        tone === "brand"
          ? "border-brand-400/30 bg-brand-50 text-brand-700 hover:border-brand-400"
          : "border-line bg-paper text-fg/80 hover:border-line-strong",
      )}
    >
      {children}
    </span>
  );
}
