import type { Metadata } from "next";
import { AboutPage } from "@/components/site-pages";
import { breadcrumbJsonLd, jsonLdScript, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("about");

export default function Page() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(breadcrumbJsonLd("about"))} />
    <AboutPage />
  </>;
}
