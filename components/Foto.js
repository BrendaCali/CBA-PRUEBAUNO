"use client";
import { useState } from "react";

// Marcador de foto hasta que el equipo suba las reales.
// Con `shimmer`: estado de carga suave mientras no hay imagen real, y fundido al cargar una.
export default function Foto({ label, src, height = 200, alt = "", shimmer = false }) {
  const [listo, setListo] = useState(false);

  if (src && !shimmer) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img className="foto-img" src={src} alt={alt || label} style={{ height }} />;
  }

  if (src) {
    return (
      <div className="foto-wrap" style={{ height }}>
        {!listo ? <div className="foto foto-shimmer" aria-hidden="true" /> : null}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="foto-img foto-fade"
          data-listo={listo}
          src={src}
          alt={alt || label}
          onLoad={() => setListo(true)}
        />
      </div>
    );
  }

  return (
    <div
      className={`foto${shimmer ? " foto-shimmer" : ""}`}
      style={{ height }}
      role="img"
      aria-label={`Foto pendiente: ${label}`}
    >
      FOTO · {String(label).toUpperCase()}
    </div>
  );
}
