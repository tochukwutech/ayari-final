import { z } from 'zod';

export const profileSchema = z.object({ display_name: z.string().trim().min(1).max(80) });
export const applicationSchema = z.object({
  business_name: z.string().trim().min(1).max(100),
  contact_email: z.string().trim().email().max(255),
  category: z.enum(['Fashion', 'Art & design', 'Lifestyle', 'Other']),
  description: z.string().trim().min(20).max(2000),
});
export function safeMemberDestination(value: unknown): '/apply-vendor' | '/account' {
  return value === '/apply-vendor' ? value : '/account';
}
