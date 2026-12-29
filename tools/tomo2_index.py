#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""Genera un índice estructurado de las actividades académicas del Tomo II."""
import re
import io
import json
import sys

SRC = sys.argv[1] if len(sys.argv) > 1 else r"C:\Users\pawar\Master_PPCIC\tools\_tomo2_mupdf.txt"
OUT_MD = sys.argv[2] if len(sys.argv) > 2 else r"C:\Users\pawar\Master_PPCIC\tools\_tomo2_index.md"
OUT_JSON = sys.argv[3] if len(sys.argv) > 3 else r"C:\Users\pawar\Master_PPCIC\tools\_tomo2_index.json"

text = io.open(SRC, encoding="utf-8").read()
parts = re.split(r"===== PÁGINA (\d+) =====", text)
pages = {int(parts[i]): parts[i + 1] for i in range(1, len(parts), 2)}

courses = []
for pno in sorted(pages):
    body = pages[pno]
    m = re.search(r"Denominaci[oó]n:\s*(.+)", body)
    if not m:
        continue
    name = m.group(1).strip().replace("\u00ad", "")
    # Limpia nombres partidos por guiones de fin de línea
    name = re.sub(r"\s+", " ", name)
    course = {"start_page": pno, "name": name}
    for label, key in [
        (r"Clave:\s*(.*)", "clave"),
        (r"No\. Cr[eé]ditos:\s*(\d+)", "creditos"),
        (r"Car[aá]cter:\s*([^\n]+)", "caracter"),
        (r"Tipo:\s*([^\n]+)", "tipo"),
        (r"Modalidad:\s*([^\n]+)", "modalidad"),
        (r"Duraci[oó]n del programa:\s*([^\n]+)", "duracion"),
    ]:
        mm = re.search(label, body)
        if mm:
            course[key] = mm.group(1).strip()
    hh = re.search(r"Horas al\s*Semestre", body)
    course["hours_total"] = None
    mm = re.search(r"Total de horas:\s*\n?\s*(\d+)", body)
    if mm:
        course["hours_total"] = int(mm.group(1))
    mm = re.search(r"Objetivo general:\s*\n?(.{0,600}?)(?:\n\s*\n|\nObjetivos espec)", body, re.S)
    if mm:
        course["objetivo"] = re.sub(r"\s+", " ", mm.group(1)).strip()
    courses.append(course)

# Página final de cada curso = inicio del siguiente - 1
for i, c in enumerate(courses):
    c["end_page"] = (courses[i + 1]["start_page"] - 1) if i + 1 < len(courses) else max(pages)

with io.open(OUT_JSON, "w", encoding="utf-8") as f:
    json.dump(courses, f, ensure_ascii=False, indent=2)

lines = [f"# Índice del Tomo II — {len(courses)} actividades académicas\n"]
for c in courses:
    lines.append(
        f"- **{c['name']}** — pp. {c['start_page']}–{c['end_page']}"
        f" · {c.get('caracter', '?')} · {c.get('creditos', '?')} cr."
        f" · {c.get('hours_total', '?')} h"
    )
with io.open(OUT_MD, "w", encoding="utf-8") as f:
    f.write("\n".join(lines) + "\n")

print(f"Cursos: {len(courses)}")
print(f"Escrito: {OUT_MD}")
print(f"Escrito: {OUT_JSON}")