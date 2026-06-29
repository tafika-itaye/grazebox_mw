import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Graze Box Malawi — Handcrafted grazing boxes",
  description:
    "Curated cheese, charcuterie and seasonal grazing boxes, handcrafted in Malawi. Order in minutes via WhatsApp, email or online.",
  openGraph: {
    title: "Graze Box Malawi",
    description: "Handcrafted grazing boxes for moments worth gathering.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
