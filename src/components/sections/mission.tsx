import { Plus, Square } from "lucide-react";

import { IconBadge } from "@/components/ui/icon-badge";
import { Stagger, StaggerItem } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { principles } from "@/lib/content";
import { cn } from "@/lib/utils";

export function Mission() {
  return (
    <section id="mission" className="section-pad relative bg-white">
      <div className="container-page">
        <SectionHeading
          align="center"
          eyebrow="Why we exist"
          title={
            <>
              Our mission <span className="text-brand-500">&amp;</span> operating principles
            </>
          }
          description="We optimise for outcomes you can audit: roles filled that stay filled, roadmaps that ship, and advice with no vendor strings attached."
        />

        <Stagger className="mt-16 grid gap-6 md:grid-cols-2" stagger={0.15}>
          {principles.map((card) => {
            const sky = card.accent === "sky";
            return (
              <StaggerItem key={card.title} className="h-full">
                <SpotlightCard glow={sky ? "rgb(59 188 216 / 0.10)" : undefined} className="h-full p-8 md:p-10">
                  <IconBadge icon={card.icon} accent={card.accent} />
                  <h3 className="mt-7 text-2xl font-bold tracking-[-0.02em] text-fg">{card.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{card.description}</p>
                  <ul className="mt-7 flex flex-col gap-3.5">
                    {card.points.map((point, i) => {
                      const Marker = i === 0 ? Plus : Square;
                      // Last marker flips to the other blue, echoing the two-tone logo.
                      const useSky = i === card.points.length - 1 ? !sky : sky;
                      return (
                        <li key={point} className="flex items-start gap-3 text-[0.95rem] text-fg/85">
                          <Marker className={cn("mt-1 size-4 shrink-0", useSky ? "text-sky-600" : "text-brand-500")} strokeWidth={2} aria-hidden />
                          {point}
                        </li>
                      );
                    })}
                  </ul>
                </SpotlightCard>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
