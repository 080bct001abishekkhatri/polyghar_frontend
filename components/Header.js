import Link from "next/link";
import { getSettings } from "@/lib/api";

const links = [
  { href: "/shop", label: "Shop" },
  { href: "/custom", label: "Custom Prints" },
  { href: "/about", label: "About" },
];

export default async function Header() {
  const settings = await getSettings();
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link href="/" className="wordmark">
          {settings.brandName}
          <span className="wordmark__dot">.</span>
        </Link>
        <nav className="site-nav">
          {links.map((l) => (
            <Link key={l.href} href={l.href}>{l.label}</Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
