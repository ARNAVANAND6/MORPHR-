"use client";

import { useRef, useState } from "react";
import { photoUrl } from "@/lib/kit-photos";

/** Photo gallery on a kit page: swipe, use the arrows, or pick a thumbnail. */
export function KitGallery({ name, photos }: { name: string; photos: string[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const many = photos.length > 1;

  function show(index: number) {
    const el = track.current;
    if (!el) return;
    const next = (index + photos.length) % photos.length;
    el.scrollTo({ left: next * el.clientWidth });
  }

  function onScroll() {
    const el = track.current;
    if (el && el.clientWidth) setCurrent(Math.round(el.scrollLeft / el.clientWidth));
  }

  return (
    <div className="gallery" role="group" aria-label={`Photos of ${name}`}>
      <div className="kit-hero">
        <div className="gallery-track" ref={track} onScroll={onScroll} tabIndex={many ? 0 : undefined}>
          {photos.map((src, i) => (
            <img
              key={src}
              src={photoUrl(src, 1000)}
              alt={many ? `${name}, photo ${i + 1} of ${photos.length}` : name}
              loading={i === 0 ? "eager" : "lazy"}
              referrerPolicy="no-referrer"
            />
          ))}
        </div>
        {many && (
          <>
            <button type="button" className="gallery-arrow gallery-prev" aria-label="Previous photo" onClick={() => show(current - 1)}>←</button>
            <button type="button" className="gallery-arrow gallery-next" aria-label="Next photo" onClick={() => show(current + 1)}>→</button>
            <span className="gallery-count" aria-hidden="true">{current + 1} / {photos.length}</span>
          </>
        )}
      </div>
      {many && (
        <div className="gallery-thumbs">
          {photos.map((src, i) => (
            <button
              key={src}
              type="button"
              aria-label={`Show photo ${i + 1}`}
              aria-current={i === current ? "true" : undefined}
              onClick={() => show(i)}
            >
              <img src={photoUrl(src, 200)} alt="" referrerPolicy="no-referrer" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
