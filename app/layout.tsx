import type { Metadata } from "next";
import "./globals.css";

import { SmoothScrollProvider } from "@/components/smooth-scroll";

const SITE_URL = "https://negotiationarchitecture.com";
const OG_IMAGE = { url: `${SITE_URL}/assets/images/og-negotiation-architecture.jpg`, alt: "Negotiation Architecture® by Dr. Tarun Rochwani" };

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Dr. Tarun Rochwani | Negotiation Architecture & Advisory", template: "%s | Negotiation Architecture®" },
  description:
    "Negotiation Architecture is a system for leading high-stakes conversations, navigating complexity, engineering optimal outcomes and shaping superior commercial agreements.",
  authors: [{ name: "Dr. Tarun Rochwani" }],
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/`,
    title: "Dr. Tarun Rochwani | Negotiation Architecture & Advisory",
    description: "Negotiation is more than a conversation. It is a system. Design the outcome before you enter the room.",
    images: [OG_IMAGE],
    siteName: "Negotiation Architecture®",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dr. Tarun Rochwani | Negotiation Architecture & Advisory",
    description: "Negotiation is more than a conversation. It is a system. Design the outcome before you enter the room.",
    images: [OG_IMAGE],
  },
};

export const viewport = {
  themeColor: "#080E1B",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: "Negotiation Architecture",
      inLanguage: "en-IN",
      publisher: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Dr. Tarun Rochwani",
      url: `${SITE_URL}/`,
      jobTitle: "Negotiation Advisor and Leadership Consultant",
      description: "Founder of Negotiation Architecture®. Bringing structure to complex negotiations. Keeping people at the centre.",
      worksFor: { "@id": `${SITE_URL}/#business` },
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#business`,
      name: "NegoScience Leadership Consulting",
      url: "https://negotiationarchitecture.com/",
      description: "Negotiation advisory, leadership consulting, executive coaching and negotiation capability programmes.",
      founder: { "@id": `${SITE_URL}/#person` },
      areaServed: [
        { "@type": "Country", name: "India" },
        { "@type": "Place", name: "Middle East" },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN">
      <body className="bg-white text-[#111827] antialiased selection:bg-[#C89B59]/25 selection:text-slate-900">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <SmoothScrollProvider>
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
