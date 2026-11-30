import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, PageIntro } from "@/components/site/Layout";
import { Reveal } from "@/components/site/Reveal";
import { TeamGrid } from "@/components/site/TeamGrid";
import { images } from "@/lib/content";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [
    { title: "About — Ayari" },
    { name: "description", content: "Ayari grew from the Popup Team's hands-on experience into a wider creative and lifestyle platform." },
    { property: "og:title", content: "About Ayari" },
    { property: "og:description", content: "From building pop-ups to building worlds." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: About,
});

const beats = [
  ["Rooms first", "Ayari began with the Popup Team — setting up, hosting and learning what makes a space come alive."],
  ["Then ideas", "Every room needed a story, a look, a reason to show up. So we started shaping those too."],
  ["Then together", "Artists and brands asked to build with us. Collaborations and releases followed naturally."],
  ["Now, a world", "Experiences, creative, collaborations and community — connected, and growing as one."],
];

function About() {
  return (
    <PageShell>
      <PageIntro eyebrow="About" title="From pop-ups" italic="to a point of view.">
        <p>Ayari is the next chapter of the Popup Team: the same hands-on instinct for bringing people together, now extended into creative direction, collaborations and culture-led products.</p>
      </PageIntro>
      <section className="px-5 md:px-10">
        <Reveal className="grain mx-auto max-w-7xl overflow-hidden rounded-sm">
          <img src="/photos/concert3.jpg" alt="Two people sharing a laugh at an evening event" loading="lazy" width={1024} height={1280} className="aspect-[21/9] w-full object-cover" />
        </Reveal>
      </section>
      <section className="px-5 py-28 md:px-10">
        <ol className="mx-auto grid max-w-7xl gap-12 md:grid-cols-4">
          {beats.map(([t, b], i) => (
            <Reveal as="li" key={t} delay={i * 100} className="border-t border-foreground pt-6">
              <span className="eyebrow text-primary">0{i + 1}</span>
              <h2 className="mt-4 text-4xl">{t}</h2>
              <p className="mt-3 text-muted-foreground">{b}</p>
            </Reveal>
          ))}
        </ol>
      </section>
      <section className="bg-ink px-5 py-28 text-ink-foreground md:px-10">
        <Reveal className="mx-auto max-w-4xl">
          <p className="font-display text-4xl font-bold tracking-tight leading-tight md:text-6xl">The physical and the creative aren't separate jobs. <em className="font-serif font-normal text-lavender">They're the same story, told in different rooms.</em></p>
          <Link to="/what-we-do" className="mt-12 inline-block eyebrow border-b border-lavender pb-1 text-lavender">What we do →</Link>
        </Reveal>
      </section>
      <section className="px-5 py-28 md:px-10">
        <div className="mx-auto mb-12 max-w-7xl">
          <p className="eyebrow text-primary">The people</p>
          <h2 className="mt-4 text-5xl md:text-7xl">Meet the <em className="font-serif font-normal">Ayari team.</em></h2>
        </div>
        <TeamGrid />
      </section>
    </PageShell>
  );
}
