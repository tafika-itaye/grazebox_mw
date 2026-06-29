// Builds a pre-filled WhatsApp order link so a customer's tap lands a
// complete order in the chef's chat — works today, no gateway needed.

export const CONTACT_NUMBER = "265999522786"; // +265 999 522 786

export function whatsappOrderLink(opts: {
  boxName: string;
  addOns?: string[];
  total?: string;
}) {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || CONTACT_NUMBER;
  const lines = [
    "Hi Graze Box Malawi! I'd like to order:",
    `• Box: ${opts.boxName}`,
  ];
  if (opts.addOns?.length) lines.push(`• Add-ons: ${opts.addOns.join(", ")}`);
  if (opts.total) lines.push(`• Estimated total: ${opts.total}`);
  lines.push("", "My preferred delivery date is:");
  const text = encodeURIComponent(lines.join("\n"));
  return `https://wa.me/${number}?text=${text}`;
}

export function emailOrderLink(boxName: string) {
  const to = process.env.NEXT_PUBLIC_ORDER_EMAIL || "hello@grazeboxmw.com";
  const subject = encodeURIComponent(`Order: ${boxName}`);
  const body = encodeURIComponent(
    `Hi Graze Box Malawi,\n\nI'd like to order the ${boxName}.\n\nPreferred delivery date:\nDelivery address:\nName & phone:\n\nThank you!`
  );
  return `mailto:${to}?subject=${subject}&body=${body}`;
}
