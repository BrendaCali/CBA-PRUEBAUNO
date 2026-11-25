// Asistente de prueba: responde SOLO con los datos cargados (lib/data.js).
// Si no tiene el dato, lo dice. Más adelante se reemplaza por un modelo de IA
// llamado desde el servidor, con las mismas reglas.
import { LUGARES, FIESTAS } from "./data";

const norm = (s) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

// Quechua usa español hasta que lo revise un hablante.
const T = {
  es: {
    none: "No tengo ese dato. Solo respondo con la información que cargó la alcaldía.",
    fiestas: "Fiestas cargadas:",
    fecha: "fecha",
    lugar: "lugar",
    que: "qué se hace",
    horario: "Horario",
    logro: "Logro",
    descuento: "Descuento",
    regla: "Hay un descuento por usuario cada 24 horas, en lugares con boletería. Se obtiene escaneando el tag del lugar.",
    nodes: "sin descuento",
  },
  en: {
    none: "I don't have that information. I only answer with data loaded by the municipality.",
    fiestas: "Festivals loaded:",
    fecha: "date",
    lugar: "place",
    que: "what happens",
    horario: "Hours",
    logro: "Achievement",
    descuento: "Discount",
    regla: "There is one discount per user every 24 hours, at places with a ticket office. You get it by scanning the place's tag.",
    nodes: "no discount",
  },
  pt: {
    none: "Não tenho essa informação. Só respondo com os dados carregados pela prefeitura.",
    fiestas: "Festas carregadas:",
    fecha: "data",
    lugar: "local",
    que: "o que se faz",
    horario: "Horário",
    logro: "Conquista",
    descuento: "Desconto",
    regla: "Há um desconto por usuário a cada 24 horas, em locais com bilheteria. Você o obtém escaneando a tag do local.",
    nodes: "sem desconto",
  },
  de: {
    none: "Dazu habe ich keine Information. Ich antworte nur mit den von der Gemeinde geladenen Daten.",
    fiestas: "Geladene Feste:",
    fecha: "Datum",
    lugar: "Ort",
    que: "was passiert",
    horario: "Öffnungszeiten",
    logro: "Erfolg",
    descuento: "Rabatt",
    regla: "Es gibt einen Rabatt pro Nutzer alle 24 Stunden, an Orten mit Kasse. Du bekommst ihn durch Scannen des Tags.",
    nodes: "kein Rabatt",
  },
};

export function responder(pregunta, idioma = "es") {
  const t = T[idioma] || T.es;
  const q = norm(pregunta);

  if (/\b(fiesta|fiestas|festa|festas|festival|festivals|feier|feiern|party|este mes|this month)\b/.test(q)) {
    const lineas = FIESTAS.map(
      (f) =>
        `• ${f.nombre} — ${t.fecha}: ${f.fecha}; ${t.lugar}: ${f.lugar}; ${t.que}: ${f.queSeHace}`
    );
    return `${t.fiestas}\n${lineas.join("\n")}`;
  }

  for (const f of FIESTAS) {
    if (q.includes(norm(f.pueblo)) && !f.pueblo.startsWith("[")) {
      return `${f.nombre} — ${t.fecha}: ${f.fecha}; ${t.lugar}: ${f.lugar}; ${t.que}: ${f.queSeHace}`;
    }
  }

  if (/(descuento|discount|desconto|rabatt)/.test(q)) return t.regla;

  const lugar = LUGARES.find((l) => {
    if (l.nombre.startsWith("[")) return false;
    const palabras = norm(l.nombre).split(" ").filter((w) => w.length > 4);
    return palabras.some((w) => q.includes(w));
  });
  if (lugar) {
    const d = lugar.descuento ? lugar.descuento.titulo : t.nodes;
    return `${lugar.nombre} — ${lugar.resumen}\n${t.horario}: ${lugar.horario}. ${t.logro}: ${lugar.logro || "—"}. ${t.descuento}: ${d}.`;
  }

  return t.none;
}
