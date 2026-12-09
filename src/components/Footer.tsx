import Link from "next/link";
import { kitGroups } from "@/lib/kits";
import { Ticker } from "./Ticker";

export function Footer() {
  return (
    <footer className="footer">
      <Ticker tone="yellow" />
      <div className="container footer-grid">
        <div>
          <span className="logo-badge">MORPHR</span>
          <p className="footer-tag">Weird, useful and wonderful things, 3D printed to order in India.</p>
          <div className="socials">
            <a href="#" aria-label="Instagram">Instagram</a>
            <a href="#" aria-label="Email">Email</a>
          </div>
        </div>
        <div>
          <h4>Shop</h4>
          <Link href="/#shop">All card kits</Link>
          {kitGroups.map((g) => (
            <Link key={g} href={`/?group=${encodeURIComponent(g)}#shop`}>{g}</Link>
          ))}
        </div>
        <div>
          <h4>Help</h4>
          <Link href="/track">Track order</Link>
          <Link href="/cart">Cart</Link>
          <a href="#">Shipping policy</a>
          <a href="#">Refund policy</a>
        </div>
      </div>
      <div className="container footer-legal">
        <span>© {new Date().getFullYear()} MORPHR</span>
        <span>Payments by Razorpay · Shipping by Shiprocket</span>
      </div>
    </footer>
  );
}
