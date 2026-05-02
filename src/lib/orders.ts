import type { Locale } from "@/lib/store-data";

export type CartItem = {
  productId: string;
  name: string;
  categoryId: string;
  quantity: number;
  size: string;
  price: string;
};

export type CashOrderInput = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  addressLine1: string;
  buildingName: string;
  floorNumber: string;
  landline: string;
  fulfillmentMethod: "pickup" | "delivery";
  notes: string;
  locale: Locale;
  items: CartItem[];
};

export async function createCashOrder(order: CashOrderInput) {
  await new Promise((resolve) => window.setTimeout(resolve, 450));

  return {
    id: `portfolio-demo-${Date.now()}`,
    itemCount: order.items.length,
  };
}
