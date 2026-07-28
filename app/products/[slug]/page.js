import { notFound } from "next/navigation";
import Link from "next/link";
import { getProduct, getSettings } from "@/lib/api";
import ProductGallery from "@/components/ProductGallery";
import WhatsAppButton from "@/components/WhatsAppButton";
import { productOrderLink } from "@/lib/whatsapp";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) return {};
  return { title: product.name, description: product.shortDescription };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const [product, settings] = await Promise.all([getProduct(slug), getSettings()]);
  if (!product) notFound();

  const specRows = [
    ["Poly count", product.specs.polyCount],
    ["Formats", product.specs.formats],
    ["Textures", product.specs.textures],
    ["Build time", product.specs.buildTime],
    ["In stock", product.soldOut ? null : String(product.quantity)],
    ["License", product.specs.license],
  ].filter(([, v]) => v);

  return (
    <section className="section container">
      <p className="crumbs">
        <Link href="/shop">Shop</Link> <span>/</span> {product.name}
      </p>
      <div className="product">
        <ProductGallery
          images={product.gallery}
          title={product.name}
          modelUrl={product.modelUrl}
        />
        <div className="product__info">
          <span className="tag">{product.categoryLabel}</span>
          <h1>{product.name}</h1>
          <p className="product__price">{product.priceDisplay}</p>
          {product.soldOut && (
            <p className="product__soldout">Currently sold out — message me about a restock.</p>
          )}
          <p className="product__desc">{product.description}</p>

          <dl className="specs">
            {specRows.map(([label, value]) => (
              <div className="specs__row" key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>

          <WhatsAppButton href={productOrderLink(settings, product)}>
            Order on WhatsApp
          </WhatsAppButton>
          <p className="order-note">
            Opens WhatsApp with this model&apos;s name pre-filled. I&apos;ll
            confirm availability, payment and delivery in chat.
          </p>
        </div>
      </div>
    </section>
  );
}
