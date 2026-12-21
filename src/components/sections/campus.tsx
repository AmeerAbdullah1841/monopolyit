import { GraduationCap } from "lucide-react";

import { ButtonLink } from "@/components/ui/button";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/reveal";
import { campusFeatures, lmsServices, type Feature } from "@/lib/content";

/** Campus, our own learning management system, and the services we offer around it. */
export function Campus() {
  return (
    <section id="campus" className="section-pad relative overflow-hidden bg-ink-900 text-white">
      {/* Soft blue glow behind the heading. */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[30rem] w-[60rem] -translate-x-1/2 rounded-full bg-brand-500/20 blur-3xl"
      />

      <div className="container-page relative">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-end">
          <div>
            <Reveal>
              <p className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-sky-300 uppercase">
                <GraduationCap className="size-4" aria-hidden />
                Learning management
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-6 text-[clamp(1.9rem,4.2vw,3.25rem)] leading-[1.06] font-bold tracking-[-0.025em] text-balance">
                Meet <span className="text-sky-300">Campus</span>, our learning platform.
              </h2>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-5 max-w-[50ch] text-[1.0625rem] leading-[1.7] text-pretty text-white/70">
                Campus is the learning management system (LMS) we built and run. Universities, colleges, training
                providers and companies use it to deliver courses, run assessments and track learner progress, and we
                handle the setup, migration and support.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.2} className="flex flex-wrap gap-3 lg:justify-end">
            <ButtonLink href="/#contact" variant="light" arrow>
              Request a Campus demo
            </ButtonLink>
          </Reveal>
        </div>

        <Stagger className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-5" stagger={0.08}>
          {campusFeatures.map((feature) => (
            <StaggerItem key={feature.title} className="h-full">
              <FeatureCard feature={feature} />
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal delay={0.1} className="mt-16 rounded-lg border border-white/10 bg-white/[0.03] p-8 md:p-10">
          <p className="text-xs font-bold tracking-[0.2em] text-white/60 uppercase">Our LMS services</p>
          <ol className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {lmsServices.map((service, i) => (
              <li key={service.title}>
                <span className="font-mono text-xs text-sky-300">0{i + 1}</span>
                <h3 className="mt-2 font-semibold">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">{service.description}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

function FeatureCard({ feature }: { feature: Feature }) {
  const Icon = feature.icon;
  return (
    <div className="h-full rounded-lg border border-white/10 bg-white/[0.04] p-6 transition-colors duration-300 hover:border-sky-300/40 hover:bg-white/[0.07]">
      <span className="inline-flex size-11 items-center justify-center rounded-md border border-sky-300/30 bg-sky-400/10 text-sky-300">
        <Icon className="size-5" strokeWidth={1.75} aria-hidden />
      </span>
      <h3 className="mt-5 font-semibold">{feature.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-white/65">{feature.description}</p>
    </div>
  );
}
