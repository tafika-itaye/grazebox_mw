// Central place that controls which payment rails are live.
// Everything stays OFF until the signed provider agreements are in place;
// flip the env flags in .env to switch a rail on — no code change needed.

export type PaymentMethod = {
  id: "mobile_money" | "paychangu" | "cod";
  label: string;
  description: string;
  enabled: boolean;
};

export function availablePaymentMethods(): PaymentMethod[] {
  const mobileMoney =
    process.env.NEXT_PUBLIC_PAYMENTS_MOBILE_MONEY_ENABLED === "true";
  const paychangu =
    process.env.NEXT_PUBLIC_PAYMENTS_PAYCHANGU_ENABLED === "true";

  return [
    {
      id: "mobile_money",
      label: "Airtel Money / TNM Mpamba",
      description: "Pay instantly from your mobile wallet.",
      enabled: mobileMoney,
    },
    {
      id: "paychangu",
      label: "Card via PayChangu",
      description: "Visa / Mastercard secure checkout.",
      enabled: paychangu,
    },
    {
      id: "cod",
      label: "Pay on delivery",
      description: "Cash or transfer when your box arrives.",
      enabled: true,
    },
  ];
}

// Stub: when a real gateway is live this initiates a charge and returns a
// redirect/checkout URL. Until then it throws so callers fall back to
// WhatsApp/email ordering.
export async function initiatePayment(
  _method: PaymentMethod["id"],
  _amountMWK: number,
  _orderId: string
): Promise<{ checkoutUrl: string }> {
  throw new Error(
    "Payment gateway not yet enabled. Awaiting signed provider agreement."
  );
}
