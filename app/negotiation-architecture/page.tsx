import type { Metadata } from "next";
import { MethodologyPage } from "@/components/site-pages";
import { breadcrumbJsonLd, jsonLdScript, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("methodology");

export default function Page() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(breadcrumbJsonLd("methodology"))} />
    <MethodologyPage />
  </>;
}
