import { notFound } from "next/navigation";
import Link from "next/link";
import { getKit, kitDisplayGrams, kitPrice, kitProduct, kits } from "@/lib/kits";
import { AddToCart } from "@/components/AddToCart";
import { formatINR } from "@/lib/format";
import { KitCard } from "@/components/KitCard";
import { SplitTitle } from "@/components/Title";

export function generateStaticParams() {
  return kits.map((k) => ({ slug: k.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const k = getKit(slug);
  return { title: k ? `${k.name} (card kit) | MORPHR` : "Not found" };
}

export default async function KitPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const kit = getKit(slug);
  if (!kit) notFound();
  const more = kits.filter((k) => k.group === kit.group && k.slug !== kit.slug).slice(0, 3);

  return (
    <>
      <div className="container section">
        <p className="kicker center-text">
          <Link href="/kits" className="details-link">← All card kits</Link>
        </p>
        <div className="pdp">
          <div className="pdp-art">
            <div className="kit-hero">
              <img src={kit.image} alt={kit.name} referrerPolicy="no-referrer" />
            </div>
            <p className="muted small">Photo: {kit.designer} on MakerWorld</p>
          </div>
          <div className="pdp-info">
            <span className="card-cat">{kit.group}</span>
            <SplitTitle text={kit.name} />
            <p className="kit-by"><strong>{kit.designer}</strong></p>
            <div className="pdp-price">
              <strong>{formatINR(kitPrice(kit))}</strong>
            </div>
            <p className="lead">{kit.description}</p>
            <dl className="specs">
              <div><dt>Weight</dt><dd>{kitDisplayGrams(kit)} g</dd></div>
              <div><dt>Colours</dt><dd>{kit.colours}</dd></div>
              <div><dt>Licence</dt><dd>{kit.license}</dd></div>
            </dl>
            <p className="muted small">Inclusive of GST. Shipping calculated at checkout.</p>
            <AddToCart product={kitProduct(kit)} detailsHref={null} />
            <p className="muted small" style={{ marginTop: 14 }}>
              Design: {kit.designer} ·{" "}
              <a href={kit.url} target="_blank" rel="noopener noreferrer" className="details-link">
                view on MakerWorld
              </a>
            </p>
          </div>
        </div>
      </div>

      {more.length > 0 && (
        <section className="container section">
          <div className="section-head">
            <h2 className="display display-sm">More <em>{kit.group.toLowerCase()}</em></h2>
            <Link href={`/kits?group=${encodeURIComponent(kit.group)}`} className="details-link">See all</Link>
          </div>
          <div className="grid grid-3">
            {more.map((k) => <KitCard key={k.slug} kit={k} />)}
          </div>
        </section>
      )}
    </>
  );
}
