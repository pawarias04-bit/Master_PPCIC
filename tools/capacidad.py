#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""Calcula la capacidad real de estudio hasta la prueba con el modelo del planificador."""
import sys
from datetime import date, timedelta

INICIO = date(2026, 12, 13)
PRUEBA = date(2027, 4, 8)
# Horas totales del temario; se puede pasar por argumento.
# El valor actual sale de: node tools/validate.js
CONTENIDO = float(sys.argv[1]) if len(sys.argv) > 1 else 388.0

dias = (PRUEBA - INICIO).days + 1
domingos = sum(1 for i in range(dias) if (INICIO + timedelta(days=i)).weekday() == 6)
dias_contenido = dias - domingos

print(f"Días totales hasta la prueba: {dias}")
print(f"Domingos (repaso): {domingos}")
print(f"Días de contenido: {dias_contenido}")
print(f"Temario actual: {CONTENIDO:.0f} h\n")

for horas_semana in (21, 28, 35, 42):
    por_dia = horas_semana / 7
    capacidad = dias_contenido * por_dia
    margen = capacidad - CONTENIDO
    estado = f"alcanza, margen {margen:.0f} h" if margen >= 0 else f"FALTAN {-margen:.0f} h"
    print(f"{horas_semana:>2} h/semana = {por_dia:.2f} h/día -> capacidad {capacidad:.0f} h -> {estado}")