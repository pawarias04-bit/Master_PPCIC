# Maestría · Ciencia e Ingeniería de la Computación

Panel de estudio local para preparar la prueba de conocimientos del programa.
Se abre con doble clic en `index.html`. No requiere instalación, servidor ni conexión.

---

## Cómo abrirlo

**Opción 1:** doble clic en `abrir.cmd` (o en `index.html`).

**Opción 2:** arrastra `index.html` a cualquier navegador.

Todo el progreso se guarda en el propio navegador (`localStorage`). Nunca sale de tu equipo,
salvo las preguntas que tú escribas al Tutor IA.

---

## Qué contiene

Once disciplinas: diez con contenido obligatorio y una de ampliación opcional,
alineadas con el perfil de egreso y con las materias obligatorias
del PPCIC-UNAM:

| Disciplina | Módulos | Horas |
|---|---|---|
| Arquitecturas avanzadas de procesamiento de información | 10 | 52 |
| Desarrollo y análisis de sistemas de software | 8 | 42 |
| Análisis de complejidad computacional | 8 | 45 |
| Administración de proyectos | 8 | 39 |
| Fundamentos teóricos y aplicaciones avanzadas | 10 | 54 |
| Programación avanzada | 6 | 32 |
| Redes de computadoras | 6 | 32 |
| Inteligencia artificial | 6 | 33 |
| Visión computacional | 6 | 33 |
| Modelación matemática y computacional | 5 | 26 |
| Bases de datos *(opcional)* | 6 | 31 |

**79 módulos** (73 obligatorios y 6 opcionales) con, cada uno:

- una lección de teoría completa (≈61 000 palabras en total),
- objetivos de aprendizaje,
- puntos clave para memorizar,
- errores frecuentes en el examen,
- recursos para profundizar (libros, videos, artículos),
- un quiz de 5–6 preguntas con explicación de cada respuesta.

En total: **416 preguntas** de evaluación y **419 horas** de contenido estimadas
(388 obligatorias y 31 opcionales).

### Plan de referencia

Fecha de la prueba: **8 de abril de 2027** (Examen General de Conocimientos,
convocatoria 2028-1). Ritmo: **3 h diarias** (21 h/semana).

- Del 13 de diciembre de 2026 al 8 de abril de 2027 hay **117 días**: 100 de
  contenido y 17 domingos de repaso.
- A **3 h/día** (21 h/semana) la capacidad es de **300 h**: con 388 h obligatorias
  **faltan 88 h**.
- A **4 h/día** (28 h/semana, valor por defecto) la capacidad es de **400 h**:
  el temario obligatorio cabe con 12 h de margen, ya sin holgura para imprevistos.
- Los módulos opcionales (Bases de datos) **no entran** en el plan diario, en el
  progreso global ni en el simulacro: se estudian aparte cuando se quiera ampliar.
- El horario diario avisa de esta tensión y marca los módulos que no caben.

Ambos valores se cambian en Ajustes, y la Ruta de estudio recalcula el plan sola.

---

## Las secciones

- **Panel** — progreso global, promedio en quizzes, horas pendientes, cuenta atrás hasta la prueba,
  cuál es tu siguiente paso y qué módulos son tu prioridad de repaso.
- **Ruta de estudio** — los 79 módulos ordenados de fundamentos a especialización, con un plan
  estimado (¿te alcanzan las horas que tienes?) y aviso si el ritmo no da.
- **Horario diario** — qué estudiar cada día, repartiendo lo pendiente por los días que quedan.
  Los domingos son de repaso y simulacro; si te atrasas, el plan se reajusta solo.
- **Disciplinas** — cada área con su ruta interna, sus módulos, su avance y su biblioteca.
- **Estudio** — la lección. Incluye autoevaluación de confianza (1–5) y notas personales por módulo.
- **Quiz** — evaluación por módulo, con opciones mezcladas en cada intento y revisión de errores.
- **Simulacro** — dos modos: **exámenes modelo** fijos y reproducibles, y un **examen configurable**. Temporizador y sin revelar respuestas hasta entregar.
- **Evaluaciones** — historial completo de quizzes y simulacros, promedio por disciplina, pendientes de evaluar y puntos débiles.
- **Recordatorios** — con repetición diaria o semanal y aviso del navegador.
- **Recomendaciones** — libros y videos por disciplina, más una rutina semanal sugerida.
- **Tutor IA** — chat para resolver dudas, con contexto del módulo que elijas.
- **Ajustes** — apariencia (claro, oscuro o automático), fecha de la prueba, horas semanales,
  configuración de la IA, exportar e importar.

### Tema claro y oscuro

El icono de sol o luna en la barra superior cambia el tema desde cualquier sección.
En **Ajustes → Apariencia** tienes además la opción **Automático**, que sigue la preferencia
de tu sistema operativo y cambia sola si tú la cambias.

