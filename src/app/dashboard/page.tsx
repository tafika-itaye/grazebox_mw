import { listOrders } from "@/lib/orders";
import { boxes, formatMWK } from "@/data/boxes";
import { buildDigest } from "@/lib/digest";

// Chef's order dashboard. In production this sits behind staff auth.
// Once payment webhooks are live, the "Payment" column updates itself —
// no end-of-day chasing.

// Static snapshot on GitHub Pages (no server). Wire to a live DB + auth on a
// Node host (Vercel/Render) for real-time orders.
export default function Dashboard() {
  const orders = listOrders();
  const boxName = (id: string) =>
    boxes.find((b) => b.id === id)?.name ?? id;

  const pending = orders.filter((o) => o.paymentStatus === "unpaid").length;
  const digest = buildDigest();

  return (
    <div className="mx-auto max-w-5xl px-5 py-12">
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-serif text-3xl">Orders</h1>
        <span className="text-sm text-black/50">
          {pending} awaiting payment
        </span>
      </div>

      <div className="mb-8 rounded-xl border border-black/10 bg-white p-5">
        <div className="flex items-center justify-between mb-2">
          <h2 className="font-medium">Evening digest</h2>
          <span className="text-xs text-black/40">
            sent automatically each evening
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-3">
          <div className="rounded-lg bg-cream p-3">
            <p className="text-xs text-black/50">Paid today</p>
            <p className="text-xl font-medium">
              {formatMWK(digest.paidTotalMWK)}
            </p>
          </div>
          <div className="rounded-lg bg-cream p-3">
            <p className="text-xs text-black/50">Awaiting payment</p>
            <p className="text-xl font-medium">
              {formatMWK(digest.pendingTotalMWK)}
            </p>
          </div>
          <div className="rounded-lg bg-cream p-3">
            <p className="text-xs text-black/50">Reminders to send</p>
            <p className="text-xl font-medium">{digest.reminders.length}</p>
          </div>
        </div>
        <pre className="text-xs text-black/60 whitespace-pre-wrap bg-black/[0.02] rounded-lg p-3">
          {digest.text}
        </pre>
      </div>

      {orders.length === 0 ? (
        <div className="rounded-xl border border-dashed border-black/15 p-10 text-center text-black/50">
          No orders yet. Orders placed online appear here automatically.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-black/10">
          <table className="w-full text-sm">
            <thead className="bg-black/[0.03] text-left text-black/50">
              <tr>
                <th className="px-4 py-3">Order</th>
                <th className="px-4 py-3">Customer</th>
                <th className="px-4 py-3">Box</th>
                <th className="px-4 py-3">Total</th>
                <th className="px-4 py-3">Channel</th>
                <th className="px-4 py-3">Payment</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id} className="border-t border-black/5">
                  <td className="px-4 py-3 font-mono text-xs">{o.id}</td>
                  <td className="px-4 py-3">{o.customerName || "—"}</td>
                  <td className="px-4 py-3">{boxName(o.boxId)}</td>
                  <td className="px-4 py-3">{formatMWK(o.totalMWK)}</td>
                  <td className="px-4 py-3 capitalize">{o.channel}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-md px-2 py-1 text-xs ${
                        o.paymentStatus === "paid"
                          ? "bg-green-100 text-green-800"
                          : "bg-amber-light text-amber"
                      }`}
                    >
                      {o.paymentStatus}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
