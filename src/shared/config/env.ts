import { z } from 'zod';

const envSchema = z.object({
  USE_MOCK_API: z.enum(['true', 'false']).default('true'),
  API_BASE_URL: z.union([z.string().url(), z.literal('')]).default(''),
});

function readEnv() {
  const raw = {
    USE_MOCK_API: process.env.EXPO_PUBLIC_USE_MOCK_API ?? 'true',
    API_BASE_URL: process.env.EXPO_PUBLIC_API_BASE_URL ?? '',
  };
  const parsed = envSchema.safeParse(raw);
  if (!parsed.success) {
    console.warn('[env] Invalid env, using defaults', parsed.error.flatten());
    return { USE_MOCK_API: true as const, API_BASE_URL: '' as const };
  }
  return {
    USE_MOCK_API: parsed.data.USE_MOCK_API === 'true',
    API_BASE_URL: parsed.data.API_BASE_URL || '',
  };
}

export const env = readEnv();
