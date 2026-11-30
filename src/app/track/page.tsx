import { redirect } from "next/navigation";

export default function TrackPage() {
  async function go(formData: FormData) {
    "use server";
    const id = String(formData.get("orderId") ?? "").trim().toUpperCase();
    if (id) redirect(`/order/${encodeURIComponent(id)}`);
  }
  return (
    <div className="container section narrow">
      <h1 className="display display-sm">Track your <em>order</em></h1>
      <p className="muted">Enter the order ID from your confirmation (it looks like MP20261129-AB12CD).</p>
      <form action={go} className="form row">
        <input name="orderId" required placeholder="Order ID" />
        <button className="btn btn-primary">Track</button>
      </form>
    </div>
  );
}
