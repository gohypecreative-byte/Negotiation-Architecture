import type { Metadata } from "next";
import { MethodologyPage } from "@/components/site-pages";

export const metadata: Metadata = {
  title: "Methodology",
  description:
    "A deliberate process. Room for human judgement. Five connected stages. Structure without making negotiation mechanical.",
};

export default function Page() {
  return <MethodologyPage />;
}
