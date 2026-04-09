import type { ProductSummary } from '@entities/product';

export interface ProductRepository {
  listProducts(): Promise<ProductSummary[]>;
}
