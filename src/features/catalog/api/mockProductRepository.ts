import type { ProductRepository } from './ProductRepository';
import type { ProductSummary } from '@entities/product';

const MOCK: ProductSummary[] = [
  // В конструкторе базовую цену задаёт выбранная форма, поэтому здесь показываем 0 "от".
  { id: 'cake_01', title: 'Торт на заказ', basePriceCents: 0, currency: 'UZS' },
];

function delay(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

export const mockProductRepository: ProductRepository = {
  async listProducts() {
    await delay(100);
    return MOCK;
  },
};
