import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { queryOptions, useSuspenseQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { useServerFn } from '@tanstack/react-start';
import { PageShell, PageIntro } from '@/components/site/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { getMember, saveMember } from '@/lib/member.functions';
import { profileSchema } from '@/lib/member-schemas';
import { pageHead } from '@/lib/page-head';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

const memberQuery = queryOptions({ queryKey: ['member'], queryFn: () => getMember() });
export const Route = createFileRoute('/_authenticated/account')({ head: () => pageHead('Your account', 'Your Ayari member profile and member experiences.'), loader: ({ context }) => context.queryClient.ensureQueryData(memberQuery), component: Account });
function Account() {
  const { data } = useSuspenseQuery(memberQuery);
  const [name, setName] = useState(data?.display_name ?? '');
  const [busy, setBusy] = useState(false);
  const save = useServerFn(saveMember);
  const client = useQueryClient();
  const navigate = useNavigate();
  return <PageShell><PageIntro eyebrow="Ayari members" title="Your" italic="space." /><section className="mx-auto max-w-7xl px-5 pb-28 md:px-10"><form className="max-w-md border-t pt-8" onSubmit={async e => { e.preventDefault(); const parsed = profileSchema.safeParse({ display_name: name }); if (!parsed.success) { toast.error('Enter a display name of 1–80 characters.'); return; } setBusy(true); try { await save({ data: parsed.data }); await client.invalidateQueries({ queryKey: ['member'] }); toast.success('Profile saved'); } catch { toast.error('Your profile could not be saved.'); } finally { setBusy(false); } }}><label htmlFor="display-name" className="text-sm font-bold">Display name</label><Input id="display-name" value={name} onChange={e => setName(e.target.value)} maxLength={80} required className="mt-3"/><Button type="submit" disabled={busy} className="mt-4">{busy ? 'Saving…' : 'Save profile'}</Button></form><div className="mt-16 grid gap-6 border-t pt-8 md:grid-cols-2">{[{ to: '/arcade', title: 'Ayari Arcade', copy: 'A little friendly competition.' }, { to: '/apply-vendor', title: 'Become a vendor', copy: 'Bring your work into the room.' }].map(item => <Link key={item.to} to={item.to} className="border-b pb-6"><h2 className="text-2xl">{item.title} ↗</h2><p className="mt-3 text-muted-foreground">{item.copy}</p></Link>)}</div><Button variant="ghost" className="mt-10" onClick={async () => { await client.cancelQueries(); client.clear(); await supabase.auth.signOut(); await navigate({ to: '/auth', search: { next: '/account' }, replace: true }); }}>Sign out</Button></section></PageShell>;
}
