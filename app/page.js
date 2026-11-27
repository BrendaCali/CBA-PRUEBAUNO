"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import HeroValle from "@/components/HeroValle";
import { APP_NAME, IDIOMAS, PAISES } from "@/lib/data";
import { getUser, saveUser } from "@/lib/store";

const PALABRAS = ["Crea", "tu", "diario", "de", "viaje", "por", "Cochabamba"];

// Pantalla 1 · Registro
export default function Registro() {
  const router = useRouter();
  const [form, setForm] = useState({
    apodo: "",
    pais: "Bolivia",
    tipo: "turista",
    idioma: "es",
    edad: "",
  });
  const [existente, setExistente] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const u = getUser();
    if (u) {
      setExistente(u);
      setForm(u);
    }
  }, []);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  function destino() {
    const next = new URLSearchParams(window.location.search).get("next");
    return next && next.startsWith("/") ? next : "/catalogo";
  }

  function enviar(e) {
    e.preventDefault();
    const edad = Number(form.edad);
    if (!form.apodo.trim()) return setError("Escribe un apodo.");
    if (!edad || edad < 5 || edad > 110) return setError("Escribe una edad válida.");
    setError("");
    saveUser({ ...form, apodo: form.apodo.trim(), edad });
    router.push(destino());
  }

  return (
    <main>
      <HeroValle className="hero-full">
        <div className="two-col" style={{ alignItems: "center" }}>
          <section className="stack" style={{ gap: 20 }}>
            <span className="brand">
              <span className="brand-mark" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
              </span>
              {APP_NAME}
            </span>
            <h1>
              {PALABRAS.map((p, i) => (
                <span key={p + i} className="wm">
                  <span className="w" style={{ "--i": i }}>{p}</span>
                </span>
              ))}
            </h1>
            <p style={{ fontSize: 18, maxWidth: "42ch", color: "rgba(246,240,227,.9)" }}>
              Descubre lugares y fiestas, gana logros con tags NFC y junta tus fotos en una bitácora lista para compartir.
            </p>
            <div className="aguayo" aria-hidden="true" />
          </section>

          <form className="card rise" style={{ padding: 30, animationDelay: "320ms" }} onSubmit={enviar} noValidate>
            <div className="stack" style={{ gap: 18 }}>
              <h2 style={{ fontSize: 30, fontWeight: 800 }}>{existente ? "Tu cuenta" : "Crear mi cuenta"}</h2>

              <div className="field">
                <label htmlFor="apodo">Apodo</label>
                <input id="apodo" className="input" value={form.apodo} onChange={(e) => set("apodo", e.target.value)} autoComplete="nickname" />
              </div>

              <div className="field">
                <label htmlFor="pais">País de origen</label>
                <select id="pais" className="select" value={form.pais} onChange={(e) => set("pais", e.target.value)}>
                  {PAISES.map((p) => <option key={p}>{p}</option>)}
                </select>
              </div>

              <div className="field">
                <span className="lbl">Soy</span>
                <div className="chips">
                  {[["turista", "Turista"], ["local", "Cochabambino"]].map(([v, l]) => (
                    <button type="button" key={v} className="chip" aria-pressed={form.tipo === v} onClick={() => set("tipo", v)}>{l}</button>
                  ))}
                </div>
              </div>

              <div className="field">
                <span className="lbl">Idioma de la app</span>
                <div className="chips">
                  {IDIOMAS.map((i) => (
                    <button type="button" key={i.id} className="chip" aria-pressed={form.idioma === i.id} onClick={() => set("idioma", i.id)}>{i.label}</button>
                  ))}
                </div>
              </div>

              <div className="field" style={{ maxWidth: 140 }}>
                <label htmlFor="edad">Edad</label>
                <input id="edad" type="number" min="5" max="110" className="input" value={form.edad} onChange={(e) => set("edad", e.target.value)} />
              </div>

              {error ? <p role="alert" style={{ color: "var(--magenta)", fontWeight: 700 }}>{error}</p> : null}

              <p className="small muted">
                Pedimos solo lo necesario. La alcaldía ve cifras agrupadas por país, nunca tu nombre.
              </p>
              <button className="btn btn-primary btn-block" type="submit">
                {existente ? "Guardar y continuar" : "Crear mi cuenta"}
              </button>
            </div>
          </form>
        </div>
      </HeroValle>
    </main>
  );
}
