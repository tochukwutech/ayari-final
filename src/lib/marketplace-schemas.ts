import { z } from 'zod';

export const marketplaceWaitlistSchema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(255),
  interest: z.enum(['shop', 'sell', 'both']),
  business_name: z.string().trim().max(100).optional().default(''),
  products: z.string().trim().max(500).optional().default(''),
});
