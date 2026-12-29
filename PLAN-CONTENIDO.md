# Plan de contenido alineado al PPCIC-UNAM

Fuente principal: `pp_computacion_tomo_ii.pdf` (208 pp., 72 actividades académicas del
Posgrado en Ciencia e Ingeniería de la Computación, UNAM).

Datos oficiales de la convocatoria 2028-1:

- **Examen General de Conocimientos: 8 de abril de 2027, 10:00 h (UTC-6).**
- Registro: 2–15 de febrero de 2027.
- Entrevistas: 26 de abril – 11 de mayo de 2027.
- Resultados: 15 de junio de 2027.
- Inicio de clases: 9 de agosto de 2027.

> El sitio tenía configurado el 1 de marzo de 2027. Ya se corrigió el valor por defecto
> y se añadió una migración para el estado guardado en el navegador.

---

## 1. Las 10 materias del núcleo obligatorio

| # | Materia oficial | Cobertura actual | Acción |
|---|---|---|---|
| 1 | Arquitectura de Computadoras | `arquitecturas` (10 módulos) | Cubierto: arq-m9 (control, ASM, microprogramación, CISC) y arq-m10 (RISC, pipeline, Flynn) |
| 2 | Autómatas y Lenguajes Formales | `fundamentos` (10 módulos) | Cubierto: fd-m9 (autómatas, gramáticas, Chomsky, bombeo, Turing) |
| 3 | Diseño y Análisis de Algoritmos | `complejidad` (8 módulos) | Cubierto; revisar que cada recurrencia y cota tenga derivación |
| 4 | Programación Avanzada | **No existe** | Nueva disciplina `programacion` (6 módulos) |
| 5 | Ingeniería de Software | `software` (8 módulos) | Cubierto; añadir UML y diseño orientado a objetos si falta |
| 6 | Inteligencia Artificial | **No existe** | Nueva disciplina `ia` (6 módulos) |
| 7 | Lógica Computacional | `fundamentos` | Cubierto: fd-m10 (proposicional, predicados, modal, programación lógica, SAT, verificación) |
| 8 | Modelación Matemática y Computacional I | `fundamentos` fd-m5/m6 (parcial) | Nueva disciplina `cientifica` (5 módulos) |
| 9 | Redes de Computadoras | **No existe** | Nueva disciplina `redes` (6 módulos) |
| 10 | Visión Computacional | **No existe** | Nueva disciplina `vision` (6 módulos) |

## 2. Disciplinas nuevas y orden de construcción

| Fase | Disciplina | Módulos | Estado |
|---|---|---|---|
| 1 | `programacion` — Programación avanzada | 6 | **Completada** |
| 2 | `redes` — Redes de computadoras | 6 | **Completada** |
| 3 | `ia` — Inteligencia artificial | 6 | **Completada** |
| 4 | `vision` — Visión computacional | 6 | **Completada** |
| 5 | `cientifica` — Modelación matemática y computacional | 5 | **Completada** |
| 6 | `basedatos` — Bases de datos (opcional) | 6 | **Completada** |
| 7 | Ampliaciones de `arquitecturas` y `fundamentos` | 4 | **Completada** |

Con la fase 7 terminada, **el núcleo de las 10 materias obligatorias queda cerrado**:
`arquitecturas` y `fundamentos` pasan a 10 módulos cada una.

La fase 6 añade **Bases de datos** como disciplina de ampliación. Sus 6 módulos
llevan `optional: true`: se pueden estudiar y evaluar, pero el plan diario, el
progreso global y el simulacro los excluyen, de modo que el plan del examen sigue
en 388 h. El soporte de módulos opcionales está en `ui.js`, `store.js`,
`horario.js`, `simulacro.js` y las vistas, con la etiqueta «Opcional» visible.

Después del núcleo se incorporarán las optativas por campo (criptografía, seguridad,
computación paralela, recuperación de información, procesamiento de imágenes, etc.)
hasta cubrir las 72 actividades del Tomo II.

## 3. Estándar obligatorio de cada módulo

Cada módulo nuevo debe cumplir:

