import Link from "next/link";
import { browseKits, colourFamilies, kitQueryString, priceBands, sortOptions, type KitQuery } from "@/lib/kit-browse";
import { kitGroups } from "@/lib/kits";
import { KitCard } from "./KitCard";
import { KitSelects } from "./KitSelects";

/** Kit list with category, colour and price filters and a sort menu. */
export function KitBrowser({ query, path, title }: { query: KitQuery; path: string; title: string }) {
  const list = browseKits(query);
  const href = (q: KitQuery) => path + kitQueryString(q);
  const filtered = query.group || query.colour || query.price;

  return (
    <>
      <div className="section-head">
        <h2 className="display display-sm">{query.group ?? title} <em>kits</em></h2>
        <div className="options">
          <Link href={href({ ...query, group: undefined })} scroll={false} className={`opt ${!query.group ? "opt-on" : ""}`}>All</Link>
          {kitGroups.map((g) => (
            <Link key={g} href={href({ ...query, group: g })} scroll={false} className={`opt ${query.group === g ? "opt-on" : ""}`}>
              {g}
            </Link>
          ))}
        </div>
      </div>
      <div className="kit-tools">
        <KitSelects
          path={path}
          query={query}
          colours={[{ value: "all", label: "All colours" }, ...Object.keys(colourFamilies).map((c) => ({ value: c, label: c }))]}
          prices={[{ value: "all", label: "All prices" }, ...priceBands.map(({ value, label }) => ({ value, label }))]}
          sorts={sortOptions.map(({ value, label }) => ({ value, label }))}
        />
        <p className="kit-count">
          <span role="status">{list.length} {list.length === 1 ? "kit" : "kits"}</span>
          {filtered && <Link href={href({ sort: query.sort })} scroll={false} className="details-link">Clear filters</Link>}
        </p>
      </div>
      {list.length > 0 ? (
        <div className="grid">
          {list.map((k) => <KitCard key={k.slug} kit={k} />)}
        </div>
      ) : (
        <p className="lead">No kits match these filters. Try another colour or price.</p>
      )}
    </>
  );
}
