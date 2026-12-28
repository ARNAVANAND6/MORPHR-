import { kits } from "@/lib/kits";
import { readKitQuery, type SearchParams } from "@/lib/kit-browse";
import { KitBrowser } from "@/components/KitBrowser";

export const metadata = { title: "Card kits | MORPHR" };

export default async function KitsPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  return (
    <>
      <section className="container section">
        <p className="kicker">From MakerWorld</p>
        <h1 className="display">
          Card kits <em>we love.</em>
        </h1>
        <p className="lead">
          {kits.length} print-and-snap card kits from talented MakerWorld designers. Tap any kit
          to order it printed.
        </p>
        <p className="muted small">
          Each kit is printed to order. Designs and photos by their MakerWorld creators.
        </p>
      </section>

      <section className="container section" style={{ paddingTop: 0 }}>
        <KitBrowser query={readKitQuery(await searchParams)} path="/kits" title="All" />
      </section>
    </>
  );
}
