"use client";

import { useState } from "react";
import Image from "next/image";
import ModelViewer from "./ModelViewer";

// Product gallery: click thumbnails to switch photos; if the product has a
// .glb preview, an extra "360°" tab lets buyers spin the model around.
export default function ProductGallery({ images, title, modelUrl, slug }) {
  // Load the 3D file through our own site (see app/model/[slug]/route.js)
  // so the browser treats it as same-origin and doesn't block it.
  const modelSrc = modelUrl ? `/model/${slug}` : null;
  const [active, setActive] = useState(0); // number = photo index, "3d" = viewer
  const hasImages = images && images.length > 0;

  if (!hasImages && !modelUrl) {
    return <div className="gallery"><div className="gallery__main" /></div>;
  }

  return (
    <div className="gallery">
      <div className="gallery__main">
        {active === "3d" ? (
          <ModelViewer src={modelSrc} alt={`${title} — interactive 3D view`} />
        ) : (
          hasImages && (
            <Image
              src={images[active]}
              alt={`${title} — image ${active + 1}`}
              fill
              sizes="(max-width: 900px) 100vw, 55vw"
              priority
            />
          )
        )}
      </div>
      {(images.length > 1 || modelUrl) && (
        <div className="gallery__thumbs">
          {modelUrl && (
            <button
              type="button"
              className={`gallery__thumb gallery__thumb--3d ${active === "3d" ? "is-active" : ""}`}
              onClick={() => setActive("3d")}
              aria-label="Interactive 360° view"
            >
              <span>360°</span>
            </button>
          )}
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              className={`gallery__thumb ${i === active ? "is-active" : ""}`}
              onClick={() => setActive(i)}
              aria-label={`Show image ${i + 1}`}
            >
              <Image src={src} alt="" fill sizes="120px" />
            </button>
          ))}
        </div>
      )}
      {active === "3d" && (
        <p className="gallery__hint">Drag to spin · scroll/pinch to zoom</p>
      )}
    </div>
  );
}
