"use client";

import { motion, useReducedMotion, type Transition } from "motion/react";

import { EASE_OUT } from "@/lib/motion";

const draw = (delay: number, duration = 1.6): Transition => ({
  pathLength: { delay, duration, ease: EASE_OUT },
  opacity: { delay, duration: 0.3 },
});

const C = 200; // viewBox centre

/** Points of an equilateral triangle inscribed in a circle of radius `r`. */
function triangle(r: number, rotation: number) {
  return Array.from({ length: 3 }, (_, i) => {
    const angle = ((rotation + i * 120) * Math.PI) / 180;
    return `${C + r * Math.cos(angle)},${C + r * Math.sin(angle)}`;
  }).join(" ");
}

const nodes = [
  { cx: C, cy: C - 150 },
  { cx: C + 150, cy: C },
  { cx: C, cy: C + 150 },
  { cx: C - 150, cy: C },
];

/**
 * Line-art blueprint drawn behind the hero text. The rings draw themselves
 * in, then the dashed ring and the orbiting dot keep turning slowly.
 * Purely decorative, so it is hidden from screen readers.
 */
export function HeroEmblem({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  const initial = reduce ? false : { pathLength: 0, opacity: 0 };
  const animateTo = { pathLength: 1, opacity: 1 };

  return (
    <svg viewBox="0 0 400 400" className={className} fill="none" aria-hidden>
      <defs>
        <linearGradient id="emblem-blue" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#bccdf6" />
          <stop offset="100%" stopColor="#5b7fdc" stopOpacity="0.4" />
        </linearGradient>
        <radialGradient id="emblem-core" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#3bbcd8" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#3bbcd8" stopOpacity="0" />
        </radialGradient>
        <filter id="emblem-blur" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>

      {/* Crosshair */}
      <motion.line x1="0" y1={C} x2="400" y2={C} stroke="#3bbcd8" strokeOpacity="0.3" strokeWidth="0.75"
        initial={initial} animate={animateTo} transition={draw(0.3, 1.4)} />
      <motion.line x1={C} y1="0" x2={C} y2="400" stroke="#3bbcd8" strokeOpacity="0.15" strokeWidth="0.75"
        initial={initial} animate={animateTo} transition={draw(0.4, 1.4)} />

      {/* Outer ring */}
      <motion.circle cx={C} cy={C} r="150" stroke="#3bbcd8" strokeOpacity="0.7" strokeWidth="1"
        initial={initial} animate={animateTo} transition={draw(0.2, 2)} />

      {/* Rotating dashed ring */}
      <g className="origin-center animate-spin-slow [transform-box:view-box]">
        <circle cx={C} cy={C} r="118" stroke="#3bbcd8" strokeOpacity="0.35" strokeDasharray="3 9" />
      </g>

      {/* Interlocking triangles */}
      <motion.polygon points={triangle(170, -90)} stroke="#3bbcd8" strokeOpacity="0.4" strokeWidth="0.75"
        initial={initial} animate={animateTo} transition={draw(0.6, 2.2)} />
      <motion.polygon points={triangle(170, 90)} stroke="#3bbcd8" strokeOpacity="0.25" strokeWidth="0.75"
        initial={initial} animate={animateTo} transition={draw(0.8, 2.2)} />

      {/* Core */}
      <circle cx={C} cy={C} r="72" fill="url(#emblem-core)" />
      <motion.circle cx={C} cy={C} r="72" stroke="#3bbcd8" strokeOpacity="0.5" strokeWidth="0.75"
        initial={initial} animate={animateTo} transition={draw(1, 1.6)} />

      {/* Blue diamond with a soft pulsing glow */}
      <polygon points="200,128 240,200 200,272 160,200" stroke="#8fabef" strokeWidth="3" strokeOpacity="0.45"
        filter="url(#emblem-blur)" className="animate-pulse-soft origin-center [transform-box:fill-box]" />
      <motion.polygon points="200,128 240,200 200,272 160,200" stroke="url(#emblem-blue)" strokeWidth="1.25"
        strokeLinejoin="round" initial={initial} animate={animateTo} transition={draw(1.2, 1.8)} />
      <motion.polyline points="160,200 200,232 240,200" stroke="#8fabef" strokeOpacity="0.6" strokeWidth="0.75"
        initial={initial} animate={animateTo} transition={draw(1.6, 1.2)} />

      {/* Cardinal nodes */}
      {nodes.map((node, i) => (
        <motion.circle
          key={i}
          {...node}
          r="3"
          className="fill-ink-900 stroke-sky-400"
          strokeWidth="1"
          initial={reduce ? false : { scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 1.4 + i * 0.12, type: "spring", stiffness: 400, damping: 18 }}
        />
      ))}

      {/* Orbiting satellite */}
      <g className="origin-center animate-spin-slower [transform-box:view-box]">
        <circle cx={C} cy={C - 150} r="4" fill="#8fabef" />
        <circle cx={C} cy={C - 150} r="10" fill="#8fabef" fillOpacity="0.15" />
      </g>
    </svg>
  );
}
