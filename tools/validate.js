/* ============================================================
   validate.js — Comprueba la integridad del contenido del programa.
   Uso:  node tools/validate.js
   No forma parte del sitio; es una herramienta de mantenimiento.
   ============================================================ */
"use strict";

global.window = {};

var fs = require("fs");
var path = require("path");

// --- Carga de las fuentes antiguas (CURRICULUM) -----------------------------
var DISC_FILES = [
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
DISC_FILES.forEach(function (f) {
  require(path.join(__dirname, "..", "data", "disciplinas", f));
});

// --- Carga de las fuentes nuevas (PLAN / BIBLIOGRAFIA / LEGACY) -------------
// Son archivos planos "window.X = {...};". Los evaluamos sobre el mismo shim.
function loadDataFile(rel) {
  var full = path.join(__dirname, "..", "data", rel);
  if (!fs.existsSync(full)) return false;
  var code = fs.readFileSync(full, "utf8");
  new Function("window", code)(global.window);
  return true;
}
var planLoaded = loadDataFile("plan-estudios.js");
var biblioLoaded = loadDataFile("bibliografia.js");
var legacyLoaded = loadDataFile("legacy-modules.js");
// Los exámenes modelo viven en data/modelos.js (archivo plano window.EXAM_MODELS).
loadDataFile("modelos.js");

var C = global.window.CURRICULUM;
var PLAN = global.window.PLAN;
var BIBLIOGRAFIA = global.window.BIBLIOGRAFIA;
var LEGACY = global.window.LEGACY;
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

  d.modules.forEach(function (m) { checkModule(m, "disciplina " + d.id); });
});

function checkModule(m, owner) {
    stats.modules++;
    if (!m.id) { err("Módulo sin id en " + owner); return; }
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
}

/* ---------- Validación del nuevo esquema (PLAN / BIBLIOGRAFIA / LEGACY) ---- */

var planStats = { programas: 0, unidades: 0, subtemas: 0, basicas: 0, especializadas: 0, optativas: 0, investigacion: 0, campos: {} };
if (!PLAN) {
  err("No se cargó data/plan-estudios.js (PLAN).");
} else {
  if (!Array.isArray(PLAN.sections) || PLAN.sections.length < 4) {
    err("PLAN.sections debe tener al menos 4 secciones (basicas, especializadas, optativas, investigacion).");
  }
  var seenProgIds = {};
  (PLAN.sections || []).forEach(function (sec) {
    function countProgs(list, which) {
      (list || []).forEach(function (p) {
        planStats.programas++;
        planStats[which] = (planStats[which] || 0) + 1;
        if (!p.id || !p.name) err("Programa sin id o nombre en sección " + sec.id);
        if (seenProgIds[p.id]) err("Id de programa duplicado: " + p.id);
        seenProgIds[p.id] = true;
        if (!p.informativo && (!p.caracter || !p.caracter.length)) warn("Programa " + p.id + " sin 'caracter'.");
        if (!Array.isArray(p.units)) err("Programa " + p.id + " sin units[].");
        else {
          p.units.forEach(function (u) {
            planStats.unidades++;
            if (!u.id) err("Unidad sin id en " + p.id);
            if (!Array.isArray(u.subtopics)) warn("Unidad " + u.id + " sin subtopics[].");
            else planStats.subtemas += u.subtopics.length;
            if (["temario", "con-contenido"].indexOf(u.state) === -1) {
              err("Unidad " + u.id + " con state inválido: " + u.state);
            }
          });
        }
        if (!p.informativo && (!p.bibliografiaBasicaRefs || !p.bibliografiaBasicaRefs.length)) {
          // no es error: lo marca 'anomalies' en el propio programa
          if (!p.anomalies || p.anomalies.indexOf("bibliografia-basica-vacia") === -1) {
            warn("Programa " + p.id + ": bibliografía básica vacía y sin anomalía registrada.");
          }
        }
      });
    }
    if (sec.id === "basicas") countProgs(sec.programs, "basicas");
    else if (sec.id === "especializadas") countProgs(sec.programs, "especializadas");
    else if (sec.id === "optativas") {
      (sec.campos || []).forEach(function (c) {
        planStats.campos[c.id] = (c.programs || []).length;
        countProgs(c.programs, "optativas");
      });
    } else if (sec.id === "investigacion") countProgs(sec.programs, "investigacion");
  });
  if (planStats.programas !== 72) err("Se esperaban 72 programas en PLAN; hay " + planStats.programas);
  if (planStats.basicas !== 4) err("Se esperaban 4 básicas; hay " + planStats.basicas);
}

