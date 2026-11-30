import type { Metadata } from "next";
import { AboutPage } from "@/components/site-pages";

export const metadata: Metadata = {
  title: "About — Negotiation Architecture",
  description:
    "A structured approach to better negotiation outcomes, bringing preparation, strategic thinking and behavioural awareness into one connected approach.",
};

export default function Page() {
  return <AboutPage />;
}
