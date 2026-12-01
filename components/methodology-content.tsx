"use client";

// Methodology page — content verbatim from Negotiation_Architecture_Masters_Updated_Website.html#methodology.
import { useRef, useState, type KeyboardEvent } from "react";
import { stages, examinComponents } from "@/lib/negotiation-content";
import { ClosingCta } from "./closing-cta";

const container = "mx-auto w-full max-w-[1400px] px-6 sm:px-10 lg:px-12";
const eyebrow = "block font-sans text-sm font-semibold uppercase tracking-wider text-[#A8741F]";
const h2 = "font-serif text-4xl font-normal leading-[1.1] tracking-tight text-[#111827] sm:text-5xl";
const lead = "block font-sans text-lg leading-relaxed text-slate-600 sm:text-xl";
const cardTitle = "block font-serif text-xl font-normal leading-snug text-[#111827] sm:text-2xl";
const cardText = "mt-3 block font-sans text-base leading-relaxed text-slate-600";

const layers = [
  ["Mindset Foundations", "Composure, self-awareness and clear thinking under pressure."],
  ["Strategic Architecture", "Interests, alternatives, stakeholders, options and preparation."],
  ["Tactical Execution", "Language, influence, concessions and purposeful engagement."],
  ["Mastery", "Reflection, adaptability and capability built through practice."],
];

const audiences = [
  ["Leadership & teams", "Navigate competing priorities. Influence decisions. Build alignment."],
  ["Business & professional life", "Prepare for agreements, partnerships, stakeholder conversations and difficult discussions."],
  ["Everyday relationships", "Express interests. Manage disagreement. Find constructive ways forward."],
];

const science = [
  ["Economics", "Identify the drivers of value."],
  ["Behaviour", "Understand the people and the situation."],
  ["Relationships", "Look beyond the immediate agreement to the relationships and commitments that follow."],
];

