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

Cinco disciplinas, derivadas del perfil de egreso del programa:

| Disciplina | Módulos | Horas |
|---|---|---|
| Arquitecturas avanzadas de procesamiento de información | 8 | 42 |
| Desarrollo y análisis de sistemas de software | 8 | 42 |
| Análisis de complejidad computacional | 8 | 45 |
| Administración de proyectos | 8 | 39 |
| Fundamentos teóricos y aplicaciones avanzadas | 8 | 42 |

**40 módulos** con, cada uno:

- una lección de teoría completa (≈29 000 palabras en total),
- objetivos de aprendizaje,
- puntos clave para memorizar,
- errores frecuentes en el examen,
- recursos para profundizar (libros, videos, artículos),
- un quiz de 5–6 preguntas con explicación de cada respuesta.

En total: **220 preguntas** de evaluación y **210 horas** de contenido estimadas.

Además, el **plan oficial del PCIC** (Tomo II): 72 programas con sus unidades, temario y
bibliografía. Las unidades del plan van recibiendo lecciones propias (Fase 3), con el mismo
formato que los módulos y un quiz por unidad. Ya tiene lección cada unidad de:

| Programa | Unidades con lección | Preguntas |
|---|---|---|
| Autómatas y lenguajes formales | 5 de 5 | 30 |
| Programación avanzada | 4 de 4 | 24 |
| Diseño y análisis de algoritmos | 6 de 6 (u2–u5 escritas; u1 y u6, módulos legacy promovidos) | 24 (+10 de u1 y u6) |
| Arquitectura de computadoras | 7 de 7 | 42 |

Con esto, las cuatro materias básicas tienen lección en todas sus unidades.

### Plan de referencia

Fecha de la prueba: **8 de abril de 2027**, la que figura en el plan oficial. Ritmo: **3 h diarias** (21 h/semana).

A 21 de diciembre de 2026:

- Disponible: 108 días, de los que 94 llevan contenido (los domingos son de repaso) ≈ **282 h**.
- Contenido: **311 h** (210 de los 40 módulos + 101 de las lecciones por unidad).
- Con 3 h diarias, el Horario deja sin hueco unas 29 h, todas de fundamentos previos (van al final).
  Para cubrirlo todo hacen falta **24 h/semana**.

Ambos valores se cambian en Ajustes, y la Ruta de estudio recalcula el plan sola.

---

## Las secciones

- **Panel** — progreso global, promedio en quizzes, horas pendientes, cuenta atrás hasta la prueba,
  cuál es tu siguiente paso y qué módulos son tu prioridad de repaso.
- **Ruta de estudio** — los 40 módulos en el orden del plan oficial: básicas, luego especializadas
  y optativas, y al final los fundamentos previos. Con plan estimado y aviso si el ritmo no da.
- **Horario diario** — qué estudiar cada día, repartiendo lo pendiente por los días que quedan.
  Los domingos son de repaso y simulacro; si te atrasas, el plan se reajusta solo.
- **Plan de estudios** — el plan oficial del PCIC (Tomo II): secciones, programas, unidades con su
  temario oficial, lecciones vinculadas y bibliografía. Las optativas se agrupan por campo.
- **Fundamentos previos** — los módulos que no forman parte del temario oficial, con progreso aparte.
- **Estudio** — la lección, con su lugar en el plan (unidad, material de apoyo o fundamentos).
  Incluye autoevaluación de confianza (1–5) y notas personales por módulo.
- **Quiz** — evaluación por módulo, agrupada por bloque del plan, con opciones mezcladas en cada intento y revisión de errores.
- **Simulacro** — examen que cruza los bloques del plan, con temporizador y sin revelar respuestas hasta entregar.
- **Evaluaciones** — historial completo de quizzes y simulacros, promedio por bloque del plan, pendientes de evaluar y puntos débiles.
- **Recordatorios** — con repetición diaria o semanal y aviso del navegador.
- **Recomendaciones** — bibliografía básica oficial de las materias obligatorias, lecturas y videos
  que acompañan a las lecciones, y una rutina semanal sugerida.
- **Tutor IA** — chat para resolver dudas, anclado a un módulo o a una unidad del plan (botón
  «Preguntar al tutor» en cada unidad). Con una unidad sin lección, usa su temario oficial.
- **Ajustes** — apariencia (claro, oscuro o automático), fecha de la prueba, horas semanales,
  configuración de la IA, exportar e importar.

### Tema claro y oscuro

El icono de sol o luna en la barra superior cambia el tema desde cualquier sección.
En **Ajustes → Apariencia** tienes además la opción **Automático**, que sigue la preferencia
de tu sistema operativo y cambia sola si tú la cambias.

