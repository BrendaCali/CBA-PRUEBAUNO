# Plan agrupado — Hackathon Cochabamba 2026

Reto: **turismo y gastronomía de Cochabamba**. Las 15 ideas (+ extras del PDF) se agrupan en 7 módulos. Cada módulo junta lo que se construye o se decide junto.

Leyenda de prioridad: 🟥 **Núcleo** (sin esto no hay demo) · 🟧 **Puntos de rúbrica** · 🟩 **Si sobra tiempo** · ⬜ **Solo se cuenta en el pitch**

---

## Módulo A — Cuenta del usuario 🟥
**Ideas juntas:** 2 Registro + inicio de sesión + verificación de celular + idioma al registrarse (parte de 11).

| Va dentro | Prioridad |
|---|---|
| Formulario: apodo, país, tipo (turista / local), idioma, edad | 🟥 |
| La cuenta guarda logros, bitácora y descuentos | 🟥 |
| Aviso de datos personales mínimos | 🟧 (uso responsable) |
| Enviar datos del registro al panel de la alcaldía | 🟧 |
| Verificar número de celular · recuperar cuenta · login con Google · cuentas duplicadas | 🟩 / ⬜ |

Responsables: Alan (formulario y cuenta), Brenda (lista de países/idiomas y aviso).

## Módulo B — Descubrir: lugares, comida y servicios 🟥
**Ideas juntas:** 1 Catálogo + 14 Gastronomía ("Dónde comer") + 15 Casas de cambio. Es **un solo catálogo** con categorías: lugares, restaurantes, casas de cambio.

| Va dentro | Prioridad |
|---|---|
| Cristo + 2 o 3 lugares con fotos, horario, cómo llegar (enlace a Google Maps), logro y descuento posibles | 🟥 |
| Sección "Dónde comer" (misma lista, otra categoría) | 🟧 |
| Casas de cambio: lista con dirección, horario y Maps | 🟩 |
| Puntuación, cuenta de administrador, tipo de cambio en tiempo real | ⬜ (el PDF aclara que la demo no muestra el tipo de cambio) |

Responsables: Alan (pantallas y carga de datos), Brenda y Nicolás (fotos, textos, horarios), Nicolás (casas de cambio).

## Módulo C — Fiestas y gastronomía de pueblos 🟧
**Ideas juntas:** 6 Calendario de fiestas + 14 "Qué comer" + parte de 4 (experiencias por pueblo).

| Va dentro | Prioridad |
|---|---|
| 3 pueblos con fiesta real (Itapaya primero): fecha, lugar, qué se hace, de qué trata | 🟥 |
| Platos típicos dentro de cada fiesta | 🟧 |
| Aviso de que las fechas pueden cambiar cada año | 🟧 |
| Filtro por mes · avisos · que cada pueblo cargue su fiesta | 🟩 / ⬜ |

Responsables: Brenda y Nicolás (todo el contenido), Alan (calendario y detalle).

## Módulo D — Logros y descuentos 🟥
**Ideas juntas:** 3 Logros NFC + 4 Logros por foto + 5 Descuentos + 12 Sin internet. Todo nace de un escaneo o una foto.

| Va dentro | Prioridad |
|---|---|
| Logro por NFC en el Cristo (con **plan B: QR o botón de prueba**) | 🟥 |
| Descuento en el teleférico, uno por usuario cada 24 h | 🟥 |
| Logro por foto del letrero (Itapaya), sin descuento | 🟧 |
| Foto guardada con fecha y ubicación sin internet, y subida al volver la señal | 🟧 (bono +5) |
| Niveles, insignias, pasaporte, retos de temporada, rutas temáticas | ⬜ (validar en entrevistas) |

Responsables: Alan (todo el desarrollo), el equipo (comprar tags, decidir reglas, probar en modo avión).

## Módulo E — Diario y difusión 🟧
**Ideas juntas:** 7 Bitácora + 8 Collage + 9 Publicidad propia + invitar a un amigo.

| Va dentro | Prioridad |
|---|---|
| Bitácora que se llena sola al escanear (lugares, logros, fotos) | 🟥 |
| Collage descargable con hashtag y QR + botón de compartir | 🟧 |
| Pantalla de ejemplo de publicidad propia con la foto de Sofía | ⬜ (se muestra como maqueta) |
| Resumen del viaje · notas · compartir con amigos · código de invitación | ⬜ |

