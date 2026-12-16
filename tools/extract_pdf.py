#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""Extrae texto de un PDF a un archivo .txt con marcadores de página.

Uso:
    python -I extract_pdf.py <pdf> <salida.txt> [--meta]
"""
import sys
import io
from pypdf import PdfReader


def main():
    if len(sys.argv) < 3:
        print("Uso: python -I extract_pdf.py <pdf> <salida.txt> [--meta]")
        sys.exit(2)
    pdf_path, out_path = sys.argv[1], sys.argv[2]
    reader = PdfReader(pdf_path)
    n = len(reader.pages)
    print(f"Páginas: {n}")
    meta = reader.metadata or {}
    for k, v in meta.items():
        print(f"{k}: {v}")
    try:
        outline = reader.outline
        def walk(items, depth=0):
            for it in items:
                if isinstance(it, list):
                    walk(it, depth + 1)
                else:
                    try:
                        print("  " * depth + f"[{reader.get_destination_page_number(it)+1}] {it.title}")
                    except Exception:
                        print("  " * depth + f"[?] {getattr(it, 'title', it)}")
        print("--- Índice ---")
        walk(outline)
    except Exception as e:
        print(f"(sin índice legible: {e})")

    with io.open(out_path, "w", encoding="utf-8") as f:
        for i, page in enumerate(reader.pages, 1):
            try:
                text = page.extract_text() or ""
            except Exception as e:
                text = f"[ERROR extrayendo página: {e}]"
            f.write(f"\n\n===== PÁGINA {i} =====\n\n")
            f.write(text)
    print(f"Escrito: {out_path}")


if __name__ == "__main__":
    main()