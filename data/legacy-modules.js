/* ============================================================
   legacy-modules.js — Registro de los 40 módulos legacy

   AUTOGENERADO por tools/build-legacy-registry.js el 2026-12-17T11:26:13.956Z
   No editar a mano: regenerar con  node tools/build-legacy-registry.js
   La fuente de verdad del mapeo es tools/mapeo-legacy.md.

     window.LEGACY.byId[<legacyId>]        → lección, quiz, recursos, etc.
     window.LEGACY.byDiscipline[<discId>]  → ids por disciplina original
     window.LEGACY.mapping.promovidos      → ids promovidos a con-contenido
     window.LEGACY.mapping.apoyo           → ids de material de apoyo
     window.LEGACY.mapping.fundamentos     → ids de fundamentos previos
     window.LEGACY.mapping.porPrograma     → índice inverso por programa
   ============================================================ */
window.LEGACY = {
  "byId": {
    "arq-m1": {
      "id": "arq-m1",
      "title": "Modelo de ejecución, ISA y métricas de rendimiento",
      "level": "base",
      "hours": 4,
      "disciplineOrigin": "arquitecturas",
      "disciplineOriginName": "Arquitecturas avanzadas de procesamiento de información",
      "disciplineOriginColor": "#4d9fff",
      "objectives": [
        "Distinguir arquitectura (ISA) de microarquitectura y saber qué cambia en cada una.",
        "Calcular tiempo de CPU, CPI y speedup con la ley de Amdahl.",
        "Interpretar el modelo Roofline para decidir si un problema es de cómputo o de memoria."
      ],
      "keyPoints": [
        "tiempo_CPU = instrucciones × CPI × periodo de reloj.",
        "El CPI efectivo es un promedio ponderado por frecuencia de cada clase de instrucción.",
        "Amdahl: speedup(N) = 1 / ((1−p) + p/N); el techo absoluto es 1/(1−p).",
        "La parte secuencial manda: mejorarla rinde más que añadir núcleos.",
        "Roofline: comparar intensidad aritmética con el cociente pico/banda decide si el límite es cómputo o memoria.",
        "MIPS y FLOPS se manipulan; el tiempo de ejecución no."
      ],
      "traps": [
        "Promediar CPI sin ponderar por la fracción de cada clase de instrucciones.",
        "Aplicar Amdahl al revés: calcular el speedup de la parte paralela en lugar del total.",
        "Confundir reducir el periodo de reloj (más frecuencia) con reducir CPI: son caminos distintos y a veces opuestos.",
        "Olvidar que un speedup 'de la parte' no es el speedup global.",
        "Creer que una mejora del 10% en una clase que representa el 2% de las instrucciones es relevante (aporta un 0.2%)."
      ],
      "resources": [
        {
          "type": "libro",
          "title": "Computer Architecture: A Quantitative Approach",
          "author": "Hennessy & Patterson",
          "note": "Capítulos 1 y 2. El apéndice sobre métricas es exactamente lo que se pregunta.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Computer Organization and Design",
          "author": "Patterson & Hennessy",
          "note": "Versión más introductoria del mismo autor. Útil si el cálculo de CPI aún no te sale de cabeza.",
          "url": ""
        },
        {
          "type": "video",
          "title": "Computer Architecture (serie de clases)",
          "author": "Onur Mutlu, ETH Zürich",
          "note": "Grabaciones completas y rigurosas. Ver las dos primeras sesiones antes de seguir con cachés.",
          "url": "https://www.youtube.com/playlist?list=PL5Q2soXY2Zi9OhoVQBXYFIZywZXCPl4M_"
        },
        {
          "type": "paper",
          "title": "Roofline: An Insightful Visual Performance Model",
          "author": "Williams, Waterman & Patterson (2009)",
          "note": "El artículo original. Cuatro páginas que valen más que muchos capítulos.",
          "url": ""
        }
      ],
      "lesson": "\n<h4>Arquitectura frente a microarquitectura</h4>\n<p>La <strong>arquitectura de conjunto de instrucciones</strong> (ISA) es el contrato visible para el software: qué instrucciones existen, cuántos registros hay, cómo se direcciona la memoria, cuáles son los tipos de datos. La <strong>microarquitectura</strong> es la implementación concreta de ese contrato: tamaño del pipeline, número de unidades funcionales, política de caché, algoritmo de predicción.</p>\n<p>La consecuencia práctica es que dos procesadores con la misma ISA pueden tener rendimiento muy distinto, y que un binario compilado para una ISA corre en cualquier implementación de ella. CISC y RISC dejaron de ser una dicotomía real: los procesadores CISC modernos descomponen instrucciones complejas en microoperaciones parecidas a RISC.</p>\n\n<h4>Las tres ecuaciones que hay que saber de memoria</h4>\n<pre><code>tiempo_CPU = numero_de_instrucciones x CPI x periodo_de_reloj\n\nCPI = suma( CPI_i x fraccion_i )        para cada clase de instruccion i\n\nspeedup = tiempo_antes / tiempo_despues</code></pre>\n<p>El <strong>CPI</strong> (ciclos por instrucción) es un promedio ponderado, no una constante del procesador. Si el 40% de tus instrucciones son cargas con CPI 4 y el 60% son aritméticas con CPI 1, el CPI efectivo es 0.4·4 + 0.6·1 = 2.2. Casi todos los errores en el examen vienen de promediar sin ponderar.</p>\n<p>Un detalle que se olvida: <em>optimizar el CPI de una clase poco frecuente apenas mueve el resultado</em>. Hay que ponderar antes de proponer mejoras.</p>\n\n<h4>Ley de Amdahl: el límite de lo paralelizable</h4>\n<p>Si una fracción <code>p</code> del trabajo se puede paralelizar perfectamente y el resto <code>(1-p)</code> es estrictamente secuencial, el speedup máximo con <code>N</code> procesadores es:</p>\n<pre><code>speedup(N) = 1 / ( (1 - p) + p / N )\n\nlimite cuando N tiende a infinito  =  1 / (1 - p)</code></pre>\n<p>Con un 90% paralelizable, el techo es 10x por muchos procesadores que añadas. Con 95%, el techo es 20x. La lectura importante: <strong>el cuello de botella es la parte secuencial</strong>, y por eso una mejora del 10% en el código secuencial vale más que duplicar procesadores.</p>\n<blockquote><p>Distinción que suele preguntarse: la ley de Amdahl supone tamaño de problema fijo. La <strong>ley de Gustafson</strong> supone que el problema crece con los recursos, y entonces el speedup escalado puede ser casi lineal. No son contradictorias: responden a preguntas distintas.</p></blockquote>\n\n<h4>Modelo Roofline</h4>\n<p>El modelo Roofline relaciona rendimiento alcanzable con <strong>intensidad aritmética</strong> (operaciones por byte transferido):</p>\n<pre><code>rendimiento <= min( pico_de_computo , ancho_de_banda x intensidad_aritmetica )</code></pre>\n<p>Si un núcleo hace 100 GFLOP/s y la memoria entrega 20 GB/s, cualquier rutina con intensidad menor a 5 FLOP/byte está <strong>limitada por memoria</strong> y optimizar el cómputo no sirve de nada. Es la herramienta estándar para decidir si el problema es aritmético o de acceso a datos, y aparece mucho en preguntas de aceleradores.</p>\n\n<h4>Medir bien: qué mide cada métrica</h4>\n<ul>\n  <li><strong>MIPS</strong> (millones de instrucciones por segundo) premia ISAs con instrucciones que hacen más trabajo, así que engaña al comparar arquitecturas distintas.</li>\n  <li><strong>FLOPS</strong> solo tiene sentido declarando precisión (FP32, FP64) y si es vectorial.</li>\n  <li><strong>Benchmarks</strong> como SPEC representan cargas reales; un microbenchmark mide lo que el autor quiso medir, no lo que tú necesitas.</li>\n  <li>El <strong>tiempo de ejecución</strong> sigue siendo la única medida que no se puede manipular. Todo lo demás son proxies.</li>\n</ul>\n",
      "quiz": [
        {
          "q": "Un programa ejecuta 2×10^9 instrucciones con un CPI efectivo de 1.5 sobre un reloj de 3 GHz. ¿Cuál es el tiempo de CPU?",
          "options": [
            "0.5 s",
            "1.0 s",
            "1.5 s",
            "3.0 s"
          ],
          "answer": 1,
          "explain": "t = 2e9 × 1.5 / 3e9 = 1.0 s. Las instrucciones×CPI dan ciclos; dividir por la frecuencia da segundos."
        },
        {
          "q": "El 30% de las instrucciones son cargas con CPI 5; el 70% restante tiene CPI 1. ¿Cuál es el CPI efectivo?",
          "options": [
            "2.2",
            "2.5",
            "3.0",
            "6.0"
          ],
          "answer": 0,
          "explain": "0.3×5 + 0.7×1 = 1.5 + 0.7 = 2.2. Es el promedio ponderado por frecuencia, no (5+1)/2."
        },
        {
          "q": "Si el 80% de un programa es paralelizable, ¿cuál es el speedup máximo teórico con infinitos procesadores?",
          "options": [
            "4x",
            "5x",
            "8x",
            "Infinito"
          ],
          "answer": 1,
          "explain": "1/(1−0.8) = 1/0.2 = 5. El 20% secuencial impone el techo."
        },
        {
          "q": "Una rutina logra 12 GFLOP/s en un núcleo cuyo pico es 100 GFLOP/s y la memoria entrega 20 GB/s. ¿Qué la limita?",
          "options": [
            "El pico de cómputo",
            "El ancho de banda de memoria",
            "El periodo de reloj",
            "El número de registros"
          ],
          "answer": 1,
          "explain": "Su intensidad es 12/20 = 0.6 FLOP/byte, muy por debajo del codo de Roofline (100/20 = 5). Está limitada por memoria; acelerar la aritmética no ayudaría."
        },
        {
          "q": "¿Qué mide realmente MIPS y por qué es una métrica engañosa?",
          "options": [
            "Millones de instrucciones por segundo; premia ISAs cuyas instrucciones hacen más trabajo, así que no compara arquitecturas distintas",
            "Millones de operaciones por segundo; ignora la precisión",
            "El tiempo por instrucción; depende del compilador",
            "La frecuencia del reloj; no depende del programa"
          ],
          "answer": 0,
          "explain": "MIPS cuenta instrucciones, no trabajo. Una ISA con instrucciones más potentes ejecuta menos instrucciones para la misma tarea y parece peor de lo que es."
        }
      ]
    },
    "arq-m2": {
      "id": "arq-m2",
      "title": "Jerarquía de memoria y localidad",
      "level": "base",
      "hours": 5,
      "disciplineOrigin": "arquitecturas",
      "disciplineOriginName": "Arquitecturas avanzadas de procesamiento de información",
      "disciplineOriginColor": "#4d9fff",
      "objectives": [
        "Explicar por qué existe la jerarquía y qué principio la sostiene.",
        "Calcular AMAT, aciertos y descomposición de direcciones para mapeo directo y asociativo.",
        "Distinguir fallos obligatorios, de capacidad y de conflicto, y elegir la política adecuada."
      ],
      "keyPoints": [
        "La jerarquía se sostiene en localidad temporal y espacial.",
        "Dirección = etiqueta + índice + desplazamiento; el offset sale del tamaño de bloque.",
        "AMAT = acierto + tasa_de_fallos × penalización.",
        "Fallos obligatorios, de capacidad y de conflicto tienen remedios distintos.",
        "Write-back con bit de sucio reduce tráfico; write-through simplifica la coherencia.",
        "Prefetch explota localidad espacial pero puede contaminar la caché si acierta poco."
      ],
      "traps": [
        "Confundir el tamaño del bloque con el número de vías al calcular conjuntos: conjuntos = tamaño/(bloque × vías).",
        "Suponer que LRU se implementa de forma exacta en hardware real (normalmente es aproximado).",
        "Olvidar que un fallo de escritura con write-back no baja a memoria inmediatamente.",
        "Atribuir un fallo de conflicto a falta de capacidad: son diagnósticos distintos con soluciones distintas.",
        "Calcular AMAT con la tasa de aciertos en lugar de la de fallos."
      ],
      "resources": [
        {
          "type": "libro",
          "title": "Computer Architecture: A Quantitative Approach",
          "author": "Hennessy & Patterson",
          "note": "Capítulo 2 (Memory Hierarchy Design). El apéndice de cachés trae los ejercicios de descomposición de direcciones.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "What Every Programmer Should Know About Memory",
          "author": "Ulrich Drepper",
          "note": "Ensayo largo y muy práctico sobre cómo el diseño de memoria condiciona el código real.",
          "url": "https://people.freebsd.org/~lstewart/articles/cpumemory.pdf"
        },
        {
          "type": "video",
          "title": "Cache memory (clases de Mutlu)",
          "author": "Onur Mutlu",
          "note": "Explica políticas de reemplazo y por qué LRU no siempre es lo mejor.",
          "url": ""
        },
        {
          "type": "practica",
          "title": "Medir tu propia jerarquía",
          "author": "Ejercicio propio",
          "note": "Recorre un arreglo con saltos de 1, 64 y 4096 bytes y grafica el tiempo. Verás los escalones de L1, L2 y DRAM sin teoría de por medio.",
          "url": ""
        }
      ],
      "lesson": "\n<h4>El principio: localidad</h4>\n<p>La memoria rápida es pequeña y cara; la lenta es enorme y barata. La jerarquía (registros → L1 → L2 → L3 → DRAM → SSD) funciona porque los programas exhiben <strong>localidad</strong>:</p>\n<ul>\n  <li><strong>Temporal:</strong> si accedes a una dirección, es probable que la vuelvas a usar pronto (un contador dentro de un bucle).</li>\n  <li><strong>Espacial:</strong> si accedes a una dirección, es probable que uses las vecinas (recorrer un arreglo).</li>\n</ul>\n<p>Toda la optimización de memoria consiste en explotar estos dos patrones. Un recorrido de matriz por columnas en C destruye la localidad espacial aunque el algoritmo sea correcto: el rendimiento puede caer un orden de magnitud.</p>\n\n<h4>Anatomía de una caché</h4>\n<p>Una caché divide la dirección en tres campos: <strong>etiqueta</strong> (tag), <strong>índice</strong> (índice del conjunto) y <strong>desplazamiento</strong> (offset dentro del bloque).</p>\n<pre><code>numero_de_conjuntos = tamano_cache / (tamano_bloque x vias)\nbits_offset = log2(tamano_bloque)\nbits_indice = log2(numero_de_conjuntos)\nbits_etiqueta = bits_direccion - bits_indice - bits_offset</code></pre>\n<p>Con una caché de 32 KB, bloques de 64 B y 4 vías: conjuntos = 32768/(64×4) = 128, bits de índice = 7, bits de offset = 6; en una máquina de 48 bits de dirección quedan 35 bits de etiqueta.</p>\n\n<table>\n  <tr><th>Tipo</th><th>Cómo coloca un bloque</th><th>Ventaja</th><th>Coste</th></tr>\n  <tr><td>Mapeo directo</td><td>Un único conjunto posible</td><td>Comparación trivial, muy rápida</td><td>Fallos de conflicto frecuentes</td></tr>\n  <tr><td>Asociativa por conjuntos (n vías)</td><td>n sitios por conjunto</td><td>Compromiso real que se usa hoy</td><td>n comparaciones en paralelo</td></tr>\n  <tr><td>Totalmente asociativa</td><td>Cualquier línea</td><td>Sin fallos de conflicto</td><td>Comparar todas las etiquetas; cara</td></tr>\n</table>\n\n<h4>Tiempo medio de acceso (AMAT)</h4>\n<pre><code>AMAT = tiempo_de_acierto + tasa_de_fallos x penalizacion_de_fallo</code></pre>\n<p>Si aciertas en 1 ciclo el 95% de las veces y un fallo cuesta 100 ciclos: AMAT = 1 + 0.05×100 = 6 ciclos. La conclusión operativa es que <strong>la tasa de fallos entra multiplicada por una penalización enorme</strong>: bajar del 5% al 2% reduce el AMAT a 3 ciclos, mejor que casi cualquier mejora del tiempo de acierto.</p>\n\n<h4>Tres causas de fallo y sus remedios</h4>\n<ul>\n  <li><strong>Obligatorios (fríos):</strong> el bloque nunca estuvo. Se reducen con prefetch y bloques más grandes.</li>\n  <li><strong>De capacidad:</strong> el conjunto de trabajo no cabe. Se reducen aumentando la caché.</li>\n  <li><strong>De conflicto:</strong> demasiados bloques compiten por el mismo conjunto. Se reducen aumentando la asociatividad.</li>\n</ul>\n<p>Añadir vías y añadir tamaño atacan causas distintas: confundirlas es un error clásico de examen.</p>\n\n<h4>Escritura, reemplazo y coherencia básica</h4>\n<p>En escritura se elige entre <strong>write-through</strong> (escribe siempre en el nivel inferior; simple pero con mucho tráfico) y <strong>write-back</strong> (marca la línea como sucia y la baja al ser reemplazada; menos tráfico, necesita un bit de suciedad). Un fallo de escritura se resuelve con <strong>write-allocate</strong> (traer el bloque) o <strong>no-write-allocate</strong> (escribir solo abajo). En reemplazo, LRU es la referencia, pero se implementa con aproximaciones (pseudo-LRU, reloj) porque LRU exacto es caro con muchas vías.</p>\n",
      "quiz": [
        {
          "q": "Una caché tiene 64 KB, bloques de 64 B y 8 vías. ¿Cuántos conjuntos tiene?",
          "options": [
            "128",
            "256",
            "512",
            "1024"
          ],
          "answer": 0,
          "explain": "64 KB / (64 B × 8 vías) = 65536/512 = 128 conjuntos."
        },
        {
          "q": "El tiempo de acierto es 2 ciclos, la tasa de fallos 4% y la penalización 80 ciclos. ¿Cuál es el AMAT?",
          "options": [
            "3.2 ciclos",
            "4.0 ciclos",
            "5.2 ciclos",
            "82 ciclos"
          ],
          "answer": 2,
          "explain": "AMAT = 2 + 0.04×80 = 2 + 3.2 = 5.2 ciclos."
        },
        {
          "q": "Un bucle recorre una matriz por columnas en lugar de por filas y el rendimiento se derrumba. ¿Qué localidad se está perdiendo?",
          "options": [
            "Temporal",
            "Espacial",
            "Ninguna: es un problema de CPI",
            "De conflicto"
          ],
          "answer": 1,
          "explain": "Los elementos consecutivos en memoria están en la misma fila; al recorrer columnas saltas de fila en fila y cada acceso cae en un bloque distinto: se destruye la localidad espacial."
        },
        {
          "q": "Dos arreglos grandes se mapean repetidamente al mismo conjunto y la caché falla aunque el conjunto de trabajo quepa entera. ¿Qué tipo de fallo es y cuál es el remedio?",
          "options": [
            "De capacidad; agrandar la caché",
            "Obligatorio; usar prefetch",
            "De conflicto; aumentar la asociatividad",
            "De escritura; cambiar a write-through"
          ],
          "answer": 2,
          "explain": "Es un fallo de conflicto por mapeo. Aumentar vías (o cambiar el trazado) es lo que lo resuelve; agrandar sin más vías puede no arreglarlo."
        },
        {
          "q": "¿Cuál es la ventaja principal de write-back frente a write-through?",
          "options": [
            "Reduce el tráfico a memoria porque solo baja la línea cuando es reemplazada",
            "Garantiza que memoria y caché siempre coinciden",
            "Elimina la necesidad de un bit de sucio",
            "Simplifica el protocolo de coherencia entre núcleos"
          ],
          "answer": 0,
          "explain": "Write-back agrupa varias escrituras en una sola transferencia, a cambio de dejar memoria desactualizada y necesitar el bit de sucio."
        }
      ]
    },
    "arq-m3": {
      "id": "arq-m3",
      "title": "Pipeline, paralelismo a nivel de instrucción y ejecución fuera de orden",
      "level": "intermedio",
      "hours": 6,
      "disciplineOrigin": "arquitecturas",
      "disciplineOriginName": "Arquitecturas avanzadas de procesamiento de información",
      "disciplineOriginColor": "#4d9fff",
      "objectives": [
        "Identificar los tres tipos de riesgo de un pipeline y sus soluciones.",
        "Explicar cómo el renombrado de registros y la ventana de instrucciones habilitan el paralelismo.",
        "Distinguir límites de ILP: dependencias verdaderas frente a falsas."
      ],
      "keyPoints": [
        "El pipeline aumenta el rendimiento, no reduce la latencia individual.",
        "RAW es dependencia verdadera; WAR y WAW son falsas y las elimina el renombrado.",
        "El adelantamiento evita casi todas las burbujas; el caso load-use exige una.",
        "Ejecución fuera de orden + confirmación en orden = especulación recuperable.",
        "SMT aprovecha huecos de un hilo con el otro; no duplica unidades funcionales.",
        "El ILP aprovechable está limitado por la cadena crítica de dependencias, no por el tamaño de la ventana."
      ],
      "traps": [
        "Decir que el pipeline reduce la latencia de una instrucción (es falso con depth k con sobrecarga de etapas).",
        "Clasificar WAR/WAW como dependencias verdaderas.",
        "Suponer que más ventana siempre da más IPC: la cadena crítica y los fallos de caché ponen el techo.",
        "Confundir predicción de salto (dirección) con predicción de la condición (tomado/no tomado).",
        "Creer que SMT es equivalente a duplicar los núcleos."
      ],
      "resources": [
        {
          "type": "libro",
          "title": "Computer Architecture: A Quantitative Approach",
          "author": "Hennessy & Patterson",
          "note": "Capítulo 3 (Instruction-Level Parallelism). La sección de renombrado y ventana es la que hay que entender, no memorizar.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Modern Processor Design: Fundamentals of Superscalar Processors",
          "author": "Shen & Lipasti",
          "note": "Referencia clásica y detallada de OoO, estaciones de reserva y ROB.",
          "url": ""
        },
        {
          "type": "video",
          "title": "Branch prediction y OoO (clases)",
          "author": "Onur Mutlu",
          "note": "Explica con diagramas por qué la especulación es imprescindible, no un lujo.",
          "url": ""
        },
        {
          "type": "paper",
          "title": "Limits of Instruction-Level Parallelism",
          "author": "Wall (1991)",
          "note": "El estudio que mostró que el ILP disponible no es tan grande como se creía. Ayuda a razonar el techo.",
          "url": ""
        }
      ],
      "lesson": "\n<h4>La idea del pipeline</h4>\n<p>Se solapan las etapas clásicas (búsqueda, decodificación, ejecución, memoria, escritura) para que en régimen estacionario se complete una instrucción por ciclo. Con k etapas idealmente el speedup es k, pero el pipeline <strong>no reduce la latencia de una instrucción</strong>: reduce el tiempo por instrucción en promedio. Y solo funciona si las instrucciones son independientes entre sí, lo que casi nunca es cierto del todo.</p>\n\n<h4>Riesgos y cómo se resuelven</h4>\n<table>\n  <tr><th>Riesgo</th><th>Causa</th><th>Solución habitual</th></tr>\n  <tr><td>Estructural</td><td>Dos etapas quieren el mismo recurso</td><td>Duplicar recursos o añadir etapas</td></tr>\n  <tr><td>De datos</td><td>Una instrucción necesita el resultado de otra</td><td>Adelantamiento (forwarding), burbujas, o reordenación por el compilador</td></tr>\n  <tr><td>De control</td><td>Una bifurcación decide la siguiente instrucción</td><td>Predicción de salto, ejecución especulativa, retardo de salto</td></tr>\n</table>\n<p>El adelantamiento resuelve la mayoría de los riesgos de datos <strong>sin detener el pipeline</strong>: el resultado se toma de la etapa de memoria o de escritura en lugar de esperar a que llegue al banco de registros. Solo el caso carga-uso inmediato (load-use) no se puede adelantar del todo y exige una burbuja.</p>\n\n<h4>Dependencias verdaderas y falsas</h4>\n<ul>\n  <li><strong>RAW (lectura tras escritura):</strong> dependencia verdadera, impone orden real. No se puede eliminar.</li>\n  <li><strong>WAR (escritura tras lectura):</strong> falsa, causada por reutilizar el mismo nombre de registro.</li>\n  <li><strong>WAW (escritura tras escritura):</strong> falsa, también por reutilización de nombres.</li>\n  <li><strong>RAR:</strong> en arquitecturas de registros no genera riesgo relevante.</li>\n</ul>\n<p>El <strong>renombrado de registros</strong> elimina WAR y WAW dándole a cada escritura un registro físico distinto. Es la técnica que convierte un código aparentemente secuencial en uno con paralelismo explotable. Si en el examen te preguntan \"¿por qué el procesador logra IPC mayor que 1?\", la respuesta correcta combina renombrado, ventana de instrucciones y ejecución fuera de orden.</p>\n\n<h4>Ejecución fuera de orden y especulación</h4>\n<p>Un procesador fuera de orden (OoO) mantiene una <strong>ventana de instrucciones</strong>, emite las que tienen sus operandos listos a unidades funcionales y luego <strong>confirma en orden</strong> (retiro). La separación entre ejecución desordenada y confirmación ordenada es lo que permite recuperarse limpiamente de una especulación fallida: si el salto predicho era incorrecto, se descarta todo lo posterior y se restaura el estado. La <strong>estación de reserva</strong> o buffer de reordenación es la estructura que lo implementa.</p>\n<p>Sobre el límite: la ley de Amdahl también aparece aquí. Con una ventana de w instrucciones, si existen dependencias encadenadas, el paralelismo disponible está acotado por la longitud de la cadena crítica, no por w. Por eso añadir ventana deja de rendir: el ILP disponible se agota.</p>\n\n<h4>SMT: paralelismo de hilos en un núcleo</h4>\n<p>El <strong>multihilo simultáneo</strong> (SMT, comercializado como Hyper-Threading) mantiene dos contextos en el mismo núcleo y emite instrucciones de ambos. No duplica las unidades de ejecución: explota los huecos que dejan las burbujas de un hilo con el trabajo del otro. Gana mucho en cargas con muchos fallos de caché y gana poco en cargas de cómputo denso ya saturadas. Es la razón de que 8 núcleos con SMT no rindan como 16 núcleos.</p>\n",
      "quiz": [
        {
          "q": "¿Por qué el renombrado de registros mejora el rendimiento?",
          "options": [
            "Elimina las dependencias RAW",
            "Elimina las dependencias WAR y WAW, permitiendo solapar más instrucciones",
            "Reduce el número de instrucciones ejecutadas",
            "Aumenta la frecuencia del reloj"
          ],
          "answer": 1,
          "explain": "Las dependencias falsas nacen de reutilizar nombres de registro. Al dar un registro físico distinto a cada escritura, desaparecen y el hardware puede solapar."
        },
        {
          "q": "Un add seguido inmediatamente de un load que usa ese resultado no puede resolverse con adelantamiento. ¿Qué se inserta?",
          "options": [
            "Un salto condicional",
            "Una burbuja (stall) en el pipeline",
            "Un renombrado adicional",
            "Una segunda etapa de decodificación"
          ],
          "answer": 1,
          "explain": "Es el caso load-use: el dato aún no está disponible cuando se necesita. Se detiene el pipeline una o varias burbujas según la latencia de memoria."
        },
        {
          "q": "¿Qué relación hay entre ejecución fuera de orden y confirmación en orden?",
          "options": [
            "Son lo mismo con nombres distintos",
            "La confirmación en orden permite recuperar limpiamente la especulación fallida",
            "La confirmación en orden impide aplicar OoO",
            "Solo existe en procesadores CISC"
          ],
          "answer": 1,
          "explain": "Poder descartar todo lo posterior a una instrucción equivocada es lo que hace seguro especular. Esa frontera es el buffer de reordenación."
        },
        {
          "q": "Un procesador de 8 núcleos con SMT entrega 8 contextos y no 16 de rendimiento real. ¿Por qué?",
          "options": [
            "Porque el sistema operativo lo limita",
            "Porque SMT no duplica unidades de ejecución: aprovecha huecos de un hilo con el trabajo del otro",
            "Porque el ancho de banda de memoria es infinito",
            "Porque el renombrado falla con dos hilos"
          ],
          "answer": 1,
          "explain": "SMT comparte todas las unidades funcionales. Con un hilo saturado de cómputo no hay huecos que llenar, así que la ganancia tiende a cero."
        },
        {
          "q": "Si aumentas mucho la ventana de instrucciones y el IPC deja de crecer, ¿cuál es la explicación más probable?",
          "options": [
            "El pipeline ya no tiene etapas suficientes",
            "El paralelismo disponible está limitado por la cadena crítica de dependencias y por fallos de caché",
            "El renombrado consume todos los registros",
            "La predicción de salto se desactiva"
          ],
          "answer": 1,
          "explain": "El ILP real de un código está acotado por su estructura de dependencias. La ventana solo puede exponerlo, no crearlo."
        }
      ]
    },
    "arq-m4": {
      "id": "arq-m4",
      "title": "Paralelismo de datos, multicore, coherencia y aceleradores",
      "level": "avanzado",
      "hours": 6,
      "disciplineOrigin": "arquitecturas",
      "disciplineOriginName": "Arquitecturas avanzadas de procesamiento de información",
      "disciplineOriginColor": "#4d9fff",
      "objectives": [
        "Distinguir paralelismo de datos, de hilos y de tareas.",
        "Explicar los protocolos de coherencia de caché y el modelo de consistencia de memoria.",
        "Decidir cuándo un acelerador (GPU, FPGA, ASIC) es la respuesta correcta."
      ],
      "keyPoints": [
        "SIMD, hilos y tareas atacan problemas distintos: vectorización, sincronización y balanceo.",
        "MESI: Modificada, Exclusiva, Compartida, Inválida; una escritura exige propiedad en exclusiva.",
        "Snooping escala mal; los directorios escalan mejor.",
        "False sharing degrada el rendimiento sin dato compartido real; se arregla con padding.",
        "Coherencia es por posición; consistencia es el orden entre posiciones distintas.",
        "Modelos relajados (TSO, ARM débil) explican los bugs intermitentes.",
        "Roofline decide si un acelerador ayuda; la transferencia de datos es parte del coste."
      ],
      "traps": [
        "Confundir coherencia (valor de una línea) con consistencia (orden global de las operaciones).",
        "Suponer que la GPU acelera cualquier bucle: solo funciona con paralelismo masivo e independiente.",
        "Ignorar el coste de copiar datos entre CPU y acelerador al estimar la ganancia.",
        "Asumir consistencia secuencial al razonar sobre código concurrente en hardware relajado.",
        "Olvidar la afinidad NUMA al medir rendimiento multihilo: el mismo código puede rendir la mitad si el dato está en el otro zócalo.",
        "Pensar que el false sharing requiere compartir datos: basta compartir la línea."
      ],
      "resources": [
        {
          "type": "libro",
          "title": "Computer Architecture: A Quantitative Approach",
          "author": "Hennessy & Patterson",
          "note": "Capítulo 5 (Thread-Level Parallelism) y el apéndice de coherencia y consistencia. El apéndice es el mejor resumen corto que existe.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "A Primer on Memory Consistency and Cache Coherence",
          "author": "Sorin, Hill & Wood",
          "note": "Monografía gratuita y muy clara. Si vas a estudiar un solo texto de coherencia y consistencia, es este.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Programming Massively Parallel Processors",
          "author": "Kirk & Hwu",
          "note": "Modelo de ejecución CUDA, jerarquía de memoria y patrones de kernel.",
          "url": ""
        },
        {
          "type": "paper",
          "title": "Dark Silicon and the End of Multicore Scaling",
          "author": "Esmaeilzadeh et al. (2011)",
          "note": "Explica por qué no seguimos teniendo más núcleos a plena frecuencia: el límite de potencia.",
          "url": ""
        }
      ],
      "lesson": "\n<h4>Tres formas de paralelismo, tres problemas distintos</h4>\n<ul>\n  <li><strong>Datos (SIMD):</strong> la misma operación sobre muchos elementos. Problema central: vectorización y alineación.</li>\n  <li><strong>Hilos:</strong> varias secuencias de control que comparten memoria. Problema central: sincronización.</li>\n  <li><strong>Tareas:</strong> distintas operaciones concurrentes. Problema central: balanceo de carga y comunicación.</li>\n</ul>\n<p>La taxonomía de Flynn clasifica según flujo de instrucciones y de datos: SISD, SIMD, MISD (rara en la práctica) y MIMD (multicore y clústeres). Una GPU es SIMT, una variante de SIMD donde varios hilos comparten el mismo contador de programa con máscaras de predicado.</p>\n\n<h4>Coherencia de caché: el problema de los datos compartidos</h4>\n<p>Si dos núcleos tienen la misma línea en sus cachés y uno escribe, el otro leería basura. El protocolo <strong>MESI</strong> etiqueta cada línea en cuatro estados: <strong>M</strong>odificada (sucia, solo copia válida), <strong>E</strong>xclusiva (limpia, idéntica a memoria), <strong>S</strong>hare (compartida con otros, limpia), <strong>I</strong>nvalid. Las operaciones clave son:</p>\n<ul>\n  <li><strong>BusRd / BusRdX:</strong> una lectura puede dejar la línea en S; una escritura exige propiedad exclusiva (M o E), invalidando las demás copias.</li>\n  <li><strong>Snooping (espionaje):</strong> en bus compartido, cada caché observa el tráfico y reacciona. Simple, pero no escala por el tráfico de broadcast.</li>\n  <li><strong>Directorios:</strong> un directorio registra qué cachés tienen cada bloque. Escala mejor y es lo que usan los sistemas grandes.</li>\n</ul>\n<p>El <strong>false sharing</strong> es el fallo clásico de ingeniería: dos hilos escriben variables distintas que casualmente comparten la misma línea. Cada escritura invalida la línea del otro y el rendimiento se hunde aunque no haya dato compartido real. Se arregla con relleno (padding) para separar las variables en líneas distintas.</p>\n\n<h4>Consistencia de memoria</h4>\n<p>Coherencia garantiza el valor de <em>una</em> posición; consistencia define el orden en que se ven las operaciones entre posiciones distintas. La <strong>consistencia secuencial</strong> es la más intuitiva y la más restrictiva. En la práctica los procesadores aplican modelos relajados (TSO en x86, más débiles en ARM) que permiten reordenar y exigen <em>barreras de memoria</em> o instrucciones de sincronización para restablecer el orden. De aquí salen los errores intermitentes que no se reproducen: el programa es incorrecto solo bajo un modelo relajado.</p>\n<blockquote><p>Sobre rendimiento y escalabilidad, la <strong>ley de Amdahl</strong> (tamaño fijo) y la <strong>ley de Gustafson</strong> (tamaño creciente) dan respuestas distintas y ambas son válidas. Además, el modelo de <strong>memoria no uniforme</strong> (NUMA) explica por qué en máquinas multiprocesador el coste de acceso depende de qué zócalo tiene el dato: la afinidad de memoria deja de ser un detalle.</p></blockquote>\n\n<h4>Aceleradores: cuándo usar cada uno</h4>\n<table>\n  <tr><th>Tecnología</th><th>Fortaleza</th><th>Coste real</th></tr>\n  <tr><td>GPU</td><td>Miles de hilos, enorme ancho de banda, ideal en SIMD denso</td><td>Diseño de kernels, jerarquía de memoria explícita, transferencia CPU↔GPU</td></tr>\n  <tr><td>FPGA</td><td>Reconfigurable, latencia determinista, consumo bajo por operación</td><td>Programar en HDL o HLS; ciclo de desarrollo largo</td></tr>\n  <tr><td>ASIC</td><td>Máxima eficiencia energética y volumen</td><td>Coste de máscara altísimo; sin flexibilidad</td></tr>\n  <tr><td>DSP</td><td>Optimizado para filtrado y señales en tiempo real</td><td>Poco general</td></tr>\n</table>\n<p>Antes de mover trabajo a un acelerador hay que aplicar Roofline: si el cuello de botella es el <strong>ancho de banda</strong>, la GPU puede ayudar; si el problema es de secuencia y dependencias, ninguna cantidad de hilos lo arregla. Y siempre hay que contar el coste de transferencia: hay cargas donde copiar los datos cuesta más que el cálculo ahorrado.</p>\n",
      "quiz": [
        {
          "q": "Dos hilos escriben variables distintas que caen en la misma línea de caché y el rendimiento cae en picado. ¿Qué fenómeno es?",
          "options": [
            "Coherencia rota",
            "False sharing",
            "Un fallo de capacidad",
            "Un problema de predicción de salto"
          ],
          "answer": 1,
          "explain": "No hay dato compartido, pero sí línea compartida: cada escritura invalida la copia del otro núcleo. Se corrige alineando cada variable a su propia línea."
        },
        {
          "q": "En MESI, un núcleo quiere escribir en una línea que está en estado S en otros dos núcleos. ¿Qué ocurre?",
          "options": [
            "Escribe sin más y los demás se actualizan",
            "Envía una invalidación; las demás pasan a I y él pasa a M",
            "Se degrada a E sin invalidar",
            "Se fuerza una escritura a disco"
          ],
          "answer": 1,
          "explain": "Para escribir necesita propiedad exclusiva: invalida las otras copias (paso a I) y queda en M. Escribir en S rompería la coherencia."
        },
        {
          "q": "¿Cuál es la diferencia entre coherencia y consistencia de memoria?",
          "options": [
            "Son sinónimos",
            "La coherencia garantiza el valor de una posición; la consistencia define el orden observable entre posiciones distintas",
            "La coherencia solo aplica a GPU",
            "La consistencia solo aplica a discos"
          ],
          "answer": 1,
          "explain": "Un sistema puede ser coherente y no secuencialmente consistente: cada línea es correcta, pero el orden en que se ven las escrituras puede reordenarse."
        },
        {
          "q": "Un bucle con dependencias entre iteraciones consecutivas (a[i] depende de a[i-1]) se quiere portar a GPU. ¿Qué esperar?",
          "options": [
            "Aceleración casi lineal",
            "Ninguna aceleración útil: no hay paralelismo de datos explotable sin reformular el algoritmo",
            "Aceleración pero con resultados incorrectos",
            "Depende solo del ancho de banda"
          ],
          "answer": 1,
          "explain": "La cadena de dependencias serializa el cálculo. Hay que reformular (segmentación, barrido paralelo, cambio de algoritmo) antes de pensar en la GPU."
        },
        {
          "q": "¿Por qué los protocolos de directorio escalan mejor que el snooping?",
          "options": [
            "Porque usan menos energía",
            "Porque no difunden cada petición a todas las cachés, sino solo a las que tienen el bloque",
            "Porque eliminan la necesidad de coherencia",
            "Porque funcionan sin memoria principal"
          ],
          "answer": 1,
          "explain": "El snooping depende de broadcast en un bus común, que se satura al crecer. El directorio consulta solo a los interesados, así que escala a más núcleos."
        }
      ]
    },
    "arq-m5": {
      "id": "arq-m5",
      "title": "Memoria virtual, paginación y traducción de direcciones",
      "level": "base",
      "hours": 5,
      "disciplineOrigin": "arquitecturas",
      "disciplineOriginName": "Arquitecturas avanzadas de procesamiento de información",
      "disciplineOriginColor": "#4d9fff",
      "objectives": [
        "Explicar qué problema resuelve la memoria virtual más allá de 'tener más memoria'.",
        "Calcular el tamaño de una tabla de páginas y el coste de una traducción con y sin TLB.",
        "Distinguir fallo de página, falta de página por protección y acierto de TLB."
      ],
      "keyPoints": [
        "La memoria virtual da aislamiento, reubicación, compartición y gestión; no es solo 'más memoria'.",
        "Una tabla plana con 48 bits y páginas de 4 KiB ocuparía cientos de GiB: de ahí las tablas multinivel.",
        "EAT = acierto de TLB + (1 − tasa de acierto) × penalización.",
        "Alcance del TLB = entradas × tamaño de página; por eso existen las páginas grandes.",
        "El identificador de espacio de direcciones evita vaciar el TLB en cada cambio de proceso.",
        "Un fallo de protección no es un fallo de página por ausencia: es un error del programa.",
        "Hiperpaginación: conjunto de trabajo mayor que la memoria; se detecta por CPU baja y disco saturado.",
        "Copy-on-write y asignación perezosa son consecuencias directas del mecanismo."
      ],
      "traps": [
        "Describir la memoria virtual solo como 'usar disco como memoria'.",
        "Confundir página (unidad virtual) con marco (unidad física).",
        "Calcular el tamaño de la tabla con el número de páginas físicas en lugar de virtuales.",
        "Suponer que el TLB se implementa con LRU exacto, o que un fallo de TLB implica un acceso a disco (puede resolverse con la tabla de páginas en memoria).",
        "Creer que un error de segmentación siempre significa acceso fuera de rango de la memoria asignada: puede ser un permiso mal puesto.",
        "Olvidar el último acceso a memoria del propio dato al calcular el coste de una traducción."
      ],
      "resources": [
        {
          "type": "libro",
          "title": "Computer Architecture: A Quantitative Approach",
          "author": "Hennessy & Patterson",
          "note": "Apéndice de memoria virtual: tablas multinivel, TLB y coste de la traducción.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Operating Systems: Three Easy Pieces",
          "author": "Arpaci-Dusseau",
          "note": "Gratuito. Los capítulos de memoria virtual y de reemplazo de páginas son la mejor explicación introductoria que existe.",
          "url": "https://pages.cs.wisc.edu/~remzi/OSTEP/"
        },
        {
          "type": "libro",
          "title": "Computer Systems: A Programmer's Perspective",
          "author": "Bryant & O'Hallaron",
          "note": "El capítulo 9 conecta la memoria virtual con cómo el programador la percibe (asignación dinámica, mmap, fuga de memoria).",
          "url": ""
        },
        {
          "type": "paper",
          "title": "The UNIX Time-Sharing System",
          "author": "Ritchie & Thompson (1974)",
          "note": "Origen histórico de la memoria virtual en sistemas operativos de tiempo compartido.",
          "url": ""
        }
      ],
      "lesson": "\n<h4>Qué resuelve la memoria virtual</h4>\n<p>La memoria virtual no existe para \"tener más memoria de la que hay\". Resuelve cuatro problemas a la vez, y en el examen suele preguntarse precisamente eso:</p>\n<ul>\n  <li><strong>Aislamiento y protección:</strong> cada proceso tiene su propio espacio de direcciones. Un proceso no puede escribir en la memoria de otro aunque quisiera, porque sus direcciones virtuales se traducen a marcos físicos distintos.</li>\n  <li><strong>Reubicación:</strong> el programa se compila con direcciones virtuales y se carga donde haya sitio, sin recompilar.</li>\n  <li><strong>Compartición:</strong> dos procesos pueden mapear la misma página física (bibliotecas compartidas, memoria compartida) con permisos distintos.</li>\n  <li><strong>Gestión del espacio:</strong> la memoria no usada puede ir a disco o a memoria de respaldo; el sistema puede sobreasignar memoria.</li>\n</ul>\n<p>De ahí sale la idea de <strong>asignación perezosa</strong>: una página no se asigna físicamente hasta que se toca. Y el <strong>copy-on-write</strong>, que hace que tras una bifurcación de proceso ambos compartan páginas hasta que uno escribe, momento en el que se copia solo esa página.</p>\n\n<h4>Paginación y tablas multinivel</h4>\n<p>El espacio de direcciones se divide en páginas de tamaño fijo (típicamente 4 KiB); la memoria física, en marcos del mismo tamaño. La <strong>tabla de páginas</strong> mapea número de página virtual a número de marco físico más los bits de permiso.</p>\n<p>El problema de una tabla plana es su tamaño. Con direcciones de 48 bits y páginas de 4 KiB:</p>\n<pre><code>bits de desplazamiento = log2(4096) = 12\nbits de numero de pagina virtual = 48 - 12 = 36\nentradas = 2^36\ntamano de la tabla plana = 2^36 x 8 bytes = 512 GiB   (inviable por proceso)\n\nSolucion: tabla multinivel. Con 4 niveles de 9 bits:\n  2^9 = 512 entradas por tabla, y solo se asignan las tablas que se usan.\nCada nivel cubre 9 bits de la direccion virtual.</code></pre>\n<p>La ventaja no es solo el tamaño: las tablas intermedias pueden faltar y entonces toda una región del espacio de direcciones está sin asignar. La desventaja es que un fallo de TLB en el peor caso exige hasta <strong>tantos accesos a memoria como niveles</strong> más uno para el dato. De ahí la importancia del TLB.</p>\n\n<h4>TLB: la caché de traducciones</h4>\n<p>El <strong>TLB</strong> (búfer de traducción anticipada) es una caché asociativa que guarda traducciones recientes. Sin él, cada acceso a memoria costaría varios accesos extra.</p>\n<pre><code>Tiempo efectivo de acceso con TLB:\n  EAT = t_acierto_TLB + (1 - tasa_acierto) x penalizacion_de_fallo_TLB\n\nEjemplo: acierto de TLB 99%, 1 ciclo, y fallo que cuesta 20 ciclos:\n  EAT = 1 + 0.01 x 20 = 1.2 ciclos</code></pre>\n<p>El <strong>alcance del TLB</strong> (cuánta memoria cubre) es entradas × tamaño de página. Por eso existen las <strong>páginas grandes</strong> (2 MiB o 1 GiB): con las mismas entradas se cubre mucha más memoria y bajan los fallos de TLB. El coste es fragmentación interna y menos flexibilidad al gestionar memoria.</p>\n<p>Un detalle importante al cambiar de proceso: si el TLB no distingue procesos, hay que vaciarlo, lo que provoca una ráfaga de fallos. Por eso los procesadores modernos etiquetan las entradas con un <strong>identificador de espacio de direcciones</strong> y evitan el vaciado completo.</p>\n\n<h4>Fallos de página y reemplazo</h4>\n<p>Cuando la página no está en memoria, se produce un <strong>fallo de página</strong>, que es carísimo (acceso a disco o a memoria de respaldo, del orden de cientos de miles de ciclos). El manejador distingue varios casos:</p>\n<ul>\n  <li><strong>Página válida pero no presente:</strong> hay que traerla del respaldo.</li>\n  <li><strong>Violación de protección:</strong> la página está pero sin permiso de escritura o de lectura. Es un error del programa, no una operación de entrada y salida.</li>\n  <li><strong>Dirección no mapeada:</strong> fallo de segmentación; el proceso termina.</li>\n</ul>\n<p>Como el coste de un fallo es enorme, la política de reemplazo importa mucho. <strong>LRU</strong> es el criterio ideal y es caro de implementar exactamente, así que en la práctica se usan aproximaciones: el algoritmo del <strong>reloj</strong> (una segunda oportunidad con un bit de referencia) o variantes con dos bits. En sistemas reales compiten además el <strong>historial de fallos</strong> y el modelo de conjunto de trabajo.</p>\n<div class=\"callout warn\"><div class=\"ct\">Hiperpaginación (thrashing)</div><p>Si el <strong>conjunto de trabajo</strong> activo de los procesos no cabe en memoria, el sistema pasa más tiempo intercambiando páginas que ejecutando. La señal es devastadoramente clara: uso de CPU bajo y actividad de disco altísima. La solución no es añadir más procesos, es reducir el grado de multiprogramación o aumentar la memoria; añadir procesos empeora el problema.</p></div>\n\n<h4>Segmentación, permisos y protección</h4>\n<p>La segmentación divide el espacio por unidades lógicas (código, datos, pila) y permite permisos por segmento. Los sistemas modernos usan una <strong>paginación segmentada</strong>: segmentos lógicos que contienen páginas. La ventaja práctica es que los permisos (lectura, escritura, ejecución) van por página, lo que habilita defensas como la <strong>no ejecución de la pila</strong> y la aleatorización del espacio de direcciones. Ambas son mitigaciones estándar y su coste es prácticamente nulo, lo que las hace mucho más atractivas que las defensas que dependen de la microarquitectura.</p>\n",
      "quiz": [
        {
          "q": "Con direcciones virtuales de 48 bits y páginas de 4 KiB, ¿cuántos bits identifican el número de página virtual?",
          "options": [
            "12",
            "36",
            "48",
            "24"
          ],
          "answer": 1,
          "explain": "48 − log₂(4096) = 48 − 12 = 36 bits de número de página virtual."
        },
        {
          "q": "El acierto del TLB es del 98%, el acierto cuesta 1 ciclo y el fallo 30 ciclos. ¿Cuál es el tiempo efectivo de acceso?",
          "options": [
            "1.6 ciclos",
            "2.0 ciclos",
            "3.0 ciclos",
            "30 ciclos"
          ],
          "answer": 0,
          "explain": "EAT = 1 + 0.02 × 30 = 1 + 0.6 = 1.6 ciclos."
        },
        {
          "q": "¿Cuál es la ventaja principal de las páginas grandes (por ejemplo 2 MiB frente a 4 KiB)?",
          "options": [
            "Ocupan menos espacio en disco",
            "Aumentan el alcance del TLB, reduciendo fallos de traducción",
            "Simplifican el sistema de ficheros",
            "Eliminan la fragmentación interna"
          ],
          "answer": 1,
          "explain": "Alcance = entradas × tamaño de página. Con las mismas entradas se cubre mucha más memoria. El coste es más fragmentación interna."
        },
        {
          "q": "Un proceso accede a una dirección válida pero la página no tiene permiso de escritura y el programa intenta escribir. ¿Qué ocurre?",
          "options": [
            "Un fallo de página que trae la página del respaldo",
            "Una violación de protección: es un error del programa, no una operación de entrada y salida",
            "Un acierto de TLB",
            "Hiperpaginación"
          ],
          "answer": 1,
          "explain": "El manejador distingue ausencia de página de violación de permisos. Solo la primera implica traer datos del respaldo."
        },
        {
          "q": "El sistema muestra uso de CPU bajo y actividad de disco altísima, con muchos procesos activos. ¿Cuál es el diagnóstico y el remedio?",
          "options": [
            "Falta de CPU; añadir procesadores",
            "Hiperpaginación; reducir el grado de multiprogramación o ampliar memoria",
            "Fallo de disco; reemplazarlo",
            "TLB demasiado grande; reducirlo"
          ],
          "answer": 1,
          "explain": "El conjunto de trabajo no cabe: el sistema se pasa la vida intercambiando páginas. Añadir procesos empeora la situación."
        },
        {
          "q": "¿Para qué sirve el identificador de espacio de direcciones (ASID) en el TLB?",
          "options": [
            "Para cifrar las direcciones",
            "Para distinguir entradas de distintos procesos y evitar vaciar el TLB en cada cambio de contexto",
            "Para aumentar el tamaño de página",
            "Para permitir la paginación en disco"
          ],
          "answer": 1,
          "explain": "Sin él habría que invalidar todo el TLB al cambiar de proceso, causando una ráfaga de fallos justo después de cada cambio de contexto."
        }
      ]
    },
    "arq-m6": {
      "id": "arq-m6",
      "title": "Almacenamiento, entrada/salida y tolerancia a fallos",
      "level": "intermedio",
      "hours": 5,
      "disciplineOrigin": "arquitecturas",
      "disciplineOriginName": "Arquitecturas avanzadas de procesamiento de información",
      "disciplineOriginColor": "#4d9fff",
      "objectives": [
        "Descomponer la latencia de un disco y compararla con la de un SSD.",
        "Calcular capacidad útil, tolerancia y penalización de escritura de cada nivel de RAID.",
        "Explicar el papel de DMA, las interrupciones y las colas de E/S en el rendimiento."
      ],
      "keyPoints": [
        "En un HDD domina el tiempo mecánico (búsqueda y rotación), no la transferencia.",
        "Secuencial frente a aleatorio es la distinción que domina el rendimiento en disco.",
        "NAND: se escribe por páginas y se borra por bloques; no se sobrescribe en el lugar.",
        "Amplificación de escritura y nivelación de desgaste son los dos conceptos clave del SSD.",
        "Capacidad útil: RAID 0 = nS, RAID 5 = (n−1)S, RAID 6 = (n−2)S, RAID 10 = (n/2)S.",
        "La reconstrucción es una ventana de vulnerabilidad; por eso RAID 6 en discos grandes.",
        "RAID protege del fallo de disco, no del borrado ni de la corrupción: no es copia de seguridad.",
        "DMA mueve datos sin la CPU; la CPU solo gestiona el final del bloque.",
        "Ley de Little: peticiones en vuelo = llegada × latencia; sin suficiente concurrencia no se satura el ancho de banda."
      ],
      "traps": [
        "Calcular el tiempo de un disco ignorando búsqueda y latencia rotacional.",
        "Decir que un SSD sobrescribe páginas en el mismo sitio.",
        "Confundir la penalización de escritura de RAID 5 (4) con la de RAID 1 (2).",
        "Suponer que RAID sustituye a las copias de seguridad.",
        "Calcular RAID 5 con capacidad n×S en lugar de (n−1)×S.",
        "Creer que la latencia individual mejora al aumentar la concurrencia: empeora, y lo que mejora es el rendimiento agregado."
      ],
      "resources": [
        {
          "type": "libro",
          "title": "Computer Organization and Design",
          "author": "Patterson & Hennessy",
          "note": "Capítulos de almacenamiento y E/S: discos, RAID, DMA y buses.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Operating Systems: Three Easy Pieces",
          "author": "Arpaci-Dusseau",
          "note": "Gratuito. La sección de E/S y de discos explica el ascensor, las colas y el rendimiento agregado.",
          "url": "https://pages.cs.wisc.edu/~remzi/OSTEP/"
        },
        {
          "type": "paper",
          "title": "A Case for Redundant Arrays of Inexpensive Disks (RAID)",
          "author": "Patterson, Gibson & Katz (1988)",
          "note": "El artículo original de RAID. Define los niveles con precisión y explica las penalizaciones.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Systems Performance",
          "author": "Brendan Gregg",
          "note": "Método práctico para medir latencia y ancho de banda de E/S y detectar el cuello de botella real.",
          "url": ""
        }
      ],
      "lesson": "\n<h4>Latencia de un disco magnético</h4>\n<p>El tiempo de servicio de un disco duro se descompone en tres partes, y conviene saber cuál domina:</p>\n<pre><code>tiempo = busqueda + latencia_rotacional + transferencia\n\nLatencia rotacional (media) = 1 / (2 x rpm/60)\n   A 7200 rpm: 60/7200 = 8.33 ms por vuelta; media vuelta = 4.17 ms\n\nBusqueda tipica: 4 a 10 ms\nTransferencia de 8 KiB a 150 MB/s: 0.05 ms  (despreciable)\n\nConclusion: en un HDD lo que domina es el movimiento mecanico,\nno la cantidad de datos. Por eso importa mas el patron de acceso que el tamano.</code></pre>\n<p>La consecuencia operativa es que los accesos <strong>secuenciales</strong> a un HDD son órdenes de magnitud más rápidos que los aleatorios, porque evitan la búsqueda y la espera rotacional. Todo el diseño de sistemas de ficheros y de planificadores de disco gira en torno a convertir acceso aleatorio en secuencial: agrupar peticiones, reordenarlas por cercanía (algoritmo del ascensor) y usar cachés de escritura.</p>\n\n<h4>SSD y por qué no son solo 'discos rápidos'</h4>\n<p>Un SSD no tiene partes móviles: su latencia es de decenas de microsegundos y es mucho menos sensible al acceso aleatorio. Pero introduce sus propios problemas, que son material de examen:</p>\n<ul>\n  <li><strong>Borrado por bloques:</strong> la memoria NAND se escribe por páginas (por ejemplo 4 KiB) y se borra por bloques (por ejemplo 256 páginas). Modificar una página exige <em>leer, modificar y escribir en otro sitio</em>: no se puede sobrescribir en el lugar.</li>\n  <li><strong>Amplificación de escritura:</strong> la relación entre bytes realmente escritos en la NAND y bytes solicitados. Cuando es alta, el rendimiento y la vida útil del dispositivo se degradan. El TRIM informa al SSD de páginas liberadas para reducirla.</li>\n  <li><strong>Nivelación de desgaste (wear leveling):</strong> distribución de escrituras entre celdas para que ninguna se agote antes; la capa de traducción flash mapea direcciones lógicas a físicas y la mantiene en tablas propias.</li>\n  <li><strong>Sobrecarga de reserva:</strong> parte de la capacidad no es visible, lo que mejora la amplificación de escritura pero reduce la capacidad útil.</li>\n</ul>\n<p>De aquí sale un criterio de diseño muy práctico: <strong>en un SSD conviene escribir de forma secuencial y en bloques alineados</strong>, y evitar muchas escrituras pequeñas dispersas, porque cada una puede provocar un ciclo de borrado.</p>\n\n<h4>RAID: qué da y qué cuesta cada nivel</h4>\n<table>\n  <tr><th>Nivel</th><th>Capacidad útil (n discos)</th><th>Tolera fallo de</th><th>Penalización de escritura</th></tr>\n  <tr><td>RAID 0 (franjas)</td><td>n × S</td><td>Ninguno: uno falla y se pierde todo</td><td>1 (solo rendimiento)</td></tr>\n  <tr><td>RAID 1 (espejo)</td><td>(n/2) × S</td><td>n/2 discos, uno por pareja</td><td>2 (escribir en ambos)</td></tr>\n  <tr><td>RAID 5 (paridad distribuida)</td><td>(n−1) × S</td><td>1 disco</td><td>4 (leer, calcular paridad, escribir datos y paridad)</td></tr>\n  <tr><td>RAID 6 (doble paridad)</td><td>(n−2) × S</td><td>2 discos</td><td>6</td></tr>\n  <tr><td>RAID 10 (espejo + franjas)</td><td>(n/2) × S</td><td>Hasta n/2, no dos del mismo espejo</td><td>2</td></tr>\n</table>\n<p>La métrica que decide en la práctica es el <strong>MTTDL</strong> (tiempo medio hasta la pérdida de datos), no la tolerancia por sí sola. Hay dos detalles que se preguntan mucho:</p>\n<ul>\n  <li><strong>La reconstrucción es una ventana de vulnerabilidad.</strong> Con RAID 5 y discos grandes, reconstruir un disco nuevo puede tardar horas o días, y durante ese tiempo un segundo fallo lo pierde todo. De ahí que RAID 6 se haya vuelto el estándar en discos de gran capacidad.</li>\n  <li><strong>RAID no es copia de seguridad.</strong> Protege contra el fallo de un disco; no protege contra borrado accidental, corrupción lógica, cifrado malicioso ni desastre físico.</li>\n</ul>\n\n<h4>Entrada/salida: quién mueve los datos</h4>\n<p>Tres mecanismos que hay que distinguir:</p>\n<ul>\n  <li><strong>E/S programada (sondeo):</strong> la CPU pregunta en bucle si el dispositivo terminó. Simple y desperdicia ciclos.</li>\n  <li><strong>E/S por interrupciones:</strong> el dispositivo avisa cuando termina. Mejor, pero una interrupción por cada byte o palabra satura la CPU; se resuelve con interrupciones por bloque.</li>\n  <li><strong>DMA (acceso directo a memoria):</strong> el controlador mueve los datos entre dispositivo y memoria sin intervención de la CPU, que solo recibe una interrupción al finalizar un bloque. Es el mecanismo estándar; libera al procesador para otro trabajo y es lo que permite que un disco rápido sature memoria sin saturar la CPU.</li>\n</ul>\n<p>Sobre el rendimiento agregado, la <strong>ley de Little</strong> se aplica igual que en cualquier cola: en régimen estable, <code>peticiones en vuelo = tasa de llegada × latencia</code>. Para saturar un dispositivo de latencia L y ancho de banda B hace falta mantener suficientes peticiones en vuelo; de ahí las <strong>colas profundas</strong> de los dispositivos NVMe. Si la cola está poco profunda, el sistema no alcanza el ancho de banda aunque el dispositivo lo soporte. Es el mismo razonamiento que explica por qué un solo hilo con E/S bloqueante no satura un SSD moderno: no hay suficientes peticiones simultáneas.</p>\n<div class=\"callout\"><div class=\"ct\">Latencia frente a ancho de banda</div><p>Son dos cosas distintas y se optimizan distinto. El <strong>ancho de banda</strong> se satura con paralelismo (muchas peticiones en vuelo). La <strong>latencia</strong> de una petición individual no mejora con más paralelismo: empeora, porque se compite por el recurso. Un benchmark que mide latencia con carga concurrente debe declarar la concurrencia, o no significa nada.</p></div>\n",
      "quiz": [
        {
          "q": "Un disco gira a 7200 rpm. ¿Cuál es su latencia rotacional media?",
          "options": [
            "8.33 ms",
            "4.17 ms",
            "2.08 ms",
            "1.39 ms"
          ],
          "answer": 1,
          "explain": "Una vuelta tarda 60/7200 = 8.33 ms. La media es media vuelta: 4.17 ms."
        },
        {
          "q": "¿Por qué un SSD no puede sobrescribir una página en el mismo lugar?",
          "options": [
            "Porque no tiene caché",
            "Porque la NAND se borra por bloques mayores que la página: hay que copiar a otro bloque y marcar la vieja como inválida",
            "Porque el bus es más lento",
            "Porque el sistema de ficheros lo prohíbe"
          ],
          "answer": 1,
          "explain": "Esa asimetría entre tamaño de página de escritura y de bloque de borrado es el origen de la amplificación de escritura y del TRIM."
        },
        {
          "q": "Se tienen 6 discos de 4 TB en RAID 5. ¿Cuál es la capacidad útil?",
          "options": [
            "24 TB",
            "20 TB",
            "12 TB",
            "16 TB"
          ],
          "answer": 1,
          "explain": "(n−1) × S = 5 × 4 TB = 20 TB. Un disco equivalente se dedica a paridad distribuida."
        },
        {
          "q": "¿Por qué RAID 5 es arriesgado con discos de gran capacidad?",
          "options": [
            "Porque es más lento",
            "Porque la reconstrucción dura horas o días, y un segundo fallo en esa ventana provoca pérdida total",
            "Porque la paridad ocupa demasiado",
            "Porque no admite más de 4 discos"
          ],
          "answer": 1,
          "explain": "La probabilidad de un segundo fallo durante una reconstrucción larga no es despreciable, y por eso RAID 6 se ha vuelto estándar."
        },
        {
          "q": "¿Cuál es la ventaja principal de DMA frente a la E/S por interrupciones por palabra?",
          "options": [
            "Usa menos memoria",
            "El controlador mueve el bloque completo sin intervención de la CPU, que solo atiende una interrupción al final",
            "Permite prescindir de la memoria principal",
            "Aumenta la velocidad del disco"
          ],
          "answer": 1,
          "explain": "Sin DMA habría una interrupción por cada unidad transferida, y la CPU se dedicaría solo a atender al dispositivo."
        },
        {
          "q": "Un solo hilo hace lecturas bloqueantes de 4 KiB en un SSD NVMe y no alcanza ni de lejos el ancho de banda del dispositivo. ¿Por qué?",
          "options": [
            "Porque el SSD está defectuoso",
            "Porque la ley de Little exige suficientes peticiones en vuelo: la latencia de una petición no se solapa con las demás",
            "Porque el sistema de ficheros lo impide",
            "Porque falta memoria"
          ],
          "answer": 1,
          "explain": "El ancho de banda se satura con paralelismo. Un hilo bloqueante tiene una petición en vuelo cada vez, así que el rendimiento está acotado por 1/latencia."
        }
      ]
    },
    "arq-m7": {
      "id": "arq-m7",
      "title": "Sincronización en hardware, NUMA y escalabilidad de la coherencia",
      "level": "avanzado",
      "hours": 6,
      "disciplineOrigin": "arquitecturas",
      "disciplineOriginName": "Arquitecturas avanzadas de procesamiento de información",
      "disciplineOriginColor": "#4d9fff",
      "objectives": [
        "Distinguir operaciones atómicas, cerrojos y primitivas sin bloqueo, con sus riesgos.",
        "Explicar el problema ABA y por qué la memoria transaccional no lo resolvió todo.",
        "Razonar sobre el coste del acceso remoto en NUMA y sobre los límites de escalabilidad."
      ],
      "keyPoints": [
        "CAS es la primitiva central sin bloqueo: leer, calcular y reintentar si el valor cambió.",
        "LL/SC evita el problema ABA por construcción.",
        "Con mucha contención, añadir hilos puede reducir el rendimiento.",
        "Las barreras de memoria existen porque el hardware reordena; las atómicas con semántica de adquisición y liberación las incorporan.",
        "ABA: el valor vuelve al original y el CAS tiene éxito sobre un estado distinto.",
        "La memoria transaccional falla con contención real y no admite efectos irreversibles.",
        "NUMA: first-touch decide dónde vive la página; la afinidad de hilo preserva la localidad.",
        "Ley de escalabilidad universal: la coherencia hace que el rendimiento pueda decrecer al añadir procesadores."
      ],
      "traps": [
        "Creer que añadir hilos siempre mejora el rendimiento.",
        "Usar CAS sobre punteros sin pensar en ABA.",
        "Suponer que las escrituras se observan en el orden del programa sin barreras.",
        "Introducir entrada y salida dentro de una transacción de memoria transaccional.",
        "Ignorar la afinidad de memoria en NUMA y medir un escalado que es en realidad un artefacto de colocación.",
        "Confundir contención (espera por un recurso) con coherencia (coste de mantener vistas consistentes)."
      ],
      "resources": [
        {
          "type": "libro",
          "title": "Computer Architecture: A Quantitative Approach",
          "author": "Hennessy & Patterson",
          "note": "Capítulo de multiprocesadores y el apéndice de sincronización y NUMA.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "A Primer on Memory Consistency and Cache Coherence",
          "author": "Sorin, Hill & Wood",
          "note": "Para entender por qué la coherencia no escala y cómo lo resuelven los directorios.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "The Art of Multiprocessor Programming",
          "author": "Herlihy & Shavit",
          "note": "El texto de referencia de sincronización, estructuras sin bloqueo y jerarquía de progreso.",
          "url": ""
        },
        {
          "type": "paper",
          "title": "Transactional Memory: Architectural Support for Lock-Free Data Structures",
          "author": "Herlihy & Moss (1993)",
          "note": "El artículo que propuso la memoria transaccional y sus promesas.",
          "url": ""
        },
        {
          "type": "paper",
          "title": "Guerrilla Capacity Planning",
          "author": "Neil Gunther",
          "note": "Origen de la ley de escalabilidad universal y del término de coherencia.",
          "url": ""
        }
      ],
      "lesson": "\n<h4>Primitivas atómicas</h4>\n<p>Toda sincronización se construye sobre un puñado de operaciones que el hardware garantiza indivisibles:</p>\n<ul>\n  <li><strong>Test-and-set:</strong> escribe 1 y devuelve el valor anterior. Base del cerrojo de giro.</li>\n  <li><strong>Swap atómico:</strong> intercambia registro y memoria en una operación.</li>\n  <li><strong>Compare-and-swap (CAS):</strong> compara con un valor esperado y escribe solo si coincide. Es la primitiva central de la programación sin bloqueo, porque permite un ciclo <em>leer, calcular, intentar</em> reintentando si alguien cambió el valor.</li>\n  <li><strong>Load-linked / store-conditional (LL/SC):</strong> carga marcando la dirección y almacena solo si nada la modificó. Evita el problema ABA por construcción, y por eso algunas arquitecturas lo prefieren.</li>\n  <li><strong>Fetch-and-add:</strong> suma y devuelve el valor previo; ideal para contadores.</li>\n</ul>\n<p>Detalle de rendimiento que se pregunta: un CAS fallido en un sistema con mucha contención provoca tráfico de coherencia y reintentos. Con miles de hilos compitiendo por la misma variable, el rendimiento puede <em>empeorar</em> al añadir hilos. La solución es reducir la contención (contadores por núcleo con agregación posterior, estructuras por franjas) en lugar de añadir hardware.</p>\n\n<h4>Cerrojos de giro, mutex y barreras de memoria</h4>\n<p>Un <strong>cerrojo de giro</strong> hace espera activa: útil cuando la espera es muy corta y el hilo no debe perder su turno, desperdicio si la espera es larga. Un <strong>mutex</strong> bloquea al sistema operativo para ceder el procesador. La elección depende de la duración esperada de la sección crítica, y los cerrojos híbridos (girar un rato y luego bloquear) son lo habitual.</p>\n<p>El punto que más errores causa es el orden de memoria. Los procesadores reordenan operaciones por rendimiento, así que un hilo puede ver dos escrituras en orden distinto al que el programa escribió. Las <strong>barreras de memoria</strong> (vallas) restablecen el orden necesario. Sin ellas, un patrón clásico de \"publicar un dato y luego marcar una bandera\" puede hacer que otro hilo vea la bandera activada y el dato aún sin escribir. Las primitivas atómicas con semántica de adquisición y liberación proporcionan la barrera necesaria de forma implícita, y por eso se prefieren a las escrituras normales.</p>\n\n<h4>El problema ABA</h4>\n<p>En un ciclo de CAS, entre la lectura y el intento de escritura el valor puede cambiar <strong>y volver al original</strong>. El CAS tiene éxito, pero el estado no es el que se leyó: la estructura puede haber sido desenlazada y realojada mientras tanto. En un algoritmo con memoria dinámica, esto corrompe la estructura.</p>\n<p>Soluciones: contador de versión junto al puntero (CAS de doble ancho), etiquetas que nunca se repiten, o recolección de basura que impida reutilizar la dirección. Este es el motivo por el que los algoritmos sin bloqueo con punteros son tan delicados, y por el que en la práctica se prefieren estructuras sin bloqueo sencillas (colas con contadores, pilas con etiqueta) y cerrojos para lo demás.</p>\n\n<h4>Memoria transaccional</h4>\n<p>La idea es atractiva: marcar un bloque de código como <em>transacción</em> y dejar que el hardware lo ejecute especulativamente, confirmando si no hubo conflictos y reintentando si los hubo. En teoría simplifica la programación concurrente. En la práctica sus limitaciones son las que se preguntan:</p>\n<ul>\n  <li><strong>Conflictos:</strong> con contención real el número de abortos crece y las transacciones no progresan.</li>\n  <li><strong>Efectos irreversibles:</strong> una transacción no puede hacer entrada y salida (no se puede deshacer un envío). Hay que sacar esos efectos fuera o usar mecanismos de reserva.</li>\n  <li><strong>Tamaño y anidamiento limitados</strong> por los recursos del hardware.</li>\n</ul>\n<p>Resultado histórico: la memoria transaccional en hardware se usa sobre todo internamente para acelerar cerrojos convencionales, no como modelo de programación general. Es una buena lección de ingeniería: una abstracción elegante no basta si el rendimiento bajo contención no acompaña.</p>\n\n<h4>NUMA: cuando la memoria deja de ser uniforme</h4>\n<p>En un multiprocesador moderno cada zócalo tiene su controlador y su memoria. Acceder a memoria del otro zócalo cuesta bastante más que acceder a la local. Consecuencias prácticas:</p>\n<ul>\n  <li><strong>Afinidad de memoria (first-touch):</strong> una página física se ubica en el nodo del hilo que la toca primero. Un hilo del nodo A que inicializa un arreglo que luego usará el nodo B lo deja mal colocado. De ahí la práctica de inicializar los datos con los hilos que los van a usar.</li>\n  <li><strong>Afinidad de hilo:</strong> fijar cada hilo a un núcleo evita migraciones que destruyen la localidad. En arquitecturas con SMT hay que decidir además si colocar dos hilos en el mismo núcleo físico o en núcleos distintos.</li>\n  <li><strong>Diagnóstico:</strong> un programa multihilo que escala mal puede estar sufriendo por accesos remotos. La medida relevante es la proporción de accesos locales frente a remotos.</li>\n</ul>\n\n<h4>Límites de escalabilidad</h4>\n<p>Junto a Amdahl (tamaño fijo) y Gustafson (tamaño creciente), hay un límite que aparece siempre al medir sistemas reales: la <strong>ley de escalabilidad universal</strong> de Gunther, que añade a la contención un término de <em>coherencia</em> (el coste de mantener los datos consistentes entre agentes). Su predicción característica es contraintuitiva y se pregunta: <strong>a partir de cierto número de procesadores el rendimiento no solo se estanca, decrece</strong>. La causa es que el coste de coherencia crece con el cuadrado del paralelismo, y llega un punto en que domina.</p>\n<p>Esto explica por qué la coherencia de caché no puede escalar indefinidamente con el espionaje en bus: el tráfico de broadcast crece con el número de participantes. Los directorios, y sobre todo las jerarquías de coherencia (grupos que se coordinan internamente y entre grupos por mensajes), son la respuesta arquitectónica. Y explica también por qué el software debe diseñarse para <strong>minimizar el estado compartido mutable</strong>: no es una preferencia estética, es el único camino que queda cuando el hardware deja de poder esconder el coste.</p>\n",
      "quiz": [
        {
          "q": "¿Qué hace una operación compare-and-swap?",
          "options": [
            "Intercambia dos variables siempre",
            "Escribe un valor nuevo solo si el valor actual coincide con el esperado",
            "Suma un valor a memoria",
            "Bloquea un cerrojo"
          ],
          "answer": 1,
          "explain": "Esa condición es lo que permite construir bucles de reintento sin bloqueo de forma segura."
        },
        {
          "q": "Con miles de hilos incrementando el mismo contador mediante CAS, el rendimiento empeora al añadir hilos. ¿Cuál es la causa?",
          "options": [
            "Falta de memoria",
            "Contención: los CAS fallidos generan tráfico de coherencia y reintentos sobre la misma línea",
            "El compilador optimiza mal",
            "El sistema operativo lo limita"
          ],
          "answer": 1,
          "explain": "La solución es reducir la contención (contadores por núcleo y agregación) en lugar de añadir hardware."
        },
        {
          "q": "¿Qué es el problema ABA?",
          "options": [
            "Un error de alineación de memoria",
            "Que el valor cambia y vuelve al original entre la lectura y el CAS, que tiene éxito sobre un estado distinto del leído",
            "Un tipo de interbloqueo",
            "Un fallo de la memoria transaccional"
          ],
          "answer": 1,
          "explain": "Se resuelve con contadores de versión, etiquetas irrepetibles o impidiendo la reutilización de direcciones."
        },
        {
          "q": "¿Por qué una transacción de memoria transaccional no puede realizar entrada y salida?",
          "options": [
            "Porque es más lenta",
            "Porque los efectos externos no se pueden deshacer si la transacción aborta",
            "Porque el hardware no tiene buses de E/S",
            "Porque el sistema operativo lo bloquea"
          ],
          "answer": 1,
          "explain": "La transacción debe poder descartarse por completo; un envío o una escritura en disco no son reversibles."
        },
        {
          "q": "En un sistema NUMA, ¿qué determina en qué nodo se ubica físicamente una página?",
          "options": [
            "El planificador del sistema operativo siempre",
            "El primer toque (first-touch): el nodo del hilo que accede primero",
            "El tamaño de la página",
            "La dirección virtual"
          ],
          "answer": 1,
          "explain": "Por eso conviene inicializar los datos con los hilos que los van a usar, y no con un hilo de otro zócalo."
        },
        {
          "q": "¿Qué predice la ley de escalabilidad universal que no predicen Amdahl ni Gustafson?",
          "options": [
            "Que el speedup es lineal",
            "Que a partir de cierto paralelismo el rendimiento decrece, por el coste de coherencia que crece con el cuadrado de los agentes",
            "Que la parte secuencial domina",
            "Que el problema crece con los recursos"
          ],
          "answer": 1,
          "explain": "El término de coherencia explica la región de rendimiento decreciente que se observa al medir sistemas reales."
        }
      ]
    },
    "arq-m8": {
      "id": "arq-m8",
      "title": "Tendencias y seguridad microarquitectónica",
      "level": "avanzado",
      "hours": 5,
      "disciplineOrigin": "arquitecturas",
      "disciplineOriginName": "Arquitecturas avanzadas de procesamiento de información",
      "disciplineOriginColor": "#4d9fff",
      "objectives": [
        "Explicar el fin del escalado de Dennard y por qué llevó al silicio oscuro y a la heterogeneidad.",
        "Describir cómo un ataque de ejecución especulativa extrae secretos sin leerlos directamente.",
        "Razonar el compromiso entre mitigaciones de seguridad y rendimiento."
      ],
      "keyPoints": [
        "El escalado de Dennard se detuvo: la potencia impide subir frecuencia indefinidamente.",
        "La potencia dinámica crece con el voltaje al cuadrado y con la frecuencia.",
        "Silicio oscuro: no se puede alimentar todo el chip al máximo a la vez.",
        "La heterogeneidad y los aceleradores optimizan rendimiento por vatio, no rendimiento puro.",
        "Los chiplets mejoran el rendimiento de fabricación y permiten mezclar tecnologías.",
        "Meltdown lee y Spectre desvía la especulación; en ambos la fuga llega por el estado de la caché.",
        "El estado microarquitectónico es un canal de información observable desde el software.",
        "Toda mitigación tiene coste de rendimiento y ninguna cierra todos los canales laterales."
      ],
      "traps": [
        "Decir que Spectre y Meltdown son errores de la ISA: son de la implementación, y por eso los lenguajes y las especificaciones no los detectan.",
        "Suponer que descartar la ejecución especulativa borra todos sus efectos.",
        "Confundir el muro de potencia con el muro de memoria: son problemas distintos con soluciones distintas.",
        "Creer que más frecuencia siempre está disponible si hay refrigeración suficiente: hay límites físicos de voltaje y de corriente.",
        "Pensar que el escalado de Dennard sigue vigente; se detuvo hace casi dos décadas.",
        "Creer que existe una mitigación completa de canales laterales."
      ],
      "resources": [
        {
          "type": "paper",
          "title": "Spectre Attacks: Exploiting Speculative Execution",
          "author": "Kocher et al. (2018)",
          "note": "El artículo original de Spectre. La introducción explica el canal encubierto de forma muy accesible.",
          "url": ""
        },
        {
          "type": "paper",
          "title": "Meltdown: Reading Kernel Memory from User Space",
          "author": "Lipp et al. (2018)",
          "note": "El artículo complementario. Los dos se leen juntos.",
          "url": ""
        },
        {
          "type": "paper",
          "title": "Dark Silicon and the End of Multicore Scaling",
          "author": "Esmaeilzadeh et al. (2011)",
          "note": "La cuantificación del silicio oscuro y del fin del escalado.",
          "url": ""
        },
        {
          "type": "paper",
          "title": "The Case for Energy-Proportional Computing",
          "author": "Luiz André Barroso & Urs Hölzle (2007)",
          "note": "Por qué la eficiencia energética se volvió el criterio central de diseño de centros de datos.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Computer Architecture: A Quantitative Approach",
          "author": "Hennessy & Patterson",
          "note": "El capítulo de almacenes (warehouse-scale) y el apéndice de modelos de rendimiento energético.",
          "url": ""
        }
      ],
      "lesson": "\n<h4>Los tres muros</h4>\n<p>Durante décadas el rendimiento de un solo núcleo creció por tres vías simultáneas: más frecuencia, más instrucciones por ciclo y más transistores. Las tres se agotaron:</p>\n<ul>\n  <li><strong>Muro de potencia:</strong> la potencia dinámica crece con el voltaje al cuadrado y con la frecuencia; subir frecuencia encarece la potencia de forma insostenible. El <strong>escalado de Dennard</strong> (que reducía el voltaje al reducir el tamaño del transistor y mantenía la densidad de potencia) se detuvo alrededor de 2006.</li>\n  <li><strong>Muro de memoria:</strong> la latencia de memoria crece mucho más despacio que la capacidad de cómputo; la brecha entre un ciclo de CPU y un acceso a DRAM es hoy de cientos de ciclos. Es la razón por la que la optimización de localidad domina el rendimiento real.</li>\n  <li><strong>Muro de ILP:</strong> el paralelismo a nivel de instrucción disponible en el código de propósito general es limitado, como mostró Wall en 1991; añadir ventana y unidades deja de rendir.</li>\n</ul>\n\n<h4>Silicio oscuro y heterogeneidad</h4>\n<p>La consecuencia del muro de potencia es el <strong>silicio oscuro</strong>: en un chip moderno no se puede alimentar toda la superficie a la máxima frecuencia a la vez, porque se superaría el presupuesto térmico. Hay que elegir qué encender. De esa restricción nacen las estrategias actuales:</p>\n<ul>\n  <li><strong>Heterogeneidad (big.LITTLE y similares):</strong> núcleos grandes para latencia y pequeños para eficiencia energética, con el planificador asignando según la carga. El objetivo es maximizar rendimiento por vatio, no rendimiento puro.</li>\n  <li><strong>Aceleradores especializados:</strong> un circuito dedicado a una tarea hace el trabajo con una fracción de la energía. Todo el interés actual en aceleradores viene de aquí, no de la velocidad bruta.</li>\n  <li><strong>Chiplets:</strong> en lugar de un monolito enorme, varios dados pequeños ensamblados en un paquete. Mejora el rendimiento de fabricación (los dados pequeños tienen más probabilidad de salir bien) y permite combinar tecnologías.</li>\n  <li><strong>Memoria de alto ancho de banda (HBM) y apilado 3D:</strong> acercar la memoria al cómputo para atacar el muro de memoria en lugar del de potencia.</li>\n</ul>\n<div class=\"callout\"><div class=\"ct\">Computación aproximada</div><p>Si la energía depende de la precisión, se puede gastar menos energía aceptando error donde el resultado lo tolere. Un decodificador de vídeo o un clasificador neuronal admiten imprecisión; un contador bancario no. La <strong>computación aproximada</strong> es una familia de técnicas (relajar la tensión de alimentación, truncar bits de baja significancia, saltarse iteraciones) que solo tiene sentido con una noción explícita de error tolerable. Aparece cada vez más en exámenes como ejemplo de compromiso de diseño.</p></div>\n\n<h4>Seguridad microarquitectónica: Spectre y Meltdown</h4>\n<p>El hallazgo más importante de la última década en arquitectura, y el ejemplo canónico de que <strong>la implementación filtra información aunque la arquitectura no la exponga</strong>:</p>\n<ul>\n  <li><strong>Meltdown:</strong> una instrucción especulativa lee memoria a la que el proceso no tiene permiso. El fallo de protección se detecta y se descarta, pero el valor ya se usó para alterar el estado de la caché.</li>\n  <li><strong>Spectre:</strong> se engaña a la predicción de saltos para que la CPU ejecute especulativamente una ruta que no debería, y esa ejecución deja rastro en la caché.</li>\n</ul>\n<pre><code>La fuga, paso a paso:\n\n1. Se fuerza la ejecucion especulativa de un acceso a datos secretos.\n2. La excepcion de proteccion se detecta tarde y el resultado se descarta:\n   arquitectonicamente no pasa nada.\n3. Pero el acceso dejo el dato en cache, y el tiempo de un acceso posterior\n   depende de si el dato esta en cache o no.\n\n4. Canal encubierto: se mide el tiempo de acceso a un arreglo\n   para deducir QUE posicion quedo en cache  =>  se deduce el secreto.\n\nConclusion: el estado microarquitectonico (cache, predictor, buffer)\nes un canal de informacion observable desde el software.</code></pre>\n<p>Las mitigaciones son variadas y todas tienen coste: aislar las tablas de páginas del núcleo, invalidar el predictor al cambiar de contexto, serializar ciertas operaciones, o desactivar la ejecución especulativa agresiva. El compromiso es inherente y ahí está la lección de examen: <strong>toda optimización microarquitectónica que no es visible a nivel arquitectónico es potencialmente un canal lateral</strong>, porque crea dependencias entre datos secretos y el tiempo de ejecución observable.</p>\n\n<h4>Cómo razonar sobre esto en el examen</h4>\n<p>Tres criterios que conviene poder expresar:</p>\n<ul>\n  <li><strong>Separar la promesa de la implementación:</strong> la ISA promete aislamiento de memoria; la microarquitectura puede filtrar información por canales laterales. Los métodos formales aplicados a la ISA no ven el problema.</li>\n  <li><strong>El coste de la defensa es real:</strong> desactivar la especulación elimina la clase de ataque y también buena parte del rendimiento. La decisión práctica es qué se protege y a qué precio.</li>\n  <li><strong>La defensa completa no existe:</strong> hay familias de canales laterales (tiempo, caché, consumo, emanaciones electromagnéticas, contención de recursos) y cada mitigación desplaza el ataque hacia otro canal más difícil, no hacia ninguno. La seguridad es un coste creciente, no una propiedad que se alcanza.</li>\n</ul>\n<p>Este módulo conecta con todo lo anterior: los fallos de caché que estudiamos como problema de rendimiento son también un canal de información; la predicción de saltos que estudiábamos como optimización es un objetivo de ataque; y la coherencia entre núcleos es una superficie de observación. Entender la arquitectura es, hoy, entender también qué revela.</p>\n",
      "quiz": [
        {
          "q": "¿Por qué se detuvo el escalado de Dennard?",
          "options": [
            "Por falta de transistores",
            "Porque al dejar de reducirse el voltaje con el tamaño, la densidad de potencia dejó de ser sostenible",
            "Porque la memoria se volvió más rápida",
            "Por límites del silicio como material"
          ],
          "answer": 1,
          "explain": "Sin reducción de voltaje, mantener la densidad de potencia exige no encender todo el chip a la vez: de ahí el silicio oscuro."
        },
        {
          "q": "¿Qué significa 'silicio oscuro'?",
          "options": [
            "Circuitos apagados por avería",
            "Que no se puede alimentar toda la superficie del chip a la máxima frecuencia simultáneamente por el presupuesto térmico",
            "Que el chip tiene zonas sin usar por error de fabricación",
            "Que el reloj se apaga en reposo"
          ],
          "answer": 1,
          "explain": "Es una restricción de potencia, no de área: obliga a elegir qué encender y motiva la heterogeneidad."
        },
        {
          "q": "¿Cómo obtiene Meltdown información que la arquitectura no debería exponer?",
          "options": [
            "Leyendo el disco directamente",
            "Mediante ejecución especulativa que accede a memoria protegida y deja el dato en la caché; el tiempo de acceso posterior revela el valor",
            "Descifrando la memoria",
            "Aprovechando un error del compilador"
          ],
          "answer": 1,
          "explain": "El fallo de protección se detecta y el resultado se descarta, pero el estado de la caché ya cambió y es observable por temporización."
        },
        {
          "q": "¿Por qué la mitigación de Spectre y Meltdown tiene coste de rendimiento?",
          "options": [
            "Porque consume memoria",
            "Porque aislar tablas de páginas, vaciar predictores y serializar operaciones elimina parte del solapamiento especulativo del que depende el rendimiento",
            "Porque requiere más disco",
            "Porque desactiva la memoria virtual"
          ],
          "answer": 1,
          "explain": "La especulación y la predicción son precisamente las fuentes del rendimiento moderno; protegerse de sus fugas cuesta ciclos."
        },
        {
          "q": "¿Cuál es el argumento central sobre los canales laterales microarquitectónicos?",
          "options": [
            "Son evitables con buen software",
            "Cualquier optimización invisible a nivel arquitectónico puede crear una dependencia observable entre datos secretos y tiempo de ejecución",
            "Solo afectan a procesadores antiguos",
            "Son un problema exclusivo de la nube"
          ],
          "answer": 1,
          "explain": "El canal es el propio estado microarquitectónico (caché, predictor, buffers), que comparte recursos entre contextos."
        },
        {
          "q": "¿Por qué la heterogeneidad de núcleos tiene sentido tras el fin del escalado de frecuencia?",
          "options": [
            "Porque los núcleos pequeños son más baratos",
            "Porque el objetivo pasa a ser el rendimiento por vatio: núcleos grandes para latencia y pequeños para eficiencia",
            "Porque simplifica el sistema operativo",
            "Porque permite más frecuencia"
          ],
          "answer": 1,
          "explain": "Cuando la potencia es el recurso escaso, la métrica de diseño deja de ser el rendimiento bruto y pasa a ser el rendimiento por vatio consumido."
        }
      ]
    },
    "sw-m1": {
      "id": "sw-m1",
      "title": "Proceso de software, ciclos de vida y requisitos",
      "level": "base",
      "hours": 4,
      "disciplineOrigin": "software",
      "disciplineOriginName": "Desarrollo y análisis de sistemas de software",
      "disciplineOriginColor": "#3fd18b",
      "objectives": [
        "Distinguir requisitos funcionales de atributos de calidad y de restricciones.",
        "Comparar modelos de ciclo de vida y justificar la elección según el riesgo.",
        "Explicar qué aporta realmente la iteración frente a la entrega en cascada."
      ],
      "keyPoints": [
        "Cuatro actividades: especificación, desarrollo, validación, evolución.",
        "El modelo se elige por perfil de riesgo, no por moda.",
        "Funcional = qué hace; atributo de calidad = cómo de bien; restricción = condición impuesta.",
        "Un atributo de calidad sin métrica y sin escenario no es un requisito.",
        "La validación de requisitos es la fase más rentable para encontrar defectos.",
        "Trazabilidad responde a 'qué se rompe si cambio esto'."
      ],
      "traps": [
        "Clasificar 'el sistema debe ser seguro' como requisito funcional.",
        "Afirmar que ágil significa ausencia de planificación o de documentación útil.",
        "Elegir el modelo por costumbre en lugar de por perfil de riesgo del proyecto.",
        "Confundir requisito con diseño: 'usar una cola de mensajes' es una decisión de diseño, no un requisito.",
        "Aceptar requisitos no verificables y descubrir la ambigüedad en las pruebas de aceptación."
      ],
      "resources": [
        {
          "type": "libro",
          "title": "Software Engineering",
          "author": "Ian Sommerville",
          "note": "Capítulos de procesos y de ingeniería de requisitos. Es el texto más equilibrado y el más citado en programas de posgrado.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Software Engineering: A Practitioner's Approach",
          "author": "Pressman & Maxim",
          "note": "Alternativa a Sommerville, con más plantillas y ejemplos de proceso.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Requirements Engineering: From System Goals to UML Models",
          "author": "Axel van Lamsweerde",
          "note": "El texto serio de requisitos. Para profundizar en objetivos y atributos de calidad.",
          "url": ""
        },
        {
          "type": "paper",
          "title": "No Silver Bullet — Essence and Accident in Software Engineering",
          "author": "Frederick Brooks (1986)",
          "note": "Explica por qué no existe una bala de plata: complejidad esencial frente a accidental. Lectura obligada.",
          "url": ""
        }
      ],
      "lesson": "\n<h4>Qué es un proceso de software</h4>\n<p>Un proceso es el conjunto de actividades, roles y artefactos que convierten una necesidad en software funcionando. Todo proceso real contiene al menos cuatro actividades: <strong>especificación</strong>, <strong>desarrollo</strong>, <strong>validación</strong> y <strong>evolución</strong>. Los modelos de ciclo de vida son formas de organizar esas actividades, no religiones.</p>\n<table>\n  <tr><th>Modelo</th><th>Cuándo tiene sentido</th><th>Riesgo principal</th></tr>\n  <tr><td>Cascada</td><td>Requisitos estables y verificables por contrato</td><td>Todo el riesgo se descubre al final; el cambio es carísimo</td></tr>\n  <tr><td>Iterativo e incremental</td><td>Requisitos que se aclaran con el uso</td><td>Deriva de alcance si no hay criterio de salida por iteración</td></tr>\n  <tr><td>Espiral</td><td>Proyectos grandes con riesgo alto y evaluable</td><td>Costoso de gestionar; exige pericia en análisis de riesgo</td></tr>\n  <tr><td>Ágil (Scrum, XP, Kanban)</td><td>Entornos cambiantes con acceso al cliente</td><td>Se confunde con \"sin planificación\"; deuda técnica acumulada</td></tr>\n  <tr><td>V y prototipos</td><td>Sistemas críticos y aclaración de interfaz de usuario</td><td>El prototipo se convierte en producto sin rediseño</td></tr>\n</table>\n<p>La pregunta de examen no es \"¿cuál es el mejor?\" sino \"¿qué modelo reduce el riesgo <em>de este</em> proyecto?\". Si los requisitos son estables y el contrato es fijo, la cascada no es un pecado. Si el cliente no sabe lo que quiere, la cascada es una forma cara de averiguarlo.</p>\n\n<h4>Ingeniería de requisitos</h4>\n<p>Conviene separar tres categorías que se mezclan constantemente:</p>\n<ul>\n  <li><strong>Requisitos funcionales:</strong> qué hace el sistema. \"El sistema permite registrar una prealerta con número de serie.\"</li>\n  <li><strong>Atributos de calidad (no funcionales):</strong> cómo de bien lo hace. Rendimiento, disponibilidad, seguridad, usabilidad, mantenibilidad, portabilidad. Son los que deciden la arquitectura.</li>\n  <li><strong>Restricciones:</strong> condiciones impuestas que no se negocian. Lenguaje obligatorio, normativa, presupuesto, plataforma.</li>\n</ul>\n<p>Regla práctica: un atributo de calidad bien escrito es <strong>medible y tiene un escenario</strong>. \"Debe ser rápido\" no es un requisito. \"El 95% de las consultas de historial responden en menos de 300 ms con 500 usuarios concurrentes\" sí lo es, y además es verificable.</p>\n<p>Las técnicas de elicitación se eligen según lo que falla: entrevistas cuando el cliente conoce su dominio, observación cuando hace cosas que no verbaliza, prototipos cuando no sabe lo que quiere, análisis de documentos cuando hay normativa. La <strong>validación de requisitos</strong> busca defectos antes de construir: un requisito ambiguo descubierto en la especificación cuesta dos órdenes de magnitud menos que el mismo malentendido en producción.</p>\n\n<h4>Trazabilidad</h4>\n<p>La trazabilidad liga requisito → diseño → código → prueba. No es burocracia: es lo único que permite responder \"si cambio esto, ¿qué se rompe?\" y \"¿qué requisito cubre esta prueba?\". En sistemas regulados es obligatoria; en cualquier sistema grande es la diferencia entre mantener y adivinar.</p>\n",
      "quiz": [
        {
          "q": "¿Cuál de estos es un atributo de calidad y no un requisito funcional?",
          "options": [
            "El sistema envía un correo al aprobar una solicitud",
            "El sistema soporta 1000 transacciones por segundo con latencia p99 menor a 200 ms",
            "El usuario puede exportar informes a PDF",
            "El sistema calcula el impuesto según la provincia"
          ],
          "answer": 1,
          "explain": "Rendimiento con métrica y escenario es un atributo de calidad. Los otros tres describen funciones."
        },
        {
          "q": "¿Cuándo es defendible elegir un modelo en cascada?",
          "options": [
            "Siempre que el equipo sea grande",
            "Cuando los requisitos son estables, verificables y el contrato es fijo",
            "Cuando el cliente no sabe lo que quiere",
            "Cuando se quiere entregar valor cada dos semanas"
          ],
          "answer": 1,
          "explain": "La cascada es razonable con requisitos estables y verificables. Su debilidad es el cambio tardío, no la secuencia en sí."
        },
        {
          "q": "El mayor riesgo del modelo en cascada es:",
          "options": [
            "Que no permite documentar",
            "Que la retroalimentación llega cuando corregir es más caro",
            "Que impide asignar roles",
            "Que no sirve para software embebido"
          ],
          "answer": 1,
          "explain": "El coste de corregir crece con el tiempo; en cascada el cliente ve el sistema cuando ya casi no hay margen."
        },
        {
          "q": "¿Qué significa que un requisito sea verificable?",
          "options": [
            "Que el cliente lo aprobó por escrito",
            "Que existe un procedimiento objetivo para comprobar si se cumple",
            "Que está escrito en lenguaje formal",
            "Que está trazado a una prueba unitaria"
          ],
          "answer": 1,
          "explain": "Verificable = se puede comprobar de forma objetiva. 'Rápido' no lo es; 'p99 < 200 ms con 500 usuarios' sí."
        },
        {
          "q": "La trazabilidad requisito → diseño → código → prueba sirve principalmente para:",
          "options": [
            "Cumplir un trámite documental",
            "Evaluar el impacto de un cambio y la cobertura de las pruebas",
            "Aumentar la velocidad de compilación",
            "Reducir el número de requisitos"
          ],
          "answer": 1,
          "explain": "Sin trazabilidad no se puede saber qué se rompe al cambiar algo ni qué requisito cubre cada prueba."
        }
      ]
    },
    "sw-m2": {
      "id": "sw-m2",
      "title": "Diseño, modularidad y arquitectura de software",
      "level": "base",
      "hours": 5,
      "disciplineOrigin": "software",
      "disciplineOriginName": "Desarrollo y análisis de sistemas de software",
      "disciplineOriginColor": "#3fd18b",
      "objectives": [
        "Aplicar los criterios de acoplamiento y cohesión para evaluar un diseño.",
        "Distinguir arquitectura de diseño detallado y describir estilos arquitectónicos con sus compromisos.",
        "Explicar la ocultación de información y su relación con la mantenibilidad."
      ],
      "keyPoints": [
        "Alta cohesión y bajo acoplamiento: los dos criterios que resumen un buen diseño.",
        "Ocultación de información: encapsular la decisión que probablemente cambie.",
        "Acoplamiento por contenido y por común es el peor; por datos y por mensaje es el mejor.",
        "SOLID son heurísticas para abaratar el cambio, no dogmas.",
        "Arquitectura = decisiones caras de revertir; diseño detallado = decisiones baratas.",
        "El estilo arquitectónico se elige por el atributo de calidad que prioriza, no por popularidad."
      ],
      "traps": [
        "Confundir cohesión con acoplamiento: son ejes independientes del mismo diseño.",
        "Asumir que microservicios es siempre superior: distribuye el problema, no lo elimina.",
        "Violar Liskov reforzando precondiciones en el subtipo o lanzando excepciones nuevas.",
        "Llamar arquitectura a cualquier decisión técnica: solo lo son las caras de revertir.",
        "Encapsular por clases en lugar de por decisiones de diseño que cambian."
      ],
      "resources": [
        {
          "type": "libro",
          "title": "Software Architecture in Practice",
          "author": "Bass, Clements & Kazman",
          "note": "El mejor texto sobre atributos de calidad y tácticas arquitectónicas. Los capítulos de tácticas son oro.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Clean Architecture",
          "author": "Robert C. Martin",
          "note": "Lectura útil sobre fronteras y dependencias; tómalo como heurística, no como ley.",
          "url": ""
        },
        {
          "type": "paper",
          "title": "On the Criteria To Be Used in Decomposing Systems into Modules",
          "author": "D. L. Parnas (1972)",
          "note": "El artículo que fundó la modularidad moderna. Seis páginas que hay que leer al menos una vez.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Design Patterns",
          "author": "Gamma, Helm, Johnson & Vlissides",
          "note": "Catálogo clásico. Úsalo como vocabulario compartido, no como recetario a aplicar sin motivo.",
          "url": ""
        }
      ],
      "lesson": "\n<h4>Modularidad: la única idea que resuelve complejidad</h4>\n<p>Un módulo debe tener <strong>una razón para cambiar</strong> y ocultar una decisión de diseño detrás de una interfaz estable. Los dos criterios clásicos para evaluar cualquier descomposición son:</p>\n<ul>\n  <li><strong>Cohesión:</strong> qué tan relacionadas están las responsabilidades dentro del módulo. Alta cohesión es deseable.</li>\n  <li><strong>Acoplamiento:</strong> cuánto depende un módulo de los detalles de otro. Bajo acoplamiento es deseable.</li>\n</ul>\n<p>En el examen suele aparecer la escala de cohesión, de peor a mejor: casual (sin relación), lógica (parámetros que deciden el comportamiento), temporal (cosas que ocurren en el mismo momento, típico de una inicialización), procedimental, comunicacional, secuencial y funcional (todo el módulo contribuye a una única tarea bien definida). Y la escala de acoplamiento, de peor a mejor: por contenido (un módulo modifica datos internos del otro), común (variables globales compartidas), externo, por control (se pasa un flag que decide el comportamiento del otro), por datos (se pasan solo los datos necesarios) y por mensaje.</p>\n<p>La <strong>ocultación de información</strong> de Parnas es la idea madre: cada módulo debe encapsular una decisión que probablemente cambie (formato de fichero, algoritmo, protocolo). Cuando el cambio llega, toca un módulo en lugar de veinte.</p>\n\n<h4>Principios de diseño orientado a objetos</h4>\n<p>Un resumen que hay que poder explicar sin recitar siglas:</p>\n<ul>\n  <li><strong>Responsabilidad única:</strong> una clase, una razón para cambiar.</li>\n  <li><strong>Abierto/cerrado:</strong> extender comportamiento sin modificar código existente.</li>\n  <li><strong>Sustitución de Liskov:</strong> un subtipo debe poder usarse donde se espera el tipo base sin sorpresas. Romperlo con excepciones no declaradas o precondiciones más fuertes es un error de diseño.</li>\n  <li><strong>Segregación de interfaces:</strong> muchas interfaces específicas mejor que una general.</li>\n  <li><strong>Inversión de dependencias:</strong> depender de abstracciones, no de implementaciones.</li>\n</ul>\n<p>Estos principios no son fines en sí mismos: son heurísticas para reducir el coste del cambio. Aplicarlos dogmáticamente produce jerarquías de abstracción que nadie entiende, que es el problema opuesto.</p>\n\n<h4>Arquitectura: qué se decide aquí</h4>\n<p>La arquitectura son las decisiones <strong>caras de revertir</strong>: descomposición en componentes, comunicación entre ellos, elección de tecnologías estructurales, y sobre todo el modo en que se satisfacen los atributos de calidad. El diseño detallado es lo barato de cambiar.</p>\n<table>\n  <tr><th>Estilo</th><th>Fortalece</th><th>Debilita</th></tr>\n  <tr><td>Capas</td><td>Separación de responsabilidades, testeabilidad</td><td>Puede añadir latencia y capas vacías de contenido</td></tr>\n  <tr><td>Cliente-servidor / 3 capas</td><td>Simplicidad, despliegue conocido</td><td>Escalado monolítico, acoplamiento al servidor central</td></tr>\n  <tr><td>Microservicios</td><td>Despliegue independiente, escalado por servicio, autonomía de equipos</td><td>Complejidad distribuida, consistencia eventual, coste operativo alto</td></tr>\n  <tr><td>Tuberías y filtros</td><td>Reutilización y composición de transformaciones</td><td>Poco adecuado para interacción intensiva</td></tr>\n  <tr><td>Orientado a eventos</td><td>Desacoplamiento temporal, escalabilidad</td><td>Difícil de razonar, depuración compleja, orden no garantizado</td></tr>\n  <tr><td>Repositorio / pizarra</td><td>Datos compartidos y consistencia central</td><td>Cuello de botella y acoplamiento al esquema</td></tr>\n</table>\n<p>La decisión clave que exige justificación: <strong>monolito o distribuido</strong>. La respuesta honesta casi siempre es \"empieza monolito modular\" salvo que exista una razón organizativa real (equipos independientes) o de escala demostrada. La distribución no es gratis: convierte llamadas en red, transacciones en sagas y errores en fallos parciales.</p>\n",
      "quiz": [
        {
          "q": "Un módulo agrupa funciones sin relación entre sí solo porque se ejecutan al arrancar el sistema. ¿Qué tipo de cohesión es?",
          "options": [
            "Funcional",
            "Secuencial",
            "Temporal",
            "Comunicacional"
          ],
          "answer": 2,
          "explain": "Cohesión temporal: lo único que une a los elementos es el momento en que se ejecutan. Es de las más débiles."
        },
        {
          "q": "El módulo A accede directamente a una variable interna del módulo B. ¿Qué tipo de acoplamiento es?",
          "options": [
            "Por datos",
            "Por control",
            "Por contenido",
            "Por mensaje"
          ],
          "answer": 2,
          "explain": "Acoplamiento por contenido: el peor de la escala, porque acopla a la representación interna."
        },
        {
          "q": "¿Qué caracteriza al principio de sustitución de Liskov?",
          "options": [
            "Que un subtipo puede usarse donde se espera el tipo base sin alterar el comportamiento esperado",
            "Que toda clase debe tener una interfaz",
            "Que la herencia es siempre preferible a la composición",
            "Que los módulos deben ocultar su información"
          ],
          "answer": 0,
          "explain": "Si el subtipo refuerza precondiciones o cambia el contrato, el cliente se rompe aunque el compilador no lo detecte."
        },
        {
          "q": "¿Por qué la decisión monolito frente a microservicios es arquitectónica?",
          "options": [
            "Porque es popular",
            "Porque es costosa de revertir y condiciona atributos como escalabilidad y despliegue",
            "Porque la impone el framework",
            "Porque afecta al estilo de código"
          ],
          "answer": 1,
          "explain": "Lo arquitectónico es lo caro de revertir y lo que determina cómo se logran los atributos de calidad."
        },
        {
          "q": "Un equipo migra a microservicios y aparece complejidad en consistencia de datos y depuración. ¿Cómo se interpreta?",
          "options": [
            "Se implementó mal y hay que insistir",
            "Es el coste inherente de distribuir: se cambió acoplamiento de código por acoplamiento en red y consistencia eventual",
            "Los microservicios siempre fallan",
            "Falta contratar más desarrolladores"
          ],
          "answer": 1,
          "explain": "La distribución reemplaza problemas de compilación por problemas de red, transacciones distribuidas y observabilidad. Hay que contarlo antes de decidir."
        }
      ]
    },
    "sw-m3": {
      "id": "sw-m3",
      "title": "Verificación, validación y pruebas",
      "level": "intermedio",
      "hours": 6,
      "disciplineOrigin": "software",
      "disciplineOriginName": "Desarrollo y análisis de sistemas de software",
      "disciplineOriginColor": "#3fd18b",
      "objectives": [
        "Distinguir verificación de validación y situar cada nivel de prueba.",
        "Elegir entre técnicas de caja negra y caja blanca según el objetivo.",
        "Interpretar cobertura con criterio y explicar por qué no garantiza ausencia de defectos."
      ],
      "keyPoints": [
        "Verificación: ¿lo construimos bien? Validación: ¿construimos lo correcto?",
        "Niveles: unitaria, integración, sistema, aceptación; regresión es transversal.",
        "Caja negra: partición de equivalencia y valores límite desde la especificación.",
        "Caja blanca: cobertura de sentencias, decisiones, condiciones y caminos.",
        "La cobertura mide ejecución, no verificación: sin aserciones no detecta nada.",
        "La prueba de mutación evalúa la calidad de la suite, no del programa.",
        "Estático y dinámico son complementarios."
      ],
      "traps": [
        "Decir que la cobertura del 100% garantiza la ausencia de defectos.",
        "Confundir prueba de aceptación con prueba de sistema: la primera la define el cliente.",
        "Creer que la cobertura de decisiones implica cobertura de condiciones.",
        "Llamar 'caja blanca' a probar escribiendo casos a mano sin mirar la estructura.",
        "Usar la prueba de mutación para medir calidad del código en lugar de calidad de las pruebas.",
        "Suponer que las pruebas unitarias sustituyen a las de integración."
      ],
      "resources": [
        {
          "type": "libro",
          "title": "Introduction to Software Testing",
          "author": "Ammann & Offutt",
          "note": "El texto de referencia de criterios de cobertura y técnicas. Explica con rigor la diferencia entre criterios de decisión y de condición.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Lessons Learned in Software Testing",
          "author": "Kaner, Bach & Pettichord",
          "note": "Contexto práctico: cuándo una técnica aporta y cuándo es teatro.",
          "url": ""
        },
        {
          "type": "video",
          "title": "Testing y cobertura (clases)",
          "author": "Varios, MIT y Stanford",
          "note": "Busca las sesiones sobre criterios de cobertura; los ejercicios de valores límite son los que más rentabilizan.",
          "url": ""
        },
        {
          "type": "paper",
          "title": "An Investigation of the Therac-25 Accidents",
          "author": "Leveson & Turner (1993)",
          "note": "Caso real de verificación sin validación suficiente. Se cita mucho en exámenes de calidad.",
          "url": ""
        }
      ],
      "lesson": "\n<h4>Verificación frente a validación</h4>\n<p>La distinción más preguntada del área:</p>\n<ul>\n  <li><strong>Verificación:</strong> ¿estamos construyendo el producto <em>correctamente</em>? Se compara el software con su especificación.</li>\n  <li><strong>Validación:</strong> ¿estamos construyendo el producto <em>correcto</em>? Se compara con lo que el usuario necesita.</li>\n</ul>\n<p>Puedes verificar perfectamente un sistema equivocado: cumplir al milímetro una especificación que no resuelve el problema real. Por eso la validación involucra al usuario y la verificación no necesariamente.</p>\n\n<h4>Niveles de prueba</h4>\n<table>\n  <tr><th>Nivel</th><th>Qué comprueba</th><th>Quién lo hace típicamente</th></tr>\n  <tr><td>Unitaria</td><td>Una unidad aislada (función, clase)</td><td>Desarrollo, automatizada</td></tr>\n  <tr><td>De integración</td><td>Interacción entre unidades o componentes</td><td>Desarrollo, automatizada</td></tr>\n  <tr><td>De sistema</td><td>El sistema completo contra los requisitos</td><td>QA</td></tr>\n  <tr><td>De aceptación</td><td>Que satisface la necesidad del cliente</td><td>Cliente o usuario final</td></tr>\n  <tr><td>De regresión</td><td>Que un cambio no rompió lo que funcionaba</td><td>Automatizada, en cada cambio</td></tr>\n</table>\n<p>La prueba de regresión no es un nivel, es una práctica transversal: cualquier suite que se ejecute al cambiar el código es, por definición, de regresión. Sin ella, refactorizar es apostar.</p>\n\n<h4>Caja negra y caja blanca</h4>\n<p>Las técnicas de <strong>caja negra</strong> derivan casos de la especificación, sin mirar el código: partición de equivalencia (agrupar entradas que deberían comportarse igual) y análisis de valores límite (probar los extremos de cada partición, donde se concentran los errores). También tablas de decisión y transición de estados.</p>\n<p>Las técnicas de <strong>caja blanca</strong> derivan casos de la estructura: cobertura de sentencias, de decisiones, de condiciones, de caminos. La diferencia entre cobertura de decisiones y de condiciones importa mucho: puedes cubrir todas las decisiones con dos casos y no haber probado nunca la combinación de condiciones que falla. La <strong>cobertura de caminos</strong> completa es inalcanzable en bucles, de ahí que se usen criterios más débiles.</p>\n<blockquote><p>Advertencia que se pregunta a menudo: <strong>la cobertura mide lo que se ejecutó, no lo que se comprobó</strong>. Un 100% de cobertura de sentencias con aserciones ausentes no detecta nada. La cobertura es un indicador de huecos, nunca una prueba de corrección.</p></blockquote>\n\n<h4>Pruebas basadas en propiedades y en mutación</h4>\n<p>Tres enfoques que conviene poder nombrar:</p>\n<ul>\n  <li><strong>Basadas en propiedades:</strong> en lugar de casos concretos, se afirma una propiedad que debe cumplirse para toda entrada (por ejemplo, ordenar y luego aplicar la inversa devuelve la lista original) y la herramienta genera entradas.</li>\n  <li><strong>De mutación:</strong> se introducen fallos deliberados en el código y se mide si la suite los detecta. Mide la calidad de las pruebas, no del código. Un mutante que sobrevive señala una prueba inútil.</li>\n  <li><strong>Diferencial:</strong> se comparan dos implementaciones contra la misma entrada.</li>\n</ul>\n\n<h4>Análisis estático y dinámico</h4>\n<p>El <strong>análisis estático</strong> examina el código sin ejecutarlo: revisión, linters, análisis de flujo de datos, verificación de contratos. Detecta defectos temprano y es barato. El <strong>análisis dinámico</strong> ejecuta el programa: pruebas, perfilado, detección de fugas y de condiciones de carrera. Los dos se complementan y ninguno sustituye al otro: hay defectos que solo aparecen en ejecución y otros que solo se ven leyendo.</p>\n",
      "quiz": [
        {
          "q": "Un sistema cumple perfectamente su especificación pero no resuelve el problema del usuario. ¿Qué falló?",
          "options": [
            "La verificación",
            "La validación",
            "La cobertura de código",
            "La prueba de mutación"
          ],
          "answer": 1,
          "explain": "La verificación compara con la especificación; la validación compara con la necesidad real. Cumplir una especificación equivocada es un fallo de validación."
        },
        {
          "q": "¿Qué técnica de caja negra busca errores en los extremos de cada rango de entrada?",
          "options": [
            "Partición de equivalencia",
            "Análisis de valores límite",
            "Cobertura de caminos",
            "Prueba de mutación"
          ],
          "answer": 1,
          "explain": "Los valores límite cubren los extremos de cada partición, donde se concentra la mayoría de los defectos de frontera."
        },
        {
          "q": "Se alcanza el 100% de cobertura de sentencias y no se detectan defectos. ¿Cuál es la explicación más probable?",
          "options": [
            "La cobertura no es una medida válida",
            "Se ejecutaron todas las líneas pero sin aserciones que comprueben los resultados",
            "Faltan pruebas de integración",
            "El compilador optimizó el código"
          ],
          "answer": 1,
          "explain": "Cobertura de sentencias solo confirma ejecución. Sin verificar resultados, un programa incorrecto puede cubrir el 100%."
        },
        {
          "q": "¿Qué mide la prueba de mutación?",
          "options": [
            "La calidad del código de producción",
            "La capacidad de la suite de pruebas para detectar fallos introducidos deliberadamente",
            "El rendimiento del sistema",
            "La cobertura de caminos"
          ],
          "answer": 1,
          "explain": "Se introducen mutantes; los que sobreviven señalan pruebas débiles. Evalúa pruebas, no código."
        },
        {
          "q": "¿Cuál es la diferencia entre prueba de sistema y de aceptación?",
          "options": [
            "Son sinónimos",
            "La de sistema la ejecuta QA contra los requisitos; la de aceptación la define y ejecuta el cliente contra su necesidad",
            "La de aceptación es siempre automatizada",
            "La de sistema solo prueba la interfaz"
          ],
          "answer": 1,
          "explain": "Cambia quién la define y contra qué se compara: requisitos frente a necesidad del cliente."
        }
      ]
    },
    "sw-m4": {
      "id": "sw-m4",
      "title": "Análisis de sistemas: métricas, deuda técnica y evolución",
      "level": "avanzado",
      "hours": 5,
      "disciplineOrigin": "software",
      "disciplineOriginName": "Desarrollo y análisis de sistemas de software",
      "disciplineOriginColor": "#3fd18b",
      "objectives": [
        "Aplicar métricas de código y explicar qué mide y qué no mide cada una.",
        "Explicar la deuda técnica y sus tipos, y cuándo pagarla.",
        "Distinguir refactorización de reingeniería y de reescritura."
      ],
      "keyPoints": [
        "Complejidad ciclomática = aristas − nodos + 2, proxy del mínimo de casos de prueba.",
        "Inestabilidad de un paquete = Ce/(Ca+Ce): los muy usados deben ser estables.",
        "Los ciclos entre paquetes son el peor síntoma estructural.",
        "Deuda técnica: se paga según el interés (cuánto se toca) y la capacidad de pago.",
        "Refactorizar = misma conducta externa; reingeniería = transformar con ingeniería inversa; reescribir = último recurso.",
        "Ninguna métrica sustituye al juicio: hace falta umbral contextualizado y acción asociada."
      ],
      "traps": [
        "Usar líneas de código como medida de productividad.",
        "Proponer una reescritura total como primera opción ante un sistema con problemas.",
        "Confundir deuda técnica con código malo: la deuda deliberada y prudente es una decisión legítima.",
        "Olvidar que la deuda en código que nunca se modifica no genera intereses.",
        "Aplicar umbrales universales de complejidad sin considerar el dominio del módulo.",
        "Creer que refactorizar cambia el comportamiento observable (no debe)."
      ],
      "resources": [
        {
          "type": "libro",
          "title": "Refactoring: Improving the Design of Existing Code",
          "author": "Martin Fowler",
          "note": "El catálogo de refactorizaciones y, más importante, el criterio de cuándo aplicarlas.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Working Effectively with Legacy Code",
          "author": "Michael Feathers",
          "note": "Cómo meter pruebas en código sin pruebas. Práctico y brutalmente realista.",
          "url": ""
        },
        {
          "type": "paper",
          "title": "A Metrics Suite for Object Oriented Design",
          "author": "Chidamber & Kemerer (1994)",
          "note": "El origen de las métricas CK que aún se usan en herramientas de análisis.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Software Design X-Rays",
          "author": "Adam Tornhill",
          "note": "Análisis de repositorios reales: combina cambios y complejidad para encontrar el código que duele.",
          "url": ""
        }
      ],
      "lesson": "\n<h4>Medir software: qué es medible de verdad</h4>\n<p>Las métricas objetivas del código son proxies de mantenibilidad, no la mantenibilidad. Hay que saber qué mide cada familia:</p>\n<table>\n  <tr><th>Métrica</th><th>Qué mide</th><th>Lectura correcta</th></tr>\n  <tr><td>Complejidad ciclomática (McCabe)</td><td>Caminos linealmente independientes; aristas − nodos + 2</td><td>Proxy del número mínimo de casos de prueba y de la dificultad de lectura</td></tr>\n  <tr><td>Complejidad cognitiva</td><td>Coste de entender el flujo, penalizando el anidamiento</td><td>Más fiel a la experiencia humana que la ciclomática</td></tr>\n  <tr><td>Líneas de código</td><td>Tamaño</td><td>Correlaciona con defectos, pero no distingue densidad de lenguaje</td></tr>\n  <tr><td>Acoplamiento aferente/efluente (Ca, Ce)</td><td>Dependencias entrantes y salientes</td><td>Inestabilidad = Ce/(Ca+Ce)</td></tr>\n  <tr><td>Profundidad de herencia, número de métodos</td><td>Estructura de clases</td><td>Valores extremos señalan clases con demasiada responsabilidad</td></tr>\n</table>\n<p>El principio de <strong>estabilidad de paquetes</strong> relaciona ambas: lo que muchos usan (alta Ca) debe ser difícil de cambiar y dependiente de pocas cosas (baja Ce). Los <strong>ciclos entre paquetes</strong> son el síntoma estructural más grave porque impiden razonar por capas y bloquean el despliegue independiente.</p>\n<p>Regla de oro de la medición: <strong>una métrica sin umbral contextualizado y sin acción asociada es ruido</strong>. Un 15 de complejidad en un analizador de expresiones está bien; en un validador de formularios es una alerta.</p>\n\n<h4>Deuda técnica</h4>\n<p>El concepto (Ward Cunningham) es una metáfora financiera con consecuencias operativas: tomar atajos hoy genera intereses que se pagan en cada cambio futuro. Conviene distinguir cuatro cuadrantes según intención y conocimiento:</p>\n<ul>\n  <li><strong>Deliberada y prudente:</strong> \"sabemos que esto no escala y lo arreglamos antes del lanzamiento\". Deuda sana.</li>\n  <li><strong>Deliberada e imprudente:</strong> \"no hay tiempo para diseñar\". Deuda que suele impagarse.</li>\n  <li><strong>Inadvertida y prudente:</strong> \"ahora que lo hicimos, entendemos cómo debía hacerse\". Efecto natural de aprender.</li>\n  <li><strong>Inadvertida e imprudente:</strong> \"¿qué son capas?\".</li>\n</ul>\n<p>Se paga o no según dos criterios: cuánto interés cobra (frecuencia con que ese código se toca) y cuánta capacidad de pago hay (presupuesto de la iteración). La deuda en código que nunca se modifica es irrelevante; la deuda en el camino crítico de cada cambio es letal. La <strong>deuda de pruebas</strong> y la de <strong>documentación de decisiones</strong> son las más caras de reconstruir.</p>\n\n<h4>Refactorizar, reingeniería, reescribir</h4>\n<ul>\n  <li><strong>Refactorización:</strong> cambia la estructura sin cambiar el comportamiento externo, con pruebas que lo respalden. Es incremental y siempre verde.</li>\n  <li><strong>Reingeniería:</strong> examina y transforma un sistema existente para reconstruirlo con mejor calidad, sin reescribir desde cero. Incluye ingeniería inversa y reestructuración de datos.</li>\n  <li><strong>Reescritura (greenfield):</strong> tirar y empezar de nuevo. La opción más peligrosa: se pierde conocimiento tácito acumulado en el código (los casos raros que nadie documentó) y el sistema viejo hay que seguirlo manteniendo mientras tanto.</li>\n</ul>\n<blockquote><p>La trampa clásica de examen y de la industria: atribuir la lentitud del desarrollo a la \"falta de reescritura\" cuando el problema es el proceso y la ausencia de disciplina de diseño. Si el equipo no diseña bien, la reescritura reproduce el mismo problema con dos años menos de recorrido.</p></blockquote>\n\n<h4>Evolución y análisis de impacto</h4>\n<p>Ley de Lehman aplicada al software moderno: a medida que un sistema evoluciona, su complejidad crece salvo que se trabaje activamente para reducirla. Y su <strong>calidad se degrada</strong> si no se invierte en mantener la estructura. De ahí que la evolución sostenible no sea una fase, sino una práctica continua: cada cambio incluye su refactorización proporcional, y la arquitectura se documenta mediante decisiones registradas (por qué se eligió esto y qué alternativas se descartaron), no con diagramas que envejecen mal.</p>\n",
      "quiz": [
        {
          "q": "Un módulo tiene 12 aristas y 10 nodos en su grafo de flujo. ¿Cuál es su complejidad ciclomática?",
          "options": [
            "3",
            "4",
            "12",
            "22"
          ],
          "answer": 1,
          "explain": "V(G) = aristas − nodos + 2 = 12 − 10 + 2 = 4. Indica 4 caminos linealmente independientes."
        },
        {
          "q": "¿Qué mide la complejidad cognitiva que la ciclomática no captura?",
          "options": [
            "El número de clases",
            "El coste de comprensión, penalizando el anidamiento profundo",
            "El tamaño del binario",
            "El acoplamiento entre paquetes"
          ],
          "answer": 1,
          "explain": "Dos funciones con el mismo número de ramas pueden diferir mucho en legibilidad según cuán anidadas estén."
        },
        {
          "q": "Un paquete es usado por 40 paquetes y depende de 2. ¿Qué se concluye?",
          "options": [
            "Es estable y debe permanecer estable; cualquier cambio rompe mucho",
            "Es inestable y debe abstraerse",
            "Tiene un ciclo de dependencias",
            "Su complejidad ciclomática es alta"
          ],
          "answer": 0,
          "explain": "Alta Ca y baja Ce dan inestabilidad cercana a 0: es estable por definición y su cambio tiene alto impacto."
        },
        {
          "q": "¿Cuál de estas es deuda técnica deliberada y prudente?",
          "options": [
            "No diseñar porque no hay tiempo",
            "Implementar sin capas por desconocimiento",
            "Elegir una solución simple a sabiendas, con un plan de revisarla antes de escalar",
            "Duplicar código para ir más rápido sin registrarlo"
          ],
          "answer": 2,
          "explain": "La decisión consciente, con motivo y plan de pago, es deuda sana. El resto es o imprudencia o desconocimiento."
        },
        {
          "q": "¿Por qué la reescritura total es la opción más arriesgada ante un sistema legacy?",
          "options": [
            "Porque cuesta dinero",
            "Porque se pierde el conocimiento tácito codificado en los casos raros y hay que mantener ambos sistemas durante la transición",
            "Porque el lenguaje antiguo es mejor",
            "Porque no permite refactorizar"
          ],
          "answer": 1,
          "explain": "El código viejo contiene reglas de negocio no documentadas. La reingeniería incremental preserva ese conocimiento; la reescritura lo tira y lo redescubre a golpes de incidencia."
        }
      ]
    },
    "sw-m5": {
      "id": "sw-m5",
      "title": "Arquitecturas de referencia, patrones distribuidos y consistencia",
      "level": "intermedio",
      "hours": 6,
      "disciplineOrigin": "software",
      "disciplineOriginName": "Desarrollo y análisis de sistemas de software",
      "disciplineOriginColor": "#3fd18b",
      "objectives": [
        "Describir los estilos arquitectónicos más usados y sus compromisos concretos.",
        "Explicar los patrones que resuelven los problemas que aparecen al distribuir.",
        "Razonar sobre consistencia con CAP y PACELC, e identificar qué exige una operación."
      ],
      "keyPoints": [
        "Hexagonal: el dominio no conoce infraestructura; todo lo externo entra por puertos y adaptadores.",
        "Circuit breaker y bulkhead evitan que un fallo parcial se convierta en caída total.",
        "Saga sustituye la transacción distribuida por transacciones locales con acciones compensatorias.",
        "Outbox resuelve la doble escritura: evento y datos en la misma transacción local.",
        "CAP solo aplica durante la partición; PACELC añade el intercambio latencia/consistencia sin partición.",
        "Idempotencia en toda operación reintentable; reintentos acotados con jitter.",
        "Cada frontera de servicio es una frontera de transacción."
      ],
      "traps": [
        "Citar CAP como 'elige dos de tres': P no es opcional, y fuera de la partición no hay que elegir.",
        "Suponer que los eventos llegan en orden o una sola vez.",
        "Reintentar sin idempotencia, duplicando operaciones que no son repetibles.",
        "Usar una saga donde se necesitaba una transacción local fuerte.",
        "Confundir consistencia eventual con 'sin consistencia': es un modelo con garantías definidas.",
        "Compartir una base de datos entre microservicios: reintroduce el acoplamiento por esquema que se quería eliminar."
      ],
      "resources": [
        {
          "type": "libro",
          "title": "Software Architecture: The Hard Parts",
          "author": "Ford, Richards, Sadalage & Dehghani",
          "note": "El mejor texto sobre decisiones distribuidas, sagas, contratos y trade-offs. Muy alineado con preguntas de posgrado.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Designing Data-Intensive Applications",
          "author": "Martin Kleppmann",
          "note": "La referencia sobre consistencia, replicación y PACELC. Los capítulos 5, 7 y 9 son los relevantes aquí.",
          "url": ""
        },
        {
          "type": "paper",
          "title": "Sagas",
          "author": "Garcia-Molina & Salem (1987)",
          "note": "El artículo que propuso las sagas para transacciones de larga duración. Sorprendentemente vigente.",
          "url": ""
        },
        {
          "type": "paper",
          "title": "Life Beyond Distributed Transactions",
          "author": "Pat Helland (2007)",
          "note": "Explica por qué la transacción distribuida no escala y cómo se vive sin ella.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Patterns of Enterprise Application Architecture",
          "author": "Martin Fowler",
          "note": "Catálogo base de patrones de dominio y de acceso a datos.",
          "url": ""
        }
      ],
      "lesson": "\n<h4>Del diseño modular a la arquitectura de referencia</h4>\n<p>Una <strong>arquitectura de referencia</strong> es una plantilla probada para un tipo de sistema. Reduce decisiones repetidas, pero hay que entender su compromiso, no aplicarla por costumbre.</p>\n<table>\n  <tr><th>Estilo</th><th>Regla de dependencia</th><th>Compromiso</th></tr>\n  <tr><td>Capas (n-capas)</td><td>Una capa solo habla con la inmediatamente inferior</td><td>Simple y testeable; tiende a crear capas vacías que solo reenvían</td></tr>\n  <tr><td>Hexagonal (puertos y adaptadores)</td><td>El dominio no depende de nada; la infraestructura depende del dominio</td><td>Dominio aislado y testeable sin base de datos; exige disciplina y mapeos</td></tr>\n  <tr><td>Microkernel / plugins</td><td>El núcleo define puntos de extensión</td><td>Extensible sin recompilar; el contrato de extensión debe ser muy estable</td></tr>\n  <tr><td>Tuberías y filtros</td><td>Cada etapa transforma y pasa</td><td>Composición y reutilización; malo para interacción intensiva</td></tr>\n  <tr><td>Orientado a eventos</td><td>Productores publican, consumidores reaccionan</td><td>Desacopla y escala; el orden no está garantizado y depurar es difícil</td></tr>\n  <tr><td>Microservicios</td><td>Cada servicio es dueño de sus datos</td><td>Despliegue y escalado independientes; a cambio, hay que resolver la distribución</td></tr>\n</table>\n<p>La idea más útil de la arquitectura hexagonal es de Parnas y Cockburn: <strong>el dominio de negocio no debe conocer la base de datos, el framework ni el protocolo</strong>. Todo lo externo entra por un puerto con adaptadores intercambiables. Si mañana cambias PostgreSQL por otro motor, el dominio no se toca.</p>\n\n<h4>Microservicios: lo que la palabra esconde</h4>\n<p>Repartir un sistema en servicios no elimina la complejidad: la convierte en complejidad de red, de datos y de operación. Estos son los patrones que resuelven cada problema real:</p>\n<ul>\n  <li><strong>Puerta de enlace (API gateway):</strong> punto único de entrada que enruta, autentica y limita tasa. Evita que el cliente conozca la topología interna.</li>\n  <li><strong>Descubrimiento de servicios:</strong> los servicios cambian de dirección con el despliegue; el registro y descubrimiento resuelve el direccionamiento dinámico.</li>\n  <li><strong>Cortocircuito (circuit breaker):</strong> si un servicio remoto falla repetidamente, se deja de llamar durante un tiempo. Evita que un fallo parcial se propague en cascada y agote los hilos del llamador.</li>\n  <li><strong>Mamparo (bulkhead):</strong> aislar los recursos por dependencia para que el agotamiento de uno no hunda los demás. Igual que los compartimentos estancos de un barco.</li>\n  <li><strong>Saga:</strong> una transacción de negocio que abarca varios servicios se ejecuta como una secuencia de transacciones locales, cada una con su <em>acción compensatoria</em>. No hay atomicidad distribuida: hay compensación.</li>\n  <li><strong>Bandeja de salida (outbox):</strong> para publicar un evento y escribir en la base de datos de forma consistente, se escribe el evento en la misma transacción local y un proceso aparte lo publica. Resuelve el problema de \"¿qué pasa si el commit tiene éxito y la publicación falla?\".</li>\n  <li><strong>CQRS:</strong> separar el modelo de escritura del de lectura. Permite optimizar cada uno por separado, a cambio de consistencia eventual entre ambos.</li>\n  <li><strong>Captura de cambios (CDC) y abastecimiento de eventos:</strong> propagar cambios de datos como flujo de eventos para mantener proyecciones y cachés al día.</li>\n</ul>\n<div class=\"callout warn\"><div class=\"ct\">La pregunta que decide todo</div><p>Antes de distribuir, pregúntate si cada operación puede tolerar <strong>consistencia eventual</strong>. Si la respuesta es no (por ejemplo, un saldo o un cupo), entonces esa parte necesita transacciones locales fuertes y probablemente no debe partirse.</p></div>\n\n<h4>CAP no es lo que se suele decir</h4>\n<p>El teorema CAP dice que ante una <strong>partición de red</strong> (P) un sistema distribuido debe elegir entre <strong>consistencia linealizable</strong> (C) y <strong>disponibilidad</strong> (A). Tres precisiones que se preguntan:</p>\n<ul>\n  <li>Solo aplica <em>durante</em> una partición. Sin partición puedes tener ambas, y la partición no es opcional: las redes fallan, así que P no se elige.</li>\n  <li>La elección real es qué degradar cuando la partición ocurre: o rechazas operaciones (CP, sacrificas disponibilidad) o aceptas datos posiblemente obsoletos (AP, sacrificas consistencia).</li>\n  <li><strong>PACELC</strong> completa el análisis añadiendo el caso sin partición: si hay partición, C o A; <strong>si no la hay (E, else), latencia o consistencia</strong>. Esto explica decisiones reales: mantener la consistencia cuesta coordinación, y la coordinación cuesta latencia.</li>\n</ul>\n<p>Distinguir los modelos de consistencia intermedios evita discusiones estériles: <strong>linealizable</strong> (como una única copia), <strong>secuencial</strong> (orden global pero no en tiempo real), <strong>causal</strong> (respeta relaciones de causa) y <strong>de lectura de las propias escrituras</strong>. Muchos sistemas reales ofrecen <em>lecturas monotónicas</em> o <em>consistencia de sesión</em>, que suele ser suficiente para la interfaz de usuario.</p>\n\n<h4>Contratos, versionado e idempotencia</h4>\n<p>En un sistema distribuido, la interfaz es un contrato público que no puedes romper sin romper a alguien. Reglas operativas:</p>\n<ul>\n  <li><strong>Compatibilidad hacia atrás primero:</strong> añadir campos opcionales es seguro; quitarlos o cambiar su significado no lo es.</li>\n  <li><strong>Versionar el contrato</strong> (en la ruta, en el esquema de eventos o en el encabezado) y mantener dos versiones durante una ventana de transición.</li>\n  <li><strong>Idempotencia obligatoria en operaciones reintentables.</strong> Todo reintento existe porque la red no distingue \"no llegó\" de \"llegó y no se pudo confirmar\". Un identificador de operación que el servidor recuerde convierte un duplicado en un no-op.</li>\n  <li><strong>Reintentos con retroceso exponencial y jitter</strong>, y siempre acotados. Sin límite, un reintento sincronizado de todos los clientes remata a un servicio que se estaba recuperando (tormenta de reintentos).</li>\n</ul>\n<p>Este módulo se cierra con una regla de criterio para el examen y para la vida: <strong>cada frontera de servicio es una frontera de transacción, y cada frontera de transacción es un lugar donde la consistencia deja de ser gratis</strong>. Distribuir es una decisión de arquitectura precisamente porque es cara de revertir.</p>\n",
      "quiz": [
        {
          "q": "¿Qué afirma exactamente el teorema CAP?",
          "options": [
            "Que hay que elegir dos de tres siempre",
            "Que durante una partición de red hay que elegir entre consistencia linealizable y disponibilidad",
            "Que la consistencia es imposible en distribuido",
            "Que las particiones se pueden evitar con buen diseño"
          ],
          "answer": 1,
          "explain": "La elección solo se plantea mientras dura la partición. Sin partición se puede tener consistencia y disponibilidad; y la partición no es opcional, porque las redes fallan."
        },
        {
          "q": "Una operación debe crear un pedido y publicar un evento sin riesgo de que una parte tenga éxito y la otra no. ¿Qué patrón aplica?",
          "options": [
            "Saga",
            "Bandeja de salida (outbox)",
            "Circuit breaker",
            "CQRS"
          ],
          "answer": 1,
          "explain": "Outbox escribe el evento y los datos en la misma transacción local; un proceso posterior publica, eliminando la doble escritura."
        },
        {
          "q": "¿Para qué sirve el patrón circuit breaker?",
          "options": [
            "Para balancear carga entre servicios",
            "Para dejar de llamar a una dependencia que falla repetidamente y evitar la caída en cascada",
            "Para caché de respuestas",
            "Para cifrar las comunicaciones"
          ],
          "answer": 1,
          "explain": "Sin él, un servicio lento agota los hilos del llamador y propaga el fallo. El cortocircuito corta la llamada y da tiempo a la recuperación."
        },
        {
          "q": "PACELC añade al análisis de CAP:",
          "options": [
            "Un tercer eje de seguridad",
            "Que sin partición también hay un compromiso entre latencia y consistencia",
            "Que la partición es evitable",
            "Que la disponibilidad no importa"
          ],
          "answer": 1,
          "explain": "El 'else' (sin partición) plantea latencia frente a consistencia: mantener consistencia exige coordinación, y coordinar cuesta tiempo."
        },
        {
          "q": "Un cliente reintenta una petición de pago y el servidor no la registra como idempotente. ¿Qué ocurre?",
          "options": [
            "Nada, el reintento se ignora",
            "Puede ejecutar el cobro dos veces, porque la red no distingue 'no llegó' de 'llegó sin confirmar'",
            "El servidor devuelve error siempre",
            "Se pierde la primera petición"
          ],
          "answer": 1,
          "explain": "Es el motivo por el que la idempotencia es requisito en toda operación reintentable: se necesita una clave de operación que el servidor recuerde."
        },
        {
          "q": "Dos microservicios escriben en la misma tabla de la misma base de datos. ¿Cuál es el problema?",
          "options": [
            "Ninguno, es eficiente",
            "Reintroduce el acoplamiento por esquema: un cambio de esquema obliga a coordinar ambos despliegues y rompe la independencia",
            "Consume más memoria",
            "Impide usar transacciones"
          ],
          "answer": 1,
          "explain": "Compartir datos acopla los ciclos de vida: se pierde justamente la propiedad por la que se eligió microservicios."
        }
      ]
    },
    "sw-m6": {
      "id": "sw-m6",
      "title": "DevOps, integración y entrega continua, y operación en producción",
      "level": "avanzado",
      "hours": 5,
      "disciplineOrigin": "software",
      "disciplineOriginName": "Desarrollo y análisis de sistemas de software",
      "disciplineOriginColor": "#3fd18b",
      "objectives": [
        "Diseñar una cadena de integración y entrega continua con sus etapas y puertas de calidad.",
        "Explicar los indicadores que miden el rendimiento de entrega y qué los mejora.",
        "Distinguir SLI, SLO y SLA, y usar presupuestos de error para decidir."
      ],
      "keyPoints": [
        "CI = integrar y verificar siempre; entrega continua = siempre desplegable; despliegue continuo = sin intervención.",
        "La cadena se ordena por coste creciente para fallar rápido y barato.",
        "Una prueba intermitente es peor que ninguna prueba.",
        "Desplegar no es liberar: los interruptores de funcionalidad desacoplan ambos.",
        "Azul-verde da reversión inmediata; canario acota el riesgo midiendo.",
        "SLI mide, SLO se promete internamente, SLA se contrata y es más laxo.",
        "Presupuesto de error: convierte la discusión estabilidad/velocidad en una decisión con datos.",
        "DORA: velocidad y estabilidad mejoran juntas, no son un compromiso.",
        "Servidores inmutables: se reemplazan, no se reparan."
      ],
      "traps": [
        "Confundir entrega continua con despliegue continuo.",
        "Alertar sobre causas en lugar de sobre síntomas que afectan al usuario (fatiga de alertas).",
        "Definir el SLA igual que el SLO o más estricto.",
        "Guardar todos los registros con todo el detalle: coste sin señal.",
        "Ignorar la compatibilidad entre versiones durante un despliegue rodante.",
        "Tratar la velocidad y la estabilidad como un compromiso inevitable."
      ],
      "resources": [
        {
          "type": "libro",
          "title": "Accelerate",
          "author": "Forsgren, Humble & Kim",
          "note": "El estudio empírico de DORA. Los cuatro indicadores y las capacidades que los predicen son material preguntable directo.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Continuous Delivery",
          "author": "Humble & Farley",
          "note": "El texto de referencia sobre diseño de cadenas de despliegue y liberación.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Site Reliability Engineering",
          "author": "Beyer, Jones, Petoff & Murphy (Google)",
          "note": "Gratuito en línea. El origen de SLI/SLO y del presupuesto de error.",
          "url": "https://sre.google/sre-book/table-of-contents/"
        },
        {
          "type": "paper",
          "title": "The Site Reliability Workbook",
          "author": "Google SRE",
          "note": "Continuación práctica del anterior, con casos de implantación de SLO.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Release It!",
          "author": "Michael Nygard",
          "note": "Patrones de estabilidad en producción: cortocircuitos, mamparos, límites. Muy útil para preguntas de diseño resiliente.",
          "url": ""
        }
      ],
      "lesson": "\n<h4>De la integración continua a la entrega continua</h4>\n<p>Tres prácticas que se confunden y conviene separar:</p>\n<ul>\n  <li><strong>Integración continua (CI):</strong> cada cambio se integra en la rama principal varias veces al día y se verifica automáticamente (compilar, pruebas, análisis estático). El objetivo es que la rama principal esté siempre sana.</li>\n  <li><strong>Entrega continua (CD):</strong> el artefacto está siempre en condiciones de desplegarse a producción, pero el despliegue lo aprueba una persona.</li>\n  <li><strong>Despliegue continuo:</strong> cada cambio que pasa la cadena llega a producción sin intervención humana. Exige mucha confianza en la cadena y buenas prácticas de liberación progresiva.</li>\n</ul>\n<p>Una cadena típica, en orden de coste creciente y de valor decreciente de la señal: compilación y análisis estático → pruebas unitarias → pruebas de integración y contrato → pruebas de aceptación → empaquetado e imagen inmutable → despliegue a preproducción → pruebas de humo y carga → liberación progresiva. La regla de oro del diseño de la cadena es <strong>fallar rápido y barato</strong>: lo que tarda segundos va antes que lo que tarda media hora.</p>\n<p>Un detalle que separa a quien ha operado de quien no: la <strong>prueba que falla de forma intermitente</strong> (flaky) es peor que ninguna, porque enseña al equipo a ignorar el rojo. Se cuarentenan y se arreglan, no se reintentan hasta que pasan.</p>\n\n<h4>Estrategias de liberación</h4>\n<table>\n  <tr><th>Estrategia</th><th>Cómo funciona</th><th>Ventaja y coste</th></tr>\n  <tr><td>Recreación</td><td>Se apaga la versión vieja y se levanta la nueva</td><td>Simple; implica interrupción del servicio</td></tr>\n  <tr><td>Despliegue en rampa / rodante</td><td>Se sustituyen instancias por lotes</td><td>Sin interrupción; conviven dos versiones, cuidado con la compatibilidad</td></tr>\n  <tr><td>Azul-verde</td><td>Dos entornos completos; se conmuta el tráfico</td><td>Reversión inmediata; duplica infraestructura</td></tr>\n  <tr><td>Canario</td><td>Un porcentaje pequeño del tráfico usa la versión nueva</td><td>Riesgo acotado y medible; requiere observabilidad y enrutado fino</td></tr>\n  <tr><td>Interruptores de funcionalidad</td><td>El código está desplegado pero desactivado</td><td>Desacopla despliegue de liberación; hay que limpiar los interruptores obsoletos</td></tr>\n</table>\n<p>La distinción clave que se pregunta: <strong>desplegar no es liberar</strong>. Con interruptores de funcionalidad, el código puede estar en producción sin estar activo, y activar una funcionalidad es una decisión de negocio, no técnica. Eso permite revertir en segundos sin volver a desplegar.</p>\n\n<h4>Infraestructura como código e inmutabilidad</h4>\n<p>La infraestructura se describe en archivos versionados (Terraform, Ansible, manifiestos declarativos) y se recrea en lugar de repararse. Ventajas: entornos reproducibles, revisión por pares de los cambios de infraestructura, y ausencia de \"servidores mascota\" que nadie se atreve a tocar. El principio de <strong>servidor inmutable</strong> dice que no se entra a arreglar una instancia: se reemplaza por una nueva construida desde la definición. De ahí que los contenedores encajen tan bien: el artefacto es idéntico en todas las etapas.</p>\n\n<h4>Observabilidad: los tres pilares y su uso</h4>\n<ul>\n  <li><strong>Métricas:</strong> series numéricas agregadas (latencia, tasa de error, saturación, tráfico, el conjunto conocido como <em>las cuatro señales doradas</em>). Baratas, ideales para alertar.</li>\n  <li><strong>Registros (logs):</strong> eventos discretos con contexto. Imprescindibles para investigar, caros si se guardan todos con todo el detalle.</li>\n  <li><strong>Trazas distribuidas:</strong> el recorrido de una petición por varios servicios, con identificador de correlación. Sin esto, diagnosticar latencia en distribuido es adivinar.</li>\n</ul>\n<p>La diferencia entre monitoreo y observabilidad es de intención: monitoreo responde a preguntas que ya sabías hacer (¿está caído?); observabilidad permite responder preguntas nuevas sobre el sistema sin desplegar código nuevo.</p>\n\n<h4>SLI, SLO, SLA y el presupuesto de error</h4>\n<ul>\n  <li><strong>SLI (indicador):</strong> lo que mides. \"Proporción de peticiones con latencia por debajo de 300 ms\".</li>\n  <li><strong>SLO (objetivo):</strong> el valor que te propones. \"99.9% de las peticiones en el mes\".</li>\n  <li><strong>SLA (acuerdo):</strong> el contrato con consecuencia contractual. Siempre <em>más laxo</em> que el SLO: si el SLO se incumple, se actúa; si el SLA se incumple, se paga.</li>\n</ul>\n<p>El <strong>presupuesto de error</strong> es la idea que cambia la cultura: si tu SLO es 99.9%, dispones de un 0.1% de fallo al mes para gastar. Mientras quede presupuesto, se puede arriesgar (desplegar más rápido, probar en producción); cuando se agota, se congela el cambio y se prioriza la estabilidad. Convierte la discusión entre desarrollo y operaciones en una decisión con datos en lugar de una pelea por el miedo.</p>\n\n<h4>Los cuatro indicadores que importan</h4>\n<p>La investigación empírica sobre equipos de alto rendimiento (proyecto DORA, replicado en varios estudios) encontró que el rendimiento de entrega se mide con cuatro indicadores, y que <strong>velocidad y estabilidad no son un compromiso: mejoran juntas</strong>. Esto contradice la creencia de que para ir rápido hay que aceptar más fallos.</p>\n<pre><code>Velocidad:  1. Frecuencia de despliegue\n            2. Tiempo desde el commit hasta produccion (lead time for changes)\n\nEstabilidad: 3. Tasa de fallo en los cambios (cambios que causan degradacion)\n             4. Tiempo de restauracion del servicio (MTTR)</code></pre>\n<p>Y las capacidades que predicen esos resultados son técnicas y culturales a la vez: integración y entrega continuas, tronco único con ramas de vida corta, automatización de pruebas, arquitectura desacoplada (poder desplegar un componente sin desplegar todo), trabajo en lotes pequeños, y una cultura de aprendizaje sin culpa.</p>\n<div class=\"callout\"><div class=\"ct\">Análisis sin culpa</div><p>Un postmortem útil responde a <strong>qué condiciones permitieron el fallo</strong>, no a quién se equivocó. Los sistemas complejos fallan por combinaciones de factores; buscar un culpable garantiza que la próxima vez nadie reporte el problema a tiempo. Se documenta la línea de tiempo, el impacto, la causa contribuyente y las acciones con responsable y fecha.</p></div>\n",
      "quiz": [
        {
          "q": "¿Cuál es la diferencia entre entrega continua y despliegue continuo?",
          "options": [
            "Son sinónimos",
            "En la entrega continua el artefacto siempre es desplegable pero una persona aprueba el paso a producción; en el despliegue continuo no hay intervención",
            "El despliegue continuo no usa pruebas",
            "La entrega continua solo aplica a móviles"
          ],
          "answer": 1,
          "explain": "La diferencia está en si existe una aprobación humana antes de producción. Ambas exigen que la cadena esté siempre verde."
        },
        {
          "q": "Un equipo oculta el despliegue de una funcionalidad detrás de un interruptor. ¿Qué gana?",
          "options": [
            "Menos código",
            "Poder desplegar sin liberar y activar o desactivar en segundos sin volver a desplegar",
            "Evitar las pruebas",
            "Reducir el tamaño del binario"
          ],
          "answer": 1,
          "explain": "El interruptor desacopla el acto técnico de desplegar del acto de negocio de liberar, y permite revertir de inmediato."
        },
        {
          "q": "El SLO de disponibilidad es 99.9% mensual. ¿Qué es el presupuesto de error y para qué sirve?",
          "options": [
            "El dinero reservado para incidencias",
            "El 0.1% de fallo disponible; mientras quede, se puede arriesgar en cambios, y al agotarse se prioriza la estabilidad",
            "El número de alertas permitidas",
            "El tiempo máximo de una interrupción"
          ],
          "answer": 1,
          "explain": "Convierte las decisiones de velocidad contra estabilidad en una decisión basada en datos en lugar de en miedo."
        },
        {
          "q": "Un SLA contractual se fija más estricto que el SLO interno. ¿Qué consecuencia tiene?",
          "options": [
            "Ninguna",
            "Que se incumplirá el SLA antes que el SLO, con penalizaciones, sin haber tenido margen para reaccionar",
            "Mejora la disponibilidad",
            "Reduce el coste"
          ],
          "answer": 1,
          "explain": "El SLA debe ser más laxo: es la red de seguridad contractual, no el objetivo operativo del equipo."
        },
        {
          "q": "¿Qué encontró el proyecto DORA sobre velocidad y estabilidad?",
          "options": [
            "Son un compromiso: más velocidad implica más fallos",
            "Se correlacionan positivamente: los equipos que despliegan más seguido también fallan menos y se recuperan antes",
            "Solo importa la velocidad",
            "Solo importa la estabilidad"
          ],
          "answer": 1,
          "explain": "Las prácticas que aumentan la frecuencia de despliegue (lotes pequeños, automatización, arquitectura desacoplada) también reducen el riesgo de cada cambio."
        },
        {
          "q": "¿Por qué una prueba intermitente se considera peor que no tenerla?",
          "options": [
            "Porque consume recursos",
            "Porque enseña al equipo a ignorar el resultado en rojo y destruye la confianza en la cadena",
            "Porque tarda mucho",
            "Porque ocupa disco"
          ],
          "answer": 1,
          "explain": "Una vez que el rojo deja de significar algo, la cadena pierde su función de puerta de calidad y los defectos pasan a producción."
        }
      ]
    },
    "sw-m7": {
      "id": "sw-m7",
      "title": "Especificación formal y verificación de software",
      "level": "avanzado",
      "hours": 6,
      "disciplineOrigin": "software",
      "disciplineOriginName": "Desarrollo y análisis de sistemas de software",
      "disciplineOriginColor": "#3fd18b",
      "objectives": [
        "Escribir contratos con precondiciones, postcondiciones e invariantes y razonar con lógica de Hoare.",
        "Explicar qué aporta la verificación de modelos y qué garantiza frente a las pruebas.",
        "Reconocer los límites teóricos de la verificación automática y elegir la técnica según el riesgo."
      ],
      "keyPoints": [
        "Las pruebas muestran presencia de errores, no ausencia: los métodos formales atacan la corrección universal.",
        "Contrato: precondición (obliga al cliente), postcondición (garantiza el módulo), invariante (estado observable).",
        "El invariante de clase solo debe cumplirse en los puntos de observación externa.",
        "Lógica de Hoare: {P} S {Q}; la asignación se razona sustituyendo hacia atrás.",
        "El invariante de bucle demuestra corrección parcial; la función variante, terminación.",
        "LTL lineal y CTL arborescente expresan seguridad, vivacidad y alcanzabilidad.",
        "La verificación de modelos es exhaustiva sobre el modelo y devuelve contraejemplos.",
        "Explosión de estados: la búsqueda acotada no demuestra ausencia de error.",
        "Interpretación abstracta: sólida e incompleta, por el teorema de Rice."
      ],
      "traps": [
        "Afirmar que un sistema verificado formalmente carece de errores: se verifica el modelo o una especificación, y una especificación equivocada produce un sistema verificado que no resuelve el problema.",
        "Confundir corrección parcial (si termina, hace lo correcto) con terminación.",
        "Exigir que el invariante de clase se cumpla durante todo el método.",
        "Creer que la verificación de modelos prueba programas escritos en el lenguaje de producción, en lugar de un modelo.",
        "Interpretar 'sin contraejemplo hasta profundidad k' como demostración de corrección.",
        "Aplicar métodos formales a todo el sistema en vez de a los componentes de riesgo alto."
      ],
      "resources": [
        {
          "type": "libro",
          "title": "The Science of Programming",
          "author": "David Gries",
          "note": "El desarrollo clásico de la lógica de Hoare y del razonamiento con invariantes de bucle.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Principles of Model Checking",
          "author": "Baier & Katoen",
          "note": "El texto de referencia de LTL, CTL y algoritmos de verificación. Exigente pero completo.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Software Abstractions: Logic, Language, and Analysis",
          "author": "Daniel Jackson",
          "note": "El libro de Alloy. Excelente para aprender a encontrar contraejemplos con poco esfuerzo.",
          "url": ""
        },
        {
          "type": "paper",
          "title": "An Axiomatic Basis for Computer Programming",
          "author": "C. A. R. Hoare (1969)",
          "note": "El artículo fundacional de la lógica de Hoare. Sorprendentemente legible.",
          "url": ""
        },
        {
          "type": "paper",
          "title": "Abstract Interpretation: A Unified Lattice Model",
          "author": "Patrick Cousot & Radhia Cousot (1977)",
          "note": "El origen del análisis estático moderno por interpretación abstracta.",
          "url": ""
        }
      ],
      "lesson": "\n<h4>Por qué las pruebas no bastan</h4>\n<p>Las pruebas muestran la presencia de errores, nunca su ausencia. Dijkstra lo formuló sin rodeos: el testing puede demostrar que hay errores, jamás que no los hay. Un sistema de voto, un control de reactor o un protocolo de consenso no se aceptan porque \"pasan los tests\": se exige un argumento de corrección sobre <em>todos</em> los comportamientos posibles. Aquí entran los métodos formales, que son técnicas basadas en matemáticas para especificar y verificar.</p>\n<p>Y conviene decirlo desde el principio para no vender humo: <strong>la verificación formal es cara y no es aplicable a todo</strong>. El teorema de Rice (módulo de fundamentos) demuestra que ninguna herramienta puede ser a la vez correcta, completa y terminante para propiedades semánticas no triviales. La pregunta profesional no es \"¿debería usar métodos formales?\" sino \"¿en qué componente el coste del fallo justifica el coste de la prueba?\".</p>\n\n<h4>Contratos: la forma más barata de formalizar</h4>\n<p>Un <strong>contrato</strong> asocia a cada operación tres obligaciones:</p>\n<ul>\n  <li><strong>Precondición:</strong> lo que el llamador debe garantizar. Si no se cumple, el comportamiento no está definido: el error es del cliente.</li>\n  <li><strong>Postcondición:</strong> lo que el módulo garantiza si la precondición se cumplió.</li>\n  <li><strong>Invariante:</strong> propiedad que se cumple en todo estado observable externamente, antes y después de cada operación pública (pero no necesariamente durante).</li>\n</ul>\n<pre><code>/* Busqueda binaria sobre un arreglo ordenado */\nrequiere:  a esta ordenado de forma no decreciente y 0 &lt;= n\nasegura:   (existe i en [0,n) con a[i] = x  y  devuelve i)\n           o bien (no existe tal i  y  devuelve -1)</code></pre>\n<p>El valor práctico es doble: documenta con precisión y, si el lenguaje lo permite (JML en Java, Eiffel, contratos y aserciones en muchos lenguajes), se comprueba en ejecución. Detalle de examen: <strong>el invariante de clase no tiene por qué cumplirse a mitad de un método</strong>; solo en los puntos de observación externa. Confundirlo lleva a escribir invariantes imposibles de mantener.</p>\n\n<h4>Lógica de Hoare</h4>\n<p>La lógica de Hoare formaliza el razonamiento sobre programas imperativos con tripletes:</p>\n<pre><code>{P} S {Q}\nP = precondicion (aserción sobre el estado antes)\nS = sentencia o programa\nQ = postcondicion (aserción sobre el estado despues)\n\nRegla de la asignacion (hacia atras, sustituyendo):\n   { Q[x := e] }  x := e  { Q }\nEjemplo: { x + 1 &gt; 0 }  x := x + 1  { x &gt; 0 }\n\nRegla de la composicion:\n   {P} S1 {R}   y   {R} S2 {Q}      =&gt;     {P} S1; S2 {Q}\n\nRegla de la iteracion (invariante I que se conserva):\n   {I ^ B} S {I}   =&gt;   {I} while B do S od {I ^ ¬B}</code></pre>\n<p>El <strong>invariante de bucle</strong> es la herramienta central: una aserción que es cierta antes del bucle, se conserva en cada iteración y, junto con la negación de la condición, permite concluir la postcondición. Toda la corrección de un algoritmo iterativo se demuestra con él; y a la vez, un invariante débil explica por qué un algoritmo es incorrecto. La <strong>función variante</strong> (una expresión entera no negativa que decrece en cada iteración) demuestra la terminación.</p>\n\n<h4>Verificación de modelos</h4>\n<p>En lugar de razonar sobre el código, se construye un <strong>modelo</strong> abstracto del sistema y se exploran exhaustivamente sus estados para comprobar propiedades expresadas en <strong>lógica temporal</strong>:</p>\n<ul>\n  <li><strong>LTL</strong> (lógica temporal lineal): el tiempo es una secuencia de estados. Se expresa \"siempre P\", \"finalmente Q\", \"P hasta Q\".</li>\n  <li><strong>CTL</strong> (lógica temporal arborescente): el tiempo se ramifica; se cuantifica sobre caminos con \"en todos los caminos\" y \"existe un camino\".</li>\n</ul>\n<p>Propiedades típicas que se comprueban: <strong>seguridad</strong> (\"nunca ocurre algo malo\": jamás dos procesos en la sección crítica), <strong>vivacidad</strong> (\"tarde o temprano ocurre algo bueno\": toda petición se atiende) y <strong>alcanzabilidad</strong> (\"este estado es inalcanzable\": el sistema no llega a interbloqueo).</p>\n<p>La ventaja sobre las pruebas: la exploración es exhaustiva sobre el modelo, así que encuentra trazas de error que un test no habría producido, y las devuelve como contraejemplo ejecutable. Herramientas que conviene poder nombrar: SPIN (LTL sobre procesos concurrentes), NuSMV y TLA+, y <strong>Alloy</strong>, que es ligero y encuentra contraejemplos sobre invariantes estructurales con lógica de primer orden y búsqueda acotada. Los asistentes de pruebas interactivos (Coq, Isabelle, Dafny) van más allá y permiten verificación deductiva completa, a cambio de esfuerzo humano considerable.</p>\n<div class=\"callout warn\"><div class=\"ct\">El límite del model checking</div><p>La exploración exhaustiva sufre el <strong>problema de la explosión de estados</strong>: el número de estados crece exponencialmente con las variables concurrentes. Se mitiga con abstracción, reducción de orden parcial, simetrías y búsqueda acotada, pero el resultado de una búsqueda acotada es \"no encontré error hasta esta profundidad\", <strong>no</strong> \"no hay error\". Un model check sin error es evidencia fuerte, no una demostración.</p></div>\n\n<h4>Análisis estático e interpretación abstracta</h4>\n<p>El análisis estático moderno es una forma industrial de estas ideas. La <strong>interpretación abstracta</strong> ejecuta el programa sobre dominios abstractos (signos, intervalos, formas de las estructuras) en lugar de valores concretos, garantizando que el resultado engloba todos los comportamientos reales. El analizador que demuestra que un índice no se sale de rango, o que una variable nunca es nula en ese punto, se apoya en este marco. Propiedades de un analizador útil: <strong>sólido</strong> (si dice \"seguro\", lo es) y típicamente incompleto (puede reportar falsos positivos). Es exactamente el compromiso que el teorema de Rice hace inevitable.</p>\n<p>Criterio para el examen: los métodos formales se eligen por <strong>riesgo del componente</strong>, no por toda la aplicación. Protocolos de consenso, algoritmos de asignación de recursos, controladores críticos y algoritmos criptográficos son candidatos claros; una pantalla de listado no lo es.</p>\n",
      "quiz": [
        {
          "q": "En un contrato, ¿a quién obliga la precondición?",
          "options": [
            "Al módulo, que debe cumplirla siempre",
            "Al llamador: si no la satisface, el comportamiento no está definido y el error es suyo",
            "A nadie, es informativa",
            "Al compilador"
          ],
          "answer": 1,
          "explain": "La precondición es una obligación del cliente y una liberación para el módulo, que puede asumirla cierta."
        },
        {
          "q": "¿Qué demuestra un invariante de bucle correctamente elegido, junto con la negación de la condición?",
          "options": [
            "La terminación del bucle",
            "La corrección parcial: si el bucle termina, la postcondición se cumple",
            "El rendimiento asintótico",
            "La ausencia de excepciones"
          ],
          "answer": 1,
          "explain": "El invariante da corrección parcial. La terminación se demuestra aparte, con una función variante que decrece en cada iteración."
        },
        {
          "q": "Un verificador de modelos no encuentra contraejemplos y el análisis fue acotado a profundidad 20. ¿Qué se concluye?",
          "options": [
            "El sistema es correcto",
            "No hay error alcanzable en 20 pasos; no es una demostración de corrección",
            "El modelo es incorrecto",
            "Hay error pero no se ve"
          ],
          "answer": 1,
          "explain": "La búsqueda acotada es evidencia, no prueba. La corrección requiere exploración exhaustiva o verificación deductiva."
        },
        {
          "q": "¿Qué expresa la propiedad de vivacidad en lógica temporal?",
          "options": [
            "Que nunca ocurre algo malo",
            "Que tarde o temprano ocurre algo bueno, como que toda petición acabe atendida",
            "Que un estado es inalcanzable",
            "Que el sistema termina siempre"
          ],
          "answer": 1,
          "explain": "Seguridad = nunca algo malo; vivacidad = finalmente algo bueno. Interbloqueo y hambruna se detectan con vivacidad."
        },
        {
          "q": "¿Por qué un analizador estático serio puede reportar falsos positivos?",
          "options": [
            "Por errores de implementación",
            "Porque el teorema de Rice implica que no puede ser correcto, completo y terminante a la vez; elige ser sólido e incompleto",
            "Porque el hardware falla",
            "Porque le faltan pruebas unitarias"
          ],
          "answer": 1,
          "explain": "Ser sólido (sin falsos negativos) obliga a ser conservador, lo que produce falsos positivos en los casos límite."
        },
        {
          "q": "Se verifica formalmente una especificación y se demuestra el sistema correcto, pero el sistema no resuelve el problema del usuario. ¿Qué falló?",
          "options": [
            "La verificación",
            "La validación: la especificación no capturaba la necesidad real",
            "El model checker",
            "La lógica temporal"
          ],
          "answer": 1,
          "explain": "La verificación formal garantiza que el software cumple la especificación. Si la especificación está equivocada, se obtiene un sistema verificado e inútil."
        }
      ]
    },
    "sw-m8": {
      "id": "sw-m8",
      "title": "Evolución, mantenimiento y reingeniería de sistemas",
      "level": "avanzado",
      "hours": 5,
      "disciplineOrigin": "software",
      "disciplineOriginName": "Desarrollo y análisis de sistemas de software",
      "disciplineOriginColor": "#3fd18b",
      "objectives": [
        "Clasificar las actividades de mantenimiento y explicar las leyes de Lehman en términos prácticos.",
        "Planificar la modernización de un sistema legacy sin reescribirlo desde cero.",
        "Aplicar ingeniería inversa y análisis de impacto con criterio económico."
      ],
      "keyPoints": [
        "Mantenimiento: correctivo, adaptativo, perfectivo y preventivo; solo el primero es por defectos.",
        "Lehman: la complejidad y la degradación de calidad son la tendencia natural si no se invierte en contra.",
        "La familiaridad organizativa limita la tasa de cambio que una organización puede absorber.",
        "Minería de repositorios: cruzar frecuencia de cambio con complejidad localiza el código problemático.",
        "Existe acoplamiento que solo se ve en los cambios conjuntos, no en el código.",
        "La higuera estranguladora es la estrategia por defecto de modernización; la reescritura total, el último recurso.",
        "El sistema legacy codifica casos raros no documentados: por eso es lento y por eso la reescritura es arriesgada.",
        "El coste del cambio depende del acoplamiento y de la ausencia de pruebas, no del tamaño."
      ],
      "traps": [
        "Definir el mantenimiento como corrección de errores: solo una de las cuatro categorías lo es.",
        "Proponer la reescritura completa como primera opción ante un sistema difícil.",
        "Usar la complejidad del código como único criterio de prioridad, ignorando la frecuencia de cambio.",
        "Suponer que un sistema 'congelado' se conserva: se degrada por evolución del entorno.",
        "Estimar el coste del cambio por líneas de código en lugar de por acoplamiento y cobertura.",
        "Migrar la funcionalidad y dejar el modelo de datos para después: el esquema suele ser la verdadera atadura."
      ],
      "resources": [
        {
          "type": "libro",
          "title": "Working Effectively with Legacy Code",
          "author": "Michael Feathers",
          "note": "El texto práctico de referencia para meter pruebas en código sin pruebas y poder cambiarlo.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Software Design X-Rays",
          "author": "Adam Tornhill",
          "note": "Minería de repositorios aplicada: cómo encontrar el código que duele cruzando cambios y complejidad.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Refactoring: Improving the Design of Existing Code",
          "author": "Martin Fowler",
          "note": "El catálogo de transformaciones seguras y el criterio de cuándo aplicarlas.",
          "url": ""
        },
        {
          "type": "paper",
          "title": "Programs, Life Cycles, and Laws of Software Evolution",
          "author": "Meir M. Lehman (1980)",
          "note": "El artículo original de las leyes de Lehman.",
          "url": ""
        },
        {
          "type": "paper",
          "title": "Software Aging",
          "author": "Parnas (1994)",
          "note": "Por qué los sistemas se degradan con el tiempo y qué lo causa: una lectura corta y muy citada.",
          "url": ""
        }
      ],
      "lesson": "\n<h4>El mantenimiento es la fase dominante</h4>\n<p>En cualquier sistema que sobrevive, el mantenimiento consume la mayor parte del presupuesto total, muy por encima del desarrollo inicial. La clasificación clásica distingue cuatro tipos, y conviene saber cuál es cuál porque cada uno se gestiona distinto:</p>\n<table>\n  <tr><th>Tipo</th><th>Motivo</th><th>Ejemplo</th></tr>\n  <tr><td>Correctivo</td><td>Defectos</td><td>Corregir un cálculo erróneo</td></tr>\n  <tr><td>Adaptativo</td><td>Cambios del entorno</td><td>Nueva versión de la base de datos o del sistema operativo</td></tr>\n  <tr><td>Perfectivo</td><td>Mejora solicitada</td><td>Añadir un filtro o mejorar el rendimiento</td></tr>\n  <tr><td>Preventivo</td><td>Evitar problemas futuros</td><td>Refactorizar antes de que la complejidad bloquee el cambio</td></tr>\n</table>\n<p>Obsérvese que tres de los cuatro no son errores: el mantenimiento no es \"arreglar cosas rotas\", es la actividad normal de un sistema vivo. Y el preventivo es el único que reduce el coste futuro de los otros tres, lo que explica que se sacrifique primero cuando hay prisa: es el gasto cuya ausencia se paga más tarde.</p>\n\n<h4>Las leyes de Lehman</h4>\n<p>Formuladas observando sistemas reales, siguen siendo la mejor guía de expectativas:</p>\n<ul>\n  <li><strong>Cambio continuo:</strong> un sistema en uso debe cambiar o pierde utilidad. La estabilidad total no es un objetivo alcanzable.</li>\n  <li><strong>Complejidad creciente:</strong> la complejidad aumenta con cada cambio salvo que se trabaje activamente para reducirla. De aquí sale la necesidad del mantenimiento preventivo.</li>\n  <li><strong>Auto-regulación:</strong> la evolución es un proceso auto-regulado; el tamaño y la tasa de cambio tienden a límites estadísticos predecibles.</li>\n  <li><strong>Conservación de la familiaridad organizativa:</strong> la tasa de cambio está limitada por cuánto puede absorber la organización. Un equipo no puede duplicar su ritmo simplemente decidiéndolo.</li>\n  <li><strong>Conservación de la calidad:</strong> la calidad se degrada si no se invierte en mantenerla. Un sistema declarado \"congelado\" no se mantiene: se deteriora.</li>\n  <li><strong>Crecimiento continuo:</strong> el contenido funcional crece para mantener la satisfacción del usuario.</li>\n  <li><strong>Calidad decreciente:</strong> la calidad percibida decae si el sistema no se adapta a su entorno cambiante.</li>\n  <li><strong>Retroalimentación:</strong> los sistemas evolutivos son sistemas de retroalimentación multiagente; hay que tratarlos como tales.</li>\n</ul>\n\n<h4>Analizar un sistema legacy</h4>\n<p>La primera tarea no es tocar código, es <strong>entender qué hace realmente</strong>. Ahí entra la ingeniería inversa:</p>\n<ul>\n  <li><strong>Análisis de dependencias:</strong> qué módulos usan qué. Se apoya en el análisis estático y en datos de control de versiones.</li>\n  <li><strong>Minería de repositorios:</strong> el historial revela mucho más que el código. Cruzar <em>frecuencia de cambio</em> con <em>complejidad</em> señala el código que duele: archivos que cambian mucho y son enrevesados. Un archivo complejísimo que nadie toca durante años no es un problema urgente; uno simple que cambia cada semana tampoco. El problema está en la intersección.</li>\n  <li><strong>Análisis de acoplamiento por cambio:</strong> dos archivos que siempre se modifican juntos están acoplados, aunque el código no lo muestre. Es el acoplamiento que los compiladores no ven.</li>\n  <li><strong>Recuperación de la arquitectura:</strong> inferir los módulos reales desde las dependencias observadas, y compararlos con los que alguien documentó alguna vez.</li>\n  <li><strong>Identificación de conocimiento tácito:</strong> las reglas de negocio que solo están en el código y en la cabeza de dos personas. Aquí está el mayor riesgo de cualquier migración.</li>\n</ul>\n\n<h4>Estrategias de modernización</h4>\n<table>\n  <tr><th>Estrategia</th><th>Cómo</th><th>Cuándo</th></tr>\n  <tr><td>Envolver y reemplazar por partes (higuera estranguladora)</td><td>Se interpone una fachada, se sustituye funcionalidad por módulos nuevos y el viejo se apaga gradualmente</td><td>La opción por defecto: mantiene el sistema en funcionamiento durante la transición</td></tr>\n  <tr><td>Reingeniería en sitio</td><td>Reestructurar sin reescribir: extraer módulos, añadir pruebas, separar el dominio</td><td>Cuando la lógica de negocio es valiosa y el código está en mal estado pero es entendible</td></tr>\n  <tr><td>Reescritura completa</td><td>Construir de nuevo y sustituir</td><td>Solo si el sistema es pequeño o el dominio cambió tanto que la lógica vieja estorba</td></tr>\n  <tr><td>Reingeniería de datos</td><td>Limpiar y migrar la estructura de datos</td><td>Casi siempre necesario: el esquema viejo suele ser el verdadero ancla</td></tr>\n</table>\n<p>La estrategia de la higuera (llamada así por la planta que crece alrededor de un árbol hasta reemplazarlo) es la respuesta correcta por defecto en el examen y en la práctica, porque <strong>la reescritura total destruye conocimiento tácito y obliga a mantener dos sistemas en paralelo</strong>. El único caso claro para reescribir es un sistema pequeño con un dominio que ya no aplica.</p>\n<div class=\"callout warn\"><div class=\"ct\">Por qué el sistema viejo es lento</div><p>Un sistema legacy parece lento porque arrastra <strong>años de parches que resuelven casos raros no documentados</strong>. Cada uno de esos parches era la respuesta a un incidente real. Al reescribir se pierden todos y se redescubren en producción, con usuarios enfadados. La migración incremental conserva ese conocimiento porque cada pieza se sustituye con el sistema viejo presente como referencia de comportamiento.</p></div>\n\n<h4>Analizar el impacto y decidir con números</h4>\n<p>Antes de cambiar algo hay que responder: qué se rompe, qué pruebas hay que rehacer, y qué se gana. El <strong>análisis de impacto</strong> se apoya en la trazabilidad (módulo de requisitos) y en el análisis de dependencias. La <strong>estimación de coste del cambio</strong> se puede cuantificar con criterios simples: número de módulos afectados, cobertura de pruebas existente en ellos, y cuántos equipos tienen que coordinarse. La conclusión que suele aparecer en el examen: <strong>el coste del cambio crece con el acoplamiento y con la falta de pruebas, no con el tamaño del código</strong>. Un sistema de un millón de líneas con módulos limpios y buenas pruebas se modifica barato; uno de cien mil enrevesado y sin pruebas, no.</p>\n<p>Y una última idea que cierra la disciplina: la decisión de arquitectura que se documentó mal hace cinco años es la que hoy te obliga a un año de trabajo. Registrar las decisiones con su contexto y sus alternativas descartadas (un registro de decisiones arquitectónicas) es la forma más barata de no volver a discutir lo ya decidido y de saber <em>por qué</em> el sistema es como es.</p>\n",
      "quiz": [
        {
          "q": "Adaptar un sistema para que funcione con una versión nueva del sistema operativo es mantenimiento:",
          "options": [
            "Correctivo",
            "Adaptativo",
            "Perfectivo",
            "Preventivo"
          ],
          "answer": 1,
          "explain": "El mantenimiento adaptativo responde a cambios del entorno, no a defectos ni a mejoras solicitadas."
        },
        {
          "q": "Según Lehman, ¿qué ocurre con la complejidad de un sistema a lo largo de su evolución?",
          "options": [
            "Se mantiene estable",
            "Aumenta con cada cambio salvo que se trabaje activamente en reducirla",
            "Disminuye al refactorizar automáticamente",
            "Depende solo del lenguaje"
          ],
          "answer": 1,
          "explain": "Es la ley de complejidad creciente, y es la justificación del mantenimiento preventivo."
        },
        {
          "q": "Un archivo tiene complejidad altísima pero no se ha modificado en cuatro años. ¿Debe ser la primera prioridad de refactorización?",
          "options": [
            "Sí, por su complejidad",
            "No necesariamente: el código que nunca cambia no genera intereses; la prioridad está donde se cruzan complejidad y cambio frecuente",
            "Sí, porque la complejidad siempre es deuda",
            "Solo si tiene más de mil líneas"
          ],
          "answer": 1,
          "explain": "La deuda técnica solo cobra intereses donde se toca. Cruzar frecuencia de cambio con complejidad es el criterio correcto."
        },
        {
          "q": "¿Cuál es la ventaja principal de la migración incremental (higuera estranguladora)?",
          "options": [
            "Es más rápida de programar",
            "Mantiene el sistema operativo durante la transición y conserva el conocimiento codificado en el sistema viejo como referencia",
            "No necesita pruebas",
            "Elimina el acoplamiento automáticamente"
          ],
          "answer": 1,
          "explain": "Permite sustituir por partes sin apagón, y el sistema antiguo sirve de oráculo de comportamiento para los casos raros."
        },
        {
          "q": "¿Por qué el código legacy suele contener reglas de negocio ausentes de la documentación?",
          "options": [
            "Por mala práctica de los desarrolladores",
            "Porque cada caso raro se resolvió con un parche durante años, sin registrarlo en ninguna especificación",
            "Porque los lenguajes antiguos lo exigen",
            "Porque los requisitos nunca existieron"
          ],
          "answer": 1,
          "explain": "Ese conocimiento tácito es el activo más valioso y el más frágil: se pierde al reescribir y se redescubre con incidentes."
        },
        {
          "q": "¿De qué depende principalmente el coste de modificar un sistema?",
          "options": [
            "Del número de líneas de código",
            "Del acoplamiento existente y de la cobertura de pruebas en la zona afectada",
            "Del lenguaje de programación",
            "Del número de desarrolladores"
          ],
          "answer": 1,
          "explain": "Un sistema grande y bien modularizado con pruebas se cambia barato; uno pequeño y enrevesado sin pruebas, carísimo."
        }
      ]
    },
    "cx-m1": {
      "id": "cx-m1",
      "title": "Modelos de cómputo, notación asintótica y análisis de algoritmos",
      "level": "base",
      "hours": 4,
      "disciplineOrigin": "complejidad",
      "disciplineOriginName": "Análisis de complejidad computacional",
      "disciplineOriginColor": "#ffb347",
      "objectives": [
        "Manejar con precisión las definiciones de O, Ω, o y Θ.",
        "Analizar la complejidad de bucles anidados y de coste amortizado.",
        "Explicar por qué la medida asintótica ignora constantes y qué se pierde con ello."
      ],
      "keyPoints": [
        "O es cota superior, Ω inferior, Θ ajustada, o estricta.",
        "f(n)=O(g(n)) no implica Θ; Θ requiere las dos cotas.",
        "Bucles anidados: se multiplican; secuenciales: se suman; índice que se divide: logarítmico.",
        "Modelo RAM: operaciones elementales y accesos a memoria en tiempo constante.",
        "Coste amortizado: arreglo dinámico da O(1) amortizado por inserción.",
        "Peor caso y caso promedio son afirmaciones distintas; quicksort es Θ(n²) y Θ(n log n) respectivamente."
      ],
      "traps": [
        "Escribir Θ cuando solo se ha demostrado O.",
        "Contar bucles anidados como suma en lugar de producto (o producto cuando el interno es dependiente y hay que sumar).",
        "Olvidar el logaritmo oculto en operaciones sobre estructuras (inserción en montículo, búsqueda en árbol balanceado).",
        "Confundir coste amortizado con caso promedio: el amortizado es determinista sobre una secuencia.",
        "Descartar constantes al comparar dos algoritmos que se usarán con n pequeño."
      ],
      "resources": [
        {
          "type": "libro",
          "title": "Introduction to Algorithms (CLRS)",
          "author": "Cormen, Leiserson, Rivest & Stein",
          "note": "Capítulos 3 (crecimiento de funciones) y 17 (análisis amortizado). Los ejercicios del capítulo 3 son exactamente el nivel que se pregunta.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Algorithms",
          "author": "Sedgewick & Wayne",
          "note": "Alternativa más práctica, con análisis empírico de rendimiento junto al teórico.",
          "url": ""
        },
        {
          "type": "video",
          "title": "Introduction to Algorithms (6.006)",
          "author": "MIT OpenCourseWare",
          "note": "Las dos primeras clases cubren modelo RAM y notación asintótica con ejemplos muy claros.",
          "url": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/"
        },
        {
          "type": "libro",
          "title": "Mathematics for Computer Science",
          "author": "Lehman, Leighton & Meyer",
          "note": "Gratuito del MIT. Repasa las bases de demostración que se usan en todo el análisis asintótico.",
          "url": "https://courses.csail.mit.edu/6.042/spring18/mcs.pdf"
        }
      ],
      "lesson": "\n<h4>Modelos de cómputo</h4>\n<p>Toda afirmación de complejidad es relativa a un modelo. El más usado en análisis es la <strong>máquina de acceso aleatorio</strong> (RAM), donde cada operación elemental cuesta una unidad y el acceso a cualquier posición de memoria es constante. Sobre este modelo se construye el análisis habitual.</p>\n<p>La <strong>máquina de Turing</strong> es el modelo de referencia teórico: cinta infinita, cabezal y función de transición. Su relevancia para esta disciplina es que define el cómputo efectivo y sostiene la tesis de Church-Turing: lo que ninguna máquina de Turing puede resolver no lo resuelve ningún modelo razonable. La distinción entre máquina determinista y no determinista es la que da origen a P y NP en el último módulo.</p>\n\n<h4>Las definiciones, sin ambigüedad</h4>\n<p>Sea f(n) el tiempo de un algoritmo y g(n) una función de referencia.</p>\n<ul>\n  <li><strong>O (cota superior asintótica):</strong> f(n) = O(g(n)) si existen c &gt; 0 y n₀ tales que 0 ≤ f(n) ≤ c·g(n) para todo n ≥ n₀.</li>\n  <li><strong>Ω (cota inferior):</strong> f(n) = Ω(g(n)) si existen c &gt; 0 y n₀ tales que f(n) ≥ c·g(n) para todo n ≥ n₀.</li>\n  <li><strong>Θ (cota ajustada):</strong> f(n) = Θ(g(n)) si f(n) = O(g(n)) y f(n) = Ω(g(n)) a la vez.</li>\n  <li><strong>o (estricta):</strong> f(n) = o(g(n)) si f(n)/g(n) → 0. Es la relación 'crece estrictamente más despacio'.</li>\n</ul>\n<p>Detalle que produce errores en el examen: <strong>O es una cota, no una igualdad</strong>. n = O(n²) es una afirmación verdadera aunque poco informativa. Decir \"el algoritmo es Θ(n²)\" es mucho más fuerte que \"es O(n²)\", y solo lo segundo se deduce de contar bucles sin analizar el mejor caso.</p>\n\n<h4>Jerarquía de crecimiento</h4>\n<pre><code>O(1) &lt; O(log n) &lt; O(sqrt n) &lt; O(n) &lt; O(n log n)\n     &lt; O(n^2) &lt; O(n^3) &lt; O(2^n) &lt; O(n!)</code></pre>\n<p>La frontera práctica está entre polinómico (n^k) y exponencial (2^n, n!). Para n = 100, n³ = 10⁶ operaciones (instantáneo) y 2^100 ≈ 10³⁰ (inviable con cualquier hardware). El crecimiento domina cualquier constante: un 2^n con un multiplicador de 10⁻⁹ sigue superando a un n³ con multiplicador 10³ a partir de un n pequeño.</p>\n<blockquote><p>Sobre las constantes: el análisis asintótico las descarta porque no dependen del tamaño de entrada, y en la práctica son lo único que importa para n pequeño. Ejemplo clásico: la ordenación por inserción (Θ(n²)) supera a la ordenación rápida (Θ(n log n) promedio) en arreglos de menos de diez elementos, y por eso las bibliotecas reales la usan para subarreglos pequeños.</p></blockquote>\n\n<h4>Analizar código</h4>\n<ul>\n  <li><strong>Bucles secuenciales:</strong> se suman. Dos bucles de n iteraciones → Θ(n).</li>\n  <li><strong>Bucles anidados:</strong> se multiplican. n iteraciones con n internas → Θ(n²).</li>\n  <li><strong>Bucle que divide el índice:</strong> logarítmico. <code>for (i=1; i&lt;n; i*=2)</code> → Θ(log n).</li>\n  <li><strong>Anidamiento con el interno dependiente:</strong> hay que contar de verdad: sumar el trabajo de cada iteración externa.</li>\n  <li><strong>Recursión:</strong> se expresa como recurrencia y se resuelve (módulo siguiente).</li>\n</ul>\n\n<h4>Coste amortizado</h4>\n<p>El análisis amortizado reparte el coste de operaciones caras ocasionales entre muchas baratas. El ejemplo canónico es el arreglo dinámico: al insertar, si hay hueco cuesta O(1); cuando se llena se duplica la capacidad y se copian n elementos, lo que cuesta O(n). Como la duplicación ocurre cada 2^k inserciones, el coste total de n inserciones es O(n) y el <strong>coste amortizado por inserción es O(1)</strong>, aunque el peor caso de una inserción concreta sea O(n).</p>\n<p>La distinción entre peor caso y amortizado se pregunta siempre. Otra pareja que se confunde: <strong>peor caso</strong> (la peor entrada posible) frente a <strong>caso promedio</strong> (esperanza sobre una distribución de entradas). Quicksort tiene Θ(n²) en el peor caso y Θ(n log n) en promedio; son afirmaciones sobre cosas distintas.</p>\n",
      "quiz": [
        {
          "q": "¿Cuál de estas afirmaciones es verdadera y más informativa?",
          "options": [
            "2n² + 5n = O(n²)",
            "2n² + 5n = Θ(n²)",
            "2n² + 5n = Θ(n³)",
            "2n² + 5n = O(n)"
          ],
          "answer": 1,
          "explain": "Θ(n²) da cota superior e inferior ajustada. O(n²) es verdadera pero más débil; las otras dos son falsas."
        },
        {
          "q": "¿Cuál es la complejidad de un bucle con índice i = 1; i < n; i *= 3?",
          "options": [
            "Θ(n)",
            "Θ(log₃ n)",
            "Θ(n log n)",
            "Θ(√n)"
          ],
          "answer": 1,
          "explain": "El índice se multiplica, así que el número de iteraciones es el logaritmo en base 3 de n. La base no cambia la clase asintótica."
        },
        {
          "q": "El peor caso de una inserción en un arreglo dinámico es O(n) y su coste amortizado es O(1). ¿Por qué no hay contradicción?",
          "options": [
            "Porque el peor caso está mal calculado",
            "Porque el amortizado reparte el coste de las duplicaciones entre las n inserciones, que en total suman O(n)",
            "Porque la memoria es infinita",
            "Porque el caso promedio siempre es menor"
          ],
          "answer": 1,
          "explain": "El coste total de n inserciones es O(n) porque las copias ocurren en progresión geométrica. Eso da O(1) por operación en promedio sobre la secuencia, sin contradecir el peor caso puntual."
        },
        {
          "q": "¿Cuál es la diferencia entre análisis amortizado y caso promedio?",
          "options": [
            "Ninguna: son sinónimos",
            "El amortizado es determinista sobre una secuencia de operaciones; el promedio es una esperanza sobre una distribución de entradas",
            "El promedio solo aplica a grafos",
            "El amortizado siempre es mayor"
          ],
          "answer": 1,
          "explain": "El amortizado no asume ninguna distribución: es una garantía sobre el coste total de la secuencia."
        },
        {
          "q": "Se dice que un algoritmo es O(n) y otro Θ(n log n). ¿Qué se puede concluir?",
          "options": [
            "El primero siempre es más rápido en la práctica",
            "El primero tiene cota superior lineal; el segundo tiene cota ajustada n log n, y para n grande el segundo crece más",
            "Son equivalentes",
            "El segundo es incorrecto"
          ],
          "answer": 1,
          "explain": "Hay que ser cuidadoso: O(n) no descarta Θ(n) ni descarta que su constante sea enorme. Asintóticamente el de Θ(n log n) crece más, pero el veredicto práctico depende del tamaño y las constantes."
        }
      ]
    },
    "cx-m2": {
      "id": "cx-m2",
      "title": "Divide y vencerás, recurrencias y ordenación",
      "level": "base",
      "hours": 5,
      "disciplineOrigin": "complejidad",
      "disciplineOriginName": "Análisis de complejidad computacional",
      "disciplineOriginColor": "#ffb347",
      "objectives": [
        "Resolver recurrencias por el método maestro, por árbol de recurrencia y por sustitución.",
        "Analizar algoritmos de ordenación y sus cotas inferiores.",
        "Explicar por qué la ordenación por comparación no puede bajar de Ω(n log n)."
      ],
      "keyPoints": [
        "T(n) = aT(n/b) + f(n); se compara f(n) con n^(log_b a).",
        "Caso 2 deja Θ(n^(log_b a) · log n) cuando coinciden los órdenes.",
        "Existe un hueco entre casos que el método maestro no cubre.",
        "Árbol de recurrencia: si el trabajo crece hacia las hojas, dominan las hojas.",
        "Strassen: 7T(n/2) + Θ(n²) → Θ(n^2.807) frente a n³.",
        "Ω(n log n) se demuestra con árbol de decisión y n! hojas.",
        "Radix y cuentas no comparan, por eso escapan de la cota."
      ],
      "traps": [
        "Aplicar el método maestro cuando hay un hueco entre casos (p. ej. f(n)=Θ(n log n) con n^(log_b a)=n).",
        "Confundir log_b a con a/b al calcular la exponencial crítica.",
        "Decir que radix rompe la cota Ω(n log n): no la rompe, no es una ordenación por comparación.",
        "Olvidar que 'estable' es una propiedad aparte del tiempo: merge sort es estable y quicksort no.",
        "Suponer Θ(n log n) para quicksort en el peor caso.",
        "Calcular la altura del árbol de decisión con log en base 10."
      ],
      "resources": [
        {
          "type": "libro",
          "title": "Introduction to Algorithms (CLRS)",
          "author": "Cormen et al.",
          "note": "Capítulo 4 (recurrencias, método maestro) y capítulo 8 (cota inferior de la ordenación). Imprescindibles.",
          "url": ""
        },
        {
          "type": "video",
          "title": "6.006 Lecture 3-5: sorting y recurrences",
          "author": "MIT OpenCourseWare",
          "note": "El profesor explica el árbol de decisión de la cota Ω(n log n) de forma muy visual.",
          "url": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/"
        },
        {
          "type": "libro",
          "title": "Algorithms (Dasgupta, Papadimitriou & Vazirani)",
          "author": "Dasgupta et al.",
          "note": "Gratuito y más conciso que CLRS. Los capítulos 2 y 3 cubren divide y vencerás con buenos ejercicios.",
          "url": ""
        },
        {
          "type": "practica",
          "title": "Visualizaciones de ordenación",
          "author": "Varios",
          "note": "Implementa merge sort y quicksort y cuenta comparaciones para distintos n. Verás la diferencia entre n² y n log n crecer.",
          "url": ""
        }
      ],
      "lesson": "\n<h4>El patrón divide y vencerás</h4>\n<p>Tres pasos: <strong>dividir</strong> el problema en subproblemas del mismo tipo, <strong>resolver</strong> cada uno recursivamente y <strong>combinar</strong> los resultados. Da lugar a recurrencias de la forma:</p>\n<pre><code>T(n) = a·T(n/b) + f(n)\n\na = numero de subproblemas\nn/b = tamano de cada subproblema\nf(n) = coste de dividir y combinar</code></pre>\n\n<h4>Método maestro</h4>\n<p>Se compara f(n) con n^(log_b a):</p>\n<pre><code>Caso 1: f(n) = O(n^(log_b a - e))      =>  T(n) = Θ(n^(log_b a))\nCaso 2: f(n) = Θ(n^(log_b a))          =>  T(n) = Θ(n^(log_b a) · log n)\nCaso 3: f(n) = Ω(n^(log_b a + e))      =>  T(n) = Θ(f(n))\n        (y si ademas a·f(n/b) &lt;= c·f(n) con c &lt; 1)\n\nNota: entre los casos 1 y 2 (y entre 2 y 3) hay un HUECO que el metodo\nmaestro no cubre y hay que resolver con arbol o sustitucion.</code></pre>\n<p>Ejemplos que hay que reconocer a simple vista:</p>\n<ul>\n  <li>Merge sort: T(n) = 2T(n/2) + Θ(n). log₂2 = 1, f(n) = Θ(n) → caso 2 → Θ(n log n).</li>\n  <li>Búsqueda binaria: T(n) = T(n/2) + Θ(1). log₂1 = 0, f(n) = Θ(1) → caso 2 → Θ(log n).</li>\n  <li>Recorrido de matriz cuadrada en 4 quadrantes: T(n) = 4T(n/2) + Θ(n). log₂4 = 2, n² domina → caso 1 → Θ(n²).</li>\n  <li>Algoritmo de Strassen: T(n) = 7T(n/2) + Θ(n²). log₂7 ≈ 2.807 → caso 1 → Θ(n^2.807). Aquí está todo su mérito frente a n³.</li>\n  <li>T(n) = 2T(n/2) + Θ(n log n): está en el hueco entre casos 2 y 3, se resuelve con árbol de recurrencia y da Θ(n log² n).</li>\n</ul>\n\n<h4>Árbol de recurrencia</h4>\n<p>Se dibuja la recursión por niveles y se suma el coste de cada nivel. Con T(n) = 2T(n/2) + n hay niveles de coste n, n, n… y log₂ n niveles → Θ(n log n). Con T(n) = 3T(n/2) + n, cada nivel multiplica el trabajo por 3/2 y el coste crece hacia las hojas: el resultado lo fija el número de hojas, 3^(log₂ n) = n^(log₂ 3).</p>\n<p>La regla heurística del árbol: <strong>si el trabajo crece hacia las hojas, dominan las hojas; si decrece, domina la raíz; si es constante por nivel, el resultado es coste por nivel × número de niveles</strong>.</p>\n\n<h4>Alternativa: sustitución y cambio de variable</h4>\n<p>Para recurrencias fuera del alcance del método maestro se prueba una solución con el método de sustitución (inducción). Ejemplo clásico: T(n) = 2T(√n) + log n. Con el cambio m = log n queda T(2^m) = 2T(2^(m/2)) + m, y renombrando S(m) = T(2^m) resulta S(m) = 2S(m/2) + m → Θ(m log m) → <strong>Θ(log n · log log n)</strong>.</p>\n\n<h4>Ordenación y la cota inferior Ω(n log n)</h4>\n<table>\n  <tr><th>Algoritmo</th><th>Mejor</th><th>Promedio</th><th>Peor</th><th>Estable</th><th>In situ</th></tr>\n  <tr><td>Inserción</td><td>Θ(n)</td><td>Θ(n²)</td><td>Θ(n²)</td><td>Sí</td><td>Sí</td></tr>\n  <tr><td>Selección</td><td>Θ(n²)</td><td>Θ(n²)</td><td>Θ(n²)</td><td>No</td><td>Sí</td></tr>\n  <tr><td>Merge sort</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>Sí</td><td>No</td></tr>\n  <tr><td>Quicksort</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>Θ(n²)</td><td>No</td><td>Sí</td></tr>\n  <tr><td>Montículo</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>No</td><td>Sí</td></tr>\n  <tr><td>Cuentas / radix</td><td>Θ(n+k)</td><td>Θ(n+k)</td><td>Θ(n+k)</td><td>Sí</td><td>No</td></tr>\n</table>\n<p>La <strong>cota inferior</strong> Ω(n log n) se demuestra con un argumento de árbol de decisión: cualquier algoritmo basado en comparaciones se representa como un árbol binario cuyas hojas son las n! permutaciones posibles. Un árbol binario con n! hojas tiene altura al menos log₂(n!) = Θ(n log n). Por tanto ninguna ordenación por comparación puede ser mejor.</p>\n<p>Esto explica por qué la ordenación por cuentas y radix escapan de la cota: <strong>no comparan</strong>, usan la estructura de las claves. No contradicen el teorema, lo esquivan. Y explica también que la cota es sobre el peor caso del árbol de decisión: en el mejor caso particular un algoritmo puede terminar antes (inserción sobre datos ya ordenados: Θ(n)).</p>\n",
      "quiz": [
        {
          "q": "Resuelve T(n) = 2T(n/2) + Θ(n) con el método maestro.",
          "options": [
            "Θ(n)",
            "Θ(n log n)",
            "Θ(n²)",
            "Θ(log n)"
          ],
          "answer": 1,
          "explain": "log₂2 = 1 y f(n) = Θ(n) coincide con n¹: caso 2, resultado Θ(n log n)."
        },
        {
          "q": "¿Por qué el algoritmo de Strassen mejora la multiplicación de matrices?",
          "options": [
            "Porque usa menos memoria",
            "Porque reduce el número de multiplicaciones recursivas de 8 a 7, dando Θ(n^2.807)",
            "Porque aprovecha la GPU",
            "Porque usa enteros más pequeños"
          ],
          "answer": 1,
          "explain": "T(n) = 7T(n/2) + Θ(n²) y log₂7 ≈ 2.807 &lt; 3. Esa es toda su ventaja asintótica."
        },
        {
          "q": "¿Cuál es la cota inferior de cualquier algoritmo de ordenación basado en comparaciones?",
          "options": [
            "Ω(n)",
            "Ω(n log n)",
            "Ω(n²)",
            "Θ(n)"
          ],
          "answer": 1,
          "explain": "El árbol de decisión tiene n! hojas y altura al menos log₂(n!) = Θ(n log n)."
        },
        {
          "q": "La ordenación por radix es Θ(n+k) y no viola la cota Ω(n log n) porque:",
          "options": [
            "La cota no es válida para enteros",
            "No es una ordenación por comparaciones, así que el argumento del árbol de decisión no aplica",
            "Usa menos memoria",
            "k siempre es mayor que n log n"
          ],
          "answer": 1,
          "explain": "La cota aplica solo a algoritmos que comparan claves. Radix explota la representación de la clave."
        },
        {
          "q": "T(n) = 2T(n/2) + Θ(n log n). ¿Qué método aplicas y qué resultado da?",
          "options": [
            "Método maestro, caso 2: Θ(n log n)",
            "No encaja en el método maestro; por árbol de recurrencia da Θ(n log² n)",
            "Método maestro, caso 1: Θ(n)",
            "Θ(n²)"
          ],
          "answer": 1,
          "explain": "f(n) = n log n está en el hueco entre los casos 2 y 3. El árbol de recurrencia da n log n por nivel durante log n niveles."
        }
      ]
    },
    "cx-m3": {
      "id": "cx-m3",
      "title": "Grafos, programación dinámica y algoritmos voraces",
      "level": "intermedio",
      "hours": 6,
      "disciplineOrigin": "complejidad",
      "disciplineOriginName": "Análisis de complejidad computacional",
      "disciplineOriginColor": "#ffb347",
      "objectives": [
        "Elegir la técnica adecuada según la estructura del problema y sus subproblemas.",
        "Aplicar programación dinámica a problemas de optimización con subestructura óptima.",
        "Justificar cuándo un algoritmo voraz es correcto y cuándo no."
      ],
      "keyPoints": [
        "BFS da caminos más cortos sin pesos; DFS sirve para ciclos, orden topológico y componentes conexas.",
        "Dijkstra no admite pesos negativos; Bellman-Ford sí y detecta ciclos negativos.",
        "Orden topológico existe solo en grafos dirigidos acíclicos.",
        "Programación dinámica exige subestructura óptima y subproblemas superpuestos.",
        "La mochila 0/1 es pseudopolinomial: O(nW) con W en el valor, no en bits.",
        "Voraz correcto requiere demostrar la propiedad de elección voraz.",
        "El criterio de selección de intervalos correcto es por tiempo de finalización."
      ],
      "traps": [
        "Aplicar Dijkstra con aristas negativas.",
        "Pedir un orden topológico en un grafo con ciclos: no existe.",
        "Confundir O(nW) de la mochila con complejidad polinomial.",
        "Usar voraz en la mochila 0/1 o en el cambio de monedas con sistema no canónico.",
        "Confundir memorización con tabulación (son implementaciones, no técnicas distintas).",
        "Optimizar la complejidad espacial de una dinámica antes de tener la recurrencia correcta."
      ],
      "resources": [
        {
          "type": "libro",
          "title": "Introduction to Algorithms (CLRS)",
          "author": "Cormen et al.",
          "note": "Capítulos 15 (programación dinámica), 16 (voraces) y 22-25 (grafos y caminos más cortos).",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Algorithms",
          "author": "Dasgupta, Papadimitriou & Vazirani",
          "note": "El capítulo 6 sobre programación dinámica es el mejor texto corto que existe sobre el tema.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Algorithm Design",
          "author": "Kleinberg & Tardos",
          "note": "Excelente en el criterio de elección de técnica y en las demostraciones de optimalidad voraz.",
          "url": ""
        },
        {
          "type": "video",
          "title": "6.046 Design and Analysis of Algorithms",
          "author": "MIT OpenCourseWare",
          "note": "Clases dedicadas a dinámica, voraces y flujos. Nivel de posgrado.",
          "url": "https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/"
        }
      ],
      "lesson": "\n<h4>Algoritmos sobre grafos</h4>\n<p>El vocabulario mínimo y su coste:</p>\n<ul>\n  <li><strong>Recorridos:</strong> búsqueda en anchura (BFS) y en profundidad (DFS), ambos Θ(V+E) con listas de adyacencia. BFS halla caminos más cortos en grafos sin pesos.</li>\n  <li><strong>Orden topológico:</strong> solo definido en grafos dirigidos acíclicos. Es el orden de dependencias y se obtiene con DFS o con el algoritmo de Kahn.</li>\n  <li><strong>Componentes fuertemente conexas:</strong> Kosaraju o Tarjan, en Θ(V+E).</li>\n  <li><strong>Árbol de expansión mínimo:</strong> Kruskal con union-find, O(E log E); Prim con montículo, O(E log V).</li>\n  <li><strong>Caminos más cortos:</strong> Dijkstra sin pesos negativos, O(E log V) con montículo de Fibonacci amortizado; Bellman-Ford admite pesos negativos y detecta ciclos negativos, O(VE); Floyd-Warshall da todos los pares en Θ(V³).</li>\n</ul>\n<p>Cuándo falla cada uno es lo que se pregunta: <strong>Dijkstra no admite aristas negativas</strong> porque su criterio voraz supone que extender un camino nunca lo abarata. Bellman-Ford sí, a cambio de más coste. Y el orden topológico <strong>no existe si hay ciclos</strong>: si el examen te pide ordenarlo y hay un ciclo, la respuesta es que no existe, no que hay que buscar otro algoritmo.</p>\n\n<h4>Programación dinámica: cuándo aplica</h4>\n<p>Aplica cuando el problema tiene <strong>subestructura óptima</strong> (la solución óptima se compone de soluciones óptimas de subproblemas) y <strong>subproblemas superpuestos</strong> (los mismos subproblemas aparecen repetidamente). Sin lo segundo no es dinámica, es divide y vencerás.</p>\n<p>Dos implementaciones del mismo razonamiento:</p>\n<ul>\n  <li><strong>Memorización (top-down):</strong> recursión con caché. Se escribe de forma natural desde la definición recursiva y solo calcula lo necesario.</li>\n  <li><strong>Tabulación (bottom-up):</strong> se rellenan las tablas en orden de dependencia. Suele ser más rápida por ausencia de sobrecarga de llamadas y permite optimizar memoria.</li>\n</ul>\n<p>Ejemplos que hay que saber plantear y su recurrencia:</p>\n<pre><code>Mochila 0/1:  V[i][w] = max( V[i-1][w], v_i + V[i-1][w-w_i] )      O(nW)\nLCS:          L[i][j] = L[i-1][j-1] + 1                si a_i = b_j\n                        max( L[i-1][j], L[i][j-1] )    si no     O(nm)\nEdicion:      D[i][j] = min( D[i-1][j] + 1, D[i][j-1] + 1,\n                             D[i-1][j-1] + (a_i != b_j) )         O(nm)\nCambio:       C[n] = min sobre monedas m de ( 1 + C[n - m] )       O(nk)</code></pre>\n<p>Detalle importante de la mochila: la complejidad O(nW) es <strong>pseudopolinomial</strong>, no polinomial en el tamaño de la entrada, porque W se expresa con log W bits. Es la razón por la que la mochila 0/1 es NP-dura pese a tener este algoritmo.</p>\n\n<h4>Voraces: la trampa de la intuición</h4>\n<p>Un algoritmo voraz construye la solución tomando en cada paso la mejor opción local y <strong>nunca retrocede</strong>. Es correcto solo si el problema cumple la propiedad de <strong>elección voraz</strong> más subestructura óptima. Y esto hay que demostrarlo, no suponerlo. Dos ejemplos contrapuestos:</p>\n<ul>\n  <li><strong>Cambio de monedas con sistema canónico</strong> (1, 5, 10, 25): el voraz de tomar siempre la mayor es óptimo.</li>\n  <li><strong>Cambio de monedas arbitrario</strong> (1, 3, 4) para 6: el voraz da 4+1+1 (tres monedas) y el óptimo es 3+3 (dos). El voraz falla.</li>\n  <li><strong>Mochila fraccionaria</strong> (se permiten fracciones): el voraz por densidad de valor es óptimo.</li>\n  <li><strong>Mochila 0/1:</strong> el mismo voraz falla y hace falta programación dinámica.</li>\n  <li><strong>Intervalos, seleccionar el máximo de intervalos sin solapar:</strong> ordenar por finalización y tomar el que antes acaba es óptimo. Ordenar por duración o por inicio no lo es.</li>\n</ul>\n<p>Regla de oro: cuando un enunciado describe un problema de optimización combinatoria, la primera pregunta debe ser \"¿los subproblemas se superponen?\". Si sí, dinámica. Si no, y si puedes demostrar la elección voraz, voraz. Si no puedes demostrarlo, dinámica y a rezar por el tamaño.</p>\n",
      "quiz": [
        {
          "q": "¿Por qué Dijkstra falla con aristas de peso negativo?",
          "options": [
            "Porque el montículo no admite negativos",
            "Porque su garantía se basa en que extender un camino nunca reduce su coste, y con pesos negativos eso deja de ser cierto",
            "Porque necesita grafos acíclicos",
            "Porque no detecta componentes conexas"
          ],
          "answer": 1,
          "explain": "Al confirmar un nodo como definitivo, Dijkstra asume que ningún camino futuro será más barato. Con pesos negativos un camino más largo puede abaratar el total."
        },
        {
          "q": "Un problema de optimización tiene subproblemas que se repiten y subestructura óptima. ¿Qué técnica corresponde?",
          "options": [
            "Voraz",
            "Divide y vencerás",
            "Programación dinámica",
            "Búsqueda exhaustiva"
          ],
          "answer": 2,
          "explain": "Subproblemas superpuestos es precisamente lo que distingue programación dinámica de divide y vencerás."
        },
        {
          "q": "En el sistema de monedas {1, 3, 4}, el objetivo es formar 6 con el mínimo número de monedas. ¿Qué da el voraz y qué es óptimo?",
          "options": [
            "Voraz 3+3 = 2 monedas, óptimo igual",
            "Voraz 4+1+1 = 3 monedas; óptimo 3+3 = 2 monedas",
            "Voraz 4+1+1 y también es óptimo",
            "Ninguno funciona"
          ],
          "answer": 1,
          "explain": "El sistema no es canónico: tomar la mayor primero es un error. Es el contraejemplo clásico de que el voraz necesita demostración."
        },
        {
          "q": "Para seleccionar el máximo número de intervalos que no se solapan, ¿qué criterio voraz es correcto?",
          "options": [
            "Elegir siempre el de menor duración",
            "Elegir siempre el que empieza antes",
            "Elegir siempre el que termina antes",
            "Elegir el de mayor solapamiento"
          ],
          "answer": 2,
          "explain": "Ordenar por finalización y tomar el primero compatible deja el máximo hueco restante. Es el único de los tres criterios que es óptimo."
        },
        {
          "q": "La mochila 0/1 tiene un algoritmo O(nW) y sin embargo el problema es NP-duro. ¿Cómo se explica?",
          "options": [
            "La complejidad está mal calculada",
            "Es pseudopolinomial: W requiere log W bits, así que O(nW) es exponencial en el tamaño de la entrada",
            "Porque no considera todos los casos",
            "Porque usa memoria exponencial"
          ],
          "answer": 1,
          "explain": "La entrada se mide en bits. Con W expresado en binario, el tamaño de la entrada es n·log W y el tiempo n·W es exponencial en esa medida."
        }
      ]
    },
    "cx-m4": {
      "id": "cx-m4",
      "title": "Complejidad estructural: P, NP, reducciones y NP-completitud",
      "level": "avanzado",
      "hours": 6,
      "disciplineOrigin": "complejidad",
      "disciplineOriginName": "Análisis de complejidad computacional",
      "disciplineOriginColor": "#ffb347",
      "objectives": [
        "Definir con precisión las clases P, NP, co-NP y EXP.",
        "Construir y usar reducciones polinómicas para demostrar dureza.",
        "Explicar por qué NP-completo no significa 'imposible' y qué estrategias quedan."
      ],
      "keyPoints": [
        "P: decidible en tiempo polinomial determinista. NP: verificable en tiempo polinomial.",
        "NP no significa 'no polinomial': contiene a P.",
        "A ≤_p B: A se reduce a B. Para probar dureza se reduce el problema conocido al nuevo, no al revés.",
        "Cook-Levin: SAT es NP-completo y es el ancla de todas las cadenas de reducción.",
        "NP-completo exige estar en NP; NP-duro no.",
        "P = NP colapsaría la criptografía de clave pública.",
        "Ante un problema NP-duro: aproximación, parametrización, heurísticas, caso especial o solver."
      ],
      "traps": [
        "Interpretar NP como 'no polinomial'.",
        "Invertir la dirección de la reducción al demostrar NP-dureza.",
        "Decir que un problema es NP-completo sin comprobar que está en NP.",
        "Afirmar que todo problema NP-duro admite una aproximación con factor constante.",
        "Confundir indecidible con NP-duro: la parada es NP-duro pero no está en NP, y además es indecidible.",
        "Concluir que como P ≠ NP está sin demostrar, 'en la práctica P = NP'."
      ],
      "resources": [
        {
          "type": "libro",
          "title": "Introduction to the Theory of Computation",
          "author": "Michael Sipser",
          "note": "Capítulo 7. La mejor exposición de P, NP, NP-completitud y el teorema de Cook-Levin para aprender por primera vez.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Computers and Intractability: A Guide to the Theory of NP-Completeness",
          "author": "Garey & Johnson",
          "note": "El catálogo clásico. Su lista de problemas NP-completos es la referencia para reconocer un problema disfrazado.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Approximation Algorithms",
          "author": "Vijay Vazirani",
          "note": "El texto de referencia sobre qué hacer cuando el problema es intratable y qué garantías se pueden obtener.",
          "url": ""
        },
        {
          "type": "video",
          "title": "Theory of Computation (clases)",
          "author": "MIT OpenCourseWare 18.404",
          "note": "Sipser explicando NP-completitud en persona. La clase de Cook-Levin es memorable.",
          "url": "https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/"
        },
        {
          "type": "paper",
          "title": "The Complexity of Theorem-Proving Procedures",
          "author": "Stephen Cook (1971)",
          "note": "El artículo original. Sorprendentemente legible y corto.",
          "url": ""
        }
      ],
      "lesson": "\n<h4>Las definiciones, con precisión</h4>\n<ul>\n  <li><strong>P:</strong> problemas <em>de decisión</em> resolubles por una máquina de Turing determinista en tiempo polinomial.</li>\n  <li><strong>NP:</strong> problemas de decisión para los que un certificado (testimonio) puede <strong>verificarse</strong> en tiempo polinomial por una máquina determinista. Equivalentemente, resolubles por una máquina no determinista en tiempo polinomial.</li>\n  <li><strong>co-NP:</strong> problemas cuyo complemento está en NP. Para SAT, el complemento (¿es insatisfacible?) no tiene certificado corto conocido.</li>\n  <li><strong>EXP:</strong> resolubles en tiempo exponencial. Se sabe que P ≠ EXP, así que hay problemas genuinamente intratables.</li>\n</ul>\n<p>Sobre el malentendido más común: <strong>NP no significa \"no polinomial\"</strong>. Significa \"no determinista polinomial\", que es una clase que <em>contiene</em> a P. Lo que no se sabe es si P = NP o si P ⊊ NP. Se sabe, eso sí, que P ⊆ NP ⊆ EXP, y que al menos una de las dos inclusiones es estricta.</p>\n<blockquote><p>Los problemas se formulan como <strong>problemas de decisión</strong> porque las clases se definen sobre lenguajes (respuestas sí/no). Un problema de optimización se transforma en su versión de decisión (\"¿existe una solución con coste ≤ k?\") y esa es la que se clasifica. La versión de optimización es al menos tan difícil como la de decisión.</p></blockquote>\n\n<h4>Reducciones: la herramienta central</h4>\n<p>Una <strong>reducción polinómica</strong> de A a B (A ≤_p B) es una función f computable en tiempo polinomial tal que x ∈ A ⟺ f(x) ∈ B. La consecuencia que hay que interiorizar:</p>\n<pre><code>Si A <=_p B y B esta en P  =>  A esta en P\nSi A <=_p B y A es NP-duro =>  B es NP-duro\n\nLa direccion importa: se reduce el problema CONOCIDO al problema NUEVO\npara demostrar que el nuevo es dificil.</code></pre>\n<p>La confusión de dirección es el error más penalizado. Para probar que un problema nuevo X es NP-duro, se toma un problema NP-completo conocido (típicamente SAT o 3-SAT) y se reduce <em>de él hacia X</em>: cada instancia del conocido se transforma en una instancia de X que preserve la respuesta. Si el conocido es difícil y se reduce a X, X es al menos igual de difícil.</p>\n\n<h4>NP-completitud y el teorema de Cook-Levin</h4>\n<p>Un problema es <strong>NP-completo</strong> si está en NP y todo problema de NP se reduce polinómicamente a él. Cook y Levin demostraron que <strong>SAT es NP-completo</strong>, construyendo la reducción desde cualquier máquina de Turing no determinista polinomial, lo que da el primer punto de anclaje. A partir de ahí la cadena es conocida:</p>\n<pre><code>SAT  ->  3-SAT  ->  Clique / Conjunto independiente\n                 ->  Cobertura de vertices\n                 ->  Ciclo hamiltoniano  ->  Viajante (TSP)\n                 ->  Particion / Suma de subconjuntos  ->  Mochila 0/1\n                 ->  Coloracion de grafos (k >= 3)</code></pre>\n<p>Consecuencia práctica de tener un solo problema NP-completo resuelto en tiempo polinomial: <strong>P = NP</strong> y toda la criptografía de clave pública basada en la dificultad de factorizar o de resolver logaritmos discretos se derrumba. Es la razón por la que el problema del milenio tiene tanto interés fuera de la teoría.</p>\n\n<h4>Jerarquía de dificultades más allá de NP</h4>\n<ul>\n  <li><strong>NP-duro:</strong> al menos tan difícil como lo más difícil de NP, pero puede no estar en NP (por ejemplo, puede no ser un problema de decisión o no tener certificado corto).</li>\n  <li><strong>PSPACE:</strong> resolubles con memoria polinomial, sin límite de tiempo. Contiene a NP. El ajedrez generalizado y las fórmulas booleanas cuantificadas (QBF) son PSPACE-completos.</li>\n  <li><strong>EXP-completo:</strong> problemas que requieren tiempo exponencial, con certificado también exponencial.</li>\n</ul>\n<p>Distinción que se pregunta: <strong>NP-completo frente a NP-duro</strong>. Todo NP-completo es NP-duro, pero no al revés: para ser NP-completo hay que estar además en NP. El problema de la parada es NP-duro (de hecho indecidible) pero no está en NP.</p>\n\n<h4>Qué se hace cuando el problema es NP-duro</h4>\n<p>La respuesta \"no se puede resolver\" es incompleta y suele recibir menos puntos. Las salidas legítimas son:</p>\n<ul>\n  <li><strong>Aproximación:</strong> con garantía de factor de aproximación (2-aproximación para el TSP métrico con el algoritmo de doble árbol; Christofides da 3/2). Ojo: no todo problema admite buena aproximación; el TSP general no admite ninguna constante salvo P = NP.</li>\n  <li><strong>Algoritmos exactos con parámetros:</strong> complejidad parametrizada. Si el parámetro es pequeño en tu instancia (tamaño de la solución, número de colores), FPT puede ser viable aunque el peor caso sea exponencial.</li>\n  <li><strong>Heurísticas y metaheurísticas:</strong> búsqueda tabú, recocido simulado, algoritmos genéticos, colonia de hormigas. Sin garantía de optimalidad.</li>\n  <li><strong>Caso especial polinomial:</strong> muchas veces el problema real tiene estructura que lo hace tratable (mochila con valores enteros pequeños es pseudopolinomial; TSP en grafos de anchura de árbol acotada es lineal).</li>\n  <li><strong>Reformulación como SAT/SMT o programación entera</strong> y uso de solvers modernos, que en instancias reales rinden muy por encima del peor caso teórico.</li>\n</ul>\n<p>Saber enunciar tres de estas salidas con criterio es lo que distingue una respuesta de posgrado de una de manual.</p>\n",
      "quiz": [
        {
          "q": "¿Qué significa exactamente que un problema esté en NP?",
          "options": [
            "Que no se puede resolver en tiempo polinomial",
            "Que una solución propuesta puede verificarse en tiempo polinomial",
            "Que requiere memoria exponencial",
            "Que es imposible de resolver"
          ],
          "answer": 1,
          "explain": "NP = verificable en tiempo polinomial. Contiene a P; no hay ninguna contradicción en que un problema fácil esté en NP."
        },
        {
          "q": "Para demostrar que un problema nuevo X es NP-duro, ¿qué reducción se construye?",
          "options": [
            "De X a SAT",
            "De un problema NP-completo conocido a X",
            "De X a un problema de P",
            "De P a NP"
          ],
          "answer": 1,
          "explain": "Se reduce el conocido al nuevo: si algo difícil se transforma en X, X no puede ser más fácil. La dirección contraria probaría lo opuesto."
        },
        {
          "q": "¿Cuál es la diferencia entre NP-duro y NP-completo?",
          "options": [
            "Son sinónimos",
            "NP-completo exige además estar en NP; NP-duro no",
            "NP-duro exige estar en P",
            "NP-completo aplica solo a grafos"
          ],
          "answer": 1,
          "explain": "Un problema NP-duro puede no estar en NP (por ejemplo, no ser de decisión o tener certificado exponencial). El problema de la parada es NP-duro y no está en NP."
        },
        {
          "q": "Un problema demuestra ser NP-completo. ¿Cuál de estas estrategias es legítima y con garantía?",
          "options": [
            "Aplicar una heurística genética",
            "Diseñar una 2-aproximación si el problema la admite",
            "Esperar a que P = NP",
            "Usar fuerza bruta con paralelismo"
          ],
          "answer": 1,
          "explain": "La aproximación con factor garantizado es la única de las listadas que ofrece una cota demostrable. Las heurísticas pueden funcionar muy bien pero sin garantía."
        },
        {
          "q": "Si se demostrara que P = NP, ¿qué consecuencia práctica sería inmediata?",
          "options": [
            "Nada, es un resultado teórico",
            "Se rompería la criptografía de clave pública basada en la dificultad de factorizar o del logaritmo discreto",
            "Los procesadores serían más rápidos",
            "SAT seguiría igual"
          ],
          "answer": 1,
          "explain": "RSA y Diffie-Hellman apoyan su seguridad en problemas que estarían en P. En cambio, la criptografía simétrica solo perdería fuerza por la mitad, porque su dureza es distinta."
        }
      ]
    },
    "cx-m5": {
      "id": "cx-m5",
      "title": "Estructuras de datos avanzadas y análisis amortizado",
      "level": "intermedio",
      "hours": 6,
      "disciplineOrigin": "complejidad",
      "disciplineOriginName": "Análisis de complejidad computacional",
      "disciplineOriginColor": "#ffb347",
      "objectives": [
        "Elegir estructura de datos a partir del patrón de operaciones y de su coste amortizado.",
        "Explicar la cota casi constante de union-find y por qué el análisis amortizado la justifica.",
        "Distinguir las garantías que dan los árboles balanceados frente a las tablas de dispersión."
      ],
      "keyPoints": [
        "La estructura se elige por el patrón de operaciones; si hace falta orden, la dispersión no sirve.",
        "Montículo binario: construir en Θ(n) es más rápido que n inserciones.",
        "Fibonacci: O(1) amortizado en inserción y disminución de clave; mejora Dijkstra a O(E + V log V).",
        "Union-find con unión por rango y compresión de caminos da O(m·α(n)), y α(n) ≤ 4 en la práctica.",
        "AVL es más rígido que rojo-negro: mejor búsqueda, más rotaciones.",
        "B y B+ optimizan accesos a disco, no comparaciones: por eso son anchos y bajos.",
        "Direccionamiento abierto: coste Θ(1/(1−α)); hay que rehacer al pasar el umbral.",
        "La dispersión universal protege contra ataques de colisión."
      ],
      "traps": [
        "Decir que una tabla de dispersión da Θ(1) en el peor caso sin cualificar.",
        "Usar una tabla de dispersión cuando se necesita recorrer en orden o hacer consultas por rango.",
        "Confundir la construcción de un montículo en Θ(n) con n inserciones en Θ(n log n).",
        "Suponer que el montículo de Fibonacci es mejor en la práctica por tener mejor cota asintótica.",
        "Aplicar el análisis de comparaciones a un árbol B, cuyo coste real son accesos a página.",
        "Olvidar que union-find sin las dos optimizaciones puede degradarse a Θ(log n) o peor por operación."
      ],
      "resources": [
        {
          "type": "libro",
          "title": "Introduction to Algorithms (CLRS)",
          "author": "Cormen et al.",
          "note": "Capítulos 6, 11, 13, 18, 19 y 21: montículos, dispersión, árboles rojo-negro, B, Fibonacci y conjuntos disjuntos.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Open Data Structures",
          "author": "Pat Morin",
          "note": "Gratuito. Implementaciones y análisis muy claros, incluidas estructuras menos comunes.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Advanced Data Structures",
          "author": "Peter Brass",
          "note": "Para profundizar en estructuras avanzadas y en modelos de coste alternativos.",
          "url": ""
        },
        {
          "type": "paper",
          "title": "Efficiency of a Good But Not Linear Set Union Algorithm",
          "author": "Tarjan (1975)",
          "note": "El análisis de la cota α(n) de union-find.",
          "url": ""
        },
        {
          "type": "video",
          "title": "6.851 Advanced Data Structures",
          "author": "MIT OpenCourseWare (Demaine)",
          "note": "Estructuras avanzadas a nivel de posgrado, incluidas persistentes y de memoria externa.",
          "url": "https://ocw.mit.edu/courses/6-851-advanced-data-structures-spring-2012/"
        }
      ],
      "lesson": "\n<h4>Elegir por patrón de operaciones, no por costumbre</h4>\n<p>La pregunta correcta nunca es \"¿qué estructura es mejor?\" sino \"¿qué operaciones domino y con qué frecuencia?\". Un resumen que hay que manejar con soltura:</p>\n<table>\n  <tr><th>Estructura</th><th>Buscar</th><th>Insertar</th><th>Eliminar</th><th>Ordenado</th></tr>\n  <tr><td>Arreglo sin ordenar</td><td>Θ(n)</td><td>Θ(1)*</td><td>Θ(n)</td><td>No</td></tr>\n  <tr><td>Arreglo ordenado</td><td>Θ(log n)</td><td>Θ(n)</td><td>Θ(n)</td><td>Sí</td></tr>\n  <tr><td>Tabla de dispersión</td><td>Θ(1) esperado</td><td>Θ(1) esperado</td><td>Θ(1) esperado</td><td>No</td></tr>\n  <tr><td>Árbol balanceado</td><td>Θ(log n)</td><td>Θ(log n)</td><td>Θ(log n)</td><td>Sí</td></tr>\n  <tr><td>Montículo binario</td><td>Θ(n) / mínimo Θ(1)</td><td>Θ(log n)</td><td>Θ(log n)</td><td>Parcial</td></tr>\n  <tr><td>Trie</td><td>Θ(L) longitud de clave</td><td>Θ(L)</td><td>Θ(L)</td><td>Sí (lexicográfico)</td></tr>\n</table>\n<p>* el Θ(1) de inserción en arreglo se refiere a escribir al final, no a insertar en medio.</p>\n<p>De la tabla sale el criterio central: si necesitas recorrer en orden, rangos o sucesor/predecesor, <strong>necesitas un árbol balanceado o una estructura ordenada</strong>; la tabla de dispersión es más rápida pero no ordena. Y ojo con el peor caso de la tabla: con función de dispersión mala y muchas colisiones degenera a Θ(n) por operación. Por eso se habla de coste <em>esperado</em>, no de peor caso, salvo que se use dispersión perfecta o universal.</p>\n\n<h4>Montículos y por qué existen variantes</h4>\n<p>El <strong>montículo binario</strong> da mínimo en Θ(1) y extracción e inserción en Θ(log n), con construcción en Θ(n) por el método de Floyd (construir desde abajo, que es más rápido que insertar n veces). Es suficiente para ordenación por montículo, colas de prioridad y Dijkstra.</p>\n<p>Cuando se necesita <strong>mezclar dos montículos</strong> con frecuencia, el binario es malo (Θ(n)). De ahí las variantes:</p>\n<ul>\n  <li><strong>Montículo binomial:</strong> bosque de árboles binomiales; mezcla en Θ(log n).</li>\n  <li><strong>Montículo de Fibonacci:</strong> inserción y disminución de clave en Θ(1) amortizado, extracción mínima en Θ(log n) amortizado. Su interés es puramente práctico: mejora la cota de Dijkstra y de Prim de O(E log V) a O(E + V log V). En la práctica suele rendir peor por las constantes ocultas, y eso también es una respuesta correcta en un examen: <em>mejor asintótico no siempre es mejor real</em>.</li>\n</ul>\n\n<h4>Union-find: cota casi constante</h4>\n<p>La estructura de conjuntos disjuntos sostiene Kruskal, detección de ciclos, componentes conexas y muchas uniones incrementales. Dos optimizaciones que hay que saber nombrar y combinar:</p>\n<pre><code>Union por rango o por tamano: el arbol menor se cuelga del mayor.\nCompresion de caminos: al buscar la raiz, se reasignan los punteros\n   de todos los nodos del camino directamente a la raiz.\n\nCon ambas:  m operaciones sobre n elementos =>  O(m x alfa(n))\n\nalfa(n) = inversa de la funcion de Ackermann.\nalfa(n) <= 4 para cualquier n representable en el universo fisico.\nEs decir: en la practica, constante.</code></pre>\n<p>El resultado Θ(m·α(n)) es el ejemplo canónico de análisis amortizado donde la cota no es exactamente constante pero es indistinguible de ello para cualquier entrada real. Y la lección metodológica: <strong>la cota amortizada se obtiene contando el trabajo total de una secuencia, no el de la peor operación aislada</strong>.</p>\n\n<h4>Árboles balanceados: qué garantiza cada uno</h4>\n<ul>\n  <li><strong>AVL:</strong> altura de los subárboles difiere como mucho en 1. Más rígido: búsquedas algo más rápidas, más rotaciones al insertar y eliminar.</li>\n  <li><strong>Rojo-negro:</strong> garantiza altura O(log n) con un balanceo más laxo, lo que da menos rotaciones en la modificación. Es la elección habitual en bibliotecas estándar cuando se necesita orden.</li>\n  <li><strong>B y B+:</strong> muchos hijos por nodo, pensados para memoria secundaria: un nodo por bloque de disco o página. Aquí el criterio de diseño no son las comparaciones, sino <strong>minimizar el número de accesos a disco</strong>, y por eso los árboles son anchos y bajos. Es la estructura de los sistemas de ficheros y de los índices de bases de datos, y el ejemplo perfecto de que el modelo de coste cambia la estructura óptima.</li>\n  <li><strong>Treap y árboles aleatorizados:</strong> prioridad aleatoria que mantiene el equilibrio esperado sin reglas complicadas. Simples de implementar con buen rendimiento esperado.</li>\n</ul>\n\n<h4>Dispersión: dónde está el riesgo</h4>\n<p>Una tabla de dispersión divide el coste por el <strong>factor de carga</strong> α (elementos entre cubetas). Con encadenamiento el coste esperado de una búsqueda fallida es Θ(1 + α); con direccionamiento abierto es Θ(1/(1−α)), que se dispara cuando α se acerca a 1. De ahí la regla práctica de rehacer la tabla (rehashing) al superar un umbral como 0.75.</p>\n<p>Sobre la calidad de la función: una función de dispersión <strong>universal</strong> se elige al azar de una familia con la propiedad de que dos claves distintas colisionan con probabilidad a lo sumo 1/m. Esto convierte la garantía de \"esperada sobre las claves\" en \"esperada sobre la elección de la función\", que no depende de que el adversario no conozca las claves. Es la defensa contra ataques de colisión, y la razón por la que algunos lenguajes aleatorizan el hash de las cadenas.</p>\n",
      "quiz": [
        {
          "q": "Se necesita una estructura con inserción, borrado y recorrido en orden creciente. ¿Cuál es la elección adecuada?",
          "options": [
            "Tabla de dispersión",
            "Árbol balanceado de búsqueda",
            "Montículo binario",
            "Arreglo sin ordenar"
          ],
          "answer": 1,
          "explain": "La tabla es más rápida por operación pero no mantiene orden. El montículo solo garantiza acceso al extremo. El árbol balanceado da Θ(log n) y recorrido ordenado."
        },
        {
          "q": "¿Cuál es la complejidad amortizada por operación de union-find con unión por rango y compresión de caminos?",
          "options": [
            "Θ(1) exacto",
            "Θ(log n)",
            "O(α(n)), prácticamente constante",
            "Θ(n)"
          ],
          "answer": 2,
          "explain": "α(n) es la inversa de la función de Ackermann y no supera 4 para cualquier n representable físicamente."
        },
        {
          "q": "¿Por qué los árboles B tienen muchos hijos por nodo?",
          "options": [
            "Para reducir las comparaciones en memoria",
            "Para minimizar el número de accesos a disco: un nodo por página o bloque, y así el árbol es ancho y bajo",
            "Porque usan menos memoria",
            "Para facilitar la recursión"
          ],
          "answer": 1,
          "explain": "Cuando el coste dominante es el acceso a página, la estructura óptima cambia: importa la altura del árbol, no el número de comparaciones."
        },
        {
          "q": "Una tabla de dispersión con direccionamiento abierto está al 95% de carga. ¿Qué se espera?",
          "options": [
            "Buen rendimiento, α no importa",
            "Degradación fuerte: el coste esperado es Θ(1/(1−α)) y con α = 0.95 son unas 20 pruebas por operación",
            "Θ(1) igual que antes",
            "Error de desbordamiento"
          ],
          "answer": 1,
          "explain": "Por eso se rehace la tabla al pasar un umbral típico de 0.75, antes de que el coste se dispare."
        },
        {
          "q": "¿Para qué sirve una familia de funciones de dispersión universal?",
          "options": [
            "Para comprimir claves",
            "Para elegir la función al azar y garantizar que la probabilidad de colisión no depende de un adversario que conozca las claves",
            "Para ordenar las claves",
            "Para cifrar la tabla"
          ],
          "answer": 1,
          "explain": "Traslada la garantía de las claves a la elección aleatoria de la función, lo que también defiende contra ataques de colisión."
        },
        {
          "q": "El montículo de Fibonacci tiene mejores cotas asintóticas que el binario, pero en la práctica suele rendir peor en Dijkstra. ¿Cómo se explica?",
          "options": [
            "Está mal implementado siempre",
            "Por las constantes ocultas y la complejidad de las operaciones; el análisis asintótico descarta constantes que para tamaños reales son decisivas",
            "Porque su cota es incorrecta",
            "Porque no admite disminución de clave"
          ],
          "answer": 1,
          "explain": "Es el recordatorio permanente de que la notación asintótica es una herramienta de comparación para n grande, no una predicción de rendimiento real."
        }
      ]
    },
    "cx-m6": {
      "id": "cx-m6",
      "title": "Flujos en redes, cortes y emparejamientos",
      "level": "intermedio",
      "hours": 6,
      "disciplineOrigin": "complejidad",
      "disciplineOriginName": "Análisis de complejidad computacional",
      "disciplineOriginColor": "#ffb347",
      "objectives": [
        "Formular problemas reales como flujo máximo y reconocer la estructura de red.",
        "Aplicar el teorema del corte mínimo y máximo y construir el corte a partir del residual.",
        "Resolver emparejamientos y asignaciones reduciéndolos a flujo o usando algoritmos específicos."
      ],
      "keyPoints": [
        "Red residual con aristas inversas: permiten cancelar flujo y son la esencia del método.",
        "Ford-Fulkerson puede ser exponencial en el valor; Edmonds-Karp con BFS da O(V·E²).",
        "Dinic da O(V²E); en redes unitarias, O(E√V).",
        "Teorema del corte mínimo y máximo: flujo máximo = capacidad del corte mínimo.",
        "El corte mínimo se obtiene con los vértices alcanzables desde la fuente en el residual.",
        "König: en bipartitos, cobertura de vértices mínima = emparejamiento máximo.",
        "Hopcroft-Karp: O(E√V) para emparejamiento bipartito.",
        "El emparejamiento general no se reduce a flujo: hace falta Blossom (ciclos impares).",
        "Gale-Shapley: emparejamiento estable en O(n²), óptimo para quien propone."
      ],
      "traps": [
        "Decir que Ford-Fulkerson es polinomial sin especificar el criterio de elección de caminos.",
        "Olvidar las aristas inversas del residual y no poder deshacer decisiones.",
        "Confundir emparejamiento máximo con emparejamiento estable y con emparejamiento perfecto.",
        "Intentar resolver el emparejamiento general como si fuera bipartito.",
        "Calcular el corte mínimo buscando aristas saturadas en lugar de vértices alcanzables en el residual.",
        "Suponer que todo problema de asignación se resuelve con voraz por el menor coste."
      ],
      "resources": [
        {
          "type": "libro",
          "title": "Introduction to Algorithms (CLRS)",
          "author": "Cormen et al.",
          "note": "Capítulo 26 sobre flujo máximo, con Edmonds-Karp y el teorema del corte mínimo.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Algorithm Design",
          "author": "Kleinberg & Tardos",
          "note": "El capítulo 7 es la mejor exposición de flujo, cortes y sus aplicaciones a emparejamiento y selección de proyectos.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Combinatorial Optimization",
          "author": "Papadimitriou & Steiglitz",
          "note": "Para emparejamiento general, Blossom y flujo de coste mínimo con rigor.",
          "url": ""
        },
        {
          "type": "paper",
          "title": "Paths, Trees, and Flowers",
          "author": "Jack Edmonds (1965)",
          "note": "El artículo del algoritmo Blossom y del origen de la noción de algoritmo polinomial.",
          "url": ""
        },
        {
          "type": "paper",
          "title": "College Admissions and the Stability of Marriage",
          "author": "Gale & Shapley (1962)",
          "note": "El artículo original del emparejamiento estable. Muy legible.",
          "url": ""
        }
      ],
      "lesson": "\n<h4>El problema del flujo máximo</h4>\n<p>Una red es un grafo dirigido con una fuente s, un sumidero t y capacidades c(u,v) en las aristas. Un flujo asigna un valor a cada arista cumpliendo dos reglas:</p>\n<ul>\n  <li><strong>Capacidad:</strong> el flujo no supera la capacidad de la arista.</li>\n  <li><strong>Conservación:</strong> en todo nodo intermedio, lo que entra es igual a lo que sale. Solo la fuente produce y el sumidero consume.</li>\n</ul>\n<p>El objetivo es maximizar el valor del flujo. La herramienta central es la <strong>red residual</strong>: para cada arista se guarda la capacidad sobrante en un sentido y, si hay flujo, la posibilidad de <em>cancelarlo</em> en el sentido contrario. Esa arista inversa es la clave del método: permite deshacer decisiones anteriores.</p>\n<pre><code>Ford-Fulkerson: mientras exista un camino de aumento s -> t en el\nresidual, aumentar el flujo por ese camino y actualizar el residual.\n\nEdmonds-Karp: elegir siempre el camino mas corto (BFS)\n  =>  O(V x E^2)             (independiente de las capacidades)\n\nDinic: niveles con BFS y bloqueo de flujo con DFS\n  =>  O(V^2 x E)  y en redes unitarias O(E x sqrt(V))</code></pre>\n<p>La diferencia entre Ford-Fulkerson y Edmonds-Karp no es de detalle: con capacidades enteras arbitrarias, elegir caminos mal puede tardar un tiempo proporcional al <em>valor</em> del flujo, que no es polinomial en el tamaño de la entrada. Edmonds-Karp impone el criterio de camino más corto y garantiza O(V·E²). Esta es una pregunta clásica: <strong>el mismo esquema de aumento puede ser exponencial o polinomial según cómo se eligen los caminos</strong>.</p>\n\n<h4>Corte mínimo y máximo</h4>\n<p>Un <strong>corte s-t</strong> es una partición de los vértices en dos conjuntos, uno con la fuente y otro con el sumidero. Su capacidad es la suma de las capacidades de las aristas que van del lado de la fuente al del sumidero. El <strong>teorema del corte mínimo y el flujo máximo</strong> afirma:</p>\n<pre><code>valor_maximo_del_flujo  =  capacidad_minima_de_un_corte s-t\n\nAdemas, al terminar el algoritmo:\n  - No existe camino de aumento en el residual.\n  - Los vertices alcanzables desde s en el residual forman\n    el lado de la fuente de un corte minimo.</code></pre>\n<p>Es un ejemplo perfecto de <strong>dualidad</strong>: un problema de maximización y un problema de minimización tienen el mismo valor óptimo, y resolver uno da el otro. También es la base de la programación lineal entera con matriz totalmente unimodular: el flujo máximo es un problema de programación lineal cuya relajación ya es entera.</p>\n<p>Aplicaciones que hay que poder reconocer, aunque el enunciado no diga \"flujo\":</p>\n<ul>\n  <li><strong>Emparejamiento bipartito máximo</strong> (asignar tareas a personas).</li>\n  <li><strong>Asignación</strong> con costes: flujo de coste mínimo.</li>\n  <li><strong>Cobertura de vértices mínima</strong> en grafos bipartitos, por el teorema de König: equivale al emparejamiento máximo.</li>\n  <li><strong>Segmentación de imágenes</strong> (corte mínimo en un grafo con términos de datos y de suavizado).</li>\n  <li><strong>Selección de proyectos con dependencias y beneficios</strong> (cierre máximo, que se reduce a corte mínimo).</li>\n  <li><strong>Verificación de coincidencia de torneos y de horarios</strong> con restricciones de capacidad.</li>\n</ul>\n\n<h4>Emparejamientos</h4>\n<p>En un grafo bipartito, el <strong>teorema de Hall</strong> da la condición de existencia de emparejamiento perfecto: para todo subconjunto de un lado, el conjunto de sus vecinos debe ser al menos igual de grande. Es la caracterización que se usa para demostrar imposibilidad.</p>\n<p>Para calcularlo: reducir a flujo máximo da O(V·E). El algoritmo de <strong>Hopcroft-Karp</strong> mejora a O(E·√V) usando caminos de aumento disjuntos por fases, y es la opción correcta cuando se pregunta por el mejor algoritmo conocido para emparejamiento bipartito.</p>\n<p>En grafos generales (no bipartitos) el problema es más delicado y lo resuelve el algoritmo de <strong>Blossom</strong> de Edmonds, en O(V³). Detalle que se pregunta: <strong>el emparejamiento máximo en grafos generales no se reduce a flujo</strong> porque los ciclos impares rompen la estructura; de ahí el nombre y la importancia histórica del algoritmo.</p>\n<p>Un problema distinto y muy preguntable es el <strong>emparejamiento estable</strong> (Gale-Shapley): cada participante ordena sus preferencias y se busca un emparejamiento sin pares que se prefieran mutuamente a sus asignados. Se resuelve en O(n²) con propuestas sucesivas, y el resultado es <strong>óptimo para el lado que propone</strong>. Nótese que no es lo mismo \"máximo\" que \"estable\": hay emparejamientos estables que no son máximos y viceversa.</p>\n<p>Si hay costes y se quiere el emparejamiento perfecto de coste mínimo, el problema es de <strong>asignación</strong> y lo resuelve el método húngaro en O(n³), o el flujo de coste mínimo. Este caso sí exige optimización, no solo factibilidad.</p>\n",
      "quiz": [
        {
          "q": "¿Cuál es el papel de las aristas inversas en la red residual?",
          "options": [
            "Aumentar la capacidad total",
            "Permitir cancelar flujo ya enviado, lo que hace posible corregir decisiones anteriores",
            "Evitar ciclos",
            "Reducir el número de aristas"
          ],
          "answer": 1,
          "explain": "Sin ellas, el método del camino de aumento quedaría atrapado en la primera decisión y no alcanzaría el óptimo."
        },
        {
          "q": "¿Qué afirma el teorema del corte mínimo y el flujo máximo?",
          "options": [
            "Que el flujo máximo es único",
            "Que el valor máximo del flujo es igual a la capacidad mínima de un corte s-t",
            "Que todo corte es óptimo",
            "Que el flujo es siempre entero"
          ],
          "answer": 1,
          "explain": "Es una relación de dualidad: los dos problemas tienen el mismo valor óptimo, y resolver uno da el otro."
        },
        {
          "q": "¿Por qué el mismo esquema de Ford-Fulkerson puede ser exponencial con unas elecciones de camino y polinomial con otras?",
          "options": [
            "Porque el grafo cambia",
            "Porque el tiempo depende de cuántos aumentos se hagan, y con capacidades enteras mal elegidas puede necesitar un número de aumentos proporcional al valor del flujo",
            "Porque las capacidades son irracionales",
            "Porque el residual se corrompe"
          ],
          "answer": 1,
          "explain": "Edmonds-Karp impone el camino más corto por BFS, lo que da O(V·E²) independientemente de las capacidades."
        },
        {
          "q": "Se quiere el emparejamiento máximo en un grafo bipartito con miles de vértices. ¿Cuál es la mejor opción?",
          "options": [
            "Blossom",
            "Hopcroft-Karp, O(E√V)",
            "Gale-Shapley",
            "Fuerza bruta con retroceso"
          ],
          "answer": 1,
          "explain": "Blossom es para grafos generales; Gale-Shapley resuelve estabilidad, no máximo cardinalidad."
        },
        {
          "q": "¿Por qué el emparejamiento máximo en grafos generales no se reduce a flujo máximo?",
          "options": [
            "Porque el grafo es muy grande",
            "Porque los ciclos impares rompen la estructura que hace funcionar la reducción a red",
            "Porque las capacidades no son enteras",
            "Porque no existe algoritmo"
          ],
          "answer": 1,
          "explain": "De ahí la necesidad del algoritmo Blossom de Edmonds, que contrae esos ciclos impares."
        },
        {
          "q": "En el problema del emparejamiento estable, ¿qué propiedad tiene el resultado del algoritmo de Gale-Shapley?",
          "options": [
            "Es el de cardinalidad máxima",
            "Es óptimo para el lado que propone: ningún proponente puede obtener mejor pareja en ningún emparejamiento estable",
            "Es único",
            "Minimiza el coste total"
          ],
          "answer": 1,
          "explain": "Es un resultado de optimalidad unilateral muy citado, y explica que el lado que propone tenga ventaja estratégica."
        }
      ]
    },
    "cx-m7": {
      "id": "cx-m7",
      "title": "Algoritmos aleatorizados y algoritmos de aproximación",
      "level": "avanzado",
      "hours": 6,
      "disciplineOrigin": "complejidad",
      "disciplineOriginName": "Análisis de complejidad computacional",
      "disciplineOriginColor": "#ffb347",
      "objectives": [
        "Distinguir Las Vegas de Monte Carlo y razonar sobre la probabilidad de error.",
        "Diseñar y analizar una aproximación con factor garantizado.",
        "Explicar por qué algunos problemas no admiten buena aproximación salvo que P = NP."
      ],
      "keyPoints": [
        "Las Vegas: siempre correcto, tiempo aleatorio. Monte Carlo: tiempo acotado, error con probabilidad.",
        "Error unilateral permite amplificar la confianza repitiendo: 2⁻ᵏ tras k rondas.",
        "Quickselect aleatorizado es Θ(n) esperado para toda entrada.",
        "Karger: el corte mínimo global se aproxima por contracción aleatoria con probabilidad 2/n² por intento.",
        "P ⊆ ZPP ⊆ RP ⊆ BPP ⊆ PSPACE; se conjetura BPP = P.",
        "ρ-aproximación: la solución nunca es peor que ρ veces el óptimo.",
        "PTAS y FPTAS: el tiempo depende de 1/ε; el FPTAS también es polinómico en 1/ε.",
        "El TSP general no admite aproximación constante salvo P = NP; el métrico admite 3/2.",
        "La estructura del problema decide qué se puede prometer."
      ],
      "traps": [
        "Confundir Las Vegas con Monte Carlo al describir las garantías.",
        "Decir que un algoritmo de Monte Carlo siempre acierta.",
        "Confundir el corte mínimo global (aleatorizado) con el corte mínimo s-t (flujo determinista).",
        "Afirmar que todo problema NP-duro admite una aproximación con factor constante.",
        "Confundir PTAS con FPTAS: en el primero el tiempo puede ser exponencial en 1/ε.",
        "Presentar una heurística como si tuviera garantía de calidad."
      ],
      "resources": [
        {
          "type": "libro",
          "title": "Randomized Algorithms",
          "author": "Motwani & Raghavan",
          "note": "El texto de referencia. Los capítulos de estimación y de estructura de datos aleatorizada son muy citados.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Approximation Algorithms",
          "author": "Vijay Vazirani",
          "note": "El texto de referencia sobre garantías de aproximación, PTAS y primal-dual.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Introduction to Algorithms (CLRS)",
          "author": "Cormen et al.",
          "note": "Capítulo 5 (análisis probabilista) y 35 (algoritmos de aproximación).",
          "url": ""
        },
        {
          "type": "paper",
          "title": "A Randomized Algorithm for Minimum Cuts",
          "author": "Karger (1993)",
          "note": "El algoritmo de contracción de aristas y su análisis.",
          "url": ""
        },
        {
          "type": "paper",
          "title": "Reducibility Among Combinatorial Problems",
          "author": "Karp (1972)",
          "note": "El artículo que estableció la NP-completitud de 21 problemas y, con ella, la necesidad de aproximar.",
          "url": ""
        }
      ],
      "lesson": "\n<h4>Aleatorización: dos familias con garantías distintas</h4>\n<p>Un algoritmo aleatorizado usa el azar como recurso. La clasificación que hay que dominar:</p>\n<ul>\n  <li><strong>Las Vegas:</strong> siempre da la respuesta correcta, pero el tiempo de ejecución es aleatorio. Ejemplo: <em>quicksort con pivote aleatorio</em> y <em>quickselect</em>.</li>\n  <li><strong>Monte Carlo:</strong> el tiempo está acotado, pero la respuesta puede ser incorrecta con probabilidad pequeña. Ejemplo: <em>Miller-Rabin</em> para primalidad.</li>\n</ul>\n<p>El sesgo unilateral importa: un algoritmo de Monte Carlo con <strong>error de un solo lado</strong> nunca dice \"sí\" cuando la respuesta es \"no\" (o al revés). Esa asimetría permite amplificar la confianza repitiendo: si el error es unilateral con probabilidad 1/2, tras k repeticiones independientes el error baja a 2⁻ᵏ. Esta es la razón por la que la verificación de primalidad es práctica: 20 rondas dan un error menor que la probabilidad de fallo del hardware.</p>\n<h4>Resultados que conviene saber citar</h4>\n<pre><code>Quickselect (seleccion del k-esimo): esperado Theta(n), peor Theta(n^2)\n   Si se elige el pivote aleatoriamente, el esperado es lineal.\n\nQuicksort aleatorizado: esperado Theta(n log n) para TODA entrada\n   (la aleatoriedad esta en el algoritmo, no en los datos).\n\nCorte minimo (Karger): contraer aristas al azar repetidamente.\n   Probabilidad de exito >= 2 / n^2  por intento.\n   Repitiendo O(n^2 log n) veces, alta probabilidad.\n\nMiller-Rabin: error de un lado, probabilidad <= 1/4 por ronda.\n   k rondas => error <= 4^(-k).</code></pre>\n<p>El punto conceptual más preguntable es el de Karger: para el <strong>corte mínimo global</strong>, la contracción aleatoria de aristas es un algoritmo sencillísimo con probabilidad de éxito baja por intento, pero suficiente al repetir. Contrasta con el corte mínimo s-t, que es un problema de flujo determinista y polinómico. Son problemas distintos con dificultades muy distintas, y confundirlos es un error típico.</p>\n<p>Las clases de complejidad asociadas: <strong>RP</strong> (error unilateral, como Miller-Rabin), <strong>BPP</strong> (error bilateral acotado, el modelo práctico de eficiencia aleatorizada) y <strong>ZPP</strong> (Las Vegas: correcto siempre, esperado polinómico). Se sabe que P ⊆ ZPP ⊆ RP ⊆ BPP ⊆ PSPACE, y se conjetura que BPP = P, es decir, que el azar no añade potencia real salvo en la eficiencia de constantes.</p>\n\n<h4>Aproximación: la respuesta honesta ante un problema intratable</h4>\n<p>Cuando un problema es NP-duro, se puede renunciar a la optimalidad y exigir una <strong>garantía de factor</strong>. Un algoritmo es una ρ-aproximación si su solución nunca es peor que ρ veces el óptimo (para minimización, siempre menor o igual a ρ veces el óptimo).</p>\n<table>\n  <tr><th>Problema</th><th>Garantía</th><th>Método</th></tr>\n  <tr><td>Cobertura de vértices</td><td>2-aproximación</td><td>Tomar ambos extremos de una arista maximal</td></tr>\n  <tr><td>TSP métrico</td><td>2-aproximación</td><td>Duplicar el árbol de expansión mínimo y recorrerlo</td></tr>\n  <tr><td>TSP métrico</td><td>3/2-aproximación</td><td>Christofides: árbol mínimo más emparejamiento de vértices impares</td></tr>\n  <tr><td>Cobertura de conjuntos</td><td>H(n) ≈ ln n + 1</td><td>Voraz por coste por elemento nuevo cubierto</td></tr>\n  <tr><td>Mochila 0/1</td><td>PTAS (1+ε)</td><td>Programación dinámica con redondeo de valores</td></tr>\n  <tr><td>TSP general</td><td>Sin constante</td><td>No admite ninguna ρ salvo P = NP</td></tr>\n</table>\n<p>Dos conceptos que se preguntan con frecuencia:</p>\n<ul>\n  <li><strong>PTAS</strong> (esquema de aproximación polinómico): para cada ε fijo hay un algoritmo polinómico con factor (1+ε). El exponente puede depender de ε. Si el tiempo es polinómico en el tamaño de la instancia <em>y</em> en 1/ε, se llama <strong>FPTAS</strong>, y es el mejor resultado posible.</li>\n  <li><strong>Inaproximabilidad:</strong> el teorema PCP implica que existen problemas NP-duros para los que aproximar por debajo de cierto umbral sigue siendo NP-duro. Para la cobertura de conjuntos, aproximar mejor que ln n es NP-duro; para el TSP general sin métrica, cualquier constante lo es. De ahí que el módulo insista en un criterio de examen: <strong>no todo problema NP-duro admite buena aproximación</strong>, y decir \"usa una heurística\" sin más es una respuesta incompleta.</li>\n</ul>\n<blockquote><p>Sobre la relación entre aproximabilidad y estructura: el TSP es el ejemplo perfecto. Sin estructura, es inaproximable. Con la desigualdad triangular (métrica), admite 3/2. Y con distancias euclídeas en dimensión fija, admite un PTAS. <strong>La estructura del problema, no su dificultad de partida, decide qué se puede prometer.</strong></p></blockquote>\n\n<h4>Heurísticas y metaheurísticas, con honestidad</h4>\n<p>Cuando no hay garantía posible, quedan las heurísticas: búsqueda local con reinicios, recocido simulado, búsqueda tabú, algoritmos genéticos, colonia de hormigas. Todas comparten la misma advertencia, y decirlo bien es lo que distingue una respuesta de nivel:</p>\n<ul>\n  <li>No dan ninguna garantía de calidad, solo buen comportamiento empírico.</li>\n  <li>No hay cota de tiempo salvo que se imponga externamente.</li>\n  <li>Su rendimiento depende mucho de la instancia; un buen resultado en un conjunto de pruebas no se transfiere automáticamente.</li>\n  <li>Para compararlas hay que reportar distribuciones sobre muchas instancias, no un ejemplo donde brillan.</li>\n</ul>\n",
      "quiz": [
        {
          "q": "¿Cuál es la diferencia entre un algoritmo de Las Vegas y uno de Monte Carlo?",
          "options": [
            "El de Las Vegas usa más memoria",
            "Las Vegas siempre acierta con tiempo aleatorio; Monte Carlo tiene tiempo acotado y puede errar con probabilidad pequeña",
            "Monte Carlo siempre acierta",
            "Las Vegas solo sirve para ordenar"
          ],
          "answer": 1,
          "explain": "Quicksort aleatorizado es Las Vegas; Miller-Rabin es Monte Carlo con error unilateral."
        },
        {
          "q": "Miller-Rabin tiene error de un lado de a lo sumo 1/4 por ronda. Tras 20 rondas independientes, ¿cuál es la probabilidad de error?",
          "options": [
            "1/80",
            "4⁻²⁰, del orden de 10⁻¹²",
            "1/20",
            "Sigue siendo 1/4"
          ],
          "answer": 1,
          "explain": "El error de un solo lado permite multiplicar las probabilidades de fallo: 4⁻²⁰ ≈ 9·10⁻¹³."
        },
        {
          "q": "¿Qué garantía da el algoritmo de Christofides para el TSP métrico?",
          "options": [
            "Óptimo exacto",
            "3/2-aproximación",
            "2-aproximación",
            "PTAS"
          ],
          "answer": 1,
          "explain": "Combina el árbol de expansión mínimo con un emparejamiento perfecto de los vértices de grado impar. La doble árbol da 2; Christofides mejora a 3/2."
        },
        {
          "q": "¿Qué se sabe sobre la aproximabilidad del TSP general (sin desigualdad triangular)?",
          "options": [
            "Admite 2-aproximación",
            "Admite PTAS",
            "No admite ninguna aproximación con factor constante salvo que P = NP",
            "Es polinómico"
          ],
          "answer": 2,
          "explain": "Sin estructura métrica, distinguir si existe un recorrido corto es tan difícil como decidir el ciclo hamiltoniano."
        },
        {
          "q": "¿Cuál es la diferencia entre PTAS y FPTAS?",
          "options": [
            "Son sinónimos",
            "En el FPTAS el tiempo es polinómico tanto en el tamaño de la instancia como en 1/ε; en el PTAS puede ser exponencial en 1/ε",
            "El PTAS es más rápido siempre",
            "El FPTAS solo aplica a grafos"
          ],
          "answer": 1,
          "explain": "Un PTAS con tiempo O(n^(1/ε)) es polinómico para ε fijo, pero impráctico para ε pequeño; el FPTAS evita ese problema."
        },
        {
          "q": "¿Por qué el algoritmo de Karger para corte mínimo debe repetirse muchas veces?",
          "options": [
            "Porque es determinista y necesita verificar",
            "Porque cada intento tiene probabilidad de éxito al menos 2/n²; repitiendo O(n² log n) veces se alcanza alta probabilidad",
            "Porque la contracción destruye el grafo",
            "Porque el corte mínimo no es único"
          ],
          "answer": 1,
          "explain": "Es el patrón típico de Monte Carlo: éxito improbable por intento, amplificado por repetición independiente."
        }
      ]
    },
    "cx-m8": {
      "id": "cx-m8",
      "title": "Complejidad avanzada: espacio, circuitos y complejidad parametrizada",
      "level": "avanzado",
      "hours": 6,
      "disciplineOrigin": "complejidad",
      "disciplineOriginName": "Análisis de complejidad computacional",
      "disciplineOriginColor": "#ffb347",
      "objectives": [
        "Situar las clases de espacio y explicar los teoremas que las relacionan con el tiempo.",
        "Explicar la complejidad parametrizada y qué significa que un problema sea tratable con parámetro fijo.",
        "Distinguir los ejes de dificultad: tiempo, espacio, paralelismo y aproximabilidad."
      ],
      "keyPoints": [
        "L ⊆ NL ⊆ P ⊆ NP ⊆ PSPACE ⊆ EXP; se sabe que L ≠ PSPACE y P ≠ EXP.",
        "Savitch: NL ⊆ DSPACE(log²n); el no determinismo cuesta poco en espacio.",
        "Immerman-Szelepcsényi: NL = coNL.",
        "NTIME(t) ⊆ DSPACE(t): simular no determinismo es un recorrido en profundidad.",
        "PSPACE-completos: TQBF y los juegos generalizados con cuantificadores alternados.",
        "P/poly: si NP ⊆ P/poly, la jerarquía polinomial colapsa.",
        "NC = paralelizable eficientemente; P-completo = intrínsecamente secuencial.",
        "FPT: O(f(k)·n^c); técnicas de árbol de búsqueda acotado, kernelización y descomposición en árbol.",
        "ETH y SETH dan límites inferiores finos bajo conjeturas."
      ],
      "traps": [
        "Confundir PSPACE con EXP: son clases distintas y PSPACE ⊆ EXP.",
        "Decir que todo problema en P se paraleliza bien.",
        "Suponer que el no determinismo da la misma ventaja en espacio que se conjetura en tiempo.",
        "Creer que FPT significa polinómico: el factor f(k) puede ser exponencial en el parámetro.",
        "Confundir el parámetro con el tamaño de la entrada al analizar un algoritmo parametrizado.",
        "Mezclar los ejes de tiempo, espacio y paralelismo en una misma respuesta."
      ],
      "resources": [
        {
          "type": "libro",
          "title": "Introduction to the Theory of Computation",
          "author": "Michael Sipser",
          "note": "Capítulos 8 y 9 para espacio, PSPACE y la jerarquía de complejidad.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Computational Complexity: A Modern Approach",
          "author": "Arora & Barak",
          "note": "El texto de referencia de complejidad avanzada: circuitos, PCP, jerarquías y desaleatorización. Gratuito en línea.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Parameterized Algorithms",
          "author": "Cygan et al.",
          "note": "El texto moderno de complejidad parametrizada: kernelización, coloración por árbol y límites inferiores.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Computers and Intractability",
          "author": "Garey & Johnson",
          "note": "Para el catálogo de problemas por clase y su ubicación en la jerarquía.",
          "url": ""
        },
        {
          "type": "paper",
          "title": "The Complexity of Theorem-Proving Procedures",
          "author": "Cook (1971)",
          "note": "Además de NP-completitud, plantea el marco de las reducciones que sostiene toda la jerarquía.",
          "url": ""
        },
        {
          "type": "paper",
          "title": "Nondeterministic Space is Closed Under Complement",
          "author": "Immerman (1988) y Szelepcsényi (1987)",
          "note": "Resultado célebre por resolver una conjetura abierta durante años por dos autores de forma independiente.",
          "url": ""
        }
      ],
      "lesson": "\n<h4>La jerarquía completa</h4>\n<pre><code>L      = espacio logaritmico determinista\nNL     = espacio logaritmico no determinista\nP      = tiempo polinomial determinista\nNP     = tiempo polinomial no determinista (verificable en P)\ncoNP   = complementos de NP\nPH     = jerarquia polinomial (NP con oraculos, cuantificadores alternados)\nPSPACE = espacio polinomial (sin limite de tiempo)\nEXP    = tiempo exponencial\n\nInclusiones conocidas:\n   L  subconjunto de  NL  subconjunto de  P  subconjunto de  NP\n   NP subconjunto de  PSPACE  subconjunto de  EXP\n\nSe sabe que L != PSPACE y P != EXP (por diagonalizacion).\nLo que NO se sabe: si alguna de las inclusiones intermedias es estricta.</code></pre>\n<p>Los dos teoremas de espacio que hay que saber nombrar:</p>\n<ul>\n  <li><strong>Savitch:</strong> NL ⊆ DSPACE(log²n). El no determinismo no añade más que un factor cuadrático en espacio. Es el resultado que hace que el no determinismo sea \"casi gratis\" en espacio, a diferencia de lo que se conjetura en tiempo.</li>\n  <li><strong>Immerman-Szelepcsényi:</strong> NL = coNL. La clase de espacio logarítmico no determinista es cerrada bajo complemento, algo que <em>no se sabe</em> para NP y es una de las asimetrías más llamativas entre espacio y tiempo.</li>\n</ul>\n<p>También las <strong>jerarquías</strong>: DSPACE(s(n)) ⊊ DSPACE(s'(n)) si s' crece lo suficiente; hay problemas que requieren estrictamente más espacio y más tiempo. Y el resultado de que <strong>NTIME(t(n)) ⊆ DSPACE(t(n))</strong>: la simulación de una máquina no determinista es esencialmente un recorrido en profundidad del árbol de configuraciones, lo que cuesta espacio lineal en el tiempo.</p>\n\n<h4>PSPACE y los juegos</h4>\n<p>PSPACE-completos: TQBF (fórmulas booleanas cuantificadas), la equivalencia de expresiones regulares con exponenciación, y —el ejemplo más intuitivo— <strong>los juegos generalizados</strong> en tableros de tamaño n: ajedrez generalizado, damas, Go generalizado. La razón es que un juego de dos jugadores con información perfecta se corresponde exactamente con una fórmula con cuantificadores alternados (\"existe una jugada mía tal que para toda respuesta tuya existe...\") y evaluar eso es un problema PSPACE.</p>\n<p>Esto tiene una consecuencia de examen muy citada: <strong>los juegos son difíciles por su estructura de alternancia, no por el tamaño de su espacio de estados</strong>. Del mismo modo, el model checking de propiedades en lógica temporal es PSPACE-completo en general, lo que conecta directamente con el módulo de verificación formal del área de software.</p>\n\n<h4>Circuitos y paralelismo</h4>\n<p>Un modelo alternativo: en lugar de máquinas, <strong>familias de circuitos booleanos</strong>. Los resultados centrales:</p>\n<ul>\n  <li><strong>P/poly:</strong> problemas resolubles por familias de circuitos de tamaño polinómico (con consejo). Se sabe que P ⊆ P/poly. Si NP ⊆ P/poly, entonces la jerarquía polinomial colapsa; de ahí el interés de los resultados de circuitos como vía hacia P ≠ NP, y la barrera de naturalización que explica por qué las técnicas actuales no bastan.</li>\n  <li><strong>NC:</strong> problemas resolubles por circuitos de profundidad polilogarítmica y tamaño polinómico, es decir, <strong>paralelizables eficientemente</strong>. NC ⊆ P. La conjetura es que la inclusión es estricta, y <strong>P-completo</strong> designa los problemas que serían paralelizables solo si NC = P: evaluación de circuitos, programación lineal, el valor de un juego con un solo jugador. Un problema P-completo es, en la práctica, intrínsecamente secuencial.</li>\n</ul>\n<p>Esta es la distinción que más se confunde: \"está en P\" no significa \"se paraleliza bien\". El eje del paralelismo es distinto del eje del tiempo secuencial, y la evaluación de circuitos es el ejemplo canónico de problema fácil y secuencial a la vez.</p>\n\n<h4>Complejidad parametrizada</h4>\n<p>Una vía intermedia entre lo polinómico y lo intratable: aceptar que el algoritmo sea exponencial <strong>en un parámetro</strong> y polinómico en el tamaño de la instancia. Un problema es <strong>tratable con parámetro fijo (FPT)</strong> si se resuelve en O(f(k) · n^c), con k el parámetro y c independiente de k.</p>\n<pre><code>Cobertura de vertices, parametro k = tamano de la solucion:\n  arbol de busqueda acotado:  O(2^k x n)     =>  FPT\n  (en cada arista hay que elegir un extremo: ramifica en 2 y baja k)\n\nCiclo hamiltoniano, parametro k = numero de vertices:\n  no se conoce FPT; se conjetura W[1]-duro\n\nNota: k es un parametro estructural pequeno en la practica\n      (tamano de solucion, anchura de arbol, numero de colores).</code></pre>\n<p>Las técnicas que conviene reconocer: <strong>árbol de búsqueda acotado</strong> (ramificar y podar por el parámetro), <strong>kernelización</strong> (reducir en tiempo polinómico a una instancia de tamaño acotado por f(k), y resolver la pequeña), <strong>coloración por árbol</strong> y <strong>programación dinámica sobre descomposición en árbol</strong> (para problemas sobre grafos con estructura arbórea). La promesa es clara: si el parámetro es pequeño en tus instancias reales, obtienes un algoritmo correcto que funciona.</p>\n<p>Sobre los límites inferiores finos, hay dos herramientas que se citan: la <strong>hipótesis del tiempo exponencial (ETH)</strong>, según la cual 3-SAT no se resuelve en tiempo subexponencial, y la <strong>hipótesis del tiempo exponencial fuerte (SETH)</strong>, que permite demostrar cotas inferiores ajustadas para problemas como la distancia de edición o la búsqueda de subgrafos. Su papel es análogo al de P ≠ NP: sirven para justificar que un algoritmo es esencialmente óptimo, no para demostrar imposibilidad.</p>\n\n<h4>Cómo ordenar todo esto mentalmente</h4>\n<p>La disciplina tiene cuatro ejes que hay que mantener separados, porque mezclarlos produce respuestas confusas:</p>\n<ul>\n  <li><strong>Tiempo:</strong> P frente a NP y la conjetura P ≠ NP.</li>\n  <li><strong>Espacio:</strong> L, NL, PSPACE; Savitch e Immerman-Szelepcsényi.</li>\n  <li><strong>Paralelismo:</strong> NC frente a P-completo; un problema fácil puede ser intrínsecamente secuencial.</li>\n  <li><strong>Aproximabilidad:</strong> qué garantía se puede prometer; inaproximabilidad por PCP.</li>\n</ul>\n<p>Y una conclusión transversal que vale para cualquier pregunta de complejidad: <strong>la dificultad de un problema no es una propiedad única</strong>. Un mismo problema puede ser intratable en tiempo secuencial, tratable con parámetro pequeño, paralelizable, aproximable dentro de un factor o exactamente resoluble en un caso especial estructurado. Elegir el eje correcto es la mitad del análisis.</p>\n",
      "quiz": [
        {
          "q": "¿Qué afirma el teorema de Savitch?",
          "options": [
            "Que P = NP",
            "Que NL ⊆ DSPACE(log²n): el no determinismo no añade más que un factor cuadrático en espacio",
            "Que NL = coNL",
            "Que PSPACE = EXP"
          ],
          "answer": 1,
          "explain": "Es el contraste con el tiempo, donde se conjetura que el no determinismo sí añade potencia real."
        },
        {
          "q": "¿Qué establece el teorema de Immerman-Szelepcsényi?",
          "options": [
            "Que NP = coNP",
            "Que NL = coNL: el espacio logarítmico no determinista es cerrado bajo complemento",
            "Que PSPACE = NPSPACE",
            "Que L = NL"
          ],
          "answer": 1,
          "explain": "Es una asimetría notable: para NP y coNP la igualdad es una conjetura abierta, mientras que en espacio logarítmico está demostrado."
        },
        {
          "q": "¿Por qué los juegos generalizados de dos jugadores tienden a ser PSPACE-completos?",
          "options": [
            "Por el gran número de estados",
            "Porque se corresponden con fórmulas de cuantificadores alternados: existe una jugada mía tal que para toda respuesta tuya existe...",
            "Porque los tableros son grandes",
            "Porque usan aleatoriedad"
          ],
          "answer": 1,
          "explain": "La dificultad viene de la alternancia de cuantificadores, que es la estructura de TQBF."
        },
        {
          "q": "¿Qué significa que un problema sea P-completo?",
          "options": [
            "Que es el más difícil de la clase P, y sería paralelizable solo si NC = P; en la práctica es intrínsecamente secuencial",
            "Que requiere espacio exponencial",
            "Que no se puede resolver en tiempo polinomial",
            "Que admite una 2-aproximación"
          ],
          "answer": 0,
          "explain": "La evaluación de circuitos es el ejemplo canónico: fácil en tiempo secuencial, sin paralelismo eficiente conocido."
        },
        {
          "q": "Un problema tiene un algoritmo O(2^k · n), donde k es el tamaño de la solución. ¿Qué se concluye?",
          "options": [
            "Que el problema es NP-duro y no hay nada que hacer",
            "Que es tratable con parámetro fijo: si k es pequeño en las instancias reales, el algoritmo es perfectamente usable",
            "Que es polinómico",
            "Que requiere espacio exponencial"
          ],
          "answer": 1,
          "explain": "FPT no niega la dureza teórica: explota que el parámetro sea pequeño para resolver las instancias que importan."
        },
        {
          "q": "Un problema está en P. ¿Se puede concluir que se paraleliza eficientemente?",
          "options": [
            "Sí, todo P es paralelizable",
            "No: si es P-completo, sería paralelizable solo si NC = P; tiempo secuencial y paralelismo son ejes distintos",
            "Solo si es NP-duro",
            "Depende del lenguaje de programación"
          ],
          "answer": 1,
          "explain": "Por eso conviene mantener separados los ejes de tiempo, espacio y paralelismo al razonar."
        }
      ]
    },
    "py-m1": {
      "id": "py-m1",
      "title": "Marcos de gestión, ciclo de vida y gestión del alcance",
      "level": "base",
      "hours": 4,
      "disciplineOrigin": "proyectos",
      "disciplineOriginName": "Administración de proyectos",
      "disciplineOriginColor": "#8b7dff",
      "objectives": [
        "Explicar la triple restricción y cómo interactúan alcance, tiempo, costo y calidad.",
        "Distinguir proyecto de operación y de programa y portafolio.",
        "Aplicar los procesos de gestión del alcance, incluida la verificación y el control."
      ],
      "keyPoints": [
        "Proyecto: temporal y único. Operación: continua y repetitiva.",
        "Proyecto ⊂ programa ⊂ portafolio; el portafolio responde a la estrategia.",
        "Triple restricción: alcance, tiempo, costo con calidad en el centro; no se mueven los tres a la vez.",
        "Regla del 100% en la EDT: los hijos suman exactamente el alcance del padre.",
        "Verificar alcance = aceptación formal del entregable.",
        "Scope creep: cambios pequeños no aprobados que erosionan plazo y costo.",
        "El enfoque (predictivo, ágil, híbrido) se elige por incertidumbre, no por preferencia del equipo."
      ],
      "traps": [
        "Confundir portafolio con programa: el portafolio no exige relación entre proyectos, sino alineación estratégica.",
        "Creer que ágil no documenta nada; documenta lo suficiente y de forma viva.",
        "Definir el alcance solo por lo que entra y no registrar las exclusiones explícitas.",
        "Estimar antes de tener la EDT descompuesta en paquetes de trabajo.",
        "Llamar 'control de alcance' a la aprobación inicial del enunciado.",
        "Aceptar la triple restricción como excusa para no negociar: la calidad también es una variable explícita."
      ],
      "resources": [
        {
          "type": "libro",
          "title": "A Guide to the Project Management Body of Knowledge (PMBOK Guide)",
          "author": "PMI",
          "note": "La referencia oficial. Úsala como diccionario de conceptos: no se lee de corrido, se consulta por área.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Project Management: A Systems Approach to Planning, Scheduling and Controlling",
          "author": "Harold Kerzner",
          "note": "Mucho más didáctico que el PMBOK y con casos. Bueno para entender el porqué de cada proceso.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Making Things Happen: Mastering Project Management",
          "author": "Scott Berkun",
          "note": "La parte humana y práctica. Contrapeso realista al marco formal.",
          "url": ""
        },
        {
          "type": "video",
          "title": "Project Management Foundations",
          "author": "Cursos abiertos (Coursera o edX)",
          "note": "Para fijar vocabulario rápido si vienes de ingeniería sin formación en gestión.",
          "url": ""
        }
      ],
      "lesson": "\n<h4>Qué es un proyecto y qué no</h4>\n<p>Un <strong>proyecto</strong> es un esfuerzo <strong>temporal</strong> con un inicio y un fin definidos, que produce un resultado <strong>único</strong>. Una <strong>operación</strong> es continua y repetitiva. La distinción tiene consecuencias: la gestión de operaciones optimiza estabilidad y eficiencia, la de proyectos navega incertidumbre y novedad.</p>\n<p>Los niveles de agrupación importan para el examen:</p>\n<ul>\n  <li><strong>Programa:</strong> conjunto de proyectos relacionados gestionados de forma coordinada para obtener beneficios que no se lograrían por separado.</li>\n  <li><strong>Portafolio:</strong> conjunto de proyectos y programas, no necesariamente relacionados entre sí, seleccionados para cumplir objetivos estratégicos de la organización.</li>\n  <li><strong>Oficina de gestión de proyectos (PMO):</strong> unidad que estandariza procesos y provee gobernanza. Puede ser de apoyo, de control o directiva.</li>\n</ul>\n\n<h4>La triple restricción y su lectura correcta</h4>\n<p>Alcance, tiempo y costo forman el triángulo clásico, con la <strong>calidad</strong> en el centro. La restricción no significa que no se puedan cambiar, sino que <strong>no se pueden cambiar los tres a la vez sin consecuencias</strong>: pedir más alcance en el mismo plazo exige más recursos, y pedir lo mismo con menos recursos degrada calidad o plazo.</p>\n<blockquote><p>Formulación moderna que conviene citar: el triángulo se complementa con la gestión de <strong>interesados</strong> y de <strong>riesgo</strong>. Un proyecto que cumple alcance, plazo y costo pero deja al cliente insatisfecho o introduce deuda técnica impagable ha fracasado igual. Los beneficios se miden después del cierre, no en el acta.</p></blockquote>\n\n<h4>Grupos de procesos y áreas de conocimiento</h4>\n<p>El marco clásico organiza 49 procesos en cinco grupos (inicio, planificación, ejecución, monitoreo y control, cierre) y diez áreas de conocimiento: integración, alcance, cronograma, costo, calidad, recursos, comunicaciones, riesgo, adquisiciones e interesados. Lo que hay que retener es la lógica, no la lista:</p>\n<ul>\n  <li><strong>Inicio:</strong> se autoriza el proyecto (acta de constitución) y se identifican los interesados.</li>\n  <li><strong>Planificación:</strong> se define qué, cómo, cuándo, con quién y con qué riesgo. Es iterativa, no un evento único.</li>\n  <li><strong>Ejecución y control:</strong> se ejecuta y se compara contra la línea base. Toda desviación relevante se tramita como solicitud de cambio.</li>\n  <li><strong>Cierre:</strong> se acepta el entregable, se libera al equipo y se registran las lecciones aprendidas.</li>\n</ul>\n\n<h4>Gestión del alcance</h4>\n<p>La secuencia es estricta y cada paso tiene su artefacto:</p>\n<ol>\n  <li><strong>Recopilar requisitos</strong> → documentos de requisitos y matriz de trazabilidad.</li>\n  <li><strong>Definir el alcance</strong> → enunciado del alcance con entregables, criterios de aceptación, exclusiones y supuestos.</li>\n  <li><strong>Crear la EDT/WBS</strong> → descomposición jerárquica en paquetes de trabajo. La regla es la <em>regla del 100%</em>: la EDT incluye todo el trabajo del proyecto, y los hijos suman exactamente el alcance del padre.</li>\n  <li><strong>Verificar el alcance</strong> → aceptación formal del entregable por el cliente (aquí se dice \"verificar\", no \"validar\").</li>\n  <li><strong>Controlar el alcance</strong> → gestionar cambios de alcance y evitar la <em>corrupción del alcance</em> (scope creep), que es la acumulación de cambios pequeños no aprobados.</li>\n</ol>\n<p>Un <strong>paquete de trabajo</strong> se estima con fiabilidad; un nivel superior no. De ahí que la EDT sea el punto de partida obligado para estimar tiempo y costo: estimar sobre algo que no está descompuesto es adivinar con formato.</p>\n\n<h4>Enfoques predictivo, ágil e híbrido</h4>\n<p>La elección se justifica por incertidumbre y por tipo de entrega, y es perfectamente válido tener un proyecto híbrido:</p>\n<table>\n  <tr><th>Enfoque</th><th>Cuándo</th><th>Documentación</th></tr>\n  <tr><td>Predictivo (cascada)</td><td>Alcance estable, requisitos conocidos, entregable único</td><td>Extensa, línea base detallada</td></tr>\n  <tr><td>Ágil</td><td>Alcance cambiante, entregas frecuentes, cliente accesible</td><td>Suficiente y viva; el producto es la medida</td></tr>\n  <tr><td>Híbrido</td><td>Parte del sistema es estable y otra es exploratoria</td><td>Mixta, por componente</td></tr>\n</table>\n",
      "quiz": [
        {
          "q": "¿Cuál es la diferencia entre programa y portafolio?",
          "options": [
            "Son sinónimos",
            "El programa agrupa proyectos relacionados; el portafolio agrupa proyectos y programas alineados con la estrategia, sin exigir relación entre ellos",
            "El portafolio siempre es más pequeño",
            "El programa solo existe en ágil"
          ],
          "answer": 1,
          "explain": "El criterio de agrupación es distinto: relación de beneficio en el programa, alineación estratégica en el portafolio."
        },
        {
          "q": "El cliente pide añadir funcionalidad sin ampliar plazo ni presupuesto. Según la triple restricción, ¿qué se verá afectado?",
          "options": [
            "Nada, es un pedido razonable",
            "La calidad, el plazo o la satisfacción del equipo; algo tiene que ceder",
            "Solo el alcance",
            "El riesgo desaparece"
          ],
          "answer": 1,
          "explain": "No se pueden mover los tres vértices a la vez. Si alcance crece con recursos y plazo fijos, el ajuste sale de calidad o de sobreesfuerzo del equipo."
        },
        {
          "q": "¿Qué exige la regla del 100% en la EDT?",
          "options": [
            "Que cada paquete cueste lo mismo",
            "Que la EDT incluya todo el trabajo del proyecto y que los elementos hijos sumen exactamente el alcance del padre",
            "Que haya 100 tareas",
            "Que cada tarea dure 100 horas o menos"
          ],
          "answer": 1,
          "explain": "Es la garantía de que no hay trabajo fuera de la EDT ni duplicado dentro de ella."
        },
        {
          "q": "Un jefe de área pide 'un pequeño añadido' cada semana sin pasar por control de cambios. ¿Qué fenómeno es y qué riesgo tiene?",
          "options": [
            "Mejora continua; ningún riesgo",
            "Corrupción del alcance (scope creep), que erosiona plazo, costo y moral del equipo",
            "Gestión ágil correcta",
            "Compresión del cronograma"
          ],
          "answer": 1,
          "explain": "El scope creep es acumulativo y letal precisamente porque cada cambio aislado parece insignificante."
        },
        {
          "q": "¿Qué diferencia hay entre verificar el alcance y controlar el alcance?",
          "options": [
            "Ninguna",
            "Verificar es la aceptación formal del entregable; controlar es gestionar los cambios del alcance",
            "Verificar es del cliente; controlar es del patrocinador",
            "Controlar es solo al cierre"
          ],
          "answer": 1,
          "explain": "Verificar mira el entregable terminado contra los criterios de aceptación. Controlar gestiona el cambio durante todo el proyecto."
        }
      ]
    },
    "py-m2": {
      "id": "py-m2",
      "title": "Cronograma, estimación, PERT y camino crítico",
      "level": "base",
      "hours": 5,
      "disciplineOrigin": "proyectos",
      "disciplineOriginName": "Administración de proyectos",
      "disciplineOriginColor": "#8b7dff",
      "objectives": [
        "Construir una red de actividades y calcular camino crítico y holguras.",
        "Calcular duraciones esperadas con PERT y su varianza.",
        "Distinguir compresión por aplastamiento de compresión por solapamiento y sus riesgos."
      ],
      "keyPoints": [
        "PERT: tE = (O + 4M + P)/6; σ = (P − O)/6; σ² = ((P−O)/6)².",
        "En el camino crítico las varianzas se suman y la desviación del proyecto es la raíz.",
        "Holgura total = LS − ES; holgura libre = min(ES sucesoras) − EF; libre ≤ total.",
        "El camino crítico es la secuencia más larga y tiene holgura total cero; puede haber varios.",
        "Aplastamiento = más recursos en actividades críticas (sube costo); solapamiento = paralelizar (sube riesgo).",
        "CV = EV − AC; SV = EV − PV; CPI = EV/AC; SPI = EV/PV; EAC = BAC/CPI.",
        "SV y CV se expresan en dinero, no en tiempo."
      ],
      "traps": [
        "Calcular la desviación del proyecto sumando σ en lugar de σ².",
        "Confundir holgura libre con holgura total o invertir la desigualdad.",
        "Aplastar una actividad no crítica: no reduce la duración del proyecto.",
        "Interpretar SPI o CPI como porcentajes de tiempo o de dinero gastado en lugar de valor.",
        "Suponer que hay un único camino crítico.",
        "Confundir EAC (costo total previsto) con ETC (lo que falta por gastar)."
      ],
      "resources": [
        {
          "type": "libro",
          "title": "Project Management: A Systems Approach",
          "author": "Harold Kerzner",
          "note": "Los capítulos de redes, PERT/CPM y valor ganado traen ejercicios resueltos muy parecidos a los de examen.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Practice Standard for Scheduling",
          "author": "PMI",
          "note": "Detalle formal de construcción de cronogramas y cálculo de holguras.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Practice Standard for Earned Value Management",
          "author": "PMI",
          "note": "El texto corto de referencia para valor ganado y sus variaciones.",
          "url": ""
        },
        {
          "type": "practica",
          "title": "Resolver redes a mano",
          "author": "Ejercicio propio",
          "note": "Toma cinco redes de actividades y calcula a mano ES, EF, LS, LF, holguras y camino crítico. Con diez ejercicios se automatiza.",
          "url": ""
        }
      ],
      "lesson": "\n<h4>Secuencia de la gestión del cronograma</h4>\n<p>Definir actividades → secuenciar (precedencias) → estimar recursos y duraciones → desarrollar el cronograma → controlarlo. Las dependencias se clasifican así:</p>\n<table>\n  <tr><th>Tipo</th><th>Significado</th></tr>\n  <tr><td>Fin a inicio (FS)</td><td>La sucesora empieza cuando termina la predecesora. La más común.</td></tr>\n  <tr><td>Inicio a inicio (SS)</td><td>Ambas empiezan a la vez, con posible retardo.</td></tr>\n  <tr><td>Fin a fin (FF)</td><td>Ambas terminan a la vez.</td></tr>\n  <tr><td>Inicio a fin (SF)</td><td>Poco frecuente en la práctica.</td></tr>\n</table>\n<p>Además hay <strong>adelantos</strong> (negative lag: solapar trabajo) y <strong>retardos</strong> (positive lag: esperas obligatorias, como el curado del hormigón o una ventana de despliegue).</p>\n\n<h4>Técnicas de estimación</h4>\n<ul>\n  <li><strong>Análoga:</strong> por comparación con proyectos previos. Rápida y poco precisa; útil al inicio cuando no hay detalle.</li>\n  <li><strong>Paramétrica:</strong> por modelo matemático con datos históricos (por ejemplo, horas por punto de función). Precisión proporcional a la calidad de los datos.</li>\n  <li><strong>Por juicio de expertos:</strong> siempre presente, incluso cuando se usa otra técnica.</li>\n  <li><strong>Tres valores (PERT):</strong> optimista, más probable, pesimista. Ver la fórmula más abajo.</li>\n  <li><strong>Bottom-up:</strong> estimar cada paquete de trabajo y agregar. La más precisa y la más costosa.</li>\n  <li><strong>Planning poker / estimación relativa:</strong> en marcos ágiles, busca consenso rápido por comparación entre elementos.</li>\n</ul>\n\n<h4>PERT: duración esperada</h4>\n<pre><code>Duracion esperada:  tE = (O + 4M + P) / 6\n\nVarianza:           sigma^2 = ( (P - O) / 6 )^2\n\nDesviacion estandar: sigma = (P - O) / 6</code></pre>\n<p>El peso 4 sobre el valor más probable refleja que la distribución se concentra en el centro. Ejemplo: O = 4, M = 8, P = 18 → tE = (4 + 32 + 18)/6 = 9 días, σ = (18−4)/6 = 2.33 días.</p>\n<p>Sobre el camino crítico, las varianzas se <strong>suman</strong> (los tiempos son independientes) y la desviación del proyecto es la raíz de la suma. Con dos actividades críticas de σ² = 4 y σ² = 5, la desviación del proyecto es √9 = 3 días. Esto permite responder preguntas del tipo \"¿probabilidad de terminar en 30 días?\" normalizando: z = (30 − tE_proyecto)/σ_proyecto y leyendo en la tabla normal.</p>\n\n<h4>Camino crítico y holguras</h4>\n<p>Pasada hacia adelante (inicio temprano, ES; fin temprano, EF) y pasada hacia atrás (inicio tardío, LS; fin tardío, LF):</p>\n<pre><code>ES = max( EF de todas las predecesoras )\nEF = ES + duracion\nLF = min( LS de todas las sucesoras )\nLS = LF - duracion\n\nHolgura total      = LS - ES  =  LF - EF\nHolgura libre      = min( ES de las sucesoras ) - EF\nHolgura del proyecto = 0 por definicion</code></pre>\n<ul>\n  <li><strong>Camino crítico:</strong> la secuencia más larga; todas sus actividades tienen holgura total cero. Determina la duración mínima del proyecto.</li>\n  <li><strong>Holgura total:</strong> cuánto puede retrasarse una actividad sin retrasar el fin del proyecto. Se comparte a lo largo del camino.</li>\n  <li><strong>Holgura libre:</strong> cuánto puede retrasarse sin afectar el inicio temprano de ninguna sucesora. Siempre menor o igual que la total.</li>\n</ul>\n<p>Puede haber <strong>más de un camino crítico</strong>, y entonces el riesgo del proyecto es mayor: un retraso en cualquiera de ellos retrasa el fin. Detalle que se pregunta: el camino crítico puede cambiar durante la ejecución si una actividad no crítica se retrasa más allá de su holgura. Por eso se revisa periódicamente.</p>\n\n<h4>Compresión del cronograma</h4>\n<ul>\n  <li><strong>Aplastamiento (crashing):</strong> añadir recursos a actividades <em>críticas</em> para reducir su duración. Aumenta costo y rinde de forma decreciente; además, añadir gente a una tarea no divisible puede retrasarla.</li>\n  <li><strong>Solapamiento (fast tracking):</strong> ejecutar en paralelo actividades que iban en secuencia. No cuesta dinero pero <strong>aumenta el riesgo de reproceso</strong>, sobre todo si hay dependencias de información.</li>\n</ul>\n<p>Para decidir aplastamiento se calcula el <strong>costo por día ahorrado</strong> de cada actividad crítica y se comprime primero la más barata, revisando después si aparecieron nuevos caminos críticos.</p>\n\n<h4>Valor ganado (lo mínimo imprescindible)</h4>\n<pre><code>PV = valor planificado     EV = valor ganado     AC = costo real\n\nCV = EV - AC          variacion de costo      (>0 favorable)\nSV = EV - PV          variacion de cronograma (>0 favorable)\nCPI = EV / AC         indice de desempeno de costo    (>1 favorable)\nSPI = EV / PV         indice de desempeno cronograma  (>1 favorable)\nEAC = BAC / CPI       estimacion a la conclusion\nETC = EAC - AC        estimacion para terminar</code></pre>\n<p>La interpretación que más se pregunta: un <strong>SPI de 0.9</strong> significa que se ha ganado el 90% del valor planificado para la fecha; y un <strong>CPI de 0.8</strong> con BAC de 1000 proyecta un costo final de 1250. SV y CV se miden en unidades monetarias, no en días ni en porcentajes.</p>\n",
      "quiz": [
        {
          "q": "Una actividad tiene O = 5, M = 8, P = 17. ¿Cuál es la duración esperada PERT?",
          "options": [
            "8 días",
            "9 días",
            "10 días",
            "10.5 días"
          ],
          "answer": 1,
          "explain": "tE = (5 + 4·8 + 17)/6 = (5 + 32 + 17)/6 = 54/6 = 9 días."
        },
        {
          "q": "Dos actividades del camino crítico tienen varianzas 4 y 5 (días²). ¿Cuál es la desviación estándar del proyecto?",
          "options": [
            "3 días",
            "9 días",
            "4.5 días",
            "√5 días"
          ],
          "answer": 0,
          "explain": "Las varianzas se suman: 4 + 5 = 9. La desviación es √9 = 3 días."
        },
        {
          "q": "Una actividad tiene ES = 10, duración = 4, LS = 13. ¿Cuál es su holgura total?",
          "options": [
            "1",
            "3",
            "4",
            "7"
          ],
          "answer": 1,
          "explain": "Holgura total = LS − ES = 13 − 10 = 3 días."
        },
        {
          "q": "¿Cuál es el riesgo principal del solapamiento (fast tracking) frente al aplastamiento?",
          "options": [
            "Aumenta el costo directo",
            "Aumenta el riesgo de reproceso al paralelizar actividades con dependencias de información",
            "Reduce la calidad del equipo",
            "Cambia el camino crítico a la fuerza"
          ],
          "answer": 1,
          "explain": "Solapar no cuesta dinero extra pero asume que la información estará disponible antes de estarlo, lo que suele generar retrabajo."
        },
        {
          "q": "BAC = 200 000, EV = 80 000, AC = 100 000. ¿Cuál es el CPI y qué indica?",
          "options": [
            "1.25; se gasta menos de lo previsto",
            "0.8; por cada unidad gastada se genera 0.8 de valor, así que el proyecto va sobre costo",
            "0.8; el proyecto va atrasado en cronograma",
            "1.25; el proyecto va adelantado"
          ],
          "answer": 1,
          "explain": "CPI = EV/AC = 80 000/100 000 = 0.8. Indica sobrecosto. El EAC sería BAC/CPI = 250 000. El atraso de cronograma lo mide SPI = EV/PV, que aquí no se puede calcular por falta de PV."
        }
      ]
    },
    "py-m3": {
      "id": "py-m3",
      "title": "Riesgo, calidad, costo y adquisiciones",
      "level": "intermedio",
      "hours": 5,
      "disciplineOrigin": "proyectos",
      "disciplineOriginName": "Administración de proyectos",
      "disciplineOriginColor": "#8b7dff",
      "objectives": [
        "Aplicar el ciclo de gestión de riesgo con análisis cualitativo y cuantitativo.",
        "Distinguir aseguramiento de calidad de control de calidad.",
        "Elegir el tipo de contrato adecuado según el perfil de riesgo."
      ],
      "keyPoints": [
        "Ciclo: planificar, identificar, analizar (cualitativa y cuantitativa), responder, monitorear.",
        "Amenazas: evitar, transferir, mitigar, aceptar. Oportunidades: explotar, compartir, mejorar, aceptar.",
        "Reserva de contingencias cubre riesgos identificados; la de gestión, los no identificados.",
        "EMV = probabilidad × impacto.",
        "QA mira el proceso y es proactivo; QC mira el producto y es reactivo.",
        "Límites de control los calcula el sistema; de especificación los fija el cliente.",
        "Cuanto más incierto el alcance, menos adecuado el precio fijo."
      ],
      "traps": [
        "Usar estrategias de oportunidad para amenazas o al revés.",
        "Confundir aseguramiento de calidad con control de calidad.",
        "Considerar la reserva de gestión como parte de la línea base de costo.",
        "Contratar a precio fijo firme con alcance indefinido: el proveedor cargará la prima o pedirá renegociar.",
        "Decir que el coste de prevención es un desperdicio: es el más rentable de los cuatro costes de calidad.",
        "Incluir dentro del registro de riesgos solo amenazas y olvidar oportunidades."
      ],
      "resources": [
        {
          "type": "libro",
          "title": "PMBOK Guide",
          "author": "PMI",
          "note": "Capítulos de riesgo, calidad y adquisiciones. Los cuadros de estrategias de respuesta son el material preguntable.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "The Six Sigma Handbook",
          "author": "Pyzdek & Keller",
          "note": "Para control estadístico de procesos y las herramientas de calidad con base estadística.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Out of the Crisis",
          "author": "W. Edwards Deming",
          "note": "El origen de los 14 puntos y de la idea de que la calidad se construye, no se inspecciona.",
          "url": ""
        },
        {
          "type": "paper",
          "title": "The Six Systems of Organizational Effectiveness",
          "author": "Varios",
          "note": "Lectura de contexto sobre calidad organizacional; útil para preguntas de ensayo.",
          "url": ""
        }
      ],
      "lesson": "\n<h4>Gestión del riesgo: el ciclo completo</h4>\n<ol>\n  <li><strong>Planificar</strong> la gestión del riesgo: cómo se identifican, analizan y responden.</li>\n  <li><strong>Identificar:</strong> tormenta de ideas, listas de verificación, entrevistas, análisis DAFO, técnica Delphi. Se documentan en el registro de riesgos. Aquí entran también las <em>oportunidades</em>, no solo las amenazas.</li>\n  <li><strong>Análisis cualitativo:</strong> probabilidad × impacto en una matriz, con urgencia y tolerancia. Prioriza para asignar atención.</li>\n  <li><strong>Análisis cuantitativo:</strong> valor monetario esperado, simulación de Monte Carlo, árboles de decisión. Solo se aplica a los riesgos priorizados.</li>\n  <li><strong>Planificar respuestas</strong> y <strong>monitorear</strong> el registro durante todo el proyecto.</li>\n</ol>\n<p>Las estrategias de respuesta a <strong>amenazas</strong>: <strong>evitar</strong> (eliminar la causa), <strong>transferir</strong> (seguro, garantía, contrato de precio fijo), <strong>mitigar</strong> (reducir probabilidad o impacto) y <strong>aceptar</strong> (activa, con reserva, o pasiva). Para <strong>oportunidades</strong> las equivalentes son <strong>explotar</strong>, <strong>compartir</strong>, <strong>mejorar</strong> y <strong>aceptar</strong>. Deformar esta correspondencia es un error habitual.</p>\n<p>Dos conceptos que se confunden siempre:</p>\n<ul>\n  <li><strong>Reserva para contingencias:</strong> cubre riesgos <em>identificados</em> (los del registro). La gestiona el director del proyecto.</li>\n  <li><strong>Reserva de gestión:</strong> cubre riesgos <em>no identificados</em>. Requiere aprobación de la dirección para usarse. No forma parte de la línea base de costo.</li>\n</ul>\n<pre><code>Valor monetario esperado (EMV) = probabilidad x impacto\nEjemplo: 20% de probabilidad de perder 50 000  =>  EMV = -10 000</code></pre>\n\n<h4>Gestión de la calidad</h4>\n<p>La diferencia entre los tres procesos es lo que se pregunta:</p>\n<table>\n  <tr><th>Proceso</th><th>Pregunta</th><th>Enfoque</th></tr>\n  <tr><td>Planificar la calidad</td><td>¿Qué es calidad para este proyecto?</td><td>Criterios, métricas y estándares aplicables</td></tr>\n  <tr><td>Aseguramiento (QA)</td><td>¿El proceso es capaz de producir calidad?</td><td>Orientado al proceso, proactivo, auditorías</td></tr>\n  <tr><td>Control (QC)</td><td>¿El resultado cumple los criterios?</td><td>Orientado al producto, reactivo, inspecciones y mediciones</td></tr>\n</table>\n<p>Conceptos asociados: <strong>prevención sobre inspección</strong> (cuesta menos evitar el defecto que encontrarlo), <strong>costo de la calidad</strong> (prevención, evaluación, fallo interno y fallo externo: el externo es el más caro porque daña la reputación), <strong>muestreo</strong> y, para el control estadístico, <strong>límites de control</strong> frente a <strong>límites de especificación</strong>. Los límites de control los calcula el sistema a partir de sus datos; los de especificación los fija el cliente. Confundirlos es una trampa clásica.</p>\n<p>Mejora continua: el ciclo PDCA (planificar, hacer, verificar, actuar) de Deming, y herramientas como el diagrama de causa-efecto, el diagrama de Pareto (el 80% de los problemas viene del 20% de las causas), el histograma y el diagrama de control.</p>\n\n<h4>Tipos de contrato y reparto de riesgo</h4>\n<table>\n  <tr><th>Contrato</th><th>Riesgo lo asume</th><th>Cuándo conviene</th></tr>\n  <tr><td>Precio fijo firme (FFP)</td><td>Proveedor</td><td>Alcance muy bien definido; el proveedor debe poder estimar con confianza</td></tr>\n  <tr><td>Precio fijo con incentivo (FPIF)</td><td>Compartido</td><td>Se quiere premiar rendimiento por encima del objetivo</td></tr>\n  <tr><td>Tiempo y materiales (T&amp;M)</td><td>Comprador</td><td>Trabajo exploratorio de duración corta; exige techo y control</td></tr>\n  <tr><td>Costos reembolsables (CPFF, CPIF)</td><td>Comprador</td><td>Alcance incierto y largo plazo; el proveedor cobra el costo más un honorario</td></tr>\n</table>\n<p>Regla de criterio: cuanto más incierto es el alcance, menos apropiado es el precio fijo, porque el proveedor cargará la prima de riesgo en el precio. Y en el contrato de costo reembolsable el incentivo a la eficiencia es mínimo, así que exige auditoría de costos.</p>\n",
      "quiz": [
        {
          "q": "¿Cuál es la diferencia entre reserva de contingencias y reserva de gestión?",
          "options": [
            "Son sinónimos",
            "La de contingencias cubre riesgos identificados y la gestiona el director; la de gestión cubre no identificados y requiere aprobación superior",
            "La de gestión es para imprevistos del equipo",
            "La de contingencias no se usa nunca"
          ],
          "answer": 1,
          "explain": "La distinción está en si el riesgo estaba en el registro. Solo la de contingencias forma parte de la línea base de costo."
        },
        {
          "q": "Se contrata un seguro para cubrir el riesgo de daño a equipos. ¿Qué estrategia es?",
          "options": [
            "Evitar",
            "Transferir",
            "Mitigar",
            "Aceptar"
          ],
          "answer": 1,
          "explain": "El seguro traslada la consecuencia económica a un tercero. Mitigar reduciría probabilidad o impacto; evitar eliminaría la causa."
        },
        {
          "q": "Un equipo audita sus procesos para verificar que son capaces de producir entregables de calidad. ¿Qué proceso es?",
          "options": [
            "Control de calidad",
            "Aseguramento de calidad",
            "Planificación de calidad",
            "Validación del alcance"
          ],
          "answer": 1,
          "explain": "Mira el proceso y es proactivo: eso es aseguramiento (QA). El control (QC) miraría el producto terminado."
        },
        {
          "q": "El cliente fija especificaciones de 10 ± 0.5 mm y el sistema produce con límites naturales de 9.8 a 10.2 mm. ¿Qué se concluye?",
          "options": [
            "El proceso está fuera de control",
            "El proceso es capaz: los límites de control están dentro de los de especificación",
            "Hay que cambiar las especificaciones",
            "Falta inspección al 100%"
          ],
          "answer": 1,
          "explain": "Si los límites naturales del proceso caben dentro de la especificación, el proceso es capaz. Si los excedieran, habría que mejorar el proceso o negociar la tolerancia."
        },
        {
          "q": "Un proyecto tiene alcance muy incierto y exploratorio. ¿Qué tipo de contrato es más adecuado?",
          "options": [
            "Precio fijo firme",
            "Precio fijo con incentivo",
            "Tiempo y materiales o costo reembolsable",
            "Precio unitario cerrado"
          ],
          "answer": 2,
          "explain": "Con alcance incierto, el precio fijo obliga al proveedor a incluir una prima de riesgo alta, o a renegociar después. El reembolsable traslada ese riesgo al comprador a cambio de flexibilidad."
        }
      ]
    },
    "py-m4": {
      "id": "py-m4",
      "title": "Equipos, agilidad, métricas y escalado",
      "level": "avanzado",
      "hours": 5,
      "disciplineOrigin": "proyectos",
      "disciplineOriginName": "Administración de proyectos",
      "disciplineOriginColor": "#8b7dff",
      "objectives": [
        "Aplicar el modelo de etapas de desarrollo de equipos y el liderazgo situacional.",
        "Distinguir métricas de flujo de métricas de vanidad y usarlas para decidir.",
        "Explicar los compromisos de los marcos ágiles y los problemas del escalado."
      ],
      "keyPoints": [
        "Tuckman: formación, tormenta, normalización, desempeño, disolución; el conflicto es esperado.",
        "Liderazgo situacional: dirigir, entrenar, apoyar, delegar según competencia y compromiso.",
        "Herzberg: los factores higiénicos evitan insatisfacción pero no motivan.",
        "Scrum prescribe roles, eventos y artefactos; Kanban limita el WIP y mide tiempo de ciclo.",
        "Ley de Little: WIP = Throughput × Cycle time.",
        "La velocidad es relativa al equipo; compararla entre equipos no significa nada.",
        "La agilidad es del sistema organizativo, no de las ceremonias."
      ],
      "traps": [
        "Interpretar los valores ágiles como negación de la documentación o de la planificación.",
        "Usar la velocidad para comparar el rendimiento de equipos distintos.",
        "Explicar el modelo de Spotify como marco prescriptivo de escalado.",
        "Confundir lead time con cycle time.",
        "Aumentar el WIP para 'avanzar más rápido': es precisamente lo que alarga el tiempo de ciclo.",
        "Suponer que un marco de escalado resuelve dependencias arquitectónicas."
      ],
      "resources": [
        {
          "type": "libro",
          "title": "Scrum: The Art of Doing Twice the Work in Half the Time",
          "author": "Jeff Sutherland",
          "note": "Introducción accesible a Scrum y al porqué de las iteraciones cortas.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Kanban: Successful Evolutionary Change for Your Technology Business",
          "author": "David J. Anderson",
          "note": "El texto de referencia sobre flujo, WIP y tiempo de ciclo.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Accelerate",
          "author": "Forsgren, Humble & Kim",
          "note": "El estudio empírico sobre qué prácticas predicen rendimiento. Los cuatro indicadores de entrega son muy preguntables.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "The Five Dysfunctions of a Team",
          "author": "Patrick Lencioni",
          "note": "Confianza, conflicto, compromiso, responsabilidad y resultados. Marco simple y útil para preguntas de equipo.",
          "url": ""
        },
        {
          "type": "video",
          "title": "Agile y escalado (charlas)",
          "author": "Varios (Agile Alliance, conferencias)",
          "note": "Busca las sesiones críticas con el escalado, no solo las promocionales: dan mejor criterio de examen.",
          "url": ""
        }
      ],
      "lesson": "\n<h4>Equipos: etapas y liderazgo</h4>\n<p>El modelo de Tuckman describe cinco etapas: <strong>formación</strong> (cortesía, dependencia del líder), <strong>tormenta</strong> (conflicto por roles y poder), <strong>normalización</strong> (reglas y confianza), <strong>desempeño</strong> (trabajo autónomo y productivo) y <strong>disolución</strong>. La consecuencia práctica es que el conflicto en la etapa de tormenta es <em>esperado y necesario</em>: suprimirlo solo lo desplaza.</p>\n<p>El <strong>liderazgo situacional</strong> de Hersey-Blanchard ajusta el estilo al desarrollo del colaborador: <strong>dirigir</strong> (alta tarea, baja relación) para quien empieza; <strong>entrenar</strong> (alta tarea, alta relación) para quien tiene algo de competencia y poca confianza; <strong>apoyar</strong> (baja tarea, alta relación) para quien es competente pero inseguro; <strong>delegar</strong> (baja tarea, baja relación) para el experto comprometido. Recitar los cuatro sin relacionarlos con el nivel de desarrollo no da puntos.</p>\n<p>Sobre motivación, dos teorías que se citan: <strong>Herzberg</strong> con factores higiénicos (salario, condiciones: su ausencia desmotiva, su presencia no motiva) y motivadores (logro, reconocimiento, crecimiento); y la <strong>jerarquía de Maslow</strong>, útil como vocabulario aunque su validez empírica sea discutida.</p>\n\n<h4>Marcos ágiles: qué compromete cada uno</h4>\n<ul>\n  <li><strong>Scrum:</strong> iteraciones de duración fija (sprints, normalmente 2 semanas) con un incremento potencialmente entregable. Tres roles (dueño de producto, scrum master, equipo de desarrollo), cinco eventos (sprint, planificación, diaria, revisión, retrospectiva) y tres artefactos (lista de producto, lista del sprint, incremento) con sus compromisos. La <strong>definición de terminado</strong> es lo que impide declarar \"hecho\" algo sin pruebas.</li>\n  <li><strong>Kanban:</strong> flujo continuo, sin iteraciones. Limita el trabajo en curso (WIP) para exponer cuellos de botella y usa el tiempo de ciclo como métrica principal. No prescribe roles ni eventos.</li>\n  <li><strong>XP:</strong> prácticas técnicas: desarrollo guiado por pruebas, programación en parejas, integración continua, diseño simple, propiedad colectiva del código.</li>\n  <li><strong>Lean:</strong> eliminar desperdicio, entregar lo antes posible, decidir lo más tarde posible, construir calidad desde el inicio.</li>\n</ul>\n<p>Los cuatro valores del manifiesto ágil son preferencias, no negaciones: personas sobre procesos, software funcionando sobre documentación exhaustiva, colaboración con el cliente sobre negociación contractual, respuesta al cambio sobre seguir un plan. Malinterpretarlos como \"no hace falta documentación\" es el error más común y el más penalizado en un examen de posgrado.</p>\n\n<h4>Métricas de flujo</h4>\n<pre><code>Lead time    = desde que se pide hasta que se entrega\nCycle time   = desde que se empieza hasta que se entrega\nThroughput   = elementos entregados por unidad de tiempo\nWIP          = trabajo en curso\n\nLey de Little:  WIP = Throughput x Cycle time</code></pre>\n<p>De la ley de Little sale la conclusión operativa de Kanban: si el tiempo de ciclo es demasiado alto, o se reduce el WIP o se aumenta el throughput; reducir el WIP es la palanca que está bajo tu control. Y por eso <strong>limitar el trabajo en curso</strong> acelera la entrega aunque parezca que se trabaja en menos cosas.</p>\n<p>La <strong>velocidad</strong> (story points por sprint) sirve para planificar el propio equipo, no para comparar entre equipos. Comparar velocidades es la métrica de vanidad más extendida: los puntos son relativos a cada equipo, así que la comparación no significa nada. En gestión de valor, el indicador honesto es el <strong>tiempo hasta el valor</strong> y el impacto del resultado, no el volumen de producción.</p>\n\n<h4>Escalado y configuración organizativa</h4>\n<p>Cuando varios equipos deben coordinarse aparecen marcos de escalado: <strong>SAFe</strong> (estructurado, con trenes de liberación y planificación de iteraciones), <strong>LeSS</strong> (extiende Scrum manteniéndolo simple: un solo dueño de producto y una sola lista de producto para varios equipos), <strong>Nexus</strong> y <strong>Spotify model</strong> (que en realidad es una descripción de cultura, no un marco prescriptivo: confundirlo es habitual).</p>\n<p>Los tres problemas reales del escalado, que son los que el examen quiere oír:</p>\n<ul>\n  <li><strong>Acoplamiento arquitectónico:</strong> si dos equipos deben modificar el mismo componente, ningún marco de escalado arregla la coordinación; hay que rediseñar la arquitectura o el reparto de propiedad del código.</li>\n  <li><strong>Dependencias entre equipos:</strong> cada dependencia es una espera. Se reducen con interfaces estables y contratos claros.</li>\n  <li><strong>Pérdida de propósito:</strong> en organizaciones grandes la conexión entre el trabajo diario y el resultado de negocio se diluye. Los marcos lo mitigan con objetivos comunes y métricas de resultado, no de actividad.</li>\n</ul>\n<blockquote><p>Criterio de nivel posgrado: <strong>la agilidad es una propiedad del sistema organizativo, no de las ceremonias</strong>. Adoptar sprints y diarias sin cambiar la forma de decidir, priorizar y medir produce \"agile de fachada\": más reuniones, la misma rigidez.</p></blockquote>\n",
      "quiz": [
        {
          "q": "En el modelo de Tuckman, un equipo que discute por roles y poder está en la etapa de:",
          "options": [
            "Formación",
            "Tormenta",
            "Normalización",
            "Desempeño"
          ],
          "answer": 1,
          "explain": "La tormenta es la etapa de conflicto. Suprimirla en lugar de gestionarla suele desplazar el problema al futuro."
        },
        {
          "q": "Un colaborador es muy competente y está comprometido con la tarea. ¿Qué estilo de liderazgo situacional corresponde?",
          "options": [
            "Dirigir",
            "Entrenar",
            "Apoyar",
            "Delegar"
          ],
          "answer": 3,
          "explain": "Alta competencia y alto compromiso corresponden a delegación: baja orientación a tarea y a relación."
        },
        {
          "q": "Un equipo reduce su WIP a la mitad manteniendo el mismo throughput. Según la ley de Little, ¿qué ocurre con el tiempo de ciclo?",
          "options": [
            "Se duplica",
            "Se reduce a la mitad",
            "No cambia",
            "Depende del número de personas"
          ],
          "answer": 1,
          "explain": "Cycle time = WIP / Throughput. Si el WIP se reduce a la mitad con el mismo throughput, el tiempo de ciclo se reduce a la mitad."
        },
        {
          "q": "Un directivo compara la velocidad de dos equipos para decidir cuál rinde más. ¿Qué error comete?",
          "options": [
            "Ninguno, es una comparación válida",
            "Los puntos de historia son relativos a cada equipo; la comparación no es significativa",
            "Debería comparar el lead time en su lugar",
            "Debería comparar el número de personas"
          ],
          "answer": 1,
          "explain": "La escala de puntos la construye cada equipo. Compararla es como comparar dólares con euros sin tipo de cambio."
        },
        {
          "q": "Dos equipos ágiles deben modificar el mismo componente con frecuencia y la coordinación falla. ¿Cuál es el diagnóstico correcto?",
          "options": [
            "Falta un marco de escalado más completo",
            "Es un problema de acoplamiento arquitectónico: ningún marco de escalado lo resuelve sin rediseñar la propiedad del código",
            "Falta una reunión diaria conjunta",
            "Hay que aumentar el WIP"
          ],
          "answer": 1,
          "explain": "El escalado coordina, no desacopla. Si dos equipos tocan el mismo artefacto hay que cambiar la arquitectura o la propiedad del código."
        }
      ]
    },
    "py-m5": {
      "id": "py-m5",
      "title": "Comunicación, interesados y gobernanza",
      "level": "intermedio",
      "hours": 5,
      "disciplineOrigin": "proyectos",
      "disciplineOriginName": "Administración de proyectos",
      "disciplineOriginColor": "#8b7dff",
      "objectives": [
        "Analizar interesados con las matrices adecuadas y elegir estrategia para cada uno.",
        "Diseñar un plan de comunicaciones que resuelva necesidades reales de información.",
        "Explicar los modelos de gobernanza y el papel del comité directivo y de la PMO."
      ],
      "keyPoints": [
        "El plan de comunicaciones se diseña por riesgo de interpretación errónea, no por simpatía.",
        "Un informe que no alimenta ninguna decisión es desperdicio.",
        "RACI: exactamente un Aprobador por actividad.",
        "Interesados: alto poder y bajo interés es el cuadrante que se descuida y luego bloquea.",
        "Saliencia de Mitchell: poder, legitimidad y urgencia; los definitivos reúnen los tres.",
        "PMO de apoyo, de control o directiva: cambia la autonomía del equipo.",
        "El escalado necesita reglas explícitas y plazos o se convierte en política.",
        "Reportar con exactitud el estado es una obligación profesional, no una opción de cortesía."
      ],
      "traps": [
        "Diseñar la comunicación por lo que es cómodo emitir en lugar de por lo que se necesita decidir.",
        "Poner dos aprobadores en una misma actividad en la RACI.",
        "Ignorar a los interesados con poder y poco interés.",
        "Confundir patrocinador con director de proyecto.",
        "Suavizar el estado real del proyecto para evitar conflicto.",
        "Suponer que una PMO directiva es siempre preferible: reduce la autonomía y puede frenar la entrega."
      ],
      "resources": [
        {
          "type": "libro",
          "title": "PMBOK Guide",
          "author": "PMI",
          "note": "Capítulo de gestión de las comunicaciones y de los interesados.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Making Things Happen",
          "author": "Scott Berkun",
          "note": "La parte humana de dirigir: comunicación, política y confianza.",
          "url": ""
        },
        {
          "type": "paper",
          "title": "Toward a Theory of Stakeholder Identification and Salience",
          "author": "Mitchell, Agle & Wood (1997)",
          "note": "El modelo de saliencia con poder, legitimidad y urgencia.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Crucial Conversations",
          "author": "Patterson, Grenny, McMillan & Switzler",
          "note": "Cómo sostener las conversaciones de alto riesgo que los proyectos evitan y luego pagan.",
          "url": ""
        }
      ],
      "lesson": "\n<h4>La comunicación como sistema, no como buena voluntad</h4>\n<p>El modelo básico sigue siendo el más útil para diagnosticar: el <strong>emisor</strong> codifica un mensaje, lo envía por un <strong>canal</strong>, el <strong>receptor</strong> lo decodifica, y todo el proceso está expuesto al <strong>ruido</strong> y a la <strong>retroalimentación</strong>. Cuando un proyecto comunica mal, el problema casi nunca es la intención: es el canal, la codificación o la ausencia de confirmación de recepción.</p>\n<p>Dos conceptos que se preguntan y que rara vez se aplican bien:</p>\n<ul>\n  <li><strong>Regla de la comunicación no verbal y del canal:</strong> para transmitir información compleja el texto escrito es superior (queda registrado y se revisa); para transmitir intención, desacuerdo o urgencia, el canal sincrónico y rico en señales (reunión, llamada) evita malentendidos que el correo amplifica.</li>\n  <li><strong>Costo del malentendido:</strong> es asimétrico. Un requisito mal transmitido se descubre en la aceptación; un desacuerdo no explicitado se descubre en la crisis. De ahí que la comunicación del proyecto no se planifique por simpatía, sino por <em>riesgo de interpretación errónea</em>.</li>\n</ul>\n<p>Elementos de un <strong>plan de comunicaciones</strong> que sí sirve: quién necesita qué información, para qué decisión, con qué formato, con qué frecuencia, por qué canal y quién es responsable de emitirla. Si un informe no alimenta ninguna decisión, sobra.</p>\n\n<h4>Matriz de responsabilidades (RACI)</h4>\n<table>\n  <tr><th>Rol</th><th>Significado</th><th>Regla</th></tr>\n  <tr><td>R — Responsable de hacer</td><td>Ejecuta el trabajo</td><td>Puede haber varios</td></tr>\n  <tr><td>A — Aprobador</td><td>Rinde cuentas del resultado</td><td><strong>Exactamente uno</strong> por actividad</td></tr>\n  <tr><td>C — Consultado</td><td>Aporta información antes de decidir</td><td>Comunicación bidireccional</td></tr>\n  <tr><td>I — Informado</td><td>Se le comunica la decisión</td><td>Comunicación unidireccional</td></tr>\n</table>\n<p>El valor de la RACI está en la restricción de un único aprobador por actividad. La causa documentada de muchos retrasos organizativos es tener dos: cuando algo va mal, ninguno de los dos responde, y cuando va bien, los dos se atribuyen el mérito.</p>\n\n<h4>Análisis de interesados</h4>\n<p>Un interesado es cualquiera que afecta o es afectado por el proyecto. La clasificación clásica combina dos dimensiones:</p>\n<table>\n  <tr><th>Poder / Interés</th><th>Bajo interés</th><th>Alto interés</th></tr>\n  <tr><td><strong>Alto poder</strong></td><td>Mantener satisfecho: puede bloquear sin involucrarse</td><td>Gestionar de cerca: aliado clave, participa en decisiones</td></tr>\n  <tr><td><strong>Bajo poder</strong></td><td>Monitorear con esfuerzo mínimo</td><td>Mantener informado: suele ser quien detecta problemas reales</td></tr>\n</table>\n<p>El cuadrante que se descuida siempre es <strong>alto poder y bajo interés</strong>: no participa, no se queja, y un día bloquea el proyecto con una objeción que nadie anticipó. El modelo de <strong>saliencia</strong> de Mitchell añade una tercera dimensión —la urgencia— y clasifica por cuántos de los tres atributos reúne cada interesado (poder, legitimidad, urgencia). Los que reúnen los tres son los definitivos; los que reúnen uno son latentes y pueden activarse.</p>\n\n<h4>Gobernanza</h4>\n<p>La gobernanza responde a: quién decide qué, con qué autoridad y con qué rendición de cuentas. Sus piezas habituales:</p>\n<ul>\n  <li><strong>Comité directivo o consejo del proyecto:</strong> instancia de decisión sobre alcance, presupuesto y prioridades. Resuelve lo que el director del proyecto no puede resolver.</li>\n  <li><strong>Patrocinador:</strong> ejecutivo que respalda el proyecto, aprueba el acta y libera recursos. Su desentendimiento es la causa número uno de fracaso en proyectos de cambio.</li>\n  <li><strong>Oficina de gestión de proyectos (PMO):</strong> puede ser de <em>apoyo</em> (plantillas y asesoría), de <em>control</em> (exige cumplimiento de metodología) o <em>directiva</em> (gestiona directamente los proyectos). Elegir el tipo es una decisión organizativa con impacto real en la autonomía de los equipos.</li>\n  <li><strong>Escalado:</strong> reglas explícitas de cuándo y a quién se eleva un problema, con plazos. Sin reglas explícitas, el escalado se convierte en política y el proyecto pierde tiempo en negociaciones informales.</li>\n</ul>\n<p>Sobre <strong>ética profesional</strong> —tema que aparece en exámenes de certificación y que en un posgrado se plantea como responsabilidad de ingeniería— los principios que se citan son responsabilidad, respeto, imparcialidad y honestidad. La obligación interesante es la de <strong>informar con exactitud sobre el estado del proyecto</strong>: reportar un avance optimista para evitar una conversación difícil es una falta profesional, no una cortesía, porque impide la única reacción que puede salvar el proyecto a tiempo.</p>\n",
      "quiz": [
        {
          "q": "En una matriz RACI, ¿cuántos aprobadores (A) debe haber por actividad?",
          "options": [
            "Ninguno",
            "Exactamente uno",
            "Al menos dos",
            "Los que determine el cliente"
          ],
          "answer": 1,
          "explain": "La rendición de cuentas es indivisible. Con dos aprobadores nadie responde cuando algo falla."
        },
        {
          "q": "Un directivo con mucho poder sobre el presupuesto no muestra interés en el proyecto. ¿Qué estrategia corresponde?",
          "options": [
            "Monitorear con esfuerzo mínimo",
            "Mantenerlo satisfecho: puede bloquear sin involucrarse",
            "Gestionarlo de cerca",
            "Informarlo semanalmente con todo el detalle"
          ],
          "answer": 1,
          "explain": "Es el cuadrante alto poder y bajo interés, el que más se descuida y el que produce bloqueos tardíos."
        },
        {
          "q": "¿Qué añade el modelo de saliencia de Mitchell a la matriz poder/interés?",
          "options": [
            "El coste del interesado",
            "La urgencia, junto con el poder y la legitimidad",
            "La antigüedad en la organización",
            "El departamento al que pertenece"
          ],
          "answer": 1,
          "explain": "Clasifica por cuántos de los tres atributos reúne cada interesado; los que tienen los tres son los definitivos."
        },
        {
          "q": "Un informe de avance mensual que nadie usa para decidir. ¿Qué se concluye?",
          "options": [
            "Es útil por transparencia",
            "Es desperdicio: la comunicación debe alimentar decisiones, no acumularse",
            "Debe enviarse más a menudo",
            "Debe tener más detalle"
          ],
          "answer": 1,
          "explain": "Cada artefacto de comunicación debe justificarse por la decisión que habilita."
        },
        {
          "q": "¿Cuál es la diferencia entre una PMO de control y una directiva?",
          "options": [
            "Ninguna, son sinónimos",
            "La de control exige cumplimiento de la metodología; la directiva gestiona directamente los proyectos",
            "La directiva solo asesora",
            "La de control no existe en la práctica"
          ],
          "answer": 1,
          "explain": "El tipo de PMO determina cuánta autonomía conservan los equipos y quién toma las decisiones operativas."
        },
        {
          "q": "El director del proyecto sabe que hay un retraso grave y presenta un informe optimista para evitar una conversación difícil. ¿Cómo se evalúa?",
          "options": [
            "Es una decisión de gestión aceptable",
            "Es una falta profesional: impide la única reacción que podía corregir el rumbo a tiempo",
            "Es correcto si se corrige antes del siguiente informe",
            "Es irrelevante si el proyecto acaba bien"
          ],
          "answer": 1,
          "explain": "Informar con exactitud es una obligación del rol: un informe inexacto elimina la capacidad de reacción de quien decide."
        }
      ]
    },
    "py-m6": {
      "id": "py-m6",
      "title": "Viabilidad económico-financiera y selección de proyectos",
      "level": "intermedio",
      "hours": 5,
      "disciplineOrigin": "proyectos",
      "disciplineOriginName": "Administración de proyectos",
      "disciplineOriginColor": "#8b7dff",
      "objectives": [
        "Calcular valor presente neto, tasa interna de retorno y período de recuperación.",
        "Explicar por qué el VPN es el criterio principal y qué defectos tienen los otros.",
        "Aplicar criterios de priorización y descartar los costes hundidos correctamente."
      ],
      "keyPoints": [
        "VP = VF/(1+r)^n; VPN es la suma de flujos actualizados menos la inversión.",
        "La tasa de descuento es el coste de oportunidad, no el interés bancario.",
        "VPN es el criterio principal; la TIR puede ser múltiple o inexistente y no refleja el tamaño.",
        "El período de recuperación ignora los flujos posteriores y no descuenta el tiempo.",
        "Los costes hundidos son irrelevantes para decidir: ya no se recuperan.",
        "Se comparan alternativas de uso del capital, no proyectos aislados.",
        "El riesgo se refleja en la tasa de descuento, no en flujos optimistas.",
        "Coste del ciclo de vida y coste total de propiedad: construir barato y operar caro es un mal negocio.",
        "La selección de portafolio exige decidir qué NO se hace."
      ],
      "traps": [
        "Aceptar un proyecto por su TIR sin comprobar que el VPN sea positivo y comparable.",
        "Continuar un proyecto por lo ya invertido (falacia del coste hundido).",
        "Ajustar flujos al alza para hacer rentable un proyecto en lugar de subir la tasa.",
        "Comparar construir y comprar en horizontes temporales distintos.",
        "Olvidar los costes de operación y mantenimiento al evaluar la alternativa barata.",
        "Priorizar por scoring cuando los pesos se fijaron para justificar la decisión ya tomada."
      ],
      "resources": [
        {
          "type": "libro",
          "title": "Project Management: A Systems Approach",
          "author": "Harold Kerzner",
          "note": "Capítulos de viabilidad económica, VPN, TIR y selección de proyectos.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Corporate Finance",
          "author": "Brealey, Myers & Allen",
          "note": "Para los fundamentos financieros con rigor: actualización, coste de capital y presupuesto de capital.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "The Principles of Product Development Flow",
          "author": "Donald Reinertsen",
          "note": "El coste del retraso y por qué priorizar por valor dividido entre tamaño es defendible.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Waltzing with Bears",
          "author": "DeMarco & Lister",
          "note": "Gestión de riesgo en proyectos con enfoque económico: por qué ocultar el riesgo es lo caro.",
          "url": ""
        }
      ],
      "lesson": "\n<h4>El valor del dinero en el tiempo</h4>\n<p>Toda decisión de inversión parte de una idea simple: un euro hoy vale más que un euro mañana, porque puede invertirse. La actualización traslada flujos futuros al presente:</p>\n<pre><code>Valor presente de un flujo futuro:\n   VP = VF / (1 + r)^n\n\nr = tasa de descuento (coste de oportunidad del capital)\nn = numero de periodos\n\nValor presente de una serie de flujos:\n   VPN = suma de  VP_i  -  inversion_inicial</code></pre>\n<p>La <strong>tasa de descuento</strong> es el concepto que más se equivoca. No es \"el interés que paga el banco\": es el <strong>coste de oportunidad</strong>, es decir, el rendimiento que se obtendría empleando ese capital en la mejor alternativa de riesgo comparable. Un proyecto debe superar esa tasa para merecer la inversión, porque si no, se está destruyendo valor respecto a la alternativa.</p>\n\n<h4>Los tres criterios y sus defectos</h4>\n<table>\n  <tr><th>Criterio</th><th>Cómo se calcula</th><th>Defecto</th></tr>\n  <tr><td>VPN</td><td>Suma de flujos actualizados menos inversión</td><td>Ninguno conceptual: es el criterio principal. Aceptar si VPN mayor que 0</td></tr>\n  <tr><td>TIR</td><td>Tasa que hace VPN = 0; aceptar si supera la tasa de descuento</td><td>Puede haber varias TIR o ninguna; no refleja el tamaño; supone reinversión a la propia TIR</td></tr>\n  <tr><td>Período de recuperación</td><td>Tiempo hasta recuperar la inversión</td><td>Ignora todo lo que ocurre después y no descuenta el tiempo (salvo la variante descontada)</td></tr>\n</table>\n<p>Ejemplo numérico que conviene saber resolver de cabeza:</p>\n<pre><code>Inversion inicial: 100 000\nFlujos: anio 1 = 60 000, anio 2 = 60 000\nTasa de descuento r = 10%\n\nVPN = 60 000/1.10 + 60 000/1.21 - 100 000\n    = 54 545 + 49 587 - 100 000\n    = +4 132   =>  el proyecto crea valor, se acepta</code></pre>\n<p>Tres reglas de examen que se fallan con frecuencia:</p>\n<ul>\n  <li><strong>Los costes hundidos son irrelevantes.</strong> Lo ya gastado no se recupera y no debe influir en la decisión de continuar. Seguir adelante solo porque \"ya hemos invertido mucho\" es la falacia del coste hundido, y es la que mantiene vivos proyectos muertos.</li>\n  <li><strong>Se comparan alternativas, no proyectos aislados.</strong> La pregunta correcta no es \"¿este proyecto da VPN positivo?\" sino \"¿este uso del capital rinde más que el siguiente mejor uso?\".</li>\n  <li><strong>El riesgo se refleja en la tasa.</strong> Un proyecto incierto se descuenta a una tasa mayor; no se \"arregla\" ajustando los flujos al alza de forma optimista.</li>\n</ul>\n\n<h4>Costes que hay que saber nombrar</h4>\n<ul>\n  <li><strong>Coste del ciclo de vida:</strong> desarrollo más operación, mantenimiento, licencias y retirada. Un sistema barato de construir y carísimo de operar es una mala decisión disfrazada de ahorro.</li>\n  <li><strong>Coste total de propiedad:</strong> incluye infraestructura, personal, formación, soporte y cumplimiento.</li>\n  <li><strong>Coste de oportunidad:</strong> lo que se deja de ganar por destinar recursos a esta opción.</li>\n  <li><strong>Comparación construir frente a comprar o suscribir:</strong> se resuelve comparando valori presente de costes de cada alternativa <em>en el mismo horizonte temporal</em>, y considerando que construir añade coste de mantenimiento futuro que comprar traslada al proveedor.</li>\n</ul>\n\n<h4>Criterios de priorización y selección de portafolio</h4>\n<p>Cuando hay más proyectos que capacidad, la selección es un problema de asignación de recursos escasos. Los métodos habituales, de menos a más formalidad:</p>\n<ul>\n  <li><strong>Puntuación ponderada (scoring):</strong> se definen criterios (valor estratégico, riesgo, retorno, esfuerzo), se ponderan y se puntúa cada proyecto. Simple, transparente y fácilmente manipulable si los pesos se eligen a conveniencia.</li>\n  <li><strong>Clasificación por valor y esfuerzo:</strong> una matriz que separa lo que da mucho valor con poco esfuerzo (hacer ya), mucho valor con mucho esfuerzo (planificar), poco valor con poco esfuerzo (relleno) y poco valor con mucho esfuerzo (no hacer).</li>\n  <li><strong>Modelos de optimización:</strong> selección bajo restricciones de presupuesto y personal, formulada como programación entera. Da la solución óptima pero exige datos que muchas organizaciones no tienen.</li>\n  <li><strong>Criterios de priorización ágiles:</strong> MoSCoW (debe, debería, podría, no ahora), el modelo de Kano (básico, de desempeño, de deleite) y el coste del retraso ponderado (WSJF), que ordena por valor dividido entre tamaño, poniendo precio explícito a no hacerlo ahora.</li>\n</ul>\n<div class=\"callout\"><div class=\"ct\">La pregunta que ordena todo</div><p>Un portafolio se decide con una pregunta incómoda: <strong>¿qué proyecto vamos a <em>dejar de hacer</em> para hacer este?</strong> Si la respuesta es \"ninguno, se hace todo a la vez\", lo que ocurrirá es que todos avanzarán despacio y los plazos se incumplirán en conjunto. La capacidad finita es la restricción, y negarla no la elimina.</p></div>\n",
      "quiz": [
        {
          "q": "Una inversión de 100 000 genera 60 000 en el año 1 y 60 000 en el año 2. Con r = 10%, ¿cuál es el VPN?",
          "options": [
            "20 000",
            "4 132 aproximadamente",
            "-4 132",
            "120 000"
          ],
          "answer": 1,
          "explain": "54 545 + 49 587 − 100 000 = +4 132. Positivo: crea valor a esa tasa de descuento."
        },
        {
          "q": "¿Qué representa la tasa de descuento en un análisis de VPN?",
          "options": [
            "El interés de un préstamo",
            "El coste de oportunidad del capital: el rendimiento de la mejor alternativa de riesgo comparable",
            "La inflación del país",
            "El margen de beneficio esperado"
          ],
          "answer": 1,
          "explain": "Si el proyecto no supera esa tasa, se destruye valor respecto a emplear el capital en otra cosa."
        },
        {
          "q": "Se han gastado 500 000 en un proyecto y el VPN de lo que queda por hacer es negativo. ¿Qué recomienda el análisis?",
          "options": [
            "Continuar para no perder lo invertido",
            "Cancelar: los 500 000 son un coste hundido y no deben influir en la decisión de seguir",
            "Continuar y aumentar el presupuesto",
            "Repetir el análisis hasta que dé positivo"
          ],
          "answer": 1,
          "explain": "Es la falacia del coste hundido. Solo cuentan los flujos futuros frente a las alternativas actuales."
        },
        {
          "q": "¿Cuál es el defecto principal del período de recuperación como criterio de decisión?",
          "options": [
            "Es difícil de calcular",
            "Ignora todos los flujos posteriores a la recuperación y no descuenta el tiempo",
            "Requiere conocer la TIR",
            "Solo sirve para proyectos públicos"
          ],
          "answer": 1,
          "explain": "Puede preferir un proyecto que recupera rápido y luego no rinde nada frente a otro con recuperación más lenta y retorno mucho mayor."
        },
        {
          "q": "Un proveedor ofrece una licencia mensual y el equipo propone construir la misma funcionalidad. ¿Qué hay que comparar?",
          "options": [
            "Solo el coste de desarrollo",
            "El valor presente de los costes de cada alternativa en el mismo horizonte, incluyendo operación, mantenimiento y soporte",
            "Solo la licencia anual",
            "El número de desarrolladores disponibles"
          ],
          "answer": 1,
          "explain": "Construir traslada al equipo un coste de mantenimiento permanente; suscribir lo traslada al proveedor a cambio de una cuota."
        },
        {
          "q": "¿Por qué la TIR puede ser un criterio engañoso?",
          "options": [
            "Porque siempre es menor que el VPN",
            "Porque puede haber varias tasas que anulen el VPN o ninguna, y no refleja el tamaño de la inversión",
            "Porque no tiene en cuenta el tiempo",
            "Porque solo aplica a bonos"
          ],
          "answer": 1,
          "explain": "Con flujos que cambian de signo más de una vez puede haber múltiples TIR. Además, un proyecto pequeño con TIR altísima puede aportar menos valor absoluto que uno grande con TIR menor."
        }
      ]
    },
    "py-m7": {
      "id": "py-m7",
      "title": "Gestión del cambio organizacional y adopción",
      "level": "avanzado",
      "hours": 5,
      "disciplineOrigin": "proyectos",
      "disciplineOriginName": "Administración de proyectos",
      "disciplineOriginColor": "#8b7dff",
      "objectives": [
        "Explicar por qué la mayoría de los fracasos de proyecto son de adopción y no técnicos.",
        "Aplicar los modelos de Kotter y ADKAR con sus diferencias y su uso conjunto.",
        "Diagnosticar cultura organizacional con el modelo de Schein y anticipar resistencia."
      ],
      "keyPoints": [
        "Salidas, resultados y beneficios son tres niveles: sin adopción no hay valor.",
        "Cuando un proyecto cumple alcance, plazo y coste pero no genera beneficio, falla la gestión del cambio.",
        "Kotter: urgencia, coalición, visión, comunicación, eliminar obstáculos, victorias tempranas, consolidar, anclar.",
        "ADKAR es individual y ordenado: conciencia, deseo, conocimiento, capacidad, refuerzo.",
        "Un problema de deseo no se resuelve con formación.",
        "Schein: artefactos, valores declarados y supuestos básicos; la cultura real está en los supuestos.",
        "La resistencia señala pérdidas reales y se gestiona con participación temprana.",
        "Hay que medir adopción, y definir sus indicadores antes de desplegar."
      ],
      "traps": [
        "Atribuir a un problema técnico lo que es falta de adopción.",
        "Responder con formación a la falta de deseo, o con motivación a la falta de capacidad.",
        "Pedir cambio sin cambiar los incentivos que premian la conducta anterior.",
        "Declarar el éxito en el despliegue sin medir uso ni beneficio.",
        "Tratar la resistencia como obstrucción irracional en lugar de como información.",
        "Confundir los valores declarados de la organización con su cultura real."
      ],
      "resources": [
        {
          "type": "libro",
          "title": "Leading Change",
          "author": "John P. Kotter",
          "note": "Los ocho pasos, con los casos que los originaron.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "ADKAR: A Model for Change in Business, Government and Our Community",
          "author": "Jeffrey Hiatt",
          "note": "El modelo individual y su uso diagnóstico.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Organizational Culture and Leadership",
          "author": "Edgar Schein",
          "note": "Los tres niveles de la cultura. Fundamental para entender por qué los cambios no se anclan.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Diffusion of Innovations",
          "author": "Everett Rogers",
          "note": "La curva de adopción y sus categorías, con la noción de masa crítica.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Switch",
          "author": "Heath & Heath",
          "note": "Versión práctica y breve de la gestión del cambio: dirigir al jinete, motivar al elefante y allanar el camino.",
          "url": ""
        }
      ],
      "lesson": "\n<h4>El problema no es el software</h4>\n<p>Un sistema técnicamente correcto que nadie usa es un fracaso completo. La distinción que ordena este módulo: un proyecto entrega <strong>salidas</strong> (el sistema funcionando), habilita <strong>resultados</strong> (el proceso mejora) y solo genera <strong>beneficios</strong> si hay <strong>adopción</strong>. Muchas metodologías de gestión se detienen en las salidas, que es la parte que el equipo controla, y por eso el valor nunca llega.</p>\n<p>La consecuencia práctica para el examen: cuando una pregunta describe un proyecto que cumplió alcance, plazo y presupuesto pero no generó el beneficio esperado, la respuesta casi siempre es <strong>fallo de gestión del cambio</strong>, no fallo técnico ni de planificación.</p>\n\n<h4>Kotter: ocho pasos para el cambio</h4>\n<ol>\n  <li><strong>Crear sentido de urgencia:</strong> sin urgencia compartida no hay movimiento. La urgencia se construye con datos y con consecuencias visibles, no con discursos.</li>\n  <li><strong>Formar una coalición guía</strong> con autoridad, credibilidad, liderazgo y capacidad de comunicación.</li>\n  <li><strong>Formular una visión clara</strong> y una estrategia para lograrla. Una visión que requiere un párrafo explicativo no es una visión.</li>\n  <li><strong>Comunicar la visión</strong> por muchos canales y con el ejemplo de los líderes.</li>\n  <li><strong>Eliminar obstáculos:</strong> procesos, sistemas de incentivos y estructuras que impiden actuar de la forma nueva. Este paso es el que más se salta, y es el que explica la mayoría de los fracasos: se pide cambio con incentivos que premian lo viejo.</li>\n  <li><strong>Generar victorias a corto plazo</strong> visibles y sin ambigüedad, para sostener el esfuerzo.</li>\n  <li><strong>Consolidar y no declarar la victoria demasiado pronto.</strong> La recaída es el patrón más documentado.</li>\n  <li><strong>Anclar los cambios en la cultura</strong> para que sobrevivan al impulso inicial.</li>\n</ol>\n\n<h4>ADKAR: el modelo del individuo</h4>\n<p>Kotter describe el cambio organizacional descendente; ADKAR (Prosci) describe lo que tiene que ocurrir <strong>dentro de cada persona</strong>, en orden y sin saltos:</p>\n<pre><code>A - Awareness  (conciencia):  por que hay que cambiar\nD - Desire     (deseo):       quiero participar en el cambio\nK - Knowledge  (conocimiento): se como cambiar\nA - Ability    (capacidad):   puedo hacerlo en mi trabajo real, con mis herramientas\nR - Reinforcement (refuerzo):  se sostiene con incentivos y seguimiento</code></pre>\n<p>Su valor diagnóstico es que los bloqueos ocurren en un punto concreto, y el remedio es distinto en cada caso. Un equipo con conocimiento y sin deseo no necesita más formación: necesita entender qué gana y qué pierde. Un equipo con deseo y sin capacidad no necesita motivación: necesita que se le quiten barreras. <strong>Confundir la etapa es el error más frecuente: se responde con formación a un problema de deseo</strong>.</p>\n\n<h4>Cultura organizacional: el modelo de Schein</h4>\n<p>La cultura es la razón por la que los cambios no se anclan. Schein la describe en tres niveles, de lo visible a lo profundo:</p>\n<ul>\n  <li><strong>Artefactos:</strong> lo observable — oficinas, procesos, vocabulario, organigrama, qué se premia en la práctica.</li>\n  <li><strong>Valores declarados:</strong> la estrategia, la misión, lo que la organización dice valorar.</li>\n  <li><strong>Supuestos básicos subyacentes:</strong> creencias dadas por ciertas que nadie discute, y que determinan el comportamiento real. Aquí está la cultura de verdad.</li>\n</ul>\n<p>La brecha entre valores declarados y supuestos básicos explica la frase que aparece en proyectos de cambio: \"aquí se dice que se fomenta el error aprendido, pero quien falla no asciende\". Un cambio que contradice un supuesto básico no se sostiene con más comunicación: exige cambiar incentivos y decisiones visibles.</p>\n\n<h4>Difusión y resistencia</h4>\n<p>La <strong>curva de difusión de innovaciones</strong> (Rogers) describe la adopción en el tiempo y clasifica a los adoptantes en innovadores, adoptadores tempranos, mayoría temprana, mayoría tardía y rezagados. Su utilidad práctica es que la resistencia no es un bloque homogéneo: hay que ganar primero a los adoptadores tempranos, que son los que dan credibilidad al resto. La masa crítica se alcanza en el punto de inflexión de la curva, no al principio.</p>\n<p>Sobre la <strong>resistencia</strong>, tres precisiones que cambian la respuesta:</p>\n<ul>\n  <li>No es irracional ni obstruccionismo gratuito: suele señalar una <strong>pérdida real</strong> (estatus, autonomía, dominio, comodidad) o información que la dirección no tiene.</li>\n  <li>Se gestiona con <strong>participación temprana</strong>, no con imposición. Quien participó en el diseño resiste mucho menos.</li>\n  <li>Las reacciones emocionales ante el cambio siguen un patrón predecible: negación, resistencia activa, exploración y compromiso. Confundir la fase de resistencia con una oposición definitiva lleva a abandonar cambios que estaban madurando.</li>\n</ul>\n<div class=\"callout\"><div class=\"ct\">Medir adopción, no solo entrega</div><p>Si el objetivo es la adopción, hay que medirla: porcentaje de uso real, profundidad de uso, procesos migrados, tiempo ahorrado. Un indicador de proyecto que solo cuenta entregas permitirá declarar el éxito sin ningún beneficio. Para cerrar el círculo hay que definir los indicadores de adopción <strong>antes</strong> de desplegar, en el mismo plan donde se define el alcance.</p></div>\n",
      "quiz": [
        {
          "q": "Un proyecto entrega el sistema en plazo y presupuesto, pero el proceso no mejora. ¿Cuál es la causa más probable?",
          "options": [
            "Un fallo técnico",
            "Falta de adopción: no hay gestión del cambio",
            "Error en la estimación",
            "Falta de pruebas"
          ],
          "answer": 1,
          "explain": "Las salidas se entregaron, pero los beneficios requieren que la gente use el sistema y cambie su forma de trabajar."
        },
        {
          "q": "Un equipo sabe perfectamente cómo usar la nueva herramienta pero no la usa. Según ADKAR, ¿en qué etapa está el bloqueo?",
          "options": [
            "Conocimiento",
            "Deseo",
            "Capacidad",
            "Refuerzo"
          ],
          "answer": 1,
          "explain": "Tiene conocimiento pero no deseo. Más formación no sirve: hay que trabajar qué gana y qué pierde con el cambio."
        },
        {
          "q": "En el modelo de Schein, ¿dónde está la cultura real de una organización?",
          "options": [
            "En los artefactos visibles",
            "En los supuestos básicos subyacentes, que se dan por ciertos y no se discuten",
            "En la misión publicada",
            "En el organigrama"
          ],
          "answer": 1,
          "explain": "Los valores declarados pueden contradecir los supuestos básicos, y en ese caso el comportamiento sigue a los supuestos."
        },
        {
          "q": "Un proyecto pide a los equipos adoptar un proceso nuevo, pero las evaluaciones de desempeño siguen premiando la conducta anterior. ¿Qué paso de Kotter se omitió?",
          "options": [
            "Crear urgencia",
            "Eliminar obstáculos: los incentivos que impiden actuar de la forma nueva",
            "Generar victorias tempranas",
            "Formar la coalición"
          ],
          "answer": 1,
          "explain": "Es el paso que más se salta y la causa más común de recaída: se pide cambio mientras se recompensa lo viejo."
        },
        {
          "q": "Los usuarios se resisten al nuevo sistema. ¿Cuál es la interpretación más útil?",
          "options": [
            "Son obstruccionistas",
            "Señalan una pérdida real (autonomía, comodidad, estatus) o información que la dirección desconoce",
            "Falta formación técnica",
            "El sistema es defectuoso"
          ],
          "answer": 1,
          "explain": "La resistencia suele ser información, y se gestiona con participación temprana en el diseño del cambio."
        },
        {
          "q": "¿Cuándo deben definirse los indicadores de adopción?",
          "options": [
            "Después del despliegue, con datos reales",
            "Antes de desplegar, en el mismo plan donde se define el alcance",
            "Nunca: basta con medir entregas",
            "Al cerrar el proyecto"
          ],
          "answer": 1,
          "explain": "Si no se definen antes, no habrá línea base ni forma de saber si el beneficio llegó, y el proyecto se declarará exitoso por entregar."
        }
      ]
    },
    "py-m8": {
      "id": "py-m8",
      "title": "Negociación, conflicto y liderazgo de equipos",
      "level": "avanzado",
      "hours": 5,
      "disciplineOrigin": "proyectos",
      "disciplineOriginName": "Administración de proyectos",
      "disciplineOriginColor": "#8b7dff",
      "objectives": [
        "Distinguir negociación posicional de negociación por intereses y aplicar el método de Harvard.",
        "Elegir un estilo de gestión de conflicto según la situación, en lugar de tener un estilo fijo.",
        "Explicar qué hace funcionar a un equipo distribuido y cómo se degrada la confianza."
      ],
      "keyPoints": [
        "Negociación por intereses: personas, intereses, opciones y criterios objetivos.",
        "MAAN es el punto de comparación; sin él se negocia desde el miedo.",
        "ZOPA: si no hay zona de acuerdo posible, forzarlo es un error.",
        "El anclaje influye; se neutraliza llegando con datos y criterios propios.",
        "Thomas-Kilmann: cinco estilos; lo evaluable es elegir según la situación.",
        "Evitar y competir de forma crónica son el mismo error con distinto signo.",
        "En distribuido la comunicación asíncrona y escrita no es una preferencia, es un requisito.",
        "Confianza = competencia + benevolencia + integridad; la benevolencia es la que más se erosiona a distancia.",
        "Para trabajo cognitivo: autonomía, maestría y propósito superan a los incentivos externos."
      ],
      "traps": [
        "Negociar sobre posiciones cuando el problema es de intereses.",
        "Confundir MAAN con el límite mínimo aceptable: es la alternativa que existe si no hay acuerdo.",
        "Tener un único estilo de gestión de conflicto para todas las situaciones.",
        "Vender calidad para conservar la fecha: se paga con intereses.",
        "Suponer que en un equipo distribuido la comunicación informal surgirá sola.",
        "Aplicar incentivos externos a tareas creativas, donde pueden reducir la motivación."
      ],
      "resources": [
        {
          "type": "libro",
          "title": "Getting to Yes",
          "author": "Fisher, Ury & Patton",
          "note": "El método de negociación por intereses de Harvard, breve y directo.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Getting Past No",
          "author": "William Ury",
          "note": "Cómo negociar con quien no colabora: romper el ciclo de acción y reacción.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "The Five Dysfunctions of a Team",
          "author": "Patrick Lencioni",
          "note": "Confianza, conflicto, compromiso, responsabilidad y resultados. Marco claro para preguntas de equipo.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Drive",
          "author": "Daniel H. Pink",
          "note": "Autonomía, maestría y propósito, y el efecto perverso de los incentivos en trabajo cognitivo.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Peopleware",
          "author": "DeMarco & Lister",
          "note": "El clásico sobre por qué los equipos rinden o no rinden, y el coste de interrumpirlos.",
          "url": ""
        }
      ],
      "lesson": "\n<h4>Negociación: posiciones frente a intereses</h4>\n<p>La negociación posicional consiste en defender una cifra o una postura y ceder por tramos. Su problema es que consume valor: las partes se anclan, el acuerdo refleja el poder relativo y no la calidad de las razones, y la relación se deteriora en cada ronda.</p>\n<p>El método de negociación por intereses (Harvard) se apoya en cuatro elementos:</p>\n<ol>\n  <li><strong>Separar las personas del problema:</strong> atacar el problema sin atacar a quien lo plantea. Duro con el asunto, suave con la persona.</li>\n  <li><strong>Centrarse en los intereses, no en las posiciones:</strong> la posición es lo que se pide; el interés es por qué se pide. Detrás de \"necesito dos semanas más\" suele haber \"temo desplegar sin pruebas de carga\".</li>\n  <li><strong>Generar opciones de beneficio mutuo:</strong> ampliar el pastel antes de repartirlo. Casi siempre hay diferencias de prioridades, de plazos y de tolerancia al riesgo que permiten intercambios (negociación integrativa).</li>\n  <li><strong>Insistir en criterios objetivos:</strong> precios de referencia, normas técnicas, precedentes, costes demostrables. Un criterio externo despersonaliza la discusión.</li>\n</ol>\n<pre><code>Conceptos que hay que nombrar con precision:\n\nMAAN (BATNA): mejor alternativa a un acuerdo negociado.\n   Es el punto de comparacion. Sin MAAN claro se acepta\n   cualquier cosa y se negocia desde el miedo.\n\nZOPA: zona de posible acuerdo, el solapamiento entre lo\n   minimo aceptable de cada parte. Si no existe, no hay\n   acuerdo posible y forzarlo es un error.\n\nAnclaje: el primer numero dicho influye en el resultado,\n   por eso conviene preparar datos antes de empezar.</code></pre>\n<p>Sobre el <strong>anclaje</strong>, la recomendación práctica que se pregunta: llegar con criterios objetivos y datos propios, porque quien no tiene referencia acepta el marco del otro. Y una advertencia que distingue la negociación de posiciones de la integrativa: en proyectos de software los recursos, el alcance y la fecha suelen ser negociables, pero <strong>la calidad no debería serlo</strong>: vender calidad a cambio de plazo produce un acuerdo que se pagará con intereses.</p>\n\n<h4>Conflictos: estilos y elección</h4>\n<p>El modelo de Thomas-Kilmann describe cinco estilos según dos dimensiones (cuánto se atiende a los propios intereses y cuánto a los de la otra parte):</p>\n<table>\n  <tr><th>Estilo</th><th>Cuándo es adecuado</th><th>Cuándo es dañino</th></tr>\n  <tr><td>Competir</td><td>Emergencias, decisiones de vida o muerte, asuntos de principios</td><td>Uso habitual: destruye la confianza y silencia información</td></tr>\n  <tr><td>Colaborar</td><td>Asuntos importantes, tiempo disponible, relación a largo plazo</td><td>Conflictos triviales donde el coste supera el beneficio</td></tr>\n  <tr><td>Comprometerse</td><td>Soluciones temporales, plazos ajustados, posiciones de igual poder</td><td>Como salida por defecto: acuerdos mediocres que nadie defiende</td></tr>\n  <tr><td>Evitar</td><td>Tema trivial, momento inadecuado, necesidad de enfriar</td><td>Evasión crónica: el conflicto se acumula y estalla peor</td></tr>\n  <tr><td>Ceder</td><td>El asunto importa mucho más al otro y la relación prima</td><td>De forma sistemática: se pierde credibilidad</td></tr>\n</table>\n<p>Lo que se evalúa no es tener un estilo favorito, sino <strong>elegirlo según la situación</strong>. Un director que compite siempre y otro que evita siempre cometen el mismo error con distinto signo.</p>\n\n<h4>Equipos distribuidos</h4>\n<p>La distribución rompe tres cosas que en co-locación eran gratis: la comunicación informal, la sincronía y la confianza por contacto. Las prácticas que compensan:</p>\n<ul>\n  <li><strong>Comunicación asíncrona por defecto:</strong> decisiones escritas, documentos compartidos y canales con contexto. Si una decisión no está escrita, no existe para quien está en otro huso horario.</li>\n  <li><strong>Solapamiento de horario explícito:</strong> unas horas de coincidencia garantizada valen más que la disponibilidad nominal todo el día.</li>\n  <li><strong>Contratos de trabajo claros:</strong> qué se espera, cuándo y en qué formato. La ambigüedad que en co-locación se resuelve preguntando, en distribuido se resuelve suponiendo.</li>\n  <li><strong>Contexto escrito para las decisiones:</strong> sobre todo el <em>por qué</em>. Sin él, las decisiones se reinterpretan mal y se reabren constantemente.</li>\n</ul>\n<p>Sobre la <strong>confianza</strong>, el modelo más útil la descompone en tres componentes: <strong>competencia</strong> (hace bien su trabajo), <strong>benevolencia</strong> (le importa el interés del equipo y no solo el suyo) y <strong>integridad</strong> (cumple lo que dice). En equipos distribuidos la benevolencia es la que más se erosiona, porque no se observan las señales informales que la sostienen, y de ahí que las prácticas de reconocimiento explícito tengan tanto peso.</p>\n\n<h4>Liderazgo y motivación</h4>\n<p>Dos distinciones que se preguntan:</p>\n<ul>\n  <li><strong>Liderazgo transaccional frente a transformacional:</strong> el primero intercambia recompensa por cumplimiento y es adecuado para operaciones estables; el segundo cambia expectativas y capacidades, y es el que se necesita en contextos de cambio. No son excluyentes: un buen responsable usa ambos según la situación.</li>\n  <li><strong>Motivación extrínseca e intrínseca:</strong> los incentivos externos funcionan para tareas mecánicas y pueden <em>empeorar</em> el rendimiento en tareas creativas o de resolución de problemas (el efecto de sobrejustificación). Para trabajo cognitivo, los tres motores que importan son <strong>autonomía, maestría y propósito</strong>. Es la razón por la que la microgestión degrada el rendimiento de un equipo competente.</li>\n</ul>\n<p>Y un cierre que resume bien el área: <strong>los proyectos complejos con plazos exigentes no fallan por falta de herramientas de planificación, sino por falta de criterio en las decisiones y por mala gestión de las personas que tienen que sostenerlas</strong>. El perfil de egreso pide, literalmente, \"espíritu de crítica constructiva y consolidación del equipo de trabajo\": eso no se logra con un diagrama de Gantt.</p>\n",
      "quiz": [
        {
          "q": "El cliente exige dos semanas más de plazo. Al preguntar, resulta que teme desplegar sin pruebas de carga. ¿Qué elemento del método de Harvard se aplicó?",
          "options": [
            "Separar personas del problema",
            "Centrarse en intereses en lugar de posiciones",
            "Generar opciones de beneficio mutuo",
            "Insistir en criterios objetivos"
          ],
          "answer": 1,
          "explain": "La posición era 'dos semanas'; el interés era la confianza en la estabilidad. Conocer el interés abre opciones que la posición cierra."
        },
        {
          "q": "¿Qué es el MAAN (BATNA)?",
          "options": [
            "El mínimo aceptable en la negociación",
            "El mejor resultado posible",
            "La mejor alternativa a un acuerdo negociado: lo que se hará si no hay acuerdo",
            "La primera oferta"
          ],
          "answer": 2,
          "explain": "Es el punto de comparación que determina si conviene aceptar. Confundirlo con el mínimo aceptable es el error más común."
        },
        {
          "q": "Dos partes tienen rangos aceptables que no se solapan. ¿Qué implica?",
          "options": [
            "Hay que negociar más tiempo",
            "No existe zona de posible acuerdo: el acuerdo es imposible y forzarlo produce un compromiso que se incumplirá",
            "Basta con generar más opciones",
            "Hay que usar criterios objetivos"
          ],
          "answer": 1,
          "explain": "Sin ZOPA, la única salida honesta es cambiar las condiciones (ampliar el pastel) o reconocer que no hay trato."
        },
        {
          "q": "Un conflicto menor surge en una reunión con el equipo, con plazos ajustados y sin impacto relevante. ¿Qué estilo de Thomas-Kilmann es más adecuado?",
          "options": [
            "Competir",
            "Colaborar en profundidad",
            "Evitar o comprometer rápidamente, según el caso",
            "Ceder siempre"
          ],
          "answer": 2,
          "explain": "Para lo trivial con coste superior al beneficio, gastar tiempo en colaboración es un mal uso del recurso. El criterio es la situación, no la preferencia."
        },
        {
          "q": "En un equipo distribuido en tres husos horarios, ¿qué práctica es imprescindible?",
          "options": [
            "Reuniones diarias de todos",
            "Comunicación asíncrona escrita y decisiones documentadas con su contexto",
            "Más correos de seguimiento",
            "Centralizar todas las decisiones en un líder"
          ],
          "answer": 1,
          "explain": "Sin registro escrito, quien no coincidió en horario carece de la decisión y de su porqué, y la reinterpretará."
        },
        {
          "q": "Se aplican bonificaciones por productividad medida en líneas de código a un equipo que hace trabajo de diseño complejo. ¿Qué se espera?",
          "options": [
            "Mejora clara",
            "Posible deterioro: los incentivos externos pueden reducir la motivación intrínseca en tareas cognitivas y desplazar el foco a la métrica",
            "Ningún efecto",
            "Mejora solo si la bonificación es grande"
          ],
          "answer": 1,
          "explain": "El efecto de sobrejustificación y la ley de Goodhart se combinan: la métrica se convierte en el objetivo y deja de medir lo que importaba."
        }
      ]
    },
    "fd-m1": {
      "id": "fd-m1",
      "title": "Álgebra lineal para computación",
      "level": "base",
      "hours": 5,
      "disciplineOrigin": "fundamentos",
      "disciplineOriginName": "Fundamentos teóricos y aplicaciones avanzadas",
      "disciplineOriginColor": "#ff7ab8",
      "objectives": [
        "Interpretar una matriz como transformación lineal y no como una tabla de números.",
        "Calcular rango, determinante, autovalores y diagonalización.",
        "Explicar qué aporta cada descomposición (LU, QR, SVD) y por qué importa la estabilidad numérica."
      ],
      "keyPoints": [
        "Ax = b tiene solución si y solo si b está en el espacio columna de A.",
        "rango + nulidad = n (número de columnas).",
        "Sistema compatible determinado si rango(A) = rango([A|b]) = n.",
        "Mínimos cuadrados: x = (AᵀA)⁻¹Aᵀb; el residuo es ortogonal al espacio columna.",
        "A = PDP⁻¹ permite calcular A^k y estudiar la dinámica.",
        "Matriz simétrica real: autovalores reales y autovectores ortogonales.",
        "SVD da rango, mejor aproximación de rango k y base de la compresión y de PCA.",
        "Número de condición alto = pérdida de precisión; no invertir matrices explícitamente."
      ],
      "traps": [
        "Confundir rango con número de filas o de columnas.",
        "Olvidar que autovalores pueden ser complejos en matrices no simétricas.",
        "Calcular (AᵀA)⁻¹Aᵀb cuando AᵀA es mal condicionada: usar QR.",
        "Suponer que toda matriz cuadrada es diagonalizable.",
        "Confundir valores singulares (siempre ≥ 0) con autovalores (pueden ser negativos).",
        "Usar el determinante para decidir si un sistema es resoluble numéricamente: el determinante no mide condicionamiento."
      ],
      "resources": [
        {
          "type": "libro",
          "title": "Linear Algebra and Its Applications",
          "author": "Gilbert Strang",
          "note": "El texto estándar. Sus clases en MIT OpenCourseWare cubren exactamente este temario.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Introduction to Linear Algebra",
          "author": "Gilbert Strang",
          "note": "Versión introductoria del mismo autor, más accesible si necesitas reconstruir bases.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Numerical Linear Algebra",
          "author": "Trefethen & Bau",
          "note": "Para entender estabilidad, condicionamiento y por qué cada descomposición existe. Excelente y breve.",
          "url": ""
        },
        {
          "type": "video",
          "title": "18.06 Linear Algebra",
          "author": "Gilbert Strang, MIT OpenCourseWare",
          "note": "Curso completo. Las clases sobre SVD y proyecciones son las más rentables para este programa.",
          "url": "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/"
        }
      ],
      "lesson": "\n<h4>Una matriz es una transformación</h4>\n<p>La lectura que hay que adoptar: la matriz A de m×n transforma vectores de R^n en vectores de R^m. Sus columnas son <strong>las imágenes de los vectores de la base canónica</strong>. Toda la teoría se entiende desde ahí:</p>\n<ul>\n  <li><strong>Espacio columna (imagen):</strong> todos los vectores que A puede alcanzar. Si b no está en él, el sistema Ax = b no tiene solución.</li>\n  <li><strong>Espacio nulo (kernel):</strong> los vectores que A envía a cero. Si contiene algo más que el vector nulo, A no es inyectiva: información se pierde.</li>\n  <li><strong>Rango:</strong> dimensión de la imagen = dimensión del espacio columna = número de filas linealmente independientes.</li>\n  <li><strong>Teorema de la dimensión:</strong> rango + nulidad = n (número de columnas).</li>\n</ul>\n\n<h4>Sistemas lineales y los cuatro casos</h4>\n<p>Un sistema Ax = b puede ser:</p>\n<table>\n  <tr><th>Situación</th><th>Condición</th><th>Caso</th></tr>\n  <tr><td>Solución única</td><td>rango(A) = rango([A|b]) = n</td><td>Determinado</td></tr>\n  <tr><td>Infinitas soluciones</td><td>rango(A) = rango([A|b]) &lt; n</td><td>Subdeterminado; hay grados de libertad</td></tr>\n  <tr><td>Ninguna solución</td><td>rango(A) &lt; rango([A|b])</td><td>Incompatible; se busca solución por mínimos cuadrados</td></tr>\n</table>\n<p>La eliminación gaussiana con pivoteo parcial es el método directo; el pivoteo es imprescindible porque sin él los errores de redondeo pueden dominar. El coste es Θ(n³) para matrices densas.</p>\n\n<h4>Espacios vectoriales, base y ortogonalidad</h4>\n<p>Un conjunto es <strong>linealmente independiente</strong> si ninguna combinación no trivial da cero. Una <strong>base</strong> es un conjunto independiente que genera todo el espacio. La <strong>dimensión</strong> es el número de elementos de cualquier base.</p>\n<p>La ortogonalidad es lo que hace todo fácil: si los vectores son ortogonales, las proyecciones se calculan con productos internos sin resolver sistemas. De ahí el interés de las bases ortonormales y de Gram-Schmidt. La <strong>proyección ortogonal</strong> de b sobre el subespacio generado por las columnas de A es la solución que minimiza el error:</p>\n<pre><code>Solucion de minimos cuadrados:  x = (A^T A)^(-1) A^T b\nInterpretacion: se resuelve A^T(Ax - b) = 0, es decir,\nel residuo es ortogonal al espacio columna.</code></pre>\n\n<h4>Autovalores, autovectores y diagonalización</h4>\n<p>Un <strong>autovector</strong> v de A cumple Av = λv: la transformación solo lo escala, no lo gira. Se calculan resolviendo det(A − λI) = 0, el polinomio característico.</p>\n<p>A es <strong>diagonalizable</strong> si tiene n autovectores linealmente independientes: A = PDP⁻¹, con D diagonal de autovalores. Consecuencias que se preguntan:</p>\n<ul>\n  <li>Las potencias se calculan fácil: A^k = PD^k P⁻¹. De aquí sale la dinámica de cadenas de Markov.</li>\n  <li>Una matriz <strong>simétrica real</strong> tiene autovalores reales y autovectores ortogonales: siempre es diagonalizable ortogonalmente, A = QDQᵀ.</li>\n  <li>El <strong>espectro</strong> (conjunto de autovalores) determina la estabilidad de sistemas dinámicos y la convergencia de métodos iterativos.</li>\n</ul>\n\n<h4>Descomposiciones: para qué sirve cada una</h4>\n<table>\n  <tr><th>Descomposición</th><th>Qué da</th><th>Uso típico</th></tr>\n  <tr><td>LU</td><td>A = LU (con pivoteo PA = LU)</td><td>Resolver varios sistemas con la misma A barato: una factorización, muchas sustituciones Θ(n²)</td></tr>\n  <tr><td>QR</td><td>A = QR, Q ortogonal, R triangular</td><td>Mínimos cuadrados numéricamente estables y cálculo de autovalores</td></tr>\n  <tr><td>Cholesky</td><td>A = LLᵀ para A simétrica definida positiva</td><td>La mitad del coste de LU; aparece en regresión y optimización</td></tr>\n  <tr><td>SVD</td><td>A = UΣVᵀ</td><td>El más general: rango, compresión, reducción de dimensionalidad, pseudoinversa</td></tr>\n  <tr><td>Espectral</td><td>A = QΛQᵀ para A simétrica</td><td>Análisis de componentes principales, grafos y sistemas dinámicos</td></tr>\n</table>\n<p>La <strong>SVD</strong> merece atención especial: los valores singulares son las raíces de los autovalores de AᵀA, siempre no negativos, y su número distinto de cero es el rango. Truncar los valores singulares pequeños da la mejor aproximación de rango k en norma de Frobenius (teorema de Eckart-Young), que es exactamente el fundamento de la compresión y del análisis de componentes principales.</p>\n\n<h4>Estabilidad numérica</h4>\n<p>El <strong>número de condición</strong> κ(A) = ‖A‖·‖A⁻¹‖ mide cuánto amplifica A los errores relativos de la entrada. Con κ = 10¹² en doble precisión (16 dígitos), se pierden doce dígitos: el resultado no tiene ningún dígito fiable. Regla práctica: <strong>nunca calcular la inversa explícitamente</strong> para resolver un sistema; se factoriza. Y preferir métodos estables (QR) sobre los inestables (ecuaciones normales), aunque cuesten algo más.</p>\n",
      "quiz": [
        {
          "q": "Una matriz A de 5×7 tiene rango 3. ¿Cuál es la dimensión de su espacio nulo?",
          "options": [
            "2",
            "3",
            "4",
            "7"
          ],
          "answer": 2,
          "explain": "Nulidad = n − rango = 7 − 3 = 4, donde n es el número de columnas."
        },
        {
          "q": "¿Cuándo tiene el sistema Ax = b infinitas soluciones?",
          "options": [
            "Cuando rango(A) = rango([A|b]) = n",
            "Cuando rango(A) = rango([A|b]) &lt; n",
            "Cuando rango(A) &lt; rango([A|b])",
            "Cuando A es cuadrada"
          ],
          "answer": 1,
          "explain": "Si los rangos coinciden hay solución, y si el rango es menor que el número de incógnitas quedan grados de libertad: infinitas soluciones."
        },
        {
          "q": "¿Por qué se prefiere QR a las ecuaciones normales para mínimos cuadrados?",
          "options": [
            "Porque es más rápido",
            "Porque evita elevar al cuadrado el número de condición y es numéricamente más estable",
            "Porque no requiere ortogonalidad",
            "Porque da solución exacta siempre"
          ],
          "answer": 1,
          "explain": "Formar AᵀA eleva κ(A) al cuadrado, lo que puede destruir la precisión. QR trabaja con la matriz original."
        },
        {
          "q": "El teorema de Eckart-Young se relaciona con la SVD porque:",
          "options": [
            "Calcula autovalores complejos",
            "Afirma que truncar los valores singulares pequeños da la mejor aproximación de rango k",
            "Demuestra que toda matriz es invertible",
            "Relaciona determinante y traza"
          ],
          "answer": 1,
          "explain": "Es el fundamento de la compresión de datos y del análisis de componentes principales: la mejor aproximación de bajo rango se obtiene truncando la SVD."
        },
        {
          "q": "Una matriz tiene número de condición 10¹⁰ y se resuelve en doble precisión. ¿Qué se espera?",
          "options": [
            "Resultado exacto",
            "Pérdida de unos diez dígitos de precisión: el resultado puede no tener dígitos fiables",
            "El método falla siempre",
            "El error depende solo del tamaño de la matriz"
          ],
          "answer": 1,
          "explain": "El condicionamiento amplifica el error relativo de la entrada. Con κ = 10¹⁰ y 16 dígitos disponibles, quedan unos seis dígitos fiables en el mejor caso."
        }
      ]
    },
    "fd-m2": {
      "id": "fd-m2",
      "title": "Matemática discreta, lógica y técnicas de demostración",
      "level": "base",
      "hours": 5,
      "disciplineOrigin": "fundamentos",
      "disciplineOriginName": "Fundamentos teóricos y aplicaciones avanzadas",
      "disciplineOriginColor": "#ff7ab8",
      "objectives": [
        "Aplicar inducción, contradicción y contrapositiva con rigor formal.",
        "Resolver problemas de conteo y usar el principio del palomar.",
        "Traducir enunciados a lógica de predicados y negarlos correctamente."
      ],
      "keyPoints": [
        "Contrapositiva equivalente; recíproca e inversa no lo son.",
        "p→q ≡ ¬p ∨ q; ¬(p→q) ≡ p ∧ ¬q.",
        "¬∀x P(x) ≡ ∃x ¬P(x) y viceversa. El orden de cuantificadores distintos no se intercambia.",
        "Inducción requiere caso base explícito, hipótesis y paso; a veces hacen falta dos casos base.",
        "P(n,k) = n!/(n−k)!; C(n,k) = n!/(k!(n−k)!).",
        "Palomar: n objetos en m cajas con n &gt; m ⇒ alguna caja tiene ⌈n/m⌉ o más.",
        "Inclusión-exclusión alterna signos."
      ],
      "traps": [
        "Demostrar la recíproca creyendo demostrar la implicación.",
        "Omitir el caso base en la inducción o no declarar la hipótesis inductiva.",
        "Negar mal un cuantificador anidado (sobre todo al intercambiar ∀ y ∃).",
        "Usar permutaciones cuando el orden no importa o combinaciones cuando sí importa.",
        "Confundir el número de subconjuntos (2^n) con el de subconjuntos de tamaño k (C(n,k)).",
        "Aplicar el palomar sin justificar que n &gt; m."
      ],
      "resources": [
        {
          "type": "libro",
          "title": "Discrete Mathematics and Its Applications",
          "author": "Kenneth Rosen",
          "note": "El texto estándar del área. Los capítulos de lógica, inducción y conteo son el núcleo preguntable.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Mathematics for Computer Science",
          "author": "Lehman, Leighton & Meyer",
          "note": "Gratuito del MIT. Excelente en inducción y demostraciones; más riguroso que Rosen en la parte formal.",
          "url": "https://courses.csail.mit.edu/6.042/spring18/mcs.pdf"
        },
        {
          "type": "libro",
          "title": "Concrete Mathematics",
          "author": "Graham, Knuth & Patashnik",
          "note": "Para quien quiera dominar sumatorias y recurrencias a fondo. Exigente.",
          "url": ""
        },
        {
          "type": "video",
          "title": "6.042J Mathematics for Computer Science",
          "author": "MIT OpenCourseWare",
          "note": "Curso completo con ejercicios. La parte de inducción y teoría de números es muy sólida.",
          "url": "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/"
        }
      ],
      "lesson": "\n<h4>Lógica proposicional</h4>\n<p>Conectivas: negación (¬), conjunción (∧), disyunción (∨), implicación (→) y bicondicional (↔). Las equivalencias que se usan todo el tiempo:</p>\n<pre><code>p -> q   ===   ¬q -> ¬p          (contrapositiva, EQUIVALENTE)\np -> q   =/=   q -> p            (reciproca, NO equivalente)\np -> q   =/=   ¬p -> ¬q          (inversa, NO equivalente)\np -> q   ===   ¬p v q            (definicion de la implicacion)\n¬(p ^ q) ===   ¬p v ¬q           (De Morgan)\n¬(p v q) ===   ¬p ^ ¬q           (De Morgan)\n¬(p -> q) ===  p ^ ¬q            (negacion de implicacion: muy usada)</code></pre>\n<p>La confusión entre una implicación y su recíproca es el error lógico más frecuente. \"Si llueve, la calle está mojada\" no implica \"si la calle está mojada, llueve\".</p>\n\n<h4>Lógica de predicados y cuantificadores</h4>\n<p>La negación de cuantificadores sigue una regla mecánica: se intercambian y se niega el predicado.</p>\n<pre><code>¬(para todo x, P(x))       ===   existe x tal que ¬P(x)\n¬(existe x tal que P(x))   ===   para todo x, ¬P(x)\n\nEjemplo de examen:\n\"Todo estudiante aprobo alguna materia\"\n  = para todo e, existe m : Aprobo(e, m)\nSu negacion:\n  = existe e tal que para todo m, ¬Aprobo(e, m)\n  = \"Hay un estudiante que no aprobo ninguna materia\"</code></pre>\n<p>El orden de cuantificadores distintos <strong>no se puede intercambiar</strong>: \"para todo x existe y\" (y puede depender de x) es más débil que \"existe y para todo x\" (el mismo y sirve para todos).</p>\n\n<h4>Técnicas de demostración</h4>\n<table>\n  <tr><th>Técnica</th><th>Estructura</th><th>Cuándo conviene</th></tr>\n  <tr><td>Directa</td><td>Suponer p, deducir q</td><td>Cuando la cadena de deducción es natural</td></tr>\n  <tr><td>Contrapositiva</td><td>Suponer ¬q, deducir ¬p</td><td>Cuando ¬q da más información que p</td></tr>\n  <tr><td>Contradicción</td><td>Suponer p ∧ ¬q, llegar a ⊥</td><td>Para demostrar que algo NO existe o NO es cierto</td></tr>\n  <tr><td>Inducción</td><td>Caso base + paso inductivo</td><td>Afirmaciones sobre enteros, estructuras recursivas</td></tr>\n  <tr><td>Inducción fuerte</td><td>Se supone cierto para todo k &lt; n</td><td>Cuando el paso necesita más que el caso n−1</td></tr>\n  <tr><td>Constructiva</td><td>Se exhibe el objeto</td><td>Para demostrar existencia</td></tr>\n  <tr><td>Por casos</td><td>Se cubren todos los casos exhaustivamente</td><td>Cuando la estructura se ramifica pronto</td></tr>\n</table>\n<p>La inducción es la técnica más preguntada. Estructura obligatoria, y omitir el caso base es un error penalizado:</p>\n<pre><code>Afirmacion: suma de 1 a n de i = n(n+1)/2\n\nCaso base (n = 1): 1 = 1(2)/2 = 1. Correcto.\nHipotesis inductiva: se supone cierto para n.\nPaso inductivo: hay que probar para n+1.\n  suma de 1 a n+1 = (suma de 1 a n) + (n+1)\n                  = n(n+1)/2 + (n+1)              [por hipotesis]\n                  = (n+1)(n/2 + 1)\n                  = (n+1)(n+2)/2                  [forma requerida]\nConclusion: cierto para todo n >= 1.</code></pre>\n<div class=\"callout\"><div class=\"ct\">Cuidado con el caso base en inducción fuerte</div><p>En algunos problemas hacen falta <strong>dos</strong> casos base. Ejemplo clásico: demostrar que todo entero n ≥ 2 se factoriza en primos usando el paso inductivo que distingue entre n+1 primo y compuesto: si es compuesto, se descompone en dos factores <em>menores</em>, y si el menor es 1 o 2 el argumento necesita el caso base correspondiente. Omitirlo invalida la prueba.</p></div>\n\n<h4>Conteo</h4>\n<ul>\n  <li><strong>Principio del producto:</strong> si una tarea tiene m formas y otra n independientes, hay m·n formas de hacerlas en secuencia.</li>\n  <li><strong>Principio de la suma:</strong> si son alternativas mutuamente excluyentes, se suman.</li>\n  <li><strong>Permutaciones:</strong> P(n,k) = n!/(n−k)! — importa el orden sin repetición.</li>\n  <li><strong>Combinaciones:</strong> C(n,k) = n!/(k!(n−k)!) — no importa el orden. Es el número de subconjuntos de tamaño k.</li>\n  <li><strong>Con repetición:</strong> combinaciones con repetición = C(n+k−1, k). El truco de las barras y estrellas.</li>\n  <li><strong>Principio de inclusión-exclusión:</strong> |A ∪ B| = |A| + |B| − |A ∩ B|, generalizable a más conjuntos alternando signos.</li>\n  <li><strong>Principio del palomar:</strong> si se reparten n objetos en m cajas y n &gt; m, alguna caja tiene al menos dos. Generalización: alguna caja tiene al menos ⌈n/m⌉.</li>\n</ul>\n<p>El principio del palomar se pregunta mucho porque permite demostraciones de existencia sin construir nada. Ejemplo: en cualquier grupo de 13 personas, al menos dos cumplen años el mismo mes (13 &gt; 12).</p>\n",
      "quiz": [
        {
          "q": "¿Cuál es la negación de 'para todo x existe y tal que P(x, y)'?",
          "options": [
            "Existe x tal que para todo y, ¬P(x, y)",
            "Para todo x existe y tal que ¬P(x, y)",
            "Existe x existe y tal que ¬P(x, y)",
            "Para todo x para todo y, ¬P(x, y)"
          ],
          "answer": 0,
          "explain": "Se niega de fuera hacia dentro: ∀x∃y P se convierte en ∃x∀y ¬P. El orden se invierte al negar."
        },
        {
          "q": "¿Cuál es la contrapositiva de 'si un número es divisible por 4, entonces es par'?",
          "options": [
            "Si es par, entonces es divisible por 4",
            "Si no es par, entonces no es divisible por 4",
            "Si no es divisible por 4, entonces no es par",
            "Si es impar, entonces es divisible por 4"
          ],
          "answer": 1,
          "explain": "La contrapositiva de p→q es ¬q→¬p. 'No es par' (impar) implica 'no divisible por 4'. La opción 0 es la recíproca y la 2 es la inversa, ninguna equivalente."
        },
        {
          "q": "¿Cuántos subconjuntos de tamaño 3 tiene un conjunto de 7 elementos?",
          "options": [
            "21",
            "35",
            "210",
            "343"
          ],
          "answer": 1,
          "explain": "C(7,3) = 7!/(3!·4!) = (7·6·5)/(3·2·1) = 35. El orden no importa, así que son combinaciones."
        },
        {
          "q": "En un grupo de 25 personas, ¿qué garantiza el principio del palomar si hay 12 meses?",
          "options": [
            "Nada, es cuestión de azar",
            "Que al menos 3 personas cumplen años el mismo mes, porque ⌈25/12⌉ = 3",
            "Que exactamente 2 comparten mes",
            "Que todas cumplen en meses distintos"
          ],
          "answer": 1,
          "explain": "⌈25/12⌉ = 3. Con 25 objetos en 12 cajas, alguna caja tiene al menos 3."
        },
        {
          "q": "En una inducción se omite el caso base. ¿Qué se puede concluir de la demostración?",
          "options": [
            "Es válida si el paso inductivo es correcto",
            "Es inválida: el paso inductivo puede ser correcto y la afirmación falsa (por ejemplo, 'todo n es igual a n+1')",
            "Es válida para n grande",
            "Solo falla para n = 0"
          ],
          "answer": 1,
          "explain": "Sin caso base la cadena no arranca. Hay pasos inductivos formalmente correctos que demuestran afirmaciones falsas para todo n."
        }
      ]
    },
    "fd-m3": {
      "id": "fd-m3",
      "title": "Probabilidad y estadística para el análisis experimental",
      "level": "intermedio",
      "hours": 5,
      "disciplineOrigin": "fundamentos",
      "disciplineOriginName": "Fundamentos teóricos y aplicaciones avanzadas",
      "disciplineOriginColor": "#ff7ab8",
      "objectives": [
        "Aplicar probabilidad condicional, independencia y el teorema de Bayes.",
        "Distinguir estimación puntual de intervalos de confianza y explicar qué significa un valor p.",
        "Elegir la prueba estadística adecuada y reconocer los errores de interpretación habituales."
      ],
      "keyPoints": [
        "P(A|B) = P(A∩B)/P(B); independencia significa P(A∩B) = P(A)P(B).",
        "Independencia y exclusión mutua son conceptos opuestos en la práctica.",
        "Bayes: P(A|B) = P(B|A)P(A)/P(B); la tasa base domina.",
        "E[X+Y] = E[X]+E[Y] siempre; Var(X+Y) = Var(X)+Var(Y) solo con independencia.",
        "TCL: la suma de muchas variables i.i.d. converge a normal.",
        "La varianza muestral divide entre n−1 para ser insesgada.",
        "El IC del 95% es sobre el procedimiento, no sobre este intervalo concreto.",
        "El valor p no es la probabilidad de que la nula sea cierta ni mide tamaño de efecto.",
        "Comparaciones múltiples exigen corrección."
      ],
      "traps": [
        "Confundir independencia con exclusión mutua.",
        "Interpretar el valor p como probabilidad de que la hipótesis nula sea verdadera.",
        "Decir que hay 95% de probabilidad de que el parámetro esté en el intervalo calculado.",
        "Usar la t de Student con muestras claramente no normales y pequeñas: usar pruebas no paramétricas.",
        "Comparar 20 grupos sin corrección por comparaciones múltiples.",
        "Reportar solo la media de un benchmark sin dispersión ni percentiles."
      ],
      "resources": [
        {
          "type": "libro",
          "title": "Introduction to Probability",
          "author": "Bertsekas & Tsitsiklis",
          "note": "El mejor texto introductorio serio de probabilidad. Los ejercicios de Bayes son exactamente el nivel de examen.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "All of Statistics",
          "author": "Larry Wasserman",
          "note": "Cubre probabilidad e inferencia de forma compacta y moderna. Ideal para el bloque de métodos experimentales.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Statistics Done Wrong",
          "author": "Alex Reinhart",
          "note": "Corto y muy útil: catálogo de errores estadísticos que aparecen en artículos publicados.",
          "url": ""
        },
        {
          "type": "video",
          "title": "6.041 Probabilistic Systems Analysis",
          "author": "MIT OpenCourseWare (Tsitsiklis)",
          "note": "Curso completo de probabilidad con el autor del libro. Excelente en condicional y Bayes.",
          "url": "https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/"
        },
        {
          "type": "paper",
          "title": "Statistical Modeling: The Two Cultures",
          "author": "Leo Breiman (2001)",
          "note": "Sobre la diferencia entre modelar por explicación y por predicción. Muy citado en aprendizaje automático.",
          "url": ""
        }
      ],
      "lesson": "\n<h4>Axiomas y probabilidad condicional</h4>\n<p>La probabilidad es una función sobre un espacio muestral que cumple no negatividad, P(Ω) = 1 y aditividad sobre sucesos disjuntos. Todo lo demás se deduce, incluida la regla de la suma:</p>\n<pre><code>P(A o B) = P(A) + P(B) - P(A y B)</code></pre>\n<p>La <strong>probabilidad condicional</strong> es la herramienta central:</p>\n<pre><code>P(A | B) = P(A y B) / P(B),  con P(B) > 0\n\nIndependencia: P(A y B) = P(A)·P(B), equivalente a P(A|B) = P(A)</code></pre>\n<p>Confundir <strong>independencia</strong> con <strong>exclusión mutua</strong> es el error más común: dos sucesos mutuamente excluyentes con probabilidad positiva son fuertemente dependientes (si ocurre uno, el otro es imposible).</p>\n\n<h4>Teorema de Bayes</h4>\n<pre><code>P(A | B) = P(B | A) · P(A) / P(B)\n\nForma extendida (particion del espacio muestral):\nP(A | B) = P(B|A)P(A) / [ P(B|A)P(A) + P(B|¬A)P(¬A) ]</code></pre>\n<p>Aplicación obligada: una prueba médica con sensibilidad 99% y especificidad 95% sobre una enfermedad con prevalencia 0.1%. Aunque la prueba sea excelente, la probabilidad de estar enfermo dado un positivo es baja, porque los falsos positivos sobre una población sana enorme superan a los verdaderos positivos:</p>\n<pre><code>P(enfermo | positivo) = 0.99 x 0.001 / (0.99 x 0.001 + 0.05 x 0.999)\n                      = 0.00099 / (0.00099 + 0.04995)\n                      = 0.0194  =>  aproximadamente 1.9%</code></pre>\n<p>La lección generalizable: <strong>la tasa base domina</strong>. Es el mismo razonamiento que invalida muchos filtros automáticos y pruebas de detección en sistemas con eventos raros.</p>\n\n<h4>Variables aleatorias y distribuciones</h4>\n<p>Una variable aleatoria es una función del espacio muestral a los reales. Su comportamiento se resume con la <strong>esperanza</strong> y la <strong>varianza</strong>:</p>\n<pre><code>E[X] = suma de x·P(x)         (discreta)   o integral (continua)\nVar(X) = E[X^2] - (E[X])^2\nLinealidad de la esperanza: E[aX + bY] = aE[X] + bE[Y]   (SIEMPRE, sin independencia)\nVar(aX + b) = a^2 Var(X)\nVar(X + Y) = Var(X) + Var(Y)   (solo si X e Y son independientes)</code></pre>\n<p>La linealidad de la esperanza sin condiciones es una de las herramientas más útiles y menos intuitivas: permite calcular esperanzas de sumas sin conocer la distribución conjunta.</p>\n<table>\n  <tr><th>Distribución</th><th>Modela</th><th>Media</th><th>Varianza</th></tr>\n  <tr><td>Bernoulli(p)</td><td>Un ensayo con éxito o fracaso</td><td>p</td><td>p(1−p)</td></tr>\n  <tr><td>Binomial(n, p)</td><td>Número de éxitos en n ensayos independientes</td><td>np</td><td>np(1−p)</td></tr>\n  <tr><td>Geométrica(p)</td><td>Ensayo en que ocurre el primer éxito</td><td>1/p</td><td>(1−p)/p²</td></tr>\n  <tr><td>Poisson(λ)</td><td>Eventos por unidad de tiempo o espacio</td><td>λ</td><td>λ</td></tr>\n  <tr><td>Uniforme(a, b)</td><td>Todos los valores equiprobables</td><td>(a+b)/2</td><td>(b−a)²/12</td></tr>\n  <tr><td>Exponencial(λ)</td><td>Tiempo entre eventos Poisson</td><td>1/λ</td><td>1/λ²</td></tr>\n  <tr><td>Normal(μ, σ²)</td><td>Sumas de muchas variables independientes</td><td>μ</td><td>σ²</td></tr>\n</table>\n<p>El <strong>teorema central del límite</strong> es la razón de que la normal aparezca en todas partes: la suma de muchas variables independientes e idénticamente distribuidas con varianza finita converge a una normal, sea cual sea la distribución original. Es lo que justifica usar la normal para aproximar la binomial con n grande.</p>\n\n<h4>Estimación e inferencia</h4>\n<p>Un <strong>estimador</strong> es una función de la muestra. Sus propiedades deseables: <strong>insesgado</strong> (su esperanza es el parámetro), <strong>consistente</strong> (converge al parámetro al crecer n) y <strong>eficiente</strong> (varianza mínima entre los insesgados). La media muestral es insesgada para μ; la varianza muestral debe dividir entre n−1 para serlo (los grados de libertad).</p>\n<p>El <strong>intervalo de confianza</strong> al 95% tiene la interpretación que casi todo el mundo equivoca:</p>\n<blockquote><p>Correcto: si repitiéramos el experimento muchas veces y construyéramos el intervalo cada vez, el 95% de esos intervalos contendría el parámetro verdadero.</p><p>Incorrecto: \"hay un 95% de probabilidad de que el parámetro esté en este intervalo\". Una vez calculado, el intervalo contiene o no contiene al parámetro: la probabilidad es sobre el procedimiento, no sobre este intervalo concreto.</p></blockquote>\n<p>El <strong>valor p</strong> es la probabilidad de observar un resultado al menos tan extremo como el obtenido <em>suponiendo que la hipótesis nula es cierta</em>. No es la probabilidad de que la nula sea verdadera, y no mide el tamaño del efecto. Con muestras enormes, diferencias triviales producen p diminutos: significancia estadística no es relevancia práctica. El error de tipo I es rechazar una nula verdadera (α); el de tipo II, no rechazar una nula falsa (β); la potencia es 1−β.</p>\n\n<h4>Elegir la prueba</h4>\n<table>\n  <tr><th>Objetivo</th><th>Prueba</th><th>Supuestos</th></tr>\n  <tr><td>Comparar dos medias independientes</td><td>t de Student</td><td>Normalidad aproximada, varianzas comparables (o Welch)</td></tr>\n  <tr><td>Comparar dos medias pareadas</td><td>t pareada</td><td>Diferencias aproximadamente normales</td></tr>\n  <tr><td>Comparar más de dos medias</td><td>ANOVA</td><td>Normalidad, homocedasticidad, independencia</td></tr>\n  <tr><td>Comparar distribuciones sin supuestos</td><td>Mann-Whitney, Wilcoxon</td><td>Independencia; no requiere normalidad</td></tr>\n  <tr><td>Relación entre dos variables</td><td>Correlación de Pearson; Spearman si no es lineal</td><td>Para Pearson, relación lineal y normalidad conjunta</td></tr>\n  <tr><td>Proporciones en categorías</td><td>Chi-cuadrado</td><td>Frecuencias esperadas suficientes en cada celda</td></tr>\n</table>\n<p>Comparaciones múltiples: hacer 20 pruebas al 5% produce en promedio un falso positivo. Hay que corregir (Bonferroni, Holm, o control de la tasa de falso descubrimiento de Benjamini-Hochberg). Omitir la corrección invalida el análisis y es un error frecuente en evaluaciones de sistemas.</p>\n<div class=\"callout warn\"><div class=\"ct\">Sobre los métodos experimentales en computación</div><p>Un experimento reproducible en ingeniería de sistemas debe declarar: la carga de trabajo y su distribución, el entorno y la configuración, el número de repeticiones, la métrica con su medida de dispersión (no solo la media: también percentiles y desviación), y qué se controló. Reportar una media sin dispersión, o comparar sin controlar variables de confusión, invalida la conclusión aunque los números sean bonitos.</p></div>\n",
      "quiz": [
        {
          "q": "Una enfermedad tiene prevalencia 1%. La prueba tiene sensibilidad 99% y especificidad 95%. ¿Cuál es la probabilidad de estar enfermo dado un resultado positivo?",
          "options": [
            "99%",
            "Aproximadamente 17%",
            "Aproximadamente 95%",
            "50%"
          ],
          "answer": 1,
          "explain": "P(E|+) = 0.99·0.01 / (0.99·0.01 + 0.05·0.99) = 0.0099 / 0.0594 ≈ 0.167, es decir, alrededor del 17%. La tasa base baja hace que los falsos positivos dominen."
        },
        {
          "q": "¿Cuál es la diferencia entre sucesos independientes y mutuamente excluyentes?",
          "options": [
            "Son lo mismo",
            "Independientes: la ocurrencia de uno no cambia la probabilidad del otro. Excluyentes: no pueden ocurrir a la vez, lo que los hace dependientes",
            "Excluyentes implica independientes",
            "Independientes implica excluyentes"
          ],
          "answer": 1,
          "explain": "Si A y B son excluyentes con probabilidad positiva, saber que ocurrió A reduce a cero la probabilidad de B: son máximamente dependientes."
        },
        {
          "q": "Var(X + Y) = Var(X) + Var(Y) es válido:",
          "options": [
            "Siempre",
            "Solo si X e Y son independientes (o al menos no correlacionadas)",
            "Solo si X e Y son normales",
            "Nunca"
          ],
          "answer": 1,
          "explain": "En general aparece el término 2Cov(X,Y). Sin correlación, ese término es cero. La linealidad de la esperanza en cambio no requiere ninguna condición."
        },
        {
          "q": "¿Qué significa un intervalo de confianza del 95%?",
          "options": [
            "Que hay 95% de probabilidad de que el parámetro esté dentro de este intervalo",
            "Que el 95% de los datos están dentro del intervalo",
            "Que si se repitiera el procedimiento muchas veces, el 95% de los intervalos construidos contendría el parámetro",
            "Que el 95% de la muestra es representativa"
          ],
          "answer": 2,
          "explain": "La probabilidad es sobre el procedimiento de construcción, no sobre el intervalo concreto ya calculado."
        },
        {
          "q": "Un estudio con 500 000 observaciones reporta p = 0.001 y una diferencia de 0.02 unidades en una escala de 1 a 100. ¿Cómo se interpreta?",
          "options": [
            "El efecto es grande e importante",
            "Es estadísticamente significativo pero prácticamente irrelevante: el tamaño del efecto es mínimo",
            "El estudio es inválido",
            "El p-valor indica que la hipótesis nula es verdadera en 0.1%"
          ],
          "answer": 1,
          "explain": "Con muestras enormes, diferencias triviales alcanzan significancia. Significancia estadística no equivale a relevancia práctica: hay que mirar el tamaño del efecto."
        }
      ]
    },
    "fd-m4": {
      "id": "fd-m4",
      "title": "Teoría de la computación: autómatas, lenguajes y decidibilidad",
      "level": "avanzado",
      "hours": 6,
      "disciplineOrigin": "fundamentos",
      "disciplineOriginName": "Fundamentos teóricos y aplicaciones avanzadas",
      "disciplineOriginColor": "#ff7ab8",
      "objectives": [
        "Relacionar clases de autómatas con clases de lenguajes y con su poder expresivo.",
        "Aplicar el lema de bombeo para demostrar que un lenguaje no es regular.",
        "Explicar la indecidibilidad del problema de la parada y el argumento diagonal."
      ],
      "keyPoints": [
        "Regulares ⊊ libres de contexto ⊊ recursivos ⊊ recursivamente enumerables.",
        "AFD y AFND reconocen los mismos lenguajes; las expresiones regulares describen los regulares.",
        "Un autómata finito no puede contar: a^n b^n no es regular.",
        "Lema de bombeo: se elige bien la palabra, se bombea y se busca la contradicción.",
        "Decidible = siempre termina con sí/no; reconocible = puede no terminar si la respuesta es no.",
        "La parada es indecidible por diagonalización.",
        "Teorema de Rice: toda propiedad no trivial del comportamiento es indecidible.",
        "Ningún analizador estático puede ser correcto, completo y terminante a la vez."
      ],
      "traps": [
        "Decir que un AFND es más potente que un AFD: reconocen exactamente lo mismo.",
        "Olvidar que los libres de contexto no son cerrados bajo intersección.",
        "Aplicar el lema de bombeo con una palabra mal elegida (por ejemplo, sin fijar la parte bombeable).",
        "Confundir decidible con reconocible.",
        "Afirmar que el teorema de Rice implica que no se puede demostrar nada: los casos particulares y las propiedades triviales sí son decidibles.",
        "Creer que la indecidibilidad depende del hardware o del lenguaje de programación."
      ],
      "resources": [
        {
          "type": "libro",
          "title": "Introduction to the Theory of Computation",
          "author": "Michael Sipser",
          "note": "El texto de referencia. Capítulos 1-2 (autómatas), 4-5 (decidibilidad) y 7 (complejidad).",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Introduction to Automata Theory, Languages and Computation",
          "author": "Hopcroft, Motwani & Ullman",
          "note": "Más formal y exhaustivo que Sipser, especialmente en lemas de bombeo y gramáticas.",
          "url": ""
        },
        {
          "type": "video",
          "title": "18.404J Theory of Computation",
          "author": "MIT OpenCourseWare (Sipser)",
          "note": "El propio autor explicando diagonalización y el teorema de Rice. La clase de indecidibilidad es muy clara.",
          "url": "https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/"
        },
        {
          "type": "paper",
          "title": "On Computable Numbers, with an Application to the Entscheidungsproblem",
          "author": "Alan Turing (1936)",
          "note": "El artículo fundacional. Denso pero histórico e imprescindible.",
          "url": ""
        }
      ],
      "lesson": "\n<h4>Jerarquía de modelos y lenguajes</h4>\n<table>\n  <tr><th>Modelo</th><th>Lenguajes</th><th>Memoria</th><th>No reconoce</th></tr>\n  <tr><td>Autómata finito (AFD, AFND)</td><td>Regulares</td><td>Finita (estados)</td><td>a^n b^n</td></tr>\n  <tr><td>Autómata de pila (AP)</td><td>Libres de contexto</td><td>Pila (LIFO)</td><td>a^n b^n c^n</td></tr>\n  <tr><td>Máquina de Turing</td><td>Recursivamente enumerables</td><td>Cinta (ilimitada)</td><td>El problema de la parada</td></tr>\n</table>\n<p>La cadena de inclusión es estricta: regulares ⊊ libres de contexto ⊊ recursivos ⊊ recursivamente enumerables. Cada nivel añade capacidad de memoria, y ese es el criterio que hay que entender: <strong>un autómata finito no puede contar</strong>, y por eso no reconoce a^n b^n, que requiere emparejar cantidades arbitrarias.</p>\n<p>Equivalencias que hay que saber: AFD y AFND reconocen exactamente los mismos lenguajes (la construcción de subconjuntos convierte uno en otro, con posible explosión exponencial de estados). Las expresiones regulares describen exactamente los lenguajes regulares. Y los lenguajes regulares son cerrados bajo unión, intersección, complemento, concatenación y estrella de Kleene; los libres de contexto no son cerrados bajo intersección ni complemento.</p>\n\n<h4>Lema de bombeo para lenguajes regulares</h4>\n<p>Es la herramienta estándar para demostrar que un lenguaje <strong>no</strong> es regular. Enunciado: si L es regular, existe una constante p tal que toda palabra w de L con |w| ≥ p puede escribirse w = xyz con |y| ≥ 1, |xy| ≤ p, y entonces <strong>xy^n z ∈ L para todo n ≥ 0</strong>.</p>\n<p>La estructura de la demostración por contradicción:</p>\n<pre><code>1. Se supone que L es regular, luego existe p.\n2. Se elige una palabra w de L con |w| >= p (aqui esta el arte).\n3. Por el lema, w = xyz con |y| >= 1 y |xy| <= p.\n4. Se elige un n (tipicamente n = 0 o n = 2) tal que xy^n z NO este en L.\n5. Contradiccion. Por tanto L no es regular.</code></pre>\n<p>Ejemplo con L = { a^n b^n }. Se toma w = a^p b^p. Como |xy| ≤ p, la parte y está formada solo por aes. Al bombear con n = 0 se eliminan aes y la palabra queda con más bes que aes: no pertenece a L. Contradicción. El detalle crítico es <strong>elegir bien la palabra</strong>: con w = a^p b^p funciona porque y queda obligatoriamente dentro de las aes.</p>\n<p>Existe un lema de bombeo análogo para lenguajes libres de contexto, con la diferencia de que la palabra se descompone en cinco partes uvxyz y se bombean v e y simultáneamente.</p>\n\n<h4>Decidibilidad</h4>\n<p>Un problema es <strong>decidible</strong> si existe una máquina de Turing que siempre se detiene y responde sí o no. <strong>Reconocible</strong> (recursivamente enumerable) es más débil: existe una máquina que se detiene y acepta si la respuesta es sí, pero puede no detenerse si es no.</p>\n<p>El resultado fundamental es la <strong>indecidibilidad del problema de la parada</strong>: no existe ningún programa que, para todo programa y toda entrada, decida si ese programa termina. La demostración es por diagonalización, y conviene poder reproducirla:</p>\n<pre><code>Supongamos que existe H(P, I) que decide si P se detiene con entrada I.\n\nConstruimos D(P):\n   si H(P, P) dice \"se detiene\"  ->  D entra en bucle infinito\n   si H(P, P) dice \"no se detiene\" ->  D se detiene\n\nPregunta: D(D) se detiene?\n   Si se detiene, H dijo que no se detiene. Contradiccion.\n   Si no se detiene, H dijo que se detiene. Contradiccion.\n\nPor tanto H no puede existir.</code></pre>\n<p>De aquí se derivan otros problemas indecidibles por reducción desde la parada: el problema de la equivalencia de dos programas, si un programa imprime un símbolo determinado, si un lenguaje libre de contexto es ambiguo, y el problema de correspondencia de Post.</p>\n\n<h4>Teorema de Rice y consecuencias prácticas</h4>\n<p>El <strong>teorema de Rice</strong> generaliza el resultado: <strong>toda propiedad no trivial del comportamiento de un programa es indecidible</strong>. Consecuencia práctica e importante para el examen: <strong>ningún analizador estático puede ser a la vez correcto, completo y terminar</strong> para propiedades semánticas no triviales. Un verificador que no dé falsos positivos (correcto) y detecte todos los errores (completo) no puede existir. Por eso las herramientas reales eligen: o son conservadoras (reportan posibles errores que no lo son) o son incompletas (se les escapan errores).</p>\n<p>El puente con el módulo anterior de complejidad: la decidibilidad no dice nada sobre el coste. Un problema puede ser decidible y requerir tiempo exponencial. La jerarquía de la computabilidad y la de la complejidad son ejes distintos: el primero pregunta si se puede resolver en tiempo finito, el segundo cuánto cuesta.</p>\n\n<h4>Aplicación: expresiones regulares y analizadores</h4>\n<p>Cierre con la parte aplicada, que suele aparecer como ejemplo: un analizador léxico se construye con un autómata finito, porque los tokens son lenguajes regulares; un analizador sintáctico necesita un autómata de pila, porque la gramática de los lenguajes de programación es libre de contexto en su estructura (paréntesis balanceados, anidamiento de bloques). Y las expresiones regulares de las bibliotecas modernas incluyen retroceso (backreferences), lo que las saca de la clase regular: por eso su coste puede volverse exponencial en casos patológicos, un fenómeno conocido como <em>catastrophic backtracking</em>.</p>\n",
      "quiz": [
        {
          "q": "¿Cuál de estos lenguajes NO es regular?",
          "options": [
            "El conjunto de cadenas con un número par de ceros",
            "El conjunto de cadenas de la forma a^n b^n",
            "El conjunto de cadenas que terminan en 01",
            "El conjunto de cadenas que contienen la subcadena aba"
          ],
          "answer": 1,
          "explain": "a^n b^n exige contar y emparejar cantidades arbitrarias; un autómata finito con memoria constante no puede. Los otros tres se describen con expresiones regulares."
        },
        {
          "q": "¿Es un AFND más potente que un AFD?",
          "options": [
            "Sí, reconoce más lenguajes",
            "No: reconocen exactamente la misma clase de lenguajes; la construcción de subconjuntos convierte uno en otro",
            "Solo si tiene transiciones epsilon",
            "Depende del alfabeto"
          ],
          "answer": 1,
          "explain": "El no determinismo aporta comodidad de descripción, no poder expresivo. Cada AFND tiene un AFD equivalente (posiblemente con más estados)."
        },
        {
          "q": "En el lema de bombeo para demostrar que a^n b^n no es regular, ¿por qué se elige la palabra a^p b^p?",
          "options": [
            "Porque es la más corta",
            "Porque al cumplir |xy| ≤ p, la parte y queda dentro de las aes y bombear rompe el equilibrio de cantidades",
            "Porque contiene todas las letras del alfabeto",
            "Porque es la única palabra del lenguaje"
          ],
          "answer": 1,
          "explain": "La restricción |xy| ≤ p obliga a que la parte bombeable esté en el prefijo de aes, así que al bombear se desequilibran las cantidades."
        },
        {
          "q": "¿Qué demuestra el teorema de Rice?",
          "options": [
            "Que el problema de la parada es decidible",
            "Que toda propiedad no trivial del comportamiento de un programa es indecidible",
            "Que todo lenguaje regular es decidible",
            "Que P ≠ NP"
          ],
          "answer": 1,
          "explain": "Generaliza la indecidibilidad de la parada a cualquier propiedad semántica no trivial. Las propiedades triviales y las sintácticas sí pueden decidirse."
        },
        {
          "q": "Un verificador estático afirma detectar todos los errores posibles sin reportar falsos positivos. ¿Qué se concluye del teorema de Rice?",
          "options": [
            "Es posible con el algoritmo adecuado",
            "No puede existir para propiedades no triviales: correcto, completo y terminante son incompatibles a la vez",
            "Solo falla en programas muy grandes",
            "Es posible si el lenguaje es tipado"
          ],
          "answer": 1,
          "explain": "Rice implica que ningún analizador puede ser simultáneamente correcto (sin falsos positivos) y completo (sin falsos negativos) para propiedades semánticas no triviales."
        }
      ]
    },
    "fd-m5": {
      "id": "fd-m5",
      "title": "Cálculo, optimización y convexidad",
      "level": "intermedio",
      "hours": 5,
      "disciplineOrigin": "fundamentos",
      "disciplineOriginName": "Fundamentos teóricos y aplicaciones avanzadas",
      "disciplineOriginColor": "#ff7ab8",
      "objectives": [
        "Calcular gradientes y hessianos y usarlos para clasificar puntos críticos.",
        "Explicar por qué la convexidad convierte un problema local en uno global.",
        "Describir el descenso de gradiente y sus problemas prácticos, y el papel del multiplicador de Lagrange."
      ],
      "keyPoints": [
        "El gradiente apunta al máximo crecimiento; el descenso sigue −∇f.",
        "El hessiano clasifica puntos críticos por el signo de sus autovalores.",
        "En alta dimensión los puntos de silla son mucho más probables que los mínimos locales.",
        "Convexa ⇔ hessiano semidefinido positivo ⇔ todo mínimo local es global.",
        "Convexidad es condición suficiente de tratabilidad, no necesaria.",
        "No convexo no equivale a intratable; la integralidad es otra fuente de dificultad.",
        "El mal condicionamiento del hessiano explica el zigzag y la lentitud del descenso de gradiente.",
        "Lagrange: en el óptimo, ∇f es paralelo a ∇g; λ es el precio sombra.",
        "KKT: holgura complementaria λ·g = 0."
      ],
      "traps": [
        "Confundir gradiente (vector) con derivada (escalar en una dimensión).",
        "Aplicar el criterio del hessiano con autovalores nulos: no decide.",
        "Afirmar que un mínimo local de una función no convexa no puede ser global.",
        "Suponer que el descenso de gradiente converge a un mínimo global sin convexidad.",
        "Interpretar el multiplicador de Lagrange como un valor sin significado: es el precio sombra de la restricción.",
        "Creer que todo problema convexo es fácil: también influyen el tamaño y el condicionamiento."
      ],
      "resources": [
        {
          "type": "libro",
          "title": "Convex Optimization",
          "author": "Boyd & Vandenberghe",
          "note": "Gratuito en línea. El texto de referencia: convexidad, KKT y dualidad con ejemplos de ingeniería.",
          "url": "https://web.stanford.edu/~boyd/cvxbook/"
        },
        {
          "type": "libro",
          "title": "Mathematics for Machine Learning",
          "author": "Deisenroth, Faisal & Ong",
          "note": "Gratuito. Conecta cálculo, álgebra lineal y probabilidad con el entrenamiento de modelos.",
          "url": "https://mml-book.github.io/"
        },
        {
          "type": "libro",
          "title": "Numerical Optimization",
          "author": "Nocedal & Wright",
          "note": "El texto de referencia de optimización numérica: Newton, cuasi-Newton, gradiente conjugado.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Deep Learning",
          "author": "Goodfellow, Bengio & Courville",
          "note": "Gratuito en línea. Capítulo 4 (optimización) y 8 (entrenamiento) explican el papel del condicionamiento y del SGD.",
          "url": "https://www.deeplearningbook.org/"
        }
      ],
      "lesson": "\n<h4>Por qué cálculo en computación</h4>\n<p>Toda optimización de modelos, entrenamiento o ajuste de parámetros consiste en encontrar el punto donde una función alcanza su mínimo. El cálculo da las condiciones que caracterizan ese punto y explica por qué unos problemas se resuelven y otros no.</p>\n<pre><code>Derivada parcial:  mide como cambia f al mover UNA coordenada\nGradiente (nabla f): vector de derivadas parciales\n   => apunta en la direccion de MAXIMO crecimiento\n   => moverse en -nabla f es moverse hacia el minimo local\n\nHessiano H(f): matriz de segundas derivadas\n   => describe la curvatura en cada direccion\n\nRegla de la cadena: la base de la retropropagacion\n   (f o g)'(x) = f'(g(x)) . g'(x)\n   En varias variables: los jacobianos se multiplican.</code></pre>\n\n<h4>Puntos críticos y clasificación</h4>\n<p>En un punto crítico el gradiente es cero. El hessiano decide qué tipo de punto es:</p>\n<pre><code>Cuadrado de los autovalores del Hessiano:\n\n  todos > 0   =>  minimo local\n  todos < 0   =>  maximo local\n  signos mixtos => punto de silla  (el caso frecuente en alta dimension)\n  alguno = 0  =>  el criterio no decide (hace falta analisis adicional)</code></pre>\n<p>Detalle contraintuitivo que se pregunta: en dimensiones altas los <strong>puntos de silla son abrumadoramente más probables que los mínimos locales</strong>. Por eso el problema clásico del \"mínimo local\" es menos grave de lo que sugiere la intuición bidimensional, y por eso en aprendizaje profundo los cuellos de botella reales suelen ser mesetas y sillas, no mínimos falsos.</p>\n\n<h4>Convexidad: la propiedad que lo cambia todo</h4>\n<p>Un conjunto es convexo si el segmento entre dos de sus puntos está contenido en él. Una función es convexa si:</p>\n<pre><code>f(t x + (1-t) y)  <=  t f(x) + (1-t) f(y)   para todo t en [0,1]\n\nEquivalentes utiles:\n  - su epigrafo es un conjunto convexo\n  - el hessiano es semidefinido positivo en todo el dominio\n  - para funciones diferenciables: f(y) >= f(x) + nabla f(x)·(y-x)\n    (el plano tangente queda por debajo: ninguna recta corta la grafica)</code></pre>\n<p>La consecuencia central es la razón de todo el interés:</p>\n<ul>\n  <li><strong>Todo mínimo local es global.</strong> Entonces \"encontrar el mínimo\" y \"encontrar un punto donde el gradiente se anula\" son el mismo problema.</li>\n  <li>No hay trampas: cualquier descenso que converja a un punto estacionario ha resuelto el problema.</li>\n  <li>Existen algoritmos con garantías de convergencia y cotas de error.</li>\n</ul>\n<p>Por eso \"programación lineal\" y \"optimización convexa\" se consideran tratables, mientras que la optimización no convexa en general es NP-dura. Y por eso se reformula todo lo posible como convexo: relajar restricciones, cambiar de variable, añadir regularización que convexifique.</p>\n<div class=\"callout warn\"><div class=\"ct\">La confusión que hay que evitar</div><p><strong>No convexo no es lo mismo que intratable.</strong> Una red neuronal no es convexa y sin embargo se entrena bien en la práctica; un problema de programación entera es convexo en su relajación pero la integralidad lo hace NP-duro. La convexidad es una condición <em>suficiente</em> de tratabilidad, no una condición necesaria, y la integralidad es una fuente de dificultad independiente de la curvatura.</p></div>\n\n<h4>Descenso de gradiente</h4>\n<pre><code>x(t+1) = x(t) - eta · nabla f(x(t))\n\neta = tasa de aprendizaje (o paso)\n\nSi eta es demasiado grande: oscila o diverge.\nSi eta es demasiado pequena: converge, pero lentamente.\nCon f convexa y gradiente Lipschitz, con eta adecuada, convergencia O(1/t).\nCon f fuertemente convexa: convergencia lineal (error se multiplica por\n   un factor < 1 cada iteracion).</code></pre>\n<p>El <strong>condicionamiento</strong> explica la práctica: si la función tiene curvaturas muy distintas en direcciones distintas (hessiano con autovalores de órdenes muy diferentes), el gradiente zigzaguea y converge despacio. El <strong>número de condición</strong> del hessiano determina la lentitud. De ahí las mejoras estándar: <strong>momento</strong> (suaviza el zigzag acumulando dirección), <strong>precondicionamiento</strong>, métodos de segundo orden aproximados (Newton, cuasi-Newton, L-BFGS) y, en aprendizaje profundo, <strong>Adam</strong> y familia, que adaptan la tasa por coordenada.</p>\n<p>El <strong>descenso de gradiente estocástico</strong> sustituye el gradiente exacto por una estimación con un subconjunto de datos (minilote). Gana muchísimo por iteración y su ruido ayuda a escapar de sillas y mesetas, a cambio de convergencia no monótona y de la necesidad de <em>decay</em> de la tasa para garantizar convergencia. Es el método que hace posible entrenar con millones de ejemplos.</p>\n\n<h4>Restricciones: Lagrange y KKT</h4>\n<p>Para minimizar f sujeto a g(x) = 0, se construye el lagrangiano y se anula su gradiente:</p>\n<pre><code>L(x, lambda) = f(x) + lambda · g(x)\n\nCondiciones:  nabla f(x) = -lambda · nabla g(x)\nInterpretacion geometrica: en el optimo, el gradiente de f es\nparalelo al de la restriccion. Si no lo fuera, se podria avanzar\npor la curva de nivel de g y seguir bajando f.\n\nlambda = multiplicador: mide cuanto mejora el optimo si se relaja\nla restriccion una unidad  (precio sombra).</code></pre>\n<p>Con desigualdades g(x) ≤ 0 aparecen las <strong>condiciones de Karush-Kuhn-Tucker</strong>: las de Lagrange más la condición de holgura complementaria (λ·g = 0), que dice que o la restricción está activa o su multiplicador es cero. Esta condición es la que da sentido económico a los precios sombra y a la dualidad en programación lineal.</p>\n<p>Cierre con la conexión al resto del programa: los problemas de optimización con restricciones lineales y objetivo lineal o cuadrático son tratables con garantías; los que exigen variables enteras son NP-duros; y los que aparecen en aprendizaje automático son no convexos pero con estructura explotable. <strong>Identificar en qué categoría cae un problema es la primera decisión de cualquier diseño.</strong></p>\n",
      "quiz": [
        {
          "q": "En un punto crítico, el hessiano tiene autovalores positivos y negativos. ¿Qué tipo de punto es?",
          "options": [
            "Mínimo local",
            "Máximo local",
            "Punto de silla",
            "El criterio no decide"
          ],
          "answer": 2,
          "explain": "Signos mixtos significa que crece en unas direcciones y decrece en otras: es un punto de silla."
        },
        {
          "q": "¿Qué garantiza la convexidad de la función objetivo?",
          "options": [
            "Que converge siempre en un paso",
            "Que todo mínimo local es global, así que basta encontrar un punto estacionario",
            "Que es diferenciable",
            "Que el hessiano es definido negativo"
          ],
          "answer": 1,
          "explain": "Es la propiedad que convierte 'buscar el mínimo' en 'resolver ∇f = 0', y la razón por la que los problemas convexos son tratables."
        },
        {
          "q": "¿Por qué el descenso de gradiente zigzaguea y converge despacio en algunas funciones convexas?",
          "options": [
            "Porque la tasa de aprendizaje es siempre incorrecta",
            "Porque el hessiano tiene autovalores de órdenes muy distintos: el número de condición es alto",
            "Porque la función no es diferenciable",
            "Porque el gradiente es cero"
          ],
          "answer": 1,
          "explain": "El condicionamiento hace que las direcciones de máxima pendiente no apunten bien hacia el mínimo; de ahí el momento y el precondicionamiento."
        },
        {
          "q": "¿Qué representa el multiplicador de Lagrange en una restricción de igualdad?",
          "options": [
            "El valor máximo de f",
            "El precio sombra: cuánto mejora el óptimo al relajar la restricción una unidad",
            "El número de restricciones activas",
            "La tasa de aprendizaje"
          ],
          "answer": 1,
          "explain": "También se interpreta geométricamente: en el óptimo el gradiente de f es paralelo al de la restricción."
        },
        {
          "q": "¿Cuál de estas afirmaciones es correcta?",
          "options": [
            "Todo problema no convexo es intratable",
            "La integralidad no afecta a la dificultad si el problema es convexo",
            "No convexo no implica intratable, y la integralidad añade dificultad por sí misma",
            "Un problema convexo es siempre fácil de resolver"
          ],
          "answer": 2,
          "explain": "Las redes neuronales son no convexas y se entrenan bien; la programación entera es NP-dura aunque su relajación sea convexa."
        },
        {
          "q": "En alta dimensión, ¿qué tipo de punto crítico predomina?",
          "options": [
            "Mínimos locales",
            "Máximos locales",
            "Puntos de silla",
            "Todos por igual"
          ],
          "answer": 2,
          "explain": "Para que sea mínimo, todos los autovalores deben ser positivos, algo improbable cuando hay miles de direcciones; por eso abundan las sillas."
        }
      ]
    },
    "fd-m6": {
      "id": "fd-m6",
      "title": "Análisis numérico y aritmética de punto flotante",
      "level": "intermedio",
      "hours": 5,
      "disciplineOrigin": "fundamentos",
      "disciplineOriginName": "Fundamentos teóricos y aplicaciones avanzadas",
      "disciplineOriginColor": "#ff7ab8",
      "objectives": [
        "Explicar la representación IEEE 754 y calcular la precisión efectiva de un tipo.",
        "Distinguir condicionamiento de estabilidad y reconocer la cancelación catastrófica.",
        "Elegir un método numérico con criterio de convergencia y evaluar su error."
      ],
      "keyPoints": [
        "IEEE 754: signo, exponente y mantisa; doble precisión da unas 16 cifras decimales.",
        "El épsilon de máquina en doble precisión es ~2.2·10⁻¹⁶.",
        "Los enteros son exactos hasta 2^53 en doble precisión.",
        "Nunca comparar flotantes con igualdad: usar tolerancia relativa.",
        "Cancelación catastrófica: restar números próximos destruye dígitos significativos.",
        "Condicionamiento es del problema; estabilidad es del algoritmo.",
        "κ(A) alto implica pérdida de dígitos: aproximadamente log₁₀ κ.",
        "Bisección converge linealmente y es robusta; Newton converge cuadráticamente y puede divergir.",
        "El error combina truncamiento y redondeo; refinar el método puede empeorarlo."
      ],
      "traps": [
        "Comparar flotantes con ==.",
        "Suponer que 0.1 es exactamente representable en binario.",
        "Atribuir al algoritmo un error que proviene del mal condicionamiento del problema.",
        "Decir que Newton-Raphson siempre converge porque sea rápido.",
        "Usar como único criterio de parada que el paso sea pequeño.",
        "Reportar más cifras significativas que las que sostiene la precisión de los datos."
      ],
      "resources": [
        {
          "type": "libro",
          "title": "Numerical Analysis",
          "author": "Richard Burden & J. Douglas Faires",
          "note": "Texto estándar: errores, raíces, interpolación e integración con ejercicios de condicionamiento.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Numerical Linear Algebra",
          "author": "Trefethen & Bau",
          "note": "El mejor texto sobre estabilidad, condicionamiento y por qué cada algoritmo numérico existe.",
          "url": ""
        },
        {
          "type": "paper",
          "title": "What Every Computer Scientist Should Know About Floating-Point Arithmetic",
          "author": "David Goldberg (1991)",
          "note": "El artículo de referencia sobre IEEE 754. Se cita en cualquier examen serio del tema.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Accuracy and Stability of Numerical Algorithms",
          "author": "Nicholas Higham",
          "note": "Para profundizar en análisis de error y estabilidad de algoritmos concretos.",
          "url": ""
        }
      ],
      "lesson": "\n<h4>Cómo se representan los números reales en una máquina</h4>\n<p>IEEE 754 representa un número en tres campos: signo, exponente y mantisa (fracción significativa). El valor es, en forma normalizada, (−1)^s × 1.mantisa × 2^(exponente − sesgo).</p>\n<pre><code>Precision simple (32 bits): 1 signo + 8 exponente + 23 mantisa\nPrecision doble (64 bits):  1 signo + 11 exponente + 52 mantisa\n\nDigitos decimales significativos aproximados:\n   simple:  23 x log10(2) ~ 7\n   doble:   52 x log10(2) ~ 16\n\nEpsilon de maquina (doble) ~ 2.2 x 10^-16\n   Es la distancia entre 1 y el siguiente numero representable.</code></pre>\n<p>Las consecuencias que se preguntan:</p>\n<ul>\n  <li><strong>No todos los decimales son representables.</strong> 0.1 no tiene representación exacta en binario, igual que 1/3 no la tiene en decimal. Sumar 0.1 diez veces no da exactamente 1.</li>\n  <li><strong>Los enteros se representan exactamente hasta 2^53</strong> en doble precisión; más allá, se pierden unidades.</li>\n  <li><strong>Nunca se comparan flotantes con igualdad.</strong> Se compara la diferencia con una tolerancia relativa al tamaño de los valores.</li>\n  <li><strong>Existen valores especiales:</strong> infinito, NaN (no es un número), cero negativo y números subnormales, que amplían el rango a costa de precisión.</li>\n</ul>\n\n<h4>Cancelación catastrófica</h4>\n<p>El error más importante en la práctica: al restar dos números muy próximos, los dígitos significativos se anulan y el resultado queda dominado por el error de redondeo de las entradas.</p>\n<pre><code>Ejemplo conceptual:\n  a = 1.0000001\n  b = 1.0000000\n  a - b  tiene ~7 digitos perdidos si solo hay 8 disponibles.\n\nCaso clasico: resolver x^2 - 1e8 x + 1 = 0 con la formula\n  x = (b +- sqrt(b^2 - 4ac)) / (2a)\nLa raiz pequena se calcula restando dos numeros casi iguales.\nRemedio: usar la forma estable\n  x1 = (-b - signo(b)·sqrt(disc)) / (2a)\n  x2 = c / (a·x1)        (producto de raices = c/a)</code></pre>\n<p>La lección general: <strong>no toda fórmula matemáticamente correcta es numéricamente correcta</strong>. Reescribir una expresión para evitar restas de números próximos es parte del oficio, y es exactamente el tipo de pregunta que aparece en un examen de posgrado.</p>\n<p>Dos operaciones que también sorprenden: sumar muchos números en orden arbitrario acumula error (los pequeños se pierden frente a los grandes), y se corrige con la <strong>suma compensada de Kahan</strong> o con ordenar por magnitud. Y multiplicar matrices en distinto orden puede dar resultados distintos, lo que hace que dos implementaciones \"correctas\" no coincidan bit a bit.</p>\n\n<h4>Condicionamiento frente a estabilidad</h4>\n<p>La distinción más preguntada del módulo, y la que más se confunde:</p>\n<ul>\n  <li><strong>Condicionamiento:</strong> propiedad <em>del problema</em>. Un problema está mal condicionado si pequeños cambios en la entrada producen grandes cambios en la solución. Nadie puede arreglarlo con un algoritmo mejor; es intrínseco.</li>\n  <li><strong>Estabilidad:</strong> propiedad <em>del algoritmo</em>. Un algoritmo es estable si el error que introduce no amplifica el error ya presente en los datos.</li>\n</ul>\n<p>Un algoritmo estable aplicado a un problema mal condicionado dará una respuesta imprecisa: no es culpa del algoritmo. Un algoritmo inestable puede arruinar incluso un problema bien condicionado. El <strong>número de condición</strong> κ cuantifica lo primero: κ(A) = ‖A‖·‖A⁻¹‖, y una regla práctica dice que se pierden aproximadamente log₁₀(κ) dígitos de precisión.</p>\n\n<h4>Métodos iterativos y su convergencia</h4>\n<pre><code>Biseccion:      robusto, convergencia lineal, parte del error a la mitad\n                por iteracion. Lento pero nunca falla si hay cambio de signo.\n\nPunto fijo:     x = g(x). Converge si |g'(x*)| < 1 cerca de la raiz.\n                Si no, diverge.\n\nNewton-Raphson: x(t+1) = x(t) - f(x(t)) / f'(x(t))\n                Convergencia CUADRATICA cerca de la raiz (los digitos\n                correctos se duplican por iteracion), pero:\n                  - necesita derivada\n                  - puede divergir si el punto inicial es malo\n                  - falla si f' = 0</code></pre>\n<p>El compromiso es el habitual en numérico: los métodos rápidos exigen más condiciones y pueden fallar; los lentos son robustos. En la práctica se combinan: Newton con salvaguarda de bisección (como hace el método de Brent) o un número fijo de bisecciones para acercarse y luego Newton.</p>\n<p>Sobre convergencia, hay que distinguir <strong>orden</strong> (velocidad asintótica) de <strong>garantía global</strong> (que converja desde cualquier punto). Newton es de orden 2 y sin garantía global; bisección es de orden 1 y con garantía si se cumple la hipótesis de signo. Y todo criterio de parada debe combinar tolerancia en el paso con tolerancia en el residuo: parar solo cuando el paso es pequeño puede detenerse en un punto donde la función aún no es cero.</p>\n\n<h4>Error, y por qué importa en computación</h4>\n<p>Todo resultado numérico debe acompañarse de una noción de error. Las tres fuentes son: error en los datos de entrada, error de truncamiento (el método aproxima, como una serie cortada) y error de redondeo (la aritmética finita). El error total puede crecer o decrecer al refinar el método: reducir el paso disminuye el truncamiento y aumenta el redondeo, y el óptimo está en un punto intermedio. Ignorar esto produce el fenómeno de refinar y empeorar.</p>\n<p>Consecuencia práctica para cualquier evaluación experimental: <strong>reportar un resultado numérico sin su precisión ni su error es reportar nada</strong>. Un valor con diez decimales calculado con datos de tres cifras significativas es una ficción.</p>\n",
      "quiz": [
        {
          "q": "¿Cuántas cifras decimales significativas ofrece aproximadamente la doble precisión?",
          "options": [
            "7",
            "16",
            "32",
            "52"
          ],
          "answer": 1,
          "explain": "52 bits de mantisa dan unas 52·log₁₀(2) ≈ 16 cifras decimales significativas."
        },
        {
          "q": "¿Por qué 0.1 + 0.2 no da exactamente 0.3 en punto flotante?",
          "options": [
            "Porque la suma está mal implementada",
            "Porque 0.1 y 0.2 no tienen representación exacta en binario, igual que 1/3 no la tiene en decimal",
            "Porque el procesador redondea a cero",
            "Porque la precisión doble es insuficiente para sumar"
          ],
          "answer": 1,
          "explain": "La representación es binaria y esas fracciones son periódicas en base 2; el resultado es el número representable más cercano."
        },
        {
          "q": "Un problema tiene número de condición 10⁸ y se resuelve con un algoritmo estable en doble precisión. ¿Qué se espera?",
          "options": [
            "Resultado exacto",
            "Pérdida de unos 8 dígitos: quedan unas 8 cifras significativas fiables",
            "Fallo del algoritmo",
            "Error independiente del condicionamiento"
          ],
          "answer": 1,
          "explain": "Se pierden aproximadamente log₁₀(κ) dígitos. El algoritmo estable no puede compensar un problema mal condicionado."
        },
        {
          "q": "¿Cuál es la diferencia entre condicionamiento y estabilidad?",
          "options": [
            "Son sinónimos",
            "El condicionamiento es del problema; la estabilidad es del algoritmo frente a la amplificación de errores",
            "La estabilidad es del problema y el condicionamiento del algoritmo",
            "Ambos dependen solo del hardware"
          ],
          "answer": 1,
          "explain": "Un algoritmo estable no arregla un problema mal condicionado, pero uno inestable arruina incluso un problema bien condicionado."
        },
        {
          "q": "¿Qué ventaja y qué riesgo tiene Newton-Raphson frente a la bisección?",
          "options": [
            "Es más lento pero siempre converge",
            "Convergencia cuadrática cerca de la raíz, pero puede divergir con un punto inicial malo o si la derivada se anula",
            "No necesita derivada",
            "Solo funciona con polinomios"
          ],
          "answer": 1,
          "explain": "Es el compromiso clásico entre velocidad y robustez; en la práctica se combina con una salvaguarda de bisección."
        },
        {
          "q": "Al refinar un método numérico reduciendo el paso, el error total deja de mejorar y empeora. ¿Por qué?",
          "options": [
            "Porque el método es incorrecto",
            "Porque el error de truncamiento disminuye pero el de redondeo aumenta, y hay un punto óptimo intermedio",
            "Porque el compilador optimiza mal",
            "Porque la memoria se agota"
          ],
          "answer": 1,
          "explain": "Es la razón por la que no siempre conviene refinar indefinidamente y por la que el análisis de error es parte del método."
        }
      ]
    },
    "fd-m7": {
      "id": "fd-m7",
      "title": "Teoría de grafos y combinatoria avanzada",
      "level": "avanzado",
      "hours": 5,
      "disciplineOrigin": "fundamentos",
      "disciplineOriginName": "Fundamentos teóricos y aplicaciones avanzadas",
      "disciplineOriginColor": "#ff7ab8",
      "objectives": [
        "Usar las cotas estructurales (planaridad, coloreo, Ramsey) para razonar sobre límites.",
        "Aplicar el álgebra lineal de grafos (Laplaciana) para estudiar conectividad y particiones.",
        "Explicar el comportamiento de los grafos aleatorios y sus umbrales."
      ],
      "keyPoints": [
        "La representación (matriz o listas) cambia la complejidad de todo el algoritmo.",
        "Euler: V − E + F = 2; plano simple implica E ≤ 3V − 6.",
        "K5 y K3,3 no son planos; Kuratowski caracteriza la planaridad por subdivisiones.",
        "La planaridad hace tratables problemas que en general son NP-duros, por separadores de tamaño O(√n).",
        "χ = 2 ⇔ bipartito ⇔ sin ciclos impares.",
        "Cuatro colores bastan para todo grafo plano; decidir χ ≤ 3 es NP-completo.",
        "Asignación de registros = coloreo del grafo de interferencia.",
        "R(3,3) = 6: en 6 vértices hay siempre clique o independiente de tamaño 3.",
        "G(n,p): componente gigante al cruzar 1/n; conexidad alrededor de (log n)/n.",
        "Laplaciana: número de autovalores nulos = componentes; λ₂ mide conectividad."
      ],
      "traps": [
        "Analizar la complejidad de un algoritmo de grafos solo en función de n, ignorando V y E.",
        "Confundir grafo plano con grafo planar dibujado sin cruces por casualidad: la planaridad es una propiedad del grafo.",
        "Afirmar que todo grafo plano es 4-coloreable y que por tanto todo coloreo es fácil: decidir 3 colores sigue siendo NP-completo.",
        "Confundir el número de Ramsey con un valor exacto conocido en general.",
        "Suponer que en un grafo aleatorio G(n,p) los grados siguen una ley de potencias.",
        "Usar λ₂ para todo: mide conectividad espectral, no el número de caminos."
      ],
      "resources": [
        {
          "type": "libro",
          "title": "Introduction to Graph Theory",
          "author": "Douglas West",
          "note": "El texto de referencia completo: planaridad, coloreo, Ramsey y extremal.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Graph Theory",
          "author": "Reinhard Diestel",
          "note": "Gratuito en línea. Riguroso y moderno, con buen tratamiento de separadores y menoras.",
          "url": "https://diestel-graph-theory.com/"
        },
        {
          "type": "libro",
          "title": "Random Graphs",
          "author": "Bollobás",
          "note": "Para los umbrales y las transiciones de fase con rigor.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Spectral Graph Theory",
          "author": "Fan Chung",
          "note": "Laplaciana, expansión y agrupamiento espectral.",
          "url": ""
        },
        {
          "type": "paper",
          "title": "On a Problem of Formal Logic",
          "author": "Frank Ramsey (1930)",
          "note": "El origen de los números de Ramsey.",
          "url": ""
        }
      ],
      "lesson": "\n<h4>Representación y el coste que esconde</h4>\n<p>Antes de cualquier teorema, una decisión práctica: <strong>matriz de adyacencia</strong> (Θ(V²) de memoria, consulta de arista en Θ(1)) o <strong>lista de adyacencia</strong> (Θ(V+E), recorrer vecinos eficiente, consultar arista en O(grado)). La elección cambia la complejidad de todo lo que venga después, y por eso el análisis de algoritmos de grafos siempre se expresa en función de V y E, no solo de n.</p>\n<p>Un grafo <strong>disperso</strong> (E cercano a V) favorece listas; uno <strong>denso</strong> (E cercano a V²), matrices. La mayoría de los grafos reales son dispersos, lo que hace que las listas dominen en la práctica.</p>\n\n<h4>Planaridad y la fórmula de Euler</h4>\n<p>Un grafo es <strong>plano</strong> si puede dibujarse sin cruces. La fórmula de Euler para un grafo plano conexo relaciona vértices, aristas y caras:</p>\n<pre><code>V - E + F = 2\n\nDe aqui se deduce una cota fundamental para grafos planos simples:\n   E <= 3V - 6      (y si es bipartito, E <= 2V - 4)\n\nConsecuencia: un grafo plano no puede ser arbitrariamente denso.\nY los dos obstaculos minimos son K5 (5 vertices completos) y\nK3,3 (3+3 bipartito completo), que NO son planos.\n\nTeorema de Kuratowski: un grafo es plano si y solo si no contiene\nuna subdivision de K5 ni de K3,3.</code></pre>\n<p>La consecuencia teórica es que la planaridad hace tratables muchos problemas que en general son difíciles: coloreo, clique máximo, conjunto independiente. La razón estructural es la <strong>separación por ciclos</strong>: en un grafo plano hay separadores de tamaño O(√n), lo que permite dividir y vencer. Este patrón —\"la estructura geométrica hace tratable lo que en general no lo es\"— es una idea recurrente y muy preguntable.</p>\n\n<h4>Coloreo</h4>\n<p>El <strong>número cromático</strong> χ(G) es el mínimo de colores para que ninguna arista una dos vértices del mismo color. Hechos que hay que saber:</p>\n<ul>\n  <li>χ = 2 si y solo si el grafo es <strong>bipartito</strong> (y por tanto sin ciclos impares). Esto conecta coloreo con detección de bipartitud por BFS.</li>\n  <li>El <strong>teorema de los cuatro colores</strong> garantiza χ ≤ 4 para todo grafo plano. Es célebre por haber sido el primer teorema importante demostrado con asistencia de computadora.</li>\n  <li>El <strong>teorema de Brooks</strong> da χ ≤ Δ salvo en el grafo completo y en los ciclos impares, donde χ = Δ+1, siendo Δ el grado máximo.</li>\n  <li>Decidir si χ ≤ 3 es NP-completo, incluso restringido a grafos planos. La restricción a planar no salva el caso de tres colores, aunque sí el de cuatro (trivial por el teorema).</li>\n</ul>\n<p>La aplicación clásica es la <strong>asignación de registros</strong> en un compilador: cada variable es un vértice, y hay arista si dos variables están vivas a la vez. Asignar k registros equivale a k-colorear el grafo de interferencia. Como es NP-completo, los compiladores usan heurísticas (ordenación por grado, simplificación) y derraman a memoria cuando no hay color. Es el ejemplo perfecto de un problema teóricamente difícil resuelto en la práctica con aproximación.</p>\n\n<h4>Ramsey: el desorden inevitable</h4>\n<p>El número de Ramsey R(s,t) es el menor n tal que todo grafo de n vértices contiene una clique de tamaño s o un conjunto independiente de tamaño t. El resultado célebre:</p>\n<pre><code>R(3,3) = 6\n\nLectura: en cualquier grupo de 6 personas, siempre hay tres\nque se conocen entre si o tres que no se conocen entre si.\n(Y con 5 personas, existe una configuracion sin ninguna de las dos.)\n=> En cualquier sistema suficientemente grande aparece estructura,\n   quieras o no. El desorden perfecto es imposible.</code></pre>\n<p>Las cotas generales son exponenciales y ajustadas solo en orden de magnitud: se sabe que R(s,s) crece entre 2^(s/2) y 4^s aproximadamente. El mensaje conceptual —existe estructura inevitable a partir de cierto tamaño— es lo que se evalúa, más que los valores exactos.</p>\n\n<h4>Grafos aleatorios y umbrales</h4>\n<p>El modelo de Erdős–Rényi G(n,p) incluye cada arista con probabilidad p independiente. Sus resultados son los más útiles para razonar sobre redes:</p>\n<ul>\n  <li>Con p = c/n y c menor que 1, el grafo es casi seguro una colección de componentes pequeños.</li>\n  <li>Al cruzar <strong>p = 1/n</strong> aparece una <strong>componente gigante</strong> que contiene una fracción positiva de los vértices. Es una transición de fase abrupta y explica por qué las redes reales tienen una componente conexa dominante.</li>\n  <li>El grafo se vuelve <strong>conexo</strong> alrededor de p = (log n)/n.</li>\n  <li>El máximo aparece en el umbral log n/n; justo por debajo hay vértices aislados con probabilidad constante.</li>\n</ul>\n<p>Esta transición de fase es el ejemplo canónico de comportamiento umbral y conecta con la teoría de percolación. Nótese el contraste con el modelo de <strong>mundo pequeño</strong> (Watts-Strogatz) y el de <strong>conexión preferencial</strong> (Barabási-Albert), que reproducen el diámetro corto y las distribuciones de grado en ley de potencias de las redes reales, respectivamente. Un grafo aleatorio uniforme no tiene colas pesadas; las redes reales sí, y eso cambia el comportamiento de los algoritmos sobre ellas.</p>\n\n<h4>Álgebra lineal de grafos</h4>\n<p>El puente entre grafos y álgebra lineal da los resultados más elegantes del área:</p>\n<pre><code>Matriz laplaciana:  L = D - A   (D = grados en diagonal, A = adyacencia)\n\nPropiedades:\n  - L es simetrica y semidefinida positiva: autovalores >= 0\n  - el numero de autovalores nulos = numero de componentes conexas\n  - el segundo autovalor (lambda_2, valor de Fiedler) mide la conectividad:\n      lambda_2 > 0  <=>  el grafo es conexo\n      lambda_2 pequeno  =>  cuello de botella: se puede partir en dos\n                            partes con pocas aristas entre ellas</code></pre>\n<p>De aquí salen aplicaciones concretas: el <strong>agrupamiento espectral</strong> (partir el grafo por el autovector de Fiedler), la ordenación para reducir ancho de banda, y la noción de expansión, que aparece en diseño de redes, en algoritmos aleatorizados y en análisis de mezcla de cadenas de Markov. También la fórmula de <strong>Cayley</strong>: hay n^(n−2) árboles etiquetados sobre n vértices, demostrable con el teorema de la matriz-árbol, que relaciona determinantes de menores de la Laplaciana con árboles de expansión.</p>\n",
      "quiz": [
        {
          "q": "Un grafo plano conexo simple tiene 20 vértices. ¿Cuál es el número máximo de aristas?",
          "options": [
            "60",
            "54",
            "38",
            "190"
          ],
          "answer": 1,
          "explain": "E ≤ 3V − 6 = 60 − 6 = 54. La densidad de un grafo plano está acotada linealmente."
        },
        {
          "q": "¿Qué significa que un grafo tenga número cromático 2?",
          "options": [
            "Que tiene dos componentes",
            "Que es bipartito y por tanto no tiene ciclos impares",
            "Que todos sus vértices tienen grado 2",
            "Que es plano"
          ],
          "answer": 1,
          "explain": "Los dos colores corresponden a las dos particiones de un grafo bipartito; un ciclo impar lo haría imposible."
        },
        {
          "q": "¿Cuál es la relación entre asignación de registros y coloreo de grafos?",
          "options": [
            "Ninguna",
            "Las variables son vértices, las interferencias aristas, y asignar k registros es k-colorear",
            "Es un problema de flujo",
            "Es un problema de ordenación"
          ],
          "answer": 1,
          "explain": "Como el coloreo es NP-completo, los compiladores usan heurísticas y derraman registros a memoria cuando no alcanza."
        },
        {
          "q": "¿Qué establece R(3,3) = 6?",
          "options": [
            "Que todo grafo de 6 vértices es completo",
            "Que en cualquier grafo de 6 vértices hay una clique o un conjunto independiente de tamaño 3, y con 5 no siempre",
            "Que todo grafo de 6 vértices es 3-coloreable",
            "Que hay 6 colores necesarios"
          ],
          "answer": 1,
          "explain": "Es el ejemplo canónico de que existe estructura inevitable a partir de cierto tamaño."
        },
        {
          "q": "En el modelo G(n,p), ¿qué ocurre alrededor de p = 1/n?",
          "options": [
            "El grafo se vuelve conexo",
            "Aparece una componente gigante que contiene una fracción positiva de los vértices",
            "Desaparecen las aristas",
            "El grafo se vuelve plano"
          ],
          "answer": 1,
          "explain": "Es una transición de fase. La conexidad completa llega más tarde, alrededor de (log n)/n."
        },
        {
          "q": "¿Qué mide el segundo autovalor de la Laplaciana (λ₂)?",
          "options": [
            "El número de aristas",
            "El número de componentes conexas",
            "La conectividad: si es cero el grafo es disconexo, y si es pequeño hay un cuello de botella que permite partir el grafo",
            "El diámetro"
          ],
          "answer": 2,
          "explain": "El número de autovalores nulos da las componentes; λ₂ (valor de Fiedler) mide cuán bien conectado está el grafo."
        }
      ]
    },
    "fd-m8": {
      "id": "fd-m8",
      "title": "Fundamentos matemáticos del aprendizaje automático",
      "level": "avanzado",
      "hours": 6,
      "disciplineOrigin": "fundamentos",
      "disciplineOriginName": "Fundamentos teóricos y aplicaciones avanzadas",
      "disciplineOriginColor": "#ff7ab8",
      "objectives": [
        "Explicar el compromiso sesgo-varianza y relacionarlo con el sobreajuste.",
        "Diseñar una validación correcta y detectar fuga de datos.",
        "Interpretar métricas de clasificación sin caer en la paradoja de la tasa base."
      ],
      "keyPoints": [
        "Riesgo empírico frente a riesgo real: el hueco entre ambos es el sobreajuste.",
        "Error = sesgo² + varianza + ruido irreducible; el error de test tiene forma de U.",
        "L1 produce dispersión por la geometría de la norma; L2 encoge suavemente.",
        "Regularizar equivale a un prior bayesiano; más datos reducen su necesidad.",
        "Fuga de datos: normalizar o seleccionar variables antes de dividir.",
        "Series temporales exigen división cronológica, nunca aleatoria.",
        "Ajustar hiperparámetros con el test invalida la estimación; usar validación anidada.",
        "Precisión depende de la tasa base: es la misma cuenta de Bayes.",
        "AUC mide ordenación, no calibración.",
        "Maldición de la dimensionalidad: las distancias se concentran.",
        "PCA = truncar la SVD; k-means converge a óptimo local y depende de la inicialización.",
        "Correlación no es causalidad: predecir no es explicar."
      ],
      "traps": [
        "Reportar exactitud en un problema desbalanceado como si fuera una medida de calidad.",
        "Normalizar con todos los datos antes de dividir en entrenamiento y prueba.",
        "Elegir hiperparámetros con el conjunto de prueba.",
        "Interpretar distancias entre grupos en un t-SNE como si fueran métricas.",
        "Suponer que k-means encuentra el óptimo global.",
        "Confundir AUC con calibración o con utilidad para decidir.",
        "Presentar un único resultado sin dispersión ni líneas base."
      ],
      "resources": [
        {
          "type": "libro",
          "title": "The Elements of Statistical Learning",
          "author": "Hastie, Tibshirani & Friedman",
          "note": "Gratuito en línea. La descomposición sesgo-varianza, regularización y validación con rigor.",
          "url": "https://hastie.su.domains/ElemStatLearn/"
        },
        {
          "type": "libro",
          "title": "Pattern Recognition and Machine Learning",
          "author": "Christopher Bishop",
          "note": "La lectura bayesiana de la regularización y los fundamentos probabilísticos.",
          "url": ""
        },
        {
          "type": "libro",
          "title": "Understanding Machine Learning: From Theory to Algorithms",
          "author": "Shalev-Shwartz & Ben-David",
          "note": "Gratuito. Marco teórico: riesgo, generalización y complejidad de la familia de hipótesis.",
          "url": ""
        },
        {
          "type": "paper",
          "title": "A Survey of Cross-Validation Procedures",
          "author": "Arlot & Celisse",
          "note": "Cuándo usar cada tipo de validación y por qué la anidada es necesaria al ajustar hiperparámetros.",
          "url": ""
        },
        {
          "type": "paper",
          "title": "On Calibration of Modern Neural Networks",
          "author": "Guo et al. (2017)",
          "note": "Por qué un modelo preciso puede estar mal calibrado y qué hacer.",
          "url": ""
        }
      ],
      "lesson": "\n<h4>Qué es aprender, matemáticamente</h4>\n<p>Aprender es elegir una función de una familia de hipótesis para minimizar el error esperado sobre datos no vistos. La distinción clave es entre el <strong>riesgo empírico</strong> (el error en los datos de entrenamiento) y el <strong>riesgo real</strong> (el error esperado en la población). Todo el campo trata de que minimizar el primero no garantice minimizar el segundo. Ese hueco es el sobreajuste.</p>\n<pre><code>Error esperado = sesgo^2 + varianza + ruido irreducible\n\nSesgo: error por suponer una familia de modelos demasiado simple\n   => infraajuste: ni siquiera acierta en entrenamiento\n\nVarianza: error por sensibilidad a la muestra concreta\n   => sobreajuste: acierta en entrenamiento, falla en datos nuevos\n\nRuido irreducible: limite del problema; ningun modelo lo elimina</code></pre>\n<p>La descomposición explica el comportamiento de la curva de error: al aumentar la complejidad del modelo, el sesgo baja y la varianza sube. El error de test tiene forma de U, y el mínimo no está en el modelo más complejo. Por eso la regularización no es un truco: es la forma de comprar sesgo a cambio de varianza, y suele ser un buen negocio.</p>\n\n<h4>Regularización</h4>\n<ul>\n  <li><strong>L2 (ridge):</strong> penaliza la suma de cuadrados de los pesos. Encoge los coeficientes hacia cero de forma suave. Estable cuando hay variables correlacionadas.</li>\n  <li><strong>L1 (lasso):</strong> penaliza la suma de valores absolutos. Produce soluciones <strong>dispersas</strong> (muchos pesos exactamente cero), por la geometría del rombo de la norma 1, que tiene vértices en los ejes. Sirve para seleccionar variables.</li>\n  <li><strong>Elástica:</strong> combinación de ambas.</li>\n</ul>\n<p>La lectura bayesiana, que se pregunta con frecuencia: regularizar con L2 equivale a un prior gaussiano sobre los pesos; con L1, a un prior de Laplace. La regularización no es \"evitar que el modelo aprenda\" sino <strong>incorporar una creencia previa de simplicidad</strong>, y la estimación resultante es el máximo a posteriori. De ahí que más datos reduzcan la necesidad de regularizar: el prior pesa relativamente menos.</p>\n\n<h4>Validación: dónde se hace trampa sin querer</h4>\n<p>El error que invalida más resultados publicados y más trabajos de fin de máster es la <strong>fuga de datos</strong>: información del conjunto de prueba se filtra al entrenamiento o a la selección del modelo. Formas típicas:</p>\n<ul>\n  <li><strong>Normalizar antes de dividir:</strong> la media y la desviación de la normalización incluyen datos de prueba. Deben calcularse solo con entrenamiento y aplicarse a prueba.</li>\n  <li><strong>Seleccionar variables con todos los datos</strong> y luego validar: la selección ya vio la prueba.</li>\n  <li><strong>Datos duplicados o casi duplicados</strong> repartidos entre entrenamiento y prueba.</li>\n  <li><strong>Series temporales mezcladas:</strong> usar el futuro para predecir el pasado. En datos temporales la división debe ser cronológica, y la validación por bloques.</li>\n  <li><strong>Ajustar hiperparámetros con el conjunto de prueba:</strong> el resultado deja de ser una estimación insesgada y se convierte en una selección sobre esa muestra. Debe usarse validación cruzada sobre entrenamiento y reservar la prueba para el final, una sola vez.</li>\n</ul>\n<pre><code>Validacion cruzada k-fold:\n   se parte el entrenamiento en k bloques; se entrena en k-1 y se\n   valida en el resto, rotando; se promedia. k = 5 o 10 tipicamente.\n\nValidacion anidada (cuando se ajustan hiperparametros):\n   bucle externo estima el error, bucle interno elige hiperparametros.\n   Es la unica forma insesgada cuando hay busqueda de hiperparametros.\n\nCon datos escasos y desbalanceados: estratificada.\nCon dependencia temporal: por bloques cronologicos, nunca aleatoria.</code></pre>\n\n<h4>Métricas sin engañarse</h4>\n<p>La <strong>paradoja de la precisión</strong>: en problemas con clases muy desbalanceadas, un clasificador que siempre dice \"no\" puede tener 99% de exactitud y ser inútil. De ahí las métricas por clase:</p>\n<pre><code>                 predicho si    predicho no\n   real si          TP             FN\n   real no          FP             TN\n\nPrecision  = TP / (TP + FP)    de lo que marco positivo, cuanto acierto\nRecall     = TP / (TP + FN)    de los positivos reales, cuanto encuentro\nF1         = 2PR / (P + R)     media armonica: castiga el desequilibrio\n\nEl balance entre precision y recall se mueve con el umbral.\nLa curva ROC y su AUC resumen todos los umbrales, PERO con\ndesbalance severo la curva PR es mas informativa.</code></pre>\n<p>Y la interpretación probabilística que hay que saber hacer: la precisión de un clasificador depende de la <strong>tasa base</strong>. Con prevalencia del 1% y una prueba con sensibilidad 99% y especificidad 95%, la precisión es aproximadamente 17%, exactamente el cálculo de Bayes del módulo de probabilidad. Es el mismo resultado, y reconocerlo al instante es lo que se espera en el examen.</p>\n<p>Sobre <strong>calibración</strong>: un modelo puede ordenar bien y estar mal calibrado. Decir \"probabilidad 0.9\" debería implicar que acierta el 90% de las veces en esos casos. ROC y AUC solo miden ordenación, no calibración; para la probabilidad real se usan curvas de fiabilidad y la pérdida logarítmica o Brier. Es una distinción muy preguntable porque afecta a la toma de decisiones: dos modelos con la misma AUC pueden llevar a decisiones distintas si uno está calibrado y el otro no.</p>\n\n<h4>Maldición de la dimensionalidad y reducción</h4>\n<p>En dimensión alta, el volumen crece tanto que los datos quedan dispersos: la distancia entre puntos tiende a concentrarse y la noción de \"vecino cercano\" pierde sentido. Consecuencia: los métodos basados en distancia (vecinos cercanos, agrupamiento) se degradan al aumentar la dimensión, y hacen falta muchos más datos para cubrir el espacio.</p>\n<p>Las técnicas de reducción más citadas:</p>\n<ul>\n  <li><strong>PCA:</strong> proyección sobre las direcciones de máxima varianza; se calcula con la SVD de la matriz centrada. Es lineal y no supervisado, y equivale a truncar la SVD, como se vio en el módulo de álgebra lineal.</li>\n  <li><strong>k-means:</strong> agrupa minimizando la suma de distancias al centroide. Converge a un óptimo local y minimiza una función no convexa, así que depende de la inicialización (de ahí k-means++). Supone grupos compactos y esféricos.</li>\n  <li><strong>t-SNE y UMAP:</strong> reducción no lineal para visualización. Advertencia que hay que hacer explícita: <strong>las distancias entre grupos en una visualización t-SNE no son interpretables</strong>, y el resultado depende de los hiperparámetros. Sirven para ver estructura local, no para conclusiones cuantitativas.</li>\n</ul>\n\n<h4>Cómo se evalúa un experimento</h4>\n<p>Lo que distingue una evaluación de posgrado de un informe:</p>\n<ul>\n  <li><strong>Líneas base</strong> razonables, no el modelo más débil posible.</li>\n  <li><strong>Múltiples semillas o particiones</strong> y reporte de media y dispersión; un único resultado no es evidencia.</li>\n  <li><strong>Pruebas de significancia</strong> cuando se comparan métodos, con corrección por comparaciones múltiples.</li>\n  <li><strong>Datos de test reservados</strong> hasta el final, sin tocarlos durante el desarrollo.</li>\n  <li><strong>Reproducibilidad:</strong> versiones, hiperparámetros, semillas, preprocesado y código.</li>\n  <li><strong>Discusión del error</strong> y de los casos donde falla, no solo de la métrica global.</li>\n</ul>\n<p>Y la advertencia final, que resume el módulo: <strong>correlación no es causalidad</strong>. Un modelo que predice bien no ha explicado nada, y una asociación en los datos puede deberse a una variable de confusión. Distinguir predicción de explicación es la mitad de la madurez estadística, y en un tribunal de tesis es la diferencia entre un resultado y una afirmación.</p>\n",
      "quiz": [
        {
          "q": "Un modelo tiene error de entrenamiento muy bajo y error de test alto. ¿Qué componente del error domina?",
          "options": [
            "Sesgo",
            "Varianza",
            "Ruido irreducible",
            "Ninguno"
          ],
          "answer": 1,
          "explain": "Es sobreajuste: el modelo se adapta a la muestra concreta. Se corrige reduciendo complejidad, regularizando o con más datos."
        },
        {
          "q": "¿Por qué la regularización L1 produce coeficientes exactamente cero?",
          "options": [
            "Porque usa menos memoria",
            "Por la geometría de la norma 1: la región de penalización tiene vértices sobre los ejes, y el óptimo cae en ellos",
            "Porque el gradiente es constante",
            "Porque normaliza los datos"
          ],
          "answer": 1,
          "explain": "La norma 1 es un rombo con vértices en los ejes; la solución tiende a tocar esos vértices, es decir, pesos nulos."
        },
        {
          "q": "Se normalizan los datos usando la media y desviación de todo el conjunto y luego se divide en entrenamiento y prueba. ¿Qué problema hay?",
          "options": [
            "Ninguno, es la práctica correcta",
            "Fuga de datos: las estadísticas de normalización incluyen información del conjunto de prueba",
            "Se pierde memoria",
            "No hay suficiente datos"
          ],
          "answer": 1,
          "explain": "Las estadísticas deben calcularse solo con entrenamiento y aplicarse a prueba, o la estimación de error será optimista."
        },
        {
          "q": "Un clasificador tiene exactitud del 99% en un problema donde el 1% de los casos son positivos. ¿Qué se puede concluir?",
          "options": [
            "Que es excelente",
            "Que puede ser un clasificador trivial que siempre predice negativo; hay que mirar precisión, recall y la tasa base",
            "Que tiene buen recall",
            "Que está bien calibrado"
          ],
          "answer": 1,
          "explain": "Es la paradoja de la exactitud: con clases desbalanceadas la métrica global puede ser engañosa incluso con un modelo inútil."
        },
        {
          "q": "¿Cuál es la diferencia entre AUC y calibración?",
          "options": [
            "Ninguna",
            "La AUC mide la capacidad de ordenar; la calibración mide si las probabilidades predichas corresponden a frecuencias reales",
            "La calibración solo aplica a regresión",
            "La AUC mide calibración"
          ],
          "answer": 1,
          "explain": "Dos modelos con la misma AUC pueden diferir en calibración, y eso cambia las decisiones que se toman con sus probabilidades."
        },
        {
          "q": "¿Por qué en una serie temporal la validación cruzada aleatoria es incorrecta?",
          "options": [
            "Porque tarda más",
            "Porque usaría información del futuro para predecir el pasado, lo que es fuga de datos temporal",
            "Porque los datos son pocos",
            "Porque no admite k bloques"
          ],
          "answer": 1,
          "explain": "En datos con dependencia temporal la división debe ser cronológica, y la validación por bloques."
        }
      ]
    }
  },
  "byDiscipline": {
    "arquitecturas": [
      "arq-m1",
      "arq-m2",
      "arq-m3",
      "arq-m4",
      "arq-m5",
      "arq-m6",
      "arq-m7",
      "arq-m8"
    ],
    "software": [
      "sw-m1",
      "sw-m2",
      "sw-m3",
      "sw-m4",
      "sw-m5",
      "sw-m6",
      "sw-m7",
      "sw-m8"
    ],
    "complejidad": [
      "cx-m1",
      "cx-m2",
      "cx-m3",
      "cx-m4",
      "cx-m5",
      "cx-m6",
      "cx-m7",
      "cx-m8"
    ],
    "proyectos": [
      "py-m1",
      "py-m2",
      "py-m3",
      "py-m4",
      "py-m5",
      "py-m6",
      "py-m7",
      "py-m8"
    ],
    "fundamentos": [
      "fd-m1",
      "fd-m2",
      "fd-m3",
      "fd-m4",
      "fd-m5",
      "fd-m6",
      "fd-m7",
      "fd-m8"
    ]
  },
  "mapping": {
    "promovidos": {
      "cx-m1": {
        "programSlug": "diseno-y-analisis-de-algoritmos",
        "unitNum": 1
      },
      "cx-m4": {
        "programSlug": "diseno-y-analisis-de-algoritmos",
        "unitNum": 6
      },
      "sw-m2": {
        "programSlug": "ingenieria-de-software",
        "unitNum": 4
      },
      "sw-m3": {
        "programSlug": "ingenieria-de-software",
        "unitNum": 5
      }
    },
    "apoyo": {
      "arq-m1": {
        "programSlug": "arquitectura-de-computadoras",
        "units": [
          1,
          4
        ]
      },
      "arq-m3": {
        "programSlug": "arquitectura-de-computadoras",
        "units": [
          6
        ]
      },
      "arq-m4": {
        "programSlug": "arquitectura-de-computadoras",
        "units": [
          7
        ]
      },
      "sw-m1": {
        "programSlug": "ingenieria-de-software",
        "units": [
          1,
          2,
          3
        ]
      },
      "sw-m4": {
        "programSlug": "ingenieria-de-software",
        "units": [
          7
        ]
      },
      "sw-m5": {
        "programSlug": "sistemas-distribuidos-y-verificacion",
        "units": []
      },
      "sw-m7": {
        "programSlug": "verificacion-de-modelos",
        "units": []
      },
      "cx-m2": {
        "programSlug": "diseno-y-analisis-de-algoritmos",
        "units": [
          2
        ]
      },
      "cx-m3": {
        "programSlug": "diseno-y-analisis-de-algoritmos",
        "units": [
          3,
          4,
          5
        ]
      },
      "cx-m5": {
        "programSlug": "diseno-y-analisis-de-algoritmos",
        "units": [
          2
        ]
      },
      "cx-m6": {
        "programSlug": "diseno-y-analisis-de-algoritmos",
        "units": [
          5
        ]
      },
      "fd-m4": {
        "programSlug": "automatas-y-lenguajes-formales",
        "units": [
          1,
          2,
          3,
          4
        ]
      },
      "py-m1": {
        "programSlug": "administracion-de-proyectos",
        "units": [
          1,
          2
        ]
      },
      "py-m2": {
        "programSlug": "administracion-de-proyectos",
        "units": [
          4,
          5
        ]
      },
      "py-m3": {
        "programSlug": "administracion-de-proyectos",
        "units": [
          3,
          4,
          7
        ]
      },
      "py-m4": {
        "programSlug": "administracion-de-proyectos",
        "units": [
          3,
          6
        ]
      },
      "py-m5": {
        "programSlug": "administracion-de-proyectos",
        "units": [
          5,
          6
        ]
      }
    },
    "fundamentos": [
      "arq-m2",
      "arq-m5",
      "arq-m6",
      "arq-m7",
      "arq-m8",
      "sw-m6",
      "sw-m8",
      "cx-m7",
      "cx-m8",
      "py-m6",
      "py-m7",
      "py-m8",
      "fd-m1",
      "fd-m2",
      "fd-m3",
      "fd-m5",
      "fd-m6",
      "fd-m7",
      "fd-m8"
    ],
    "porPrograma": {
      "diseno-y-analisis-de-algoritmos": {
        "promovidos": [
          {
            "legacyId": "cx-m1",
            "unitNum": 1
          },
          {
            "legacyId": "cx-m4",
            "unitNum": 6
          }
        ],
        "apoyo": [
          {
            "legacyId": "cx-m2",
            "units": [
              2
            ]
          },
          {
            "legacyId": "cx-m3",
            "units": [
              3,
              4,
              5
            ]
          },
          {
            "legacyId": "cx-m5",
            "units": [
              2
            ]
          },
          {
            "legacyId": "cx-m6",
            "units": [
              5
            ]
          }
        ],
        "porUnidad": {
          "1": {
            "promovidos": [
              "cx-m1"
            ],
            "apoyo": []
          },
          "2": {
            "promovidos": [],
            "apoyo": [
              "cx-m2",
              "cx-m5"
            ]
          },
          "3": {
            "promovidos": [],
            "apoyo": [
              "cx-m3"
            ]
          },
          "4": {
            "promovidos": [],
            "apoyo": [
              "cx-m3"
            ]
          },
          "5": {
            "promovidos": [],
            "apoyo": [
              "cx-m3",
              "cx-m6"
            ]
          },
          "6": {
            "promovidos": [
              "cx-m4"
            ],
            "apoyo": []
          }
        }
      },
      "ingenieria-de-software": {
        "promovidos": [
          {
            "legacyId": "sw-m2",
            "unitNum": 4
          },
          {
            "legacyId": "sw-m3",
            "unitNum": 5
          }
        ],
        "apoyo": [
          {
            "legacyId": "sw-m1",
            "units": [
              1,
              2,
              3
            ]
          },
          {
            "legacyId": "sw-m4",
            "units": [
              7
            ]
          }
        ],
        "porUnidad": {
          "1": {
            "promovidos": [],
            "apoyo": [
              "sw-m1"
            ]
          },
          "2": {
            "promovidos": [],
            "apoyo": [
              "sw-m1"
            ]
          },
          "3": {
            "promovidos": [],
            "apoyo": [
              "sw-m1"
            ]
          },
          "4": {
            "promovidos": [
              "sw-m2"
            ],
            "apoyo": []
          },
          "5": {
            "promovidos": [
              "sw-m3"
            ],
            "apoyo": []
          },
          "7": {
            "promovidos": [],
            "apoyo": [
              "sw-m4"
            ]
          }
        }
      },
      "arquitectura-de-computadoras": {
        "promovidos": [],
        "apoyo": [
          {
            "legacyId": "arq-m1",
            "units": [
              1,
              4
            ]
          },
          {
            "legacyId": "arq-m3",
            "units": [
              6
            ]
          },
          {
            "legacyId": "arq-m4",
            "units": [
              7
            ]
          }
        ],
        "porUnidad": {
          "1": {
            "promovidos": [],
            "apoyo": [
              "arq-m1"
            ]
          },
          "4": {
            "promovidos": [],
            "apoyo": [
              "arq-m1"
            ]
          },
          "6": {
            "promovidos": [],
            "apoyo": [
              "arq-m3"
            ]
          },
          "7": {
            "promovidos": [],
            "apoyo": [
              "arq-m4"
            ]
          }
        }
      },
      "sistemas-distribuidos-y-verificacion": {
        "promovidos": [],
        "apoyo": [
          {
            "legacyId": "sw-m5",
            "units": []
          }
        ],
        "porUnidad": {}
      },
      "verificacion-de-modelos": {
        "promovidos": [],
        "apoyo": [
          {
            "legacyId": "sw-m7",
            "units": []
          }
        ],
        "porUnidad": {}
      },
      "automatas-y-lenguajes-formales": {
        "promovidos": [],
        "apoyo": [
          {
            "legacyId": "fd-m4",
            "units": [
              1,
              2,
              3,
              4
            ]
          }
        ],
        "porUnidad": {
          "1": {
            "promovidos": [],
            "apoyo": [
              "fd-m4"
            ]
          },
          "2": {
            "promovidos": [],
            "apoyo": [
              "fd-m4"
            ]
          },
          "3": {
            "promovidos": [],
            "apoyo": [
              "fd-m4"
            ]
          },
          "4": {
            "promovidos": [],
            "apoyo": [
              "fd-m4"
            ]
          }
        }
      },
      "administracion-de-proyectos": {
        "promovidos": [],
        "apoyo": [
          {
            "legacyId": "py-m1",
            "units": [
              1,
              2
            ]
          },
          {
            "legacyId": "py-m2",
            "units": [
              4,
              5
            ]
          },
          {
            "legacyId": "py-m3",
            "units": [
              3,
              4,
              7
            ]
          },
          {
            "legacyId": "py-m4",
            "units": [
              3,
              6
            ]
          },
          {
            "legacyId": "py-m5",
            "units": [
              5,
              6
            ]
          }
        ],
        "porUnidad": {
          "1": {
            "promovidos": [],
            "apoyo": [
              "py-m1"
            ]
          },
          "2": {
            "promovidos": [],
            "apoyo": [
              "py-m1"
            ]
          },
          "3": {
            "promovidos": [],
            "apoyo": [
              "py-m3",
              "py-m4"
            ]
          },
          "4": {
            "promovidos": [],
            "apoyo": [
              "py-m2",
              "py-m3"
            ]
          },
          "5": {
            "promovidos": [],
            "apoyo": [
              "py-m2",
              "py-m5"
            ]
          },
          "6": {
            "promovidos": [],
            "apoyo": [
              "py-m4",
              "py-m5"
            ]
          },
          "7": {
            "promovidos": [],
            "apoyo": [
              "py-m3"
            ]
          }
        }
      }
    }
  }
};
