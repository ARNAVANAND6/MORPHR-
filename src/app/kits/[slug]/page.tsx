import { notFound } from "next/navigation";
import Link from "next/link";
import { getKit, kitPrice, kits } from "@/lib/kits";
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
              <div><dt>Colours</dt><dd>{kit.colours}</dd></div>
              <div><dt>Licence</dt><dd>{kit.license}</dd></div>
            </dl>
            <div className="kit-cta">
              <a href={kit.url} target="_blank" rel="noopener noreferrer" className="btn btn-yellow btn-block">
                Get it on MakerWorld ↗
              </a>
            </div>
            <p className="muted small" style={{ marginTop: 14 }}>
              Design: {kit.designer} on MakerWorld.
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
