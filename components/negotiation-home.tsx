"use client";

import { source, stages } from "@/lib/negotiation-content";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { CONTACT_EMAIL, OFFICE_NAME, OFFICE_ADDRESS_LINES } from "@/lib/contact";
import founderPortraitPhoto from "../public/web-image/founder-portrait.jpeg";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BaseHeroBanner } from "./base-hero-banner";
import { ClosingCta } from "./closing-cta";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, BookOpen, Mail, MapPin, Menu, Users, Wrench, X } from "lucide-react";

// =========================================================================
// SECTION 1: HEADER & NAVIGATION
// =========================================================================

// Single source of truth for site navigation — used by the header (desktop +
// mobile) and the footer so the menus can never drift apart.
const NAV_LINKS = [
  { label: "Home", href: "/", group: "explore" },
  { label: "About", href: "/about", group: "explore" },
  { label: "Methodology", href: "/negotiation-architecture", group: "explore" },
  { label: "Programmes & Advisory", href: "/advisory-programmes", group: "engage" },
  { label: "The Founder", href: "/founder", group: "explore" },
  { label: "Contact", href: "/contact", group: "engage" },
] as const;

const TAGLINE = "Structure. Precision. Influence by Design.";

export function SiteHeader({ hideDuringHero = false }: { hideDuringHero?: boolean }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [withinHeroSequence, setWithinHeroSequence] = useState(false);

  useEffect(() => {
    if (!hideDuringHero) return;
    const hero = document.getElementById("hero");
    if (!hero) return;

    let frame = 0;
    const updateVisibility = () => {
      frame = 0;
      const bounds = hero.getBoundingClientRect();
      // Show navigation at the start and end of the desktop scroll sequence.
      // The mobile video has no pinned scroll runway, so reveal it after the hero.
      const sequenceEnd = window.matchMedia("(min-width: 768px)").matches
        ? window.innerHeight + 1
        : 0;
      setWithinHeroSequence(bounds.top < -24 && bounds.bottom > sequenceEnd);
    };
    const scheduleUpdate = () => {
      if (!frame) frame = requestAnimationFrame(updateVisibility);
    };
    const observer = new ResizeObserver(scheduleUpdate);
    observer.observe(hero);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    scheduleUpdate();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [hideDuringHero]);

  const hidden = withinHeroSequence && !mobileOpen;

  const navLinks = NAV_LINKS;
  const pathname = usePathname();
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-5 focus:py-2.5 focus:text-sm focus:text-[#111827]">Skip to content</a>
      <header inert={hidden} data-hidden={hidden} className="site-header fixed top-0 left-0 w-full z-50 bg-[#080E1B] border-b border-white/[0.08]">
        <motion.div
          initial={{ y: -16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-[1400px] mx-auto px-4 sm:px-10 h-20 flex items-center justify-between gap-3"
        >
          {/* Brand Monogram & Wordmark */}
          <Link href="/" className="flex min-w-0 shrink-0 items-center gap-2.5 sm:gap-3.5 group" onClick={() => setMobileOpen(false)}>
            <div className="relative w-8 h-8 shrink-0 flex items-center justify-center">
              <Image
                src="/images/brand/na-monogram-white.png"
                alt="NA Monogram"
                width={36}
                height={36}
                className="object-contain"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="text-white font-sans font-bold text-sm sm:text-[15px] tracking-[0.14em] uppercase leading-tight group-hover:text-[#C89B59] transition-colors">
                Negotiation
              </span>
              <span className="text-[#C89B59] font-sans font-bold text-xs sm:text-[13px] tracking-[0.14em] uppercase leading-tight">
                Architecture<sup className="text-[9px] font-normal">®</sup>
              </span>
              <small className="mt-1 whitespace-nowrap font-sans text-[9px] sm:text-[10px] tracking-[0.06em] sm:tracking-[0.08em] text-slate-400">{TAGLINE}</small>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-4 xl:gap-6 text-sm font-sans font-medium text-slate-200">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="relative py-1 hover:text-[#C89B59] transition-colors group"
              >
                {link.label}
                <span
                  className={`absolute bottom-0 left-0 w-full h-[2px] bg-[#C89B59] origin-left transition-transform duration-300 ease-out ${
                    isActive(link.href) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            ))}
          </nav>

          {/* Right Action CTA */}
          <div className="flex shrink-0 items-center gap-4">
            <Link
              href="/contact"
              className="bg-[#C89B59] hover:bg-[#D9AB64] px-5 sm:px-6 py-2.5 rounded-full transition-all hidden xl:flex whitespace-nowrap items-center gap-2 shadow-sm hover:shadow-md text-white font-sans font-medium text-sm tracking-normal"
            >
              <span>Start a conversation</span>
            </Link>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden flex h-11 w-11 items-center justify-center text-white hover:text-[#C89B59] transition-colors"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </motion.div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            id="mobile-navigation"
            role="navigation"
            aria-label="Mobile navigation"
            className="fixed inset-x-0 top-20 z-40 max-h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain bg-[#080E1B] border-b border-white/10 px-6 py-6 lg:hidden"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-slate-200 hover:text-[#C89B59] font-sans font-medium py-2 text-base border-b border-white/5"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="w-full mt-2 bg-[#C89B59] text-white font-medium py-3 rounded-full text-sm flex items-center justify-center gap-2"
              >
                <span>Start a conversation</span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}


// =========================================================================
// SHARED SECTION PRIMITIVES
// =========================================================================

export function SectionIntro({
  title,
  lede,
  dark = false,
  className = "",
}: {
  title: React.ReactNode;
  lede?: string;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={`max-w-2xl ${className}`}>
      <h2
        className={`font-serif text-4xl sm:text-5xl font-normal leading-[1.1] ${
          dark ? "text-white" : "text-[#111827]"
        }`}
      >
        {title}
      </h2>
      {lede && (
        <p
          className={`mt-5 font-sans text-base sm:text-lg leading-relaxed ${
            dark ? "text-slate-300" : "text-slate-600"
          }`}
        >
          {lede}
        </p>
      )}
    </div>
  );
}

export function PrimaryButton({ onClick, children }: { onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className="inline-flex items-center gap-2 bg-[#C89B59] hover:bg-[#D9AB64] px-7 py-3 rounded-full transition-colors cursor-pointer text-white font-sans font-medium text-sm tracking-normal"
    >
      <span>{children}</span>
      <ArrowRight className="w-4 h-4" />
    </button>
  );
}

export function TextLink({
  onClick,
  href,
  dark = false,
  children,
}: {
  onClick?: () => void;
  href?: string;
  dark?: boolean;
  children: React.ReactNode;
}) {
  const cls = `inline-flex items-center gap-1.5 font-sans text-sm font-semibold transition-colors cursor-pointer ${
    dark ? "text-[#C89B59] hover:text-[#D9AB64]" : "text-[#A8741F] hover:text-[#8F6218]"
  }`;
  if (href) {
    return (
      <Link href={href} className={cls}>
        <span>{children}</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </Link>
    );
  }
  return (
    <button onClick={onClick} className={cls}>
      <span>{children}</span>
      <ArrowRight className="w-3.5 h-3.5" />
    </button>
  );
}

// =========================================================================
// HOME SECTIONS — Final Pravartak approved copy (lib/source-content.json)
// =========================================================================

const home = source.home;

/** V13 trust strip shown directly below the hero. */
export function PillarsBar() {
  const pillars = [
    {
      title: "Research-informed",
      subtitle: "Grounded in doctoral inquiry.",
      icon: BookOpen,
    },
    {
      title: "Human-centred",
      subtitle: "Strategy that accounts for people, interests and relationships.",
      icon: Users,
    },
    {
      title: "Practical by design",
      subtitle: "Preparation, application and reflection. Never theory alone.",
      icon: Wrench,
    },
  ];

  return (
    <section className="relative z-20 w-full bg-white py-4 sm:py-7">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
        <div className="grid grid-cols-1 divide-y divide-slate-200/70 md:grid-cols-3 md:gap-6 md:divide-y-0 lg:gap-8">
          {pillars.map((item) => {
            const Icon = item.icon;
            return (
            <div
              key={item.title}
              className="flex min-w-0 items-start gap-3.5 py-5 md:px-4 md:py-3 lg:px-6"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#C89B59]/10 text-[#C89B59]">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
              <h4 className="font-sans text-base font-semibold leading-snug text-[#111827]">
                {item.title}
              </h4>
              <p className="mt-1 font-sans text-sm leading-relaxed text-slate-600">
                {item.subtitle}
              </p>
              </div>
            </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}


export function WhatIsSection() {
  return (
    <section id="why" aria-labelledby="why-heading" className="w-full bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-16 xl:gap-20">
          <div className="min-w-0">
            <p className="mb-5 font-sans text-sm font-semibold uppercase tracking-wider text-[#A8741F]">Why Negotiation Architecture</p>
            <h2 id="why-heading" className="font-serif text-4xl font-normal leading-[1.1] tracking-tight text-[#111827] sm:text-5xl">
              {home[4].text}
            </h2>
            <p className="mt-8 border-l-2 border-[#C89B59] pl-5 font-sans text-base leading-relaxed text-balance text-[#111827] sm:mt-10 sm:pl-6 sm:text-lg">
              {home[5].text}
            </p>
          </div>

          <div className="min-w-0 font-sans text-slate-600 lg:pt-10">
            <p className="text-base leading-relaxed sm:text-lg">{home[6].text}</p>
            <p className="mt-5 text-base leading-relaxed sm:text-lg">{home[7].text}</p>
            <Link href="/founder" className="mt-7 inline-flex min-h-11 items-center gap-2 font-sans text-sm font-semibold text-[#A8741F] transition-colors hover:text-[#8F6218] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8741F]">
              Meet the founder <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 sm:mt-16">
          {[[8, "Rigour"], [10, "Intention"], [12, "Durable value"]].map(([index, label]) => (
            <article key={label} className="min-w-0 rounded-2xl border border-slate-200 bg-white p-7 sm:p-8">
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#A8741F]">{label}</p>
              <h3 className="mt-5 font-serif text-2xl text-[#111827]">{home[index as number].text}</h3>
              <p className="mt-3 font-sans text-sm sm:text-base leading-relaxed text-slate-600">{home[(index as number) + 1].text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/** A concise introduction to the full five-stage methodology. */
export function StructureTeaserSection() {
  return (
    <section id="framework" aria-labelledby="framework-heading" className="w-full scroll-mt-20 bg-[#080E1B] py-14 text-white sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-12">
        <p className="mb-4 font-sans text-sm font-semibold uppercase tracking-wider text-[#C89B59]">The proprietary methodology</p>
        <h2 id="framework-heading" className="max-w-4xl text-balance font-serif text-4xl font-normal leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[56px]">
          {home[14].text}
        </h2>
        <ol aria-label="The five stages of negotiation" className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-3 font-sans text-lg text-slate-300 sm:mt-7 sm:gap-x-4 sm:text-2xl">
          {stages.map((stage, index) => (
            <li key={stage.name} className="inline-flex items-center gap-3 sm:gap-4">
              {index > 0 && <ArrowRight className="h-4 w-4 shrink-0 text-[#C89B59]" aria-hidden="true" />}
              <span>{stage.name}</span>
            </li>
          ))}
        </ol>
        <p className="mt-3 max-w-3xl font-sans text-base leading-relaxed text-slate-300 sm:text-lg">{home[15].text}</p>
        <Link href="/negotiation-architecture" className="mt-7 inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-[#C89B59]/70 px-7 py-3.5 font-sans text-sm font-medium text-white transition-colors hover:border-[#C89B59] hover:bg-[#C89B59]/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C89B59] sm:mt-8">
          Explore the full methodology
          <ArrowRight className="h-4 w-4 text-[#C89B59]" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

const APPLICATION_CONTEXTS = [
  { title: "Leadership & teams", text: "Navigate competing priorities. Influence decisions. Build alignment." },
  { title: "Business & professional life", text: "Prepare for agreements, partnerships, stakeholder conversations and difficult discussions." },
  { title: "Everyday relationships", text: "Express interests. Manage disagreement. Find constructive ways forward." },
];

export function ApplicationsSection() {
  return (
    <section id="applications" aria-labelledby="applications-heading" className="w-full scroll-mt-20 bg-[#F8F9FA] py-16 sm:py-24">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-12">
        <div className="grid items-end gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <p className="mb-5 font-sans text-sm font-semibold uppercase tracking-wider text-[#A8741F]">Where it applies</p>
            <h2 id="applications-heading" className="max-w-3xl text-balance font-serif text-4xl font-normal leading-[1.1] tracking-tight text-[#111827] sm:text-5xl lg:text-[56px]">One discipline. Many human contexts.</h2>
            <p className="mt-6 font-sans text-base leading-relaxed text-slate-600 sm:text-xl">The principles travel across roles, industries and relationships.</p>
          </div>
          <p className="max-w-sm font-sans text-base leading-relaxed text-slate-600 sm:text-lg">Negotiation shapes commercial deals. It also shapes leadership, collaboration and change.</p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3 sm:mt-14">
          {APPLICATION_CONTEXTS.map(context => (
            <article key={context.title} className="min-w-0 rounded-2xl border border-slate-200 bg-white p-7 sm:p-8">
              <span aria-hidden="true" className="mb-7 block h-0.5 w-8 bg-[#A8741F]" />
              <h3 className="font-serif text-2xl font-medium leading-tight text-[#111827] sm:text-[28px]">{context.title}</h3>
              <p className="mt-4 font-sans text-base leading-relaxed text-slate-600">{context.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const ENGAGEMENT_OPTIONS = [
  { label: "Individual", title: "Executive Coaching & Advisory", text: "Focused support to prepare for important conversations and strengthen personal capability.", action: "Explore coaching" },
  { label: "Learning pathway", title: "Negotiation Programmes", text: "Structured learning in strategic judgement, behavioural awareness and practical skill.", action: "Explore programmes" },
  { label: "Organisations", title: "Corporate & Team Development", text: "Workshops and tailored learning that strengthen how teams prepare, communicate and decide.", action: "Explore team learning" },
];

export function EngagementSection() {
  return (
    <section aria-labelledby="engagement-heading" className="bg-[#F6F2EA] py-16 sm:py-24">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-12">
        <p className="mb-5 font-sans text-sm font-semibold uppercase tracking-wider text-[#A8741F]">Ways to engage</p>
        <h2 id="engagement-heading" className="max-w-4xl text-balance font-serif text-4xl font-normal leading-[1.1] tracking-tight text-[#111827] sm:text-5xl lg:text-[56px]">Learn the system. Apply it to what matters.</h2>
        <p className="mt-6 font-sans text-base leading-relaxed text-slate-600 sm:text-xl">From a single conversation to an entire team.</p>
        <div className="mt-10 grid gap-6 md:grid-cols-3 sm:mt-14">
          {ENGAGEMENT_OPTIONS.map(option => (
            <article key={option.title} className="flex min-w-0 flex-col rounded-2xl border border-[#E4DFD5] bg-white p-7 sm:p-8">
              <p className="font-sans text-sm font-semibold uppercase tracking-wider text-[#A8741F]">{option.label}</p>
              <h3 className="mt-7 font-serif text-2xl font-medium leading-tight text-[#111827] sm:text-[28px]">{option.title}</h3>
              <p className="mt-4 grow font-sans text-base leading-relaxed text-slate-600">{option.text}</p>
              <Link href="/advisory-programmes#learning-formats" className="mt-8 inline-flex min-h-11 items-center gap-2 self-start border-b border-[#C89B59] font-sans text-sm font-medium text-[#111827] transition-colors hover:text-[#A8741F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8741F] sm:mt-10">
                {option.action}<ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ResearchSection() {
  return (
    <section aria-labelledby="research-heading" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-12">
        <p className="mb-5 font-sans text-sm font-semibold uppercase tracking-wider text-[#A8741F]">Research &amp; thinking</p>
        <h2 id="research-heading" className="max-w-4xl text-balance font-serif text-4xl font-normal leading-[1.1] tracking-tight text-[#111827] sm:text-5xl lg:text-[56px]">Grounded in inquiry. Made useful in practice.</h2>
        <p className="mt-6 max-w-3xl font-sans text-base leading-relaxed text-slate-600 sm:text-xl">Negotiation Architecture draws on doctoral research, established scholarship and professional experience.</p>
        <Link href="/negotiation-architecture#research" className="mt-5 inline-flex min-h-11 items-center gap-2 border-b border-[#C89B59] font-sans text-sm font-medium text-[#111827] transition-colors hover:text-[#A8741F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8741F]">
          Explore the research <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

export function PerspectiveSection() {
  return (
    <section id="founder" className="w-full bg-[#F6F2EA] text-[#111827] py-20 sm:py-24 relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-7 lg:order-2 flex flex-col justify-center">
            <p className="mb-4 font-sans text-sm font-semibold uppercase tracking-wider text-[#A8741F]">The founder</p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[52px] font-normal leading-[1.1] text-[#111827] mb-6">
              Dr. Tarun Rochwani
            </h2>
            <div className="space-y-4 mb-7 font-sans text-slate-600 text-base sm:text-lg leading-relaxed">
              <p>Bringing structure to complex negotiations. Keeping people at the centre.</p>
              <p>More than 25 years of leading and steering multidisciplinary teams across 26 countries, spanning procurement, supply chain, construction, real estate and facilities management.</p>
            </div>
            <div>
              <TextLink href="/founder">About the founder</TextLink>
            </div>
          </div>

          <div className="lg:col-span-5 lg:order-1 flex justify-center lg:justify-start">
            <div
              className="relative w-full max-w-95 rounded-md overflow-hidden border border-[#E4DFD5] bg-[#ECE7DE]"
              style={{ aspectRatio: "976 / 1600" }}
            >
              <Image
                src={founderPortraitPhoto}
                alt="Dr. Tarun Rochwani standing in a dark suit in a bright architectural hall"
                fill
                sizes="(max-width: 480px) calc(100vw - 48px), 380px"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// =========================================================================
// FOOTER
// =========================================================================

const FOOTER_LINKS = {
  explore: NAV_LINKS.filter((link) => link.group === "explore"),
  engage: NAV_LINKS.filter((link) => link.group === "engage"),
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Service", href: "/terms" },
  ],
};

const footerHeading = "mb-4 font-sans text-sm font-semibold uppercase tracking-[0.14em] text-[#C89B59] sm:mb-5";
const footerLink = "inline-flex min-h-11 items-center text-white decoration-[#C89B59] underline-offset-8 transition-colors hover:text-[#E2BD82] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C89B59]";

export function SiteFooter() {
  const year = 2026;

  return (
    <footer className="w-full border-t border-white/15 bg-[#050A14] text-white">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10 lg:px-12">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-12 sm:gap-x-8 sm:py-16 lg:grid-cols-12">
          {/* Brand */}
          <div className="col-span-2 min-w-0 lg:col-span-4 lg:pr-8">
            <Link href="/" className="group inline-flex max-w-full items-center gap-3 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C89B59]">
              <Image src="/images/brand/na-monogram-white.png" alt="NA Monogram" width={36} height={36} className="object-contain" />
              <span className="font-sans text-sm font-bold uppercase tracking-[0.08em] text-white sm:tracking-[0.14em]">
                Negotiation <span className="text-[#C89B59]">Architecture</span><sup className="text-[9px] font-normal">®</sup>
              </span>
            </Link>
            <p className="mt-6 max-w-sm font-serif text-xl leading-snug text-white">Advancing the science and practice of negotiation.</p>
            <p className="mt-4 max-w-sm font-sans text-sm leading-relaxed tracking-[0.06em] text-[#D8BE96]">{TAGLINE}</p>
            <Link
              href="/contact"
              className="group mt-7 inline-flex min-h-12 items-center rounded-full border border-[#C89B59]/70 px-6 py-3 font-sans text-sm font-semibold text-white transition-colors hover:border-[#E2BD82] hover:bg-[#C89B59]/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C89B59]"
            >
              Start a conversation
            </Link>
          </div>

          <nav aria-label="Explore" className="min-w-0 lg:col-span-2">
            <h4 className={footerHeading}>Explore</h4>
            <ul className="space-y-1 font-sans text-base text-white">
              {FOOTER_LINKS.explore.map((link) => <li key={link.href}><Link href={link.href} className={footerLink}>{link.label}</Link></li>)}
            </ul>
          </nav>
          <nav aria-label="Engage" className="min-w-0 lg:col-span-2">
            <h4 className={footerHeading}>Engage</h4>
            <ul className="space-y-1 font-sans text-base text-white">
              {FOOTER_LINKS.engage.map((link) => <li key={link.href}><Link href={link.href} className={footerLink}>{link.label}</Link></li>)}
            </ul>
          </nav>

          <div className="col-span-2 min-w-0 lg:col-span-4 lg:border-l lg:border-white/15 lg:pl-8">
            <h4 className={footerHeading}>Contact</h4>
            <ul className="space-y-2 font-sans text-base text-white">
              <li>
                <a href={`mailto:${CONTACT_EMAIL}`} className={`${footerLink} max-w-full gap-2.5`}>
                  <Mail className="h-4 w-4 shrink-0 text-[#C89B59]" aria-hidden="true" />
                  <span className="min-w-0 break-words [overflow-wrap:anywhere]">{CONTACT_EMAIL}</span>
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#C89B59]" aria-hidden="true" />
                Mumbai, India
              </li>
            </ul>
            <address className="mt-5 border-t border-white/15 pt-5 font-sans text-base not-italic leading-relaxed text-white">
              <strong className="mb-2 block font-semibold text-white">{OFFICE_NAME}</strong>
              {OFFICE_ADDRESS_LINES.map(line => <span key={line} className="block">{line}</span>)}
            </address>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/20 py-6 font-sans text-sm leading-relaxed text-white lg:flex-row lg:items-center lg:justify-between lg:gap-10">
          <span className="max-w-3xl">© {year} {OFFICE_NAME}. All rights reserved. Negotiation Architecture® is a registered trademark in India.</span>
          <nav aria-label="Legal" className="flex shrink-0 flex-wrap items-center gap-x-6 gap-y-1">
            {FOOTER_LINKS.legal.map((link) => <Link key={link.href} href={link.href} className={footerLink}>{link.label}</Link>)}
          </nav>
        </div>
      </div>
    </footer>
  );
}

// =========================================================================
// MAIN HOME PAGE EXPORT
// =========================================================================

export function NegotiationHome() {
  return (
    <div className="min-h-screen bg-[#080E1B] text-[#111827]">
      <SiteHeader hideDuringHero />
      <main id="main">
        <h1 className="sr-only">{home[0].text}</h1>
        <BaseHeroBanner />
        <PillarsBar />
        <WhatIsSection />
        <StructureTeaserSection />
        <ApplicationsSection />
        <EngagementSection />
        <ResearchSection />
        <PerspectiveSection />
        <ClosingCta />
      </main>
      <SiteFooter />
    </div>
  );
}
