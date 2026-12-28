/**
 * Kits from the MakerWorld "sell" collection and the two Bavaria_3D Tanks collections (other military hardware,
 * 1/35 scale tanks), sold as printed kits priced from filament weight and print time.
 *
 * LICENCE WARNING: as of Dec 2026 none of these models' MakerWorld licences allows selling prints
 * (Standard Digital File, MakerWorld Exclusive, Community Use and CC BY-NC-SA all forbid it).
 * Get a commercial licence or written permission from each designer before selling on the live site.
 *
 * Each kit is turned into a store Product by kitProduct(), so cart pricing, Razorpay and Shiprocket
 * all run through the same server-side code as the rest of the catalog. Cart slugs are "kit-<slug>".
 * Filament grams and print time are MakerWorld's figures for the designer's default print profile.
 */
import { retailPrice } from "./print-cost";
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
  },
  {
    "slug": "38-t-hetzer-tank-destroyer-remastered-1-35-scale",
    "name": "38(t) Hetzer Tank Destroyer Remastered 1/35",
    "designer": "Bavaria_3D Tanks",
    "group": "Military",
    "description": "A remastered 1/35 Hetzer, the compact German tank destroyer built on the 38(t) chassis, with working suspension and a movable main gun.",
    "printTimeHours": 9.9,
    "filamentGrams": 145,
    "colours": 3,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/USce732d55177aa9G/design/62f2a66284594137.jpeg",
    "url": "https://makerworld.com/en/models/3837323-38-t-hetzer-tank-destroyer-remastered-1-35-scale"
  },
  {
    "slug": "uss-perry-class-guided-missile-frigate-1-350-scale",
    "name": "USS Perry-class Guided Missile Frigate 1/350",
    "designer": "Bavaria_3D Tanks",
    "group": "Military",
    "description": "A 1/350 Oliver Hazard Perry-class guided missile frigate of the United States Navy. The missile launcher, main gun and CIWS move. Lots of small, delicate parts, so it suits patient builders.",
    "printTimeHours": 10.3,
    "filamentGrams": 188,
    "colours": 4,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/890307552/US377b187c453bbd/i457lkcan3/design/2025-10-08_c0f5061d46c3a.jpeg",
    "url": "https://makerworld.com/en/models/1866607-uss-perry-class-guided-missile-frigate-1-350-scale"
  },
  {
    "slug": "sa-6-air-defence-missile-launcher-vehicle-1-35",
    "name": "SA-6 Air Defence Missile Launcher Vehicle 1/35",
    "designer": "Bavaria_3D Tanks",
    "group": "Military",
    "description": "The tracked launcher of the Soviet 2K12 Kub (SA-6 Gainful) air defence system in 1/35, carrying its three missiles.",
    "printTimeHours": 14.8,
    "filamentGrams": 291,
    "colours": 5,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/US680d1e5266347e/design/2025-12-01_e9c47c94601dc.jpeg",
    "url": "https://makerworld.com/en/models/2032446-sa-6-air-defence-missile-launcher-vehicle-1-35"
  },
  {
    "slug": "su-100-tank-destroyer-t34-modular-kit-1-35-scale",
    "name": "SU-100 Tank Destroyer T-34 Modular Kit 1/35",
    "designer": "Bavaria_3D Tanks",
    "group": "Military",
    "description": "The SU-100 tank destroyer in 1/35, designed to share its running gear with the T-34 Magnetic Modular Platform.",
    "printTimeHours": 12.9,
    "filamentGrams": 259,
    "colours": 3,
    "license": "MakerWorld Exclusive",
    "image": "https://makerworld.bblmw.com/makerworld/model/US4ca0aae3453a37/design/b21872a3f9b2aff9.jpg",
    "url": "https://makerworld.com/en/models/2659621-su-100-tank-destroyer-t34-modular-kit-1-35-scale"
  },
  {
    "slug": "glue-free-assembly-tiger-ii-tank-1-350-scale",
    "name": "Tiger II Tank Glue-Free 1/350",
    "designer": "Bavaria_3D Tanks",
    "group": "Military",
    "description": "A fingertip-sized 1/350 Tiger II that snaps together without glue. A good crew-mate for 1/350 ships.",
    "printTimeHours": 0.5,
    "filamentGrams": 3,
    "colours": 2,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/USf9aebaca09a674/design/00cec0892eadb981.jpeg",
    "url": "https://makerworld.com/en/models/3452849-glue-free-assembly-tiger-ii-tank-1-350-scale"
  },
  {
    "slug": "panhard-ebr-1951-fl-11-armoured-vehicle-1-35",
    "name": "Panhard EBR (1951) FL-11 Armoured Vehicle 1/35",
    "designer": "Bavaria_3D Tanks",
    "group": "Military",
    "description": "The French eight-wheeled Panhard EBR reconnaissance vehicle in 1/35, with the FL-11 turret.",
    "printTimeHours": 9.9,
    "filamentGrams": 158,
    "colours": 3,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/US6319280ff85b3b/design/9b1605ded06c7c98.png",
    "url": "https://makerworld.com/en/models/3558118-panhard-ebr-1951-fl-11-armoured-vehicle-1-35"
  },
  {
    "slug": "flakpanzer-341-coelian-anti-aircraft-tank-1-35",
    "name": "Flakpanzer 341 Coelian Anti-Aircraft Tank 1/35",
    "designer": "Bavaria_3D Tanks",
    "group": "Military",
    "description": "The Coelian, a German anti-aircraft design that put twin guns in an enclosed turret on the Panther chassis, in 1/35.",
    "printTimeHours": 20.1,
    "filamentGrams": 365,
    "colours": 3,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/USf980c2161d0ace/design/0ea94cf247734848.jpeg",
    "url": "https://makerworld.com/en/models/3519773-flakpanzer-341-coelian-anti-aircraft-tank-1-35"
  },
  {
    "slug": "canadian-skink-anti-aircraft-tank-1-35-scale",
    "name": "Canadian Skink Anti-Aircraft Tank 1/35",
    "designer": "Bavaria_3D Tanks",
    "group": "Military",
    "description": "Canada's Skink in 1/35: four 20 mm autocannons in an enclosed turret on the Grizzly chassis, developed in 1943–44 for the First Canadian Army.",
    "printTimeHours": 14.5,
    "filamentGrams": 251,
    "colours": 4,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/USa333cfcd8ef3ae/design/3aaa6aebd2dc29cf.jpeg",
    "url": "https://makerworld.com/en/models/3322163-canadian-skink-anti-aircraft-tank-1-35-scale"
  },
  {
    "slug": "panhard-ebr-1954-armoured-vehicle-1-35-scale",
    "name": "Panhard EBR (1954) Armoured Vehicle 1/35",
    "designer": "Bavaria_3D Tanks",
    "group": "Military",
    "description": "The 1954 version of the French eight-wheeled Panhard EBR in 1/35, with its larger oscillating turret.",
    "printTimeHours": 12.6,
    "filamentGrams": 196,
    "colours": 4,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/USd14aa871f39fd/design/678935e9b3a55082.jpeg",
    "url": "https://makerworld.com/en/models/3269751-panhard-ebr-1954-armoured-vehicle-1-35-scale"
  },
  {
    "slug": "flakpanzer-iv-kugelblitz-anti-aircraft-tank-1-35",
    "name": "Flakpanzer IV Kugelblitz Anti-Aircraft Tank 1/35",
    "designer": "Bavaria_3D Tanks",
    "group": "Military",
    "description": "Kugelblitz means ball lightning. This late-war German anti-aircraft tank carried twin 30 mm autocannons in a ball-shaped turret on the Panzer IV chassis. 1/35 scale.",
    "printTimeHours": 9.9,
    "filamentGrams": 179,
    "colours": 2,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/US3a4adc087329b4/design/de4c93f2f084e82a.jpg",
    "url": "https://makerworld.com/en/models/3199093-flakpanzer-iv-kugelblitz-anti-aircraft-tank-1-35"
  },
  {
    "slug": "jagdtiger-tank-destroyer-with-movable-barrel-1-72",
    "name": "Jagdtiger Tank Destroyer 1/72",
    "designer": "Bavaria_3D Tanks",
    "group": "Military",
    "description": "The Jagdtiger heavy tank destroyer in compact 1/72 scale, with a movable barrel.",
    "printTimeHours": 8.2,
    "filamentGrams": 66,
    "colours": 2,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/USef2c07a3a5a694/design/e01d77c59b7b63e7.jpg",
    "url": "https://makerworld.com/en/models/3136769-jagdtiger-tank-destroyer-with-movable-barrel-1-72"
  },
  {
    "slug": "french-leclerc-tank-movable-gun-barrel-1-72-scale",
    "name": "French Leclerc Tank 1/72",
    "designer": "Bavaria_3D Tanks",
    "group": "Military",
    "description": "France's Leclerc main battle tank in compact 1/72 scale, with a movable gun barrel.",
    "printTimeHours": 7.3,
    "filamentGrams": 66,
    "colours": 2,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/USe85d47813fe6bf/design/7dc7b60644ae5823.jpg",
    "url": "https://makerworld.com/en/models/3050525-french-leclerc-tank-movable-gun-barrel-1-72-scale"
  },
  {
    "slug": "flakmaus-twin-barrel-anti-aircraft-gun-1-35-scale",
    "name": "FlakMaus Twin-Barrel Anti-Aircraft Gun 1/35",
    "designer": "Bavaria_3D Tanks",
    "group": "Military",
    "description": "A twin-barrel anti-aircraft tank on the enormous Maus hull, in 1/35. One of the biggest models in the range.",
    "printTimeHours": 26.3,
    "filamentGrams": 603,
    "colours": 2,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/US808be04ab58b44/design/2788edf9e48d2ff2.jpeg",
    "url": "https://makerworld.com/en/models/3015312-flakmaus-twin-barrel-anti-aircraft-gun-1-35-scale"
  },
  {
    "slug": "flakpanzer-iv-wirbelwind-anti-aircraft-tank-1-35",
    "name": "Flakpanzer IV Wirbelwind Anti-Aircraft Tank 1/35",
    "designer": "Bavaria_3D Tanks",
    "group": "Military",
    "description": "The Wirbelwind (whirlwind) in 1/35: a quad 20 mm anti-aircraft gun in an open, many-sided turret on the Panzer IV chassis.",
    "printTimeHours": 10.7,
    "filamentGrams": 198,
    "colours": 2,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/USa8bec683f5dfa0/design/ce4f3445ef4d64a2.jpg",
    "url": "https://makerworld.com/en/models/2833231-flakpanzer-iv-wirbelwind-anti-aircraft-tank-1-35"
  },
  {
    "slug": "su-152-self-propelled-heavy-howitzer-1-35-scale",
    "name": "SU-152 Self-Propelled Heavy Howitzer 1/35",
    "designer": "Bavaria_3D Tanks",
    "group": "Military",
    "description": "The Soviet SU-152 in 1/35, a 152 mm howitzer in a fixed casemate on the KV chassis.",
    "printTimeHours": 11.0,
    "filamentGrams": 234,
    "colours": 1,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/US1708bd9ad201e5/design/2025-11-13_e8e36790dd42e.jpg",
    "url": "https://makerworld.com/en/models/1993871-su-152-self-propelled-heavy-howitzer-1-35-scale"
  },
  {
    "slug": "jagdtiger-tank-destroyer-with-movable-barrel-1-35",
    "name": "Jagdtiger Tank Destroyer 1/35",
    "designer": "Bavaria_3D Tanks",
    "group": "Military",
    "description": "The Jagdtiger heavy tank destroyer, based on the Tiger II, in 1/35 with a movable barrel.",
    "printTimeHours": 20.2,
    "filamentGrams": 392,
    "colours": 2,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/US4534bc5d153055/design/2025-09-20_c8c87cc846496.jpeg",
    "url": "https://makerworld.com/en/models/1801469-jagdtiger-tank-destroyer-with-movable-barrel-1-35"
  },
  {
    "slug": "su-100-tank-destroyer-1-35-scale-easy-assembly",
    "name": "SU-100 Tank Destroyer Easy Assembly 1/35",
    "designer": "Bavaria_3D Tanks",
    "group": "Military",
    "description": "The Soviet SU-100 tank destroyer in 1/35, designed for easy assembly.",
    "printTimeHours": 10.2,
    "filamentGrams": 213,
    "colours": 1,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/US4ca24139192c1e/design/2025-09-21_3056efe9e4e0c.jpeg",
    "url": "https://makerworld.com/en/models/1780887-su-100-tank-destroyer-1-35-scale-easy-assembly"
  },
  {
    "slug": "italy-l3-33-cc-1-35-scale-war-thunder",
    "name": "Italian L3/33 CC Tankette 1/35",
    "designer": "Bavaria_3D Tanks",
    "group": "Military",
    "description": "The tiny Italian L3/33 CC tankette in 1/35, armed with an anti-tank rifle.",
    "printTimeHours": 3.3,
    "filamentGrams": 40,
    "colours": 1,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/US3fdb4cb7d42a6d/design/2025-08-23_31fa87d31fa27.jpeg",
    "url": "https://makerworld.com/en/models/1656996-italy-l3-33-cc-1-35-scale-war-thunder"
  },
  {
    "slug": "sturmtiger-assault-gun-1-35-scale-with-movable-bar",
    "name": "Sturmtiger Assault Gun 1/35",
    "designer": "Bavaria_3D Tanks",
    "group": "Military",
    "description": "The Sturmtiger in 1/35: a 380 mm rocket mortar on the Tiger I chassis, with a movable barrel.",
    "printTimeHours": 16.4,
    "filamentGrams": 386,
    "colours": 2,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/USff50883a8a0c6c/design/2025-08-13_a664a5072efd4.jpeg",
    "url": "https://makerworld.com/en/models/1620118-sturmtiger-assault-gun-1-35-scale-with-movable-bar"
  },
  {
    "slug": "jagdpanther-tank-destroyer-1-35-hunting-panther",
    "name": "Jagdpanther Tank Destroyer 1/35",
    "designer": "Bavaria_3D Tanks",
    "group": "Military",
    "description": "The Jagdpanther (hunting panther) tank destroyer in 1/35, built on the Panther chassis.",
    "printTimeHours": 14.8,
    "filamentGrams": 270,
    "colours": 2,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/USa6ea5c9aa8110d/design/2025-08-26_a64e4a970e9eb8.jpeg",
    "url": "https://makerworld.com/en/models/1587434-jagdpanther-tank-destroyer-1-35-hunting-panther"
  },
  {
    "slug": "jagdpanzer-e100-super-heavy-tank-destroyer-1-35",
    "name": "Jagdpanzer E100 Super Heavy Tank Destroyer 1/35",
    "designer": "Bavaria_3D Tanks",
    "group": "Military",
    "description": "A what-if super heavy tank destroyer on the E-100 hull, in 1/35.",
    "printTimeHours": 18.0,
    "filamentGrams": 390,
    "colours": 1,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/USe3c3fd8791095a/design/2025-06-19_2b67522fbb738.png",
    "url": "https://makerworld.com/en/models/1533631-jagdpanzer-e100-super-heavy-tank-destroyer-1-35"
  },
  {
    "slug": "38-t-hetzer-tank-destroyer-1-35-scale-38t",
    "name": "38(t) Hetzer Tank Destroyer 1/35",
    "designer": "Bavaria_3D Tanks",
    "group": "Military",
    "description": "The original 1/35 Hetzer tank destroyer from this designer, in the version with the 10.5 cm StuH 42 gun.",
    "printTimeHours": 6.6,
    "filamentGrams": 144,
    "colours": 1,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/USadb540897f47fb/design/2025-09-20_e32c0c3fab325.jpeg",
    "url": "https://makerworld.com/en/models/1447765-38-t-hetzer-tank-destroyer-1-35-scale-38t"
  },
  {
    "slug": "pz-kpfw-38-k-medium-tank-1-35-scale",
    "name": "Pz.Kpfw. 38(K) Medium Tank 1/35",
    "designer": "Bavaria_3D Tanks",
    "group": "Military",
    "description": "The Pz.Kpfw. 38(K) medium tank in 1/35, with a long gun and a full-size turret on a compact hull.",
    "printTimeHours": 10.9,
    "filamentGrams": 180,
    "colours": 3,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/890307552/USbb9a4f93195d79G/zqcl1id03z/design/d8da49c921425817.jpeg",
    "url": "https://makerworld.com/en/models/3929838-pz-kpfw-38-k-medium-tank-1-35-scale"
  },
  {
    "slug": "leclerc-azur-mbt-united-nations-livery-1-35-scale",
    "name": "Leclerc AZUR United Nations Livery 1/35",
    "designer": "Bavaria_3D Tanks",
    "group": "Military",
    "description": "The urban combat version of the French Leclerc main battle tank in 1/35, in United Nations livery.",
    "printTimeHours": 23.2,
    "filamentGrams": 426,
    "colours": 4,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/USdf33ff317d9351/design/c904a4a5552183d2.png",
    "url": "https://makerworld.com/en/models/3766919-leclerc-azur-mbt-united-nations-livery-1-35-scale"
  },
  {
    "slug": "t34-85-medium-tank-t-34-85-1-35-scale-soviet-union",
    "name": "T-34-85 Medium Tank 1/35",
    "designer": "Bavaria_3D Tanks",
    "group": "Military",
    "description": "The Soviet T-34-85 medium tank in 1/35, in the latest version with movable wheels and an adjustable gun barrel.",
    "printTimeHours": 11.8,
    "filamentGrams": 240,
    "colours": 2,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/890307552/USde21f12acb492/bcgpvjkv8l/design/79bf3fad16979af5.png",
    "url": "https://makerworld.com/en/models/1582797-t34-85-medium-tank-t-34-85-1-35-scale-soviet-union"
  },
  {
    "slug": "challenger-2-british-main-battle-tank-1-35-scale",
    "name": "Challenger 2 British Main Battle Tank 1/35",
    "designer": "Bavaria_3D Tanks",
    "group": "Military",
    "description": "The British Army's Challenger 2 main battle tank in 1/35, printed in four colours.",
    "printTimeHours": 28.4,
    "filamentGrams": 526,
    "colours": 4,
    "license": "Standard Community Use",
    "image": "https://makerworld.bblmw.com/makerworld/model/USe8ef058b1c6177/design/14a8b3fa9d8a367d.jpeg",
    "url": "https://makerworld.com/en/models/3682726-challenger-2-british-main-battle-tank-1-35-scale"
  },
  {
    "slug": "e100-super-heavy-tank-1-35-germany-world-war-ii",
    "name": "E-100 Super Heavy Tank 1/35",
    "designer": "Bavaria_3D Tanks",
    "group": "Military",
    "description": "The E-100, a German super heavy tank that never got past a prototype hull, in 1/35.",
    "printTimeHours": 19.8,
    "filamentGrams": 440,
    "colours": 1,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/US78443d3e9107ca/design/2025-09-20_3e650cd7a56f1.jpeg",
    "url": "https://makerworld.com/en/models/1459311-e100-super-heavy-tank-1-35-germany-world-war-ii"
  },
  {
    "slug": "t34-medium-tank-1-35-t-34-76-soviet-union",
    "name": "T-34-76 Medium Tank 1/35",
    "designer": "Bavaria_3D Tanks",
    "group": "Military",
    "description": "The original 76 mm gun version of the Soviet T-34 medium tank in 1/35.",
    "printTimeHours": 9.5,
    "filamentGrams": 213,
    "colours": 1,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/US8474f1022c82e6/design/2025-07-08_5065bbe031cf2.jpg",
    "url": "https://makerworld.com/en/models/1499274-t34-medium-tank-1-35-t-34-76-soviet-union"
  },
  {
    "slug": "compact-light-tank-t26-1-35-scale",
    "name": "T-26 Light Tank 1/35",
    "designer": "Bavaria_3D Tanks",
    "group": "Military",
    "description": "The Soviet T-26 light tank of the 1930s in 1/35, complete with its turret rail.",
    "printTimeHours": 5.4,
    "filamentGrams": 106,
    "colours": 2,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/USd1e64c92315390/design/2025-09-20_44ae6513e79d08.jpeg",
    "url": "https://makerworld.com/en/models/1552941-compact-light-tank-t26-1-35-scale"
  },
  {
    "slug": "m1a1-abrams-1-35-scale-usa",
    "name": "M1A1 Abrams 1/35",
    "designer": "Bavaria_3D Tanks",
    "group": "Military",
    "description": "The American M1A1 Abrams main battle tank in 1/35.",
    "printTimeHours": 15.9,
    "filamentGrams": 336,
    "colours": 2,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/US83b21c997d6b72/design/2025-09-21_22e7f970456b08.jpeg",
    "url": "https://makerworld.com/en/models/1640522-m1a1-abrams-1-35-scale-usa"
  },
  {
    "slug": "churchill-infantry-tank-british-1-35-scale",
    "name": "Churchill Infantry Tank 1/35",
    "designer": "Bavaria_3D Tanks",
    "group": "Military",
    "description": "Britain's slow and heavily armoured Churchill infantry tank in 1/35.",
    "printTimeHours": 11.0,
    "filamentGrams": 240,
    "colours": 1,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/USfa92ec93061af1/design/2025-08-19_fc7a60d2b89fe.jpeg",
    "url": "https://makerworld.com/en/models/1695145-churchill-infantry-tank-british-1-35-scale"
  },
  {
    "slug": "m3-lee-medium-tank-1-35-scale-usa",
    "name": "M3 Lee Medium Tank 1/35",
    "designer": "Bavaria_3D Tanks",
    "group": "Military",
    "description": "The American M3 Lee medium tank in 1/35, with one gun in the hull and another in the turret.",
    "printTimeHours": 9.9,
    "filamentGrams": 195,
    "colours": 1,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/US8facea8f7a92b8/design/2025-08-19_144899eb2f90e.jpeg",
    "url": "https://makerworld.com/en/models/1712774-m3-lee-medium-tank-1-35-scale-usa"
  },
  {
    "slug": "ztz-99a-main-battle-tank-1-35-scale-china",
    "name": "ZTZ-99A Main Battle Tank 1/35",
    "designer": "Bavaria_3D Tanks",
    "group": "Military",
    "description": "China's ZTZ-99A main battle tank in 1/35.",
    "printTimeHours": 18.2,
    "filamentGrams": 387,
    "colours": 2,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/US7e185b05c9e39f/design/2025-08-26_a3fb16ee62cfd8.jpg",
    "url": "https://makerworld.com/en/models/1735736-ztz-99a-main-battle-tank-1-35-scale-china"
  },
  {
    "slug": "panther-f-medium-tank-pz-kpfw-v-ausf-f-1-35-scale",
    "name": "Panther Ausf. F Medium Tank 1/35",
    "designer": "Bavaria_3D Tanks",
    "group": "Military",
    "description": "The planned final version of the Panther in 1/35, with its narrow Schmalturm turret.",
    "printTimeHours": 16.4,
    "filamentGrams": 297,
    "colours": 2,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/US6986977500eba8/design/2025-09-05_6945f8465be408.jpeg",
    "url": "https://makerworld.com/en/models/1764555-panther-f-medium-tank-pz-kpfw-v-ausf-f-1-35-scale"
  },
  {
    "slug": "tiger-ii-heavy-tank-1-35-scale-tiger-2-king-tiger",
    "name": "Tiger II King Tiger Heavy Tank 1/35",
    "designer": "Bavaria_3D Tanks",
    "group": "Military",
    "description": "The Tiger II, better known as the King Tiger, in 1/35.",
    "printTimeHours": 21.1,
    "filamentGrams": 367,
    "colours": 2,
    "license": "Standard Community Use",
    "image": "https://makerworld.bblmw.com/makerworld/model/890307552/US1ee98b833466f3/diu6k8bpx0/design/2025-09-25_cde4c3c00ebcf.jpeg",
    "url": "https://makerworld.com/en/models/1810728-tiger-ii-heavy-tank-1-35-scale-tiger-2-king-tiger"
  },
  {
    "slug": "tiger-ii-porsche-turret-with-mesh-side-skirts-1-35",
    "name": "Tiger II Porsche Turret with Mesh Side Skirts 1/35",
    "designer": "Bavaria_3D Tanks",
    "group": "Military",
    "description": "The early Tiger II with the rounded Porsche turret in 1/35, fitted with mesh side skirts.",
    "printTimeHours": 21.9,
    "filamentGrams": 410,
    "colours": 2,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/USff472aa549fa06/design/2025-09-28_c18636d372689.jpeg",
    "url": "https://makerworld.com/en/models/1827260-tiger-ii-porsche-turret-with-mesh-side-skirts-1-35"
  },
  {
    "slug": "kv-2-heavy-tank-movable-wheels-cannon-1-35-scale",
    "name": "KV-2 Heavy Tank 1/35",
    "designer": "Bavaria_3D Tanks",
    "group": "Military",
    "description": "The Soviet KV-2 in 1/35, with its towering turret and 152 mm howitzer.",
    "printTimeHours": 11.8,
    "filamentGrams": 284,
    "colours": 1,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/US82cac2f0a4b3cb/design/2025-11-01_58c22d239629e8.jpg",
    "url": "https://makerworld.com/en/models/1948678-kv-2-heavy-tank-movable-wheels-cannon-1-35-scale"
  },
  {
    "slug": "kv-1-heavy-tank-1-35-scale-easy-assembly",
    "name": "KV-1 Heavy Tank 1/35",
    "designer": "Bavaria_3D Tanks",
    "group": "Military",
    "description": "The Soviet KV-1 heavy tank in 1/35, designed for easy assembly.",
    "printTimeHours": 10.4,
    "filamentGrams": 231,
    "colours": 1,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/USe11874b10a81ac/design/2025-11-08_ec50d5d3f94c6.jpg",
    "url": "https://makerworld.com/en/models/1975379-kv-1-heavy-tank-1-35-scale-easy-assembly"
  },
  {
    "slug": "leopard-2-av-prototype-main-battle-tank-1-35-scale",
    "name": "Leopard 2 AV Prototype Main Battle Tank 1/35",
    "designer": "Bavaria_3D Tanks",
    "group": "Military",
    "description": "The Leopard 2 AV in 1/35, the prototype Germany sent to the United States for trials in the 1970s.",
    "printTimeHours": 16.6,
    "filamentGrams": 349,
    "colours": 2,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/US209a173098f7b5/design/2025-12-28_99ac88517a4f58.jpg",
    "url": "https://makerworld.com/en/models/2167962-leopard-2-av-prototype-main-battle-tank-1-35-scale"
  },
  {
    "slug": "ztq-15-light-tank-with-movable-wheel-1-35-china",
    "name": "ZTQ-15 Light Tank 1/35",
    "designer": "Bavaria_3D Tanks",
    "group": "Military",
    "description": "China's ZTQ-15 light tank in 1/35, with movable wheels.",
    "printTimeHours": 15.8,
    "filamentGrams": 331,
    "colours": 2,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/US204d414a216fbc/design/a9a3981494923c2e.jpg",
    "url": "https://makerworld.com/en/models/2211569-ztq-15-light-tank-with-movable-wheel-1-35-china"
  },
  {
    "slug": "t26e4-super-pershing-united-states-army-1-35-scale",
    "name": "T26E4 Super Pershing 1/35",
    "designer": "Bavaria_3D Tanks",
    "group": "Military",
    "description": "The T26E4 Super Pershing of the United States Army in 1/35, a Pershing with a much longer 90 mm gun.",
    "printTimeHours": 15.5,
    "filamentGrams": 304,
    "colours": 3,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/USe80e6d6a25668d/design/32cf80c7313590b7.jpg",
    "url": "https://makerworld.com/en/models/2439963-t26e4-super-pershing-united-states-army-1-35-scale"
  },
  {
    "slug": "panzer-iv-ausf-f1-heavy-armour-variant-1-35-scale",
    "name": "Panzer IV Ausf. F1 Heavy Armour Variant 1/35",
    "designer": "Bavaria_3D Tanks",
    "group": "Military",
    "description": "The short-barrelled Panzer IV Ausf. F1 in 1/35, in its extra-armour version.",
    "printTimeHours": 10.4,
    "filamentGrams": 177,
    "colours": 2,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/890307552/US2d8253fdb20560/izb2wxabf7/design/f46c535c8f59ced4.jpg",
    "url": "https://makerworld.com/en/models/2979261-panzer-iv-ausf-f1-heavy-armour-variant-1-35-scale"
  },
  {
    "slug": "m24-chaffee-light-tank-united-states-1-35-scale",
    "name": "M24 Chaffee Light Tank 1/35",
    "designer": "Bavaria_3D Tanks",
    "group": "Military",
    "description": "The American M24 Chaffee light tank in 1/35.",
    "printTimeHours": 11.9,
    "filamentGrams": 193,
    "colours": 3,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/US9b476aae4ebd19/design/618d24e9a040bbf5.jpg",
    "url": "https://makerworld.com/en/models/3096161-m24-chaffee-light-tank-united-states-1-35-scale"
  },
  {
    "slug": "kv-2-2-2-meme-triple-152-mm-gun-1-35-scale",
    "name": "KV-2-2-2 Triple-Gun Meme Tank 1/35",
    "designer": "Bavaria_3D Tanks",
    "group": "Military",
    "description": "Three KV-2 turrets' worth of 152 mm guns stacked on one hull. It never existed, and that's the joke. 1/35 scale.",
    "printTimeHours": 16.1,
    "filamentGrams": 348,
    "colours": 2,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/USc828625b03d9e7/design/3867af73b5631f7b.jpg",
    "url": "https://makerworld.com/en/models/3285795-kv-2-2-2-meme-triple-152-mm-gun-1-35-scale"
  },
  {
    "slug": "ztq-15-light-tank-cage-armor-1-35-scale-china",
    "name": "ZTQ-15 Light Tank with Cage Armour 1/35",
    "designer": "Bavaria_3D Tanks",
    "group": "Military",
    "description": "China's ZTQ-15 light tank in 1/35, fitted with overhead cage armour.",
    "printTimeHours": 16.4,
    "filamentGrams": 343,
    "colours": 3,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/US7d799de975d07a/design/ca47a80f2b052660.jpeg",
    "url": "https://makerworld.com/en/models/3158203-ztq-15-light-tank-cage-armor-1-35-scale-china"
  },
  {
    "slug": "t-34-tank-magnetic-modular-platform-1-35-scale-t34",
    "name": "T-34 Tank Magnetic Modular Platform 1/35",
    "designer": "Bavaria_3D Tanks",
    "group": "Military",
    "description": "A modular 1/35 T-34 with parts for both the T-34-85 and the T-34-76, swapped using magnets. The full build uses 11 M2.5×6 mm screws and 22 small 4×2 mm magnets.",
    "printTimeHours": 14.3,
    "filamentGrams": 304,
    "colours": 2,
    "license": "MakerWorld Exclusive",
    "image": "https://makerworld.bblmw.com/makerworld/model/US5b809e4db1d8e2/design/00f99022b0201259.jpg",
    "url": "https://makerworld.com/en/models/2637402-t-34-tank-magnetic-modular-platform-1-35-scale-t34"
  },
  {
    "slug": "french-leclerc-tank-movable-gun-barrel-1-35-scale",
    "name": "French Leclerc Tank 1/35",
    "designer": "Bavaria_3D Tanks",
    "group": "Military",
    "description": "France's Leclerc main battle tank in 1/35, with a movable gun barrel.",
    "printTimeHours": 19.3,
    "filamentGrams": 387,
    "colours": 2,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/US40e8ca4801bbb6/design/b7428a9adbd98469.jpeg",
    "url": "https://makerworld.com/en/models/2582415-french-leclerc-tank-movable-gun-barrel-1-35-scale"
  },
  {
    "slug": "mark-iv-male-heavy-tank-wwi-britain-1-35-scale",
    "name": "Mark IV Male Heavy Tank WWI 1/35",
    "designer": "Bavaria_3D Tanks",
    "group": "Military",
    "description": "The British Mark IV of the First World War in 1/35, in the Male version with a gun in each side sponson.",
    "printTimeHours": 13.4,
    "filamentGrams": 326,
    "colours": 3,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/890307552/US5bc9c423884bbc/amytev43wi/design/70b8de03c1a0fa2d.jpg",
    "url": "https://makerworld.com/en/models/2399387-mark-iv-male-heavy-tank-wwi-britain-1-35-scale"
  },
  {
    "slug": "m26-pershing-tank-united-states-army-1-35-scale",
    "name": "M26 Pershing Tank 1/35",
    "designer": "Bavaria_3D Tanks",
    "group": "Military",
    "description": "The M26 Pershing of the United States Army in 1/35.",
    "printTimeHours": 13.9,
    "filamentGrams": 275,
    "colours": 3,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/890307552/USc0d464dc681544/i1nou04lli/design/a8e0734412d92d8a.jpg",
    "url": "https://makerworld.com/en/models/2338301-m26-pershing-tank-united-states-army-1-35-scale"
  },
  {
    "slug": "abrams-x-us-4th-gen-main-battle-tank-1-35-scale",
    "name": "Abrams X Main Battle Tank 1/35",
    "designer": "Bavaria_3D Tanks",
    "group": "Military",
    "description": "The Abrams X technology demonstrator in 1/35, with detailed running gear.",
    "printTimeHours": 25.8,
    "filamentGrams": 435,
    "colours": 2,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/US49eb00067cea73/design/2025-10-26_ceb2a59938ca6.jpeg",
    "url": "https://makerworld.com/en/models/1928908-abrams-x-us-4th-gen-main-battle-tank-1-35-scale"
  },
  {
    "slug": "m4a3e8-sherman-fury-medium-tank-usa-1-35-scale",
    "name": "M4A3E8 Sherman Fury Medium Tank 1/35",
    "designer": "Bavaria_3D Tanks",
    "group": "Military",
    "description": "The M4A3E8 'Easy Eight' Sherman in 1/35, the type made famous by the film Fury.",
    "printTimeHours": 15.9,
    "filamentGrams": 269,
    "colours": 3,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/USd521646a2b841f/design/2025-07-20_b0f872a87e4b38.png",
    "url": "https://makerworld.com/en/models/1607303-m4a3e8-sherman-fury-medium-tank-usa-1-35-scale"
  },
  {
    "slug": "panther-medium-tank-pz-kpfw-v-ausf-g-1-35-scale",
    "name": "Panther Ausf. G Medium Tank 1/35",
    "designer": "Bavaria_3D Tanks",
    "group": "Military",
    "description": "The Panther Ausf. G medium tank in 1/35, printed in three colours.",
    "printTimeHours": 20.8,
    "filamentGrams": 368,
    "colours": 3,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/US81ca64357b6afd/design/d428bc496abe1f85.png",
    "url": "https://makerworld.com/en/models/3445436-panther-medium-tank-pz-kpfw-v-ausf-g-1-35-scale"
  },
  {
    "slug": "panther-kf51-german-4th-gen-main-battle-tank-1-35",
    "name": "Panther KF51 Main Battle Tank 1/35",
    "designer": "Bavaria_3D Tanks",
    "group": "Military",
    "description": "The modern German Panther KF51 in 1/35, with a movable main gun, a stowable missile launcher and a rotating machine gun.",
    "printTimeHours": 20.4,
    "filamentGrams": 455,
    "colours": 2,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/USfcc9b23581477d/design/2025-12-19_6e95a98d139c6.jpeg",
    "url": "https://makerworld.com/en/models/2134556-panther-kf51-german-4th-gen-main-battle-tank-1-35"
  },
  {
    "slug": "leopard-2-a7-main-battle-tank-movable-cannon-1-35",
    "name": "Leopard 2 A7 Main Battle Tank 1/35",
    "designer": "Bavaria_3D Tanks",
    "group": "Military",
    "description": "Germany's Leopard 2 A7 main battle tank in 1/35, with a movable cannon and rotating turret.",
    "printTimeHours": 19.7,
    "filamentGrams": 430,
    "colours": 2,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/USa7aa54ab1d011c/design/ffeb7e6a4c1860b4.jpg",
    "url": "https://makerworld.com/en/models/2280071-leopard-2-a7-main-battle-tank-movable-cannon-1-35"
  },
  {
    "slug": "panzer-iv-tank-ausf-g-1-35-scale-pz-kpfw-iv",
    "name": "Panzer IV Ausf. G 1/35",
    "designer": "Bavaria_3D Tanks",
    "group": "Military",
    "description": "The long-barrelled Panzer IV Ausf. G in 1/35.",
    "printTimeHours": 10.2,
    "filamentGrams": 186,
    "colours": 2,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/890307552/USa774995f2434a5/hy0ocvwg3s/design/448fe452a8582cc8.jpg",
    "url": "https://makerworld.com/en/models/2758847-panzer-iv-tank-ausf-g-1-35-scale-pz-kpfw-iv"
  },
  {
    "slug": "panzer-iv-tank-ausf-h-with-side-skirts-1-35-scale",
    "name": "Panzer IV Ausf. H with Side Skirts 1/35",
    "designer": "Bavaria_3D Tanks",
    "group": "Military",
    "description": "The Panzer IV Ausf. H in 1/35, with armoured side skirts around the hull and turret.",
    "printTimeHours": 11.4,
    "filamentGrams": 211,
    "colours": 2,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/US2be4a28abb6838/design/49f0cb034e9a4669.jpg",
    "url": "https://makerworld.com/en/models/2789649-panzer-iv-tank-ausf-h-with-side-skirts-1-35-scale"
  },
  {
    "slug": "panzer-viii-maus-super-heavy-tank-1-35-scale",
    "name": "Panzer VIII Maus Super Heavy Tank 1/35",
    "designer": "Bavaria_3D Tanks",
    "group": "Military",
    "description": "The Maus in 1/35, the heaviest fully enclosed tank ever built.",
    "printTimeHours": 28.8,
    "filamentGrams": 589,
    "colours": 2,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/US8ef98cd97a3d41/design/fd21715840f252bb.jpg",
    "url": "https://makerworld.com/en/models/2951693-panzer-viii-maus-super-heavy-tank-1-35-scale"
  },
  {
    "slug": "tiger-i-ausf-e-heavy-tank-remastered-1-35-scale",
    "name": "Tiger I Ausf. E Heavy Tank Remastered 1/35",
    "designer": "Bavaria_3D Tanks",
    "group": "Military",
    "description": "A remastered Tiger I in 1/35, with rolling wheels, a movable gun barrel and high-detail tracks.",
    "printTimeHours": 18.4,
    "filamentGrams": 358,
    "colours": 2,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/890307552/US1ca1e6cbe5f3a1/t4bcf5ur2n/design/51cb6cc29d35ed8d.jpeg",
    "url": "https://makerworld.com/en/models/2552347-tiger-i-ausf-e-heavy-tank-remastered-1-35-scale"
  },
  {
    "slug": "tiger-i-heavy-tank-1-35-easy-to-print-and-assemble",
    "name": "Tiger I Heavy Tank Easy Assembly 1/35",
    "designer": "Bavaria_3D Tanks",
    "group": "Military",
    "description": "The Tiger I heavy tank in 1/35, in a simpler version that is easy to assemble.",
    "printTimeHours": 17.6,
    "filamentGrams": 350,
    "colours": 2,
    "license": "Standard Digital File",
    "image": "https://makerworld.bblmw.com/makerworld/model/890307552/USe0d9a11d6e9abd/egnmoifq13/design/2025-09-19_4f445ee0d0f41.jpeg",
    "url": "https://makerworld.com/en/models/1512740-tiger-i-heavy-tank-1-35-easy-to-print-and-assemble"
  }
];

