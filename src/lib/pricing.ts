import { getProduct, type Product } from "./products";

export interface CartLineInput {
  slug: string;
  quantity: number;
  color?: string;
  material?: string;
}

export interface PricedLine {
  product: Product;
  quantity: number;
  color: string;
  material: string;
  unitPrice: number;
  lineTotal: number;
}

export interface PricedCart {
  lines: PricedLine[];
  subtotal: number;
  shipping: number;
  total: number;
  weightKg: number;
  dimensions: { length: number; breadth: number; height: number };
}

export const MAX_QTY_PER_LINE = 20;

/** Cart subtotal in INR from which shipping is free. Server only: reads STORE_FREE_SHIPPING_THRESHOLD. */
export function freeShippingThreshold(): number {
  return Number(process.env.STORE_FREE_SHIPPING_THRESHOLD ?? 999);
}

/**
 * Prices a cart on the server using the catalog as the source of truth.
 * Never trust prices coming from the browser.
 */
export function priceCart(input: CartLineInput[]): PricedCart {
  const lines: PricedLine[] = [];
  for (const item of input) {
    const product = getProduct(item.slug);
    if (!product) throw new Error(`Unknown product: ${item.slug}`);
    if (!product.inStock) throw new Error(`${product.name} is out of stock`);
    const quantity = Math.floor(item.quantity);
    if (!Number.isFinite(quantity) || quantity < 1 || quantity > MAX_QTY_PER_LINE) {
      throw new Error(`Invalid quantity for ${product.name}`);
    }
    const color = item.color && product.colors.includes(item.color) ? item.color : product.colors[0];
    const material =
      item.material && product.materials.includes(item.material as Product["materials"][number])
        ? item.material
        : product.materials[0];
    lines.push({
      product,
      quantity,
      color,
      material,
      unitPrice: product.price,
      lineTotal: product.price * quantity,
    });
  }
  if (lines.length === 0) throw new Error("Cart is empty");

  const subtotal = lines.reduce((s, l) => s + l.lineTotal, 0);
  const threshold = freeShippingThreshold();
  const flat = Number(process.env.STORE_FLAT_SHIPPING_FEE ?? 79);
  const shipping = subtotal >= threshold ? 0 : flat;

  // Rough package estimate: sum of weights, stacked heights, max footprint.
  const weightKg = Math.max(
    0.1,
    Number(lines.reduce((w, l) => w + l.product.weightKg * l.quantity, 0).toFixed(2)),
  );
  const dimensions = {
    length: Math.max(...lines.map((l) => l.product.dimensions.length)),
    breadth: Math.max(...lines.map((l) => l.product.dimensions.breadth)),
    height: Math.min(
      100,
      lines.reduce((h, l) => h + l.product.dimensions.height * l.quantity, 0),
    ),
  };

  return { lines, subtotal, shipping, total: subtotal + shipping, weightKg, dimensions };
}
