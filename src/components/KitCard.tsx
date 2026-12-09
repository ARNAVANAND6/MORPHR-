import Link from "next/link";
import { kitDisplayGrams, kitPrice, type Kit } from "@/lib/kits";
import { formatINR } from "@/lib/format";

/** Gallery card for a MakerWorld kit. Shows a display price; there is no cart button. */
export function KitCard({ kit }: { kit: Kit }) {
  return (
    <Link href={`/kits/${kit.slug}`} className="card">
      <div className="card-img kit-img">
        {/* Designer's photo, served by MakerWorld. */}
        <img src={kit.image} alt={kit.name} loading="lazy" referrerPolicy="no-referrer" />
      </div>
      <div className="card-body">
        <span className="card-cat">{kit.group}</span>
        <h3>{kit.name}</h3>
        <p className="kit-by">{kit.designer}</p>
        <div className="card-meta">
          <strong>{formatINR(kitPrice(kit))}</strong>
          <span className="muted">{kitDisplayGrams(kit)} g</span>
        </div>
      </div>
    </Link>
  );
}
