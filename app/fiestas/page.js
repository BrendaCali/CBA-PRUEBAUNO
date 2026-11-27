"use client";
import Shell from "@/components/Shell";
import { FIESTAS } from "@/lib/data";

// Combinaciones de colores de aguayo, una por pueblo.
const COLORES = [
  ["#C2275F", "#1FB5A9"],
  ["#1FB5A9", "#2A2150"],
  ["#F2B134", "#C2275F"],
];

// Pantalla 7 · Calendario de fiestas
export default function Fiestas() {
  return (
    <Shell>
      {() => (
        <>
          <h1 className="page-title rise">Fiestas de los pueblos</h1>
          <p className="page-sub rise" style={{ animationDelay: "30ms" }}>
            Tradiciones que casi nadie conoce, ni siquiera los cochabambinos.
          </p>
          <div className="grid">
            {FIESTAS.map((f, i) => (
              <article key={f.id} className="card rise" style={{ animationDelay: `${60 + i * 60}ms` }}>
                <div className="banda" style={{ "--c1": COLORES[i % 3][0], "--c2": COLORES[i % 3][1] }}>
                  <span>{f.pueblo}</span>
                </div>
                <div className="card-body" style={{ gap: 6, padding: "18px 20px 22px" }}>
                  <h2 className="card-title">{f.nombre}</h2>
                  <p className="small"><strong>Fecha:</strong> {f.fecha}</p>
                  <p className="small"><strong>Lugar:</strong> {f.lugar}</p>
                  <p className="small"><strong>Qué se hace:</strong> {f.queSeHace}</p>
                  <p className="small"><strong>Qué comer:</strong> {f.platos}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="nota" style={{ marginTop: 30 }}>
            Las fechas pueden cambiar cada año. Datos por confirmar con alcaldes y dirigentes.
          </p>
        </>
      )}
    </Shell>
  );
}
