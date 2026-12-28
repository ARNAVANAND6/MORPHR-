import Link from "next/link";
import { readKitQuery, type SearchParams } from "@/lib/kit-browse";
import { KitBrowser } from "@/components/KitBrowser";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  return (
    <>
      <section className="container section">
        <div className="hero-box">
          <div className="hero-art">
            <div className="art panel-blue">
              <span className="art-stripe" aria-hidden />
            </div>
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
            <div className="buy-buttons">
              <Link href="/products/articulated-dragon" className="btn btn-yellow">Shop the dragon ↗</Link>
              <a href="#shop" className="btn btn-blue">Shop all ↗</a>
            </div>
          </div>
        </div>
      </section>

      <section id="shop" className="container section">
        <KitBrowser query={readKitQuery(await searchParams)} path="/" title="Card" />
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
