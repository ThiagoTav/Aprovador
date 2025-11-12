import { Item } from "@/types/purchase";

/**
 * Calcula o valor total de uma compra a partir dos itens e subitens
 */
export function calculateTotal(items: Item[]): number {
  return items.reduce((acc, item) => {
    const subSum = (item.subitems || []).reduce((s, si) => s + (si.valor || 0), 0);
    return acc + (item.valor || 0) + subSum;
  }, 0);
}