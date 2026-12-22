/* ============================================================
   extract-plan.js — Fase 1

   Extrae los 72 programas del Tomo II del PCIC-UNAM a dos
   archivos planos que la aplicación carga sin build:
     data/plan-estudios.js   (window.PLAN  = {...})
     data/bibliografia.js    (window.BIBLIOGRAFIA = {...})

   Uso:
     node tools/extract-plan.js --pdf "<ruta al PDF>"
     node tools/extract-plan.js --pdf "<ruta>" --out-dir data

   NO imprime nada que no venga del PDF. Si no puede leer un
   campo, deja el valor vacío y añade una entrada a 'anomalies'
   en el reporte. La regla: no inventar ni resumir.
   ============================================================ */

import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import * as pdfjs from "pdfjs-dist/legacy/build/pdf.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = resolve(__dirname, "..");

// ---------- CLI ----------

function parseArgs(argv) {
  const out = { pdf: null, outDir: "data" };
  for (let i = 2; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--pdf") out.pdf = argv[++i];
    else if (a === "--out-dir") out.outDir = argv[++i];
    else if (a === "--help" || a === "-h") { out.help = true; }
    else { console.error("Argumento desconocido: " + a); process.exit(2); }
  }
  return out;
}

function printHelp() {
  console.log(`Uso:
  node tools/extract-plan.js --pdf "<ruta al PDF>" [--out-dir data]

Extrae los 72 programas del plan a data/plan-estudios.js y
data/bibliografia.js. No descarga nada ni modifica otros archivos.`);
}

// ---------- Lectura del PDF ----------

async function loadPdfPages(pdfPath) {
  const data = new Uint8Array(readFileSync(pdfPath));
  const doc = await pdfjs.getDocument({ data, useSystemFonts: true, disableFontFace: true }).promise;
  const pages = [];
  for (let p = 1; p <= doc.numPages; p++) {
    const page = await doc.getPage(p);
    const content = await page.getTextContent();
    const items = content.items
      .filter(it => typeof it.str === "string")
      .map(it => ({
        str: it.str,
        x: it.transform[4],
        y: it.transform[5],
        h: it.height
      }));
    // Lineas por y (redondeado a 1). Luego orden izquierda-derecha.
    const byY = new Map();
    for (const it of items) {
      const key = Math.round(it.y);
      if (!byY.has(key)) byY.set(key, []);
      byY.get(key).push(it);
    }
    const yKeys = [...byY.keys()].sort((a, b) => b - a);
    const lines = yKeys.map(k => {
      const row = byY.get(k).sort((a, b) => a.x - b.x);
      return {
        y: k,
        text: row.map(r => r.str).join(" ").replace(/\s+/g, " ").trim(),
        items: row
      };
    }).filter(l => l.text.length);
    pages.push({ num: p, lines });
  }
  return pages;
}

// ---------- Secciones ----------
//
// Las "páginas título" del PDF marcan las secciones. Cualquier
// programa que aparezca entre dos títulos pertenece al anterior.

const SECTION_MARKERS = [
  { id: "basicas",         match: /^Actividades Académicas Básicas$/i },
  { id: "especializadas",  match: /^Actividades Académicas Especializadas$/i },
  // Las optativas vienen por campo, con su propio marcador:
  { id: "optativas.cc",    match: /campo de conocimiento de computación científica/i },
  { id: "optativas.ia",    match: /campo de conocimiento de inteligencia artificial/i },
  { id: "optativas.isbd",  match: /campo de conocimiento de ingeniería de software y bases de datos/i },
  { id: "optativas.rsc",   match: /campo de conocimiento de redes y seguridad en cómputo/i },
  { id: "optativas.siav",  match: /campo de conocimiento de señales,?\s*imágenes y ambientes virtuales/i },
  { id: "optativas.tc",    match: /campo de conocimiento de teoría de la computación/i },
  { id: "investigacion",   match: /^Actividades académicas de investigación$/i }
];

function detectSectionTitlePages(pages) {
  // Devuelve [{ pageNum, sectionId }], en orden.
  const hits = [];
  for (const page of pages) {
    // Una página título tiene muy pocas líneas de texto (cabecera, título, pie).
    // Comprobamos todas las líneas, pero descartamos si la página es demasiado densa.
    if (page.lines.length > 10) continue;
    for (const line of page.lines) {
      for (const m of SECTION_MARKERS) {
        if (m.match.test(line.text)) {
          hits.push({ pageNum: page.num, sectionId: m.id });
          break;
        }
      }
    }
  }
  return hits;
}

// ---------- Bloques de programa ----------
//
// Un programa comienza en la página que contiene "Programa de
// actividad académica" seguido de "Denominación:" y termina
// justo antes del siguiente programa (o fin del documento).

function findProgramStartPages(pages) {
  const starts = [];
  for (const page of pages) {
    const txt = page.lines.map(l => l.text).join("\n");
    if (/Programa de actividad académica/i.test(txt) && /Denominación:/i.test(txt)) {
      starts.push(page.num);
    }
  }
  return starts;
}

function programBlocks(pages) {
  const starts = findProgramStartPages(pages);
  const blocks = [];
  for (let i = 0; i < starts.length; i++) {
    const start = starts[i];
    const end = (i + 1 < starts.length) ? starts[i + 1] - 1 : pages[pages.length - 1].num;
    const pgs = pages.filter(p => p.num >= start && p.num <= end);
    const lines = [];
    for (const p of pgs) for (const l of p.lines) lines.push({ ...l, page: p.num });
    blocks.push({ startPage: start, endPage: end, pages: pgs, lines });
  }
  return blocks;
}

