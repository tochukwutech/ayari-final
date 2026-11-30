import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { lovable } from '@/integrations/lovable';
import { supabase } from '@/integrations/supabase/client';
import { useMember } from '@/components/site/MemberAuth';
import { PageShell } from '@/components/site/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { safeMemberDestination } from '@/lib/member-schemas';
import { pageHead } from '@/lib/page-head';

export const Route = createFileRoute('/auth')({
  validateSearch: (search: Record<string, unknown>) => ({ next: safeMemberDestination(search['next']) }),
  head: () => pageHead('Member sign-in', 'Sign in to your Ayari account for vendor shopping, vendor applications, and your member profile.'),
  component: Auth,
});

function Auth() {
  const { user } = useMember();
  const { next } = Route.useSearch();
  const navigate = useNavigate();
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => { if (user) void navigate({ to: next, replace: true }); }, [user, next, navigate]);

  async function signInWithGoogle() {
    setPending(true); setError(''); setNotice('');
    try {
      const result = await lovable.auth.signInWithOAuth('google', { redirect_uri: `${window.location.origin}/auth?next=${encodeURIComponent(next)}` });
      if (result.error) setError(result.error.message);
    } catch { setError('Sign-in could not start. Please try again.'); }
    finally { setPending(false); }
  }

  async function submitEmail(event: React.FormEvent) {
    event.preventDefault();
    setPending(true); setError(''); setNotice('');
    try {
      if (mode === 'signup') {
        const { error: signUpError } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: window.location.origin },
        });
        if (signUpError) { setError(signUpError.message); return; }
        setNotice('Check your email to confirm your account, then sign in.');
        setMode('signin');
        setPassword('');
      } else {
        const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
        if (signInError) { setError(signInError.message); return; }
      }
    } catch { setError('Something went wrong. Please try again.'); }
    finally { setPending(false); }
  }

  return (
    <PageShell>
      <section className="mx-auto min-h-[75vh] max-w-7xl px-5 pb-24 pt-40 md:px-10 md:pt-48">
        <p className="eyebrow text-primary">Ayari members</p>
        <h1 className="mt-6 text-6xl md:text-8xl">Your place<br /><em className="text-violet">in the room.</em></h1>
        <p className="mt-8 max-w-md text-lg text-muted-foreground">Independent vendors and culture — all under one roof.</p>

        <div className="mt-10 flex max-w-sm flex-col gap-6">
          <form onSubmit={(e) => void submitEmail(e)} className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="h-12" />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" required minLength={6} autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="At least 6 characters" className="h-12" />
            </div>
            <Button type="submit" className="h-12" disabled={pending}>
              {mode === 'signup' ? 'Create account' : 'Sign in'}
            </Button>
            <button
              type="button"
              className="self-start text-sm underline underline-offset-4"
              onClick={() => { setMode(mode === 'signin' ? 'signup' : 'signin'); setError(''); setNotice(''); }}
            >
              {mode === 'signin' ? 'New here? Create an account' : 'Already have an account? Sign in'}
            </button>
          </form>

          <div className="flex items-center gap-3 text-xs uppercase tracking-widest text-muted-foreground">
            <span className="h-px flex-1 bg-border" />or<span className="h-px flex-1 bg-border" />
          </div>

          <Button variant="outline" className="google-sign-in h-12" disabled={pending} onClick={() => void signInWithGoogle()}>
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-[18px]"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" /><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z" /><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z" /><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z" /></svg>
            Continue with Google
          </Button>

          {notice && <p role="status" className="text-sm text-primary">{notice}</p>}
          {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
        </div>

        <Link to="/" className="mt-10 inline-block text-sm underline underline-offset-4">Back to Ayari</Link>
      </section>
    </PageShell>
  );
}
