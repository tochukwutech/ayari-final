import { createServerFn } from '@tanstack/react-start';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { applicationSchema, profileSchema } from './member-schemas';

export const getMember = createServerFn({ method: 'GET' }).middleware([requireSupabaseAuth]).handler(async ({ context }) => {
  const { data, error } = await context.supabase.from('profiles').select('display_name').eq('id', context.userId).maybeSingle();
  if (error) throw new Error(error.message);
  return data;
});
export const saveMember = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth]).inputValidator((v: unknown) => profileSchema.parse(v)).handler(async ({ data, context }) => {
  const { error } = await context.supabase.from('profiles').upsert({ id: context.userId, ...data });
  if (error) throw new Error(error.message);
  return { success: true };
});
export const getApplications = createServerFn({ method: 'GET' }).middleware([requireSupabaseAuth]).handler(async ({ context }) => {
  const { data, error } = await context.supabase.from('vendor_applications').select('id,business_name,status,created_at').eq('user_id', context.userId).order('created_at', { ascending: false });
  if (error) throw new Error(error.message);
  return data;
});
export const submitApplication = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth]).inputValidator((v: unknown) => applicationSchema.parse(v)).handler(async ({ data, context }) => {
  const { error } = await context.supabase.from('vendor_applications').insert({ ...data, user_id: context.userId });
  if (error) throw new Error(error.message);
  return { success: true };
});
export const getVendors = createServerFn({ method: 'GET' }).middleware([requireSupabaseAuth]).handler(async ({ context }) => {
  const { data, error } = await context.supabase.from('vendors').select('id,name,description,shopify_vendor').eq('active', true).order('name');
  if (error) throw new Error(error.message);
  return data;
});