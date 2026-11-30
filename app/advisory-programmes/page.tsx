import type { Metadata } from "next";
import { ProgramsPage } from "@/components/site-pages";

export const metadata: Metadata = {
  title: "Programmes & Advisory",
  description:
    "Learn the system. Apply it to what matters. From a single conversation to an entire team.",
};

export default function Page() {
  return <ProgramsPage />;
}
