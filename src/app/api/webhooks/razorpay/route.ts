import { NextResponse } from "next/server";
import { verifyWebhookSignature } from "@/lib/razorpay";
import { findByRazorpayOrderId, updateOrder } from "@/lib/orders";
import { markPaidAndFulfil } from "@/lib/fulfilment";

export const runtime = "nodejs";

/**
 * Razorpay webhook. Configure in Dashboard > Webhooks with URL
 *   https://<your-domain>/api/webhooks/razorpay
 * and events: payment.captured, payment.failed, order.paid.
 * This is the safety net if the customer closes the tab before /api/payment/verify runs.
 */
export async function POST(req: Request) {
  const raw = await req.text();
  const signature = req.headers.get("x-razorpay-signature");
  if (!verifyWebhookSignature(raw, signature)) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  const event = JSON.parse(raw) as {
    event: string;
    payload: {
      payment?: { entity: { id: string; order_id: string } };
      order?: { entity: { id: string } };
    };
  };

  const payment = event.payload.payment?.entity;
  const rzpOrderId = payment?.order_id ?? event.payload.order?.entity.id;
  if (!rzpOrderId) return NextResponse.json({ ok: true, ignored: true });

  const order = await findByRazorpayOrderId(rzpOrderId);
  if (!order) return NextResponse.json({ ok: true, ignored: true });

  switch (event.event) {
    case "payment.captured":
    case "order.paid":
      if (payment) await markPaidAndFulfil(order.id, payment.id);
      break;
    case "payment.failed":
      await updateOrder(order.id, (o) => (o.status === "created" ? { status: "payment_failed" } : {}));
      break;
  }
  // Always 200 quickly so Razorpay doesn't retry handled events.
  return NextResponse.json({ ok: true });
}