function assignSectionToBlock(block, sectionHits) {
  // La sección es la del último marcador que apareció antes de startPage.
  let current = null;
  for (const h of sectionHits) {
    if (h.pageNum <= block.startPage) current = h.sectionId;
    else break;
  }
  return current || "unknown";
}

// ---------- Parser por bloques ----------

function textBetween(lines, startRe, endReList) {
  // Devuelve el texto plano (unido por "\n") entre startRe y el primer endRe.
  // null si no encuentra el comienzo.
  let start = -1;
  for (let i = 0; i < lines.length; i++) {
    if (startRe.test(lines[i].text)) { start = i; break; }
  }
  if (start === -1) return null;
  let end = lines.length;
  for (let i = start + 1; i < lines.length; i++) {
    for (const re of endReList) {
      if (re.test(lines[i].text)) { end = i; break; }
    }
    if (end !== lines.length) break;
  }
  return lines.slice(start + 1, end).map(l => l.text).join("\n");
}

function tailAfter(lines, startRe, endReList) {
  // Texto después de startRe en la MISMA línea, hasta end.
  let start = -1;
  let inlineRest = "";
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].text.match(startRe);
    if (m) {
      start = i;
      inlineRest = lines[i].text.slice(m.index + m[0].length).trim();
      break;
    }
  }
  if (start === -1) return null;
  const parts = [inlineRest];
  for (let i = start + 1; i < lines.length; i++) {
    let hitEnd = false;
    for (const re of endReList) if (re.test(lines[i].text)) { hitEnd = true; break; }
    if (hitEnd) break;
    parts.push(lines[i].text);
  }
  return parts.filter(Boolean).join(" ").replace(/\s+/g, " ").trim();
}

function firstMatchLine(lines, re) {
  for (const l of lines) {
    const m = l.text.match(re);
    if (m) return m;
  }
  return null;
}

function parseDenominacion(lines) {
  // "Denominación: XXX" — puede tener varios "-" al final o una línea siguiente
  // con el resto del nombre (caso raro).
  const m = firstMatchLine(lines, /^Denominación:\s*(.+?)\s*$/i);
  if (!m) return { name: "", anomaly: "denominacion-no-encontrada" };
  let name = m[1].replace(/\s*-\s*$/, "").replace(/\s{2,}/g, " ").trim();
  return { name };
}

// ---------- Normalización ortográfica de nombres ----------
// El PDF trae nombres sin tilde ("AUTOMATAS") y palabras partidas por la
// extracción de texto ("PROGRAMACI Ó N", "VIRTUA L"). Se corrigen solo las
// palabras listadas aquí; el nombre literal se conserva en nameRaw.

const NAME_ACCENTS = {
  ADMINISTRACION: "ADMINISTRACIÓN", ANALISIS: "ANÁLISIS", AUTOMATAS: "AUTÓMATAS",
  CIENTIFICA: "CIENTÍFICA", COMPUTACION: "COMPUTACIÓN", COMPUTO: "CÓMPUTO",
  CRIPTOGRAFIA: "CRIPTOGRAFÍA", EVALUACION: "EVALUACIÓN", GEOMETRIA: "GEOMETRÍA",
  GRAFICACION: "GRAFICACIÓN", INVESTIGACION: "INVESTIGACIÓN", LOGICA: "LÓGICA",
  OBTENCION: "OBTENCIÓN", ORIENTACION: "ORIENTACIÓN", PROGRAMACION: "PROGRAMACIÓN",
  TECNOLOGIA: "TECNOLOGÍA", TEORIA: "TEORÍA"
};

// Palabras que el PDF parte en fragmentos: si unir 2 o 3 fragmentos
// consecutivos da una de estas, se unen.
const NAME_JOINS = new Set(["PROGRAMACIÓN", "PROCESAMIENTO", "SEMINARIO", "SEÑALES", "VIRTUAL"]);

function normalizeName(raw) {
  const tokens = raw.toLocaleUpperCase("es").split(" ").filter(Boolean);
  const out = [];
  for (let i = 0; i < tokens.length; i++) {
    let joined = null;
    for (const n of [3, 2]) {
      const cand = tokens.slice(i, i + n).join("");
      if (i + n <= tokens.length && NAME_JOINS.has(cand)) { joined = cand; i += n - 1; break; }
    }
    const w = joined || tokens[i];
    out.push(NAME_ACCENTS[w] || w);
  }
  return out.join(" ");
}

function parseCaracter(lines) {
  // Valores: "Obligatoria", "Obligatoria de elección", "Optativa".
  // Aparece en una línea tabular; buscamos la cadena directamente.
  const line = lines.map(l => l.text).join("\n");
  if (/Carácter:\s*Obligatoria de elección/i.test(line)) return "obligatoria-eleccion";
  if (/Carácter:\s*Optativa/i.test(line)) return "optativa";
  if (/Carácter:\s*Obligatoria\b/i.test(line)) return "obligatoria";
  return null;
}

