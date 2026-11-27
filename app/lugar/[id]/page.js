"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import Shell from "@/components/Shell";
import Ilustracion from "@/components/Ilustracion";
import { getLugar } from "@/lib/data";

// Pantalla 3 · Detalle del lugar
export default function Lugar() {
  const { id } = useParams();
  const lugar = getLugar(id);

  return (
    <Shell>
      {() =>
        !lugar ? (
          <>
            <h1 className="page-title">No encontramos ese lugar</h1>
            <Link className="btn btn-outline" href="/catalogo">Volver al catálogo</Link>
          </>
        ) : (
          <>
            <Link href="/catalogo" className="atras">← Volver al catálogo</Link>
            <div className="two-col">
              <div className="visual fade">
                <Ilustracion lugar={lugar} />
                {lugar.credito ? <span className="credito">{lugar.credito}</span> : null}
              </div>

              <div className="stack" style={{ gap: 18 }}>
                <div className="rise">
                  <h1 className="lugar-title">{lugar.nombre}</h1>
                  <p className="muted" style={{ marginTop: 8 }}>{lugar.zona}</p>
                  <p style={{ marginTop: 14, maxWidth: "52ch" }}>{lugar.resumen}</p>
                </div>

                <div className="stack rise" style={{ animationDelay: "50ms" }}>
                  {lugar.logro ? (
                    <div className="info info-gold">
                      <div className="info-ico" style={{ background: "var(--maiz)" }} aria-hidden="true">★</div>
                      <div>
                        <strong>Logro: {lugar.logro}</strong>
                        <p className="small muted">Pasa tu celular por el tag del lugar.</p>
                      </div>
                    </div>
                  ) : null}
                  {lugar.collage ? (
                    <div className="info info-green">
                      <div className="info-ico" style={{ background: "var(--turquesa)" }} aria-hidden="true">▦</div>
                      <div>
                        <strong>Collage para compartir</strong>
                        <p className="small muted">Con tus fotos, el hashtag y un QR.</p>
                      </div>
                    </div>
                  ) : null}
                  <div className="info info-dashed">
                    <div className="info-ico" style={{ background: lugar.descuento ? "var(--magenta)" : "transparent", color: lugar.descuento ? "#fff" : "var(--suave)", border: lugar.descuento ? "none" : "1.5px dashed var(--borde)" }} aria-hidden="true">%</div>
                    <div>
                      <strong>{lugar.descuento ? lugar.descuento.titulo : "Sin descuento en este lugar"}</strong>
                      <p className="small muted">
                        {lugar.descuento ? lugar.descuento.detalle : "Los descuentos los define la alcaldía."}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="row small rise" style={{ animationDelay: "100ms", justifyContent: "space-between", borderTop: "1px dotted var(--borde)", paddingTop: 14 }}>
                  <span className="muted">Horario</span>
                  <strong>{lugar.horario}</strong>
                </div>

                <div className="row rise" style={{ animationDelay: "140ms", flexWrap: "wrap" }}>
                  {lugar.logro ? (
                    <Link className="btn btn-primary" href={`/logro/${lugar.id}`}>Estoy aquí · Escanear tag</Link>
                  ) : null}
                  <a className="btn btn-outline" href={lugar.mapsUrl} target="_blank" rel="noreferrer">
                    Cómo llegar · Google Maps
                  </a>
                </div>
              </div>
            </div>
          </>
        )
      }
    </Shell>
  );
}