### Exámenes modelo

Cinco exámenes fijos de **60 preguntas** definidos en `data/modelos.js`:

| Modelo | Preguntas | Tiempo | Reparto |
|---|---|---|---|
| Diagnóstico de ritmo | 60 | **sin límite** | Equilibrado: 6 por disciplina |
| Modelo A | 60 | 90 min | Proporcional a las horas del temario |
| Modelo B | 60 | 90 min | Más peso en fundamentos, algoritmos y arquitecturas |
| Modelo C | 60 | 90 min | Más peso en las áreas aplicadas |
| Prueba de 3 horas | 60 | 180 min | Las condiciones reales de la prueba |
| Examen de resistencia | 120 | 180 min | Las 10 disciplinas y **los 73 módulos** |

Tres propiedades que los hacen útiles para medirte:

- **Cobertura máxima.** La selección reparte las preguntas por módulo, no por
  pregunta suelta: primero toma una de cada módulo distinto y luego una segunda
  ronda. Cada examen cubre entre **54 y 60 módulos distintos** de los 73
  obligatorios, y las 10 disciplinas.
- **Reproducible.** La semilla fija qué preguntas salen: el mismo modelo trae
  siempre las mismas preguntas, así que puedes comparar intentos. Solo cambia el
  orden de las opciones de respuesta. Nunca incluyen módulos opcionales.
- **Mide el ritmo.** El examen cronometra el tiempo de **cada pregunta** y el
  resultado calcula segundos por pregunta y cuántas harías en 3 horas. El modelo
  «Diagnóstico de ritmo» no tiene límite de tiempo justamente para medir tu
  velocidad real sin que el reloj te corte.

El **Examen de resistencia** es distinto a propósito: 120 preguntas con tope de
3 horas, cubriendo los 73 módulos obligatorios. No se trata de acertar todo, sino
de ver **cuántas preguntas alcanzas a responder en el tiempo real de la prueba**.
Al agotarse el reloj se entrega solo, y el resultado indica cuántas respondiste,
cuántas quedaron sin responder y tu ritmo.

### Análisis de ritmo

Al entregar cualquier simulacro, el resultado incluye una tarjeta **Tu ritmo**:

- tiempo total y segundos por pregunta,
- **proyección a 3 horas**: cuántas preguntas responderías a ese ritmo,
- las cinco preguntas que más tiempo te costaron, con enlace para repasarlas.

Durante el examen, junto al cronómetro, aparece el ritmo en vivo
(«≈ 72 s por pregunta»). El historial de Evaluaciones guarda también los
segundos por pregunta de cada intento.

### Evolución por examen modelo

Evaluaciones agrupa los intentos del mismo modelo y muestra la serie completa:

- primera nota, última nota, mejor nota y **diferencia en puntos**,
- nota y ritmo de cada intento (`50% · 10 s/p → 70% · 8 s/p`),
- ritmo actual y mejor ritmo conseguido.

Así se ve si mejoras por estudio o solo por haber memorizado un examen concreto:
si la nota sube pero el ritmo no baja, conviene practicar más con cronómetro.

> El programa no publica el formato exacto del examen de conocimientos. Estos
> modelos son una aproximación razonable construida con las materias obligatorias;
> sirven para medirte, no como predicción literal de la prueba.

### El simulacro

Es la pieza pensada para el tiempo que tienes. Se configura en tres campos: número de preguntas
(de 10 a las 386), tiempo límite (o sin límite) y alcance. El alcance por defecto es
**"solo mis puntos débiles"**, que no elige preguntas al azar sino que **pondera a favor de los
módulos donde vas flojo**: los nunca evaluados y los reprobados salen mucho más.

Diferencias con el quiz por módulo, que son deliberadas:

| | Quiz por módulo | Simulacro |
|---|---|---|
| Cobertura | Un módulo | Todas las disciplinas |
| Corrección | Inmediata, tras cada pregunta | Solo al entregar |
| Navegación | Lineal | Libre, con navegador y marcas de revisión |
| Tiempo | Sin límite | Opcional |
| Efecto en el progreso | Sube el módulo | No lo toca (otra granularidad) |

Esa última fila es importante: un simulacro **no** sube el progreso de tus módulos, porque una
pregunta suelta no es lo mismo que aprobar el quiz completo. Lo que sí hace es alimentar la
**Prioridad de repaso** del Panel: un módulo que fallas en simulacros sube en esa lista por
encima de los demás.

Al entregar obtienes la nota, el desglose por disciplina, los módulos a repasar con enlace
directo a su lección y la revisión de cada fallo con su explicación. También puedes
**repetir solo las preguntas falladas**.

### Cómo se calcula el progreso

Cada módulo vale 100%: **50% por la lección** (marcada como *estudiando* o *dominado*) y
**50% por aprobar su quiz** con 70% o más. El progreso global es la media de los
73 módulos obligatorios; los opcionales se evalúan pero no alteran esa media.