function parseCampos(lines) {
  // El PDF lista hasta 6 campos. Pueden aparecer como una columna, uno por línea,
  // y el nombre del campo puede partirse entre líneas por el ancho de la tabla
  // (p.ej. "Ingeniería de Software y Bases" en una línea y "de Datos" en otra).
  const KNOWN = [
    "Teoría de la Computación",
    "Ingeniería de Software y Bases de Datos",
    "Inteligencia Artificial",
    "Computación Científica",
    "Señales, Imágenes y Ambientes Virtuales",
    "Redes y Seguridad en Cómputo"
  ];
  let start = -1;
  for (let i = 0; i < lines.length; i++) {
    if (/Campos? de Conocimiento:/i.test(lines[i].text)) { start = i; break; }
  }
  if (start === -1) return [];
  // Unimos las 14 líneas siguientes y QUITAMOS los metadatos de otra columna
  // que suelen cortar el nombre del campo (p.ej. "Clave: Semestre(s): 2,3
  // No. Créditos: 6" aparece entre "Ingeniería de Software y Bases" y
  // "de Datos"). Tras limpiar, el nombre completo queda legible.
  const rawSpan = lines.slice(start, Math.min(start + 14, lines.length))
    .map(l => l.text).join(" ")
    .replace(/Clave:\s*/gi, " ")
    .replace(/Semestre\s*\(s\):\s*[\d,]+/gi, " ")
    .replace(/No\.\s*Créditos:\s*\d+/gi, " ")
    .replace(/Carácter:\s*(Obligatoria(\s+de\s+elección)?|Optativa)/gi, " ")
    .replace(/Horas\s*(por|al)?\s*(semana|Semestre)?/gi, " ")
    .replace(/\s+/g, " ");
  // Normalización robusta: minúsculas, sin acentos, sin comas, espacios
  // colapsados. Así "Señales, Imágenes…", "Señales imágenes…" y
  // "Señales,Imágenes…" (variantes del PDF) empatan con una misma versión.
  const norm = s => s
    .normalize("NFD").replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/,/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const haystack = norm(rawSpan);
  const found = [];
  for (const k of KNOWN) {
    if (haystack.includes(norm(k))) found.push(k);
  }
  return found;
}

function parseIntField(lines, label) {
  // "No. Créditos: 6", etc.
  const re = new RegExp(label + "\\s*:?\\s*(\\d+)", "i");
  const m = firstMatchLine(lines, re);
  return m ? Number(m[1]) : null;
}

function parseHoursBlock(lines) {
  // Busca "Teoría: X Práctica: Y <hs_sem> <hs_sem_tot>" o similar en la línea
  // que combina ambos valores. Devuelve { teoria, practica, horasSemana, horasSemestre }.
  const joined = lines.map(l => l.text).join("\n");
  const m = joined.match(/Teoría:\s*(\d+)\s*Práctica:\s*(\d+)\s*(\d+)\s*(\d+)/);
  if (m) return { teoria: +m[1], practica: +m[2], horasSemana: +m[3], horasSemestre: +m[4] };
  const m2 = joined.match(/Teoría:\s*(\d+)\s*Práctica:\s*(\d+)/);
  if (m2) return { teoria: +m2[1], practica: +m2[2], horasSemana: null, horasSemestre: null };
  return { teoria: null, practica: null, horasSemana: null, horasSemestre: null };
}

function parseObjetivoGeneral(lines) {
  const txt = textBetween(
    lines,
    /^Objetivo general:/i,
    [/^Objetivos? específicos?:/i, /^Índice Temático$/i, /^Contenido Temático$/i]
  );
  return txt ? txt.replace(/\s+/g, " ").trim() : "";
}

function parseObjetivosEspecificos(lines) {
  const txt = textBetween(
    lines,
    /^Objetivos? específicos?:/i,
    [/^Índice Temático$/i, /^Contenido Temático$/i]
  );
  if (!txt) return [];
  // Separar por líneas que comienzan con un número + ". " o "- " o por punto.
  const items = [];
  const lines_ = txt.split(/\n/).map(s => s.trim()).filter(Boolean);
  let buf = [];
  const flush = () => {
    if (buf.length) {
      const s = buf.join(" ").replace(/\s+/g, " ").trim();
      if (s && !/^(Al (final|término|terminar) del curso)/i.test(s) && !/^Objetivo/i.test(s)) {
        items.push(s);
      }
      buf = [];
    }
  };
  for (const line of lines_) {
    if (/^\d+\.\s/.test(line) || /^[-•]\s/.test(line)) { flush(); buf.push(line.replace(/^\d+\.\s*|^[-•]\s*/, "")); }
    else buf.push(line);
  }
  flush();
  return items;
}

// ---------- Índice Temático (unidades con horas) ----------
//
// Formato observado (ejemplos):
//   "1 Conceptos basicos 7 0"
//   "2 Construcción de máquinas"
//   "de estados usando 7 0"
//   "memorias"
//   ...
// La estrategia: una vez en la región, tokenizar todo, y recorrer tokens
// detectando: cuando aparece un entero pequeño (1-20) en inicio lógico,
// comienza una nueva unidad. El título se acumula hasta que aparecen dos
// enteros consecutivos (hoursT, hoursP), entonces se cierra la unidad.
// Las palabras posteriores a hoursP pertenecen al título todavía (caso de
// Arquitectura unidad 4 "procesador."), hasta que llega el siguiente
// número de unidad.

