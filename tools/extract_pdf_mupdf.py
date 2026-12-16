#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""Extrae texto de un PDF con PyMuPDF, reparando mojibake UTF-8/latin-1.

Uso:
    python -I extract_pdf_mupdf.py <pdf> <salida.txt>
"""
import sys
import pymupdf


def fix_mojibake(text: str) -> str:
    """Reinterpreta texto que era UTF-8 y fue leído como latin-1."""
    try:
        repaired = text.encode("latin-1", "strict").decode("utf-8", "strict")
        return repaired
    except (UnicodeEncodeError, UnicodeDecodeError):
        # Reparación tolerante línea a línea
        lines = []
        for line in text.splitlines():
            try:
                lines.append(line.encode("latin-1").decode("utf-8"))
            except (UnicodeEncodeError, UnicodeDecodeError):
                lines.append(line)
        return "\n".join(lines)


def main():
    if len(sys.argv) < 3:
        print("Uso: python -I extract_pdf_mupdf.py <pdf> <salida.txt>")
        sys.exit(2)
    pdf_path, out_path = sys.argv[1], sys.argv[2]
    doc = pymupdf.open(pdf_path)
    print(f"Páginas: {doc.page_count}")
    toc = doc.get_toc()
    print(f"TOC: {len(toc)} entradas")
    for level, title, page in toc[:40]:
        print("  " * (level - 1) + f"[{page}] {title}")
    with open(out_path, "w", encoding="utf-8") as f:
        for i, page in enumerate(doc, 1):
            text = page.get_text("text")
            text = fix_mojibake(text)
            f.write(f"\n\n===== PÁGINA {i} =====\n\n{text}")
    print(f"Escrito: {out_path}")


if __name__ == "__main__":
    main()