import { Marquee } from "@/components/ui/marquee";
import { technologies } from "@/lib/content";
import { STRIP_HEIGHT } from "@/lib/layout";

/**
 * White strip under the hero with the technologies we work with scrolling
 * past as large grey wordmarks. Sized so it peeks in at the bottom of the
 * first screen.
 */
export function TechStrip() {
  return (
    <section
      aria-label="Technologies we work with"
      style={{ height: STRIP_HEIGHT }}
      className="flex items-center border-b border-line bg-white"
    >
      <Marquee duration={40} className="w-full">
        {technologies.map((tech) => (
          <span
            key={tech}
            className="flex items-center border-r border-line px-[clamp(1.75rem,3.5vw,3.25rem)] text-[clamp(1.4rem,2.4vw,2rem)] font-bold tracking-[-0.02em] whitespace-nowrap text-ink-900/35 transition-colors duration-300 hover:text-brand-500"
          >
            {tech}
          </span>
        ))}
      </Marquee>
    </section>
  );
}
