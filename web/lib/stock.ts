import stock from "@/data/stock.json";

export type StockItem = (typeof stock)[number];

// Always in the stock list's own display order. Sold-out sizes stay in place.
export const sizes: StockItem[] = [...stock].sort(
  (a, b) => a.display_order - b.display_order
);

export function findSku(sku: string): StockItem | undefined {
  return sizes.find((s) => s.sku === sku);
}
