// Builds the chef's evening digest from the order store, plus the list of
// unpaid orders that should get an automated reminder. This is the
// "stop chasing payments at end of day" engine: one summary, sent on a
// schedule, instead of monitoring all day.

import { listOrders, type Order } from "@/lib/orders";

export type Digest = {
  date: string;
  paidCount: number;
  paidTotalMWK: number;
  pendingCount: number;
  pendingTotalMWK: number;
  reminders: Order[]; // unpaid orders worth nudging
  text: string; // ready-to-send WhatsApp/email body
};

const HOURS = 1000 * 60 * 60;

function isToday(iso: string) {
  const d = new Date(iso);
  const now = new Date();
  return (
    d.getFullYear() === now.getFullYear() &&
    d.getMonth() === now.getMonth() &&
    d.getDate() === now.getDate()
  );
}

export function buildDigest(reminderAfterHours = 4): Digest {
  const orders = listOrders();
  const today = orders.filter((o) => isToday(o.createdAt));

  const paid = today.filter((o) => o.paymentStatus === "paid");
  const pending = today.filter((o) => o.paymentStatus === "unpaid");

  const paidTotalMWK = paid.reduce((s, o) => s + o.totalMWK, 0);
  const pendingTotalMWK = pending.reduce((s, o) => s + o.totalMWK, 0);

  // Reminders: unpaid orders older than the threshold (any day).
  const now = Date.now();
  const reminders = orders.filter(
    (o) =>
      o.paymentStatus === "unpaid" &&
      now - new Date(o.createdAt).getTime() > reminderAfterHours * HOURS
  );

  const fmt = (n: number) => "MWK " + n.toLocaleString("en-US");
  const text = [
    `Graze Box — daily summary (${new Date().toLocaleDateString("en-GB")})`,
    "",
    `Paid today: ${paid.length} order(s), ${fmt(paidTotalMWK)}`,
    `Awaiting payment: ${pending.length} order(s), ${fmt(pendingTotalMWK)}`,
    "",
    reminders.length
      ? `${reminders.length} order(s) need a payment reminder:`
      : "No overdue payments — all clear.",
    ...reminders.map(
      (o) => `  • ${o.id} — ${o.customerName || "customer"} — ${fmt(o.totalMWK)}`
    ),
  ].join("\n");

  return {
    date: new Date().toISOString(),
    paidCount: paid.length,
    paidTotalMWK,
    pendingCount: pending.length,
    pendingTotalMWK,
    reminders,
    text,
  };
}
