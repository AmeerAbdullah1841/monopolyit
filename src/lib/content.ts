import {
  BadgeCheck,
  BookOpenCheck,
  BrainCircuit,
  BriefcaseBusiness,
  Building2,
  ChartColumnIncreasing,
  ClipboardCheck,
  ChartNoAxesCombined,
  Cloud,
  Compass,
  Crosshair,
  GraduationCap,
  Handshake,
  KeyRound,
  Layers,
  ListChecks,
  Rocket,
  ShieldCheck,
  Smartphone,
  UserCheck,
  UsersRound,
  type LucideIcon,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */

export type Practice = "consulting" | "staffing";

export interface Service {
  title: string;
  description: string;
  icon: LucideIcon;
  practice: Practice;
  highlights: string[];
}

export const services: Service[] = [
  {
    title: "IT strategy & consulting",
    description:
      "Technology roadmaps, architecture reviews, and vendor selection grounded in your budget, your risk profile, and what your team can actually run.",
    icon: Compass,
    practice: "consulting",
    highlights: ["Roadmaps", "Architecture review", "Vendor selection"],
  },
  {
    title: "Cloud & infrastructure",
    description:
      "Migration planning, cost optimisation, and platform engineering across AWS, Azure, and GCP—with observability and runbooks from day one.",
    icon: Cloud,
    practice: "consulting",
    highlights: ["Migrations", "FinOps", "Platform engineering"],
  },
  {
    title: "Security & compliance",
    description:
      "Gap assessments, SOC 2 / ISO 27001 readiness, and secure SDLC practices that hold up under audit and real-world pressure.",
    icon: ShieldCheck,
    practice: "consulting",
    highlights: ["SOC 2", "ISO 27001", "Secure SDLC"],
  },
  {
    title: "AI engineering",
    description:
      "Production-grade AI, not demos: LLM features, RAG over your own data, and agents wired into your systems, with evaluations, guardrails, and cost controls built in.",
    icon: BrainCircuit,
    practice: "consulting",
    highlights: ["LLM apps & RAG", "AI agents", "Evals & guardrails"],
  },
  {
    title: "Product development",
    description:
      "From discovery to launch: we design, build, and ship web and mobile products in short releases, so you see working software every sprint instead of a status report.",
    icon: Rocket,
    practice: "consulting",
    highlights: ["MVPs", "Web & mobile apps", "UX design"],
  },
  {
    title: "University accreditation",
    description:
      "We guide colleges and universities through state program approvals and NSA Centers of Academic Excellence (CAE) designation, from curriculum mapping to a submission-ready application.",
    icon: GraduationCap,
    practice: "consulting",
    highlights: ["NSA CAE-CD / CO / R", "State approvals", "Curriculum mapping"],
  },
  {
    title: "Learning management (LMS)",
    description:
      "Online learning on Campus, our own LMS: we set it up for your institution or team, move your existing courses across, and support your instructors and learners after launch.",
    icon: BookOpenCheck,
    practice: "consulting",
    highlights: ["Campus LMS", "Course migration", "Training & support"],
  },
  {
    title: "Staff augmentation",
    description:
      "Pre-vetted engineers, analysts, and architects who plug into your rituals and tooling within days—not the usual hiring quarter.",
    icon: UsersRound,
    practice: "staffing",
    highlights: ["Contract", "Contract-to-hire", "Nearshore"],
  },
  {
    title: "Dedicated delivery teams",
    description:
      "A cross-functional pod—lead, engineers, QA, and delivery manager—accountable for outcomes, with transparent velocity and burn reporting.",
    icon: Layers,
    practice: "staffing",
    highlights: ["Squads", "Managed delivery", "SLAs"],
  },
  {
    title: "Direct hire & executive search",
    description:
      "Permanent placements from senior ICs to CTOs, backed by technical screening our consultants run themselves and a 90-day guarantee.",
    icon: UserCheck,
    practice: "staffing",
    highlights: ["Permanent", "Leadership", "90-day guarantee"],
  },
];

/* ------------------------------------------------------------------ */
/* Stats                                                               */
/* ------------------------------------------------------------------ */

export interface Stat {
  value: number;
  suffix?: string;
  label: string;
  icon: LucideIcon;
}

export const stats: Stat[] = [
  { value: 250, suffix: "+", label: "Consultants placed", icon: BriefcaseBusiness },
  { value: 95, suffix: "%", label: "Client retention rate", icon: Handshake },
  { value: 72, suffix: "h", label: "Average time to shortlist", icon: BadgeCheck },
  { value: 60, suffix: "+", label: "Companies served", icon: Building2 },
];

/* ------------------------------------------------------------------ */
/* Staffing engagement models                                          */
/* ------------------------------------------------------------------ */

export interface EngagementModel {
  id: string;
  label: string;
  title: string;
  description: string;
  bestFor: string;
  timeline: string;
  points: string[];
}

export const engagementModels: EngagementModel[] = [
  {
    id: "contract",
    label: "Contract",
    title: "Flexible capacity, on demand",
    description:
      "Bring in specialists for a sprint, a migration, or a spike in demand. Scale up or down with two weeks’ notice.",
    bestFor: "Project peaks, niche skills, backfills",
    timeline: "Shortlist in 72 hours",
    points: ["Hourly or monthly billing", "Replacement guarantee", "Your tools, your rituals"],
  },
  {
    id: "contract-to-hire",
    label: "Contract-to-hire",
    title: "Try the fit before you commit",
    description:
      "Work with a consultant for 3–6 months, then convert them to a full-time employee with no additional placement fee.",
    bestFor: "Critical roles where culture fit matters",
    timeline: "Convert after 90 days",
    points: ["Zero conversion fee", "Performance check-ins", "Reduced hiring risk"],
  },
  {
    id: "dedicated-team",
    label: "Dedicated team",
    title: "A pod that owns the outcome",
    description:
      "A managed, cross-functional team with a delivery lead who reports on velocity, quality, and budget every sprint.",
    bestFor: "New products, platform rebuilds, modernisation",
    timeline: "Team live in 2–3 weeks",
    points: ["Delivery manager included", "Sprint-level reporting", "Knowledge transfer built in"],
  },
  {
    id: "direct-hire",
    label: "Direct hire",
    title: "Permanent talent, technically vetted",
    description:
      "We source, screen, and close permanent hires—from senior engineers to technology leadership—on a success-fee basis.",
    bestFor: "Long-term headcount and leadership roles",
    timeline: "Offers in 3–5 weeks",
    points: ["Success-based fee", "Technical interviews by practitioners", "90-day guarantee"],
  },
];

/* ------------------------------------------------------------------ */
/* Delivery approach                                                   */
/* ------------------------------------------------------------------ */

export interface Phase {
  title: string;
  description: string;
  duration: string;
  deliverables: string[];
  metric: { value: string; label: string };
}

export const phases: Phase[] = [
  {
    title: "Discover & define",
    description:
      "We map your goals, systems, and team gaps—then agree on outcomes, constraints, and what “done” looks like before anyone writes a line of code.",
    duration: "1–2 weeks",
    deliverables: ["Needs assessment", "Skills matrix", "Success metrics"],
    metric: { value: "360°", label: "Visibility" },
  },
  {
    title: "Match & design",
    description:
      "Solution blueprints and hand-picked talent. Every candidate is technically interviewed by a practitioner who has done the job.",
    duration: "72 hours – 2 weeks",
    deliverables: ["Candidate shortlist", "Solution design", "Engagement plan"],
    metric: { value: "3%", label: "Of applicants make the bench" },
  },
  {
    title: "Onboard & deliver",
    description:
      "Structured onboarding, clear ownership, and weekly reporting on progress, quality, and spend—so there are no late-stage surprises.",
    duration: "Engagement length",
    deliverables: ["Onboarding kit", "Weekly reports", "Quality reviews"],
    metric: { value: "Zero", label: "Ambiguous handoffs" },
  },
  {
    title: "Scale & evolve",
    description:
      "Quarterly reviews, team adjustments, and knowledge transfer so your organisation keeps the capability after we step back.",
    duration: "Ongoing",
    deliverables: ["QBRs", "Scaling plan", "Knowledge base"],
    metric: { value: "95%", label: "Client retention" },
  },
];

/* ------------------------------------------------------------------ */
/* Expertise (marquee)                                                 */
/* ------------------------------------------------------------------ */

export const roles = [
  "Solutions Architects",
  "Full-stack Engineers",
  "DevOps & SRE",
  "Data Engineers",
  "Cloud Architects",
  "Security Analysts",
  "QA Automation",
  "Product Managers",
  "Scrum Masters",
  "ML Engineers",
  "Business Analysts",
  "UI/UX Designers",
];

export const technologies = [
  "AWS",
  "Azure",
  "Google Cloud",
  "Kubernetes",
  "Terraform",
  "React",
  "Next.js",
  "Node.js",
  ".NET",
  "Java",
  "Python",
  "Snowflake",
  "Salesforce",
  "ServiceNow",
  "SAP",
  "Databricks",
];

/* ------------------------------------------------------------------ */
/* Mission & principles                                                */
/* ------------------------------------------------------------------ */

export interface PrincipleCard {
  title: string;
  description: string;
  icon: LucideIcon;
  accent: "brand" | "sky";
  points: string[];
}

export const principles: PrincipleCard[] = [
  {
    title: "Our mission",
    description:
      "Give growing organisations access to senior technology expertise and proven talent—without the overhead, delays, or guesswork of traditional hiring.",
    icon: ListChecks,
    accent: "brand",
    points: [
      "Transparent pricing—rates, margins, and timelines spelled out early.",
      "Every candidate screened by an engineer, not a keyword filter.",
      "Advice that is independent of the tools and vendors we recommend.",
    ],
  },
  {
    title: "Our goal",
    description:
      "Be the partner you call first—because the people we place and the plans we write keep delivering long after the engagement ends.",
    icon: Crosshair,
    accent: "sky",
    points: [
      "Placements that last: measured by retention, not just fills.",
      "Knowledge transfer built into every consulting engagement.",
      "Partnerships that survive audits, re-orgs, and roadmap shifts.",
    ],
  },
];

export const whyUs = [
  { icon: ChartNoAxesCombined, label: "Outcome-based reporting" },
  { icon: ShieldCheck, label: "Background-checked talent" },
  { icon: Handshake, label: "Single point of accountability" },
];

/* ------------------------------------------------------------------ */
/* Campus (our learning management platform)                           */
/* ------------------------------------------------------------------ */

export interface Feature {
  title: string;
  description: string;
  icon: LucideIcon;
}

export const campusFeatures: Feature[] = [
  {
    title: "Courses & content",
    description: "Build courses from videos, documents and lessons, organised into modules learners move through at their own pace.",
    icon: BookOpenCheck,
  },
  {
    title: "Assessments & grading",
    description: "Quizzes, assignments and exams with grading in one place, so instructors spend less time on paperwork.",
    icon: ClipboardCheck,
  },
  {
    title: "Progress & reports",
    description: "See who is enrolled, who is falling behind and how each course is performing.",
    icon: ChartColumnIncreasing,
  },
  {
    title: "Roles & access",
    description: "Separate views for admins, instructors and learners, with secure sign-in for every user.",
    icon: KeyRound,
  },
  {
    title: "Learn anywhere",
    description: "Works in any modern browser on desktop, tablet or phone.",
    icon: Smartphone,
  },
];

/** What we do around the platform, in the order a typical rollout happens. */
export const lmsServices = [
  { title: "Setup & branding", description: "Campus configured with your name, logo, programmes and user roles." },
  { title: "Course migration", description: "Your existing courses, materials and learner records moved across." },
  { title: "Course design", description: "Help turning classroom material into engaging online courses." },
  { title: "Training & support", description: "Onboarding for admins and instructors, and ongoing help after launch." },
];

/* ------------------------------------------------------------------ */
/* Careers (open positions)                                            */
/* ------------------------------------------------------------------ */

export interface Job {
  id: string;
  title: string;
  team: string;
  icon: LucideIcon;
  accent: "brand" | "sky";
  location: string;
  type: string;
  experience: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
  skills: string[];
}

export const jobs: Job[] = [
  {
    id: "ai-engineer",
    title: "AI Engineer",
    team: "AI engineering",
    icon: BrainCircuit,
    accent: "brand",
    location: "Remote",
    type: "Full-time",
    experience: "3+ years",
    summary:
      "Design and ship production LLM features for our clients: RAG over their own data, AI agents wired into real systems, and the evaluations and guardrails that keep them reliable.",
    responsibilities: [
      "Build LLM-powered features, RAG pipelines and agents from prototype to production.",
      "Set up evaluations, guardrails and cost monitoring for every AI feature you ship.",
      "Integrate AI services with client APIs, databases and cloud platforms.",
      "Explain trade-offs clearly to client stakeholders and teammates.",
    ],
    requirements: [
      "3+ years of software engineering, with at least 1 year shipping LLM or ML features.",
      "Strong Python or TypeScript, and experience with REST APIs and cloud services.",
      "Hands-on work with vector databases, embeddings and prompt design.",
      "Clear written communication in English.",
    ],
    skills: ["Python", "TypeScript", "LLM APIs", "RAG", "Vector DBs", "AWS / Azure"],
  },
  {
    id: "soc-analyst",
    title: "SOC Analyst",
    team: "Security & compliance",
    icon: ShieldCheck,
    accent: "sky",
    location: "Remote",
    type: "Full-time · Shift-based",
    experience: "2+ years",
    summary:
      "Monitor, triage and respond to security events for our clients, turning alerts into clear incident reports and better detections.",
    responsibilities: [
      "Monitor SIEM and EDR alerts, then triage, investigate and escalate incidents.",
      "Document incidents and write clear reports for technical and business readers.",
      "Tune detection rules to cut false positives and close coverage gaps.",
      "Support SOC 2 and ISO 27001 evidence collection and audits.",
    ],
    requirements: [
      "2+ years in a SOC, incident response or security operations role.",
      "Hands-on experience with a SIEM (e.g. Splunk, Microsoft Sentinel) and EDR tools.",
      "Solid grasp of networking, Windows and Linux logs, and MITRE ATT&CK.",
      "Security+, CySA+ or a similar certification is a plus.",
    ],
    skills: ["SIEM", "EDR", "Incident response", "MITRE ATT&CK", "Threat hunting", "Log analysis"],
  },
];

/* ------------------------------------------------------------------ */
/* Contact form                                                        */
/* ------------------------------------------------------------------ */

export const contactInterests = [
  "IT consulting",
  "AI engineering",
  "Product development",
  "University accreditation",
  "Learning management (Campus)",
  "Staff augmentation",
  "Dedicated team",
  "Direct hire",
  "Not sure yet",
] as const;

export type ContactField = "name" | "email" | "company" | "interest" | "message";
