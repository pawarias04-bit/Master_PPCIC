/* ============================================================
   Lecciones por unidad · DISEÑO Y ANÁLISIS DE ALGORITMOS (básica)
   Las unidades 1 y 6 ya tienen contenido (módulos cx-m1 y cx-m4,
   promovidos en Fase 2); aquí van las unidades 2 a 5.
   ============================================================ */
window.UNIT_LESSONS = window.UNIT_LESSONS || [];
window.UNIT_LESSONS.push({
  programSlug: "diseno-y-analisis-de-algoritmos",
  lessons: [

    /* ---------------- Unidad 2 ---------------- */
    {
      id: "daa-u2",
      unitNum: 2,
      title: "Ordenación y búsquedas",
      level: "intermedio",
      hours: 6,
      objectives: [
        "Demostrar la cota inferior Ω(n log n) para la ordenación por comparaciones.",
        "Comparar MergeSort, HeapSort, QuickSort y los métodos lineales por tiempo, espacio y estabilidad.",
        "Analizar la búsqueda binaria, los árboles binarios de búsqueda y la selección del k-ésimo elemento."
      ],
      lesson: `
<h4>2.1 Cota inferior para ordenar por comparaciones</h4>
<p>Un algoritmo de ordenación <strong>por comparaciones</strong> solo obtiene información comparando pares de elementos. Su comportamiento se representa con un <strong>árbol de decisión</strong>: cada nodo interno es una comparación y cada hoja, una permutación de la entrada. Como el algoritmo debe distinguir las n! permutaciones posibles, el árbol tiene al menos n! hojas, y un árbol binario con n! hojas tiene altura al menos log<sub>2</sub>(n!). Por la aproximación de Stirling, log<sub>2</sub>(n!) = Θ(n log n). Conclusión: <strong>todo algoritmo de ordenación por comparaciones hace Ω(n log n) comparaciones en el peor caso</strong>, y MergeSort y HeapSort son asintóticamente óptimos.</p>

<h4>2.2 MergeSort</h4>
<p>Divide y vencerás: parte el arreglo en dos mitades, ordena cada una recursivamente y las <strong>mezcla</strong> en tiempo lineal. La recurrencia T(n) = 2T(n/2) + Θ(n) da <strong>Θ(n log n) en todos los casos</strong>. Es <strong>estable</strong> (conserva el orden relativo de los iguales) y necesita Θ(n) de memoria auxiliar. Es la base de la ordenación externa (datos que no caben en memoria) y, combinado con inserción para tramos cortos, de Timsort, el algoritmo de Python y Java para objetos.</p>

<h4>2.3 HeapSort</h4>
<p>Un <strong>montículo binario máximo</strong> es un árbol casi completo, guardado en un arreglo, en el que cada padre es mayor o igual que sus hijos (con índices desde 0, los hijos de i están en 2i + 1 y 2i + 2). HeapSort construye el montículo y extrae el máximo n veces, colocándolo al final del arreglo.</p>
<ul>
  <li>Construir el montículo de abajo arriba cuesta <strong>O(n)</strong>, no O(n log n): la mayoría de los nodos están cerca de las hojas y bajan poco.</li>
  <li>Cada extracción restaura el montículo en O(log n). Total: <strong>O(n log n) en el peor caso</strong>.</li>
  <li>Ordena <strong>en el sitio</strong> (O(1) de memoria extra) pero <strong>no es estable</strong>.</li>
</ul>

<h4>2.4 QuickSort</h4>
<p>Elige un <strong>pivote</strong>, <strong>particiona</strong> el arreglo en menores y mayores que él (esquemas de Lomuto o de Hoare) y ordena recursivamente cada parte. No necesita mezcla.</p>
<ul>
  <li><strong>Peor caso Θ(n²):</strong> cuando el pivote es siempre el mínimo o el máximo, por ejemplo tomar el primer elemento de un arreglo ya ordenado.</li>
  <li><strong>Caso promedio Θ(n log n)</strong>, y con <strong>pivote aleatorio</strong> el tiempo esperado es O(n log n) para cualquier entrada.</li>
  <li>En el sitio, con pila esperada O(log n) (garantizada si se recursa primero sobre la parte menor), y <strong>no estable</strong>.</li>
</ul>
<p>En la práctica suele ser el más rápido por su buena localidad de caché. Las bibliotecas usan variantes híbridas, como introsort, que pasa a HeapSort si la recursión se hace demasiado profunda.</p>

<h4>2.5 Ordenación en tiempo lineal</h4>
<p>La cota Ω(n log n) solo afecta a los métodos por comparaciones. Si las claves tienen estructura, se puede bajar de ella:</p>
<ul>
  <li><strong>Counting sort:</strong> claves enteras en [0, k]; cuenta apariciones y calcula posiciones. Θ(n + k), estable.</li>
  <li><strong>Radix sort:</strong> ordena dígito a dígito, del menos al más significativo, con un método estable. Θ(d(n + k)) para d dígitos en base k.</li>
  <li><strong>Bucket sort:</strong> reparte en cubetas por rango; Θ(n) esperado si la entrada está uniformemente distribuida.</li>
</ul>
<table>
  <tr><th>Algoritmo</th><th>Mejor</th><th>Promedio</th><th>Peor</th><th>Memoria extra</th><th>Estable</th></tr>
  <tr><td>Inserción</td><td>n</td><td>n²</td><td>n²</td><td>O(1)</td><td>Sí</td></tr>
  <tr><td>MergeSort</td><td>n log n</td><td>n log n</td><td>n log n</td><td>O(n)</td><td>Sí</td></tr>
  <tr><td>HeapSort</td><td>n log n</td><td>n log n</td><td>n log n</td><td>O(1)</td><td>No</td></tr>
  <tr><td>QuickSort</td><td>n log n</td><td>n log n</td><td>n²</td><td>O(log n)</td><td>No</td></tr>
  <tr><td>Counting sort</td><td>n + k</td><td>n + k</td><td>n + k</td><td>O(n + k)</td><td>Sí</td></tr>
</table>

<h4>2.6 Búsqueda binaria</h4>
<p>En un arreglo <strong>ordenado</strong>, compara con el elemento central y descarta la mitad que no puede contener la clave: <strong>O(log n)</strong>. Lo difícil es escribirla bien. Se mantiene un invariante («si la clave está, está en [lo, hi]»), se calcula el centro como lo + (hi − lo)/2 para no desbordar y se cuidan los extremos. La variante más útil no busca igualdad, sino la <strong>primera posición</strong> cuyo valor es mayor o igual a la clave, porque responde también a «cuántos hay menores que x». La misma idea sirve para buscar sobre el espacio de respuestas de un problema monótono.</p>

<h4>2.7 Árboles binarios de búsqueda</h4>
<p>En un <strong>árbol binario de búsqueda</strong> (ABB), las claves del subárbol izquierdo son menores que la raíz y las del derecho, mayores. El recorrido en orden (inorden) da las claves ordenadas. Buscar, insertar y borrar cuestan <strong>O(h)</strong>, con h la altura. Borrar un nodo con dos hijos se hace sustituyéndolo por su sucesor (el mínimo del subárbol derecho).</p>
<p>El problema es que h puede ser n: insertar claves ya ordenadas produce una lista. Los <strong>árboles balanceados</strong> (AVL, rojinegros) mantienen h = O(log n) con rotaciones, y garantizan O(log n) por operación. Son la base de los mapas ordenados de las bibliotecas (TreeMap en Java, std::map en C++).</p>

<h4>2.8 Mediana y k-selección</h4>
<p>Encontrar el k-ésimo menor elemento no exige ordenar todo:</p>
<ul>
  <li><strong>Quickselect:</strong> particiona como QuickSort pero solo recursa en el lado que contiene la posición k. Tiempo esperado <strong>O(n)</strong> con pivote aleatorio, peor caso O(n²).</li>
  <li><strong>Mediana de medianas</strong> (Blum, Floyd, Pratt, Rivest, Tarjan): agrupa en bloques de 5, toma la mediana de cada bloque y, recursivamente, la mediana de esas medianas como pivote. Garantiza descartar una fracción constante, con T(n) ≤ T(n/5) + T(7n/10) + O(n), es decir, <strong>O(n) en el peor caso</strong>.</li>
</ul>
`,
      keyPoints: [
        "Árbol de decisión con n! hojas ⇒ toda ordenación por comparaciones es Ω(n log n).",
        "MergeSort: Θ(n log n) siempre, estable, Θ(n) de memoria extra.",
        "HeapSort: construir el montículo es O(n); total O(n log n) peor caso, en el sitio, no estable.",
        "QuickSort: Θ(n²) peor caso, Θ(n log n) promedio; con pivote aleatorio, O(n log n) esperado.",
        "Counting y radix sort bajan de n log n porque no comparan: Θ(n + k) y Θ(d(n + k)).",
        "Búsqueda binaria O(log n) sobre datos ordenados; ABB O(h), O(log n) solo si está balanceado.",
        "Selección: quickselect O(n) esperado; mediana de medianas O(n) peor caso."
      ],
      traps: [
        "Decir que counting sort contradice la cota Ω(n log n): esa cota es solo para ordenar por comparaciones.",
        "Afirmar que QuickSort es O(n log n) en el peor caso.",
        "Suponer que un ABB cualquiera da O(log n): sin balanceo puede degenerar en una lista.",
        "Calcular construir el montículo como O(n log n): con el método de abajo arriba es O(n)."
      ],
      resources: [
        { type: "libro", title: "Introduction to Algorithms", author: "Cormen, Leiserson, Rivest y Stein", note: "Bibliografía básica oficial. Capítulos 2 y 6 a 9 (ordenación, cota inferior, selección) y 12 (árboles binarios de búsqueda).", url: "" },
        { type: "libro", title: "Data Structures and Algorithms", author: "Aho, Hopcroft y Ullman", note: "Bibliografía básica oficial. Ordenación, árboles de búsqueda y montículos desde las estructuras de datos.", url: "" },
        { type: "video", title: "6.006 Introduction to Algorithms", author: "MIT OpenCourseWare", note: "Clases de ordenación, montículos, árboles binarios y balanceo.", url: "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/" }
      ],
      quiz: [
        { q: "¿Por qué toda ordenación por comparaciones necesita Ω(n log n) comparaciones en el peor caso?", options: ["Porque la recursión tiene profundidad log n", "Porque el árbol de decisión debe tener al menos n! hojas y su altura es al menos log₂(n!) = Θ(n log n)", "Porque hay que leer cada elemento log n veces", "Porque la mezcla de dos listas es lineal"], answer: 1, explain: "Cada permutación de la entrada debe llevar a una hoja distinta; un árbol binario con n! hojas tiene altura Ω(n log n)." },
        { q: "¿Cuándo alcanza QuickSort su peor caso Θ(n²)?", options: ["Cuando todos los elementos son distintos", "Cuando el pivote es siempre el mínimo o el máximo, por ejemplo el primer elemento de un arreglo ordenado", "Cuando n es potencia de 2", "Nunca: siempre es Θ(n log n)"], answer: 1, explain: "Con particiones de tamaño 0 y n − 1 la recurrencia es T(n) = T(n − 1) + Θ(n) = Θ(n²). El pivote aleatorio lo evita en esperanza." },
        { q: "¿Cuál de estos algoritmos es estable?", options: ["HeapSort", "QuickSort con partición de Lomuto", "MergeSort", "Selección directa sobre arreglos"], answer: 2, explain: "La mezcla de MergeSort toma el elemento de la mitad izquierda en caso de empate, conservando el orden relativo de los iguales." },
        { q: "¿Cuánto cuesta construir un montículo binario de n elementos con el método de abajo arriba?", options: ["O(log n)", "O(n)", "O(n log n)", "O(n²)"], answer: 1, explain: "La suma de alturas de los nodos es O(n): la mitad son hojas y no bajan, un cuarto baja como mucho un nivel, y así sucesivamente." },
        { q: "¿Qué garantiza el algoritmo de la mediana de medianas para la k-selección?", options: ["O(n log n) en el peor caso", "O(n) en el peor caso", "O(n) solo en promedio", "O(log n)"], answer: 1, explain: "El pivote elegido descarta al menos un 30% de los elementos, lo que da T(n) ≤ T(n/5) + T(7n/10) + O(n) = O(n)." },
        { q: "Se insertan las claves 1, 2, 3, …, n en este orden en un ABB sin balanceo. ¿Cuánto cuesta después buscar n?", options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"], answer: 2, explain: "Cada clave se cuelga a la derecha de la anterior: el árbol degenera en una lista de altura n." }
      ]
    },

    /* ---------------- Unidad 3 ---------------- */
    {
      id: "daa-u3",
      unitNum: 3,
      title: "Programación dinámica",
      level: "intermedio",
      hours: 5,
      objectives: [
        "Reconocer cuándo un problema admite programación dinámica y plantear su recurrencia.",
        "Resolver la multiplicación de una cadena de matrices y reconstruir la parentización óptima.",
        "Calcular la subsucesión común más larga y analizar su tiempo y espacio."
      ],
      lesson: `
<h4>3.1 Elementos de la programación dinámica</h4>
<p>La programación dinámica resuelve problemas de optimización combinando soluciones de subproblemas, como divide y vencerás, pero se aplica cuando <strong>los subproblemas se repiten</strong>. Necesita dos propiedades:</p>
<ul>
  <li><strong>Subestructura óptima:</strong> una solución óptima del problema contiene soluciones óptimas de sus subproblemas.</li>
  <li><strong>Subproblemas superpuestos:</strong> la recursión ingenua vuelve a resolver los mismos subproblemas muchas veces.</li>
</ul>
<p>El ejemplo mínimo es Fibonacci: la recursión directa F(n) = F(n − 1) + F(n − 2) tarda tiempo exponencial porque recalcula los mismos valores; guardándolos, basta tiempo lineal. Hay dos maneras de guardarlos:</p>
<ul>
  <li><strong>Memoización (descendente):</strong> se escribe la recursión y se guarda cada resultado la primera vez. Solo calcula los subproblemas que hacen falta.</li>
  <li><strong>Tabulación (ascendente):</strong> se rellena una tabla en un orden en que cada celda depende solo de celdas ya calculadas. Sin coste de recursión y a menudo permite ahorrar memoria.</li>
</ul>
<p>El método en cuatro pasos: caracterizar la estructura de una solución óptima, escribir la <strong>recurrencia</strong> de su valor, calcularla (memo o tabla) y <strong>reconstruir</strong> la solución guardando qué decisión dio el óptimo en cada celda. El tiempo es, en general, el número de subproblemas por el trabajo de cada uno.</p>

<h4>3.2 Multiplicación de una cadena de matrices</h4>
<p>Dadas A<sub>1</sub>, …, A<sub>n</sub>, donde A<sub>i</sub> tiene dimensiones p<sub>i−1</sub> × p<sub>i</sub>, el producto es el mismo para cualquier parentización, pero el coste no. Multiplicar una matriz p × q por una q × r cuesta p·q·r multiplicaciones escalares. Ejemplo con A (10 × 100), B (100 × 5) y C (5 × 50):</p>
<pre><code>(AB)C = 10*100*5 + 10*5*50   =  5 000 +  2 500 =  7 500
A(BC) = 100*5*50 + 10*100*50 = 25 000 + 50 000 = 75 000</code></pre>
<p>Diez veces más caro según el orden. Probar todas las parentizaciones es inviable, porque su número es un número de Catalan y crece exponencialmente. Sea m[i, j] el coste mínimo de calcular A<sub>i</sub>…A<sub>j</sub>. La última multiplicación parte la cadena en algún k:</p>
<pre><code>m[i, i] = 0
m[i, j] = min sobre i &lt;= k &lt; j de  m[i, k] + m[k+1, j] + p(i-1) * p(k) * p(j)</code></pre>
<p>Se rellena la tabla por longitud creciente de la subcadena y se guarda en s[i, j] el k ganador para reconstruir la parentización. Hay Θ(n²) subproblemas y cada uno prueba O(n) cortes: <strong>O(n³) de tiempo y Θ(n²) de espacio</strong>.</p>

<h4>3.3 Subsucesión común más larga</h4>
<p>Una <strong>subsucesión</strong> se obtiene borrando elementos sin cambiar el orden de los que quedan; a diferencia de una subcadena, no tiene que ser contigua. Dadas X = x<sub>1</sub>…x<sub>m</sub> e Y = y<sub>1</sub>…y<sub>n</sub>, sea c[i, j] la longitud de la subsucesión común más larga (SCML) de sus prefijos de longitud i y j:</p>
<pre><code>c[i, j] = 0                              si i = 0 o j = 0
c[i, j] = c[i-1, j-1] + 1                si x(i) = y(j)
c[i, j] = max( c[i-1, j], c[i, j-1] )    si x(i) != y(j)</code></pre>
<p>La tabla de (m + 1) × (n + 1) se rellena por filas en <strong>Θ(mn)</strong>, y la subsucesión se reconstruye recorriéndola hacia atrás desde c[m, n], siguiendo de qué celda vino cada valor. Ejemplo clásico: para X = ABCBDAB e Y = BDCABA la longitud es 4 (por ejemplo, BCBA). Si solo interesa la longitud, bastan dos filas: <strong>O(min(m, n)) de espacio</strong>. La SCML es la base de la herramienta diff y está emparentada con la distancia de edición y el alineamiento de secuencias en bioinformática.</p>

<h4>Pseudopolinómico no es polinómico</h4>
<p>Un aviso que aparece en los exámenes: la mochila 0/1 se resuelve por programación dinámica en O(nW), con W la capacidad. Parece polinómico, pero W se escribe con log W bits, así que el tiempo es <strong>exponencial en el tamaño de la entrada</strong>: es un algoritmo <strong>pseudopolinómico</strong>, y la mochila sigue siendo NP-completa (unidad 6).</p>
`,
      keyPoints: [
        "Programación dinámica = subestructura óptima + subproblemas superpuestos.",
        "Memoización (descendente, solo lo necesario) y tabulación (ascendente, sin recursión) tienen el mismo orden de tiempo.",
        "Tiempo ≈ número de subproblemas × trabajo por subproblema; guardar la decisión ganadora permite reconstruir la solución.",
        "Cadena de matrices: m[i,j] = min_k m[i,k] + m[k+1,j] + p(i−1)·p(k)·p(j); O(n³) tiempo, Θ(n²) espacio.",
        "El número de parentizaciones es de Catalan: exponencial.",
        "SCML: c[i,j] = c[i−1,j−1] + 1 si coinciden, si no máx(c[i−1,j], c[i,j−1]); Θ(mn).",
        "Mochila 0/1 en O(nW) es pseudopolinómica, no polinómica."
      ],
      traps: [
        "Confundir subsucesión (no contigua) con subcadena (contigua).",
        "Aplicar programación dinámica sin subproblemas repetidos: entonces basta divide y vencerás.",
        "Decir que la mochila 0/1 está en P porque hay un algoritmo O(nW).",
        "Olvidar guardar la decisión (k ganador o dirección) y no poder reconstruir la solución."
      ],
      resources: [
        { type: "libro", title: "Introduction to Algorithms", author: "Cormen, Leiserson, Rivest y Stein", note: "Bibliografía básica oficial. Capítulo 15: elementos de la programación dinámica, cadena de matrices y SCML.", url: "" },
        { type: "libro", title: "Algorithm Design", author: "Jon Kleinberg y Éva Tardos", note: "Bibliografía básica oficial. Capítulo 6, con muchos ejemplos de cómo plantear la recurrencia.", url: "" },
        { type: "video", title: "6.006 Introduction to Algorithms", author: "MIT OpenCourseWare", note: "Bloque de clases de programación dinámica con el método de los subproblemas.", url: "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/" }
      ],
      quiz: [
        { q: "¿Qué dos propiedades debe tener un problema para resolverlo con programación dinámica?", options: ["Ser lineal y tener solución única", "Subestructura óptima y subproblemas superpuestos", "Propiedad de elección voraz y subproblemas independientes", "Tener entrada ordenada y pesos positivos"], answer: 1, explain: "Sin subestructura óptima la recurrencia no da el óptimo; sin superposición no hay nada que reutilizar y basta divide y vencerás." },
        { q: "Con A (10 × 100), B (100 × 5) y C (5 × 50), ¿cuántas multiplicaciones escalares cuesta (AB)C?", options: ["7 500", "75 000", "50 000", "25 000"], answer: 0, explain: "AB cuesta 10·100·5 = 5 000 y da 10 × 5; por C cuesta 10·5·50 = 2 500. Total 7 500, frente a 75 000 de A(BC)." },
        { q: "¿Cuál es la complejidad del algoritmo de programación dinámica para la cadena de n matrices?", options: ["O(n)", "O(n²)", "O(n³)", "O(2ⁿ)"], answer: 2, explain: "Hay Θ(n²) pares (i, j) y para cada uno se prueban O(n) puntos de corte k." },
        { q: "En la recurrencia de la SCML, si x(i) = y(j), ¿cuánto vale c[i, j]?", options: ["máx(c[i−1, j], c[i, j−1])", "c[i−1, j−1] + 1", "c[i−1, j] + c[i, j−1]", "0"], answer: 1, explain: "El símbolo común puede terminar la subsucesión: se suma 1 a la mejor solución de los prefijos sin él." },
        { q: "¿Cuál es la longitud de la SCML de ABCBDAB y BDCABA?", options: ["3", "4", "5", "6"], answer: 1, explain: "Por ejemplo BCBA (o BDAB): la tabla de programación dinámica da c[7, 6] = 4." },
        { q: "La mochila 0/1 se resuelve en O(nW). ¿Por qué no prueba que esté en P?", options: ["Porque O(nW) es exponencial en n", "Porque W ocupa log W bits y O(nW) es exponencial en el tamaño de la entrada", "Porque el algoritmo no es correcto", "Porque solo vale para pesos negativos"], answer: 1, explain: "Es pseudopolinómico: polinómico en el valor numérico de W, no en su longitud en bits." }
      ]
    },

    /* ---------------- Unidad 4 ---------------- */
    {
      id: "daa-u4",
      unitNum: 4,
      title: "Algoritmos voraces (greedy)",
      level: "intermedio",
      hours: 4,
      objectives: [
        "Identificar cuándo una elección voraz conduce al óptimo y demostrarlo con un argumento de intercambio.",
        "Reconocer problemas donde la estrategia voraz falla y dar contraejemplos.",
        "Construir un código de Huffman y calcular su longitud esperada."
      ],
      lesson: `
<h4>4.1 La estrategia greedy</h4>
<p>Un algoritmo <strong>voraz</strong> construye la solución por pasos, eligiendo en cada uno la opción que parece mejor en ese momento y sin reconsiderarla. Es sencillo y rápido, pero solo da el óptimo si el problema tiene dos propiedades:</p>
<ul>
  <li><strong>Propiedad de elección voraz:</strong> existe una solución óptima que incluye la elección voraz.</li>
  <li><strong>Subestructura óptima:</strong> tras la elección, queda un subproblema del mismo tipo cuyo óptimo completa el óptimo global.</li>
</ul>
<p>La diferencia con la programación dinámica es que el voraz elige <em>antes</em> de resolver el subproblema y nunca compara alternativas. Por eso <strong>hay que demostrar que funciona</strong>. Las dos técnicas habituales son el <strong>argumento de intercambio</strong> (se toma una solución óptima y se cambia una de sus elecciones por la voraz sin empeorarla) y «el voraz siempre va por delante» (se demuestra por inducción que tras cada paso el voraz está al menos tan bien como cualquier otra solución). La teoría de <strong>matroides</strong> caracteriza una familia amplia de problemas donde el voraz siempre es óptimo.</p>

<h4>Ejemplo: selección de actividades</h4>
<p>Dadas actividades con hora de inicio y de fin, se quiere el mayor número de actividades compatibles (sin solaparse). La regla correcta es <strong>elegir siempre la que termina antes</strong> entre las compatibles con lo ya elegido; ordenando por hora de fin, el algoritmo es O(n log n). La prueba por intercambio: en cualquier solución óptima se puede sustituir su primera actividad por la que termina antes sin crear solapamientos. Otras reglas que parecen razonables fallan: la más corta primero o la que empieza antes no son óptimas.</p>

<h4>Cuándo falla</h4>
<ul>
  <li><strong>Mochila 0/1:</strong> capacidad 50 y objetos (valor, peso) = (60, 10), (100, 20), (120, 30). El voraz por valor/peso toma los dos primeros y obtiene 160; el óptimo es el segundo y el tercero, 220. En cambio, en la <strong>mochila fraccionaria</strong>, donde se puede tomar parte de un objeto, el voraz por valor/peso sí es óptimo.</li>
  <li><strong>Cambio de monedas:</strong> con monedas {1, 5, 10, 25} el voraz (la mayor moneda que quepa) es óptimo, pero con {1, 3, 4} y cantidad 6 da 4 + 1 + 1 (tres monedas) cuando 3 + 3 usa dos. Depende del sistema de monedas.</li>
</ul>
<p>Algoritmos voraces importantes de la unidad 5: Dijkstra (caminos mínimos), Prim y Kruskal (árbol generador mínimo).</p>

<h4>4.2 Códigos de Huffman</h4>
<p>Un <strong>código prefijo</strong> asigna a cada símbolo una cadena de bits tal que ninguna es prefijo de otra, lo que permite decodificar sin separadores leyendo de izquierda a derecha. Se representa con un árbol binario: los símbolos son las hojas y el código es el camino desde la raíz (0 a la izquierda, 1 a la derecha). Si el símbolo c aparece con frecuencia f(c) y está a profundidad d(c), el coste es la suma de f(c)·d(c).</p>
<p>El <strong>algoritmo de Huffman</strong> construye el árbol de coste mínimo: mete los símbolos en una cola de prioridad por frecuencia y, mientras quede más de un nodo, saca los <strong>dos menos frecuentes</strong>, los une bajo un nodo nuevo cuya frecuencia es la suma y lo devuelve a la cola. Con un montículo binario cuesta <strong>O(n log n)</strong>.</p>
<p>Ejemplo con frecuencias (en miles) a: 45, b: 13, c: 12, d: 16, e: 9, f: 5. Se unen f + e = 14, después c + b = 25, 14 + d = 30, 25 + 30 = 55 y, por último, a + 55 = 100:</p>
<table>
  <tr><th>Símbolo</th><th>a</th><th>b</th><th>c</th><th>d</th><th>e</th><th>f</th></tr>
  <tr><td>Frecuencia</td><td>45</td><td>13</td><td>12</td><td>16</td><td>9</td><td>5</td></tr>
  <tr><td>Código</td><td>0</td><td>101</td><td>100</td><td>111</td><td>1101</td><td>1100</td></tr>
</table>
<p>Coste: 45·1 + 13·3 + 12·3 + 16·3 + 9·4 + 5·4 = 224 mil bits, frente a 300 mil con un código fijo de 3 bits. Los símbolos más frecuentes reciben los códigos más cortos. La optimalidad se prueba por intercambio: los dos símbolos menos frecuentes pueden ser hermanos a máxima profundidad en algún árbol óptimo. Huffman es óptimo <strong>entre los códigos prefijo que codifican símbolo a símbolo</strong>; la codificación aritmética, que codifica secuencias, puede acercarse más a la entropía.</p>
`,
      keyPoints: [
        "Voraz: elige lo mejor ahora y no reconsidera; óptimo solo con propiedad de elección voraz + subestructura óptima.",
        "Se demuestra con argumento de intercambio o «el voraz va por delante»; los matroides garantizan su optimalidad.",
        "Selección de actividades: la que termina antes; O(n log n).",
        "Mochila fraccionaria: voraz óptimo. Mochila 0/1: el voraz falla (160 frente a 220).",
        "Monedas {1, 3, 4} y cantidad 6: el voraz usa 3 monedas, el óptimo 2.",
        "Huffman: unir siempre los dos menos frecuentes; O(n log n); óptimo entre códigos prefijo símbolo a símbolo.",
        "Código prefijo: ningún código es prefijo de otro, así que se decodifica sin ambigüedad."
      ],
      traps: [
        "Usar un voraz sin demostrar que funciona.",
        "Aplicar el voraz por valor/peso a la mochila 0/1.",
        "Elegir en selección de actividades la más corta o la que empieza antes.",
        "Creer que Huffman es óptimo frente a cualquier compresión: lo es entre códigos prefijo símbolo a símbolo."
      ],
      resources: [
        { type: "libro", title: "Introduction to Algorithms", author: "Cormen, Leiserson, Rivest y Stein", note: "Bibliografía básica oficial. Capítulo 16: selección de actividades, elementos de la estrategia voraz, Huffman y matroides.", url: "" },
        { type: "libro", title: "Algorithm Design", author: "Jon Kleinberg y Éva Tardos", note: "Bibliografía básica oficial. Capítulo 4, el mejor para aprender a demostrar que un voraz es óptimo.", url: "" },
        { type: "video", title: "6.046J Design and Analysis of Algorithms", author: "MIT OpenCourseWare", note: "Clases de algoritmos voraces y árbol generador mínimo.", url: "https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/" }
      ],
      quiz: [
        { q: "En el problema de selección de actividades, ¿qué regla voraz da siempre el óptimo?", options: ["Elegir la actividad más corta", "Elegir la que empieza antes", "Elegir la que termina antes entre las compatibles", "Elegir la que se solapa con menos actividades"], answer: 2, explain: "Terminar antes deja el máximo tiempo libre para el resto; el argumento de intercambio lo demuestra. Las otras reglas tienen contraejemplos." },
        { q: "Capacidad 50 y objetos (valor, peso): (60, 10), (100, 20), (120, 30). ¿Qué obtiene el voraz por valor/peso en la mochila 0/1?", options: ["220, el óptimo", "160, menos que el óptimo de 220", "180", "280"], answer: 1, explain: "Toma (60, 10) y (100, 20) por tener mejor proporción y ya no cabe el tercero: 160. El óptimo es (100, 20) + (120, 30) = 220." },
        { q: "Con monedas {1, 3, 4}, ¿cuántas monedas usa el algoritmo voraz para dar 6?", options: ["2", "3", "4", "6"], answer: 1, explain: "Toma 4, luego 1 y 1: tres monedas. El óptimo es 3 + 3, dos monedas." },
        { q: "¿Qué propiedad debe tener un código prefijo?", options: ["Todos los códigos tienen la misma longitud", "Ningún código es prefijo de otro", "Los códigos están ordenados alfabéticamente", "Cada código termina en 1"], answer: 1, explain: "Así, al leer los bits de izquierda a derecha, en cuanto se completa un código se sabe qué símbolo es, sin separadores." },
        { q: "En el algoritmo de Huffman, ¿qué nodos se unen en cada paso?", options: ["Los dos más frecuentes", "Los dos menos frecuentes", "El más y el menos frecuente", "Dos al azar"], answer: 1, explain: "Unir los menos frecuentes los deja en lo más profundo del árbol, que es donde menos cuesta tener códigos largos." },
        { q: "Con una cola de prioridad en montículo binario, ¿qué complejidad tiene construir el código de Huffman de n símbolos?", options: ["O(n)", "O(n log n)", "O(n²)", "O(2ⁿ)"], answer: 1, explain: "Se hacen n − 1 uniones, cada una con dos extracciones y una inserción de coste O(log n)." }
      ]
    },

    /* ---------------- Unidad 5 ---------------- */
    {
      id: "daa-u5",
      unitNum: 5,
      title: "Algoritmos en gráficas",
      level: "intermedio",
      hours: 7,
      objectives: [
        "Elegir la representación de una gráfica y recorrerla en profundidad y en amplitud.",
        "Calcular árboles generadores de peso mínimo y rutas más cortas con el algoritmo adecuado a los pesos.",
        "Calcular flujos máximos y explicar el teorema de flujo máximo y corte mínimo."
      ],
      lesson: `
<h4>5.1 Representación de gráficas</h4>
<p>Una gráfica G = (V, E) puede ser dirigida o no, y con o sin pesos. Dos representaciones:</p>
<table>
  <tr><th></th><th>Matriz de adyacencia</th><th>Listas de adyacencia</th></tr>
  <tr><td>Espacio</td><td>Θ(V²)</td><td>Θ(V + E)</td></tr>
  <tr><td>¿Existe la arista (u, v)?</td><td>O(1)</td><td>O(grado de u)</td></tr>
  <tr><td>Recorrer los vecinos de u</td><td>Θ(V)</td><td>Θ(grado de u)</td></tr>
  <tr><td>Conviene para</td><td>Gráficas densas</td><td>Gráficas dispersas (la mayoría)</td></tr>
</table>
<p>Con listas de adyacencia, recorrer toda la gráfica cuesta Θ(V + E); con matriz, Θ(V²).</p>

<h4>5.2 Búsquedas en amplitud y en profundidad</h4>
<p>La <strong>búsqueda en amplitud</strong> (BFS) explora por capas con una <strong>cola</strong>: primero los vecinos del origen, luego los vecinos de estos, etc. Cuesta O(V + E) y calcula las <strong>distancias en número de aristas</strong>, es decir, las rutas más cortas en gráficas sin pesos. También sirve para comprobar si una gráfica es bipartita.</p>
<p>La <strong>búsqueda en profundidad</strong> (DFS) avanza todo lo posible antes de retroceder, con recursión o una pila, y también cuesta O(V + E). Registra tiempos de descubrimiento y de finalización y clasifica las aristas en de árbol, de retroceso, de avance y cruzadas. Sus aplicaciones:</p>
<ul>
  <li><strong>Ciclos:</strong> una gráfica dirigida tiene un ciclo si y solo si la DFS encuentra una arista de retroceso.</li>
  <li><strong>Orden topológico:</strong> en una gráfica dirigida acíclica, ordenar los vértices por tiempo de finalización decreciente da un orden en que toda arista va hacia delante.</li>
  <li><strong>Componentes fuertemente conexas:</strong> con dos DFS (Kosaraju) o una (Tarjan), en O(V + E).</li>
</ul>

<h4>5.3 Árbol generador de peso mínimo</h4>
<p>En una gráfica no dirigida, conexa y con pesos, un <strong>árbol generador de peso mínimo</strong> conecta todos los vértices con V − 1 aristas de peso total mínimo. Los dos algoritmos clásicos son voraces y se justifican con la <strong>propiedad del corte</strong>: para cualquier partición de los vértices en dos grupos, la arista más ligera que cruza entre ellos pertenece a algún árbol mínimo.</p>
<ul>
  <li><strong>Kruskal:</strong> ordena las aristas por peso y añade cada una si no forma ciclo, lo que se comprueba con <strong>unión-búsqueda</strong> (conjuntos disjuntos). O(E log E) = O(E log V).</li>
  <li><strong>Prim:</strong> hace crecer un único árbol desde un vértice, añadiendo siempre la arista más ligera que sale de él, con una cola de prioridad. O(E log V) con montículo binario, u O(E + V log V) con montículo de Fibonacci.</li>
</ul>

<h4>5.4 La ruta más corta</h4>
<table>
  <tr><th>Algoritmo</th><th>Caso</th><th>Tiempo</th></tr>
  <tr><td>BFS</td><td>Sin pesos</td><td>O(V + E)</td></tr>
  <tr><td>Dijkstra</td><td>Pesos <strong>no negativos</strong>, un origen</td><td>O((V + E) log V) con montículo binario</td></tr>
  <tr><td>Bellman-Ford</td><td>Pesos negativos permitidos, un origen; detecta ciclos negativos</td><td>O(VE)</td></tr>
  <tr><td>Por orden topológico</td><td>Gráfica dirigida acíclica, cualquier peso</td><td>O(V + E)</td></tr>
  <tr><td>Floyd-Warshall</td><td>Todos los pares (programación dinámica)</td><td>O(V³)</td></tr>
</table>
<p>Todos se basan en la <strong>relajación</strong>: si d[u] + w(u, v) &lt; d[v], se mejora d[v]. Dijkstra es voraz: fija definitivamente el vértice no visitado con menor distancia, y eso solo es correcto si no hay pesos negativos, porque con ellos un camino más largo podría resultar más barato después. Bellman-Ford relaja todas las aristas V − 1 veces; si una pasada más todavía mejora algo, hay un ciclo de peso negativo y la ruta más corta no está definida.</p>

<h4>5.5 Flujos en redes</h4>
<p>Una <strong>red de flujo</strong> es una gráfica dirigida con una capacidad en cada arista, una fuente s y un sumidero t. Un flujo respeta las capacidades y se conserva en cada vértice intermedio (lo que entra es igual a lo que sale). Se busca el <strong>flujo máximo</strong> de s a t.</p>
<p>El método de <strong>Ford-Fulkerson</strong> mantiene la <strong>red residual</strong> (cuánto más se puede enviar por cada arista, y cuánto se puede «devolver» por la arista inversa) y, mientras exista un <strong>camino aumentante</strong> de s a t en ella, envía por él tanto flujo como permita su arista más estrecha. Si los caminos se buscan con BFS (<strong>Edmonds-Karp</strong>), el algoritmo termina en <strong>O(VE²)</strong>. Con capacidades enteras, el flujo máximo es entero.</p>
<p>El resultado central es el <strong>teorema de flujo máximo y corte mínimo</strong>: el valor del flujo máximo es igual a la capacidad mínima de un corte que separe s de t. Cuando no quedan caminos aumentantes, los vértices alcanzables desde s en la red residual definen ese corte mínimo. Aplicaciones: el <strong>emparejamiento máximo en gráficas bipartitas</strong> (se añaden una fuente y un sumidero con capacidades 1), la asignación de recursos y la segmentación de imágenes.</p>
`,
      keyPoints: [
        "Listas de adyacencia Θ(V + E) para gráficas dispersas; matriz Θ(V²) para densas o consultas O(1).",
        "BFS con cola: O(V + E) y distancias en aristas. DFS: O(V + E), ciclos, orden topológico, componentes fuertes.",
        "Árbol mínimo por la propiedad del corte: Kruskal con unión-búsqueda O(E log V), Prim con cola de prioridad O(E log V).",
        "Dijkstra solo con pesos no negativos; Bellman-Ford O(VE) admite negativos y detecta ciclos negativos.",
        "Gráficas acíclicas: rutas más cortas en O(V + E) por orden topológico; todos los pares con Floyd-Warshall O(V³).",
        "Ford-Fulkerson con caminos aumentantes en la red residual; con BFS (Edmonds-Karp) O(VE²).",
        "Flujo máximo = capacidad del corte mínimo; con capacidades enteras el flujo máximo es entero."
      ],
      traps: [
        "Usar Dijkstra con aristas de peso negativo.",
        "Creer que BFS da rutas más cortas en gráficas con pesos distintos.",
        "Olvidar las aristas inversas de la red residual, que permiten deshacer flujo.",
        "Hablar de orden topológico en una gráfica con ciclos: solo existe en gráficas dirigidas acíclicas."
      ],
      resources: [
        { type: "libro", title: "Introduction to Algorithms", author: "Cormen, Leiserson, Rivest y Stein", note: "Bibliografía básica oficial. Capítulos 22 a 26: recorridos, árbol mínimo, rutas más cortas y flujo máximo.", url: "" },
        { type: "libro", title: "Algorithm Design", author: "Jon Kleinberg y Éva Tardos", note: "Bibliografía básica oficial. Capítulos 3 (gráficas) y 7 (flujos en redes y sus aplicaciones).", url: "" },
        { type: "libro", title: "Graph Theory with Applications", author: "J. A. Bondy y U. S. R. Murty", note: "Bibliografía complementaria oficial. Fundamentos de teoría de gráficas.", url: "" },
        { type: "video", title: "6.006 Introduction to Algorithms", author: "MIT OpenCourseWare", note: "Clases de BFS, DFS, Dijkstra y Bellman-Ford.", url: "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/" }
      ],
      quiz: [
        { q: "Para una gráfica dispersa con V vértices y E aristas, ¿qué representación ocupa menos espacio?", options: ["Matriz de adyacencia, Θ(V²)", "Listas de adyacencia, Θ(V + E)", "Matriz de incidencia, Θ(V·E)", "Ocupan lo mismo"], answer: 1, explain: "Las listas guardan solo las aristas que existen; la matriz reserva V² celdas aunque casi todas estén vacías." },
        { q: "¿Qué calcula la búsqueda en amplitud (BFS) desde un vértice origen?", options: ["El árbol generador mínimo", "Las distancias en número de aristas", "Las rutas más cortas con cualquier peso", "Un orden topológico"], answer: 1, explain: "BFS visita por capas: la capa de un vértice es su distancia en aristas al origen, que es la ruta más corta si no hay pesos." },
        { q: "Una gráfica tiene aristas con peso negativo pero ningún ciclo negativo. ¿Qué algoritmo de un solo origen es correcto?", options: ["Dijkstra", "Bellman-Ford", "Prim", "BFS"], answer: 1, explain: "Dijkstra fija vértices de forma voraz y puede equivocarse con pesos negativos; Bellman-Ford relaja todas las aristas V − 1 veces." },
        { q: "¿Qué estructura de datos usa el algoritmo de Kruskal para detectar si una arista forma ciclo?", options: ["Una pila", "Unión-búsqueda (conjuntos disjuntos)", "Una tabla hash de aristas", "Una matriz de adyacencia"], answer: 1, explain: "Una arista forma ciclo si sus extremos ya están en el mismo componente, algo que unión-búsqueda responde casi en tiempo constante." },
        { q: "¿Qué afirma el teorema de flujo máximo y corte mínimo?", options: ["Que el flujo máximo es igual a la suma de todas las capacidades", "Que el valor del flujo máximo es igual a la capacidad mínima de un corte que separa la fuente del sumidero", "Que todo corte tiene la misma capacidad", "Que el flujo máximo solo existe con capacidades enteras"], answer: 1, explain: "Ningún flujo puede superar la capacidad de un corte, y Ford-Fulkerson termina con un flujo que satura uno de ellos." },
        { q: "¿Cómo se obtiene un orden topológico con la búsqueda en profundidad?", options: ["Por tiempo de descubrimiento creciente", "Por tiempo de finalización decreciente, en una gráfica dirigida acíclica", "Por grado de entrada creciente, en cualquier gráfica", "Por distancia al origen"], answer: 1, explain: "En una gráfica acíclica, si hay arista u → v, v termina antes que u; ordenar por finalización decreciente pone u antes que v." }
      ]
    }
  ]
});
