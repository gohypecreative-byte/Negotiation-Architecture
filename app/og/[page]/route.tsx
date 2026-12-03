import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { PAGES, type PageKey } from "@/lib/seo";

// Page-specific 1200×630 social sharing images, rendered once at build time.
export const dynamicParams = false;

export function generateStaticParams() {
  return (Object.keys(PAGES) as PageKey[]).map((page) => ({ page }));
}

const NAVY = "#080E1B";
const GOLD = "#C89B59";
const SAND = "#D8BE96";

const HEADLINES: Record<PageKey, { kicker: string; headline: string; detail: string }> = {
  home: { kicker: "Negotiation Training & Coaching", headline: "Design the outcome before you enter the room.", detail: "Research-informed training, executive coaching and advisory." },
  about: { kicker: "About", headline: "Negotiation science, strategic preparation and behavioural awareness.", detail: "The philosophy behind Negotiation Architecture®." },
  methodology: { kicker: "Strategic Negotiation Framework", headline: "Understand · Analyse · Design · Engage · Achieve", detail: "A research-informed, five-stage methodology." },
  programmes: { kicker: "Programmes & Advisory", headline: "Negotiation coaching, training & certification.", detail: "Executive advisory · Corporate training · Certification · She Negotiates" },
  founder: { kicker: "Founder | Executive Negotiation & Leadership Coach", headline: "Dr. Tarun Rochwani", detail: "25+ Years · 26 Countries · 5 Continents" },
  contact: { kicker: "Contact", headline: "Start a conversation.", detail: "Executive advisory, coaching, certification and team development." },
  privacy: { kicker: "Privacy Policy", headline: "How personal information is collected, used and protected.", detail: "NegoScience Leadership Consulting" },
  terms: { kicker: "Terms of Service", headline: "Terms governing our website, programmes and services.", detail: "NegoScience Leadership Consulting" },
};

const asDataUrl = async (path: string, mime: string) =>
  `data:${mime};base64,${(await readFile(join(process.cwd(), "public", path))).toString("base64")}`;

export async function GET(_request: Request, { params }: { params: Promise<{ page: string }> }) {
  const key = (await params).page as PageKey;
  const copy = HEADLINES[key];
  if (!copy) return new Response("Not found", { status: 404 });

  const monogram = await asDataUrl("images/brand/na-monogram-white.png", "image/png");
  const portrait = key === "founder" ? await asDataUrl("web-image/dr-tarun-rochwani-founder.jpg", "image/jpeg") : null;
  const isFounder = key === "founder";

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: NAVY, color: "white", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1, padding: "64px 72px", borderTop: `10px solid ${GOLD}` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={monogram} width={56} height={56} alt="" />
            <div style={{ display: "flex", fontSize: 24, fontWeight: 700, letterSpacing: 5 }}>
              NEGOTIATION&nbsp;<span style={{ color: GOLD }}>ARCHITECTURE</span>®
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            <div style={{ fontSize: 26, color: GOLD, letterSpacing: 1 }}>{copy.kicker}</div>
            <div style={{ fontSize: isFounder ? 72 : 58, fontWeight: 600, lineHeight: 1.1, maxWidth: isFounder ? 640 : 1000 }}>{copy.headline}</div>
            <div style={{ fontSize: 26, color: SAND }}>{copy.detail}</div>
          </div>

          <div style={{ display: "flex", flexDirection: isFounder ? "column" : "row", gap: 8, justifyContent: "space-between", fontSize: 22, color: SAND, maxWidth: isFounder ? 640 : 1060 }}>
            <span>Structure. Precision. Influence by Design.</span>
            <span style={{ letterSpacing: 3 }}>NEGOTIATIONARCHITECTURE.COM</span>
          </div>
        </div>
        {portrait && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={portrait} width={380} height={630} alt="" style={{ objectFit: "cover", objectPosition: "center top" }} />
        )}
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
