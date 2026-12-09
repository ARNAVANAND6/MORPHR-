import Link from "next/link";
import { kitGroups, kits } from "@/lib/kits";
import { getProduct } from "@/lib/products";
import { ProductArt } from "@/components/ProductArt";
import { KitCard } from "@/components/KitCard";
import { formatINR } from "@/lib/format";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ group?: string }>;
}) {
  const { group } = await searchParams;
  const list = group ? kits.filter((k) => k.group === group) : kits;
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
              Articulated creatures and printed card kits of fighter jets, tanks, rally cars and sci-fi
              legends, made to order and shipped anywhere in India.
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
            {group ?? "Card"} <em>kits</em>
          </h2>
          <div className="options">
            <Link href="/#shop" className={`opt ${!group ? "opt-on" : ""}`}>All</Link>
            {kitGroups.map((g) => (
              <Link
                key={g}
                href={`/?group=${encodeURIComponent(g)}#shop`}
                className={`opt ${group === g ? "opt-on" : ""}`}
              >
                {g}
              </Link>
            ))}
          </div>
        </div>
        <div className="grid">
          {list.map((k) => (
            <KitCard key={k.slug} kit={k} />
          ))}
        </div>
      </section>

      <section className="container section">
        <div className="usp">
          <div className="usp-card panel-yellow"><span className="usp-num">01</span><h3>Printed to order</h3><p>Most kits leave our printers in 2–4 business days.</p></div>
          <div className="usp-card panel-blue"><span className="usp-num">02</span><h3>Pay your way</h3><p>UPI, cards, netbanking and wallets through Razorpay.</p></div>
          <div className="usp-card panel-red"><span className="usp-num">03</span><h3>Tracked to your door</h3><p>Pan-India delivery with live tracking via Shiprocket.</p></div>
        </div>
      </section>
    </>
  );
}
