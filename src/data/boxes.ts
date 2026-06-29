import type { StaticImageData } from "next/image";
import { media } from "@/media/images";

export type Category = "graze" | "celebration";

export type Box = {
  id: string;
  name: string;
  serves: string;
  tagline: string;
  priceMWK: number | null; // null = custom quote
  badge?: string;
  accent: "amber" | "coral" | "berry";
  category: Category;
  image: StaticImageData;
};

export const boxes: Box[] = [
  {
    id: "petite",
    name: "Petite Graze",
    serves: "Serves 2",
    tagline: "Grazing for two, date night or a thoughtful gift.",
    priceMWK: 35000,
    accent: "amber",
    category: "graze",
    image: media.boxes.petite,
  },
  {
    id: "classic",
    name: "Classic Graze",
    serves: "Serves 4-6",
    tagline: "The crowd pleaser. Cheese, charcuterie, fruit and dips.",
    priceMWK: 75000,
    badge: "Most loved",
    accent: "coral",
    category: "graze",
    image: media.boxes.classic,
  },
  {
    id: "grand",
    name: "Grand Graze",
    serves: "Serves 8-10",
    tagline: "For celebrations and full tables of friends.",
    priceMWK: 135000,
    accent: "berry",
    category: "graze",
    image: media.boxes.grand,
  },
  {
    id: "grazing-table",
    name: "Grazing Table",
    serves: "Events",
    tagline: "A bespoke spread styled for your venue and headcount.",
    priceMWK: null,
    badge: "Custom",
    accent: "berry",
    category: "graze",
    image: media.boxes["grazing-table"],
  },
  {
    id: "custom-cake",
    name: "Custom Cakes",
    serves: "Made to theme",
    tagline: "Themed celebration cakes baked and decorated to order.",
    priceMWK: null,
    badge: "Custom",
    accent: "berry",
    category: "celebration",
    image: media.boxes["custom-cake"],
  },
  {
    id: "sweet-box",
    name: "Sweet Treat Box",
    serves: "Parties & favours",
    tagline: "Candy and sweet boxes the kids (and adults) adore.",
    priceMWK: 25000,
    accent: "coral",
    category: "celebration",
    image: media.boxes["sweet-box"],
  },
  {
    id: "dessert-table",
    name: "Dessert Table",
    serves: "Events",
    tagline: "A styled dessert display with backdrop and signage.",
    priceMWK: null,
    badge: "Custom",
    accent: "amber",
    category: "celebration",
    image: media.boxes["dessert-table"],
  },
];

export const grazeBoxes = boxes.filter((b) => b.category === "graze");
export const celebrationBoxes = boxes.filter(
  (b) => b.category === "celebration"
);

export const addOns = [
  { id: "extra-cheese", label: "Extra artisan cheese", priceMWK: 12000 },
  { id: "dessert", label: "Sweet dessert add-on", priceMWK: 15000 },
  { id: "drinks", label: "Sparkling juice pairing", priceMWK: 9000 },
  { id: "gift-note", label: "Handwritten gift note", priceMWK: 0 },
];

export function formatMWK(n: number) {
  return "MWK " + n.toLocaleString("en-US");
}
