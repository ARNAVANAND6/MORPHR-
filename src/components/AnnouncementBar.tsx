"use client";

import Link from "next/link";
import { useState } from "react";
import type { Offer } from "@/lib/offers";

/** Endless scrolling strip of offers. Stops on hover, on keyboard focus and with the pause button. */
export function AnnouncementBar({ offers }: { offers: Offer[] }) {
  const [paused, setPaused] = useState(false);
  return (
    <section className="announce" aria-label="Offers">
      <div
        className="announce-view"
        // Tabbing to a link stops the strip at its start (see CSS); bring that link into view, then reset.
        onFocus={(e) => {
          if (e.target.matches(":focus-visible")) e.target.scrollIntoView({ inline: "center", block: "nearest", behavior: "instant" });
        }}
        onBlur={(e) => {
          e.currentTarget.scrollLeft = 0;
        }}
      >
        <div className={`announce-track ${paused ? "is-paused" : ""}`}>
          {/* The second copy makes the loop seamless; it is hidden from keyboards and screen readers. */}
          {[false, true].map((copy) => (
            <ul key={String(copy)} className="announce-group" aria-hidden={copy || undefined}>
              {offers.map((o) => (
                <li key={o.text}>
                  <span className="spark" aria-hidden>✸</span>
                  <span>{o.text}</span>
                  {o.pill && <span className="announce-pill">{o.pill}</span>}
                  {o.link && (
                    <Link href={o.link.href} className="announce-link" tabIndex={copy ? -1 : undefined}>
                      {o.link.label} <span aria-hidden>↗</span>
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <button
        type="button"
        className="announce-toggle"
        aria-label={paused ? "Play moving offers" : "Pause moving offers"}
        onClick={() => setPaused(!paused)}
      >
        <svg viewBox="0 0 12 12" width="12" height="12" fill="currentColor" aria-hidden>
          <path d={paused ? "M2 0l10 6-10 6z" : "M1 0h3.5v12H1zM7.5 0H11v12H7.5z"} />
        </svg>
      </button>
    </section>
  );
}