export function MethodologyContent() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Arrow-key navigation between the stage tabs.
  function onTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") next = (index + 1) % stages.length;
    else if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = (index - 1 + stages.length) % stages.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = stages.length - 1;
    else return;
    event.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <div className="bg-white text-[#111827]">
      {/* The proprietary methodology */}
      <section id="framework" className="scroll-mt-24 bg-[#F6F2EA] pb-20 pt-32 sm:pb-28 sm:pt-40">
        <div className={container}>
          <span className={eyebrow}>The proprietary methodology</span>
          {/* Inner span opts out of the global h1 size so this matches the home page section headings. */}
          <h1 className="mt-5 max-w-3xl">
            <span className="block font-serif text-4xl font-normal leading-[1.1] tracking-tight text-[#111827] sm:text-5xl lg:text-[56px]">
              A deliberate process. Room for human judgement.
            </span>
          </h1>
          <span className={`${lead} mt-6 max-w-2xl`}>Five connected stages. Structure without making negotiation mechanical.</span>

          <span className={`${eyebrow} mt-16`}>The five-stage process</span>
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
            <div role="tablist" aria-label="Five stages of the methodology" aria-orientation="vertical" className="flex gap-2 overflow-x-auto pb-1 lg:col-span-4 lg:flex-col lg:overflow-visible lg:pb-0">
              {stages.map((item, index) => {
                const selected = index === active;
                return (
                  <button
                    key={item.name}
                    ref={(el) => { tabRefs.current[index] = el; }}
                    id={`tab-${item.name.toLowerCase()}`}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls={`stage-panel-${item.name.toLowerCase()}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActive(index)}
                    onKeyDown={(event) => onTabKeyDown(event, index)}
                    className={`flex min-h-14 shrink-0 items-center gap-4 rounded-xl border px-5 py-4 text-left font-sans transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A8741F] lg:w-full ${
                      selected
                        ? "border-[#152540] bg-[#152540] text-white"
                        : "border-[#E4DFD5] bg-white text-[#111827] hover:border-[#C89B59]"
                    }`}
                  >
                    <span className={`font-serif text-lg ${selected ? "text-[#C89B59]" : "text-[#A8741F]"}`}>{`0${index + 1}`}</span>
                    <span className="text-base font-medium sm:text-lg">{item.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Every stage panel stays in the DOM (inactive ones hidden) so all five states are indexable. */}
            <div className="lg:col-span-8">
              {stages.map((item, index) => (
                <div
                  key={item.name}
                  id={`stage-panel-${item.name.toLowerCase()}`}
                  role="tabpanel"
                  tabIndex={0}
                  hidden={index !== active}
                  aria-labelledby={`tab-${item.name.toLowerCase()}`}
                  className="rounded-2xl border border-[#E4DFD5] bg-white p-7 shadow-sm sm:p-10"
                >
                  <span className="block font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#A8741F]">{`Stage 0${index + 1} / 05`}</span>
                  <span className="mt-5 block font-serif text-2xl leading-snug tracking-tight text-[#111827] sm:text-[32px]">{item.title}</span>
                  <span className="mt-4 block max-w-2xl font-sans text-base leading-relaxed text-slate-600 sm:text-lg">{item.text}</span>
                  <span className="mt-6 block border-l-2 border-[#C89B59] pl-4 font-sans text-base font-medium text-[#111827]">{item.result}</span>

                  {item.examin && (
                    <div className="mt-8 rounded-xl bg-[#F6F2EA] p-6 sm:p-7">
                      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                        <span className="font-serif text-2xl tracking-[0.08em] text-[#111827]">EXAMIN</span>
                        <span className="font-sans text-sm font-medium text-[#A8741F]">Examine the deal before negotiating its terms.</span>
                      </div>
                      <span className="mt-3 block font-sans text-base leading-relaxed text-slate-600">
                        Examine the deal for its economic potential and impact before negotiating its terms.
                      </span>
                      <ul className="mt-4 space-y-2">
                        {examinComponents.map(([term, description]) => (
                          <li key={term} className="flex gap-3 font-sans text-base text-[#283344]">
                            <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C89B59]" />
                            <span><b className="font-semibold text-[#111827]">{term}</b> {description}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Capability architecture */}
      <section className="bg-white py-20 sm:py-28">
        <div className={container}>
          <span className={eyebrow}>Capability architecture</span>
          <h2 className={`${h2} mt-4`}>Four layers. Each supports the next.</h2>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {layers.map(([title, text], index) => (
              <article key={title} className="rounded-2xl border border-[#E4DFD5] border-t-[3px] border-t-[#C89B59] bg-white p-7">
                <span className="block font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#A8741F]">{`Layer 0${index + 1}`}</span>
                <span className={`${cardTitle} mt-5`}>{title}</span>
                <span className={cardText}>{text}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Where it applies */}
      <section id="applications" className="scroll-mt-24 bg-[#F6F2EA] py-20 sm:py-28">
        <div className={container}>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-16">
            <div className="lg:col-span-7">
              <span className={eyebrow}>Where it applies</span>
              <h2 className={`${h2} mt-4`}>One discipline. Many human contexts.</h2>
              <span className={`${lead} mt-6`}>The principles travel across roles, industries and relationships.</span>
            </div>
            <span className="block font-sans text-base leading-relaxed text-slate-600 lg:col-span-5 lg:border-l lg:border-[#D9D2C5] lg:pl-10">
              Negotiation shapes commercial deals. It also shapes leadership, collaboration and change.
            </span>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {audiences.map(([title, text]) => (
              <article key={title} className="rounded-2xl border border-[#E4DFD5] bg-white p-8">
                <span className={cardTitle}>{title}</span>
                <span className={cardText}>{text}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Negotiation Science */}
      <section id="science" className="scroll-mt-24 bg-white py-20 sm:py-28">
        <div className={container}>
          <span className={eyebrow}>The intellectual foundation · A disciplined lens</span>
          <h2 className={`${h2} mt-4`}>Negotiation Science</h2>
          <span className={`${lead} mt-6 max-w-3xl`}>
            The objective is to replace assumptions with inquiry and reaction with deliberate judgement.
          </span>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {science.map(([title, text], index) => (
              <article key={title} className="rounded-2xl border border-[#E4DFD5] bg-[#FBFAF7] p-8">
                <span className="block font-serif text-2xl text-[#C89B59]">{`0${index + 1}`}</span>
                <span className={`${cardTitle} mt-6`}>{title}</span>
                <span className={cardText}>{text}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Research & thinking */}
      <section id="research" className="scroll-mt-24 bg-[#F6F2EA] py-20 sm:py-28">
        <div className={`${container} grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16`}>
          <div className="lg:col-span-6">
            <span className={eyebrow}>Research &amp; thinking</span>
            <h2 className={`${h2} mt-4`}>Research-informed. Shaped and refined by decades of real-world practice.</h2>
            <span className={`${lead} mt-6`}>
              Negotiation Architecture® draws upon doctoral research completed at Clermont Business School, France, examining how
              emotional intelligence, information sharing and conflict resolution influence negotiation outcomes, particularly the
              transition from discord to collaboration within the supply chain function of real estate development and facilities
              management organisations in the United Arab Emirates.
            </span>
            <span className="mt-5 block font-sans text-base leading-relaxed text-slate-600 sm:text-lg">
              Themes include the psychology of concessions, the sources of leverage and the challenge of aligning multiple interests.
            </span>
          </div>

          <aside className="rounded-2xl border border-[#E4DFD5] border-t-[3px] border-t-[#C89B59] bg-white p-8 shadow-sm sm:p-10 lg:col-span-6">
            <span className="block font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#A8741F]">Research focus</span>
            <span className="mt-5 block font-serif text-2xl leading-snug tracking-tight text-[#111827] sm:text-[28px]">
              What helps people move from disagreement towards collaboration?
            </span>
            <span className="mt-4 block font-sans text-base leading-relaxed text-slate-600">
              Doctoral research examined negotiation outcomes within the supply chain function of real estate development and facilities management organisations in the UAE. It explores emotional intelligence, information sharing and conflict resolution.
            </span>
            <span className="mt-6 block border-t border-[#E4DFD5] pt-5 font-sans text-sm text-slate-500">
              Doctoral research, Clermont Business School.
            </span>
          </aside>
        </div>
      </section>

      <ClosingCta />
    </div>
  );
}
