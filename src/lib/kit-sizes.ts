/**
 * Finished size of each card kit, keyed by kit slug, for the default print profile the kit is priced from.
 *
 * MakerWorld has no size field, so every entry records where its figure comes from:
 * - "stated":   given by the designer or the print profile's author on the model's MakerWorld page
 * - "scale":    worked out from the stated scale and the real vehicle's published dimensions (approximate)
 * - "buyers":   measured by people who printed it, in the model's MakerWorld comments
 *
 * Kits that aren't listed have no reliable size yet. Leave them out rather than guessing; the page hides the
 * row. To add one, measure the assembled print (or the model in Bambu Studio) and use basis "stated".
 */
export interface KitSize {
  /** Assembled size in cm, e.g. "13.4 × 6 × 3.5 cm". Absent when only the scale is known. */
  size?: string;
  /** What the figures in `size` are, e.g. "L × W × H" */
  axes?: string;
  scale?: string;
  basis: "stated" | "scale" | "buyers";
}

const LWH = "L × W × H";

export const kitSizes: Record<string, KitSize> = {
  // Stated by the designer
  "mass-effect-1-m35-mako": { size: "30 cm", axes: "length", basis: "stated" },
  "oshkosh-mtvr-6x6-kit-card-1-35": { size: "23 cm", axes: "length", scale: "1:35", basis: "stated" },
  "hot-rod-kit-card-no-ams": { size: "12 × 6 cm", axes: "L × W", basis: "stated" },
  "3d-printable-turbojet-engine": { size: "48 cm", axes: "length", basis: "stated" },
  "dt-sentry-droid-kit-card": { size: "10 cm", axes: "height", scale: "1:20", basis: "stated" },
  // The profile author gives 23.44 cm at 104.17%; the default profile is 100%
  "p51d-mustang-plane-kit-card": { size: "22.5 cm", axes: "wingspan", scale: "1:50", basis: "stated" },

  // Real vehicle's dimensions divided by the stated scale
  "sherman-m4a1-medium-tank-united-states-army-1-35": { size: "16.7 × 7.5 × 7.8 cm", axes: LWH, scale: "1:35", basis: "scale" }, // 5.84 × 2.62 × 2.74 m
  "sherman-m4a4-kitcard": { size: "9.5 × 4.1 × 4.3 cm", axes: LWH, scale: "1:64", basis: "scale" }, // 6.06 × 2.62 × 2.74 m
  "m2a1-half-track-kit-card-1-64-scale": { size: "9.6 × 3.5 × 4.2 cm", axes: LWH, scale: "1:64", basis: "scale" }, // 6.14 × 2.22 × 2.69 m
  "u-2-dragon-lady-snapkit-masterbuilds": { size: "40 × 65.4 cm", axes: "L × wingspan", scale: "1:48", basis: "scale" }, // 19.2 × 31.39 m
  "m2-browning-kit-card": { size: "27.6 cm", axes: "length", scale: "1:6", basis: "scale" }, // 1.654 m
  "delorean-dmc-12-back-to-the-future-kit-card": { size: "10.7 × 5 × 2.9 cm", axes: LWH, scale: "1:40", basis: "scale" }, // 4.267 × 1.988 × 1.14 m
  "defender-90-kit-card-1-32": { size: "12.1 × 5.6 × 6.3 cm", axes: LWH, scale: "1:32", basis: "scale" }, // 3.88 × 1.79 × ~2.01 m
  "288-gto-inspired-1-32-kit-card": { size: "13.4 × 6 × 3.5 cm", axes: LWH, scale: "1:32", basis: "scale" }, // 4.29 × 1.91 × 1.12 m
  "f40-inspired-kit-card-1-32-scale": { size: "13.8 × 6.2 × 3.5 cm", axes: LWH, scale: "1:32", basis: "scale" }, // 4.43 × 1.97 × 1.124 m
  "beta-montecarlo-group-5-inspired-kitcard-1-32": { size: "14.4 × 6.2 × 3.4 cm", axes: LWH, scale: "1:32", basis: "scale" }, // 4.6 × 1.99 × 1.1 m
  "037-rally-inspired-kit-card-1-32": { size: "12.2 × 5.8 × 3.9 cm", axes: LWH, scale: "1:32", basis: "scale" }, // 3.915 × 1.85 × 1.245 m
  "037-inspired-kit-card-1-32-scale": { size: "12.2 × 5.8 × 3.9 cm", axes: LWH, scale: "1:32", basis: "scale" }, // 3.915 × 1.85 × 1.245 m
  "halo-warthog-kit-card": { size: "25 × 12.5 cm", axes: "L × W", scale: "1:24", basis: "scale" }, // 6 × 3 m

  // Two buyers: "about 4 inches long by 2 inches", and 19 cm long when printed at 200%
  "formula-1-kit-card": { size: "9.5 × 5 cm", axes: "L × W", basis: "buyers" },

  // Scale is stated, but there is no single reliable real-world size to work from
  "x-wing-kit-card": { scale: "1:60", basis: "stated" },
  "normandy-sr2-kit-card": { scale: "1:1000", basis: "stated" },
  "volvo-fh-16-750-truck-kit-card": { scale: "1:35", basis: "stated" },
  "army-truck-kit-card": { scale: "1:64", basis: "stated" },
  "heavy-transport-series-1-3-lowbed-truck-kit-card": { scale: "1:87", basis: "stated" },
};
