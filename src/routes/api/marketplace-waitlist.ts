import { createFileRoute } from '@tanstack/react-router';
import { marketplaceWaitlistSchema } from '@/lib/marketplace-schemas';
import { supabaseAdmin } from '@/integrations/supabase/client.server';

export const Route = createFileRoute('/api/marketplace-waitlist')({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let body: unknown;
        try {
          body = await request.json();
        } catch {
          return Response.json({ success: false, error: 'Invalid request' }, { status: 400 });
        }

        const parsed = marketplaceWaitlistSchema.safeParse(body);
        if (!parsed.success) {
          return Response.json({ success: false, error: 'Please check your details' }, { status: 400 });
        }

        try {
          const { error } = await supabaseAdmin.from('marketplace_waitlist').insert(
            { ...parsed.data, email: parsed.data.email.toLowerCase() },
          );
          // A duplicate email is already registered; treat it as success and keep
          // the original submission. The unique email index also covers casing.
          if (error?.code === '23505') return Response.json({ success: true });
          if (error) throw error;
          return Response.json({ success: true });
        } catch (error) {
          console.error('[Marketplace waitlist] Could not save signup', error);
          return Response.json({ success: false, error: 'Could not save signup' }, { status: 500 });
        }
      },
    },
  },
});
