import { site } from "@/config/site";

export function waLink(settings, message) {
  return `https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function productOrderLink(settings, product) {
  const productUrl = `${site.siteUrl}/products/${product.slug}`;
  const message = `Hi! I'm interested in this 3D model: ${product.name} (${product.priceDisplay}) — ${productUrl}`;
  return waLink(settings, message);
}

export function customBuildLink(settings) {
  return waLink(settings, settings.customBuildMessage);
}
