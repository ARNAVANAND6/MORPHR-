import Link from "next/link";
import type { Kit } from "@/lib/kits";

/** Gallery card for a free MakerWorld kit. Not a product: there is no price or cart button. */
export function KitCard({ kit }: { kit: Kit }) {
  return (
    <Link href={`/kits/${kit.slug}`} className="card">
      <div className="card-img kit-img">
        {/* Designer's photo, served by MakerWorld. */}
        <img src={kit.image} alt={kit.name} loading="lazy" referrerPolicy="no-referrer" />
        <span className="sticker sticker-free">Free</span>
      </div>
      <div className="card-body">
        <span className="card-cat">{kit.group}</span>
        <h3>{kit.name}</h3>
        <p className="kit-by">by {kit.designer}</p>
        <div className="kit-chips">
          <span>~{kit.printTimeHours} h</span>
          <span>{kit.filamentGrams} g</span>
          <span>{kit.colours} {kit.colours === 1 ? "colour" : "colours"}</span>
        </div>
      </div>
    </Link>
  );
}
