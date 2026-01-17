import { expect, test } from "vitest";
import { sortByPrice } from "../../lib/utilities";

const mockData = [
  {
    id: 1,
    name: "Tablet",
    price: 200,
    amount: 2,
    status: "Done",
    creationDate: new Date("2025-08-23"),
  },
  {
    id: 2,
    name: "Laptop",
    price: 300,
    amount: 4,
    status: "Pending",
    creationDate: new Date("2022-09-23"),
  },
  {
    id: 3,
    name: "Phone",
    price: 250,
    amount: 1,
    status: "Done",
    creationDate: new Date("2028-08-23"),
  },
];

test("sort orders by price", () => {
  const result = sortByPrice(mockData, false);

  expect(result![0].price).toBe(300);
  expect(result![1].price).toBe(200);
});
test("sort orders by price", () => {
  const result = sortByPrice(mockData, true);

  expect(result![0].price).toBe(250);
  expect(result![1].price).toBe(200);
});