function parseIndiceTematico(lines) {
  // Toma la región desde "Índice Temático" hasta "Contenido Temático" o
  // "Suma total" o "Total de horas:".
  const txt = textBetween(
    lines,
    /^Índice Temático$/i,
    [/^Contenido Temático$/i, /^Bibliografía Básica/i]
  );
  if (!txt) return [];
  const cleaned = txt
    .replace(/\bHoras\b/g, " ")
    .replace(/\bUnidad Tema\b/g, " ")
    .replace(/\bTeóricas Prácticas\b/g, " ")
    .replace(/\bTotal de horas:[^\n]*/gi, " ")
    .replace(/\bSuma total de horas[^\n]*/gi, " ")
    .replace(/\s+/g, " ")
    .trim();

  const tokens = cleaned.split(/\s+/);
  const isInt = s => /^\d{1,2}$/.test(s);
  const startsWithCapital = s => typeof s === "string" && /^[A-ZÁÉÍÓÚÑ]/.test(s);

  // Estrategia: las unidades están numeradas consecutivamente 1, 2, 3...
  // Buscamos cada número en orden. El siguiente número es el delimitador
  // de la unidad actual (lo detectamos si el token siguiente empieza por
  // mayúscula — distingue "2 Construcción" (unidad nueva) de "8 bits"
  // (bits en minúscula = parte del título)).

  const units = [];
  let i = 0;
  let expectedNum = 1;
  while (i < tokens.length) {
    if (tokens[i] !== String(expectedNum)) { i++; continue; }
    const titleTokens = [];
    let hoursT = null, hoursP = null;
    let j = i + 1;
    const nextNumStr = String(expectedNum + 1);
    while (j < tokens.length) {
      const a = tokens[j], b = j + 1 < tokens.length ? tokens[j + 1] : null;
      // ¿Es el inicio de la siguiente unidad?
      if (a === nextNumStr && startsWithCapital(b)) break;
      // ¿Pareja de horas (T, P)?
      if (hoursT === null && isInt(a) && b !== null && isInt(b) &&
          +a <= 30 && +b <= 30) {
        hoursT = +a; hoursP = +b;
        j += 2;
        continue;
      }
      titleTokens.push(a);
      j++;
    }
    const rawTitle = titleTokens.join(" ").replace(/\s+/g, " ").trim();
    // Quitar "Suma" colgado del final (viene de "Suma total de horas:").
    const title = rawTitle.replace(/\s+Suma\s*$/i, "").trim();
    units.push({ num: expectedNum, title, hoursT, hoursP });
    expectedNum++;
    i = j;
  }
  return units;
}

// ---------- Contenido Temático (subtemas por unidad) ----------
//
// Patrón: cada subtema inicia con un identificador numérico tipo "1.1",
// "1.2.3" seguido de texto. El número de unidad aparece ANTES del primer
// subtema, a veces en una línea sola, a veces como primer token de la
// línea del subtema inicial. Los títulos de unidad pueden repetirse en
// mayúsculas/minúsculas antes de los subtemas.
//
// Para parsear, tratamos cada subtema como elemento principal y asignamos
// a la unidad N si su prefijo comienza con "N.". Si el prefijo no empieza
// por el número de unidad actual, iniciamos nueva unidad.

