import { getKitProduct } from "./kits";

export type Material = "PLA" | "PETG" | "Resin" | "TPU";

/**
 * A sellable item as the cart, checkout, Razorpay and Shiprocket see it.
 * The catalog is the products below plus the card kits in src/lib/kits.ts (see kitProduct()).
 */
export interface Product {
  slug: string;
  sku: string;
  name: string;
  category: "Figurines" | "Card Kits";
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

];

/** Looks up anything sellable by its cart slug. Server pricing uses this as the source of truth. */
export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug) ?? getKitProduct(slug);
}

/** Label for the buy-now button. */
export function buyNowLabel(_p: Pick<Product, "category">): string {
  return "Take Me Home Now";
}

/** Where a cart line links back to. */
export function productHref(slug: string): string {
  return slug.startsWith("kit-") ? `/kits/${slug.slice(4)}` : `/products/${slug}`;
}
