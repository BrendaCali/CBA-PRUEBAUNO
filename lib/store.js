// Estado del usuario guardado en el celular/navegador (localStorage).
// Más adelante se reemplaza o se sincroniza con la base de datos.

const K = {
  user: "cba_user",
  logros: "cba_logros",
  descuento: "cba_descuento",
  fotos: "cba_fotos",
};

export const DAY_MS = 24 * 60 * 60 * 1000;

function read(key, fallback) {
  if (typeof window === "undefined") return fallback;
  try {
    const v = window.localStorage.getItem(key);
    return v ? JSON.parse(v) : fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* almacenamiento lleno o bloqueado */
  }
}

export const getUser = () => read(K.user, null);
export const saveUser = (u) => write(K.user, u);

export const getLogros = () => read(K.logros, []);

export function addLogro(placeId) {
  const all = getLogros();
  const existing = all.find((l) => l.placeId === placeId);
  if (existing) return { nuevo: false, logro: existing };
  const logro = { placeId, at: Date.now() };
  write(K.logros, [...all, logro]);
  return { nuevo: true, logro };
}

export const getDescuento = () => read(K.descuento, null);

// Milisegundos que faltan para poder usar otro descuento (0 = disponible).
export function descuentoEsperaMs() {
  const d = getDescuento();
  if (!d) return 0;
  return Math.max(0, d.at + DAY_MS - Date.now());
}

// Un descuento por usuario cada 24 horas.
export function usarDescuento(placeId) {
  const left = descuentoEsperaMs();
  if (left > 0) return { ok: false, left };
  write(K.descuento, { placeId, at: Date.now() });
  return { ok: true, left: 0 };
}

export const getFotos = () => read(K.fotos, []);

export function addFoto(placeId, dataUrl) {
  const all = getFotos();
  write(K.fotos, [...all, { placeId, dataUrl, at: Date.now() }]);
}

export function resetTodo() {
  if (typeof window === "undefined") return;
  Object.values(K).forEach((k) => window.localStorage.removeItem(k));
}

// Reduce la foto para que quepa en localStorage.
export function reducirImagen(file, maxSide = 900, quality = 0.75) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const img = new Image();
      img.onerror = reject;
      img.onload = () => {
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}
