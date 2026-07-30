import Link from "next/link";
import { getSettings } from "@/lib/api";
import { customBuildLink, formatNumber } from "@/lib/whatsapp";

export default async function Footer() {
  const settings = await getSettings();
  const year = new Date().getFullYear();
  const number = formatNumber(settings.whatsappNumber);
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div>
          <p className="wordmark">{settings.brandName}<span className="wordmark__dot">.</span></p>
          <p className="footer-tagline">{settings.tagline} — {settings.location}</p>
        </div>
        <nav className="footer-links">
          <Link href="/shop">Shop</Link>
          <Link href="/custom">Custom Prints</Link>
          <Link href="/about">About</Link>
        </nav>
        <div className="footer-contact">
          <p className="footer-contact__label">Order on WhatsApp</p>
          <a
            className="footer-contact__number"
            href={customBuildLink(settings)}
            target="_blank"
            rel="noopener noreferrer"
          >
            {number}
          </a>
          {settings.socials.length > 0 && (
            <nav className="footer-links footer-links--social">
              {settings.socials.map((s) => (
                <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a>
              ))}
            </nav>
          )}
        </div>
      </div>
      <div className="container footer-note">
        <p>© {year} {settings.brandName}. Every order handled personally over WhatsApp.</p>
      </div>
    </footer>
  );
}
