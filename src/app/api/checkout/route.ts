import { NextResponse } from "next/server";
import { z } from "zod";
import { priceCart } from "@/lib/pricing";
import { newOrderId, saveOrder, type Order } from "@/lib/orders";
import { createRazorpayOrder, razorpayConfigured } from "@/lib/razorpay";

export const runtime = "nodejs";

const schema = z.object({
  items: z
    .array(
      z.object({
        slug: z.string().min(1),
        quantity: z.number().int().min(1).max(20),
        color: z.string().optional(),
        material: z.string().optional(),
      }),
    )
    .min(1),
  address: z.object({
    name: z.string().trim().min(2).max(80),
    email: z.string().trim().email(),
    phone: z.string().trim().regex(/^[6-9]\d{9}$/, "Enter a 10-digit Indian mobile number"),
    line1: z.string().trim().min(3).max(150),
    line2: z.string().trim().max(150).optional(),
    city: z.string().trim().min(2).max(60),
    state: z.string().trim().min(2).max(60),
    pincode: z.string().trim().regex(/^\d{6}$/, "Enter a 6-digit pincode"),
  }),
});

export async function POST(req: Request) {
  if (!razorpayConfigured()) {
    return NextResponse.json(
      { error: "Payments are not configured yet. Add Razorpay test keys to .env.local." },
      { status: 503 },
    );
  }

  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid request" },
      { status: 400 },
    );
  }

  let priced;
  try {
    priced = priceCart(parsed.data.items);
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 400 });
  }

  const id = newOrderId();
  const rzp = await createRazorpayOrder({
    amountINR: priced.total,
    receipt: id,
    notes: { store_order_id: id },
  });

  const now = new Date().toISOString();
  const order: Order = {
    id,
    createdAt: now,
    updatedAt: now,
    status: "created",
    items: priced.lines.map((l) => ({
      slug: l.product.slug,
      sku: l.product.sku,
      name: l.product.name,
      color: l.color,
      material: l.material,
      quantity: l.quantity,
      unitPrice: l.unitPrice,
    })),
    subtotal: priced.subtotal,
    shipping: priced.shipping,
    total: priced.total,
    weightKg: priced.weightKg,
    dimensions: priced.dimensions,
    address: parsed.data.address,
    razorpay: { orderId: rzp.id },
  };
  await saveOrder(order);

  return NextResponse.json({
    orderId: id,
    razorpayOrderId: rzp.id,
    amount: rzp.amount,
    currency: rzp.currency,
    keyId: process.env.RAZORPAY_KEY_ID,
    prefill: {
      name: order.address.name,
      email: order.address.email,
      contact: order.address.phone,
    },
  });
}
