import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/lib/products";
import { formatINR } from "@/lib/format";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/products/${product.slug}`} className="card">
      <div className="card-img">
        <Image src={product.image} alt={product.name} width={400} height={400} />
        {!product.inStock && <span className="pill pill-muted">Sold out</span>}
      </div>
      <div className="card-body">
        <span className="card-cat">{product.category}</span>
        <h3>{product.name}</h3>
        <div className="card-meta">
          <strong>{formatINR(product.price)}</strong>
          <span className="muted">{product.materials.join(" / ")}</span>
        </div>
      </div>
    </Link>
  );
}
