import type {
  ProductChains,
  ProductQuantities,
} from "../../order-fulfillment.ts";

export const order: ProductQuantities = { "Lime LaCroix": 20, Cheetos: 10 };
export const inventory: ProductQuantities = {
  "Lime LaCroix": 14,
  Cheetos: 1,
  "Lemon LaCroix": 15,
  Fritos: 20,
};
export const product_chains: ProductChains = {
  "Lime LaCroix": ["Lemon LaCroix"],
  Cheetos: ["Fritos"],
};
