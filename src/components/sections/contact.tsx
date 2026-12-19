import { Mail, MapPin, Phone, type LucideIcon } from "lucide-react";

import { Reveal, Stagger, StaggerItem } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { site } from "@/lib/site";

import { ContactForm } from "./contact-form";

const channels: { icon: LucideIcon; label: string; value: string; href?: string }[] = [
  { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
  { icon: Phone, label: "Phone", value: site.phone, href: `tel:${site.phone.replace(/[^+\d]/g, "")}` },
  { icon: MapPin, label: "Coverage", value: site.location },
];

export function Contact() {
  return (
    <section id="contact" className="section-pad relative overflow-hidden border-t border-line bg-paper">

      <div className="container-page grid gap-14 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
        <div>
          <SectionHeading
            eyebrow="Start a conversation"
            title={
              <>
                Tell us what you’re building. <span className="text-brand-500">We’ll bring the people.</span>
              </>
            }
            description="Share a project, a role, or just a problem. A principal consultant—not a sales rep—will come back with options, timelines, and honest pricing."
          />

          <Stagger className="mt-10 flex flex-col gap-4" delay={0.2}>
            {channels.map(({ icon: Icon, label, value, href }) => {
              const body = (
                <>
                  <span className="flex size-11 items-center justify-center rounded-md border border-brand-400/35 bg-white text-brand-600 transition-colors duration-300 group-hover:border-brand-500 group-hover:bg-brand-500 group-hover:text-white">
                    <Icon className="size-4.5" aria-hidden />
                  </span>
                  <span>
                    <span className="block text-xs font-bold tracking-[0.2em] text-subtle uppercase">{label}</span>
                    <span className="mt-0.5 block font-medium text-fg transition-colors group-hover:text-brand-600">{value}</span>
                  </span>
                </>
              );
              return (
                <StaggerItem key={label}>
                  {href ? (
                    <a href={href} className="group flex items-center gap-4">
                      {body}
                    </a>
                  ) : (
                    <div className="group flex items-center gap-4">{body}</div>
                  )}
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>

        <Reveal delay={0.15}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
