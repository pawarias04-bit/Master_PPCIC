/* ============================================================
   build-legacy-registry.js

   Lee los 5 archivos data/disciplinas/*.js (fuentes actuales de
   los 40 módulos legacy) y emite:

     data/legacy-modules.js   →  window.LEGACY = { byId, byDiscipline, mapping }

   La tabla de mapeo refleja tools/mapeo-legacy.md: 4 módulos
   promovidos a "con-contenido" (ids de unidad nueva), 17 de
   "material de apoyo" y 19 de "fundamentos previos". Total 40.

   Uso:   node tools/build-legacy-registry.js
   ============================================================ */

import { readFileSync, writeFileSync } from "node:fs";
import { resolve, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

// Shim de window para que los archivos de disciplinas registren CURRICULUM.
globalThis.window = {};

const SRC_DIR = resolve(__dirname, "..", "data", "disciplinas");
const OUT_FILE = resolve(__dirname, "..", "data", "legacy-modules.js");
const FILES = ["arquitecturas.js", "software.js", "complejidad.js", "proyectos.js", "fundamentos.js"];

for (const f of FILES) {
  const full = join(SRC_DIR, f);
  const code = readFileSync(full, "utf8");
  // Los archivos usan `window.CURRICULUM = window.CURRICULUM || {...}` y luego
  // hacen push. Ejecutamos como script, no como módulo.
  new Function("window", code)(globalThis.window);
}

const CURRICULUM = globalThis.window.CURRICULUM;
if (!CURRICULUM || !CURRICULUM.disciplines || CURRICULUM.disciplines.length !== 5) {
  throw new Error("No se cargaron las 5 disciplinas legacy.");
}

// ---------- Mapeo (fuente: tools/mapeo-legacy.md) ----------

// 4 promovidos a "con-contenido"
const PROMOVIDOS = {
  "cx-m1": { programSlug: "diseno-y-analisis-de-algoritmos", unitNum: 1 },
  "cx-m4": { programSlug: "diseno-y-analisis-de-algoritmos", unitNum: 6 },
  "sw-m2": { programSlug: "ingenieria-de-software", unitNum: 4 },
  "sw-m3": { programSlug: "ingenieria-de-software", unitNum: 5 }
};

// 17 "material de apoyo" para una o varias unidades del plan
// (programSlug + units[] del plan a los que da apoyo).
const APOYO = {
  "arq-m1": { programSlug: "arquitectura-de-computadoras", units: [1, 4] },
  "arq-m3": { programSlug: "arquitectura-de-computadoras", units: [6] },
  "arq-m4": { programSlug: "arquitectura-de-computadoras", units: [7] },
  "sw-m1": { programSlug: "ingenieria-de-software", units: [1, 2, 3] },
  "sw-m4": { programSlug: "ingenieria-de-software", units: [7] },
  "sw-m5": { programSlug: "sistemas-distribuidos-y-verificacion", units: [] },
  "sw-m7": { programSlug: "verificacion-de-modelos", units: [] },
  "cx-m2": { programSlug: "diseno-y-analisis-de-algoritmos", units: [2] },
  "cx-m3": { programSlug: "diseno-y-analisis-de-algoritmos", units: [3, 4, 5] },
  "cx-m5": { programSlug: "diseno-y-analisis-de-algoritmos", units: [2] },
  "cx-m6": { programSlug: "diseno-y-analisis-de-algoritmos", units: [5] },
  "fd-m4": { programSlug: "automatas-y-lenguajes-formales", units: [1, 2, 3, 4] },
  "py-m1": { programSlug: "administracion-de-proyectos", units: [1, 2] },
  "py-m2": { programSlug: "administracion-de-proyectos", units: [4, 5] },
  "py-m3": { programSlug: "administracion-de-proyectos", units: [3, 4, 7] },
  "py-m4": { programSlug: "administracion-de-proyectos", units: [3, 6] },
  "py-m5": { programSlug: "administracion-de-proyectos", units: [5, 6] }
};

// 19 "fundamentos previos" (progreso aparte).
const FUNDAMENTOS = [
  "arq-m2", "arq-m5", "arq-m6", "arq-m7", "arq-m8",
  "sw-m6", "sw-m8",
  "cx-m7", "cx-m8",
  "py-m6", "py-m7", "py-m8",
  "fd-m1", "fd-m2", "fd-m3", "fd-m5", "fd-m6", "fd-m7", "fd-m8"
];

// Verificación aritmética antes de emitir.
const promovidosCount = Object.keys(PROMOVIDOS).length;
const apoyoCount = Object.keys(APOYO).length;
const fundamentosCount = FUNDAMENTOS.length;
if (promovidosCount + apoyoCount + fundamentosCount !== 40) {
  throw new Error(`Mapeo incompleto: ${promovidosCount} + ${apoyoCount} + ${fundamentosCount} ≠ 40`);
}

// ---------- Construcción del registro ----------

const byId = {};
const byDiscipline = {};

for (const d of CURRICULUM.disciplines) {
  byDiscipline[d.id] = [];
  for (const m of d.modules) {
    if (byId[m.id]) throw new Error("Id duplicado: " + m.id);
    byId[m.id] = {
      id: m.id,
      title: m.title,
      level: m.level,
      hours: m.hours,
      disciplineOrigin: d.id,
      disciplineOriginName: d.name,
      disciplineOriginColor: d.color,
      objectives: m.objectives || [],
      keyPoints: m.keyPoints || [],
      traps: m.traps || [],
      resources: m.resources || [],
      lesson: m.lesson || "",
      quiz: m.quiz || []
    };
    byDiscipline[d.id].push(m.id);
  }
}

if (Object.keys(byId).length !== 40) {
  throw new Error("Se esperaban 40 módulos legacy, hay " + Object.keys(byId).length);
}

// Verificar cada id del mapeo existe.
for (const id of [...Object.keys(PROMOVIDOS), ...Object.keys(APOYO), ...FUNDAMENTOS]) {
  if (!byId[id]) throw new Error("Id del mapeo no existe en el registro: " + id);
}

// ---------- Índice inverso por programa ----------

const porPrograma = {};
function ensure(prog) {
  if (!porPrograma[prog]) porPrograma[prog] = { promovidos: [], apoyo: [], porUnidad: {} };
  return porPrograma[prog];
}
for (const [legacyId, info] of Object.entries(PROMOVIDOS)) {
  const p = ensure(info.programSlug);
  p.promovidos.push({ legacyId, unitNum: info.unitNum });
  p.porUnidad[info.unitNum] = p.porUnidad[info.unitNum] || { promovidos: [], apoyo: [] };
  p.porUnidad[info.unitNum].promovidos.push(legacyId);
}
for (const [legacyId, info] of Object.entries(APOYO)) {
  const p = ensure(info.programSlug);
  p.apoyo.push({ legacyId, units: info.units });
  for (const u of info.units) {
    p.porUnidad[u] = p.porUnidad[u] || { promovidos: [], apoyo: [] };
    p.porUnidad[u].apoyo.push(legacyId);
  }
}

// ---------- Emisión ----------

const mapping = {
  promovidos: PROMOVIDOS,
  apoyo: APOYO,
  fundamentos: FUNDAMENTOS,
  porPrograma
};

const header = `/* ============================================================
   legacy-modules.js — Registro de los 40 módulos legacy

   AUTOGENERADO por tools/build-legacy-registry.js el ${new Date().toISOString()}
   No editar a mano: regenerar con  node tools/build-legacy-registry.js
   La fuente de verdad del mapeo es tools/mapeo-legacy.md.

     window.LEGACY.byId[<legacyId>]        → lección, quiz, recursos, etc.
     window.LEGACY.byDiscipline[<discId>]  → ids por disciplina original
     window.LEGACY.mapping.promovidos      → ids promovidos a con-contenido
     window.LEGACY.mapping.apoyo           → ids de material de apoyo
     window.LEGACY.mapping.fundamentos     → ids de fundamentos previos
     window.LEGACY.mapping.porPrograma     → índice inverso por programa
   ============================================================ */
`;

const body = `${header}window.LEGACY = ${JSON.stringify({ byId, byDiscipline, mapping }, null, 2)};\n`;
writeFileSync(OUT_FILE, body, "utf8");

console.log(`Emitido ${OUT_FILE}`);
console.log(`  Módulos legacy: ${Object.keys(byId).length}`);
console.log(`  Promovidos a con-contenido: ${promovidosCount}`);
console.log(`  Material de apoyo: ${apoyoCount}`);
console.log(`  Fundamentos previos: ${fundamentosCount}`);
console.log(`  Programas con material legacy: ${Object.keys(porPrograma).length}`);
