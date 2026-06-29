import { Suspense } from "react";
import OrderBuilder from "./OrderBuilder";

export default function OrderPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-12">
      <h1 className="font-serif text-3xl mb-2">Build your box</h1>
      <p className="text-black/60 mb-8">
        Pick a box, add extras, then check out online or send your order
        straight to the chef on WhatsApp.
      </p>
      <Suspense fallback={<p>Loading…</p>}>
        <OrderBuilder />
      </Suspense>
    </div>
  );
}
