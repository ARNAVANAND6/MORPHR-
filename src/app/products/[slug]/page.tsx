import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getProduct, products } from "@/lib/products";
import { formatINR } from "@/lib/format";
import { AddToCart } from "@/components/AddToCart";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProduct(slug);
  return { title: p ? `${p.name} | LayerForge` : "Not found" };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  return (
    <div className="container section product">
      <Link href="/#shop" className="muted back">← Back to shop</Link>
      <div className="product-grid">
        <div className="product-img">
          <Image src={product.image} alt={product.name} width={600} height={600} priority />
        </div>
        <div>
          <span className="card-cat">{product.category}</span>
          <h1>{product.name}</h1>
          <p className="price">{formatINR(product.price)} <span className="muted small">incl. GST</span></p>
          <p>{product.description}</p>
          <dl className="specs">
            <div><dt>Material</dt><dd>{product.materials.join(", ")}</dd></div>
            <div><dt>Size</dt><dd>{product.dimensions.length} × {product.dimensions.breadth} × {product.dimensions.height} cm (packed)</dd></div>
            <div><dt>Print time</dt><dd>~{product.printTimeHours} h</dd></div>
            <div><dt>SKU</dt><dd>{product.sku}</dd></div>
          </dl>
          <AddToCart product={product} />
        </div>
      </div>
    </div>
  );
}
