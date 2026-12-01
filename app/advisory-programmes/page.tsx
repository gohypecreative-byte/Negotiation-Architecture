import type { Metadata } from "next";
import { ProgramsPage } from "@/components/site-pages";
import { SITE_URL, absoluteUrl, breadcrumbJsonLd, jsonLdScript, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("programmes");

const PAGE_URL = absoluteUrl("/advisory-programmes");
const provider = { "@id": `${SITE_URL}/#organization` };

const services = [
  ["executive-advisory", "Executive Advisory", "Commercial negotiation advisory and strategic negotiation consulting for complex commercial and leadership negotiations.", "#executive-coaching-advisory"],
  ["one-to-one-coaching", "One-to-One Negotiation Coaching", "Personal executive negotiation coaching with orientation, pre-session assessment and focused coaching sessions.", "#executive-coaching-advisory"],
  ["readiness-diagnostic", "Negotiation Readiness Diagnostic", "A negotiation assessment of preparation, priorities and capability before an important negotiation.", "#executive-coaching-advisory"],
  ["corporate-team-development", "Corporate & Team Development", "Corporate negotiation training, workshops and tailored learning that strengthen how teams prepare, communicate and decide.", "#corporate-team-development"],
  ["she-negotiates", "She Negotiates", "A complimentary initiative supporting negotiation training and empowerment for women.", "#she-negotiates"],
] as const;

const jsonLd = {
  "@graph": [
    breadcrumbJsonLd("programmes"),
    ...services.map(([id, name, description, anchor]) => ({
      "@type": "Service",
      "@id": `${PAGE_URL}#${id}`,
      name,
      description,
      serviceType: name,
      url: `${PAGE_URL}${anchor}`,
      provider,
      brand: { "@id": `${SITE_URL}/#brand` },
      areaServed: ["India", "United Arab Emirates", "Online"],
    })),
    {
      "@type": "Course",
      "@id": `${PAGE_URL}#certification`,
      name: "Negotiation Architecture® Certification",
      description: "A professional negotiation certification pathway with three levels: Foundation, Strategic and Master.",
      url: `${PAGE_URL}#negotiation-programmes`,
      provider,
      educationalCredentialAwarded: "Negotiation Architecture® Certification (Foundation, Strategic, Master)",
      hasPart: ["Foundation", "Strategic", "Master"].map((level) => ({
        "@type": "Course",
        name: `Negotiation Architecture® Certification — ${level}`,
        description: `${level} level of the Negotiation Architecture® professional negotiation certification pathway.`,
        provider,
      })),
    },
  ],
};

export default function Page() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(jsonLd)} />
    <ProgramsPage />
  </>;
}
