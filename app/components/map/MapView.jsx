"use client";

import { useState } from "react";

export default function MapView({ city, lat, lon }) {
  if (!lat || !lon) return null;

  const pad = 0.1;
  const bbox = [lon - pad, lat - pad, lon + pad, lat + pad].join(",");
  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lon}`;
  const link = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=12/${lat}/${lon}`;

  const [interactive, setInteractive] = useState(false);

  return (
    <div
      className="rounded-3xl p-6 neu mt-6"
      style={{ background: "var(--surface)" }}
    >
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-xl font-semibold">Map · {city}</h3>
        <a
          href={link}
          target="_blank"
          rel="noreferrer"
          className="text-sm text-blue-600 hover:underline"
        >
          Open map
        </a>
      </div>
      <div className="relative overflow-hidden rounded-2xl border border-gray-200 shadow-inner">
        <iframe
          title={`Map of ${city}`}
          src={src}
          className="w-full"
          style={{
            height: "320px",
            border: "0",
            pointerEvents: interactive ? "auto" : "none",
            filter: interactive ? "none" : "grayscale(0.1)",
          }}
          loading="lazy"
        />
        {!interactive && (
          <button
            className="absolute inset-0 bg-black/20 text-white flex flex-col items-center justify-center gap-2 text-sm font-semibold tracking-wide"
            onClick={() => setInteractive(true)}
          >
            Scroll locked
            <span className="text-xs font-normal opacity-90">
              Click to pan & zoom
            </span>
          </button>
        )}
        {interactive && (
          <button
            className="absolute right-3 top-3 px-3 py-1 rounded-full text-xs bg-black/65 text-white backdrop-blur-sm"
            onClick={() => setInteractive(false)}
          >
            Lock scroll
          </button>
        )}
      </div>
    </div>
  );
}
