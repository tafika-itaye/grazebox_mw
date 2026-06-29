import Link from "next/link";
import Image from "next/image";
import { Box, formatMWK } from "@/data/boxes";
import { whatsappOrderLink } from "@/lib/whatsapp";

export default function BoxCard({ box }: { box: Box }) {
  const isCelebration = box.category === "celebration";
  const ctaLabel = box.priceMWK ? "Order" : "Enquire";
  const ctaHref = isCelebration
    ? whatsappOrderLink({ boxName: box.name })
    : `/order?box=${box.id}`;

  return (
    <div className="rounded-2xl border border-black/5 bg-white overflow-hidden flex flex-col">
      <div className="relative h-40">
        <Image
          src={box.image}
          alt={box.name}
          fill
          sizes="(max-width: 640px) 100vw, 25vw"
          className="object-cover"
        />
        {box.badge && (
          <span className="absolute top-3 right-3 rounded-md bg-white/85 px-2 py-1 text-xs font-medium text-black/70">
            {box.badge}
          </span>
        )}
      </div>
      <div className="p-4 flex flex-col gap-1 flex-1">
        <h3 className="font-medium">{box.name}</h3>
        <p className="text-xs text-black/50">{box.serves}</p>
        <p className="text-sm text-black/60 flex-1 mt-1">{box.tagline}</p>
        <div className="mt-3 flex items-center justify-between">
          <span className="font-medium">
            {box.priceMWK ? formatMWK(box.priceMWK) : "Custom quote"}
          </span>
          {isCelebration ? (
            <a
              href={ctaHref}
              className="rounded-lg bg-berry px-3 py-1.5 text-sm text-white hover:bg-berry-dark"
            >
              {ctaLabel}
            </a>
          ) : (
            <Link
              href={ctaHref}
              className="rounded-lg bg-berry px-3 py-1.5 text-sm text-white hover:bg-berry-dark"
            >
              {ctaLabel}
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
