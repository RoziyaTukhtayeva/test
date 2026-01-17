import { tBody } from "@/types/orders";

export function sortByPrice(result: tBody[], priceSort: boolean | null) {
  if (priceSort != null) {
    return result.sort((a, b) =>
      priceSort ? a.amount - b.amount : b.amount - a.amount,
    );
  }
}

export function filterByStatus(result: tBody[], statusFilter: string) {
  if (statusFilter && statusFilter.trim() != "") {
    result = result.filter((i) => i.status == statusFilter.trim());
  }

  return result;
}
