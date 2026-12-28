import { kitColours, type KitColour } from "@/lib/kits";

/** Swatches and names of the colours a kit is printed in. */
export function KitColours({ colours }: { colours: KitColour[] }) {
  return (
    <span className="kit-colours">
      <span className="kit-swatches" aria-hidden="true">
        {colours.map((c) => <i key={c} style={{ background: kitColours[c] }} />)}
      </span>
      {colours.join(", ")}
    </span>
  );
}
