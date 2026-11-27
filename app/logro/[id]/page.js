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
  const [nfcSoportado, setNfcSoportado] = useState(false);
  const fileRef = useRef(null);

  useEffect(() => setNfcSoportado("NDEFReader" in window), []);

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
          <div className="stack rise" style={{ maxWidth: 580, margin: "24px auto 0", textAlign: "center", alignItems: "center", gap: 22 }}>
            <div className="nfc" aria-hidden="true">
              <span className="nfc-onda" />
              <span className="nfc-onda" />
              <span className="nfc-onda" />
              <span className="nfc-centro">NFC</span>
            </div>
            <h1 className="lugar-title">{lugar.nombre}</h1>
            <p className="muted" style={{ maxWidth: "40ch" }}>
              Pasa el celular por el tag del lugar para ganar el logro <strong style={{ color: "var(--maiz)" }}>{lugar.logro}</strong>.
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
          <div className="logro-ok stack" style={{ maxWidth: 580, margin: "24px auto 0", textAlign: "center", alignItems: "center", gap: 18 }}>
            <div className="sello" aria-hidden="true"><span>★</span></div>
            <p className="muted" style={{ fontWeight: 700 }}>
              {resultado.nuevo ? "Logro desbloqueado" : "Ya tenías este logro"}
            </p>
            <h1 className="logro-titulo">{lugar.logro}</h1>
            <p className="muted">{lugar.nombre}</p>

            {resultado.desc ? (
              resultado.desc.ok ? (
                <div className="info info-green rise" style={{ textAlign: "left", width: "100%", animationDelay: "380ms" }}>
                  <div className="info-ico" style={{ background: "var(--turquesa)" }} aria-hidden="true">%</div>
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
