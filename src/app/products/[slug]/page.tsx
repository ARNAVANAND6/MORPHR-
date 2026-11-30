import { notFound } from "next/navigation";
import Link from "next/link";
import { getProduct, products } from "@/lib/products";
import { formatINR } from "@/lib/format";
import { AddToCart } from "@/components/AddToCart";
import { ProductArt } from "@/components/ProductArt";
import { ProductCard } from "@/components/ProductCard";
import { SplitTitle } from "@/components/Title";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProduct(slug);
  return { title: p ? `${p.name} | MORPHR` : "Not found" };
}

const FAQ = [
  ["How long until it ships?", "Every piece is printed after you order. Most orders are packed and handed to the courier within 2–4 business days."],
  ["Will it look exactly like the picture?", "Very close. 3D prints show fine layer lines up close, and silk or rainbow filaments shift tone from batch to batch. That's part of the charm."],
  ["Can I get a custom colour or size?", "Usually, yes. Order the closest option and mention what you'd like in your order notes, or get in touch first."],
  ["What if it arrives damaged?", "Send us a photo within 48 hours of delivery and we'll reprint or refund it."],
];

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const related = products.filter((p) => p.slug !== product.slug && p.inStock).slice(0, 3);

  return (
    <>
      <div className="container section">
        <p className="kicker center-text">{product.tagline}</p>
        <div className="pdp">
          <div className="pdp-art">
            <ProductArt product={product} size={640} priority />
          </div>
          <div className="pdp-info">
            <span className="card-cat">{product.category}</span>
            <SplitTitle text={product.name} />
            <div className="pdp-price">
              <strong>{formatINR(product.price)}</strong>
              {product.mrp && <s>{formatINR(product.mrp)}</s>}
              {product.mrp && <span className="sticker sticker-inline">Save {formatINR(product.mrp - product.price)}</span>}
            </div>
            <p className="muted small">Inclusive of GST. Shipping calculated at checkout.</p>
            <AddToCart product={product} />
          </div>
        </div>
      </div>

      <section id="details" className="container section">
        <div className="story">
          <div className="story-art">
            <ProductArt product={product} size={480} offset={2} />
          </div>
          <div>
            <h2 className="display display-sm">Behind the <em>print</em></h2>
            <p className="lead">{product.description}</p>
            <dl className="specs">
              <div><dt>Material</dt><dd>{product.materials.join(", ")}</dd></div>
              <div><dt>Packed size</dt><dd>{product.dimensions.length} × {product.dimensions.breadth} × {product.dimensions.height} cm</dd></div>
              <div><dt>Print time</dt><dd>~{product.printTimeHours} hours</dd></div>
              <div><dt>SKU</dt><dd>{product.sku}</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <section className="container section">
        <h2 className="display display-sm">Good to <em>know</em></h2>
        <div className="faq">
          {FAQ.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>

      {related.length > 0 && (
        <section className="container section">
          <div className="section-head">
            <h2 className="display display-sm">You might <em>also like</em></h2>
            <Link href="/#shop" className="details-link">Shop all</Link>
          </div>
          <div className="grid grid-3">
            {related.map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>
        </section>
      )}
    </>
  );
}
