import { getProduct } from "@/lib/api";

// Serves a product's 3D preview file through THIS site instead of linking
// straight to the backend. Two reasons:
//  1. Browsers block cross-site file downloads made by JavaScript unless the
//     other server sends permission headers — and static file servers
//     (like PythonAnywhere's /media/ mapping) don't send them.
//  2. It keeps the backend address out of the page source.
export const dynamic = "force-dynamic";

export async function GET(request, { params }) {
  const { slug } = await params;
  const product = await getProduct(slug);

  if (!product || !product.modelUrl) {
    return new Response("Not found", { status: 404 });
  }

  let upstream;
  try {
    upstream = await fetch(product.modelUrl, { cache: "no-store" });
  } catch {
    return new Response("Backend unreachable", { status: 502 });
  }

  if (!upstream.ok) {
    return new Response("Model file missing", { status: 502 });
  }

  const isGltfJson = product.modelUrl.toLowerCase().endsWith(".gltf");

  return new Response(upstream.body, {
    headers: {
      "Content-Type": isGltfJson ? "model/gltf+json" : "model/gltf-binary",
      "Cache-Control": "public, max-age=300",
    },
  });
}
