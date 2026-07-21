import { getProducts, getSettings } from "@/lib/api";
import ProductCard from "@/components/ProductCard";
import WhatsAppButton from "@/components/WhatsAppButton";
import { customBuildLink } from "@/lib/whatsapp";

export const metadata = { title: "Custom Builds" };

const steps = [
  { n: "01", title: "Describe it",
    body: "Send me a message on WhatsApp with what you need — reference images, sketches, or just words. The more detail, the better the quote." },
  { n: "02", title: "Get a quote",
    body: "I'll reply with a price and timeline based on complexity. Simple props take days; detailed buildings or characters take longer." },
  { n: "03", title: "Build & review",
    body: "I share work-in-progress renders as I go, so you can request changes early instead of at the end." },
  { n: "04", title: "Delivery",
    body: "You receive the final files (.blend, .fbx, .obj — whatever you need) once payment is settled. Local payment methods accepted." },
];

export default async function CustomPage() {
  const [products, settings] = await Promise.all([getProducts(), getSettings()]);
  const samples = (products || []).filter((p) => p.category === "custom-sample");

  return (
    <>
      <section className="section container">
        <div className="page-head">
          <h1>Custom builds</h1>
          <p>If it can be modeled, I can build it — game props, buildings,
             heritage reconstructions, product visualizations. Here&apos;s how
             a commission works.</p>
        </div>
        <ol className="steps">
          {steps.map((s) => (
            <li className="step" key={s.n}>
              <span className="step__num">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
        <div className="custom-cta">
          <WhatsAppButton href={customBuildLink(settings)}>
            Request a custom build
          </WhatsAppButton>
          <p className="order-note">Opens WhatsApp with a starter message — just fill in what you need.</p>
        </div>
      </section>

      {samples.length > 0 && (
        <section className="section container">
          <div className="section__head"><h2>Past commission work</h2></div>
          <div className="grid">
            {samples.map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>
        </section>
      )}
    </>
  );
}
