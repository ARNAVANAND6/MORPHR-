/**
 * Card kits from the MakerWorld "sell" collection, sold as printed kits at ₹4 per gram of filament.
 *
 * LICENCE WARNING: as of Dec 2026 none of these models' MakerWorld licences allows selling prints
 * (Standard Digital File, MakerWorld Exclusive, Community Use and CC BY-NC-SA all forbid it).
 * Get a commercial licence or written permission from each designer before selling on the live site.
 *
 * Each kit is turned into a store Product by kitProduct(), so cart pricing, Razorpay and Shiprocket
 * all run through the same server-side code as the rest of the catalog. Cart slugs are "kit-<slug>".
 * Filament grams are MakerWorld's estimate for the designer's default print profile.
 */
import type { Product } from "./products";

export type KitGroup = "Aircraft" | "Military" | "Cars & Trucks" | "Sci-fi & Fun";

export interface Kit {
  slug: string;
  name: string;
  designer: string;
  group: KitGroup;
  description: string;
  printTimeHours: number;
  filamentGrams: number;
  colours: number;
  license: string;
  /** Designer's cover photo, hosted by MakerWorld */
  image: string;
  /** The model's MakerWorld page (free download) */
  url: string;
}

export const kits: Kit[] = [
  {
    "slug": "mig-29-fulcrum-plane-kit-card",
    "name": "MIG-29 FULCRUM plane kit card",
    "designer": "PB94",
    "group": "Aircraft",
    "description": "The MiG-29 was one of the first fighter jets capable of performing the famous Cobra Maneuver. Built to operate from unprepared airfields, its rugged landing gear and intake covers let it take off from grass or dirt runways. Cut the parts out with pliers, nail scissors or a hobby knife; assembly is easy and self-explanatory.",
    "printTimeHours": 9.4,
    "filamentGrams": 127,
    "colours": 4,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/US8220ea95a4f607/design/2025-02-01_03561eab3877f.jpg",
    "url": "https://makerworld.com/en/models/1060922-mig-29-fulcrum-plane-kit-card"
  },
  {
    "slug": "p51d-mustang-plane-kit-card",
    "name": "P51D Mustang Plane Kit Card",
    "designer": "PB94",
    "group": "Aircraft",
    "description": "With its signature bubble canopy and unmistakable silhouette, the Mustang is one of the most legendary fighters of World War II. This version stays true to the classic P-51D proportions and has a spinning propeller option for extra interactivity.",
    "printTimeHours": 7.9,
    "filamentGrams": 119,
    "colours": 4,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/US138c9dc45dad93/design/2025-06-12_3ad15884fd9068.gif",
    "url": "https://makerworld.com/en/models/1511632-p51d-mustang-plane-kit-card"
  },
  {
    "slug": "bm4-tactical-mini-shotgun-kit-card",
    "name": "BM4 Tactical Mini Shotgun Kit Card",
    "designer": "Kaniel.Design",
    "group": "Military",
    "description": "A miniature kit card inspired by one of the most recognisable modern tactical shotgun designs. Designed from scratch to print in PLA with two colours.",
    "printTimeHours": 1.8,
    "filamentGrams": 25,
    "colours": 2,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/USc22a9d976458f2/design/cca4572763048481.png",
    "url": "https://makerworld.com/en/models/3614279-bm4-tactical-mini-shotgun-kit-card"
  },
  {
    "slug": "mini-evo-kit-card",
    "name": "Mini Evo Kit Card",
    "designer": "Kaniel.Design",
    "group": "Military",
    "description": "Inspired by compact submachine gun designs, the Mini EVO captures a distinctive silhouette in a miniature, collectible kit card. Designed from scratch to print in PLA with two colours.",
    "printTimeHours": 5.6,
    "filamentGrams": 75,
    "colours": 2,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/US4df7f160aa7341/design/ba213947392af228.png",
    "url": "https://makerworld.com/en/models/3429107-mini-evo-kit-card"
  },
  {
    "slug": "m2-browning-kit-card",
    "name": "M2 Browning Kit Card",
    "designer": "Kaniel.Design",
    "group": "Military",
    "description": "The iconic M2 Browning heavy machine gun, designed by John Browning and in service since the 1930s, turned into a kit card. Designed from scratch to print in PLA with two colours.",
    "printTimeHours": 10.2,
    "filamentGrams": 188,
    "colours": 2,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/USf192f66c67f2a/design/4d3309cfdc736d41.png",
    "url": "https://makerworld.com/en/models/3587272-m2-browning-kit-card"
  },
  {
    "slug": "b-29-plane-kit-card",
    "name": "B-29 Plane Kit Card",
    "designer": "planes01",
    "group": "Aircraft",
    "description": "A B-29 Superfortress kit card for aviation fans who want to build and display their aircraft. Comes with or without a frame; the engines are colour-coded for easy assembly.",
    "printTimeHours": 6.6,
    "filamentGrams": 133,
    "colours": 4,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/US539503e822fa87/design/2025-07-30_02d3f5d7b2391.jpg",
    "url": "https://makerworld.com/en/models/1653693-b-29-plane-kit-card"
  },
  {
    "slug": "sr-71-plane-kit-card",
    "name": "SR-71 Plane Kit Card",
    "designer": "planes01",
    "group": "Aircraft",
    "description": "An SR-71 Blackbird kit card for aviation fans who want to build and display their aircraft. Available as a small or large kit, with or without a frame.",
    "printTimeHours": 3.2,
    "filamentGrams": 56,
    "colours": 4,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/USc5210d53895b23/design/2024-02-22_67a70a019bbf2.jpg",
    "url": "https://makerworld.com/en/models/199176-sr-71-plane-kit-card"
  },
  {
    "slug": "sherman-m4a1-medium-tank-united-states-army-1-35",
    "name": "Sherman M4A1 Medium Tank United States Army 1/35",
    "designer": "Bavaria_3D Tanks",
    "group": "Military",
    "description": "A detailed 1/35 scale Sherman M4A1 medium tank of the United States Army, with a tank tool accessory set. Tuned for PLA so the parts fit together accurately.",
    "printTimeHours": 13.1,
    "filamentGrams": 219,
    "colours": 5,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/US544a305b0ef7fb/design/b83236d441a84766.jpg",
    "url": "https://makerworld.com/en/models/3233609-sherman-m4a1-medium-tank-united-states-army-1-35"
  },
  {
    "slug": "u-2-dragon-lady-snapkit-masterbuilds",
    "name": "U-2 Dragon Lady SnapKit - MasterBuilds",
    "designer": "PB94",
    "group": "Aircraft",
    "description": "The Lockheed U-2 Dragon Lady, one of the most iconic high-altitude reconnaissance aircraft ever built, as a snap-together kit. Designed during the Cold War, it flies at extreme altitudes above 70,000 ft.",
    "printTimeHours": 11.5,
    "filamentGrams": 362,
    "colours": 3,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/US4e9bbdf723e78f/design/e9b1f7a54f1de50b.png",
    "url": "https://makerworld.com/en/models/2769576-u-2-dragon-lady-snapkit-masterbuilds"
  },
  {
    "slug": "hc-130-uscg-plane-kit-card",
    "name": "HC-130 USCG Plane Kit Card",
    "designer": "planes01",
    "group": "Aircraft",
    "description": "An HC-130J U.S. Coast Guard kit card (USAF C-130J parts included) for aviation fans who want to build and display their aircraft. Comes with or without a frame.",
    "printTimeHours": 11.8,
    "filamentGrams": 195,
    "colours": 4,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/USc3cba95c8bdb3a/design/2025-07-08_ab405b33519a4.jpg",
    "url": "https://makerworld.com/en/models/1593145-hc-130-uscg-plane-kit-card"
  },
  {
    "slug": "stegosaurus-3d-puzzle-kit-card",
    "name": "Stegosaurus 3D Puzzle Kit Card",
    "designer": "Turbospeed",
    "group": "Sci-fi & Fun",
    "description": "A single-colour stegosaurus 3D puzzle split across two cards (A and B) so it also fits the A1 mini. Each piece is about 1.3 mm thick for a snug, glue-free fit.",
    "printTimeHours": 2.4,
    "filamentGrams": 32,
    "colours": 1,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/US39e7ad96f14b00/design/2024-03-12_2d8796f15e5d5.jpeg",
    "url": "https://makerworld.com/en/models/249484-stegosaurus-3d-puzzle-kit-card"
  },
  {
    "slug": "delorean-dmc-12-back-to-the-future-kit-card",
    "name": "DeLorean DMC-12 (Back to the Future) - Kit card",
    "designer": "Kocyns",
    "group": "Cars & Trucks",
    "description": "The time-travelling DeLorean DMC-12 as a 1:40 scale kit card. No glue needed, with improvements for easier assembly, strength and a better look.",
    "printTimeHours": 2.0,
    "filamentGrams": 39,
    "colours": 1,
    "license": "CC BY-NC-SA",
    "image": "https://makerworld.bblmw.com/makerworld/model/USa7ccb9fa3511fc/design/2024-03-23_2f3d784454316.png",
    "url": "https://makerworld.com/en/models/376939-delorean-dmc-12-back-to-the-future-kit-card"
  },
  {
    "slug": "grenade-launcher-kit-card",
    "name": "Grenade Launcher Kit Card",
    "designer": "Kaniel.Design",
    "group": "Military",
    "description": "An iconic grenade launcher silhouette turned into a kit card. Designed from scratch to print in PLA with two colours.",
    "printTimeHours": 8.0,
    "filamentGrams": 105,
    "colours": 2,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/US30f8cd8f15eb6d/design/fcbb3eeaaacb534a.png",
    "url": "https://makerworld.com/en/models/3417766-grenade-launcher-kit-card"
  },
  {
    "slug": "defender-90-kit-card-1-32",
    "name": "Defender 90 Kit Card 1/32",
    "designer": "KunLing",
    "group": "Cars & Trucks",
    "description": "A 1/32 Defender 90 kit card with a working steering mechanism, from a designer who loves functional RC vehicles.",
    "printTimeHours": 4.8,
    "filamentGrams": 103,
    "colours": 4,
    "license": "MakerWorld Exclusive",
    "image": "https://makerworld.bblmw.com/makerworld/model/USfbf9811e342a01/design/fa63911b522cdb54.jpg",
    "url": "https://makerworld.com/en/models/3476437-defender-90-kit-card-1-32"
  },
  {
    "slug": "c-130j-fat-albert-plane-kit-card",
    "name": "C-130J Fat Albert Plane Kit Card",
    "designer": "planes01",
    "group": "Aircraft",
    "description": "The Blue Angels C-130 'Fat Albert' as a six-colour kit card for aviation fans. Comes with or without a frame.",
    "printTimeHours": 14.0,
    "filamentGrams": 242,
    "colours": 6,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/USb8e314d2c1bb33/design/d55de6d6c03082f2.jpg",
    "url": "https://makerworld.com/en/models/2585004-c-130j-fat-albert-plane-kit-card"
  },
  {
    "slug": "transformers-bruticus-set",
    "name": "Transformers - Bruticus Set",
    "designer": "user_3935079253",
    "group": "Sci-fi & Fun",
    "description": "A combiner set inspired by the Transformers Bruticus team. Some parts need glue to assemble.",
    "printTimeHours": 10.0,
    "filamentGrams": 111,
    "colours": 1,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/DSM00000003144292/design/882d8b1d444d9e9d.png",
    "url": "https://makerworld.com/en/models/3144292-transformers-bruticus-set"
  },
  {
    "slug": "mass-effect-1-m35-mako",
    "name": "Mass Effect 1 M35 MAKO",
    "designer": "prelog.jure",
    "group": "Sci-fi & Fun",
    "description": "A large recreation of the M35 MAKO from Mass Effect 1, split into many parts sorted by segment and colour. Most parts friction-fit together.",
    "printTimeHours": 49.6,
    "filamentGrams": 904,
    "colours": 6,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/USc8c830a7e23317/design/2025-09-04_65562343f6e5b.jpg",
    "url": "https://makerworld.com/en/models/1764079-mass-effect-1-m35-mako"
  },
  {
    "slug": "heavy-transport-series-2-3-tube-transport-kitcard",
    "name": "Heavy Transport SERIES 2/3 Tube Transport KITCARD",
    "designer": "TobiDeve",
    "group": "Cars & Trucks",
    "description": "The second entry in the Heavy Transport kit card series: a modular tube transporter built to haul oversized cylindrical loads like tanks, turbines or pipelines.",
    "printTimeHours": 12.4,
    "filamentGrams": 210,
    "colours": 5,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/US627f9bd7a56151/design/2025-05-27_35b19a7670b89.png",
    "url": "https://makerworld.com/en/models/1458994-heavy-transport-series-2-3-tube-transport-kitcard"
  },
  {
    "slug": "288-gto-inspired-1-32-kit-card",
    "name": "288 GTO inspired 1/32 kit card",
    "designer": "OxS49",
    "group": "Cars & Trucks",
    "description": "A 1/32 scale tribute to the legendary 288 GTO. No glue, with spinning wheels.",
    "printTimeHours": 9.8,
    "filamentGrams": 166,
    "colours": 4,
    "license": "MakerWorld Exclusive",
    "image": "https://makerworld.bblmw.com/makerworld/model/US99bf8336038d1/design/d7b5d63cd10da4c6.png",
    "url": "https://makerworld.com/en/models/2967278-288-gto-inspired-1-32-kit-card"
  },
  {
    "slug": "v-22-tiltrotor-kit-card",
    "name": "V-22 Tiltrotor Kit Card",
    "designer": "planes01",
    "group": "Aircraft",
    "description": "A V-22 Osprey tiltrotor kit card for aviation fans who want to build and display their aircraft. Comes with or without a frame.",
    "printTimeHours": 6.2,
    "filamentGrams": 147,
    "colours": 3,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/US2cfe084f1430a1/design/2025-05-21_bd46458ea3a9e8.gif",
    "url": "https://makerworld.com/en/models/1439243-v-22-tiltrotor-kit-card"
  },
  {
    "slug": "heavy-transport-series-1-3-lowbed-truck-kit-card",
    "name": "Heavy Transport SERIES 1/3 Lowbed Truck KIT CARD",
    "designer": "TobiDeve",
    "group": "Cars & Trucks",
    "description": "The first entry in the Heavy Transport kit card series: a stylised lowbed truck built for hauling oversized machines, vehicles and construction equipment.",
    "printTimeHours": 8.7,
    "filamentGrams": 139,
    "colours": 4,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/USfa736e0bebdfe6/design/2025-05-27_990bf507adaf88.png",
    "url": "https://makerworld.com/en/models/1458957-heavy-transport-series-1-3-lowbed-truck-kit-card"
  },
  {
    "slug": "beta-montecarlo-group-5-inspired-kitcard-1-32",
    "name": "Beta Montecarlo Group 5 Inspired kitcard 1/32",
    "designer": "OxS49",
    "group": "Cars & Trucks",
    "description": "A 1/32 kit card inspired by the Beta Montecarlo Turbo Group 5 race car, made as a yearly Le Mans tribute.",
    "printTimeHours": 7.8,
    "filamentGrams": 142,
    "colours": 4,
    "license": "MakerWorld Exclusive",
    "image": "https://makerworld.bblmw.com/makerworld/model/US3d187bc434f4df/design/32f770a63e321a81.png",
    "url": "https://makerworld.com/en/models/2918433-beta-montecarlo-group-5-inspired-kitcard-1-32"
  },
  {
    "slug": "ch-47-chinook-helicopter-kit-card",
    "name": "CH-47 Chinook Helicopter Kit Card",
    "designer": "planes01",
    "group": "Aircraft",
    "description": "A CH-47 Chinook twin-rotor helicopter kit card for aviation fans. Comes with or without a frame.",
    "printTimeHours": 8.0,
    "filamentGrams": 190,
    "colours": 3,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/US7806938dd95ed0/design/2420657f1f23f079.jpg",
    "url": "https://makerworld.com/en/models/2544543-ch-47-chinook-helicopter-kit-card"
  },
  {
    "slug": "037-rally-inspired-kit-card-1-32",
    "name": "037 Rally inspired kit card 1/32",
    "designer": "OxS49",
    "group": "Cars & Trucks",
    "description": "A 1/32 homage to the legendary 037 in rally trim. No glue or hardware, with spinning wheels and working suspension.",
    "printTimeHours": 12.6,
    "filamentGrams": 227,
    "colours": 4,
    "license": "MakerWorld Exclusive",
    "image": "https://makerworld.bblmw.com/makerworld/model/US83daf92da0af65/design/dd317b6ba4f03efa.png",
    "url": "https://makerworld.com/en/models/2763973-037-rally-inspired-kit-card-1-32"
  },
  {
    "slug": "volvo-fh-16-750-truck-kit-card",
    "name": "Volvo FH 16 750 truck kit card",
    "designer": "Bartee",
    "group": "Cars & Trucks",
    "description": "A 1/35 scale Volvo FH16 750 8x4 tractor unit. Best printed in PLA; assembly needs a sharp knife and glue.",
    "printTimeHours": 17.4,
    "filamentGrams": 272,
    "colours": 4,
    "license": "Standard Community Use",
    "image": "https://makerworld.bblmw.com/makerworld/model/US333bfc1ffbd74e/design/ef815a15931a93bc.jpg",
    "url": "https://makerworld.com/en/models/3373494-volvo-fh-16-750-truck-kit-card"
  },
  {
    "slug": "sherman-m4a4-kitcard",
    "name": "Sherman M4A4 - Kitcard",
    "designer": "wurscht werner",
    "group": "Military",
    "description": "A 1:64 print-in-place Sherman M4A4 kit card. Snip the parts free with flush cutters, then assemble. Contains small parts.",
    "printTimeHours": 4.3,
    "filamentGrams": 52,
    "colours": 2,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/US619a81edbdffbd/design/2025-08-24_7212fbc492649.png",
    "url": "https://makerworld.com/en/models/1730138-sherman-m4a4-kitcard"
  },
  {
    "slug": "halo-warthog-kit-card",
    "name": "Halo Warthog Kit Card",
    "designer": "Galactic Armory",
    "group": "Sci-fi & Fun",
    "description": "A 1:24 scale Halo Warthog with working suspension and a rotating chaingun turret, in full colour.",
    "printTimeHours": 46.5,
    "filamentGrams": 878,
    "colours": 4,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/USf4c33b35c0034e/design/8770de15030729d9.jpg",
    "url": "https://makerworld.com/en/models/3519191-halo-warthog-kit-card"
  },
  {
    "slug": "m2a1-half-track-kit-card-1-64-scale",
    "name": "M2A1 Half-Track Kit Card 1:64 Scale",
    "designer": "reneeceldesigns",
    "group": "Military",
    "description": "A snap-together 1:64 scale M2A1 half-track kit card in four colours.",
    "printTimeHours": 12.6,
    "filamentGrams": 158,
    "colours": 4,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/USc82b168accfe36/design/2025-05-29_f6804d7f1c659.jpg",
    "url": "https://makerworld.com/en/models/1467384-m2a1-half-track-kit-card-1-64-scale"
  },
  {
    "slug": "x-wing-kit-card",
    "name": "X-Wing Kit Card",
    "designer": "Galactic Armory",
    "group": "Sci-fi & Fun",
    "description": "A desk-sized 1:60 scale X-Wing kit card in full colour, with wings that open and close.",
    "printTimeHours": 17.4,
    "filamentGrams": 295,
    "colours": 3,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/US7e691af03593cd/design/2025-08-15_d0b4c8cd4e4d98.png",
    "url": "https://makerworld.com/en/models/1702633-x-wing-kit-card"
  },
  {
    "slug": "037-inspired-kit-card-1-32-scale",
    "name": "037 Inspired Kit Card 1/32 scale",
    "designer": "OxS49",
    "group": "Cars & Trucks",
    "description": "A 1/32 kit card homage to the legendary 037 Stradale rally machine. No glue, with spinning wheels.",
    "printTimeHours": 11.0,
    "filamentGrams": 166,
    "colours": 4,
    "license": "MakerWorld Exclusive",
    "image": "https://makerworld.bblmw.com/makerworld/model/US18bbcf20612bb6/design/ca2232cd83a78a79.png",
    "url": "https://makerworld.com/en/models/2512443-037-inspired-kit-card-1-32-scale"
  },
  {
    "slug": "oshkosh-mtvr-6x6-kit-card-1-35",
    "name": "Oshkosh MTVR 6x6 kit card 1/35",
    "designer": "Bartee",
    "group": "Military",
    "description": "A 1/35 scale Oshkosh MTVR 6x6 truck. Assembly takes patience and basic tools: a sharp knife, a file and glue.",
    "printTimeHours": 14.0,
    "filamentGrams": 192,
    "colours": 2,
    "license": "Standard Community Use",
    "image": "https://makerworld.bblmw.com/makerworld/model/US4fede6a22a9c48/design/26c06002fa026a34.jpg",
    "url": "https://makerworld.com/en/models/3153171-oshkosh-mtvr-6x6-kit-card-1-35"
  },
  {
    "slug": "army-truck-kit-card",
    "name": "Army Truck Kit Card",
    "designer": "agepbiz",
    "group": "Military",
    "description": "A 1:64 print-in-place army truck kit card with a canvas roof. Snip the parts free with flush cutters and assemble. Single-colour and multicolour versions.",
    "printTimeHours": 11.4,
    "filamentGrams": 146,
    "colours": 3,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/US869b724b8fcdd8/design/2025-03-14_487305920178e.jpg",
    "url": "https://makerworld.com/en/models/1209795-army-truck-kit-card"
  },
  {
    "slug": "hot-rod-kit-card-no-ams",
    "name": "Hot Rod Kit Card (No AMS)",
    "designer": "10xspace.lab",
    "group": "Cars & Trucks",
    "description": "A hot rod that prints flat and assembles into a mini car for your desk. No glue, no tools and no AMS needed.",
    "printTimeHours": 5.7,
    "filamentGrams": 86,
    "colours": 1,
    "license": "MakerWorld Exclusive",
    "image": "https://makerworld.bblmw.com/makerworld/model/USb9fc7722103358/design/d7ef8268b5298ea3.jpg",
    "url": "https://makerworld.com/en/models/2306664-hot-rod-kit-card-no-ams"
  },
  {
    "slug": "b-17-flying-fortress-plane-kit-card",
    "name": "B-17 Flying Fortress Plane Kit Card",
    "designer": "NoelHB",
    "group": "Aircraft",
    "description": "Step back into the skies of WWII with the legendary four-engine B-17 Flying Fortress, a symbol of Allied air power, as a kit card.",
    "printTimeHours": 7.8,
    "filamentGrams": 143,
    "colours": 4,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/USd5149ebd2cd105/design/2025-07-24_5645aa8dc3ab48.jpg",
    "url": "https://makerworld.com/en/models/1634582-b-17-flying-fortress-plane-kit-card"
  },
  {
    "slug": "f-14-tomcat-plane-kit-card",
    "name": "F-14 TOMCAT Plane Kit Card",
    "designer": "PB94",
    "group": "Aircraft",
    "description": "The legendary variable-sweep-wing F-14 Tomcat in the Jolly Rogers skull-and-crossbones livery, as a kit card.",
    "printTimeHours": 9.8,
    "filamentGrams": 154,
    "colours": 4,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/USeb5f999aed48a4/design/2025-02-27_d5938aa4f9edb.gif",
    "url": "https://makerworld.com/en/models/1156265-f-14-tomcat-plane-kit-card"
  },
  {
    "slug": "su-57-felon-plane-kit-card",
    "name": "Su-57 Felon Plane Kit Card",
    "designer": "PB94",
    "group": "Aircraft",
    "description": "A kit card of the Sukhoi Su-57 Felon fifth-generation fighter jet. Cut the parts out with pliers, nail scissors or a hobby knife; they fit together tightly.",
    "printTimeHours": 5.8,
    "filamentGrams": 95,
    "colours": 4,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/USdc97e4d6e4ebb/design/2025-01-01_07606bfe5b9cf.jpg",
    "url": "https://makerworld.com/en/models/936796-su-57-felon-plane-kit-card"
  },
  {
    "slug": "3d-printable-turbojet-engine",
    "name": "3D Printable Turbojet Engine",
    "designer": "Linus3d",
    "group": "Aircraft",
    "description": "A working-model turbojet with an afterburner and variable exhaust nozzle, built as a companion to the popular 3D printable jet engine. Adds an extra compressor stage.",
    "printTimeHours": 28.6,
    "filamentGrams": 776,
    "colours": 3,
    "license": "CC BY-NC-SA",
    "image": "https://makerworld.bblmw.com/makerworld/model/USc500696b8ac495/design/2024-05-27_41baa11125fad.png",
    "url": "https://makerworld.com/en/models/477475-3d-printable-turbojet-engine"
  },
  {
    "slug": "supermarine-spitfire-plane-kit-card",
    "name": "Supermarine Spitfire Plane Kit Card",
    "designer": "NoelHB",
    "group": "Aircraft",
    "description": "The legendary Supermarine Spitfire, one of the most iconic fighters of WWII with its elegant elliptical wings, as a kit card.",
    "printTimeHours": 7.7,
    "filamentGrams": 118,
    "colours": 7,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/US20bc7ed5fcdddf/design/2025-08-03_8580ac095ed5b8.jpg",
    "url": "https://makerworld.com/en/models/1667243-supermarine-spitfire-plane-kit-card"
  },
  {
    "slug": "normandy-sr2-kit-card",
    "name": "Normandy SR2 Kit Card",
    "designer": "Galactic Armory",
    "group": "Sci-fi & Fun",
    "description": "Build your own Normandy SR2 from Mass Effect with this 1:1000 scale snap-fit kit card in full colour.",
    "printTimeHours": 9.0,
    "filamentGrams": 107,
    "colours": 3,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/USab65d08f01f95d/design/586798bfced25c59.jpg",
    "url": "https://makerworld.com/en/models/3563836-normandy-sr2-kit-card"
  },
  {
    "slug": "f40-inspired-kit-card-1-32-scale",
    "name": "F40 Inspired kit card 1/32 scale",
    "designer": "OxS49",
    "group": "Cars & Trucks",
    "description": "A 1/32 scale tribute to one of the most iconic supercars of its era.",
    "printTimeHours": 6.3,
    "filamentGrams": 94,
    "colours": 4,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/US10af943b9b4d8c/design/0706cf3af820b0b6.png",
    "url": "https://makerworld.com/en/models/3195597-f40-inspired-kit-card-1-32-scale"
  },
  {
    "slug": "video-game-kit-card",
    "name": "Video Game Kit Card",
    "designer": "Savy_Maker",
    "group": "Sci-fi & Fun",
    "description": "A working mechanical video game kit card: once assembled, every part can be operated and watched in action, showing how simple mechanisms turn a push into movement.",
    "printTimeHours": 2.4,
    "filamentGrams": 69,
    "colours": 1,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/USa23d92a6173203/design/e6508bd352a9b396.jpg",
    "url": "https://makerworld.com/en/models/3286510-video-game-kit-card"
  },
  {
    "slug": "formula-1-kit-card",
    "name": "Formula 1 Kit Card",
    "designer": "TSmitty3D",
    "group": "Cars & Trucks",
    "description": "Build your own Formula 1 racer with this snap-together kit card. No supports required, and great for beginners and seasoned makers alike.",
    "printTimeHours": 1.4,
    "filamentGrams": 23,
    "colours": 2,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/USb4c691bf68362d/design/2025-05-30_c0d448770873a.jpeg",
    "url": "https://makerworld.com/en/models/1471294-formula-1-kit-card"
  },
  {
    "slug": "dt-sentry-droid-kit-card",
    "name": "DT Sentry Droid Kit Card",
    "designer": "Willi 3D",
    "group": "Sci-fi & Fun",
    "description": "A kit card of a Star Wars DT-series Sentry Droid. A great gift for friends who love the galaxy far, far away.",
    "printTimeHours": 5.0,
    "filamentGrams": 55,
    "colours": 2,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/US537dccb364ce61/design/2024-11-25_9a332602b89b.jpg",
    "url": "https://makerworld.com/en/models/769934-dt-sentry-droid-kit-card-starwars"
  }
];

