/**
 * Extra photos for each card kit's gallery, keyed by kit slug and shown after the kit's cover photo (`Kit.image`).
 *
 * These are the designers' own photos, hosted by MakerWorld. A bare file name sits in the
 * same folder as the cover; anything else is a full URL.
 *
 * LICENCE WARNING: like the models (see kits.ts), the photos belong to the designers. Get their permission before
 * using them to sell prints, or replace them with photos of your own prints: put the files in public/kits/ and
 * list them as "/kits/<file>".
 */
import type { Kit } from "./kits";

const extraPhotos: Record<string, string[]> = {
  "mig-29-fulcrum-plane-kit-card": [
    "2025-02-01_5092a6f8ecdd8.jpg",
    "2025-02-01_579c7649f93ec.jpg",
    "2025-02-01_7ecdf8f20f53c.jpg",
    "2025-02-01_505624aeb1ef1.jpg",
    "2025-02-01_cf6fa9c3e8c59.jpg",
    "2025-02-01_37af430c1a95b.jpg",
    "2025-02-01_da633e454751c.jpg",
  ],
  "p51d-mustang-plane-kit-card": [
    "2025-06-12_dc412fef032618.png",
    "2025-06-12_79ff69e638f97.png",
    "2025-06-12_8c596453cee13.png",
    "2025-06-12_86e9ed648aaba8.png",
    "2025-06-12_b456591494db88.png",
    "2025-06-12_c1bf8056e3ea58.png",
    "2025-06-12_511957606bd938.png",
  ],
  "bm4-tactical-mini-shotgun-kit-card": [
    "10665a25635e7c85.jpg",
    "48cb84ec9e67fee3.jpg",
    "0fd865975af19a8b.jpg",
    "6b29151976460042.jpg",
  ],
  "mini-evo-kit-card": [
    "d3fdbb0d596b0461.jpg",
    "b23d2b51227ca227.jpg",
    "ce5ec045c2aafc01.jpg",
  ],
  "m2-browning-kit-card": [
    "https://makerworld.bblmw.com/makerworld/model/947265598/USf192f66c67f2a/6scf4g9zin/design/b5e818281599a601.jpg",
    "https://makerworld.bblmw.com/makerworld/model/947265598/USf192f66c67f2a/6scf4g9zin/design/609d06c873770eda.jpg",
    "https://makerworld.bblmw.com/makerworld/model/947265598/USf192f66c67f2a/6scf4g9zin/design/ce0559d4fd38f300.jpg",
  ],
  "b-29-plane-kit-card": [
    "https://makerworld.bblmw.com/makerworld/model/1333957998/US539503e822fa87/c4e6vab875/design/1b7d94d1cf914055.jpg",
    "https://makerworld.bblmw.com/makerworld/model/1333957998/US539503e822fa87/c4e6vab875/design/0b77dcb648b4d881.jpg",
    "https://makerworld.bblmw.com/makerworld/model/1333957998/US539503e822fa87/c4e6vab875/design/bcbba1d4dd8fe066.jpg",
    "https://makerworld.bblmw.com/makerworld/model/1333957998/US539503e822fa87/c4e6vab875/design/2036ac64c1d91901.jpg",
  ],
  "sr-71-plane-kit-card": [
    "https://makerworld.bblmw.com/makerworld/model/1333957998/USc5210d53895b23/bcvy715v3j/design/9c9b477e0ab0e835.jpg",
    "https://makerworld.bblmw.com/makerworld/model/1333957998/USc5210d53895b23/bcvy715v3j/design/ee22230723043203.jpg",
    "https://makerworld.bblmw.com/makerworld/model/1333957998/USc5210d53895b23/bcvy715v3j/design/5fdc3e3943833a4c.jpg",
    "https://makerworld.bblmw.com/makerworld/model/1333957998/USc5210d53895b23/bcvy715v3j/design/50c24ae74a20de12.jpg",
  ],
  "sherman-m4a1-medium-tank-united-states-army-1-35": [
    "4f5b0819572f5f04.jpg",
    "260a36701424e34e.jpg",
    "c8b31f4cf5761556.jpg",
    "f3ffd3440adeef86.jpg",
    "a882758215921874.jpg",
    "d23965149344cc4b.jpg",
    "dbd9609a72ae75c1.jpg",
  ],
  "u-2-dragon-lady-snapkit-masterbuilds": [
    "8b51b0875ad00396.png",
    "6a35cc651a186277.png",
    "56ccc19e794561cb.png",
    "daa81b3f0a6fb4f3.png",
    "e2542462daaa9fb9.png",
    "62b5aee74b5583ad.png",
  ],
  "hc-130-uscg-plane-kit-card": [
    "https://makerworld.bblmw.com/makerworld/model/1333957998/USc3cba95c8bdb3a/3g90ncaae7/design/777b4d70003901db.jpg",
    "https://makerworld.bblmw.com/makerworld/model/1333957998/USc3cba95c8bdb3a/3g90ncaae7/design/a364999f40675680.jpg",
  ],
  "stegosaurus-3d-puzzle-kit-card": [
    "2024-03-12_b113a2d15b779.jpeg",
    "2024-03-12_c325bd6eb1c39.jpeg",
    "2024-03-12_698cae3775114.jpeg",
  ],
  "delorean-dmc-12-back-to-the-future-kit-card": [
    "2024-04-25_667df7b7aaf17.png",
    "2024-03-23_386c7dff4d853.jpg",
    "2024-03-17_778bf3637e422.jpg",
    "2024-03-21_a9fe715f93027.jpeg",
  ],
  "grenade-launcher-kit-card": [
    "a6a118184cebe2e6.jpg",
    "e758bde8de814ba1.jpg",
    "a9c709264d7e8b84.jpg",
  ],
  "defender-90-kit-card-1-32": [
    "7814baafb2e0c708.jpg",
    "574aa5a53e4589b8.jpg",
    "cf5d3eb3a7118d73.jpg",
    "210af4446081965e.jpg",
    "a17ebab08fe5bd35.jpg",
    "92d7f2ed9ae607ae.jpg",
    "eca616090fc782d5.jpg",
  ],
  "c-130j-fat-albert-plane-kit-card": [
    "https://makerworld.bblmw.com/makerworld/model/1333957998/USb8e314d2c1bb33/d234e3ldcr/design/584c21a66c20c9df.jpg",
    "https://makerworld.bblmw.com/makerworld/model/1333957998/USb8e314d2c1bb33/d234e3ldcr/design/7040259b0542f603.jpg",
    "https://makerworld.bblmw.com/makerworld/model/1333957998/USb8e314d2c1bb33/d234e3ldcr/design/7b790b8a45fddc71.jpg",
    "https://makerworld.bblmw.com/makerworld/model/1333957998/USb8e314d2c1bb33/d234e3ldcr/design/708fb49cdc7af532.jpg",
    "https://makerworld.bblmw.com/makerworld/model/1333957998/USb8e314d2c1bb33/d234e3ldcr/design/e87bc2080dc3073d.jpg",
    "https://makerworld.bblmw.com/makerworld/model/1333957998/USb8e314d2c1bb33/d234e3ldcr/design/e9848fd1046d081b.jpg",
  ],
  "transformers-bruticus-set": [
    "f959d8bd499c274f.jpg",
  ],
  "mass-effect-1-m35-mako": [
    "2025-09-04_dfaaba7060c4f.jpg",
  ],
  "heavy-transport-series-2-3-tube-transport-kitcard": [
    "2025-05-27_d0b45c7e6837a8.png",
    "2025-05-27_d66433b9c3813.png",
    "2025-05-27_9734d723c9777.png",
  ],
  "288-gto-inspired-1-32-kit-card": [
    "c310df2a44d81faa.jpg",
    "bf2e8a7faa857c9f.jpg",
    "75e9e7b97ed6473f.jpg",
    "57d030211c53ad00.jpg",
    "c62564342026ba66.jpg",
    "ca1c76edc3a6c0e2.jpg",
    "e3638ec0cf32dbe3.jpg",
  ],
  "v-22-tiltrotor-kit-card": [
    "https://makerworld.bblmw.com/makerworld/model/1333957998/US2cfe084f1430a1/7naci4ehfy/design/b2d0290d49573112.jpg",
    "https://makerworld.bblmw.com/makerworld/model/1333957998/US2cfe084f1430a1/7naci4ehfy/design/accbd5ee14f1b7be.jpg",
    "https://makerworld.bblmw.com/makerworld/model/1333957998/US2cfe084f1430a1/7naci4ehfy/design/c6dd0a2f558c5435.jpg",
  ],
  "heavy-transport-series-1-3-lowbed-truck-kit-card": [
    "2025-05-27_85c7be56e1cc58.png",
    "2025-05-27_d8f864d506f368.png",
    "2025-05-27_8d13eda058331.png",
  ],
  "beta-montecarlo-group-5-inspired-kitcard-1-32": [
    "2449f28b2d88979c.jpg",
    "8bcae7de4f5db876.jpg",
    "516fbdc4bd2bb158.jpg",
    "e0c58774e5d10017.jpg",
    "21374b15f27681cd.jpg",
    "0ae57fab66d0d64d.jpg",
    "97a502dd3b827bda.jpg",
  ],
  "ch-47-chinook-helicopter-kit-card": [
    "https://makerworld.bblmw.com/makerworld/model/1333957998/US7806938dd95ed0/dykgf2bvaq/design/13b065614963ad19.jpg",
    "https://makerworld.bblmw.com/makerworld/model/1333957998/US7806938dd95ed0/dykgf2bvaq/design/4bf2301e0fb01a65.jpg",
    "https://makerworld.bblmw.com/makerworld/model/1333957998/US7806938dd95ed0/dykgf2bvaq/design/655eeee446e62780.jpg",
    "https://makerworld.bblmw.com/makerworld/model/1333957998/US7806938dd95ed0/dykgf2bvaq/design/293bfb3507ce2003.jpg",
  ],
  "037-rally-inspired-kit-card-1-32": [
    "25d1ccbb3a12dc04.jpg",
    "78a7f5674bdffc00.jpg",
    "43f29996a26fcdf2.jpg",
    "9f20efc2819cb571.jpg",
    "95b46fdaf9ca83cb.jpg",
    "fd664568e64cef03.jpg",
    "a49fbc282711b46a.jpg",
  ],
  "volvo-fh-16-750-truck-kit-card": [
    "6755ef485bdb2107.jpg",
    "f5d3a2b2158cf487.jpg",
  ],
  "sherman-m4a4-kitcard": [
    "2025-08-24_da8115b5dca43.png",
  ],
  "halo-warthog-kit-card": [
    "d97a2d9274ba1dcd.jpg",
    "c3f796e7ac00f2cc.jpg",
    "2b7a46193cfdb86e.jpg",
    "4af0045e57b3d12f.jpg",
    "b6b38c8231ba163b.jpg",
  ],
  "m2a1-half-track-kit-card-1-64-scale": [
    "2025-05-29_14a34aeba19f8.jpg",
    "2025-05-29_ea26fd868cf45.jpg",
    "2025-05-29_e82a2ac44fe1c8.jpg",
    "2025-05-29_50920deb04638.jpg",
    "2025-05-29_7da02dd52a6bd8.jpg",
  ],
  "x-wing-kit-card": [
    "2025-08-15_7d28c773309fb.png",
    "2025-08-15_3ba84b7ce79378.png",
    "2025-08-15_b968d9402327d8.jpg",
  ],
  "037-inspired-kit-card-1-32-scale": [
    "1ec8982767c9d45e.jpg",
    "e38634aa1e3bb54a.jpg",
    "2bef2cf4cf446f29.jpg",
    "075d60ab79246141.jpg",
    "cde44c4c000764ac.jpg",
    "f883909a41da4409.jpg",
  ],
  "oshkosh-mtvr-6x6-kit-card-1-35": [
    "d13be9f67265e069.jpg",
    "b334dcb8471cf78a.jpg",
    "744296e93a4982a4.jpg",
  ],
  "army-truck-kit-card": [
    "2025-03-14_bac5c5f2a43cb.jpg",
    "2025-03-20_616d4405570eb.jpg",
  ],
  "hot-rod-kit-card-no-ams": [
    "17ec12280c15f56c.jpg",
    "86f9f969fa617227.jpeg",
    "fcb243fb6ba2ab22.jpg",
    "61e1f98b30638dc1.jpg",
    "623284e10a7b400b.jpg",
  ],
  "b-17-flying-fortress-plane-kit-card": [
    "2025-07-24_e4e4e879510098.jpg",
    "2025-07-24_c0b222b54b9f58.jpg",
    "2025-07-24_82e986805a96f.jpg",
    "2025-07-24_18fe2696418de.jpg",
    "2025-07-24_d1374f290249f8.jpg",
  ],
  "f-14-tomcat-plane-kit-card": [
    "2025-02-27_e0465ae489623.jpg",
    "2025-02-27_8af96c8aae5e6.jpg",
    "2025-02-27_6509b72ccc612.jpg",
    "2025-02-27_838354d8e7f13.jpg",
    "2025-02-27_d5e3d666d28de.jpg",
    "2025-02-27_bacb83d95654c.jpg",
    "2025-02-27_fca2c0d920b52.jpg",
  ],
  "su-57-felon-plane-kit-card": [
    "2025-01-01_3c8ba7e353f3a.jpg",
    "2025-01-01_f13ed676bf996.jpg",
    "2025-01-01_c99618eb94045.jpg",
    "2025-01-01_fa842e4137391.jpg",
    "2025-01-01_03f7671972a5b.jpg",
    "2025-01-01_540a414d8712f.jpg",
    "2025-01-01_07bce5451041e.jpg",
  ],
  "3d-printable-turbojet-engine": [
    "2024-05-27_2f579e8ec92f5.png",
    "2025-11-30_ced800cd8d1e18.png",
    "2024-05-27_a9937c8597e73.png",
    "2024-05-27_982d7a3dd3b6f.png",
    "2024-05-27_e95bc9b1cbafe.png",
    "2024-05-27_ac3c593e24c66.png",
    "2024-05-27_c40f64354fa1c.png",
  ],
  "supermarine-spitfire-plane-kit-card": [
    "2025-08-03_ba6bd0f75639b8.jpg",
    "2025-08-03_b56f63bf0395f.jpg",
    "2025-08-03_74afcf595fe11.jpg",
    "2025-08-03_1e4153778d256.jpg",
    "2025-08-03_c64100a14af808.jpg",
    "2025-08-03_63c69397407f78.jpg",
  ],
  "normandy-sr2-kit-card": [
    "464691b9dd4d4422.jpg",
    "e91fcb8cca717660.jpg",
    "0180a4090b2c9698.jpg",
    "7fb1613c224e3499.jpg",
    "4efbcebb7eb09063.jpg",
  ],
  "f40-inspired-kit-card-1-32-scale": [
    "https://makerworld.bblmw.com/makerworld/model/2086957173/US10af943b9b4d8c/jr9qvpf8qp/design/c4fa961ddc24303e.jpg",
    "https://makerworld.bblmw.com/makerworld/model/2086957173/US10af943b9b4d8c/jr9qvpf8qp/design/10662685ec9e30f9.jpg",
    "https://makerworld.bblmw.com/makerworld/model/2086957173/US10af943b9b4d8c/jr9qvpf8qp/design/c76cccc4d1b57100.jpg",
    "https://makerworld.bblmw.com/makerworld/model/2086957173/US10af943b9b4d8c/jr9qvpf8qp/design/e5791b23f4ba9c06.jpg",
    "https://makerworld.bblmw.com/makerworld/model/2086957173/US10af943b9b4d8c/jr9qvpf8qp/design/e4311ab85cc9e476.jpg",
    "https://makerworld.bblmw.com/makerworld/model/2086957173/US10af943b9b4d8c/jr9qvpf8qp/design/33acc41d20ca9964.jpg",
    "https://makerworld.bblmw.com/makerworld/model/2086957173/US10af943b9b4d8c/jr9qvpf8qp/design/222eb9dbd3597baa.jpg",
  ],
  "video-game-kit-card": [
    "fb7e1b800196f450.jpg",
    "364c5150979342d9.jpg",
    "9905da96cdfc5dfb.jpg",
  ],
  "formula-1-kit-card": [
    "2025-05-30_f52ffbc3bfa128.jpg",
    "2025-05-30_514a94d3b7b6a8.jpg",
  ],
  "dt-sentry-droid-kit-card": [
    "2024-11-09_agdcpiwiddgh.jpg",
    "2024-11-09_n76pyazl6wzr.jpg",
    "2024-11-09_7w5xz7dsfgen.png",
    "2024-11-09_bomazc3afp9e.jpg",
  ],
};

/** Every photo of a kit, cover first. */
export function kitGallery(kit: Kit): string[] {
  const folder = kit.image.slice(0, kit.image.lastIndexOf("/") + 1);
  const extras = extraPhotos[kit.slug] ?? [];
  return [kit.image, ...extras.map((photo) => (photo.includes("/") ? photo : folder + photo))];
}

/** A photo scaled down by MakerWorld's image server. Local photos are returned as they are. */
export function photoUrl(src: string, width: number): string {
  if (src.startsWith("/")) return src;
  // Animated covers stay animated at full size; their thumbnails are a still frame.
  if (src.endsWith(".gif")) return width > 400 ? src : `${src}?x-oss-process=image/resize,w_${width}/format,jpeg`;
  return `${src}?x-oss-process=image/resize,w_${width}/format,webp`;
}
