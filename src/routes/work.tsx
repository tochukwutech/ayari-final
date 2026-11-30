import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageShell, PageIntro } from "@/components/site/Layout";
import { WorkSequence } from "@/components/site/WorkSequence";
import { projects, type WorkCategory } from "@/lib/content";

export const Route = createFileRoute("/work")({
  head: () => ({ meta: [
    { title: "Work — Ayari" },
    { name: "description", content: "Experiences, creative, collaborations and releases by Ayari." },
    { property: "og:title", content: "Ayari — Work" },
    { property: "og:description", content: "A portfolio of culture-led work." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Work,
});

const filters: { key: "all" | WorkCategory; label: string }[] = [
  { key: "all", label: "All" }, { key: "experiences", label: "Experiences" }, { key: "creative", label: "Creative" },
  { key: "collaborations", label: "Collaborations" }, { key: "releases", label: "Releases" },
];

function Work() {
  const [f, setF] = useState<"all" | WorkCategory>("all");
  const list = f === "all" ? projects : projects.filter((p) => p.category === f);
  return (
    <PageShell>
      <PageIntro eyebrow="Work" title="Selected" italic="work.">
        <p>A record of the rooms, ideas and collaborations Ayari brings to life.</p>
      </PageIntro>
      <section className="px-5 pb-28 md:px-10">
        <div className="mx-auto max-w-7xl">
          <div role="group" aria-label="Filter work" className="flex flex-wrap gap-x-8 gap-y-3 border-b pb-6">
            {filters.map((x) => (
              <button key={x.key} aria-pressed={f === x.key} onClick={() => setF(x.key)}
                className={`border-b-2 pb-1 text-lg font-bold transition md:text-xl ${f === x.key ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`}>{x.label}</button>
            ))}
          </div>
          <div className="mt-20" key={f}><WorkSequence items={list} /></div>
        </div>
      </section>
    </PageShell> 
  );
}
