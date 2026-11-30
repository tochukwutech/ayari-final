import { vendorsOfTheWeek } from "@/lib/content";
import { Link } from "@tanstack/react-router";

const tiers = { 1: { label: "1st", size: "md:pt-0" }, 2: { label: "2nd", size: "md:pt-10" }, 3: { label: "3rd", size: "md:pt-16" } } as const;

export function VendorLeaderboard() {
  const sorted = [...vendorsOfTheWeek.vendors].sort((a, b) => a.rank - b.rank);
  if (sorted.length === 0) return <section aria-labelledby="votw" className="border-y py-10"><h2 id="votw" className="text-4xl">The marketplace <em className="font-serif font-normal text-primary">is taking shape.</em></h2><p className="mt-4 text-muted-foreground">Get early access to discover independent brands and products.</p><Link to="/marketplace" className="mt-4 inline-block font-bold text-primary underline underline-offset-4">Register for early access →</Link></section>;
  return (
    <section aria-labelledby="votw" className="border-y py-10">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 id="votw" className="text-4xl">Vendors of the <em className="font-serif font-normal text-primary">week</em></h2>
        <p className="eyebrow text-muted-foreground">{vendorsOfTheWeek.week}</p>
      </div>
      <ol className="mt-8 grid gap-6 md:grid-cols-3 md:items-start">
        {sorted.map((v) => (
          <li key={v.rank} className={tiers[v.rank].size}>
            <div className={`p-6 ${v.rank === 1 ? "bg-primary text-primary-foreground" : "bg-muted"}`}>
              <span className="font-display text-5xl font-black">{tiers[v.rank].label}</span>
              <h3 className="mt-4 text-2xl">{v.name}</h3>
              {v.note && <p className={`mt-2 text-sm ${v.rank === 1 ? "opacity-90" : "text-muted-foreground"}`}>{v.note}</p>}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