function parseContenidoTematico(lines, indiceUnits) {
  const start = lines.findIndex(l => /^Contenido Temático$/i.test(l.text));
  if (start === -1) return { units: [], anomalies: ["contenido-no-encontrado"] };
  const end = (() => {
    for (let i = start + 1; i < lines.length; i++) {
      if (/^Bibliografía Básica/i.test(lines[i].text)) return i;
    }
    return lines.length;
  })();
  const body = lines.slice(start + 1, end).map(l => l.text);

  // Normalización para comparar títulos de unidad del Índice con cabeceras
  // en el Contenido (que vienen en mayúsculas, sin acentos, sin número).
  const norm = s => (s || "")
    .normalize("NFD").replace(/[̀-ͯ]/g, "")
    .toLowerCase().replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim();
  const unitTitleByNorm = new Map(
    indiceUnits
      .filter(u => u.title)
      .map(u => [norm(u.title), u.num])
  );
  const indiceNumSet = new Set(indiceUnits.map(u => u.num));

  // Recorta del final de `text` el sufijo (contado por palabras) cuya forma
  // normalizada coincide con `normSuffix`. Útil cuando el texto de un subtema
  // se "tragó" el encabezado de la unidad siguiente partido en varias líneas.
  function stripNormSuffix(text, normSuffix) {
    if (!normSuffix) return text;
    const words = text.split(/\s+/);
    for (let k = words.length; k >= 1; k--) {
      const candidate = words.slice(words.length - k).join(" ");
      if (norm(candidate) === normSuffix) {
        return words.slice(0, words.length - k).join(" ").trim();
      }
    }
    return text;
  }

  // Fuera: cabeceras de tabla, líneas "Contenido:" y páginas repetidas.
  // También quitamos cualquier línea que sea sólo un número de unidad
  // (etiqueta de columna izquierda que el extractor dejó suelta).
  const cleaned = body.filter(t => {
    const tt = t.trim();
    if (!tt) return false;
    if (/^Unidad Tema y Subtemas$/i.test(tt)) return false;
    if (/^Contenido:$/i.test(tt)) return false;
    // "3", "10", etc. como línea completa y es un número de unidad del Índice.
    const m = tt.match(/^\d{1,2}$/);
    if (m && indiceNumSet.has(+tt)) return false;
    return true;
  });

  // Construir un stream lineal de líneas, pero respetando que una línea
  // puede tener prefijo "N " (número de unidad) seguido de "N.M subtema".
  // Para simplificar: regex por líneas; multilinea de subtemas se acumula
  // en la última entrada.
  const SUB_RE = /^(\d+\.\d+(?:\.\d+)*)\.?\s+(.*)$/;
  const UNIT_START_RE = /^(\d+)\s+(\d+\.\d+(?:\.\d+)*)\.?\s+(.*)$/; // "1 1.1 Estructura básica..."
  const anomalies = [];

  const unitsByNum = new Map();
  function getUnit(num) {
    if (!unitsByNum.has(num)) {
      unitsByNum.set(num, { num, subtopics: [] });
    }
    return unitsByNum.get(num);
  }

  let lastSub = null;
  let lastUnitNum = null;

  for (const raw of cleaned) {
    const t = raw.trim();
    if (!t) { lastSub = null; continue; }
    // Caso "N N.M texto" al inicio de una unidad.
    let m = UNIT_START_RE.exec(t);
    if (m) {
      const unitNum = Number(m[1]);
      const id = m[2];
      const text = m[3].trim();
      if (id.split(".")[0] === String(unitNum)) {
        // Si el último subtema arrastra el título de esta unidad nueva,
        // recórtalo.
        if (lastSub && lastUnitNum !== null && lastUnitNum !== unitNum) {
          const target = indiceUnits.find(u => u.num === unitNum);
          if (target && target.title) {
            lastSub.text = stripNormSuffix(lastSub.text, norm(target.title));
          }
        }
        lastUnitNum = unitNum;
        const u = getUnit(unitNum);
        lastSub = { num: id, text };
        u.subtopics.push(lastSub);
        continue;
      }
    }
    m = SUB_RE.exec(t);
    if (m) {
      const id = m[1];
      const unitNum = Number(id.split(".")[0]);
      // Si el prefijo no respeta el unitNum actual, es probable un typo del
      // PDF: lo asignamos a la unidad actual pero marcamos anomalía, para
      // no inventar nada y conservar la numeración original.
      if (lastUnitNum !== null && unitNum !== lastUnitNum) {
        const indiceHas = indiceUnits.some(u => u.num === unitNum);
        if (indiceHas) {
          // Antes de saltar a la unidad nueva, si el último subtema arrastra
          // como cola el título de la unidad nueva (polución al pegar líneas
          // del encabezado), lo recortamos.
          if (lastSub) {
            const target = indiceUnits.find(u => u.num === unitNum);
            if (target && target.title) {
              lastSub.text = stripNormSuffix(lastSub.text, norm(target.title));
            }
          }
          lastUnitNum = unitNum;
        } else {
          anomalies.push(`subtema-con-prefijo-ajeno:${id}->u${lastUnitNum}`);
          // se queda en la unidad actual pero con el id original
        }
      } else if (lastUnitNum === null) {
        lastUnitNum = unitNum;
      }
      const u = getUnit(lastUnitNum);
      lastSub = { num: id, text: m[2].trim() };
      u.subtopics.push(lastSub);
      continue;
    }
    // No empieza por "N.M". Puede ser:
    //   a) encabezado de una unidad futura (en varias líneas).
    //   b) continuación del texto del subtema anterior.
    //   c) prefijo "N " espurio del número de columna izquierda.
    //   d) un número de página suelto (p.ej. "7", "99"). Se descarta.
    if (/^\d{1,3}$/.test(t)) continue;
    let cleanedCont = t;
    const leadDigit = cleanedCont.match(/^(\d{1,2})\s+(.+)$/);
    if (leadDigit && indiceNumSet.has(+leadDigit[1])) {
      cleanedCont = leadDigit[2].trim();
    }
    // Probar si el fragmento es el título de otra unidad (completo o la
    // cabecera inicial). Si lo es, cambiamos de unidad y no añadimos.
    const nc = norm(cleanedCont);
    if (nc) {
      // Coincidencia exacta con un título del Índice (única unidad).
      for (const [key, num] of unitTitleByNorm) {
        if (key && (nc === key || nc.startsWith(key + " ") || nc.endsWith(" " + key) || nc === key.toUpperCase?.())) {
          // Si la coincidencia incluye texto extra, lo mantenemos como
          // continuación tras recortar el título.
          const idx = nc.indexOf(key);
          const before = nc.slice(0, idx).trim();
          const after = nc.slice(idx + key.length).trim();
          if (before && lastSub) {
            // La parte anterior al título podría ser cola del subtema previo.
            lastSub.text = (lastSub.text + " " + before).replace(/\s+/g, " ").trim();
          }
          lastUnitNum = num;
          lastSub = null;
          cleanedCont = after; // si queda texto detrás del título, se re-entrega abajo
          break;
        }
      }
    }
    if (cleanedCont && lastSub) {
      lastSub.text = (lastSub.text + " " + cleanedCont).replace(/\s+/g, " ").trim();
    }
    // Si no hay subtema previo, no intentamos inventar uno.
  }

  // Asegurar todas las unidades del Índice aparecen (aunque sin subtemas).
  for (const u of indiceUnits) getUnit(u.num);

  // Post-proceso: polución de columna. La columna izquierda del número de
  // unidad a veces queda pegada al final del texto del subtema anterior.
  // Recortamos cualquier dígito 1-20 que quede al final del texto si ese
  // número aparece en el Índice (incluido el propio nº de unidad: la etiqueta
  // de columna se repite al principio y al final del grupo).
  const indiceSet = new Set(indiceUnits.map(u => u.num));
  for (const u of unitsByNum.values()) {
    for (const s of u.subtopics) {
      const m = s.text.match(/^(.*?)\s+(\d{1,2})\s*$/);
      if (m) {
        const n = Number(m[2]);
        if (n >= 1 && n <= 20 && indiceSet.has(n)) {
          s.text = m[1].replace(/\s+/g, " ").trim();
        }
      }
    }
  }

  const units = [...unitsByNum.values()]
    .sort((a, b) => a.num - b.num)
    .map(u => ({
      num: u.num,
      subtopics: u.subtopics
    }));
  return { units, anomalies };
}

