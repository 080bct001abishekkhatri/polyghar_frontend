"use client";

import { useEffect, useRef, useState } from "react";

const MODEL_VIEWER_CDN =
  "https://cdn.jsdelivr.net/npm/@google/model-viewer@4.3.1/dist/model-viewer.min.js";

// Interactive 360° viewer for .glb files, powered by Google's <model-viewer>.
// The library is loaded from a CDN only when a product actually has a 3D file.
export default function ModelViewer({ src, alt }) {
  const [status, setStatus] = useState("loading"); // loading | ready | error
  const hostRef = useRef(null);

  // 1. Load the viewer library once.
  useEffect(() => {
    let cancelled = false;

    const fail = () => !cancelled && setStatus("error");

    if (window.customElements?.get("model-viewer")) {
      setStatus("ready");
      return;
    }

    let script = document.querySelector(`script[src="${MODEL_VIEWER_CDN}"]`);
    if (!script) {
      script = document.createElement("script");
      script.type = "module";
      script.src = MODEL_VIEWER_CDN;
      script.addEventListener("error", fail);
      document.head.appendChild(script);
    } else {
      script.addEventListener("error", fail);
    }

    // whenDefined resolves however the script finished loading — more
    // reliable than listening for the load event alone.
    window.customElements
      .whenDefined("model-viewer")
      .then(() => !cancelled && setStatus("ready"))
      .catch(fail);

    // If the CDN is blocked or very slow, stop showing "Loading" forever.
    const timeout = setTimeout(() => {
      if (!cancelled && !window.customElements.get("model-viewer")) fail();
    }, 15000);

    return () => {
      cancelled = true;
      clearTimeout(timeout);
      script?.removeEventListener("error", fail);
    };
  }, []);

  // 2. Build the element manually once the library is ready. Setting
  //    attributes directly avoids any framework quirks with custom tags.
  useEffect(() => {
    if (status !== "ready" || !hostRef.current) return;
    const host = hostRef.current;
    host.innerHTML = "";

    const viewer = document.createElement("model-viewer");
    const attrs = {
      src,
      alt,
      "camera-controls": "",
      "auto-rotate": "",
      "auto-rotate-delay": "0",
      "rotation-per-second": "25deg",
      "shadow-intensity": "0.6",
      exposure: "1.05",
      "interaction-prompt": "none",
      "touch-action": "pan-y",
    };
    Object.entries(attrs).forEach(([k, v]) => viewer.setAttribute(k, v));
    viewer.style.width = "100%";
    viewer.style.height = "100%";
    viewer.style.background = "transparent";

    const onError = () => setStatus("error");
    viewer.addEventListener("error", onError);
    host.appendChild(viewer);

    return () => {
      viewer.removeEventListener("error", onError);
      host.innerHTML = "";
    };
  }, [status, src, alt]);

  if (status === "error") {
    return (
      <div className="mv-loading">
        <p>Couldn&apos;t load the 3D view.</p>
        <p>
          <a href={src} target="_blank" rel="noopener noreferrer">
            Open the 3D file directly
          </a>
        </p>
      </div>
    );
  }

  if (status === "loading") {
    return <div className="mv-loading">Loading 3D viewer…</div>;
  }

  return <div ref={hostRef} className="mv-host" />;
}
