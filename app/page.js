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
        <p className="eyebrow">{settings.location} · 3D printing</p>
        <h1 className="hero__title">
          We print it,<br />you keep it<span className="accent">.</span>
        </h1>
        <p className="hero__lede">
          Pick a design from the shop and we print it for you — or send us your
          own design and we&apos;ll print that instead. Message us on WhatsApp,
          agree the details, collect or get it delivered. No checkout, no
          middleman.
        </p>
        <div className="hero__actions">
          <Link href="/shop" className="btn">Browse designs</Link>
          <Link href="/custom" className="btn btn--ghost">Send your own design</Link>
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
            <h2>Popular prints</h2>
            <Link href="/shop" className="text-link">See all designs →</Link>
          </div>
          <div className="grid">
            {featured.map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>
        </section>
      )}

      <section className="cta-band">
        <div className="container cta-band__inner">
          <div>
            <h2>Got your own design?</h2>
            <p>Send us your file — or just a photo, sketch or description of
               what you want. We&apos;ll tell you if it can be printed, what it
               costs, and how long it takes.</p>
          </div>
          <WhatsAppButton href={customBuildLink(settings)}>
            Request a custom print
          </WhatsAppButton>
        </div>
      </section>
    </>
  );
}
