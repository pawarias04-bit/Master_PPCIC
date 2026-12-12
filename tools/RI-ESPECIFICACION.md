# Especificación del curso de Recuperación de Información

Este documento es la norma común para todos los módulos. Si algo no está aquí, mira
`data/disciplinas/software.js` como ejemplo de tono y formato.

## 1. Archivo y formato

Cada módulo va en su propio archivo:

```
data/disciplinas/ri/mNN.js
```

Contenido exacto (sin `require`, sin `export`, sin TypeScript):

```js
/* Módulo NN — Título */
window.RI_MODULES = window.RI_MODULES || [];
window.RI_MODULES.push({
  id: "ri-mNN",
  ...
});
```

No añadas nada más al archivo. Los archivos se cargan en orden m01…m11 y luego
`data/disciplinas/ri.js` construye la disciplina con `window.RI_MODULES`.

## 2. Esquema de un módulo

```js
{
  id: "ri-m2",
  title: "Recuperación booleana: consultas, postings y optimización",
  level: "base",              // base | intermedio | avanzado
  hours: 5,
  objectives: [ "…", "…", "…" ],      // 3-4, en infinitivo
  lesson: `… HTML …`,                 // ver reglas
  formulas: [                          // 2-6; se muestran en un formulario
    { name: "Intersección", expr: "postings(t1) ∩ postings(t2)", note: "…" }
  ],
  exercises: [                         // 3-5, resueltos paso a paso
    { q: "…enunciado…", solution: "<p>…solución completa…</p>" }
  ],
  lab: {                               // opcional
    title: "Laboratorio: …",
    route: "laboratorio/booleano",
    python: "laboratorio/02_indice_invertido.py",
    note: "…qué se practica…"
  },
  keyPoints: [ "…", … ],               // 6-9
  traps: [ "…", … ],                   // 5-7, errores de examen
  resources: [                         // 4-6
    { type: "libro"|"paper"|"video"|"curso"|"practica"|"otro",
      title: "…", author: "…", note: "…", url: "" }
  ],
  quiz: [                              // 6-8 preguntas
    { q: "…", options: ["…","…","…","…"], answer: 0, explain: "…" }
  ]
}
```

Reglas duras:

- `id` exacto `ri-m1` … `ri-m11` (sin cero delante).
- `hours` entre 4 y 6.
- `lesson` **entre 1.800 y 3.000 palabras** (texto visible). Es el corazón del curso.
- `quiz`: exactamente 4 opciones por pregunta, una sola correcta, `answer` con el
  índice correcto (0-3), y `explain` que diga por qué la correcta lo es **y** por qué
  falla al menos un distractor. Al menos 2 preguntas numéricas o de cálculo por módulo.
  Nunca uses "todas las anteriores" ni "ninguna de las anteriores".
- `exercises`: al menos uno numérico con la traza completa (no solo el resultado).
- `resources.url` vacía (`""`) salvo que sea una URL estable y comprobable.
- Todos los textos en español neutro, tuteo, sin relleno.

## 3. HTML permitido en `lesson` y `solution`

Etiquetas: `p, ul, ol, li, strong, em, code, pre, table, tr, th, td, blockquote,
div, h4, h5, br, span`. Nada de `<script>`, `<style>`, `<iframe>`, `<img>`.

- Subtítulos con `<h4>`, nunca `<h1>`/`<h2>`/`<h3>` (la vista ya pone el título).
- Tablas comparativas con `<table><tr><th>…</th></tr>…</table>`.
- Avisos con `<div class="callout"><div class="ct">Título</div><p>…</p></div>`
  y variante `class="callout warn"`.
- Fórmulas y código en `<pre><code>…</code></pre>`.
- **Dentro de `<pre><code>` escapa `<` como `&lt;` y `>` como `&gt;`** (si no, se
  rompe el HTML y el validador falla). Los acentos y símbolos (Σ, ×, ∩, ∪, ¬, √,
  ≤, ≥, ≠, ∈) se escriben directamente.
- Cierra todas las etiquetas. El validador cuenta aperturas y cierres de
  `p, ul, ol, pre, table, blockquote, div`.

## 4. Tono y calidad pedagógica

El alumno es un estudiante de maestría con examen **en menos de un mes**. Cada
párrafo debe aportar algo evaluable o una intuición que evite un error.

- Explica **primero la idea**, después la fórmula, después un ejemplo numérico.
- Define cada término la primera vez que aparece, y da su equivalente en inglés
  entre paréntesis cuando ayude (`lista de posteo (postings list)`).
- Usa el corpus del curso (abajo) en todos los ejemplos, con los textos exactos.
- Incluye al menos: una tabla comparativa, un bloque de código/fórmula, un ejemplo
  resuelto paso a paso y un aviso de error frecuente dentro de la lección.
- Nada de frases vacías ("es importante destacar", "en la actualidad", "cabe
  señalar"). Nada de markdown: el contenido es HTML.
- Los números deben ser correctos y comprobables. Si un ejercicio pide un cálculo,
  hazlo tú antes de escribirlo y revisa la aritmética dos veces.

## 5. Corpus del curso (usar siempre estos documentos)

Está en `data/ri-corpus.js` (léelo). Resumen:

| id | título | contenido |
|---|---|---|
| d1 | Qué es recuperar información | definición de RI, índice, relevancia, precisión y exhaustividad |
| d2 | El modelo booleano | AND/OR/NOT, no ordena, control preciso |
| d3 | El índice invertido | término → lista de posteo, frecuencia, posiciones, frases |
| d4 | Recuperación tolerante | errores de escritura, distancia de edición, k-gramas, comodines |
| d5 | Construcción y compresión | bloques, fusión, compresión, memoria |
| d6 | El modelo vectorial | vectores de pesos, tf-idf, coseno, ranking |
| d7 | Evaluar el sistema | juicio de relevancia, precisión, exhaustividad, MAP |
| d8 | Retroalimentación y expansión | Rocchio, expansión, tesauro, ruido |

Si un módulo necesita otro ejemplo (p. ej. una colección de 3 documentos para una
tabla), puedes inventarlo, pero **debe declararse en el propio módulo** y ser
consistente dentro de él.

## 6. Verificación obligatoria

Después de escribir el módulo:

```
node tools/validate.js
```

Debe terminar sin errores. Corrige lo que señale. No entregues un módulo con avisos
de etiquetas desbalanceadas, respuestas fuera de rango ni lecciones cortas.

## 7. Qué NO hacer

- No toques `index.html`, `js/`, `styles.css`, `README.md` ni otros módulos.
- No añadas dependencias ni llamadas a red.
- No inventes citas bibliográficas falsas: usa libros y artículos reales
  (Manning–Raghavan–Schütze; Salton; Robertson & Sparck Jones; Rocchio; Croft;
  Büttcher; Baeza-Yates; TREC; etc.).
- No repitas el mismo ejemplo con los mismos números en dos módulos.