import Link from "next/link";
import { kits, kitGroups } from "@/lib/kits";
import { KitCard } from "@/components/KitCard";

export const metadata = { title: "Free kit cards | MORPHR" };

export default async function KitsPage({
  searchParams,
}: {
  searchParams: Promise<{ group?: string }>;
}) {
  const { group } = await searchParams;
  const list = group ? kits.filter((k) => k.group === group) : kits;

  return (
    <>
      <section className="container section">
        <p className="kicker">Free to download</p>
        <h1 className="display">
          Kit cards <em>we love.</em>
        </h1>
        <p className="lead">
          {kits.length} print-and-snap kit cards from talented MakerWorld designers. They&apos;re free to
          download and print yourself: tap any kit for its details and a link to the designer&apos;s page.
        </p>
        <p className="muted small">
          These designs belong to their creators and aren&apos;t sold here. Photos are by each designer, via MakerWorld.
        </p>
      </section>

      <section className="container section" style={{ paddingTop: 0 }}>
        <div className="section-head">
          <h2 className="display display-sm">{group ?? "All"} <em>kits</em></h2>
          <div className="options">
            <Link href="/kits" className={`opt ${!group ? "opt-on" : ""}`}>All</Link>
            {kitGroups.map((g) => (
              <Link key={g} href={`/kits?group=${encodeURIComponent(g)}`} className={`opt ${group === g ? "opt-on" : ""}`}>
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
    </>
  );
}
