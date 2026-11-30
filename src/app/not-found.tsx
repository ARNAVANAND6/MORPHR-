import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container section center">
      <h1 className="display">Lost in <em>the void</em></h1>
      <p className="muted">That page or order doesn&apos;t exist.</p>
      <Link href="/" className="btn btn-primary">Go home</Link>
    </div>
  );
}
