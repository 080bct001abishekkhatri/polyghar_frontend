import Link from "next/link";
import { getSettings } from "@/lib/api";
import { customBuildLink } from "@/lib/whatsapp";

export default async function Footer() {
  const settings = await getSettings();
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div>
          <p className="wordmark">{settings.brandName}<span className="wordmark__dot">.</span></p>
          <p className="footer-tagline">{settings.tagline} — {settings.location}</p>
        </div>
        <nav className="footer-links">
          <Link href="/shop">Shop</Link>
          <Link href="/custom">Custom Builds</Link>
          <Link href="/about">About</Link>
          <a href={customBuildLink(settings)} target="_blank" rel="noopener noreferrer">WhatsApp</a>
        </nav>
        {settings.socials.length > 0 && (
          <nav className="footer-links footer-links--social">
            {settings.socials.map((s) => (
              <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a>
            ))}
          </nav>
        )}
      </div>
      <div className="container footer-note">
        <p>© {year} {settings.brandName}. Orders handled personally over WhatsApp.</p>
      </div>
    </footer>
  );
}
