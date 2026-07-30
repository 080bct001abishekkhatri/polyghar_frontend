import { getProducts, getSettings } from "@/lib/api";
import ProductCard from "@/components/ProductCard";
import WhatsAppButton from "@/components/WhatsAppButton";
import { customBuildLink } from "@/lib/whatsapp";

export const metadata = { title: "Custom Prints" };

const steps = [
  { n: "01", title: "Send what you have",
    body: "A 3D file (.stl, .obj, .step, .3mf), a photo, a sketch, or just a description on WhatsApp. Anything we can work from." },
  { n: "02", title: "We check and quote",
    body: "We'll tell you if it can be printed as-is, suggest a material and size, and give you a price and timeline." },
  { n: "03", title: "We print it",
    body: "Printing starts once you confirm. For bigger jobs we send a photo partway through so there are no surprises." },
  { n: "04", title: "Collect or delivery",
    body: "Pick it up, or we arrange delivery. Payment settled locally — eSewa, Khalti, bank transfer or cash." },
];

export default async function CustomPage() {
  const [products, settings] = await Promise.all([getProducts(), getSettings()]);
  const samples = (products || []).filter((p) => p.category === "custom-sample");

  return (
    <>
      <section className="section container">
        <div className="page-head">
          <h1>Custom prints</h1>
          <p>
            Have something specific in mind? Send us your own design and we&apos;ll
            print it — replacement parts, prototypes, gifts, props, signage,
            models. No design file? Tell us what you need and we&apos;ll work it
            out together.
          </p>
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
            Request a custom print
          </WhatsAppButton>
          <p className="order-note">Opens WhatsApp with a starter message — just fill in what you need.</p>
        </div>
      </section>

      {samples.length > 0 && (
        <section className="section container">
          <div className="section__head"><h2>Custom jobs we&apos;ve printed</h2></div>
          <div className="grid">
            {samples.map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>
        </section>
      )}
    </>
  );
}
