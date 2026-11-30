import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { closingCta } from "@/lib/negotiation-content";

/** "Your next conversation" closing band — shared by every page so it matches the home page. */
export function ClosingCta({ href = closingCta.href, atTop = false }: { href?: string; atTop?: boolean } = {}) {
  // atTop: first section on the page, so it clears the fixed header instead of drawing a top rule.
  const spacing = atTop ? "pb-16 pt-32 sm:pb-20 sm:pt-40" : "border-t border-[#080E1B]/10 py-16 sm:py-24";
  return (
    <section aria-labelledby="closing-cta-heading" className={`relative overflow-hidden bg-white text-[#080E1B] ${spacing}`}>
      <div className="relative mx-auto flex max-w-4xl flex-col items-center px-6 text-center sm:px-10">
        <p className="mb-6 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#A8741F]">Your next conversation</p>
        <h2 id="closing-cta-heading" className="text-balance font-serif text-4xl font-normal leading-[1.12] tracking-tight sm:text-5xl lg:text-[56px]">
          Prepare with intention.<br />
          <span className="text-[#A8741F]">Engage with clarity.</span>
        </h2>
        <p className="mt-6 max-w-2xl font-sans text-base leading-relaxed text-[#283344] sm:text-lg">{closingCta.text}</p>
        <Link href={href}className="mt-9 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#C89B59] px-8 py-3.5 font-sans text-sm font-semibold text-white transition-colors hover:bg-[#A8741F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8741F] sm:w-auto">
          {closingCta.action} <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
