import "server-only";
import type { Order } from "./orders";

const API = "https://apiv2.shiprocket.in/v1/external";

export function shiprocketConfigured(): boolean {
  return Boolean(process.env.SHIPROCKET_EMAIL && process.env.SHIPROCKET_PASSWORD);
}

// Shiprocket tokens are valid for 10 days. Cache in memory and refresh after ~9 days.
let cachedToken: { token: string; expiresAt: number } | null = null;

async function getToken(forceRefresh = false): Promise<string> {
  if (!forceRefresh && cachedToken && cachedToken.expiresAt > Date.now()) {
    return cachedToken.token;
  }
  const email = process.env.SHIPROCKET_EMAIL;
  const password = process.env.SHIPROCKET_PASSWORD;
  if (!email || !password) {
    throw new Error("Shiprocket is not configured. Set SHIPROCKET_EMAIL and SHIPROCKET_PASSWORD.");
  }
  const res = await fetch(`${API}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Shiprocket login failed (${res.status}): ${await res.text()}`);
  const data = (await res.json()) as { token: string };
  cachedToken = { token: data.token, expiresAt: Date.now() + 9 * 24 * 60 * 60 * 1000 };
  return data.token;
}

async function srFetch<T>(pathname: string, init: RequestInit = {}, retry = true): Promise<T> {
  const token = await getToken();
  const res = await fetch(`${API}${pathname}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      ...(init.headers ?? {}),
    },
    cache: "no-store",
  });
  if (res.status === 401 && retry) {
    await getToken(true);
    return srFetch<T>(pathname, init, false);
  }
  const text = await res.text();
  if (!res.ok) throw new Error(`Shiprocket ${pathname} failed (${res.status}): ${text}`);
  return (text ? JSON.parse(text) : {}) as T;
}

function splitName(full: string) {
  const parts = full.trim().split(/\s+/);
  return { first: parts[0] ?? "", last: parts.slice(1).join(" ") };
}

export interface ShiprocketOrderResult {
  order_id: number;
  shipment_id: number;
  status: string;
  awb_code?: string;
  courier_name?: string;
}

/** Creates a prepaid ("adhoc") order in Shiprocket for a paid store order. */
export async function createShiprocketOrder(order: Order): Promise<ShiprocketOrderResult> {
  const { first, last } = splitName(order.address.name);
  const payload = {
    order_id: order.id,
    order_date: new Date(order.createdAt).toISOString().slice(0, 16).replace("T", " "),
    pickup_location: process.env.SHIPROCKET_PICKUP_LOCATION ?? "Primary",
    billing_customer_name: first,
    billing_last_name: last,
    billing_address: order.address.line1,
    billing_address_2: order.address.line2 ?? "",
    billing_city: order.address.city,
    billing_pincode: order.address.pincode,
    billing_state: order.address.state,
    billing_country: "India",
    billing_email: order.address.email,
    billing_phone: order.address.phone,
    shipping_is_billing: true,
    order_items: order.items.map((i) => ({
      name: `${i.name} (${i.material}, ${i.color})`,
      sku: i.sku,
      units: i.quantity,
      selling_price: i.unitPrice,
    })),
    payment_method: "Prepaid",
    shipping_charges: order.shipping,
    sub_total: order.subtotal,
    length: order.dimensions.length,
    breadth: order.dimensions.breadth,
    height: order.dimensions.height,
    weight: order.weightKg,
  };
  return srFetch<ShiprocketOrderResult>("/orders/create/adhoc", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

/** Assigns a courier / AWB to a shipment (Shiprocket picks the recommended courier). */
export async function assignAwb(shipmentId: number): Promise<{ awb: string; courier: string }> {
  const data = await srFetch<{
    awb_assign_status: number;
    response?: { data?: { awb_code?: string; courier_name?: string } };
  }>("/courier/assign/awb", {
    method: "POST",
    body: JSON.stringify({ shipment_id: shipmentId }),
  });
  const awb = data.response?.data?.awb_code;
  if (!awb) throw new Error(`AWB assignment failed: ${JSON.stringify(data)}`);
  return { awb, courier: data.response?.data?.courier_name ?? "" };
}

export async function schedulePickup(shipmentId: number): Promise<void> {
  await srFetch("/courier/generate/pickup", {
    method: "POST",
    body: JSON.stringify({ shipment_id: [shipmentId] }),
  });
}

export interface TrackingActivity {
  date: string;
  activity: string;
  location: string;
}

export interface TrackingInfo {
  currentStatus: string;
  etd?: string;
  trackUrl?: string;
  activities: TrackingActivity[];
}

export async function trackByAwb(awb: string): Promise<TrackingInfo> {
  const data = await srFetch<{
    tracking_data?: {
      shipment_track?: { current_status?: string; edd?: string }[];
      shipment_track_activities?: { date: string; activity: string; location: string }[];
      track_url?: string;
      etd?: string;
    };
  }>(`/courier/track/awb/${encodeURIComponent(awb)}`);
  const td = data.tracking_data ?? {};
  return {
    currentStatus: td.shipment_track?.[0]?.current_status ?? "Awaiting pickup",
    etd: td.etd ?? td.shipment_track?.[0]?.edd,
    trackUrl: td.track_url,
    activities: (td.shipment_track_activities ?? []).map((a) => ({
      date: a.date,
      activity: a.activity,
      location: a.location,
    })),
  };
}

export async function trackByShipmentId(shipmentId: number): Promise<TrackingInfo> {
  const data = await srFetch<{
    tracking_data?: {
      shipment_track?: { current_status?: string; edd?: string }[];
      shipment_track_activities?: { date: string; activity: string; location: string }[];
      track_url?: string;
      etd?: string;
    };
  }>(`/courier/track/shipment/${shipmentId}`);
  const td = data.tracking_data ?? {};
  return {
    currentStatus: td.shipment_track?.[0]?.current_status ?? "Order received",
    etd: td.etd ?? td.shipment_track?.[0]?.edd,
    trackUrl: td.track_url,
    activities: (td.shipment_track_activities ?? []).map((a) => ({
      date: a.date,
      activity: a.activity,
      location: a.location,
    })),
  };
}

export interface CourierOption {
  courier: string;
  rate: number;
  etd: string;
  estimatedDays: number;
}

/** Checks which couriers deliver to a pincode (prepaid) and their rates. */
export async function checkServiceability(
  deliveryPincode: string,
  weightKg: number,
): Promise<CourierOption[]> {
  const pickup = process.env.SHIPROCKET_PICKUP_PINCODE ?? "";
  const qs = new URLSearchParams({
    pickup_postcode: pickup,
    delivery_postcode: deliveryPincode,
    weight: String(weightKg),
    cod: "0",
  });
  const data = await srFetch<{
    data?: {
      available_courier_companies?: {
        courier_name: string;
        rate: number;
        etd: string;
        estimated_delivery_days: string;
      }[];
    };
  }>(`/courier/serviceability/?${qs}`);
  return (data.data?.available_courier_companies ?? []).map((c) => ({
    courier: c.courier_name,
    rate: c.rate,
    etd: c.etd,
    estimatedDays: Number(c.estimated_delivery_days),
  }));
}
