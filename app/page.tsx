import type { Metadata } from "next";
import { NegotiationHome } from "@/components/negotiation-home";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("home");

export default function Home() {
  return <NegotiationHome />;
}
