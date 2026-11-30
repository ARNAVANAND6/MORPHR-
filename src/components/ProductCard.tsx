import Link from "next/link";
import type { Product } from "@/lib/products";
import { formatINR } from "@/lib/format";
import { ProductArt } from "./ProductArt";

export function ProductCard({ product }: { product: Product }) {
  const off = product.mrp ? Math.round((1 - product.price / product.mrp) * 100) : 0;
  return (
    <Link href={`/products/${product.slug}`} className="card">
      <div className="card-img">
        <ProductArt product={product} />
        {!product.inStock && <span className="sticker sticker-ink">Sold out</span>}
        {product.inStock && off > 0 && <span className="sticker">-{off}%</span>}
      </div>
      <div className="card-body">
        <span className="card-cat">{product.category}</span>
        <h3>{product.name}</h3>
        <div className="card-meta">
          <strong>{formatINR(product.price)}</strong>
          {product.mrp && <s className="muted">{formatINR(product.mrp)}</s>}
        </div>
      </div>
    </Link>
  );
}
