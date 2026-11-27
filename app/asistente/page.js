"use client";
import { useEffect, useRef, useState } from "react";
import Shell from "@/components/Shell";
import { responder } from "@/lib/assistant";

const SUGERENCIAS = ["¿Qué fiesta hay este mes?", "¿Qué descuento hay?", "¿Qué hay en el Cristo?"];

// Pantalla 8 · Asistente
export default function Asistente() {
  const [mensajes, setMensajes] = useState([]);
  const [texto, setTexto] = useState("");
  const fin = useRef(null);

  useEffect(() => {
    fin.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [mensajes]);

  function enviar(idioma, q) {
    const pregunta = (q ?? texto).trim();
    if (!pregunta) return;
    setMensajes((m) => [
      ...m,
      { de: "user", texto: pregunta },
      { de: "bot", texto: responder(pregunta, idioma) },
    ]);
    setTexto("");
  }

  return (
    <Shell>
      {(user) => (
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <h1 className="page-title rise">Asistente</h1>
          <p className="page-sub rise" style={{ animationDelay: "30ms" }}>
            Responde solo con la información que cargó la alcaldía. Si no tiene el dato, lo dice.
          </p>

          <div className="panel rise" style={{ animationDelay: "60ms", overflow: "hidden" }}>
            <div className="chat" aria-live="polite">
              {mensajes.length === 0 ? (
                <div className="stack">
                  <p className="muted">Prueba con una pregunta:</p>
                  <div className="chips">
                    {SUGERENCIAS.map((s) => (
                      <button key={s} className="chip" onClick={() => enviar(user.idioma, s)}>{s}</button>
                    ))}
                  </div>
                </div>
              ) : (
                mensajes.map((m, i) => (
                  <div key={i} className={`msg ${m.de === "user" ? "msg-user" : "msg-bot"} fade`}>{m.texto}</div>
                ))
              )}
              <div ref={fin} />
            </div>
            <form
              className="row"
              style={{ padding: 16, borderTop: "1px solid var(--borde)" }}
              onSubmit={(e) => { e.preventDefault(); enviar(user.idioma); }}
            >
              <label htmlFor="pregunta" style={{ position: "absolute", left: -9999 }}>Tu pregunta</label>
              <input id="pregunta" className="input" style={{ flex: 1 }} placeholder="Escribe tu pregunta" value={texto} onChange={(e) => setTexto(e.target.value)} />
              <button className="btn btn-primary" type="submit">Enviar</button>
            </form>
          </div>
          <p className="nota" style={{ marginTop: 22 }}>
            Versión de prueba con reglas simples. Después se conecta un modelo de IA con las mismas reglas.
          </p>
        </div>
      )}
    </Shell>
  );
}