Responsables: Alan (bitácora y collage), Brenda (datos de ejemplo y permiso de foto).

## Módulo F — Inteligencia e idiomas 🟧
**Ideas juntas:** 10 Asistente de IA + 11 Idiomas. El asistente responde en el idioma que eligió el usuario.

| Va dentro | Prioridad |
|---|---|
| Asistente que responde solo con los datos de lugares y fiestas; dice "no tengo el dato" | 🟧 (25 puntos de IA) |
| Español + inglés funcionando; portugués y alemán como pantallas ya traducidas | 🟧 (bono: inglés) |
| **Falta en el Notion:** comparación contra una alternativa sin IA, 15–20 preguntas de prueba con resultados | 🟧 |
| Quechua revisado por un hablante · respuestas por voz | ⬜ |

Responsables: Alan (modelo, instrucciones, chat), Brenda (textos y traducciones, preguntas de entrevistas).

## Módulo G — Alcaldía y negocio 🟧
**Ideas juntas:** 13 Panel de métricas + alianzas + modelo de ingresos.

| Va dentro | Prioridad |
|---|---|
| Panel con lugares más visitados, países y fiestas (porcentajes, **datos de ejemplo marcados como sintéticos**) | 🟧 |
| Registrar cada escaneo y registro como evento | 🟧 |
| Propuesta a la alcaldía: carga fiestas, instala tags, paga descuentos | 🟧 |
| Costos estimados (hosting y tokens) y quién mantiene la app | 🟧 (Viabilidad, 10 puntos) |
| Comparar por mes · descargar reporte | ⬜ |

## Módulo H — Pitch, entrevistas y organización (sin código)
Entrevistas (turistas, cochabambinos, alcaldía) · decisiones del equipo · guion con el ejemplo de Sofía · 5 diapositivas · video de respaldo · ensayo con cronómetro.

---

## Orden de trabajo

### Fase 0 — Ahora hasta el viernes 19:00 (sin código funcional)
El reglamento prohíbe llegar con código funcional hecho. Solo decisiones, contenido y bocetos.
1. **Decisiones** (equipo): nombre y hashtag, 2 tipos de logro, 3 pueblos, qué es real y qué se simula en la demo.
2. **Comprar los tags NFC** (tardan en llegar).
3. **Contenido** (Brenda y Nicolás): fotos, textos en español e inglés, fichas de 3 fiestas, platos, datos de ejemplo del panel, preguntas comunes para el asistente.
4. **Contactos y entrevistas**: alcaldía, alcaldes, turistas.
5. **Bocetos de pantallas** (Alan): solo diseño, sin programar.

### Fase 1 — Viernes 20:15 en adelante (construcción, commits desde el primer minuto)
Orden: **A → B → D (NFC + descuento) → E (bitácora)**. Es el flujo completo de Sofía y vale los 25 puntos de prototipo.

### Fase 2 — Puntos extra de rúbrica
**F (asistente + idiomas) → C (fiestas con datos reales) → G (panel) → D (foto + sin internet) → E (collage)**.

### Fase 3 — Sábado 08:00–12:00
Pruebas en Android con Chrome, video de respaldo, ensayo. **Código congelado a las 12:00.**

---

## Avance

| Módulo | Estado |
|---|---|
| Agrupar las ideas (este documento) | ✅ Hecho |
| Leer el reglamento y el PDF de la idea | ✅ Hecho |
| Guion de entrevistas · cerrar definición de turismo | ✅ Hecho (según Notion) |
| A · Cuenta | ⬜ Pendiente |
| B · Catálogo | ⬜ Pendiente |
| C · Fiestas | ⬜ Pendiente |
| D · Logros y descuentos | ⬜ Pendiente |
| E · Diario y difusión | ⬜ Pendiente |
| F · IA e idiomas | ⬜ Pendiente |
| G · Alcaldía | ⬜ Pendiente |
| H · Pitch y entrevistas | ⬜ Pendiente |

## Riesgos
- **Alan concentra casi todo el desarrollo.** Pasar a Brenda y Nicolás todo lo que no sea código.
- **NFC:** solo funciona en Android con Chrome y HTTPS. Tener el plan B de QR desde el inicio.
- **Datos:** no presentar fechas de fiestas ni horarios como verificados si no lo están.
