import { z } from 'zod';

export const productDTOSchema = z.object({
  id: z.string(),
  title: z.string(),
  basePriceCents: z.number().int().nonnegative(),
  currency: z.string().min(3).max(8),
});

export type ProductDTO = z.infer<typeof productDTOSchema>;