// ---------- Bibliografía ----------

function parseBibliografia(lines) {
  // El PDF varía: algunos programas listan entradas con guión "- " al inicio,
  // otros ponen una entrada por línea sin guión (p.ej. Diseño y Análisis de
  // Algoritmos). Separador robusto: nueva entrada si la línea empieza por
  // guión, o si la entrada previa termina en punto y la nueva empieza con
  // mayúscula/dígito. No usamos " - " embebido (rompería "Bit - slice").
  function collect(startRe, endReList) {
    let start = -1;
    for (let i = 0; i < lines.length; i++) {
      if (startRe.test(lines[i].text)) { start = i; break; }
    }
    if (start === -1) return [];
    const entries = [];
    let cur = null;
    const flush = () => {
      if (!cur) return;
      let s = cur.replace(/\s+/g, " ").trim();
      s = s.replace(/\s+\d{1,3}\s*$/, "").trim();
      if (s.length > 10) entries.push(s);
      cur = null;
    };
    for (let i = start + 1; i < lines.length; i++) {
      const t = lines[i].text;
      let hitEnd = false;
      for (const re of endReList) if (re.test(t)) { hitEnd = true; break; }
      if (hitEnd) break;
      const hasDash = /^[-–]\s*/.test(t);
      const prevEndedInDot = cur !== null && /\.\s*$/.test(cur);
      const capStart = /^[A-ZÁÉÍÓÚÑ0-9]/.test(t);
      if (hasDash) {
        flush();
        cur = t.replace(/^[-–]\s*/, "").trim();
      } else if (cur === null && capStart) {
        cur = t.trim();
      } else if (prevEndedInDot && capStart) {
        flush();
        cur = t.trim();
      } else if (cur !== null) {
        cur = (cur + " " + t.trim());
      }
      // Líneas antes del primer inicio válido se ignoran (cabeceras vacías).
    }
    flush();
    return entries;
  }
  const basica = collect(
    /^Bibliografía Básica:?/i,
    [/^Bibliografía Complementar[ií][ao]?:?/i, /^Sugerencias didácticas:?/i, /^Mecanismos de evaluación/i, /^Línea de investigación:?/i]
  );
  const complementaria = collect(
    /^Bibliografía Complementar[ií][ao]?:?/i,
    [/^Sugerencias didácticas:?/i, /^Mecanismos de evaluación/i, /^Línea de investigación:?/i]
  );
  return { basica, complementaria };
}

// ---------- Parseo de un programa ----------

