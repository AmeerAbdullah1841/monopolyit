import Link from "next/link";

import { Logo } from "@/components/ui/logo";
import { site } from "@/lib/site";

import { NewsletterForm } from "./newsletter-form";

const columns = [
  {
    title: "Services",
    links: [
      { label: "IT consulting", href: "/#services" },
      { label: "AI engineering", href: "/#services" },
      { label: "Product development", href: "/#services" },
      { label: "University accreditation", href: "/#services" },
      { label: "Campus LMS", href: "/#campus" },
      { label: "Staff augmentation", href: "/#staffing" },
      { label: "Dedicated teams", href: "/#staffing" },
      { label: "Direct hire", href: "/#staffing" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Approach", href: "/#approach" },
      { label: "Mission", href: "/#mission" },
      { label: "Careers", href: "/#careers" },
      { label: "Contact", href: "/#contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy policy", href: "/privacy" },
      { label: "Terms of service", href: "/terms" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative bg-ink-900 text-white">

      <div className="container-page grid gap-12 py-16 md:grid-cols-[1.4fr_2fr] md:gap-16">
        <div className="flex flex-col gap-6">
          <Logo tone="dark" />
          <p className="max-w-sm text-sm leading-relaxed text-white/65">
            We pair senior IT consulting with technically vetted talent so you can plan confidently, staff quickly,
            and deliver without the guesswork.
          </p>
          <NewsletterForm />
        </div>

        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
          {columns.map((column) => (
            <div key={column.title}>
              <p className="eyebrow !text-white">{column.title}</p>
              <ul className="mt-5 flex flex-col gap-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="group relative text-sm text-white/65 transition-colors hover:text-white"
                    >
                      {link.label}
                      <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-brand-400 transition-transform duration-300 group-hover:scale-x-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="container-page flex flex-col gap-4 border-t border-white/10 py-8 text-sm text-white/50 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
        <div className="flex flex-col gap-1 sm:items-end">
          <a href={`mailto:${site.email}`} className="text-brand-300 transition-colors hover:text-white">
            {site.email}
          </a>
          <a href={`tel:${site.phone.replace(/[^+\d]/g, "")}`} className="transition-colors hover:text-white">
            {site.phone}
          </a>
        </div>
      </div>
    </footer>
  );
}
