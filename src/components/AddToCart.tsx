"use client";

import { useState } from "react";
import Link from "next/link";
import type { Product } from "@/lib/products";
import { useCart } from "./CartProvider";

export function AddToCart({ product }: { product: Product }) {
  const { add } = useCart();
  const [color, setColor] = useState(product.colors[0]);
  const [material, setMaterial] = useState<string>(product.materials[0]);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product.inStock) {
    return <p className="notice">This model is currently sold out. Check back soon.</p>;
  }

  return (
    <div className="buy-box">
      <label>
        Colour
        <div className="chips">
          {product.colors.map((c) => (
            <button
              key={c}
              type="button"
              className={`chip ${c === color ? "chip-active" : ""}`}
              onClick={() => setColor(c)}
            >
              {c}
            </button>
          ))}
        </div>
      </label>
      {product.materials.length > 1 && (
        <label>
          Material
          <div className="chips">
            {product.materials.map((m) => (
              <button
                key={m}
                type="button"
                className={`chip ${m === material ? "chip-active" : ""}`}
                onClick={() => setMaterial(m)}
              >
                {m}
              </button>
            ))}
          </div>
        </label>
      )}
      <label>
        Quantity
        <input
          type="number"
          min={1}
          max={20}
          value={qty}
          onChange={(e) => setQty(Math.max(1, Math.min(20, Number(e.target.value) || 1)))}
          className="qty"
        />
      </label>
      <div className="row">
        <button
          className="btn btn-primary"
          onClick={() => {
            add(
              { slug: product.slug, name: product.name, price: product.price, image: product.image, color, material },
              qty,
            );
            setAdded(true);
          }}
        >
          Add to cart
        </button>
        {added && (
          <Link href="/cart" className="btn btn-ghost">
            Go to cart →
          </Link>
        )}
      </div>
    </div>
  );
}