export const kitGroups: KitGroup[] = ["Aircraft", "Military", "Cars & Trucks", "Sci-fi & Fun"];

export function getKit(slug: string): Kit | undefined {
  return kits.find((k) => k.slug === slug);
}


/** Price per gram of filament (INR). */
export const PRICE_PER_GRAM = 4;

/** Price in INR: filament weight × ₹4/g, then rounded up to the next price ending in 9 (412 → 419). */
export function kitPrice(kit: Kit): number {
  const raw = Math.round(kit.filamentGrams * PRICE_PER_GRAM);
  return Math.ceil((raw + 1) / 10) * 10 - 1;
}

/** Filament weight for display, rounded to the nearest 10 g (minimum 10 g). Price uses the exact grams. */
export function kitDisplayGrams(kit: Kit): number {
  return Math.max(10, Math.round(kit.filamentGrams / 10) * 10);
}

/** Cart/catalog slug for a kit (prefixed so it can never collide with a regular product). */
export const kitCartSlug = (kit: Kit) => `kit-${kit.slug}`;

/** The kit as a store Product, priced and sized on the server for checkout and shipping. */
export function kitProduct(kit: Kit): Product {
  const grams = kit.filamentGrams;
  return {
    slug: kitCartSlug(kit),
    sku: `MK-${String(kits.indexOf(kit) + 1).padStart(3, "0")}`,
    name: kit.name,
    category: "Card Kits",
    description: kit.description,
    price: kitPrice(kit),
    tagline: kit.designer,
    materials: ["PLA"],
    colors: ["As shown"],
    // Flat kit card in a padded mailer; taller box for the bigger multi-plate builds.
    dimensions: { length: 26, breadth: 20, height: Math.min(30, 4 + Math.ceil(grams / 60)) },
    weightKg: Math.round((grams / 1000 + 0.15) * 100) / 100,
    printTimeHours: kit.printTimeHours,
    image: kit.image,
    inStock: true,
  };
}

/** Looks up a kit by its cart slug ("kit-<slug>"). */
export function getKitProduct(cartSlug: string): Product | undefined {
  if (!cartSlug.startsWith("kit-")) return undefined;
  const kit = getKit(cartSlug.slice(4));
  return kit ? kitProduct(kit) : undefined;
}
