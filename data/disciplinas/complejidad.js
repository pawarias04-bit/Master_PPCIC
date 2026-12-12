/* ============================================================
   Disciplina 3 — Análisis de complejidad computacional
   ============================================================ */
window.CURRICULUM = window.CURRICULUM || { meta: {}, disciplines: [] };
window.CURRICULUM.disciplines.push({
  id: "complejidad",
  name: "Análisis de complejidad computacional",
  short: "Complejidad",
  icon: "📐",
  color: "#ffb347",
  blurb: "El lenguaje para hablar de eficiencia y de límites: notación asintótica, recurrencias, técnicas de diseño de algoritmos y la frontera entre lo tratable y lo intratable.",
  why: "Es el área con mayor peso formal y la más fácil de evaluar con precisión: los ejercicios tienen solución verificable. Dominar el cálculo de recurrencias y las reducciones entre problemas es lo que más puntos asegura por hora invertida.",
  guide: "El orden importa: primero notación y análisis (todo lo demás se expresa en ese lenguaje), después recurrencias, luego las tres familias de técnicas, y solo al final complejidad estructural. No saltes a P vs NP sin saber reducir.",
  route: [
    { title: "Análisis asintótico", detail: "Definiciones formales de O, Ω y Θ y análisis de bucles. Es el idioma de toda la disciplina." },
    { title: "Recurrencias y divide y vencerás", detail: "Método maestro, árbol de recurrencia y análisis de algoritmos de ordenación." },
    { title: "Técnicas de diseño", detail: "Voraces, programación dinámica y algoritmos sobre grafos, con sus criterios de aplicabilidad." },
    { title: "Complejidad estructural", detail: "Clases P y NP, reducciones, NP-completitud y qué hacer cuando el problema es intratable." },
    { title: "Estructuras de datos avanzadas", detail: "Montículos, union-find, árboles B y dispersión: elegir por patrón de operaciones y coste amortizado." },
    { title: "Flujos y emparejamientos", detail: "Red residual, corte mínimo y máximo, y reducción de problemas reales a red." },
    { title: "Aleatorizados y aproximación", detail: "Las Vegas frente a Monte Carlo, y qué garantía se puede prometer cuando el óptimo es inalcanzable." },
    { title: "Complejidad avanzada", detail: "Espacio, circuitos, paralelismo y complejidad parametrizada: los cuatro ejes de la dificultad." }
  ],
  modules: [
    {
      id: "cx-m1",
      title: "Modelos de cómputo, notación asintótica y análisis de algoritmos",
      level: "base",
      hours: 4,
      objectives: [
        "Manejar con precisión las definiciones de O, Ω, o y Θ.",
        "Analizar la complejidad de bucles anidados y de coste amortizado.",
        "Explicar por qué la medida asintótica ignora constantes y qué se pierde con ello."
      ],
      lesson: `
<h4>Modelos de cómputo</h4>
<p>Toda afirmación de complejidad es relativa a un modelo. El más usado en análisis es la <strong>máquina de acceso aleatorio</strong> (RAM), donde cada operación elemental cuesta una unidad y el acceso a cualquier posición de memoria es constante. Sobre este modelo se construye el análisis habitual.</p>
<p>La <strong>máquina de Turing</strong> es el modelo de referencia teórico: cinta infinita, cabezal y función de transición. Su relevancia para esta disciplina es que define el cómputo efectivo y sostiene la tesis de Church-Turing: lo que ninguna máquina de Turing puede resolver no lo resuelve ningún modelo razonable. La distinción entre máquina determinista y no determinista es la que da origen a P y NP en el último módulo.</p>

<h4>Las definiciones, sin ambigüedad</h4>
<p>Sea f(n) el tiempo de un algoritmo y g(n) una función de referencia.</p>
<ul>
  <li><strong>O (cota superior asintótica):</strong> f(n) = O(g(n)) si existen c &gt; 0 y n₀ tales que 0 ≤ f(n) ≤ c·g(n) para todo n ≥ n₀.</li>
  <li><strong>Ω (cota inferior):</strong> f(n) = Ω(g(n)) si existen c &gt; 0 y n₀ tales que f(n) ≥ c·g(n) para todo n ≥ n₀.</li>
  <li><strong>Θ (cota ajustada):</strong> f(n) = Θ(g(n)) si f(n) = O(g(n)) y f(n) = Ω(g(n)) a la vez.</li>
  <li><strong>o (estricta):</strong> f(n) = o(g(n)) si f(n)/g(n) → 0. Es la relación 'crece estrictamente más despacio'.</li>
</ul>
<p>Detalle que produce errores en el examen: <strong>O es una cota, no una igualdad</strong>. n = O(n²) es una afirmación verdadera aunque poco informativa. Decir "el algoritmo es Θ(n²)" es mucho más fuerte que "es O(n²)", y solo lo segundo se deduce de contar bucles sin analizar el mejor caso.</p>

<h4>Jerarquía de crecimiento</h4>
<pre><code>O(1) &lt; O(log n) &lt; O(sqrt n) &lt; O(n) &lt; O(n log n)
     &lt; O(n^2) &lt; O(n^3) &lt; O(2^n) &lt; O(n!)</code></pre>
<p>La frontera práctica está entre polinómico (n^k) y exponencial (2^n, n!). Para n = 100, n³ = 10⁶ operaciones (instantáneo) y 2^100 ≈ 10³⁰ (inviable con cualquier hardware). El crecimiento domina cualquier constante: un 2^n con un multiplicador de 10⁻⁹ sigue superando a un n³ con multiplicador 10³ a partir de un n pequeño.</p>
<blockquote><p>Sobre las constantes: el análisis asintótico las descarta porque no dependen del tamaño de entrada, y en la práctica son lo único que importa para n pequeño. Ejemplo clásico: la ordenación por inserción (Θ(n²)) supera a la ordenación rápida (Θ(n log n) promedio) en arreglos de menos de diez elementos, y por eso las bibliotecas reales la usan para subarreglos pequeños.</p></blockquote>

<h4>Analizar código</h4>
<ul>
  <li><strong>Bucles secuenciales:</strong> se suman. Dos bucles de n iteraciones → Θ(n).</li>
  <li><strong>Bucles anidados:</strong> se multiplican. n iteraciones con n internas → Θ(n²).</li>
  <li><strong>Bucle que divide el índice:</strong> logarítmico. <code>for (i=1; i&lt;n; i*=2)</code> → Θ(log n).</li>
  <li><strong>Anidamiento con el interno dependiente:</strong> hay que contar de verdad: sumar el trabajo de cada iteración externa.</li>
  <li><strong>Recursión:</strong> se expresa como recurrencia y se resuelve (módulo siguiente).</li>
</ul>

<h4>Coste amortizado</h4>
<p>El análisis amortizado reparte el coste de operaciones caras ocasionales entre muchas baratas. El ejemplo canónico es el arreglo dinámico: al insertar, si hay hueco cuesta O(1); cuando se llena se duplica la capacidad y se copian n elementos, lo que cuesta O(n). Como la duplicación ocurre cada 2^k inserciones, el coste total de n inserciones es O(n) y el <strong>coste amortizado por inserción es O(1)</strong>, aunque el peor caso de una inserción concreta sea O(n).</p>
<p>La distinción entre peor caso y amortizado se pregunta siempre. Otra pareja que se confunde: <strong>peor caso</strong> (la peor entrada posible) frente a <strong>caso promedio</strong> (esperanza sobre una distribución de entradas). Quicksort tiene Θ(n²) en el peor caso y Θ(n log n) en promedio; son afirmaciones sobre cosas distintas.</p>
`,
      keyPoints: [
        "O es cota superior, Ω inferior, Θ ajustada, o estricta.",
        "f(n)=O(g(n)) no implica Θ; Θ requiere las dos cotas.",
        "Bucles anidados: se multiplican; secuenciales: se suman; índice que se divide: logarítmico.",
        "Modelo RAM: operaciones elementales y accesos a memoria en tiempo constante.",
        "Coste amortizado: arreglo dinámico da O(1) amortizado por inserción.",
        "Peor caso y caso promedio son afirmaciones distintas; quicksort es Θ(n²) y Θ(n log n) respectivamente."
      ],
      traps: [
        "Escribir Θ cuando solo se ha demostrado O.",
        "Contar bucles anidados como suma en lugar de producto (o producto cuando el interno es dependiente y hay que sumar).",
        "Olvidar el logaritmo oculto en operaciones sobre estructuras (inserción en montículo, búsqueda en árbol balanceado).",
        "Confundir coste amortizado con caso promedio: el amortizado es determinista sobre una secuencia.",
        "Descartar constantes al comparar dos algoritmos que se usarán con n pequeño."
      ],
      resources: [
        { type: "libro", title: "Introduction to Algorithms (CLRS)", author: "Cormen, Leiserson, Rivest & Stein", note: "Capítulos 3 (crecimiento de funciones) y 17 (análisis amortizado). Los ejercicios del capítulo 3 son exactamente el nivel que se pregunta.", url: "" },
        { type: "libro", title: "Algorithms", author: "Sedgewick & Wayne", note: "Alternativa más práctica, con análisis empírico de rendimiento junto al teórico.", url: "" },
        { type: "video", title: "Introduction to Algorithms (6.006)", author: "MIT OpenCourseWare", note: "Las dos primeras clases cubren modelo RAM y notación asintótica con ejemplos muy claros.", url: "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/" },
        { type: "libro", title: "Mathematics for Computer Science", author: "Lehman, Leighton & Meyer", note: "Gratuito del MIT. Repasa las bases de demostración que se usan en todo el análisis asintótico.", url: "https://courses.csail.mit.edu/6.042/spring18/mcs.pdf" }
      ],
      quiz: [
        { q: "¿Cuál de estas afirmaciones es verdadera y más informativa?", options: ["2n² + 5n = O(n²)", "2n² + 5n = Θ(n²)", "2n² + 5n = Θ(n³)", "2n² + 5n = O(n)"], answer: 1, explain: "Θ(n²) da cota superior e inferior ajustada. O(n²) es verdadera pero más débil; las otras dos son falsas." },
        { q: "¿Cuál es la complejidad de un bucle con índice i = 1; i < n; i *= 3?", options: ["Θ(n)", "Θ(log₃ n)", "Θ(n log n)", "Θ(√n)"], answer: 1, explain: "El índice se multiplica, así que el número de iteraciones es el logaritmo en base 3 de n. La base no cambia la clase asintótica." },
        { q: "El peor caso de una inserción en un arreglo dinámico es O(n) y su coste amortizado es O(1). ¿Por qué no hay contradicción?", options: ["Porque el peor caso está mal calculado", "Porque el amortizado reparte el coste de las duplicaciones entre las n inserciones, que en total suman O(n)", "Porque la memoria es infinita", "Porque el caso promedio siempre es menor"], answer: 1, explain: "El coste total de n inserciones es O(n) porque las copias ocurren en progresión geométrica. Eso da O(1) por operación en promedio sobre la secuencia, sin contradecir el peor caso puntual." },
        { q: "¿Cuál es la diferencia entre análisis amortizado y caso promedio?", options: ["Ninguna: son sinónimos", "El amortizado es determinista sobre una secuencia de operaciones; el promedio es una esperanza sobre una distribución de entradas", "El promedio solo aplica a grafos", "El amortizado siempre es mayor"], answer: 1, explain: "El amortizado no asume ninguna distribución: es una garantía sobre el coste total de la secuencia." },
        { q: "Se dice que un algoritmo es O(n) y otro Θ(n log n). ¿Qué se puede concluir?", options: ["El primero siempre es más rápido en la práctica", "El primero tiene cota superior lineal; el segundo tiene cota ajustada n log n, y para n grande el segundo crece más", "Son equivalentes", "El segundo es incorrecto"], answer: 1, explain: "Hay que ser cuidadoso: O(n) no descarta Θ(n) ni descarta que su constante sea enorme. Asintóticamente el de Θ(n log n) crece más, pero el veredicto práctico depende del tamaño y las constantes." }
      ]
    },
    {
      id: "cx-m2",
      title: "Divide y vencerás, recurrencias y ordenación",
      level: "base",
      hours: 5,
      objectives: [
        "Resolver recurrencias por el método maestro, por árbol de recurrencia y por sustitución.",
        "Analizar algoritmos de ordenación y sus cotas inferiores.",
        "Explicar por qué la ordenación por comparación no puede bajar de Ω(n log n)."
      ],
      lesson: `
<h4>El patrón divide y vencerás</h4>
<p>Tres pasos: <strong>dividir</strong> el problema en subproblemas del mismo tipo, <strong>resolver</strong> cada uno recursivamente y <strong>combinar</strong> los resultados. Da lugar a recurrencias de la forma:</p>
<pre><code>T(n) = a·T(n/b) + f(n)

a = numero de subproblemas
n/b = tamano de cada subproblema
f(n) = coste de dividir y combinar</code></pre>

<h4>Método maestro</h4>
<p>Se compara f(n) con n^(log_b a):</p>
<pre><code>Caso 1: f(n) = O(n^(log_b a - e))      =>  T(n) = Θ(n^(log_b a))
Caso 2: f(n) = Θ(n^(log_b a))          =>  T(n) = Θ(n^(log_b a) · log n)
Caso 3: f(n) = Ω(n^(log_b a + e))      =>  T(n) = Θ(f(n))
        (y si ademas a·f(n/b) &lt;= c·f(n) con c &lt; 1)

Nota: entre los casos 1 y 2 (y entre 2 y 3) hay un HUECO que el metodo
maestro no cubre y hay que resolver con arbol o sustitucion.</code></pre>
<p>Ejemplos que hay que reconocer a simple vista:</p>
<ul>
  <li>Merge sort: T(n) = 2T(n/2) + Θ(n). log₂2 = 1, f(n) = Θ(n) → caso 2 → Θ(n log n).</li>
  <li>Búsqueda binaria: T(n) = T(n/2) + Θ(1). log₂1 = 0, f(n) = Θ(1) → caso 2 → Θ(log n).</li>
  <li>Recorrido de matriz cuadrada en 4 quadrantes: T(n) = 4T(n/2) + Θ(n). log₂4 = 2, n² domina → caso 1 → Θ(n²).</li>
  <li>Algoritmo de Strassen: T(n) = 7T(n/2) + Θ(n²). log₂7 ≈ 2.807 → caso 1 → Θ(n^2.807). Aquí está todo su mérito frente a n³.</li>
  <li>T(n) = 2T(n/2) + Θ(n log n): está en el hueco entre casos 2 y 3, se resuelve con árbol de recurrencia y da Θ(n log² n).</li>
</ul>

<h4>Árbol de recurrencia</h4>
<p>Se dibuja la recursión por niveles y se suma el coste de cada nivel. Con T(n) = 2T(n/2) + n hay niveles de coste n, n, n… y log₂ n niveles → Θ(n log n). Con T(n) = 3T(n/2) + n, cada nivel multiplica el trabajo por 3/2 y el coste crece hacia las hojas: el resultado lo fija el número de hojas, 3^(log₂ n) = n^(log₂ 3).</p>
<p>La regla heurística del árbol: <strong>si el trabajo crece hacia las hojas, dominan las hojas; si decrece, domina la raíz; si es constante por nivel, el resultado es coste por nivel × número de niveles</strong>.</p>

<h4>Alternativa: sustitución y cambio de variable</h4>
<p>Para recurrencias fuera del alcance del método maestro se prueba una solución con el método de sustitución (inducción). Ejemplo clásico: T(n) = 2T(√n) + log n. Con el cambio m = log n queda T(2^m) = 2T(2^(m/2)) + m, y renombrando S(m) = T(2^m) resulta S(m) = 2S(m/2) + m → Θ(m log m) → <strong>Θ(log n · log log n)</strong>.</p>

<h4>Ordenación y la cota inferior Ω(n log n)</h4>
<table>
  <tr><th>Algoritmo</th><th>Mejor</th><th>Promedio</th><th>Peor</th><th>Estable</th><th>In situ</th></tr>
  <tr><td>Inserción</td><td>Θ(n)</td><td>Θ(n²)</td><td>Θ(n²)</td><td>Sí</td><td>Sí</td></tr>
  <tr><td>Selección</td><td>Θ(n²)</td><td>Θ(n²)</td><td>Θ(n²)</td><td>No</td><td>Sí</td></tr>
  <tr><td>Merge sort</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>Sí</td><td>No</td></tr>
  <tr><td>Quicksort</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>Θ(n²)</td><td>No</td><td>Sí</td></tr>
  <tr><td>Montículo</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>No</td><td>Sí</td></tr>
  <tr><td>Cuentas / radix</td><td>Θ(n+k)</td><td>Θ(n+k)</td><td>Θ(n+k)</td><td>Sí</td><td>No</td></tr>
</table>
<p>La <strong>cota inferior</strong> Ω(n log n) se demuestra con un argumento de árbol de decisión: cualquier algoritmo basado en comparaciones se representa como un árbol binario cuyas hojas son las n! permutaciones posibles. Un árbol binario con n! hojas tiene altura al menos log₂(n!) = Θ(n log n). Por tanto ninguna ordenación por comparación puede ser mejor.</p>
<p>Esto explica por qué la ordenación por cuentas y radix escapan de la cota: <strong>no comparan</strong>, usan la estructura de las claves. No contradicen el teorema, lo esquivan. Y explica también que la cota es sobre el peor caso del árbol de decisión: en el mejor caso particular un algoritmo puede terminar antes (inserción sobre datos ya ordenados: Θ(n)).</p>
`,
      keyPoints: [
        "T(n) = aT(n/b) + f(n); se compara f(n) con n^(log_b a).",
        "Caso 2 deja Θ(n^(log_b a) · log n) cuando coinciden los órdenes.",
        "Existe un hueco entre casos que el método maestro no cubre.",
        "Árbol de recurrencia: si el trabajo crece hacia las hojas, dominan las hojas.",
        "Strassen: 7T(n/2) + Θ(n²) → Θ(n^2.807) frente a n³.",
        "Ω(n log n) se demuestra con árbol de decisión y n! hojas.",
        "Radix y cuentas no comparan, por eso escapan de la cota."
      ],
      traps: [
        "Aplicar el método maestro cuando hay un hueco entre casos (p. ej. f(n)=Θ(n log n) con n^(log_b a)=n).",
        "Confundir log_b a con a/b al calcular la exponencial crítica.",
        "Decir que radix rompe la cota Ω(n log n): no la rompe, no es una ordenación por comparación.",
        "Olvidar que 'estable' es una propiedad aparte del tiempo: merge sort es estable y quicksort no.",
        "Suponer Θ(n log n) para quicksort en el peor caso.",
        "Calcular la altura del árbol de decisión con log en base 10."
      ],
      resources: [
        { type: "libro", title: "Introduction to Algorithms (CLRS)", author: "Cormen et al.", note: "Capítulo 4 (recurrencias, método maestro) y capítulo 8 (cota inferior de la ordenación). Imprescindibles.", url: "" },
        { type: "video", title: "6.006 Lecture 3-5: sorting y recurrences", author: "MIT OpenCourseWare", note: "El profesor explica el árbol de decisión de la cota Ω(n log n) de forma muy visual.", url: "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/" },
        { type: "libro", title: "Algorithms (Dasgupta, Papadimitriou & Vazirani)", author: "Dasgupta et al.", note: "Gratuito y más conciso que CLRS. Los capítulos 2 y 3 cubren divide y vencerás con buenos ejercicios.", url: "" },
        { type: "practica", title: "Visualizaciones de ordenación", author: "Varios", note: "Implementa merge sort y quicksort y cuenta comparaciones para distintos n. Verás la diferencia entre n² y n log n crecer.", url: "" }
      ],
      quiz: [
        { q: "Resuelve T(n) = 2T(n/2) + Θ(n) con el método maestro.", options: ["Θ(n)", "Θ(n log n)", "Θ(n²)", "Θ(log n)"], answer: 1, explain: "log₂2 = 1 y f(n) = Θ(n) coincide con n¹: caso 2, resultado Θ(n log n)." },
        { q: "¿Por qué el algoritmo de Strassen mejora la multiplicación de matrices?", options: ["Porque usa menos memoria", "Porque reduce el número de multiplicaciones recursivas de 8 a 7, dando Θ(n^2.807)", "Porque aprovecha la GPU", "Porque usa enteros más pequeños"], answer: 1, explain: "T(n) = 7T(n/2) + Θ(n²) y log₂7 ≈ 2.807 &lt; 3. Esa es toda su ventaja asintótica." },
        { q: "¿Cuál es la cota inferior de cualquier algoritmo de ordenación basado en comparaciones?", options: ["Ω(n)", "Ω(n log n)", "Ω(n²)", "Θ(n)"], answer: 1, explain: "El árbol de decisión tiene n! hojas y altura al menos log₂(n!) = Θ(n log n)." },
        { q: "La ordenación por radix es Θ(n+k) y no viola la cota Ω(n log n) porque:", options: ["La cota no es válida para enteros", "No es una ordenación por comparaciones, así que el argumento del árbol de decisión no aplica", "Usa menos memoria", "k siempre es mayor que n log n"], answer: 1, explain: "La cota aplica solo a algoritmos que comparan claves. Radix explota la representación de la clave." },
        { q: "T(n) = 2T(n/2) + Θ(n log n). ¿Qué método aplicas y qué resultado da?", options: ["Método maestro, caso 2: Θ(n log n)", "No encaja en el método maestro; por árbol de recurrencia da Θ(n log² n)", "Método maestro, caso 1: Θ(n)", "Θ(n²)"], answer: 1, explain: "f(n) = n log n está en el hueco entre los casos 2 y 3. El árbol de recurrencia da n log n por nivel durante log n niveles." }
      ]
    },
    {
      id: "cx-m3",
      title: "Grafos, programación dinámica y algoritmos voraces",
      level: "intermedio",
      hours: 6,
      objectives: [
        "Elegir la técnica adecuada según la estructura del problema y sus subproblemas.",
        "Aplicar programación dinámica a problemas de optimización con subestructura óptima.",
        "Justificar cuándo un algoritmo voraz es correcto y cuándo no."
      ],
      lesson: `
<h4>Algoritmos sobre grafos</h4>
<p>El vocabulario mínimo y su coste:</p>
<ul>
  <li><strong>Recorridos:</strong> búsqueda en anchura (BFS) y en profundidad (DFS), ambos Θ(V+E) con listas de adyacencia. BFS halla caminos más cortos en grafos sin pesos.</li>
  <li><strong>Orden topológico:</strong> solo definido en grafos dirigidos acíclicos. Es el orden de dependencias y se obtiene con DFS o con el algoritmo de Kahn.</li>
  <li><strong>Componentes fuertemente conexas:</strong> Kosaraju o Tarjan, en Θ(V+E).</li>
  <li><strong>Árbol de expansión mínimo:</strong> Kruskal con union-find, O(E log E); Prim con montículo, O(E log V).</li>
  <li><strong>Caminos más cortos:</strong> Dijkstra sin pesos negativos, O(E log V) con montículo de Fibonacci amortizado; Bellman-Ford admite pesos negativos y detecta ciclos negativos, O(VE); Floyd-Warshall da todos los pares en Θ(V³).</li>
</ul>
<p>Cuándo falla cada uno es lo que se pregunta: <strong>Dijkstra no admite aristas negativas</strong> porque su criterio voraz supone que extender un camino nunca lo abarata. Bellman-Ford sí, a cambio de más coste. Y el orden topológico <strong>no existe si hay ciclos</strong>: si el examen te pide ordenarlo y hay un ciclo, la respuesta es que no existe, no que hay que buscar otro algoritmo.</p>

<h4>Programación dinámica: cuándo aplica</h4>
<p>Aplica cuando el problema tiene <strong>subestructura óptima</strong> (la solución óptima se compone de soluciones óptimas de subproblemas) y <strong>subproblemas superpuestos</strong> (los mismos subproblemas aparecen repetidamente). Sin lo segundo no es dinámica, es divide y vencerás.</p>
<p>Dos implementaciones del mismo razonamiento:</p>
<ul>
  <li><strong>Memorización (top-down):</strong> recursión con caché. Se escribe de forma natural desde la definición recursiva y solo calcula lo necesario.</li>
  <li><strong>Tabulación (bottom-up):</strong> se rellenan las tablas en orden de dependencia. Suele ser más rápida por ausencia de sobrecarga de llamadas y permite optimizar memoria.</li>
</ul>
<p>Ejemplos que hay que saber plantear y su recurrencia:</p>
<pre><code>Mochila 0/1:  V[i][w] = max( V[i-1][w], v_i + V[i-1][w-w_i] )      O(nW)
LCS:          L[i][j] = L[i-1][j-1] + 1                si a_i = b_j
                        max( L[i-1][j], L[i][j-1] )    si no     O(nm)
Edicion:      D[i][j] = min( D[i-1][j] + 1, D[i][j-1] + 1,
                             D[i-1][j-1] + (a_i != b_j) )         O(nm)
Cambio:       C[n] = min sobre monedas m de ( 1 + C[n - m] )       O(nk)</code></pre>
<p>Detalle importante de la mochila: la complejidad O(nW) es <strong>pseudopolinomial</strong>, no polinomial en el tamaño de la entrada, porque W se expresa con log W bits. Es la razón por la que la mochila 0/1 es NP-dura pese a tener este algoritmo.</p>

<h4>Voraces: la trampa de la intuición</h4>
<p>Un algoritmo voraz construye la solución tomando en cada paso la mejor opción local y <strong>nunca retrocede</strong>. Es correcto solo si el problema cumple la propiedad de <strong>elección voraz</strong> más subestructura óptima. Y esto hay que demostrarlo, no suponerlo. Dos ejemplos contrapuestos:</p>
<ul>
  <li><strong>Cambio de monedas con sistema canónico</strong> (1, 5, 10, 25): el voraz de tomar siempre la mayor es óptimo.</li>
  <li><strong>Cambio de monedas arbitrario</strong> (1, 3, 4) para 6: el voraz da 4+1+1 (tres monedas) y el óptimo es 3+3 (dos). El voraz falla.</li>
  <li><strong>Mochila fraccionaria</strong> (se permiten fracciones): el voraz por densidad de valor es óptimo.</li>
  <li><strong>Mochila 0/1:</strong> el mismo voraz falla y hace falta programación dinámica.</li>
  <li><strong>Intervalos, seleccionar el máximo de intervalos sin solapar:</strong> ordenar por finalización y tomar el que antes acaba es óptimo. Ordenar por duración o por inicio no lo es.</li>
</ul>
<p>Regla de oro: cuando un enunciado describe un problema de optimización combinatoria, la primera pregunta debe ser "¿los subproblemas se superponen?". Si sí, dinámica. Si no, y si puedes demostrar la elección voraz, voraz. Si no puedes demostrarlo, dinámica y a rezar por el tamaño.</p>
`,
      keyPoints: [
        "BFS da caminos más cortos sin pesos; DFS sirve para ciclos, orden topológico y componentes conexas.",
        "Dijkstra no admite pesos negativos; Bellman-Ford sí y detecta ciclos negativos.",
        "Orden topológico existe solo en grafos dirigidos acíclicos.",
        "Programación dinámica exige subestructura óptima y subproblemas superpuestos.",
        "La mochila 0/1 es pseudopolinomial: O(nW) con W en el valor, no en bits.",
        "Voraz correcto requiere demostrar la propiedad de elección voraz.",
        "El criterio de selección de intervalos correcto es por tiempo de finalización."
      ],
      traps: [
        "Aplicar Dijkstra con aristas negativas.",
        "Pedir un orden topológico en un grafo con ciclos: no existe.",
        "Confundir O(nW) de la mochila con complejidad polinomial.",
        "Usar voraz en la mochila 0/1 o en el cambio de monedas con sistema no canónico.",
        "Confundir memorización con tabulación (son implementaciones, no técnicas distintas).",
        "Optimizar la complejidad espacial de una dinámica antes de tener la recurrencia correcta."
      ],
      resources: [
        { type: "libro", title: "Introduction to Algorithms (CLRS)", author: "Cormen et al.", note: "Capítulos 15 (programación dinámica), 16 (voraces) y 22-25 (grafos y caminos más cortos).", url: "" },
        { type: "libro", title: "Algorithms", author: "Dasgupta, Papadimitriou & Vazirani", note: "El capítulo 6 sobre programación dinámica es el mejor texto corto que existe sobre el tema.", url: "" },
        { type: "libro", title: "Algorithm Design", author: "Kleinberg & Tardos", note: "Excelente en el criterio de elección de técnica y en las demostraciones de optimalidad voraz.", url: "" },
        { type: "video", title: "6.046 Design and Analysis of Algorithms", author: "MIT OpenCourseWare", note: "Clases dedicadas a dinámica, voraces y flujos. Nivel de posgrado.", url: "https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/" }
      ],
      quiz: [
        { q: "¿Por qué Dijkstra falla con aristas de peso negativo?", options: ["Porque el montículo no admite negativos", "Porque su garantía se basa en que extender un camino nunca reduce su coste, y con pesos negativos eso deja de ser cierto", "Porque necesita grafos acíclicos", "Porque no detecta componentes conexas"], answer: 1, explain: "Al confirmar un nodo como definitivo, Dijkstra asume que ningún camino futuro será más barato. Con pesos negativos un camino más largo puede abaratar el total." },
        { q: "Un problema de optimización tiene subproblemas que se repiten y subestructura óptima. ¿Qué técnica corresponde?", options: ["Voraz", "Divide y vencerás", "Programación dinámica", "Búsqueda exhaustiva"], answer: 2, explain: "Subproblemas superpuestos es precisamente lo que distingue programación dinámica de divide y vencerás." },
        { q: "En el sistema de monedas {1, 3, 4}, el objetivo es formar 6 con el mínimo número de monedas. ¿Qué da el voraz y qué es óptimo?", options: ["Voraz 3+3 = 2 monedas, óptimo igual", "Voraz 4+1+1 = 3 monedas; óptimo 3+3 = 2 monedas", "Voraz 4+1+1 y también es óptimo", "Ninguno funciona"], answer: 1, explain: "El sistema no es canónico: tomar la mayor primero es un error. Es el contraejemplo clásico de que el voraz necesita demostración." },
        { q: "Para seleccionar el máximo número de intervalos que no se solapan, ¿qué criterio voraz es correcto?", options: ["Elegir siempre el de menor duración", "Elegir siempre el que empieza antes", "Elegir siempre el que termina antes", "Elegir el de mayor solapamiento"], answer: 2, explain: "Ordenar por finalización y tomar el primero compatible deja el máximo hueco restante. Es el único de los tres criterios que es óptimo." },
        { q: "La mochila 0/1 tiene un algoritmo O(nW) y sin embargo el problema es NP-duro. ¿Cómo se explica?", options: ["La complejidad está mal calculada", "Es pseudopolinomial: W requiere log W bits, así que O(nW) es exponencial en el tamaño de la entrada", "Porque no considera todos los casos", "Porque usa memoria exponencial"], answer: 1, explain: "La entrada se mide en bits. Con W expresado en binario, el tamaño de la entrada es n·log W y el tiempo n·W es exponencial en esa medida." }
      ]
    },
    {
      id: "cx-m4",
      title: "Complejidad estructural: P, NP, reducciones y NP-completitud",
      level: "avanzado",
      hours: 6,
      objectives: [
        "Definir con precisión las clases P, NP, co-NP y EXP.",
        "Construir y usar reducciones polinómicas para demostrar dureza.",
        "Explicar por qué NP-completo no significa 'imposible' y qué estrategias quedan."
      ],
      lesson: `
<h4>Las definiciones, con precisión</h4>
<ul>
  <li><strong>P:</strong> problemas <em>de decisión</em> resolubles por una máquina de Turing determinista en tiempo polinomial.</li>
  <li><strong>NP:</strong> problemas de decisión para los que un certificado (testimonio) puede <strong>verificarse</strong> en tiempo polinomial por una máquina determinista. Equivalentemente, resolubles por una máquina no determinista en tiempo polinomial.</li>
  <li><strong>co-NP:</strong> problemas cuyo complemento está en NP. Para SAT, el complemento (¿es insatisfacible?) no tiene certificado corto conocido.</li>
  <li><strong>EXP:</strong> resolubles en tiempo exponencial. Se sabe que P ≠ EXP, así que hay problemas genuinamente intratables.</li>
</ul>
<p>Sobre el malentendido más común: <strong>NP no significa "no polinomial"</strong>. Significa "no determinista polinomial", que es una clase que <em>contiene</em> a P. Lo que no se sabe es si P = NP o si P ⊊ NP. Se sabe, eso sí, que P ⊆ NP ⊆ EXP, y que al menos una de las dos inclusiones es estricta.</p>
<blockquote><p>Los problemas se formulan como <strong>problemas de decisión</strong> porque las clases se definen sobre lenguajes (respuestas sí/no). Un problema de optimización se transforma en su versión de decisión ("¿existe una solución con coste ≤ k?") y esa es la que se clasifica. La versión de optimización es al menos tan difícil como la de decisión.</p></blockquote>

<h4>Reducciones: la herramienta central</h4>
<p>Una <strong>reducción polinómica</strong> de A a B (A ≤_p B) es una función f computable en tiempo polinomial tal que x ∈ A ⟺ f(x) ∈ B. La consecuencia que hay que interiorizar:</p>
<pre><code>Si A <=_p B y B esta en P  =>  A esta en P
Si A <=_p B y A es NP-duro =>  B es NP-duro

La direccion importa: se reduce el problema CONOCIDO al problema NUEVO
para demostrar que el nuevo es dificil.</code></pre>
<p>La confusión de dirección es el error más penalizado. Para probar que un problema nuevo X es NP-duro, se toma un problema NP-completo conocido (típicamente SAT o 3-SAT) y se reduce <em>de él hacia X</em>: cada instancia del conocido se transforma en una instancia de X que preserve la respuesta. Si el conocido es difícil y se reduce a X, X es al menos igual de difícil.</p>

<h4>NP-completitud y el teorema de Cook-Levin</h4>
<p>Un problema es <strong>NP-completo</strong> si está en NP y todo problema de NP se reduce polinómicamente a él. Cook y Levin demostraron que <strong>SAT es NP-completo</strong>, construyendo la reducción desde cualquier máquina de Turing no determinista polinomial, lo que da el primer punto de anclaje. A partir de ahí la cadena es conocida:</p>
<pre><code>SAT  ->  3-SAT  ->  Clique / Conjunto independiente
                 ->  Cobertura de vertices
                 ->  Ciclo hamiltoniano  ->  Viajante (TSP)
                 ->  Particion / Suma de subconjuntos  ->  Mochila 0/1
                 ->  Coloracion de grafos (k >= 3)</code></pre>
<p>Consecuencia práctica de tener un solo problema NP-completo resuelto en tiempo polinomial: <strong>P = NP</strong> y toda la criptografía de clave pública basada en la dificultad de factorizar o de resolver logaritmos discretos se derrumba. Es la razón por la que el problema del milenio tiene tanto interés fuera de la teoría.</p>

<h4>Jerarquía de dificultades más allá de NP</h4>
<ul>
  <li><strong>NP-duro:</strong> al menos tan difícil como lo más difícil de NP, pero puede no estar en NP (por ejemplo, puede no ser un problema de decisión o no tener certificado corto).</li>
  <li><strong>PSPACE:</strong> resolubles con memoria polinomial, sin límite de tiempo. Contiene a NP. El ajedrez generalizado y las fórmulas booleanas cuantificadas (QBF) son PSPACE-completos.</li>
  <li><strong>EXP-completo:</strong> problemas que requieren tiempo exponencial, con certificado también exponencial.</li>
</ul>
<p>Distinción que se pregunta: <strong>NP-completo frente a NP-duro</strong>. Todo NP-completo es NP-duro, pero no al revés: para ser NP-completo hay que estar además en NP. El problema de la parada es NP-duro (de hecho indecidible) pero no está en NP.</p>

<h4>Qué se hace cuando el problema es NP-duro</h4>
<p>La respuesta "no se puede resolver" es incompleta y suele recibir menos puntos. Las salidas legítimas son:</p>
<ul>
  <li><strong>Aproximación:</strong> con garantía de factor de aproximación (2-aproximación para el TSP métrico con el algoritmo de doble árbol; Christofides da 3/2). Ojo: no todo problema admite buena aproximación; el TSP general no admite ninguna constante salvo P = NP.</li>
  <li><strong>Algoritmos exactos con parámetros:</strong> complejidad parametrizada. Si el parámetro es pequeño en tu instancia (tamaño de la solución, número de colores), FPT puede ser viable aunque el peor caso sea exponencial.</li>
  <li><strong>Heurísticas y metaheurísticas:</strong> búsqueda tabú, recocido simulado, algoritmos genéticos, colonia de hormigas. Sin garantía de optimalidad.</li>
  <li><strong>Caso especial polinomial:</strong> muchas veces el problema real tiene estructura que lo hace tratable (mochila con valores enteros pequeños es pseudopolinomial; TSP en grafos de anchura de árbol acotada es lineal).</li>
  <li><strong>Reformulación como SAT/SMT o programación entera</strong> y uso de solvers modernos, que en instancias reales rinden muy por encima del peor caso teórico.</li>
</ul>
<p>Saber enunciar tres de estas salidas con criterio es lo que distingue una respuesta de posgrado de una de manual.</p>
`,
      keyPoints: [
        "P: decidible en tiempo polinomial determinista. NP: verificable en tiempo polinomial.",
        "NP no significa 'no polinomial': contiene a P.",
        "A ≤_p B: A se reduce a B. Para probar dureza se reduce el problema conocido al nuevo, no al revés.",
        "Cook-Levin: SAT es NP-completo y es el ancla de todas las cadenas de reducción.",
        "NP-completo exige estar en NP; NP-duro no.",
        "P = NP colapsaría la criptografía de clave pública.",
        "Ante un problema NP-duro: aproximación, parametrización, heurísticas, caso especial o solver."
      ],
      traps: [
        "Interpretar NP como 'no polinomial'.",
        "Invertir la dirección de la reducción al demostrar NP-dureza.",
        "Decir que un problema es NP-completo sin comprobar que está en NP.",
        "Afirmar que todo problema NP-duro admite una aproximación con factor constante.",
        "Confundir indecidible con NP-duro: la parada es NP-duro pero no está en NP, y además es indecidible.",
        "Concluir que como P ≠ NP está sin demostrar, 'en la práctica P = NP'."
      ],
      resources: [
        { type: "libro", title: "Introduction to the Theory of Computation", author: "Michael Sipser", note: "Capítulo 7. La mejor exposición de P, NP, NP-completitud y el teorema de Cook-Levin para aprender por primera vez.", url: "" },
        { type: "libro", title: "Computers and Intractability: A Guide to the Theory of NP-Completeness", author: "Garey & Johnson", note: "El catálogo clásico. Su lista de problemas NP-completos es la referencia para reconocer un problema disfrazado.", url: "" },
        { type: "libro", title: "Approximation Algorithms", author: "Vijay Vazirani", note: "El texto de referencia sobre qué hacer cuando el problema es intratable y qué garantías se pueden obtener.", url: "" },
        { type: "video", title: "Theory of Computation (clases)", author: "MIT OpenCourseWare 18.404", note: "Sipser explicando NP-completitud en persona. La clase de Cook-Levin es memorable.", url: "https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/" },
        { type: "paper", title: "The Complexity of Theorem-Proving Procedures", author: "Stephen Cook (1971)", note: "El artículo original. Sorprendentemente legible y corto.", url: "" }
      ],
      quiz: [
        { q: "¿Qué significa exactamente que un problema esté en NP?", options: ["Que no se puede resolver en tiempo polinomial", "Que una solución propuesta puede verificarse en tiempo polinomial", "Que requiere memoria exponencial", "Que es imposible de resolver"], answer: 1, explain: "NP = verificable en tiempo polinomial. Contiene a P; no hay ninguna contradicción en que un problema fácil esté en NP." },
        { q: "Para demostrar que un problema nuevo X es NP-duro, ¿qué reducción se construye?", options: ["De X a SAT", "De un problema NP-completo conocido a X", "De X a un problema de P", "De P a NP"], answer: 1, explain: "Se reduce el conocido al nuevo: si algo difícil se transforma en X, X no puede ser más fácil. La dirección contraria probaría lo opuesto." },
        { q: "¿Cuál es la diferencia entre NP-duro y NP-completo?", options: ["Son sinónimos", "NP-completo exige además estar en NP; NP-duro no", "NP-duro exige estar en P", "NP-completo aplica solo a grafos"], answer: 1, explain: "Un problema NP-duro puede no estar en NP (por ejemplo, no ser de decisión o tener certificado exponencial). El problema de la parada es NP-duro y no está en NP." },
        { q: "Un problema demuestra ser NP-completo. ¿Cuál de estas estrategias es legítima y con garantía?", options: ["Aplicar una heurística genética", "Diseñar una 2-aproximación si el problema la admite", "Esperar a que P = NP", "Usar fuerza bruta con paralelismo"], answer: 1, explain: "La aproximación con factor garantizado es la única de las listadas que ofrece una cota demostrable. Las heurísticas pueden funcionar muy bien pero sin garantía." },
        { q: "Si se demostrara que P = NP, ¿qué consecuencia práctica sería inmediata?", options: ["Nada, es un resultado teórico", "Se rompería la criptografía de clave pública basada en la dificultad de factorizar o del logaritmo discreto", "Los procesadores serían más rápidos", "SAT seguiría igual"], answer: 1, explain: "RSA y Diffie-Hellman apoyan su seguridad en problemas que estarían en P. En cambio, la criptografía simétrica solo perdería fuerza por la mitad, porque su dureza es distinta." }
      ]
    },
    {
      id: "cx-m5",
      title: "Estructuras de datos avanzadas y análisis amortizado",
      level: "intermedio",
      hours: 6,
      objectives: [
        "Elegir estructura de datos a partir del patrón de operaciones y de su coste amortizado.",
        "Explicar la cota casi constante de union-find y por qué el análisis amortizado la justifica.",
        "Distinguir las garantías que dan los árboles balanceados frente a las tablas de dispersión."
      ],
      lesson: `
<h4>Elegir por patrón de operaciones, no por costumbre</h4>
<p>La pregunta correcta nunca es "¿qué estructura es mejor?" sino "¿qué operaciones domino y con qué frecuencia?". Un resumen que hay que manejar con soltura:</p>
<table>
  <tr><th>Estructura</th><th>Buscar</th><th>Insertar</th><th>Eliminar</th><th>Ordenado</th></tr>
  <tr><td>Arreglo sin ordenar</td><td>Θ(n)</td><td>Θ(1)*</td><td>Θ(n)</td><td>No</td></tr>
  <tr><td>Arreglo ordenado</td><td>Θ(log n)</td><td>Θ(n)</td><td>Θ(n)</td><td>Sí</td></tr>
  <tr><td>Tabla de dispersión</td><td>Θ(1) esperado</td><td>Θ(1) esperado</td><td>Θ(1) esperado</td><td>No</td></tr>
  <tr><td>Árbol balanceado</td><td>Θ(log n)</td><td>Θ(log n)</td><td>Θ(log n)</td><td>Sí</td></tr>
  <tr><td>Montículo binario</td><td>Θ(n) / mínimo Θ(1)</td><td>Θ(log n)</td><td>Θ(log n)</td><td>Parcial</td></tr>
  <tr><td>Trie</td><td>Θ(L) longitud de clave</td><td>Θ(L)</td><td>Θ(L)</td><td>Sí (lexicográfico)</td></tr>
</table>
<p>* el Θ(1) de inserción en arreglo se refiere a escribir al final, no a insertar en medio.</p>
<p>De la tabla sale el criterio central: si necesitas recorrer en orden, rangos o sucesor/predecesor, <strong>necesitas un árbol balanceado o una estructura ordenada</strong>; la tabla de dispersión es más rápida pero no ordena. Y ojo con el peor caso de la tabla: con función de dispersión mala y muchas colisiones degenera a Θ(n) por operación. Por eso se habla de coste <em>esperado</em>, no de peor caso, salvo que se use dispersión perfecta o universal.</p>

<h4>Montículos y por qué existen variantes</h4>
<p>El <strong>montículo binario</strong> da mínimo en Θ(1) y extracción e inserción en Θ(log n), con construcción en Θ(n) por el método de Floyd (construir desde abajo, que es más rápido que insertar n veces). Es suficiente para ordenación por montículo, colas de prioridad y Dijkstra.</p>
<p>Cuando se necesita <strong>mezclar dos montículos</strong> con frecuencia, el binario es malo (Θ(n)). De ahí las variantes:</p>
<ul>
  <li><strong>Montículo binomial:</strong> bosque de árboles binomiales; mezcla en Θ(log n).</li>
  <li><strong>Montículo de Fibonacci:</strong> inserción y disminución de clave en Θ(1) amortizado, extracción mínima en Θ(log n) amortizado. Su interés es puramente práctico: mejora la cota de Dijkstra y de Prim de O(E log V) a O(E + V log V). En la práctica suele rendir peor por las constantes ocultas, y eso también es una respuesta correcta en un examen: <em>mejor asintótico no siempre es mejor real</em>.</li>
</ul>

<h4>Union-find: cota casi constante</h4>
<p>La estructura de conjuntos disjuntos sostiene Kruskal, detección de ciclos, componentes conexas y muchas uniones incrementales. Dos optimizaciones que hay que saber nombrar y combinar:</p>
<pre><code>Union por rango o por tamano: el arbol menor se cuelga del mayor.
Compresion de caminos: al buscar la raiz, se reasignan los punteros
   de todos los nodos del camino directamente a la raiz.

Con ambas:  m operaciones sobre n elementos =>  O(m x alfa(n))

alfa(n) = inversa de la funcion de Ackermann.
alfa(n) <= 4 para cualquier n representable en el universo fisico.
Es decir: en la practica, constante.</code></pre>
<p>El resultado Θ(m·α(n)) es el ejemplo canónico de análisis amortizado donde la cota no es exactamente constante pero es indistinguible de ello para cualquier entrada real. Y la lección metodológica: <strong>la cota amortizada se obtiene contando el trabajo total de una secuencia, no el de la peor operación aislada</strong>.</p>

<h4>Árboles balanceados: qué garantiza cada uno</h4>
<ul>
  <li><strong>AVL:</strong> altura de los subárboles difiere como mucho en 1. Más rígido: búsquedas algo más rápidas, más rotaciones al insertar y eliminar.</li>
  <li><strong>Rojo-negro:</strong> garantiza altura O(log n) con un balanceo más laxo, lo que da menos rotaciones en la modificación. Es la elección habitual en bibliotecas estándar cuando se necesita orden.</li>
  <li><strong>B y B+:</strong> muchos hijos por nodo, pensados para memoria secundaria: un nodo por bloque de disco o página. Aquí el criterio de diseño no son las comparaciones, sino <strong>minimizar el número de accesos a disco</strong>, y por eso los árboles son anchos y bajos. Es la estructura de los sistemas de ficheros y de los índices de bases de datos, y el ejemplo perfecto de que el modelo de coste cambia la estructura óptima.</li>
  <li><strong>Treap y árboles aleatorizados:</strong> prioridad aleatoria que mantiene el equilibrio esperado sin reglas complicadas. Simples de implementar con buen rendimiento esperado.</li>
</ul>

<h4>Dispersión: dónde está el riesgo</h4>
<p>Una tabla de dispersión divide el coste por el <strong>factor de carga</strong> α (elementos entre cubetas). Con encadenamiento el coste esperado de una búsqueda fallida es Θ(1 + α); con direccionamiento abierto es Θ(1/(1−α)), que se dispara cuando α se acerca a 1. De ahí la regla práctica de rehacer la tabla (rehashing) al superar un umbral como 0.75.</p>
<p>Sobre la calidad de la función: una función de dispersión <strong>universal</strong> se elige al azar de una familia con la propiedad de que dos claves distintas colisionan con probabilidad a lo sumo 1/m. Esto convierte la garantía de "esperada sobre las claves" en "esperada sobre la elección de la función", que no depende de que el adversario no conozca las claves. Es la defensa contra ataques de colisión, y la razón por la que algunos lenguajes aleatorizan el hash de las cadenas.</p>
`,
      keyPoints: [
        "La estructura se elige por el patrón de operaciones; si hace falta orden, la dispersión no sirve.",
        "Montículo binario: construir en Θ(n) es más rápido que n inserciones.",
        "Fibonacci: O(1) amortizado en inserción y disminución de clave; mejora Dijkstra a O(E + V log V).",
        "Union-find con unión por rango y compresión de caminos da O(m·α(n)), y α(n) ≤ 4 en la práctica.",
        "AVL es más rígido que rojo-negro: mejor búsqueda, más rotaciones.",
        "B y B+ optimizan accesos a disco, no comparaciones: por eso son anchos y bajos.",
        "Direccionamiento abierto: coste Θ(1/(1−α)); hay que rehacer al pasar el umbral.",
        "La dispersión universal protege contra ataques de colisión."
      ],
      traps: [
        "Decir que una tabla de dispersión da Θ(1) en el peor caso sin cualificar.",
        "Usar una tabla de dispersión cuando se necesita recorrer en orden o hacer consultas por rango.",
        "Confundir la construcción de un montículo en Θ(n) con n inserciones en Θ(n log n).",
        "Suponer que el montículo de Fibonacci es mejor en la práctica por tener mejor cota asintótica.",
        "Aplicar el análisis de comparaciones a un árbol B, cuyo coste real son accesos a página.",
        "Olvidar que union-find sin las dos optimizaciones puede degradarse a Θ(log n) o peor por operación."
      ],
      resources: [
        { type: "libro", title: "Introduction to Algorithms (CLRS)", author: "Cormen et al.", note: "Capítulos 6, 11, 13, 18, 19 y 21: montículos, dispersión, árboles rojo-negro, B, Fibonacci y conjuntos disjuntos.", url: "" },
        { type: "libro", title: "Open Data Structures", author: "Pat Morin", note: "Gratuito. Implementaciones y análisis muy claros, incluidas estructuras menos comunes.", url: "" },
        { type: "libro", title: "Advanced Data Structures", author: "Peter Brass", note: "Para profundizar en estructuras avanzadas y en modelos de coste alternativos.", url: "" },
        { type: "paper", title: "Efficiency of a Good But Not Linear Set Union Algorithm", author: "Tarjan (1975)", note: "El análisis de la cota α(n) de union-find.", url: "" },
        { type: "video", title: "6.851 Advanced Data Structures", author: "MIT OpenCourseWare (Demaine)", note: "Estructuras avanzadas a nivel de posgrado, incluidas persistentes y de memoria externa.", url: "https://ocw.mit.edu/courses/6-851-advanced-data-structures-spring-2012/" }
      ],
      quiz: [
        { q: "Se necesita una estructura con inserción, borrado y recorrido en orden creciente. ¿Cuál es la elección adecuada?", options: ["Tabla de dispersión", "Árbol balanceado de búsqueda", "Montículo binario", "Arreglo sin ordenar"], answer: 1, explain: "La tabla es más rápida por operación pero no mantiene orden. El montículo solo garantiza acceso al extremo. El árbol balanceado da Θ(log n) y recorrido ordenado." },
        { q: "¿Cuál es la complejidad amortizada por operación de union-find con unión por rango y compresión de caminos?", options: ["Θ(1) exacto", "Θ(log n)", "O(α(n)), prácticamente constante", "Θ(n)"], answer: 2, explain: "α(n) es la inversa de la función de Ackermann y no supera 4 para cualquier n representable físicamente." },
        { q: "¿Por qué los árboles B tienen muchos hijos por nodo?", options: ["Para reducir las comparaciones en memoria", "Para minimizar el número de accesos a disco: un nodo por página o bloque, y así el árbol es ancho y bajo", "Porque usan menos memoria", "Para facilitar la recursión"], answer: 1, explain: "Cuando el coste dominante es el acceso a página, la estructura óptima cambia: importa la altura del árbol, no el número de comparaciones." },
        { q: "Una tabla de dispersión con direccionamiento abierto está al 95% de carga. ¿Qué se espera?", options: ["Buen rendimiento, α no importa", "Degradación fuerte: el coste esperado es Θ(1/(1−α)) y con α = 0.95 son unas 20 pruebas por operación", "Θ(1) igual que antes", "Error de desbordamiento"], answer: 1, explain: "Por eso se rehace la tabla al pasar un umbral típico de 0.75, antes de que el coste se dispare." },
        { q: "¿Para qué sirve una familia de funciones de dispersión universal?", options: ["Para comprimir claves", "Para elegir la función al azar y garantizar que la probabilidad de colisión no depende de un adversario que conozca las claves", "Para ordenar las claves", "Para cifrar la tabla"], answer: 1, explain: "Traslada la garantía de las claves a la elección aleatoria de la función, lo que también defiende contra ataques de colisión." },
        { q: "El montículo de Fibonacci tiene mejores cotas asintóticas que el binario, pero en la práctica suele rendir peor en Dijkstra. ¿Cómo se explica?", options: ["Está mal implementado siempre", "Por las constantes ocultas y la complejidad de las operaciones; el análisis asintótico descarta constantes que para tamaños reales son decisivas", "Porque su cota es incorrecta", "Porque no admite disminución de clave"], answer: 1, explain: "Es el recordatorio permanente de que la notación asintótica es una herramienta de comparación para n grande, no una predicción de rendimiento real." }
      ]
    },
    {
      id: "cx-m6",
      title: "Flujos en redes, cortes y emparejamientos",
      level: "intermedio",
      hours: 6,
      objectives: [
        "Formular problemas reales como flujo máximo y reconocer la estructura de red.",
        "Aplicar el teorema del corte mínimo y máximo y construir el corte a partir del residual.",
        "Resolver emparejamientos y asignaciones reduciéndolos a flujo o usando algoritmos específicos."
      ],
      lesson: `
<h4>El problema del flujo máximo</h4>
<p>Una red es un grafo dirigido con una fuente s, un sumidero t y capacidades c(u,v) en las aristas. Un flujo asigna un valor a cada arista cumpliendo dos reglas:</p>
<ul>
  <li><strong>Capacidad:</strong> el flujo no supera la capacidad de la arista.</li>
  <li><strong>Conservación:</strong> en todo nodo intermedio, lo que entra es igual a lo que sale. Solo la fuente produce y el sumidero consume.</li>
</ul>
<p>El objetivo es maximizar el valor del flujo. La herramienta central es la <strong>red residual</strong>: para cada arista se guarda la capacidad sobrante en un sentido y, si hay flujo, la posibilidad de <em>cancelarlo</em> en el sentido contrario. Esa arista inversa es la clave del método: permite deshacer decisiones anteriores.</p>
<pre><code>Ford-Fulkerson: mientras exista un camino de aumento s -> t en el
residual, aumentar el flujo por ese camino y actualizar el residual.

Edmonds-Karp: elegir siempre el camino mas corto (BFS)
  =>  O(V x E^2)             (independiente de las capacidades)

Dinic: niveles con BFS y bloqueo de flujo con DFS
  =>  O(V^2 x E)  y en redes unitarias O(E x sqrt(V))</code></pre>
<p>La diferencia entre Ford-Fulkerson y Edmonds-Karp no es de detalle: con capacidades enteras arbitrarias, elegir caminos mal puede tardar un tiempo proporcional al <em>valor</em> del flujo, que no es polinomial en el tamaño de la entrada. Edmonds-Karp impone el criterio de camino más corto y garantiza O(V·E²). Esta es una pregunta clásica: <strong>el mismo esquema de aumento puede ser exponencial o polinomial según cómo se eligen los caminos</strong>.</p>

<h4>Corte mínimo y máximo</h4>
<p>Un <strong>corte s-t</strong> es una partición de los vértices en dos conjuntos, uno con la fuente y otro con el sumidero. Su capacidad es la suma de las capacidades de las aristas que van del lado de la fuente al del sumidero. El <strong>teorema del corte mínimo y el flujo máximo</strong> afirma:</p>
<pre><code>valor_maximo_del_flujo  =  capacidad_minima_de_un_corte s-t

Ademas, al terminar el algoritmo:
  - No existe camino de aumento en el residual.
  - Los vertices alcanzables desde s en el residual forman
    el lado de la fuente de un corte minimo.</code></pre>
<p>Es un ejemplo perfecto de <strong>dualidad</strong>: un problema de maximización y un problema de minimización tienen el mismo valor óptimo, y resolver uno da el otro. También es la base de la programación lineal entera con matriz totalmente unimodular: el flujo máximo es un problema de programación lineal cuya relajación ya es entera.</p>
<p>Aplicaciones que hay que poder reconocer, aunque el enunciado no diga "flujo":</p>
<ul>
  <li><strong>Emparejamiento bipartito máximo</strong> (asignar tareas a personas).</li>
  <li><strong>Asignación</strong> con costes: flujo de coste mínimo.</li>
  <li><strong>Cobertura de vértices mínima</strong> en grafos bipartitos, por el teorema de König: equivale al emparejamiento máximo.</li>
  <li><strong>Segmentación de imágenes</strong> (corte mínimo en un grafo con términos de datos y de suavizado).</li>
  <li><strong>Selección de proyectos con dependencias y beneficios</strong> (cierre máximo, que se reduce a corte mínimo).</li>
  <li><strong>Verificación de coincidencia de torneos y de horarios</strong> con restricciones de capacidad.</li>
</ul>

<h4>Emparejamientos</h4>
<p>En un grafo bipartito, el <strong>teorema de Hall</strong> da la condición de existencia de emparejamiento perfecto: para todo subconjunto de un lado, el conjunto de sus vecinos debe ser al menos igual de grande. Es la caracterización que se usa para demostrar imposibilidad.</p>
<p>Para calcularlo: reducir a flujo máximo da O(V·E). El algoritmo de <strong>Hopcroft-Karp</strong> mejora a O(E·√V) usando caminos de aumento disjuntos por fases, y es la opción correcta cuando se pregunta por el mejor algoritmo conocido para emparejamiento bipartito.</p>
<p>En grafos generales (no bipartitos) el problema es más delicado y lo resuelve el algoritmo de <strong>Blossom</strong> de Edmonds, en O(V³). Detalle que se pregunta: <strong>el emparejamiento máximo en grafos generales no se reduce a flujo</strong> porque los ciclos impares rompen la estructura; de ahí el nombre y la importancia histórica del algoritmo.</p>
<p>Un problema distinto y muy preguntable es el <strong>emparejamiento estable</strong> (Gale-Shapley): cada participante ordena sus preferencias y se busca un emparejamiento sin pares que se prefieran mutuamente a sus asignados. Se resuelve en O(n²) con propuestas sucesivas, y el resultado es <strong>óptimo para el lado que propone</strong>. Nótese que no es lo mismo "máximo" que "estable": hay emparejamientos estables que no son máximos y viceversa.</p>
<p>Si hay costes y se quiere el emparejamiento perfecto de coste mínimo, el problema es de <strong>asignación</strong> y lo resuelve el método húngaro en O(n³), o el flujo de coste mínimo. Este caso sí exige optimización, no solo factibilidad.</p>
`,
      keyPoints: [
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
      traps: [
        "Decir que Ford-Fulkerson es polinomial sin especificar el criterio de elección de caminos.",
        "Olvidar las aristas inversas del residual y no poder deshacer decisiones.",
        "Confundir emparejamiento máximo con emparejamiento estable y con emparejamiento perfecto.",
        "Intentar resolver el emparejamiento general como si fuera bipartito.",
        "Calcular el corte mínimo buscando aristas saturadas en lugar de vértices alcanzables en el residual.",
        "Suponer que todo problema de asignación se resuelve con voraz por el menor coste."
      ],
      resources: [
        { type: "libro", title: "Introduction to Algorithms (CLRS)", author: "Cormen et al.", note: "Capítulo 26 sobre flujo máximo, con Edmonds-Karp y el teorema del corte mínimo.", url: "" },
        { type: "libro", title: "Algorithm Design", author: "Kleinberg & Tardos", note: "El capítulo 7 es la mejor exposición de flujo, cortes y sus aplicaciones a emparejamiento y selección de proyectos.", url: "" },
        { type: "libro", title: "Combinatorial Optimization", author: "Papadimitriou & Steiglitz", note: "Para emparejamiento general, Blossom y flujo de coste mínimo con rigor.", url: "" },
        { type: "paper", title: "Paths, Trees, and Flowers", author: "Jack Edmonds (1965)", note: "El artículo del algoritmo Blossom y del origen de la noción de algoritmo polinomial.", url: "" },
        { type: "paper", title: "College Admissions and the Stability of Marriage", author: "Gale & Shapley (1962)", note: "El artículo original del emparejamiento estable. Muy legible.", url: "" }
      ],
      quiz: [
        { q: "¿Cuál es el papel de las aristas inversas en la red residual?", options: ["Aumentar la capacidad total", "Permitir cancelar flujo ya enviado, lo que hace posible corregir decisiones anteriores", "Evitar ciclos", "Reducir el número de aristas"], answer: 1, explain: "Sin ellas, el método del camino de aumento quedaría atrapado en la primera decisión y no alcanzaría el óptimo." },
        { q: "¿Qué afirma el teorema del corte mínimo y el flujo máximo?", options: ["Que el flujo máximo es único", "Que el valor máximo del flujo es igual a la capacidad mínima de un corte s-t", "Que todo corte es óptimo", "Que el flujo es siempre entero"], answer: 1, explain: "Es una relación de dualidad: los dos problemas tienen el mismo valor óptimo, y resolver uno da el otro." },
        { q: "¿Por qué el mismo esquema de Ford-Fulkerson puede ser exponencial con unas elecciones de camino y polinomial con otras?", options: ["Porque el grafo cambia", "Porque el tiempo depende de cuántos aumentos se hagan, y con capacidades enteras mal elegidas puede necesitar un número de aumentos proporcional al valor del flujo", "Porque las capacidades son irracionales", "Porque el residual se corrompe"], answer: 1, explain: "Edmonds-Karp impone el camino más corto por BFS, lo que da O(V·E²) independientemente de las capacidades." },
        { q: "Se quiere el emparejamiento máximo en un grafo bipartito con miles de vértices. ¿Cuál es la mejor opción?", options: ["Blossom", "Hopcroft-Karp, O(E√V)", "Gale-Shapley", "Fuerza bruta con retroceso"], answer: 1, explain: "Blossom es para grafos generales; Gale-Shapley resuelve estabilidad, no máximo cardinalidad." },
        { q: "¿Por qué el emparejamiento máximo en grafos generales no se reduce a flujo máximo?", options: ["Porque el grafo es muy grande", "Porque los ciclos impares rompen la estructura que hace funcionar la reducción a red", "Porque las capacidades no son enteras", "Porque no existe algoritmo"], answer: 1, explain: "De ahí la necesidad del algoritmo Blossom de Edmonds, que contrae esos ciclos impares." },
        { q: "En el problema del emparejamiento estable, ¿qué propiedad tiene el resultado del algoritmo de Gale-Shapley?", options: ["Es el de cardinalidad máxima", "Es óptimo para el lado que propone: ningún proponente puede obtener mejor pareja en ningún emparejamiento estable", "Es único", "Minimiza el coste total"], answer: 1, explain: "Es un resultado de optimalidad unilateral muy citado, y explica que el lado que propone tenga ventaja estratégica." }
      ]
    },
    {
      id: "cx-m7",
      title: "Algoritmos aleatorizados y algoritmos de aproximación",
      level: "avanzado",
      hours: 6,
      objectives: [
        "Distinguir Las Vegas de Monte Carlo y razonar sobre la probabilidad de error.",
        "Diseñar y analizar una aproximación con factor garantizado.",
        "Explicar por qué algunos problemas no admiten buena aproximación salvo que P = NP."
      ],
      lesson: `
<h4>Aleatorización: dos familias con garantías distintas</h4>
<p>Un algoritmo aleatorizado usa el azar como recurso. La clasificación que hay que dominar:</p>
<ul>
  <li><strong>Las Vegas:</strong> siempre da la respuesta correcta, pero el tiempo de ejecución es aleatorio. Ejemplo: <em>quicksort con pivote aleatorio</em> y <em>quickselect</em>.</li>
  <li><strong>Monte Carlo:</strong> el tiempo está acotado, pero la respuesta puede ser incorrecta con probabilidad pequeña. Ejemplo: <em>Miller-Rabin</em> para primalidad.</li>
</ul>
<p>El sesgo unilateral importa: un algoritmo de Monte Carlo con <strong>error de un solo lado</strong> nunca dice "sí" cuando la respuesta es "no" (o al revés). Esa asimetría permite amplificar la confianza repitiendo: si el error es unilateral con probabilidad 1/2, tras k repeticiones independientes el error baja a 2⁻ᵏ. Esta es la razón por la que la verificación de primalidad es práctica: 20 rondas dan un error menor que la probabilidad de fallo del hardware.</p>
<h4>Resultados que conviene saber citar</h4>
<pre><code>Quickselect (seleccion del k-esimo): esperado Theta(n), peor Theta(n^2)
   Si se elige el pivote aleatoriamente, el esperado es lineal.

Quicksort aleatorizado: esperado Theta(n log n) para TODA entrada
   (la aleatoriedad esta en el algoritmo, no en los datos).

Corte minimo (Karger): contraer aristas al azar repetidamente.
   Probabilidad de exito >= 2 / n^2  por intento.
   Repitiendo O(n^2 log n) veces, alta probabilidad.

Miller-Rabin: error de un lado, probabilidad <= 1/4 por ronda.
   k rondas => error <= 4^(-k).</code></pre>
<p>El punto conceptual más preguntable es el de Karger: para el <strong>corte mínimo global</strong>, la contracción aleatoria de aristas es un algoritmo sencillísimo con probabilidad de éxito baja por intento, pero suficiente al repetir. Contrasta con el corte mínimo s-t, que es un problema de flujo determinista y polinómico. Son problemas distintos con dificultades muy distintas, y confundirlos es un error típico.</p>
<p>Las clases de complejidad asociadas: <strong>RP</strong> (error unilateral, como Miller-Rabin), <strong>BPP</strong> (error bilateral acotado, el modelo práctico de eficiencia aleatorizada) y <strong>ZPP</strong> (Las Vegas: correcto siempre, esperado polinómico). Se sabe que P ⊆ ZPP ⊆ RP ⊆ BPP ⊆ PSPACE, y se conjetura que BPP = P, es decir, que el azar no añade potencia real salvo en la eficiencia de constantes.</p>

<h4>Aproximación: la respuesta honesta ante un problema intratable</h4>
<p>Cuando un problema es NP-duro, se puede renunciar a la optimalidad y exigir una <strong>garantía de factor</strong>. Un algoritmo es una ρ-aproximación si su solución nunca es peor que ρ veces el óptimo (para minimización, siempre menor o igual a ρ veces el óptimo).</p>
<table>
  <tr><th>Problema</th><th>Garantía</th><th>Método</th></tr>
  <tr><td>Cobertura de vértices</td><td>2-aproximación</td><td>Tomar ambos extremos de una arista maximal</td></tr>
  <tr><td>TSP métrico</td><td>2-aproximación</td><td>Duplicar el árbol de expansión mínimo y recorrerlo</td></tr>
  <tr><td>TSP métrico</td><td>3/2-aproximación</td><td>Christofides: árbol mínimo más emparejamiento de vértices impares</td></tr>
  <tr><td>Cobertura de conjuntos</td><td>H(n) ≈ ln n + 1</td><td>Voraz por coste por elemento nuevo cubierto</td></tr>
  <tr><td>Mochila 0/1</td><td>PTAS (1+ε)</td><td>Programación dinámica con redondeo de valores</td></tr>
  <tr><td>TSP general</td><td>Sin constante</td><td>No admite ninguna ρ salvo P = NP</td></tr>
</table>
<p>Dos conceptos que se preguntan con frecuencia:</p>
<ul>
  <li><strong>PTAS</strong> (esquema de aproximación polinómico): para cada ε fijo hay un algoritmo polinómico con factor (1+ε). El exponente puede depender de ε. Si el tiempo es polinómico en el tamaño de la instancia <em>y</em> en 1/ε, se llama <strong>FPTAS</strong>, y es el mejor resultado posible.</li>
  <li><strong>Inaproximabilidad:</strong> el teorema PCP implica que existen problemas NP-duros para los que aproximar por debajo de cierto umbral sigue siendo NP-duro. Para la cobertura de conjuntos, aproximar mejor que ln n es NP-duro; para el TSP general sin métrica, cualquier constante lo es. De ahí que el módulo insista en un criterio de examen: <strong>no todo problema NP-duro admite buena aproximación</strong>, y decir "usa una heurística" sin más es una respuesta incompleta.</li>
</ul>
<blockquote><p>Sobre la relación entre aproximabilidad y estructura: el TSP es el ejemplo perfecto. Sin estructura, es inaproximable. Con la desigualdad triangular (métrica), admite 3/2. Y con distancias euclídeas en dimensión fija, admite un PTAS. <strong>La estructura del problema, no su dificultad de partida, decide qué se puede prometer.</strong></p></blockquote>

<h4>Heurísticas y metaheurísticas, con honestidad</h4>
<p>Cuando no hay garantía posible, quedan las heurísticas: búsqueda local con reinicios, recocido simulado, búsqueda tabú, algoritmos genéticos, colonia de hormigas. Todas comparten la misma advertencia, y decirlo bien es lo que distingue una respuesta de nivel:</p>
<ul>
  <li>No dan ninguna garantía de calidad, solo buen comportamiento empírico.</li>
  <li>No hay cota de tiempo salvo que se imponga externamente.</li>
  <li>Su rendimiento depende mucho de la instancia; un buen resultado en un conjunto de pruebas no se transfiere automáticamente.</li>
  <li>Para compararlas hay que reportar distribuciones sobre muchas instancias, no un ejemplo donde brillan.</li>
</ul>
`,
      keyPoints: [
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
      traps: [
        "Confundir Las Vegas con Monte Carlo al describir las garantías.",
        "Decir que un algoritmo de Monte Carlo siempre acierta.",
        "Confundir el corte mínimo global (aleatorizado) con el corte mínimo s-t (flujo determinista).",
        "Afirmar que todo problema NP-duro admite una aproximación con factor constante.",
        "Confundir PTAS con FPTAS: en el primero el tiempo puede ser exponencial en 1/ε.",
        "Presentar una heurística como si tuviera garantía de calidad."
      ],
      resources: [
        { type: "libro", title: "Randomized Algorithms", author: "Motwani & Raghavan", note: "El texto de referencia. Los capítulos de estimación y de estructura de datos aleatorizada son muy citados.", url: "" },
        { type: "libro", title: "Approximation Algorithms", author: "Vijay Vazirani", note: "El texto de referencia sobre garantías de aproximación, PTAS y primal-dual.", url: "" },
        { type: "libro", title: "Introduction to Algorithms (CLRS)", author: "Cormen et al.", note: "Capítulo 5 (análisis probabilista) y 35 (algoritmos de aproximación).", url: "" },
        { type: "paper", title: "A Randomized Algorithm for Minimum Cuts", author: "Karger (1993)", note: "El algoritmo de contracción de aristas y su análisis.", url: "" },
        { type: "paper", title: "Reducibility Among Combinatorial Problems", author: "Karp (1972)", note: "El artículo que estableció la NP-completitud de 21 problemas y, con ella, la necesidad de aproximar.", url: "" }
      ],
      quiz: [
        { q: "¿Cuál es la diferencia entre un algoritmo de Las Vegas y uno de Monte Carlo?", options: ["El de Las Vegas usa más memoria", "Las Vegas siempre acierta con tiempo aleatorio; Monte Carlo tiene tiempo acotado y puede errar con probabilidad pequeña", "Monte Carlo siempre acierta", "Las Vegas solo sirve para ordenar"], answer: 1, explain: "Quicksort aleatorizado es Las Vegas; Miller-Rabin es Monte Carlo con error unilateral." },
        { q: "Miller-Rabin tiene error de un lado de a lo sumo 1/4 por ronda. Tras 20 rondas independientes, ¿cuál es la probabilidad de error?", options: ["1/80", "4⁻²⁰, del orden de 10⁻¹²", "1/20", "Sigue siendo 1/4"], answer: 1, explain: "El error de un solo lado permite multiplicar las probabilidades de fallo: 4⁻²⁰ ≈ 9·10⁻¹³." },
        { q: "¿Qué garantía da el algoritmo de Christofides para el TSP métrico?", options: ["Óptimo exacto", "3/2-aproximación", "2-aproximación", "PTAS"], answer: 1, explain: "Combina el árbol de expansión mínimo con un emparejamiento perfecto de los vértices de grado impar. La doble árbol da 2; Christofides mejora a 3/2." },
        { q: "¿Qué se sabe sobre la aproximabilidad del TSP general (sin desigualdad triangular)?", options: ["Admite 2-aproximación", "Admite PTAS", "No admite ninguna aproximación con factor constante salvo que P = NP", "Es polinómico"], answer: 2, explain: "Sin estructura métrica, distinguir si existe un recorrido corto es tan difícil como decidir el ciclo hamiltoniano." },
        { q: "¿Cuál es la diferencia entre PTAS y FPTAS?", options: ["Son sinónimos", "En el FPTAS el tiempo es polinómico tanto en el tamaño de la instancia como en 1/ε; en el PTAS puede ser exponencial en 1/ε", "El PTAS es más rápido siempre", "El FPTAS solo aplica a grafos"], answer: 1, explain: "Un PTAS con tiempo O(n^(1/ε)) es polinómico para ε fijo, pero impráctico para ε pequeño; el FPTAS evita ese problema." },
        { q: "¿Por qué el algoritmo de Karger para corte mínimo debe repetirse muchas veces?", options: ["Porque es determinista y necesita verificar", "Porque cada intento tiene probabilidad de éxito al menos 2/n²; repitiendo O(n² log n) veces se alcanza alta probabilidad", "Porque la contracción destruye el grafo", "Porque el corte mínimo no es único"], answer: 1, explain: "Es el patrón típico de Monte Carlo: éxito improbable por intento, amplificado por repetición independiente." }
      ]
    },
    {
      id: "cx-m8",
      title: "Complejidad avanzada: espacio, circuitos y complejidad parametrizada",
      level: "avanzado",
      hours: 6,
      objectives: [
        "Situar las clases de espacio y explicar los teoremas que las relacionan con el tiempo.",
        "Explicar la complejidad parametrizada y qué significa que un problema sea tratable con parámetro fijo.",
        "Distinguir los ejes de dificultad: tiempo, espacio, paralelismo y aproximabilidad."
      ],
      lesson: `
<h4>La jerarquía completa</h4>
<pre><code>L      = espacio logaritmico determinista
NL     = espacio logaritmico no determinista
P      = tiempo polinomial determinista
NP     = tiempo polinomial no determinista (verificable en P)
coNP   = complementos de NP
PH     = jerarquia polinomial (NP con oraculos, cuantificadores alternados)
PSPACE = espacio polinomial (sin limite de tiempo)
EXP    = tiempo exponencial

Inclusiones conocidas:
   L  subconjunto de  NL  subconjunto de  P  subconjunto de  NP
   NP subconjunto de  PSPACE  subconjunto de  EXP

Se sabe que L != PSPACE y P != EXP (por diagonalizacion).
Lo que NO se sabe: si alguna de las inclusiones intermedias es estricta.</code></pre>
<p>Los dos teoremas de espacio que hay que saber nombrar:</p>
<ul>
  <li><strong>Savitch:</strong> NL ⊆ DSPACE(log²n). El no determinismo no añade más que un factor cuadrático en espacio. Es el resultado que hace que el no determinismo sea "casi gratis" en espacio, a diferencia de lo que se conjetura en tiempo.</li>
  <li><strong>Immerman-Szelepcsényi:</strong> NL = coNL. La clase de espacio logarítmico no determinista es cerrada bajo complemento, algo que <em>no se sabe</em> para NP y es una de las asimetrías más llamativas entre espacio y tiempo.</li>
</ul>
<p>También las <strong>jerarquías</strong>: DSPACE(s(n)) ⊊ DSPACE(s'(n)) si s' crece lo suficiente; hay problemas que requieren estrictamente más espacio y más tiempo. Y el resultado de que <strong>NTIME(t(n)) ⊆ DSPACE(t(n))</strong>: la simulación de una máquina no determinista es esencialmente un recorrido en profundidad del árbol de configuraciones, lo que cuesta espacio lineal en el tiempo.</p>

<h4>PSPACE y los juegos</h4>
<p>PSPACE-completos: TQBF (fórmulas booleanas cuantificadas), la equivalencia de expresiones regulares con exponenciación, y —el ejemplo más intuitivo— <strong>los juegos generalizados</strong> en tableros de tamaño n: ajedrez generalizado, damas, Go generalizado. La razón es que un juego de dos jugadores con información perfecta se corresponde exactamente con una fórmula con cuantificadores alternados ("existe una jugada mía tal que para toda respuesta tuya existe...") y evaluar eso es un problema PSPACE.</p>
<p>Esto tiene una consecuencia de examen muy citada: <strong>los juegos son difíciles por su estructura de alternancia, no por el tamaño de su espacio de estados</strong>. Del mismo modo, el model checking de propiedades en lógica temporal es PSPACE-completo en general, lo que conecta directamente con el módulo de verificación formal del área de software.</p>

<h4>Circuitos y paralelismo</h4>
<p>Un modelo alternativo: en lugar de máquinas, <strong>familias de circuitos booleanos</strong>. Los resultados centrales:</p>
<ul>
  <li><strong>P/poly:</strong> problemas resolubles por familias de circuitos de tamaño polinómico (con consejo). Se sabe que P ⊆ P/poly. Si NP ⊆ P/poly, entonces la jerarquía polinomial colapsa; de ahí el interés de los resultados de circuitos como vía hacia P ≠ NP, y la barrera de naturalización que explica por qué las técnicas actuales no bastan.</li>
  <li><strong>NC:</strong> problemas resolubles por circuitos de profundidad polilogarítmica y tamaño polinómico, es decir, <strong>paralelizables eficientemente</strong>. NC ⊆ P. La conjetura es que la inclusión es estricta, y <strong>P-completo</strong> designa los problemas que serían paralelizables solo si NC = P: evaluación de circuitos, programación lineal, el valor de un juego con un solo jugador. Un problema P-completo es, en la práctica, intrínsecamente secuencial.</li>
</ul>
<p>Esta es la distinción que más se confunde: "está en P" no significa "se paraleliza bien". El eje del paralelismo es distinto del eje del tiempo secuencial, y la evaluación de circuitos es el ejemplo canónico de problema fácil y secuencial a la vez.</p>

<h4>Complejidad parametrizada</h4>
<p>Una vía intermedia entre lo polinómico y lo intratable: aceptar que el algoritmo sea exponencial <strong>en un parámetro</strong> y polinómico en el tamaño de la instancia. Un problema es <strong>tratable con parámetro fijo (FPT)</strong> si se resuelve en O(f(k) · n^c), con k el parámetro y c independiente de k.</p>
<pre><code>Cobertura de vertices, parametro k = tamano de la solucion:
  arbol de busqueda acotado:  O(2^k x n)     =>  FPT
  (en cada arista hay que elegir un extremo: ramifica en 2 y baja k)

Ciclo hamiltoniano, parametro k = numero de vertices:
  no se conoce FPT; se conjetura W[1]-duro

Nota: k es un parametro estructural pequeno en la practica
      (tamano de solucion, anchura de arbol, numero de colores).</code></pre>
<p>Las técnicas que conviene reconocer: <strong>árbol de búsqueda acotado</strong> (ramificar y podar por el parámetro), <strong>kernelización</strong> (reducir en tiempo polinómico a una instancia de tamaño acotado por f(k), y resolver la pequeña), <strong>coloración por árbol</strong> y <strong>programación dinámica sobre descomposición en árbol</strong> (para problemas sobre grafos con estructura arbórea). La promesa es clara: si el parámetro es pequeño en tus instancias reales, obtienes un algoritmo correcto que funciona.</p>
<p>Sobre los límites inferiores finos, hay dos herramientas que se citan: la <strong>hipótesis del tiempo exponencial (ETH)</strong>, según la cual 3-SAT no se resuelve en tiempo subexponencial, y la <strong>hipótesis del tiempo exponencial fuerte (SETH)</strong>, que permite demostrar cotas inferiores ajustadas para problemas como la distancia de edición o la búsqueda de subgrafos. Su papel es análogo al de P ≠ NP: sirven para justificar que un algoritmo es esencialmente óptimo, no para demostrar imposibilidad.</p>

<h4>Cómo ordenar todo esto mentalmente</h4>
<p>La disciplina tiene cuatro ejes que hay que mantener separados, porque mezclarlos produce respuestas confusas:</p>
<ul>
  <li><strong>Tiempo:</strong> P frente a NP y la conjetura P ≠ NP.</li>
  <li><strong>Espacio:</strong> L, NL, PSPACE; Savitch e Immerman-Szelepcsényi.</li>
  <li><strong>Paralelismo:</strong> NC frente a P-completo; un problema fácil puede ser intrínsecamente secuencial.</li>
  <li><strong>Aproximabilidad:</strong> qué garantía se puede prometer; inaproximabilidad por PCP.</li>
</ul>
<p>Y una conclusión transversal que vale para cualquier pregunta de complejidad: <strong>la dificultad de un problema no es una propiedad única</strong>. Un mismo problema puede ser intratable en tiempo secuencial, tratable con parámetro pequeño, paralelizable, aproximable dentro de un factor o exactamente resoluble en un caso especial estructurado. Elegir el eje correcto es la mitad del análisis.</p>
`,
      keyPoints: [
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
      traps: [
        "Confundir PSPACE con EXP: son clases distintas y PSPACE ⊆ EXP.",
        "Decir que todo problema en P se paraleliza bien.",
        "Suponer que el no determinismo da la misma ventaja en espacio que se conjetura en tiempo.",
        "Creer que FPT significa polinómico: el factor f(k) puede ser exponencial en el parámetro.",
        "Confundir el parámetro con el tamaño de la entrada al analizar un algoritmo parametrizado.",
        "Mezclar los ejes de tiempo, espacio y paralelismo en una misma respuesta."
      ],
      resources: [
        { type: "libro", title: "Introduction to the Theory of Computation", author: "Michael Sipser", note: "Capítulos 8 y 9 para espacio, PSPACE y la jerarquía de complejidad.", url: "" },
        { type: "libro", title: "Computational Complexity: A Modern Approach", author: "Arora & Barak", note: "El texto de referencia de complejidad avanzada: circuitos, PCP, jerarquías y desaleatorización. Gratuito en línea.", url: "" },
        { type: "libro", title: "Parameterized Algorithms", author: "Cygan et al.", note: "El texto moderno de complejidad parametrizada: kernelización, coloración por árbol y límites inferiores.", url: "" },
        { type: "libro", title: "Computers and Intractability", author: "Garey & Johnson", note: "Para el catálogo de problemas por clase y su ubicación en la jerarquía.", url: "" },
        { type: "paper", title: "The Complexity of Theorem-Proving Procedures", author: "Cook (1971)", note: "Además de NP-completitud, plantea el marco de las reducciones que sostiene toda la jerarquía.", url: "" },
        { type: "paper", title: "Nondeterministic Space is Closed Under Complement", author: "Immerman (1988) y Szelepcsényi (1987)", note: "Resultado célebre por resolver una conjetura abierta durante años por dos autores de forma independiente.", url: "" }
      ],
      quiz: [
        { q: "¿Qué afirma el teorema de Savitch?", options: ["Que P = NP", "Que NL ⊆ DSPACE(log²n): el no determinismo no añade más que un factor cuadrático en espacio", "Que NL = coNL", "Que PSPACE = EXP"], answer: 1, explain: "Es el contraste con el tiempo, donde se conjetura que el no determinismo sí añade potencia real." },
        { q: "¿Qué establece el teorema de Immerman-Szelepcsényi?", options: ["Que NP = coNP", "Que NL = coNL: el espacio logarítmico no determinista es cerrado bajo complemento", "Que PSPACE = NPSPACE", "Que L = NL"], answer: 1, explain: "Es una asimetría notable: para NP y coNP la igualdad es una conjetura abierta, mientras que en espacio logarítmico está demostrado." },
        { q: "¿Por qué los juegos generalizados de dos jugadores tienden a ser PSPACE-completos?", options: ["Por el gran número de estados", "Porque se corresponden con fórmulas de cuantificadores alternados: existe una jugada mía tal que para toda respuesta tuya existe...", "Porque los tableros son grandes", "Porque usan aleatoriedad"], answer: 1, explain: "La dificultad viene de la alternancia de cuantificadores, que es la estructura de TQBF." },
        { q: "¿Qué significa que un problema sea P-completo?", options: ["Que es el más difícil de la clase P, y sería paralelizable solo si NC = P; en la práctica es intrínsecamente secuencial", "Que requiere espacio exponencial", "Que no se puede resolver en tiempo polinomial", "Que admite una 2-aproximación"], answer: 0, explain: "La evaluación de circuitos es el ejemplo canónico: fácil en tiempo secuencial, sin paralelismo eficiente conocido." },
        { q: "Un problema tiene un algoritmo O(2^k · n), donde k es el tamaño de la solución. ¿Qué se concluye?", options: ["Que el problema es NP-duro y no hay nada que hacer", "Que es tratable con parámetro fijo: si k es pequeño en las instancias reales, el algoritmo es perfectamente usable", "Que es polinómico", "Que requiere espacio exponencial"], answer: 1, explain: "FPT no niega la dureza teórica: explota que el parámetro sea pequeño para resolver las instancias que importan." },
        { q: "Un problema está en P. ¿Se puede concluir que se paraleliza eficientemente?", options: ["Sí, todo P es paralelizable", "No: si es P-completo, sería paralelizable solo si NC = P; tiempo secuencial y paralelismo son ejes distintos", "Solo si es NP-duro", "Depende del lenguaje de programación"], answer: 1, explain: "Por eso conviene mantener separados los ejes de tiempo, espacio y paralelismo al razonar." }
      ]
    }
  ],
  books: [
    { type: "libro", title: "Introduction to Algorithms (CLRS)", author: "Cormen, Leiserson, Rivest & Stein", note: "El texto central. Para este programa, capítulos 3, 4, 8, 15, 16, 22-25 y 34.", url: "" },
    { type: "libro", title: "Introduction to the Theory of Computation", author: "Michael Sipser", note: "Para autómatas, decidibilidad y la parte estructural de P vs NP.", url: "" },
    { type: "libro", title: "Algorithm Design", author: "Kleinberg & Tardos", note: "El mejor texto para aprender a elegir técnica y a demostrar correctitud.", url: "" },
    { type: "libro", title: "Computers and Intractability", author: "Garey & Johnson", note: "Catálogo de referencia de problemas NP-completos.", url: "" },
    { type: "libro", title: "Open Data Structures", author: "Pat Morin", note: "Gratuito. Estructuras de datos con análisis claro y código.", url: "" },
    { type: "libro", title: "Randomized Algorithms", author: "Motwani & Raghavan", note: "El texto de referencia de algoritmos aleatorizados.", url: "" },
    { type: "libro", title: "Approximation Algorithms", author: "Vijay Vazirani", note: "Garantías de aproximación, PTAS y métodos primal-dual.", url: "" },
    { type: "libro", title: "Computational Complexity: A Modern Approach", author: "Arora & Barak", note: "Gratuito en línea. Circuitos, PCP, jerarquías y desaleatorización.", url: "" },
    { type: "libro", title: "Parameterized Algorithms", author: "Cygan et al.", note: "Complejidad parametrizada moderna: kernelización y límites inferiores.", url: "" }
  ],
  videos: [
    { type: "video", title: "6.006 Introduction to Algorithms", author: "MIT OpenCourseWare", note: "Base sólida: análisis, ordenación, estructuras, grafos y dinámica.", url: "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/" },
    { type: "video", title: "6.046 Design and Analysis of Algorithms", author: "MIT OpenCourseWare", note: "Nivel posgrado: flujos, aproximación, aleatorizados, NP-completitud.", url: "https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/" },
    { type: "video", title: "18.404 Theory of Computation", author: "MIT OpenCourseWare (Sipser)", note: "Autómatas, decidibilidad y complejidad con el autor del libro.", url: "https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/" }
  ],
  courses: [
    { type: "curso", title: "Algorithms Specialization", author: "Stanford / Coursera (Roughgarden)", note: "Dividido en grafos, dinámica, aproximación y NP-completitud. Los ejercicios son del nivel adecuado.", url: "" }
  ]
});
