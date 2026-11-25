"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { APP_NAME, IDIOMAS, PAISES } from "@/lib/data";
import { getUser, saveUser } from "@/lib/store";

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
    <main className="container page">
      <div className="two-col" style={{ minHeight: "70vh", alignItems: "center" }}>
        <section className="stack rise" style={{ gap: 18 }}>
          <span className="brand" style={{ marginBottom: 8 }}>
            <span className="brand-mark" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
            </span>
            {APP_NAME}
          </span>
          <h1 style={{ fontSize: 48, fontWeight: 700 }}>Crea tu diario de viaje por Cochabamba</h1>
          <p className="muted" style={{ fontSize: 18, maxWidth: "46ch" }}>
            Descubre lugares y fiestas, gana logros escaneando tags NFC y junta tus
            fotos en una bitácora lista para compartir.
          </p>
          <ul className="muted" style={{ paddingLeft: 20, margin: 0, lineHeight: 1.8 }}>
            <li>Un descuento por día en lugares con boletería</li>
            <li>Fiestas de pueblos que casi nadie conoce</li>
            <li>Un asistente que responde solo con datos de la alcaldía</li>
          </ul>
        </section>

        <form className="card rise" style={{ padding: 28, animationDelay: "40ms" }} onSubmit={enviar} noValidate>
          <div className="stack" style={{ gap: 18 }}>
            <h2 style={{ fontSize: 24 }}>{existente ? "Tu cuenta" : "Crear mi cuenta"}</h2>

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

            {error ? <p role="alert" style={{ color: "var(--terra)", fontWeight: 700 }}>{error}</p> : null}

            <p className="small muted">
              Pedimos solo lo necesario. La alcaldía ve cifras agrupadas por país, nunca tu nombre.
            </p>
            <button className="btn btn-primary btn-block" type="submit">
              {existente ? "Guardar y continuar" : "Crear mi cuenta"}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
