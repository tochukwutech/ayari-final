import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { PageShell } from "@/components/site/Layout";
import { Reveal } from "@/components/site/Reveal";
import { WorkSequence } from "@/components/site/WorkSequence";
import { images, visiblePillars, projects } from "@/lib/content";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ayari — Culture, made in the room" },
      { name: "description", content: "Ayari is a culture-led creative marketing and lifestyle agency: experiences, creative, collaborations and releases." },
      { property: "og:title", content: "Ayari — Culture, made in the room" },
      { property: "og:description", content: "Experiences, creative and collaborations from the team behind the Popup Team." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function useParallax() {
  const refs = useRef<(HTMLElement | null)[]>([]);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        refs.current.forEach((el) => { if (el) el.style.transform = `translate3d(0, ${y * Number(el.dataset["speed"])}px, 0)`; });
      });
    };
    window.addEventListener("scroll", on, { passive: true });
    return () => { window.removeEventListener("scroll", on); cancelAnimationFrame(raf); };
  }, []);
  return (i: number) => (el: HTMLElement | null) => { refs.current[i] = el; };
}

function Home() {
  const px = useParallax();
  return (
    <PageShell>
      {/* Opening composition */}
      <section className="relative overflow-hidden px-5 pb-16 pt-28 md:px-10 md:pb-24 md:pt-32">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-start justify-between gap-6 text-xs">
            <p className="eyebrow text-muted-foreground">Creative · Marketing · Lifestyle</p>
            <p className="eyebrow hidden text-muted-foreground md:block">Grown from the Popup Team</p>
          </div>

          <div className="relative mt-6 md:mt-10">
            <h1 ref={px(0)} data-speed="-0.06" className="relative z-10 select-none font-display text-[27vw] font-black uppercase leading-[0.78] tracking-[-0.07em] md:text-[23vw] xl:text-[21rem]">
              Ayari<span className="text-primary">.</span>
            </h1>

            {/* Fragments of the world */}
            <div className="relative mt-6 grid grid-cols-12 gap-3 md:-mt-[9vw] md:gap-5 xl:-mt-32">
              <figure ref={px(1)} data-speed="0.04" className="col-span-7 md:col-span-5 md:col-start-2">
                <img src="/photos/popup-crowd.jpg" alt="Silhouetted crowd beneath violet light installations at a night event" width={1920} height={1088} className="aspect-[4/5] w-full object-cover md:aspect-[4/5]" />
                <figcaption className="eyebrow mt-2 text-[0.6rem] text-muted-foreground">Fig. 01 — The live room</figcaption>
              </figure>
              <figure ref={px(2)} data-speed="-0.05" className="col-span-5 mt-16 md:col-span-3 md:mt-40">
                <img src="/photos/dto1.jpg" alt="An artist's hands pulling a purple screen print" width={1024} height={1280} className="aspect-[3/4] w-full object-cover" />
                <figcaption className="eyebrow mt-2 text-[0.6rem] text-muted-foreground">Fig. 02 — The vision</figcaption>
              </figure>
              <div className="col-span-12 mt-4 flex flex-col justify-end gap-8 md:col-span-3 md:mt-0 md:pb-4">
                <figure ref={px(3)} data-speed="0.08" className="hidden md:block">
                  <img src="/photos/concert3.jpg" alt="Limited edition objects displayed on a plinth" width={1024} height={1280} className="aspect-square w-full object-cover" />
                  <figcaption className="eyebrow mt-2 text-[0.6rem] text-muted-foreground">Fig. 03 — The object</figcaption>
                </figure>
                <div>
                  <p className="text-lg leading-snug">Ayari creates, promotes and produces culture-led experiences — and the ideas, collaborations and objects that carry them further.</p>
                  <div className="mt-6 flex flex-col gap-3 text-sm font-bold">
                    <a href="#work" className="group inline-flex items-center gap-3 border-b-2 border-primary pb-1 self-start">Explore the work <span className="transition group-hover:translate-x-1">→</span></a>
                    <Link to="/contact" className="self-start text-muted-foreground hover:text-foreground">Work with Ayari</Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Point of view */}
      <section className="px-5 py-28 md:px-10 md:py-48">
        <div className="mx-auto max-w-7xl">
          <Reveal><p className="eyebrow text-primary">Point of view</p></Reveal>
          <Reveal><h2 className="mt-8 max-w-6xl text-5xl md:text-[6.5rem]">Culture isn't broadcast. It's <em className="text-primary">gathered</em> — in rooms, around people, over nights you keep retelling.</h2></Reveal>
          <Reveal delay={150} className="mt-14 grid md:grid-cols-12">
            <p className="text-lg text-muted-foreground md:col-span-5 md:col-start-8">We started by building Pop Up Market and learned what makes people stay, talk and come back. Ayari takes that instinct and builds whole worlds with it — for artists, for brands, and for ourselves.</p>
          </Reveal>
        </div>
      </section>

      {/* The work */}
      <section id="work" className="scroll-mt-20 px-5 pb-28 md:px-10 md:pb-44">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mb-20 flex flex-col justify-between gap-6 border-t border-foreground pt-6 md:flex-row md:items-baseline">
            <h2 className="text-6xl md:text-9xl">The work</h2>
            <p className="max-w-xs text-sm text-muted-foreground">Stories from the rooms, ideas and collaborations we bring to life.</p>
          </Reveal>
          <WorkSequence items={projects.slice(0, 4)} />
          <Reveal className="mt-24"><Link to="/work" className="group inline-flex items-baseline gap-4 font-display text-4xl font-extrabold tracking-tight md:text-6xl">All work <span className="text-primary transition group-hover:translate-x-2">→</span></Link></Reveal>
        </div>
      </section>

      {/* What Ayari does */}
      <section className="bg-ink px-5 py-28 text-ink-foreground md:px-10 md:py-40">
        <div className="mx-auto max-w-7xl">
          <Reveal className="grid gap-6 md:grid-cols-12">
            <p className="eyebrow text-lavender md:col-span-3">One practice</p>
            <p className="max-w-xl text-lg opacity-80 md:col-span-6">We build the experience, shape the story around it, and find the people and products that carry it further.</p>
          </Reveal>
          <ul className="mt-16 border-t border-ink-foreground/20">
            {visiblePillars.map((p, i) => (
              <Reveal as="li" key={p.no} delay={i * 80} className="border-b border-ink-foreground/20">
                <Link to="/what-we-do" className="group grid items-center gap-4 py-10 md:grid-cols-12 md:py-14">
                  <span className="eyebrow text-lavender md:col-span-1">{p.no}</span>
                  <h3 className="text-[11vw] transition group-hover:text-lavender md:col-span-6 md:text-7xl">{p.title}</h3>
                  <p className="text-sm opacity-70 md:col-span-4">{p.body}</p>
                  <div className="hidden h-20 overflow-hidden md:col-span-1 md:block"><img src={p.image} alt="" loading="lazy" className="h-full w-full scale-110 object-cover opacity-0 transition duration-500 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:opacity-100" /></div>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Closing invitation */}
      <section className="relative overflow-hidden bg-primary px-5 py-28 text-primary-foreground md:px-10 md:py-40">
        <Reveal className="mx-auto max-w-7xl">
          <p className="eyebrow">Brands · Artists · Venues · The culturally curious</p>
          <Link to="/contact" className="group mt-10 block">
            <h2 className="text-[16vw] leading-[0.85] md:text-[10rem]">Let's make the <em>next room.</em></h2>
            <span className="mt-10 inline-flex items-center gap-4 border-b-2 border-primary-foreground pb-1 text-lg font-bold">Work with us <span className="transition group-hover:translate-x-2">→</span></span>
          </Link>
        </Reveal>
      </section>
    </PageShell>
  );
}
