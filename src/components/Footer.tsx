import Link from "next/link";
import { CONTACT_NUMBER } from "@/lib/whatsapp";

export default function Footer() {
  return (
    <footer className="border-t border-black/5 bg-cream">
      <div className="mx-auto max-w-6xl px-5 py-8 text-sm text-black/60 flex flex-col sm:flex-row gap-3 justify-between">
        <p>© {new Date().getFullYear()} Graze Box Malawi · Handcrafted in Lilongwe</p>
        <p className="flex flex-wrap gap-4">
          <a href={`https://wa.me/${CONTACT_NUMBER}`} className="hover:text-black">
            WhatsApp +265 999 522 786
          </a>
          <a href="https://instagram.com/grazebox_mw" className="hover:text-black">Instagram</a>
          <Link href="/dashboard" className="hover:text-black">Orders (staff)</Link>
        </p>
      </div>
    </footer>
  );
}
