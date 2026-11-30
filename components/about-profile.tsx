"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import aboutPortrait from "../public/web-image/image.png";
import { ClosingCta } from "./closing-cta";

// Content verbatim from Negotiation_Architecture_Masters_Updated_Website.html#about.

const container = "mx-auto w-full max-w-[1400px] px-6 sm:px-10 lg:px-12";
const eyebrow = "block font-sans text-sm font-semibold uppercase tracking-wider text-[#A8741F]";
const h2 = "block font-serif text-4xl font-normal leading-[1.1] tracking-tight text-[#111827] sm:text-5xl";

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
    <div className="bg-white text-[#111827]">
      {/* Why Negotiation Architecture */}
      <section id="why" className="bg-[#F6F2EA] pb-20 pt-32 sm:pb-28 sm:pt-40">
        <div className={`${container} grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16`}>
          <div className="lg:col-span-7">
            <span className={eyebrow}>Why Negotiation Architecture</span>
            {/* Inner span opts out of the global h1 size so this matches the home page section headings. */}
            <h1 className="mt-5 max-w-2xl">
              <span className="block font-serif text-4xl font-normal leading-[1.1] tracking-tight text-[#111827] sm:text-5xl lg:text-[56px]">
                A structured approach to better negotiation outcomes.
              </span>
            </h1>
            <span className="mt-10 block max-w-xl border-l-2 border-[#C89B59] pl-7 font-serif text-2xl font-medium leading-snug tracking-tight text-[#111827] sm:text-[28px]">
              No one should rely on instinct alone when a conversation could shape their future.
            </span>
            <span className="mt-10 block max-w-xl font-sans text-lg leading-relaxed text-slate-600 sm:text-xl">
              Negotiation is part of everyday life. It shapes leadership, business, partnerships, teams, careers and relationships.
            </span>
            <span className="mt-5 block max-w-xl font-sans text-base leading-relaxed text-slate-600 sm:text-lg">
              Negotiation Architecture brings preparation, strategic thinking and behavioural awareness into one connected approach.
            </span>
            <Link
              href="/founder"
              className="mt-8 inline-flex min-h-11 w-fit items-center gap-2 border-b border-[#C89B59] font-sans text-sm font-medium text-[#111827] transition-colors hover:text-[#A8741F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8741F]"
            >
              Meet the founder <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <figure className="relative w-full max-w-95">
              <span aria-hidden="true" className="absolute -bottom-4 -right-4 h-full w-full rounded-2xl border border-[#C89B59]/60" />
              <div className="relative overflow-hidden rounded-2xl border border-[#E4DFD5] bg-[#ECE7DE] shadow-xl">
                <Image
                  src={aboutPortrait}
                  alt="Dr. Tarun Rochwani standing beside a boardroom table overlooking the city skyline"
                  sizes="(max-width: 428px) calc(100vw - 48px), 380px"
                  preload
                  className="h-auto w-full"
                />
              </div>
            </figure>
          </div>
        </div>
      </section>

      {/* Our purpose */}
      <section className="bg-white py-20 sm:py-28">
        <div className={`${container} flex flex-col items-center text-center`}>
          <span className={eyebrow}>Our purpose</span>
          <span aria-hidden="true" className="mt-5 block h-px w-12 bg-[#C89B59]" />
          <span className="mt-8 block max-w-3xl text-balance font-serif text-2xl leading-snug tracking-tight text-[#111827] sm:text-[32px]">
            Important negotiations deserve more than instinct. They require preparation, clarity and deliberate judgement.
          </span>
        </div>
      </section>

      {/* Perspectives on Negotiation */}
      <section id="perspectives" className="bg-[#F6F2EA] py-20 sm:py-28">
        <div className={container}>
          <span className={eyebrow}>Perspectives</span>
          <h2 className={`${h2} mt-4`}>Perspectives on Negotiation</h2>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {perspectives.map((item, index) => (
              <article
                key={item.title}
                className="flex flex-col rounded-2xl border border-[#E4DFD5] bg-white p-8 transition-shadow hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <span className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#A8741F]">{item.tag}</span>
                  <span className="font-serif text-2xl text-[#C89B59]">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <span className="mt-8 block font-serif text-xl font-normal leading-snug text-[#111827] sm:text-2xl">{item.title}</span>
                <span className="mt-4 block font-sans text-base leading-relaxed text-slate-600">{item.text}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ClosingCta />
    </div>
  );
}
