"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { useCart } from "./CartProvider";
import { categories } from "@/lib/products";

function NavLinks() {
  const path = usePathname();
  const params = useSearchParams();
  const active = path === "/" ? params.get("category") : null;
  return (
    <nav className="nav" aria-label="Main">
      <Link href="/" className={path === "/" && !active ? "on" : ""}>Home</Link>
      <Link href="/#shop">Shop all</Link>
      {categories.map((c) => (
        <Link key={c} href={`/?category=${encodeURIComponent(c)}#shop`} className={active === c ? "on" : ""}>
          {c}
        </Link>
      ))}
      <Link href="/kits" className={path.startsWith("/kits") ? "on" : ""}>Card kits</Link>
      <Link href="/track" className={path === "/track" ? "on" : ""}>Track order</Link>
    </nav>
  );
}

export function Header() {
  const { count, ready } = useCart();
  return (
    <header className="header">
      <div className="announce">
        <span className="spark">✸</span>
        <span>New drop: Articulated Dragon</span>
        <span className="announce-pill">Now live</span>
        <Link href="/products/articulated-dragon" className="announce-link">Shop it ↗</Link>
      </div>
      <div className="container header-inner">
        <Link href="/" className="logo" aria-label="MORPHR home">
          <span className="logo-badge">MORPHR</span>
        </Link>
        <div className="header-utils">
          <Link href="/track" className="util">Track</Link>
          <Link href="/cart" className="cart-pill">
            Cart ({ready ? count : 0})
          </Link>
        </div>
      </div>
      <div className="nav-row">
        <div className="container">
          <Suspense fallback={<nav className="nav" />}>
            <NavLinks />
          </Suspense>
        </div>
      </div>
    </header>
  );
}
