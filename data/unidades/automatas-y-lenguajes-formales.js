/* ============================================================
   Lecciones por unidad · AUTÓMATAS Y LENGUAJES FORMALES (básica)
   Una lección y un quiz por unidad oficial del plan PCIC.
   Cada lección sigue los subtemas oficiales de su unidad.
   ============================================================ */
window.UNIT_LESSONS = window.UNIT_LESSONS || [];
window.UNIT_LESSONS.push({
  programSlug: "automatas-y-lenguajes-formales",
  lessons: [

    /* ---------------- Unidad 1 ---------------- */
    {
      id: "alf-u1",
      unitNum: 1,
      title: "Lenguajes regulares y autómatas finitos",
      level: "base",
      hours: 6,
      objectives: [
        "Definir formalmente un AFD, un AFND y un AFND-ε, y explicar qué cambia entre ellos.",
        "Convertir un AFND en un AFD con la construcción de subconjuntos y estimar el tamaño resultante.",
        "Traducir entre expresiones regulares y autómatas finitos en ambos sentidos."
      ],
      lesson: `
<h4>1.1 Autómatas finitos deterministas</h4>
<p>Un <strong>autómata finito determinista</strong> (AFD) es una 5-tupla M = (Q, Σ, δ, q<sub>0</sub>, F): un conjunto finito de estados Q, un alfabeto Σ, una función de transición δ : Q × Σ → Q, un estado inicial q<sub>0</sub> y un conjunto de estados de aceptación F ⊆ Q. Lee la cadena símbolo a símbolo, cambia de estado según δ y acepta si al terminar está en un estado de F. El lenguaje que reconoce, L(M), es el conjunto de cadenas aceptadas. Un lenguaje es <strong>regular</strong> si algún AFD lo reconoce.</p>
<p>Lo esencial del modelo es que su única memoria es el estado actual. Diseñar un AFD consiste en decidir <em>qué hay que recordar</em> del prefijo leído. Ejemplo: números binarios divisibles entre 3. Basta recordar el resto módulo 3, y leer un bit b desde el resto r lleva al resto (2r + b) mod 3:</p>
<table>
  <tr><th>Estado (resto)</th><th>lee 0</th><th>lee 1</th></tr>
  <tr><td>r0 (inicial, aceptación)</td><td>r0</td><td>r1</td></tr>
  <tr><td>r1</td><td>r2</td><td>r0</td></tr>
  <tr><td>r2</td><td>r1</td><td>r2</td></tr>
</table>
<p>Con «110» (seis) el recorrido es r0 → r1 → r0 → r0 y se acepta; con «101» (cinco) es r0 → r1 → r2 → r2 y se rechaza.</p>

<h4>Autómatas no deterministas y variantes</h4>
<p>Un <strong>AFND</strong> cambia la función de transición por δ : Q × Σ → P(Q): desde un estado y un símbolo puede ir a varios estados o a ninguno. Acepta si <em>alguna</em> de las ramas de cómputo termina en un estado de aceptación. El <strong>AFND-ε</strong> añade transiciones que no consumen símbolo. Ninguna de las dos extensiones aumenta el poder expresivo:</p>
<ul>
  <li><strong>Eliminación de ε:</strong> se calcula la ε-clausura de cada estado (los estados alcanzables solo con ε) y se redefine δ sobre clausuras.</li>
  <li><strong>Construcción de subconjuntos:</strong> cada estado del AFD es un conjunto de estados del AFND. Se parte de la clausura del estado inicial y se generan solo los subconjuntos alcanzables. Es de aceptación todo subconjunto que contenga algún estado final.</li>
</ul>
<p>El coste está en el tamaño: un AFND de n estados puede requerir hasta <strong>2<sup>n</sup></strong> estados en el AFD, y la cota se alcanza. El lenguaje «el n-ésimo símbolo contando desde el final es 1» tiene un AFND de n + 1 estados, pero todo AFD que lo reconozca necesita al menos 2<sup>n</sup>, porque debe recordar los últimos n símbolos. El no determinismo no da más poder, pero sí puede dar <strong>concisión exponencial</strong>.</p>
<p>Otras variantes que conviene reconocer: los <strong>autómatas bidireccionales</strong> (pueden mover la cabeza a izquierda y derecha) también reconocen solo lenguajes regulares; las <strong>máquinas de Moore y de Mealy</strong> no aceptan o rechazan, sino que producen una salida por estado o por transición (son transductores, base de circuitos secuenciales y analizadores léxicos).</p>
<p>Todo lenguaje regular tiene un <strong>AFD mínimo único</strong> salvo renombrar estados. El teorema de Myhill-Nerode lo justifica: el número de estados del AFD mínimo es el número de clases de equivalencia de la relación «x e y son indistinguibles si para toda z, xz ∈ L ⇔ yz ∈ L». El algoritmo de Hopcroft minimiza en O(n log n). Si esa relación tiene infinitas clases, el lenguaje no es regular; es la otra forma, junto con el lema de bombeo, de demostrar no regularidad.</p>

<h4>1.2 Expresiones regulares</h4>
<p>Las expresiones regulares se definen por inducción: ∅, ε y cada símbolo a ∈ Σ son expresiones regulares; si r y s lo son, también lo son r | s (unión), rs (concatenación) y r* (estrella de Kleene). Ejemplos sobre {0, 1}:</p>
<pre><code>(0|1)*01         cadenas que terminan en 01
1*(01*01*)*      cadenas con un numero par de ceros
(0|1)*1(0|1)(0|1) el tercer simbolo desde el final es 1</code></pre>
<p>El <strong>teorema de Kleene</strong> establece que las expresiones regulares describen exactamente los lenguajes regulares. La equivalencia se prueba con dos construcciones:</p>
<ul>
  <li><strong>De expresión a autómata (Thompson):</strong> se construye un AFND-ε por inducción sobre la expresión, con un fragmento por operador. El resultado tiene O(|r|) estados, un solo estado inicial y uno final. Es lo que usan grep y los generadores de analizadores léxicos.</li>
  <li><strong>De autómata a expresión:</strong> por eliminación de estados (se van quitando estados y etiquetando las aristas con expresiones cada vez más largas) o resolviendo un sistema de ecuaciones con el lema de Arden (X = AX | B tiene solución X = A*B si ε ∉ A). La expresión resultante puede ser exponencialmente más larga que el autómata.</li>
</ul>
<p>Las tres representaciones (AFD, AFND, expresión regular) son intercambiables, y elegir bien cuál usar es parte del oficio: el AFD para decidir la pertenencia en tiempo lineal y para minimizar, el AFND para construir rápido y combinar, la expresión regular para escribir y leer.</p>

<h4>Propiedades de cierre y límites</h4>
<p>Los lenguajes regulares son cerrados bajo unión, concatenación, estrella, intersección, complemento, diferencia e inversión. La intersección se obtiene con el <strong>autómata producto</strong> (estados = pares de estados) y el complemento intercambiando estados finales y no finales <em>en un AFD completo</em>. Son decidibles la pertenencia, el vacío, la finitud y la equivalencia de dos AFD.</p>
<p>El límite del modelo es que un autómata finito <strong>no puede contar</strong> sin cota: {a<sup>n</sup>b<sup>n</sup> | n ≥ 0} y el lenguaje de los paréntesis balanceados no son regulares. Para ellos hace falta la pila de la unidad 2.</p>
`,
      keyPoints: [
        "AFD = (Q, Σ, δ, q0, F) con δ : Q × Σ → Q; la única memoria es el estado.",
        "AFD, AFND y AFND-ε reconocen exactamente los mismos lenguajes: los regulares.",
        "Construcción de subconjuntos: hasta 2^n estados, y esa cota se alcanza.",
        "Teorema de Kleene: expresiones regulares ≡ autómatas finitos (Thompson en un sentido, eliminación de estados o Arden en el otro).",
        "Todo lenguaje regular tiene un AFD mínimo único (Myhill-Nerode).",
        "Cerrados bajo unión, intersección (producto), complemento, concatenación y estrella."
      ],
      traps: [
        "Decir que el AFND es más potente que el AFD: es más conciso, no más potente.",
        "Complementar un AFND intercambiando estados finales: solo funciona en un AFD completo.",
        "Olvidar las transiciones ε al calcular la clausura en la construcción de subconjuntos.",
        "Confundir ∅ (ninguna cadena) con ε (la cadena vacía) en las expresiones regulares."
      ],
      resources: [
        { type: "libro", title: "Introduction to the Theory of Computation", author: "Michael Sipser", note: "Bibliografía básica oficial. Capítulo 1: autómatas finitos, no determinismo, expresiones regulares y no regularidad.", url: "" },
        { type: "libro", title: "Automata and Computability", author: "Dexter C. Kozen", note: "Bibliografía básica oficial. Lecciones cortas; las de Myhill-Nerode y minimización son especialmente claras.", url: "" },
        { type: "libro", title: "Introduction to Automata Theory, Languages, and Computation", author: "J. E. Hopcroft y J. D. Ullman", note: "Bibliografía complementaria oficial. Capítulos 2 y 3, con las construcciones paso a paso.", url: "" },
        { type: "video", title: "18.404J Theory of Computation", author: "MIT OpenCourseWare (Sipser)", note: "Clases 1 a 3: autómatas finitos, no determinismo y expresiones regulares.", url: "https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/" }
      ],
      quiz: [
        { q: "Un AFND tiene n estados. En el peor caso, ¿cuántos estados puede necesitar un AFD equivalente?", options: ["n", "n²", "2ⁿ", "n!"], answer: 2, explain: "La construcción de subconjuntos genera como mucho un estado por subconjunto de Q, es decir, 2ⁿ, y hay lenguajes que alcanzan esa cota." },
        { q: "¿Qué afirmación sobre AFD y AFND es correcta?", options: ["El AFND reconoce más lenguajes que el AFD", "Reconocen los mismos lenguajes, aunque el AFND puede ser exponencialmente más pequeño", "El AFD reconoce más lenguajes porque no tiene transiciones ε", "Solo coinciden si el AFND no tiene transiciones ε"], answer: 1, explain: "Ambos reconocen exactamente los lenguajes regulares; la diferencia es de concisión, no de poder expresivo." },
        { q: "¿Qué expresión regular describe las cadenas sobre {a, b} que terminan en ab?", options: ["(a|b)*ab", "ab(a|b)*", "(ab)*", "a*b*"], answer: 0, explain: "(a|b)* admite cualquier prefijo y ab fija el final. ab(a|b)* describe las que empiezan por ab." },
        { q: "El autómata de restos módulo 3 empieza en r0 y lee la cadena binaria 101. ¿En qué estado termina?", options: ["r0", "r1", "r2", "Rechaza antes de terminar"], answer: 2, explain: "r0 → r1 (lee 1) → r2 (lee 0: 2·1+0 = 2) → r2 (lee 1: 2·2+1 = 5 ≡ 2). Cinco no es divisible entre 3." },
        { q: "Para complementar un lenguaje regular dado por un autómata, ¿qué hay que hacer?", options: ["Intercambiar finales y no finales en cualquier AFND", "Intercambiar finales y no finales en un AFD completo", "Invertir todas las transiciones", "Aplicar la estrella de Kleene"], answer: 1, explain: "En un AFND, una cadena puede tener ramas que aceptan y otras que no; intercambiar finales no da el complemento. Hay que determinizar (y completar) primero." },
        { q: "¿Qué garantiza el teorema de Myhill-Nerode?", options: ["Que todo AFND tiene un AFD de igual tamaño", "Que todo lenguaje regular tiene un AFD mínimo único salvo renombrado, con tantos estados como clases de equivalencia", "Que toda expresión regular es más corta que su autómata", "Que los lenguajes regulares son cerrados bajo intersección"], answer: 1, explain: "Las clases de la relación de indistinguibilidad corresponden a los estados del AFD mínimo; si hay infinitas, el lenguaje no es regular." }
      ]
    },

    /* ---------------- Unidad 2 ---------------- */
    {
      id: "alf-u2",
      unitNum: 2,
      title: "Lenguajes libres de contexto y autómatas de pila",
      level: "intermedio",
      hours: 6,
      objectives: [
        "Escribir gramáticas libres de contexto, construir derivaciones y árboles, y detectar ambigüedad.",
        "Pasar una gramática a forma normal de Chomsky y explicar para qué sirve (CYK).",
        "Diseñar autómatas de pila y relacionarlos con las gramáticas libres de contexto."
      ],
      lesson: `
<h4>2.1 Gramáticas libres de contexto</h4>
<p>Una <strong>gramática libre de contexto</strong> (GLC) es G = (V, Σ, R, S): variables V, terminales Σ, reglas R de la forma A → α con A ∈ V y α ∈ (V ∪ Σ)*, y una variable inicial S. «Libre de contexto» significa que A se puede reescribir sin mirar lo que la rodea. El lenguaje L(G) son las cadenas de terminales que se derivan desde S.</p>
<pre><code>S -> aSb | ε              genera a^n b^n
S -> (S)S | ε             parentesis balanceados
S -> aSa | bSb | a | b | ε  palindromos sobre {a, b}</code></pre>
<p>Una derivación se representa con un <strong>árbol de derivación</strong>: la raíz es S, cada nodo interno aplica una regla y las hojas, leídas de izquierda a derecha, dan la cadena. Varias derivaciones pueden compartir árbol; lo que importa es el árbol.</p>

<h4>Ambigüedad</h4>
<p>Una gramática es <strong>ambigua</strong> si alguna cadena tiene dos árboles de derivación distintos (equivalentemente, dos derivaciones por la izquierda distintas). El ejemplo clásico es E → E + E | E * E | id: «id + id * id» admite dos árboles, y cada uno sugiere una precedencia distinta. Se elimina estratificando la gramática por niveles de precedencia:</p>
<pre><code>E -> E + T | T
T -> T * F | F
F -> ( E ) | id</code></pre>
<p>Otro caso conocido es el «else colgante» de los lenguajes de programación. Dos hechos que se preguntan a menudo: existen lenguajes <strong>inherentemente ambiguos</strong>, para los que toda gramática es ambigua (por ejemplo {a<sup>i</sup>b<sup>j</sup>c<sup>k</sup> | i = j o j = k}), y decidir si una GLC es ambigua es <strong>indecidible</strong> (unidad 4).</p>

<h4>Formas normales y CYK</h4>
<p>En <strong>forma normal de Chomsky</strong> (FNC) toda regla es A → BC o A → a, y se admite S → ε si ε pertenece al lenguaje. Toda GLC se puede pasar a FNC eliminando reglas ε, reglas unitarias (A → B) y símbolos inútiles, y partiendo los lados derechos largos. Dos consecuencias:</p>
<ul>
  <li>Toda derivación de una cadena de longitud n ≥ 1 tiene exactamente <strong>2n − 1 pasos</strong>, y los árboles son binarios.</li>
  <li>El algoritmo <strong>CYK</strong> (Cocke-Younger-Kasami), por programación dinámica, decide si w ∈ L(G) en tiempo <strong>O(n³ · |G|)</strong>: la tabla guarda qué variables generan cada subcadena.</li>
</ul>
<p>La <strong>forma normal de Greibach</strong> (toda regla empieza por un terminal, A → aα) sirve para construir directamente un autómata de pila sin transiciones ε de lectura.</p>

<h4>2.2 Autómatas de pila</h4>
<p>Un <strong>autómata de pila</strong> (AP) es un autómata finito con una pila de capacidad ilimitada: P = (Q, Σ, Γ, δ, q<sub>0</sub>, Z<sub>0</sub>, F), donde Γ es el alfabeto de pila y δ(q, a, X) da pares (p, γ): desde el estado q, leyendo a (o ε) con X en la cima, pasa a p y sustituye X por la cadena γ. Por defecto es <strong>no determinista</strong>.</p>
<p>AP para a<sup>n</sup>b<sup>n</sup>: en el estado q<sub>a</sub> apila una A por cada a; al ver la primera b pasa a q<sub>b</sub> y desapila una A por cada b; acepta si al terminar la entrada vuelve a ver Z<sub>0</sub>. La pila hace justo lo que le faltaba al autómata finito: <strong>contar sin cota</strong>, aunque solo en orden LIFO.</p>
<p>Hay dos criterios de aceptación, por <strong>estado final</strong> y por <strong>pila vacía</strong>, y para el AP no determinista son equivalentes. El resultado central de la unidad es:</p>
<p><strong>Un lenguaje es libre de contexto si y solo si algún autómata de pila lo reconoce.</strong> De gramática a AP: el AP simula derivaciones por la izquierda, expandiendo variables en la cima y casando terminales con la entrada. De AP a gramática: se crea una variable A<sub>pq</sub> por cada par de estados, que genera lo que lleva de p a q dejando la pila como estaba.</p>

<h4>Determinismo, límites y cierre</h4>
<p>A diferencia del caso finito, el <strong>AP determinista es estrictamente menos potente</strong>. Los lenguajes libres de contexto deterministas son justo los que reconocen los analizadores LR, y nunca son inherentemente ambiguos. {ww<sup>R</sup>} (palíndromos de longitud par) es libre de contexto pero no determinista: el autómata tendría que adivinar dónde está la mitad.</p>
<p>El <strong>lema de bombeo para libres de contexto</strong> dice que toda cadena larga z del lenguaje se puede escribir z = uvwxy con |vwx| ≤ p y |vx| ≥ 1, de modo que uv<sup>i</sup>wx<sup>i</sup>y está en el lenguaje para todo i ≥ 0. Con él se prueba que {a<sup>n</sup>b<sup>n</sup>c<sup>n</sup>} y {ww} no son libres de contexto.</p>
<p>Cierre: los libres de contexto son cerrados bajo unión, concatenación, estrella, homomorfismo e <strong>intersección con un regular</strong>, pero <strong>no</strong> bajo intersección ni complemento. El contraejemplo: {a<sup>n</sup>b<sup>n</sup>c<sup>m</sup>} ∩ {a<sup>m</sup>b<sup>n</sup>c<sup>n</sup>} = {a<sup>n</sup>b<sup>n</sup>c<sup>n</sup>}. Son decidibles la pertenencia y el vacío; la equivalencia de dos GLC y la ambigüedad no lo son.</p>
`,
      keyPoints: [
        "GLC: reglas A → α; el lenguaje son las cadenas de terminales derivables desde S.",
        "Ambigua = alguna cadena con dos árboles de derivación; hay lenguajes inherentemente ambiguos.",
        "FNC: reglas A → BC o A → a; derivaciones de 2n − 1 pasos y CYK en O(n³·|G|).",
        "AP = autómata finito + pila; aceptación por estado final ≡ por pila vacía (no deterministas).",
        "Libre de contexto ⇔ reconocido por un AP no determinista.",
        "AP determinista < AP no determinista: ww^R es libre de contexto pero no determinista.",
        "Cerrados bajo unión, concatenación, estrella e intersección con regulares; no bajo intersección ni complemento."
      ],
      traps: [
        "Suponer que, como en los autómatas finitos, el AP determinista equivale al no determinista.",
        "Confundir gramática ambigua con lenguaje inherentemente ambiguo: muchas gramáticas ambiguas tienen una equivalente que no lo es.",
        "Afirmar que los libres de contexto son cerrados bajo intersección; solo lo son bajo intersección con un regular.",
        "En el lema de bombeo, olvidar que se bombean dos partes (v y x) a la vez y que |vwx| ≤ p."
      ],
      resources: [
        { type: "libro", title: "Introduction to the Theory of Computation", author: "Michael Sipser", note: "Bibliografía básica oficial. Capítulo 2: gramáticas, FNC, autómatas de pila y lema de bombeo.", url: "" },
        { type: "libro", title: "Languages and Machines", author: "Thomas A. Sudkamp", note: "Bibliografía básica oficial. Muy detallado en formas normales y en la equivalencia gramática-autómata.", url: "" },
        { type: "libro", title: "Introduction to Automata Theory, Languages, and Computation", author: "J. E. Hopcroft y J. D. Ullman", note: "Bibliografía complementaria oficial. Capítulos 4 a 6, con CYK y propiedades de cierre.", url: "" },
        { type: "video", title: "18.404J Theory of Computation", author: "MIT OpenCourseWare (Sipser)", note: "Clases 4 y 5: gramáticas libres de contexto y autómatas de pila.", url: "https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/" }
      ],
      quiz: [
        { q: "En forma normal de Chomsky, ¿cuántos pasos tiene la derivación de una cadena de longitud n ≥ 1?", options: ["n", "n + 1", "2n − 1", "n²"], answer: 2, explain: "Se necesitan n − 1 reglas A → BC para crear n variables y n reglas A → a para convertirlas en terminales: 2n − 1." },
        { q: "¿Cuál de estos lenguajes es libre de contexto pero no regular?", options: ["{aⁿbⁿ | n ≥ 0}", "{aⁿbⁿcⁿ | n ≥ 0}", "Cadenas con un número par de a", "{ww | w ∈ {a, b}*}"], answer: 0, explain: "aⁿbⁿ lo genera S → aSb | ε y no es regular. aⁿbⁿcⁿ y ww no son libres de contexto; el número par de a es regular." },
        { q: "¿Qué afirmación sobre el cierre de los lenguajes libres de contexto es correcta?", options: ["Son cerrados bajo intersección y complemento", "No son cerrados bajo intersección, pero la intersección con un regular sí es libre de contexto", "Solo son cerrados bajo unión", "Son cerrados bajo complemento pero no bajo unión"], answer: 1, explain: "{aⁿbⁿcᵐ} ∩ {aᵐbⁿcⁿ} = {aⁿbⁿcⁿ} prueba que no son cerrados bajo intersección; el producto AP × AFD da la intersección con un regular." },
        { q: "¿Qué relación hay entre los autómatas de pila deterministas y los no deterministas?", options: ["Son equivalentes, como los autómatas finitos", "El determinista reconoce estrictamente menos lenguajes", "El determinista reconoce más lenguajes", "Solo difieren en la aceptación por pila vacía"], answer: 1, explain: "ww^R es libre de contexto pero ningún AP determinista lo reconoce: tendría que adivinar la mitad de la cadena." },
        { q: "¿Cuándo es ambigua una gramática libre de contexto?", options: ["Cuando tiene más de una regla por variable", "Cuando alguna cadena tiene dos árboles de derivación distintos", "Cuando genera un lenguaje infinito", "Cuando tiene reglas ε"], answer: 1, explain: "La ambigüedad es tener dos árboles (o dos derivaciones por la izquierda) para una misma cadena, no tener varias reglas." },
        { q: "¿Cuál es la complejidad del algoritmo CYK para decidir si w, con |w| = n, pertenece a L(G)?", options: ["O(n)", "O(n log n)", "O(n³ · |G|)", "Exponencial en n"], answer: 2, explain: "La tabla tiene O(n²) celdas y cada una combina O(n) puntos de corte con las reglas de la gramática en FNC." }
      ]
    },

    /* ---------------- Unidad 3 ---------------- */
    {
      id: "alf-u3",
      unitNum: 3,
      title: "Lenguajes recursivamente enumerables y máquinas de Turing",
      level: "intermedio",
      hours: 6,
      objectives: [
        "Definir la máquina de Turing, sus configuraciones y sus variantes equivalentes.",
        "Distinguir lenguajes recursivos (decidibles) de recursivamente enumerables (reconocibles).",
        "Explicar la equivalencia entre máquinas de Turing y gramáticas sin restricciones, y situarla en la jerarquía de Chomsky."
      ],
      lesson: `
<h4>3.1 Máquinas de Turing</h4>
<p>Una <strong>máquina de Turing</strong> (MT) es M = (Q, Σ, Γ, δ, q<sub>0</sub>, q<sub>acc</sub>, q<sub>rech</sub>): estados Q, alfabeto de entrada Σ, alfabeto de cinta Γ ⊇ Σ con un símbolo blanco, y una función de transición δ : Q × Γ → Q × Γ × {I, D}. En cada paso lee la celda bajo la cabeza, escribe, se mueve a izquierda o derecha y cambia de estado. Tiene una cinta infinita, y eso cambia todo respecto a los modelos anteriores: puede leer y escribir, volver atrás y usar tanta memoria como necesite.</p>
<p>Una <strong>configuración</strong> se escribe u q v: la cinta contiene uv y la cabeza está sobre el primer símbolo de v. Un cómputo es una sucesión de configuraciones, y hay tres desenlaces posibles: <strong>acepta</strong>, <strong>rechaza</strong> o <strong>no se detiene</strong>. Ese tercer caso es la fuente de todo lo que viene después.</p>
<p>Ejemplo de diseño, para {a<sup>n</sup>b<sup>n</sup>c<sup>n</sup>}, que ningún autómata de pila reconoce: la máquina recorre la cinta, tacha una a, una b y una c, vuelve al principio y repite; acepta si todo queda tachado a la vez y rechaza si se acaba un tipo de símbolo antes que otro o el orden es incorrecto. Las MT se describen así, en pseudocódigo de alto nivel, salvo que se pida la tabla de transiciones.</p>

<h4>Variantes equivalentes y tesis de Church-Turing</h4>
<p>El modelo es muy robusto: las variantes razonables reconocen exactamente los mismos lenguajes.</p>
<table>
  <tr><th>Variante</th><th>Simulación con una cinta</th></tr>
  <tr><td>Varias cintas</td><td>Equivalente; ralentización como mucho cuadrática</td></tr>
  <tr><td>Cinta infinita en ambos sentidos</td><td>Equivalente (se pliega la cinta)</td></tr>
  <tr><td>No determinista</td><td>Equivalente; la simulación recorre el árbol de cómputo a lo ancho, con coste exponencial</td></tr>
  <tr><td>Enumerador (imprime cadenas)</td><td>Enumera exactamente los lenguajes recursivamente enumerables</td></tr>
</table>
<p>La <strong>tesis de Church-Turing</strong> afirma que lo que intuitivamente llamamos algoritmo coincide con lo que computa una MT (o el cálculo λ, o las funciones recursivas, que son equivalentes). Es una <strong>tesis</strong>, no un teorema: no se puede demostrar porque uno de sus lados, «algoritmo intuitivo», no es un objeto formal. Su fuerza viene de que todos los modelos propuestos han resultado equivalentes.</p>
<p>Existe además una <strong>máquina de Turing universal</strong> U que recibe la codificación ⟨M, w⟩ de otra máquina y su entrada y simula a M sobre w. Es la idea del computador de programa almacenado.</p>

<h4>3.2 Lenguajes recursivos y recursivamente enumerables</h4>
<ul>
  <li>L es <strong>recursivamente enumerable</strong> (RE, o Turing-reconocible) si alguna MT acepta exactamente las cadenas de L. Con las cadenas que no están en L puede rechazar o no detenerse nunca.</li>
  <li>L es <strong>recursivo</strong> (decidible) si alguna MT lo <strong>decide</strong>: se detiene con todas las entradas, aceptando las de L y rechazando las demás.</li>
</ul>
<p>Todo recursivo es RE, pero no al revés. El teorema que más se usa: <strong>L es recursivo si y solo si L y su complemento son RE</strong>. Si ambos son reconocibles, se ejecutan las dos máquinas en paralelo, alternando pasos; una de las dos tiene que aceptar, y eso decide. Consecuencia directa: si L es RE pero no recursivo, su complemento no es RE.</p>
<p>Cierre: los recursivos son cerrados bajo unión, intersección, complemento, concatenación y estrella. Los RE son cerrados bajo unión, intersección, concatenación y estrella, pero <strong>no bajo complemento</strong>. El ejemplo canónico de RE no recursivo es A<sub>MT</sub> = {⟨M, w⟩ | M acepta w}: la máquina universal lo reconoce, pero la unidad 4 mostrará que nadie lo decide.</p>

<h4>3.3 Máquinas de Turing y gramáticas sin restricciones</h4>
<p>Una <strong>gramática sin restricciones</strong> (tipo 0) admite reglas α → β con α conteniendo al menos una variable y β cualquier cadena, incluso más corta. El teorema: <strong>las gramáticas sin restricciones generan exactamente los lenguajes RE</strong>.</p>
<ul>
  <li><strong>De gramática a MT:</strong> una MT no determinista guarda la forma sentencial en la cinta, elige una regla y una posición, reescribe, y acepta si llega a la cadena de entrada. Si w ∈ L(G), alguna rama lo encuentra; si no, puede no terminar, lo cual es compatible con ser RE.</li>
  <li><strong>De MT a gramática:</strong> la gramática genera una copia de la entrada junto con la configuración inicial, simula con reglas locales cada transición de la MT (una transición solo cambia la celda y el estado vecinos), y cuando aparece el estado de aceptación borra la simulación y deja la cadena.</li>
</ul>
<p>Con esto se completa la <strong>jerarquía de Chomsky</strong>:</p>
<table>
  <tr><th>Tipo</th><th>Gramática</th><th>Autómata</th><th>Ejemplo propio del nivel</th></tr>
  <tr><td>3</td><td>Regular</td><td>Autómata finito</td><td>(ab)*</td></tr>
  <tr><td>2</td><td>Libre de contexto</td><td>Autómata de pila</td><td>aⁿbⁿ</td></tr>
  <tr><td>1</td><td>Sensible al contexto (no contractiva)</td><td>Autómata linealmente acotado</td><td>aⁿbⁿcⁿ</td></tr>
  <tr><td>0</td><td>Sin restricciones</td><td>Máquina de Turing</td><td>A<sub>MT</sub></td></tr>
</table>
<p>Una gramática no contractiva para a<sup>n</sup>b<sup>n</sup>c<sup>n</sup> (n ≥ 1): S → aSBC | aBC, CB → BC, aB → ab, bB → bb, bC → bc, cC → cc. La regla CB → BC ordena las variables, y las demás las convierten en terminales de izquierda a derecha. Los lenguajes sensibles al contexto son recursivos: como las reglas no acortan, la búsqueda de una derivación está acotada por la longitud de la entrada.</p>
`,
      keyPoints: [
        "MT = autómata finito + cinta infinita de lectura y escritura; tres desenlaces: acepta, rechaza o no se detiene.",
        "Varias cintas, cinta bidireccional y no determinismo no añaden poder; cambian el coste de la simulación.",
        "Tesis de Church-Turing: algoritmo intuitivo = MT. Es una tesis, no un teorema.",
        "Recursivo = decidible (siempre se detiene); RE = reconocible (puede no detenerse si la respuesta es no).",
        "L es recursivo ⇔ L y su complemento son RE.",
        "RE no es cerrado bajo complemento; los recursivos sí.",
        "Gramáticas sin restricciones ≡ MT ≡ RE; sensibles al contexto ≡ autómatas linealmente acotados."
      ],
      traps: [
        "Confundir reconocer con decidir: un reconocedor puede quedarse en un ciclo infinito con las cadenas que no están en L.",
        "Presentar la tesis de Church-Turing como un teorema demostrado.",
        "Creer que la MT no determinista reconoce más lenguajes: solo puede ser exponencialmente más rápida de simular.",
        "Decir que los RE son cerrados bajo complemento; si lo fueran, todo RE sería recursivo."
      ],
      resources: [
        { type: "libro", title: "Introduction to the Theory of Computation", author: "Michael Sipser", note: "Bibliografía básica oficial. Capítulo 3: máquinas de Turing, variantes y tesis de Church-Turing.", url: "" },
        { type: "libro", title: "Formal Languages and Machine Computation", author: "Song Y. Yan", note: "Bibliografía básica oficial. Cubre la jerarquía de Chomsky completa con las gramáticas de tipo 0 y 1.", url: "" },
        { type: "libro", title: "Computability, Complexity and Languages", author: "Martin Davis", note: "Bibliografía complementaria oficial. Enfoque desde las funciones computables; útil para la equivalencia de modelos.", url: "" },
        { type: "paper", title: "On Computable Numbers, with an Application to the Entscheidungsproblem", author: "Alan Turing (1936)", note: "El artículo que define la máquina y la máquina universal.", url: "" }
      ],
      quiz: [
        { q: "¿Cuál es la condición necesaria y suficiente para que un lenguaje L sea recursivo?", options: ["Que L sea RE", "Que L y su complemento sean RE", "Que L lo genere una gramática sin restricciones", "Que L sea infinito"], answer: 1, explain: "Si L y su complemento son reconocibles, se ejecutan ambas máquinas en paralelo y una de las dos acepta siempre, lo que decide L." },
        { q: "Una MT de varias cintas se simula con una MT de una cinta. ¿Qué coste tiene la simulación?", options: ["No se puede simular", "Como mucho cuadrático en el número de pasos", "Siempre exponencial", "Lineal, sin pérdida"], answer: 1, explain: "La cinta única guarda las k cintas intercaladas; cada paso exige recorrer la zona usada, lo que da una ralentización a lo sumo cuadrática." },
        { q: "¿Qué lenguajes reconocen las máquinas de Turing no deterministas?", options: ["Más que las deterministas", "Los mismos que las deterministas", "Solo los recursivos", "Solo los libres de contexto"], answer: 1, explain: "Una MT determinista recorre a lo ancho el árbol de cómputo de la no determinista: el poder es el mismo, aunque la simulación puede costar tiempo exponencial." },
        { q: "¿Qué autómata corresponde a las gramáticas sensibles al contexto (tipo 1)?", options: ["El autómata de pila", "El autómata linealmente acotado", "El autómata finito bidireccional", "La máquina de Turing sin restricciones"], answer: 1, explain: "Una MT que solo usa la porción de cinta ocupada por la entrada reconoce exactamente los lenguajes sensibles al contexto." },
        { q: "¿Bajo qué operación NO son cerrados los lenguajes recursivamente enumerables?", options: ["Unión", "Intersección", "Complemento", "Concatenación"], answer: 2, explain: "A_MT es RE pero su complemento no lo es. Si los RE fueran cerrados bajo complemento, todo RE sería recursivo." },
        { q: "¿Qué generan exactamente las gramáticas sin restricciones?", options: ["Los lenguajes recursivos", "Los lenguajes recursivamente enumerables", "Los lenguajes sensibles al contexto", "Los lenguajes libres de contexto"], answer: 1, explain: "Una MT simula las derivaciones de la gramática y una gramática simula el cómputo de la MT: ambos modelos dan exactamente los RE." }
      ]
    },

    /* ---------------- Unidad 4 ---------------- */
    {
      id: "alf-u4",
      unitNum: 4,
      title: "Decidibilidad",
      level: "avanzado",
      hours: 5,
      objectives: [
        "Demostrar que A_MT es indecidible por diagonalización y derivar otras indecidibilidades por reducción.",
        "Enunciar y aplicar el teorema de Rice, distinguiendo propiedades del lenguaje de propiedades de la máquina.",
        "Clasificar problemas en decidibles, RE, co-RE o ninguno de ellos."
      ],
      lesson: `
<h4>Lo que sí es decidible</h4>
<p>Antes de los límites, el punto de partida. Para autómatas finitos son decidibles la pertenencia (A<sub>AFD</sub>), el vacío (E<sub>AFD</sub>, por alcanzabilidad de un estado final) y la equivalencia (EQ<sub>AFD</sub>, comprobando el vacío de la diferencia simétrica). Para gramáticas libres de contexto son decidibles la pertenencia (CYK) y el vacío (marcando las variables que generan alguna cadena terminal). La primera frontera aparece aquí: <strong>la equivalencia de dos GLC es indecidible</strong>, y también lo es saber si una GLC es ambigua.</p>

<h4>4.1 Problemas indecidibles</h4>
<p>El problema central es A<sub>MT</sub> = {⟨M, w⟩ | M es una MT que acepta w}. Es RE (la máquina universal lo reconoce), pero <strong>no es decidible</strong>. Demostración por diagonalización:</p>
<pre><code>1. Supongamos que H decide A_MT: H(&lt;M, w&gt;) acepta si M acepta w y rechaza si no.
2. Construimos D: con entrada &lt;M&gt;, ejecuta H(&lt;M, &lt;M&gt;&gt;) y hace lo contrario.
3. Preguntamos que hace D con su propia descripcion &lt;D&gt;:
   D acepta &lt;D&gt;  sii  H rechaza &lt;D, &lt;D&gt;&gt;  sii  D no acepta &lt;D&gt;.
4. Contradiccion: H no puede existir.</code></pre>
<p>Es el mismo argumento de Cantor para probar que los reales no son numerables: hay una cantidad numerable de máquinas y una no numerable de lenguajes, así que la mayoría de los lenguajes ni siquiera son RE. Como A<sub>MT</sub> es RE y no recursivo, su complemento <strong>no es RE</strong>.</p>
<p>El resto de indecidibilidades se obtienen por <strong>reducción</strong>. A ≤<sub>m</sub> B (reducción por funciones) significa que existe una función computable f con w ∈ A ⇔ f(w) ∈ B. Las dos reglas de uso:</p>
<ul>
  <li>Si A ≤<sub>m</sub> B y B es decidible, A es decidible.</li>
  <li>Si A ≤<sub>m</sub> B y A es indecidible, <strong>B es indecidible</strong>. Este es el sentido útil: se reduce un problema que ya se sabe indecidible <em>al</em> problema nuevo.</li>
</ul>
<p>Así se prueba que son indecidibles el problema de la parada HALT<sub>MT</sub>, el vacío E<sub>MT</sub>, la equivalencia EQ<sub>MT</sub> o la regularidad de L(M). Fuera de las máquinas, el <strong>problema de correspondencia de Post</strong> (dado un conjunto de fichas con una cadena arriba y otra abajo, ¿existe una secuencia cuya concatenación coincida arriba y abajo?) es indecidible y es la herramienta habitual para probar la indecidibilidad de la ambigüedad y de la equivalencia de gramáticas.</p>

<h4>4.2 Teorema de Rice</h4>
<p><strong>Toda propiedad no trivial de los lenguajes reconocidos por máquinas de Turing es indecidible.</strong> «Propiedad del lenguaje» quiere decir que si L(M<sub>1</sub>) = L(M<sub>2</sub>), ambas máquinas la cumplen o ninguna. «No trivial» quiere decir que alguna máquina la cumple y alguna no. La demostración reduce A<sub>MT</sub> a la propiedad: dada ⟨M, w⟩ se construye una máquina que primero simula M sobre w y, si acepta, se comporta como una máquina con la propiedad.</p>
<p>Por Rice son indecidibles, sin más trabajo: «L(M) es vacío», «L(M) es regular», «L(M) contiene la cadena 101», «L(M) es finito». Para usarlo bien hay que saber cuándo <strong>no</strong> se aplica:</p>
<ul>
  <li>Propiedades de la <strong>máquina</strong>, no del lenguaje: «M tiene más de 10 estados» o «M se detiene en menos de 100 pasos con la entrada vacía» son decidibles.</li>
  <li>Propiedades <strong>triviales</strong>: «L(M) es RE» la cumplen todas las máquinas.</li>
  <li>Modelos más débiles: Rice habla de máquinas de Turing; para autómatas finitos casi todo es decidible.</li>
</ul>
<p>La lectura práctica: ningún analizador estático puede decidir con exactitud una propiedad no trivial del comportamiento de todos los programas. Por eso las herramientas reales aproximan, admitiendo falsos positivos o falsos negativos.</p>

<h4>4.3 Clasificación de problemas indecidibles</h4>
<p>No todos los indecidibles son igual de difíciles. La primera clasificación usa RE y su complemento, co-RE:</p>
<table>
  <tr><th>Clase</th><th>Ejemplos</th></tr>
  <tr><td>Decidible (RE ∩ co-RE)</td><td>A<sub>AFD</sub>, E<sub>GLC</sub>, «M tiene 10 estados»</td></tr>
  <tr><td>RE, no decidible</td><td>A<sub>MT</sub>, HALT<sub>MT</sub>, «L(M) no es vacío»</td></tr>
  <tr><td>co-RE, no decidible</td><td>E<sub>MT</sub>, complemento de A<sub>MT</sub></td></tr>
  <tr><td>Ni RE ni co-RE</td><td>EQ<sub>MT</sub>, TOTAL<sub>MT</sub> (M se detiene con toda entrada), FIN<sub>MT</sub></td></tr>
</table>
<p>A<sub>MT</sub> y HALT<sub>MT</sub> son <strong>RE-completos</strong>: todo lenguaje RE se reduce a ellos. La <strong>jerarquía aritmética</strong> refina la última fila según la alternancia de cuantificadores: Σ<sub>1</sub> = RE, Π<sub>1</sub> = co-RE, y en el segundo nivel FIN<sub>MT</sub> es Σ<sub>2</sub>-completo mientras que TOTAL<sub>MT</sub> y EQ<sub>MT</sub> son Π<sub>2</sub>-completos. Cada nivel contiene problemas estrictamente más difíciles que el anterior. Las <strong>máquinas con oráculo</strong> formalizan esta idea: incluso con un oráculo que resuelva la parada, el problema de la parada para máquinas con ese oráculo sigue siendo indecidible.</p>
`,
      keyPoints: [
        "A_MT es RE pero indecidible (diagonalización); su complemento no es RE.",
        "Si A ≤m B y A es indecidible, B es indecidible: se reduce lo conocido al problema nuevo.",
        "Decidibles para AFD: pertenencia, vacío y equivalencia. Para GLC: pertenencia y vacío, pero no equivalencia ni ambigüedad.",
        "El problema de correspondencia de Post es indecidible y sirve para probar resultados sobre gramáticas.",
        "Rice: toda propiedad no trivial del lenguaje de una MT es indecidible.",
        "Rice no se aplica a propiedades de la máquina (número de estados, pasos acotados) ni a propiedades triviales.",
        "Clasificación: decidible, RE, co-RE, ni RE ni co-RE (EQ_MT, TOTAL_MT); jerarquía aritmética Σn/Πn."
      ],
      traps: [
        "Reducir en el sentido equivocado: para probar que B es indecidible hay que reducir un indecidible conocido A a B, no B a A.",
        "Aplicar Rice a propiedades sintácticas de la máquina, como su número de estados.",
        "Pensar que indecidible significa que no se puede responder en ningún caso particular.",
        "Creer que todos los indecidibles son RE: EQ_MT no es RE ni co-RE."
      ],
      resources: [
        { type: "libro", title: "Introduction to the Theory of Computation", author: "Michael Sipser", note: "Bibliografía básica oficial. Capítulos 4 (decidibilidad), 5 (reducibilidad, Rice y Post) y 6.2 (oráculos).", url: "" },
        { type: "libro", title: "Automata and Computability", author: "Dexter C. Kozen", note: "Bibliografía básica oficial. Lecciones sobre diagonalización, Rice y la jerarquía aritmética.", url: "" },
        { type: "libro", title: "Computability, Complexity and Languages", author: "Martin Davis", note: "Bibliografía complementaria oficial. La parte de computabilidad desarrolla la jerarquía aritmética.", url: "" },
        { type: "video", title: "18.404J Theory of Computation", author: "MIT OpenCourseWare (Sipser)", note: "Clases 7 a 10: decidibilidad, diagonalización, reducciones y problema de Post.", url: "https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/" }
      ],
      quiz: [
        { q: "Se sabe que A es indecidible. ¿Qué hay que demostrar para concluir que B es indecidible?", options: ["Que B ≤m A", "Que A ≤m B", "Que B es RE", "Que A y B son RE"], answer: 1, explain: "Si A se reduce a B y B fuera decidible, A también lo sería. Por eso se reduce el problema conocido al nuevo." },
        { q: "¿A cuál de estas propiedades NO se aplica el teorema de Rice?", options: ["«L(M) es regular»", "«L(M) contiene la cadena vacía»", "«M tiene exactamente 7 estados»", "«L(M) es finito»"], answer: 2, explain: "El número de estados es una propiedad de la máquina, no del lenguaje; basta leer su descripción para decidirla." },
        { q: "¿Cómo se clasifica E_MT = {⟨M⟩ | L(M) = ∅}?", options: ["Decidible", "RE pero no decidible", "co-RE pero no RE", "Ni RE ni co-RE"], answer: 2, explain: "Su complemento («L(M) no es vacío») es RE: se ejecutan todas las entradas en paralelo hasta que alguna se acepte. Como E_MT es indecidible, no puede ser RE." },
        { q: "¿Qué problema sobre gramáticas libres de contexto es indecidible?", options: ["Si w ∈ L(G)", "Si L(G) es vacío", "Si dos gramáticas generan el mismo lenguaje", "Si G está en forma normal de Chomsky"], answer: 2, explain: "La pertenencia (CYK) y el vacío son decidibles; la equivalencia de GLC es indecidible y suele probarse a partir del problema de Post." },
        { q: "Si A_MT es RE y no es decidible, ¿qué se concluye sobre su complemento?", options: ["Que es decidible", "Que es RE", "Que no es RE", "Que es libre de contexto"], answer: 2, explain: "Si el complemento fuera RE, A_MT sería RE y co-RE, es decir, decidible. Contradicción." },
        { q: "¿Dónde se sitúa TOTAL_MT (M se detiene con toda entrada) en la jerarquía aritmética?", options: ["Σ1 (RE)", "Π1 (co-RE)", "Π2-completo", "Es decidible"], answer: 2, explain: "«Para toda entrada existe un número de pasos en que M se detiene»: un ∀ seguido de un ∃, que es la forma de Π2. No es RE ni co-RE." }
      ]
    },

    /* ---------------- Unidad 5 ---------------- */
    {
      id: "alf-u5",
      unitNum: 5,
      title: "Aplicaciones de lenguajes formales",
      level: "intermedio",
      hours: 4,
      objectives: [
        "Relacionar cada fase de un compilador con el modelo formal que la sustenta.",
        "Explicar qué modelos formales se usan en el procesamiento de lenguaje natural y por qué el lenguaje natural no es libre de contexto.",
        "Describir cómo se modelan y verifican sistemas concurrentes con autómatas."
      ],
      lesson: `
<h4>5.1 Aplicaciones en compiladores</h4>
<p>Un compilador es la aplicación más directa de la jerarquía de Chomsky: cada fase usa el modelo más débil que alcanza para su tarea.</p>
<table>
  <tr><th>Fase</th><th>Modelo</th><th>Herramienta típica</th></tr>
  <tr><td>Análisis léxico</td><td>Expresiones regulares → AFD</td><td>lex, flex</td></tr>
  <tr><td>Análisis sintáctico</td><td>Gramáticas libres de contexto → autómatas de pila</td><td>yacc, bison (LALR), ANTLR (LL)</td></tr>
  <tr><td>Análisis semántico</td><td>Gramáticas de atributos, tablas de símbolos</td><td>Recorridos del árbol sintáctico</td></tr>
</table>
<p>El <strong>analizador léxico</strong> describe cada tipo de componente (identificadores, números, palabras reservadas) con una expresión regular, las une, construye un AFND con Thompson, lo determiniza y lo minimiza. Dos reglas resuelven los conflictos: la <strong>coincidencia más larga</strong> («iffy» es un identificador, no «if» seguido de «fy») y la <strong>prioridad</strong> por orden de declaración (la palabra reservada antes que el identificador).</p>
<p>El <strong>analizador sintáctico</strong> parte de una GLC no ambigua del lenguaje. Los analizadores <strong>descendentes LL(1)</strong> construyen el árbol desde la raíz y eligen la regla mirando un símbolo de la entrada, con los conjuntos FIRST y FOLLOW; exigen gramáticas sin recursión por la izquierda. Los <strong>ascendentes LR</strong> (SLR, LALR, LR canónico) desplazan y reducen con un autómata de pila determinista, y son más potentes: aceptan los lenguajes libres de contexto deterministas.</p>
<p>Hay propiedades que una GLC no puede expresar: «toda variable se declara antes de usarse» contiene la estructura {wcw}, que no es libre de contexto. Por eso esas comprobaciones se hacen en el análisis semántico, sobre el árbol y con tablas de símbolos.</p>

<h4>5.2 Aplicaciones en procesamiento de lenguaje natural</h4>
<ul>
  <li><strong>Morfología con estados finitos:</strong> los <strong>transductores finitos</strong> relacionan formas de superficie con análisis («cantábamos» ↔ cantar + V + imperfecto + 1.ª plural). La morfología de dos niveles de Koskenniemi y las herramientas basadas en transductores siguen siendo la base de los analizadores morfológicos.</li>
  <li><strong>Modelos de n-gramas y cadenas de Markov:</strong> son autómatas finitos probabilísticos; los <strong>modelos ocultos de Markov</strong> se usaron durante décadas para etiquetado gramatical y reconocimiento de voz (algoritmo de Viterbi).</li>
  <li><strong>Sintaxis:</strong> las <strong>gramáticas libres de contexto probabilísticas</strong> asignan probabilidad a cada regla; CKY encuentra el árbol más probable.</li>
</ul>
<p>Un resultado teórico que se pregunta: Shieber (1985) demostró con las <strong>dependencias cruzadas del alemán suizo</strong> que el lenguaje natural no es libre de contexto, porque construcciones del tipo a<sup>m</sup>b<sup>n</sup>c<sup>m</sup>d<sup>n</sup> no admiten una GLC. De ahí los formalismos <strong>ligeramente sensibles al contexto</strong>, como las gramáticas de adjunción de árboles (TAG) y las gramáticas categoriales combinatorias (CCG), que siguen siendo analizables en tiempo polinómico.</p>

<h4>5.3 Aplicaciones en teoría de la concurrencia</h4>
<p>Un sistema concurrente se modela como un <strong>sistema de transiciones etiquetado</strong>: estados, acciones y transiciones. Cada proceso es un autómata y el sistema completo es su <strong>producto sincronizado</strong>; el número de estados crece exponencialmente con el número de procesos (explosión de estados).</p>
<ul>
  <li><strong>Álgebras de procesos</strong> (CCS de Milner, CSP de Hoare): describen procesos con operadores de composición. Distinguen la <strong>equivalencia de trazas</strong> (mismo lenguaje de secuencias de acciones) de la <strong>bisimulación</strong>, más fina, que además exige las mismas posibilidades de elección en cada momento: dos procesos con las mismas trazas pueden diferir en si pueden bloquearse.</li>
  <li><strong>Redes de Petri:</strong> modelan concurrencia, sincronización y recursos con plazas y transiciones.</li>
  <li><strong>Verificación de modelos:</strong> las propiedades de comportamiento infinito («toda petición recibe respuesta») se expresan en lógica temporal lineal (LTL). Cada fórmula se traduce a un <strong>autómata de Büchi</strong>, que acepta palabras infinitas si pasa infinitas veces por un estado de aceptación. Verificar es comprobar el vacío del producto entre el sistema y el autómata de la negación de la propiedad.</li>
</ul>

<h4>5.4 Otras aplicaciones</h4>
<ul>
  <li><strong>Búsqueda de texto:</strong> grep y los motores de expresiones regulares (Thompson, 1968). Las «expresiones regulares» con retrorreferencias de muchos lenguajes ya no son regulares y pueden tardar tiempo exponencial.</li>
  <li><strong>Documentos estructurados:</strong> los esquemas XML corresponden a <strong>autómatas de árboles</strong>.</li>
  <li><strong>Bioinformática:</strong> modelos ocultos de Markov para familias de proteínas y GLC probabilísticas para la estructura secundaria del ARN, cuyos emparejamientos anidados son de tipo libre de contexto.</li>
  <li><strong>Protocolos y hardware:</strong> máquinas de estados para especificar protocolos de red y controladores digitales.</li>
</ul>
`,
      keyPoints: [
        "Léxico: expresiones regulares → AFD, con coincidencia más larga y prioridad por orden.",
        "Sintáctico: GLC no ambigua; LL(1) descendente con FIRST/FOLLOW, LR/LALR ascendente con AP determinista.",
        "Declarar antes de usar no es libre de contexto ({wcw}): se comprueba en el análisis semántico.",
        "PLN: transductores finitos para morfología, n-gramas y HMM, GLC probabilísticas con CKY.",
        "Shieber (1985): el alemán suizo muestra que el lenguaje natural no es libre de contexto.",
        "Concurrencia: sistemas de transiciones, CCS/CSP, redes de Petri; bisimulación más fina que equivalencia de trazas.",
        "Verificación LTL: fórmula → autómata de Büchi y vacío del producto."
      ],
      traps: [
        "Decir que el análisis léxico necesita una GLC: basta con expresiones regulares.",
        "Pensar que una GLC puede comprobar las declaraciones de variables.",
        "Confundir equivalencia de trazas con bisimulación: dos procesos con las mismas trazas pueden comportarse distinto ante bloqueos.",
        "Suponer que toda «regex» de un lenguaje de programación describe un lenguaje regular: las retrorreferencias rompen esa garantía."
      ],
      resources: [
        { type: "libro", title: "Handbook of Formal Languages", author: "G. Rozenberg y A. Salomaa (eds.)", note: "Bibliografía complementaria oficial. Los volúmenes 1 y 2 tienen capítulos de aplicaciones a compiladores, lingüística y concurrencia.", url: "" },
        { type: "libro", title: "Compilers: Principles, Techniques, and Tools", author: "Aho, Lam, Sethi y Ullman", note: "No está en la bibliografía oficial. Capítulos 3 (análisis léxico) y 4 (análisis sintáctico LL y LR).", url: "" },
        { type: "libro", title: "Speech and Language Processing", author: "Daniel Jurafsky y James H. Martin", note: "No está en la bibliografía oficial. Capítulos de morfología con transductores, n-gramas y análisis con CKY.", url: "" },
        { type: "libro", title: "Principles of Model Checking", author: "Christel Baier y Joost-Pieter Katoen", note: "No está en la bibliografía oficial. Sistemas de transiciones, bisimulación y verificación LTL con autómatas de Büchi.", url: "" }
      ],
      quiz: [
        { q: "¿Qué modelo formal sustenta el análisis léxico de un compilador?", options: ["Gramáticas libres de contexto", "Expresiones regulares y autómatas finitos", "Máquinas de Turing", "Gramáticas sensibles al contexto"], answer: 1, explain: "Los componentes léxicos se describen con expresiones regulares que se compilan a un AFD; no hace falta más poder." },
        { q: "¿Por qué «toda variable se declara antes de usarse» no se comprueba con la gramática del lenguaje?", options: ["Porque las gramáticas no admiten identificadores", "Porque contiene estructuras como {wcw}, que no son libres de contexto", "Porque es una propiedad indecidible", "Porque los analizadores LR no pueden leer declaraciones"], answer: 1, explain: "Emparejar cada uso con su declaración equivale a reconocer copias de cadenas, algo fuera del alcance de una GLC; se resuelve en el análisis semántico." },
        { q: "¿Qué demostró Shieber (1985) con las dependencias cruzadas del alemán suizo?", options: ["Que el lenguaje natural es regular", "Que el lenguaje natural no es libre de contexto", "Que el lenguaje natural es indecidible", "Que los HMM bastan para la sintaxis"], answer: 1, explain: "Las construcciones de tipo aᵐbⁿcᵐdⁿ no admiten una GLC, lo que motivó los formalismos ligeramente sensibles al contexto (TAG, CCG)." },
        { q: "En la verificación de propiedades LTL, ¿a qué tipo de autómata se traduce la fórmula?", options: ["A un AFD sobre palabras finitas", "A un autómata de Büchi sobre palabras infinitas", "A un autómata de pila", "A una máquina de Turing"], answer: 1, explain: "LTL habla de ejecuciones infinitas; el autómata de Büchi acepta una palabra infinita si visita infinitas veces un estado de aceptación." },
        { q: "¿Qué relación hay entre la bisimulación y la equivalencia de trazas?", options: ["Son la misma relación", "La bisimulación es más fina: procesos bisimilares tienen las mismas trazas, pero no al revés", "La equivalencia de trazas es más fina", "No tienen relación"], answer: 1, explain: "a.(b + c) y a.b + a.c tienen las mismas trazas, pero solo el segundo puede quedarse sin la opción c tras hacer a: no son bisimilares." },
        { q: "¿Qué clase de analizador sintáctico generan yacc y bison?", options: ["LL(1) descendente", "LALR(1) ascendente", "CYK", "Análisis por fuerza bruta"], answer: 1, explain: "yacc y bison construyen tablas LALR(1) para un autómata de pila determinista que desplaza y reduce." }
      ]
    }
  ]
});
