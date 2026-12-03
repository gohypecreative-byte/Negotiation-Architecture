import type { Metadata } from "next";
import "./globals.css";

import { SmoothScrollProvider } from "@/components/smooth-scroll";
import { CONTACT_EMAIL, OFFICE_NAME } from "@/lib/contact";
import { LANGUAGE, LINKEDIN_URL, LOCALE, PAGES, SITE_NAME, SITE_URL, jsonLdScript } from "@/lib/seo";

// Vercel preview deployments must never be indexed. Production stays indexable;
// any *.vercel.app host additionally receives `X-Robots-Tag: noindex` (next.config.ts).
const isIndexable = process.env.VERCEL_ENV === undefined || process.env.VERCEL_ENV === "production";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: PAGES.home.title, template: `%s — ${SITE_NAME}` },
  description: PAGES.home.description,
  applicationName: SITE_NAME,
  authors: [{ name: "Dr. Tarun Rochwani", url: `${SITE_URL}/founder` }],
  creator: "Dr. Tarun Rochwani",
  publisher: OFFICE_NAME,
  robots: isIndexable
    ? { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } }
    : { index: false, follow: false },
  openGraph: { siteName: SITE_NAME, locale: LOCALE, type: "website" },
  twitter: { card: "summary_large_image" },
  // Search Console / Bing ownership tokens are supplied by the owner's accounts via env vars.
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } : undefined,
  },
};

export const viewport = {
  themeColor: "#080E1B",
};

// Site-wide identity graph: Person → Organization → Brand → WebSite.
const jsonLd = {
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      alternateName: "Negotiation Architecture",
      description: PAGES.home.description,
      inLanguage: LANGUAGE,
      publisher: { "@id": `${SITE_URL}/#organization` },
      about: { "@id": `${SITE_URL}/#brand` },
    },
    {
      "@type": "Brand",
      "@id": `${SITE_URL}/#brand`,
      name: SITE_NAME,
      alternateName: "Negotiation Architecture",
      slogan: "Structure. Precision. Influence by Design.",
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/images/brand/negotiation-architecture-logo.png`,
    },
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": `${SITE_URL}/#organization`,
      name: OFFICE_NAME,
      legalName: OFFICE_NAME,
      url: `${SITE_URL}/`,
      email: CONTACT_EMAIL,
      logo: `${SITE_URL}/images/brand/negotiation-architecture-logo.png`,
      image: `${SITE_URL}/images/brand/negotiation-architecture-logo.png`,
      description: "Negotiation training, executive negotiation coaching, advisory and certification under the Negotiation Architecture® brand.",
      brand: { "@id": `${SITE_URL}/#brand` },
      founder: { "@id": `${SITE_URL}/#person` },
      areaServed: [
        { "@type": "Country", name: "India" },
        { "@type": "Country", name: "United Arab Emirates" },
        { "@type": "Place", name: "Gulf Cooperation Council" },
      ],
      knowsAbout: ["Negotiation training", "Executive negotiation coaching", "Strategic negotiation framework", "Procurement negotiation", "Negotiation certification"],
      contactPoint: { "@type": "ContactPoint", contactType: "enquiries", email: CONTACT_EMAIL, url: `${SITE_URL}/contact` },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Dr. Tarun Rochwani",
      givenName: "Tarun",
      familyName: "Rochwani",
      honorificPrefix: "Dr.",
      url: `${SITE_URL}/founder`,
      image: `${SITE_URL}/web-image/dr-tarun-rochwani-founder.jpg`,
      jobTitle: "Founder | Executive Negotiation & Leadership Coach",
      description: "Founder, Negotiation Architecture®. Executive negotiation & leadership coach with over 25 years of senior leadership across 26 countries.",
      worksFor: { "@id": `${SITE_URL}/#organization` },
      sameAs: [LINKEDIN_URL],
      alumniOf: { "@type": "CollegeOrUniversity", name: "Clermont Business School", address: { "@type": "PostalAddress", addressCountry: "FR" } },
      hasCredential: {
        "@type": "EducationalOccupationalCredential",
        name: "Doctorate in Business Administration (DBA)",
        credentialCategory: "degree",
        recognizedBy: { "@type": "CollegeOrUniversity", name: "Clermont Business School" },
      },
      knowsAbout: ["Negotiation", "Emotional intelligence", "Conflict resolution", "Supply chain", "Real estate development", "Facilities management", "Procurement"],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang={LANGUAGE}>
      <body className="bg-white text-[#111827] antialiased selection:bg-[#C89B59]/25 selection:text-slate-900">
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(jsonLd)} />
        <SmoothScrollProvider>
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
