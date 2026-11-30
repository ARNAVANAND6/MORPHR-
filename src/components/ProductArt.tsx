import Image from "next/image";
import { products, type Product } from "@/lib/products";

const PANELS = ["panel-blue", "panel-yellow", "panel-red", "panel-green"];

/** Cycles panel colours through the catalog so neighbouring cards differ. */
export function panelFor(slug: string, offset = 0) {
  const i = Math.max(0, products.findIndex((p) => p.slug === slug));
  return PANELS[(i + offset) % PANELS.length];
}

export function ProductArt({
  product,
  size = 400,
  priority,
  offset = 0,
}: {
  product: Product;
  size?: number;
  priority?: boolean;
  offset?: number;
}) {
  return (
    <div className={`art ${panelFor(product.slug, offset)}`}>
      <span className="art-stripe" aria-hidden />
      <Image src={product.image} alt={product.name} width={size} height={size} priority={priority} />
    </div>
  );
}
