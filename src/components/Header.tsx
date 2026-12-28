"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { AnnouncementBar } from "./AnnouncementBar";
import { useCart } from "./CartProvider";
import { kitGroups } from "@/lib/kits";
import type { Offer } from "@/lib/offers";

function NavLinks() {
  const path = usePathname();
  const params = useSearchParams();
  const active = path === "/" ? params.get("group") : null;
  return (
    <nav className="nav" aria-label="Main">
      <Link href="/" className={path === "/" && !active ? "on" : ""}>Home</Link>
      <Link href="/#shop">Shop all</Link>
      {kitGroups.map((g) => (
        <Link key={g} href={`/?group=${encodeURIComponent(g)}#shop`} className={active === g ? "on" : ""}>
          {g}
        </Link>
      ))}
      <Link href="/track" className={path === "/track" ? "on" : ""}>Track order</Link>
    </nav>
  );
}

export function Header({ offers }: { offers: Offer[] }) {
  const { count, ready } = useCart();
  return (
    <header className="header">
      <AnnouncementBar offers={offers} />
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
