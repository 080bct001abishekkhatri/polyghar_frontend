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
    description: `Original 3D models built in Blender in ${s.location}. Ordered directly over WhatsApp.`,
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
