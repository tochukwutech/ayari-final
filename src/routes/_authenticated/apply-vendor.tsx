import { createFileRoute } from '@tanstack/react-router';
import { queryOptions, useSuspenseQuery, useQueryClient } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { useState } from 'react';
import { PageShell, PageIntro } from '@/components/site/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { applicationSchema } from '@/lib/member-schemas';
import { getApplications, submitApplication } from '@/lib/member.functions';
import { pageHead } from '@/lib/page-head';

const applicationsQuery = queryOptions({ queryKey: ['applications'], queryFn: () => getApplications() });
export const Route = createFileRoute('/_authenticated/apply-vendor')({ head: () => pageHead('Become a vendor', 'Apply to bring your independent brand to the Ayari vendor room.'), loader: ({ context }) => context.queryClient.ensureQueryData(applicationsQuery), component: Apply });
function Apply() {
  const { data: applications } = useSuspenseQuery(applicationsQuery);
  const submit = useServerFn(submitApplication);
  const client = useQueryClient();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  return <PageShell><PageIntro eyebrow="The vendor room" title="Bring your" italic="own thing." ><p>Independent brands. Original work. Apply to sell with Ayari.</p></PageIntro><section className="mx-auto grid max-w-7xl gap-12 px-5 pb-28 md:grid-cols-2 md:px-10"><form className="space-y-6 border-t pt-8" onSubmit={async e => { e.preventDefault(); const form = e.currentTarget; const parsed = applicationSchema.safeParse(Object.fromEntries(new FormData(form))); if (!parsed.success) { setMessage(parsed.error.issues[0]?.message ?? 'Please check your application.'); return; } setBusy(true); setMessage(''); try { await submit({ data: parsed.data }); await client.invalidateQueries({ queryKey: ['applications'] }); form.reset(); setMessage('Application received. Your status is shown alongside.'); } catch { setMessage('Your application could not be submitted. Please try again.'); } finally { setBusy(false); } }}><div><label htmlFor="business-name" className="text-sm font-bold">Brand / business name</label><Input id="business-name" name="business_name" maxLength={100} required className="mt-2" /></div><div><label htmlFor="contact-email" className="text-sm font-bold">Contact email</label><Input id="contact-email" name="contact_email" type="email" maxLength={255} required className="mt-2" /></div><div><label htmlFor="category" className="text-sm font-bold">Category</label><select id="category" name="category" className="mt-2 h-10 w-full rounded border bg-background px-3">{applicationSchema.shape.category.options.map(c => <option key={c}>{c}</option>)}</select></div><div><label htmlFor="brand-story" className="text-sm font-bold">Tell us about your brand and products</label><Textarea id="brand-story" name="description" minLength={20} maxLength={2000} required className="mt-2 min-h-40" /></div><Button type="submit" disabled={busy}>{busy ? 'Submitting…' : 'Submit application'}</Button>{message && <p role="status" className="text-sm">{message}</p>}</form><aside className="border-t pt-8"><h2 className="text-3xl">Your applications</h2>{applications.length === 0 ? <p className="mt-6 text-muted-foreground">No applications yet.</p> : <ul className="mt-6 divide-y">{applications.map(a => <li key={a.id} className="flex items-center justify-between gap-4 py-5"><span className="font-bold">{a.business_name}</span><span className="text-sm capitalize text-primary">{a.status}</span></li>)}</ul>}</aside></section></PageShell>;
}