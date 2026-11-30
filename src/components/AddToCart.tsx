"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Product } from "@/lib/products";
import { useCart } from "./CartProvider";

export function AddToCart({ product }: { product: Product }) {
  const { add } = useCart();
  const router = useRouter();
  const [color, setColor] = useState(product.colors[0]);
  const [material, setMaterial] = useState<string>(product.materials[0]);
  const [qty, setQty] = useState(1);

  if (!product.inStock) {
    return <p className="notice">This one&apos;s sold out. A fresh batch is on the printer.</p>;
  }

  const item = { slug: product.slug, name: product.name, price: product.price, image: product.image, color, material };

  return (
    <div className="buy-box">
      <div>
        <div className="opt-label">Choose your colour</div>
        <div className="options">
          {product.colors.map((c) => (
            <button key={c} type="button" className={`opt ${c === color ? "opt-on" : ""}`} onClick={() => setColor(c)}>
              {c}
            </button>
          ))}
        </div>
      </div>
      {product.materials.length > 1 && (
        <div>
          <div className="opt-label">Material</div>
          <div className="options">
            {product.materials.map((m) => (
              <button key={m} type="button" className={`opt ${m === material ? "opt-on" : ""}`} onClick={() => setMaterial(m)}>
                {m}
              </button>
            ))}
          </div>
        </div>
      )}
      <div>
        <div className="opt-label">Quantity</div>
        <div className="stepper">
          <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease">−</button>
          <span>{qty}</span>
          <button type="button" onClick={() => setQty((q) => Math.min(20, q + 1))} aria-label="Increase">+</button>
        </div>
      </div>
      <div className="buy-buttons">
        <button className="btn btn-yellow" onClick={() => add(item, qty)}>
          Add to cart <span aria-hidden>↗</span>
        </button>
        <button
          className="btn btn-blue"
          onClick={() => {
            add(item, qty);
            router.push("/checkout");
          }}
        >
          Buy now <span aria-hidden>↗</span>
        </button>
      </div>
      <a href="#details" className="details-link">Full product details</a>
    </div>
  );
}
