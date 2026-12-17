# Mapeo de los 40 módulos legacy al plan oficial PCIC Tomo II

Fuente de verdad para Fase 2. Criterio estricto (acordado en Fase 0):

> Una unidad pasa a `con-contenido` solo si la lección legacy cubre
> **los subtemas oficiales** de esa unidad (no otros temas del mismo
> dominio, no un enfoque distinto). Si la cobertura es parcial, mezcla
> varias unidades, o aborda el tema con un enfoque diferente, la unidad
> queda en `temario` y la lección queda vinculada como **material de
> apoyo**. Los módulos legacy que no tocan ningún subtema oficial van a
> **Fundamentos previos** (progreso aparte, fuera del 100% del plan).

## Resumen numérico

| Destino | # módulos legacy | # unidades oficiales con-contenido tras la migración |
|---|---:|---:|
| Lección legacy promovida a `con-contenido` de una unidad | **4** (cx-m1, cx-m4, sw-m2, sw-m3) | **4** |
| Lección legacy marcada como `material de apoyo` de una unidad del plan | **17** | 0 directamente |
| Lección legacy movida a `Fundamentos previos` | **19** | 0 |
| **Total** | **40** | **4 / ~360** unidades del plan |

Es decir, al arrancar Fase 2 el panel mostrará: **4 unidades `con-contenido`** (en Algoritmos: u1 y u6; en Ingeniería de Software: u4 y u5) de un total de **~360 unidades oficiales** distribuidas en los 72 programas. El resto queda como `temario` esperando la Fase 3.

**Los 36 módulos que no se promueven siguen siendo estudiables** (lección, quiz, notas y confianza). No cuentan en el % global del plan: los fundamentos tienen su propia barra, y el material de apoyo se muestra dentro de su programa sin sumar al plan. Sí entran en el Horario y el Simulacro, ordenados por nivel:

1. Unidades `con-contenido` y material de apoyo de las **básicas** (nivel 1).
2. Unidades `con-contenido` y material de apoyo de las **especializadas** y optativas elegidas (nivel 2).
3. Resto del plan (sin material legacy).
4. Fundamentos previos.

Cada módulo legacy lleva su etiqueta visible: `material de apoyo` o `fundamentos`.

## Mapeo por programa del plan (solo los que reciben material legacy)

### ARQUITECTURA DE COMPUTADORAS · básica · 7 unidades

Ninguna unidad pasa a `con-contenido`. El temario oficial trata diseño lógico con el MC6811, cartas ASM, secuenciadores y microprogramación — contenido muy distinto al de mis módulos legacy, que son de arquitectura moderna (CPI, caché, pipeline, GPUs, NUMA).

| Unidad oficial | Material legacy → estado |
|---|---|
| u1 Conceptos básicos (estructura, CISC/paralelas/RISC, controlador) | **arq-m1** material de apoyo (define ISA/microarquitectura, CPI, Amdahl; no cubre controlador ni tipologías del plan) |
| u2 Máquinas de estados con memorias (direccionamiento por trayectoria/entrada-estado/implícito) | — ningún material legacy aplica |
| u3 Máquinas de estados con secuenciadores (secuenciador básico, ASM) | — ningún material legacy aplica |
| u4 Componentes básicos de un procesador | **arq-m1** material de apoyo tangencial |
| u5 Procesador CISC 6811 (ARQ, instrucciones, microprogramación) | — ningún material legacy aplica |
| u6 Computadoras RISC (PIPELINE, dependencias, saltos, MIPS/PowerPC/PIC) | **arq-m3** material de apoyo (cubre u6.1 y u6.4, parcial en u6.2 y u6.3; no cubre PowerPC ni PIC) |
| u7 Computadoras paralelas (SIMD/MISD/MIMD) | **arq-m4** material de apoyo (cubre u7.1, u7.2, u7.4; **no** u7.3 MISD/Superpipeline) |

### AUTÓMATAS Y LENGUAJES FORMALES · básica · 5 unidades

Ninguna unidad pasa a `con-contenido`. El único módulo legacy relacionado (fd-m4) resume en una lección lo que el plan desarrolla en 5 unidades.

| Unidad oficial | Material legacy → estado |
|---|---|
| u1 Lenguajes regulares y autómatas finitos | **fd-m4** material de apoyo |
| u2 Lenguajes libres de contexto y autómatas de pila | **fd-m4** material de apoyo |
| u3 Lenguajes recursivamente enumerables y máquinas de Turing | **fd-m4** material de apoyo |
| u4 Decidibilidad (Rice, clasificación) | **fd-m4** material de apoyo |
| u5 Aplicaciones (compiladores, PLN, concurrencia) | — ningún material legacy aplica |

Esta es la primera materia de la Fase 3 (1 lección por unidad, 1 quiz por unidad).

### DISEÑO Y ANÁLISIS DE ALGORITMOS · básica · 6 unidades

