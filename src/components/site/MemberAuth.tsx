import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { User } from '@supabase/supabase-js';
import { useRouter } from '@tanstack/react-router';
import { supabase } from '@/integrations/supabase/client';

const MemberContext = createContext<{ user: User | null; ready: boolean }>({ user: null, ready: false });
export const useMember = () => useContext(MemberContext);
export function MemberProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let active = true;
    const refresh = async () => {
      const { data } = await supabase.auth.getUser();
      if (active) { setUser(data.user); setReady(true); }
    };
    void refresh();
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event) => {
      if (!['SIGNED_IN', 'SIGNED_OUT', 'USER_UPDATED'].includes(event)) return;
      if (event === 'SIGNED_OUT') { setUser(null); void router.invalidate(); }
      else { void refresh().then(() => { void router.invalidate(); void router.options.context?.queryClient.invalidateQueries(); }); }
    });
    return () => { active = false; subscription.unsubscribe(); };
  }, [router]);
  return <MemberContext.Provider value={{ user, ready }}>{children}</MemberContext.Provider>;
}