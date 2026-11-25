"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import Shell from "@/components/Shell";
import Foto from "@/components/Foto";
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
            <Link href="/catalogo" className="small muted" style={{ display: "inline-block", marginBottom: 16 }}>
              ← Volver al catálogo
            </Link>
            <div className="two-col">
              <div className="card fade">
                <Foto label={lugar.nombre} height={380} />
              </div>

              <div className="stack">
                <div className="rise">
                  <h1 style={{ fontSize: 36, fontWeight: 700 }}>{lugar.nombre}</h1>
                  <p className="muted" style={{ marginTop: 4 }}>{lugar.zona}</p>
                  <p style={{ marginTop: 12 }}>{lugar.resumen}</p>
                </div>

                <div className="stack rise" style={{ animationDelay: "40ms" }}>
                  {lugar.logro ? (
                    <div className="info info-gold">
                      <div className="info-ico" style={{ background: "var(--gold)" }} aria-hidden="true">★</div>
                      <div>
                        <strong>Logro: {lugar.logro}</strong>
                        <p className="small muted">Pasa tu celular por el tag del lugar.</p>
                      </div>
                    </div>
                  ) : null}
                  {lugar.collage ? (
                    <div className="info info-green">
                      <div className="info-ico" style={{ background: "var(--green)", color: "#fff" }} aria-hidden="true">▦</div>
                      <div>
                        <strong style={{ color: "#1F4D38" }}>Collage para compartir</strong>
                        <p className="small muted">Con tus fotos, el hashtag y un QR.</p>
                      </div>
                    </div>
                  ) : null}
                  <div className={`info ${lugar.descuento ? "info-green" : "info-dashed"}`}>
                    <div className="info-ico" style={lugar.descuento ? { background: "var(--green)", color: "#fff" } : { border: "1.5px dashed var(--line)" }} aria-hidden="true">%</div>
                    <div>
                      <strong>{lugar.descuento ? lugar.descuento.titulo : "Sin descuento en este lugar"}</strong>
                      <p className="small muted">
                        {lugar.descuento ? lugar.descuento.detalle : "Los descuentos los define la alcaldía."}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="row small rise" style={{ animationDelay: "90ms", justifyContent: "space-between" }}>
                  <span className="muted">Horario</span>
                  <strong>{lugar.horario}</strong>
                </div>

                <div className="stack rise" style={{ animationDelay: "130ms" }}>
                  <a className="btn btn-outline" href={lugar.mapsUrl} target="_blank" rel="noreferrer">
                    Cómo llegar · Google Maps
                  </a>
                  {lugar.logro ? (
                    <Link className="btn btn-primary" href={`/logro/${lugar.id}`}>
                      Estoy aquí · Escanear tag
                    </Link>
                  ) : null}
                </div>
              </div>
            </div>
          </>
        )
      }
    </Shell>
  );
}
