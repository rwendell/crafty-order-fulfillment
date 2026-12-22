export type ProductQuantities = Record<string, number>;
export type ProductChains = Record<string, string[]>;

export type FulfillmentResult = [
  fulfilledOrder: ProductQuantities,
  updatedInventory: ProductQuantities,
];

/**
 * returns the quantity of delivered products and updated inventories
 */
export function fulfillOrder(
  order: ProductQuantities,
  inventory: ProductQuantities,
  productChains: ProductChains,
): FulfillmentResult {
  const remainingInventory: ProductQuantities = { ...inventory };
  const { fulfilledOrder, missing } = fulfillOriginalProducts(
    order,
    remainingInventory,
  );

  if (Object.keys(missing).length === 0) {
    return [fulfilledOrder, remainingInventory];
  }

  fulfillFromSubstitutes(
    missing,
    productChains,
    fulfilledOrder,
    remainingInventory,
  );

  return [fulfilledOrder, remainingInventory];
}

function fulfillOriginalProducts(
  order: ProductQuantities,
  remainingInventory: ProductQuantities,
) {
  const fulfilledOrder: ProductQuantities = {};
  const missing: ProductQuantities = {};

  for (const [product, required] of Object.entries(order)) {
    const available = remainingInventory[product] ?? 0;
    const delivered = Math.min(required, available);

    if (delivered > 0) {
      fulfilledOrder[product] = delivered;
      remainingInventory[product] = available - delivered;
    }
    if (delivered < required) {
      missing[product] = required - delivered;
    }
  }

  return { fulfilledOrder, missing };
}

function fulfillFromSubstitutes(
  missing: ProductQuantities,
  productChains: ProductChains,
  fulfilledOrder: ProductQuantities,
  remainingInventory: ProductQuantities,
) {
  for (const [product, shortfall] of Object.entries(missing)) {
    const substitutes = productChains[product];
    if (!substitutes) continue;

    let remaining = shortfall;

    for (const substitute of substitutes) {
      if (remaining === 0) break;

      const available = remainingInventory[substitute] ?? 0;
      if (available === 0) continue;

      const delivered = Math.min(remaining, available);
      fulfilledOrder[substitute] =
        (fulfilledOrder[substitute] ?? 0) + delivered;
      remainingInventory[substitute] = available - delivered;
      remaining -= delivered;
    }
  }
}
