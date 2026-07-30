import { getSettings } from "@/lib/api";
import WhatsAppButton from "@/components/WhatsAppButton";
import { customBuildLink, formatNumber } from "@/lib/whatsapp";

export const metadata = { title: "About" };

export default async function AboutPage() {
  const settings = await getSettings();
  const paragraphs = (settings.aboutText || "")
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
  const number = formatNumber(settings.whatsappNumber);

  return (
    <section className="section container">
      <div className="about">
        <div>
          <p className="eyebrow">About</p>
          <h1>3D printing, done locally</h1>
          {paragraphs.length > 0 ? (
            paragraphs.map((p, i) => <p key={i}>{p}</p>)
          ) : (
            <p>About text coming soon — edit it in the admin under Site settings.</p>
          )}
        </div>
        <aside className="about__side">
          <h2>Where we are</h2>
          <p className="side-note">{settings.location}</p>

          <h2>WhatsApp</h2>
          <p className="side-number">
            <a href={customBuildLink(settings)} target="_blank" rel="noopener noreferrer">
              {number}
            </a>
          </p>
          <WhatsAppButton href={customBuildLink(settings)} variant="ghost">
            Message us
          </WhatsAppButton>

          {settings.socials.length > 0 && (
            <>
              <h2>Elsewhere</h2>
              <ul className="side-links">
                {settings.socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer">{s.label} ↗</a>
                  </li>
                ))}
              </ul>
            </>
          )}
        </aside>
      </div>
    </section>
  );
}
