import type { projects } from "@/lib/content";
import { Reveal } from "./Reveal";
import { WorkGallery } from "./WorkGallery";

type P = (typeof projects)[number];

/** Editorial, asymmetric sequence — each row varies size, crop and text placement. */
const layouts = [
  { img: "md:col-span-7 aspect-[4/3]", text: "md:col-span-4 md:col-start-9 md:self-end" },
  { img: "md:col-span-4 md:col-start-2 aspect-[3/4] md:order-2", text: "md:col-span-5 md:col-start-7 md:order-1 md:self-center" },
  { img: "md:col-span-9 md:col-start-4 aspect-[16/9]", text: "md:col-span-3 md:row-start-1 md:self-start" },
  { img: "md:col-span-5 md:col-start-2 aspect-[4/5]", text: "md:col-span-5 md:col-start-8 md:self-end" },
];

export function WorkSequence({ items, startIndex = 0 }: { items: P[]; startIndex?: number }) {
  return (
    <div className="space-y-24 md:space-y-40">
      {items.map((p, i) => {
        const l = layouts[(i + startIndex) % layouts.length];
        if (!l) return null;
        return (
          <Reveal as="article" key={p.title} className="group grid gap-6 md:grid-cols-12 md:gap-8">
            <div className={`relative overflow-hidden ${l.img}`}>
              <img src={p.image} alt={p.alt} loading="lazy" width={1024} height={1280} className="h-full w-full object-cover transition duration-[900ms] ease-out group-hover:scale-[1.04]" />
            </div>
            <div className={l.text}>
              <p className="eyebrow text-primary">{String(i + 1).padStart(2, "0")} — {p.type}</p>
              <h3 className="mt-3 text-4xl md:text-6xl">{p.title}</h3>
              <p className="mt-4 max-w-sm text-muted-foreground">{p.description}</p>
              <dl className="mt-6 grid max-w-sm grid-cols-2 gap-4 border-t pt-4 text-sm">
                <div><dt className="eyebrow text-[0.6rem] text-muted-foreground">With</dt><dd className="mt-1">{p.collaborators}</dd></div>
                <div><dt className="eyebrow text-[0.6rem] text-muted-foreground">Ayari's role</dt><dd className="mt-1">{p.role}</dd></div>
              </dl>
              <WorkGallery project={p} />
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
