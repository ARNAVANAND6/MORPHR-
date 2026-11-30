"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useCart } from "./CartProvider";

export function CartToast() {
  const { toast, dismissToast } = useCart();
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(dismissToast, 4000);
    return () => clearTimeout(t);
  }, [toast, dismissToast]);
  if (!toast) return null;
  return (
    <div className="toast" role="status">
      <span className="toast-check">✓</span>
      <div className="grow">
        <strong>Added to cart</strong>
        <div className="small">{toast.name}</div>
      </div>
      <Link href="/cart" className="btn btn-yellow btn-sm" onClick={dismissToast}>View cart</Link>
      <button className="toast-x" onClick={dismissToast} aria-label="Close">×</button>
    </div>
  );
}
