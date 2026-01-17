import { expect, test } from "vitest";

test("PUT /api/orders/:id updates order status", async () => {
  const response = await fetch("http://localhost:3000/api/orders/1", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      status: "Done",
    }),
  });

  expect(response.status).toBe(200);

  const data = await response.json();

  expect(data.status).toBe("Done");
});
