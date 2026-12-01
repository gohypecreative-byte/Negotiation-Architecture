"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import aboutPortrait from "../public/web-image/negotiation-architecture-about.png";
import { ClosingCta } from "./closing-cta";

// Content verbatim from Negotiation_Architecture_Masters_Updated_Website.html#about.
// Typography, colours and spacing mirror the Founder page (app/founder/page.tsx).

const container = "mx-auto w-full max-w-[1120px] px-6 sm:px-10";
const eyebrow = "block font-sans text-[13px] font-semibold uppercase tracking-[0.14em] text-[#86601F] sm:text-sm";
const h2 = "block font-sans text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.08] tracking-[-0.015em] text-[#1D1D1F]";
// Matches the Founder page as rendered (its body copy resolves to the global 17px / 1.47 reading style).
const paragraph = "font-sans text-[17px] leading-[1.47] tracking-[-0.022em] text-[#424245]";
/** Shared text-link style for "Meet the Founder →" (and any other inline arrow link on this page). */
const arrowLink =
  "inline-flex min-h-11 w-fit items-center gap-2 border-b border-[#C49B5B] font-sans text-sm font-semibold text-[#1D1D1F] transition-colors hover:text-[#86601F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#86601F]";

const perspectives = [
  {
    tag: "Strategy",
    title: "Negotiation in a complex and uncertain world",
    text: "Separate what is known from what is assumed. Prepare for more than one path.",
  },
  {
    tag: "Long-term value",
    title: "Building durable value through negotiation",
    text: "Look beyond the immediate agreement to the relationships and commitments that follow.",
  },
  {
    tag: "Preparation",
    title: "Why preparation changes the conversation",
    text: "Clarify aspirations, limits and alternatives before pressure narrows the choices.",
  },
];

export function AboutProfile() {
  return (
    <div className="bg-[#FBFAF7] text-[#1D1D1F]">
      {/* Why Negotiation Architecture */}
      <section id="why" className="pb-16 pt-28 sm:pb-24 sm:pt-36">
        <div className={`${container} grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,27rem)] lg:gap-[clamp(48px,6vw,88px)]`}>
          <div className="min-w-0">
            <span className={eyebrow}>Why Negotiation Architecture</span>
            {/* Inner spans opt out of the unlayered global h1/h2/h3/p sizes in globals.css, which beat Tailwind utilities. */}
            <h1 className="mt-5 lg:mt-6">
              <span className="block max-w-[22ch] text-balance font-sans text-[30px] font-semibold leading-[1.12] tracking-[-0.028em] text-[#1D1D1F] sm:text-[38px] lg:text-[46px]">
                A structured approach to better negotiation outcomes.
              </span>
            </h1>
            <p className="mt-8 lg:mt-10"><span className="block max-w-[36ch] border-l-2 border-[#C49B5B] py-1 pl-6 font-sans text-[20px] font-medium leading-[1.4] tracking-[-0.02em] text-[#1D1D1F] sm:text-[22px] lg:text-[24px]">
              No one should rely on instinct alone when a conversation could shape their future.
            </span></p>
            <div className="mt-8 max-w-[60ch] space-y-6 border-t border-[#E4DFD5] pt-8 lg:mt-10 lg:pt-10">
              <p><span className={`block ${paragraph} lg:text-[19px] lg:leading-[1.6]`}>
                Negotiation is part of everyday life. It shapes leadership, business, partnerships, teams, careers and relationships.
              </span></p>
              <p><span className={`block ${paragraph} lg:text-[19px] lg:leading-[1.6]`}>
                Negotiation Architecture brings preparation, strategic thinking and behavioural awareness into one connected approach.
              </span></p>
            </div>
            <Link href="/founder" className={`mt-8 lg:mt-10 ${arrowLink}`}>
              Meet the Founder <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Portrait keeps its natural 3:4 proportions; the offset frame only shows on desktop, as on the Founder page. */}
          <figure className="relative m-0 mx-auto w-full max-w-[27rem] lg:mx-0">
            <span aria-hidden="true" className="absolute -bottom-4 -right-4 hidden h-full w-full rounded-md border border-[#C49B5B]/60 lg:block" />
            <div className="relative overflow-hidden rounded-md border border-[#E4DFD5] bg-[#ECE7DE] shadow-[0_32px_64px_-28px_rgba(16,29,50,0.35)]">
              <Image
                src={aboutPortrait}
                alt="Dr. Tarun Rochwani standing beside a boardroom table overlooking the city skyline"
                sizes="(max-width: 1024px) min(calc(100vw - 48px), 432px), 432px"
                preload
                className="block h-auto w-full"
              />
            </div>
          </figure>
        </div>
      </section>

      {/* Our purpose */}
      <section aria-labelledby="purpose-heading" className="py-16 sm:py-24">
        <div className={container}>
          <div className="mx-auto flex max-w-3xl flex-col items-center border-y border-[#C49B5B]/40 px-2 py-12 text-center sm:py-16">
            <h2 id="purpose-heading"><span className={`block ${eyebrow}`}>Our purpose</span></h2>
            <span aria-hidden="true" className="mt-5 block h-px w-12 bg-[#C49B5B]" />
            <p className="mt-8"><span className="block text-balance font-sans text-[22px] font-medium leading-[1.35] tracking-[-0.022em] text-[#1D1D1F] sm:text-[30px] sm:leading-[1.3]">
              Important negotiations deserve more than instinct. They require preparation, clarity and deliberate judgement.
            </span></p>
          </div>
        </div>
      </section>

      {/* Perspectives on Negotiation */}
      <section id="perspectives" className="scroll-mt-24 border-t border-[#E4DFD5] bg-[#F6F2EA] py-16 sm:py-24">
        <div className={container}>
          <h2><span className={`block ${h2}`}>Perspectives on Negotiation</span></h2>

          <ol className="mt-10 grid list-none grid-cols-1 gap-6 p-0 sm:mt-12 md:grid-cols-3">
            {perspectives.map((item, index) => (
              <li
                key={item.title}
                className="flex h-full flex-col rounded border border-[#E4DFD5] bg-white p-7 transition-shadow hover:shadow-[0_24px_48px_-24px_rgba(16,29,50,0.25)] sm:p-8"
              >
                <div className="flex items-baseline justify-between gap-4 border-b border-[#E4DFD5] pb-5">
                  <span className="font-sans text-[13px] font-semibold uppercase tracking-[0.14em] text-[#86601F]">{item.tag}</span>
                  <span aria-hidden="true" className="font-sans text-[28px] font-semibold leading-none tracking-[-0.03em] text-[#C49B5B]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-6"><span className="block font-sans text-[22px] font-semibold leading-[1.18] tracking-[-0.015em] text-[#1D1D1F]">{item.title}</span></h3>
                <p className="mt-3.5"><span className={`block ${paragraph}`}>{item.text}</span></p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ClosingCta />
    </div>
  );
}
