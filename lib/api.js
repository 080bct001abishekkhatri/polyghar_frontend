import { site } from "@/config/site";

const API = process.env.NEXT_PUBLIC_API_URL || site.apiUrl;

async function get(path) {
  try {
    const res = await fetch(`${API}${path}`, { cache: "no-store" });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    // Backend unreachable — pages show a friendly message instead of crashing.
    return null;
  }
}

export async function getProducts() {
  const data = await get("/api/products/");
  return data ? data.products : null;
}

export function getProduct(slug) {
  return get(`/api/products/${slug}/`);
}

// Fallbacks keep the site presentable even if the backend is down.
const FALLBACK_SETTINGS = {
  brandName: "PolyGhar",
  tagline: "3D printing — ready-made designs & custom orders",
  location: "Bhaktapur, Nepal",
  whatsappNumber: "9779845680130",
  customBuildMessage: "Hi! I'd like a custom 3D print. Here's what I need: ",
  aboutText: "",
  socials: [],
};

export async function getSettings() {
  return (await get("/api/settings/")) || FALLBACK_SETTINGS;
}
