import Link from "next/link";

export default function Nav() {
  return (
    <header className="sticky top-0 z-20 bg-cream/90 backdrop-blur border-b border-black/5">
      <nav className="mx-auto max-w-6xl flex items-center justify-between px-5 py-3">
        <Link href="/" className="flex items-center gap-2">
          <span className="h-9 w-9 rounded-full bg-berry-light text-berry-dark grid place-items-center font-semibold">
            G
          </span>
          <span className="font-medium text-lg">
            Graze Box <span className="text-black/50">Malawi</span>
          </span>
        </Link>
        <div className="hidden sm:flex items-center gap-6 text-sm text-black/60">
          <Link href="/#boxes" className="hover:text-black">Boxes</Link>
          <Link href="/#catering" className="hover:text-black">Catering</Link>
          <Link href="/#celebrations" className="hover:text-black">Celebrations</Link>
          <Link href="/#gallery" className="hover:text-black">Gallery</Link>
          <Link href="/#about" className="hover:text-black">About</Link>
          <Link
            href="/order"
            className="rounded-lg bg-berry px-4 py-2 text-white hover:bg-berry-dark"
          >
            Order now
          </Link>
        </div>
        <Link
          href="/order"
          className="sm:hidden rounded-lg bg-berry px-4 py-2 text-white text-sm"
        >
          Order
        </Link>
      </nav>
    </header>
  );
}
