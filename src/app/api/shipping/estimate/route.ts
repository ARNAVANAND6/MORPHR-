import { NextResponse } from "next/server";
import { checkServiceability, shiprocketConfigured } from "@/lib/shiprocket";

export const runtime = "nodejs";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const pincode = url.searchParams.get("pincode") ?? "";
  const weight = Number(url.searchParams.get("weight") ?? "0.5");
  if (!/^\d{6}$/.test(pincode)) {
    return NextResponse.json({ error: "Enter a valid 6-digit pincode" }, { status: 400 });
  }
  if (!shiprocketConfigured()) {
    return NextResponse.json({ serviceable: null, message: "Shipping estimates unavailable (Shiprocket not configured)." });
  }
  try {
    const options = await checkServiceability(pincode, Math.min(Math.max(weight, 0.1), 20));
    if (options.length === 0) return NextResponse.json({ serviceable: false });
    const fastest = options.reduce((a, b) => (a.estimatedDays <= b.estimatedDays ? a : b));
    return NextResponse.json({ serviceable: true, estimatedDays: fastest.estimatedDays, etd: fastest.etd });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Could not check this pincode right now" }, { status: 502 });
  }
}
