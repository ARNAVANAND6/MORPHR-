"use client";

import Link from "next/link";
import { useCart } from "./CartProvider";

export function Header() {
  const { count, ready } = useCart();
  return (
    <header className="header">
      <div className="container header-inner">
        <Link href="/" className="logo">
          <span className="logo-mark">▲</span> LayerForge
        </Link>
        <nav className="nav">
          <Link href="/#shop">Shop</Link>
          <Link href="/track">Track order</Link>
          <Link href="/cart" className="cart-link">
            Cart{ready && count > 0 ? <span className="badge">{count}</span> : null}
          </Link>
        </nav>
      </div>
    </header>
  );
}
