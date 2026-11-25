"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import Shell from "@/components/Shell";
import { getLugar } from "@/lib/data";
import { addFoto, addLogro, reducirImagen, usarDescuento } from "@/lib/store";

// Pantalla 4 · Logro obtenido
// El tag NFC guarda la dirección /logro/<id>?t=1. Al acercarlo, Chrome abre esa
// dirección y el logro se gana solo. También hay botón de prueba y lectura NFC directa.
export default function Logro() {
  const { id } = useParams();
  const lugar = getLugar(id);
  const [resultado, setResultado] = useState(null);
  const [nfcMsg, setNfcMsg] = useState("");
  const [fotoOk, setFotoOk] = useState(false);
  const fileRef = useRef(null);
  const nfcSoportado = typeof window !== "undefined" && "NDEFReader" in window;

  const completar = useCallback(() => {
    if (!lugar) return;
    const r = addLogro(lugar.id);
    const desc = lugar.descuento ? usarDescuento(lugar.id) : null;
    setResultado({ ...r, desc });
  }, [lugar]);

  // Si llegó desde el tag (?t=1), se completa solo.
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("t") === "1") completar();
  }, [completar]);

  async function leerNfc() {
    setNfcMsg("Acerca el celular al tag…");
    try {
      const reader = new window.NDEFReader();
      await reader.scan();
      reader.onreading = (ev) => {
        const textos = ev.message.records.map((rec) =>
          new TextDecoder(rec.encoding || "utf-8").decode(rec.data)
        );
        if (textos.some((t) => t.includes(`/logro/${id}`) || t.includes(`cba:${id}`))) {
          completar();
        } else {
          setNfcMsg("Ese tag no es de este lugar.");
        }
      };
      reader.onreadingerror = () => setNfcMsg("No pudimos leer el tag. Prueba otra vez.");
    } catch {
      setNfcMsg("No se pudo activar el NFC. Revisa que esté encendido y permitido en Chrome.");
    }
  }

  async function subirFoto(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    addFoto(id, await reducirImagen(file));
    setFotoOk(true);
  }

  return (
    <Shell>
      {() =>
        !lugar || !lugar.logro ? (
          <>
            <h1 className="page-title">Este lugar no tiene logro</h1>
            <Link className="btn btn-outline" href="/catalogo">Volver al catálogo</Link>
          </>
        ) : !resultado ? (
          <div className="stack rise" style={{ maxWidth: 560, margin: "0 auto", textAlign: "center", alignItems: "center", gap: 20 }}>
            <h1 style={{ fontSize: 36 }}>{lugar.nombre}</h1>
            <p className="muted">
              Pasa el celular por el tag NFC del lugar para ganar el logro
              <strong> “{lugar.logro}”</strong>.
            </p>
            {nfcSoportado ? (
              <button className="btn btn-primary" onClick={leerNfc}>Leer tag NFC</button>
            ) : (
              <p className="nota">Este dispositivo no lee NFC desde el navegador (solo Android con Chrome).</p>
            )}
            {nfcMsg ? <p role="status" className="small muted">{nfcMsg}</p> : null}
            <button className="btn btn-ghost" onClick={completar}>Simular escaneo (prueba / QR)</button>
            <Link href={`/lugar/${lugar.id}`} className="small muted">← Volver al lugar</Link>
          </div>
        ) : (
          <div className="stack pop" style={{ maxWidth: 560, margin: "0 auto", textAlign: "center", alignItems: "center", gap: 18 }}>
            <div className="info-ico" style={{ width: 88, height: 88, fontSize: 44, background: "var(--gold)" }} aria-hidden="true">★</div>
            <p className="small muted" style={{ letterSpacing: ".08em", fontWeight: 700 }}>
              {resultado.nuevo ? "LOGRO DESBLOQUEADO" : "YA TENÍAS ESTE LOGRO"}
            </p>
            <h1 style={{ fontSize: 40 }}>{lugar.logro}</h1>
            <p className="muted">{lugar.nombre}</p>

            {resultado.desc ? (
              resultado.desc.ok ? (
                <div className="info info-green" style={{ textAlign: "left", width: "100%" }}>
                  <div className="info-ico" style={{ background: "var(--green)", color: "#fff" }} aria-hidden="true">%</div>
                  <div>
                    <strong>{lugar.descuento.titulo}</strong>
                    <p className="small muted">Muéstralo en boletería. Vuelve a estar disponible en 24 horas.</p>
                  </div>
                </div>
              ) : (
                <p className="nota">Ya usaste tu descuento de hoy. Podrás usar otro en unas {Math.ceil(resultado.desc.left / 3600000)} h.</p>
              )
            ) : null}

            <input ref={fileRef} type="file" accept="image/*" capture="environment" hidden onChange={subirFoto} />
            <button className="btn btn-outline" onClick={() => fileRef.current?.click()} disabled={fotoOk}>
              {fotoOk ? "Foto guardada en tu bitácora" : "Sacarme una foto aquí"}
            </button>
            <div className="row" style={{ gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
              <Link className="btn btn-primary" href="/bitacora">Ver mi bitácora</Link>
              {resultado.desc?.ok ? <Link className="btn btn-ghost" href="/descuento">Ver descuento</Link> : null}
            </div>
          </div>
        )
      }
    </Shell>
  );
}
