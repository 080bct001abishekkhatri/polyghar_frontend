import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Backdrop3D from "@/components/Backdrop3D";
import { getSettings } from "@/lib/api";

// Every page is rendered fresh so admin changes show up immediately.
export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const s = await getSettings();
  return {
    title: {
      default: `${s.brandName} — ${s.tagline}`,
      template: `%s — ${s.brandName}`,
    },
    description: `3D printing in ${s.location} — ready-made designs printed to order, or send your own design. Ordered directly over WhatsApp.`,
  };
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Backdrop3D />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
