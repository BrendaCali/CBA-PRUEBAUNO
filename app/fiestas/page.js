"use client";
import Shell from "@/components/Shell";
import Foto from "@/components/Foto";
import { FIESTAS } from "@/lib/data";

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
              <article key={f.id} className="card rise" style={{ animationDelay: `${50 + i * 40}ms` }}>
                <Foto label={f.pueblo} height={150} />
                <div className="card-body">
                  <span className="card-title">{f.nombre}</span>
                  <p className="small"><strong>Fecha:</strong> {f.fecha}</p>
                  <p className="small"><strong>Lugar:</strong> {f.lugar}</p>
                  <p className="small"><strong>Qué se hace:</strong> {f.queSeHace}</p>
                  <p className="small"><strong>Qué comer:</strong> {f.platos}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="nota" style={{ marginTop: 28 }}>
            Las fechas pueden cambiar cada año. Datos por confirmar con alcaldes y dirigentes.
          </p>
        </>
      )}
    </Shell>
  );
}
