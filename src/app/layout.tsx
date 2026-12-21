import type { Metadata, Viewport } from "next";
import { Cabin, JetBrains_Mono } from "next/font/google";

import { HelpDesk } from "@/components/chat/help-desk";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { site } from "@/lib/site";

import "./globals.css";

const cabin = Cabin({ variable: "--font-cabin", subsets: ["latin"], display: "swap" });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — IT ${site.tagline}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  keywords: [
    "IT consulting",
    "IT staffing",
    "staff augmentation",
    "dedicated teams",
    "direct hire",
    "cloud consulting",
    "AI engineering",
    "product development",
    "university accreditation",
    "NSA CAE designation",
  ],
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} — IT ${site.tagline}`,
    description: site.description,
    url: site.url,
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#0b1526",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${cabin.variable} ${jetbrains.variable}`}>
      <body className="min-h-dvh font-sans antialiased">
        <a
          href="#main"
          className="fixed top-3 left-3 z-[60] -translate-y-20 rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <HelpDesk />
      </body>
    </html>
  );
}
