"use client";

import { useState } from "react";
import Link from "next/link";
import Script from "next/script";
import { useRouter } from "next/navigation";
import { useCart } from "@/components/CartProvider";
import { formatINR } from "@/lib/format";

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => { open: () => void; on: (e: string, cb: (r: unknown) => void) => void };
  }
}

const STATES = [
  "Andaman and Nicobar Islands", "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chandigarh",
  "Chhattisgarh", "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Goa", "Gujarat", "Haryana",
  "Himachal Pradesh", "Jammu and Kashmir", "Jharkhand", "Karnataka", "Kerala", "Ladakh", "Lakshadweep",
  "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Puducherry",
  "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand",
  "West Bengal",
];

type Field = "name" | "email" | "phone" | "line1" | "line2" | "city" | "state" | "pincode";

export default function CheckoutPage() {
  const { items, subtotal, clear, ready } = useCart();
  const router = useRouter();
  const [form, setForm] = useState<Record<Field, string>>({
    name: "", email: "", phone: "", line1: "", line2: "", city: "", state: "", pincode: "",
  });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [eta, setEta] = useState<string | null>(null);

  const set = (k: Field) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  async function checkPincode(pin: string) {
    setEta(null);
    if (!/^\d{6}$/.test(pin)) return;
    try {
      const res = await fetch(`/api/shipping/estimate?pincode=${pin}&weight=0.5`);
      const data = await res.json();
      if (data.serviceable === true) setEta(`Delivers in about ${data.estimatedDays} days after dispatch`);
      else if (data.serviceable === false) setEta("Sorry, we can't deliver to this pincode yet.");
    } catch {}
  }

  async function pay(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({ slug: i.slug, quantity: i.quantity, color: i.color, material: i.material })),
          address: { ...form, line2: form.line2 || undefined },
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Could not start checkout");
      if (!window.Razorpay) throw new Error("Payment library failed to load. Check your connection.");

      const rzp = new window.Razorpay({
        key: data.keyId,
        amount: data.amount,
        currency: data.currency,
        order_id: data.razorpayOrderId,
        name: "MORPHR",
        description: `Order ${data.orderId}`,
        prefill: data.prefill,
        notes: { store_order_id: data.orderId },
        theme: { color: "#2B59C3" },
        handler: async (resp: { razorpay_order_id: string; razorpay_payment_id: string; razorpay_signature: string }) => {
          const v = await fetch("/api/payment/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ orderId: data.orderId, ...resp }),
          });
          if (v.ok) {
            clear();
            router.push(`/order/${data.orderId}?new=1`);
          } else {
            setError("We couldn't verify your payment. If money was deducted, it will be confirmed shortly or refunded.");
            setBusy(false);
          }
        },
        modal: { ondismiss: () => setBusy(false) },
      });
      rzp.on("payment.failed", () => {
        setError("Payment failed. Please try again or use another method.");
        setBusy(false);
      });
      rzp.open();
    } catch (err) {
      setError((err as Error).message);
      setBusy(false);
    }
  }

  if (!ready) return <div className="container section" />;
  if (items.length === 0) {
    return (
      <div className="container section center">
        <h1>Nothing to check out</h1>
        <Link href="/#shop" className="btn btn-primary">Browse products</Link>
      </div>
    );
  }

  return (
    <div className="container section">
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="afterInteractive" />
      <h1 className="display display-sm">Check<em>out</em></h1>
      <div className="cart-grid">
        <form className="form" onSubmit={pay}>
          <h2>Shipping address</h2>
          <input required placeholder="Full name" value={form.name} onChange={set("name")} autoComplete="name" />
          <div className="row2">
            <input required type="email" placeholder="Email" value={form.email} onChange={set("email")} autoComplete="email" />
            <input required placeholder="Mobile (10 digits)" value={form.phone} onChange={set("phone")} pattern="[6-9][0-9]{9}" inputMode="numeric" autoComplete="tel-national" />
          </div>
          <input required placeholder="Address line 1" value={form.line1} onChange={set("line1")} autoComplete="address-line1" />
          <input placeholder="Address line 2 (optional)" value={form.line2} onChange={set("line2")} autoComplete="address-line2" />
          <div className="row3">
            <input required placeholder="City" value={form.city} onChange={set("city")} autoComplete="address-level2" />
            <select required value={form.state} onChange={set("state")}>
              <option value="">State</option>
              {STATES.map((s) => <option key={s}>{s}</option>)}
            </select>
            <input
              required
              placeholder="Pincode"
              value={form.pincode}
              onChange={(e) => { set("pincode")(e); checkPincode(e.target.value); }}
              pattern="[0-9]{6}"
              inputMode="numeric"
              autoComplete="postal-code"
            />
          </div>
          {eta && <p className="muted small">{eta}</p>}
          {error && <p className="error">{error}</p>}
          <button className="btn btn-primary btn-block" disabled={busy}>
            {busy ? "Processing…" : "Pay securely with Razorpay"}
          </button>
          <p className="muted small">Final amount, including shipping, is calculated on our server and shown in the Razorpay window.</p>
        </form>
        <aside className="summary">
          <h2>Order summary</h2>
          {items.map((i) => (
            <div key={`${i.slug}${i.color}${i.material}`} className="sum-row">
              <span>{i.name} × {i.quantity}</span>
              <span>{formatINR(i.price * i.quantity)}</span>
            </div>
          ))}
          <div className="sum-row total"><span>Subtotal</span><span>{formatINR(subtotal)}</span></div>
        </aside>
      </div>
    </div>
  );
}
