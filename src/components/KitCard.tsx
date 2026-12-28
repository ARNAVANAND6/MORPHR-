import Link from "next/link";
import { kitPrice, type Kit } from "@/lib/kits";
import { photoUrl } from "@/lib/kit-photos";
import { formatINR } from "@/lib/format";
import { KitColours } from "./KitColours";

/** Gallery card for a MakerWorld kit. Shows a display price; there is no cart button. */
export function KitCard({ kit }: { kit: Kit }) {
  return (
    <Link href={`/kits/${kit.slug}`} className="card">
      <div className="card-img kit-img">
        {/* Designer's photo, served by MakerWorld. */}
        <img src={photoUrl(kit.image, 640, true)} alt={kit.name} loading="lazy" referrerPolicy="no-referrer" />
      </div>
      <div className="card-body">
        <span className="card-cat">{kit.group}</span>
        <h3>{kit.name}</h3>
        <KitColours colours={kit.colours} />
        <div className="card-meta">
          <strong>{formatINR(kitPrice(kit))}</strong>
        </div>
      </div>
    </Link>
  );
}
