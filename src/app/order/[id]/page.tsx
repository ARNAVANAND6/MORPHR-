import { notFound } from "next/navigation";
import Link from "next/link";
import { getOrder } from "@/lib/orders";
import { formatINR } from "@/lib/format";
import { shiprocketConfigured, trackByAwb, trackByShipmentId, type TrackingInfo } from "@/lib/shiprocket";

export const dynamic = "force-dynamic";

const STATUS_LABEL: Record<string, string> = {
  created: "Awaiting payment",
  paid: "Paid · Being printed",
  payment_failed: "Payment failed",
  shipped: "Shipped",
  cancelled: "Cancelled",
};

export default async function OrderPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ new?: string }>;
}) {
  const { id } = await params;
  const { new: isNew } = await searchParams;
  const order = await getOrder(id);
  if (!order) notFound();

  let tracking: TrackingInfo | null = null;
  if (shiprocketConfigured() && order.shiprocket?.shipmentId) {
    try {
      tracking = order.shiprocket.awb
        ? await trackByAwb(order.shiprocket.awb)
        : await trackByShipmentId(order.shiprocket.shipmentId);
    } catch (e) {
      console.error("tracking failed", e);
    }
  }

  return (
    <div className="container section narrow">
      {isNew && order.status !== "created" && (
        <div className="success">
          <h1>Thank you! 🎉</h1>
          <p>Your payment was received and your order is in the print queue.</p>
        </div>
      )}
      <h2 className="display display-sm">Order <em>{order.id}</em></h2>
      <p>
        Status: <span className="pill">{STATUS_LABEL[order.status] ?? order.status}</span>
      </p>
      <p className="muted small">
        Placed {new Date(order.createdAt).toLocaleString("en-IN")} · Shipping to {order.address.city}, {order.address.pincode}
      </p>

      <div className="summary">
        {order.items.map((i) => (
          <div key={`${i.slug}${i.color}${i.material}`} className="sum-row">
            <span>{i.name} ({i.material}, {i.color}) × {i.quantity}</span>
            <span>{formatINR(i.unitPrice * i.quantity)}</span>
          </div>
        ))}
        <div className="sum-row"><span>Shipping</span><span>{order.shipping ? formatINR(order.shipping) : "Free"}</span></div>
        <div className="sum-row total"><span>Total paid</span><span>{formatINR(order.total)}</span></div>
      </div>

      <h3>Shipment</h3>
      {order.shiprocket?.awb ? (
        <p>Courier: {order.shiprocket.courier || "Assigned"} · AWB <code>{order.shiprocket.awb}</code></p>
      ) : (
        <p className="muted">A tracking number will appear here once your order is dispatched.</p>
      )}
      {tracking && (
        <div className="tracking">
          <p><strong>{tracking.currentStatus}</strong>{tracking.etd ? ` · Expected by ${tracking.etd}` : ""}</p>
          {tracking.trackUrl && <a href={tracking.trackUrl} target="_blank" rel="noreferrer">Track on courier site →</a>}
          <ul>
            {tracking.activities.map((a, idx) => (
              <li key={idx}><span className="muted small">{a.date}</span> {a.activity} <span className="muted">{a.location}</span></li>
            ))}
          </ul>
        </div>
      )}
      <Link href="/#shop" className="btn btn-ghost">Continue shopping</Link>
    </div>
  );
}