1. **Desde cero.** La primera sección responde «qué problema resuelve esto y por qué
   existe», sin suponer conocimiento previo.
2. **Derivación de cada fórmula.** Un bloque `De dónde sale` que obtiene la expresión
   paso a paso, no solo la enuncia. Si una fórmula se usa sin derivar, se explica de
   qué definición viene.
3. **Ejemplo numérico resuelto.** Al menos uno por fórmula, con sustitución y unidades.
4. **Ejemplo de código o traza.** Cuando el tema lo permita.
5. **Errores frecuentes y trampas de examen.** Al menos tres.
6. **Guía audiovisual.** Qué video ver, en qué orden y qué preguntas responder mientras
   se ve.
7. **Quiz de 5 preguntas** con explicación de cada respuesta.
8. **Bibliografía real**, con edición y, cuando exista, enlace estable.

## 4. Guía audiovisual

El sitio ya cita 28 videos. Se convertirán en una **ruta audiovisual curada**:

- orden de visualización por disciplina,
- qué observar en cada video,
- 3 preguntas guía por video,
- conexión explícita con el módulo correspondiente.

No se transcriben los videos: se construye la guía de estudio alrededor de ellos.

## 5. Criterios de calidad y derechos

- El contenido se **reescribe** a partir del temario oficial y de bibliografía estándar;
  no se copian párrafos del PDF.
- Cada afirmación técnica debe poder rastrearse a una fuente de la bibliografía.
- Los temarios oficiales se citan como referencia, no se reproducen literalmente.
- Antes de publicar o monetizar, revisar licencias de las imágenes, videos y textos
  de terceros.

## 5.1 Capacidad real hasta la prueba (verificado)

Del 13 de diciembre de 2026 al 8 de abril de 2027 hay 117 días: 100 de contenido y
17 domingos de repaso. El planificador cuenta solo los días de contenido.

| Ritmo | h/día | Capacidad | Con 388 h de temario |
|---|---|---|---|
| 21 h/semana | 3 | 300 h | faltan 88 h |
| 28 h/semana | 4 | 400 h | margen de 12 h |
| 35 h/semana | 5 | 500 h | margen de 112 h |

**Decisión tomada:** el plan por defecto pasa a **4 h/día (28 h/semana)**, con
migración automática para el estado guardado. A ese ritmo el temario completo
cabe con 34 h de margen. A 3 h/día no cabe. El horario del sitio avisa y
enumera los módulos que quedan fuera si se baja el ritmo.

## 5.2 Exámenes modelo

`data/modelos.js` define seis exámenes fijos y reproducibles. Cinco son de **60 preguntas**:
diagnóstico sin límite (mide el ritmo real), tres modelos de 90 minutos con sesgos
distintos y una prueba de 180 minutos. La selección usa un generador determinista
con semilla sobre las preguntas obligatorias, con reparto por disciplina
proporcional a las horas y reparto posterior por módulo, de modo que cada examen
cubre 54–60 módulos distintos de los 73 obligatorios y las 10 disciplinas. Los
módulos opcionales nunca entran.

El sexto es el **examen de resistencia**: 120 preguntas con tope de 180 minutos,
sin la restricción de ~60, que cubre los 73 módulos obligatorios y sirve para ver
cuántas preguntas se responden en el tiempo real (`kind: "resistencia"`).

**Análisis de ritmo:** el simulacro cronometra cada pregunta; el resultado muestra
segundos por pregunta, la proyección a 3 horas y las preguntas más lentas. El
historial guarda los tiempos por intento.

**Evolución por modelo:** `Store.modelEvolution()` agrupa los intentos del mismo
examen modelo y calcula primera/última/mejor nota, diferencia en puntos y ritmo
por intento. La vista de Evaluaciones lo muestra para distinguir una mejora real
de una memorización del examen. `tools/validate.js` y la autoprueba
comprueban identificadores únicos, tamaño (~60), cobertura mínima de 40 módulos,
determinismo y registro de tiempos.

## 6. Verificación

Después de cada bloque:

```
node tools/validate.js
```

y la autoprueba en `tools/selftest.html` con Chromium headless.