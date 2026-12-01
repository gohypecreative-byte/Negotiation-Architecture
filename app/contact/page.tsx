import type { Metadata } from "next";
import { ContactPage } from "@/components/site-pages";
import { breadcrumbJsonLd, jsonLdScript, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("contact");

export default function Page() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(breadcrumbJsonLd("contact"))} />
    <ContactPage />
  </>;
}
