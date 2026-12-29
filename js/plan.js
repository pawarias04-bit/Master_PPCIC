/* ============================================================
   plan.js — Capa de acceso al plan oficial PCIC (window.PLAN)
   y al registro de módulos legacy (window.LEGACY).

   El estado "con-contenido" de una unidad no viene en PLAN: se
   deriva aquí de LEGACY.mapping.promovidos y de las lecciones
   escritas por unidad (window.UNIT_LESSONS). El progreso sigue
   guardado por id de módulo legacy (cx-m1, sw-m2...), así que el
   historial de localStorage no necesita migración.
   ============================================================ */
(function () {
  "use strict";

  var PLAN = window.PLAN || { meta: {}, sections: [] };
  var LEG = window.LEGACY || { byId: {}, byDiscipline: {}, mapping: {} };
  var MAP = LEG.mapping || {};
  var PROMOVIDOS = MAP.promovidos || {};
  var APOYO = {};
  Object.keys(MAP.apoyo || {}).forEach(function (id) { APOYO[id] = MAP.apoyo[id]; });
  var FUNDAMENTOS = MAP.fundamentos || [];
  var POR_PROGRAMA = MAP.porPrograma || {};

  // Contenido añadido después del mapeo legacy (las seis disciplinas nuevas y
  // las ampliaciones de arquitecturas y fundamentos). Se vincula como material
  // de apoyo del programa oficial correspondiente: se estudia y evalúa, pero
  // no sustituye a las unidades oficiales ni suma al % del plan.
  var EXTRA_APOYO = {};
  function extra(programSlug, ids) {
    ids.forEach(function (id) { EXTRA_APOYO[id] = { programSlug: programSlug, units: [] }; });
  }
  extra("arquitectura-de-computadoras", ["arq-m9", "arq-m10"]);
  extra("automatas-y-lenguajes-formales", ["fd-m9"]);
  extra("logica-computacional", ["fd-m10"]);
  extra("programacion-avanzada", ["prg-m1", "prg-m2", "prg-m3", "prg-m4", "prg-m5", "prg-m6"]);
  extra("redes-de-computadoras", ["red-m1", "red-m2", "red-m3", "red-m4", "red-m5", "red-m6"]);
  extra("inteligencia-artificial", ["ia-m1", "ia-m2", "ia-m3", "ia-m4", "ia-m5", "ia-m6"]);
  extra("vision-computacional", ["vis-m1", "vis-m2", "vis-m3", "vis-m4", "vis-m5", "vis-m6"]);
  extra("modelacion-matematica-y-computacional-i", ["cm-m1", "cm-m2", "cm-m3", "cm-m4", "cm-m5"]);
  extra("bases-de-datos-i", ["bd-m1", "bd-m2", "bd-m3", "bd-m4", "bd-m5", "bd-m6"]);
  Object.keys(EXTRA_APOYO).forEach(function (id) { if (!APOYO[id]) APOYO[id] = EXTRA_APOYO[id]; });

  function isOptional(id) {
    var hit = UI.findModule(id);
    return !!(hit && hit.mod && hit.mod.optional);
  }
  function apoyoIds() {
    return Object.keys(APOYO).filter(function (id) { return !isOptional(id); });
  }

  var SECTION_SHORT = { basicas: "Básicas", especializadas: "Especializadas", optativas: "Optativas", investigacion: "Investigación" };

  // Bloques de estudio: las tres secciones del plan con material + fundamentos previos.
  var BLOCK_IDS = ["basicas", "especializadas", "optativas", "fundamentos"];
  var BLOCK_LABEL = { basicas: "Básicas", especializadas: "Especializadas", optativas: "Optativas", fundamentos: "Fundamentos previos" };

  // Niveles de estudio acordados en tools/mapeo-legacy.md.
  // El 3 (resto del plan, sin material) no tiene módulos estudiables todavía.
  var LEVELS = [
    { n: 1, label: "Básicas del plan", detail: "Unidades con contenido y material de apoyo de las cuatro materias básicas obligatorias." },
    { n: 2, label: "Especializadas y optativas", detail: "Unidades con contenido y material de apoyo de las materias especializadas y optativas." },
    { n: 3, label: "Resto del plan", detail: "Unidades oficiales que todavía no tienen lección propia." },
    { n: 4, label: "Fundamentos previos", detail: "Módulos que no forman parte del temario oficial. Tienen progreso aparte y no suman al plan." }
  ];

  var CAT_LABEL = { contenido: "Unidad del plan", apoyo: "Material de apoyo", fundamentos: "Fundamentos" };

  /* ---------- Índices ---------- */

  var sections = PLAN.sections || [];
  var programs = [];        // todos, en orden del plan
  var bySlug = {};
  var campoName = {};       // slug -> nombre del campo (optativas)
  var progIndex = {};       // slug -> posición en el plan

  sections.forEach(function (s) {
    var list = (s.programs || []).slice();
    (s.campos || []).forEach(function (c) {
      (c.programs || []).forEach(function (p) { campoName[p.slug] = c.name; list.push(p); });
    });
    list.forEach(function (p) {
      progIndex[p.slug] = programs.length;
      programs.push(p);
      bySlug[p.slug] = p;
    });
  });

  var sectionById = {};
  sections.forEach(function (s) { sectionById[s.id] = s; });

  // Lecciones escritas para una unidad del plan (data/unidades/*.js).
  var UNIT_LINK = {};       // lessonId -> { programSlug, unitNum }
  (window.UNIT_LESSONS || []).forEach(function (g) {
    (g.lessons || []).forEach(function (l) { UNIT_LINK[l.id] = { programSlug: g.programSlug, unitNum: l.unitNum }; });
  });

  // "slug#num" -> id del módulo que da contenido a la unidad: una lección
  // legacy promovida o una lección escrita para esa unidad.
  var unitContent = {};
  [PROMOVIDOS, UNIT_LINK].forEach(function (src) {
    Object.keys(src).forEach(function (id) {
      unitContent[src[id].programSlug + "#" + src[id].unitNum] = id;
    });
  });
  var CONTENT_IDS = Object.keys(PROMOVIDOS).concat(Object.keys(UNIT_LINK));

  var bibById = {};
  ((window.BIBLIOGRAFIA || {}).entries || []).forEach(function (e) { bibById[e.id] = e; });

  var ROMAN = /^(I|II|III|IV|V|VI|VII|VIII|IX|X)$/;

  /* ---------- API ---------- */

  var Plan = {
    meta: PLAN.meta || {},
    LEVELS: LEVELS,

    sections: function () { return sections; },
    section: function (id) { return sectionById[id] || null; },
    sectionShort: function (id) { return SECTION_SHORT[id] || id; },

    // Programas que cuentan para el plan (sin las actividades informativas).
    programs: function (opts) {
      if (opts && opts.all) return programs;
      return programs.filter(function (p) { return !p.informativo; });
    },

    findProgram: function (slug) { return bySlug[slug] || null; },
    campoOf: function (p) { return campoName[p.slug] || null; },

    // Nombre oficial en mayúsculas → mayúscula inicial, conservando números romanos.
    displayName: function (p) {
      var words = String(p.name || "").toLowerCase().split(/\s+/);
      return words.map(function (w, i) {
        if (ROMAN.test(w.toUpperCase())) return w.toUpperCase();
        if (w === "java") return "Java";
        return i === 0 ? w.charAt(0).toUpperCase() + w.slice(1) : w;
      }).join(" ");
    },

    unitState: function (p, u) { return unitContent[p.slug + "#" + u.num] ? "con-contenido" : "temario"; },
    unitContentId: function (p, u) { return unitContent[p.slug + "#" + u.num] || null; },

    unitApoyo: function (p, u) {
      var pp = POR_PROGRAMA[p.slug];
      var pu = pp && pp.porUnidad ? pp.porUnidad[String(u.num)] : null;
      return pu ? (pu.apoyo || []).slice() : [];
    },

    // Material de apoyo vinculado al programa entero, sin unidad concreta.
    programApoyo: function (p) {
      return Object.keys(APOYO).filter(function (id) {
        return APOYO[id].programSlug === p.slug && !(APOYO[id].units || []).length;
      });
    },

    category: function (legacyId) {
      if (PROMOVIDOS[legacyId] || UNIT_LINK[legacyId]) return "contenido";
      if (APOYO[legacyId]) return "apoyo";
      if (FUNDAMENTOS.indexOf(legacyId) !== -1) return "fundamentos";
      return null;
    },

    categoryLabel: function (cat) { return CAT_LABEL[cat] || ""; },

    // Programa y unidades del plan a los que se vincula un módulo legacy.
    link: function (legacyId) {
      var pr = PROMOVIDOS[legacyId] || UNIT_LINK[legacyId];
      if (pr) return { program: bySlug[pr.programSlug] || null, units: [pr.unitNum] };
      var ap = APOYO[legacyId];
      if (ap) return { program: bySlug[ap.programSlug] || null, units: (ap.units || []).slice() };
      return null;
    },

    BLOCK_IDS: BLOCK_IDS,
    blockLabel: function (bid) { return BLOCK_LABEL[bid] || ""; },
    isOptional: isOptional,

    blockOf: function (legacyId) {
      var cat = Plan.category(legacyId);
      if (cat === "fundamentos") return "fundamentos";
      var l = Plan.link(legacyId);
      return l && l.program ? l.program.sectionId : null;
    },

    // Aciertos por bloque a partir de la revisión de un simulacro. Se calcula
    // desde moduleId, así que sirve también para simulacros guardados antes
    // de que existieran los bloques.
    breakdown: function (review) {
      var acc = {};
      (review || []).forEach(function (r) {
        var b = Plan.blockOf(r.moduleId);
        if (!b) return;
        if (!acc[b]) acc[b] = { score: 0, total: 0 };
        acc[b].total++;
        if (r.correct) acc[b].score++;
      });
      return BLOCK_IDS.filter(function (b) { return acc[b]; }).map(function (b) {
        return {
          id: b, label: BLOCK_LABEL[b], score: acc[b].score, total: acc[b].total,
          pct: Math.round(acc[b].score / acc[b].total * 100)
        };
      });
    },

    level: function (legacyId) {
      var cat = Plan.category(legacyId);
      if (cat === "fundamentos") return 4;
      var l = Plan.link(legacyId);
      if (!l || !l.program) return 4;
      return l.program.sectionId === "basicas" ? 1 : 2;
    },

    // Etiqueta corta de contexto: "DAA · Unidad 1", "Material de apoyo · Arquitectura..."
    contextLabel: function (legacyId) {
      var cat = Plan.category(legacyId);
      if (cat === "fundamentos") return "Fundamentos previos";
      var l = Plan.link(legacyId);
      if (!l || !l.program) return "";
      var name = Plan.displayName(l.program);
      var us = l.units.length ? " · " + (l.units.length === 1 ? "Unidad " : "Unidades ") + l.units.join(", ") : "";
      return (cat === "apoyo" ? "Apoyo · " : "") + name + us;
    },

    // Los 40 módulos estudiables en el orden de estudio del plan.
    // Devuelve { disc, mod } como UI.allModules(), más cat y level.
    studyItems: function () {
      var discOrder = Object.keys(LEG.byDiscipline || {});
      var LVL = { base: 0, intermedio: 1, avanzado: 2 };
      var items = UI.allModules().map(function (x) {
        var id = x.mod.id;
        var l = Plan.link(id);
        return {
          disc: x.disc, mod: x.mod,
          cat: Plan.category(id),
          level: Plan.level(id),
          _prog: l && l.program ? progIndex[l.program.slug] : 999,
          _unit: l && l.units.length ? Math.min.apply(null, l.units) : 99,
          _disc: discOrder.indexOf(x.disc.id),
          _lvl: LVL[x.mod.level] === undefined ? 1 : LVL[x.mod.level]
        };
      });
      items.sort(function (a, b) {
        if (a.level !== b.level) return a.level - b.level;
        if (a.level === 4) {
          if (a._lvl !== b._lvl) return a._lvl - b._lvl;
          if (a._disc !== b._disc) return a._disc - b._disc;
        } else {
          if (a._prog !== b._prog) return a._prog - b._prog;
          if (a._unit !== b._unit) return a._unit - b._unit;
        }
        return (a.mod.hours || 0) - (b.mod.hours || 0);
      });
      return items;
    },

    /* ---------- Progreso ---------- */

    // % global del plan: media de las unidades con contenido. La cobertura
    // dice cuántas de las unidades oficiales tienen ya lección propia.
    progress: function () {
      var unitsTotal = 0;
      Plan.programs().forEach(function (p) { unitsTotal += (p.units || []).length; });
      var content = avg(CONTENT_IDS);
      return {
        pct: content.pct,
        done: content.done,
        withContent: content.total,
        unitsTotal: unitsTotal,
        programsTotal: Plan.programs().length,
        fundamentos: avg(FUNDAMENTOS),
        apoyo: avg(apoyoIds())
      };
    },

    // Bloques para el panel: secciones del plan + fundamentos previos.
    blocks: function () {
      var out = [];
      ["basicas", "especializadas", "optativas"].forEach(function (sid) {
        var progs = Plan.programs().filter(function (p) { return p.sectionId === sid; });
        var units = 0, ids = [], withContent = 0;
        progs.forEach(function (p) {
          units += (p.units || []).length;
          (p.units || []).forEach(function (u) { if (Plan.unitContentId(p, u)) withContent++; });
        });
        CONTENT_IDS.concat(apoyoIds()).forEach(function (id) {
          if (Plan.blockOf(id) === sid) ids.push(id);
        });
        var a = avg(ids);
        out.push({
          id: sid, label: SECTION_SHORT[sid], route: "plan",
          programs: progs.length, units: units, withContent: withContent,
          studyTotal: a.total, studyDone: a.done, pct: a.pct
        });
      });
      var f = avg(FUNDAMENTOS);
      out.push({
        id: "fundamentos", label: "Fundamentos previos", route: "fundamentos",
        programs: 0, units: 0, withContent: 0,
        studyTotal: f.total, studyDone: f.done, pct: f.pct
      });
      return out;
    },

    programProgress: function (p) {
      var contentIds = [], apoyoIds = {};
      (p.units || []).forEach(function (u) {
        var c = Plan.unitContentId(p, u);
        if (c) contentIds.push(c);
        Plan.unitApoyo(p, u).forEach(function (id) { apoyoIds[id] = 1; });
      });
      Plan.programApoyo(p).forEach(function (id) { apoyoIds[id] = 1; });
      var c = avg(contentIds);
      return {
        units: (p.units || []).length,
        withContent: contentIds.length,
        pct: c.pct, done: c.done,
        apoyo: Object.keys(apoyoIds),
        hours: (p.units || []).reduce(function (a, u) { return a + (u.hoursT || 0) + (u.hoursP || 0); }, 0)
      };
    },

    bibliography: function (p) {
      var pick = function (ids) { return (ids || []).map(function (id) { return bibById[id]; }).filter(Boolean); };
      return { basica: pick(p.bibliografiaBasicaRefs), complementaria: pick(p.bibliografiaComplementariaRefs) };
    },

    fundamentosIds: function () { return FUNDAMENTOS.slice(); }
  };

  function avg(ids) {
    var sum = 0, done = 0, n = 0;
    ids.forEach(function (id) {
      var hit = UI.findModule(id);
      if (!hit) return;
      var pr = Store.moduleProgress(hit.mod);
      sum += pr.pct; n++;
      if (pr.pct === 100) done++;
    });
    return { pct: n ? Math.round(sum / n) : 0, done: done, total: n };
  }

  window.Plan = Plan;
})();
