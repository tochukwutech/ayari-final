import { useState } from "react";
import { ArrowLeft, ArrowRight, Images, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { workGalleries, type projects } from "@/lib/content";

export function WorkGallery({ project }: { project: (typeof projects)[number] }) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const photos = workGalleries[project.slug] ?? [];
  const active = photos[index];
  function move(direction: number) {
    if (photos.length) setIndex(i => (i + direction + photos.length) % photos.length);
  }
  return <>
    <Button variant="link" className="mt-6 h-auto px-0 text-base" onClick={() => { setIndex(0); setOpen(true); }}><Images />View gallery<ArrowRight /></Button>
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="flex max-h-[92dvh] w-[calc(100%-2rem)] max-w-6xl flex-col gap-0 overflow-y-auto p-5 md:p-8" onKeyDown={e => {
        if (e.key === "ArrowRight") move(1);
        if (e.key === "ArrowLeft") move(-1);
      }}>
        <p className="eyebrow pr-8 text-primary">Ayari project gallery</p>
        <DialogTitle className="mt-3 pr-8 font-display text-3xl font-extrabold leading-tight md:text-5xl">{project.title}</DialogTitle>
        <DialogDescription className="mt-2">{project.type} — {project.role}</DialogDescription>
        {active ? <>
          <div className="relative mt-6 flex h-[38dvh] min-h-48 items-center justify-center bg-ink md:h-[48dvh]">
            {active.video ? <video key={`video-${index}`} src={active.video} poster={active.image} aria-label={active.alt} controls playsInline preload="metadata" className="h-full w-full bg-ink object-contain" /> : <img src={active.image} alt={active.alt} className="h-full w-full object-contain" />}
            {photos.length > 1 && <>
              <Button variant="secondary" size="icon" title="Previous photo" aria-label="Previous photo" className="absolute left-3" onClick={() => move(-1)}><ArrowLeft /></Button>
              <Button variant="secondary" size="icon" title="Next photo" aria-label="Next photo" className="absolute right-3" onClick={() => move(1)}><ArrowRight /></Button>
            </>}
          </div>
          <div className="mt-3 flex justify-between gap-4 text-xs text-muted-foreground"><span>{active.caption ?? active.alt}</span><span className="shrink-0">{index + 1} / {photos.length}</span></div>
          {photos.length > 1 && <div className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-6">
            {photos.map((photo, i) => <Button key={`${photo.image}-${i}`} variant="ghost" aria-label={`View ${photo.video ? "clip" : "photo"} ${i + 1}`} aria-pressed={i === index} className={`relative h-auto w-full overflow-hidden rounded-sm p-0 ${i === index ? "ring-2 ring-primary ring-offset-2" : ""}`} onClick={() => setIndex(i)}><img src={photo.image} alt={photo.alt} className="aspect-square w-full object-cover" />{photo.video && <span className="absolute inset-0 grid place-items-center" aria-hidden><span className="grid size-8 place-items-center rounded-full bg-ink/70"><Play className="size-3.5 fill-current text-background" /></span></span>}</Button>)}
          </div>}
        </> : <p className="my-10 text-muted-foreground">No gallery photos yet.</p>}
      </DialogContent>
    </Dialog>
  </>;
}