function slugify(name) {
  return name
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")  // quita tildes
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

const SECTION_ID_TO_META = {
  "basicas":         { sectionId: "basicas",         campoId: null,   priority: 1 },
  "especializadas":  { sectionId: "especializadas",  campoId: null,   priority: 2 },
  "optativas.cc":    { sectionId: "optativas",       campoId: "cc",   priority: 3 },
  "optativas.ia":    { sectionId: "optativas",       campoId: "ia",   priority: 3 },
  "optativas.isbd":  { sectionId: "optativas",       campoId: "isbd", priority: 3 },
  "optativas.rsc":   { sectionId: "optativas",       campoId: "rsc",  priority: 3 },
  "optativas.siav":  { sectionId: "optativas",       campoId: "siav", priority: 3 },
  "optativas.tc":    { sectionId: "optativas",       campoId: "tc",   priority: 3 },
  "investigacion":   { sectionId: "investigacion",   campoId: null,   priority: 99, informativo: true }
};

function parseProgram(block, sectionKey) {
  const lines = block.lines;
  const meta = SECTION_ID_TO_META[sectionKey] || { sectionId: "unknown", campoId: null, priority: 99 };
  const anomalies = [];

  const den = parseDenominacion(lines);
  if (den.anomaly) anomalies.push(den.anomaly);
  const nameRaw = den.name;
  const name = normalizeName(nameRaw);

  const caracter = parseCaracter(lines);
  if (!caracter) anomalies.push("caracter-no-encontrado");

  const campos = parseCampos(lines);
  if (!campos.length) anomalies.push("campos-no-encontrados");

  const credits = parseIntField(lines, "No\\.\\s*Créditos");
  const hours = parseHoursBlock(lines);
  const objetivoGeneral = parseObjetivoGeneral(lines);
  const objetivosEspecificos = parseObjetivosEspecificos(lines);

  const indiceUnits = parseIndiceTematico(lines);
  if (!indiceUnits.length && !meta.informativo) anomalies.push("indice-tematico-vacio");

  const contenido = parseContenidoTematico(lines, indiceUnits);
  for (const a of contenido.anomalies) anomalies.push(a);

  // Más anomalías por unidad:
  for (const u of contenido.units) {
    const indiceU = indiceUnits.find(x => x.num === u.num);
    if (indiceU && u.subtopics.length === 0 && !meta.informativo) {
      anomalies.push(`unidad-${u.num}-sin-subtemas-en-contenido`);
    }
    const seen = new Set();
    for (const s of u.subtopics) {
      if (seen.has(s.num)) anomalies.push(`subtema-duplicado-en-u${u.num}:${s.num}`);
      seen.add(s.num);
    }
  }

  const biblio = parseBibliografia(lines);
  if (!biblio.basica.length && !meta.informativo) anomalies.push("bibliografia-basica-vacia");

  // Combina Índice y Contenido para formar unidades definitivas.
  const unitsByNum = new Map();
  for (const u of indiceUnits) unitsByNum.set(u.num, { ...u, subtopics: [] });
  for (const u of contenido.units) {
    if (!unitsByNum.has(u.num)) unitsByNum.set(u.num, { num: u.num, title: "", hoursT: null, hoursP: null, subtopics: [] });
    unitsByNum.get(u.num).subtopics = u.subtopics;
  }
  const units = [...unitsByNum.values()].sort((a, b) => a.num - b.num);

  const slug = slugify(name || "sin-nombre-" + block.startPage);
  const programId = "prog-" + slug;
  return {
    id: programId,
    slug,
    name,
    nameRaw,
    sectionId: meta.sectionId,
    campoId: meta.campoId,
    caracter: caracter || "",
    priority: meta.priority,
    informativo: !!meta.informativo,
    campos,
    credits,
    hoursWeek: hours.horasSemana,
    hoursSemester: hours.horasSemestre,
    hoursTeoria: hours.teoria,
    hoursPractica: hours.practica,
    objetivoGeneral,
    objetivosEspecificos,
    units: units.map(u => ({
      id: `u-${slug}-${u.num}`,
      num: u.num,
      title: u.title,
      hoursT: u.hoursT,
      hoursP: u.hoursP,
      subtopics: u.subtopics,  // [{ num: "1.1", text: "..." }, ...]
      state: "temario"
    })),
    bibliografiaBasicaRaw: biblio.basica,
    bibliografiaComplementariaRaw: biblio.complementaria,
    sourcePages: [block.startPage, block.endPage],
    anomalies
  };
}

// ---------- Bibliografía consolidada ----------

function normalizeBiblioKey(raw) {
  return raw
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 120);
}

function consolidateBibliografia(programs) {
  const entries = new Map();   // key -> entry
  let counter = 1;
  for (const p of programs) {
    const addAll = (rawList, kind) => {
      for (const raw of rawList) {
        const key = normalizeBiblioKey(raw);
        if (!key) continue;
        if (!entries.has(key)) {
          entries.set(key, {
            id: "b" + String(counter++).padStart(3, "0"),
            raw: raw,
            normalized: key,
            usedIn: [],
            usedCount: 0,
            kinds: new Set()
          });
        }
        const e = entries.get(key);
        if (!e.usedIn.includes(p.id)) e.usedIn.push(p.id);
        e.usedCount = e.usedIn.length;
        e.kinds.add(kind);
      }
    };
    addAll(p.bibliografiaBasicaRaw || [], "basica");
    addAll(p.bibliografiaComplementariaRaw || [], "complementaria");
  }
  // Volcar a array con kinds como array.
  return [...entries.values()].map(e => ({
    id: e.id, raw: e.raw, normalized: e.normalized,
    usedIn: e.usedIn, usedCount: e.usedCount,
    kinds: [...e.kinds]
  }));
}

function attachBiblioRefs(programs, biblio) {
  const byKey = new Map(biblio.map(e => [e.normalized, e.id]));
  for (const p of programs) {
    p.bibliografiaBasicaRefs = (p.bibliografiaBasicaRaw || [])
      .map(r => byKey.get(normalizeBiblioKey(r)))
      .filter(Boolean);
    p.bibliografiaComplementariaRefs = (p.bibliografiaComplementariaRaw || [])
      .map(r => byKey.get(normalizeBiblioKey(r)))
      .filter(Boolean);
  }
}

// ---------- Estructura PLAN ----------

const CAMPO_NAMES = {
  cc:   "Computación científica",
  ia:   "Inteligencia artificial",
  isbd: "Ingeniería de software y bases de datos",
  rsc:  "Redes y seguridad en cómputo",
  siav: "Señales, imágenes y ambientes virtuales",
  tc:   "Teoría de la computación"
};

function assemblePlan(programs, meta) {
  const basicas = programs.filter(p => p.sectionId === "basicas");
  const esp     = programs.filter(p => p.sectionId === "especializadas");
  const inv     = programs.filter(p => p.sectionId === "investigacion");
  const opt = {};
  for (const key of Object.keys(CAMPO_NAMES)) opt[key] = [];
  for (const p of programs) {
    if (p.sectionId === "optativas" && opt[p.campoId]) opt[p.campoId].push(p);
  }
  return {
    meta,
    sections: [
      { id: "basicas", name: "Básicas (obligatorias)", priority: 1, programs: basicas },
      { id: "especializadas", name: "Especializadas (obligatorias de elección)", priority: 2, programs: esp },
      { id: "optativas", name: "Optativas", priority: 3, campos: Object.keys(CAMPO_NAMES).map(k => ({
        id: k, name: CAMPO_NAMES[k], programs: opt[k]
      })) },
      { id: "investigacion", name: "Actividades académicas de investigación (informativas)",
        priority: 99, informativo: true, programs: inv }
    ]
  };
}

