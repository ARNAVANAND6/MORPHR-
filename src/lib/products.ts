export type Material = "PLA" | "PETG" | "Resin" | "TPU";

export interface Product {
  slug: string;
  sku: string;
  name: string;
  category: "Figurines" | "Home & Decor" | "Desk & Tech" | "Miniatures" | "Custom" | "Card Kits";
  description: string;
  /** Price in INR (rupees, GST inclusive) */
  price: number;
  /** Optional "compare at" price shown struck through */
  mrp?: number;
  /** One-line hook shown above the product title */
  tagline: string;
  materials: Material[];
  colors: string[];
  /** Package dimensions for shipping (cm) and weight (kg) */
  dimensions: { length: number; breadth: number; height: number };
  weightKg: number;
  printTimeHours: number;
  image: string;
  inStock: boolean;
  featured?: boolean;
}

export const products: Product[] = [
  {
    slug: "articulated-dragon",
    sku: "LF-DRG-001",
    name: "Articulated Dragon",
    category: "Figurines",
    description:
      "A fully articulated, print-in-place dragon with 40+ moving segments. Flexes, curls and poses. A crowd favourite on any desk.",
    price: 1299,
    tagline: "Forty segments. Zero glue. All attitude.",
    mrp: 1999,
    materials: ["PLA"],
    colors: ["Silk Gold", "Galaxy Black", "Rainbow"],
    dimensions: { length: 30, breadth: 12, height: 8 },
    weightKg: 0.25,
    printTimeHours: 9,
    image: "/products/dragon.svg",
    inStock: true,
    featured: true,
  },
  {
    slug: "low-poly-planter",
    sku: "LF-PLT-002",
    name: "Low-Poly Planter",
    category: "Home & Decor",
    description:
      "Geometric planter with a hidden drainage tray. Printed in PETG so it's water-safe. Fits a 10 cm nursery pot.",
    price: 649,
    tagline: "Sharp angles for soft leaves.",
    mrp: 899,
    materials: ["PETG"],
    colors: ["Matte White", "Sage Green", "Terracotta"],
    dimensions: { length: 14, breadth: 14, height: 14 },
    weightKg: 0.3,
    printTimeHours: 6,
    image: "/products/planter.svg",
    inStock: true,
    featured: true,
  },
  {
    slug: "headphone-stand",
    sku: "LF-HPS-003",
    name: "Wave Headphone Stand",
    category: "Desk & Tech",
    description:
      "Sturdy, weighted-base headphone stand with a cable hook. Holds over-ear headphones up to 500 g.",
    price: 899,
    tagline: "Give your cans a throne.",
    mrp: 1299,
    materials: ["PLA", "PETG"],
    colors: ["Charcoal", "Arctic White"],
    dimensions: { length: 18, breadth: 14, height: 28 },
    weightKg: 0.45,
    printTimeHours: 11,
    image: "/products/headphone-stand.svg",
    inStock: true,
  },
  {
    slug: "knight-miniature-set",
    sku: "LF-MIN-004",
    name: "Knight Miniatures (Set of 5)",
    category: "Miniatures",
    description:
      "28 mm tabletop-scale knights printed in high-detail 8K resin. Unpainted and primed grey, ready for your brushes.",
    price: 1499,
    tagline: "Your next campaign starts here.",
    mrp: 1999,
    materials: ["Resin"],
    colors: ["Primer Grey"],
    dimensions: { length: 12, breadth: 10, height: 6 },
    weightKg: 0.15,
    printTimeHours: 5,
    image: "/products/knights.svg",
    inStock: true,
    featured: true,
  },
  {
    slug: "lithophane-lamp",
    sku: "LF-LTH-005",
    name: "Custom Lithophane Lamp",
    category: "Custom",
    description:
      "Send us a photo and we'll print it as a lithophane cylinder lamp with a warm LED base. Your photo appears when lit.",
    price: 1999,
    tagline: "Your photo, hidden until the light hits it.",
    mrp: 2799,
    materials: ["PLA"],
    colors: ["Natural White"],
    dimensions: { length: 15, breadth: 15, height: 22 },
    weightKg: 0.5,
    printTimeHours: 14,
    image: "/products/lamp.svg",
    inStock: true,
  },
  {
    slug: "cable-organizer",
    sku: "LF-CBL-006",
    name: "Flexi Cable Clips (Pack of 10)",
    category: "Desk & Tech",
    description:
      "Grippy TPU cable clips with adhesive backs. Tame the charger spaghetti behind your desk.",
    price: 299,
    tagline: "Cable chaos, handled.",
    materials: ["TPU"],
    colors: ["Black", "Neon Mix"],
    dimensions: { length: 10, breadth: 8, height: 3 },
    weightKg: 0.08,
    printTimeHours: 2,
    image: "/products/clips.svg",
    inStock: true,
  },
  {
    slug: "moon-desk-lamp",
    sku: "LF-MON-007",
    name: "Moon Lamp (12 cm)",
    category: "Home & Decor",
    description:
      "Textured moon surface printed from NASA elevation data, with a USB rechargeable touch LED.",
    price: 1199,
    tagline: "The moon, scaled down to your desk.",
    mrp: 1599,
    materials: ["PLA"],
    colors: ["Lunar White"],
    dimensions: { length: 15, breadth: 15, height: 15 },
    weightKg: 0.35,
    printTimeHours: 12,
    image: "/products/moon.svg",
    inStock: false,
  },
  {
    slug: "phone-stand",
    sku: "LF-PHS-008",
    name: "Adjustable Phone Stand",
    category: "Desk & Tech",
    description:
      "Tilt-adjustable stand for phones and small tablets, with a slot for the charging cable.",
    price: 399,
    tagline: "Hands-free, any angle.",
    mrp: 599,
    materials: ["PLA", "PETG"],
    colors: ["Space Grey", "Ocean Blue", "Orange"],
    dimensions: { length: 12, breadth: 9, height: 6 },
    weightKg: 0.12,
    printTimeHours: 3,
    image: "/products/phone-stand.svg",
    inStock: true,
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export const categories = Array.from(new Set(products.map((p) => p.category)));

/** Label for the buy-now button: desk pieces get the desk line, everything else goes home. */
export function buyNowLabel(p: Pick<Product, "category">): string {
  return p.category === "Desk & Tech" ? "Upgrade My Desk Now" : "Take Me Home Now";
}

/** Where a cart line links back to: card kits live under /kits, everything else under /products. */
export function productHref(slug: string): string {
  return slug.startsWith("kit-") ? `/kits/${slug.slice(4)}` : `/products/${slug}`;
}
