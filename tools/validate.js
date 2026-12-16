/* ============================================================
   validate.js — Comprueba la integridad del contenido del programa.
   Uso:  node tools/validate.js
   No forma parte del sitio; es una herramienta de mantenimiento.
   ============================================================ */
"use strict";

global.window = {};

var path = require("path");
var FILES = [
  "arquitecturas.js",
  "software.js",
  "complejidad.js",
  "proyectos.js",
  "fundamentos.js",
  "programacion.js",
  "redes.js",
  "ia.js",
  "vision.js",
  "cientifica.js",
  "basedatos.js"
];

FILES.forEach(function (f) {
  require(path.join(__dirname, "..", "data", "disciplinas", f));
});

// Los exámenes modelo viven en data/modelos.js
require(path.join(__dirname, "..", "data", "modelos.js"));

var C = global.window.CURRICULUM;
var errors = [];
var warnings = [];
var stats = { disciplines: 0, modules: 0, questions: 0, lessons: 0, words: 0, resources: 0, hours: 0 };

function err(msg) { errors.push(msg); }
function warn(msg) { warnings.push(msg); }

if (!C || !Array.isArray(C.disciplines) || !C.disciplines.length) {
  err("No se cargó ninguna disciplina.");
}

var seenDiscipline = {};
var seenModule = {};

(C.disciplines || []).forEach(function (d) {
  stats.disciplines++;

  ["id", "name", "short", "icon", "color", "blurb"].forEach(function (k) {
    if (!d[k]) err("Disciplina '" + (d.id || "?") + "': falta el campo '" + k + "'.");
  });

  if (seenDiscipline[d.id]) err("Id de disciplina duplicado: " + d.id);
  seenDiscipline[d.id] = true;

  if (!d.color || !/^#[0-9a-f]{6}$/i.test(d.color)) {
    err("Disciplina '" + d.id + "': color no es un hex de 6 dígitos (" + d.color + ").");
  }

  if (!Array.isArray(d.modules) || !d.modules.length) {
    err("Disciplina '" + d.id + "': no tiene módulos.");
    return;
  }

  if (!Array.isArray(d.route) || !d.route.length) warn("Disciplina '" + d.id + "': sin ruta interna.");
  if (!Array.isArray(d.books) || !d.books.length) warn("Disciplina '" + d.id + "': sin libros recomendados.");
  if (!Array.isArray(d.videos) || !d.videos.length) warn("Disciplina '" + d.id + "': sin videos recomendados.");

  d.modules.forEach(function (m) {
    stats.modules++;
    if (!m.id) { err("Módulo sin id en disciplina " + d.id); return; }
    if (seenModule[m.id]) err("Id de módulo duplicado: " + m.id);
    seenModule[m.id] = true;

    if (!m.title) err("Módulo " + m.id + ": sin título.");
    if (!m.level) err("Módulo " + m.id + ": sin nivel.");
    else if (["base", "intermedio", "avanzado"].indexOf(m.level) === -1) {
      err("Módulo " + m.id + ": nivel inválido '" + m.level + "'.");
    }
    if (typeof m.hours !== "number" || m.hours <= 0) err("Módulo " + m.id + ": horas inválidas.");
    else stats.hours += m.hours;

    if (!m.lesson || m.lesson.length < 300) {
      err("Módulo " + m.id + ": lección ausente o demasiado corta (" + ((m.lesson || "").length) + " caracteres).");
    } else {
      stats.lessons++;
      stats.words += m.lesson.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
      // Comprueba que las etiquetas HTML abiertas están cerradas de forma razonable.
      ["<p", "<ul", "<ol", "<pre", "<table", "<blockquote", "<div"].forEach(function (tag) {
        var name = tag.slice(1);
        var open = (m.lesson.match(new RegExp(tag + "[\\s>]", "g")) || []).length;
        var close = (m.lesson.match(new RegExp("</" + name + ">", "g")) || []).length;
        if (open !== close) {
          err("Módulo " + m.id + ": etiquetas " + name + " desbalanceadas (abre " + open + ", cierra " + close + ").");
        }
      });
    }

    if (!Array.isArray(m.objectives) || m.objectives.length < 2) {
      warn("Módulo " + m.id + ": menos de 2 objetivos.");
    }
    if (!Array.isArray(m.keyPoints) || m.keyPoints.length < 3) {
      warn("Módulo " + m.id + ": menos de 3 puntos clave.");
    }
    if (!Array.isArray(m.traps) || m.traps.length < 2) {
      warn("Módulo " + m.id + ": menos de 2 errores frecuentes.");
    }

    if (!Array.isArray(m.resources) || m.resources.length < 2) {
      warn("Módulo " + m.id + ": menos de 2 recursos para profundizar.");
    } else {
      stats.resources += m.resources.length;
      m.resources.forEach(function (r, i) {
        if (!r.title) err("Módulo " + m.id + ", recurso " + i + ": sin título.");
        if (!r.type) warn("Módulo " + m.id + ", recurso " + i + ": sin tipo.");
        if (r.url && !/^https?:\/\//.test(r.url)) {
          err("Módulo " + m.id + ", recurso " + i + ": URL no absoluta (" + r.url + ").");
        }
      });
    }

    if (!Array.isArray(m.quiz) || m.quiz.length < 4) {
      err("Módulo " + m.id + ": el quiz necesita al menos 4 preguntas (tiene " + ((m.quiz || []).length) + ").");
      return;
    }

    m.quiz.forEach(function (q, qi) {
      stats.questions++;
      var ref = "Módulo " + m.id + ", pregunta " + (qi + 1);
      if (!q.q) err(ref + ": sin enunciado.");
      if (!Array.isArray(q.options) || q.options.length < 3) {
        err(ref + ": necesita al menos 3 opciones.");
        return;
      }
      if (typeof q.answer !== "number" || q.answer < 0 || q.answer >= q.options.length) {
        err(ref + ": índice de respuesta fuera de rango (" + q.answer + ") con " + q.options.length + " opciones.");
      }
      if (q.options.some(function (o) { return !o || !String(o).trim(); })) {
        err(ref + ": hay una opción vacía.");
      }
      var norm = q.options.map(function (o) { return String(o).trim().toLowerCase(); });
      var dup = norm.filter(function (o, i) { return norm.indexOf(o) !== i; });
      if (dup.length) err(ref + ": opciones duplicadas (" + dup[0] + ").");
      if (!q.explain) warn(ref + ": sin explicación.");
    });
  });
});

