import Link from "next/link";
import { products, categories, getProduct } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";
import { ProductArt } from "@/components/ProductArt";
import { formatINR } from "@/lib/format";
import { kits } from "@/lib/kits";
import { KitCard } from "@/components/KitCard";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const list = category ? products.filter((p) => p.category === category) : products;
  const hero = getProduct("articulated-dragon")!;

  return (
    <>
      <section className="container section">
        <div className="hero-box">
          <div className="hero-art">
            <ProductArt product={hero} size={560} priority />
            <span className="burst">NEW!</span>
          </div>
          <div className="hero-copy">
            <p className="kicker">Fresh off the print bed</p>
            <h1 className="display">
              Made to order.<br />
              <em>Made weird.</em>
            </h1>
            <p className="lead">
              Figurines, planters, desk gear and custom lithophanes, printed in PLA, PETG, TPU and 8K
              resin, then shipped anywhere in India.
            </p>
            <div className="hero-price">
              <span>{hero.name}</span>
              <strong>{formatINR(hero.price)}</strong>
              {hero.mrp && <s>{formatINR(hero.mrp)}</s>}
            </div>
            <div className="buy-buttons">
              <Link href={`/products/${hero.slug}`} className="btn btn-yellow">Shop the dragon ↗</Link>
              <a href="#shop" className="btn btn-blue">Shop all ↗</a>
            </div>
          </div>
        </div>
      </section>

      <section id="shop" className="container section">
        <div className="section-head">
          <h2 className="display display-sm">
            {category ? category : "Shop"} <em>{category ? "" : "all"}</em>
          </h2>
          <div className="options">
            <Link href="/#shop" className={`opt ${!category ? "opt-on" : ""}`}>All</Link>
            {categories.map((c) => (
              <Link
                key={c}
                href={`/?category=${encodeURIComponent(c)}#shop`}
                className={`opt ${category === c ? "opt-on" : ""}`}
              >
                {c}
              </Link>
            ))}
          </div>
        </div>
        <div className="grid">
          {list.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      <section className="container section">
        <div className="section-head">
          <h2 className="display display-sm">Free <em>kit cards</em></h2>
          <Link href="/kits" className="details-link">See all {kits.length} ↗</Link>
        </div>
        <div className="grid">
          {kits.slice(0, 4).map((k) => (
            <KitCard key={k.slug} kit={k} />
          ))}
        </div>
      </section>

      <section className="container section">
        <div className="usp">
          <div className="usp-card panel-yellow"><span className="usp-num">01</span><h3>Printed to order</h3><p>Most pieces leave our printers in 2–4 business days.</p></div>
          <div className="usp-card panel-blue"><span className="usp-num">02</span><h3>Pay your way</h3><p>UPI, cards, netbanking and wallets through Razorpay.</p></div>
          <div className="usp-card panel-red"><span className="usp-num">03</span><h3>Tracked to your door</h3><p>Pan-India delivery with live tracking via Shiprocket.</p></div>
        </div>
      </section>
    </>
  );
}
