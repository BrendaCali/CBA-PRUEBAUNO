"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Shell from "@/components/Shell";
import Foto from "@/components/Foto";
import { CATEGORIAS, LUGARES } from "@/lib/data";
import { getLogros } from "@/lib/store";

// Pantalla 2 · Catálogo
export default function Catalogo() {
  const [cat, setCat] = useState("lugar");
  const [logros, setLogros] = useState([]);
  useEffect(() => setLogros(getLogros()), []);

  const items = LUGARES.filter((l) => l.categoria === cat);

  return (
    <Shell>
      {(user) => (
        <>
          <h1 className="page-title rise">Qué visitar en Cochabamba</h1>
          <p className="page-sub rise" style={{ animationDelay: "30ms" }}>
            Hola, {user.apodo}. Elige un lugar para ver su logro, su descuento y cómo llegar.
          </p>

          <div className="chips" style={{ marginBottom: 24 }} role="group" aria-label="Categorías">
            {CATEGORIAS.map((c) => (
              <button key={c.id} className="chip" aria-pressed={cat === c.id} onClick={() => setCat(c.id)}>
                {c.label}
              </button>
            ))}
          </div>

          <div className="grid">
            {items.map((l, i) => {
              const hecho = logros.some((x) => x.placeId === l.id);
              return (
                <Link key={l.id} href={`/lugar/${l.id}`} className="card card-link rise" style={{ animationDelay: `${50 + i * 40}ms` }}>
                  <Foto label={l.nombre} height={160} />
                  <div className="card-body">
                    <span className="card-title">{l.nombre}</span>
                    <span className="small muted">{l.zona}</span>
                    <div className="row" style={{ gap: 8, flexWrap: "wrap" }}>
                      {l.logro ? <span className="badge badge-gold">Logro</span> : null}
                      {l.descuento ? <span className="badge badge-green">Descuento</span> : null}
                      {l.collage ? <span className="badge badge-green">Collage</span> : null}
                      {hecho ? <span className="badge badge-done">Logrado</span> : null}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
          <p className="nota" style={{ marginTop: 28 }}>
            Datos de ejemplo: lo que está entre [corchetes] se confirma con la alcaldía.
          </p>
        </>
      )}
    </Shell>
  );
}
