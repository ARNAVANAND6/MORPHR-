import { kitGroups, kitPrice, kits, type Kit, type KitColour, type KitGroup } from "./kits";

/** Filter and sort options for the kit lists, kept in the URL so a filtered list can be shared or bookmarked. */
export const colourFamilies = {
  "Green": ["Army green", "Green"],
  "Sand & brown": ["Sand", "Khaki", "Brown", "Cream"],
  "Grey": ["Grey", "Light grey", "Dark grey", "Blue grey"],
  "Black": ["Black"],
  "White": ["White"],
  "Red & pink": ["Red", "Dark red", "Pink"],
  "Blue": ["Blue", "Navy blue", "Bright blue", "Turquoise"],
  "Yellow & orange": ["Yellow", "Gold", "Orange"],
} satisfies Record<string, KitColour[]>;

export type ColourFamily = keyof typeof colourFamilies;

/** Price bands in INR: from `min` up to, but not including, `max`. */
export const priceBands = [
  { value: "under-500", label: "Under ₹500", min: 0, max: 500 },
  { value: "500-1000", label: "₹500 to ₹999", min: 500, max: 1000 },
  { value: "1000-1500", label: "₹1,000 to ₹1,499", min: 1000, max: 1500 },
  { value: "1500-plus", label: "₹1,500 and above", min: 1500, max: Infinity },
];

const byName = (a: Kit, b: Kit) => a.name.localeCompare(b.name, "en", { numeric: true });

export const sortOptions: { value: string; label: string; compare?: (a: Kit, b: Kit) => number }[] = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: low to high", compare: (a, b) => kitPrice(a) - kitPrice(b) || byName(a, b) },
  { value: "price-desc", label: "Price: high to low", compare: (a, b) => kitPrice(b) - kitPrice(a) || byName(a, b) },
  { value: "name", label: "Name: A to Z", compare: byName },
  // SKUs are handed out in order, so the highest number is the newest kit.
  { value: "newest", label: "Newest first", compare: (a, b) => b.sku.localeCompare(a.sku, "en", { numeric: true }) },
];

export interface KitQuery {
  group?: KitGroup;
  colour?: ColourFamily;
  price?: string;
  sort?: string;
}

export type SearchParams = Record<string, string | string[] | undefined>;

/** Reads the list options from the URL, ignoring anything that isn't a known option. */
export function readKitQuery(params: SearchParams): KitQuery {
  return {
    group: kitGroups.find((g) => g === params.group),
    colour: (Object.keys(colourFamilies) as ColourFamily[]).find((c) => c === params.colour),
    price: priceBands.find((b) => b.value === params.price)?.value,
    sort: sortOptions.find((s) => s.compare && s.value === params.sort)?.value,
  };
}

/** Query string for the options that are set, with a leading "?" ("" when there are none). */
export function kitQueryString(query: KitQuery): string {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) if (value) params.set(key, value);
  const text = params.toString();
  return text && `?${text}`;
}

/** The kits that match the query, in the chosen order. Colour matches a kit's main colour. */
export function browseKits({ group, colour, price, sort }: KitQuery): Kit[] {
  const band = priceBands.find((b) => b.value === price);
  const shades: KitColour[] | undefined = colour && colourFamilies[colour];
  const list = kits.filter(
    (k) =>
      (!group || k.group === group) &&
      (!shades || shades.includes(k.colours[0])) &&
      (!band || (kitPrice(k) >= band.min && kitPrice(k) < band.max)),
  );
  const compare = sortOptions.find((s) => s.value === sort)?.compare;
  return compare ? list.sort(compare) : list;
}