/* ---------- Exámenes modelo ---------- */

var MODELS = (global.window.EXAM_MODELS || []);
var seenModel = {};
var totalObligatorias = 0;
(C.disciplines || []).forEach(function (d) {
  (d.modules || []).forEach(function (m) {
    if (!m.optional) totalObligatorias += (m.quiz || []).length;
  });
});

MODELS.forEach(function (mo) {
  if (!mo.id) { err("Examen modelo sin id."); return; }
  if (seenModel[mo.id]) err("Id de examen modelo duplicado: " + mo.id);
  seenModel[mo.id] = true;
  if (!mo.title) err("Modelo " + mo.id + ": sin título.");
  if (typeof mo.count !== "number" || mo.count <= 0) err("Modelo " + mo.id + ": número de preguntas inválido.");
  if (typeof mo.minutes !== "number" || mo.minutes < 0) err("Modelo " + mo.id + ": tiempo inválido.");
  if (typeof mo.seed !== "number") err("Modelo " + mo.id + ": falta la semilla.");
  if (mo.count > totalObligatorias) {
    err("Modelo " + mo.id + ": pide " + mo.count + " preguntas y solo hay " + totalObligatorias + " obligatorias.");
  }
  // Los exámenes de resistencia se salen a propósito de las ~60 preguntas.
  if (mo.kind !== "resistencia" && (mo.count < 55 || mo.count > 65)) {
    warn("Modelo " + mo.id + ": se esperaban unas 60 preguntas y tiene " + mo.count + ".");
  }
  if (mo.weights) {
    Object.keys(mo.weights).forEach(function (k) {
      if (!seenDiscipline[k]) err("Modelo " + mo.id + ": disciplina desconocida en el reparto: " + k);
      if (!(Number(mo.weights[k]) >= 0)) err("Modelo " + mo.id + ": peso inválido en " + k);
    });
  }
});
stats.models = MODELS.length;

/* ---------- Informe ---------- */

console.log("");
console.log("  Contenido del programa");
console.log("  ----------------------");
console.log("  Disciplinas .......... " + stats.disciplines);
console.log("  Módulos .............. " + stats.modules);
console.log("  Lecciones ............ " + stats.lessons + "  (~" + stats.words.toLocaleString("es-ES") + " palabras de teoría)");
console.log("  Preguntas de quiz .... " + stats.questions);
console.log("  Recursos citados ..... " + stats.resources);
console.log("  Horas estimadas ...... " + stats.hours);
console.log("  Exámenes modelo ...... " + (stats.models || 0) + "  (" + totalObligatorias + " preguntas obligatorias disponibles)");
console.log("");

if (warnings.length) {
  console.log("  Avisos (" + warnings.length + "):");
  warnings.forEach(function (w) { console.log("    · " + w); });
  console.log("");
}

if (errors.length) {
  console.log("  ERRORES (" + errors.length + "):");
  errors.forEach(function (e) { console.log("    ✗ " + e); });
  console.log("");
  process.exit(1);
}

console.log("  Sin errores. Contenido íntegro.");
console.log("");
