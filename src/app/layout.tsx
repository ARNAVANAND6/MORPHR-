import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/components/CartProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Ticker } from "@/components/Ticker";
import { CartToast } from "@/components/CartToast";
import { getOffers } from "@/lib/offers";

export const metadata: Metadata = {
  title: "MORPHR | 3D Printed Goods, Made in India",
  description: "Shop 3D printed figurines, decor, desk accessories and custom prints. Shipped across India.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@400;600;800;900&display=swap"
        />
      </head>
      <body>
        <CartProvider>
          <a href="#main" className="skip">Skip to content</a>
          <Header offers={getOffers()} />
          <Ticker />
          <main id="main">{children}</main>
          <Footer />
          <CartToast />
        </CartProvider>
      </body>
    </html>
  );
}
