"use client";
import { useEffect, useState } from "react";
import Shell from "@/components/Shell";
import HeroValle from "@/components/HeroValle";
import TiltCard from "@/components/TiltCard";
import Ilustracion from "@/components/Ilustracion";
import { CATEGORIAS, LUGARES } from "@/lib/data";
import { getLogros } from "@/lib/store";

const PALABRAS = ["Qué", "visitar", "en", "Cochabamba"];
const RETARDOS = [0, 90, 160, 220];

// Pantalla 2 · Catálogo
export default function Catalogo() {
  const [cat, setCat] = useState("lugar");
  const [logros, setLogros] = useState([]);
  useEffect(() => setLogros(getLogros()), []);

  const items = LUGARES.filter((l) => l.categoria === cat);
  const indice = Math.max(0, CATEGORIAS.findIndex((c) => c.id === cat));
  const varios = items.length > 1;

  return (
    <Shell bare tono="noche">
      {(user) => (
        <div className="noche">
          <HeroValle>
            <h1>
              {PALABRAS.map((p, i) => (
                <span key={p} className="wm">
                  <span className="w" style={{ "--i": i }}>{p}</span>
                </span>
              ))}
            </h1>
            <p>Hola, {user.apodo}. Elige un lugar para ver su logro, su descuento y cómo llegar.</p>
            <div className="aguayo" aria-hidden="true" />
          </HeroValle>

          <div className="container">
            <div className="tabs-wrap">
              <div className="tabs" role="tablist" aria-label="Categorías">
                <span className="tabs-ind" style={{ transform: `translateX(${indice * 100}%)` }} aria-hidden="true" />
                {CATEGORIAS.map((c) => (
                  <button
                    key={c.id}
                    role="tab"
                    className="tab"
                    aria-selected={cat === c.id}
                    onClick={() => setCat(c.id)}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="tk-grid" role="tabpanel">
              {items.map((l, i) => {
                const hecho = logros.some((x) => x.placeId === l.id);
                const clase = !varios ? "tk-solo" : i === 0 ? "tk-feat" : "tk-side";
                return (
                  <TiltCard key={l.id} href={`/lugar/${l.id}`} className={clase} delay={RETARDOS[i] ?? 220}>
                    <div className="tk-media">
                      <Ilustracion lugar={l} />
                    </div>
                    <div className="tk-body">
                      <div>
                        <h2 className="tk-title">{l.nombre}</h2>
                        <p className="tk-zona">{l.zona}</p>
                      </div>
                      <div className="tk-tags">
                        {l.logro ? <span className="tag tag-logro">Logro</span> : null}
                        {l.descuento ? <span className="tag tag-desc">Descuento</span> : null}
                        {l.collage ? <span className="tag tag-collage">Collage</span> : null}
                        {hecho ? <span className="tag tag-hecho">Logrado</span> : null}
                      </div>
                    </div>
                  </TiltCard>
                );
              })}
            </div>

            <p className="nota">Datos de ejemplo: lo que está entre [corchetes] se confirma con la alcaldía.</p>
          </div>
        </div>
      )}
    </Shell>
  );
}