| Unidad oficial | Material legacy → estado |
|---|---|
| **u1 Introducción (algoritmos, complejidad, ejemplos)** | **cx-m1 → `con-contenido`** ✓ cubre los 3 subtemas (algoritmos, complejidad asintótica, ejemplos); mismo enfoque. |
| u2 Ordenación y Búsquedas (cota inferior, MergeSort, HeapSort, QuickSort, lineal, binaria, árboles, mediana) | **cx-m2** material de apoyo (cubre cota inferior, MergeSort, QuickSort, mediana; falta HeapSort y búsqueda binaria en detalle) · **cx-m5** material de apoyo (HeapSort, Fibonacci heap, árboles) |
| u3 Programación Dinámica (elementos, mult. matrices, LCS) | **cx-m3** material de apoyo (sección PD cubre los 3 subtemas, pero la lección mezcla grafos y voraces en el mismo módulo) |
| u4 Algoritmos Greedy (estrategia, Huffman) | **cx-m3** material de apoyo (sección greedy y Huffman, no es una lección dedicada) |
| u5 Algoritmos en Gráficas (repr., DFS/BFS, árbol mínimo, ruta más corta, flujos) | **cx-m3** material de apoyo (cubre repr., DFS/BFS, árbol mínimo, ruta corta) · **cx-m6** material de apoyo (flujos) |
| **u6 Problemas NP (tiempo polinomial, NP-completez, reducción, pruebas, lista)** | **cx-m4 → `con-contenido`** ✓ cubre los 5 subtemas; mismo enfoque. |

Dos unidades promovidas (u1 y u6). El resto necesita lecciones nuevas en Fase 3; el material legacy queda enlazado.

### PROGRAMACIÓN AVANZADA · básica · 4 unidades

Ninguna unidad pasa a `con-contenido`. No hay material legacy. Es la segunda materia de la Fase 3.

### INGENIERÍA DE SOFTWARE · especializada · 8 unidades

| Unidad oficial | Material legacy → estado |
|---|---|
| u1 Introducción a la IS (¿qué es?, historia, principios, rol, Ing. Sistemas) | **sw-m1** material de apoyo (habla de IS como disciplina y principios, pero no cubre historia, rol e Ing. Sistemas como subtemas) |
| u2 Procesos de desarrollo (UML, ciclos, ISO/IEC 12207, CMMI, PSP/TSPi, RUP, ISO/IEC 15504, MoProSoft/EvalProSoft) | **sw-m1** material de apoyo (cubre ciclos de vida; no entra en CMMI, RUP, MoProSoft con el detalle oficial) |
| u3 Requerimientos (ingeniería, captura, administración) | **sw-m1** material de apoyo (define funcional/no funcional; no es la ingeniería oficial del plan) |
| **u4 Análisis y diseño de software (patrones, arquitectura)** | **sw-m2 → `con-contenido`** ✓ cubre los 2 subtemas con amplitud (patrones + arquitectura) |
| **u5 Verificación, validación y pruebas (conceptos, proceso, revisiones)** | **sw-m3 → `con-contenido`** ✓ cubre los 3 subtemas |
| u6 Administración de proyectos (inicio, planeación, seguimiento, cierre) | **py-m1..py-m5** material de apoyo (ninguno cubre los 4 subtemas; ver detalle en tabla py-*) |
| u7 Métricas (conceptos, tiempo/tamaño/defectos, GQM) | **sw-m4** material de apoyo (cubre GQM, deuda técnica, complejidad ciclomática; cobertura de "tiempo" como productividad es ligera) |
| u8 Nuevas tendencias (ágiles, programación por aspectos, J2EE/.NET) | — (sw-m6 DevOps y sw-m8 mantenimiento se van a Fundamentos previos) |

Dos unidades promovidas (u4 y u5).

### Resto de programas del plan

Ningún programa adicional de la sección 2 (Especializadas) o 3 (Optativas) recibe material legacy promovido a `con-contenido`. Vínculos como material de apoyo:

- Optativa **Verificación de modelos** (teoría de la computación): **sw-m7** material de apoyo.
- Optativa **Sistemas distribuidos y verificación** (redes y seguridad): **sw-m5** material de apoyo.
- Optativa **Administración de proyectos** (IS&BD, 8 unidades): **py-m1..py-m5** material de apoyo (cronograma, PERT, riesgo, equipos, comunicación). **py-m6** (viabilidad), **py-m7** (cambio org.) y **py-m8** (negociación) **no** están en el temario oficial y pasan a Fundamentos previos.

## Fundamentos previos (progreso aparte, fuera del 100% del plan)

19 módulos legacy, agrupados por afinidad:

