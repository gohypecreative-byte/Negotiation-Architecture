import type { Metadata } from "next";
import { ContactPage } from "@/components/site-pages";

export const metadata: Metadata = {
  title: "Contact",
  description: "Start a conversation. t@negotiationarchitecture.com",
};

export default function Page() {
  return <ContactPage />;
}
