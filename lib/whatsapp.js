import { site } from "@/config/site";

export function waLink(settings, message) {
  return `https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function productOrderLink(settings, product) {
  const productUrl = `${site.siteUrl}/products/${product.slug}`;
  const message = `Hi! I'd like to order this 3D print: ${product.name} (${product.priceDisplay}) — ${productUrl}`;
  return waLink(settings, message);
}

export function customBuildLink(settings) {
  return waLink(settings, settings.customBuildMessage);
}

// Turns "9779845680130" into "+977 9845680130" for showing on the page.
// Returns "" for a half-filled or placeholder number, so the site never
// displays something like "+977 9".
export function formatNumber(raw) {
  if (!raw) return "";
  const digits = String(raw).replace(/\D/g, "");
  if (digits.length < 10) return "";
  if (digits.startsWith("977")) return `+977 ${digits.slice(3)}`;
  return `+${digits}`;
}
