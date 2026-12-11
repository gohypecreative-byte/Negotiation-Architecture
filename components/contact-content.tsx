"use client";

// Contact page — content from Negotiation_Architecture_Masters_Updated_Website.html#contact.
import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle, Mail } from "lucide-react";
import { useEnquiryForm } from "@/hooks/use-enquiry-form";
import { CONTACT_EMAIL } from "@/lib/contact";
import { EnquirySelect } from "@/components/enquiry-select";
import { COUNTRY_CODES } from "@/lib/country-codes";

const interests = [
  "Executive Advisory",
  "One-to-One Coaching",
  "Negotiation Readiness Diagnostic",
  "Certification",
  "Corporate & Team Development",
  "She Negotiates",
  "Other",
];

// Programme pages link here with ?interest=<offer title>; map those onto the options above.
const interestAliases: Record<string, string> = {
  Advisory: "Executive Advisory",
  Coaching: "One-to-One Coaching",
  Diagnostic: "Negotiation Readiness Diagnostic",
  "Negotiation Architecture® Certification": "Certification",
  "Team development": "Corporate & Team Development",
  "Workshops & tailored learning": "Corporate & Team Development",
};

function subscribeToLocation(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  return () => window.removeEventListener("popstate", onChange);
}

function getRequestedInterest() {
  const requested = new URLSearchParams(window.location.search).get("interest");
  const value = requested ? interestAliases[requested] ?? requested : null;
  return value && interests.includes(value) ? value : null;
}

const label = "block font-sans text-sm font-medium text-[#111827]";
const field =
  "mt-2 block w-full rounded-lg border border-[#E4DFD5] bg-[#FBFAF7] px-4 py-3 font-sans text-base text-[#111827] transition-colors placeholder:text-slate-400 focus:border-[#A8741F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C89B59]/30";

