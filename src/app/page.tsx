import Link from "next/link";
import Image from "next/image";
import { grazeBoxes, celebrationBoxes } from "@/data/boxes";
import { media } from "@/media/images";
import BoxCard from "@/components/BoxCard";
import { whatsappOrderLink } from "@/lib/whatsapp";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative">
        <div className="absolute inset-0">
          <Image
            src={media.hero}
            alt="A grand grazing table by Graze Box Malawi"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/45" />
        </div>
        <div className="relative mx-auto max-w-6xl px-5 py-24 text-center text-white">
          <p className="text-xs tracking-widest mb-3 text-white/80">
            HANDCRAFTED IN LILONGWE
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl max-w-3xl mx-auto leading-tight">
            Grazing boxes for moments worth gathering
          </h1>
          <p className="mt-4 text-white/80 max-w-xl mx-auto">
            Curated cheese, charcuterie and seasonal platters, handcrafted by a
            Malawian chef and ordered in minutes.
          </p>
          <div className="mt-7 flex flex-wrap gap-3 justify-center">
            <Link
              href="/order"
              className="rounded-lg bg-berry px-6 py-3 text-white hover:bg-berry-dark"
            >
              Build your box
            </Link>
            <a
              href={whatsappOrderLink({ boxName: "a grazing box" })}
              className="rounded-lg bg-white/95 text-black border border-white px-6 py-3 hover:bg-white"
            >
              Order on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Boxes */}
      <section id="boxes" className="mx-auto max-w-6xl px-5 py-14">
        <h2 className="font-serif text-2xl mb-6">Choose a box</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {grazeBoxes.map((b) => (
            <BoxCard key={b.id} box={b} />
          ))}
        </div>
      </section>

      {/* Catering */}
      <section id="catering" className="bg-coral-light">
        <div className="mx-auto max-w-6xl px-5 py-14 grid sm:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="font-serif text-2xl text-coral-dark mb-3">
              Grazing tables for events
            </h2>
            <p className="text-black/60">
              Weddings, launches, baby showers: a styled spread built around
              your venue, headcount and theme. Reserve your date with a deposit
              and we handle the rest.
            </p>
            <Link
              href="/order?box=grazing-table"
              className="inline-block mt-5 rounded-lg bg-coral px-6 py-3 text-white hover:bg-coral-dark"
            >
              Request a quote
            </Link>
          </div>
          <div className="relative h-56 rounded-2xl overflow-hidden">
            <Image
              src={media.catering}
              alt="A styled grazing table for an event"
              fill
              sizes="(max-width: 640px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Celebrations */}
      <section id="celebrations" className="mx-auto max-w-6xl px-5 py-14">
        <h2 className="font-serif text-2xl mb-2">Celebrations</h2>
        <p className="text-black/60 mb-6 max-w-2xl">
          Beyond grazing — custom cakes, sweet boxes and styled dessert tables
          for birthdays, weddings and every milestone in between.
        </p>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {celebrationBoxes.map((b) => (
            <BoxCard key={b.id} box={b} />
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="mx-auto max-w-6xl px-5 py-14">
        <h2 className="font-serif text-2xl mb-6">From our kitchen</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {media.gallery.slice(0, 8).map((img, i) => (
            <div
              key={i}
              className="relative aspect-square rounded-xl overflow-hidden"
            >
              <Image
                src={img}
                alt={`Graze Box Malawi creation ${i + 1}`}
                fill
                sizes="(max-width: 640px) 50vw, 25vw"
                className="object-cover hover:scale-105 transition-transform"
              />
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="about" className="bg-white border-t border-black/5">
        <div className="mx-auto max-w-3xl px-5 py-14 text-center">
          <h2 className="font-serif text-2xl mb-3">Made by hand, with love</h2>
          <p className="text-black/60">
            Graze Box Malawi is the work of one chef who believes good food
            brings people together. Every box is assembled to order with the
            freshest local and imported ingredients, no two quite the same.
          </p>
        </div>
      </section>
    </>
  );
}
