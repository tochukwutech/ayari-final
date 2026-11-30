import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { PageShell, PageIntro } from "@/components/site/Layout";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [
    { title: "Contact — Work with Ayari" },
    { name: "description", content: "Brands, artists, venues and collaborators: start a conversation with Ayari." },
    { property: "og:title", content: "Work with Ayari" },
    { property: "og:description", content: "Tell us about the room you want to build." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Contact,
});

const field = "w-full border-0 border-b border-input bg-transparent py-3 text-lg outline-none transition focus:border-primary";

function Contact() {
  const [sent, setSent] = useState(false);
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    const values = new FormData(form);
    const subject = encodeURIComponent(`Ayari inquiry: ${values.get("type")}`);
    const body = encodeURIComponent(`Name: ${values.get("name")}\nEmail: ${values.get("email")}\nOrganization: ${values.get("organization")}\n\n${values.get("message")}`);
    window.location.href = `mailto:ayaricollective@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
  };
  return (
    <PageShell>
      <PageIntro eyebrow="Contact" title="Tell us about" italic="the room.">
        <p>Brands, artists, venues, collaborators — if you've got an idea, a space or a question, we'd like to hear it.</p>
      </PageIntro>
      <section className="px-5 pb-28 md:px-10">
        <div className="mx-auto max-w-3xl">
          {sent ? (
            <div role="status" className="rounded-sm bg-primary p-10 text-primary-foreground">
              <h2 className="text-5xl">Thank you.</h2>
              <p className="mt-4">Your email app should open with your inquiry ready to send. If it didn’t, email Ayari directly.</p>
              <a className="mt-6 inline-block underline underline-offset-4" href="mailto:ayaricollective@gmail.com">ayaricollective@gmail.com</a>
            </div>
          ) : (
            <form onSubmit={submit} className="grid gap-8 md:grid-cols-2">
              <label className="block"><span className="eyebrow text-muted-foreground">Name</span><input required name="name" autoComplete="name" className={field} /></label>
              <label className="block"><span className="eyebrow text-muted-foreground">Email</span><input required type="email" name="email" autoComplete="email" className={field} /></label>
              <label className="block"><span className="eyebrow text-muted-foreground">Organization</span><input name="organization" autoComplete="organization" className={field} /></label>
              <label className="block"><span className="eyebrow text-muted-foreground">Inquiry type</span>
                <select required name="type" defaultValue="" className={field}>
                  <option value="" disabled>Choose one</option>
                  <option>Brand partnership</option><option>Artist collaboration</option><option>Venue</option>
                  <option>Experience or event</option><option>Creative & marketing</option><option>Something else</option>
                </select></label>
              <label className="block md:col-span-2"><span className="eyebrow text-muted-foreground">Message</span><textarea required name="message" rows={5} className={field} /></label>
              <div className="md:col-span-2"><button type="submit" className="bg-primary px-8 py-4 text-sm font-bold text-primary-foreground transition hover:-translate-y-0.5 hover:bg-violet">Send inquiry</button></div>
            </form>
          )}
        </div>
      </section>
    </PageShell>
  );
}
