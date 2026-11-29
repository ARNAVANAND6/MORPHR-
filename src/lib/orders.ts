import "server-only";
import { promises as fs } from "fs";
import path from "path";
import crypto from "crypto";

/**
 * DRAFT STORAGE: orders are kept in a local JSON file (.data/orders.json).
 * This is fine for local development and a single server, but it will NOT
 * persist on serverless hosts (e.g. Vercel). Swap this module for a real
 * database (Postgres / Supabase / MongoDB) before going live.
 */

export type OrderStatus = "created" | "paid" | "payment_failed" | "shipped" | "cancelled";

export interface Address {
  name: string;
  email: string;
  phone: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  pincode: string;
}

export interface OrderItem {
  slug: string;
  sku: string;
  name: string;
  color: string;
  material: string;
  quantity: number;
  unitPrice: number;
}

export interface Order {
  id: string;
  createdAt: string;
  updatedAt: string;
  status: OrderStatus;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  total: number;
  weightKg: number;
  dimensions: { length: number; breadth: number; height: number };
  address: Address;
  razorpay: { orderId: string; paymentId?: string };
  shiprocket?: {
    orderId?: number;
    shipmentId?: number;
    awb?: string;
    courier?: string;
    error?: string;
  };
}

const DATA_DIR = path.join(process.cwd(), ".data");
const FILE = path.join(DATA_DIR, "orders.json");

let writeQueue: Promise<unknown> = Promise.resolve();

async function readAll(): Promise<Record<string, Order>> {
  try {
    return JSON.parse(await fs.readFile(FILE, "utf8"));
  } catch {
    return {};
  }
}

async function writeAll(data: Record<string, Order>) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const tmp = `${FILE}.${process.pid}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(data, null, 2));
  await fs.rename(tmp, FILE);
}

/** Serialises read-modify-write cycles so concurrent requests don't clobber each other. */
function mutate<T>(fn: (data: Record<string, Order>) => T | Promise<T>): Promise<T> {
  const run = writeQueue.then(async () => {
    const data = await readAll();
    const result = await fn(data);
    await writeAll(data);
    return result;
  });
  writeQueue = run.catch(() => undefined);
  return run;
}

export function newOrderId(): string {
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  return `MP${date}-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
}

export async function saveOrder(order: Order): Promise<void> {
  await mutate((data) => {
    data[order.id] = order;
  });
}

export async function getOrder(id: string): Promise<Order | undefined> {
  return (await readAll())[id];
}

export async function findByRazorpayOrderId(rzpOrderId: string): Promise<Order | undefined> {
  return Object.values(await readAll()).find((o) => o.razorpay.orderId === rzpOrderId);
}

export async function updateOrder(
  id: string,
  patch: (o: Order) => Partial<Order>,
): Promise<Order | undefined> {
  return mutate((data) => {
    const existing = data[id];
    if (!existing) return undefined;
    const updated = { ...existing, ...patch(existing), updatedAt: new Date().toISOString() };
    data[id] = updated;
    return updated;
  });
}
