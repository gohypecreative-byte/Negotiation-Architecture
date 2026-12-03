import type { Metadata } from "next";
import Image from "next/image";
import { SiteShell } from "@/components/site-shell";
import { ClosingCta } from "@/components/closing-cta";
import founderPortrait from "@/public/web-image/dr-tarun-rochwani-founder.jpg";
import { LANGUAGE, LINKEDIN_URL, PAGES, SITE_URL, absoluteUrl, breadcrumbJsonLd, jsonLdScript, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("founder");

const profileJsonLd = {
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${absoluteUrl("/founder")}#profilepage`,
      url: absoluteUrl("/founder"),
      name: PAGES.founder.title,
      description: PAGES.founder.description,
      inLanguage: LANGUAGE,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: "Dr. Tarun Rochwani",
        jobTitle: "Founder | Executive Negotiation & Leadership Coach",
        image: `${SITE_URL}/web-image/dr-tarun-rochwani-founder.jpg`,
        sameAs: [LINKEDIN_URL],
      },
      breadcrumb: { "@id": `${absoluteUrl("/founder")}#breadcrumb` },
    },
    breadcrumbJsonLd("founder"),
  ],
};

// Layout follows the approved founder.html preview.
const container = "mx-auto w-full max-w-[1120px] px-6 sm:px-10";
const paragraph = "font-sans text-[17px] leading-[1.6] tracking-[-0.011em] text-[#424245] sm:text-[19px] sm:leading-[1.65]";
const subheading =
  "mt-12 border-t border-[#E4DFD5] pt-[26px] font-sans text-[22px] font-semibold leading-[1.15] tracking-[-0.022em] text-[#1D1D1F] sm:text-[28px]";

const stats = [
  ["25+", "years"],
  ["26", "countries"],
  ["5", "continents"],
];

