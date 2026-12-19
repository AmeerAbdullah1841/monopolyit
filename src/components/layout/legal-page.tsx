import type { ReactNode } from "react";

import { Reveal } from "@/components/ui/reveal";

interface LegalPageProps {
  title: string;
  updated: string;
  children: ReactNode;
}

/** Shared shell for plain-text legal pages. */
export function LegalPage({ title, updated, children }: LegalPageProps) {
  return (
    <section className="relative pt-36 pb-24">
      <div className="container-page max-w-3xl">
        <Reveal>
          <p className="eyebrow">Legal</p>
          <h1 className="mt-6 text-4xl font-bold tracking-[-0.025em] text-fg md:text-5xl">{title}</h1>
          <p className="mt-3 text-sm text-subtle">Last updated {updated}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mt-12 flex flex-col gap-6 leading-relaxed text-muted [&_h2]:mt-6 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-fg">
            {children}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