export const kitGroups: KitGroup[] = ["Aircraft", "Military", "Cars & Trucks", "Sci-fi & Fun"];

export function getKit(slug: string): Kit | undefined {
  return kits.find((k) => k.slug === slug);
}


/** Price in INR, from the kit's filament weight and print time. See src/lib/print-cost.ts for the rates. */
export function kitPrice(kit: Kit): number {
  return retailPrice(kit.filamentGrams, kit.printTimeHours);
}

/** Filament weight for display, rounded to the nearest 10 g (exact below 10 g). Price uses the exact grams. */
export function kitDisplayGrams(kit: Kit): number {
  if (kit.filamentGrams < 10) return kit.filamentGrams;
  return Math.round(kit.filamentGrams / 10) * 10;
}

/** Cart/catalog slug for a kit (prefixed so it can never collide with a regular product). */
export const kitCartSlug = (kit: Kit) => `kit-${kit.slug}`;

/** SKU number of the discontinued turbojet engine kit. Never reused, so the kits after it keep their SKUs. */
const RETIRED_SKU = 37;

/** Stable SKU from the kit's position in the list. Add new kits at the end. */
function kitSku(kit: Kit): string {
  const n = kits.indexOf(kit) + 1;
  return `MK-${String(n < RETIRED_SKU ? n : n + 1).padStart(3, "0")}`;
}

/** The kit as a store Product, priced and sized on the server for checkout and shipping. */
export function kitProduct(kit: Kit): Product {
  const grams = kit.filamentGrams;
  return {
    slug: kitCartSlug(kit),
    sku: kitSku(kit),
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
