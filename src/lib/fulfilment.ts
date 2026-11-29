import "server-only";
import { getOrder, updateOrder, type Order } from "./orders";
import { assignAwb, createShiprocketOrder, schedulePickup, shiprocketConfigured } from "./shiprocket";

/**
 * Marks an order paid and pushes it to Shiprocket. Idempotent: safe to call from
 * both the checkout verify route and the Razorpay webhook.
 */
const inFlight = new Map<string, Promise<Order | undefined>>();

export function markPaidAndFulfil(orderId: string, paymentId: string): Promise<Order | undefined> {
  // Verify route and webhook can arrive together; share one run per order.
  const existing = inFlight.get(orderId);
  if (existing) return existing;
  const run = doFulfil(orderId, paymentId).finally(() => inFlight.delete(orderId));
  inFlight.set(orderId, run);
  return run;
}

async function doFulfil(orderId: string, paymentId: string): Promise<Order | undefined> {
  const order = await updateOrder(orderId, (o) =>
    o.status === "created" || o.status === "payment_failed"
      ? { status: "paid", razorpay: { ...o.razorpay, paymentId } }
      : {},
  );
  if (!order) return undefined;
  if (order.shiprocket?.shipmentId) return order; // already pushed

  if (!shiprocketConfigured()) {
    console.warn(`[fulfilment] Shiprocket not configured; order ${orderId} left as paid.`);
    return order;
  }

  try {
    const sr = await createShiprocketOrder(order);
    let shiprocket: Order["shiprocket"] = { orderId: sr.order_id, shipmentId: sr.shipment_id };

    if (process.env.SHIPROCKET_AUTO_ASSIGN_AWB === "true") {
      const { awb, courier } = await assignAwb(sr.shipment_id);
      await schedulePickup(sr.shipment_id);
      shiprocket = { ...shiprocket, awb, courier };
    }
    return await updateOrder(orderId, () => ({ shiprocket, status: shiprocket?.awb ? "shipped" : "paid" }));
  } catch (err) {
    console.error(`[fulfilment] Shiprocket push failed for ${orderId}`, err);
    return await updateOrder(orderId, (o) => ({
      shiprocket: { ...o.shiprocket, error: err instanceof Error ? err.message : String(err) },
    }));
  }
}

export { getOrder };
