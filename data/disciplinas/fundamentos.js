/* ============================================================
   Disciplina 5 — Fundamentos teóricos y aplicaciones avanzadas
   ============================================================ */
window.CURRICULUM = window.CURRICULUM || { meta: {}, disciplines: [] };
window.CURRICULUM.disciplines.push({
  id: "fundamentos",
  name: "Fundamentos teóricos y aplicaciones avanzadas",
  short: "Fundamentos",
  icon: "∑",
  color: "#ff7ab8",
  blurb: "Las bases matemáticas y teóricas del programa: álgebra lineal, matemática discreta y lógica, probabilidad y estadística, y teoría de la computación. Es el sustrato de todo lo demás.",
  why: "El perfil de egreso menciona 'las bases teóricas y los métodos experimentales'. Aquí es donde el examen comprueba si puedes demostrar en lugar de afirmar, y si sabes qué significa estadísticamente un resultado experimental. Es el área que más arrastra al resto: sin álgebra lineal no hay gráficos ni aprendizaje automático; sin probabilidad no hay evaluación de experimentos.",
  guide: "No intentes memorizar teoremas: aprende a usarlos. Practica demostraciones por inducción y por contradicción hasta que salgan solas, y resuelve problemas de probabilidad condicional con la fórmula de Bayes escrito a mano. Son los dos puntos donde se pierden más puntos por prisa.",
  route: [
    { title: "Álgebra lineal", detail: "Matrices, transformaciones, autovalores y descomposiciones. El lenguaje de los datos y de los gráficos." },
    { title: "Discreta, lógica y demostración", detail: "Conteo, relaciones, lógica proposicional y de predicados, y las técnicas de prueba." },
    { title: "Probabilidad y estadística", detail: "Probabilidad condicional, variables aleatorias, estimación e inferencia. Los métodos experimentales." },
    { title: "Teoría de la computación", detail: "Autómatas, lenguajes formales, decidibilidad y el puente hacia la complejidad." },
    { title: "Cálculo y optimización", detail: "Gradiente, convexidad y Lagrange. El lenguaje en que se expresa el entrenamiento de modelos." },
    { title: "Análisis numérico", detail: "IEEE 754, cancelación catastrófica y condicionamiento. Por qué las fórmulas correctas fallan en una máquina." },
    { title: "Grafos y combinatoria", detail: "Planaridad, coloreo, Ramsey y espectro. Las cotas estructurales que deciden la dificultad." },
    { title: "Fundamentos del aprendizaje automático", detail: "Sesgo-varianza, fuga de datos y métricas. Los métodos experimentales aplicados con rigor." },
    { title: "Lenguajes formales y autómatas", detail: "De las expresiones regulares a las máquinas de Turing: autómatas, gramáticas, jerarquía de Chomsky y lemas de bombeo." },
    { title: "Lógica computacional y verificación", detail: "Cálculo proposicional y de predicados, lógica modal, programación lógica, SAT, demostración automática y verificación de modelos." }
  ],
  modules: [
    {
      id: "fd-m1",
      title: "Álgebra lineal para computación",
      level: "base",
      hours: 5,
      objectives: [
        "Interpretar una matriz como transformación lineal y no como una tabla de números.",
        "Calcular rango, determinante, autovalores y diagonalización.",
        "Explicar qué aporta cada descomposición (LU, QR, SVD) y por qué importa la estabilidad numérica."
      ],
      lesson: `
<h4>Una matriz es una transformación</h4>
<p>La lectura que hay que adoptar: la matriz A de m×n transforma vectores de R^n en vectores de R^m. Sus columnas son <strong>las imágenes de los vectores de la base canónica</strong>. Toda la teoría se entiende desde ahí:</p>
<ul>
  <li><strong>Espacio columna (imagen):</strong> todos los vectores que A puede alcanzar. Si b no está en él, el sistema Ax = b no tiene solución.</li>
  <li><strong>Espacio nulo (kernel):</strong> los vectores que A envía a cero. Si contiene algo más que el vector nulo, A no es inyectiva: información se pierde.</li>
  <li><strong>Rango:</strong> dimensión de la imagen = dimensión del espacio columna = número de filas linealmente independientes.</li>
  <li><strong>Teorema de la dimensión:</strong> rango + nulidad = n (número de columnas).</li>
</ul>

<h4>Sistemas lineales y los cuatro casos</h4>
<p>Un sistema Ax = b puede ser:</p>
<table>
  <tr><th>Situación</th><th>Condición</th><th>Caso</th></tr>
  <tr><td>Solución única</td><td>rango(A) = rango([A|b]) = n</td><td>Determinado</td></tr>
  <tr><td>Infinitas soluciones</td><td>rango(A) = rango([A|b]) &lt; n</td><td>Subdeterminado; hay grados de libertad</td></tr>
  <tr><td>Ninguna solución</td><td>rango(A) &lt; rango([A|b])</td><td>Incompatible; se busca solución por mínimos cuadrados</td></tr>
</table>
<p>La eliminación gaussiana con pivoteo parcial es el método directo; el pivoteo es imprescindible porque sin él los errores de redondeo pueden dominar. El coste es Θ(n³) para matrices densas.</p>

<h4>Espacios vectoriales, base y ortogonalidad</h4>
<p>Un conjunto es <strong>linealmente independiente</strong> si ninguna combinación no trivial da cero. Una <strong>base</strong> es un conjunto independiente que genera todo el espacio. La <strong>dimensión</strong> es el número de elementos de cualquier base.</p>
<p>La ortogonalidad es lo que hace todo fácil: si los vectores son ortogonales, las proyecciones se calculan con productos internos sin resolver sistemas. De ahí el interés de las bases ortonormales y de Gram-Schmidt. La <strong>proyección ortogonal</strong> de b sobre el subespacio generado por las columnas de A es la solución que minimiza el error:</p>
<pre><code>Solucion de minimos cuadrados:  x = (A^T A)^(-1) A^T b
Interpretacion: se resuelve A^T(Ax - b) = 0, es decir,
el residuo es ortogonal al espacio columna.</code></pre>

<h4>Autovalores, autovectores y diagonalización</h4>
<p>Un <strong>autovector</strong> v de A cumple Av = λv: la transformación solo lo escala, no lo gira. Se calculan resolviendo det(A − λI) = 0, el polinomio característico.</p>
<p>A es <strong>diagonalizable</strong> si tiene n autovectores linealmente independientes: A = PDP⁻¹, con D diagonal de autovalores. Consecuencias que se preguntan:</p>
<ul>
  <li>Las potencias se calculan fácil: A^k = PD^k P⁻¹. De aquí sale la dinámica de cadenas de Markov.</li>
  <li>Una matriz <strong>simétrica real</strong> tiene autovalores reales y autovectores ortogonales: siempre es diagonalizable ortogonalmente, A = QDQᵀ.</li>
  <li>El <strong>espectro</strong> (conjunto de autovalores) determina la estabilidad de sistemas dinámicos y la convergencia de métodos iterativos.</li>
</ul>

<h4>Descomposiciones: para qué sirve cada una</h4>
<table>
  <tr><th>Descomposición</th><th>Qué da</th><th>Uso típico</th></tr>
  <tr><td>LU</td><td>A = LU (con pivoteo PA = LU)</td><td>Resolver varios sistemas con la misma A barato: una factorización, muchas sustituciones Θ(n²)</td></tr>
  <tr><td>QR</td><td>A = QR, Q ortogonal, R triangular</td><td>Mínimos cuadrados numéricamente estables y cálculo de autovalores</td></tr>
  <tr><td>Cholesky</td><td>A = LLᵀ para A simétrica definida positiva</td><td>La mitad del coste de LU; aparece en regresión y optimización</td></tr>
  <tr><td>SVD</td><td>A = UΣVᵀ</td><td>El más general: rango, compresión, reducción de dimensionalidad, pseudoinversa</td></tr>
  <tr><td>Espectral</td><td>A = QΛQᵀ para A simétrica</td><td>Análisis de componentes principales, grafos y sistemas dinámicos</td></tr>
</table>
<p>La <strong>SVD</strong> merece atención especial: los valores singulares son las raíces de los autovalores de AᵀA, siempre no negativos, y su número distinto de cero es el rango. Truncar los valores singulares pequeños da la mejor aproximación de rango k en norma de Frobenius (teorema de Eckart-Young), que es exactamente el fundamento de la compresión y del análisis de componentes principales.</p>

<h4>Estabilidad numérica</h4>
<p>El <strong>número de condición</strong> κ(A) = ‖A‖·‖A⁻¹‖ mide cuánto amplifica A los errores relativos de la entrada. Con κ = 10¹² en doble precisión (16 dígitos), se pierden doce dígitos: el resultado no tiene ningún dígito fiable. Regla práctica: <strong>nunca calcular la inversa explícitamente</strong> para resolver un sistema; se factoriza. Y preferir métodos estables (QR) sobre los inestables (ecuaciones normales), aunque cuesten algo más.</p>
`,
      keyPoints: [
        "Ax = b tiene solución si y solo si b está en el espacio columna de A.",
        "rango + nulidad = n (número de columnas).",
        "Sistema compatible determinado si rango(A) = rango([A|b]) = n.",
        "Mínimos cuadrados: x = (AᵀA)⁻¹Aᵀb; el residuo es ortogonal al espacio columna.",
        "A = PDP⁻¹ permite calcular A^k y estudiar la dinámica.",
        "Matriz simétrica real: autovalores reales y autovectores ortogonales.",
        "SVD da rango, mejor aproximación de rango k y base de la compresión y de PCA.",
        "Número de condición alto = pérdida de precisión; no invertir matrices explícitamente."
      ],
      traps: [
        "Confundir rango con número de filas o de columnas.",
        "Olvidar que autovalores pueden ser complejos en matrices no simétricas.",
        "Calcular (AᵀA)⁻¹Aᵀb cuando AᵀA es mal condicionada: usar QR.",
        "Suponer que toda matriz cuadrada es diagonalizable.",
        "Confundir valores singulares (siempre ≥ 0) con autovalores (pueden ser negativos).",
        "Usar el determinante para decidir si un sistema es resoluble numéricamente: el determinante no mide condicionamiento."
      ],
      resources: [
        { type: "libro", title: "Linear Algebra and Its Applications", author: "Gilbert Strang", note: "El texto estándar. Sus clases en MIT OpenCourseWare cubren exactamente este temario.", url: "" },
        { type: "libro", title: "Introduction to Linear Algebra", author: "Gilbert Strang", note: "Versión introductoria del mismo autor, más accesible si necesitas reconstruir bases.", url: "" },
        { type: "libro", title: "Numerical Linear Algebra", author: "Trefethen & Bau", note: "Para entender estabilidad, condicionamiento y por qué cada descomposición existe. Excelente y breve.", url: "" },
        { type: "video", title: "18.06 Linear Algebra", author: "Gilbert Strang, MIT OpenCourseWare", note: "Curso completo. Las clases sobre SVD y proyecciones son las más rentables para este programa.", url: "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/" }
      ],
      quiz: [
        { q: "Una matriz A de 5×7 tiene rango 3. ¿Cuál es la dimensión de su espacio nulo?", options: ["2", "3", "4", "7"], answer: 2, explain: "Nulidad = n − rango = 7 − 3 = 4, donde n es el número de columnas." },
        { q: "¿Cuándo tiene el sistema Ax = b infinitas soluciones?", options: ["Cuando rango(A) = rango([A|b]) = n", "Cuando rango(A) = rango([A|b]) &lt; n", "Cuando rango(A) &lt; rango([A|b])", "Cuando A es cuadrada"], answer: 1, explain: "Si los rangos coinciden hay solución, y si el rango es menor que el número de incógnitas quedan grados de libertad: infinitas soluciones." },
        { q: "¿Por qué se prefiere QR a las ecuaciones normales para mínimos cuadrados?", options: ["Porque es más rápido", "Porque evita elevar al cuadrado el número de condición y es numéricamente más estable", "Porque no requiere ortogonalidad", "Porque da solución exacta siempre"], answer: 1, explain: "Formar AᵀA eleva κ(A) al cuadrado, lo que puede destruir la precisión. QR trabaja con la matriz original." },
        { q: "El teorema de Eckart-Young se relaciona con la SVD porque:", options: ["Calcula autovalores complejos", "Afirma que truncar los valores singulares pequeños da la mejor aproximación de rango k", "Demuestra que toda matriz es invertible", "Relaciona determinante y traza"], answer: 1, explain: "Es el fundamento de la compresión de datos y del análisis de componentes principales: la mejor aproximación de bajo rango se obtiene truncando la SVD." },
        { q: "Una matriz tiene número de condición 10¹⁰ y se resuelve en doble precisión. ¿Qué se espera?", options: ["Resultado exacto", "Pérdida de unos diez dígitos de precisión: el resultado puede no tener dígitos fiables", "El método falla siempre", "El error depende solo del tamaño de la matriz"], answer: 1, explain: "El condicionamiento amplifica el error relativo de la entrada. Con κ = 10¹⁰ y 16 dígitos disponibles, quedan unos seis dígitos fiables en el mejor caso." }
      ]
    },
    {
      id: "fd-m2",
      title: "Matemática discreta, lógica y técnicas de demostración",
      level: "base",
      hours: 5,
      objectives: [
        "Aplicar inducción, contradicción y contrapositiva con rigor formal.",
        "Resolver problemas de conteo y usar el principio del palomar.",
        "Traducir enunciados a lógica de predicados y negarlos correctamente."
      ],
      lesson: `
<h4>Lógica proposicional</h4>
<p>Conectivas: negación (¬), conjunción (∧), disyunción (∨), implicación (→) y bicondicional (↔). Las equivalencias que se usan todo el tiempo:</p>
<pre><code>p -> q   ===   ¬q -> ¬p          (contrapositiva, EQUIVALENTE)
p -> q   =/=   q -> p            (reciproca, NO equivalente)
p -> q   =/=   ¬p -> ¬q          (inversa, NO equivalente)
p -> q   ===   ¬p v q            (definicion de la implicacion)
¬(p ^ q) ===   ¬p v ¬q           (De Morgan)
¬(p v q) ===   ¬p ^ ¬q           (De Morgan)
¬(p -> q) ===  p ^ ¬q            (negacion de implicacion: muy usada)</code></pre>
<p>La confusión entre una implicación y su recíproca es el error lógico más frecuente. "Si llueve, la calle está mojada" no implica "si la calle está mojada, llueve".</p>

<h4>Lógica de predicados y cuantificadores</h4>
<p>La negación de cuantificadores sigue una regla mecánica: se intercambian y se niega el predicado.</p>
<pre><code>¬(para todo x, P(x))       ===   existe x tal que ¬P(x)
¬(existe x tal que P(x))   ===   para todo x, ¬P(x)

Ejemplo de examen:
"Todo estudiante aprobo alguna materia"
  = para todo e, existe m : Aprobo(e, m)
Su negacion:
  = existe e tal que para todo m, ¬Aprobo(e, m)
  = "Hay un estudiante que no aprobo ninguna materia"</code></pre>
<p>El orden de cuantificadores distintos <strong>no se puede intercambiar</strong>: "para todo x existe y" (y puede depender de x) es más débil que "existe y para todo x" (el mismo y sirve para todos).</p>

<h4>Técnicas de demostración</h4>
<table>
  <tr><th>Técnica</th><th>Estructura</th><th>Cuándo conviene</th></tr>
  <tr><td>Directa</td><td>Suponer p, deducir q</td><td>Cuando la cadena de deducción es natural</td></tr>
  <tr><td>Contrapositiva</td><td>Suponer ¬q, deducir ¬p</td><td>Cuando ¬q da más información que p</td></tr>
  <tr><td>Contradicción</td><td>Suponer p ∧ ¬q, llegar a ⊥</td><td>Para demostrar que algo NO existe o NO es cierto</td></tr>
  <tr><td>Inducción</td><td>Caso base + paso inductivo</td><td>Afirmaciones sobre enteros, estructuras recursivas</td></tr>
  <tr><td>Inducción fuerte</td><td>Se supone cierto para todo k &lt; n</td><td>Cuando el paso necesita más que el caso n−1</td></tr>
  <tr><td>Constructiva</td><td>Se exhibe el objeto</td><td>Para demostrar existencia</td></tr>
  <tr><td>Por casos</td><td>Se cubren todos los casos exhaustivamente</td><td>Cuando la estructura se ramifica pronto</td></tr>
</table>
<p>La inducción es la técnica más preguntada. Estructura obligatoria, y omitir el caso base es un error penalizado:</p>
<pre><code>Afirmacion: suma de 1 a n de i = n(n+1)/2

Caso base (n = 1): 1 = 1(2)/2 = 1. Correcto.
Hipotesis inductiva: se supone cierto para n.
Paso inductivo: hay que probar para n+1.
  suma de 1 a n+1 = (suma de 1 a n) + (n+1)
                  = n(n+1)/2 + (n+1)              [por hipotesis]
                  = (n+1)(n/2 + 1)
                  = (n+1)(n+2)/2                  [forma requerida]
Conclusion: cierto para todo n >= 1.</code></pre>
<div class="callout"><div class="ct">Cuidado con el caso base en inducción fuerte</div><p>En algunos problemas hacen falta <strong>dos</strong> casos base. Ejemplo clásico: demostrar que todo entero n ≥ 2 se factoriza en primos usando el paso inductivo que distingue entre n+1 primo y compuesto: si es compuesto, se descompone en dos factores <em>menores</em>, y si el menor es 1 o 2 el argumento necesita el caso base correspondiente. Omitirlo invalida la prueba.</p></div>

<h4>Conteo</h4>
<ul>
  <li><strong>Principio del producto:</strong> si una tarea tiene m formas y otra n independientes, hay m·n formas de hacerlas en secuencia.</li>
  <li><strong>Principio de la suma:</strong> si son alternativas mutuamente excluyentes, se suman.</li>
  <li><strong>Permutaciones:</strong> P(n,k) = n!/(n−k)! — importa el orden sin repetición.</li>
  <li><strong>Combinaciones:</strong> C(n,k) = n!/(k!(n−k)!) — no importa el orden. Es el número de subconjuntos de tamaño k.</li>
  <li><strong>Con repetición:</strong> combinaciones con repetición = C(n+k−1, k). El truco de las barras y estrellas.</li>
  <li><strong>Principio de inclusión-exclusión:</strong> |A ∪ B| = |A| + |B| − |A ∩ B|, generalizable a más conjuntos alternando signos.</li>
  <li><strong>Principio del palomar:</strong> si se reparten n objetos en m cajas y n &gt; m, alguna caja tiene al menos dos. Generalización: alguna caja tiene al menos ⌈n/m⌉.</li>
</ul>
<p>El principio del palomar se pregunta mucho porque permite demostraciones de existencia sin construir nada. Ejemplo: en cualquier grupo de 13 personas, al menos dos cumplen años el mismo mes (13 &gt; 12).</p>
`,
      keyPoints: [
        "Contrapositiva equivalente; recíproca e inversa no lo son.",
        "p→q ≡ ¬p ∨ q; ¬(p→q) ≡ p ∧ ¬q.",
        "¬∀x P(x) ≡ ∃x ¬P(x) y viceversa. El orden de cuantificadores distintos no se intercambia.",
        "Inducción requiere caso base explícito, hipótesis y paso; a veces hacen falta dos casos base.",
        "P(n,k) = n!/(n−k)!; C(n,k) = n!/(k!(n−k)!).",
        "Palomar: n objetos en m cajas con n &gt; m ⇒ alguna caja tiene ⌈n/m⌉ o más.",
        "Inclusión-exclusión alterna signos."
      ],
      traps: [
        "Demostrar la recíproca creyendo demostrar la implicación.",
        "Omitir el caso base en la inducción o no declarar la hipótesis inductiva.",
        "Negar mal un cuantificador anidado (sobre todo al intercambiar ∀ y ∃).",
        "Usar permutaciones cuando el orden no importa o combinaciones cuando sí importa.",
        "Confundir el número de subconjuntos (2^n) con el de subconjuntos de tamaño k (C(n,k)).",
        "Aplicar el palomar sin justificar que n &gt; m."
      ],
      resources: [
        { type: "libro", title: "Discrete Mathematics and Its Applications", author: "Kenneth Rosen", note: "El texto estándar del área. Los capítulos de lógica, inducción y conteo son el núcleo preguntable.", url: "" },
        { type: "libro", title: "Mathematics for Computer Science", author: "Lehman, Leighton & Meyer", note: "Gratuito del MIT. Excelente en inducción y demostraciones; más riguroso que Rosen en la parte formal.", url: "https://courses.csail.mit.edu/6.042/spring18/mcs.pdf" },
        { type: "libro", title: "Concrete Mathematics", author: "Graham, Knuth & Patashnik", note: "Para quien quiera dominar sumatorias y recurrencias a fondo. Exigente.", url: "" },
        { type: "video", title: "6.042J Mathematics for Computer Science", author: "MIT OpenCourseWare", note: "Curso completo con ejercicios. La parte de inducción y teoría de números es muy sólida.", url: "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/" }
      ],
      quiz: [
        { q: "¿Cuál es la negación de 'para todo x existe y tal que P(x, y)'?", options: ["Existe x tal que para todo y, ¬P(x, y)", "Para todo x existe y tal que ¬P(x, y)", "Existe x existe y tal que ¬P(x, y)", "Para todo x para todo y, ¬P(x, y)"], answer: 0, explain: "Se niega de fuera hacia dentro: ∀x∃y P se convierte en ∃x∀y ¬P. El orden se invierte al negar." },
        { q: "¿Cuál es la contrapositiva de 'si un número es divisible por 4, entonces es par'?", options: ["Si es par, entonces es divisible por 4", "Si no es par, entonces no es divisible por 4", "Si no es divisible por 4, entonces no es par", "Si es impar, entonces es divisible por 4"], answer: 1, explain: "La contrapositiva de p→q es ¬q→¬p. 'No es par' (impar) implica 'no divisible por 4'. La opción 0 es la recíproca y la 2 es la inversa, ninguna equivalente." },
        { q: "¿Cuántos subconjuntos de tamaño 3 tiene un conjunto de 7 elementos?", options: ["21", "35", "210", "343"], answer: 1, explain: "C(7,3) = 7!/(3!·4!) = (7·6·5)/(3·2·1) = 35. El orden no importa, así que son combinaciones." },
        { q: "En un grupo de 25 personas, ¿qué garantiza el principio del palomar si hay 12 meses?", options: ["Nada, es cuestión de azar", "Que al menos 3 personas cumplen años el mismo mes, porque ⌈25/12⌉ = 3", "Que exactamente 2 comparten mes", "Que todas cumplen en meses distintos"], answer: 1, explain: "⌈25/12⌉ = 3. Con 25 objetos en 12 cajas, alguna caja tiene al menos 3." },
        { q: "En una inducción se omite el caso base. ¿Qué se puede concluir de la demostración?", options: ["Es válida si el paso inductivo es correcto", "Es inválida: el paso inductivo puede ser correcto y la afirmación falsa (por ejemplo, 'todo n es igual a n+1')", "Es válida para n grande", "Solo falla para n = 0"], answer: 1, explain: "Sin caso base la cadena no arranca. Hay pasos inductivos formalmente correctos que demuestran afirmaciones falsas para todo n." }
      ]
    },
    {
      id: "fd-m3",
      title: "Probabilidad y estadística para el análisis experimental",
      level: "intermedio",
      hours: 5,
      objectives: [
        "Aplicar probabilidad condicional, independencia y el teorema de Bayes.",
        "Distinguir estimación puntual de intervalos de confianza y explicar qué significa un valor p.",
        "Elegir la prueba estadística adecuada y reconocer los errores de interpretación habituales."
      ],
      lesson: `
<h4>Axiomas y probabilidad condicional</h4>
<p>La probabilidad es una función sobre un espacio muestral que cumple no negatividad, P(Ω) = 1 y aditividad sobre sucesos disjuntos. Todo lo demás se deduce, incluida la regla de la suma:</p>
<pre><code>P(A o B) = P(A) + P(B) - P(A y B)</code></pre>
<p>La <strong>probabilidad condicional</strong> es la herramienta central:</p>
<pre><code>P(A | B) = P(A y B) / P(B),  con P(B) > 0

Independencia: P(A y B) = P(A)·P(B), equivalente a P(A|B) = P(A)</code></pre>
<p>Confundir <strong>independencia</strong> con <strong>exclusión mutua</strong> es el error más común: dos sucesos mutuamente excluyentes con probabilidad positiva son fuertemente dependientes (si ocurre uno, el otro es imposible).</p>

<h4>Teorema de Bayes</h4>
<pre><code>P(A | B) = P(B | A) · P(A) / P(B)

Forma extendida (particion del espacio muestral):
P(A | B) = P(B|A)P(A) / [ P(B|A)P(A) + P(B|¬A)P(¬A) ]</code></pre>
<p>Aplicación obligada: una prueba médica con sensibilidad 99% y especificidad 95% sobre una enfermedad con prevalencia 0.1%. Aunque la prueba sea excelente, la probabilidad de estar enfermo dado un positivo es baja, porque los falsos positivos sobre una población sana enorme superan a los verdaderos positivos:</p>
<pre><code>P(enfermo | positivo) = 0.99 x 0.001 / (0.99 x 0.001 + 0.05 x 0.999)
                      = 0.00099 / (0.00099 + 0.04995)
                      = 0.0194  =>  aproximadamente 1.9%</code></pre>
<p>La lección generalizable: <strong>la tasa base domina</strong>. Es el mismo razonamiento que invalida muchos filtros automáticos y pruebas de detección en sistemas con eventos raros.</p>

<h4>Variables aleatorias y distribuciones</h4>
<p>Una variable aleatoria es una función del espacio muestral a los reales. Su comportamiento se resume con la <strong>esperanza</strong> y la <strong>varianza</strong>:</p>
<pre><code>E[X] = suma de x·P(x)         (discreta)   o integral (continua)
Var(X) = E[X^2] - (E[X])^2
Linealidad de la esperanza: E[aX + bY] = aE[X] + bE[Y]   (SIEMPRE, sin independencia)
Var(aX + b) = a^2 Var(X)
Var(X + Y) = Var(X) + Var(Y)   (solo si X e Y son independientes)</code></pre>
<p>La linealidad de la esperanza sin condiciones es una de las herramientas más útiles y menos intuitivas: permite calcular esperanzas de sumas sin conocer la distribución conjunta.</p>
<table>
  <tr><th>Distribución</th><th>Modela</th><th>Media</th><th>Varianza</th></tr>
  <tr><td>Bernoulli(p)</td><td>Un ensayo con éxito o fracaso</td><td>p</td><td>p(1−p)</td></tr>
  <tr><td>Binomial(n, p)</td><td>Número de éxitos en n ensayos independientes</td><td>np</td><td>np(1−p)</td></tr>
  <tr><td>Geométrica(p)</td><td>Ensayo en que ocurre el primer éxito</td><td>1/p</td><td>(1−p)/p²</td></tr>
  <tr><td>Poisson(λ)</td><td>Eventos por unidad de tiempo o espacio</td><td>λ</td><td>λ</td></tr>
  <tr><td>Uniforme(a, b)</td><td>Todos los valores equiprobables</td><td>(a+b)/2</td><td>(b−a)²/12</td></tr>
  <tr><td>Exponencial(λ)</td><td>Tiempo entre eventos Poisson</td><td>1/λ</td><td>1/λ²</td></tr>
  <tr><td>Normal(μ, σ²)</td><td>Sumas de muchas variables independientes</td><td>μ</td><td>σ²</td></tr>
</table>
<p>El <strong>teorema central del límite</strong> es la razón de que la normal aparezca en todas partes: la suma de muchas variables independientes e idénticamente distribuidas con varianza finita converge a una normal, sea cual sea la distribución original. Es lo que justifica usar la normal para aproximar la binomial con n grande.</p>

<h4>Estimación e inferencia</h4>
<p>Un <strong>estimador</strong> es una función de la muestra. Sus propiedades deseables: <strong>insesgado</strong> (su esperanza es el parámetro), <strong>consistente</strong> (converge al parámetro al crecer n) y <strong>eficiente</strong> (varianza mínima entre los insesgados). La media muestral es insesgada para μ; la varianza muestral debe dividir entre n−1 para serlo (los grados de libertad).</p>
<p>El <strong>intervalo de confianza</strong> al 95% tiene la interpretación que casi todo el mundo equivoca:</p>
<blockquote><p>Correcto: si repitiéramos el experimento muchas veces y construyéramos el intervalo cada vez, el 95% de esos intervalos contendría el parámetro verdadero.</p><p>Incorrecto: "hay un 95% de probabilidad de que el parámetro esté en este intervalo". Una vez calculado, el intervalo contiene o no contiene al parámetro: la probabilidad es sobre el procedimiento, no sobre este intervalo concreto.</p></blockquote>
<p>El <strong>valor p</strong> es la probabilidad de observar un resultado al menos tan extremo como el obtenido <em>suponiendo que la hipótesis nula es cierta</em>. No es la probabilidad de que la nula sea verdadera, y no mide el tamaño del efecto. Con muestras enormes, diferencias triviales producen p diminutos: significancia estadística no es relevancia práctica. El error de tipo I es rechazar una nula verdadera (α); el de tipo II, no rechazar una nula falsa (β); la potencia es 1−β.</p>

<h4>Elegir la prueba</h4>
<table>
  <tr><th>Objetivo</th><th>Prueba</th><th>Supuestos</th></tr>
  <tr><td>Comparar dos medias independientes</td><td>t de Student</td><td>Normalidad aproximada, varianzas comparables (o Welch)</td></tr>
  <tr><td>Comparar dos medias pareadas</td><td>t pareada</td><td>Diferencias aproximadamente normales</td></tr>
  <tr><td>Comparar más de dos medias</td><td>ANOVA</td><td>Normalidad, homocedasticidad, independencia</td></tr>
  <tr><td>Comparar distribuciones sin supuestos</td><td>Mann-Whitney, Wilcoxon</td><td>Independencia; no requiere normalidad</td></tr>
  <tr><td>Relación entre dos variables</td><td>Correlación de Pearson; Spearman si no es lineal</td><td>Para Pearson, relación lineal y normalidad conjunta</td></tr>
  <tr><td>Proporciones en categorías</td><td>Chi-cuadrado</td><td>Frecuencias esperadas suficientes en cada celda</td></tr>
</table>
<p>Comparaciones múltiples: hacer 20 pruebas al 5% produce en promedio un falso positivo. Hay que corregir (Bonferroni, Holm, o control de la tasa de falso descubrimiento de Benjamini-Hochberg). Omitir la corrección invalida el análisis y es un error frecuente en evaluaciones de sistemas.</p>
<div class="callout warn"><div class="ct">Sobre los métodos experimentales en computación</div><p>Un experimento reproducible en ingeniería de sistemas debe declarar: la carga de trabajo y su distribución, el entorno y la configuración, el número de repeticiones, la métrica con su medida de dispersión (no solo la media: también percentiles y desviación), y qué se controló. Reportar una media sin dispersión, o comparar sin controlar variables de confusión, invalida la conclusión aunque los números sean bonitos.</p></div>
`,
      keyPoints: [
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
      traps: [
        "Confundir independencia con exclusión mutua.",
        "Interpretar el valor p como probabilidad de que la hipótesis nula sea verdadera.",
        "Decir que hay 95% de probabilidad de que el parámetro esté en el intervalo calculado.",
        "Usar la t de Student con muestras claramente no normales y pequeñas: usar pruebas no paramétricas.",
        "Comparar 20 grupos sin corrección por comparaciones múltiples.",
        "Reportar solo la media de un benchmark sin dispersión ni percentiles."
      ],
      resources: [
        { type: "libro", title: "Introduction to Probability", author: "Bertsekas & Tsitsiklis", note: "El mejor texto introductorio serio de probabilidad. Los ejercicios de Bayes son exactamente el nivel de examen.", url: "" },
        { type: "libro", title: "All of Statistics", author: "Larry Wasserman", note: "Cubre probabilidad e inferencia de forma compacta y moderna. Ideal para el bloque de métodos experimentales.", url: "" },
        { type: "libro", title: "Statistics Done Wrong", author: "Alex Reinhart", note: "Corto y muy útil: catálogo de errores estadísticos que aparecen en artículos publicados.", url: "" },
        { type: "video", title: "6.041 Probabilistic Systems Analysis", author: "MIT OpenCourseWare (Tsitsiklis)", note: "Curso completo de probabilidad con el autor del libro. Excelente en condicional y Bayes.", url: "https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/" },
        { type: "paper", title: "Statistical Modeling: The Two Cultures", author: "Leo Breiman (2001)", note: "Sobre la diferencia entre modelar por explicación y por predicción. Muy citado en aprendizaje automático.", url: "" }
      ],
      quiz: [
        { q: "Una enfermedad tiene prevalencia 1%. La prueba tiene sensibilidad 99% y especificidad 95%. ¿Cuál es la probabilidad de estar enfermo dado un resultado positivo?", options: ["99%", "Aproximadamente 17%", "Aproximadamente 95%", "50%"], answer: 1, explain: "P(E|+) = 0.99·0.01 / (0.99·0.01 + 0.05·0.99) = 0.0099 / 0.0594 ≈ 0.167, es decir, alrededor del 17%. La tasa base baja hace que los falsos positivos dominen." },
        { q: "¿Cuál es la diferencia entre sucesos independientes y mutuamente excluyentes?", options: ["Son lo mismo", "Independientes: la ocurrencia de uno no cambia la probabilidad del otro. Excluyentes: no pueden ocurrir a la vez, lo que los hace dependientes", "Excluyentes implica independientes", "Independientes implica excluyentes"], answer: 1, explain: "Si A y B son excluyentes con probabilidad positiva, saber que ocurrió A reduce a cero la probabilidad de B: son máximamente dependientes." },
        { q: "Var(X + Y) = Var(X) + Var(Y) es válido:", options: ["Siempre", "Solo si X e Y son independientes (o al menos no correlacionadas)", "Solo si X e Y son normales", "Nunca"], answer: 1, explain: "En general aparece el término 2Cov(X,Y). Sin correlación, ese término es cero. La linealidad de la esperanza en cambio no requiere ninguna condición." },
        { q: "¿Qué significa un intervalo de confianza del 95%?", options: ["Que hay 95% de probabilidad de que el parámetro esté dentro de este intervalo", "Que el 95% de los datos están dentro del intervalo", "Que si se repitiera el procedimiento muchas veces, el 95% de los intervalos construidos contendría el parámetro", "Que el 95% de la muestra es representativa"], answer: 2, explain: "La probabilidad es sobre el procedimiento de construcción, no sobre el intervalo concreto ya calculado." },
        { q: "Un estudio con 500 000 observaciones reporta p = 0.001 y una diferencia de 0.02 unidades en una escala de 1 a 100. ¿Cómo se interpreta?", options: ["El efecto es grande e importante", "Es estadísticamente significativo pero prácticamente irrelevante: el tamaño del efecto es mínimo", "El estudio es inválido", "El p-valor indica que la hipótesis nula es verdadera en 0.1%"], answer: 1, explain: "Con muestras enormes, diferencias triviales alcanzan significancia. Significancia estadística no equivale a relevancia práctica: hay que mirar el tamaño del efecto." }
      ]
    },
    {
      id: "fd-m4",
      title: "Teoría de la computación: autómatas, lenguajes y decidibilidad",
      level: "avanzado",
      hours: 6,
      objectives: [
        "Relacionar clases de autómatas con clases de lenguajes y con su poder expresivo.",
        "Aplicar el lema de bombeo para demostrar que un lenguaje no es regular.",
        "Explicar la indecidibilidad del problema de la parada y el argumento diagonal."
      ],
      lesson: `
<h4>Jerarquía de modelos y lenguajes</h4>
<table>
  <tr><th>Modelo</th><th>Lenguajes</th><th>Memoria</th><th>No reconoce</th></tr>
  <tr><td>Autómata finito (AFD, AFND)</td><td>Regulares</td><td>Finita (estados)</td><td>a^n b^n</td></tr>
  <tr><td>Autómata de pila (AP)</td><td>Libres de contexto</td><td>Pila (LIFO)</td><td>a^n b^n c^n</td></tr>
  <tr><td>Máquina de Turing</td><td>Recursivamente enumerables</td><td>Cinta (ilimitada)</td><td>El problema de la parada</td></tr>
</table>
<p>La cadena de inclusión es estricta: regulares ⊊ libres de contexto ⊊ recursivos ⊊ recursivamente enumerables. Cada nivel añade capacidad de memoria, y ese es el criterio que hay que entender: <strong>un autómata finito no puede contar</strong>, y por eso no reconoce a^n b^n, que requiere emparejar cantidades arbitrarias.</p>
<p>Equivalencias que hay que saber: AFD y AFND reconocen exactamente los mismos lenguajes (la construcción de subconjuntos convierte uno en otro, con posible explosión exponencial de estados). Las expresiones regulares describen exactamente los lenguajes regulares. Y los lenguajes regulares son cerrados bajo unión, intersección, complemento, concatenación y estrella de Kleene; los libres de contexto no son cerrados bajo intersección ni complemento.</p>

<h4>Lema de bombeo para lenguajes regulares</h4>
<p>Es la herramienta estándar para demostrar que un lenguaje <strong>no</strong> es regular. Enunciado: si L es regular, existe una constante p tal que toda palabra w de L con |w| ≥ p puede escribirse w = xyz con |y| ≥ 1, |xy| ≤ p, y entonces <strong>xy^n z ∈ L para todo n ≥ 0</strong>.</p>
<p>La estructura de la demostración por contradicción:</p>
<pre><code>1. Se supone que L es regular, luego existe p.
2. Se elige una palabra w de L con |w| >= p (aqui esta el arte).
3. Por el lema, w = xyz con |y| >= 1 y |xy| <= p.
4. Se elige un n (tipicamente n = 0 o n = 2) tal que xy^n z NO este en L.
5. Contradiccion. Por tanto L no es regular.</code></pre>
<p>Ejemplo con L = { a^n b^n }. Se toma w = a^p b^p. Como |xy| ≤ p, la parte y está formada solo por aes. Al bombear con n = 0 se eliminan aes y la palabra queda con más bes que aes: no pertenece a L. Contradicción. El detalle crítico es <strong>elegir bien la palabra</strong>: con w = a^p b^p funciona porque y queda obligatoriamente dentro de las aes.</p>
<p>Existe un lema de bombeo análogo para lenguajes libres de contexto, con la diferencia de que la palabra se descompone en cinco partes uvxyz y se bombean v e y simultáneamente.</p>

<h4>Decidibilidad</h4>
<p>Un problema es <strong>decidible</strong> si existe una máquina de Turing que siempre se detiene y responde sí o no. <strong>Reconocible</strong> (recursivamente enumerable) es más débil: existe una máquina que se detiene y acepta si la respuesta es sí, pero puede no detenerse si es no.</p>
<p>El resultado fundamental es la <strong>indecidibilidad del problema de la parada</strong>: no existe ningún programa que, para todo programa y toda entrada, decida si ese programa termina. La demostración es por diagonalización, y conviene poder reproducirla:</p>
<pre><code>Supongamos que existe H(P, I) que decide si P se detiene con entrada I.

Construimos D(P):
   si H(P, P) dice "se detiene"  ->  D entra en bucle infinito
   si H(P, P) dice "no se detiene" ->  D se detiene

Pregunta: D(D) se detiene?
   Si se detiene, H dijo que no se detiene. Contradiccion.
   Si no se detiene, H dijo que se detiene. Contradiccion.

Por tanto H no puede existir.</code></pre>
<p>De aquí se derivan otros problemas indecidibles por reducción desde la parada: el problema de la equivalencia de dos programas, si un programa imprime un símbolo determinado, si un lenguaje libre de contexto es ambiguo, y el problema de correspondencia de Post.</p>

<h4>Teorema de Rice y consecuencias prácticas</h4>
<p>El <strong>teorema de Rice</strong> generaliza el resultado: <strong>toda propiedad no trivial del comportamiento de un programa es indecidible</strong>. Consecuencia práctica e importante para el examen: <strong>ningún analizador estático puede ser a la vez correcto, completo y terminar</strong> para propiedades semánticas no triviales. Un verificador que no dé falsos positivos (correcto) y detecte todos los errores (completo) no puede existir. Por eso las herramientas reales eligen: o son conservadoras (reportan posibles errores que no lo son) o son incompletas (se les escapan errores).</p>
<p>El puente con el módulo anterior de complejidad: la decidibilidad no dice nada sobre el coste. Un problema puede ser decidible y requerir tiempo exponencial. La jerarquía de la computabilidad y la de la complejidad son ejes distintos: el primero pregunta si se puede resolver en tiempo finito, el segundo cuánto cuesta.</p>

<h4>Aplicación: expresiones regulares y analizadores</h4>
<p>Cierre con la parte aplicada, que suele aparecer como ejemplo: un analizador léxico se construye con un autómata finito, porque los tokens son lenguajes regulares; un analizador sintáctico necesita un autómata de pila, porque la gramática de los lenguajes de programación es libre de contexto en su estructura (paréntesis balanceados, anidamiento de bloques). Y las expresiones regulares de las bibliotecas modernas incluyen retroceso (backreferences), lo que las saca de la clase regular: por eso su coste puede volverse exponencial en casos patológicos, un fenómeno conocido como <em>catastrophic backtracking</em>.</p>
`,
      keyPoints: [
        "Regulares ⊊ libres de contexto ⊊ recursivos ⊊ recursivamente enumerables.",
        "AFD y AFND reconocen los mismos lenguajes; las expresiones regulares describen los regulares.",
        "Un autómata finito no puede contar: a^n b^n no es regular.",
        "Lema de bombeo: se elige bien la palabra, se bombea y se busca la contradicción.",
        "Decidible = siempre termina con sí/no; reconocible = puede no terminar si la respuesta es no.",
        "La parada es indecidible por diagonalización.",
        "Teorema de Rice: toda propiedad no trivial del comportamiento es indecidible.",
        "Ningún analizador estático puede ser correcto, completo y terminante a la vez."
      ],
      traps: [
        "Decir que un AFND es más potente que un AFD: reconocen exactamente lo mismo.",
        "Olvidar que los libres de contexto no son cerrados bajo intersección.",
        "Aplicar el lema de bombeo con una palabra mal elegida (por ejemplo, sin fijar la parte bombeable).",
        "Confundir decidible con reconocible.",
        "Afirmar que el teorema de Rice implica que no se puede demostrar nada: los casos particulares y las propiedades triviales sí son decidibles.",
        "Creer que la indecidibilidad depende del hardware o del lenguaje de programación."
      ],
      resources: [
        { type: "libro", title: "Introduction to the Theory of Computation", author: "Michael Sipser", note: "El texto de referencia. Capítulos 1-2 (autómatas), 4-5 (decidibilidad) y 7 (complejidad).", url: "" },
        { type: "libro", title: "Introduction to Automata Theory, Languages and Computation", author: "Hopcroft, Motwani & Ullman", note: "Más formal y exhaustivo que Sipser, especialmente en lemas de bombeo y gramáticas.", url: "" },
        { type: "video", title: "18.404J Theory of Computation", author: "MIT OpenCourseWare (Sipser)", note: "El propio autor explicando diagonalización y el teorema de Rice. La clase de indecidibilidad es muy clara.", url: "https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/" },
        { type: "paper", title: "On Computable Numbers, with an Application to the Entscheidungsproblem", author: "Alan Turing (1936)", note: "El artículo fundacional. Denso pero histórico e imprescindible.", url: "" }
      ],
      quiz: [
        { q: "¿Cuál de estos lenguajes NO es regular?", options: ["El conjunto de cadenas con un número par de ceros", "El conjunto de cadenas de la forma a^n b^n", "El conjunto de cadenas que terminan en 01", "El conjunto de cadenas que contienen la subcadena aba"], answer: 1, explain: "a^n b^n exige contar y emparejar cantidades arbitrarias; un autómata finito con memoria constante no puede. Los otros tres se describen con expresiones regulares." },
        { q: "¿Es un AFND más potente que un AFD?", options: ["Sí, reconoce más lenguajes", "No: reconocen exactamente la misma clase de lenguajes; la construcción de subconjuntos convierte uno en otro", "Solo si tiene transiciones epsilon", "Depende del alfabeto"], answer: 1, explain: "El no determinismo aporta comodidad de descripción, no poder expresivo. Cada AFND tiene un AFD equivalente (posiblemente con más estados)." },
        { q: "En el lema de bombeo para demostrar que a^n b^n no es regular, ¿por qué se elige la palabra a^p b^p?", options: ["Porque es la más corta", "Porque al cumplir |xy| ≤ p, la parte y queda dentro de las aes y bombear rompe el equilibrio de cantidades", "Porque contiene todas las letras del alfabeto", "Porque es la única palabra del lenguaje"], answer: 1, explain: "La restricción |xy| ≤ p obliga a que la parte bombeable esté en el prefijo de aes, así que al bombear se desequilibran las cantidades." },
        { q: "¿Qué demuestra el teorema de Rice?", options: ["Que el problema de la parada es decidible", "Que toda propiedad no trivial del comportamiento de un programa es indecidible", "Que todo lenguaje regular es decidible", "Que P ≠ NP"], answer: 1, explain: "Generaliza la indecidibilidad de la parada a cualquier propiedad semántica no trivial. Las propiedades triviales y las sintácticas sí pueden decidirse." },
        { q: "Un verificador estático afirma detectar todos los errores posibles sin reportar falsos positivos. ¿Qué se concluye del teorema de Rice?", options: ["Es posible con el algoritmo adecuado", "No puede existir para propiedades no triviales: correcto, completo y terminante son incompatibles a la vez", "Solo falla en programas muy grandes", "Es posible si el lenguaje es tipado"], answer: 1, explain: "Rice implica que ningún analizador puede ser simultáneamente correcto (sin falsos positivos) y completo (sin falsos negativos) para propiedades semánticas no triviales." }
      ]
    },
    {
      id: "fd-m5",
      title: "Cálculo, optimización y convexidad",
      level: "intermedio",
      hours: 5,
      objectives: [
        "Calcular gradientes y hessianos y usarlos para clasificar puntos críticos.",
        "Explicar por qué la convexidad convierte un problema local en uno global.",
        "Describir el descenso de gradiente y sus problemas prácticos, y el papel del multiplicador de Lagrange."
      ],
      lesson: `
<h4>Por qué cálculo en computación</h4>
<p>Toda optimización de modelos, entrenamiento o ajuste de parámetros consiste en encontrar el punto donde una función alcanza su mínimo. El cálculo da las condiciones que caracterizan ese punto y explica por qué unos problemas se resuelven y otros no.</p>
<pre><code>Derivada parcial:  mide como cambia f al mover UNA coordenada
Gradiente (nabla f): vector de derivadas parciales
   => apunta en la direccion de MAXIMO crecimiento
   => moverse en -nabla f es moverse hacia el minimo local

Hessiano H(f): matriz de segundas derivadas
   => describe la curvatura en cada direccion

Regla de la cadena: la base de la retropropagacion
   (f o g)'(x) = f'(g(x)) . g'(x)
   En varias variables: los jacobianos se multiplican.</code></pre>

<h4>Puntos críticos y clasificación</h4>
<p>En un punto crítico el gradiente es cero. El hessiano decide qué tipo de punto es:</p>
<pre><code>Cuadrado de los autovalores del Hessiano:

  todos > 0   =>  minimo local
  todos < 0   =>  maximo local
  signos mixtos => punto de silla  (el caso frecuente en alta dimension)
  alguno = 0  =>  el criterio no decide (hace falta analisis adicional)</code></pre>
<p>Detalle contraintuitivo que se pregunta: en dimensiones altas los <strong>puntos de silla son abrumadoramente más probables que los mínimos locales</strong>. Por eso el problema clásico del "mínimo local" es menos grave de lo que sugiere la intuición bidimensional, y por eso en aprendizaje profundo los cuellos de botella reales suelen ser mesetas y sillas, no mínimos falsos.</p>

<h4>Convexidad: la propiedad que lo cambia todo</h4>
<p>Un conjunto es convexo si el segmento entre dos de sus puntos está contenido en él. Una función es convexa si:</p>
<pre><code>f(t x + (1-t) y)  <=  t f(x) + (1-t) f(y)   para todo t en [0,1]

Equivalentes utiles:
  - su epigrafo es un conjunto convexo
  - el hessiano es semidefinido positivo en todo el dominio
  - para funciones diferenciables: f(y) >= f(x) + nabla f(x)·(y-x)
    (el plano tangente queda por debajo: ninguna recta corta la grafica)</code></pre>
<p>La consecuencia central es la razón de todo el interés:</p>
<ul>
  <li><strong>Todo mínimo local es global.</strong> Entonces "encontrar el mínimo" y "encontrar un punto donde el gradiente se anula" son el mismo problema.</li>
  <li>No hay trampas: cualquier descenso que converja a un punto estacionario ha resuelto el problema.</li>
  <li>Existen algoritmos con garantías de convergencia y cotas de error.</li>
</ul>
<p>Por eso "programación lineal" y "optimización convexa" se consideran tratables, mientras que la optimización no convexa en general es NP-dura. Y por eso se reformula todo lo posible como convexo: relajar restricciones, cambiar de variable, añadir regularización que convexifique.</p>
<div class="callout warn"><div class="ct">La confusión que hay que evitar</div><p><strong>No convexo no es lo mismo que intratable.</strong> Una red neuronal no es convexa y sin embargo se entrena bien en la práctica; un problema de programación entera es convexo en su relajación pero la integralidad lo hace NP-duro. La convexidad es una condición <em>suficiente</em> de tratabilidad, no una condición necesaria, y la integralidad es una fuente de dificultad independiente de la curvatura.</p></div>

<h4>Descenso de gradiente</h4>
<pre><code>x(t+1) = x(t) - eta · nabla f(x(t))

eta = tasa de aprendizaje (o paso)

Si eta es demasiado grande: oscila o diverge.
Si eta es demasiado pequena: converge, pero lentamente.
Con f convexa y gradiente Lipschitz, con eta adecuada, convergencia O(1/t).
Con f fuertemente convexa: convergencia lineal (error se multiplica por
   un factor < 1 cada iteracion).</code></pre>
<p>El <strong>condicionamiento</strong> explica la práctica: si la función tiene curvaturas muy distintas en direcciones distintas (hessiano con autovalores de órdenes muy diferentes), el gradiente zigzaguea y converge despacio. El <strong>número de condición</strong> del hessiano determina la lentitud. De ahí las mejoras estándar: <strong>momento</strong> (suaviza el zigzag acumulando dirección), <strong>precondicionamiento</strong>, métodos de segundo orden aproximados (Newton, cuasi-Newton, L-BFGS) y, en aprendizaje profundo, <strong>Adam</strong> y familia, que adaptan la tasa por coordenada.</p>
<p>El <strong>descenso de gradiente estocástico</strong> sustituye el gradiente exacto por una estimación con un subconjunto de datos (minilote). Gana muchísimo por iteración y su ruido ayuda a escapar de sillas y mesetas, a cambio de convergencia no monótona y de la necesidad de <em>decay</em> de la tasa para garantizar convergencia. Es el método que hace posible entrenar con millones de ejemplos.</p>

<h4>Restricciones: Lagrange y KKT</h4>
<p>Para minimizar f sujeto a g(x) = 0, se construye el lagrangiano y se anula su gradiente:</p>
<pre><code>L(x, lambda) = f(x) + lambda · g(x)

Condiciones:  nabla f(x) = -lambda · nabla g(x)
Interpretacion geometrica: en el optimo, el gradiente de f es
paralelo al de la restriccion. Si no lo fuera, se podria avanzar
por la curva de nivel de g y seguir bajando f.

lambda = multiplicador: mide cuanto mejora el optimo si se relaja
la restriccion una unidad  (precio sombra).</code></pre>
<p>Con desigualdades g(x) ≤ 0 aparecen las <strong>condiciones de Karush-Kuhn-Tucker</strong>: las de Lagrange más la condición de holgura complementaria (λ·g = 0), que dice que o la restricción está activa o su multiplicador es cero. Esta condición es la que da sentido económico a los precios sombra y a la dualidad en programación lineal.</p>
<p>Cierre con la conexión al resto del programa: los problemas de optimización con restricciones lineales y objetivo lineal o cuadrático son tratables con garantías; los que exigen variables enteras son NP-duros; y los que aparecen en aprendizaje automático son no convexos pero con estructura explotable. <strong>Identificar en qué categoría cae un problema es la primera decisión de cualquier diseño.</strong></p>
`,
      keyPoints: [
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
      traps: [
        "Confundir gradiente (vector) con derivada (escalar en una dimensión).",
        "Aplicar el criterio del hessiano con autovalores nulos: no decide.",
        "Afirmar que un mínimo local de una función no convexa no puede ser global.",
        "Suponer que el descenso de gradiente converge a un mínimo global sin convexidad.",
        "Interpretar el multiplicador de Lagrange como un valor sin significado: es el precio sombra de la restricción.",
        "Creer que todo problema convexo es fácil: también influyen el tamaño y el condicionamiento."
      ],
      resources: [
        { type: "libro", title: "Convex Optimization", author: "Boyd & Vandenberghe", note: "Gratuito en línea. El texto de referencia: convexidad, KKT y dualidad con ejemplos de ingeniería.", url: "https://web.stanford.edu/~boyd/cvxbook/" },
        { type: "libro", title: "Mathematics for Machine Learning", author: "Deisenroth, Faisal & Ong", note: "Gratuito. Conecta cálculo, álgebra lineal y probabilidad con el entrenamiento de modelos.", url: "https://mml-book.github.io/" },
        { type: "libro", title: "Numerical Optimization", author: "Nocedal & Wright", note: "El texto de referencia de optimización numérica: Newton, cuasi-Newton, gradiente conjugado.", url: "" },
        { type: "libro", title: "Deep Learning", author: "Goodfellow, Bengio & Courville", note: "Gratuito en línea. Capítulo 4 (optimización) y 8 (entrenamiento) explican el papel del condicionamiento y del SGD.", url: "https://www.deeplearningbook.org/" }
      ],
      quiz: [
        { q: "En un punto crítico, el hessiano tiene autovalores positivos y negativos. ¿Qué tipo de punto es?", options: ["Mínimo local", "Máximo local", "Punto de silla", "El criterio no decide"], answer: 2, explain: "Signos mixtos significa que crece en unas direcciones y decrece en otras: es un punto de silla." },
        { q: "¿Qué garantiza la convexidad de la función objetivo?", options: ["Que converge siempre en un paso", "Que todo mínimo local es global, así que basta encontrar un punto estacionario", "Que es diferenciable", "Que el hessiano es definido negativo"], answer: 1, explain: "Es la propiedad que convierte 'buscar el mínimo' en 'resolver ∇f = 0', y la razón por la que los problemas convexos son tratables." },
        { q: "¿Por qué el descenso de gradiente zigzaguea y converge despacio en algunas funciones convexas?", options: ["Porque la tasa de aprendizaje es siempre incorrecta", "Porque el hessiano tiene autovalores de órdenes muy distintos: el número de condición es alto", "Porque la función no es diferenciable", "Porque el gradiente es cero"], answer: 1, explain: "El condicionamiento hace que las direcciones de máxima pendiente no apunten bien hacia el mínimo; de ahí el momento y el precondicionamiento." },
        { q: "¿Qué representa el multiplicador de Lagrange en una restricción de igualdad?", options: ["El valor máximo de f", "El precio sombra: cuánto mejora el óptimo al relajar la restricción una unidad", "El número de restricciones activas", "La tasa de aprendizaje"], answer: 1, explain: "También se interpreta geométricamente: en el óptimo el gradiente de f es paralelo al de la restricción." },
        { q: "¿Cuál de estas afirmaciones es correcta?", options: ["Todo problema no convexo es intratable", "La integralidad no afecta a la dificultad si el problema es convexo", "No convexo no implica intratable, y la integralidad añade dificultad por sí misma", "Un problema convexo es siempre fácil de resolver"], answer: 2, explain: "Las redes neuronales son no convexas y se entrenan bien; la programación entera es NP-dura aunque su relajación sea convexa." },
        { q: "En alta dimensión, ¿qué tipo de punto crítico predomina?", options: ["Mínimos locales", "Máximos locales", "Puntos de silla", "Todos por igual"], answer: 2, explain: "Para que sea mínimo, todos los autovalores deben ser positivos, algo improbable cuando hay miles de direcciones; por eso abundan las sillas." }
      ]
    },
    {
      id: "fd-m6",
      title: "Análisis numérico y aritmética de punto flotante",
      level: "intermedio",
      hours: 5,
      objectives: [
        "Explicar la representación IEEE 754 y calcular la precisión efectiva de un tipo.",
        "Distinguir condicionamiento de estabilidad y reconocer la cancelación catastrófica.",
        "Elegir un método numérico con criterio de convergencia y evaluar su error."
      ],
      lesson: `
<h4>Cómo se representan los números reales en una máquina</h4>
<p>IEEE 754 representa un número en tres campos: signo, exponente y mantisa (fracción significativa). El valor es, en forma normalizada, (−1)^s × 1.mantisa × 2^(exponente − sesgo).</p>
<pre><code>Precision simple (32 bits): 1 signo + 8 exponente + 23 mantisa
Precision doble (64 bits):  1 signo + 11 exponente + 52 mantisa

Digitos decimales significativos aproximados:
   simple:  23 x log10(2) ~ 7
   doble:   52 x log10(2) ~ 16

Epsilon de maquina (doble) ~ 2.2 x 10^-16
   Es la distancia entre 1 y el siguiente numero representable.</code></pre>
<p>Las consecuencias que se preguntan:</p>
<ul>
  <li><strong>No todos los decimales son representables.</strong> 0.1 no tiene representación exacta en binario, igual que 1/3 no la tiene en decimal. Sumar 0.1 diez veces no da exactamente 1.</li>
  <li><strong>Los enteros se representan exactamente hasta 2^53</strong> en doble precisión; más allá, se pierden unidades.</li>
  <li><strong>Nunca se comparan flotantes con igualdad.</strong> Se compara la diferencia con una tolerancia relativa al tamaño de los valores.</li>
  <li><strong>Existen valores especiales:</strong> infinito, NaN (no es un número), cero negativo y números subnormales, que amplían el rango a costa de precisión.</li>
</ul>

<h4>Cancelación catastrófica</h4>
<p>El error más importante en la práctica: al restar dos números muy próximos, los dígitos significativos se anulan y el resultado queda dominado por el error de redondeo de las entradas.</p>
<pre><code>Ejemplo conceptual:
  a = 1.0000001
  b = 1.0000000
  a - b  tiene ~7 digitos perdidos si solo hay 8 disponibles.

Caso clasico: resolver x^2 - 1e8 x + 1 = 0 con la formula
  x = (b +- sqrt(b^2 - 4ac)) / (2a)
La raiz pequena se calcula restando dos numeros casi iguales.
Remedio: usar la forma estable
  x1 = (-b - signo(b)·sqrt(disc)) / (2a)
  x2 = c / (a·x1)        (producto de raices = c/a)</code></pre>
<p>La lección general: <strong>no toda fórmula matemáticamente correcta es numéricamente correcta</strong>. Reescribir una expresión para evitar restas de números próximos es parte del oficio, y es exactamente el tipo de pregunta que aparece en un examen de posgrado.</p>
<p>Dos operaciones que también sorprenden: sumar muchos números en orden arbitrario acumula error (los pequeños se pierden frente a los grandes), y se corrige con la <strong>suma compensada de Kahan</strong> o con ordenar por magnitud. Y multiplicar matrices en distinto orden puede dar resultados distintos, lo que hace que dos implementaciones "correctas" no coincidan bit a bit.</p>

<h4>Condicionamiento frente a estabilidad</h4>
<p>La distinción más preguntada del módulo, y la que más se confunde:</p>
<ul>
  <li><strong>Condicionamiento:</strong> propiedad <em>del problema</em>. Un problema está mal condicionado si pequeños cambios en la entrada producen grandes cambios en la solución. Nadie puede arreglarlo con un algoritmo mejor; es intrínseco.</li>
  <li><strong>Estabilidad:</strong> propiedad <em>del algoritmo</em>. Un algoritmo es estable si el error que introduce no amplifica el error ya presente en los datos.</li>
</ul>
<p>Un algoritmo estable aplicado a un problema mal condicionado dará una respuesta imprecisa: no es culpa del algoritmo. Un algoritmo inestable puede arruinar incluso un problema bien condicionado. El <strong>número de condición</strong> κ cuantifica lo primero: κ(A) = ‖A‖·‖A⁻¹‖, y una regla práctica dice que se pierden aproximadamente log₁₀(κ) dígitos de precisión.</p>

<h4>Métodos iterativos y su convergencia</h4>
<pre><code>Biseccion:      robusto, convergencia lineal, parte del error a la mitad
                por iteracion. Lento pero nunca falla si hay cambio de signo.

Punto fijo:     x = g(x). Converge si |g'(x*)| < 1 cerca de la raiz.
                Si no, diverge.

Newton-Raphson: x(t+1) = x(t) - f(x(t)) / f'(x(t))
                Convergencia CUADRATICA cerca de la raiz (los digitos
                correctos se duplican por iteracion), pero:
                  - necesita derivada
                  - puede divergir si el punto inicial es malo
                  - falla si f' = 0</code></pre>
<p>El compromiso es el habitual en numérico: los métodos rápidos exigen más condiciones y pueden fallar; los lentos son robustos. En la práctica se combinan: Newton con salvaguarda de bisección (como hace el método de Brent) o un número fijo de bisecciones para acercarse y luego Newton.</p>
<p>Sobre convergencia, hay que distinguir <strong>orden</strong> (velocidad asintótica) de <strong>garantía global</strong> (que converja desde cualquier punto). Newton es de orden 2 y sin garantía global; bisección es de orden 1 y con garantía si se cumple la hipótesis de signo. Y todo criterio de parada debe combinar tolerancia en el paso con tolerancia en el residuo: parar solo cuando el paso es pequeño puede detenerse en un punto donde la función aún no es cero.</p>

<h4>Error, y por qué importa en computación</h4>
<p>Todo resultado numérico debe acompañarse de una noción de error. Las tres fuentes son: error en los datos de entrada, error de truncamiento (el método aproxima, como una serie cortada) y error de redondeo (la aritmética finita). El error total puede crecer o decrecer al refinar el método: reducir el paso disminuye el truncamiento y aumenta el redondeo, y el óptimo está en un punto intermedio. Ignorar esto produce el fenómeno de refinar y empeorar.</p>
<p>Consecuencia práctica para cualquier evaluación experimental: <strong>reportar un resultado numérico sin su precisión ni su error es reportar nada</strong>. Un valor con diez decimales calculado con datos de tres cifras significativas es una ficción.</p>
`,
      keyPoints: [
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
      traps: [
        "Comparar flotantes con ==.",
        "Suponer que 0.1 es exactamente representable en binario.",
        "Atribuir al algoritmo un error que proviene del mal condicionamiento del problema.",
        "Decir que Newton-Raphson siempre converge porque sea rápido.",
        "Usar como único criterio de parada que el paso sea pequeño.",
        "Reportar más cifras significativas que las que sostiene la precisión de los datos."
      ],
      resources: [
        { type: "libro", title: "Numerical Analysis", author: "Richard Burden & J. Douglas Faires", note: "Texto estándar: errores, raíces, interpolación e integración con ejercicios de condicionamiento.", url: "" },
        { type: "libro", title: "Numerical Linear Algebra", author: "Trefethen & Bau", note: "El mejor texto sobre estabilidad, condicionamiento y por qué cada algoritmo numérico existe.", url: "" },
        { type: "paper", title: "What Every Computer Scientist Should Know About Floating-Point Arithmetic", author: "David Goldberg (1991)", note: "El artículo de referencia sobre IEEE 754. Se cita en cualquier examen serio del tema.", url: "" },
        { type: "libro", title: "Accuracy and Stability of Numerical Algorithms", author: "Nicholas Higham", note: "Para profundizar en análisis de error y estabilidad de algoritmos concretos.", url: "" }
      ],
      quiz: [
        { q: "¿Cuántas cifras decimales significativas ofrece aproximadamente la doble precisión?", options: ["7", "16", "32", "52"], answer: 1, explain: "52 bits de mantisa dan unas 52·log₁₀(2) ≈ 16 cifras decimales significativas." },
        { q: "¿Por qué 0.1 + 0.2 no da exactamente 0.3 en punto flotante?", options: ["Porque la suma está mal implementada", "Porque 0.1 y 0.2 no tienen representación exacta en binario, igual que 1/3 no la tiene en decimal", "Porque el procesador redondea a cero", "Porque la precisión doble es insuficiente para sumar"], answer: 1, explain: "La representación es binaria y esas fracciones son periódicas en base 2; el resultado es el número representable más cercano." },
        { q: "Un problema tiene número de condición 10⁸ y se resuelve con un algoritmo estable en doble precisión. ¿Qué se espera?", options: ["Resultado exacto", "Pérdida de unos 8 dígitos: quedan unas 8 cifras significativas fiables", "Fallo del algoritmo", "Error independiente del condicionamiento"], answer: 1, explain: "Se pierden aproximadamente log₁₀(κ) dígitos. El algoritmo estable no puede compensar un problema mal condicionado." },
        { q: "¿Cuál es la diferencia entre condicionamiento y estabilidad?", options: ["Son sinónimos", "El condicionamiento es del problema; la estabilidad es del algoritmo frente a la amplificación de errores", "La estabilidad es del problema y el condicionamiento del algoritmo", "Ambos dependen solo del hardware"], answer: 1, explain: "Un algoritmo estable no arregla un problema mal condicionado, pero uno inestable arruina incluso un problema bien condicionado." },
        { q: "¿Qué ventaja y qué riesgo tiene Newton-Raphson frente a la bisección?", options: ["Es más lento pero siempre converge", "Convergencia cuadrática cerca de la raíz, pero puede divergir con un punto inicial malo o si la derivada se anula", "No necesita derivada", "Solo funciona con polinomios"], answer: 1, explain: "Es el compromiso clásico entre velocidad y robustez; en la práctica se combina con una salvaguarda de bisección." },
        { q: "Al refinar un método numérico reduciendo el paso, el error total deja de mejorar y empeora. ¿Por qué?", options: ["Porque el método es incorrecto", "Porque el error de truncamiento disminuye pero el de redondeo aumenta, y hay un punto óptimo intermedio", "Porque el compilador optimiza mal", "Porque la memoria se agota"], answer: 1, explain: "Es la razón por la que no siempre conviene refinar indefinidamente y por la que el análisis de error es parte del método." }
      ]
    },
    {
      id: "fd-m7",
      title: "Teoría de grafos y combinatoria avanzada",
      level: "avanzado",
      hours: 5,
      objectives: [
        "Usar las cotas estructurales (planaridad, coloreo, Ramsey) para razonar sobre límites.",
        "Aplicar el álgebra lineal de grafos (Laplaciana) para estudiar conectividad y particiones.",
        "Explicar el comportamiento de los grafos aleatorios y sus umbrales."
      ],
      lesson: `
<h4>Representación y el coste que esconde</h4>
<p>Antes de cualquier teorema, una decisión práctica: <strong>matriz de adyacencia</strong> (Θ(V²) de memoria, consulta de arista en Θ(1)) o <strong>lista de adyacencia</strong> (Θ(V+E), recorrer vecinos eficiente, consultar arista en O(grado)). La elección cambia la complejidad de todo lo que venga después, y por eso el análisis de algoritmos de grafos siempre se expresa en función de V y E, no solo de n.</p>
<p>Un grafo <strong>disperso</strong> (E cercano a V) favorece listas; uno <strong>denso</strong> (E cercano a V²), matrices. La mayoría de los grafos reales son dispersos, lo que hace que las listas dominen en la práctica.</p>

<h4>Planaridad y la fórmula de Euler</h4>
<p>Un grafo es <strong>plano</strong> si puede dibujarse sin cruces. La fórmula de Euler para un grafo plano conexo relaciona vértices, aristas y caras:</p>
<pre><code>V - E + F = 2

De aqui se deduce una cota fundamental para grafos planos simples:
   E <= 3V - 6      (y si es bipartito, E <= 2V - 4)

Consecuencia: un grafo plano no puede ser arbitrariamente denso.
Y los dos obstaculos minimos son K5 (5 vertices completos) y
K3,3 (3+3 bipartito completo), que NO son planos.

Teorema de Kuratowski: un grafo es plano si y solo si no contiene
una subdivision de K5 ni de K3,3.</code></pre>
<p>La consecuencia teórica es que la planaridad hace tratables muchos problemas que en general son difíciles: coloreo, clique máximo, conjunto independiente. La razón estructural es la <strong>separación por ciclos</strong>: en un grafo plano hay separadores de tamaño O(√n), lo que permite dividir y vencer. Este patrón —"la estructura geométrica hace tratable lo que en general no lo es"— es una idea recurrente y muy preguntable.</p>

<h4>Coloreo</h4>
<p>El <strong>número cromático</strong> χ(G) es el mínimo de colores para que ninguna arista una dos vértices del mismo color. Hechos que hay que saber:</p>
<ul>
  <li>χ = 2 si y solo si el grafo es <strong>bipartito</strong> (y por tanto sin ciclos impares). Esto conecta coloreo con detección de bipartitud por BFS.</li>
  <li>El <strong>teorema de los cuatro colores</strong> garantiza χ ≤ 4 para todo grafo plano. Es célebre por haber sido el primer teorema importante demostrado con asistencia de computadora.</li>
  <li>El <strong>teorema de Brooks</strong> da χ ≤ Δ salvo en el grafo completo y en los ciclos impares, donde χ = Δ+1, siendo Δ el grado máximo.</li>
  <li>Decidir si χ ≤ 3 es NP-completo, incluso restringido a grafos planos. La restricción a planar no salva el caso de tres colores, aunque sí el de cuatro (trivial por el teorema).</li>
</ul>
<p>La aplicación clásica es la <strong>asignación de registros</strong> en un compilador: cada variable es un vértice, y hay arista si dos variables están vivas a la vez. Asignar k registros equivale a k-colorear el grafo de interferencia. Como es NP-completo, los compiladores usan heurísticas (ordenación por grado, simplificación) y derraman a memoria cuando no hay color. Es el ejemplo perfecto de un problema teóricamente difícil resuelto en la práctica con aproximación.</p>

<h4>Ramsey: el desorden inevitable</h4>
<p>El número de Ramsey R(s,t) es el menor n tal que todo grafo de n vértices contiene una clique de tamaño s o un conjunto independiente de tamaño t. El resultado célebre:</p>
<pre><code>R(3,3) = 6

Lectura: en cualquier grupo de 6 personas, siempre hay tres
que se conocen entre si o tres que no se conocen entre si.
(Y con 5 personas, existe una configuracion sin ninguna de las dos.)
=> En cualquier sistema suficientemente grande aparece estructura,
   quieras o no. El desorden perfecto es imposible.</code></pre>
<p>Las cotas generales son exponenciales y ajustadas solo en orden de magnitud: se sabe que R(s,s) crece entre 2^(s/2) y 4^s aproximadamente. El mensaje conceptual —existe estructura inevitable a partir de cierto tamaño— es lo que se evalúa, más que los valores exactos.</p>

<h4>Grafos aleatorios y umbrales</h4>
<p>El modelo de Erdős–Rényi G(n,p) incluye cada arista con probabilidad p independiente. Sus resultados son los más útiles para razonar sobre redes:</p>
<ul>
  <li>Con p = c/n y c menor que 1, el grafo es casi seguro una colección de componentes pequeños.</li>
  <li>Al cruzar <strong>p = 1/n</strong> aparece una <strong>componente gigante</strong> que contiene una fracción positiva de los vértices. Es una transición de fase abrupta y explica por qué las redes reales tienen una componente conexa dominante.</li>
  <li>El grafo se vuelve <strong>conexo</strong> alrededor de p = (log n)/n.</li>
  <li>El máximo aparece en el umbral log n/n; justo por debajo hay vértices aislados con probabilidad constante.</li>
</ul>
<p>Esta transición de fase es el ejemplo canónico de comportamiento umbral y conecta con la teoría de percolación. Nótese el contraste con el modelo de <strong>mundo pequeño</strong> (Watts-Strogatz) y el de <strong>conexión preferencial</strong> (Barabási-Albert), que reproducen el diámetro corto y las distribuciones de grado en ley de potencias de las redes reales, respectivamente. Un grafo aleatorio uniforme no tiene colas pesadas; las redes reales sí, y eso cambia el comportamiento de los algoritmos sobre ellas.</p>

<h4>Álgebra lineal de grafos</h4>
<p>El puente entre grafos y álgebra lineal da los resultados más elegantes del área:</p>
<pre><code>Matriz laplaciana:  L = D - A   (D = grados en diagonal, A = adyacencia)

Propiedades:
  - L es simetrica y semidefinida positiva: autovalores >= 0
  - el numero de autovalores nulos = numero de componentes conexas
  - el segundo autovalor (lambda_2, valor de Fiedler) mide la conectividad:
      lambda_2 > 0  <=>  el grafo es conexo
      lambda_2 pequeno  =>  cuello de botella: se puede partir en dos
                            partes con pocas aristas entre ellas</code></pre>
<p>De aquí salen aplicaciones concretas: el <strong>agrupamiento espectral</strong> (partir el grafo por el autovector de Fiedler), la ordenación para reducir ancho de banda, y la noción de expansión, que aparece en diseño de redes, en algoritmos aleatorizados y en análisis de mezcla de cadenas de Markov. También la fórmula de <strong>Cayley</strong>: hay n^(n−2) árboles etiquetados sobre n vértices, demostrable con el teorema de la matriz-árbol, que relaciona determinantes de menores de la Laplaciana con árboles de expansión.</p>
`,
      keyPoints: [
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
      traps: [
        "Analizar la complejidad de un algoritmo de grafos solo en función de n, ignorando V y E.",
        "Confundir grafo plano con grafo planar dibujado sin cruces por casualidad: la planaridad es una propiedad del grafo.",
        "Afirmar que todo grafo plano es 4-coloreable y que por tanto todo coloreo es fácil: decidir 3 colores sigue siendo NP-completo.",
        "Confundir el número de Ramsey con un valor exacto conocido en general.",
        "Suponer que en un grafo aleatorio G(n,p) los grados siguen una ley de potencias.",
        "Usar λ₂ para todo: mide conectividad espectral, no el número de caminos."
      ],
      resources: [
        { type: "libro", title: "Introduction to Graph Theory", author: "Douglas West", note: "El texto de referencia completo: planaridad, coloreo, Ramsey y extremal.", url: "" },
        { type: "libro", title: "Graph Theory", author: "Reinhard Diestel", note: "Gratuito en línea. Riguroso y moderno, con buen tratamiento de separadores y menoras.", url: "https://diestel-graph-theory.com/" },
        { type: "libro", title: "Random Graphs", author: "Bollobás", note: "Para los umbrales y las transiciones de fase con rigor.", url: "" },
        { type: "libro", title: "Spectral Graph Theory", author: "Fan Chung", note: "Laplaciana, expansión y agrupamiento espectral.", url: "" },
        { type: "paper", title: "On a Problem of Formal Logic", author: "Frank Ramsey (1930)", note: "El origen de los números de Ramsey.", url: "" }
      ],
      quiz: [
        { q: "Un grafo plano conexo simple tiene 20 vértices. ¿Cuál es el número máximo de aristas?", options: ["60", "54", "38", "190"], answer: 1, explain: "E ≤ 3V − 6 = 60 − 6 = 54. La densidad de un grafo plano está acotada linealmente." },
        { q: "¿Qué significa que un grafo tenga número cromático 2?", options: ["Que tiene dos componentes", "Que es bipartito y por tanto no tiene ciclos impares", "Que todos sus vértices tienen grado 2", "Que es plano"], answer: 1, explain: "Los dos colores corresponden a las dos particiones de un grafo bipartito; un ciclo impar lo haría imposible." },
        { q: "¿Cuál es la relación entre asignación de registros y coloreo de grafos?", options: ["Ninguna", "Las variables son vértices, las interferencias aristas, y asignar k registros es k-colorear", "Es un problema de flujo", "Es un problema de ordenación"], answer: 1, explain: "Como el coloreo es NP-completo, los compiladores usan heurísticas y derraman registros a memoria cuando no alcanza." },
        { q: "¿Qué establece R(3,3) = 6?", options: ["Que todo grafo de 6 vértices es completo", "Que en cualquier grafo de 6 vértices hay una clique o un conjunto independiente de tamaño 3, y con 5 no siempre", "Que todo grafo de 6 vértices es 3-coloreable", "Que hay 6 colores necesarios"], answer: 1, explain: "Es el ejemplo canónico de que existe estructura inevitable a partir de cierto tamaño." },
        { q: "En el modelo G(n,p), ¿qué ocurre alrededor de p = 1/n?", options: ["El grafo se vuelve conexo", "Aparece una componente gigante que contiene una fracción positiva de los vértices", "Desaparecen las aristas", "El grafo se vuelve plano"], answer: 1, explain: "Es una transición de fase. La conexidad completa llega más tarde, alrededor de (log n)/n." },
        { q: "¿Qué mide el segundo autovalor de la Laplaciana (λ₂)?", options: ["El número de aristas", "El número de componentes conexas", "La conectividad: si es cero el grafo es disconexo, y si es pequeño hay un cuello de botella que permite partir el grafo", "El diámetro"], answer: 2, explain: "El número de autovalores nulos da las componentes; λ₂ (valor de Fiedler) mide cuán bien conectado está el grafo." }
      ]
    },
    {
      id: "fd-m8",
      title: "Fundamentos matemáticos del aprendizaje automático",
      level: "avanzado",
      hours: 6,
      objectives: [
        "Explicar el compromiso sesgo-varianza y relacionarlo con el sobreajuste.",
        "Diseñar una validación correcta y detectar fuga de datos.",
        "Interpretar métricas de clasificación sin caer en la paradoja de la tasa base."
      ],
      lesson: `
<h4>Qué es aprender, matemáticamente</h4>
<p>Aprender es elegir una función de una familia de hipótesis para minimizar el error esperado sobre datos no vistos. La distinción clave es entre el <strong>riesgo empírico</strong> (el error en los datos de entrenamiento) y el <strong>riesgo real</strong> (el error esperado en la población). Todo el campo trata de que minimizar el primero no garantice minimizar el segundo. Ese hueco es el sobreajuste.</p>
<pre><code>Error esperado = sesgo^2 + varianza + ruido irreducible

Sesgo: error por suponer una familia de modelos demasiado simple
   => infraajuste: ni siquiera acierta en entrenamiento

Varianza: error por sensibilidad a la muestra concreta
   => sobreajuste: acierta en entrenamiento, falla en datos nuevos

Ruido irreducible: limite del problema; ningun modelo lo elimina</code></pre>
<p>La descomposición explica el comportamiento de la curva de error: al aumentar la complejidad del modelo, el sesgo baja y la varianza sube. El error de test tiene forma de U, y el mínimo no está en el modelo más complejo. Por eso la regularización no es un truco: es la forma de comprar sesgo a cambio de varianza, y suele ser un buen negocio.</p>

<h4>Regularización</h4>
<ul>
  <li><strong>L2 (ridge):</strong> penaliza la suma de cuadrados de los pesos. Encoge los coeficientes hacia cero de forma suave. Estable cuando hay variables correlacionadas.</li>
  <li><strong>L1 (lasso):</strong> penaliza la suma de valores absolutos. Produce soluciones <strong>dispersas</strong> (muchos pesos exactamente cero), por la geometría del rombo de la norma 1, que tiene vértices en los ejes. Sirve para seleccionar variables.</li>
  <li><strong>Elástica:</strong> combinación de ambas.</li>
</ul>
<p>La lectura bayesiana, que se pregunta con frecuencia: regularizar con L2 equivale a un prior gaussiano sobre los pesos; con L1, a un prior de Laplace. La regularización no es "evitar que el modelo aprenda" sino <strong>incorporar una creencia previa de simplicidad</strong>, y la estimación resultante es el máximo a posteriori. De ahí que más datos reduzcan la necesidad de regularizar: el prior pesa relativamente menos.</p>

<h4>Validación: dónde se hace trampa sin querer</h4>
<p>El error que invalida más resultados publicados y más trabajos de fin de máster es la <strong>fuga de datos</strong>: información del conjunto de prueba se filtra al entrenamiento o a la selección del modelo. Formas típicas:</p>
<ul>
  <li><strong>Normalizar antes de dividir:</strong> la media y la desviación de la normalización incluyen datos de prueba. Deben calcularse solo con entrenamiento y aplicarse a prueba.</li>
  <li><strong>Seleccionar variables con todos los datos</strong> y luego validar: la selección ya vio la prueba.</li>
  <li><strong>Datos duplicados o casi duplicados</strong> repartidos entre entrenamiento y prueba.</li>
  <li><strong>Series temporales mezcladas:</strong> usar el futuro para predecir el pasado. En datos temporales la división debe ser cronológica, y la validación por bloques.</li>
  <li><strong>Ajustar hiperparámetros con el conjunto de prueba:</strong> el resultado deja de ser una estimación insesgada y se convierte en una selección sobre esa muestra. Debe usarse validación cruzada sobre entrenamiento y reservar la prueba para el final, una sola vez.</li>
</ul>
<pre><code>Validacion cruzada k-fold:
   se parte el entrenamiento en k bloques; se entrena en k-1 y se
   valida en el resto, rotando; se promedia. k = 5 o 10 tipicamente.

Validacion anidada (cuando se ajustan hiperparametros):
   bucle externo estima el error, bucle interno elige hiperparametros.
   Es la unica forma insesgada cuando hay busqueda de hiperparametros.

Con datos escasos y desbalanceados: estratificada.
Con dependencia temporal: por bloques cronologicos, nunca aleatoria.</code></pre>

<h4>Métricas sin engañarse</h4>
<p>La <strong>paradoja de la precisión</strong>: en problemas con clases muy desbalanceadas, un clasificador que siempre dice "no" puede tener 99% de exactitud y ser inútil. De ahí las métricas por clase:</p>
<pre><code>                 predicho si    predicho no
   real si          TP             FN
   real no          FP             TN

Precision  = TP / (TP + FP)    de lo que marco positivo, cuanto acierto
Recall     = TP / (TP + FN)    de los positivos reales, cuanto encuentro
F1         = 2PR / (P + R)     media armonica: castiga el desequilibrio

El balance entre precision y recall se mueve con el umbral.
La curva ROC y su AUC resumen todos los umbrales, PERO con
desbalance severo la curva PR es mas informativa.</code></pre>
<p>Y la interpretación probabilística que hay que saber hacer: la precisión de un clasificador depende de la <strong>tasa base</strong>. Con prevalencia del 1% y una prueba con sensibilidad 99% y especificidad 95%, la precisión es aproximadamente 17%, exactamente el cálculo de Bayes del módulo de probabilidad. Es el mismo resultado, y reconocerlo al instante es lo que se espera en el examen.</p>
<p>Sobre <strong>calibración</strong>: un modelo puede ordenar bien y estar mal calibrado. Decir "probabilidad 0.9" debería implicar que acierta el 90% de las veces en esos casos. ROC y AUC solo miden ordenación, no calibración; para la probabilidad real se usan curvas de fiabilidad y la pérdida logarítmica o Brier. Es una distinción muy preguntable porque afecta a la toma de decisiones: dos modelos con la misma AUC pueden llevar a decisiones distintas si uno está calibrado y el otro no.</p>

<h4>Maldición de la dimensionalidad y reducción</h4>
<p>En dimensión alta, el volumen crece tanto que los datos quedan dispersos: la distancia entre puntos tiende a concentrarse y la noción de "vecino cercano" pierde sentido. Consecuencia: los métodos basados en distancia (vecinos cercanos, agrupamiento) se degradan al aumentar la dimensión, y hacen falta muchos más datos para cubrir el espacio.</p>
<p>Las técnicas de reducción más citadas:</p>
<ul>
  <li><strong>PCA:</strong> proyección sobre las direcciones de máxima varianza; se calcula con la SVD de la matriz centrada. Es lineal y no supervisado, y equivale a truncar la SVD, como se vio en el módulo de álgebra lineal.</li>
  <li><strong>k-means:</strong> agrupa minimizando la suma de distancias al centroide. Converge a un óptimo local y minimiza una función no convexa, así que depende de la inicialización (de ahí k-means++). Supone grupos compactos y esféricos.</li>
  <li><strong>t-SNE y UMAP:</strong> reducción no lineal para visualización. Advertencia que hay que hacer explícita: <strong>las distancias entre grupos en una visualización t-SNE no son interpretables</strong>, y el resultado depende de los hiperparámetros. Sirven para ver estructura local, no para conclusiones cuantitativas.</li>
</ul>

<h4>Cómo se evalúa un experimento</h4>
<p>Lo que distingue una evaluación de posgrado de un informe:</p>
<ul>
  <li><strong>Líneas base</strong> razonables, no el modelo más débil posible.</li>
  <li><strong>Múltiples semillas o particiones</strong> y reporte de media y dispersión; un único resultado no es evidencia.</li>
  <li><strong>Pruebas de significancia</strong> cuando se comparan métodos, con corrección por comparaciones múltiples.</li>
  <li><strong>Datos de test reservados</strong> hasta el final, sin tocarlos durante el desarrollo.</li>
  <li><strong>Reproducibilidad:</strong> versiones, hiperparámetros, semillas, preprocesado y código.</li>
  <li><strong>Discusión del error</strong> y de los casos donde falla, no solo de la métrica global.</li>
</ul>
<p>Y la advertencia final, que resume el módulo: <strong>correlación no es causalidad</strong>. Un modelo que predice bien no ha explicado nada, y una asociación en los datos puede deberse a una variable de confusión. Distinguir predicción de explicación es la mitad de la madurez estadística, y en un tribunal de tesis es la diferencia entre un resultado y una afirmación.</p>
`,
      keyPoints: [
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
      traps: [
        "Reportar exactitud en un problema desbalanceado como si fuera una medida de calidad.",
        "Normalizar con todos los datos antes de dividir en entrenamiento y prueba.",
        "Elegir hiperparámetros con el conjunto de prueba.",
        "Interpretar distancias entre grupos en un t-SNE como si fueran métricas.",
        "Suponer que k-means encuentra el óptimo global.",
        "Confundir AUC con calibración o con utilidad para decidir.",
        "Presentar un único resultado sin dispersión ni líneas base."
      ],
      resources: [
        { type: "libro", title: "The Elements of Statistical Learning", author: "Hastie, Tibshirani & Friedman", note: "Gratuito en línea. La descomposición sesgo-varianza, regularización y validación con rigor.", url: "https://hastie.su.domains/ElemStatLearn/" },
        { type: "libro", title: "Pattern Recognition and Machine Learning", author: "Christopher Bishop", note: "La lectura bayesiana de la regularización y los fundamentos probabilísticos.", url: "" },
        { type: "libro", title: "Understanding Machine Learning: From Theory to Algorithms", author: "Shalev-Shwartz & Ben-David", note: "Gratuito. Marco teórico: riesgo, generalización y complejidad de la familia de hipótesis.", url: "" },
        { type: "paper", title: "A Survey of Cross-Validation Procedures", author: "Arlot & Celisse", note: "Cuándo usar cada tipo de validación y por qué la anidada es necesaria al ajustar hiperparámetros.", url: "" },
        { type: "paper", title: "On Calibration of Modern Neural Networks", author: "Guo et al. (2017)", note: "Por qué un modelo preciso puede estar mal calibrado y qué hacer.", url: "" }
      ],
      quiz: [
        { q: "Un modelo tiene error de entrenamiento muy bajo y error de test alto. ¿Qué componente del error domina?", options: ["Sesgo", "Varianza", "Ruido irreducible", "Ninguno"], answer: 1, explain: "Es sobreajuste: el modelo se adapta a la muestra concreta. Se corrige reduciendo complejidad, regularizando o con más datos." },
        { q: "¿Por qué la regularización L1 produce coeficientes exactamente cero?", options: ["Porque usa menos memoria", "Por la geometría de la norma 1: la región de penalización tiene vértices sobre los ejes, y el óptimo cae en ellos", "Porque el gradiente es constante", "Porque normaliza los datos"], answer: 1, explain: "La norma 1 es un rombo con vértices en los ejes; la solución tiende a tocar esos vértices, es decir, pesos nulos." },
        { q: "Se normalizan los datos usando la media y desviación de todo el conjunto y luego se divide en entrenamiento y prueba. ¿Qué problema hay?", options: ["Ninguno, es la práctica correcta", "Fuga de datos: las estadísticas de normalización incluyen información del conjunto de prueba", "Se pierde memoria", "No hay suficiente datos"], answer: 1, explain: "Las estadísticas deben calcularse solo con entrenamiento y aplicarse a prueba, o la estimación de error será optimista." },
        { q: "Un clasificador tiene exactitud del 99% en un problema donde el 1% de los casos son positivos. ¿Qué se puede concluir?", options: ["Que es excelente", "Que puede ser un clasificador trivial que siempre predice negativo; hay que mirar precisión, recall y la tasa base", "Que tiene buen recall", "Que está bien calibrado"], answer: 1, explain: "Es la paradoja de la exactitud: con clases desbalanceadas la métrica global puede ser engañosa incluso con un modelo inútil." },
        { q: "¿Cuál es la diferencia entre AUC y calibración?", options: ["Ninguna", "La AUC mide la capacidad de ordenar; la calibración mide si las probabilidades predichas corresponden a frecuencias reales", "La calibración solo aplica a regresión", "La AUC mide calibración"], answer: 1, explain: "Dos modelos con la misma AUC pueden diferir en calibración, y eso cambia las decisiones que se toman con sus probabilidades." },
        { q: "¿Por qué en una serie temporal la validación cruzada aleatoria es incorrecta?", options: ["Porque tarda más", "Porque usaría información del futuro para predecir el pasado, lo que es fuga de datos temporal", "Porque los datos son pocos", "Porque no admite k bloques"], answer: 1, explain: "En datos con dependencia temporal la división debe ser cronológica, y la validación por bloques." }
      ]
    },
    {
      id: "fd-m9",
      title: "Lenguajes formales y autómatas: de las expresiones regulares a Turing",
      level: "avanzado",
      hours: 6,
      objectives: [
        "Convertir un autómata finito no determinista en determinista y estimar su tamaño.",
        "Usar el lema de bombeo para demostrar que un lenguaje no es regular.",
        "Relacionar gramáticas, autómatas de pila y máquinas de Turing con la jerarquía de Chomsky.",
        "Distinguir lenguajes recursivos de los recursivamente enumerables y aplicar reducciones."
      ],
      lesson: `
<h4>Alfabetos, cadenas y lenguajes</h4>
<p>Un <strong>alfabeto</strong> <code>Σ</code> es un conjunto finito de símbolos. Una <strong>cadena</strong> es una secuencia finita de ellos; la cadena vacía se escribe <code>ε</code>. Un <strong>lenguaje</strong> es un conjunto de cadenas sobre <code>Σ</code>. Sobre lenguajes se definen tres operaciones básicas:</p>
<ul>
  <li><strong>Unión</strong>: <code>L₁ ∪ L₂</code>, las cadenas que están en alguno.</li>
  <li><strong>Concatenación</strong>: <code>L₁L₂</code>, las cadenas formadas por una de <code>L₁</code> seguida de una de <code>L₂</code>.</li>
  <li><strong>Cerradura de Kleene</strong>: <code>L*</code>, cero o más concatenaciones de cadenas de <code>L</code>.</li>
</ul>
<p>La jerarquía de Chomsky clasifica los lenguajes por la potencia del mecanismo que los reconoce. Esta tabla es la columna vertebral del tema:</p>
<table>
  <tr><th>Tipo</th><th>Gramática</th><th>Reconocedor</th><th>Ejemplo</th></tr>
  <tr><td>3 — Regular</td><td><code>A → aB</code> o <code>A → a</code></td><td>Autómata finito</td><td>Cadenas que terminan en 01</td></tr>
  <tr><td>2 — Libre de contexto</td><td><code>A → γ</code> (un no terminal a la izquierda)</td><td>Autómata de pila</td><td><code>aⁿbⁿ</code>, expresiones balanceadas</td></tr>
  <tr><td>1 — Sensible al contexto</td><td><code>αAβ → αγβ</code> con <code>γ ≠ ε</code></td><td>Autómata linealmente acotado</td><td><code>aⁿbⁿcⁿ</code></td></tr>
  <tr><td>0 — Sin restricciones</td><td>Cualquier regla</td><td>Máquina de Turing</td><td>Lenguajes recursivamente enumerables</td></tr>
</table>
<p>La inclusión es estricta: todo lenguaje regular es libre de contexto, todo libre de contexto es sensible al contexto y todo sensible al contexto es recursivamente enumerable; ninguna inclusión es una igualdad.</p>

<h4>Autómatas finitos</h4>
<p>Un autómata finito determinista (DFA) es una tupla <code>(Q, Σ, δ, q₀, F)</code>: estados, alfabeto, función de transición, estado inicial y estados de aceptación. En cada paso lee un símbolo y cambia de estado; acepta si termina en un estado final. Un autómata finito no determinista (NFA) puede tener varias transiciones para el mismo símbolo y transiciones vacías <code>ε</code>.</p>
<p>Ambos reconocen exactamente los mismos lenguajes: los regulares. La conversión de NFA a DFA se hace con la <strong>construcción de subconjuntos</strong>: cada estado del DFA es un conjunto de estados del NFA.</p>
<div class="callout"><div class="ct">De dónde sale el 2^n</div><p>Si el NFA tiene <code>n</code> estados, un estado del DFA es un subconjunto de ellos, y hay <code>2^n</code> subconjuntos posibles. Ese es el peor caso, y se alcanza: el lenguaje de las cadenas sobre <code>{0,1}</code> cuyo n-ésimo símbolo desde el final es 1 exige recordar los últimos <code>n</code> símbolos, y un DFA necesita <code>2^n</code> estados. El no determinismo no añade potencia, pero puede ahorrar estados de forma exponencial.</p></div>
<p>Las <strong>expresiones regulares</strong> son otra forma de describir los mismos lenguajes: se construyen con unión, concatenación y cerradura a partir de símbolos y <code>ε</code>. El teorema de Kleene establece la equivalencia entre expresiones regulares, autómatas finitos y gramáticas regulares. En la práctica, esta equivalencia es la base del análisis léxico de los compiladores: el lexer es un DFA construido a partir de expresiones regulares.</p>

<h4>El lema de bombeo para lenguajes regulares</h4>
<p>Si <code>L</code> es regular, existe una constante <code>p</code> (el número de estados del autómata) tal que toda cadena <code>w ∈ L</code> con <code>|w| ≥ p</code> se puede escribir <code>w = xyz</code> cumpliendo:</p>
<pre><code>|xy| ≤ p        |y| ≥ 1        xy^k z ∈ L para todo k ≥ 0</code></pre>
<div class="callout"><div class="ct">Por qué funciona</div><p>Al leer una cadena más larga que el número de estados, el autómata repite algún estado: hay un ciclo. La parte <code>y</code> es lo que se lee en ese ciclo, y se puede repetir cualquier número de veces (incluido cero) sin salir del lenguaje. El lema no demuestra que un lenguaje sea regular: demuestra que <strong>no</strong> lo es, por contradicción.</p></div>
<p>Ejemplo clásico. Sea <code>L = {aⁿbⁿ : n ≥ 0}</code>. Supongamos que es regular con constante <code>p</code> y tomemos <code>w = a^p b^p</code>. Como <code>|xy| ≤ p</code>, la parte <code>xy</code> está formada solo por aes, así que <code>y = a^m</code> con <code>m ≥ 1</code>. Entonces <code>xy²z = a^(p+m) b^p</code>, que tiene más aes que bes y no pertenece a <code>L</code>. Contradicción: <code>L</code> no es regular. Sí es libre de contexto, como muestra la gramática <code>S → aSb | ε</code>.</p>

<h4>Gramáticas libres de contexto y autómatas de pila</h4>
<p>Una gramática libre de contexto tiene reglas con un solo no terminal a la izquierda. Una derivación aplica reglas hasta obtener una cadena de terminales; el árbol de derivación muestra la estructura. Una gramática es <strong>ambigua</strong> si alguna cadena tiene dos árboles distintos: en expresiones aritméticas, <code>2 + 3 × 4</code> es ambigua sin reglas de precedencia, y la ambigüedad se elimina estratificando la gramática.</p>
<p>El <strong>autómata de pila</strong> (AP) añade una pila LIFO, que le permite recordar información ilimitada pero con acceso solo al tope. Los AP reconocen exactamente los lenguajes libres de contexto, igual que los autómatas finitos reconocen los regulares. El lema de bombeo para lenguajes libres de contexto es más complejo (dos partes que se bombean a la vez) y sirve para demostrar que <code>{aⁿbⁿcⁿ}</code> no es libre de contexto.</p>
<p>Para decidir pertenencia hay algoritmos: la conversión a forma normal de Chomsky y el algoritmo <strong>CYK</strong>, que trabaja en tiempo <code>O(n³)</code> con la longitud de la cadena. Es la base de los analizadores sintácticos y de algunos parsers de lenguaje natural.</p>

<h4>Máquinas de Turing</h4>
<p>Una máquina de Turing tiene una cinta infinita, un cabezal que lee y escribe y un control finito. Formalmente es <code>(Q, Σ, Γ, δ, q₀, q_acepta, q_rechaza)</code>, donde <code>Γ</code> es el alfabeto de cinta. Las variantes (multicinta, no determinista) no añaden potencia: reconocen los mismos lenguajes. La <strong>tesis de Church-Turing</strong> afirma que todo lo computable de forma efectiva lo es por una máquina de Turing; no es un teorema, es una tesis respaldada por la equivalencia de todos los modelos conocidos.</p>
<p>Un lenguaje es <strong>recursivo</strong> (decidible) si alguna máquina de Turing lo decide: siempre termina y responde sí o no. Es <strong>recursivamente enumerable</strong> si alguna máquina lo acepta: si la cadena pertenece, termina aceptando; si no, puede no terminar. Todo lenguaje recursivo es recursivamente enumerable, pero no al revés: el problema de la parada es el ejemplo canónico.</p>

<h4>Decidibilidad</h4>
<p>El <strong>problema de la parada</strong> pregunta si una máquina <code>M</code> se detiene con la entrada <code>w</code>. Es indecidible. La prueba es por diagonalización: si existiera <code>H(M, w)</code> que lo decidiera, se construiría <code>D(M)</code> que se detiene si y solo si <code>H(M, M)</code> dice que no se detiene. Aplicando <code>D</code> a sí misma se obtiene una contradicción.</p>
<p>Las <strong>reducciones</strong> permiten propagar la indecidibilidad: si <code>A</code> se reduce a <code>B</code> y <code>A</code> es indecidible, entonces <code>B</code> también lo es. El <strong>teorema de Rice</strong> generaliza el resultado: cualquier propiedad <em>semántica</em> no trivial de los lenguajes recursivamente enumerables es indecidible. Es semántica si depende del lenguaje que reconoce la máquina, no de su código; es no trivial si algunos lenguajes la cumplen y otros no. Por eso no se puede decidir si un programa cualquiera devuelve siempre cero, si termina para toda entrada o si su lenguaje es finito.</p>

<h4>Aplicaciones</h4>
<ul>
  <li><strong>Compiladores</strong>: el análisis léxico usa autómatas finitos; el sintáctico, gramáticas libres de contexto y autómatas de pila.</li>
  <li><strong>Procesamiento de lenguajes naturales</strong>: gramáticas y parsers, con CYK y formalismos más expresivos.</li>
  <li><strong>Concurrencia</strong>: los protocolos con estado finito se modelan como autómatas y se verifican por productos y equivalencias.</li>
  <li><strong>Verificación</strong>: la indecidibilidad marca el límite de lo que se puede automatizar; de ahí que se restrinjan los modelos (sistemas finitos, clases decidibles).</li>
</ul>

<h4>Qué se evalúa</h4>
<ul>
  <li>Construir un DFA desde un enunciado y convertir un NFA con la construcción de subconjuntos.</li>
  <li>Aplicar el lema de bombeo para demostrar no regularidad.</li>
  <li>Ubicar un lenguaje en la jerarquía de Chomsky y justificarlo.</li>
  <li>Distinguir decidible de recursivamente enumerable y usar una reducción.</li>
</ul>
      `,
      keyPoints: [
        "Jerarquía de Chomsky: regular ⊂ libre de contexto ⊂ sensible al contexto ⊂ recursivamente enumerable.",
        "NFA y DFA son equivalentes; el DFA puede necesitar hasta 2^n estados.",
        "Lema de bombeo: sirve para demostrar que un lenguaje NO es regular.",
        "Autómata de pila ≡ gramática libre de contexto; CYK decide pertenencia en O(n³).",
        "Recursivo = se decide siempre; recursivamente enumerable = se acepta, puede no terminar."
      ],
      traps: [
        "Usar el lema de bombeo para demostrar que un lenguaje sí es regular: solo sirve para refutar.",
        "Confundir libre de contexto con regular: aⁿbⁿ es libre de contexto pero no regular.",
        "Creer que las variantes de máquina de Turing (multicinta, no determinista) amplían lo computable."
      ],
      resources: [
        { type: "libro", title: "Introduction to the Theory of Computation", author: "Michael Sipser", note: "Texto base: autómatas, lemas de bombeo, decidibilidad y reducciones.", url: "" },
        { type: "libro", title: "Automata and Computability", author: "Dexter C. Kozen", note: "Bibliografía básica del curso, muy claro en la construcción de subconjuntos.", url: "" },
        { type: "libro", title: "Languages and Machines", author: "Thomas A. Sudkamp", note: "Bibliografía básica: gramáticas, jerarquía de Chomsky y computabilidad.", url: "" },
        { type: "video", title: "18.404J Theory of Computation", author: "MIT OpenCourseWare (Sipser)", note: "El autor del libro explicando autómatas, bombeo e indecidibilidad.", url: "https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/" }
      ],
      quiz: [
        { q: "¿Qué reconoce exactamente un autómata de pila?", options: ["Lenguajes regulares", "Lenguajes libres de contexto", "Lenguajes sensibles al contexto", "Todos los lenguajes"], answer: 1, explain: "La pila da memoria ilimitada con acceso al tope, justo lo que necesitan las gramáticas libres de contexto." },
        { q: "El lema de bombeo se usa para:", options: ["Demostrar que un lenguaje es regular", "Demostrar que un lenguaje no es regular", "Construir un DFA", "Calcular la complejidad de CYK"], answer: 1, explain: "Se supone regular el lenguaje y se llega a una contradicción." },
        { q: "En la jerarquía de Chomsky, el tipo 0 corresponde a:", options: ["Lenguajes regulares", "Lenguajes libres de contexto", "Lenguajes sensibles al contexto", "Lenguajes recursivamente enumerables"], answer: 3, explain: "Las gramáticas sin restricciones son equivalentes a las máquinas de Turing." },
        { q: "La diferencia entre un lenguaje recursivo y uno recursivamente enumerable es:", options: ["Ninguna", "Que el recursivo siempre termina y decide; el enumerable puede no terminar si la cadena no pertenece", "Que el enumerable es finito", "Que el recursivo necesita más memoria"], answer: 1, explain: "La máquina que acepta un lenguaje r.e. puede entrar en bucle con entradas que no pertenecen." },
        { q: "Si un NFA tiene 4 estados, ¿cuántos estados puede tener como máximo el DFA equivalente?", options: ["4", "8", "16", "32"], answer: 2, explain: "La construcción de subconjuntos produce hasta 2^4 = 16 estados." }
      ]
    },
    {
      id: "fd-m10",
      title: "Lógica computacional: demostración, programación lógica y verificación",
      level: "avanzado",
      hours: 6,
      objectives: [
        "Distinguir sintaxis, semántica y sistemas de demostración en el cálculo proposicional y de predicados.",
        "Analizar la lógica modal con semántica de mundos posibles y sus aplicaciones temporales y epistémicas.",
        "Programar en lógica con cláusulas definidas y explicar la resolución SLD y la negación por fallo.",
        "Relacionar la lógica con la complejidad y describir la verificación de modelos y la verificación de programas."
      ],
      lesson: `
<h4>Tres preguntas de la lógica computacional</h4>
<p>La lógica en computación responde a tres preguntas: qué se puede <strong>demostrar</strong> (sistemas de prueba), qué se puede <strong>computar</strong> (programación lógica) y qué se puede <strong>verificar</strong> (modelos y programas). Las tres se apoyan en las mismas nociones: sintaxis, semántica y consecuencia.</p>

<h4>Cálculo de proposiciones</h4>
<p>La sintaxis son fórmulas construidas con símbolos, negación, conjunción, disyunción e implicación. La semántica es una asignación de verdad que hace verdaderas o falsas las fórmulas. Una fórmula es <strong>válida</strong> si es verdadera en toda asignación, <strong>satisfacible</strong> si lo es en alguna e <strong>insatisfacible</strong> si no lo es en ninguna. La tabla de verdad tiene <code>2^n</code> filas: el método directo es exponencial.</p>
<p>Un <strong>sistema de demostración</strong> es un conjunto de axiomas y reglas que produce fórmulas a partir de otras. Se piden dos propiedades:</p>
<ul>
  <li><strong>Solidez</strong>: lo que se demuestra es consecuencia lógica.</li>
  <li><strong>Completitud</strong>: toda consecuencia lógica se puede demostrar.</li>
</ul>
<p>Hay varios sistemas equivalentes: axiomático (estilo Hilbert), deducción natural, cálculo de secuentes y <strong>resolución</strong>. La resolución trabaja con cláusulas (disyunciones de literales) y una única regla: de <code>(A ∨ B)</code> y <code>(¬B ∨ C)</code> se deduce <code>(A ∨ C)</code>. Para probar <code>KB ⊨ α</code> se añade <code>¬α</code> y se busca la cláusula vacía. La forma normal conjuntiva se obtiene eliminando implicaciones, moviendo negaciones hacia dentro y distribuyendo.</p>
<p>La lógica proposicional es decidible: basta recorrer las asignaciones. Pero la validez es <strong>coNP-completa</strong> y la satisfacibilidad es <strong>NP-completa</strong>, como se ve más abajo.</p>

<h4>Cálculo de predicados</h4>
<p>Añade objetos, predicados, funciones y cuantificadores. La semántica se da en un modelo con un dominio de objetos. Dos hechos importantes:</p>
<ul>
  <li>La lógica de primer orden es <strong>indecidible</strong> (Church-Turing), pero es <strong>semidecidible</strong>: si una fórmula es válida, un procedimiento de prueba termina; si no lo es, puede no terminar.</li>
  <li>Hay fragmentos decidibles: la lógica monádica, la aritmética de Presburger (sin multiplicación) y las lógicas descriptivas usadas en ontologías.</li>
</ul>
<p>La unificación calcula la sustitución que hace idénticos dos literales, y con ella la resolución se extiende a primer orden conservando solidez y completitud por refutación.</p>

<h4>Lógica modal</h4>
<p>La lógica modal añade dos operadores: <strong>necesidad</strong> <code>□φ</code> y <strong>posibilidad</strong> <code>◇φ</code>, con <code>◇φ ≡ ¬□¬φ</code>. La semántica de <strong>mundos posibles</strong> (Kripke) usa una estructura <code>(W, R, V)</code>: un conjunto de mundos, una relación de accesibilidad y una valoración. La cláusula central es:</p>
<pre><code>□φ es verdadera en w  ⟺  φ es verdadera en todo mundo accesible desde w</code></pre>
<div class="callout"><div class="ct">De dónde sale la jerarquía de sistemas</div><p>Las propiedades de la relación de accesibilidad se traducen en axiomas: <code>K: □(φ→ψ) → (□φ→□ψ)</code> vale en toda estructura; <code>T: □φ→φ</code> exige reflexividad; <code>4: □φ→□□φ</code>, transitividad; <code>5: ◇φ→□◇φ</code>, simetría o euclidianidad. De ahí los sistemas: <code>K</code>, <code>KT</code>, <code>S4 = KT4</code> y <code>S5 = KT45</code>. No son caprichos: cada axioma es la contrapartida de una propiedad de la relación.</p></div>
<p>Las lógicas modales especializadas son las que más se usan en computación:</p>
<table>
  <tr><th>Lógica</th><th>Qué expresa</th><th>Uso</th></tr>
  <tr><td>Epistémica</td><td><code>□φ</code>: «el agente sabe que φ»</td><td>Sistemas multiagente, protocolos de conocimiento</td></tr>
  <tr><td>Temporal lineal (LTL)</td><td>Tiempo como una sucesión de estados</td><td>Propiedades de ejecuciones de un programa</td></tr>
  <tr><td>Temporal ramificada (CTL)</td><td>Cuantificación sobre caminos</td><td>Verificación de modelos de sistemas reactivos</td></tr>
  <tr><td>Dinámica</td><td><code>[α]φ</code>: tras ejecutar el programa α, φ</td><td>Razonar sobre programas y corrección</td></tr>
</table>
<p>En CTL se combinan cuantificadores de camino (<code>A</code> todos, <code>E</code> alguno) con operadores temporales: <code>AX φ</code> (en todos los siguientes), <code>EX φ</code> (en alguno siguiente), <code>AG φ</code> (siempre en todos los caminos), <code>EF φ</code> (existe un camino que llega a φ), <code>A[φ U ψ]</code> (φ se mantiene hasta que ocurra ψ). Una propiedad típica de un protocolo es <code>AG(petición → AF respuesta)</code>: siempre que hay petición, en todo camino llega una respuesta.</p>

<h4>Verificación de modelos</h4>
<p>La verificación de modelos comprueba si un sistema finito de estados satisface una fórmula temporal. Se representa el sistema como una estructura de Kripke y se calcula el conjunto de estados donde la fórmula es verdadera, de dentro hacia fuera. La complejidad es <code>O(|M| · |φ|)</code>: lineal en el producto del tamaño del modelo y de la fórmula.</p>
<p>El problema práctico es la <strong>explosión de estados</strong>: el número de estados crece exponencialmente con el número de componentes concurrentes. Se combate con reducción de orden parcial, abstracción, simetrías y BDD o SAT. Aun así, es una de las técnicas más exitosas de la industria: se usa para verificar hardware y protocolos.</p>

<h4>Programación lógica</h4>
<p>Un programa lógico es un conjunto de <strong>cláusulas definidas</strong> (de Horn): una cabeza y un cuerpo de objetivos, como <code>abuelo(X,Z) :- padre(X,Y), padre(Y,Z)</code>. La computación es una <strong>resolución SLD</strong>: se parte de la consulta y se resuelve contra las cláusulas, aplicando unificación, hasta llegar a la cláusula vacía. Prolog es su implementación más conocida.</p>
<p>La semántica tiene dos lecturas: <strong>declarativa</strong> (lo que el programa implica lógicamente) y <strong>procedural</strong> (el orden en que Prolog busca). Que coincidan es una propiedad valiosa, pero no siempre se cumple: el orden de las cláusulas y de los objetivos afecta a la terminación, y la <strong>negación por fallo</strong> (<code>not p</code> se cumple si <code>p</code> no se puede demostrar) no es una negación lógica: puede dar resultados distintos según el orden. Por eso se estratifica el programa para darle sentido. Datalog, un subconjunto sin funciones, siempre termina y se usa en bases de datos deductivas.</p>

<h4>Decidibilidad y complejidad en lógica</h4>
<table>
  <tr><th>Problema</th><th>Complejidad</th></tr>
  <tr><td>SAT (satisfacibilidad proposicional)</td><td>NP-completo (Cook-Levin, 1971)</td></tr>
  <tr><td>3-SAT</td><td>NP-completo</td></tr>
  <tr><td>2-SAT</td><td>P (grafo de implicaciones y componentes fuertemente conexas)</td></tr>
  <tr><td>Horn-SAT</td><td>P (propagación unitaria)</td></tr>
  <tr><td>Validez proposicional</td><td>coNP-completo</td></tr>
  <tr><td>Validez en primer orden</td><td>Indecidible (semidecidible)</td></tr>
</table>
<p>El <strong>teorema de Cook-Levin</strong> demuestra que SAT es NP-completo construyendo, para cualquier problema en NP y cualquier entrada, una fórmula proposicional que es satisfacible si y solo si existe una computación aceptante de la máquina de Turing no determinista. La fórmula codifica la cinta, el estado y la posición del cabezal en cada paso.</p>
<div class="callout"><div class="ct">De dónde sale el tamaño de la fórmula</div><p>Si la máquina corre en tiempo <code>p(n)</code>, hay que codificar <code>p(n)</code> configuraciones, cada una con <code>p(n)</code> celdas de cinta y un estado. El número de variables es del orden de <code>p(n)²</code>, polinómico. La reducción es eficiente, y por eso SAT es NP-duro además de estar en NP.</p></div>
<p>La relación entre lógica y complejidad va más allá: el teorema de Fagin caracteriza NP como la clase de propiedades expresables en lógica existencial de segundo orden. Es el puente entre la teoría de la computación y la teoría de modelos.</p>

<h4>Demostración automática</h4>
<p>Los demostradores modernos se basan en SAT. El procedimiento <strong>DPLL</strong> combina propagación unitaria, elección de literales y backtracking con retroceso cronológico. Los solvers actuales (<strong>CDCL</strong>) añaden aprendizaje de cláusulas, reinicios y heurísticas de decisión, y resuelven instancias con millones de variables. Para primer orden se usan resolución con unificación, paramodulación y teorías de fondo; para sistemas finitos, la verificación de modelos suele ser más directa que demostrar teoremas.</p>

<h4>Aplicaciones</h4>
<ul>
  <li><strong>Verificación de programas</strong>: la lógica de Hoare escribe <code>{P} S {Q}</code> (precondición, programa, poscondición) con invariantes de bucle. La corrección <em>parcial</em> dice que si el programa termina, cumple; la <em>total</em> exige además terminación.</li>
  <li><strong>Sistemas concurrentes</strong>: propiedades de seguridad («nunca ocurre lo malo») y de vivacidad («tarde o temprano ocurre lo bueno»), equidad y ausencia de interbloqueo, expresadas en lógica temporal.</li>
  <li><strong>Representación del conocimiento</strong>: lógicas descriptivas con TBox (terminología) y ABox (individuos), que sustentan lenguajes de ontologías como OWL.</li>
  <li><strong>Lingüística computacional</strong>: gramáticas lógicas, parsing y semántica composicional.</li>
</ul>

<h4>Qué se evalúa</h4>
<ul>
  <li>Probar por resolución y explicar solidez y completitud.</li>
  <li>Interpretar una fórmula modal en una estructura de Kripke y reconocer el sistema.</li>
  <li>Escribir un programa lógico y explicar el papel de la unificación y de la negación por fallo.</li>
  <li>Ubicar SAT, 2-SAT y Horn-SAT en su clase de complejidad y explicar Cook-Levin.</li>
  <li>Formular una propiedad de un protocolo en CTL.</li>
</ul>
      `,
      keyPoints: [
        "Resolución: se prueba KB ⊨ α añadiendo ¬α y buscando la cláusula vacía.",
        "Primer orden: indecidible pero semidecidible; hay fragmentos decidibles.",
        "Modal: □φ en w si φ en todos los mundos accesibles; los axiomas reflejan propiedades de R.",
        "SAT es NP-completo (Cook-Levin); 2-SAT y Horn-SAT están en P.",
        "Verificación de modelos: O(|M|·|φ|), con la explosión de estados como límite práctico.",
        "Cláusulas de Horn + SLD = programación lógica; la negación por fallo no es lógica."
      ],
      traps: [
        "Creer que la negación por fallo de Prolog equivale a la negación lógica.",
        "Confundir corrección parcial con total: falta la demostración de terminación.",
        "Pensar que la lógica de primer orden es decidible: solo lo es en fragmentos restringidos."
      ],
      resources: [
        { type: "libro", title: "Logic in Computer Science", author: "Huth y Ryan", note: "Bibliografía básica: lógica proposicional, de predicados, modal, verificación de modelos y programas.", url: "" },
        { type: "libro", title: "From Logic Programming to Prolog", author: "K. Apt", note: "Bibliografía básica de programación lógica: cláusulas, SLD y semántica.", url: "" },
        { type: "libro", title: "Lógica para principiantes", author: "María Manzano", note: "Introducción clara a la lógica de primer orden y a la teoría de modelos.", url: "" },
        { type: "libro", title: "Computability and Logic", author: "Boolos, Jeffrey y Burgess", note: "Decidibilidad, indecidibilidad y los teoremas límite.", url: "" },
        { type: "video", title: "Logic and Verification (clases)", author: "Cursos abiertos de métodos formales", note: "Lógica modal, CTL y verificación de modelos con ejemplos.", url: "" }
      ],
      quiz: [
        { q: "¿Qué significa que un sistema de demostración sea completo?", options: ["Que no produce fórmulas falsas", "Que toda consecuencia lógica se puede demostrar en él", "Que siempre termina", "Que usa tablas de verdad"], answer: 1, explain: "La completitud garantiza que no se queda sin demostrar nada que sea consecuencia lógica; la solidez es la propiedad contraria (no demostrar falsedades)." },
        { q: "En una estructura de Kripke, □φ es verdadera en un mundo w si:", options: ["φ es verdadera en w", "φ es verdadera en algún mundo accesible", "φ es verdadera en todos los mundos accesibles desde w", "w no tiene accesibles"], answer: 2, explain: "La necesidad cuantifica universalmente sobre los mundos accesibles." },
        { q: "El problema SAT es:", options: ["Decidible en tiempo lineal", "NP-completo", "Indecidible", "coNP-completo"], answer: 1, explain: "Cook-Levin demuestra que es NP-completo; la validez proposicional es coNP-completa." },
        { q: "¿Por qué 2-SAT está en P y 3-SAT no se sabe?", options: ["Porque 2-SAT tiene menos variables", "Porque 2-SAT se reduce a un problema de alcanzabilidad en un grafo de implicaciones", "Porque 3-SAT es indecidible", "Porque 2-SAT usa Prolog"], answer: 1, explain: "2-SAT se resuelve con implicaciones y componentes fuertemente conexas; 3-SAT es NP-completo." },
        { q: "La negación por fallo en Prolog se caracteriza por:", options: ["Ser idéntica a la negación lógica", "No ser monótona: el resultado puede depender del orden de las cláusulas", "No existir", "Ser siempre completa"], answer: 1, explain: "not p se cumple si p no se puede demostrar, lo que depende del programa y del orden; por eso se estratifica." }
      ]
    }
  ],
  books: [
    { type: "libro", title: "Introduction to the Theory of Computation", author: "Michael Sipser", note: "Autómatas, decidibilidad y complejidad. El estándar del área.", url: "" },
    { type: "libro", title: "Linear Algebra and Its Applications", author: "Gilbert Strang", note: "Álgebra lineal con orientación a aplicaciones y excelente tratamiento de SVD.", url: "" },
    { type: "libro", title: "Discrete Mathematics and Its Applications", author: "Kenneth Rosen", note: "Lógica, demostraciones y conteo. El más usado en cursos de posgrado.", url: "" },
    { type: "libro", title: "Introduction to Probability", author: "Bertsekas & Tsitsiklis", note: "Probabilidad con ejercicios exigentes y bien elegidos.", url: "" },
    { type: "libro", title: "All of Statistics", author: "Larry Wasserman", note: "Inferencia y métodos experimentales en formato compacto.", url: "" },
    { type: "libro", title: "Convex Optimization", author: "Boyd & Vandenberghe", note: "Gratuito. Convexidad, Lagrange y KKT con orientación a ingeniería.", url: "https://web.stanford.edu/~boyd/cvxbook/" },
    { type: "libro", title: "Numerical Linear Algebra", author: "Trefethen & Bau", note: "Condicionamiento y estabilidad: la distinción que decide si un resultado numérico es creíble.", url: "" },
    { type: "libro", title: "Introduction to Graph Theory", author: "Douglas West", note: "Planaridad, coloreo y Ramsey con ejercicios.", url: "" },
    { type: "libro", title: "The Elements of Statistical Learning", author: "Hastie, Tibshirani & Friedman", note: "Gratuito. Sesgo-varianza, regularización y validación con rigor.", url: "https://hastie.su.domains/ElemStatLearn/" },
    { type: "libro", title: "Mathematics for Machine Learning", author: "Deisenroth, Faisal & Ong", note: "Gratuito. Une álgebra lineal, cálculo y probabilidad con el aprendizaje automático.", url: "https://mml-book.github.io/" }
  ],
  videos: [
    { type: "video", title: "18.06 Linear Algebra", author: "Gilbert Strang, MIT OCW", note: "El curso de álgebra lineal de referencia, con las clases de SVD y proyecciones.", url: "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/" },
    { type: "video", title: "6.042J Mathematics for Computer Science", author: "MIT OpenCourseWare", note: "Lógica, inducción, conteo y probabilidad discreta.", url: "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/" },
    { type: "video", title: "6.041 Probabilistic Systems Analysis", author: "MIT OpenCourseWare (Tsitsiklis)", note: "Probabilidad de base sólida, con el autor del libro de texto.", url: "https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/" },
    { type: "video", title: "18.404J Theory of Computation", author: "MIT OpenCourseWare (Sipser)", note: "El propio Sipser enseñando autómatas y decidibilidad.", url: "https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/" }
  ],
  courses: [
    { type: "curso", title: "Mathematics for Machine Learning", author: "Imperial College / Coursera", note: "Álgebra lineal y probabilidad orientadas a aplicaciones. Buen puente entre fundamentos y práctica.", url: "" }
  ]
});
