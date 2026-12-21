import { BriefcaseBusiness, ChevronDown, CircleCheck, Clock, Mail, MapPin } from "lucide-react";

import { buttonStyles } from "@/components/ui/button";
import { IconBadge } from "@/components/ui/icon-badge";
import { Stagger, StaggerItem } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { jobs, type Job } from "@/lib/content";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

/** Email is the only way to apply: CVs go to the company inbox with the job title as the subject. */
function applySubject(job: Job) {
  return `Application: ${job.title}`;
}

/** Opens the visitor's email app with the address and subject line filled in. */
function applyHref(job: Job) {
  return `mailto:${site.email}?subject=${encodeURIComponent(applySubject(job))}`;
}

export function Careers() {
  return (
    <section id="careers" className="section-pad relative bg-paper">
      <div className="container-page">
        <SectionHeading
          align="center"
          eyebrow="Careers"
          title={
            <>
              Build what&apos;s next <span className="text-brand-500">with us</span>
            </>
          }
          description={`We're hiring practitioners who like hard problems and clear ownership. Remote-first, with real client work from your first week. To apply, email your CV to ${site.email}.`}
        />

        <Stagger className="mt-16 grid gap-6 lg:grid-cols-2" stagger={0.15}>
          {jobs.map((job) => (
            <StaggerItem key={job.id} className="h-full">
              <JobCard job={job} />
            </StaggerItem>
          ))}
        </Stagger>

        <HowToApply />
      </div>
    </section>
  );
}

function JobCard({ job }: { job: Job }) {
  const sky = job.accent === "sky";

  return (
    <SpotlightCard
      glow={sky ? "rgb(59 188 216 / 0.10)" : undefined}
      className="flex h-full flex-col bg-white p-8 md:p-10"
    >
      <div className="flex items-start gap-5">
        <IconBadge icon={job.icon} accent={job.accent} />
        <div>
          <p className={cn("text-xs font-semibold tracking-[0.2em] uppercase", sky ? "text-sky-700" : "text-brand-600")}>
            {job.team}
          </p>
          <h3 className="mt-1.5 text-2xl font-bold tracking-[-0.02em] text-fg">{job.title}</h3>
        </div>
      </div>

      <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
        <Meta icon={MapPin}>{job.location}</Meta>
        <Meta icon={Clock}>{job.type}</Meta>
        <Meta icon={BriefcaseBusiness}>{job.experience}</Meta>
      </ul>

      <p className="mt-5 leading-relaxed text-muted">{job.summary}</p>

      <ul className="mt-6 flex flex-wrap gap-2">
        {job.skills.map((skill) => (
          <li key={skill} className="rounded-full border border-line bg-paper px-3 py-1 text-xs font-medium text-fg/80">
            {skill}
          </li>
        ))}
      </ul>

      {/* Native <details> keeps the full description accessible without extra JS. */}
      <details className="group mt-7 border-t border-line pt-5">
        <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-fg hover:text-brand-600 [&::-webkit-details-marker]:hidden">
          Role details
          <ChevronDown className="size-4 transition-transform duration-300 group-open:rotate-180" aria-hidden />
        </summary>
        <div className="mt-5 grid gap-6">
          <Checklist title="What you'll do" items={job.responsibilities} sky={sky} />
          <Checklist title="What we're looking for" items={job.requirements} sky={sky} />
        </div>
      </details>

      <div className="mt-auto pt-8">
        <a href={applyHref(job)} className={buttonStyles({ arrow: true, className: "w-full justify-between" })}>
          Email your CV
          <span className="inline-flex size-9 items-center justify-center rounded-full bg-white/20" aria-hidden>
            <Mail className="size-4" />
          </span>
        </a>
        <p className="mt-3 text-center text-sm text-muted">
          Send to <span className="font-semibold text-fg">{site.email}</span> · Subject: &ldquo;{applySubject(job)}&rdquo;
        </p>
      </div>
    </SpotlightCard>
  );
}

function Meta({ icon: Icon, children }: { icon: typeof MapPin; children: string }) {
  return (
    <li className="flex items-center gap-1.5">
      <Icon className="size-4 text-subtle" aria-hidden />
      {children}
    </li>
  );
}

function Checklist({ title, items, sky }: { title: string; items: string[]; sky: boolean }) {
  return (
    <div>
      <p className="text-xs font-semibold tracking-[0.2em] text-subtle uppercase">{title}</p>
      <ul className="mt-3 flex flex-col gap-2.5">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-3 text-[0.95rem] text-fg/85">
            <CircleCheck className={cn("mt-0.5 size-4 shrink-0", sky ? "text-sky-600" : "text-brand-500")} aria-hidden />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** The one place that spells out how to apply: by email only. */
function HowToApply() {
  return (
    <div className="mx-auto mt-12 flex max-w-3xl flex-col items-center gap-5 rounded-lg border border-brand-400/30 bg-brand-50 p-8 text-center md:flex-row md:text-left">
      <IconBadge icon={Mail} shape="circle" />
      <div>
        <p className="font-bold text-fg">How to apply</p>
        <p className="mt-1.5 leading-relaxed text-muted">
          We accept applications by email only. Send your CV to{" "}
          <a href={`mailto:${site.email}`} className="font-semibold text-brand-600 hover:underline">
            {site.email}
          </a>{" "}
          with the job title in the subject line. Don&apos;t see your role? Send your CV anyway and we&apos;ll keep you in
          mind.
        </p>
      </div>
    </div>
  );
}
