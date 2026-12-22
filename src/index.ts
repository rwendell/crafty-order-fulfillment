import { fulfillOrder } from "./order-fulfillment";
import {
  inventory,
  order,
  product_chains,
} from "./tests/fixtures/order-fulfillment.fixture";

function main() {
  const [fulfilledOrder, updatedInventory] = fulfillOrder(
    order,
    inventory,
    product_chains,
  );
  console.log(fulfilledOrder, updatedInventory);
}

main();
