// Simple in-memory order store for the prototype. Swap for a real DB
// (Postgres/Supabase) before launch — the shape stays the same.

export type PaymentStatus = "unpaid" | "paid" | "refunded";

export type Order = {
  id: string;
  customerName: string;
  phone: string;
  boxId: string;
  addOns: string[];
  notes: string;
  totalMWK: number;
  channel: "whatsapp" | "email" | "online";
  paymentStatus: PaymentStatus;
  createdAt: string;
};

const orders: Order[] = [];

export function createOrder(o: Omit<Order, "id" | "createdAt" | "paymentStatus">) {
  const order: Order = {
    ...o,
    id: "GB-" + Math.random().toString(36).slice(2, 8).toUpperCase(),
    paymentStatus: "unpaid",
    createdAt: new Date().toISOString(),
  };
  orders.push(order);
  return order;
}

export function listOrders() {
  return [...orders].reverse();
}

export function markPaid(orderId: string) {
  const o = orders.find((x) => x.id === orderId);
  if (o) o.paymentStatus = "paid";
  return o;
}
