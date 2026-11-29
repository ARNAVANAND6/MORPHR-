import { products, categories } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const list = category ? products.filter((p) => p.category === category) : products;

  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div>
            <p className="eyebrow">Made to order · Shipped across India</p>
            <h1>3D printed things you&apos;ll actually use (and some you&apos;ll just love).</h1>
            <p className="lead">
              Figurines, planters, desk gear and custom lithophanes, printed in PLA, PETG, TPU and
              8K resin. Free shipping over ₹999.
            </p>
            <a href="#shop" className="btn btn-primary">Shop the collection</a>
          </div>
          <div className="hero-art" aria-hidden>
            <div className="layer l1" />
            <div className="layer l2" />
            <div className="layer l3" />
            <div className="layer l4" />
          </div>
        </div>
      </section>

      <section id="shop" className="container section">
        <div className="section-head">
          <h2>Shop</h2>
          <div className="chips">
            <a href="/#shop" className={`chip ${!category ? "chip-active" : ""}`}>All</a>
            {categories.map((c) => (
              <a
                key={c}
                href={`/?category=${encodeURIComponent(c)}#shop`}
                className={`chip ${category === c ? "chip-active" : ""}`}
              >
                {c}
              </a>
            ))}
          </div>
        </div>
        <div className="grid">
          {list.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      <section className="container section usp">
        <div><h3>Printed to order</h3><p className="muted">Most items ship in 2–4 business days.</p></div>
        <div><h3>Secure checkout</h3><p className="muted">UPI, cards, netbanking and wallets via Razorpay.</p></div>
        <div><h3>Tracked delivery</h3><p className="muted">Pan-India shipping through Shiprocket couriers.</p></div>
      </section>
    </>
  );
}
