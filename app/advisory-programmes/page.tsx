import type { Metadata } from "next";
import { ProgramsPage } from "@/components/site-pages";

export const metadata: Metadata = {
  title: "Programmes & Advisory — Negotiation Architecture",
  description:
    "Learn the system. Apply it to what matters. Explore executive advisory, coaching, negotiation certification, team development and She Negotiates.",
};

export default function Page() {
  return <ProgramsPage />;
}
