// Datos de EJEMPLO. Todo lo marcado con [corchetes] está por confirmar con la alcaldía.
// No presentar horarios, fechas ni descuentos como verificados hasta confirmarlos.

export const APP_NAME = "[Nombre de la app]";
export const HASHTAG = "#[hashtag]";

export const IDIOMAS = [
  { id: "es", label: "Español" },
  { id: "en", label: "English" },
  { id: "pt", label: "Português" },
  { id: "de", label: "Deutsch" },
  { id: "qu", label: "Quechua" },
];

export const PAISES = [
  "Bolivia", "Brasil", "Argentina", "Chile", "Perú", "Colombia", "México",
  "Estados Unidos", "España", "Alemania", "Francia", "Otro",
];

export const CATEGORIAS = [
  { id: "lugar", label: "Lugares" },
  { id: "comer", label: "Dónde comer" },
  { id: "servicio", label: "Servicios" },
];

export const LUGARES = [
  {
    id: "cristo",
    categoria: "lugar",
    nombre: "Cristo de la Concordia",
    zona: "Cerro San Pedro · Cochabamba",
    resumen: "Mirador con vista a toda la ciudad. En la cima hay un tag NFC para ganar el logro.",
    horario: "[Por confirmar]",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Cristo+de+la+Concordia+Cochabamba",
    logro: "Visitó el Cristo",
    descuento: null,
    collage: true,
  },
  {
    id: "teleferico",
    categoria: "lugar",
    nombre: "Teleférico",
    zona: "Cochabamba",
    resumen: "Sube al Cristo en cabina. El tag de la boletería da el descuento del día.",
    horario: "[Por confirmar]",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Teleferico+Cochabamba",
    logro: "Viajó en el Teleférico",
    descuento: {
      titulo: "Descuento del día en boletería",
      detalle: "[Monto por confirmar con la alcaldía]",
    },
    collage: true,
  },
  {
    id: "lugar-3",
    categoria: "lugar",
    nombre: "[Lugar 3 por definir]",
    zona: "Cochabamba",
    resumen: "[Descripción por confirmar]",
    horario: "[Por confirmar]",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Cochabamba",
    logro: "Visitó el lugar 3",
    descuento: null,
    collage: true,
  },
  {
    id: "plato-tipico",
    categoria: "comer",
    nombre: "[Plato típico por definir]",
    zona: "Cochabamba",
    resumen: "[Qué es y dónde probarlo, por confirmar]",
    horario: "[Por confirmar]",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=restaurantes+Cochabamba",
    logro: null,
    descuento: null,
    collage: false,
  },
  {
    id: "casa-de-cambio",
    categoria: "servicio",
    nombre: "[Casa de cambio por definir]",
    zona: "Cochabamba",
    resumen: "Lista con dirección y horario. La demo no muestra el tipo de cambio del día.",
    horario: "[Por confirmar]",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=casa+de+cambio+Cochabamba",
    logro: null,
    descuento: null,
    collage: false,
  },
];

export const FIESTAS = [
  {
    id: "itapaya",
    pueblo: "Itapaya",
    nombre: "Fiesta de Itapaya",
    fecha: "[Fecha por confirmar]",
    lugar: "Itapaya, Cochabamba",
    queSeHace: "[Qué se hace, por confirmar con la alcaldía]",
    platos: "[Platos típicos, por confirmar]",
  },
  {
    id: "pueblo-2",
    pueblo: "[Pueblo 2]",
    nombre: "[Fiesta del pueblo 2]",
    fecha: "[Fecha por confirmar]",
    lugar: "[Lugar por confirmar]",
    queSeHace: "[Por confirmar]",
    platos: "[Por confirmar]",
  },
  {
    id: "pueblo-3",
    pueblo: "[Pueblo 3]",
    nombre: "[Fiesta del pueblo 3]",
    fecha: "[Fecha por confirmar]",
    lugar: "[Lugar por confirmar]",
    queSeHace: "[Por confirmar]",
    platos: "[Por confirmar]",
  },
];

export const getLugar = (id) => LUGARES.find((l) => l.id === id);
