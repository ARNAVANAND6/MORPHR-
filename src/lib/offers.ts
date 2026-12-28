import { formatINR } from "./format";
import { kitPrice, kits } from "./kits";
import { freeShippingThreshold } from "./pricing";
import { getProduct, productHref } from "./products";

/** One message in the moving bar at the top of every page. */
export interface Offer {
  text: string;
  /** Highlighted box after the text */
  pill?: string;
  link?: { label: string; href: string };
}

/** Whole amounts without the ".00", which reads better in a short message. */
const rupees = (amount: number) => formatINR(amount).replace(/\.00$/, "");

/** Sale message for a product, worked out from its price and mrp. Undefined when it isn't on sale or is sold out. */
function saleOffer(slug: string): Offer | undefined {
  const product = getProduct(slug);
  if (!product?.inStock || !product.mrp || product.mrp <= product.price) return undefined;
  const off = Math.round((1 - product.price / product.mrp) * 100);
  return {
    text: `${product.name} now ${rupees(product.price)}`,
    pill: `${off}% off`,
    link: { label: "Grab it", href: productHref(slug) },
  };
}

/**
 * Messages for the top bar, in the order they scroll past. Edit this list to change them.
 * Prices and percentages come from the catalog so they always match checkout.
 * Checkout has no coupon codes, so don't advertise one here until src/lib/pricing.ts applies it.
 */
export function getOffers(): Offer[] {
  const cheapestKit = Math.min(...kits.map(kitPrice));
  const offers: (Offer | undefined)[] = [
    { text: "New drop: Articulated Dragon", pill: "Now live", link: { label: "Shop it", href: "/products/articulated-dragon" } },
    saleOffer("articulated-dragon"),
    { text: `On orders over ${rupees(freeShippingThreshold())}`, pill: "Free shipping", link: { label: "Shop all", href: "/#shop" } },
    { text: `${kits.length} printed card kits`, pill: `From ${rupees(cheapestKit)}`, link: { label: "Pick yours", href: "/#shop" } },
    { text: "Pay by UPI, card, netbanking or wallet" },
  ];
  return offers.filter((o) => o !== undefined);
}
