import {expect, test} from "vitest";
import { filterByStatus } from "../../lib/utilities";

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


test("filter orders by status",()=>{
    const result = filterByStatus(mockData, "Done");
    expect(result.length).toBe(2)
    expect(result.every(item=> item.status == "Done")).toBe(true)
})