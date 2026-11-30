import type { projects } from "@/lib/content";
import { WorkGallery } from "./WorkGallery";

export function ProjectCard({ p, tall = false }: { p: (typeof projects)[number]; tall?: boolean }) {
  return (
    <article className="group">
      <div className={`grain relative overflow-hidden rounded-sm bg-plum ${tall ? "aspect-[3/4]" : "aspect-[4/5]"}`}>
        <img src={p.image} alt={p.alt} loading="lazy" width={1024} height={1280} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h3 className="text-3xl transition group-hover:text-primary">{p.title}</h3>
        <span className="eyebrow text-muted-foreground">{p.type}</span>
      </div>
      <p className="mt-2 text-sm text-muted-foreground">{p.description}</p>
      <dl className="mt-3 grid grid-cols-2 gap-2 text-xs">
        <div><dt className="eyebrow text-[0.6rem] text-muted-foreground">With</dt><dd>{p.collaborators}</dd></div>
        <div><dt className="eyebrow text-[0.6rem] text-muted-foreground">Ayari's role</dt><dd>{p.role}</dd></div>
      </dl>
      <WorkGallery project={p} />
    </article>
  );
}
