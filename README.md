# Cochabamba · diario de viaje (prueba)

App web instalable (PWA) para que turistas y cochabambinos descubran lugares y fiestas de Cochabamba, ganen logros escaneando tags NFC y armen su bitácora de viaje. Esta es una versión de **prueba**, pensada primero para web de escritorio; el responsive se afina después.

## Qué hace hoy

| Pantalla | Ruta | Qué tiene |
|---|---|---|
| Registro | `/` | Apodo, país, tipo (turista / local), idioma y edad |
| Catálogo | `/catalogo` | Lugares, dónde comer y servicios, con sus logros |
| Detalle | `/lugar/[id]` | Logro, descuento, horario y Google Maps |
| Logro | `/logro/[id]` | Escaneo NFC (Android + Chrome), botón de prueba, foto |
| Descuento | `/descuento` | Un descuento por usuario cada 24 horas |
| Bitácora | `/bitacora` | Logros, fotos y collage descargable |
| Fiestas | `/fiestas` | Calendario de fiestas de 3 pueblos |
| Asistente | `/asistente` | Responde solo con los datos cargados; si no sabe, lo dice |

## Estructura

```
app/            pantallas (Next.js App Router)
components/     Header, Shell, Foto, hook useUsuario, registro del service worker
lib/data.js     lugares y fiestas (datos de EJEMPLO, lo que va en [corchetes] se confirma)
lib/store.js    estado del usuario en el navegador (localStorage)
lib/assistant.js  asistente con reglas simples
public/         manifest, service worker e íconos
docs/           plan agrupado, declaración de IA, evaluación y checklist del pitch
```

## Ejecutar

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # compilar
```

## Tags NFC

Cada tag guarda la dirección `https://<dominio>/logro/<id>?t=1` (por ejemplo `/logro/cristo?t=1`). Al acercar el celular, Chrome abre esa dirección y el logro se gana solo. En el lugar con descuento (teleférico) el mismo escaneo da el descuento del día.

## Pendiente

- Base de datos (Neon en Vercel) y fotos en Vercel Blob; hoy todo se guarda en el navegador.
- Modelo de IA conectado desde el servidor para el asistente.
- QR real en el collage, textos traducidos a los 5 idiomas, panel de métricas para la alcaldía.
- Responsive para celular.

## Datos y uso responsable

Los datos son de ejemplo y están marcados. No se usan datos personales reales. Ver [docs/DECLARACION_IA.md](docs/DECLARACION_IA.md).
