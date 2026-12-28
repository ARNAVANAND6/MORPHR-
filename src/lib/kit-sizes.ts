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

  // Bavaria_3D Tanks collections: the real vehicle's published size (metres, in the comments) divided by the scale.
  // Variants without published figures use their base vehicle: Leopard 2 AV (Leopard 2A4), Abrams X (M1 hull),
  // Super Pershing (M26 hull), Jagdpanzer E100 (E-100 hull) and KV-2-2-2 (KV-2 hull).
  // "photo" entries are scaled against the keyboard in the designer's photo; the FlakMaus is from the designer's drawing.
  "38-t-hetzer-tank-destroyer-remastered-1-35-scale": { size: "17.9 × 7.5 × 6.2 cm", axes: "L (gun forward) × W × H", scale: "1:35", basis: "scale" }, // 6.27 × 2.63 × 2.17 m
  "uss-perry-class-guided-missile-frigate-1-350-scale": { size: "38.7 × 3.9 cm", axes: "L × beam", scale: "1:350", basis: "scale" }, // 135.6 × 13.7 m
  "sa-6-air-defence-missile-launcher-vehicle-1-35": { size: "21.1 × 9.1 × 9.9 cm", axes: "L × W × H", scale: "1:35", basis: "scale" }, // 7.389 × 3.18 × 3.45 m
  "su-100-tank-destroyer-t34-modular-kit-1-35-scale": { size: "27 × 8.6 × 6.4 cm", axes: "L (gun forward) × W × H", scale: "1:35", basis: "scale" }, // 9.45 × 3 × 2.25 m
  "glue-free-assembly-tiger-ii-tank-1-350-scale": { size: "2.9 × 1.1 × 0.9 cm", axes: "L (gun forward) × W × H", scale: "1:350", basis: "scale" }, // 10.29 × 3.75 × 3.09 m
  "panhard-ebr-1951-fl-11-armoured-vehicle-1-35": { size: "17.6 × 6.9 × 6.4 cm", axes: "L (gun forward) × W × H", scale: "1:35", basis: "scale" }, // 6.15 × 2.42 × 2.24 m
  "flakpanzer-341-coelian-anti-aircraft-tank-1-35": { size: "19.6 × 9.3 × 8 cm", axes: "hull L × W × H", scale: "1:35", basis: "scale" }, // 6.87 × 3.27 × 2.8 m
  "canadian-skink-anti-aircraft-tank-1-35-scale": { size: "16.6 × 7.5 × 8.6 cm", axes: "L × W × H", scale: "1:35", basis: "scale" }, // 5.82 × 2.62 × 3 m
  "panhard-ebr-1954-armoured-vehicle-1-35-scale": { size: "21 × 7 cm", axes: "L (gun forward) × W", scale: "1:35", basis: "photo" },
  "flakpanzer-iv-kugelblitz-anti-aircraft-tank-1-35": { size: "16.9 × 8.4 × 6.6 cm", axes: "L × W × H", scale: "1:35", basis: "scale" }, // 5.92 × 2.95 × 2.3 m
  "jagdtiger-tank-destroyer-with-movable-barrel-1-72": { size: "14.8 × 5 × 3.9 cm", axes: "L (gun forward) × W × H", scale: "1:72", basis: "scale" }, // 10.65 × 3.6 × 2.8 m
  "french-leclerc-tank-movable-gun-barrel-1-72-scale": { size: "13.7 × 5 × 3.5 cm", axes: "L (gun forward) × W × H", scale: "1:72", basis: "scale" }, // 9.87 × 3.6 × 2.53 m
  "flakmaus-twin-barrel-anti-aircraft-gun-1-35-scale": { size: "28.1 × 10.7 × 10.3 cm", axes: "L × W × H", scale: "1:35", basis: "stated" },
  "flakpanzer-iv-wirbelwind-anti-aircraft-tank-1-35": { size: "16.8 × 8.2 × 7.9 cm", axes: "L × W × H", scale: "1:35", basis: "scale" }, // 5.89 × 2.88 × 2.76 m
  "su-152-self-propelled-heavy-howitzer-1-35-scale": { size: "25.6 × 9.3 × 7 cm", axes: "L (gun forward) × W × H", scale: "1:35", basis: "scale" }, // 8.95 × 3.25 × 2.45 m
  "jagdtiger-tank-destroyer-with-movable-barrel-1-35": { size: "30.4 × 10.3 × 8 cm", axes: "L (gun forward) × W × H", scale: "1:35", basis: "scale" }, // 10.65 × 3.6 × 2.8 m
  "su-100-tank-destroyer-1-35-scale-easy-assembly": { size: "27 × 8.6 × 6.4 cm", axes: "L (gun forward) × W × H", scale: "1:35", basis: "scale" }, // 9.45 × 3 × 2.25 m
  "italy-l3-33-cc-1-35-scale-war-thunder": { size: "8.7 × 4 × 3.4 cm", axes: "hull L × W × H", scale: "1:35", basis: "scale" }, // 3.03 × 1.4 × 1.2 m
  "sturmtiger-assault-gun-1-35-scale-with-movable-bar": { size: "17.9 × 10.2 × 8.1 cm", axes: "L × W × H", scale: "1:35", basis: "scale" }, // 6.28 × 3.57 × 2.85 m
  "jagdpanther-tank-destroyer-1-35-hunting-panther": { size: "28.2 × 9.8 × 7.7 cm", axes: "L (gun forward) × W × H", scale: "1:35", basis: "scale" }, // 9.87 × 3.42 × 2.71 m
  "jagdpanzer-e100-super-heavy-tank-destroyer-1-35": { size: "24.9 × 12.8 cm", axes: "hull L × W", scale: "1:35", basis: "scale" }, // 8.73 × 4.48 m
  "38-t-hetzer-tank-destroyer-1-35-scale-38t": { size: "13.6 × 7.5 × 6.2 cm", axes: "hull L × W × H", scale: "1:35", basis: "scale" }, // 4.77 × 2.63 × 2.17 m
  "pz-kpfw-38-k-medium-tank-1-35-scale": { size: "19.5 cm", axes: "length, gun forward", scale: "1:35", basis: "photo" },
  "leclerc-azur-mbt-united-nations-livery-1-35-scale": { size: "28.2 × 10.3 × 7.2 cm", axes: "L (gun forward) × W × H", scale: "1:35", basis: "scale" }, // 9.87 × 3.6 × 2.53 m
  "t34-85-medium-tank-t-34-85-1-35-scale-soviet-union": { size: "23.3 × 8.6 × 7.4 cm", axes: "L (gun forward) × W × H", scale: "1:35", basis: "scale" }, // 8.15 × 3 × 2.6 m
  "challenger-2-british-main-battle-tank-1-35-scale": { size: "23.7 × 10 × 7.1 cm", axes: "hull L × W × H", scale: "1:35", basis: "scale" }, // 8.3 × 3.5 × 2.49 m
  "e100-super-heavy-tank-1-35-germany-world-war-ii": { size: "31.6 × 12.8 × 9.7 cm", axes: "L (gun forward) × W × H", scale: "1:35", basis: "scale" }, // 11.07 × 4.48 × 3.38 m
  "t34-medium-tank-1-35-t-34-76-soviet-union": { size: "19.1 × 8.6 × 7 cm", axes: "L × W × H", scale: "1:35", basis: "scale" }, // 6.68 × 3 × 2.46 m
  "compact-light-tank-t26-1-35-scale": { size: "13.3 × 7 × 6.4 cm", axes: "L × W × H", scale: "1:35", basis: "scale" }, // 4.65 × 2.44 × 2.24 m
  "m1a1-abrams-1-35-scale-usa": { size: "27.9 × 10.5 × 7 cm", axes: "L (gun forward) × W × H", scale: "1:35", basis: "scale" }, // 9.77 × 3.66 × 2.44 m
  "churchill-infantry-tank-british-1-35-scale": { size: "21.3 × 9.3 × 7.1 cm", axes: "L × W × H", scale: "1:35", basis: "scale" }, // 7.44 × 3.25 × 2.49 m
  "m3-lee-medium-tank-1-35-scale-usa": { size: "16.1 × 7.8 × 8.9 cm", axes: "L × W × H", scale: "1:35", basis: "scale" }, // 5.64 × 2.72 × 3.12 m
  "ztz-99a-main-battle-tank-1-35-scale-china": { size: "31.4 × 10.6 × 6.7 cm", axes: "L (gun forward) × W × H", scale: "1:35", basis: "scale" }, // 11 × 3.7 × 2.35 m
  "panther-f-medium-tank-pz-kpfw-v-ausf-f-1-35-scale": { size: "24.7 × 9.3 × 8.5 cm", axes: "L (gun forward) × W × H", scale: "1:35", basis: "scale" }, // 8.66 × 3.27 × 2.99 m
  "tiger-ii-heavy-tank-1-35-scale-tiger-2-king-tiger": { size: "29.4 × 10.7 × 8.8 cm", axes: "L (gun forward) × W × H", scale: "1:35", basis: "scale" }, // 10.29 × 3.75 × 3.09 m
  "tiger-ii-porsche-turret-with-mesh-side-skirts-1-35": { size: "29.4 × 10.7 × 8.8 cm", axes: "L (gun forward) × W × H", scale: "1:35", basis: "scale" }, // 10.29 × 3.75 × 3.09 m
  "kv-2-heavy-tank-movable-wheels-cannon-1-35-scale": { size: "19.1 × 9.6 × 9.3 cm", axes: "L × W × H", scale: "1:35", basis: "scale" }, // 6.67 × 3.35 × 3.25 m
  "kv-1-heavy-tank-1-35-scale-easy-assembly": { size: "19.3 × 9.5 × 7.7 cm", axes: "L × W × H", scale: "1:35", basis: "scale" }, // 6.75 × 3.32 × 2.71 m
  "leopard-2-av-prototype-main-battle-tank-1-35-scale": { size: "28.5 × 10.6 × 8 cm", axes: "L (gun forward) × W × H", scale: "1:35", basis: "scale" }, // 9.97 × 3.7 × 2.8 m
  "ztq-15-light-tank-with-movable-wheel-1-35-china": { size: "26.3 × 9.4 × 7.1 cm", axes: "L (gun forward) × W × H", scale: "1:35", basis: "scale" }, // 9.2 × 3.3 × 2.5 m
  "t26e4-super-pershing-united-states-army-1-35-scale": { size: "18.1 × 10 × 7.9 cm", axes: "hull L × W × H", scale: "1:35", basis: "scale" }, // 6.34 × 3.51 × 2.78 m
  "panzer-iv-ausf-f1-heavy-armour-variant-1-35-scale": { size: "16.9 × 8.2 × 7.7 cm", axes: "L × W × H", scale: "1:35", basis: "scale" }, // 5.92 × 2.88 × 2.68 m
  "m24-chaffee-light-tank-united-states-1-35-scale": { size: "15.9 × 8.6 × 7.9 cm", axes: "L (gun forward) × W × H", scale: "1:35", basis: "scale" }, // 5.56 × 3 × 2.77 m
  "kv-2-2-2-meme-triple-152-mm-gun-1-35-scale": { size: "19.1 × 9.6 cm", axes: "hull L × W", scale: "1:35", basis: "scale" }, // 6.67 × 3.35 m
  "ztq-15-light-tank-cage-armor-1-35-scale-china": { size: "26.3 × 9.4 cm", axes: "L (gun forward) × W", scale: "1:35", basis: "scale" }, // 9.2 × 3.3 m
  "t-34-tank-magnetic-modular-platform-1-35-scale-t34": { size: "23.3 × 8.6 × 7.4 cm", axes: "L (gun forward) × W × H, as T-34-85", scale: "1:35", basis: "scale" }, // 8.15 × 3 × 2.6 m
  "french-leclerc-tank-movable-gun-barrel-1-35-scale": { size: "28.2 × 10.3 × 7.2 cm", axes: "L (gun forward) × W × H", scale: "1:35", basis: "scale" }, // 9.87 × 3.6 × 2.53 m
  "mark-iv-male-heavy-tank-wwi-britain-1-35-scale": { size: "23 × 11.8 × 7.1 cm", axes: "L × W × H", scale: "1:35", basis: "scale" }, // 8.05 × 4.12 × 2.49 m
  "m26-pershing-tank-united-states-army-1-35-scale": { size: "24.7 × 10 × 7.9 cm", axes: "L (gun forward) × W × H", scale: "1:35", basis: "scale" }, // 8.65 × 3.51 × 2.78 m
  "abrams-x-us-4th-gen-main-battle-tank-1-35-scale": { size: "22.7 × 10.5 cm", axes: "hull L × W", scale: "1:35", basis: "scale" }, // 7.93 × 3.66 m
  "m4a3e8-sherman-fury-medium-tank-usa-1-35-scale": { size: "21.5 × 8.6 × 8.5 cm", axes: "L (gun forward) × W × H", scale: "1:35", basis: "scale" }, // 7.54 × 3 × 2.97 m
  "panther-medium-tank-pz-kpfw-v-ausf-g-1-35-scale": { size: "24.7 × 9.3 × 8.5 cm", axes: "L (gun forward) × W × H", scale: "1:35", basis: "scale" }, // 8.66 × 3.27 × 2.99 m
  "panther-kf51-german-4th-gen-main-battle-tank-1-35": { size: "31.4 × 10.9 × 9.1 cm", axes: "L (gun forward) × W × H", scale: "1:35", basis: "scale" }, // 11 × 3.8 × 3.2 m
  "leopard-2-a7-main-battle-tank-movable-cannon-1-35": { size: "31.3 × 10.7 × 8.7 cm", axes: "L (gun forward) × W × H to turret roof", scale: "1:35", basis: "scale" }, // 10.97 × 3.75 × 3.03 m
  "panzer-iv-tank-ausf-g-1-35-scale-pz-kpfw-iv": { size: "16.9 × 8.2 × 7.7 cm", axes: "hull L × W × H", scale: "1:35", basis: "scale" }, // 5.92 × 2.88 × 2.68 m
  "panzer-iv-tank-ausf-h-with-side-skirts-1-35-scale": { size: "20.1 × 7.7 cm", axes: "L (gun forward) × H", scale: "1:35", basis: "scale" }, // 7.02 × 2.68 m
  "panzer-viii-maus-super-heavy-tank-1-35-scale": { size: "30.5 × 10.6 × 10.4 cm", axes: "L (gun forward) × W × H", scale: "1:35", basis: "scale" }, // 10.69 × 3.71 × 3.63 m
  "tiger-i-ausf-e-heavy-tank-remastered-1-35-scale": { size: "24.1 × 10.2 × 8.6 cm", axes: "L (gun forward) × W × H", scale: "1:35", basis: "scale" }, // 8.45 × 3.56 × 3 m
  "tiger-i-heavy-tank-1-35-easy-to-print-and-assemble": { size: "24.1 × 10.2 × 8.6 cm", axes: "L (gun forward) × W × H", scale: "1:35", basis: "scale" }, // 8.45 × 3.56 × 3 m
};
