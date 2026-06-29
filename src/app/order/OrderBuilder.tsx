"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { grazeBoxes as boxes, addOns, formatMWK } from "@/data/boxes";
import { availablePaymentMethods } from "@/lib/payments";
import { whatsappOrderLink, emailOrderLink } from "@/lib/whatsapp";

export default function OrderBuilder() {
  const params = useSearchParams();
  const initial = params.get("box") ?? "classic";
  const [boxId, setBoxId] = useState(initial);
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);

  const box = boxes.find((b) => b.id === boxId) ?? boxes[1];
  const methods = availablePaymentMethods();
  const onlineEnabled = methods.some(
    (m) => m.enabled && m.id !== "cod"
  );

  const total = useMemo(() => {
    const base = box.priceMWK ?? 0;
    const extras = addOns
      .filter((a) => selectedAddOns.includes(a.id))
      .reduce((s, a) => s + a.priceMWK, 0);
    return base + extras;
  }, [box, selectedAddOns]);

  const addOnLabels = addOns
    .filter((a) => selectedAddOns.includes(a.id))
    .map((a) => a.label);

  function toggle(id: string) {
    setSelectedAddOns((s) =>
      s.includes(id) ? s.filter((x) => x !== id) : [...s, id]
    );
  }

  return (
    <div className="grid gap-8 sm:grid-cols-[1fr_300px]">
      {/* Builder */}
      <div className="space-y-8">
        <div>
          <h2 className="font-medium mb-3">1. Choose your box</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {boxes.map((b) => (
              <button
                key={b.id}
                onClick={() => setBoxId(b.id)}
                className={`text-left rounded-xl border p-3 ${
                  b.id === boxId
                    ? "border-berry ring-1 ring-berry"
                    : "border-black/10"
                }`}
              >
                <p className="font-medium text-sm">{b.name}</p>
                <p className="text-xs text-black/50">{b.serves}</p>
                <p className="text-sm mt-1">
                  {b.priceMWK ? formatMWK(b.priceMWK) : "Custom quote"}
                </p>
              </button>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-medium mb-3">2. Add extras</h2>
          <div className="space-y-2">
            {addOns.map((a) => (
              <label
                key={a.id}
                className="flex items-center justify-between rounded-lg border border-black/10 px-3 py-2 cursor-pointer"
              >
                <span className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={selectedAddOns.includes(a.id)}
                    onChange={() => toggle(a.id)}
                  />
                  {a.label}
                </span>
                <span className="text-sm text-black/50">
                  {a.priceMWK ? "+" + formatMWK(a.priceMWK) : "Free"}
                </span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-medium mb-3">3. Checkout</h2>
          <div className="space-y-2">
            {methods.map((m) => (
              <div
                key={m.id}
                className={`rounded-lg border px-3 py-2 flex items-center justify-between ${
                  m.enabled ? "border-black/10" : "border-black/5 opacity-50"
                }`}
              >
                <div>
                  <p className="text-sm font-medium">{m.label}</p>
                  <p className="text-xs text-black/50">{m.description}</p>
                </div>
                {!m.enabled && (
                  <span className="text-xs text-black/40">Coming soon</span>
                )}
              </div>
            ))}
          </div>
          {!onlineEnabled && (
            <p className="mt-3 text-xs text-black/50">
              Online card and mobile money payments switch on once provider
              agreements are signed. For now, send your order below — the chef
              confirms payment details with you.
            </p>
          )}
        </div>
      </div>

      {/* Summary */}
      <aside className="rounded-2xl border border-black/10 bg-white p-5 h-fit sticky top-20">
        <p className="text-sm text-black/50">Your order</p>
        <p className="font-medium">{box.name}</p>
        {addOnLabels.length > 0 && (
          <ul className="mt-2 text-sm text-black/60 list-disc list-inside">
            {addOnLabels.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        )}
        <div className="mt-4 border-t border-black/10 pt-3 flex justify-between">
          <span>Total</span>
          <span className="font-medium">
            {box.priceMWK ? formatMWK(total) : "Quote on request"}
          </span>
        </div>

        <a
          href={whatsappOrderLink({
            boxName: box.name,
            addOns: addOnLabels,
            total: box.priceMWK ? formatMWK(total) : undefined,
          })}
          className="mt-4 block text-center rounded-lg bg-berry px-4 py-3 text-white hover:bg-berry-dark"
        >
          Order on WhatsApp
        </a>
        <a
          href={emailOrderLink(box.name)}
          className="mt-2 block text-center rounded-lg border border-black/10 px-4 py-3 hover:bg-black/5"
        >
          Order by email
        </a>
      </aside>
    </div>
  );
}
