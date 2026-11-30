import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageIntro } from "@/components/site/Layout";
import { VendorLeaderboard } from "@/components/site/VendorLeaderboard";
import { announcements } from "@/lib/content";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/announcements")({
  head: () => pageHead("Announcements", "News from Ayari, plus this week's top three vendors."),
  component: Announcements,
});

function Announcements() {
  return (
    <PageShell>
      <PageIntro eyebrow="Announcements" title="What's" italic="new."><p>Updates from Ayari, with new voices and independent brands as they join the room.</p></PageIntro>
      <section className="mx-auto max-w-7xl px-5 pb-28 md:px-10">
        <VendorLeaderboard />
        <ul className="mt-16 space-y-10">
          {announcements.map((a, i) => (
            <li key={`${a.title}-${i}`} className="border-t pt-6">
              <p className="eyebrow text-primary">{a.date}</p>
              <h2 className="mt-3 text-3xl">{a.title}</h2>
              <p className="mt-3 max-w-2xl text-muted-foreground">{a.body}</p>
            </li>
          ))}
        </ul>
      </section>
    </PageShell>
  );
}