| Grupo | Módulos | # | Observación |
|---|---|---:|---|
| Arquitectura moderna (extensiones no oficiales) | **arq-m2** (jerarquía de memoria y cachés), **arq-m5** (memoria virtual), **arq-m6** (almacenamiento y E/S), **arq-m7** (sincronización, NUMA), **arq-m8** (tendencias, seguridad microarquitectónica) | 5 | Extienden Arquitectura más allá del temario oficial. Útiles como base para la optativa "Cómputo paralelo – arquitecturas y algoritmos". |
| Ingeniería de Software moderna | **sw-m6** (DevOps, CI/CD), **sw-m8** (evolución/mantenimiento) | 2 | No forman parte del temario oficial (que termina en "Nuevas tendencias: ágiles, J2EE/.NET"). |
| Complejidad avanzada | **cx-m7** (aleatorizados y aproximación), **cx-m8** (complejidad avanzada) | 2 | Útiles como base para optativas de "Teoría de la computación" (Verificación de modelos, Lógica matemática). |
| Administración de proyectos — temas no oficiales | **py-m6** (viabilidad), **py-m7** (cambio org.), **py-m8** (negociación) | 3 | No están en el temario oficial de la optativa de AdProy. |
| Fundamentos matemáticos | **fd-m1** (álgebra lineal), **fd-m2** (discreta y lógica), **fd-m3** (prob. y estadística), **fd-m5** (cálculo y optimización), **fd-m6** (análisis numérico), **fd-m7** (teoría de grafos), **fd-m8** (fundamentos matemáticos de ML) | 7 | No forman parte del plan oficial (los campos del PCIC no incluyen cursos de matemáticas puras). Reutilizables como prerrequisito del plan. |
| **Total** | | **19** | |

## Cuadro final: qué se ve en el Panel al arrancar Fase 2

- **Plan oficial**: 72 programas · ≈360 unidades.
  - Con-contenido: 4 (DAA u1, DAA u6, IS u4, IS u5). Suman al % global del plan.
  - Temario: ≈356. No suman al % global; esperan Fase 3.
  - Material de apoyo enlazado: **17** lecciones legacy, estudiables (lección + quiz + notas + confianza) pero sin sumar al % global.
- **Fundamentos previos** (barra aparte): **19** módulos legacy, todos con lección y quiz existente. Progreso independiente, no entra al % del plan.

Verificación aritmética: 4 + 17 + 19 = **40** módulos legacy. ✓

## Mapa inverso (módulo legacy → destino)

| Legacy | Destino | Estado |
|---|---|---|
| arq-m1 | Arq de Computadoras u1, u4 | material de apoyo |
| arq-m2 | Fundamentos previos | lección completa |
| arq-m3 | Arq de Computadoras u6 | material de apoyo |
| arq-m4 | Arq de Computadoras u7 | material de apoyo |
| arq-m5 | Fundamentos previos | lección completa |
| arq-m6 | Fundamentos previos | lección completa |
| arq-m7 | Fundamentos previos | lección completa |
| arq-m8 | Fundamentos previos | lección completa |
| sw-m1 | Ingeniería de Software u1, u2, u3 | material de apoyo |
| sw-m2 | Ingeniería de Software u4 | **con-contenido** |
| sw-m3 | Ingeniería de Software u5 | **con-contenido** |
| sw-m4 | Ingeniería de Software u7 | material de apoyo |
| sw-m5 | Sistemas distribuidos y verificación (optativa) | material de apoyo |
| sw-m6 | Fundamentos previos | lección completa |
| sw-m7 | Verificación de modelos (optativa) | material de apoyo |
| sw-m8 | Fundamentos previos | lección completa |
| cx-m1 | Diseño y Análisis de Algoritmos u1 | **con-contenido** |
| cx-m2 | DAA u2 | material de apoyo |
| cx-m3 | DAA u3, u4, u5 | material de apoyo |
| cx-m4 | DAA u6 | **con-contenido** |
| cx-m5 | DAA u2 | material de apoyo |
| cx-m6 | DAA u5 (flujos) | material de apoyo |
| cx-m7 | Fundamentos previos | lección completa |
| cx-m8 | Fundamentos previos | lección completa |
| py-m1 | IS u6 + Admin Proyectos optativa | material de apoyo |
| py-m2 | IS u6 + Admin Proyectos optativa | material de apoyo |
| py-m3 | Admin Proyectos optativa | material de apoyo |
| py-m4 | IS u6 + Admin Proyectos optativa | material de apoyo |
| py-m5 | IS u6 + Admin Proyectos optativa | material de apoyo |
| py-m6 | Fundamentos previos | lección completa |
| py-m7 | Fundamentos previos | lección completa |
| py-m8 | Fundamentos previos | lección completa |
| fd-m1 | Fundamentos previos | lección completa |
| fd-m2 | Fundamentos previos | lección completa |
| fd-m3 | Fundamentos previos | lección completa |
| fd-m4 | Autómatas y LF u1-u4 | material de apoyo |
| fd-m5 | Fundamentos previos | lección completa |
| fd-m6 | Fundamentos previos | lección completa |
| fd-m7 | Fundamentos previos | lección completa |
| fd-m8 | Fundamentos previos | lección completa |
