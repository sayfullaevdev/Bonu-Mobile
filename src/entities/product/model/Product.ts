export type ProductId = string;

export type ProductSummary = {
  id: ProductId;
  title: string;
  basePriceCents: number;
  currency: string;
};