export function ContactContent() {
  const { sending, status, succeeded, acknowledgementSent, submitEnquiry } = useEnquiryForm();
  const requestedInterest = useSyncExternalStore(subscribeToLocation, getRequestedInterest, () => null);
  const [interest, setInterest] = useState<string | null | undefined>(undefined);
  const [preferredContact, setPreferredContact] = useState("Email");
  const mobileRequired = preferredContact === "Telephone" || preferredContact === "WhatsApp";

  useEffect(() => {
    if (succeeded) window.scrollTo({ top: 0, behavior: "smooth" });
  }, [succeeded]);

  return (
    <div className="bg-white text-[#111827]">
      {/* Contact heading + enquiry form, one section */}
      <section className="bg-[#FBFAF7] pb-16 pt-36 sm:pb-24 sm:pt-40">
        <div className="mx-auto flex w-full min-w-0 flex-col items-center px-5 text-center sm:px-10" style={{ maxWidth: 760 }}>
          <span className="block font-sans text-sm font-semibold uppercase tracking-wider text-[#A8741F]">Contact</span>
          {/* Inner span opts out of the global h1 size so this matches the home page section headings. */}
          <h1 className="mt-4">
            <span className="block text-balance font-serif text-[2rem] font-normal leading-[1.15] tracking-tight text-[#111827] sm:text-5xl">
              Start a conversation
            </span>
          </h1>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="mt-4 inline-flex max-w-full items-center gap-2 font-sans text-sm text-slate-600 transition-colors hover:text-[#A8741F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8741F] sm:gap-2.5 sm:text-lg"
          >
            <Mail className="h-5 w-5 shrink-0 text-[#A8741F]" aria-hidden="true" />
            <span className="min-w-0 break-words">{CONTACT_EMAIL}</span>
          </a>

          {succeeded ? (
            <div className="mt-10 flex w-full flex-col items-center gap-6 rounded-2xl border border-[#E4DFD5] bg-white px-8 py-14 text-center shadow-sm">
              <CheckCircle className="h-12 w-12 text-[#A8741F]" aria-hidden="true" />
              <h2 className="font-serif text-2xl font-normal leading-tight text-[#111827] sm:text-3xl">
                Thank you for your enquiry.
              </h2>
              <div className="max-w-md space-y-4 font-sans text-base leading-relaxed text-slate-600">
                <p>Your message has been successfully received.</p>
                <p>We will review your requirements and be in touch within one to two business days.</p>
                <p>We look forward to the conversation.</p>
                {acknowledgementSent && (
                  <p className="text-sm text-slate-500">An acknowledgement has been sent to your email address.</p>
                )}
              </div>
            </div>
          ) : (
          <form id="enquiry" onSubmit={submitEnquiry} className="mt-10 grid w-full scroll-mt-32 grid-cols-1 gap-y-6 text-left">
            <div hidden aria-hidden="true">
              <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
            </div>

            <label htmlFor="enquiry-name" className={label}>
              Full name <span className="text-red-600" aria-hidden="true">*</span>
              <input id="enquiry-name" name="name" autoComplete="name" required maxLength={120} placeholder="Enter your full name" className={field} />
            </label>
            <label htmlFor="enquiry-email" className={label}>
              Email address <span className="text-red-600" aria-hidden="true">*</span>
              <input id="enquiry-email" name="email" type="email" autoComplete="email" required maxLength={200} placeholder="Enter your email address" className={field} />
            </label>
            <div className={label}>
              <label htmlFor="enquiry-mobile">
                Mobile number {mobileRequired ? <span className="text-red-600" aria-hidden="true">*</span> : <span className="font-normal text-slate-500">(optional)</span>}
              </label>
              <div className="enquiry-phone-fields mt-2 flex flex-col gap-3 sm:flex-row sm:items-center">
                <EnquirySelect
                  id="enquiry-country-code"
                  name="countryCode"
                  ariaLabel="Country code"
                  defaultValue="India"
                  compact
                  options={COUNTRY_CODES.map(({ code, country }) => ({ value: country, label: `${code} (${country})` }))}
                  serialize={(country) => COUNTRY_CODES.find((option) => option.country === country)?.code ?? ""}
                />
                <input
                  id="enquiry-mobile"
                  name="mobile"
                  type="tel"
                  autoComplete="tel-national"
                  required={mobileRequired}
                  aria-label="Mobile number"
                  placeholder="Enter your mobile number"
                  maxLength={30}
                  className={`${field} min-w-0 sm:flex-1`}
                />
              </div>
              {mobileRequired && (
                <p className="mt-1.5 font-normal text-xs text-slate-500">Required for {preferredContact.toLowerCase()} contact. Please include your country code.</p>
              )}
            </div>
            <label htmlFor="enquiry-organisation" className={label}>
              Organisation
              <input id="enquiry-organisation" name="organisation" autoComplete="organization" maxLength={200} placeholder="Enter your organisation" className={field} />
            </label>
            <label htmlFor="enquiry-interest" className={label}>
              Area of interest <span className="text-red-600" aria-hidden="true">*</span>
              <EnquirySelect id="enquiry-interest" name="interest" required value={interest === undefined ? requestedInterest : interest} onValueChange={setInterest} placeholder="Select your area of interest" options={interests.map((value) => ({ value, label: value }))} />
            </label>
            <label htmlFor="enquiry-preferred-contact" className={label}>
              Preferred method of contact <span className="text-red-600" aria-hidden="true">*</span>
              <EnquirySelect id="enquiry-preferred-contact" name="preferredContact" required value={preferredContact} onValueChange={(value) => setPreferredContact(value ?? "Email")} options={[
                { value: "Email", label: "Email (recommended)" },
                { value: "Telephone", label: "Telephone" },
                { value: "WhatsApp", label: "WhatsApp" },
              ]} />
            </label>

            <label htmlFor="enquiry-message" className={`${label}`}>
              How can we assist you? <span className="text-red-600" aria-hidden="true">*</span>
              <textarea id="enquiry-message" name="message" rows={5} required maxLength={4000} placeholder="Please tell us briefly about your requirements." className={`${field} min-h-36 resize-y`} />
            </label>

            <div className="flex flex-col gap-5 border-t border-[#E4DFD5] pt-6 sm:flex-row sm:items-center sm:justify-between">
            <label htmlFor="enquiry-privacy" className="flex cursor-pointer items-start gap-3 font-sans text-sm leading-relaxed text-slate-600">
              <input
                id="enquiry-privacy"
                name="privacyAccepted"
                type="checkbox"
                required
                className="mt-1 h-4 w-4 shrink-0 rounded border-[#E4DFD5] accent-[#A8741F] focus:outline-none focus:ring-2 focus:ring-[#C89B59]/30"
              />
              <span>
                I have read the{" "}
                <Link href="/privacy-policy" className="text-[#111827] underline decoration-[#C89B59] underline-offset-4 hover:text-[#A8741F]">
                  Privacy Policy
                </Link>
                {" "}and understand how my information will be used to respond to this enquiry. <span className="text-red-600" aria-hidden="true">*</span>
              </span>
            </label>

            <button
              type="submit"
              disabled={sending}
              aria-busy={sending}
              className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#C89B59] px-8 py-3.5 font-sans text-sm font-semibold text-white transition-colors hover:bg-[#A8741F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8741F] disabled:opacity-60"
            >
              {sending ? "Sending your enquiry…" : "Send enquiry"} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            </div>

            <span role="status" className="block font-sans text-sm text-[#283344]" hidden={!status}>{status}</span>
          </form>
          )}
        </div>
      </section>

    </div>
  );
}