// ---------- Emisión ----------

function writeDataFile(filePath, varName, obj, header) {
  const banner = `/* ============================================================\n` +
    `   ${header}\n` +
    `   AUTOGENERADO por tools/extract-plan.js el ${new Date().toISOString()}\n` +
    `   NO editar a mano: regenerar con  node tools/extract-plan.js --pdf <ruta>\n` +
    `   ============================================================ */\n`;
  const body = `${banner}window.${varName} = ${JSON.stringify(obj, null, 2)};\n`;
  writeFileSync(filePath, body, "utf8");
}

// ---------- Main ----------

async function main() {
  const args = parseArgs(process.argv);
  if (args.help || !args.pdf) { printHelp(); process.exit(args.help ? 0 : 2); }
  const pdfPath = resolve(args.pdf);
  if (!existsSync(pdfPath)) {
    console.error("No encuentro el PDF: " + pdfPath);
    process.exit(2);
  }
  const outDir = resolve(REPO_ROOT, args.outDir);
  if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true });

  console.log("Leyendo PDF: " + pdfPath);
  const pages = await loadPdfPages(pdfPath);
  console.log(`Páginas totales: ${pages.length}`);

  const sectionHits = detectSectionTitlePages(pages);
  console.log(`Marcadores de sección detectados: ${sectionHits.length}`);
  for (const h of sectionHits) console.log(`  · p${h.pageNum}: ${h.sectionId}`);

  const blocks = programBlocks(pages);
  console.log(`Bloques "Programa de actividad académica": ${blocks.length}`);

  const programs = [];
  for (const block of blocks) {
    const sectionKey = assignSectionToBlock(block, sectionHits);
    programs.push(parseProgram(block, sectionKey));
  }

  // Bibliografía consolidada
  const biblio = consolidateBibliografia(programs);
  attachBiblioRefs(programs, biblio);

  // Ensamblar plan
  const examDate = "2027-04-08";
  const plan = assemblePlan(programs, {
    source: "pp_computacion_tomo_ii.pdf",
    extractedAt: new Date().toISOString(),
    examDate,
    totalPages: pages.length,
    version: 2
  });

  // Emisión
  const planPath = resolve(outDir, "plan-estudios.js");
  const biblioPath = resolve(outDir, "bibliografia.js");
  writeDataFile(planPath, "PLAN", plan, "plan-estudios.js — 72 programas del PCIC Tomo II");
  writeDataFile(biblioPath, "BIBLIOGRAFIA", { entries: biblio }, "bibliografia.js — catálogo deduplicado");

  // ---------- Reporte ----------
  const cuentas = {
    basicas: plan.sections.find(s => s.id === "basicas").programs.length,
    especializadas: plan.sections.find(s => s.id === "especializadas").programs.length,
    optativasPorCampo: {},
    investigacion: plan.sections.find(s => s.id === "investigacion").programs.length,
    total: programs.length
  };
  for (const c of plan.sections.find(s => s.id === "optativas").campos) {
    cuentas.optativasPorCampo[c.id] = c.programs.length;
  }
  const optTotal = Object.values(cuentas.optativasPorCampo).reduce((a, b) => a + b, 0);

  const sinBibliografia = programs.filter(p => !p.informativo && (!p.bibliografiaBasicaRefs || !p.bibliografiaBasicaRefs.length)).map(p => p.name);
  const conAnomalias = programs.filter(p => p.anomalies.length);

  console.log("\n========= REPORTE =========");
  console.log(`Total programas: ${cuentas.total}   (esperado 72)`);
  console.log(`Básicas: ${cuentas.basicas}   (esperado 4)`);
  console.log(`Especializadas: ${cuentas.especializadas}`);
  console.log(`Optativas: ${optTotal}`);
  for (const [k, n] of Object.entries(cuentas.optativasPorCampo)) {
    console.log(`  · ${k} (${CAMPO_NAMES[k]}): ${n}`);
  }
  console.log(`Investigación (informativos): ${cuentas.investigacion}`);
  console.log(`Entradas únicas de bibliografía: ${biblio.length}`);

  if (sinBibliografia.length) {
    console.log(`\nAVISO: programas sin bibliografía básica detectada (${sinBibliografia.length}):`);
    for (const n of sinBibliografia) console.log(`  · ${n}`);
  }

  if (conAnomalias.length) {
    console.log(`\nAVISO: programas con anomalías (${conAnomalias.length}):`);
    for (const p of conAnomalias) {
      console.log(`  · ${p.name}  [${p.id}]  → ${p.anomalies.join("; ")}`);
    }
  }

  // Top 10 libros más usados
  const top = [...biblio].sort((a, b) => b.usedCount - a.usedCount).slice(0, 10);
  console.log("\nTop 10 libros por programas que los citan:");
  for (const e of top) {
    console.log(`  (${e.usedCount})  ${e.raw.slice(0, 110)}${e.raw.length > 110 ? "…" : ""}`);
  }

  console.log("\nArchivos escritos:");
  console.log("  " + planPath);
  console.log("  " + biblioPath);
}

main().catch(e => { console.error(e); process.exit(1); });
