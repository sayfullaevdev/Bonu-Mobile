import { z } from 'zod';

export const configChoiceDTOSchema = z.object({
  id: z.string(),
  label: z.string(),
  priceModifierCents: z.number().int(),
  metadata: z.record(z.string(), z.unknown()).optional(),
});

export const configGroupDTOSchema = z.object({
  id: z.string(),
  title: z.string(),
  min: z.number().int().min(0),
  max: z.number().int().min(1),
  choices: z.array(configChoiceDTOSchema),
  resetsOnChange: z.array(z.string()).optional(),
});

export const configDTOSchema = z.object({
  productId: z.string(),
  version: z.string(),
  basePriceCents: z.number().int().nonnegative(),
  currency: z.string().min(3).max(8),
  groups: z.array(configGroupDTOSchema),
});

export type ConfigDTO = z.infer<typeof configDTOSchema>;

