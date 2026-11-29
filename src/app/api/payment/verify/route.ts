import { NextResponse } from "next/server";
import { z } from "zod";
import { verifyPaymentSignature } from "@/lib/razorpay";
import { getOrder, updateOrder } from "@/lib/orders";
import { markPaidAndFulfil } from "@/lib/fulfilment";

export const runtime = "nodejs";

const schema = z.object({
  orderId: z.string().min(1),
  razorpay_order_id: z.string().min(1),
  razorpay_payment_id: z.string().min(1),
  razorpay_signature: z.string().min(1),
});

export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  const { orderId, razorpay_order_id, razorpay_payment_id, razorpay_signature } = parsed.data;

  const order = await getOrder(orderId);
  if (!order || order.razorpay.orderId !== razorpay_order_id) {
    return NextResponse.json({ error: "Order not found" }, { status: 404 });
  }

  const valid = verifyPaymentSignature({
    orderId: razorpay_order_id,
    paymentId: razorpay_payment_id,
    signature: razorpay_signature,
  });
  if (!valid) {
    await updateOrder(orderId, (o) => (o.status === "created" ? { status: "payment_failed" } : {}));
    return NextResponse.json({ error: "Payment verification failed" }, { status: 400 });
  }

  const updated = await markPaidAndFulfil(orderId, razorpay_payment_id);
  return NextResponse.json({ ok: true, orderId, status: updated?.status });
}
