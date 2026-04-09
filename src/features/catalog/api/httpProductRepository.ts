import type { HttpClient } from '@shared/lib/http/HttpClient';
import type { ProductRepository } from './ProductRepository';
import type { ProductSummary } from '@entities/product';
import { z } from 'zod';
import { productDTOSchema } from '@shared/contracts/product';

export function createHttpProductRepository(http: HttpClient): ProductRepository {
  return {
    async listProducts() {
      const raw = await http.get<unknown>('/v1/products');
      const dtos = z.array(productDTOSchema).parse(raw);
      const domain: ProductSummary[] = dtos.map((p) => ({
        id: p.id,
        title: p.title,
        basePriceCents: p.basePriceCents,
        currency: p.currency,
      }));
      return domain;
    },
  };
}
