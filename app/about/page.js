import { getSettings } from "@/lib/api";
import WhatsAppButton from "@/components/WhatsAppButton";
import { customBuildLink } from "@/lib/whatsapp";

export const metadata = { title: "About" };

export default async function AboutPage() {
  const settings = await getSettings();
  const paragraphs = (settings.aboutText || "")
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <section className="section container">
      <div className="about">
        <div>
          <p className="eyebrow">About</p>
          <h1>The one-person studio behind {settings.brandName}</h1>
          {paragraphs.length > 0 ? (
            paragraphs.map((p, i) => <p key={i}>{p}</p>)
          ) : (
            <p>Bio coming soon — edit it in the backend admin under Site settings.</p>
          )}
        </div>
        <aside className="about__side">
          <h2>Elsewhere</h2>
          {settings.socials.length > 0 ? (
            <ul className="side-links">
              {settings.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer">{s.label} ↗</a>
                </li>
              ))}
            </ul>
          ) : (
            <p>Portfolio links coming soon.</p>
          )}
          <h2>Say hello</h2>
          <WhatsAppButton href={customBuildLink(settings)} variant="ghost">
            Message me on WhatsApp
          </WhatsAppButton>
        </aside>
      </div>
    </section>
  );
}
