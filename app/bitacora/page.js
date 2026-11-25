"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Shell from "@/components/Shell";
import Foto from "@/components/Foto";
import { APP_NAME, HASHTAG, getLugar } from "@/lib/data";
import { addFoto, getFotos, getLogros, reducirImagen } from "@/lib/store";

function cargarImagen(src) {
  return new Promise((res, rej) => {
    const img = new Image();
    img.onload = () => res(img);
    img.onerror = rej;
    img.src = src;
  });
}

// Collage 1080x1080 con hasta 4 fotos, hashtag y recuadro para el QR.
async function armarCollage(fotos) {
  const c = document.createElement("canvas");
  c.width = 1080;
  c.height = 1080;
  const g = c.getContext("2d");
  g.fillStyle = "#F7F1E6";
  g.fillRect(0, 0, 1080, 1080);
  const sel = fotos.slice(-4);
  const celda = 480;
  const pos = [[40, 40], [560, 40], [40, 560], [560, 560]];
  for (let i = 0; i < sel.length; i++) {
    const img = await cargarImagen(sel[i].dataUrl);
    const s = Math.max(celda / img.width, celda / img.height);
    const w = img.width * s;
    const h = img.height * s;
    g.save();
    g.beginPath();
    g.roundRect(pos[i][0], pos[i][1], celda, celda, 24);
    g.clip();
    g.drawImage(img, pos[i][0] + (celda - w) / 2, pos[i][1] + (celda - h) / 2, w, h);
    g.restore();
  }
  g.fillStyle = "#1F2A24";
  g.font = "700 44px sans-serif";
  g.fillText(HASHTAG, 40, 1050);
  g.font = "600 26px sans-serif";
  g.fillStyle = "#5B645E";
  g.fillText(APP_NAME, 560, 1050);
  // Recuadro del QR (marcador hasta definir la dirección final de la app)
  g.strokeStyle = "#1F2A24";
  g.lineWidth = 4;
  g.strokeRect(960, 940, 100, 100);
  g.font = "700 22px sans-serif";
  g.fillStyle = "#1F2A24";
  g.fillText("QR", 992, 998);
  return c.toDataURL("image/png");
}

// Pantalla 6 · Bitácora
export default function Bitacora() {
  const [logros, setLogros] = useState([]);
  const [fotos, setFotos] = useState([]);
  const [msg, setMsg] = useState("");
  const [destino, setDestino] = useState(null);
  const fileRef = useRef(null);

  const recargar = useCallback(() => {
    setLogros(getLogros());
    setFotos(getFotos());
  }, []);
  useEffect(recargar, [recargar]);

  async function subir(e) {
    const file = e.target.files?.[0];
    if (!file || !destino) return;
    addFoto(destino, await reducirImagen(file));
    setDestino(null);
    e.target.value = "";
    recargar();
  }

  async function collage() {
    if (!fotos.length) return setMsg("Primero agrega al menos una foto.");
    setMsg("");
    const url = await armarCollage(fotos);
    const a = document.createElement("a");
    a.href = url;
    a.download = "mi-collage-cochabamba.png";
    a.click();
  }

  return (
    <Shell>
      {() => (
        <>
          <div className="row rise" style={{ justifyContent: "space-between", flexWrap: "wrap", marginBottom: 8 }}>
            <h1 className="page-title" style={{ marginBottom: 0 }}>Mi bitácora</h1>
            <button className="btn btn-primary" onClick={collage}>Descargar collage</button>
          </div>
          <p className="page-sub">Se llena sola cada vez que escaneas un tag. Puedes sumar fotos.</p>
          {msg ? <p role="status" className="nota" style={{ marginBottom: 16 }}>{msg}</p> : null}

          <input ref={fileRef} type="file" accept="image/*" hidden onChange={subir} />

          {logros.length === 0 ? (
            <div className="card rise" style={{ padding: 32, textAlign: "center" }}>
              <div className="stack" style={{ alignItems: "center" }}>
                <h2 style={{ fontSize: 22 }}>Tu bitácora está vacía</h2>
                <p className="muted">Visita un lugar y escanea su tag para empezar.</p>
                <Link className="btn btn-primary" href="/catalogo">Explorar lugares</Link>
              </div>
            </div>
          ) : (
            <div className="grid">
              {[...logros].reverse().map((l, i) => {
                const lugar = getLugar(l.placeId);
                const propias = fotos.filter((f) => f.placeId === l.placeId);
                return (
                  <article key={l.placeId} className="card rise" style={{ animationDelay: `${i * 40}ms` }}>
                    <Foto label={lugar?.nombre || l.placeId} src={propias.at(-1)?.dataUrl} height={170} />
                    <div className="card-body">
                      <span className="badge badge-done" style={{ alignSelf: "flex-start" }}>★ {lugar?.logro}</span>
                      <span className="card-title">{lugar?.nombre}</span>
                      <span className="small muted">{new Date(l.at).toLocaleString("es-BO")} · {propias.length} foto(s)</span>
                      <button
                        className="btn btn-ghost"
                        onClick={() => { setDestino(l.placeId); fileRef.current?.click(); }}
                      >
                        Agregar foto
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </>
      )}
    </Shell>
  );
}
