#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""Extrae el programa de las actividades obligatorias del Tomo II.

Genera un Markdown con objetivo general, objetivos específicos,
contenido temático y bibliografía de cada materia del núcleo.
"""
import re
import io
import json
import sys

BASE = r"C:\Users\pawar\Master_PPCIC\tools"
SRC = BASE + r"\_tomo2_mupdf.txt"
IDX = BASE + r"\_tomo2_index.json"
OUT = BASE + r"\_obligatorias.md"

CORE = [
    "ARQUITECTURA DE COMPUTADORAS",
    "AUTOMATAS Y LENGUAJES FORMALES",
    "DISEÑO Y ANALISIS DE ALGORITMOS",
    "PROGRAMACION AVANZADA",
    "INGENIERÍA DE SOFTWARE",
    "INTELIGENCIA ARTIFICIAL",
    "LOGICA COMPUTACIONAL",
    "MODELACIÓN MATEMÁTICA Y COMPUTACIONAL I",
    "REDES DE COMPUTADORAS",
    "VISIÓN COMPUTACIONAL",
]

text = io.open(SRC, encoding="utf-8").read()
parts = re.split(r"===== PÁGINA (\d+) =====", text)
pages = {int(parts[i]): parts[i + 1] for i in range(1, len(parts), 2)}
courses = json.load(io.open(IDX, encoding="utf-8"))


def normalize(s):
    return re.sub(r"[^A-ZÁÉÍÓÚÑ ]", "", s.upper()).strip()


selected = []
for c in courses:
    n = normalize(c["name"])
    if any(n.startswith(k) or k in n for k in CORE):
        selected.append(c)

out = [f"# Programas del núcleo obligatorio ({len(selected)} materias)\n"]
for c in selected:
    out.append(f"\n\n## {c['name']}")
    out.append(
        f"*pp. {c['start_page']}–{c['end_page']} · {c.get('caracter','')} · "
        f"{c.get('creditos','')} créditos · {c.get('hours_total','')} h · "
        f"{c.get('tipo','')} · {c.get('modalidad','')}*\n"
    )
    body = "\n".join(pages[p] for p in range(c["start_page"] - 1, c["end_page"] + 1) if p in pages)
    # Recorta el encabezado repetido de la UNAM y deja el contenido útil.
    m = re.search(r"Objetivo general:", body)
    if m:
        body = body[m.start():]
    # Quita números de página sueltos y líneas vacías repetidas.
    body = re.sub(r"\n\s*\d{1,3}\s*\n", "\n", body)
    body = re.sub(r"\n{3,}", "\n\n", body)
    out.append(body.strip())

io.open(OUT, "w", encoding="utf-8").write("\n".join(out) + "\n")
print("Materias:", len(selected))
for c in selected:
    print(f"  {c['name']} (pp. {c['start_page']}-{c['end_page']})")
print("Escrito:", OUT)