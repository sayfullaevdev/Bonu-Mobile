import type { ProductId } from '@entities/product';

export type CartLine = {
  id: string;
  productId: ProductId;
  title: string;
  quantity: number;
  unitPriceCents: number;
  currency: string;
};

export type Cart = {
  lines: CartLine[];
};
