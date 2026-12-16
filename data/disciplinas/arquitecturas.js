/* ============================================================
   Disciplina 1 — Arquitecturas avanzadas de procesamiento
   de información
   ============================================================ */
window.CURRICULUM = window.CURRICULUM || { meta: {}, disciplines: [] };
window.CURRICULUM.disciplines.push({
  id: "arquitecturas",
  name: "Arquitecturas avanzadas de procesamiento de información",
  short: "Arquitecturas",
  icon: "🧠",
  color: "#4d9fff",
  blurb: "Cómo se ejecuta realmente el software: modelo de cómputo, jerarquía de memoria, paralelismo y aceleradores. Es la base para razonar sobre rendimiento sin creer en milagros.",
  why: "Es el área que separa a quien 'programa' de quien 'entiende por qué su programa es lento'. En el examen suele aparecer como cálculo concreto: CPI, speedup de Amdahl, aciertos de caché o análisis de dependencias. Son problemas de aplicar pocas fórmulas con criterio.",
  guide: "Domina primero el cálculo de rendimiento y la jerarquía de memoria: son los dos terrenos donde casi todo se demuestra con números. Pipeline y paralelismo se entienden mucho mejor después.",
  route: [
    { title: "Métricas y modelo de ejecución", detail: "Aprende a calcular tiempo, CPI y speedup. Sin esto, ningún tema posterior se puede cuantificar." },
    { title: "Jerarquía de memoria", detail: "Localidad, caches y cálculo de AMAT. Es donde se gana o se pierde casi todo el rendimiento real." },
    { title: "Paralelismo a nivel de instrucción", detail: "Pipeline, dependencias y ejecución fuera de orden: por qué el hardware logra más IPC que 1." },
    { title: "Paralelismo de datos y especialización", detail: "Multihilo, multicore, coherencia, GPU y aceleradores. Aquí está el presente del área." },
    { title: "Memoria virtual", detail: "Paginación, tablas multinivel, TLB y reemplazo. El mecanismo que hace posible todo lo demás." },
    { title: "Almacenamiento y E/S", detail: "Latencia de disco, SSD, RAID y DMA. Dónde se pierde el rendimiento cuando el problema es de datos." },
    { title: "Sincronización a escala", detail: "Atómicas, barreras de memoria, NUMA y por qué el rendimiento puede decrecer al añadir procesadores." },
    { title: "Tendencias y seguridad", detail: "Muros de potencia y memoria, silicio oscuro, aceleradores y canales laterales microarquitectónicos." },
    { title: "Máquinas de estados y microprogramación", detail: "Diseño de la unidad de control, cartas ASM y un procesador CISC de 8 bits. El lado de diseño del programa oficial." },
    { title: "RISC, pipeline clásico y taxonomía paralela", detail: "El pipeline de 5 etapas con sus riesgos, la filosofía RISC y las arquitecturas de Flynn con sus redes de interconexión." }
  ],
  modules: [
    {
      id: "arq-m1",
      title: "Modelo de ejecución, ISA y métricas de rendimiento",
      level: "base",
      hours: 4,
      objectives: [
        "Distinguir arquitectura (ISA) de microarquitectura y saber qué cambia en cada una.",
        "Calcular tiempo de CPU, CPI y speedup con la ley de Amdahl.",
        "Interpretar el modelo Roofline para decidir si un problema es de cómputo o de memoria."
      ],
      lesson: `
<h4>Arquitectura frente a microarquitectura</h4>
<p>La <strong>arquitectura de conjunto de instrucciones</strong> (ISA) es el contrato visible para el software: qué instrucciones existen, cuántos registros hay, cómo se direcciona la memoria, cuáles son los tipos de datos. La <strong>microarquitectura</strong> es la implementación concreta de ese contrato: tamaño del pipeline, número de unidades funcionales, política de caché, algoritmo de predicción.</p>
<p>La consecuencia práctica es que dos procesadores con la misma ISA pueden tener rendimiento muy distinto, y que un binario compilado para una ISA corre en cualquier implementación de ella. CISC y RISC dejaron de ser una dicotomía real: los procesadores CISC modernos descomponen instrucciones complejas en microoperaciones parecidas a RISC.</p>

<h4>Las tres ecuaciones que hay que saber de memoria</h4>
<pre><code>tiempo_CPU = numero_de_instrucciones x CPI x periodo_de_reloj

CPI = suma( CPI_i x fraccion_i )        para cada clase de instruccion i

speedup = tiempo_antes / tiempo_despues</code></pre>
<p>El <strong>CPI</strong> (ciclos por instrucción) es un promedio ponderado, no una constante del procesador. Si el 40% de tus instrucciones son cargas con CPI 4 y el 60% son aritméticas con CPI 1, el CPI efectivo es 0.4·4 + 0.6·1 = 2.2. Casi todos los errores en el examen vienen de promediar sin ponderar.</p>
<p>Un detalle que se olvida: <em>optimizar el CPI de una clase poco frecuente apenas mueve el resultado</em>. Hay que ponderar antes de proponer mejoras.</p>

<h4>Ley de Amdahl: el límite de lo paralelizable</h4>
<p>Si una fracción <code>p</code> del trabajo se puede paralelizar perfectamente y el resto <code>(1-p)</code> es estrictamente secuencial, el speedup máximo con <code>N</code> procesadores es:</p>
<pre><code>speedup(N) = 1 / ( (1 - p) + p / N )

limite cuando N tiende a infinito  =  1 / (1 - p)</code></pre>
<p>Con un 90% paralelizable, el techo es 10x por muchos procesadores que añadas. Con 95%, el techo es 20x. La lectura importante: <strong>el cuello de botella es la parte secuencial</strong>, y por eso una mejora del 10% en el código secuencial vale más que duplicar procesadores.</p>
<blockquote><p>Distinción que suele preguntarse: la ley de Amdahl supone tamaño de problema fijo. La <strong>ley de Gustafson</strong> supone que el problema crece con los recursos, y entonces el speedup escalado puede ser casi lineal. No son contradictorias: responden a preguntas distintas.</p></blockquote>

<h4>Modelo Roofline</h4>
<p>El modelo Roofline relaciona rendimiento alcanzable con <strong>intensidad aritmética</strong> (operaciones por byte transferido):</p>
<pre><code>rendimiento <= min( pico_de_computo , ancho_de_banda x intensidad_aritmetica )</code></pre>
<p>Si un núcleo hace 100 GFLOP/s y la memoria entrega 20 GB/s, cualquier rutina con intensidad menor a 5 FLOP/byte está <strong>limitada por memoria</strong> y optimizar el cómputo no sirve de nada. Es la herramienta estándar para decidir si el problema es aritmético o de acceso a datos, y aparece mucho en preguntas de aceleradores.</p>

<h4>Medir bien: qué mide cada métrica</h4>
<ul>
  <li><strong>MIPS</strong> (millones de instrucciones por segundo) premia ISAs con instrucciones que hacen más trabajo, así que engaña al comparar arquitecturas distintas.</li>
  <li><strong>FLOPS</strong> solo tiene sentido declarando precisión (FP32, FP64) y si es vectorial.</li>
  <li><strong>Benchmarks</strong> como SPEC representan cargas reales; un microbenchmark mide lo que el autor quiso medir, no lo que tú necesitas.</li>
  <li>El <strong>tiempo de ejecución</strong> sigue siendo la única medida que no se puede manipular. Todo lo demás son proxies.</li>
</ul>
`,
      keyPoints: [
        "tiempo_CPU = instrucciones × CPI × periodo de reloj.",
        "El CPI efectivo es un promedio ponderado por frecuencia de cada clase de instrucción.",
        "Amdahl: speedup(N) = 1 / ((1−p) + p/N); el techo absoluto es 1/(1−p).",
        "La parte secuencial manda: mejorarla rinde más que añadir núcleos.",
        "Roofline: comparar intensidad aritmética con el cociente pico/banda decide si el límite es cómputo o memoria.",
        "MIPS y FLOPS se manipulan; el tiempo de ejecución no."
      ],
      traps: [
        "Promediar CPI sin ponderar por la fracción de cada clase de instrucciones.",
        "Aplicar Amdahl al revés: calcular el speedup de la parte paralela en lugar del total.",
        "Confundir reducir el periodo de reloj (más frecuencia) con reducir CPI: son caminos distintos y a veces opuestos.",
        "Olvidar que un speedup 'de la parte' no es el speedup global.",
        "Creer que una mejora del 10% en una clase que representa el 2% de las instrucciones es relevante (aporta un 0.2%)."
      ],
      resources: [
        { type: "libro", title: "Computer Architecture: A Quantitative Approach", author: "Hennessy & Patterson", note: "Capítulos 1 y 2. El apéndice sobre métricas es exactamente lo que se pregunta.", url: "" },
        { type: "libro", title: "Computer Organization and Design", author: "Patterson & Hennessy", note: "Versión más introductoria del mismo autor. Útil si el cálculo de CPI aún no te sale de cabeza.", url: "" },
        { type: "video", title: "Computer Architecture (serie de clases)", author: "Onur Mutlu, ETH Zürich", note: "Grabaciones completas y rigurosas. Ver las dos primeras sesiones antes de seguir con cachés.", url: "https://www.youtube.com/playlist?list=PL5Q2soXY2Zi9OhoVQBXYFIZywZXCPl4M_" },
        { type: "paper", title: "Roofline: An Insightful Visual Performance Model", author: "Williams, Waterman & Patterson (2009)", note: "El artículo original. Cuatro páginas que valen más que muchos capítulos.", url: "" }
      ],
      quiz: [
        { q: "Un programa ejecuta 2×10^9 instrucciones con un CPI efectivo de 1.5 sobre un reloj de 3 GHz. ¿Cuál es el tiempo de CPU?", options: ["0.5 s", "1.0 s", "1.5 s", "3.0 s"], answer: 1, explain: "t = 2e9 × 1.5 / 3e9 = 1.0 s. Las instrucciones×CPI dan ciclos; dividir por la frecuencia da segundos." },
        { q: "El 30% de las instrucciones son cargas con CPI 5; el 70% restante tiene CPI 1. ¿Cuál es el CPI efectivo?", options: ["2.2", "2.5", "3.0", "6.0"], answer: 0, explain: "0.3×5 + 0.7×1 = 1.5 + 0.7 = 2.2. Es el promedio ponderado por frecuencia, no (5+1)/2." },
        { q: "Si el 80% de un programa es paralelizable, ¿cuál es el speedup máximo teórico con infinitos procesadores?", options: ["4x", "5x", "8x", "Infinito"], answer: 1, explain: "1/(1−0.8) = 1/0.2 = 5. El 20% secuencial impone el techo." },
        { q: "Una rutina logra 12 GFLOP/s en un núcleo cuyo pico es 100 GFLOP/s y la memoria entrega 20 GB/s. ¿Qué la limita?", options: ["El pico de cómputo", "El ancho de banda de memoria", "El periodo de reloj", "El número de registros"], answer: 1, explain: "Su intensidad es 12/20 = 0.6 FLOP/byte, muy por debajo del codo de Roofline (100/20 = 5). Está limitada por memoria; acelerar la aritmética no ayudaría." },
        { q: "¿Qué mide realmente MIPS y por qué es una métrica engañosa?", options: ["Millones de instrucciones por segundo; premia ISAs cuyas instrucciones hacen más trabajo, así que no compara arquitecturas distintas", "Millones de operaciones por segundo; ignora la precisión", "El tiempo por instrucción; depende del compilador", "La frecuencia del reloj; no depende del programa"], answer: 0, explain: "MIPS cuenta instrucciones, no trabajo. Una ISA con instrucciones más potentes ejecuta menos instrucciones para la misma tarea y parece peor de lo que es." }
      ]
    },
    {
      id: "arq-m2",
      title: "Jerarquía de memoria y localidad",
      level: "base",
      hours: 5,
      objectives: [
        "Explicar por qué existe la jerarquía y qué principio la sostiene.",
        "Calcular AMAT, aciertos y descomposición de direcciones para mapeo directo y asociativo.",
        "Distinguir fallos obligatorios, de capacidad y de conflicto, y elegir la política adecuada."
      ],
      lesson: `
<h4>El principio: localidad</h4>
<p>La memoria rápida es pequeña y cara; la lenta es enorme y barata. La jerarquía (registros → L1 → L2 → L3 → DRAM → SSD) funciona porque los programas exhiben <strong>localidad</strong>:</p>
<ul>
  <li><strong>Temporal:</strong> si accedes a una dirección, es probable que la vuelvas a usar pronto (un contador dentro de un bucle).</li>
  <li><strong>Espacial:</strong> si accedes a una dirección, es probable que uses las vecinas (recorrer un arreglo).</li>
</ul>
<p>Toda la optimización de memoria consiste en explotar estos dos patrones. Un recorrido de matriz por columnas en C destruye la localidad espacial aunque el algoritmo sea correcto: el rendimiento puede caer un orden de magnitud.</p>

<h4>Anatomía de una caché</h4>
<p>Una caché divide la dirección en tres campos: <strong>etiqueta</strong> (tag), <strong>índice</strong> (índice del conjunto) y <strong>desplazamiento</strong> (offset dentro del bloque).</p>
<pre><code>numero_de_conjuntos = tamano_cache / (tamano_bloque x vias)
bits_offset = log2(tamano_bloque)
bits_indice = log2(numero_de_conjuntos)
bits_etiqueta = bits_direccion - bits_indice - bits_offset</code></pre>
<p>Con una caché de 32 KB, bloques de 64 B y 4 vías: conjuntos = 32768/(64×4) = 128, bits de índice = 7, bits de offset = 6; en una máquina de 48 bits de dirección quedan 35 bits de etiqueta.</p>

<table>
  <tr><th>Tipo</th><th>Cómo coloca un bloque</th><th>Ventaja</th><th>Coste</th></tr>
  <tr><td>Mapeo directo</td><td>Un único conjunto posible</td><td>Comparación trivial, muy rápida</td><td>Fallos de conflicto frecuentes</td></tr>
  <tr><td>Asociativa por conjuntos (n vías)</td><td>n sitios por conjunto</td><td>Compromiso real que se usa hoy</td><td>n comparaciones en paralelo</td></tr>
  <tr><td>Totalmente asociativa</td><td>Cualquier línea</td><td>Sin fallos de conflicto</td><td>Comparar todas las etiquetas; cara</td></tr>
</table>

<h4>Tiempo medio de acceso (AMAT)</h4>
<pre><code>AMAT = tiempo_de_acierto + tasa_de_fallos x penalizacion_de_fallo</code></pre>
<p>Si aciertas en 1 ciclo el 95% de las veces y un fallo cuesta 100 ciclos: AMAT = 1 + 0.05×100 = 6 ciclos. La conclusión operativa es que <strong>la tasa de fallos entra multiplicada por una penalización enorme</strong>: bajar del 5% al 2% reduce el AMAT a 3 ciclos, mejor que casi cualquier mejora del tiempo de acierto.</p>

<h4>Tres causas de fallo y sus remedios</h4>
<ul>
  <li><strong>Obligatorios (fríos):</strong> el bloque nunca estuvo. Se reducen con prefetch y bloques más grandes.</li>
  <li><strong>De capacidad:</strong> el conjunto de trabajo no cabe. Se reducen aumentando la caché.</li>
  <li><strong>De conflicto:</strong> demasiados bloques compiten por el mismo conjunto. Se reducen aumentando la asociatividad.</li>
</ul>
<p>Añadir vías y añadir tamaño atacan causas distintas: confundirlas es un error clásico de examen.</p>

<h4>Escritura, reemplazo y coherencia básica</h4>
<p>En escritura se elige entre <strong>write-through</strong> (escribe siempre en el nivel inferior; simple pero con mucho tráfico) y <strong>write-back</strong> (marca la línea como sucia y la baja al ser reemplazada; menos tráfico, necesita un bit de suciedad). Un fallo de escritura se resuelve con <strong>write-allocate</strong> (traer el bloque) o <strong>no-write-allocate</strong> (escribir solo abajo). En reemplazo, LRU es la referencia, pero se implementa con aproximaciones (pseudo-LRU, reloj) porque LRU exacto es caro con muchas vías.</p>
`,
      keyPoints: [
        "La jerarquía se sostiene en localidad temporal y espacial.",
        "Dirección = etiqueta + índice + desplazamiento; el offset sale del tamaño de bloque.",
        "AMAT = acierto + tasa_de_fallos × penalización.",
        "Fallos obligatorios, de capacidad y de conflicto tienen remedios distintos.",
        "Write-back con bit de sucio reduce tráfico; write-through simplifica la coherencia.",
        "Prefetch explota localidad espacial pero puede contaminar la caché si acierta poco."
      ],
      traps: [
        "Confundir el tamaño del bloque con el número de vías al calcular conjuntos: conjuntos = tamaño/(bloque × vías).",
        "Suponer que LRU se implementa de forma exacta en hardware real (normalmente es aproximado).",
        "Olvidar que un fallo de escritura con write-back no baja a memoria inmediatamente.",
        "Atribuir un fallo de conflicto a falta de capacidad: son diagnósticos distintos con soluciones distintas.",
        "Calcular AMAT con la tasa de aciertos en lugar de la de fallos."
      ],
      resources: [
        { type: "libro", title: "Computer Architecture: A Quantitative Approach", author: "Hennessy & Patterson", note: "Capítulo 2 (Memory Hierarchy Design). El apéndice de cachés trae los ejercicios de descomposición de direcciones.", url: "" },
        { type: "libro", title: "What Every Programmer Should Know About Memory", author: "Ulrich Drepper", note: "Ensayo largo y muy práctico sobre cómo el diseño de memoria condiciona el código real.", url: "https://people.freebsd.org/~lstewart/articles/cpumemory.pdf" },
        { type: "video", title: "Cache memory (clases de Mutlu)", author: "Onur Mutlu", note: "Explica políticas de reemplazo y por qué LRU no siempre es lo mejor.", url: "" },
        { type: "practica", title: "Medir tu propia jerarquía", author: "Ejercicio propio", note: "Recorre un arreglo con saltos de 1, 64 y 4096 bytes y grafica el tiempo. Verás los escalones de L1, L2 y DRAM sin teoría de por medio.", url: "" }
      ],
      quiz: [
        { q: "Una caché tiene 64 KB, bloques de 64 B y 8 vías. ¿Cuántos conjuntos tiene?", options: ["128", "256", "512", "1024"], answer: 0, explain: "64 KB / (64 B × 8 vías) = 65536/512 = 128 conjuntos." },
        { q: "El tiempo de acierto es 2 ciclos, la tasa de fallos 4% y la penalización 80 ciclos. ¿Cuál es el AMAT?", options: ["3.2 ciclos", "4.0 ciclos", "5.2 ciclos", "82 ciclos"], answer: 2, explain: "AMAT = 2 + 0.04×80 = 2 + 3.2 = 5.2 ciclos." },
        { q: "Un bucle recorre una matriz por columnas en lugar de por filas y el rendimiento se derrumba. ¿Qué localidad se está perdiendo?", options: ["Temporal", "Espacial", "Ninguna: es un problema de CPI", "De conflicto"], answer: 1, explain: "Los elementos consecutivos en memoria están en la misma fila; al recorrer columnas saltas de fila en fila y cada acceso cae en un bloque distinto: se destruye la localidad espacial." },
        { q: "Dos arreglos grandes se mapean repetidamente al mismo conjunto y la caché falla aunque el conjunto de trabajo quepa entera. ¿Qué tipo de fallo es y cuál es el remedio?", options: ["De capacidad; agrandar la caché", "Obligatorio; usar prefetch", "De conflicto; aumentar la asociatividad", "De escritura; cambiar a write-through"], answer: 2, explain: "Es un fallo de conflicto por mapeo. Aumentar vías (o cambiar el trazado) es lo que lo resuelve; agrandar sin más vías puede no arreglarlo." },
        { q: "¿Cuál es la ventaja principal de write-back frente a write-through?", options: ["Reduce el tráfico a memoria porque solo baja la línea cuando es reemplazada", "Garantiza que memoria y caché siempre coinciden", "Elimina la necesidad de un bit de sucio", "Simplifica el protocolo de coherencia entre núcleos"], answer: 0, explain: "Write-back agrupa varias escrituras en una sola transferencia, a cambio de dejar memoria desactualizada y necesitar el bit de sucio." }
      ]
    },
    {
      id: "arq-m3",
      title: "Pipeline, paralelismo a nivel de instrucción y ejecución fuera de orden",
      level: "intermedio",
      hours: 6,
      objectives: [
        "Identificar los tres tipos de riesgo de un pipeline y sus soluciones.",
        "Explicar cómo el renombrado de registros y la ventana de instrucciones habilitan el paralelismo.",
        "Distinguir límites de ILP: dependencias verdaderas frente a falsas."
      ],
      lesson: `
<h4>La idea del pipeline</h4>
<p>Se solapan las etapas clásicas (búsqueda, decodificación, ejecución, memoria, escritura) para que en régimen estacionario se complete una instrucción por ciclo. Con k etapas idealmente el speedup es k, pero el pipeline <strong>no reduce la latencia de una instrucción</strong>: reduce el tiempo por instrucción en promedio. Y solo funciona si las instrucciones son independientes entre sí, lo que casi nunca es cierto del todo.</p>

<h4>Riesgos y cómo se resuelven</h4>
<table>
  <tr><th>Riesgo</th><th>Causa</th><th>Solución habitual</th></tr>
  <tr><td>Estructural</td><td>Dos etapas quieren el mismo recurso</td><td>Duplicar recursos o añadir etapas</td></tr>
  <tr><td>De datos</td><td>Una instrucción necesita el resultado de otra</td><td>Adelantamiento (forwarding), burbujas, o reordenación por el compilador</td></tr>
  <tr><td>De control</td><td>Una bifurcación decide la siguiente instrucción</td><td>Predicción de salto, ejecución especulativa, retardo de salto</td></tr>
</table>
<p>El adelantamiento resuelve la mayoría de los riesgos de datos <strong>sin detener el pipeline</strong>: el resultado se toma de la etapa de memoria o de escritura en lugar de esperar a que llegue al banco de registros. Solo el caso carga-uso inmediato (load-use) no se puede adelantar del todo y exige una burbuja.</p>

<h4>Dependencias verdaderas y falsas</h4>
<ul>
  <li><strong>RAW (lectura tras escritura):</strong> dependencia verdadera, impone orden real. No se puede eliminar.</li>
  <li><strong>WAR (escritura tras lectura):</strong> falsa, causada por reutilizar el mismo nombre de registro.</li>
  <li><strong>WAW (escritura tras escritura):</strong> falsa, también por reutilización de nombres.</li>
  <li><strong>RAR:</strong> en arquitecturas de registros no genera riesgo relevante.</li>
</ul>
<p>El <strong>renombrado de registros</strong> elimina WAR y WAW dándole a cada escritura un registro físico distinto. Es la técnica que convierte un código aparentemente secuencial en uno con paralelismo explotable. Si en el examen te preguntan "¿por qué el procesador logra IPC mayor que 1?", la respuesta correcta combina renombrado, ventana de instrucciones y ejecución fuera de orden.</p>

<h4>Ejecución fuera de orden y especulación</h4>
<p>Un procesador fuera de orden (OoO) mantiene una <strong>ventana de instrucciones</strong>, emite las que tienen sus operandos listos a unidades funcionales y luego <strong>confirma en orden</strong> (retiro). La separación entre ejecución desordenada y confirmación ordenada es lo que permite recuperarse limpiamente de una especulación fallida: si el salto predicho era incorrecto, se descarta todo lo posterior y se restaura el estado. La <strong>estación de reserva</strong> o buffer de reordenación es la estructura que lo implementa.</p>
<p>Sobre el límite: la ley de Amdahl también aparece aquí. Con una ventana de w instrucciones, si existen dependencias encadenadas, el paralelismo disponible está acotado por la longitud de la cadena crítica, no por w. Por eso añadir ventana deja de rendir: el ILP disponible se agota.</p>

<h4>SMT: paralelismo de hilos en un núcleo</h4>
<p>El <strong>multihilo simultáneo</strong> (SMT, comercializado como Hyper-Threading) mantiene dos contextos en el mismo núcleo y emite instrucciones de ambos. No duplica las unidades de ejecución: explota los huecos que dejan las burbujas de un hilo con el trabajo del otro. Gana mucho en cargas con muchos fallos de caché y gana poco en cargas de cómputo denso ya saturadas. Es la razón de que 8 núcleos con SMT no rindan como 16 núcleos.</p>
`,
      keyPoints: [
        "El pipeline aumenta el rendimiento, no reduce la latencia individual.",
        "RAW es dependencia verdadera; WAR y WAW son falsas y las elimina el renombrado.",
        "El adelantamiento evita casi todas las burbujas; el caso load-use exige una.",
        "Ejecución fuera de orden + confirmación en orden = especulación recuperable.",
        "SMT aprovecha huecos de un hilo con el otro; no duplica unidades funcionales.",
        "El ILP aprovechable está limitado por la cadena crítica de dependencias, no por el tamaño de la ventana."
      ],
      traps: [
        "Decir que el pipeline reduce la latencia de una instrucción (es falso con depth k con sobrecarga de etapas).",
        "Clasificar WAR/WAW como dependencias verdaderas.",
        "Suponer que más ventana siempre da más IPC: la cadena crítica y los fallos de caché ponen el techo.",
        "Confundir predicción de salto (dirección) con predicción de la condición (tomado/no tomado).",
        "Creer que SMT es equivalente a duplicar los núcleos."
      ],
      resources: [
        { type: "libro", title: "Computer Architecture: A Quantitative Approach", author: "Hennessy & Patterson", note: "Capítulo 3 (Instruction-Level Parallelism). La sección de renombrado y ventana es la que hay que entender, no memorizar.", url: "" },
        { type: "libro", title: "Modern Processor Design: Fundamentals of Superscalar Processors", author: "Shen & Lipasti", note: "Referencia clásica y detallada de OoO, estaciones de reserva y ROB.", url: "" },
        { type: "video", title: "Branch prediction y OoO (clases)", author: "Onur Mutlu", note: "Explica con diagramas por qué la especulación es imprescindible, no un lujo.", url: "" },
        { type: "paper", title: "Limits of Instruction-Level Parallelism", author: "Wall (1991)", note: "El estudio que mostró que el ILP disponible no es tan grande como se creía. Ayuda a razonar el techo.", url: "" }
      ],
      quiz: [
        { q: "¿Por qué el renombrado de registros mejora el rendimiento?", options: ["Elimina las dependencias RAW", "Elimina las dependencias WAR y WAW, permitiendo solapar más instrucciones", "Reduce el número de instrucciones ejecutadas", "Aumenta la frecuencia del reloj"], answer: 1, explain: "Las dependencias falsas nacen de reutilizar nombres de registro. Al dar un registro físico distinto a cada escritura, desaparecen y el hardware puede solapar." },
        { q: "Un add seguido inmediatamente de un load que usa ese resultado no puede resolverse con adelantamiento. ¿Qué se inserta?", options: ["Un salto condicional", "Una burbuja (stall) en el pipeline", "Un renombrado adicional", "Una segunda etapa de decodificación"], answer: 1, explain: "Es el caso load-use: el dato aún no está disponible cuando se necesita. Se detiene el pipeline una o varias burbujas según la latencia de memoria." },
        { q: "¿Qué relación hay entre ejecución fuera de orden y confirmación en orden?", options: ["Son lo mismo con nombres distintos", "La confirmación en orden permite recuperar limpiamente la especulación fallida", "La confirmación en orden impide aplicar OoO", "Solo existe en procesadores CISC"], answer: 1, explain: "Poder descartar todo lo posterior a una instrucción equivocada es lo que hace seguro especular. Esa frontera es el buffer de reordenación." },
        { q: "Un procesador de 8 núcleos con SMT entrega 8 contextos y no 16 de rendimiento real. ¿Por qué?", options: ["Porque el sistema operativo lo limita", "Porque SMT no duplica unidades de ejecución: aprovecha huecos de un hilo con el trabajo del otro", "Porque el ancho de banda de memoria es infinito", "Porque el renombrado falla con dos hilos"], answer: 1, explain: "SMT comparte todas las unidades funcionales. Con un hilo saturado de cómputo no hay huecos que llenar, así que la ganancia tiende a cero." },
        { q: "Si aumentas mucho la ventana de instrucciones y el IPC deja de crecer, ¿cuál es la explicación más probable?", options: ["El pipeline ya no tiene etapas suficientes", "El paralelismo disponible está limitado por la cadena crítica de dependencias y por fallos de caché", "El renombrado consume todos los registros", "La predicción de salto se desactiva"], answer: 1, explain: "El ILP real de un código está acotado por su estructura de dependencias. La ventana solo puede exponerlo, no crearlo." }
      ]
    },
    {
      id: "arq-m4",
      title: "Paralelismo de datos, multicore, coherencia y aceleradores",
      level: "avanzado",
      hours: 6,
      objectives: [
        "Distinguir paralelismo de datos, de hilos y de tareas.",
        "Explicar los protocolos de coherencia de caché y el modelo de consistencia de memoria.",
        "Decidir cuándo un acelerador (GPU, FPGA, ASIC) es la respuesta correcta."
      ],
      lesson: `
<h4>Tres formas de paralelismo, tres problemas distintos</h4>
<ul>
  <li><strong>Datos (SIMD):</strong> la misma operación sobre muchos elementos. Problema central: vectorización y alineación.</li>
  <li><strong>Hilos:</strong> varias secuencias de control que comparten memoria. Problema central: sincronización.</li>
  <li><strong>Tareas:</strong> distintas operaciones concurrentes. Problema central: balanceo de carga y comunicación.</li>
</ul>
<p>La taxonomía de Flynn clasifica según flujo de instrucciones y de datos: SISD, SIMD, MISD (rara en la práctica) y MIMD (multicore y clústeres). Una GPU es SIMT, una variante de SIMD donde varios hilos comparten el mismo contador de programa con máscaras de predicado.</p>

<h4>Coherencia de caché: el problema de los datos compartidos</h4>
<p>Si dos núcleos tienen la misma línea en sus cachés y uno escribe, el otro leería basura. El protocolo <strong>MESI</strong> etiqueta cada línea en cuatro estados: <strong>M</strong>odificada (sucia, solo copia válida), <strong>E</strong>xclusiva (limpia, idéntica a memoria), <strong>S</strong>hare (compartida con otros, limpia), <strong>I</strong>nvalid. Las operaciones clave son:</p>
<ul>
  <li><strong>BusRd / BusRdX:</strong> una lectura puede dejar la línea en S; una escritura exige propiedad exclusiva (M o E), invalidando las demás copias.</li>
  <li><strong>Snooping (espionaje):</strong> en bus compartido, cada caché observa el tráfico y reacciona. Simple, pero no escala por el tráfico de broadcast.</li>
  <li><strong>Directorios:</strong> un directorio registra qué cachés tienen cada bloque. Escala mejor y es lo que usan los sistemas grandes.</li>
</ul>
<p>El <strong>false sharing</strong> es el fallo clásico de ingeniería: dos hilos escriben variables distintas que casualmente comparten la misma línea. Cada escritura invalida la línea del otro y el rendimiento se hunde aunque no haya dato compartido real. Se arregla con relleno (padding) para separar las variables en líneas distintas.</p>

<h4>Consistencia de memoria</h4>
<p>Coherencia garantiza el valor de <em>una</em> posición; consistencia define el orden en que se ven las operaciones entre posiciones distintas. La <strong>consistencia secuencial</strong> es la más intuitiva y la más restrictiva. En la práctica los procesadores aplican modelos relajados (TSO en x86, más débiles en ARM) que permiten reordenar y exigen <em>barreras de memoria</em> o instrucciones de sincronización para restablecer el orden. De aquí salen los errores intermitentes que no se reproducen: el programa es incorrecto solo bajo un modelo relajado.</p>
<blockquote><p>Sobre rendimiento y escalabilidad, la <strong>ley de Amdahl</strong> (tamaño fijo) y la <strong>ley de Gustafson</strong> (tamaño creciente) dan respuestas distintas y ambas son válidas. Además, el modelo de <strong>memoria no uniforme</strong> (NUMA) explica por qué en máquinas multiprocesador el coste de acceso depende de qué zócalo tiene el dato: la afinidad de memoria deja de ser un detalle.</p></blockquote>

<h4>Aceleradores: cuándo usar cada uno</h4>
<table>
  <tr><th>Tecnología</th><th>Fortaleza</th><th>Coste real</th></tr>
  <tr><td>GPU</td><td>Miles de hilos, enorme ancho de banda, ideal en SIMD denso</td><td>Diseño de kernels, jerarquía de memoria explícita, transferencia CPU↔GPU</td></tr>
  <tr><td>FPGA</td><td>Reconfigurable, latencia determinista, consumo bajo por operación</td><td>Programar en HDL o HLS; ciclo de desarrollo largo</td></tr>
  <tr><td>ASIC</td><td>Máxima eficiencia energética y volumen</td><td>Coste de máscara altísimo; sin flexibilidad</td></tr>
  <tr><td>DSP</td><td>Optimizado para filtrado y señales en tiempo real</td><td>Poco general</td></tr>
</table>
<p>Antes de mover trabajo a un acelerador hay que aplicar Roofline: si el cuello de botella es el <strong>ancho de banda</strong>, la GPU puede ayudar; si el problema es de secuencia y dependencias, ninguna cantidad de hilos lo arregla. Y siempre hay que contar el coste de transferencia: hay cargas donde copiar los datos cuesta más que el cálculo ahorrado.</p>
`,
      keyPoints: [
        "SIMD, hilos y tareas atacan problemas distintos: vectorización, sincronización y balanceo.",
        "MESI: Modificada, Exclusiva, Compartida, Inválida; una escritura exige propiedad en exclusiva.",
        "Snooping escala mal; los directorios escalan mejor.",
        "False sharing degrada el rendimiento sin dato compartido real; se arregla con padding.",
        "Coherencia es por posición; consistencia es el orden entre posiciones distintas.",
        "Modelos relajados (TSO, ARM débil) explican los bugs intermitentes.",
        "Roofline decide si un acelerador ayuda; la transferencia de datos es parte del coste."
      ],
      traps: [
        "Confundir coherencia (valor de una línea) con consistencia (orden global de las operaciones).",
        "Suponer que la GPU acelera cualquier bucle: solo funciona con paralelismo masivo e independiente.",
        "Ignorar el coste de copiar datos entre CPU y acelerador al estimar la ganancia.",
        "Asumir consistencia secuencial al razonar sobre código concurrente en hardware relajado.",
        "Olvidar la afinidad NUMA al medir rendimiento multihilo: el mismo código puede rendir la mitad si el dato está en el otro zócalo.",
        "Pensar que el false sharing requiere compartir datos: basta compartir la línea."
      ],
      resources: [
        { type: "libro", title: "Computer Architecture: A Quantitative Approach", author: "Hennessy & Patterson", note: "Capítulo 5 (Thread-Level Parallelism) y el apéndice de coherencia y consistencia. El apéndice es el mejor resumen corto que existe.", url: "" },
        { type: "libro", title: "A Primer on Memory Consistency and Cache Coherence", author: "Sorin, Hill & Wood", note: "Monografía gratuita y muy clara. Si vas a estudiar un solo texto de coherencia y consistencia, es este.", url: "" },
        { type: "libro", title: "Programming Massively Parallel Processors", author: "Kirk & Hwu", note: "Modelo de ejecución CUDA, jerarquía de memoria y patrones de kernel.", url: "" },
        { type: "paper", title: "Dark Silicon and the End of Multicore Scaling", author: "Esmaeilzadeh et al. (2011)", note: "Explica por qué no seguimos teniendo más núcleos a plena frecuencia: el límite de potencia.", url: "" }
      ],
      quiz: [
        { q: "Dos hilos escriben variables distintas que caen en la misma línea de caché y el rendimiento cae en picado. ¿Qué fenómeno es?", options: ["Coherencia rota", "False sharing", "Un fallo de capacidad", "Un problema de predicción de salto"], answer: 1, explain: "No hay dato compartido, pero sí línea compartida: cada escritura invalida la copia del otro núcleo. Se corrige alineando cada variable a su propia línea." },
        { q: "En MESI, un núcleo quiere escribir en una línea que está en estado S en otros dos núcleos. ¿Qué ocurre?", options: ["Escribe sin más y los demás se actualizan", "Envía una invalidación; las demás pasan a I y él pasa a M", "Se degrada a E sin invalidar", "Se fuerza una escritura a disco"], answer: 1, explain: "Para escribir necesita propiedad exclusiva: invalida las otras copias (paso a I) y queda en M. Escribir en S rompería la coherencia." },
        { q: "¿Cuál es la diferencia entre coherencia y consistencia de memoria?", options: ["Son sinónimos", "La coherencia garantiza el valor de una posición; la consistencia define el orden observable entre posiciones distintas", "La coherencia solo aplica a GPU", "La consistencia solo aplica a discos"], answer: 1, explain: "Un sistema puede ser coherente y no secuencialmente consistente: cada línea es correcta, pero el orden en que se ven las escrituras puede reordenarse." },
        { q: "Un bucle con dependencias entre iteraciones consecutivas (a[i] depende de a[i-1]) se quiere portar a GPU. ¿Qué esperar?", options: ["Aceleración casi lineal", "Ninguna aceleración útil: no hay paralelismo de datos explotable sin reformular el algoritmo", "Aceleración pero con resultados incorrectos", "Depende solo del ancho de banda"], answer: 1, explain: "La cadena de dependencias serializa el cálculo. Hay que reformular (segmentación, barrido paralelo, cambio de algoritmo) antes de pensar en la GPU." },
        { q: "¿Por qué los protocolos de directorio escalan mejor que el snooping?", options: ["Porque usan menos energía", "Porque no difunden cada petición a todas las cachés, sino solo a las que tienen el bloque", "Porque eliminan la necesidad de coherencia", "Porque funcionan sin memoria principal"], answer: 1, explain: "El snooping depende de broadcast en un bus común, que se satura al crecer. El directorio consulta solo a los interesados, así que escala a más núcleos." }
      ]
    },
    {
      id: "arq-m5",
      title: "Memoria virtual, paginación y traducción de direcciones",
      level: "base",
      hours: 5,
      objectives: [
        "Explicar qué problema resuelve la memoria virtual más allá de 'tener más memoria'.",
        "Calcular el tamaño de una tabla de páginas y el coste de una traducción con y sin TLB.",
        "Distinguir fallo de página, falta de página por protección y acierto de TLB."
      ],
      lesson: `
<h4>Qué resuelve la memoria virtual</h4>
<p>La memoria virtual no existe para "tener más memoria de la que hay". Resuelve cuatro problemas a la vez, y en el examen suele preguntarse precisamente eso:</p>
<ul>
  <li><strong>Aislamiento y protección:</strong> cada proceso tiene su propio espacio de direcciones. Un proceso no puede escribir en la memoria de otro aunque quisiera, porque sus direcciones virtuales se traducen a marcos físicos distintos.</li>
  <li><strong>Reubicación:</strong> el programa se compila con direcciones virtuales y se carga donde haya sitio, sin recompilar.</li>
  <li><strong>Compartición:</strong> dos procesos pueden mapear la misma página física (bibliotecas compartidas, memoria compartida) con permisos distintos.</li>
  <li><strong>Gestión del espacio:</strong> la memoria no usada puede ir a disco o a memoria de respaldo; el sistema puede sobreasignar memoria.</li>
</ul>
<p>De ahí sale la idea de <strong>asignación perezosa</strong>: una página no se asigna físicamente hasta que se toca. Y el <strong>copy-on-write</strong>, que hace que tras una bifurcación de proceso ambos compartan páginas hasta que uno escribe, momento en el que se copia solo esa página.</p>

<h4>Paginación y tablas multinivel</h4>
<p>El espacio de direcciones se divide en páginas de tamaño fijo (típicamente 4 KiB); la memoria física, en marcos del mismo tamaño. La <strong>tabla de páginas</strong> mapea número de página virtual a número de marco físico más los bits de permiso.</p>
<p>El problema de una tabla plana es su tamaño. Con direcciones de 48 bits y páginas de 4 KiB:</p>
<pre><code>bits de desplazamiento = log2(4096) = 12
bits de numero de pagina virtual = 48 - 12 = 36
entradas = 2^36
tamano de la tabla plana = 2^36 x 8 bytes = 512 GiB   (inviable por proceso)

Solucion: tabla multinivel. Con 4 niveles de 9 bits:
  2^9 = 512 entradas por tabla, y solo se asignan las tablas que se usan.
Cada nivel cubre 9 bits de la direccion virtual.</code></pre>
<p>La ventaja no es solo el tamaño: las tablas intermedias pueden faltar y entonces toda una región del espacio de direcciones está sin asignar. La desventaja es que un fallo de TLB en el peor caso exige hasta <strong>tantos accesos a memoria como niveles</strong> más uno para el dato. De ahí la importancia del TLB.</p>

<h4>TLB: la caché de traducciones</h4>
<p>El <strong>TLB</strong> (búfer de traducción anticipada) es una caché asociativa que guarda traducciones recientes. Sin él, cada acceso a memoria costaría varios accesos extra.</p>
<pre><code>Tiempo efectivo de acceso con TLB:
  EAT = t_acierto_TLB + (1 - tasa_acierto) x penalizacion_de_fallo_TLB

Ejemplo: acierto de TLB 99%, 1 ciclo, y fallo que cuesta 20 ciclos:
  EAT = 1 + 0.01 x 20 = 1.2 ciclos</code></pre>
<p>El <strong>alcance del TLB</strong> (cuánta memoria cubre) es entradas × tamaño de página. Por eso existen las <strong>páginas grandes</strong> (2 MiB o 1 GiB): con las mismas entradas se cubre mucha más memoria y bajan los fallos de TLB. El coste es fragmentación interna y menos flexibilidad al gestionar memoria.</p>
<p>Un detalle importante al cambiar de proceso: si el TLB no distingue procesos, hay que vaciarlo, lo que provoca una ráfaga de fallos. Por eso los procesadores modernos etiquetan las entradas con un <strong>identificador de espacio de direcciones</strong> y evitan el vaciado completo.</p>

<h4>Fallos de página y reemplazo</h4>
<p>Cuando la página no está en memoria, se produce un <strong>fallo de página</strong>, que es carísimo (acceso a disco o a memoria de respaldo, del orden de cientos de miles de ciclos). El manejador distingue varios casos:</p>
<ul>
  <li><strong>Página válida pero no presente:</strong> hay que traerla del respaldo.</li>
  <li><strong>Violación de protección:</strong> la página está pero sin permiso de escritura o de lectura. Es un error del programa, no una operación de entrada y salida.</li>
  <li><strong>Dirección no mapeada:</strong> fallo de segmentación; el proceso termina.</li>
</ul>
<p>Como el coste de un fallo es enorme, la política de reemplazo importa mucho. <strong>LRU</strong> es el criterio ideal y es caro de implementar exactamente, así que en la práctica se usan aproximaciones: el algoritmo del <strong>reloj</strong> (una segunda oportunidad con un bit de referencia) o variantes con dos bits. En sistemas reales compiten además el <strong>historial de fallos</strong> y el modelo de conjunto de trabajo.</p>
<div class="callout warn"><div class="ct">Hiperpaginación (thrashing)</div><p>Si el <strong>conjunto de trabajo</strong> activo de los procesos no cabe en memoria, el sistema pasa más tiempo intercambiando páginas que ejecutando. La señal es devastadoramente clara: uso de CPU bajo y actividad de disco altísima. La solución no es añadir más procesos, es reducir el grado de multiprogramación o aumentar la memoria; añadir procesos empeora el problema.</p></div>

<h4>Segmentación, permisos y protección</h4>
<p>La segmentación divide el espacio por unidades lógicas (código, datos, pila) y permite permisos por segmento. Los sistemas modernos usan una <strong>paginación segmentada</strong>: segmentos lógicos que contienen páginas. La ventaja práctica es que los permisos (lectura, escritura, ejecución) van por página, lo que habilita defensas como la <strong>no ejecución de la pila</strong> y la aleatorización del espacio de direcciones. Ambas son mitigaciones estándar y su coste es prácticamente nulo, lo que las hace mucho más atractivas que las defensas que dependen de la microarquitectura.</p>
`,
      keyPoints: [
        "La memoria virtual da aislamiento, reubicación, compartición y gestión; no es solo 'más memoria'.",
        "Una tabla plana con 48 bits y páginas de 4 KiB ocuparía cientos de GiB: de ahí las tablas multinivel.",
        "EAT = acierto de TLB + (1 − tasa de acierto) × penalización.",
        "Alcance del TLB = entradas × tamaño de página; por eso existen las páginas grandes.",
        "El identificador de espacio de direcciones evita vaciar el TLB en cada cambio de proceso.",
        "Un fallo de protección no es un fallo de página por ausencia: es un error del programa.",
        "Hiperpaginación: conjunto de trabajo mayor que la memoria; se detecta por CPU baja y disco saturado.",
        "Copy-on-write y asignación perezosa son consecuencias directas del mecanismo."
      ],
      traps: [
        "Describir la memoria virtual solo como 'usar disco como memoria'.",
        "Confundir página (unidad virtual) con marco (unidad física).",
        "Calcular el tamaño de la tabla con el número de páginas físicas en lugar de virtuales.",
        "Suponer que el TLB se implementa con LRU exacto, o que un fallo de TLB implica un acceso a disco (puede resolverse con la tabla de páginas en memoria).",
        "Creer que un error de segmentación siempre significa acceso fuera de rango de la memoria asignada: puede ser un permiso mal puesto.",
        "Olvidar el último acceso a memoria del propio dato al calcular el coste de una traducción."
      ],
      resources: [
        { type: "libro", title: "Computer Architecture: A Quantitative Approach", author: "Hennessy & Patterson", note: "Apéndice de memoria virtual: tablas multinivel, TLB y coste de la traducción.", url: "" },
        { type: "libro", title: "Operating Systems: Three Easy Pieces", author: "Arpaci-Dusseau", note: "Gratuito. Los capítulos de memoria virtual y de reemplazo de páginas son la mejor explicación introductoria que existe.", url: "https://pages.cs.wisc.edu/~remzi/OSTEP/" },
        { type: "libro", title: "Computer Systems: A Programmer's Perspective", author: "Bryant & O'Hallaron", note: "El capítulo 9 conecta la memoria virtual con cómo el programador la percibe (asignación dinámica, mmap, fuga de memoria).", url: "" },
        { type: "paper", title: "The UNIX Time-Sharing System", author: "Ritchie & Thompson (1974)", note: "Origen histórico de la memoria virtual en sistemas operativos de tiempo compartido.", url: "" }
      ],
      quiz: [
        { q: "Con direcciones virtuales de 48 bits y páginas de 4 KiB, ¿cuántos bits identifican el número de página virtual?", options: ["12", "36", "48", "24"], answer: 1, explain: "48 − log₂(4096) = 48 − 12 = 36 bits de número de página virtual." },
        { q: "El acierto del TLB es del 98%, el acierto cuesta 1 ciclo y el fallo 30 ciclos. ¿Cuál es el tiempo efectivo de acceso?", options: ["1.6 ciclos", "2.0 ciclos", "3.0 ciclos", "30 ciclos"], answer: 0, explain: "EAT = 1 + 0.02 × 30 = 1 + 0.6 = 1.6 ciclos." },
        { q: "¿Cuál es la ventaja principal de las páginas grandes (por ejemplo 2 MiB frente a 4 KiB)?", options: ["Ocupan menos espacio en disco", "Aumentan el alcance del TLB, reduciendo fallos de traducción", "Simplifican el sistema de ficheros", "Eliminan la fragmentación interna"], answer: 1, explain: "Alcance = entradas × tamaño de página. Con las mismas entradas se cubre mucha más memoria. El coste es más fragmentación interna." },
        { q: "Un proceso accede a una dirección válida pero la página no tiene permiso de escritura y el programa intenta escribir. ¿Qué ocurre?", options: ["Un fallo de página que trae la página del respaldo", "Una violación de protección: es un error del programa, no una operación de entrada y salida", "Un acierto de TLB", "Hiperpaginación"], answer: 1, explain: "El manejador distingue ausencia de página de violación de permisos. Solo la primera implica traer datos del respaldo." },
        { q: "El sistema muestra uso de CPU bajo y actividad de disco altísima, con muchos procesos activos. ¿Cuál es el diagnóstico y el remedio?", options: ["Falta de CPU; añadir procesadores", "Hiperpaginación; reducir el grado de multiprogramación o ampliar memoria", "Fallo de disco; reemplazarlo", "TLB demasiado grande; reducirlo"], answer: 1, explain: "El conjunto de trabajo no cabe: el sistema se pasa la vida intercambiando páginas. Añadir procesos empeora la situación." },
        { q: "¿Para qué sirve el identificador de espacio de direcciones (ASID) en el TLB?", options: ["Para cifrar las direcciones", "Para distinguir entradas de distintos procesos y evitar vaciar el TLB en cada cambio de contexto", "Para aumentar el tamaño de página", "Para permitir la paginación en disco"], answer: 1, explain: "Sin él habría que invalidar todo el TLB al cambiar de proceso, causando una ráfaga de fallos justo después de cada cambio de contexto." }
      ]
    },
    {
      id: "arq-m6",
      title: "Almacenamiento, entrada/salida y tolerancia a fallos",
      level: "intermedio",
      hours: 5,
      objectives: [
        "Descomponer la latencia de un disco y compararla con la de un SSD.",
        "Calcular capacidad útil, tolerancia y penalización de escritura de cada nivel de RAID.",
        "Explicar el papel de DMA, las interrupciones y las colas de E/S en el rendimiento."
      ],
      lesson: `
<h4>Latencia de un disco magnético</h4>
<p>El tiempo de servicio de un disco duro se descompone en tres partes, y conviene saber cuál domina:</p>
<pre><code>tiempo = busqueda + latencia_rotacional + transferencia

Latencia rotacional (media) = 1 / (2 x rpm/60)
   A 7200 rpm: 60/7200 = 8.33 ms por vuelta; media vuelta = 4.17 ms

Busqueda tipica: 4 a 10 ms
Transferencia de 8 KiB a 150 MB/s: 0.05 ms  (despreciable)

Conclusion: en un HDD lo que domina es el movimiento mecanico,
no la cantidad de datos. Por eso importa mas el patron de acceso que el tamano.</code></pre>
<p>La consecuencia operativa es que los accesos <strong>secuenciales</strong> a un HDD son órdenes de magnitud más rápidos que los aleatorios, porque evitan la búsqueda y la espera rotacional. Todo el diseño de sistemas de ficheros y de planificadores de disco gira en torno a convertir acceso aleatorio en secuencial: agrupar peticiones, reordenarlas por cercanía (algoritmo del ascensor) y usar cachés de escritura.</p>

<h4>SSD y por qué no son solo 'discos rápidos'</h4>
<p>Un SSD no tiene partes móviles: su latencia es de decenas de microsegundos y es mucho menos sensible al acceso aleatorio. Pero introduce sus propios problemas, que son material de examen:</p>
<ul>
  <li><strong>Borrado por bloques:</strong> la memoria NAND se escribe por páginas (por ejemplo 4 KiB) y se borra por bloques (por ejemplo 256 páginas). Modificar una página exige <em>leer, modificar y escribir en otro sitio</em>: no se puede sobrescribir en el lugar.</li>
  <li><strong>Amplificación de escritura:</strong> la relación entre bytes realmente escritos en la NAND y bytes solicitados. Cuando es alta, el rendimiento y la vida útil del dispositivo se degradan. El TRIM informa al SSD de páginas liberadas para reducirla.</li>
  <li><strong>Nivelación de desgaste (wear leveling):</strong> distribución de escrituras entre celdas para que ninguna se agote antes; la capa de traducción flash mapea direcciones lógicas a físicas y la mantiene en tablas propias.</li>
  <li><strong>Sobrecarga de reserva:</strong> parte de la capacidad no es visible, lo que mejora la amplificación de escritura pero reduce la capacidad útil.</li>
</ul>
<p>De aquí sale un criterio de diseño muy práctico: <strong>en un SSD conviene escribir de forma secuencial y en bloques alineados</strong>, y evitar muchas escrituras pequeñas dispersas, porque cada una puede provocar un ciclo de borrado.</p>

<h4>RAID: qué da y qué cuesta cada nivel</h4>
<table>
  <tr><th>Nivel</th><th>Capacidad útil (n discos)</th><th>Tolera fallo de</th><th>Penalización de escritura</th></tr>
  <tr><td>RAID 0 (franjas)</td><td>n × S</td><td>Ninguno: uno falla y se pierde todo</td><td>1 (solo rendimiento)</td></tr>
  <tr><td>RAID 1 (espejo)</td><td>(n/2) × S</td><td>n/2 discos, uno por pareja</td><td>2 (escribir en ambos)</td></tr>
  <tr><td>RAID 5 (paridad distribuida)</td><td>(n−1) × S</td><td>1 disco</td><td>4 (leer, calcular paridad, escribir datos y paridad)</td></tr>
  <tr><td>RAID 6 (doble paridad)</td><td>(n−2) × S</td><td>2 discos</td><td>6</td></tr>
  <tr><td>RAID 10 (espejo + franjas)</td><td>(n/2) × S</td><td>Hasta n/2, no dos del mismo espejo</td><td>2</td></tr>
</table>
<p>La métrica que decide en la práctica es el <strong>MTTDL</strong> (tiempo medio hasta la pérdida de datos), no la tolerancia por sí sola. Hay dos detalles que se preguntan mucho:</p>
<ul>
  <li><strong>La reconstrucción es una ventana de vulnerabilidad.</strong> Con RAID 5 y discos grandes, reconstruir un disco nuevo puede tardar horas o días, y durante ese tiempo un segundo fallo lo pierde todo. De ahí que RAID 6 se haya vuelto el estándar en discos de gran capacidad.</li>
  <li><strong>RAID no es copia de seguridad.</strong> Protege contra el fallo de un disco; no protege contra borrado accidental, corrupción lógica, cifrado malicioso ni desastre físico.</li>
</ul>

<h4>Entrada/salida: quién mueve los datos</h4>
<p>Tres mecanismos que hay que distinguir:</p>
<ul>
  <li><strong>E/S programada (sondeo):</strong> la CPU pregunta en bucle si el dispositivo terminó. Simple y desperdicia ciclos.</li>
  <li><strong>E/S por interrupciones:</strong> el dispositivo avisa cuando termina. Mejor, pero una interrupción por cada byte o palabra satura la CPU; se resuelve con interrupciones por bloque.</li>
  <li><strong>DMA (acceso directo a memoria):</strong> el controlador mueve los datos entre dispositivo y memoria sin intervención de la CPU, que solo recibe una interrupción al finalizar un bloque. Es el mecanismo estándar; libera al procesador para otro trabajo y es lo que permite que un disco rápido sature memoria sin saturar la CPU.</li>
</ul>
<p>Sobre el rendimiento agregado, la <strong>ley de Little</strong> se aplica igual que en cualquier cola: en régimen estable, <code>peticiones en vuelo = tasa de llegada × latencia</code>. Para saturar un dispositivo de latencia L y ancho de banda B hace falta mantener suficientes peticiones en vuelo; de ahí las <strong>colas profundas</strong> de los dispositivos NVMe. Si la cola está poco profunda, el sistema no alcanza el ancho de banda aunque el dispositivo lo soporte. Es el mismo razonamiento que explica por qué un solo hilo con E/S bloqueante no satura un SSD moderno: no hay suficientes peticiones simultáneas.</p>
<div class="callout"><div class="ct">Latencia frente a ancho de banda</div><p>Son dos cosas distintas y se optimizan distinto. El <strong>ancho de banda</strong> se satura con paralelismo (muchas peticiones en vuelo). La <strong>latencia</strong> de una petición individual no mejora con más paralelismo: empeora, porque se compite por el recurso. Un benchmark que mide latencia con carga concurrente debe declarar la concurrencia, o no significa nada.</p></div>
`,
      keyPoints: [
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
      traps: [
        "Calcular el tiempo de un disco ignorando búsqueda y latencia rotacional.",
        "Decir que un SSD sobrescribe páginas en el mismo sitio.",
        "Confundir la penalización de escritura de RAID 5 (4) con la de RAID 1 (2).",
        "Suponer que RAID sustituye a las copias de seguridad.",
        "Calcular RAID 5 con capacidad n×S en lugar de (n−1)×S.",
        "Creer que la latencia individual mejora al aumentar la concurrencia: empeora, y lo que mejora es el rendimiento agregado."
      ],
      resources: [
        { type: "libro", title: "Computer Organization and Design", author: "Patterson & Hennessy", note: "Capítulos de almacenamiento y E/S: discos, RAID, DMA y buses.", url: "" },
        { type: "libro", title: "Operating Systems: Three Easy Pieces", author: "Arpaci-Dusseau", note: "Gratuito. La sección de E/S y de discos explica el ascensor, las colas y el rendimiento agregado.", url: "https://pages.cs.wisc.edu/~remzi/OSTEP/" },
        { type: "paper", title: "A Case for Redundant Arrays of Inexpensive Disks (RAID)", author: "Patterson, Gibson & Katz (1988)", note: "El artículo original de RAID. Define los niveles con precisión y explica las penalizaciones.", url: "" },
        { type: "libro", title: "Systems Performance", author: "Brendan Gregg", note: "Método práctico para medir latencia y ancho de banda de E/S y detectar el cuello de botella real.", url: "" }
      ],
      quiz: [
        { q: "Un disco gira a 7200 rpm. ¿Cuál es su latencia rotacional media?", options: ["8.33 ms", "4.17 ms", "2.08 ms", "1.39 ms"], answer: 1, explain: "Una vuelta tarda 60/7200 = 8.33 ms. La media es media vuelta: 4.17 ms." },
        { q: "¿Por qué un SSD no puede sobrescribir una página en el mismo lugar?", options: ["Porque no tiene caché", "Porque la NAND se borra por bloques mayores que la página: hay que copiar a otro bloque y marcar la vieja como inválida", "Porque el bus es más lento", "Porque el sistema de ficheros lo prohíbe"], answer: 1, explain: "Esa asimetría entre tamaño de página de escritura y de bloque de borrado es el origen de la amplificación de escritura y del TRIM." },
        { q: "Se tienen 6 discos de 4 TB en RAID 5. ¿Cuál es la capacidad útil?", options: ["24 TB", "20 TB", "12 TB", "16 TB"], answer: 1, explain: "(n−1) × S = 5 × 4 TB = 20 TB. Un disco equivalente se dedica a paridad distribuida." },
        { q: "¿Por qué RAID 5 es arriesgado con discos de gran capacidad?", options: ["Porque es más lento", "Porque la reconstrucción dura horas o días, y un segundo fallo en esa ventana provoca pérdida total", "Porque la paridad ocupa demasiado", "Porque no admite más de 4 discos"], answer: 1, explain: "La probabilidad de un segundo fallo durante una reconstrucción larga no es despreciable, y por eso RAID 6 se ha vuelto estándar." },
        { q: "¿Cuál es la ventaja principal de DMA frente a la E/S por interrupciones por palabra?", options: ["Usa menos memoria", "El controlador mueve el bloque completo sin intervención de la CPU, que solo atiende una interrupción al final", "Permite prescindir de la memoria principal", "Aumenta la velocidad del disco"], answer: 1, explain: "Sin DMA habría una interrupción por cada unidad transferida, y la CPU se dedicaría solo a atender al dispositivo." },
        { q: "Un solo hilo hace lecturas bloqueantes de 4 KiB en un SSD NVMe y no alcanza ni de lejos el ancho de banda del dispositivo. ¿Por qué?", options: ["Porque el SSD está defectuoso", "Porque la ley de Little exige suficientes peticiones en vuelo: la latencia de una petición no se solapa con las demás", "Porque el sistema de ficheros lo impide", "Porque falta memoria"], answer: 1, explain: "El ancho de banda se satura con paralelismo. Un hilo bloqueante tiene una petición en vuelo cada vez, así que el rendimiento está acotado por 1/latencia." }
      ]
    },
    {
      id: "arq-m7",
      title: "Sincronización en hardware, NUMA y escalabilidad de la coherencia",
      level: "avanzado",
      hours: 6,
      objectives: [
        "Distinguir operaciones atómicas, cerrojos y primitivas sin bloqueo, con sus riesgos.",
        "Explicar el problema ABA y por qué la memoria transaccional no lo resolvió todo.",
        "Razonar sobre el coste del acceso remoto en NUMA y sobre los límites de escalabilidad."
      ],
      lesson: `
<h4>Primitivas atómicas</h4>
<p>Toda sincronización se construye sobre un puñado de operaciones que el hardware garantiza indivisibles:</p>
<ul>
  <li><strong>Test-and-set:</strong> escribe 1 y devuelve el valor anterior. Base del cerrojo de giro.</li>
  <li><strong>Swap atómico:</strong> intercambia registro y memoria en una operación.</li>
  <li><strong>Compare-and-swap (CAS):</strong> compara con un valor esperado y escribe solo si coincide. Es la primitiva central de la programación sin bloqueo, porque permite un ciclo <em>leer, calcular, intentar</em> reintentando si alguien cambió el valor.</li>
  <li><strong>Load-linked / store-conditional (LL/SC):</strong> carga marcando la dirección y almacena solo si nada la modificó. Evita el problema ABA por construcción, y por eso algunas arquitecturas lo prefieren.</li>
  <li><strong>Fetch-and-add:</strong> suma y devuelve el valor previo; ideal para contadores.</li>
</ul>
<p>Detalle de rendimiento que se pregunta: un CAS fallido en un sistema con mucha contención provoca tráfico de coherencia y reintentos. Con miles de hilos compitiendo por la misma variable, el rendimiento puede <em>empeorar</em> al añadir hilos. La solución es reducir la contención (contadores por núcleo con agregación posterior, estructuras por franjas) en lugar de añadir hardware.</p>

<h4>Cerrojos de giro, mutex y barreras de memoria</h4>
<p>Un <strong>cerrojo de giro</strong> hace espera activa: útil cuando la espera es muy corta y el hilo no debe perder su turno, desperdicio si la espera es larga. Un <strong>mutex</strong> bloquea al sistema operativo para ceder el procesador. La elección depende de la duración esperada de la sección crítica, y los cerrojos híbridos (girar un rato y luego bloquear) son lo habitual.</p>
<p>El punto que más errores causa es el orden de memoria. Los procesadores reordenan operaciones por rendimiento, así que un hilo puede ver dos escrituras en orden distinto al que el programa escribió. Las <strong>barreras de memoria</strong> (vallas) restablecen el orden necesario. Sin ellas, un patrón clásico de "publicar un dato y luego marcar una bandera" puede hacer que otro hilo vea la bandera activada y el dato aún sin escribir. Las primitivas atómicas con semántica de adquisición y liberación proporcionan la barrera necesaria de forma implícita, y por eso se prefieren a las escrituras normales.</p>

<h4>El problema ABA</h4>
<p>En un ciclo de CAS, entre la lectura y el intento de escritura el valor puede cambiar <strong>y volver al original</strong>. El CAS tiene éxito, pero el estado no es el que se leyó: la estructura puede haber sido desenlazada y realojada mientras tanto. En un algoritmo con memoria dinámica, esto corrompe la estructura.</p>
<p>Soluciones: contador de versión junto al puntero (CAS de doble ancho), etiquetas que nunca se repiten, o recolección de basura que impida reutilizar la dirección. Este es el motivo por el que los algoritmos sin bloqueo con punteros son tan delicados, y por el que en la práctica se prefieren estructuras sin bloqueo sencillas (colas con contadores, pilas con etiqueta) y cerrojos para lo demás.</p>

<h4>Memoria transaccional</h4>
<p>La idea es atractiva: marcar un bloque de código como <em>transacción</em> y dejar que el hardware lo ejecute especulativamente, confirmando si no hubo conflictos y reintentando si los hubo. En teoría simplifica la programación concurrente. En la práctica sus limitaciones son las que se preguntan:</p>
<ul>
  <li><strong>Conflictos:</strong> con contención real el número de abortos crece y las transacciones no progresan.</li>
  <li><strong>Efectos irreversibles:</strong> una transacción no puede hacer entrada y salida (no se puede deshacer un envío). Hay que sacar esos efectos fuera o usar mecanismos de reserva.</li>
  <li><strong>Tamaño y anidamiento limitados</strong> por los recursos del hardware.</li>
</ul>
<p>Resultado histórico: la memoria transaccional en hardware se usa sobre todo internamente para acelerar cerrojos convencionales, no como modelo de programación general. Es una buena lección de ingeniería: una abstracción elegante no basta si el rendimiento bajo contención no acompaña.</p>

<h4>NUMA: cuando la memoria deja de ser uniforme</h4>
<p>En un multiprocesador moderno cada zócalo tiene su controlador y su memoria. Acceder a memoria del otro zócalo cuesta bastante más que acceder a la local. Consecuencias prácticas:</p>
<ul>
  <li><strong>Afinidad de memoria (first-touch):</strong> una página física se ubica en el nodo del hilo que la toca primero. Un hilo del nodo A que inicializa un arreglo que luego usará el nodo B lo deja mal colocado. De ahí la práctica de inicializar los datos con los hilos que los van a usar.</li>
  <li><strong>Afinidad de hilo:</strong> fijar cada hilo a un núcleo evita migraciones que destruyen la localidad. En arquitecturas con SMT hay que decidir además si colocar dos hilos en el mismo núcleo físico o en núcleos distintos.</li>
  <li><strong>Diagnóstico:</strong> un programa multihilo que escala mal puede estar sufriendo por accesos remotos. La medida relevante es la proporción de accesos locales frente a remotos.</li>
</ul>

<h4>Límites de escalabilidad</h4>
<p>Junto a Amdahl (tamaño fijo) y Gustafson (tamaño creciente), hay un límite que aparece siempre al medir sistemas reales: la <strong>ley de escalabilidad universal</strong> de Gunther, que añade a la contención un término de <em>coherencia</em> (el coste de mantener los datos consistentes entre agentes). Su predicción característica es contraintuitiva y se pregunta: <strong>a partir de cierto número de procesadores el rendimiento no solo se estanca, decrece</strong>. La causa es que el coste de coherencia crece con el cuadrado del paralelismo, y llega un punto en que domina.</p>
<p>Esto explica por qué la coherencia de caché no puede escalar indefinidamente con el espionaje en bus: el tráfico de broadcast crece con el número de participantes. Los directorios, y sobre todo las jerarquías de coherencia (grupos que se coordinan internamente y entre grupos por mensajes), son la respuesta arquitectónica. Y explica también por qué el software debe diseñarse para <strong>minimizar el estado compartido mutable</strong>: no es una preferencia estética, es el único camino que queda cuando el hardware deja de poder esconder el coste.</p>
`,
      keyPoints: [
        "CAS es la primitiva central sin bloqueo: leer, calcular y reintentar si el valor cambió.",
        "LL/SC evita el problema ABA por construcción.",
        "Con mucha contención, añadir hilos puede reducir el rendimiento.",
        "Las barreras de memoria existen porque el hardware reordena; las atómicas con semántica de adquisición y liberación las incorporan.",
        "ABA: el valor vuelve al original y el CAS tiene éxito sobre un estado distinto.",
        "La memoria transaccional falla con contención real y no admite efectos irreversibles.",
        "NUMA: first-touch decide dónde vive la página; la afinidad de hilo preserva la localidad.",
        "Ley de escalabilidad universal: la coherencia hace que el rendimiento pueda decrecer al añadir procesadores."
      ],
      traps: [
        "Creer que añadir hilos siempre mejora el rendimiento.",
        "Usar CAS sobre punteros sin pensar en ABA.",
        "Suponer que las escrituras se observan en el orden del programa sin barreras.",
        "Introducir entrada y salida dentro de una transacción de memoria transaccional.",
        "Ignorar la afinidad de memoria en NUMA y medir un escalado que es en realidad un artefacto de colocación.",
        "Confundir contención (espera por un recurso) con coherencia (coste de mantener vistas consistentes)."
      ],
      resources: [
        { type: "libro", title: "Computer Architecture: A Quantitative Approach", author: "Hennessy & Patterson", note: "Capítulo de multiprocesadores y el apéndice de sincronización y NUMA.", url: "" },
        { type: "libro", title: "A Primer on Memory Consistency and Cache Coherence", author: "Sorin, Hill & Wood", note: "Para entender por qué la coherencia no escala y cómo lo resuelven los directorios.", url: "" },
        { type: "libro", title: "The Art of Multiprocessor Programming", author: "Herlihy & Shavit", note: "El texto de referencia de sincronización, estructuras sin bloqueo y jerarquía de progreso.", url: "" },
        { type: "paper", title: "Transactional Memory: Architectural Support for Lock-Free Data Structures", author: "Herlihy & Moss (1993)", note: "El artículo que propuso la memoria transaccional y sus promesas.", url: "" },
        { type: "paper", title: "Guerrilla Capacity Planning", author: "Neil Gunther", note: "Origen de la ley de escalabilidad universal y del término de coherencia.", url: "" }
      ],
      quiz: [
        { q: "¿Qué hace una operación compare-and-swap?", options: ["Intercambia dos variables siempre", "Escribe un valor nuevo solo si el valor actual coincide con el esperado", "Suma un valor a memoria", "Bloquea un cerrojo"], answer: 1, explain: "Esa condición es lo que permite construir bucles de reintento sin bloqueo de forma segura." },
        { q: "Con miles de hilos incrementando el mismo contador mediante CAS, el rendimiento empeora al añadir hilos. ¿Cuál es la causa?", options: ["Falta de memoria", "Contención: los CAS fallidos generan tráfico de coherencia y reintentos sobre la misma línea", "El compilador optimiza mal", "El sistema operativo lo limita"], answer: 1, explain: "La solución es reducir la contención (contadores por núcleo y agregación) en lugar de añadir hardware." },
        { q: "¿Qué es el problema ABA?", options: ["Un error de alineación de memoria", "Que el valor cambia y vuelve al original entre la lectura y el CAS, que tiene éxito sobre un estado distinto del leído", "Un tipo de interbloqueo", "Un fallo de la memoria transaccional"], answer: 1, explain: "Se resuelve con contadores de versión, etiquetas irrepetibles o impidiendo la reutilización de direcciones." },
        { q: "¿Por qué una transacción de memoria transaccional no puede realizar entrada y salida?", options: ["Porque es más lenta", "Porque los efectos externos no se pueden deshacer si la transacción aborta", "Porque el hardware no tiene buses de E/S", "Porque el sistema operativo lo bloquea"], answer: 1, explain: "La transacción debe poder descartarse por completo; un envío o una escritura en disco no son reversibles." },
        { q: "En un sistema NUMA, ¿qué determina en qué nodo se ubica físicamente una página?", options: ["El planificador del sistema operativo siempre", "El primer toque (first-touch): el nodo del hilo que accede primero", "El tamaño de la página", "La dirección virtual"], answer: 1, explain: "Por eso conviene inicializar los datos con los hilos que los van a usar, y no con un hilo de otro zócalo." },
        { q: "¿Qué predice la ley de escalabilidad universal que no predicen Amdahl ni Gustafson?", options: ["Que el speedup es lineal", "Que a partir de cierto paralelismo el rendimiento decrece, por el coste de coherencia que crece con el cuadrado de los agentes", "Que la parte secuencial domina", "Que el problema crece con los recursos"], answer: 1, explain: "El término de coherencia explica la región de rendimiento decreciente que se observa al medir sistemas reales." }
      ]
    },
    {
      id: "arq-m8",
      title: "Tendencias y seguridad microarquitectónica",
      level: "avanzado",
      hours: 5,
      objectives: [
        "Explicar el fin del escalado de Dennard y por qué llevó al silicio oscuro y a la heterogeneidad.",
        "Describir cómo un ataque de ejecución especulativa extrae secretos sin leerlos directamente.",
        "Razonar el compromiso entre mitigaciones de seguridad y rendimiento."
      ],
      lesson: `
<h4>Los tres muros</h4>
<p>Durante décadas el rendimiento de un solo núcleo creció por tres vías simultáneas: más frecuencia, más instrucciones por ciclo y más transistores. Las tres se agotaron:</p>
<ul>
  <li><strong>Muro de potencia:</strong> la potencia dinámica crece con el voltaje al cuadrado y con la frecuencia; subir frecuencia encarece la potencia de forma insostenible. El <strong>escalado de Dennard</strong> (que reducía el voltaje al reducir el tamaño del transistor y mantenía la densidad de potencia) se detuvo alrededor de 2006.</li>
  <li><strong>Muro de memoria:</strong> la latencia de memoria crece mucho más despacio que la capacidad de cómputo; la brecha entre un ciclo de CPU y un acceso a DRAM es hoy de cientos de ciclos. Es la razón por la que la optimización de localidad domina el rendimiento real.</li>
  <li><strong>Muro de ILP:</strong> el paralelismo a nivel de instrucción disponible en el código de propósito general es limitado, como mostró Wall en 1991; añadir ventana y unidades deja de rendir.</li>
</ul>

<h4>Silicio oscuro y heterogeneidad</h4>
<p>La consecuencia del muro de potencia es el <strong>silicio oscuro</strong>: en un chip moderno no se puede alimentar toda la superficie a la máxima frecuencia a la vez, porque se superaría el presupuesto térmico. Hay que elegir qué encender. De esa restricción nacen las estrategias actuales:</p>
<ul>
  <li><strong>Heterogeneidad (big.LITTLE y similares):</strong> núcleos grandes para latencia y pequeños para eficiencia energética, con el planificador asignando según la carga. El objetivo es maximizar rendimiento por vatio, no rendimiento puro.</li>
  <li><strong>Aceleradores especializados:</strong> un circuito dedicado a una tarea hace el trabajo con una fracción de la energía. Todo el interés actual en aceleradores viene de aquí, no de la velocidad bruta.</li>
  <li><strong>Chiplets:</strong> en lugar de un monolito enorme, varios dados pequeños ensamblados en un paquete. Mejora el rendimiento de fabricación (los dados pequeños tienen más probabilidad de salir bien) y permite combinar tecnologías.</li>
  <li><strong>Memoria de alto ancho de banda (HBM) y apilado 3D:</strong> acercar la memoria al cómputo para atacar el muro de memoria en lugar del de potencia.</li>
</ul>
<div class="callout"><div class="ct">Computación aproximada</div><p>Si la energía depende de la precisión, se puede gastar menos energía aceptando error donde el resultado lo tolere. Un decodificador de vídeo o un clasificador neuronal admiten imprecisión; un contador bancario no. La <strong>computación aproximada</strong> es una familia de técnicas (relajar la tensión de alimentación, truncar bits de baja significancia, saltarse iteraciones) que solo tiene sentido con una noción explícita de error tolerable. Aparece cada vez más en exámenes como ejemplo de compromiso de diseño.</p></div>

<h4>Seguridad microarquitectónica: Spectre y Meltdown</h4>
<p>El hallazgo más importante de la última década en arquitectura, y el ejemplo canónico de que <strong>la implementación filtra información aunque la arquitectura no la exponga</strong>:</p>
<ul>
  <li><strong>Meltdown:</strong> una instrucción especulativa lee memoria a la que el proceso no tiene permiso. El fallo de protección se detecta y se descarta, pero el valor ya se usó para alterar el estado de la caché.</li>
  <li><strong>Spectre:</strong> se engaña a la predicción de saltos para que la CPU ejecute especulativamente una ruta que no debería, y esa ejecución deja rastro en la caché.</li>
</ul>
<pre><code>La fuga, paso a paso:

1. Se fuerza la ejecucion especulativa de un acceso a datos secretos.
2. La excepcion de proteccion se detecta tarde y el resultado se descarta:
   arquitectonicamente no pasa nada.
3. Pero el acceso dejo el dato en cache, y el tiempo de un acceso posterior
   depende de si el dato esta en cache o no.

4. Canal encubierto: se mide el tiempo de acceso a un arreglo
   para deducir QUE posicion quedo en cache  =>  se deduce el secreto.

Conclusion: el estado microarquitectonico (cache, predictor, buffer)
es un canal de informacion observable desde el software.</code></pre>
<p>Las mitigaciones son variadas y todas tienen coste: aislar las tablas de páginas del núcleo, invalidar el predictor al cambiar de contexto, serializar ciertas operaciones, o desactivar la ejecución especulativa agresiva. El compromiso es inherente y ahí está la lección de examen: <strong>toda optimización microarquitectónica que no es visible a nivel arquitectónico es potencialmente un canal lateral</strong>, porque crea dependencias entre datos secretos y el tiempo de ejecución observable.</p>

<h4>Cómo razonar sobre esto en el examen</h4>
<p>Tres criterios que conviene poder expresar:</p>
<ul>
  <li><strong>Separar la promesa de la implementación:</strong> la ISA promete aislamiento de memoria; la microarquitectura puede filtrar información por canales laterales. Los métodos formales aplicados a la ISA no ven el problema.</li>
  <li><strong>El coste de la defensa es real:</strong> desactivar la especulación elimina la clase de ataque y también buena parte del rendimiento. La decisión práctica es qué se protege y a qué precio.</li>
  <li><strong>La defensa completa no existe:</strong> hay familias de canales laterales (tiempo, caché, consumo, emanaciones electromagnéticas, contención de recursos) y cada mitigación desplaza el ataque hacia otro canal más difícil, no hacia ninguno. La seguridad es un coste creciente, no una propiedad que se alcanza.</li>
</ul>
<p>Este módulo conecta con todo lo anterior: los fallos de caché que estudiamos como problema de rendimiento son también un canal de información; la predicción de saltos que estudiábamos como optimización es un objetivo de ataque; y la coherencia entre núcleos es una superficie de observación. Entender la arquitectura es, hoy, entender también qué revela.</p>
`,
      keyPoints: [
        "El escalado de Dennard se detuvo: la potencia impide subir frecuencia indefinidamente.",
        "La potencia dinámica crece con el voltaje al cuadrado y con la frecuencia.",
        "Silicio oscuro: no se puede alimentar todo el chip al máximo a la vez.",
        "La heterogeneidad y los aceleradores optimizan rendimiento por vatio, no rendimiento puro.",
        "Los chiplets mejoran el rendimiento de fabricación y permiten mezclar tecnologías.",
        "Meltdown lee y Spectre desvía la especulación; en ambos la fuga llega por el estado de la caché.",
        "El estado microarquitectónico es un canal de información observable desde el software.",
        "Toda mitigación tiene coste de rendimiento y ninguna cierra todos los canales laterales."
      ],
      traps: [
        "Decir que Spectre y Meltdown son errores de la ISA: son de la implementación, y por eso los lenguajes y las especificaciones no los detectan.",
        "Suponer que descartar la ejecución especulativa borra todos sus efectos.",
        "Confundir el muro de potencia con el muro de memoria: son problemas distintos con soluciones distintas.",
        "Creer que más frecuencia siempre está disponible si hay refrigeración suficiente: hay límites físicos de voltaje y de corriente.",
        "Pensar que el escalado de Dennard sigue vigente; se detuvo hace casi dos décadas.",
        "Creer que existe una mitigación completa de canales laterales."
      ],
      resources: [
        { type: "paper", title: "Spectre Attacks: Exploiting Speculative Execution", author: "Kocher et al. (2018)", note: "El artículo original de Spectre. La introducción explica el canal encubierto de forma muy accesible.", url: "" },
        { type: "paper", title: "Meltdown: Reading Kernel Memory from User Space", author: "Lipp et al. (2018)", note: "El artículo complementario. Los dos se leen juntos.", url: "" },
        { type: "paper", title: "Dark Silicon and the End of Multicore Scaling", author: "Esmaeilzadeh et al. (2011)", note: "La cuantificación del silicio oscuro y del fin del escalado.", url: "" },
        { type: "paper", title: "The Case for Energy-Proportional Computing", author: "Luiz André Barroso & Urs Hölzle (2007)", note: "Por qué la eficiencia energética se volvió el criterio central de diseño de centros de datos.", url: "" },
        { type: "libro", title: "Computer Architecture: A Quantitative Approach", author: "Hennessy & Patterson", note: "El capítulo de almacenes (warehouse-scale) y el apéndice de modelos de rendimiento energético.", url: "" }
      ],
      quiz: [
        { q: "¿Por qué se detuvo el escalado de Dennard?", options: ["Por falta de transistores", "Porque al dejar de reducirse el voltaje con el tamaño, la densidad de potencia dejó de ser sostenible", "Porque la memoria se volvió más rápida", "Por límites del silicio como material"], answer: 1, explain: "Sin reducción de voltaje, mantener la densidad de potencia exige no encender todo el chip a la vez: de ahí el silicio oscuro." },
        { q: "¿Qué significa 'silicio oscuro'?", options: ["Circuitos apagados por avería", "Que no se puede alimentar toda la superficie del chip a la máxima frecuencia simultáneamente por el presupuesto térmico", "Que el chip tiene zonas sin usar por error de fabricación", "Que el reloj se apaga en reposo"], answer: 1, explain: "Es una restricción de potencia, no de área: obliga a elegir qué encender y motiva la heterogeneidad." },
        { q: "¿Cómo obtiene Meltdown información que la arquitectura no debería exponer?", options: ["Leyendo el disco directamente", "Mediante ejecución especulativa que accede a memoria protegida y deja el dato en la caché; el tiempo de acceso posterior revela el valor", "Descifrando la memoria", "Aprovechando un error del compilador"], answer: 1, explain: "El fallo de protección se detecta y el resultado se descarta, pero el estado de la caché ya cambió y es observable por temporización." },
        { q: "¿Por qué la mitigación de Spectre y Meltdown tiene coste de rendimiento?", options: ["Porque consume memoria", "Porque aislar tablas de páginas, vaciar predictores y serializar operaciones elimina parte del solapamiento especulativo del que depende el rendimiento", "Porque requiere más disco", "Porque desactiva la memoria virtual"], answer: 1, explain: "La especulación y la predicción son precisamente las fuentes del rendimiento moderno; protegerse de sus fugas cuesta ciclos." },
        { q: "¿Cuál es el argumento central sobre los canales laterales microarquitectónicos?", options: ["Son evitables con buen software", "Cualquier optimización invisible a nivel arquitectónico puede crear una dependencia observable entre datos secretos y tiempo de ejecución", "Solo afectan a procesadores antiguos", "Son un problema exclusivo de la nube"], answer: 1, explain: "El canal es el propio estado microarquitectónico (caché, predictor, buffers), que comparte recursos entre contextos." },
        { q: "¿Por qué la heterogeneidad de núcleos tiene sentido tras el fin del escalado de frecuencia?", options: ["Porque los núcleos pequeños son más baratos", "Porque el objetivo pasa a ser el rendimiento por vatio: núcleos grandes para latencia y pequeños para eficiencia", "Porque simplifica el sistema operativo", "Porque permite más frecuencia"], answer: 1, explain: "Cuando la potencia es el recurso escaso, la métrica de diseño deja de ser el rendimiento bruto y pasa a ser el rendimiento por vatio consumido." }
      ]
    },
    {
      id: "arq-m9",
      title: "Máquinas de estados, microprogramación y diseño de un procesador CISC",
      level: "intermedio",
      hours: 5,
      objectives: [
        "Modelar una unidad de control como máquina de estados finitos y elegir su forma de direccionamiento.",
        "Leer y construir una carta ASM que describa una secuencia de control.",
        "Comparar control cableado y microprogramado, y calcular el tamaño de un microprograma.",
        "Describir el ciclo de instrucción de un procesador CISC de 8 bits y el papel de las interrupciones."
      ],
      lesson: `
<h4>El problema: quién manda en el camino de datos</h4>
<p>Un procesador tiene dos mitades. El <strong>camino de datos</strong> contiene los recursos que hacen el trabajo: registros, ALU, memorias, buses. La <strong>unidad de control</strong> decide, ciclo a ciclo, qué señales se activan para que esos recursos hagan lo correcto. Diseñar el control es diseñar la secuencia: en qué orden se leen operandos, se opera, se escribe el resultado y se actualiza el contador de programa.</p>
<p>La unidad de control es, en esencia, una <strong>máquina de estados finitos</strong> (FSM). Sus entradas son el código de operación, las banderas y las señales de interrupción; sus salidas son las señales de control; su estado es «en qué punto de la instrucción estoy».</p>

<h4>Moore, Mealy y la forma del estado</h4>
<ul>
  <li><strong>Moore</strong>: la salida depende solo del estado. Es más fácil de razonar y de temporizar, pero reacciona un ciclo más tarde.</li>
  <li><strong>Mealy</strong>: la salida depende del estado y de la entrada actual. Responde antes, a costa de caminos combinacionales más largos.</li>
</ul>
<p>Un estado se codifica con <code>n</code> bits, lo que permite hasta <code>2^n</code> estados. El programa oficial distingue tres formas de direccionar el estado:</p>
<table>
  <tr><th>Direccionamiento</th><th>Cómo se calcula el próximo estado</th><th>Ventaja</th><th>Coste</th></tr>
  <tr><td>Por trayectoria</td><td>Un contador avanza por la secuencia prevista</td><td>Simple y rápido para secuencias fijas</td><td>Poco flexible ante saltos</td></tr>
  <tr><td>Entrada-estado</td><td>La dirección es la concatenación de estado y entradas, y se consulta una memoria</td><td>Muy flexible: cualquier transición es una entrada de tabla</td><td>Memoria grande: <code>2^(n+e)</code> palabras</td></tr>
  <tr><td>Implícito</td><td>Un contador más lógica combinacional que lo carga o lo incrementa</td><td>Compromiso entre ambos</td><td>Lógica de salto más compleja</td></tr>
</table>
<p>Ejemplo de tamaño. Con 5 bits de estado y 8 bits de entrada, el direccionamiento entrada-estado exige <code>2^(5+8) = 8192</code> palabras de memoria de control. Por eso se usa solo cuando la flexibilidad lo justifica; en la práctica se combina con direccionamiento implícito.</p>

<h4>Cartas ASM</h4>
<p>Una carta ASM (Algorithmic State Machine) describe el control con tres bloques: <strong>estado</strong> (rectángulo, acciones incondicionales), <strong>decisión</strong> (rombo, una condición) y <strong>salida condicional</strong> (óvalo, acción que ocurre si se cumple la condición). El conjunto de bloques entre dos estados se ejecuta en un ciclo. Las cartas ASM son el puente entre el diagrama de estados y el circuito: cada bloque es una fila del microprograma o una rama de la lógica de próximo estado.</p>
<p>Ejemplo clásico: multiplicar por sumas sucesivas. El estado inicial carga el multiplicando y pone el acumulador en cero; un bucle comprueba el bit menos significativo del multiplicador, suma si procede, desplaza y decrementa el contador; cuando el contador llega a cero, termina. La carta deja explícito que el bucle tiene tres estados y una decisión.</p>

<h4>Control cableado y microprogramado</h4>
<p>Hay dos formas de construir la unidad de control:</p>
<ul>
  <li><strong>Cableado</strong> (<em>hardwired</em>): lógica combinacional y secuencial que genera las señales. Es rápido, pero cambiar la secuencia exige rediseñar el circuito.</li>
  <li><strong>Microprogramado</strong>: cada instrucción se descompone en <strong>microoperaciones</strong>, y cada palabra de la memoria de control indica qué señales activar. Cambiar el repertorio equivale a reescribir el microprograma.</li>
</ul>
<p>La microinstrucción puede codificarse de dos maneras:</p>
<table>
  <tr><th></th><th>Horizontal</th><th>Vertical</th></tr>
  <tr><td>Codificación</td><td>Un bit por señal de control</td><td>Campos codificados con decodificador</td></tr>
  <tr><td>Ancho</td><td>Igual al número de señales (muy ancho)</td><td><code>⌈log2(n.º de microoperaciones)⌉</code> por campo</td></tr>
  <tr><td>Ventaja</td><td>Máximo paralelismo, sin decodificar</td><td>Microprograma compacto</td></tr>
  <tr><td>Coste</td><td>Memoria grande</td><td>Decodificación añade retardo</td></tr>
</table>
<div class="callout"><div class="ct">De dónde sale el tamaño</div><p>Con 40 señales de control independientes, la microinstrucción horizontal mide 40 bits. En vertical, si se agrupan en campos, cada campo necesita <code>⌈log2(k)⌉</code> bits para <code>k</code> microoperaciones posibles. Un microprograma de 256 microinstrucciones ocupa <code>256 × 40 bits = 10 240 bits = 1280 bytes</code> en horizontal; en vertical, bastante menos, a cambio del decodificador. La elección es un compromiso entre memoria y velocidad, no una verdad absoluta.</p></div>
<p>Es habitual la solución mixta: campos verticales para grupos de señales que nunca se activan a la vez y bits horizontales para las que sí.</p>

<h4>Componentes básicos de un procesador</h4>
<ul>
  <li><strong>Unidad de control</strong>: genera las señales a partir del estado y del código de operación.</li>
  <li><strong>Unidad aritmético-lógica (ALU)</strong>: suma, resta, operaciones lógicas y desplazamientos.</li>
  <li><strong>Registros internos</strong>: acumulador, registros de trabajo, registro de instrucción.</li>
  <li><strong>Contador de programa (PC)</strong>: dirección de la siguiente instrucción.</li>
  <li><strong>Registro de estado o banderas</strong>: cero, acarreo, signo, desbordamiento. El control las consulta para decidir saltos.</li>
  <li><strong>Control de interrupciones</strong>: detecta peticiones, guarda el contexto y salta a la rutina de servicio.</li>
</ul>

<h4>El ciclo de instrucción y un CISC de 8 bits</h4>
<p>Toda instrucción pasa por las mismas fases: <strong>búsqueda</strong> (leer la instrucción apuntada por el PC), <strong>decodificación</strong> (interpretar el código de operación y los modos de direccionamiento), <strong>ejecución</strong> (operar, posiblemente en varios ciclos) y <strong>escritura</strong> (guardar el resultado y actualizar banderas y PC).</p>
<p>Cada fase se descompone en microoperaciones. Si cada microoperación ocupa un ciclo, una instrucción con 5 microoperaciones tarda 5 ciclos: es la base del cálculo de CPI del módulo 1.</p>
<p>Un procesador CISC de 8 bits como el 6811 tiene acumuladores, varios modos de direccionamiento (inmediato, directo, indexado, extendido, inherente) y un repertorio amplio de instrucciones. Esa variedad se implementa con microcódigo porque construirla con lógica cableada sería enorme y rígida. El precio es que las instrucciones complejas tardan muchos ciclos: la misma razón por la que los procesadores modernos, al encontrarse con instrucciones CISC, las descomponen en microoperaciones parecidas a RISC.</p>

<h4>Interrupciones</h4>
<p>Una interrupción suspende el programa, guarda el contexto (PC, registro de estado y, si hace falta, registros) y ejecuta una rutina de servicio. Al terminar, restaura el contexto y continúa. La prioridad y el enmascaramiento deciden qué interrupciones se atienden y cuáles se postergan. En el examen suele preguntarse por el orden: <strong>terminar la instrucción en curso</strong>, guardar el contexto y saltar; no se abandona una instrucción a medias.</p>

<h4>Qué se evalúa</h4>
<ul>
  <li>Dibujar la FSM de una secuencia de control y calcular cuántos estados necesita.</li>
  <li>Calcular el tamaño de la memoria de control en horizontal y en vertical.</li>
  <li>Explicar el ciclo de instrucción y contar ciclos de una instrucción dada.</li>
  <li>Justificar por qué un CISC usa microcódigo y un RISC suele usar control cableado.</li>
</ul>
      `,
      keyPoints: [
        "La unidad de control es una FSM: estado = punto de la instrucción; entradas = opcode, banderas, interrupciones.",
        "Moore depende solo del estado; Mealy depende de estado y entrada.",
        "Direccionamiento por trayectoria, entrada-estado e implícito: flexibilidad frente a tamaño.",
        "Horizontal: un bit por señal; vertical: campos codificados con decodificador.",
        "CISC implementa su repertorio con microcódigo, a costa de más ciclos por instrucción."
      ],
      traps: [
        "Confundir microoperación (una acción de un ciclo) con instrucción (varias microoperaciones).",
        "Creer que el control microprogramado es más rápido: es más flexible, no más rápido.",
        "Pensar que una interrupción abandona la instrucción en curso: primero se termina."
      ],
      resources: [
        { type: "libro", title: "Computer System Architecture", author: "M. Morris Mano", note: "Referencia clásica de la bibliografía oficial: control, microprogramación y diseño de procesadores.", url: "" },
        { type: "libro", title: "Computer Engineering: Hardware Design", author: "M. Morris Mano", note: "Diseño de máquinas de estados, secuenciadores y unidades de control.", url: "" },
        { type: "libro", title: "Microprogrammed State Machine Design", author: "Michel A. Lynch", note: "Microprogramación y máquinas de estados aplicadas al diseño.", url: "" },
        { type: "libro", title: "Computer Organization and Design", author: "Patterson y Hennessy", note: "Capítulo de la unidad de control, con la comparación cableado/microprogramado.", url: "" }
      ],
      quiz: [
        { q: "Una máquina de estados con 6 bits de estado puede representar hasta:", options: ["6 estados", "12 estados", "36 estados", "64 estados"], answer: 3, explain: "n bits permiten 2^n estados; 2^6 = 64." },
        { q: "En el direccionamiento entrada-estado, la dirección del próximo estado se forma con:", options: ["Solo el estado actual", "El estado actual y las entradas", "Solo las entradas", "El contador de programa"], answer: 1, explain: "Se concatenan estado y entradas y se consulta una memoria de control." },
        { q: "Con 40 señales de control, una microinstrucción horizontal necesita:", options: ["6 bits", "20 bits", "40 bits", "80 bits"], answer: 2, explain: "En horizontal hay un bit por señal, sin codificar." },
        { q: "Una microinstrucción vertical se caracteriza por:", options: ["Ser más ancha que la horizontal", "Codificar las señales en campos con decodificador", "No necesitar memoria", "Eliminar las banderas"], answer: 1, explain: "Los campos codificados reducen el ancho a costa de añadir decodificación." },
        { q: "Al atender una interrupción, lo primero es:", options: ["Abandonar la instrucción en curso", "Terminar la instrucción en curso y guardar el contexto", "Limpiar la memoria", "Reiniciar el PC"], answer: 1, explain: "Se completa la instrucción actual para no dejar el estado inconsistente y después se guarda el contexto." },
        { q: "Una instrucción se descompone en 6 microoperaciones y cada una ocupa un ciclo. ¿Cuántos ciclos tarda?", options: ["1", "3", "6", "12"], answer: 2, explain: "El tiempo en ciclos es el número de microoperaciones cuando cada una consume un ciclo." }
      ]
    },
    {
      id: "arq-m10",
      title: "RISC, pipeline clásico y organización paralela",
      level: "intermedio",
      hours: 5,
      objectives: [
        "Contrastar la filosofía RISC y la CISC y explicar por qué el pipeline favorece a RISC.",
        "Describir el pipeline de 5 etapas y calcular su speedup con y sin riesgos.",
        "Identificar riesgos estructurales, de datos y de control, y sus soluciones.",
        "Clasificar arquitecturas paralelas con la taxonomía de Flynn y comparar redes de interconexión."
      ],
      lesson: `
<h4>RISC frente a CISC</h4>
<p>La discusión clásica del área es una elección de diseño. <strong>CISC</strong> apuesta por instrucciones potentes y pocas: una instrucción puede hacer varias operaciones y acceder a memoria, y el repertorio se implementa con microcódigo. <strong>RISC</strong> apuesta por instrucciones simples, de longitud fija y una sola operación, con arquitectura <em>load/store</em>: solo las instrucciones de carga y almacenamiento tocan la memoria, y el resto opera entre registros.</p>
<table>
  <tr><th></th><th>CISC</th><th>RISC</th></tr>
  <tr><td>Instrucciones</td><td>Complejas, longitud variable</td><td>Simples, longitud fija</td></tr>
  <tr><td>Memoria</td><td>Muchas instrucciones la acceden</td><td>Solo load/store</td></tr>
  <tr><td>Control</td><td>Microprogramado</td><td>Cableado</td></tr>
  <tr><td>Registros</td><td>Pocos</td><td>Muchos</td></tr>
  <tr><td>Ventaja</td><td>Densidad de código</td><td>Pipeline sencillo y eficiente</td></tr>
</table>
<p>La razón profunda: un pipeline funciona bien cuando todas las instrucciones tienen las mismas etapas y la misma duración. Las instrucciones complejas de un CISC rompen esa regularidad. Los procesadores modernos son híbridos: aceptan el repertorio CISC para compatibilidad, pero lo traducen a microoperaciones simples, que es exactamente lo que proponía RISC.</p>

<h4>El pipeline de 5 etapas</h4>
<pre><code>IF  Instruction Fetch
ID  Instruction Decode / Register Read
EX  Execute / Address calculation
MEM Memory access
WB  Write Back</code></pre>
<p>Sin pipeline, una instrucción tarda <code>k</code> etapas de duración <code>t</code>: <code>T = k·t</code>. Con pipeline ideal, una instrucción nueva entra en cada ciclo y el throughput es <code>1/t</code> por instrucción. Para <code>n</code> instrucciones:</p>
<pre><code>T_pipeline = (k + n − 1) · t
Speedup    = n·k·t / ((k + n − 1)·t) = n·k / (k + n − 1)</code></pre>
<div class="callout"><div class="ct">De dónde sale el límite k</div><p>El término <code>k − 1</code> es el coste de llenado y vaciado del pipeline: la primera instrucción tarda <code>k</code> ciclos en salir y la última entra cuando ya no hay más. Cuando <code>n</code> crece, ese coste se diluye y el speedup tiende a <code>k</code>, el número de etapas. Con <code>k = 5</code> y <code>n = 1000</code>: <code>5000/1004 ≈ 4,98</code>. El límite no es la tecnología: es la estructura.</p></div>
<p>El pipeline no reduce la latencia de una instrucción (sigue tardando <code>k·t</code>); aumenta el <strong>throughput</strong>. Esa distinción es una pregunta clásica de examen.</p>

<h4>Riesgos y cómo se resuelven</h4>
<ul>
  <li><strong>Estructurales</strong>: dos etapas necesitan el mismo recurso (por ejemplo, una sola memoria para instrucciones y datos). Se resuelven duplicando recursos (cachés separadas) o con paradas.</li>
  <li><strong>De datos</strong>: una instrucción necesita un resultado que aún no se ha escrito. El caso típico es <code>RAW</code> (leer después de escribir). Se resuelven con <strong>forwarding</strong> (adelantar el resultado desde la salida de la ALU) o con paradas.</li>
  <li><strong>De control</strong>: no se sabe qué instrucción sigue hasta resolver un salto. Se resuelven con predicción, con ejecución especulativa o con <em>delay slots</em>.</li>
</ul>
<p>El caso canónico de datos es la <strong>carga seguida de uso</strong>: el dato no está disponible hasta después de MEM, así que el forwarding no basta y hace falta una parada de un ciclo. El caso de control: si el salto se resuelve en ID con hardware adicional, la penalización es de un ciclo; si se resuelve en EX, de dos. Esas penalizaciones se suman al CPI.</p>
<p>Ejemplo de cálculo. Un programa con 20 % de cargas que provocan una parada cada una y 15 % de saltos con penalización de 2 ciclos:</p>
<pre><code>CPI = 1 + 0,20×1 + 0,15×2 = 1,50</code></pre>
<p>El speedup frente a la versión sin pipeline (CPI = 5) es <code>5/1,5 ≈ 3,33</code>, no 5. Los riesgos se comen un tercio del beneficio teórico, y por eso la predicción de saltos es tan importante en los procesadores reales.</p>

<h4>Taxonomía de Flynn</h4>
<table>
  <tr><th>Categoría</th><th>Flujo de instrucciones / datos</th><th>Ejemplo</th></tr>
  <tr><td>SISD</td><td>Una instrucción, un dato</td><td>Procesador mononúcleo clásico</td></tr>
  <tr><td>SIMD</td><td>Una instrucción, muchos datos</td><td>Procesadores vectoriales, extensiones multimedia, GPU</td></tr>
  <tr><td>MISD</td><td>Muchas instrucciones, un dato</td><td>Poco frecuente; se cita en tolerancia a fallos</td></tr>
  <tr><td>MIMD</td><td>Muchas instrucciones, muchos datos</td><td>Multicore, clústeres, sistemas distribuidos</td></tr>
</table>
<p>SIMD explota el paralelismo de datos: la misma operación sobre un vector. MIMD explota el paralelismo de tareas: cada procesador ejecuta su propio flujo. La GPU actual es un caso especial de SIMD con miles de hilos agrupados (<em>SIMT</em>): un mismo programa sobre muchos datos, con divergencia gestionada por grupos.</p>

<h4>Redes de interconexión</h4>
<p>Con muchos procesadores, la red que los une decide el coste de comunicar:</p>
<table>
  <tr><th>Red</th><th>N.º de conmutadores</th><th>Propiedad</th></tr>
  <tr><td>Bus único</td><td>1</td><td>Barato; la contención limita el escalado</td></tr>
  <tr><td>Matriz de barras (crossbar)</td><td><code>n²</code></td><td>No bloqueante; coste cuadrático</td></tr>
  <tr><td>Multietapa (omega)</td><td><code>(n/2)·log2(n)</code></td><td>Coste bajo; puede bloquear</td></tr>
</table>
<p>Ejemplo con <code>n = 64</code> procesadores: la crossbar necesita <code>64² = 4096</code> conmutadores; una red omega necesita <code>(64/2) × log2(64) = 32 × 6 = 192</code>. Veintiuna veces menos, a cambio de aceptar bloqueos internos. Ésa es la tensión central del diseño de redes de interconexión.</p>

<h4>Qué se evalúa</h4>
<ul>
  <li>Comparar RISC y CISC y relacionarlo con la facilidad de pipeline.</li>
  <li>Calcular el speedup del pipeline con la fórmula y con riesgos.</li>
  <li>Identificar el tipo de riesgo y la solución adecuada.</li>
  <li>Clasificar una máquina en la taxonomía de Flynn y calcular el coste de una red.</li>
</ul>
      `,
      keyPoints: [
        "RISC favorece el pipeline por instrucciones simples, fijas y load/store.",
        "Speedup del pipeline: n·k/(k+n−1); tiende a k etapas.",
        "El pipeline mejora el throughput, no la latencia de una instrucción.",
        "RAW se resuelve con forwarding o paradas; el salto, con predicción.",
        "Flynn: SIMD paraleliza datos; MIMD, tareas. Crossbar n² frente a omega (n/2)log2 n."
      ],
      traps: [
        "Decir que el pipeline reduce la latencia de una instrucción: reduce el tiempo por instrucción en régimen estable.",
        "Olvidar sumar las paradas al CPI al calcular el speedup real.",
        "Confundir paralelismo de datos (SIMD) con paralelismo de tareas (MIMD)."
      ],
      resources: [
        { type: "libro", title: "Computer Organization and Design", author: "Patterson y Hennessy", note: "El pipeline de 5 etapas, riesgos y soluciones con ejemplos numéricos.", url: "" },
        { type: "libro", title: "Computer Architecture: A Quantitative Approach", author: "Hennessy y Patterson", note: "Apéndices de pipeline y taxonomía de arquitecturas paralelas.", url: "" },
        { type: "libro", title: "Computer System Architecture", author: "M. Morris Mano", note: "Bibliografía oficial del curso: organización y arquitecturas paralelas.", url: "" },
        { type: "video", title: "Computer Architecture (clases)", author: "Onur Mutlu, ETH Zürich", note: "Sesiones de pipeline, riesgos y predicción con diagramas.", url: "https://www.youtube.com/playlist?list=PL5Q2soXY2Zi9OhoVQBXYFIZywZXCPl4M_" }
      ],
      quiz: [
        { q: "¿Qué caracteriza a una arquitectura load/store?", options: ["Que todas las instrucciones acceden a memoria", "Que solo las instrucciones de carga y almacenamiento acceden a memoria", "Que no tiene registros", "Que usa microcódigo"], answer: 1, explain: "El resto de operaciones trabaja entre registros, lo que simplifica las etapas del pipeline." },
        { q: "Con k = 5 etapas y n = 1000 instrucciones, el speedup ideal del pipeline es aproximadamente:", options: ["5,00", "4,98", "3,33", "1,00"], answer: 1, explain: "n·k/(k+n−1) = 5000/1004 ≈ 4,98; el coste de llenado explica la pequeña diferencia." },
        { q: "El riesgo de datos RAW se resuelve típicamente con:", options: ["Duplicar la memoria", "Forwarding o paradas", "Predicción de saltos", "Más etapas"], answer: 1, explain: "El resultado se adelanta desde la ALU; si no está disponible (carga seguida de uso), se introduce una parada." },
        { q: "En la taxonomía de Flynn, una GPU con miles de hilos ejecutando la misma operación sobre datos distintos es:", options: ["SISD", "SIMD", "MISD", "MIMD"], answer: 1, explain: "Una instrucción sobre muchos datos: el caso SIMD, con gestión de divergencia en grupos." },
        { q: "Con 64 procesadores, ¿cuántos conmutadores necesita una red omega?", options: ["64", "192", "4096", "128"], answer: 1, explain: "(n/2)·log2(n) = 32 × 6 = 192, frente a los 4096 de una crossbar." }
      ]
    }
  ],
  books: [
    { type: "libro", title: "Computer Architecture: A Quantitative Approach", author: "Hennessy & Patterson", note: "El texto central del área. Capítulos 1-3 y 5 más los apéndices de memoria y coherencia.", url: "" },
    { type: "libro", title: "Computer Organization and Design", author: "Patterson & Hennessy", note: "Punto de entrada si el Quantitative Approach te resulta cuesta arriba al principio.", url: "" },
    { type: "libro", title: "Modern Processor Design", author: "Shen & Lipasti", note: "Para profundizar en superescalar y fuera de orden con detalle de implementación.", url: "" },
    { type: "libro", title: "A Primer on Memory Consistency and Cache Coherence", author: "Sorin, Hill & Wood", note: "Monografía breve y gratuita, la mejor relación claridad/extensión en coherencia.", url: "" },
    { type: "libro", title: "Operating Systems: Three Easy Pieces", author: "Arpaci-Dusseau", note: "Gratuito. Para memoria virtual, reemplazo de páginas y entrada/salida con un enfoque muy claro.", url: "https://pages.cs.wisc.edu/~remzi/OSTEP/" },
    { type: "libro", title: "Computer Systems: A Programmer's Perspective", author: "Bryant & O'Hallaron", note: "Conecta la arquitectura con lo que el programador observa: memoria virtual, enlazado y rendimiento.", url: "" },
    { type: "libro", title: "The Art of Multiprocessor Programming", author: "Herlihy & Shavit", note: "El texto de referencia de sincronización y estructuras concurrentes sin bloqueo.", url: "" },
    { type: "libro", title: "Systems Performance", author: "Brendan Gregg", note: "Cómo medir latencia, ancho de banda y contención en sistemas reales sin engañarse.", url: "" },
    { type: "libro", title: "Programming Massively Parallel Processors", author: "Kirk & Hwu", note: "Modelo de ejecución de GPU y jerarquía de memoria explícita.", url: "" }
  ],
  videos: [
    { type: "video", title: "Computer Architecture (curso completo)", author: "Onur Mutlu, ETH Zürich", note: "Cobertura profunda de cachés, predicción, OoO y memoria. Ver en orden.", url: "https://www.youtube.com/playlist?list=PL5Q2soXY2Zi9OhoVQBXYFIZywZXCPl4M_" },
    { type: "video", title: "Digital Design & Computer Architecture", author: "Onur Mutlu, ETH Zürich", note: "Versión más introductoria, útil si partes de cero en hardware.", url: "" }
  ],
  courses: [
    { type: "curso", title: "Computer Architecture", author: "Coursera / Princeton (Wentzlaff)", note: "Curso con ejercicios corregidos; buena práctica de cálculo de CPI y cachés.", url: "" }
  ]
});