var biblioStats = { entries: 0, huerfanas: 0 };
if (!BIBLIOGRAFIA) {
  err("No se cargó data/bibliografia.js (BIBLIOGRAFIA).");
} else {
  var entries = BIBLIOGRAFIA.entries || [];
  biblioStats.entries = entries.length;
  var biblioIds = {};
  entries.forEach(function (e) {
    if (!e.id || !e.raw) err("Entrada de bibliografía incompleta: " + JSON.stringify(e).slice(0, 80));
    if (biblioIds[e.id]) err("Id de bibliografía duplicado: " + e.id);
    biblioIds[e.id] = true;
    if (!Array.isArray(e.usedIn) || e.usedIn.length === 0) biblioStats.huerfanas++;
    if (typeof e.usedCount !== "number" || e.usedCount !== (e.usedIn || []).length) {
      err("Entrada " + e.id + ": usedCount no cuadra con usedIn.");
    }
  });
}

var legacyStats = { modules: 0, promovidos: 0, apoyo: 0, fundamentos: 0 };
if (!LEGACY) {
  err("No se cargó data/legacy-modules.js (LEGACY).");
} else {
  var ids = Object.keys(LEGACY.byId || {});
  legacyStats.modules = ids.length;
  if (ids.length !== 40) err("Se esperaban 40 módulos legacy; hay " + ids.length);
  legacyStats.promovidos = Object.keys((LEGACY.mapping || {}).promovidos || {}).length;
  legacyStats.apoyo = Object.keys((LEGACY.mapping || {}).apoyo || {}).length;
  legacyStats.fundamentos = ((LEGACY.mapping || {}).fundamentos || []).length;
  if (legacyStats.promovidos + legacyStats.apoyo + legacyStats.fundamentos !== 40) {
    err("Mapeo legacy incompleto: " + legacyStats.promovidos + " + " + legacyStats.apoyo + " + " + legacyStats.fundamentos + " ≠ 40");
  }
  // Cada id del mapeo existe en byId.
  var mapIds = {};
  Object.keys((LEGACY.mapping || {}).promovidos || {}).forEach(function (id) { mapIds[id] = true; });
  Object.keys((LEGACY.mapping || {}).apoyo || {}).forEach(function (id) { mapIds[id] = true; });
  ((LEGACY.mapping || {}).fundamentos || []).forEach(function (id) { mapIds[id] = true; });
  Object.keys(mapIds).forEach(function (id) {
    if (!LEGACY.byId[id]) err("Mapeo referencia id inexistente en LEGACY.byId: " + id);
  });
  ids.forEach(function (id) {
    if (!mapIds[id]) err("Módulo legacy " + id + " sin destino en el mapeo.");
  });
  // Cada promovido apunta a un programa y unidad válidos.
  var planProgSlugs = {};
  if (PLAN) (PLAN.sections || []).forEach(function (sec) {
    (sec.programs || []).forEach(function (p) { planProgSlugs[p.slug] = p; });
    (sec.campos || []).forEach(function (c) {
      (c.programs || []).forEach(function (p) { planProgSlugs[p.slug] = p; });
    });
  });
  Object.entries((LEGACY.mapping || {}).promovidos || {}).forEach(function (kv) {
    var id = kv[0], info = kv[1];
    var p = planProgSlugs[info.programSlug];
    if (!p) err("Promovido " + id + ": programa '" + info.programSlug + "' no existe en PLAN.");
    else {
      var u = (p.units || []).find(function (u) { return u.num === info.unitNum; });
      if (!u) err("Promovido " + id + ": unidad " + info.unitNum + " no existe en " + info.programSlug);
    }
  });
}

/* ---------- Lecciones escritas por unidad (data/unidades/*.js) ---------- */

