import { notFound } from "next/navigation";
import Link from "next/link";
import { getProduct, getSettings } from "@/lib/api";
import ProductGallery from "@/components/ProductGallery";
import WhatsAppButton from "@/components/WhatsAppButton";
import MobileOrderBar from "@/components/MobileOrderBar";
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
    ["Material", product.specs.material],
    ["Size", product.specs.dimensions],
    ["Colours", product.specs.colours],
    ["Finish", product.specs.finish],
    ["Ready in", product.specs.buildTime],
    ["In stock", product.soldOut ? null : String(product.quantity)],
  ].filter(([, v]) => v);

  const orderLink = productOrderLink(settings, product);

  return (
    <section className="section container has-order-bar">
      <p className="crumbs">
        <Link href="/shop">Shop</Link> <span>/</span> {product.name}
      </p>
      <div className="product">
        <ProductGallery
          images={product.gallery}
          title={product.name}
          modelUrl={product.modelUrl}
          slug={product.slug}
        />
        <div className="product__info">
          <span className="tag">{product.categoryLabel}</span>
          <h1>{product.name}</h1>
          <p className="product__price">{product.priceDisplay}</p>
          {product.soldOut && (
            <p className="product__soldout">Out of stock right now — message us and we&apos;ll print a new one.</p>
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

          {product.designCredit && (
            <p className="design-credit">{product.designCredit}</p>
          )}

          <WhatsAppButton href={orderLink}>Order on WhatsApp</WhatsAppButton>
          <p className="order-note">
            Opens WhatsApp with this design&apos;s name pre-filled. We&apos;ll
            confirm colour, price, print time and delivery in chat.
          </p>
        </div>
      </div>

      <MobileOrderBar
        price={product.priceDisplay}
        href={orderLink}
        soldOut={product.soldOut}
      />
    </section>
  );
}
