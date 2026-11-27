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
            <div className="pase-wrap pop">
              <div className="tk-card pase">
                <div className="pase-top">
                  <span className="badge badge-green" style={{ alignSelf: "flex-start" }}>Activo hoy</span>
                  <h2>{lugar?.descuento?.titulo}</h2>
                  <p className="muted">{lugar?.nombre} · {lugar?.descuento?.detalle}</p>
                </div>
                <div className="pase-pie">
                  <span className="small muted">Para el personal de boletería</span>
                  <span className="pase-nombre">{user.apodo}</span>
                  <span className="small">Obtenido el {new Date(d.at).toLocaleString("es-BO")}</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="panel rise" style={{ padding: 28 }}>
              <div className="stack">
                <p style={{ fontSize: 20, fontWeight: 700 }}>
                  {d ? "Tu descuento anterior ya venció. Puedes ganar otro." : "Aún no tienes un descuento hoy."}
                </p>
                <p className="muted">Escanea el tag de la boletería del teleférico para recibirlo. Hay uno por usuario cada 24 horas.</p>
                <Link className="btn btn-primary" href="/lugar/teleferico" style={{ alignSelf: "flex-start" }}>Ir al teleférico</Link>
              </div>
            </div>
          )}

          {activo ? (
            <p className="small muted" style={{ marginTop: 22, textAlign: "center" }}>
              Podrás usar otro descuento en {formato(espera)}.
            </p>
          ) : null}
          <p className="nota" style={{ marginTop: 22 }}>
            El descuento lo paga la alcaldía; la app no maneja pagos.
          </p>
        </div>
      )}
    </Shell>
  );
}