export default function FounderPage() {
  return (
    <SiteShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(profileJsonLd)} />
      <div className="bg-[#FBFAF7] text-[#1D1D1F]">
        <section aria-labelledby="founder-name" className="pb-16 pt-28 sm:pb-24 sm:pt-36">
          <div className={container}>
            <header>
              <h1
                id="founder-name"
                className="font-sans text-[40px] font-semibold leading-[1.04] tracking-[-0.035em] text-[#1D1D1F] sm:text-[56px] lg:text-[64px]"
              >
                Dr. Tarun Rochwani
              </h1>
              <p className="mt-3.5 font-sans text-[17px] font-medium tracking-[-0.01em] text-[#86601F] sm:text-[21px]">
                Founder | Executive Negotiation &amp; Leadership Coach
              </p>
            </header>

            <article
              aria-labelledby="founder-story"
              className="mt-8 grid grid-cols-1 items-start gap-8 border-t border-[#E4DFD5] pt-8 sm:mt-12 sm:pt-12 lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-[clamp(40px,7vw,104px)]"
            >
              {/* Portrait: top on mobile, sticky right column on desktop */}
              <figure className="relative order-first m-0 lg:order-last lg:sticky lg:top-[120px]">
                <span aria-hidden="true" className="absolute -bottom-3 -right-3 hidden h-full w-full rounded border border-[#C49B5B]/60 lg:block" />
                <div className="relative overflow-hidden rounded border border-[#E4DFD5] bg-[#ECE7DE] shadow-[0_24px_48px_-24px_rgba(16,29,50,0.25)]">
                  <Image
                    src={founderPortrait}
                    alt="Dr. Tarun Rochwani smiling beside a waterfront in a grey checked suit"
                    sizes="(max-width: 1024px) calc(100vw - 48px), 336px"
                    preload
                    className="block h-auto w-full"
                  />
                </div>
              </figure>

              {/* Story */}
              <div className="min-w-0 max-w-[68ch]">
                <h2
                  id="founder-story"
                  className="font-sans text-[28px] font-semibold leading-[1.1] tracking-[-0.03em] text-[#1D1D1F] sm:text-[38px] lg:text-[42px]"
                >
                  From Commercial Negotiations to Negotiation Architecture®
                </h2>
                <p className={`mt-6 ${paragraph}`}>
                  On May 13, 2014, I met Karl Lagerfeld at Chanel’s 2014/15 Cruise show on a private island off the coast of
                  Dubai. As we spoke, I was struck by the precision of his inquiry—how far he pressed his questions, down to
                  the most practical details of caring for a garment. You could hear in every question a total immersion in
                  his craft. That encounter prompted a lasting reflection on what it takes to command that level of mastery in
                  one’s own discipline, and how much more you perceive when you are fully invested in the architecture of
                  your work.
                </p>

                <div className="mt-7 space-y-[22px] sm:mt-10">
                  <p className={paragraph}>
                    I had first recognised the necessity of that rigour six years earlier, during the 2008 global financial
                    crisis. When conventional market assumptions collapsed, surface-level bargaining was no longer viable. I
                    had to examine far more closely what each party was fundamentally trying to protect, where genuine
                    flexibility existed, and the true consequences of failing to reach an accord. That period crystallised a
                    question that would define my subsequent career and doctoral research: How do stakeholders with competing
                    interests move from discord to collaboration under intense pressure?
                  </p>
                  <p className={paragraph}>
                    Across more than 25 years in senior corporate leadership, my work has spanned 26 countries across
                    construction, real estate, procurement, and global supply chains. Leading multidisciplinary teams and
                    negotiating across diverse cultural landscapes revealed how differently counterparts can interpret the
                    exact same proposal. A contractual safeguard that gives one party confidence can signal distrust to
                    another. Recognising that divergence early fundamentally alters how you frame a proposition—and expands
                    what both sides are willing to consider.
                  </p>
                </div>

                <h3 className={subheading}>From Executive Practice to Doctoral Research</h3>
                <div className="mt-3.5 space-y-[22px]">
                  <p className={paragraph}>
                    My formal study of leadership and strategic negotiation began at Harvard University and continued through
                    executive programmes at Stanford University and INSEAD. I later earned my Doctorate in Business
                    Administration (DBA) from Clermont Business School in France, concentrating on the mechanics of shifting
                    negotiation outcomes from discord to collaboration. My doctoral research investigated how emotional
                    intelligence, strategic information sharing, and structured conflict resolution govern that transition
                    within the supply chain functions of real estate development and facilities management organisations in
                    the UAE. It provided an empirical framework to dissect a challenge I had navigated in high-stakes practice
                    for decades.
                  </p>
                  <p className={paragraph}>
                    More recently, my advanced specialisation in Agentic Artificial Intelligence and Applications through IIT
                    Madras Pravartak has extended this work into technology-augmented decision-making. Today, I am developing
                    AI-driven models that enable negotiators to stress-test assumptions, rehearse high-friction scenarios, and
                    evaluate strategic pathways before executing decisions that ultimately rely on human judgement.
                  </p>
                </div>

                <h3 className={subheading}>Why I Founded Negotiation Architecture®</h3>
                <p className={`mt-3.5 ${paragraph}`}>
                  I founded Negotiation Architecture® to empower not only executive teams and organisations across
                  industries, but also individuals—whether working professionals or those navigating personal and
                  non-corporate arenas—to deliberately design their approach before entering any high-stakes conversation.
                  True leverage is built in preparation: uncovering what each counterpart genuinely needs, pressure-testing
                  alternatives, calibrating strategic trade-offs, and fortifying your posture for the moments when tension
                  escalates. Because negotiation is a universal life and leadership skill, the objective is not merely to
                  close a deal, but to engineer durable agreements that people willingly commit to—and reliably carry
                  through.
                </p>

                <div className="mt-9 border-t border-[#E4DFD5] pt-[26px]">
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
            </article>

            {/* Stats */}
            <div className="mt-12 border-t border-[#E4DFD5] pt-10 sm:mt-20 sm:pt-12">
              <dl className="grid grid-cols-3 divide-x divide-[#E4DFD5]">
                {stats.map(([value, label]) => (
                  <div key={label} className="flex flex-col gap-2 px-4 first:pl-0 sm:px-10">
                    <dt className="font-sans text-sm text-[#6E6E73] sm:text-[15px]">{label}</dt>
                    <dd className="order-first m-0 font-sans text-[36px] font-semibold leading-none tracking-[-0.03em] text-[#1D1D1F] sm:text-[48px]">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-8 font-sans text-[15px] tracking-[-0.008em] text-[#6E6E73]">
                Direct oversight of multi-million dollar USD portfolios.
              </p>
            </div>
          </div>
        </section>

        <ClosingCta />
      </div>
    </SiteShell>
  );
}
