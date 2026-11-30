import { Link } from "@tanstack/react-router";
import { PageShell } from "./Layout";
import { contactDetails } from "@/lib/content";
import { legalUpdated, type LegalSection } from "@/lib/legal-content";

export function LegalPage({ kind, sections }: { kind: "privacy" | "terms"; sections: LegalSection[] }) {
  const privacy = kind === "privacy";
  return (
    <PageShell>
      <header className="px-5 pb-14 pt-36 md:px-10 md:pt-48">
        <div className="mx-auto max-w-7xl">
          <p className="eyebrow text-primary">Ayari / Legal</p>
          <h1 className="mt-6 text-5xl leading-tight md:text-7xl">{privacy ? "Privacy Policy" : "Terms of Service"}</h1>
          <p className="mt-6 text-sm text-muted-foreground">Last updated: {legalUpdated}</p>
          <p className="mt-6 max-w-2xl border-l-2 border-primary pl-5 text-sm leading-7 text-muted-foreground">Draft for review before launch. Ayari’s legal business details and final seller policies still need confirmation. This document is not legal advice.</p>
        </div>
      </header>
      <div className="mx-auto grid max-w-7xl gap-12 px-5 pb-28 md:px-10 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-20">
        <nav aria-label="Legal pages" className="border-t pt-6">
          <div className="flex flex-wrap gap-x-8 gap-y-4 lg:flex-col lg:items-start">
            <Link to="/privacy" className={privacy ? "font-semibold text-primary" : "text-muted-foreground hover:text-primary"} aria-current={privacy ? "page" : undefined}>Privacy Policy</Link>
            <Link to="/terms" className={!privacy ? "font-semibold text-primary" : "text-muted-foreground hover:text-primary"} aria-current={!privacy ? "page" : undefined}>Terms of Service</Link>
          </div>
        </nav>
        <article className="min-w-0 max-w-3xl">
          {sections.map((section, index) => (
            <section key={section.title} className="border-t pb-10 pt-6">
              <p className="eyebrow text-primary">{String(index + 1).padStart(2, "0")}</p>
              <h2 className="mt-3 text-2xl leading-snug md:text-3xl">{section.title}</h2>
              {section.paragraphs.map(paragraph => <p key={paragraph} className="mt-4 leading-8 text-muted-foreground">{paragraph}</p>)}
            </section>
          ))}
          <section className="border-t pt-6">
            <h2 className="text-2xl">Contact Ayari</h2>
            <a href={`mailto:${contactDetails.inquiriesEmail}`} className="mt-4 inline-block break-all text-primary underline underline-offset-4">{contactDetails.inquiriesEmail}</a>
          </section>
        </article>
      </div>
    </PageShell>
  );
}