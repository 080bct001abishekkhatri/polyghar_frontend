import { getProducts } from "@/lib/api";
import ProductCard from "@/components/ProductCard";
import ApiDown from "@/components/ApiDown";

export const metadata = { title: "Shop" };

export default async function ShopPage() {
  const products = await getProducts();
  return (
    <section className="section container">
      <div className="page-head">
        <h1>Ready-made designs</h1>
        <p>Pick a design, choose your colour, and we print it to order. Tap any
           card for size, material and print time — then order over WhatsApp.
           Want something different? Send us your own design instead.</p>
      </div>
      {products === null ? (
        <ApiDown />
      ) : products.length === 0 ? (
        <p>No designs listed yet — check back soon.</p>
      ) : (
        <div className="grid">
          {products.map((p, i) => <ProductCard key={p.slug} product={p} priority={i < 3} />)}
        </div>
      )}
    </section>
  );
}
