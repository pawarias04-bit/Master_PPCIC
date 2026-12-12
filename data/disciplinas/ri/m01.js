/* Módulo 01 — Fundamentos de la recuperación de información */
window.RI_MODULES = window.RI_MODULES || [];
window.RI_MODULES.push({
  id: "ri-m1",
  title: "Fundamentos: qué es un sistema de recuperación de información",
  level: "base",
  hours: 4,
  objectives: [
    "Definir la recuperación de información y distinguirla de una consulta a una base de datos.",
    "Describir las etapas de un sistema de recuperación y qué ocurre en cada una.",
    "Explicar por qué la relevancia es un juicio y no una propiedad objetiva del documento.",
    "Calcular precisión y exhaustividad en un ejemplo sencillo e interpretar su compromiso."
  ],
  lesson: `
<h4>El problema: hay demasiada información y poca señal</h4>
<p>Una persona tiene una <strong>necesidad de información</strong>: quiere saber algo. La colección donde podría estar la respuesta es demasiado grande para leerla. La <strong>recuperación de información</strong> (RI, <em>information retrieval</em>) es la disciplina que estudia cómo representar, almacenar, buscar y ordenar material no estructurado para satisfacer esa necesidad con el menor esfuerzo posible.</p>
<p>La palabra clave es <strong>no estructurado</strong>. Un texto libre no tiene un esquema de campos: no hay una columna «tema» ni una clave primaria que diga de qué habla el documento. Hay que inferir su contenido a partir de las palabras, y esa inferencia es probabilística. Por eso un sistema de RI no responde «sí» o «no»: devuelve una lista <strong>ordenada</strong> de candidatos, porque casi nunca puede saber con certeza cuál es el documento que el usuario necesita.</p>
<div class="callout"><div class="ct">Definición operativa</div><p>Un <strong>sistema de recuperación de información</strong> (SRI) recibe una colección de documentos y una consulta, y devuelve un subconjunto ordenado de documentos que estima relevantes para esa consulta. La colección es grande, los documentos no tienen esquema y la respuesta correcta no está definida de antemano.</p></div>

<h4>Vocabulario mínimo</h4>
<table>
  <tr><th>Término</th><th>Qué es</th><th>Ejemplo con el corpus del curso</th></tr>
  <tr><td><strong>Colección</strong></td><td>Conjunto de documentos sobre el que se busca</td><td>Los ocho documentos d1…d8 de este curso</td></tr>
  <tr><td><strong>Documento</strong></td><td>Unidad recuperable; puede ser una página, un PDF, un correo, un registro</td><td>d3, «El índice invertido»</td></tr>
  <tr><td><strong>Término</strong></td><td>Unidad de indexación, normalmente una palabra normalizada</td><td><code>indice</code>, <code>consulta</code>, <code>relevancia</code></td></tr>
  <tr><td><strong>Vocabulario</strong></td><td>Conjunto de términos distintos del índice</td><td>Todo lo que aparece en d1…d8 tras normalizar</td></tr>
  <tr><td><strong>Consulta</strong></td><td>Expresión que formula el usuario</td><td><code>índice invertido</code></td></tr>
  <tr><td><strong>Relevancia</strong></td><td>Juicio sobre si un documento satisface la necesidad</td><td>d3 es relevante para «índice invertido»</td></tr>
  <tr><td><strong>Ranking</strong></td><td>Orden de los documentos por estimación de relevancia</td><td>d3, luego d1, luego d5…</td></tr>
  <tr><td><strong>Índice</strong></td><td>Estructura que permite responder sin recorrer la colección</td><td>término → documentos que lo contienen</td></tr>
</table>

<h4>La consulta no es la necesidad</h4>
<p>Esta distinción parece filosófica y es la causa de la mitad de los problemas prácticos. La <strong>necesidad</strong> es lo que el usuario quiere resolver; la <strong>consulta</strong> es la expresión imperfecta que escribe. Entre ambas hay una brecha:</p>
<ul>
  <li>El usuario no conoce el vocabulario de la colección. Busca «se me corrompe el índice al escribir» y el documento dice «fallo de consistencia durante la compactación».</li>
  <li>El usuario escribe dos palabras cuando el documento relevante usa un sinónimo, una paráfrasis o un término más general.</li>
  <li>El usuario no sabe lo que no sabe: su necesidad real es más amplia que su consulta.</li>
</ul>
<p>De esa brecha nacen tres mecanismos que vertebran el curso: la <strong>normalización</strong> del texto (módulo 3) para que formas distintas de la misma palabra coincidan; la <strong>expansión de la consulta</strong> (módulo 10) para añadir términos relacionados; y el <strong>ranking</strong> (módulos 7 y 8) para que lo mejor aparezca arriba aunque la coincidencia sea parcial.</p>

<h4>RI frente a bases de datos: no son el mismo problema</h4>
<p>La comparación con un sistema gestor de bases de datos (SGBD) es el examen más rápido para saber si alguien entendió qué es la RI.</p>
<table>
  <tr><th></th><th>Base de datos relacional</th><th>Sistema de recuperación</th></tr>
  <tr><td>Datos</td><td>Estructurados, con esquema y tipos</td><td>Texto libre, sin esquema</td></tr>
  <tr><td>Consulta</td><td>Lenguaje formal (SQL), predicados exactos</td><td>Lenguaje natural o palabras clave, impreciso</td></tr>
  <tr><td>Coincidencia</td><td>Exacta: el registro cumple o no</td><td>Parcial y probabilística</td></tr>
  <tr><td>Resultado</td><td>Todos los que cumplen, en orden arbitrario</td><td>Los <em>k</em> mejores, ordenados por relevancia</td></tr>
  <tr><td>Error típico</td><td>Consulta mal formulada: cero resultados</td><td>Ranking mediocre: lo relevante está en la página 4</td></tr>
  <tr><td>Coste dominante</td><td>Optimización de planes de ejecución</td><td>Indexación, puntuación y evaluación</td></tr>
</table>
<p>Un ejemplo concreto. En SQL, <code>SELECT * FROM docs WHERE texto LIKE '%indice%'</code> devuelve todos los documentos que contienen la cadena, sin orden y sin entender sinónimos. Un SRI devuelve los mismos candidatos, pero <strong>ordenados</strong> por cuánto se parecen a la consulta, y puede encontrar un documento que dice «estructura término-documento» aunque no contenga la palabra «índice». La pregunta «¿cuál es el mejor documento?» no existe en SQL; es la pregunta central de la RI.</p>

<h4>Anatomía de un sistema de recuperación</h4>
<p>Todo SRI, desde un buscador web hasta el recuperador de un sistema RAG, tiene las mismas piezas. La línea divisoria importante es entre lo que ocurre <strong>antes</strong> de la consulta (fase offline) y lo que ocurre <strong>durante</strong> ella (fase online).</p>
<pre><code>FASE OFFLINE (se hace una vez, o al actualizar la colección)
  1. Adquisición        rastrear o recibir los documentos
  2. Extracción         obtener el texto limpio (PDF, HTML, OCR)
  3. Análisis           tokenizar, normalizar, eliminar stopwords, stemizar
  4. Indexación         construir el índice invertido: término -> documentos

FASE ONLINE (se hace en cada consulta, con latencia de milisegundos)
  5. Análisis de la consulta   las mismas reglas que en el documento
  6. Recuperación       localizar candidatos en el índice
  7. Puntuación         calcular una similitud para cada candidato
  8. Ranking            ordenar y devolver los k mejores
  9. Presentación       snippets, filtros, paginación

TRANSVERSAL
 10. Retroalimentación  usar clics o juicios para reformular
 11. Evaluación         medir si el sistema mejora o empeora</code></pre>
<p>Dos consecuencias que se preguntan mucho:</p>
<ul>
  <li><strong>La consulta se analiza con las mismas reglas que los documentos.</strong> Si al indexar se quitan acentos y se aplica stemming, la consulta también debe pasar por ese proceso; si no, los términos no coinciden. Esta simetría se llama <em>consistencia del análisis</em>.</li>
  <li><strong>La indexación es la fase cara.</strong> Se paga una vez sobre toda la colección; la consulta solo paga sobre las listas de posteo de sus términos. Esa asimetría es la razón de que el índice invertido domine la arquitectura.</li>
</ul>

<h4>Cuatro modelos, una misma infraestructura</h4>
<p>Un «modelo de RI» decide cómo se representa un documento y cómo se mide su relación con la consulta. Todos los modelos prácticos comparten el mismo índice invertido; lo que cambia es la función de puntuación.</p>
<table>
  <tr><th>Modelo</th><th>Representación</th><th>Cómo decide</th><th>Fortaleza / límite</th></tr>
  <tr><td><strong>Booleano</strong></td><td>Documento = conjunto de términos</td><td>Satisface o no una expresión lógica</td><td>Control exacto; no ordena ni gradúa</td></tr>
  <tr><td><strong>Espacio vectorial</strong></td><td>Vector de pesos tf-idf</td><td>Similitud del coseno</td><td>Ordena y es intuitivo; ignora el orden de las palabras</td></tr>
  <tr><td><strong>Probabilístico (BM25)</strong></td><td>Términos con tf y df</td><td>Probabilidad de relevancia, con saturación</td><td>Excelente rendimiento práctico; parámetros que ajustar</td></tr>
  <tr><td><strong>Lenguaje / neural</strong></td><td>Distribución de términos o embeddings</td><td>Verosimilitud o similitud semántica</td><td>Captura sinónimos y contexto; más coste y menos interpretabilidad</td></tr>
</table>
<p>El curso construye el modelo booleano (módulo 2), el vectorial (módulos 7 y 8) y la evaluación (módulo 9), que son la base que después se reutiliza en cualquier modelo moderno. BM25 aparece en el módulo 8 como la variante práctica que conviene saber calcular.</p>

<h4>La relevancia es un juicio, no una propiedad</h4>
<p>Un documento no «es» relevante en abstracto. Es relevante <strong>para una necesidad, en un contexto y en un momento</strong>. De ahí salen tres precisiones que hay que poder defender:</p>
<ul>
  <li><strong>Relevancia temática frente a relevancia del usuario.</strong> Un artículo sobre índices B-tree es temáticamente relevante para «índice», pero puede no servirle a quien busca cómo comprimir postings. La primera se juzga mirando el texto; la segunda, mirando la tarea.</li>
  <li><strong>Binaria frente a graduada.</strong> En un juicio binario el documento es relevante o no; en uno graduado se distinguen niveles (0 = no relevante, 1 = marginal, 2 = útil, 3 = perfecto). La evaluación con NDCG (módulo 9) necesita grados.</li>
  <li><strong>Subjetividad y variabilidad.</strong> Dos jueces pueden discrepar sobre el mismo documento. La evaluación seria mide esa concordancia (kappa) y no finge que el juicio es objetivo.</li>
</ul>
<div class="callout warn"><div class="ct">Error de examen</div><p>Decir «el sistema encontró el documento correcto, así que es relevante». La corrección factual no implica relevancia: una página puede ser cierta y no responder a la consulta. La relevancia se define respecto de la necesidad, no respecto de la verdad.</p></div>

<h4>Un recorrido completo con el corpus del curso</h4>
<p>Consulta: <strong>«índice invertido»</strong>. Recorramos el sistema con los ocho documentos de este curso.</p>
<p><strong>1. Análisis.</strong> Se tokeniza y normaliza: <code>índice</code> → <code>indice</code>, <code>invertido</code> se queda igual. Quedan dos términos de consulta.</p>
<p><strong>2. Recuperación.</strong> Se consultan las listas de posteo de esos términos en el índice:</p>
<table>
  <tr><th>Término</th><th>Documentos que lo contienen</th></tr>
  <tr><td><code>indice</code></td><td>d1, d3, d4, d5</td></tr>
  <tr><td><code>invertido</code></td><td>d3</td></tr>
</table>
<p><strong>3. Coincidencia.</strong> Si el modelo es booleano con AND, el resultado es la intersección: <strong>d3</strong>. Con OR, la unión: <strong>d1, d3, d4, d5</strong>. Observa que el AND es más preciso pero puede dejar fuera documentos útiles; el OR es más exhaustivo pero introduce ruido. Ese es el compromiso que la evaluación hace cuantificable.</p>
<p><strong>4. Ranking.</strong> Si el modelo es vectorial, no basta con pertenecer al conjunto: se calcula una similitud. d3 contiene ambos términos y además los repite, así que queda primero; d1, d4 y d5 contienen solo uno y quedan detrás. El orden es la diferencia entre «recuperar» y «recuperar bien».</p>
<p><strong>5. Evaluación.</strong> Se compara el ranking con un juicio de relevancia. Si los documentos relevantes para esta consulta son d3 y d5, el sistema que devuelve d3, d1, d4, d5 tiene una precisión distinta que el que devuelve d3, d5, d1, d4, aunque ambos recuperen los mismos documentos. La posición importa.</p>

<h4>Cómo se mide si el sistema sirve: dos ejes</h4>
<p>La calidad de un SRI se juzga en dos dimensiones que no se sustituyen entre sí:</p>
<ul>
  <li><strong>Eficacia</strong> (<em>effectiveness</em>): ¿los resultados son buenos? Se mide con precisión, exhaustividad, MAP, NDCG.</li>
  <li><strong>Eficiencia</strong> (<em>efficiency</em>): ¿a qué coste? Se mide con latencia, tamaño del índice, memoria y consultas por segundo.</li>
</ul>
<p>Las dos primeras métricas de eficacia son las más usadas y conviene tenerlas claras desde ahora:</p>
<pre><code>Precisión  = documentos relevantes recuperados / documentos recuperados
Exhaustividad = documentos relevantes recuperados / documentos relevantes totales</code></pre>
<p>Ejemplo: hay 20 documentos relevantes en la colección; el sistema devuelve 10, de los cuales 8 son relevantes. Precisión = 8/10 = 0,8; exhaustividad = 8/20 = 0,4. El sistema es preciso pero deja fuera el 60 % de lo relevante. Ninguna de las dos métricas sola describe el sistema: por eso el módulo 9 las combina (F1, curva precisión-exhaustividad, MAP, NDCG).</p>
<p>Y una advertencia que vale para todo el curso: <strong>mejorar la eficacia casi siempre cuesta eficiencia</strong>. Un ranking más elaborado requiere más cómputo por consulta. La ingeniería de un SRI es elegir dónde poner ese coste.</p>

<h4>Breve historia: de dónde vienen las ideas</h4>
<ul>
  <li><strong>Años 1950.</strong> Indexación coordinada con tarjetas perforadas y «uniterms» (Taube). Nace la idea de representar documentos por términos y combinarlos con operadores lógicos.</li>
  <li><strong>Años 1960.</strong> El sistema SMART de Salton introduce el espacio vectorial, tf-idf y la evaluación sistemática. Es el origen del vocabulario que usamos hoy.</li>
  <li><strong>Años 1970.</strong> El modelo probabilístico de Robertson y Sparck Jones formula la relevancia como una probabilidad y anticipa BM25.</li>
  <li><strong>1992.</strong> Empieza TREC, la infraestructura de colecciones y juicios que hizo comparable la investigación en RI.</li>
  <li><strong>1998.</strong> PageRank y los buscadores web a gran escala convierten el enlace y la autoridad en señales de ranking.</li>
  <li><strong>Años 2000.</strong> <em>Learning to rank</em>: el orden se aprende de datos de clics y juicios, en lugar de fijarse a mano.</li>
  <li><strong>Años 2010.</strong> RI neuronal: representaciones densas y modelos de lenguaje preentrenados capturan sinónimos y contexto.</li>
  <li><strong>Años 2020.</strong> Generación aumentada por recuperación (RAG): un modelo generativo usa documentos recuperados como contexto. El recuperador sigue siendo un SRI, y sus métricas siguen siendo las de este curso.</li>
</ul>

<h4>Dónde aparece hoy</h4>
<p>La RI no es solo el buscador de Google. Aparece en el buscador de una intranet, en la búsqueda de productos de una tienda, en bibliotecas digitales, en el descubrimiento de pruebas en un litigio (<em>e-discovery</em>), en la búsqueda de código, en la recomendación de contenido (como problema hermano) y en todo sistema RAG que conecte un modelo de lenguaje con una base documental. En todos ellos las preguntas son las mismas: cómo representar, cómo indexar, cómo puntuar y cómo saber si funciona.</p>

<h4>El mapa del curso</h4>
<p>Los once módulos siguen el recorrido de un documento por el sistema:</p>
<ol>
  <li><strong>Fundamentos</strong> (este módulo): el problema, las piezas y el vocabulario.</li>
  <li><strong>Recuperación booleana</strong>: el modelo exacto, las listas de posteo y su optimización.</li>
  <li><strong>Vocabulario y listas de posteo</strong>: tokenización, normalización, stemming, índices posicionales.</li>
  <li><strong>Diccionario y recuperación tolerante</strong>: comodines, errores de escritura, distancia de edición.</li>
  <li><strong>Construcción de índices</strong>: BSBI, SPIMI, indexación distribuida y dinámica.</li>
  <li><strong>Análisis y compresión de índices</strong>: tamaño, códigos, saltos y compromisos.</li>
  <li><strong>Pesos y espacio vectorial</strong>: tf-idf, coseno y ranking.</li>
  <li><strong>Cálculo del puntaje en un SRI</strong>: de la fórmula al sistema eficiente (TAAT, DAAT, WAND, BM25).</li>
  <li><strong>Evaluación</strong>: precisión, exhaustividad, MAP, NDCG, colecciones de prueba.</li>
  <li><strong>Retroalimentación y expansión</strong>: Rocchio, pseudo-relevancia, tesauros.</li>
  <li><strong>Proyecto</strong>: cómo elegir, acotar, implementar y defender un tema propio.</li>
</ol>
`,
  formulas: [
    { name: "Precisión", expr: "P = |Recuperados ∩ Relevantes| / |Recuperados|", note: "De lo que devolví, ¿cuánto servía? Castiga el ruido." },
    { name: "Exhaustividad", expr: "R = |Recuperados ∩ Relevantes| / |Relevantes|", note: "De todo lo que servía, ¿cuánto devolví? Castiga el silencio." },
    { name: "F1", expr: "F1 = 2 · P · R / (P + R)", note: "Media armónica: solo es alta si ambas lo son." }
  ],
  exercises: [
    {
      q: "Clasifica cada tarea como consulta a base de datos (BD) o recuperación de información (RI), y justifica en una línea: (a) obtener los pedidos de marzo con importe mayor que 500; (b) encontrar artículos que traten sobre evaluación de buscadores; (c) listar los clientes cuyo NIF es 12345678Z; (d) encontrar en una intranet el procedimiento para solicitar vacaciones; (e) recuperar los PDF que hablen de compresión de índices.",
      solution: "<p><strong>(a) BD.</strong> Predicado exacto sobre campos estructurados; el resultado es un conjunto completo y no se ordena por relevancia.</p><p><strong>(b) RI.</strong> La condición «traten sobre» no es un predicado exacto: exige inferir el tema y ordenar candidatos.</p><p><strong>(c) BD.</strong> Búsqueda por clave única; hay como máximo un resultado correcto.</p><p><strong>(d) RI.</strong> El usuario no conoce el título ni las palabras exactas del documento; necesita encontrar el más útil.</p><p><strong>(e) RI.</strong> «Hablenn de» es temático y gradual: hay documentos más y menos útiles. Aunque los PDF sean objetos, el problema es de contenido no estructurado.</p><p><em>Criterio:</em> si la respuesta correcta es un conjunto exacto definido por predicados, es BD; si hay que estimar relevancia y ordenar, es RI.</p>"
    },
    {
      q: "En una colección hay 40 documentos relevantes para una consulta. Un sistema devuelve 20 documentos, de los cuales 10 son relevantes. Calcula precisión, exhaustividad y F1. Interpreta el resultado: ¿qué falla, el ruido o el silencio?",
      solution: "<p>Recuperados = 20; relevantes recuperados = 10; relevantes totales = 40.</p><p>Precisión = 10/20 = <strong>0,50</strong>. La mitad de lo devuelto no servía: hay ruido.</p><p>Exhaustividad = 10/40 = <strong>0,25</strong>. Solo se recuperó una cuarta parte de lo relevante: hay silencio.</p><p>F1 = 2 · 0,50 · 0,25 / (0,50 + 0,25) = 0,25 / 0,75 = <strong>0,333</strong>.</p><p>Falla sobre todo la exhaustividad: el sistema deja fuera 30 documentos relevantes. Si el usuario necesita un estudio completo (un litigio, una revisión sistemática), este sistema no sirve aunque su precisión sea aceptable. Si solo quiere los tres primeros resultados, la precisión sería la métrica relevante. La métrica se elige según la tarea, no por costumbre.</p>"
    },
    {
      q: "Con el corpus del curso (d1…d8), para la consulta «recuperación tolerante»: (a) ¿qué documentos contienen ambos términos tras normalizar? (b) ¿qué devuelve un AND y qué devuelve un OR? (c) ¿cuál sería el orden razonable de un ranking vectorial y por qué?",
      solution: "<p><strong>(a)</strong> El término <code>recuperacion</code> aparece en d1, d3, d5, d7 y d8 («recuperación», «recuperaron» no cuenta si no se aplica stemming; con stemming ligero sí). El término <code>tolerante</code> aparece solo en d4. Por tanto, el único documento con ambos términos literales es <strong>d4</strong>.</p><p><strong>(b)</strong> AND devuelve <strong>d4</strong>. OR devuelve la unión: <strong>d1, d3, d4, d5, d7, d8</strong> (los que contienen al menos uno).</p><p><strong>(c)</strong> El ranking vectorial pondría primero <strong>d4</strong>, porque contiene los dos términos de la consulta y además repite «recuperación tolerante»; después los documentos que contienen solo <code>recuperacion</code>, ordenados por su peso tf-idf (los que más la mencionan y son más cortos quedan antes). d2 y d6 no contienen ninguno de los dos términos y no aparecerían.</p><p><em>Moraleja:</em> el AND es exacto pero frágil; el OR recupera más pero mezcla. El ranking resuelve el problema de ordenar el OR sin perder exhaustividad.</p>"
    },
    {
      q: "Diseña el pipeline de un sistema de RI para una biblioteca de 2 millones de PDF en español. Indica qué decisión tomarías en cada etapa y qué coste o riesgo tiene. No hace falta escribir código.",
      solution: "<p><strong>Adquisición:</strong> ingesta por lotes desde el repositorio, con identificador estable y detección de duplicados. Riesgo: documentos escaneados sin texto.</p><p><strong>Extracción:</strong> PDF a texto; OCR solo para los escaneados. Riesgo: el OCR introduce errores que luego afectan a la recuperación tolerante.</p><p><strong>Análisis:</strong> tokenización en español, minúsculas, eliminación de acentos, stopwords conservadoras (cuidado con «de» en frases hechas) y stemming Snowball para español. Riesgo: un stemming agresivo confunde términos distintos.</p><p><strong>Indexación:</strong> índice invertido posicional (para frases), construido por bloques con SPIMI y fusionado; comprimido con códigos de bytes variables. Riesgo: el índice posicional ocupa mucho más que el binario.</p><p><strong>Consulta:</strong> mismo analizador que en la indexación; soporte de frases y filtros por metadatos (año, autor).</p><p><strong>Ranking:</strong> BM25 con normalización de longitud; top-1000 y luego refinar. Riesgo: los documentos largos (tesis) dominan si no se normaliza.</p><p><strong>Presentación:</strong> snippet con los términos resaltados y enlace al PDF en la página correcta.</p><p><strong>Evaluación:</strong> colección de prueba con 50 consultas y juicios; medir MAP y NDCG; revisar latencia p99. Riesgo: sin juicios, cualquier cambio es una opinión.</p>"
    }
  ],
  lab: {
    title: "Laboratorio: del texto al primer índice",
    route: "laboratorio/fundamentos",
    python: "laboratorio/01_tokenizacion.py",
    note: "Tokeniza el corpus, normaliza y observa cómo se forman los términos y las listas de posteo antes de programar el motor booleano."
  },
  keyPoints: [
    "RI = material no estructurado + consulta imprecisa + ranking por relevancia.",
    "Un SRI devuelve candidatos ordenados, no una respuesta verdadera.",
    "La consulta es una expresión imperfecta de la necesidad de información.",
    "Diferencia clave con una BD: coincidencia parcial y orden por relevancia, no predicados exactos.",
    "Pipeline: adquisición → extracción → análisis → indexación (offline); consulta → recuperación → puntuación → ranking (online).",
    "La consulta se analiza con las mismas reglas que los documentos (consistencia del análisis).",
    "La indexación es la fase cara; la consulta paga solo por las listas de posteo de sus términos.",
    "Relevancia = juicio dependiente de la necesidad, el contexto y el momento; puede ser binaria o graduada.",
    "Eficacia (calidad del ranking) y eficiencia (latencia, tamaño, memoria) son ejes distintos.",
    "Precisión castiga el ruido; exhaustividad castiga el silencio."
  ],
  traps: [
    "Confundir RI con una consulta a base de datos: en RI no hay una respuesta exacta única.",
    "Creer que la consulta del usuario es su necesidad real; casi nunca lo es.",
    "Pensar que un documento es relevante por ser correcto o por contener la palabra buscada.",
    "Evaluar un sistema solo con precisión (ignorando el silencio) o solo con exhaustividad (ignorando el ruido).",
    "Confundir eficacia con eficiencia: un sistema rapidísimo puede devolver basura.",
    "Suponer que el modelo booleano ordena por relevancia; solo decide pertenencia.",
    "Confundir recuperación de información con extracción de información (IE): la primera devuelve documentos, la segunda extrae datos concretos.",
    "Creer que un índice más grande siempre recupera mejor: el tamaño es coste, no calidad."
  ],
  resources: [
    { type: "libro", title: "Introduction to Information Retrieval", author: "Manning, Raghavan & Schütze", note: "El texto base del curso, gratuito en línea. Capítulos 1 y 2 para este módulo.", url: "https://nlp.stanford.edu/IR-book/" },
    { type: "libro", title: "Modern Information Retrieval", author: "Baeza-Yates & Ribeiro-Neto", note: "Visión amplia, con capítulos sobre modelos y evaluación. Buen complemento al anterior.", url: "" },
    { type: "libro", title: "Information Retrieval in Practice", author: "Croft, Metzler & Strohman", note: "Enfoque de sistemas: explica cómo se construye un buscador real, no solo la teoría.", url: "" },
    { type: "paper", title: "The History of Information Retrieval Research", author: "Sanderson & Croft (2012)", note: "Panorama histórico breve y riguroso, útil para situar los nombres y las fechas.", url: "" },
    { type: "paper", title: "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks", author: "Lewis et al. (2020)", note: "El artículo que popularizó RAG. Muestra que el recuperador sigue siendo un SRI con métricas clásicas.", url: "" }
  ],
  quiz: [
    { q: "¿Qué distingue principalmente un sistema de recuperación de información de un sistema gestor de bases de datos?", options: ["Que el de RI usa más memoria", "Que el de RI trabaja con datos no estructurados, acepta coincidencia parcial y ordena por relevancia", "Que el de RI no puede usar índices", "Que el de RI solo funciona en la web"], answer: 1, explain: "La diferencia es el tipo de dato y el tipo de respuesta: la BD exige predicados exactos y devuelve un conjunto; la RI estima relevancia y devuelve un ranking. Los índices y la memoria no son el criterio." },
    { q: "Hay 40 documentos relevantes y el sistema devuelve 20, de los cuales 10 son relevantes. ¿Cuáles son precisión, exhaustividad y F1?", options: ["P = 0,50; R = 0,25; F1 = 0,33", "P = 0,25; R = 0,50; F1 = 0,33", "P = 0,50; R = 0,50; F1 = 0,50", "P = 0,20; R = 0,40; F1 = 0,27"], answer: 0, explain: "P = 10/20 = 0,50; R = 10/40 = 0,25; F1 = 2·0,5·0,25/(0,75) = 0,333. La opción B invierte las dos métricas y la C ignora los relevantes totales." },
    { q: "«La consulta es una expresión imperfecta de la necesidad de información» implica que:", options: ["El usuario siempre escribe mal", "Puede haber documentos relevantes que no contengan los términos literales de la consulta", "El sistema debe ignorar la consulta", "La búsqueda booleana es imposible"], answer: 1, explain: "La necesidad puede expresarse con sinónimos, paráfrasis o un vocabulario distinto. De ahí la normalización, la expansión y el ranking. No se trata de culpar al usuario ni de ignorar la consulta." },
    { q: "¿Cuál de estas tareas NO es un componente típico de un sistema de recuperación?", options: ["Tokenización y normalización", "Construcción de un índice invertido", "Ordenación de resultados por una función de puntuación", "Normalización de esquemas relacionales y claves foráneas"], answer: 3, explain: "La normalización de esquemas es propia de bases de datos relacionales. Las otras tres son etapas centrales de un SRI." },
    { q: "¿Qué modelo de recuperación decide pertenencia pero no produce un ranking por relevancia?", options: ["Espacio vectorial", "BM25", "Booleano", "Modelo de lenguaje"], answer: 2, explain: "El booleano devuelve el conjunto de documentos que satisfacen la expresión, sin graduar. Los otros tres calculan una puntuación y ordenan." },
    { q: "¿Qué mide la exhaustividad (recall)?", options: ["La proporción de documentos devueltos que son relevantes", "La proporción de documentos relevantes que fueron recuperados", "La velocidad de respuesta", "El tamaño del índice"], answer: 1, explain: "Recall = relevantes recuperados / relevantes totales. La opción A es precisión; C y D son métricas de eficiencia, no de eficacia." },
    { q: "Un sistema tiene latencia de 5 ms y devuelve resultados irrelevantes. ¿Qué se puede afirmar?", options: ["Que es eficaz pero no eficiente", "Que es eficiente pero no eficaz", "Que es ambas cosas", "Que no se puede saber"], answer: 1, explain: "La latencia mide eficiencia; la calidad del ranking, eficacia. Un sistema puede ser rapidísimo y responder mal: son ejes independientes." },
    { q: "¿Cuál es el orden correcto de las etapas en la fase offline?", options: ["Indexación → adquisición → análisis", "Adquisición → extracción → análisis → indexación", "Análisis → consulta → ranking → indexación", "Extracción → ranking → indexación → consulta"], answer: 1, explain: "Primero se obtienen los documentos, se extrae el texto, se analiza lingüísticamente y se indexa. La consulta y el ranking son fase online." },
    { q: "Para la consulta «índice invertido» sobre el corpus del curso, ¿qué devuelve un AND estricto?", options: ["d1, d3, d4 y d5", "Solo d3", "d3 y d5", "Todos los documentos"], answer: 1, explain: "Solo d3 contiene ambos términos. d1, d4 y d5 contienen «índice» pero no «invertido»; por eso aparecen con OR, no con AND." }
  ]
});