import type { Metadata } from "next";

/** The one permanent production domain. Never use the vercel.app host in public URLs. */
export const SITE_URL = "https://negotiationarchitecture.com";
export const SITE_NAME = "Negotiation Architecture®";
export const LOCALE = "en_GB";
export const LANGUAGE = "en-GB";
export const LINKEDIN_URL = "https://www.linkedin.com/in/dr-tarun-rochwani-9a5a0753";

export type PageKey = "home" | "about" | "methodology" | "programmes" | "founder" | "contact" | "privacy" | "terms";

type PageSeo = {
  path: string;
  title: string;
  description: string;
  /** Short label used for breadcrumbs and the sharing image. */
  name: string;
  ogType?: "website" | "profile";
  priority: number;
  changeFrequency: "monthly" | "yearly";
};

/** Approved titles and descriptions (SEO handover brief, sections 5 and 6). */
export const PAGES: Record<PageKey, PageSeo> = {
  home: {
    path: "/",
    name: "Home",
    title: "Negotiation Training & Coaching — Negotiation Architecture®",
    description:
      "Research-informed negotiation training, executive coaching and advisory. Develop strategic judgement and negotiation capability with Negotiation Architecture®.",
    priority: 1,
    changeFrequency: "monthly",
  },
  about: {
    path: "/about",
    name: "About",
    title: "About Negotiation Architecture® — Negotiation Science",
    description:
      "Discover the philosophy behind Negotiation Architecture®, combining negotiation science, strategic preparation and behavioural awareness.",
    priority: 0.8,
    changeFrequency: "monthly",
  },
  methodology: {
    path: "/negotiation-architecture",
    name: "Methodology",
    title: "Strategic Negotiation Framework — Negotiation Architecture®",
    description:
      "Explore a research-informed, five-stage strategic negotiation framework: Understand, Analyse, Design, Engage and Achieve.",
    priority: 0.9,
    changeFrequency: "monthly",
  },
  programmes: {
    path: "/advisory-programmes",
    name: "Programmes & Advisory",
    title: "Negotiation Coaching, Training & Certification",
    description:
      "Explore executive negotiation coaching, corporate training, negotiation certification, readiness diagnostics and the She Negotiates initiative.",
    priority: 0.9,
    changeFrequency: "monthly",
  },
  founder: {
    path: "/founder",
    name: "The Founder",
    title: "Dr. Tarun Rochwani — Executive Negotiation & Leadership Coach",
    description:
      "Meet Dr. Tarun Rochwani, executive negotiation coach and founder of Negotiation Architecture®, with over 25 years of leadership across 26 countries.",
    ogType: "profile",
    priority: 0.8,
    changeFrequency: "monthly",
  },
  contact: {
    path: "/contact",
    name: "Contact",
    title: "Contact Negotiation Architecture®",
    description:
      "Connect with Negotiation Architecture® for executive advisory, negotiation coaching, certification and corporate team development.",
    priority: 0.7,
    changeFrequency: "yearly",
  },
  privacy: {
    path: "/privacy-policy",
    name: "Privacy Policy",
    title: "Privacy Policy — Negotiation Architecture®",
    description:
      "Read the Negotiation Architecture® Privacy Policy to understand how personal information is collected, used and protected.",
    priority: 0.3,
    changeFrequency: "yearly",
  },
  terms: {
    path: "/terms",
    name: "Terms of Service",
    title: "Terms of Service — Negotiation Architecture®",
    description: "Read the terms governing the use of the Negotiation Architecture® website, programmes and services.",
    priority: 0.3,
    changeFrequency: "yearly",
  },
};

export const absoluteUrl = (path: string) => `${SITE_URL}${path === "/" ? "/" : path}`;

/** Page-specific title, description, canonical, Open Graph and Twitter metadata. */
export function pageMetadata(key: PageKey): Metadata {
  const page = PAGES[key];
  const url = absoluteUrl(page.path);
  const image = {
    url: `${SITE_URL}/og/${key}`,
    width: 1200,
    height: 630,
    alt: key === "founder" ? "Dr. Tarun Rochwani — Founder | Executive Negotiation & Leadership Coach, Negotiation Architecture®" : `${page.name} — ${SITE_NAME}`,
  };

  return {
    title: { absolute: page.title },
    description: page.description,
    alternates: { canonical: url },
    openGraph: {
      type: page.ogType ?? "website",
      url,
      title: page.title,
      description: page.description,
      siteName: SITE_NAME,
      locale: LOCALE,
      images: [image],
      ...(page.ogType === "profile" ? { firstName: "Tarun", lastName: "Rochwani" } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
      images: [image],
    },
  };
}

/** BreadcrumbList for an inner page. */
export function breadcrumbJsonLd(key: PageKey) {
  const page = PAGES[key];
  return {
    "@type": "BreadcrumbList",
    "@id": `${absoluteUrl(page.path)}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: page.name, item: absoluteUrl(page.path) },
    ],
  };
}

/** Serialise JSON-LD safely for an inline script tag. */
export const jsonLdScript = (data: object) => ({
  __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c"),
});