---

## Tutor IA: hay que conectarlo

La aplicación **no incluye ningún modelo**. Trae tu propia clave.

En **Ajustes → Tutor IA**:

1. **Formato de API.** `Anthropic (/v1/messages)` o `OpenAI-compatible (/chat/completions)`.
2. **Modelo.** El identificador exacto que use tu proveedor.
3. **URL base.** Sin la ruta final: la aplicación añade `/v1/messages` o `/chat/completions`.
4. **Clave.** Se guarda solo en este navegador. Si usas un servidor local sin clave, déjala vacía.

Pulsa **Probar conexión**: te dirá si funciona o el error exacto.

### Si la conexión falla

Desde una página abierta como archivo local, el navegador puede bloquear la petición por
**CORS**. Es un encabezado que decide el proveedor, no algo que arregle esta aplicación.
Si tu proveedor no permite peticiones desde el navegador, el Tutor IA no podrá usarse desde
aquí, aunque el resto del sitio funcione con normalidad.

---

## Limitaciones, dichas claramente

- **Los recordatorios avisan solo mientras la página esté abierta.** No hay servicio en segundo
  plano: no sonarán con el navegador cerrado. La lista y los vencimientos sí se conservan.
- **El progreso vive en este navegador.** Si borras los datos de navegación, se pierde.
  Usa **Ajustes → Exportar JSON** de vez en cuando. Importar restaura todo.
- **Un navegador, un progreso.** No se sincroniza entre dispositivos; el JSON es el puente.
- **La teoría es un punto de partida sólido, no un temario oficial.** Cubre el núcleo de las
  las áreas del perfil de egreso y las materias obligatorias del PPCIC, pero conviene
  contrastarla con la bibliografía citada.

---

## Añadir o ampliar contenido

Todo el temario son datos, no código. Para añadir un módulo, abre el archivo de su disciplina
en `data/disciplinas/` y añade un objeto al array `modules`:

```js
{
  id: "arq-m5",                        // único en todo el proyecto
  title: "Título del módulo",
  level: "avanzado",                   // base | intermedio | avanzado
  hours: 5,
  optional: true,                      // si es true, no cuenta para el plan del examen
  objectives: ["...", "..."],
  lesson: `<h4>Subtítulo</h4><p>Teoría en HTML…</p>`,
  keyPoints: ["...", "..."],
  traps: ["...", "..."],
  resources: [{ type: "libro", title: "…", author: "…", note: "…", url: "" }],
  quiz: [{ q: "…", options: ["a","b","c","d"], answer: 0, explain: "…" }]
}
```

Después, comprueba que no rompiste nada:

```
node tools/validate.js
```

Comprueba ids duplicados, índices de respuesta fuera de rango, opciones repetidas,
etiquetas HTML desbalanceadas y campos que falten.

---

## Herramientas de mantenimiento

| Archivo | Para qué |
|---|---|
| `tools/validate.js` | Valida la integridad de todo el contenido. `node tools/validate.js` |
| `tools/selftest.html` | 287 comprobaciones automáticas de la lógica y de la interfaz, con clics reales. Ábrelo en el navegador y lee el resultado al final de la página. |
| `tools/reporte.html` | Fuente del reporte técnico. Si cambias el proyecto, actualízalo y vuelve a exportar el PDF. |
| `tools/screens/` | Capturas de referencia de las vistas principales. |
| `reporte-tecnico.pdf` | Reporte técnico completo: metodología, arquitectura, tecnologías, algoritmos, verificación y defectos corregidos. |

## Estructura

```
index.html          Estructura y carga de scripts
styles.css          Sistema de diseño (tema claro y oscuro, responsive)
js/store.js         Estado, progreso, quizzes, recordatorios (localStorage)
js/ai.js            Cliente del Tutor IA y renderizado de Markdown
js/ui.js            Utilidades de interfaz y búsqueda en el currículo
js/views.js         Panel, ruta, disciplinas, lección
js/views2.js        Quiz, evaluaciones, recordatorios, recomendaciones, tutor, ajustes
js/simulacro.js     Examen cruzado: selección ponderada, temporizador y corrección
js/horario.js       Planificador diario y reparto del temario
js/app.js           Enrutado, acciones, avisos, arranque
data/disciplinas/   Los archivos de contenido (uno por disciplina)
data/medios.js      Ruta audiovisual curada (qué ver, en qué orden y con qué preguntas)
data/modelos.js     Exámenes modelo: preguntas, tiempo, semilla y reparto
tools/              Validación, autoprueba y capturas
```

Las versiones antiguas de navegador no soportan algunas funciones (avisos del sistema,
`color-mix` en CSS). En Chrome, Edge o Firefox actuales funciona todo.
