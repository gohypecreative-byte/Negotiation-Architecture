"use client";

// Inner-page content aligned with Final Pravartak and subsequent approved science corrections.
import { type ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import styles from "./editorial-pages.module.css";
import { ClosingCta } from "./closing-cta";

type EmbedProps = { embedded?: boolean };

/** Root wrapper; when embedded in the one-page home it gets an anchor id and an h2 title. */
function PageRoot({ id, embedded, children, className = "" }: { id: string; embedded?: boolean; children: ReactNode; className?: string }) {
  return <div id={embedded ? id : undefined} className={`${styles.page} ${embedded ? styles.embedded : ""} ${className}`}>{children}</div>;
}

function PageTitle({ embedded, children }: { embedded?: boolean; children: ReactNode }) {
  const Title = embedded ? "h2" : "h1";
  return <Title className={styles.pageTitle}>{children}</Title>;
}

function Eyebrow({ children }: { children: ReactNode }) {
  return <p className={styles.eyebrow}>{children}</p>;
}

function Action({ href, children, secondary = false }: { href: string; children: ReactNode; secondary?: boolean }) {
  return <Link href={href} className={secondary ? styles.textLink : styles.button}>{children}{!secondary && <ArrowRight size={16} aria-hidden="true" />}</Link>;
}


const programmeDetails = [
  {
    id: "executive-coaching-advisory", label: "01 · Individual & executive support", title: "Executive Coaching & Advisory",
    description: "Focused support to prepare for important conversations and strengthen personal capability.",
    photo: "/website pictures formal and informal/executive-negotiation-advisory.jpg",
    alt: "Dr. Tarun Rochwani seated in an executive chair",
    offers: [
      { title: "Executive Advisory", text: "Structured support for complex commercial and leadership negotiations.", action: "Enquire about advisory" },
      { title: "One-to-One Coaching", text: "Orientation, pre-session assessment and core focused coaching sessions.", action: "Enquire about coaching" },
      { title: "Negotiation Readiness Diagnostic", text: "Assess preparation, priorities and capability before an important negotiation.", action: "Enquire about the diagnostic" },
    ],
  },
  {
    id: "negotiation-programmes", label: "02 · Structured learning", title: "Negotiation Programmes",
    description: "Structured learning in strategic judgement, behavioural awareness and practical skill.",
    photo: "/images/gallery/negotiation-programmes-certification.jpg",
    alt: "Dr. Tarun Rochwani presenting Mastering Negotiations: Skills & Techniques",
    offers: [
      { title: "Negotiation Architecture® Certification", text: "Three levels within the certification pathway.", action: "Enquire about certification" },
    ],
    levels: ["Foundation", "Strategic", "Master"],
  },
  {
    id: "corporate-team-development", label: "03 · Organisations", title: "Corporate & Team Development",
    description: "Strengthen negotiation capability across teams.",
    photo: "/images/gallery/corporate-negotiation-training.jpg",
    alt: "Dr. Tarun Rochwani speaking at the Middle East Procuretech Summit",
    offers: [
      { title: "Workshops & tailored learning", text: "Workshops and tailored learning that strengthen how teams prepare, communicate and decide.", action: "Discuss team development" },
    ],
  },
];

export function ProgramsContent({ embedded = false }: EmbedProps) {
  return <PageRoot id="advisory-programmes" embedded={embedded}>
    <section className={`${styles.container} ${styles.hero} ${styles.wideHero}`}>
      <Eyebrow>Programmes &amp; Advisory</Eyebrow>
      <PageTitle embedded={embedded}>Learn the system. Apply it to what matters.</PageTitle>
      <p className={styles.lead}>From a single conversation to an entire team.</p>
    </section>
    <section id="learning-formats" aria-label="Programmes and advisory options" className={styles.container}>
      <div className={styles.programmeCards}>{programmeDetails.map(program => <article key={program.title} id={program.id} className={styles.programmeCard}>
        <figure className={styles.programmeImage}>
          <span aria-hidden="true" className={styles.programmeImageFrame} />
          <div className={styles.programmeImageInner}>
            <Image src={program.photo} alt={program.alt} fill sizes="(max-width: 800px) calc(100vw - 48px), (max-width: 1360px) 46vw, 600px" className="editorial-photo" />
          </div>
        </figure>
        <div className={styles.programmeBody}>
          <Eyebrow>{program.label}</Eyebrow>
          <h2>{program.title}</h2>
          <p className={styles.programmeDescription}>{program.description}</p>
          <div className={styles.programmeOffers}>{program.offers.map(offer => <section key={offer.title}>
            <h3>{offer.title}</h3>
            <p>{offer.text}</p>
            {program.levels && <ol className={styles.certificationLevels} aria-label="Certification levels">{program.levels.map((level, index) => <li key={level}><span>{`Level 0${index + 1}`}</span><strong>{level}</strong></li>)}</ol>}
            <Action href={`/contact?interest=${encodeURIComponent(offer.title)}`} secondary>{offer.action} <ArrowRight size={15} aria-hidden="true" /></Action>
          </section>)}</div>
        </div>
      </article>)}</div>
    </section>
    <section id="she-negotiates" className={styles.initiative} aria-labelledby="initiative-heading">
      <div className={`${styles.container} ${styles.initiativeInner}`}>
        <h2 id="initiative-heading" className={styles.initiativeLogo}>
          <Image
            src="/images/brand/she-negotiates-logo.png"
            alt="She Negotiates — Women's Negotiation Empowerment Initiative"
            width={2007}
            height={783}
            sizes="(max-width: 800px) calc(100vw - 48px), 520px"
          />
        </h2>
        <div className={styles.initiativeBody}>
          <p className={styles.initiativeKicker}>A complimentary initiative</p>
          <p className={styles.initiativeText}>Developing confidence, structured preparation and the ability to engage under pressure.</p>
          <Link href="/contact?interest=She%20Negotiates" className={styles.initiativeButton}>
            Enquire about the initiative <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
    <ClosingCta />
  </PageRoot>;
}

export { ContactContent } from "./contact-content";
