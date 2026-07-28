"use client";

import { useEffect, useState } from "react";

const MODEL_VIEWER_CDN =
  "https://cdn.jsdelivr.net/npm/@google/model-viewer@4.1.0/dist/model-viewer.min.js";

// Interactive 360° viewer for .glb files, powered by Google's <model-viewer>.
// Loaded from a CDN only when a product actually has a 3D preview.
export default function ModelViewer({ src, alt }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.customElements?.get("model-viewer")) {
      setReady(true);
      return;
    }
    let script = document.querySelector(`script[src="${MODEL_VIEWER_CDN}"]`);
    if (!script) {
      script = document.createElement("script");
      script.type = "module";
      script.src = MODEL_VIEWER_CDN;
      document.head.appendChild(script);
    }
    const onLoad = () => setReady(true);
    script.addEventListener("load", onLoad);
    return () => script.removeEventListener("load", onLoad);
  }, []);

  if (!ready) {
    return <div className="mv-loading">Loading 3D viewer…</div>;
  }

  return (
    <model-viewer
      src={src}
      alt={alt}
      camera-controls="true"
      auto-rotate="true"
      auto-rotate-delay="0"
      rotation-per-second="25deg"
      shadow-intensity="0.6"
      exposure="1.05"
      interaction-prompt="none"
      style={{ width: "100%", height: "100%", background: "transparent" }}
    />
  );
}
