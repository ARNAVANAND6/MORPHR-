import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/components/CartProvider";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "LayerForge | 3D Printed Goods, Made in India",
  description: "Shop 3D printed figurines, decor, desk accessories and custom prints. Shipped across India.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <body>
        <CartProvider>
          <Header />
          <main>{children}</main>
          <footer className="footer">
            <div className="container footer-inner">
              <span>© {new Date().getFullYear()} LayerForge. Printed layer by layer in India.</span>
              <span className="muted">Secure payments by Razorpay · Shipping by Shiprocket</span>
            </div>
          </footer>
        </CartProvider>
      </body>
    </html>
  );
}
