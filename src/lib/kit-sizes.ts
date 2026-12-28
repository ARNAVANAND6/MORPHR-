/**
 * Finished size of each card kit, keyed by kit slug, for the default print profile the kit is priced from.
 *
 * MakerWorld has no size field, so every entry records where its figure comes from:
 * - "stated":   given by the designer or the print profile's author on the model's MakerWorld page
 * - "scale":    worked out from the stated scale and the real vehicle's published dimensions (approximate)
 * - "file":     measured from the 3MF of the default print profile
 * - "photo":    scaled from a part measured in the 3MF against the designer's photo of the finished model
 * - "buyers":   measured by people who printed it, in the model's MakerWorld comments
 *
 * Leave a kit out rather than guessing; the page hides the row when there is no entry.
 */
export interface KitSize {
  /** Size in cm, e.g. "13.4 × 6 × 3.5 cm". Assembled unless `card` is set. Absent when only the scale is known. */
  size?: string;
  /** What the figures in `size` are, e.g. "L × W × H" */
  axes?: string;
  /** The size is of the flat kit card, before the parts are snipped out */
  card?: boolean;
  scale?: string;
  basis: "stated" | "scale" | "file" | "photo" | "buyers";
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

  // Fuselage length measured in the file (Su-57: one-piece body with wings)
  "b-29-plane-kit-card": { size: "20.9 cm", axes: "length", basis: "file" },
  "hc-130-uscg-plane-kit-card": { size: "20.3 cm", axes: "length", basis: "file" },
  "c-130j-fat-albert-plane-kit-card": { size: "20.3 cm", axes: "length", basis: "file" },
  "v-22-tiltrotor-kit-card": { size: "20.3 cm", axes: "length", basis: "file" },
  "ch-47-chinook-helicopter-kit-card": { size: "20.6 cm", axes: "fuselage length", basis: "file" },
  "b-17-flying-fortress-plane-kit-card": { size: "18.5 cm", axes: "length", basis: "file" },
  "supermarine-spitfire-plane-kit-card": { size: "13.7 cm", axes: "length", basis: "file" },
  "su-57-felon-plane-kit-card": { size: "20.1 × 14.3 cm", axes: "L × wingspan", basis: "file" },

  // Framed kits: outer size of the card in the file
  "mig-29-fulcrum-plane-kit-card": { size: "21.7 × 19.4 cm", card: true, basis: "file" },
  "f-14-tomcat-plane-kit-card": { size: "22.1 × 21.6 cm", card: true, basis: "file" },
  "sr-71-plane-kit-card": { size: "17.4 × 13.3 cm", card: true, basis: "file" },
  "stegosaurus-3d-puzzle-kit-card": { size: "15.8 × 11.9 cm", axes: "each of 2 cards", card: true, basis: "file" },
  "bm4-tactical-mini-shotgun-kit-card": { size: "13.4 × 8 cm", card: true, basis: "file" },
  "mini-evo-kit-card": { size: "9.7 × 6 cm", card: true, basis: "file" },
  "grenade-launcher-kit-card": { size: "11.6 × 6.4 cm", card: true, basis: "file" },
  "heavy-transport-series-2-3-tube-transport-kitcard": { size: "22 × 15.7 cm", card: true, basis: "file" },
  "video-game-kit-card": { size: "17.4 × 14.2 cm", card: true, basis: "file" },

  // Torso (45.7 mm wide, 51.8 mm tall) and hips (40 mm wide) from the file, scaled against the front photo: 13.5 to 14.3 cm
  "transformers-bruticus-set": { size: "14 cm", axes: "height", basis: "photo" },

  // Two buyers: "about 4 inches long by 2 inches", and 19 cm long when printed at 200%
  "formula-1-kit-card": { size: "9.5 × 5 cm", axes: "L × W", basis: "buyers" },

  // Scale stated by the designer, size measured in the file
  "x-wing-kit-card": { size: "19.3 cm", axes: "body length", scale: "1:60", basis: "file" },
  "normandy-sr2-kit-card": { size: "15.7 cm", axes: "body length", scale: "1:1000", basis: "file" },
  "volvo-fh-16-750-truck-kit-card": { size: "19.5 cm", axes: "chassis length", scale: "1:35", basis: "file" },
  "army-truck-kit-card": { size: "16 × 12.1 cm", card: true, scale: "1:64", basis: "file" },
  "heavy-transport-series-1-3-lowbed-truck-kit-card": { size: "18.6 × 13 cm", card: true, scale: "1:87", basis: "file" },
};
