"use client";

import { useRouter } from "next/navigation";
import { kitQueryString, type KitQuery } from "@/lib/kit-browse";

interface Option { value: string; label: string }

/** Colour, price and sort menus. Choosing an option updates the URL, and the server sends the new list. */
export function KitSelects({ path, query, colours, prices, sorts }: {
  path: string;
  query: KitQuery;
  colours: Option[];
  prices: Option[];
  sorts: Option[];
}) {
  const router = useRouter();
  const menu = (label: string, key: "colour" | "price" | "sort", options: Option[]) => (
    <label className="kit-select">
      <span>{label}</span>
      <select
        value={query[key] ?? options[0].value}
        onChange={(e) => {
          const value = e.target.value === options[0].value ? undefined : e.target.value;
          router.push(path + kitQueryString({ ...query, [key]: value } as KitQuery), { scroll: false });
        }}
      >
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </label>
  );
  return (
    <>
      {menu("Main colour", "colour", colours)}
      {menu("Price", "price", prices)}
      {menu("Sort by", "sort", sorts)}
    </>
  );
}
