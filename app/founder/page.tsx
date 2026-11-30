import type { Metadata } from "next";
import Image from "next/image";
import { SiteShell } from "@/components/site-shell";
import { ClosingCta } from "@/components/closing-cta";
import founderPortrait from "@/public/web-image/founder-page-portrait.jpg";

export const metadata: Metadata = {
  title: "The Founder",
  description: "Dr. Tarun Rochwani. Bringing structure to complex negotiations. Keeping people at the centre.",
};

// Same layout tokens as the home page sections.
const container = "mx-auto w-full max-w-[1400px] px-6 sm:px-10 lg:px-12";
const eyebrow = "font-sans text-sm font-semibold uppercase tracking-wider text-[#A8741F]";
const body = "font-sans text-base leading-relaxed text-slate-600 sm:text-lg";
const stats = [
  ["25+", "years"],
  ["26", "countries"],
  ["5", "continents"],
];

const story = [
  {
    title: "Leadership shaped by complex operating environments",
    paragraphs: [
      "More than 25 years of leading and steering multidisciplinary teams across 26 countries, spanning procurement, supply chain, construction, real estate and facilities management.",
      "Direct oversight of multi-million dollar USD portfolios.",
    ],
  },
  {
    title: "Research that connects negotiation theory with practice",
    paragraphs: [
      "His completed Doctorate in Business Administration (DBA) at Clermont Business School, France, examined negotiation outcomes in the supply chain function of a facilities management company in the United Arab Emirates, exploring the transition from discord to collaboration.",
    ],
  },
  {
    title: "The work",
    paragraphs: [
      "Through Negotiation Architecture®, he brings strategic preparation, behavioural awareness and structured negotiation into executive advisory, coaching and professional education.",
    ],
  },
];

const credentials = [
  {
    label: "Academic Qualifications",
    items: [
      { name: "Clermont Business School", details: ["Doctorate in Business Administration"] },
      { name: "Manchester Business School", details: ["Masters in Business Administration"] },
      { name: "NICMAR University", details: ["(National Institute of Construction Management and Research)", "Construction Management"] },
    ],
  },
  {
    label: "Executive Education",
    items: [
      { name: "Harvard University", details: [] },
      { name: "Stanford University", details: [] },
      { name: "INSEAD", details: [] },
    ],
  },
  {
    label: "Professional Development",
    items: [
      { name: "Indian Institute of Technology Madras (Pravartak)", details: ["Artificial Intelligence and Applications"] },
    ],
  },
];

