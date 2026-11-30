import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, PageIntro } from "@/components/site/Layout";
import { Reveal } from "@/components/site/Reveal";
import { visiblePillars } from "@/lib/content";

const COUNT_WORDS = ["No", "One", "Two", "Three", "Four", "Five", "Six"];

export const Route = createFileRoute("/what-we-do")({
  head: () => ({ meta: [
    { title: "What We Do — Ayari" },
    { name: "description", content: "Experiences; Creative and Marketing; Collaborations and Releases." },
    { property: "og:title", content: "What Ayari does" },
    { property: "og:description", content: "Three connected ways Ayari makes culture happen." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: WhatWeDo,
});

function WhatWeDo() {
    const ways = visiblePillars.length;
    const waysWord = COUNT_WORDS[ways] ?? String(ways);

  return (
    <PageShell>
      <PageIntro eyebrow="What we do" title={`${waysWord} ways in.`} italic="One world.">
        <p>We build the experience, shape the story around it, and find the people and products that carry it further. Take one part, or all of them.</p>
      </PageIntro>
      <div className="px-5 pb-28 md:px-10">
        {visiblePillars.map((p, i) => (
          <section key={p.no} className="mx-auto grid max-w-7xl items-center gap-10 border-t py-20 md:grid-cols-2 md:gap-20">
            <Reveal className={i % 2 ? "md:order-2" : ""}>
              <div className="grain aspect-[4/5] overflow-hidden rounded-sm"><img src={p.image} alt={p.alt} loading="lazy" width={1024} height={1280} className="h-full w-full object-cover transition duration-700 hover:scale-105" /></div>
            </Reveal>
            <Reveal delay={120}>
              <span className="eyebrow text-primary">{p.no}</span>
              <h2 className="mt-4 text-[11vw] md:text-7xl">{p.title}</h2>
              <p className="font-serif text-2xl italic text-violet">{p.italic}</p>
              <p className="mt-6 text-lg text-muted-foreground">{p.body}</p>
              <ul className="mt-8 flex flex-wrap gap-2">{p.items.map((it) => <li key={it} className="border-b pb-1 pr-4 text-sm font-semibold">{it}</li>)}</ul>
            </Reveal>
          </section>
        ))}
        <Reveal className="mx-auto max-w-7xl bg-primary p-10 text-primary-foreground md:p-16">
          <h2 className="text-5xl md:text-7xl">Got a room in mind? <em>Or just a feeling?</em></h2>
          <Link to="/contact" className="mt-8 inline-block bg-ink px-7 py-4 text-sm font-bold text-ink-foreground transition hover:-translate-y-0.5">Start a project</Link>
        </Reveal>
      </div>
    </PageShell>
  );
}
