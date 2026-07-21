import Link from "next/link";
import Image from "next/image";
import { getProducts, getSettings } from "@/lib/api";
import ProductCard from "@/components/ProductCard";
import WhatsAppButton from "@/components/WhatsAppButton";
import ApiDown from "@/components/ApiDown";
import { customBuildLink } from "@/lib/whatsapp";

export default async function HomePage() {
  const [products, settings] = await Promise.all([getProducts(), getSettings()]);
  const featured = products ? products.filter((p) => p.featured) : [];
  const heroImages = featured.filter((p) => p.thumbnail).slice(0, 3);

  return (
    <>
      <section className="hero container">
        <p className="eyebrow">{settings.location} · Blender artist</p>
        <h1 className="hero__title">
          Original 3D models,<br />built one polygon<br />at a time<span className="accent">.</span>
        </h1>
        <p className="hero__lede">
          I model, texture and light everything myself in Blender — game-ready
          assets, archviz pieces and full custom commissions. Browse the shop,
          then order directly over WhatsApp. No checkout, no middleman.
        </p>
        <div className="hero__actions">
          <Link href="/shop" className="btn">Browse the shop</Link>
          <Link href="/custom" className="btn btn--ghost">Request a custom build</Link>
        </div>
      </section>

      {products === null && <section className="container"><ApiDown /></section>}

      {heroImages.length > 0 && (
        <section className="hero-strip container">
          {heroImages.map((p, i) => (
            <Link key={p.slug} href={`/products/${p.slug}`} className="hero-strip__item">
              <Image src={p.thumbnail} alt={p.name} fill
                     sizes="(max-width: 640px) 100vw, 33vw" priority={i === 0} />
            </Link>
          ))}
        </section>
      )}

      {featured.length > 0 && (
        <section className="section container">
          <div className="section__head">
            <h2>Featured models</h2>
            <Link href="/shop" className="text-link">View full catalog →</Link>
          </div>
          <div className="grid">
            {featured.map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>
        </section>
      )}

      <section className="cta-band">
        <div className="container cta-band__inner">
          <div>
            <h2>Need something that doesn&apos;t exist yet?</h2>
            <p>I take on custom commissions — props, buildings, characters,
               product renders. Describe it, get a quote, receive the files.</p>
          </div>
          <WhatsAppButton href={customBuildLink(settings)}>
            Request a custom build
          </WhatsAppButton>
        </div>
      </section>
    </>
  );
}
