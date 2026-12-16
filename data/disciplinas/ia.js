/* ============================================================
   Disciplina — Inteligencia artificial
   Alineada a la actividad obligatoria de elección "Inteligencia
   Artificial" del PPCIC-UNAM (Tomo II, pp. 19-21).
   ============================================================ */
window.CURRICULUM = window.CURRICULUM || { meta: {}, disciplines: [] };
window.CURRICULUM.disciplines.push({
  id: "ia",
  name: "Inteligencia artificial",
  short: "IA",
  icon: "🤖",
  color: "#b07cf0",
  blurb: "Agentes que deciden: búsqueda, restricciones, juegos, lógica, representación del conocimiento y planificación. La IA simbólica que fundamenta todo lo demás, con sus algoritmos y sus cotas.",
  why: "Es una de las obligatorias de elección y la puerta del campo de Inteligencia Artificial. El examen pide comparar algoritmos de búsqueda, calcular si una heurística es admisible, aplicar minimax con poda, unificar términos y describir un plan STRIPS. Son problemas de procedimiento, no de memoria.",
  guide: "Empieza por agentes y entornos: casi todos los temas se entienden como «qué agente resuelve esto». Después búsqueda, restricciones y juegos; al final lógica, representación y planificación, que son la misma idea con más estructura.",
  route: [
    { title: "Agentes y entornos", detail: "Racionalidad, PEAS y propiedades del entorno. El marco que da sentido a todo lo demás." },
    { title: "Búsqueda", detail: "No informada, A*, búsqueda local y en línea. Aquí están las cotas y la admisibilidad." },
    { title: "Restricciones", detail: "Backtracking, propagación y consistencia de arcos. Resolver sin enumerar." },
    { title: "Juegos", detail: "Minimax, poda alfa-beta, azar y Monte Carlo. Decidir contra un adversario." },
    { title: "Lógica e inferencia", detail: "Proposicional, primer orden, unificación y resolución. Razonar con garantías." },
    { title: "Conocimiento, planificación y ética", detail: "Ontologías, STRIPS/PDDL, planificación parcial y actuar en el mundo real." }
  ],
  modules: [
    {
      id: "ia-m1",
      title: "Qué es la IA: agentes racionales y entornos",
      level: "base",
      hours: 5,
      objectives: [
        "Definir agente, entorno y racionalidad, y distinguirla de la omnisciencia.",
        "Describir un agente con el esquema PEAS.",
        "Clasificar entornos por observabilidad, determinismo, secuencialidad, dinamismo y discretitud.",
        "Elegir una arquitectura de agente coherente con el entorno."
      ],
      lesson: `
<h4>Qué estudia la inteligencia artificial</h4>
<p>La IA estudia cómo construir sistemas que actúan de forma adecuada para alcanzar sus objetivos. La palabra clave es <strong>actuar</strong>: no basta con razonar, hay que decidir y ejecutar en un entorno. Por eso el concepto central del área no es «pensar como un humano» sino el de <strong>agente racional</strong>, una entidad que percibe su entorno y actúa para maximizar una medida de desempeño.</p>
<p>La historia del área alterna entre enfoques. Los primeros trabajos buscaban reproducir el razonamiento simbólico; después llegaron los sistemas basados en conocimiento, luego el aprendizaje automático y, más recientemente, los modelos de gran escala. En todos los casos se repiten las mismas preguntas: cómo representar el conocimiento, cómo buscar soluciones y cómo decidir con información incompleta.</p>

<h4>Agente, entorno y racionalidad</h4>
<p>Un <strong>agente</strong> es cualquier cosa que puede considerarse capaz de percibir su entorno mediante sensores y de actuar sobre él mediante actuadores. Una <strong>función de agente</strong> asocia a cada historia de percepciones una acción. Un agente es <strong>racional</strong> si, para cada secuencia de percepciones, elige la acción que maximiza el valor esperado de su medida de desempeño, dada la información de la que dispone.</p>
<p>Tres matices que suelen preguntarse:</p>
<ul>
  <li>Racional no es lo mismo que <strong>omnisciente</strong>: el agente decide con lo que percibe, no con lo que «debería» saber.</li>
  <li>Racional no es lo mismo que <strong>perfecto</strong>: puede fallar y seguir siendo racional si actuó con la mejor información disponible.</li>
  <li>La racionalidad depende de la <strong>medida de desempeño</strong>, que hay que definir antes de diseñar el agente. Cambiar la medida cambia la conducta óptima.</li>
</ul>

<h4>PEAS: describir un agente antes de programarlo</h4>
<p>PEAS es una plantilla para especificar un agente: <strong>P</strong>erformance (medida de desempeño), <strong>E</strong>nvironment (entorno), <strong>A</strong>ctuators (actuadores) y <strong>S</strong>ensors (sensores).</p>
<table>
  <tr><th></th><th>Taxi autónomo</th><th>Diagnóstico médico</th><th>Robot de almacén</th></tr>
  <tr><td>Desempeño</td><td>Seguridad, tiempo, comodidad, combustible</td><td>Pacientes curados, coste, evitar daño</td><td>Pedidos por hora, errores</td></tr>
  <tr><td>Entorno</td><td>Carreteras, tráfico, peatones</td><td>Hospital, historiales, pruebas</td><td>Estanterías, otros robots</td></tr>
  <tr><td>Actuadores</td><td>Dirección, frenos, señales</td><td>Pantalla, informe, derivación</td><td>Motores, pinza, elevador</td></tr>
  <tr><td>Sensores</td><td>Cámaras, GPS, odómetro</td><td>Análisis, síntomas, historial</td><td>Cámara, láser, lectores</td></tr>
</table>
<p>Escribir el PEAS evita el error más común de diseño: programar el algoritmo antes de saber qué se mide y qué se percibe.</p>

<h4>Propiedades del entorno</h4>
<table>
  <tr><th>Propiedad</th><th>Pregunta</th><th>Extremos</th></tr>
  <tr><td>Observabilidad</td><td>¿Se percibe el estado completo?</td><td>Total / parcial</td></tr>
  <tr><td>Determinismo</td><td>¿El resultado de una acción es seguro?</td><td>Determinista / estocástico</td></tr>
  <tr><td>Episodicidad</td><td>¿Cada decisión es independiente?</td><td>Episódico / secuencial</td></tr>
  <tr><td>Dinamismo</td><td>¿El entorno cambia mientras el agente decide?</td><td>Estático / dinámico</td></tr>
  <tr><td>Discretitud</td><td>¿Estados, tiempo y percepciones son discretos?</td><td>Discreto / continuo</td></tr>
  <tr><td>Agentes</td><td>¿Hay otros agentes que afectan el resultado?</td><td>Un agente / multiagente</td></tr>
</table>
<p>La clasificación no es decorativa: determina el algoritmo. Un entorno totalmente observable y determinista admite búsqueda clásica; uno parcial y estocástico exige creencias, probabilidades y replanificación. Un entorno dinámico exige decidir en tiempo real, sin poder detener el mundo para pensar.</p>

<h4>Tipos de agente</h4>
<ol>
  <li><strong>Reactivo simple</strong>: reglas condición-acción sobre la percepción actual. Falla si la percepción no basta.</li>
  <li><strong>Reactivo basado en modelo</strong>: mantiene un estado interno que estima lo no observado.</li>
  <li><strong>Basado en objetivos</strong>: elige acciones que lo acercan a una meta; necesita búsqueda o planificación.</li>
  <li><strong>Basado en utilidad</strong>: cuando hay varias metas o incertidumbre, maximiza una función de utilidad.</li>
  <li><strong>Que aprende</strong>: mejora su función de agente a partir de la experiencia, con un elemento de desempeño, uno de aprendizaje y un generador de problemas.</li>
</ol>
<p>La elección sigue del entorno: si el estado es parcial, hace falta un modelo interno; si hay incertidumbre, hace falta utilidad esperada; si el entorno cambia, hace falta aprendizaje o adaptación.</p>

<h4>La medida de desempeño y el problema de la especificación</h4>
<p>Definir mal la medida produce agentes que optimizan lo que no se quería. Un limpiador que gana puntos por aspirar suciedad puede aprender a tirar basura para volver a aspirarla. El problema es de <strong>especificación</strong>, no del algoritmo. La defensa práctica es medir el resultado final en el entorno, no el esfuerzo intermedio, y usar recompensas que no se puedan «jugar» sin resolver el problema real.</p>

<h4>Qué se evalúa</h4>
<ul>
  <li>Escribir el PEAS de un agente descrito en palabras.</li>
  <li>Clasificar un entorno y justificar qué arquitectura exige.</li>
  <li>Explicar por qué un agente racional puede equivocarse sin ser irracional.</li>
  <li>Detectar una medida de desempeño mal especificada.</li>
</ul>
      `,
      keyPoints: [
        "Racional = maximizar el valor esperado del desempeño con la información disponible.",
        "PEAS obliga a definir desempeño, entorno, actuadores y sensores antes de programar.",
        "Un entorno parcial y estocástico exige creencias y probabilidades, no búsqueda clásica.",
        "Los tipos de agente (reactivo, con modelo, con objetivos, con utilidad, con aprendizaje) corresponden a entornos cada vez más difíciles.",
        "Una medida de desempeño mal especificada produce conducta indeseada aunque el algoritmo sea correcto."
      ],
      traps: [
        "Confundir racionalidad con omnisciencia o con perfección.",
        "Clasificar un entorno como determinista cuando el resultado de la acción es incierto.",
        "Elegir un agente reactivo para un entorno parcial y secuencial, donde hace falta un modelo interno."
      ],
      resources: [
        { type: "libro", title: "Artificial Intelligence: A Modern Approach", author: "Russell y Norvig", note: "El texto base del curso oficial. Capítulos 1 y 2 para agentes y entornos.", url: "https://aima.cs.berkeley.edu/" },
        { type: "libro", title: "Artificial Intelligence: A New Synthesis", author: "Nils J. Nilsson", note: "Visión de agentes y racionalidad con enfoque más formal.", url: "" },
        { type: "libro", title: "Artificial Intelligence: Structures and Strategies for Complex Problem Solving", author: "George F. Luger", note: "Alternativa didáctica con ejemplos de representación del conocimiento.", url: "" },
        { type: "video", title: "6.034 Artificial Intelligence", author: "MIT OpenCourseWare (Winston)", note: "Las primeras clases introducen agentes, búsqueda y heurísticas con ejemplos.", url: "https://ocw.mit.edu/courses/6-034-artificial-intelligence-fall-2010/" }
      ],
      quiz: [
        { q: "¿Qué significa que un agente sea racional?", options: ["Que nunca se equivoca", "Que maximiza el valor esperado de su desempeño con la información que percibe", "Que conoce todo el entorno", "Que actúa como un humano"], answer: 1, explain: "La racionalidad es relativa a la información disponible y a la medida de desempeño; no exige omnisciencia ni perfección." },
        { q: "¿Qué describe el esquema PEAS?", options: ["Las fases de un planificador", "Desempeño, entorno, actuadores y sensores de un agente", "Los tipos de lógica", "Los algoritmos de búsqueda"], answer: 1, explain: "PEAS es la plantilla de especificación previa al diseño del agente." },
        { q: "Un entorno donde el agente no percibe todo el estado y las acciones tienen resultados inciertos es:", options: ["Totalmente observable y determinista", "Parcialmente observable y estocástico", "Episódico y estático", "Discreto y multiagente"], answer: 1, explain: "La percepción incompleta da observabilidad parcial; el resultado incierto, estocasticidad." },
        { q: "¿Qué agente es adecuado cuando hay varias metas en conflicto y resultados inciertos?", options: ["Reactivo simple", "Basado en modelo", "Basado en utilidad", "De reflejos"], answer: 2, explain: "La función de utilidad permite comparar resultados inciertos y trade-offs entre metas." },
        { q: "¿Cuál es el problema de especificación en la medida de desempeño?", options: ["Que el algoritmo es lento", "Que el agente puede satisfacer la métrica sin resolver el problema real", "Que el entorno es dinámico", "Que falta memoria"], answer: 1, explain: "Si la recompensa se puede «jugar», el agente la optimizará sin lograr el objetivo; el fallo es de la especificación." }
      ]
    },
    {
      id: "ia-m2",
      title: "Búsqueda: de anchura a A*, búsqueda local y en línea",
      level: "intermedio",
      hours: 6,
      objectives: [
        "Comparar búsqueda en anchura, profundidad, coste uniforme e iterativa por cotas.",
        "Explicar y comprobar la admisibilidad y consistencia de una heurística.",
        "Aplicar A* y justificar por qué es óptimo con heurística admisible.",
        "Usar búsqueda local y en línea cuando el espacio es enorme o el entorno desconocido."
      ],
      lesson: `
<h4>Formular un problema de búsqueda</h4>
<p>Un problema se define con cinco componentes: estado inicial, acciones disponibles en cada estado, modelo de transición (resultado de una acción), prueba de objetivo y coste de camino. La <strong>solución</strong> es una secuencia de acciones que lleva del inicio a un objetivo; la solución óptima es la de menor coste. Casi todo el temario de IA de este curso se apoya en esta formulación.</p>

<h4>Búsqueda no informada</h4>
<table>
  <tr><th>Algoritmo</th><th>Estructura</th><th>Completo</th><th>Óptimo</th><th>Tiempo</th><th>Memoria</th></tr>
  <tr><td>Anchura (BFS)</td><td>Cola FIFO</td><td>Sí</td><td>Sí si costes iguales</td><td><code>b^d</code></td><td><code>b^d</code></td></tr>
  <tr><td>Profundidad (DFS)</td><td>Pila LIFO</td><td>No en espacios infinitos</td><td>No</td><td><code>b^m</code></td><td><code>b·m</code></td></tr>
  <tr><td>Coste uniforme</td><td>Cola de prioridad por <code>g</code></td><td>Sí</td><td>Sí</td><td><code>b^(1+C*/ε)</code></td><td>Igual que tiempo</td></tr>
  <tr><td>Iterativa por cotas</td><td>DFS con límite creciente</td><td>Sí</td><td>Sí si costes iguales</td><td><code>b^d</code></td><td><code>b·d</code></td></tr>
</table>
<p><code>b</code> es el factor de ramificación, <code>d</code> la profundidad de la solución más superficial, <code>m</code> la profundidad máxima y <code>C*</code> el coste óptimo. La ventaja de la búsqueda iterativa es que usa memoria lineal y conserva la optimalidad de anchura; su coste es repetir trabajo, pero la repetición no domina porque el último nivel concentra casi todos los nodos.</p>

<h4>Búsqueda informada: A*</h4>
<p>Una <strong>heurística</strong> <code>h(n)</code> estima el coste desde <code>n</code> hasta el objetivo. A* evalúa los nodos con:</p>
<pre><code>f(n) = g(n) + h(n)</code></pre>
<p>donde <code>g(n)</code> es el coste real del camino recorrido. Dos propiedades importan:</p>
<ul>
  <li><strong>Admisible</strong>: <code>h(n) ≤ h*(n)</code>, nunca sobreestima el coste real.</li>
  <li><strong>Consistente</strong> (monótona): <code>h(n) ≤ c(n, a, n') + h(n')</code> para toda acción.</li>
</ul>
<div class="callout"><div class="ct">De dónde sale la optimalidad</div><p>Supón que A* devuelve una meta <code>G2</code> de coste <code>C2</code> mayor que el óptimo <code>C*</code>. En la frontera había algún nodo <code>n</code> del camino óptimo, con <code>g(n)</code> ya correcto. Su evaluación es <code>f(n) = g(n) + h(n) ≤ g(n) + h*(n) = C* &lt; C2</code>. A* siempre expande el nodo de menor <code>f</code>, así que habría expandido <code>n</code> antes que <code>G2</code>: contradicción. La admisibilidad es lo que impide que A* se conforme con una solución peor.</p></div>
<p>La consistencia implica admisibilidad y garantiza que <code>f</code> no disminuye a lo largo de un camino, por lo que cada nodo se expande una sola vez si se usa una lista cerrada.</p>
<p>Ejemplo. En el rompecabezas de 8 piezas, la <strong>distancia de Manhattan</strong> (suma de distancias de cada ficha a su posición meta) es admisible porque cada ficha debe recorrer al menos esa distancia. La <strong>distancia de Hamming</strong> (fichas mal colocadas) también es admisible y más débil. Con la misma solución, Manhattan expande menos nodos porque su estimación está más cerca del coste real.</p>

<h4>Búsqueda local</h4>
<p>Cuando el camino no importa y solo se busca un estado objetivo, se puede trabajar con un único estado actual y sus vecinos. Estos algoritmos usan memoria constante:</p>
<ul>
  <li><strong>Ascenso de colinas</strong>: se mueve al vecino con mejor valor. Se atasca en máximos locales, mesetas y crestas.</li>
  <li><strong>Recocido simulado</strong>: acepta un vecino peor con probabilidad <code>e^(−ΔE/T)</code>. La temperatura <code>T</code> alta permite escapar; al bajarla, converge. Si <code>T → 0</code>, se comporta como ascenso de colinas.</li>
  <li><strong>Búsqueda en haz</strong>: mantiene <code>k</code> estados en cada nivel; compromiso entre anchura y local.</li>
  <li><strong>Algoritmos genéticos</strong>: población, cruce y mutación; útiles cuando el espacio es discontinuo.</li>
</ul>
<div class="callout"><div class="ct">De dónde sale la probabilidad</div><p>En recocido simulado, cuanto mayor sea el empeoramiento <code>ΔE</code>, menor debe ser la probabilidad de aceptarlo, y cuanto mayor sea la temperatura, más se tolera. La forma <code>e^(−ΔE/T)</code> cumple ambas condiciones: vale 1 si no empeora, decrece con el empeoramiento y crece con la temperatura. Proviene de la distribución de Boltzmann de la física estadística.</p></div>

<h4>Búsqueda en línea</h4>
<p>En un entorno desconocido, el agente no puede simular el futuro: solo descubre el entorno al actuar. La búsqueda en línea alterna percepción y acción. El agente de <strong>exploración informada</strong> mantiene un mapa de lo visitado, calcula un camino a una frontera no explorada y lo sigue, repitiendo hasta encontrar la meta. Su coste se mide en <strong>relación competitiva</strong>: el coste del camino recorrido dividido por el coste del camino óptimo, que se conoce solo al final.</p>

<h4>Comparar heurísticas</h4>
<p>Si <code>h2(n) ≥ h1(n)</code> para todo <code>n</code> y ambas son admisibles, se dice que <code>h2</code> <strong>domina</strong> a <code>h1</code>: A* con <code>h2</code> nunca expande más nodos. La heurística perfecta sería <code>h*(n)</code>, pero no se conoce (si se conociera, el problema estaría resuelto). En la práctica se combinan heurísticas con <code>max</code> o se relaja el problema: la distancia de Manhattan es la solución exacta de una versión del 8-puzle donde las fichas pueden moverse en diagonal, es decir, de un problema relajado.</p>

<h4>Qué se evalúa</h4>
<ul>
  <li>Comparar algoritmos por completitud, optimalidad, tiempo y memoria.</li>
  <li>Comprobar si una heurística es admisible o consistente y demostrarlo.</li>
  <li>Aplicar A* paso a paso con <code>f = g + h</code>.</li>
  <li>Elegir búsqueda local o en línea según el problema.</li>
</ul>
      `,
      keyPoints: [
        "Complejidad de búsqueda en árbol: tiempo b^d, memoria b^d; DFS usa memoria lineal pero no es óptimo.",
        "A* es óptimo si h es admisible: nunca sobreestima.",
        "La consistencia h(n) ≤ c(n,a,n') + h(n') implica admisibilidad y evita reexpansiones.",
        "Recocido simulado acepta empeoramientos con probabilidad e^(−ΔE/T).",
        "Dominancia: si h2 ≥ h1 y ambas son admisibles, h2 expande menos nodos."
      ],
      traps: [
        "Confundir admisibilidad (cota del coste real) con consistencia (relación entre nodos vecinos).",
        "Usar DFS buscando optimalidad: encuentra una solución, no la mejor.",
        "Creer que una heurística admisible pero muy débil hace eficiente a A*: la dominancia importa."
      ],
      resources: [
        { type: "libro", title: "Artificial Intelligence: A Modern Approach", author: "Russell y Norvig", note: "Capítulo 3: búsqueda no informada, informada, local y en línea.", url: "https://aima.cs.berkeley.edu/" },
        { type: "libro", title: "Heuristics: Intelligent Search Strategies for Computer Problem Solving", author: "Judea Pearl", note: "Tratamiento formal de admisibilidad, consistencia y A*.", url: "" },
        { type: "libro", title: "Artificial Intelligence: A New Synthesis", author: "Nilsson", note: "Búsqueda con enfoque de agentes y espacios de estados.", url: "" },
        { type: "video", title: "Search (clases 6.034)", author: "MIT OpenCourseWare", note: "Búsqueda heurística y A* con demostraciones en pizarra.", url: "https://ocw.mit.edu/courses/6-034-artificial-intelligence-fall-2010/" }
      ],
      quiz: [
        { q: "¿Cuál es la condición para que A* sea óptimo en árbol de búsqueda?", options: ["Que h sea consistente con g", "Que h sea admisible", "Que el espacio sea finito", "Que b sea pequeño"], answer: 1, explain: "Si h nunca sobreestima, ningún nodo del camino óptimo puede quedar postergado por una solución peor." },
        { q: "¿Qué relación hay entre consistencia y admisibilidad?", options: ["Son independientes", "La consistencia implica admisibilidad", "La admisibilidad implica consistencia", "Son equivalentes"], answer: 1, explain: "Si h(n) ≤ c(n,a,n') + h(n') y h(meta)=0, se deduce por inducción que h(n) ≤ h*(n)." },
        { q: "Un algoritmo de búsqueda local que acepta empeoramientos con probabilidad decreciente es:", options: ["Ascenso de colinas", "Recocido simulado", "Búsqueda en anchura", "A*"], answer: 1, explain: "El recocido simulado usa e^(−ΔE/T) y baja la temperatura con un calendario." },
        { q: "¿Cuál es la memoria de la búsqueda en profundidad con profundidad máxima m?", options: ["b^d", "b·m", "b^m", "constante"], answer: 1, explain: "Solo guarda el camino actual y los hermanos pendientes: O(b·m), lineal en la profundidad." },
        { q: "Si h2(n) ≥ h1(n) para todo n y ambas son admisibles, entonces:", options: ["h1 domina a h2", "h2 domina a h1 y A* expande menos nodos", "Ninguna sirve", "A* deja de ser óptimo"], answer: 1, explain: "Una heurística mayor pero admisible está más cerca del coste real y reduce las expansiones." }
      ]
    },
    {
      id: "ia-m3",
      title: "Problemas de satisfacción de restricciones",
      level: "intermedio",
      hours: 5,
      objectives: [
        "Formalizar un problema como CSP con variables, dominios y restricciones.",
        "Aplicar backtracking con heurísticas MRV, grado y valor menos restrictivo.",
        "Explicar la consistencia de arcos y el algoritmo AC-3.",
        "Usar búsqueda local con mínimos conflictos en problemas grandes."
      ],
      lesson: `
<h4>Qué es un CSP</h4>
<p>Un problema de satisfacción de restricciones se define por un conjunto de <strong>variables</strong> <code>X</code>, un <strong>dominio</strong> de valores para cada una <code>D</code> y un conjunto de <strong>restricciones</strong> <code>C</code> que limitan combinaciones. Una <strong>asignación</strong> es consistente si no viola ninguna restricción; una <strong>solución</strong> es una asignación completa y consistente. A diferencia de la búsqueda clásica, el estado se representa por asignaciones parciales y el orden de las acciones no importa: lo que importa es qué valor toma cada variable.</p>
<p>Ejemplos típicos: colorear un mapa con <code>k</code> colores, las <code>n</code> reinas, horarios escolares, asignación de frecuencias y sudoku. Todos comparten estructura: variables con dominios finitos y restricciones locales.</p>

<h4>Backtracking</h4>
<p>El algoritmo básico asigna variables una a una y retrocede cuando ninguna opción es consistente. Sin heurísticas, es <code>O(d^n)</code>. Tres decisiones mejoran mucho el comportamiento:</p>
<ul>
  <li><strong>Qué variable elegir</strong>: <em>MRV</em> (mínimo de valores restantes) elige la variable con menos opciones legales; <em>grado</em> desempata por la que más restringe a las demás.</li>
  <li><strong>Qué valor probar</strong>: el <em>valor menos restrictivo</em> (LCV) deja el mayor número de opciones para los vecinos.</li>
  <li><strong>Cuánto propagar</strong>: comprobar hacia adelante (<em>forward checking</em>) elimina de los dominios vecinos los valores incompatibles con la asignación actual.</li>
</ul>
<p>Ejemplo con 4 reinas: al colocar la primera reina en la columna 1, MRV detecta que la columna 2 queda con menos filas disponibles y la elige antes que otras; LCV prueba primero la fila que menos diagonales bloquea. El retroceso ocurre mucho antes que con el orden natural.</p>

<h4>Consistencia de arcos</h4>
<p>Un arco <code>(X, Y)</code> es <strong>consistente</strong> si para cada valor de <code>X</code> existe algún valor de <code>Y</code> que satisface la restricción. El algoritmo <strong>AC-3</strong> mantiene una cola de arcos, los revisa y, cuando elimina un valor del dominio de <code>X</code>, vuelve a encolar los arcos que apuntan a <code>X</code>. Repite hasta que no haya cambios.</p>
<pre><code>AC-3:
  cola = todos los arcos
  mientras cola no vacía:
    (X,Y) = sacar
    si REVISE(X,Y) eliminó algún valor de D(X):
      si D(X) vacío: no hay solución
      para cada Z vecino de X, Z != Y: encolar (Z,X)</code></pre>
<p>AC-3 reduce dominios y detecta inconsistencias antes de buscar, pero <strong>no resuelve el problema</strong>: solo garantiza que ningún valor quede sin soporte local. Puede haber un CSP sin solución y con todos los arcos consistentes.</p>

<h4>Estructura del problema</h4>
<p>Si el grafo de restricciones es un <strong>árbol</strong>, se resuelve en tiempo lineal con consistencia de arcos y asignación en orden topológico. Si tiene ciclos, se puede cortar un conjunto de variables (<em>cutset</em>), resolverlo por backtracking y luego propagar por los árboles restantes. La idea general: explotar la estructura es más potente que optimizar la búsqueda a ciegas.</p>

<h4>Búsqueda local: mínimos conflictos</h4>
<p>Para CSP grandes, la búsqueda local funciona muy bien. Se parte de una asignación completa (aunque viole restricciones) y en cada paso se cambia el valor de una variable en conflicto por el que minimiza el número de conflictos. Con <code>n</code> reinas, este método resuelve instancias de millones de reinas en pocas decenas de pasos en promedio, aunque no garantiza encontrar solución ni optimalidad.</p>

<h4>CSP como problema de optimización</h4>
<p>Si hay que maximizar o minimizar, se añade una función objetivo y se habla de <strong>problema de satisfacción de restricciones con optimización</strong> (COP). También se puede formular como programación lineal entera o como SAT, y usar un solver. Reconocer la estructura CSP evita escribir una búsqueda a medida: se elige el solver y se declara el modelo.</p>

<h4>Qué se evalúa</h4>
<ul>
  <li>Formalizar un enunciado como variables, dominios y restricciones.</li>
  <li>Explicar MRV, grado y LCV con un ejemplo.</li>
  <li>Aplicar AC-3 a un grafo pequeño y mostrar qué valores se eliminan.</li>
  <li>Comparar backtracking con mínimos conflictos.</li>
</ul>
      `,
      keyPoints: [
        "Un CSP se define por variables, dominios y restricciones; el orden de asignación no importa.",
        "MRV elige la variable más restringida; LCV prueba el valor menos restrictivo.",
        "Forward checking propaga al asignar; AC-3 propaga hasta punto fijo.",
        "Consistencia de arcos no garantiza solución global.",
        "Mínimos conflictos resuelve CSP muy grandes sin garantía de optimalidad."
      ],
      traps: [
        "Creer que AC-3 resuelve el CSP: solo elimina valores sin soporte local.",
        "Confundir MRV (qué variable) con LCV (qué valor).",
        "Usar backtracking sin propagación en problemas grandes donde la búsqueda local es mucho mejor."
      ],
      resources: [
        { type: "libro", title: "Artificial Intelligence: A Modern Approach", author: "Russell y Norvig", note: "Capítulo 6: CSP, backtracking, AC-3 y estructura.", url: "https://aima.cs.berkeley.edu/" },
        { type: "libro", title: "Handbook of Constraint Programming", author: "Rossi, van Beek y Walsh", note: "Referencia avanzada de propagación y solvers.", url: "" },
        { type: "libro", title: "Artificial Intelligence: Structures and Strategies", author: "Luger", note: "CSP con ejemplos y pseudocódigo.", url: "" },
        { type: "video", title: "Constraint Satisfaction (clases)", author: "MIT 6.034 / Berkeley CS188", note: "Backtracking, propagación y heurísticas con ejemplos de mapas y reinas.", url: "https://ocw.mit.edu/courses/6-034-artificial-intelligence-fall-2010/" }
      ],
      quiz: [
        { q: "¿Qué heurística elige la variable con menos valores legales restantes?", options: ["LCV", "MRV", "Grado", "Min-conflicts"], answer: 1, explain: "MRV (minimum remaining values) reduce el factor de ramificación y provoca el fallo antes." },
        { q: "¿Qué garantiza AC-3?", options: ["Una solución completa", "Que todo arco es consistente, eliminando valores sin soporte", "El óptimo global", "Que no hay ciclos"], answer: 1, explain: "AC-3 alcanza consistencia de arcos; un CSP sin solución puede ser arco-consistente." },
        { q: "La heurística del valor menos restrictivo sirve para:", options: ["Elegir la variable", "Elegir el orden de los valores de una variable", "Detectar ciclos", "Podar el árbol"], answer: 1, explain: "LCV ordena los valores dejando el mayor número de opciones a los vecinos." },
        { q: "En un CSP con grafo de restricciones en árbol, la complejidad es:", options: ["Exponencial siempre", "Lineal con consistencia de arcos y orden topológico", "Cuadrática en el número de colores", "Indecidible"], answer: 1, explain: "Sin ciclos, la consistencia de arcos basta y la asignación se hace en orden topológico." },
        { q: "¿Qué caracteriza a la búsqueda de mínimos conflictos?", options: ["Garantiza optimalidad", "Parte de una asignación completa y corrige variables en conflicto", "Solo sirve para 8 reinas", "Necesita memoria exponencial"], answer: 1, explain: "Es búsqueda local sobre asignaciones completas; muy eficaz en CSP grandes, sin garantías." }
      ]
    },
    {
      id: "ia-m4",
      title: "Juegos: minimax, poda alfa-beta y azar",
      level: "avanzado",
      hours: 5,
      objectives: [
        "Formalizar un juego bipersonales de suma cero como problema de decisión.",
        "Aplicar minimax y poda alfa-beta sobre un árbol concreto.",
        "Calcular la reducción de complejidad de la poda con ordenamiento perfecto.",
        "Explicar expectiminimax, funciones de evaluación y Monte Carlo."
      ],
      lesson: `
<h4>Juegos como problemas de decisión</h4>
<p>Un juego bipersonal de suma cero se describe con estado inicial, jugadores, acciones legales, modelo de transición, prueba de terminal y función de utilidad. La diferencia con la búsqueda clásica es que hay un <strong>adversario</strong>: no basta con llegar a la meta, hay que suponer que el otro jugará de la mejor forma posible. Además, el tiempo suele ser limitado: no se puede explorar hasta el final.</p>

<h4>Minimax</h4>
<p>El valor minimax de un estado es el mejor resultado que puede garantizar el jugador que le toca, suponiendo juego óptimo del rival:</p>
<pre><code>MINIMAX(s) = UTILIDAD(s)                       si s es terminal
MINIMAX(s) = max_a MINIMAX(RESULTADO(s,a))     si juega MAX
MINIMAX(s) = min_a MINIMAX(RESULTADO(s,a))     si juega MIN</code></pre>
<p>El algoritmo recorre el árbol completo: tiempo <code>O(b^m)</code> y memoria <code>O(b·m)</code>. Es óptimo contra un adversario óptimo, pero inviable para juegos profundos sin poda.</p>

<h4>Poda alfa-beta</h4>
<p>Alfa-beta devuelve el mismo valor que minimax sin examinar ramas que no pueden influir en la decisión. Mantiene dos cotas:</p>
<ul>
  <li><code>α</code>: el mejor valor encontrado hasta ahora en el camino para MAX.</li>
  <li><code>β</code>: el mejor valor encontrado para MIN.</li>
</ul>
<p>Si en un nodo MIN aparece un valor <code>≤ α</code>, MAX ya tiene una opción mejor en otro lugar y esa rama se poda. Simétricamente, en un nodo MAX se poda si un valor <code>≥ β</code>.</p>
<pre><code>ALFA-BETA(s, α, β):
  si terminal: devolver UTILIDAD(s)
  si MAX:
    v = −∞
    para cada a:
      v = max(v, ALFA-BETA(RESULTADO(s,a), α, β))
      si v ≥ β: devolver v        (poda)
      α = max(α, v)
    devolver v
  si MIN: simétrico con min y α</code></pre>
<div class="callout"><div class="ct">De dónde sale la mejora</div><p>Con ordenamiento perfecto de las acciones (primero la mejor), la poda elimina aproximadamente la mitad de las ramas en cada nivel. El número de nodos pasa de <code>b^m</code> a <code>b^(m/2)</code>, lo que equivale a <strong>duplicar la profundidad</strong> alcanzable con el mismo tiempo. La poda no cambia el resultado: si el orden es malo, simplemente poda menos.</p></div>
<p>Ejemplo. En un árbol con <code>b=3</code> y profundidad 4, minimax examina <code>3^4 = 81</code> hojas. Con ordenamiento perfecto, alfa-beta examina <code>3^2 + 3^2 − 1 = 17</code> nodos en total, menos de la cuarta parte de las hojas que mira minimax. La diferencia crece exponencialmente con la profundidad.</p>

<h4>Decisiones imperfectas en tiempo real</h4>
<p>En la práctica no se llega a las hojas: se corta la búsqueda a una profundidad fija y se evalúa con una <strong>función de evaluación</strong> que estima la utilidad. Dos problemas conocidos:</p>
<ul>
  <li><strong>Efecto horizonte</strong>: una jugada buena a largo plazo parece mala porque su beneficio queda más allá del corte. Se mitiga con búsqueda de quietud (<em>quiescence search</em>), que extiende la búsqueda en posiciones inestables.</li>
  <li><strong>Estados no terminales</strong>: la función debe ordenar posiciones de forma coherente con la probabilidad de ganar.</li>
</ul>

<h4>Juegos con azar</h4>
<p>Si hay dados o barajado, se añaden <strong>nodos de azar</strong> con probabilidades. El valor es la esperanza matemática:</p>
<pre><code>EXPECTIMINIMAX(s) = Σ_r P(r) · EXPECTIMINIMAX(RESULTADO(s, r))</code></pre>
<p>En estos juegos el valor de un estado no es «ganar o perder» sino una utilidad esperada, y la poda alfa-beta es menos eficaz porque hay que considerar todos los resultados del azar. También cambia la evaluación: en algunos juegos conviene una función de utilidad no lineal, porque maximizar la media no es lo mismo que maximizar la probabilidad de ganar.</p>

<h4>Monte Carlo y aprendizaje</h4>
<p>La búsqueda en árbol de Monte Carlo (MCTS) no explora todo el árbol: simula partidas aleatorias desde el estado actual y concentra el esfuerzo en las ramas prometedoras. La selección usa la fórmula UCT:</p>
<pre><code>a = argmax  Q(s,a)/N(s,a) + c·√( ln N(s) / N(s,a) )</code></pre>
<p>El primer término explota lo que ha funcionado; el segundo explora lo poco visitado. Es la base de los programas modernos de Go y de muchos juegos con espacio enorme. Complementa, no sustituye, a la búsqueda clásica: cuando el factor de ramificación es altísimo, muestrear es más rentable que enumerar.</p>

<h4>Qué se evalúa</h4>
<ul>
  <li>Calcular el valor minimax de un árbol pequeño.</li>
  <li>Aplicar alfa-beta e indicar qué ramas se podan y por qué.</li>
  <li>Explicar la reducción de <code>b^m</code> a <code>b^(m/2)</code>.</li>
  <li>Distinguir minimax, expectiminimax y MCTS.</li>
</ul>
      `,
      keyPoints: [
        "Minimax supone adversario óptimo y evalúa el peor caso para MAX.",
        "Alfa-beta devuelve el mismo valor que minimax descartando ramas irrelevantes.",
        "Con ordenamiento perfecto, la poda reduce b^m a b^(m/2): duplica la profundidad.",
        "Con azar se usa expectiminimax y utilidad esperada.",
        "MCTS selecciona con UCT: explotación más exploración."
      ],
      traps: [
        "Creer que alfa-beta cambia la decisión: devuelve el mismo valor, solo examina menos.",
        "Olvidar que la poda óptima exige ordenar las acciones de mejor a peor.",
        "Confundir el efecto horizonte con un error de la función de evaluación."
      ],
      resources: [
        { type: "libro", title: "Artificial Intelligence: A Modern Approach", author: "Russell y Norvig", note: "Capítulo 5: minimax, alfa-beta, expectiminimax y MCTS.", url: "https://aima.cs.berkeley.edu/" },
        { type: "libro", title: "Artificial Intelligence: A New Synthesis", author: "Nilsson", note: "Búsqueda en juegos y decisiones adversarias.", url: "" },
        { type: "libro", title: "Reinforcement Learning: An Introduction", author: "Sutton y Barto", note: "Gratuito. Para entender MCTS y el aprendizaje por refuerzo que lo acompaña.", url: "http://incompleteideas.net/book/the-book-2nd.html" },
        { type: "video", title: "Adversarial Search (clases)", author: "Berkeley CS188", note: "Minimax y poda alfa-beta con ejemplos interactivos.", url: "https://inst.eecs.berkeley.edu/~cs188/" }
      ],
      quiz: [
        { q: "¿Qué valor devuelve alfa-beta respecto de minimax?", options: ["Un valor mayor", "El mismo valor, examinando menos nodos", "Un valor aproximado", "Depende del azar"], answer: 1, explain: "La poda solo descarta ramas que no pueden cambiar la decisión." },
        { q: "Con ordenamiento perfecto, alfa-beta reduce la complejidad temporal a:", options: ["b^m", "b^(m/2)", "b·m", "2^m"], answer: 1, explain: "Se poda cerca de la mitad de las ramas en cada nivel, lo que equivale a duplicar la profundidad." },
        { q: "En un nodo MIN, ¿cuándo se poda una rama?", options: ["Cuando su valor es mayor que β", "Cuando su valor es menor o igual que α", "Cuando su valor es igual a la utilidad", "Nunca"], answer: 1, explain: "Si MIN encuentra un valor ≤ α, MAX ya tiene una opción mejor y no necesita seguir por ahí." },
        { q: "¿Qué añade expectiminimax a minimax?", options: ["Poda más agresiva", "Nodos de azar con probabilidades y utilidad esperada", "Aprendizaje", "Heurísticas admisibles"], answer: 1, explain: "Con azar, el valor es la esperanza sobre los resultados aleatorios." },
        { q: "En UCT, el término c·√(ln N(s)/N(s,a)) sirve para:", options: ["Explotar lo mejor conocido", "Explorar acciones poco visitadas", "Penalizar la profundidad", "Calcular la utilidad"], answer: 1, explain: "Cuanto menos visitada está una acción, mayor es el término; equilibra exploración y explotación." }
      ]
    },
    {
      id: "ia-m5",
      title: "Lógica proposicional y de primer orden: inferencia",
      level: "avanzado",
      hours: 6,
      objectives: [
        "Distinguir sintaxis y semántica en lógica proposicional y de primer orden.",
        "Convertir fórmulas a forma normal conjuntiva y aplicar resolución.",
        "Unificar dos literales con el unificador más general.",
        "Comparar encadenamiento hacia adelante y hacia atrás, y explicar su uso en Prolog."
      ],
      lesson: `
<h4>Por qué lógica</h4>
<p>Un agente basado en conocimiento mantiene una <strong>base de conocimiento</strong> (KB) y deriva conclusiones con reglas formales. La lógica aporta lo que la búsqueda no da: garantías. Si la KB es verdadera y la inferencia es sólida, las conclusiones también lo son. La pregunta central es qué se puede demostrar y con qué coste.</p>

<h4>Lógica proposicional</h4>
<p>La sintaxis usa símbolos proposicionales (<code>P</code>, <code>Q</code>) y conectivas: negación <code>¬</code>, conjunción <code>∧</code>, disyunción <code>∨</code>, implicación <code>→</code> y bicondicional <code>↔</code>. La semántica asigna valores de verdad y define el valor de cada fórmula. Una fórmula es <strong>válida</strong> si es verdadera en todos los modelos, <strong>satisfacible</strong> si lo es en alguno, e <strong>insatisfacible</strong> si no lo es en ninguno.</p>
<p>Dos definiciones que se confunden:</p>
<ul>
  <li><strong>Implicación lógica</strong> <code>KB ⊨ α</code>: en todo modelo donde KB es verdadera, <code>α</code> también lo es.</li>
  <li><strong>Inferencia</strong> <code>KB ⊢ α</code>: existe una derivación de <code>α</code> a partir de KB usando reglas.</li>
</ul>
<p>Un sistema de inferencia es <strong>sólido</strong> si solo deriva consecuencias lógicas y <strong>completo</strong> si deriva todas. La resolución proposicional es sólida y completa.</p>
<p>La tabla de verdad tiene <code>2^n</code> filas para <code>n</code> símbolos: el método directo es exponencial. La equivalencia clave para la inferencia es:</p>
<pre><code>KB ⊨ α   si y solo si   KB ∧ ¬α  es insatisfacible</code></pre>
<p>Esto permite demostrar implicaciones por <strong>refutación</strong>: se niega la conclusión y se busca una contradicción.</p>

<h4>Resolución proposicional</h4>
<p>Una cláusula es una disyunción de literales. La regla de resolución combina dos cláusulas con literales complementarios y elimina el par:</p>
<pre><code>(A ∨ B), (¬B ∨ C)  ⊢  (A ∨ C)</code></pre>
<p>Ejemplo. KB: <code>P → Q</code> y <code>P</code>. Probar <code>Q</code>. En forma clausal: <code>¬P ∨ Q</code>, <code>P</code>. Se niega la meta: <code>¬Q</code>. Resolviendo:</p>
<pre><code>¬P ∨ Q  con  P        →  Q
Q       con  ¬Q       →  cláusula vacía  (contradicción)</code></pre>
<p>La cláusula vacía demuestra que <code>KB ∧ ¬Q</code> es insatisfacible, luego <code>KB ⊨ Q</code>. La conversión a forma normal conjuntiva usa eliminación de equivalencias e implicaciones, movimiento de negaciones hacia dentro, distribución y cláusulas.</p>

<h4>Lógica de primer orden</h4>
<p>La lógica proposicional no puede expresar «todos los alumnos aprueban si estudian». La lógica de primer orden añade <strong>objetos</strong>, <strong>predicados</strong>, <strong>funciones</strong> y <strong>cuantificadores</strong>:</p>
<pre><code>∀x (Alumno(x) ∧ Estudia(x) → Aprueba(x))
∃x (Alumno(x) ∧ ¬Aprueba(x))</code></pre>
<p>Un <strong>término</strong> denota un objeto; un <strong>predicado</strong> denota una relación o propiedad. Una <strong>interpretación</strong> fija el dominio y el significado de los símbolos. Una fórmula es válida si es verdadera en toda interpretación.</p>
<p>Equivalencias útiles: <code>¬∀x P(x) ≡ ∃x ¬P(x)</code> y <code>¬∃x P(x) ≡ ∀x ¬P(x)</code>. Un error típico es negar mal un cuantificador.</p>

<h4>Unificación</h4>
<p>Unificar dos literales consiste en encontrar una sustitución que los haga idénticos. El resultado es el <strong>unificador más general</strong> (MGU), que no compromete más de lo necesario:</p>
<pre><code>unificar( Conoce(Juan, x), Conoce(Juan, María) ) = { x / María }
unificar( Padre(x, y), Padre(Ana, z) )            = { x/Ana, y/z }</code></pre>
<p>Las sustituciones deben aplicarse de forma consistente; si aparece <code>x/f(x)</code> se produce un ciclo y el <em>occurs check</em> lo rechaza.</p>

<h4>Inferencia en primer orden</h4>
<ul>
  <li><strong>Encadenamiento hacia adelante</strong>: parte de los hechos, aplica modus ponens con las reglas y añade conclusiones hasta que no hay cambios. Es dirigido por los datos y completo para bases de conocimiento de Horn (a lo sumo un literal positivo por cláusula).</li>
  <li><strong>Encadenamiento hacia atrás</strong>: parte de la meta y busca reglas que la concluyan, generando submetas. Es dirigido por el objetivo, usa menos memoria y es la base de Prolog. Puede entrar en bucles con reglas recursivas.</li>
  <li><strong>Resolución</strong>: con unificación, se aplica a cláusulas con literales complementarios. Es sólida y completa por refutación: para probar <code>KB ⊨ α</code> se añade <code>¬α</code> y se busca la cláusula vacía.</li>
</ul>
<p>Ejemplo de encadenamiento hacia atrás en Prolog:</p>
<pre><code>abuelo(X, Z) :- padre(X, Y), padre(Y, Z).
padre(juan, ana).
padre(ana, luis).
?- abuelo(juan, luis).   % cierto</code></pre>
<p>La resolución en primer orden no es decidible en general (la lógica de primer orden es semidecidible): si la fórmula es insatisfacible, el procedimiento termina; si no lo es, puede no terminar.</p>

<h4>Agentes lógicos</h4>
<p>Un agente basado en conocimiento mantiene una KB, percibe, agrega la percepción con <code>TELL</code>, consulta con <code>ASK</code> y actúa. Con lógica proposicional el agente puede razonar sobre mundos parciales; con primer orden, sobre objetos y relaciones. El coste de la inferencia es el límite práctico: los lenguajes con restricciones (Horn) permiten inferencia eficiente y son la base de los sistemas expertos y de las ontologías.</p>

<h4>Qué se evalúa</h4>
<ul>
  <li>Convertir enunciados a lógica y negar correctamente cuantificadores.</li>
  <li>Probar una conclusión por resolución mostrando las cláusulas.</li>
  <li>Unificar dos literales e indicar el MGU.</li>
  <li>Distinguir encadenamiento hacia adelante y hacia atrás y su dirección de razonamiento.</li>
</ul>
      `,
      keyPoints: [
        "KB ⊨ α si y solo si KB ∧ ¬α es insatisfacible: así se prueba por refutación.",
        "La resolución proposicional es sólida y completa; la de primer orden también, pero es semidecidible.",
        "La unificación calcula el unificador más general y requiere occurs check.",
        "Encadenamiento hacia adelante es dirigido por datos; hacia atrás, por el objetivo (Prolog).",
        "Las cláusulas de Horn permiten inferencia eficiente y completa."
      ],
      traps: [
        "Negar mal un cuantificador: ¬∀x P(x) es ∃x ¬P(x), no ∀x ¬P(x).",
        "Olvidar que la tabla de verdad crece como 2^n y no es viable para bases grandes.",
        "Creer que la resolución en primer orden siempre termina: es semidecidible."
      ],
      resources: [
        { type: "libro", title: "Artificial Intelligence: A Modern Approach", author: "Russell y Norvig", note: "Capítulos 7 a 9: lógica proposicional, primer orden e inferencia.", url: "https://aima.cs.berkeley.edu/" },
        { type: "libro", title: "Knowledge Representation and Reasoning", author: "Brachman y Levesque", note: "Fundamentos de representación, unificación y resolución.", url: "" },
        { type: "libro", title: "Logic for Computer Science", author: "Jean H. Gallier", note: "Tratamiento formal de resolución y completitud.", url: "" },
        { type: "video", title: "Logic and Inference (clases)", author: "MIT 6.034", note: "Lógica proposicional, resolución y encadenamiento con ejemplos.", url: "https://ocw.mit.edu/courses/6-034-artificial-intelligence-fall-2010/" }
      ],
      quiz: [
        { q: "Probar KB ⊨ α por refutación consiste en demostrar que:", options: ["KB ∧ α es satisfacible", "KB ∧ ¬α es insatisfacible", "α es válida", "KB es insatisfacible"], answer: 1, explain: "Si la negación de la conclusión contradice la base, la conclusión se sigue de ella." },
        { q: "¿Cuál es el unificador más general de P(x, b) y P(a, y)?", options: ["{x/a, y/b}", "{x/b, y/a}", "{x/a}", "{y/b}"], answer: 0, explain: "Sustituyendo x por a e y por b ambas expresiones quedan idénticas." },
        { q: "¿Qué método de inferencia usa Prolog?", options: ["Encadenamiento hacia adelante", "Encadenamiento hacia atrás", "Tablas de verdad", "Resolución por saturación"], answer: 1, explain: "Prolog parte de la meta y busca reglas que la concluyan, generando submetas." },
        { q: "¿Cuándo es completa la resolución proposicional?", options: ["Siempre", "Solo con cláusulas de Horn", "Solo si hay menos de 10 símbolos", "Nunca"], answer: 0, explain: "La resolución proposicional es sólida y completa para refutación." },
        { q: "La negación de ∀x P(x) es:", options: ["∀x ¬P(x)", "∃x ¬P(x)", "¬∃x P(x)", "∃x P(x)"], answer: 1, explain: "Negar un universal produce un existencial de la negación." }
      ]
    },
    {
      id: "ia-m6",
      title: "Representación del conocimiento, planificación y ética",
      level: "avanzado",
      hours: 6,
      objectives: [
        "Describir ontologías, categorías y relaciones entre objetos.",
        "Explicar el problema del marco, el razonamiento por defecto y los sistemas TMS.",
        "Formalizar acciones con STRIPS/PDDL y planificar en espacio de estados.",
        "Distinguir planificación parcial, grafos de plan, HTN y replanificación.",
        "Discutir objeciones y cuestiones éticas de la IA."
      ],
      lesson: `
<h4>Representar el conocimiento</h4>
<p>Un agente necesita algo más que hechos sueltos: necesita saber qué existe, cómo se relaciona y qué se puede inferir. Una <strong>ontología</strong> es una especificación explícita de las categorías de un dominio y de sus relaciones. En el nivel más básico se usan predicados y cuantificadores; en un nivel más estructurado, jerarquías de categorías con herencia de propiedades.</p>
<ul>
  <li><strong>Categoría</strong>: conjunto de objetos; se relaciona con <code>Subconjunto</code>, <code>Disjunto</code>, <code>Partición</code> y <code>Exhaustivo</code>.</li>
  <li><strong>Medida</strong>: propiedad con magnitud y unidad (peso, duración).</li>
  <li><strong>Objeto compuesto</strong>: partes y relaciones parte-todo.</li>
  <li><strong>Evento</strong>: ocurre en un intervalo, tiene participantes y consecuencias.</li>
</ul>
<p>La <strong>taxonomía</strong> permite razonar por herencia: si todo perro es mamífero y todo mamífero tiene pulmones, se deduce sin enumerar. La inferencia sobre categorías usa subsumción y clasificación automática.</p>

<h4>Acciones, situaciones y el problema del marco</h4>
<p>El cálculo de situaciones representa el mundo como una secuencia de situaciones y describe cada acción con precondiciones y efectos. El <strong>problema del marco</strong> aparece al escribir axiomas: si una acción cambia una propiedad, hay que decir explícitamente qué propiedades <em>no</em> cambia, o el razonador no puede concluir que siguen valiendo. Las soluciones clásicas son los <strong>axiomas de marco</strong> y la <strong>suposición de mundo cerrado</strong> con circunscripción.</p>
<p>El <strong>razonamiento por defecto</strong> permite conclusiones provisionales: en ausencia de información en contra, se asume lo habitual. Un sistema de <strong>mantenimiento de la verdad</strong> (TMS) gestiona creencias y sus justificaciones: cuando una creencia se retracta, el sistema propaga la retractación a todo lo que dependía de ella. Un JTMS guarda una justificación por creencia; un ATMS mantiene varios contextos posibles a la vez.</p>

<h4>Planificación: el problema</h4>
<p>Planificar es encontrar una secuencia de acciones que lleve del estado inicial a un objetivo, con precondiciones y efectos conocidos. Se diferencia de la búsqueda clásica en que el estado se describe por un conjunto de literales y las acciones por esquemas con variables.</p>
<p><strong>STRIPS</strong> describe cada acción con precondiciones, lista de añadir y lista de borrar. Ejemplo:</p>
<pre><code>Acción Comprar(x):
  Precond:  En(Tienda) ∧ Vende(Tienda, x) ∧ ¬Tiene(x)
  Añadir:   Tiene(x)
  Borrar:   ¬Tiene(x)   (si estaba)
  Coste:    1</code></pre>
<p>Con eso, planificar es buscar en el espacio de estados: el estado inicial es un conjunto de literales, cada acción genera un sucesor y el objetivo es un conjunto de literales que debe cumplirse. <strong>PDDL</strong> estandariza la descripción de dominios y problemas (predicados, acciones, precondiciones, efectos y objetivos).</p>

<h4>Planificación parcial y grafos de plan</h4>
<p>La <strong>planificación con orden parcial</strong> no fija el orden total de las acciones: parte de un plan con huecos («abrir el paquete», «poner la tapa») y resuelve amenazas solo cuando aparecen. Se conoce como compromiso mínimo: solo se decide lo que es obligatorio. La ventaja es un espacio de búsqueda más pequeño y planes más flexibles; la desventaja, comprobar consistencia de vínculos causales.</p>
<p>El <strong>grafo de plan</strong> alterna niveles de literales y de acciones expandiendo el estado hacia adelante. Dos acciones son mutuamente excluyentes (<em>mutex</em>) si tienen efectos inconsistentes, si interfieren (una niega la precondición de otra) o si compiten por una precondición. Cuando dos niveles consecutivos de literales son idénticos, el grafo se estabiliza y se puede decidir la no existencia de plan. Graphplan extrae un plan del grafo y, si falla, expande un nivel más.</p>
<p>La planificación basada en <strong>SAT</strong> codifica el problema como una fórmula proposicional y usa un solver: es eficiente cuando el horizonte es corto, pero crece con el número de pasos.</p>

<h4>Planificar y actuar en el mundo real</h4>
<ul>
  <li><strong>Calendarizar</strong>: asignar tiempos y recursos con restricciones temporales; usa CSP con variables de intervalo.</li>
  <li><strong>Planificación jerárquica de tareas (HTN)</strong>: descompone tareas abstractas en subtareas hasta acciones primitivas. Es la forma natural de planificar en dominios con procedimientos conocidos.</li>
  <li><strong>Dominios no deterministas</strong>: el resultado de una acción no es único; se planifica con políticas condicionales.</li>
  <li><strong>Información incompleta</strong>: hace falta percibir o actuar para conocer el estado; el plan incluye pasos de información.</li>
  <li><strong>Monitoreo y replanificación</strong>: se ejecuta el plan, se compara el estado observado con el esperado y se replanifica cuando diverge.</li>
  <li><strong>Multiagente</strong>: varios agentes con objetivos propios; aparecen coordinación, negociación y teoría de juegos.</li>
</ul>
<div class="callout"><div class="ct">Planificar frente a reaccionar</div><p>Un plan rígido falla en cuanto el mundo se desvía. Un agente puramente reactivo no aprovecha el conocimiento del objetivo. La práctica combina ambos: un plan de referencia y reglas de reacción que lo reparan.</p></div>

<h4>Fundamentos filosóficos y éticos</h4>
<p>Las objeciones clásicas a la posibilidad de una IA «de verdad» son la objeción de la conciencia, la de la matemática (Gödel) y la del libre albedrío. El <strong>test de Turing</strong> propone la indistinguibilidad conversacional como criterio operativo; la <strong>habitación china</strong> de Searle responde que manipular símbolos no implica comprender. Son debates abiertos y se evalúan como argumentos, no como hechos.</p>
<p>Las cuestiones éticas del desarrollo actual incluyen sesgos en los datos y en las decisiones, privacidad y vigilancia, autonomía en armas y vehículos, transparencia y explicabilidad, responsabilidad jurídica cuando un sistema falla y el impacto en el empleo. En un examen se espera que se distingan dos cosas: los <strong>problemas técnicos</strong> (un modelo sesgado por datos) y los <strong>problemas de decisión</strong> (quién responde por el daño).</p>

<h4>Qué se evalúa</h4>
<ul>
  <li>Describir una ontología mínima y razonar por herencia.</li>
  <li>Explicar el problema del marco y las soluciones de marco/TMS.</li>
  <li>Escribir un esquema STRIPS y resolver un plan corto.</li>
  <li>Comparar planificación en espacio de estados, parcial y por grafos.</li>
  <li>Argumentar objeciones y riesgos éticos sin confundir técnica con política.</li>
</ul>
      `,
      keyPoints: [
        "Una ontología define categorías y relaciones; la herencia permite inferir sin enumerar.",
        "El problema del marco: hay que decir qué no cambia o el razonador no puede concluir nada.",
        "STRIPS describe acciones con precondiciones, añadir y borrar; PDDL lo estandariza.",
        "La planificación parcial pospone el orden; los grafos de plan detectan mutex y estabilización.",
        "La ética distingue fallos técnicos (sesgo, opacidad) de decisiones de responsabilidad."
      ],
      traps: [
        "Confundir el problema del marco con el problema de la cualificación: uno es qué no cambia, el otro qué condiciones inesperadas impiden la acción.",
        "Creer que un grafo de plan estabilizado siempre implica que existe plan.",
        "Presentar el test de Turing como definición de inteligencia en lugar de criterio operativo."
      ],
      resources: [
        { type: "libro", title: "Artificial Intelligence: A Modern Approach", author: "Russell y Norvig", note: "Capítulos 10 a 12: representación, planificación y acción.", url: "https://aima.cs.berkeley.edu/" },
        { type: "libro", title: "Knowledge Representation and Reasoning", author: "Brachman y Levesque", note: "Ontologías, categorías y razonamiento no monótono.", url: "" },
        { type: "libro", title: "Automated Planning: Theory and Practice", author: "Ghallab, Nau y Traverso", note: "STRIPS, PDDL, planificación parcial y grafos de plan.", url: "" },
        { type: "video", title: "Planning (clases)", author: "Berkeley CS188 / MIT 6.034", note: "STRIPS, planificación parcial y búsqueda en espacio de estados.", url: "https://inst.eecs.berkeley.edu/~cs188/" }
      ],
      quiz: [
        { q: "¿Qué describe una ontología?", options: ["Un algoritmo de búsqueda", "Las categorías de un dominio y sus relaciones", "Una red neuronal", "Un plan de acción"], answer: 1, explain: "Es una especificación explícita del vocabulario y las relaciones del dominio." },
        { q: "El problema del marco consiste en:", options: ["Elegir el algoritmo", "Especificar qué propiedades no cambian al ejecutar una acción", "Medir el rendimiento", "Definir la utilidad"], answer: 1, explain: "Sin axiomas de marco, el razonador no puede concluir que lo no afectado sigue valiendo." },
        { q: "En STRIPS, la lista de borrar de una acción indica:", options: ["Las precondiciones", "Los literales que dejan de valer tras la acción", "Los costes", "Las variables"], answer: 1, explain: "STRIPS representa efectos como añadir y borrar literales del estado." },
        { q: "La planificación con orden parcial se caracteriza por:", options: ["Fijar un orden total desde el inicio", "Posponer las decisiones de orden no obligatorias", "No usar precondiciones", "Ser siempre más lenta"], answer: 1, explain: "El compromiso mínimo deja huecos y resuelve amenazas solo cuando aparecen." },
        { q: "¿Qué distingue un problema técnico de un problema ético en IA?", options: ["No hay diferencia", "El técnico es un fallo del sistema; el ético es quién decide y responde", "El ético solo aplica a robots", "El técnico se resuelve con más datos"], answer: 1, explain: "Un sesgo por datos es técnico; la responsabilidad por el daño y los límites de uso son decisiones éticas y políticas." }
      ]
    }
  ],
  books: [
    { type: "libro", title: "Artificial Intelligence: A Modern Approach", author: "Russell y Norvig", note: "El texto base del curso oficial, edición más reciente. Cubre agentes, búsqueda, lógica, representación y planificación.", url: "https://aima.cs.berkeley.edu/" },
    { type: "libro", title: "Artificial Intelligence: A New Synthesis", author: "Nils J. Nilsson", note: "Alternativa de la bibliografía complementaria, con enfoque de agentes.", url: "" },
    { type: "libro", title: "Artificial Intelligence: Structures and Strategies for Complex Problem Solving", author: "George F. Luger", note: "Representación del conocimiento y resolución de problemas con ejemplos.", url: "" },
    { type: "libro", title: "Automated Planning: Theory and Practice", author: "Ghallab, Nau y Traverso", note: "Referencia completa de STRIPS, PDDL y planificación.", url: "" },
    { type: "libro", title: "Reinforcement Learning: An Introduction", author: "Sutton y Barto", note: "Gratuito. Puente entre planificación, decisión y aprendizaje.", url: "http://incompleteideas.net/book/the-book-2nd.html" },
    { type: "libro", title: "Knowledge Representation and Reasoning", author: "Brachman y Levesque", note: "Ontologías, categorías y razonamiento no monótono con rigor.", url: "" }
  ],
  videos: [
    { type: "video", title: "6.034 Artificial Intelligence", author: "MIT OpenCourseWare (Winston)", note: "Curso completo de IA simbólica: búsqueda, lógica, representación y aprendizaje.", url: "https://ocw.mit.edu/courses/6-034-artificial-intelligence-fall-2010/" },
    { type: "video", title: "CS188 Introduction to Artificial Intelligence", author: "UC Berkeley", note: "Clases de búsqueda, CSP, juegos, lógica y planificación con visualizaciones.", url: "https://inst.eecs.berkeley.edu/~cs188/" },
    { type: "video", title: "AIMA exercises and code", author: "Russell y Norvig", note: "Implementaciones de los algoritmos del libro, útiles para comprobar a mano.", url: "https://aima.cs.berkeley.edu/" }
  ],
  courses: [
    { type: "curso", title: "CS188 Introduction to Artificial Intelligence", author: "UC Berkeley", note: "Curso abierto con proyectos de búsqueda, juegos y planificación.", url: "https://inst.eecs.berkeley.edu/~cs188/" }
  ]
});