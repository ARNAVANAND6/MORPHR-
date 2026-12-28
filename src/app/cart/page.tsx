"use client";

import Link from "next/link";
import Image from "next/image";
import { itemKey, useCart } from "@/components/CartProvider";
import { formatINR } from "@/lib/format";
import { photoUrl } from "@/lib/kit-photos";
import { productHref } from "@/lib/products";

const FREE_SHIPPING = 999;
const FLAT_FEE = 79;

export default function CartPage() {
  const { items, subtotal, setQuantity, remove, ready } = useCart();
  if (!ready) return <div className="container section" />;

  if (items.length === 0) {
    return (
      <div className="container section center">
        <h1 className="display display-sm">Cart is <em>empty</em></h1>
        <p className="muted">Find something worth printing.</p>
        <Link href="/#shop" className="btn btn-primary">Browse products</Link>
      </div>
    );
  }

  const shipping = subtotal >= FREE_SHIPPING ? 0 : FLAT_FEE;

  return (
    <div className="container section">
      <h1 className="display display-sm">Your <em>cart</em></h1>
      <div className="cart-grid">
        <ul className="cart-list">
          {items.map((i) => {
            const key = itemKey(i);
            return (
              <li key={key} className="cart-row">
                <Image src={photoUrl(i.image, 200)} alt={i.name} width={80} height={80} />
                <div className="grow">
                  <Link href={productHref(i.slug)}><strong>{i.name}</strong></Link>
                  <div className="muted small">{i.material} · {i.color}</div>
                  <button className="link" onClick={() => remove(key)}>Remove</button>
                </div>
                <div className="stepper" aria-label={`Quantity of ${i.name}`}>
                  {i.quantity <= 1 ? (
                    <button type="button" onClick={() => remove(key)} aria-label="Remove" title="Remove">
                      🗑
                    </button>
                  ) : (
                    <button type="button" onClick={() => setQuantity(key, i.quantity - 1)} aria-label="Decrease">−</button>
                  )}
                  <span>{i.quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity(key, i.quantity + 1)}
                    disabled={i.quantity >= 20}
                    aria-label="Increase"
                  >
                    +
                  </button>
                </div>
                <strong className="line-total">{formatINR(i.price * i.quantity)}</strong>
              </li>
            );
          })}
        </ul>
        <aside className="summary">
          <div className="sum-row"><span>Subtotal</span><span>{formatINR(subtotal)}</span></div>
          <div className="sum-row"><span>Shipping</span><span>{shipping === 0 ? "Free" : formatINR(shipping)}</span></div>
          {shipping > 0 && (
            <p className="muted small">Add {formatINR(FREE_SHIPPING - subtotal)} more for free shipping.</p>
          )}
          <div className="sum-row total"><span>Total</span><span>{formatINR(subtotal + shipping)}</span></div>
          <Link href="/checkout" className="btn btn-primary btn-block">Checkout</Link>
        </aside>
      </div>
    </div>
  );
}
