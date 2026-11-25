"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Shell from "@/components/Shell";
import { getLugar } from "@/lib/data";
import { descuentoEsperaMs, getDescuento } from "@/lib/store";

function formato(ms) {
  const h = Math.floor(ms / 3600000);
  const m = Math.floor((ms % 3600000) / 60000);
  return `${h} h ${String(m).padStart(2, "0")} min`;
}

// Pantalla 5 · Descuento del día
export default function Descuento() {
  const [d, setD] = useState(null);
  const [espera, setEspera] = useState(0);

  useEffect(() => {
    const tick = () => {
      setD(getDescuento());
      setEspera(descuentoEsperaMs());
    };
    tick();
    const t = setInterval(tick, 30000);
    return () => clearInterval(t);
  }, []);

  const lugar = d ? getLugar(d.placeId) : null;
  const activo = d && espera > 0;

  return (
    <Shell>
      {(user) => (
        <div style={{ maxWidth: 560, margin: "0 auto" }}>
          <h1 className="page-title rise">Descuento del día</h1>
          {activo ? (
            <div className="card pop" style={{ padding: 28 }}>
              <div className="stack" style={{ gap: 12 }}>
                <span className="badge badge-done" style={{ alignSelf: "flex-start" }}>Activo hoy</span>
                <h2 style={{ fontSize: 28 }}>{lugar?.descuento?.titulo}</h2>
                <p className="muted">{lugar?.nombre} · {lugar?.descuento?.detalle}</p>
                <div className="info info-gold">
                  <div>
                    <p className="small muted">Para el personal de boletería</p>
                    <strong style={{ fontSize: 20 }}>{user.apodo}</strong>
                    <p className="small">Obtenido el {new Date(d.at).toLocaleString("es-BO")}</p>
                  </div>
                </div>
                <p className="small muted">Podrás usar otro descuento en {formato(espera)}.</p>
              </div>
            </div>
          ) : (
            <div className="card rise" style={{ padding: 28 }}>
              <div className="stack">
                <p>{d ? "Tu descuento anterior ya venció. Puedes ganar otro." : "Aún no tienes un descuento hoy."}</p>
                <p className="muted">Escanea el tag de la boletería del teleférico para recibirlo. Hay uno por usuario cada 24 horas.</p>
                <Link className="btn btn-primary" href="/lugar/teleferico">Ir al teleférico</Link>
              </div>
            </div>
          )}
          <p className="nota" style={{ marginTop: 20 }}>
            El descuento lo paga la alcaldía; la app no maneja pagos.
          </p>
        </div>
      )}
    </Shell>
  );
}