var legacyContent = JSON.parse(JSON.stringify(stats));   // el informe legacy no incluye lo que sigue
var unitStats = { programas: 0, lecciones: 0, preguntas: 0, palabras: 0 };
var UNIT_DIR = path.join(__dirname, "..", "data", "unidades");
if (fs.existsSync(UNIT_DIR)) {
  fs.readdirSync(UNIT_DIR).filter(function (f) { return /\.js$/.test(f); }).sort().forEach(function (f) {
    loadDataFile(path.join("unidades", f));
  });
}
var takenUnits = {};
Object.entries((LEGACY && LEGACY.mapping && LEGACY.mapping.promovidos) || {}).forEach(function (kv) {
  takenUnits[kv[1].programSlug + "#" + kv[1].unitNum] = kv[0];
});
var progBySlug = {};
if (PLAN) (PLAN.sections || []).forEach(function (sec) {
  (sec.programs || []).forEach(function (p) { progBySlug[p.slug] = p; });
  (sec.campos || []).forEach(function (c) { (c.programs || []).forEach(function (p) { progBySlug[p.slug] = p; }); });
});
(global.window.UNIT_LESSONS || []).forEach(function (g) {
  unitStats.programas++;
  var p = progBySlug[g.programSlug];
  if (!p) { err("Lecciones por unidad: el programa '" + g.programSlug + "' no existe en PLAN."); return; }
  (g.lessons || []).forEach(function (l) {
    var q0 = stats.questions, w0 = stats.words;
    checkModule(l, "unidades/" + g.programSlug);
    unitStats.lecciones++;
    unitStats.preguntas += stats.questions - q0;
    unitStats.palabras += stats.words - w0;
    if (!(p.units || []).some(function (u) { return u.num === l.unitNum; })) {
      err("Lección " + l.id + ": la unidad " + l.unitNum + " no existe en " + g.programSlug + ".");
    }
    var key = g.programSlug + "#" + l.unitNum;
    if (takenUnits[key]) err("Lección " + l.id + ": la unidad " + l.unitNum + " de " + g.programSlug + " ya tiene contenido (" + takenUnits[key] + ").");
    takenUnits[key] = l.id;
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
console.log("  Contenido CURRICULUM (disciplinas y módulos)");
console.log("  -------------------------------------------");
console.log("  Disciplinas .......... " + legacyContent.disciplines);
console.log("  Módulos .............. " + legacyContent.modules);
console.log("  Lecciones ............ " + legacyContent.lessons + "  (~" + legacyContent.words.toLocaleString("es-ES") + " palabras de teoría)");
console.log("  Preguntas de quiz .... " + legacyContent.questions);
console.log("  Recursos citados ..... " + legacyContent.resources);
console.log("  Horas estimadas ...... " + legacyContent.hours);
console.log("");
console.log("  Exámenes modelo");
console.log("  ---------------");
console.log("  Modelos .............. " + MODELS.length);
console.log("  Preguntas obligatorias " + totalObligatorias);
console.log("");
console.log("  Plan oficial PCIC (PLAN)");
console.log("  ------------------------");
console.log("  Programas ............ " + planStats.programas + " (esperado 72)");
console.log("     básicas ........... " + (planStats.basicas || 0));
console.log("     especializadas .... " + (planStats.especializadas || 0));
console.log("     optativas ......... " + (planStats.optativas || 0));
console.log("     investigación ..... " + (planStats.investigacion || 0));
console.log("  Unidades totales ..... " + planStats.unidades);
console.log("  Subtemas totales ..... " + planStats.subtemas);
console.log("");
console.log("  Bibliografía consolidada");
console.log("  ------------------------");
console.log("  Entradas únicas ...... " + biblioStats.entries);
console.log("  Sin usedIn ........... " + biblioStats.huerfanas);
console.log("");
console.log("  Registro legacy (LEGACY)");
console.log("  ------------------------");
console.log("  Módulos indexados .... " + legacyStats.modules + " (esperado 40)");
console.log("     promovidos ........ " + legacyStats.promovidos);
console.log("     material de apoyo . " + legacyStats.apoyo);
console.log("     fundamentos previos " + legacyStats.fundamentos);
console.log("");
console.log("  Lecciones por unidad del plan (data/unidades)");
console.log("  ---------------------------------------------");
console.log("  Programas ............ " + unitStats.programas);
console.log("  Lecciones ............ " + unitStats.lecciones + "  (~" + unitStats.palabras.toLocaleString("es-ES") + " palabras)");
console.log("  Preguntas de quiz .... " + unitStats.preguntas);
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
