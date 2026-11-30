import { createFileRoute } from '@tanstack/react-router';
import { useState, type FormEvent } from 'react';
import { PageIntro, PageShell } from '@/components/site/Layout';
import { Input } from '@/components/ui/input';
import { marketplaceWaitlistSchema } from '@/lib/marketplace-schemas';

export const Route = createFileRoute('/marketplace')({
  head: () => ({ meta: [
    { title: 'Ayari Marketplace — Early access' },
    { name: 'description', content: 'Get early access to Ayari Marketplace, a home for independent brands, original work and the people who love them.' },
  ] }),
  component: Marketplace,
});

const field = 'w-full border-0 border-b border-input bg-transparent py-3 text-lg outline-none transition focus:border-primary';

function Marketplace() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const parsed = marketplaceWaitlistSchema.safeParse(Object.fromEntries(new FormData(form)));
    if (!parsed.success) { setError(parsed.error.issues[0]?.message ?? 'Please check your details.'); return; }
    setBusy(true); setError('');
    try {
      const response = await fetch('/api/marketplace-waitlist', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(parsed.data) });
      const result = await response.json() as { success?: boolean; error?: string };
      if (!response.ok || !result.success) throw new Error(result.error ?? 'Signup failed');
      setSent(true);
    } catch (submitError) { setError(submitError instanceof Error && submitError.message === 'Please check your details' ? submitError.message : 'We couldn’t add you just yet. Please try again shortly.'); }
    finally { setBusy(false); }
  };

  return <PageShell>
    <PageIntro eyebrow="The Ayari Marketplace" title="A new room" italic="is opening.">
      <p>Independent brands. Original work. The people who make culture move. Get early access to shop the marketplace—or bring your own brand to it.</p>
    </PageIntro>
    <section className="px-5 pb-28 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-16 border-t pt-10 md:grid-cols-12 md:gap-20">
        <div className="md:col-span-5">
          <p className="eyebrow text-primary">Coming soon</p>
          <h2 className="mt-6 text-5xl leading-tight md:text-7xl">Register for <em className="font-serif font-normal">early access.</em></h2>
          <p className="mt-6 max-w-md text-muted-foreground">Tell us how you want to be part of it. We’ll email you when early access opens. No account needed.</p>
          <ul className="mt-10 space-y-4 border-t pt-6 text-sm">
            <li><strong>For shoppers</strong><span className="ml-2 text-muted-foreground">Discover independent brands and finds.</span></li>
            <li><strong>For sellers</strong><span className="ml-2 text-muted-foreground">Tell us about your brand and what you make.</span></li>
          </ul>
        </div>
        <div className="md:col-span-6 md:col-start-7">
          {sent ? <div role="status" className="bg-primary p-8 text-primary-foreground md:p-12"><p className="eyebrow">You’re on the list</p><h2 className="mt-5 text-5xl">See you in the room.</h2><p className="mt-4">Thanks for registering. We’ll email you when Ayari Marketplace early access opens.</p></div> : <form onSubmit={submit} className="grid gap-7">
            <label className="block"><span className="eyebrow text-muted-foreground">Your name</span><Input name="name" autoComplete="name" maxLength={100} required className="mt-2 h-12" /></label>
            <label className="block"><span className="eyebrow text-muted-foreground">Email address</span><Input name="email" type="email" autoComplete="email" maxLength={255} required className="mt-2 h-12" /></label>
            <label className="block"><span className="eyebrow text-muted-foreground">I’m interested in</span><select name="interest" required defaultValue="shop" className={`${field} mt-2`}><option value="shop">Shopping the marketplace</option><option value="sell">Selling my products</option><option value="both">Both shopping and selling</option></select></label>
            <label className="block"><span className="eyebrow text-muted-foreground">Brand or business name <span className="normal-case opacity-60">(if selling)</span></span><Input name="business_name" maxLength={100} className="mt-2 h-12" /></label>
            <label className="block"><span className="eyebrow text-muted-foreground">What do you make or sell? <span className="normal-case opacity-60">(optional)</span></span><textarea name="products" maxLength={500} rows={3} className={field} /></label>
            <p className="text-xs text-muted-foreground">By registering, you agree that Ayari may contact you about marketplace early access. You can ask us to remove your details at any time.</p>
            <button type="submit" disabled={busy} className="justify-self-start bg-primary px-8 py-4 text-sm font-bold text-primary-foreground transition hover:-translate-y-0.5 disabled:opacity-60">{busy ? 'Registering…' : 'Register for early access'}</button>
            {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
          </form>}
        </div>
      </div>
    </section>
  </PageShell>;
}