export default function FounderPage() {
  return (
    <SiteShell>
      <div className="bg-white text-[#111827]">
        {/* Hero */}
        <section className="relative overflow-hidden bg-[#F6F2EA] pb-20 pt-32 sm:pb-24 sm:pt-40">
          <div className={`${container} grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16`}>
            <div className="lg:col-span-7">
              <p className={eyebrow}>The Founder</p>
              <h1 className="mt-5 font-serif text-5xl font-normal leading-[1.04] tracking-tight text-[#111827] sm:text-6xl lg:text-[72px]">
                Dr. Tarun Rochwani
              </h1>
              <p className="mt-7 max-w-xl font-serif text-2xl leading-snug text-[#111827] sm:text-[28px]">
                Bringing structure to complex negotiations. Keeping people at the centre.
              </p>
              <span aria-hidden="true" className="mt-8 block h-px w-16 bg-[#C89B59]" />

              <dl className="mt-8 grid max-w-xl grid-cols-3 gap-6">
                {stats.map(([value, label]) => (
                  <div key={label} className="flex flex-col gap-1">
                    <dt className="font-sans text-xs text-slate-500 sm:text-sm">{label}</dt>
                    <dd className="order-first font-serif text-4xl text-[#111827] sm:text-5xl">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="flex justify-center lg:col-span-5 lg:justify-end">
              <figure className="relative w-full max-w-[400px]">
                <span aria-hidden="true" className="absolute -bottom-4 -right-4 h-full w-full rounded-2xl border border-[#C89B59]/60" />
                <div className="relative overflow-hidden rounded-2xl border border-[#E4DFD5] bg-[#ECE7DE] shadow-xl">
                  <Image
                    src={founderPortrait}
                    alt="Dr. Tarun Rochwani smiling beside a waterfront in a grey checked suit"
                    sizes="(max-width: 448px) calc(100vw - 48px), 400px"
                    preload
                    className="h-auto w-full"
                  />
                </div>
              </figure>
            </div>
          </div>
        </section>

        {/* Profile */}
        <section id="profile" className="scroll-mt-24 bg-white py-20 sm:py-28">
          <div className="mx-auto w-full max-w-[1120px] space-y-12 px-6 sm:px-10">
            {story.map((item, index) => (
              <article key={item.title} className="grid grid-cols-[auto_1fr] gap-6 border-t border-[#E4DFD5] pt-8 sm:gap-10">
                <span aria-hidden="true" className="font-serif text-2xl text-[#C89B59] sm:text-3xl">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h2 className="font-serif text-2xl leading-snug text-[#111827] sm:text-[28px]">{item.title}</h2>
                  {item.paragraphs.map((text, i) => (
                    <p key={text} className={`${body} ${i === 0 ? "mt-4 text-[#283344]" : "mt-3"}`}>{text}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Credentials */}
        <section className="bg-[#FBFAF7] py-20 sm:py-28">
          <div className="mx-auto w-full max-w-[1120px] px-6 sm:px-10">
            <h2 className="block font-sans text-[26px] font-semibold leading-tight tracking-tight text-[#171717] sm:text-[30px]">
              Academic &amp; Executive Education
            </h2>

            <div className="mt-8 border-t border-[#D5CEC1]">
              {credentials.map((group) => {
                const inline = group.items.every((item) => item.details.length === 0);
                return (
                  <div
                    key={group.label}
                    className="grid grid-cols-1 items-start gap-3 border-b border-[#D5CEC1] py-6 sm:py-7 md:grid-cols-[minmax(150px,0.65fr)_2fr] md:gap-[22px]"
                  >
                    <span className="block pt-1.5 font-sans text-xs font-bold uppercase tracking-[0.09em] text-[#765522]">
                      {group.label}
                    </span>
                    {inline ? (
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-5">
                        {group.items.map((item) => (
                          <span
                            key={item.name}
                            className="block font-sans text-[19px] font-semibold leading-tight text-[#171717] sm:text-[clamp(19px,2.4vw,28px)]"
                          >
                            {item.name}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <div className="space-y-6">
                        {group.items.map((item) => (
                          <div key={item.name}>
                            <span className="block font-sans text-2xl font-semibold leading-tight text-[#171717]">
                              {item.name}
                            </span>
                            {item.details.map((detail) => (
                              <span key={detail} className="mt-2 block font-sans text-base text-[#494949]">
                                {detail}
                              </span>
                            ))}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-[18px] border-t border-[#E4DFD5] pt-6">
              <span className="block font-sans text-[15px] text-[#4F5B6A]">Connect professionally</span>
              <a
                href="https://www.linkedin.com/in/dr-tarun-rochwani-9a5a0753"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex max-w-full items-center gap-3 rounded-[7px] border border-[#0A66C2] bg-[#0A66C2] px-5 py-[13px] font-sans text-[15px] font-semibold text-white shadow-[0_3px_9px_rgba(10,102,194,0.15)] transition-colors hover:border-[#084B91] hover:bg-[#084B91] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-[#0A66C2]"
              >
                <span aria-hidden="true" className="inline-flex h-[23px] w-[23px] shrink-0 items-center justify-center rounded-[3px] bg-white text-[17px] font-extrabold leading-none text-[#0A66C2]">in</span>
                View LinkedIn profile →
              </a>
            </div>
          </div>
        </section>

        <ClosingCta />
      </div>
    </SiteShell>
  );
}
