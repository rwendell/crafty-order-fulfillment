import { describe, expect, test } from "bun:test";
import { fulfillOrder } from "../order-fulfillment.ts";
import {
  inventory,
  order,
  product_chains,
} from "./fixtures/order-fulfillment.fixture.ts";

describe("fulfillOrder", () => {
  test("fulfills primary products and substitutes for the example order", () => {
    const [fulfilledOrder, updatedInventory] = fulfillOrder(
      order,
      inventory,
      product_chains,
    );

    expect(fulfilledOrder).toEqual({
      "Lime LaCroix": 14,
      "Lemon LaCroix": 6,
      Cheetos: 1,
      Fritos: 9,
    });
    expect(updatedInventory).toEqual({
      "Lime LaCroix": 0,
      Cheetos: 0,
      "Lemon LaCroix": 9,
      Fritos: 11,
    });
  });

  test("uses multiple substitutes in order when the first is exhausted", () => {
    const [fulfilledOrder, updatedInventory] = fulfillOrder(
      { A: 10 },
      { A: 2, B: 5, C: 10 },
      { A: ["B", "C"] },
    );

    expect(fulfilledOrder).toEqual({ A: 2, B: 5, C: 3 });
    expect(updatedInventory).toEqual({ A: 0, B: 0, C: 7 });
  });

  test("fulfills what it can when inventory cannot cover the order", () => {
    const [fulfilledOrder, updatedInventory] = fulfillOrder(
      { A: 10 },
      { A: 2, B: 3 },
      { A: ["B"] },
    );

    expect(fulfilledOrder).toEqual({ A: 2, B: 3 });
    expect(updatedInventory).toEqual({ A: 0, B: 0 });
  });

  test("does not use substitutes when primary inventory is sufficient", () => {
    const [fulfilledOrder, updatedInventory] = fulfillOrder(
      { A: 5 },
      { A: 10, B: 10 },
      { A: ["B"] },
    );

    expect(fulfilledOrder).toEqual({ A: 5 });
    expect(updatedInventory).toEqual({ A: 5, B: 10 });
  });

  test("preserves ordered product stock before using it as a substitute", () => {
    const [fulfilledOrder, updatedInventory] = fulfillOrder(
      { A: 5, B: 5 },
      { A: 0, B: 5, C: 5 },
      { A: ["B", "C"] },
    );

    expect(fulfilledOrder).toEqual({ B: 5, C: 5 });
    expect(updatedInventory).toEqual({ A: 0, B: 0, C: 0 });
  });
});
