"use client";

import { useState } from "react";
import Image from "next/image";

// Simple click-to-switch image gallery for product pages.
export default function ProductGallery({ images, title }) {
  const [active, setActive] = useState(0);
  if (!images || images.length === 0) {
    return <div className="gallery"><div className="gallery__main" /></div>;
  }
  return (
    <div className="gallery">
      <div className="gallery__main">
        <Image
          src={images[active]}
          alt={`${title} — image ${active + 1}`}
          fill
          sizes="(max-width: 900px) 100vw, 55vw"
          priority
        />
      </div>
      {images.length > 1 && (
        <div className="gallery__thumbs">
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
    </div>
  );
}
