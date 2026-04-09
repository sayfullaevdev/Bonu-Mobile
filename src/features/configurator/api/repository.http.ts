import type { HttpClient } from '@shared/lib/http/HttpClient';
import { parseConfigDTO } from '../lib/validation';
import { mapConfigDTOToDomain } from '../lib/mappers';
import type { ConfiguratorRepository } from './repository.interface';
import { z } from 'zod';

const moneySchema = z.object({
  cents: z.number().int(),
  currency: z.string().min(3).max(8),
});

const validationResultSchema = z.union([
  z.object({ ok: z.literal(true) }),
  z.object({ ok: z.literal(false), errors: z.array(z.string()) }),
]);

/**
 * Backend contract adapter. Only this file should change when endpoints evolve.
 */
export function createConfiguratorRepositoryHttp(http: HttpClient): ConfiguratorRepository {
  return {
    async getSchema(productId) {
      const raw = await http.get<unknown>(`/v1/products/${productId}/config-schema`);
      const dto = parseConfigDTO(raw);
      return mapConfigDTOToDomain(dto);
    },

    async validateSelection(productId, draft) {
      const raw = await http.post<unknown>(`/v1/products/${productId}/validate-selection`, draft);
      return validationResultSchema.parse(raw);
    },

    async previewPrice(productId, draft) {
      const raw = await http.post<unknown>(`/v1/products/${productId}/price-preview`, draft);
      return moneySchema.parse(raw);
    },
  };
}

