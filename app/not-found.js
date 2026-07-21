import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section container" style={{ textAlign: "center" }}>
      <h1>Lost mesh</h1>
      <p>That page doesn&apos;t exist (or the model was removed).</p>
      <p style={{ marginTop: "1.5rem" }}>
        <Link href="/shop" className="btn">Back to the shop</Link>
      </p>
    </section>
  );
}
