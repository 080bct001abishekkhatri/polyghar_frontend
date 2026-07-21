import { getProducts } from "@/lib/api";
import ProductCard from "@/components/ProductCard";
import ApiDown from "@/components/ApiDown";

export const metadata = { title: "Shop" };

export default async function ShopPage() {
  const products = await getProducts();
  return (
    <section className="section container">
      <div className="page-head">
        <h1>The catalog</h1>
        <p>Every model here was built by hand in Blender. Tap any card for full
           specs, then order it over WhatsApp — I reply personally.</p>
      </div>
      {products === null ? (
        <ApiDown />
      ) : products.length === 0 ? (
        <p>No products yet — check back soon.</p>
      ) : (
        <div className="grid">
          {products.map((p, i) => <ProductCard key={p.slug} product={p} priority={i < 3} />)}
        </div>
      )}
    </section>
  );
}
