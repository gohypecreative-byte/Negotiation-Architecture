"use client";

// Contact page — content from Negotiation_Architecture_Masters_Updated_Website.html#contact.
import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { useEnquiryForm } from "@/hooks/use-enquiry-form";
import { CONTACT_EMAIL } from "@/lib/contact";

const interests = ["Advisory", "Certification", "Diagnostic", "Coaching", "Team development", "She Negotiates", "Other"];

// Programme pages link here with ?interest=<offer title>; map those onto the options above.
const interestAliases: Record<string, string> = {
  "Executive Advisory": "Advisory",
  "One-to-One Coaching": "Coaching",
  "Negotiation Readiness Diagnostic": "Diagnostic",
  "Negotiation Architecture® Certification": "Certification",
  "Workshops & tailored learning": "Team development",
};

const label = "block font-sans text-sm font-medium text-[#111827]";
const field =
  "mt-2 block w-full rounded-lg border border-[#E4DFD5] bg-[#FBFAF7] px-4 py-3 font-sans text-base text-[#111827] transition-colors placeholder:text-slate-400 focus:border-[#A8741F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C89B59]/30";

export function ContactContent() {
  const { sending, status, submitEnquiry } = useEnquiryForm();
  const interestRef = useRef<HTMLSelectElement>(null);

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("interest");
    const select = interestRef.current;
    if (!select || !requested) return;
    const value = interestAliases[requested] ?? requested;
    if (interests.includes(value)) select.value = value;
  }, []);

  return (
    <div className="bg-white text-[#111827]">
      {/* Heading band */}
      <section className="relative overflow-hidden bg-[#F6F2EA] pb-12 pt-28 sm:pb-16 sm:pt-32">
        {/* Soft gold glow, matching the warm tone of the home page bands. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_70%_at_50%_0%,rgba(200,155,89,0.16),transparent_70%)]"
        />
        <div className="relative mx-auto flex w-full flex-col items-center px-6 text-center sm:px-10" style={{ maxWidth: 840 }}>
          <span className="block font-sans text-sm font-semibold uppercase tracking-wider text-[#A8741F]">Contact</span>
          {/* Inner span opts out of the global h1 size so this matches the home page section headings. */}
          <h1 className="mt-4">
            <span className="block font-serif text-4xl font-normal leading-[1.1] tracking-tight text-[#111827] sm:text-5xl lg:text-[56px]">
              Start a conversation
            </span>
          </h1>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="mt-6 inline-flex items-center gap-3 rounded-full border border-[#D9D2C5] bg-white px-6 py-3 font-sans text-base text-[#111827] shadow-sm transition-colors hover:border-[#C89B59] hover:text-[#A8741F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8741F] sm:text-lg"
          >
            <Mail className="h-5 w-5 text-[#A8741F]" aria-hidden="true" />
            {CONTACT_EMAIL}
          </a>
        </div>
      </section>

      {/* Enquiry form */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto w-full px-6 sm:px-10" style={{ maxWidth: 840 }}>
          <form id="enquiry" onSubmit={submitEnquiry} className="grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2">
            <div hidden aria-hidden="true">
              <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
            </div>

            <label htmlFor="enquiry-name" className={label}>
              Your name
              <input id="enquiry-name" name="name" autoComplete="name" required maxLength={120} className={field} />
            </label>
            <label htmlFor="enquiry-organisation" className={label}>
              Organisation
              <input id="enquiry-organisation" name="organisation" autoComplete="organization" maxLength={200} className={field} />
            </label>
            <label htmlFor="enquiry-email" className={label}>
              Email address
              <input id="enquiry-email" name="email" type="email" autoComplete="email" required maxLength={200} className={field} />
            </label>
            <label htmlFor="enquiry-interest" className={label}>
              Area of interest
              <select ref={interestRef} id="enquiry-interest" name="interest" required defaultValue="" className={field}>
                <option value="" disabled>Select an area</option>
                {interests.map((interest) => <option key={interest}>{interest}</option>)}
              </select>
            </label>

            <label htmlFor="enquiry-message" className={`${label} sm:col-span-2`}>
              How can we help?
              <textarea id="enquiry-message" name="message" rows={5} required maxLength={4000} className={`${field} min-h-36 resize-y`} />
            </label>

            <div className="flex flex-col-reverse gap-5 border-t border-[#E4DFD5] pt-6 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
            <span className="block font-sans text-sm leading-relaxed text-slate-600">
              Your enquiry will be treated confidentially. See our{" "}
              <Link href="/privacy-policy" className="text-[#111827] underline decoration-[#C89B59] underline-offset-4 hover:text-[#A8741F]">
                Privacy Policy
              </Link>
              .
            </span>

            <button
              type="submit"
              disabled={sending}
              aria-busy={sending}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#C89B59] px-8 py-3.5 font-sans text-sm font-semibold text-white transition-colors hover:bg-[#A8741F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8741F] disabled:opacity-60"
            >
              {sending ? "Sending…" : "Send enquiry"} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            </div>

            <span role="status" className="block font-sans text-sm text-[#283344] sm:col-span-2" hidden={!status}>{status}</span>
          </form>
        </div>
      </section>
    </div>
  );
}