### El simulacro

Es la pieza pensada para el tiempo que tienes. Se configura en tres campos: número de preguntas
(de 10 a las 220), tiempo límite (o sin límite) y alcance. El alcance por defecto es
**"solo mis puntos débiles"**, que no elige preguntas al azar sino que **pondera a favor de los
módulos donde vas flojo**: los nunca evaluados y los reprobados salen mucho más.
Los otros alcances son **"solo el plan oficial"** (deja fuera los fundamentos previos, que no
entran en la prueba), **"todo por igual"** y **"elegir bloques"** (Básicas, Especializadas,
Optativas, Fundamentos previos).

Diferencias con el quiz por módulo, que son deliberadas:

| | Quiz por módulo | Simulacro |
|---|---|---|
| Cobertura | Un módulo | Todos los bloques del plan |
| Corrección | Inmediata, tras cada pregunta | Solo al entregar |
| Navegación | Lineal | Libre, con navegador y marcas de revisión |
| Tiempo | Sin límite | Opcional |
| Efecto en el progreso | Sube el módulo | No lo toca (otra granularidad) |

Esa última fila es importante: un simulacro **no** sube el progreso de tus módulos, porque una
pregunta suelta no es lo mismo que aprobar el quiz completo. Lo que sí hace es alimentar la
**Prioridad de repaso** del Panel: un módulo que fallas en simulacros sube en esa lista por
encima de los demás.

Al entregar obtienes la nota, el desglose por bloque del plan, los módulos a repasar con enlace
directo a su lección y la revisión de cada fallo con su explicación. También puedes
**repetir solo las preguntas falladas**.

### Cómo se calcula el progreso

Cada módulo vale 100%: **50% por la lección** (marcada como *estudiando* o *dominado*) y
**50% por aprobar su quiz** con 70% o más.

El **progreso del plan** es la media de las unidades oficiales que ya tienen lección propia
(«con contenido»). Junto a él se muestra la cobertura: cuántas de las unidades oficiales tienen
lección. El material de apoyo se estudia igual, pero no suma al plan, y los fundamentos previos
llevan su propia barra. La clasificación de cada módulo está en `tools/mapeo-legacy.md`.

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
  cinco áreas del perfil de egreso, pero conviene contrastarla con la bibliografía citada.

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
  objectives: ["...", "..."],
  lesson: `<h4>Subtítulo</h4><p>Teoría en HTML…</p>`,
  keyPoints: ["...", "..."],
  traps: ["...", "..."],
  resources: [{ type: "libro", title: "…", author: "…", note: "…", url: "" }],
  quiz: [{ q: "…", options: ["a","b","c","d"], answer: 0, explain: "…" }]
}
```

### Lección para una unidad del plan oficial

Las lecciones escritas para una unidad del plan van en `data/unidades/<slug-del-programa>.js`,
un archivo por programa, que se añade también a `index.html` y a `tools/selftest.html`.
Cada lección lleva los mismos campos que un módulo más `unitNum`, el número de la unidad:

```js
window.UNIT_LESSONS = window.UNIT_LESSONS || [];
window.UNIT_LESSONS.push({
  programSlug: "automatas-y-lenguajes-formales",
  lessons: [
    { id: "alf-u1", unitNum: 1, title: "…", level: "base", hours: 6,
      objectives: […], lesson: `…`, keyPoints: […], traps: […], resources: […], quiz: […] }
  ]
});
```

La unidad pasa sola a «con contenido» y suma al progreso del plan. La lección debe seguir los
subtemas oficiales de la unidad (se ven en la página del programa). Una unidad no puede tener
dos lecciones, ni una lección si ya tiene un módulo legacy promovido.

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
| `tools/selftest.html` | 169 comprobaciones automáticas de la lógica y de la interfaz, con clics reales. Ábrelo en el navegador y lee el resultado al final de la página. |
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
js/plan.js          Acceso al plan oficial: estados de unidad, niveles, orden y progreso
js/views.js         Panel, ruta, plan de estudios, programa, fundamentos, lección
js/views2.js        Quiz, evaluaciones, recordatorios, recomendaciones, tutor, ajustes
js/simulacro.js     Examen cruzado: selección ponderada, temporizador y corrección
js/horario.js       Planificador diario y reparto del temario
js/app.js           Enrutado, acciones, avisos, arranque
data/disciplinas/   Los cinco archivos de contenido
tools/              Validación, autoprueba y capturas
```

Las versiones antiguas de navegador no soportan algunas funciones (avisos del sistema,
`color-mix` en CSS). En Chrome, Edge o Firefox actuales funciona todo.
