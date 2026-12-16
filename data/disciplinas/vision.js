/* ============================================================
   Disciplina — Visión computacional
   Alineada a la actividad obligatoria de elección "Visión
   Computacional" del PPCIC-UNAM (Tomo II, pp. 32-35).
   ============================================================ */
window.CURRICULUM = window.CURRICULUM || { meta: {}, disciplines: [] };
window.CURRICULUM.disciplines.push({
  id: "vision",
  name: "Visión computacional",
  short: "Visión",
  icon: "👁️",
  color: "#e06c9f",
  blurb: "De los píxeles a la escena: formación de imágenes, características, correspondencia, segmentación, geometría de varias vistas, movimiento y clasificación. Todo con álgebra lineal y geometría proyectiva.",
  why: "Es una de las obligatorias de elección y la puerta del campo de Señales, Imágenes y Ambientes Virtuales. El examen pide derivar la proyección pinhole, calcular la respuesta de Harris, aplicar RANSAC, explicar la restricción epipolar o justificar la ecuación de flujo óptico. Son problemas de aplicar álgebra y geometría, no de describir algoritmos de memoria.",
  guide: "Empieza por cómo se forma una imagen: casi todas las fórmulas del área salen de triángulos semejantes y de la matriz de cámara. Después features y correspondencia, luego geometría de varias vistas, y al final movimiento y clasificación.",
  route: [
    { title: "Formación de imágenes", detail: "Modelo pinhole, lentes, sensores, muestreo y color. La base geométrica de todo." },
    { title: "Características y descriptores", detail: "Bordes, Hough, Harris, SIFT y cómo describir lo detectado." },
    { title: "Registro", detail: "Correspondencia, RANSAC, transformaciones y aplicaciones como estéreo y mosaicos." },
    { title: "Segmentación", detail: "Umbral, Otsu, regiones, watershed, cortes de grafo y contornos activos." },
    { title: "Vistas múltiples", detail: "Homogéneas, intrínsecos y extrínsecos, geometría epipolar, calibración y 3D." },
    { title: "Movimiento y clasificación", detail: "Flujo óptico, Kalman, partículas, PCA y clasificadores." }
  ],
  modules: [
    {
      id: "vis-m1",
      title: "Formación de imágenes: pinhole, sensores, muestreo y color",
      level: "base",
      hours: 5,
      objectives: [
        "Derivar la proyección de una escena 3D a una imagen con el modelo pinhole.",
        "Explicar el papel de la lente, la distancia focal y las aberraciones.",
        "Calcular el tamaño de una imagen digitalizada y aplicar el criterio de muestreo.",
        "Distinguir espacios de color y saber cuándo conviene cada uno."
      ],
      lesson: `
<h4>Qué es la visión computacional</h4>
<p>La visión computacional busca recuperar propiedades del mundo tridimensional a partir de imágenes. Es un problema inverso y mal planteado: muchas escenas distintas pueden producir la misma imagen, porque en la proyección se pierde la profundidad. Toda la disciplina consiste en añadir restricciones —suposiciones sobre la escena, varias vistas, movimiento— para reducir esa ambigüedad.</p>
<p>La teoría de <strong>Marr</strong> propone tres niveles de descripción: computacional (qué problema se resuelve y por qué), algorítmico (cómo se representa y se procesa) e implementación (cómo se ejecuta físicamente). Distinguir estos niveles evita confundir «qué información quiero» con «qué filtro aplico».</p>

<h4>El modelo pinhole</h4>
<p>El modelo más simple de cámara es una caja con un agujero diminuto. Un punto de la escena con coordenadas <code>(X, Y, Z)</code> proyecta en el plano imagen según triángulos semejantes:</p>
<pre><code>x = f · X / Z
y = f · Y / Z</code></pre>
<div class="callout"><div class="ct">De dónde sale</div><p>El rayo que va del punto al centro de proyección corta el plano imagen. Los triángulos formados por el punto y su proyección son semejantes: la razón entre la altura en la imagen <code>x</code> y la distancia focal <code>f</code> es igual a la razón entre la coordenada <code>X</code> y la profundidad <code>Z</code>. De ahí <code>x/f = X/Z</code>. La división por <code>Z</code> es la que introduce la pérdida de profundidad: un objeto grande y lejano proyecta igual que uno pequeño y cercano.</p></div>
<p>Propiedades que se deducen directamente:</p>
<ul>
  <li>Las rectas del mundo se proyectan como rectas (la proyección es lineal en coordenadas homogéneas).</li>
  <li>El tamaño en la imagen es inversamente proporcional a la profundidad: <code>tamaño_imagen = f · tamaño_real / Z</code>.</li>
  <li>El campo de visión depende de <code>f</code> y del tamaño del sensor: <code>FOV = 2·arctan(d / (2f))</code>.</li>
</ul>
<p>Ejemplo. Un objeto de 2 m de alto a 10 m de distancia con <code>f = 50 mm</code>: su altura en el sensor es <code>0,05 × 2 / 10 = 0,01 m = 10 mm</code>. Si el sensor tiene 24 mm de alto y 3000 píxeles, el objeto ocupa <code>10/24 × 3000 ≈ 1250</code> píxeles.</p>

<h4>Lentes y aberraciones</h4>
<p>Un agujero muy pequeño deja pasar poca luz y produce difracción; por eso se usa una lente, que concentra la luz y enfoca. La lente introduce sus propios problemas:</p>
<ul>
  <li><strong>Aberraciones geométricas</strong>: esférica y coma, que deforman la imagen fuera del centro.</li>
  <li><strong>Astigmatismo</strong>: distinta focalización en direcciones distintas.</li>
  <li><strong>Distorsión radial</strong>: las rectas se curvan (efecto barril o cojín); se modela con <code>x' = x(1 + k1 r² + k2 r⁴)</code>.</li>
  <li><strong>Aberración cromática</strong>: cada longitud de onda enfoca a distinta distancia.</li>
  <li><strong>Profundidad de campo</strong>: solo un rango de profundidades queda nítido; depende de apertura, focal y distancia.</li>
</ul>

<h4>Sensores, muestreo y cuantificación</h4>
<p>Un sensor CCD o CMOS convierte luz en carga eléctrica; un <em>range finder</em> mide distancias directamente. La imagen analógica se <strong>muestrea</strong> en una rejilla y se <strong>cuantifica</strong> en niveles. El criterio de muestreo es el de Nyquist: para representar un detalle de periodo <code>T</code> hacen falta muestras separadas como máximo <code>T/2</code>. Si se muestrea menos, aparece <em>aliasing</em>: detalles finos se convierten en patrones falsos de baja frecuencia.</p>
<p>El tamaño de una imagen es directo:</p>
<pre><code>bytes = ancho × alto × bits_por_píxel / 8</code></pre>
<p>Ejemplo. 1920 × 1080 en color de 24 bits: <code>1920 × 1080 × 3 = 6 220 800 bytes ≈ 6,2 MB</code> sin comprimir. Una imagen de 8 bits por píxel ocupa la tercera parte.</p>

<h4>Representación del color</h4>
<table>
  <tr><th>Espacio</th><th>Componentes</th><th>Uso típico</th></tr>
  <tr><td>RGB</td><td>Rojo, verde, azul</td><td>Captura y visualización</td></tr>
  <tr><td>HSV / HSL</td><td>Tono, saturación, valor</td><td>Segmentación por color, más intuitivo</td></tr>
  <tr><td>YCbCr</td><td>Luminancia + dos crominancias</td><td>Compresión (JPEG), separar brillo de color</td></tr>
  <tr><td>Lab</td><td>Luminancia + ejes a, b</td><td>Distancias de color más perceptuales</td></tr>
</table>
<p>La <strong>luminancia</strong> es la componente que más información estructural aporta; por eso muchos algoritmos trabajan en escala de grises. La corrección <strong>gamma</strong> modela la respuesta no lineal de pantallas y sensores: <code>V_salida = V_entrada^γ</code>. Comparar colores en RGB sin corregir gamma puede dar resultados engañosos.</p>

<h4>Qué se evalúa</h4>
<ul>
  <li>Derivar la proyección pinhole y calcular el tamaño de un objeto en la imagen.</li>
  <li>Calcular el campo de visión o la altura en el sensor con datos numéricos.</li>
  <li>Explicar aliasing y el criterio de muestreo.</li>
  <li>Elegir un espacio de color para una tarea y justificarlo.</li>
</ul>
      `,
      keyPoints: [
        "Proyección pinhole: x = fX/Z, y = fY/Z; la división por Z pierde la profundidad.",
        "El tamaño en la imagen es f × tamaño real / Z.",
        "Muestreo por debajo del criterio de Nyquist produce aliasing.",
        "Bytes = ancho × alto × bits por píxel / 8.",
        "HSV facilita segmentación por color; YCbCr separa luminancia de crominancia."
      ],
      traps: [
        "Confundir distancia focal con distancia al objeto: la primera es del sistema óptico.",
        "Olvidar que la proyección no es invertible sin información adicional.",
        "Comparar colores en RGB sin considerar gamma o el espacio de color."
      ],
      resources: [
        { type: "libro", title: "Computer Vision", author: "Shapiro y Stockman", note: "Texto base del curso oficial: formación de imágenes, sensores y color.", url: "" },
        { type: "libro", title: "Computer Vision: Algorithms and Applications", author: "Richard Szeliski", note: "Gratuito en línea. Capítulos 2 y 3 sobre formación de imágenes y procesamiento.", url: "https://szeliski.org/Book/" },
        { type: "libro", title: "Digital Image Processing", author: "González y Woods", note: "Referencia de muestreo, cuantificación, color y filtrado clásico.", url: "" },
        { type: "video", title: "First Principles of Computer Vision", author: "Shree Nayar, Columbia", note: "Serie de clases con demostraciones físicas de óptica, sensores y color.", url: "https://fpcv.cs.columbia.edu/" }
      ],
      quiz: [
        { q: "Un objeto de 1 m de alto está a 5 m con una cámara de f = 50 mm. ¿Qué altura tiene en el sensor?", options: ["1 mm", "5 mm", "10 mm", "50 mm"], answer: 2, explain: "altura = f·tamaño/Z = 0,05 × 1 / 5 = 0,01 m = 10 mm." },
        { q: "¿Qué se pierde en la proyección pinhole?", options: ["El color", "La profundidad de cada punto", "La forma de las rectas", "El brillo"], answer: 1, explain: "Todos los puntos a lo largo de un rayo proyectan en el mismo píxel; la profundidad no es recuperable de una sola imagen." },
        { q: "Una imagen de 1000 × 1000 píxeles con 8 bits por píxel ocupa:", options: ["1 MB", "8 MB", "125 KB", "1 KB"], answer: 0, explain: "1000 × 1000 × 1 byte = 10^6 bytes ≈ 1 MB." },
        { q: "¿Qué espacio de color separa la luminancia de la crominancia?", options: ["RGB", "HSV", "YCbCr", "Binario"], answer: 2, explain: "YCbCr separa Y (brillo) de Cb y Cr (color), lo que facilita la compresión." },
        { q: "El aliasing aparece cuando:", options: ["Hay mucho ruido", "Se muestrea por debajo del criterio de Nyquist", "La lente tiene distorsión", "La imagen es en color"], answer: 1, explain: "Al no muestrear lo bastante fino, las frecuencias altas se confunden con frecuencias bajas falsas." }
      ]
    },
    {
      id: "vis-m2",
      title: "Características y descriptores: bordes, Harris, SIFT",
      level: "intermedio",
      hours: 6,
      objectives: [
        "Calcular el gradiente de una imagen y aplicar Sobel y Canny.",
        "Explicar la respuesta de Harris y su relación con los autovalores.",
        "Describir el espacio-escala y por qué SIFT es invariante a escala y rotación.",
        "Elegir un descriptor según la invarianza que exige el problema."
      ],
      lesson: `
<h4>Qué es una característica</h4>
<p>Una característica es un punto o región de la imagen que se puede localizar de forma repetible en distintas vistas o condiciones. Interesan porque reducen millones de píxeles a cientos de elementos comparables. Una buena característica debe ser <strong>repetible</strong> (aparece en las dos imágenes), <strong>distintiva</strong> (no se confunde con otras) y, si es posible, <strong>invariante</strong> a cambios de escala, rotación, iluminación o punto de vista.</p>

<h4>Bordes: el gradiente</h4>
<p>Un borde es una discontinuidad de intensidad. Se detecta con el gradiente, que apunta en la dirección de máximo cambio:</p>
<pre><code>∇I = (Ix, Iy)
|∇I| = √(Ix² + Iy²)
θ = atan2(Iy, Ix)</code></pre>
<p>Los operadores de Sobel aproximan las derivadas con convolución:</p>
<pre><code>Gx = [[-1, 0, 1], [-2, 0, 2], [-1, 0, 1]]
Gy = [[-1, -2, -1], [0, 0, 0], [1, 2, 1]]</code></pre>
<p>El suavizado implícito reduce el ruido, pero también difumina bordes finos. El operador <strong>Laplaciano de Gaussiana</strong> (LoG) busca cruces por cero tras suavizar, y la <strong>diferencia de gaussianas</strong> (DoG) es su aproximación eficiente.</p>
<h4>Canny: los cinco pasos</h4>
<ol>
  <li>Suavizar con una gaussiana para reducir ruido.</li>
  <li>Calcular el gradiente (magnitud y dirección).</li>
  <li>Suprimir no-máximos: conservar solo los píxeles que son máximo local en la dirección del gradiente, para adelgazar el borde.</li>
  <li>Aplicar doble umbral: umbral alto para bordes seguros, bajo para candidatos.</li>
  <li>Histéresis: un candidato sobrevive solo si está conectado a un borde seguro.</li>
</ol>
<p>La histéresis es la clave: elimina bordes espurios sin romper los reales.</p>

<h4>Transformada de Hough</h4>
<p>Hough convierte la detección en una votación. Una recta se parametriza como <code>ρ = x·cosθ + y·sinθ</code>; cada píxel de borde vota por todas las rectas que pasan por él y los máximos del acumulador son las rectas presentes. Para círculos se vota por el centro <code>(a, b)</code> y el radio <code>r</code>: <code>(x−a)² + (y−b)² = r²</code>. La ventaja es la robustez frente a oclusiones y ruido; el coste, la memoria del acumulador.</p>

<h4>Esquinas de Harris</h4>
<p>Una esquina es un punto donde la intensidad cambia en dos direcciones. Harris analiza la matriz de momentos del gradiente en una ventana:</p>
<pre><code>M = Σ_w [ Ix²   IxIy ]
        [ IxIy  Iy²  ]

R = det(M) − k·(trace(M))²</code></pre>
<p>Los autovalores de <code>M</code> indican el tipo de región: ambos pequeños, zona plana; uno grande y otro pequeño, borde; ambos grandes, esquina. La respuesta <code>R</code> es una forma barata de medir eso sin calcular autovalores. Con valores típicos <code>k ≈ 0,04–0,06</code>.</p>
<div class="callout"><div class="ct">De dónde sale</div><p>Si la ventana se desplaza <code>(u, v)</code>, el cambio de intensidad es aproximadamente <code>E(u,v) ≈ [u v] M [u v]^T</code>. Los autovalores de <code>M</code> son las curvaturas de esa función en las direcciones principales: miden cuánto cambia la imagen al moverse. Harris no calcula los autovalores porque <code>det</code> y <code>trace</code> dan la misma información con menos operaciones.</p></div>

<h4>Espacio-escala y SIFT</h4>
<p>Una característica detectada a una escala no se repite a otra. El <strong>espacio-escala</strong> representa la imagen suavizada con gaussianas de distinta desviación <code>σ</code>; las pirámides permiten recorrerlo eficientemente. SIFT sigue cuatro etapas:</p>
<ol>
  <li>Construir el espacio-escala con diferencias de gaussianas.</li>
  <li>Detectar extremos locales en espacio y escala (máximos o mínimos entre vecinos).</li>
  <li>Asignar orientación dominante a partir del histograma de gradientes de la región, lo que da invarianza a rotación.</li>
  <li>Construir un descriptor de 128 dimensiones: una rejilla de 4×4 celdas con histogramas de 8 orientaciones, normalizada para reducir el efecto de la iluminación.</li>
</ol>
<p>SIFT es invariante a escala y rotación, y parcialmente robusto a cambios de iluminación y a pequeñas deformaciones. Alternativas más rápidas son SURF, ORB y BRIEF; los descriptores aprendidos con redes neuronales superan a los clásicos en matching, pero los clásicos siguen siendo el contenido evaluable.</p>

<h4>Otros descriptores</h4>
<table>
  <tr><th>Descriptor</th><th>Qué captura</th><th>Invariante a</th></tr>
  <tr><td>Histograma de color</td><td>Distribución de color</td><td>Traslación, rotación (parcial)</td></tr>
  <tr><td>Momentos</td><td>Forma estadística de la región</td><td>Traslación; los centrales, a escala</td></tr>
  <tr><td>Shape context</td><td>Distribución de puntos del contorno</td><td>Traslación, escala, rotación</td></tr>
  <tr><td>Filtros direccionables</td><td>Respuesta orientada</td><td>Rotación si se combinan</td></tr>
  <tr><td>Wavelets / Fourier</td><td>Textura en frecuencia</td><td>Traslación; rotación con descriptores adecuados</td></tr>
</table>
<p>Regla práctica: el descriptor debe ser tan invariante como exija el problema, pero no más; ganar invarianza suele costar capacidad discriminativa.</p>

<h4>Qué se evalúa</h4>
<ul>
  <li>Calcular magnitud y dirección del gradiente en un píxel con sus vecinos.</li>
  <li>Explicar los pasos de Canny y para qué sirve cada uno.</li>
  <li>Interpretar los autovalores de la matriz de Harris.</li>
  <li>Justificar por qué SIFT es invariante a escala y rotación.</li>
</ul>
      `,
      keyPoints: [
        "El gradiente da magnitud y dirección; Sobel lo aproxima con convolución.",
        "Canny: suavizar, gradiente, supresión de no-máximos, doble umbral e histéresis.",
        "Harris: autovalores de la matriz de momentos; R = det − k·trace².",
        "SIFT detecta extremos en espacio-escala y asigna orientación dominante.",
        "Más invarianza suele implicar menos capacidad discriminativa."
      ],
      traps: [
        "Confundir supresión de no-máximos con umbralización: son pasos distintos de Canny.",
        "Creer que Harris es invariante a escala: no lo es sin adaptar el tamaño de ventana.",
        "Usar Hough sin pensar en el coste de memoria del acumulador."
      ],
      resources: [
        { type: "libro", title: "Computer Vision", author: "Shapiro y Stockman", note: "Detección de bordes, Hough, esquinas y descriptores.", url: "" },
        { type: "libro", title: "Computer Vision: Algorithms and Applications", author: "Szeliski", note: "Capítulo 4: features, SIFT y matching.", url: "https://szeliski.org/Book/" },
        { type: "libro", title: "Computer Vision: A Modern Approach", author: "Forsyth y Ponce", note: "Tratamiento formal de filtros, gradientes y descriptores.", url: "" },
        { type: "video", title: "Features and Matching (clases)", author: "Shree Nayar / CS231n", note: "Bordes, Harris y SIFT explicados con demostraciones visuales.", url: "https://fpcv.cs.columbia.edu/" }
      ],
      quiz: [
        { q: "¿Qué mide la magnitud del gradiente en un píxel?", options: ["La intensidad media", "La fuerza del cambio de intensidad", "La dirección del borde", "El color"], answer: 1, explain: "Es la norma del vector de derivadas; la dirección indica hacia dónde cambia más rápido." },
        { q: "En Harris, una esquina corresponde a:", options: ["Ambos autovalores pequeños", "Un autovalor grande y otro pequeño", "Ambos autovalores grandes", "Autovalores negativos"], answer: 2, explain: "Si la intensidad cambia en dos direcciones, ambas curvaturas son grandes." },
        { q: "¿Para qué sirve la histéresis en Canny?", options: ["Para suavizar", "Para conectar candidatos a bordes seguros y conservar bordes reales", "Para calcular el gradiente", "Para comprimir"], answer: 1, explain: "Solo sobreviven los candidatos conectados a un borde fuerte, lo que elimina ruido sin romper bordes." },
        { q: "La invarianza a rotación de SIFT proviene de:", options: ["Normalizar el tamaño de la imagen", "Asignar una orientación dominante a cada punto clave", "Usar color", "Aplicar Hough"], answer: 1, explain: "El descriptor se calcula respecto de la orientación dominante del gradiente." },
        { q: "¿Qué descriptor captura la distribución de color de una región?", options: ["Shape context", "Histograma de color", "SIFT", "Momento central"], answer: 1, explain: "El histograma resume la distribución de intensidades o colores y es robusto a traslación." }
      ]
    },
    {
      id: "vis-m3",
      title: "Registro: correspondencia, RANSAC y estéreo",
      level: "avanzado",
      hours: 5,
      objectives: [
        "Comparar métricas de similitud entre descriptores y explicar el intercambio de correspondencias.",
        "Aplicar RANSAC y calcular el número de iteraciones necesario.",
        "Derivar la relación entre disparidad, focal, base y profundidad en estéreo.",
        "Explicar qué aporta una transformación no rígida como thin plate spline."
      ],
      lesson: `
<h4>El problema del registro</h4>
<p>Registrar dos imágenes es encontrar la transformación que las alinea. El proceso tiene dos partes: <strong>correspondencia</strong> (qué punto de una imagen corresponde a cuál de la otra) y <strong>estimación</strong> (qué transformación explica esas correspondencias). Ambas están acopladas: las correspondencias malas arruinan la transformación y una transformación mala descarta correspondencias buenas.</p>

<h4>Métricas de similitud</h4>
<p>Para comparar descriptores se usan distancias:</p>
<ul>
  <li><strong>SSD / SAD</strong>: suma de diferencias al cuadrado o absolutas. Simple, sensible a cambios de brillo.</li>
  <li><strong>Correlación normalizada (NCC)</strong>: invariante a cambios lineales de iluminación.</li>
  <li><strong>Distancia euclídea entre descriptores</strong>: para SIFT y similares.</li>
  <li><strong>Ratio test</strong>: se acepta una correspondencia si la distancia al mejor candidato es bastante menor que al segundo; elimina ambigüedades.</li>
</ul>
<p>Para buscar el vecino más cercano de forma eficiente se usan estructuras como el <strong>árbol k-d</strong>, que particiona el espacio y evita comparar contra todos los descriptores. En dimensión alta su eficiencia se degrada, porque casi todos los puntos quedan a distancia similar.</p>

<h4>RANSAC</h4>
<p>RANSAC estima un modelo robusto iterando: elige al azar el mínimo de correspondencias necesario para ajustarlo, cuenta cuántas lo apoyan (inliers) y conserva el mejor. Su número de iteraciones para lograr una muestra limpia con probabilidad <code>p</code> es:</p>
<pre><code>N = log(1 − p) / log(1 − w^s)</code></pre>
<p>donde <code>w</code> es la proporción de inliers y <code>s</code> el tamaño mínimo de muestra.</p>
<div class="callout"><div class="ct">De dónde sale</div><p>La probabilidad de elegir <code>s</code> puntos y que todos sean inliers es <code>w^s</code>. La de que al menos uno sea un valor atípico es <code>1 − w^s</code>. Tras <code>N</code> intentos independientes, la probabilidad de fallar siempre es <code>(1 − w^s)^N</code>; igualando a <code>1 − p</code> y despejando se obtiene la fórmula.</p></div>
<p>Ejemplo. Con <code>w = 0,5</code>, <code>s = 4</code> (homografía) y <code>p = 0,99</code>: <code>N = log(0,01)/log(1 − 0,0625) ≈ 72</code> iteraciones. Si la proporción de inliers sube a 0,8, <code>N</code> baja a <code>log(0,01)/log(1 − 0,4096) ≈ 9</code>: la calidad de las correspondencias domina el coste.</p>
<p>Alternativas: <strong>LMedS</strong> minimiza la mediana del error al cuadrado, útil cuando el ruido no es gaussiano; GTM y SoftAssign imponen coherencia geométrica entre correspondencias; <strong>thin plate spline</strong> ajusta una deformación suave no rígida, útil para registrar imágenes de tejidos o documentos curvados.</p>

<h4>Modelos de transformación</h4>
<table>
  <tr><th>Modelo</th><th>Parámetros</th><th>Preserva</th></tr>
  <tr><td>Traslación</td><td>2</td><td>Orientación y forma</td></tr>
  <tr><td>Rígida (euclídea)</td><td>3</td><td>Distancias y ángulos</td></tr>
  <tr><td>Similitud</td><td>4</td><td>Ángulos y razones de distancia</td></tr>
  <tr><td>Afín</td><td>6</td><td>Paralelismo y razones de áreas</td></tr>
  <tr><td>Homografía</td><td>8</td><td>Rectas (útil para planos y rotaciones de cámara)</td></tr>
</table>
<p>Elegir el modelo más simple que explique los datos es la regla: un modelo con más grados de libertad se ajusta mejor al ruido y generaliza peor.</p>

<h4>Estereoscopía</h4>
<p>Con dos cámaras separadas una base <code>B</code>, un punto aparece desplazado horizontalmente. La <strong>disparidad</strong> <code>d = x_izq − x_der</code> es inversamente proporcional a la profundidad:</p>
<pre><code>Z = f · B / d</code></pre>
<div class="callout"><div class="ct">De dónde sale</div><p>En la cámara izquierda <code>x_izq = f X / Z</code>; en la derecha, cuyo centro está desplazado <code>B</code>, <code>x_der = f (X − B) / Z</code>. Restando: <code>d = f B / Z</code>. Despejando <code>Z</code> se obtiene la fórmula. La profundidad se recupera de la diferencia de posiciones, no de las posiciones absolutas.</p></div>
<p>Ejemplo. <code>f = 1000 px</code>, <code>B = 0,2 m</code>, <code>d = 50 px</code>: <code>Z = 1000 × 0,2 / 50 = 4 m</code>. La sensibilidad crece con la profundidad: derivando, <code>ΔZ = Z² Δd / (f B)</code>. Con <code>Δd = 0,5 px</code>, en <code>Z = 4 m</code> el error es 4 cm, pero en <code>Z = 20 m</code> sería 1 m. Por eso el estéreo es preciso de cerca y pobre de lejos.</p>
<p>La correspondencia estéreo se restringe a la misma fila si las imágenes están <strong>rectificadas</strong>: la geometría epipolar se convierte en líneas horizontales y la búsqueda pasa de 2D a 1D.</p>

<h4>Aplicaciones</h4>
<ul>
  <li><strong>Mosaicos</strong>: registrar imágenes consecutivas con homografías y componer un panorama; requiere corregir deriva acumulada.</li>
  <li><strong>Reconocimiento de objetos</strong>: emparejar descriptores contra una base y votar por el objeto.</li>
  <li><strong>Estéreo</strong>: mapa de disparidad y nube de puntos 3D.</li>
</ul>

<h4>Qué se evalúa</h4>
<ul>
  <li>Calcular el número de iteraciones de RANSAC con datos dados.</li>
  <li>Derivar <code>Z = fB/d</code> y calcular el error de profundidad.</li>
  <li>Elegir el modelo de transformación adecuado a un caso.</li>
  <li>Explicar por qué el ratio test mejora las correspondencias.</li>
</ul>
      `,
      keyPoints: [
        "Registrar = corresponder + estimar; los errores se propagan en ambos sentidos.",
        "RANSAC: N = log(1−p)/log(1−w^s); con más inliers, menos iteraciones.",
        "Z = fB/d; el error de profundidad crece con Z².",
        "La rectificación reduce la búsqueda estéreo a una dimensión.",
        "Thin plate spline modela deformaciones no rígidas suaves."
      ],
      traps: [
        "Usar un modelo con más grados de libertad del necesario: se ajusta al ruido.",
        "Olvidar que la disparidad debe ser positiva y que el orden de las imágenes importa.",
        "Confundir NCC con SSD: la primera es invariante a cambios lineales de iluminación."
      ],
      resources: [
        { type: "libro", title: "Computer Vision", author: "Shapiro y Stockman", note: "Correspondencia, registro y estéreo con ejemplos.", url: "" },
        { type: "libro", title: "Computer Vision: Algorithms and Applications", author: "Szeliski", note: "Capítulos 8 y 11: matching, RANSAC y estéreo.", url: "https://szeliski.org/Book/" },
        { type: "libro", title: "Multiple View Geometry in Computer Vision", author: "Hartley y Zisserman", note: "Referencia formal de estimación robusta y geometría.", url: "" },
        { type: "video", title: "Matching and Stereo (clases)", author: "Shree Nayar / CS231n", note: "RANSAC y estéreo explicados con ejemplos visuales.", url: "https://fpcv.cs.columbia.edu/" }
      ],
      quiz: [
        { q: "Con w = 0,5, s = 4 y p = 0,99, ¿cuántas iteraciones necesita RANSAC aproximadamente?", options: ["10", "36", "72", "500"], answer: 2, explain: "N = log(0,01)/log(1 − 0,5^4) ≈ 4,605/0,0645 ≈ 72." },
        { q: "La fórmula de profundidad estéreo Z = fB/d indica que al aumentar la disparidad:", options: ["La profundidad aumenta", "La profundidad disminuye", "No cambia", "La focal cambia"], answer: 1, explain: "d es inversamente proporcional a Z: más disparidad significa objeto más cercano." },
        { q: "¿Qué transformación preserva el paralelismo pero no los ángulos?", options: ["Rígida", "Similitud", "Afín", "Proyectiva"], answer: 2, explain: "La afín conserva paralelismo y razones de áreas, pero no ángulos ni distancias." },
        { q: "El ratio test de Lowe sirve para:", options: ["Acelerar la búsqueda", "Descartar correspondencias ambiguas comparando el mejor y el segundo candidato", "Estimar la homografía", "Calcular la disparidad"], answer: 1, explain: "Si el mejor candidato no es claramente mejor que el segundo, la correspondencia es dudosa." },
        { q: "El error de profundidad en estéreo crece con:", options: ["El cuadrado de la profundidad", "La raíz de la profundidad", "La focal", "La base"], answer: 0, explain: "ΔZ = Z²Δd/(fB): el error crece cuadráticamente con la distancia." }
      ]
    },
    {
      id: "vis-m4",
      title: "Segmentación: umbral, regiones, watershed y contornos",
      level: "intermedio",
      hours: 5,
      objectives: [
        "Aplicar umbralización global y explicar el método de Otsu.",
        "Describir crecimiento de regiones y watershed, y sus problemas.",
        "Formular la segmentación como minimización de energía con cortes de grafo.",
        "Explicar la energía de un contorno activo y qué controla cada término."
      ],
      lesson: `
<h4>Qué es segmentar</h4>
<p>Segmentar es dividir la imagen en regiones con significado. Es un problema mal planteado: «región» no está definido sin un criterio, y distintos criterios dan particiones distintas de la misma imagen. Los métodos se agrupan en cuatro familias: umbralización, crecimiento de regiones, métodos de frontera (watershed, cortes) y modelos deformables.</p>

<h4>Umbralización</h4>
<p>El umbral global elige un valor <code>T</code> y clasifica cada píxel como objeto o fondo. Funciona cuando el histograma es bimodal y la iluminación es uniforme. Con iluminación no uniforme se usa umbral adaptativo, calculado por bloques o píxel a píxel. La <strong>umbralización de Otsu</strong> elige <code>T</code> maximizando la varianza entre las dos clases:</p>
<pre><code>σ²_b(T) = ω0(T)·ω1(T)·[μ0(T) − μ1(T)]²</code></pre>
<div class="callout"><div class="ct">De dónde sale</div><p>La varianza total de la imagen se descompone en varianza dentro de las clases más varianza entre ellas. Al fijar el umbral, la varianza dentro de las clases es lo que queda sin explicar; maximizar la varianza entre clases equivale a minimizar la de dentro. Los pesos <code>ω</code> son las proporciones de píxeles de cada lado y las medias <code>μ</code>, las medias de intensidad. Se prueba cada umbral posible de forma eficiente con sumas acumuladas.</p></div>
<p>Otsu es automático y sin parámetros, pero supone dos clases y separación razonable; con tres clases o histogramas unimodales falla.</p>

<h4>Crecimiento de regiones</h4>
<p>Se parte de semillas y se añaden píxeles vecinos que cumplen un criterio de similitud (diferencia de intensidad, color o textura). Ventaja: respeta regiones conexas. Problemas: depende de las semillas, el orden de crecimiento influye y puede «filtrarse» por fronteras débiles. La variante <em>split and merge</em> divide la imagen en bloques homogéneos y los fusiona después.</p>

<h4>Watershed</h4>
<p>Se interpreta la imagen de gradiente como un relieve: las cuencas son regiones y las crestas son fronteras. Se inunda el relieve desde marcadores y se construyen diques donde se encuentran aguas de distintas cuencas. Sin marcadores produce sobre-segmentación (una región por mínimo local); con marcadores bien elegidos es muy útil. La clave práctica es obtener buenos marcadores, por ejemplo con transformada de distancia y umbralización.</p>

<h4>Cortes de grafo</h4>
<p>Se construye un grafo con un nodo por píxel y aristas que pesan la similitud entre vecinos, más dos nodos especiales (fuente y sumidero) que representan objeto y fondo. Segmentar es encontrar el corte de coste mínimo, que equivale a minimizar una energía:</p>
<pre><code>E(L) = Σ_p D_p(L_p) + λ · Σ_(p,q) V_(p,q)·[L_p ≠ L_q]</code></pre>
<p>El primer término mide cuánto le gusta a cada píxel pertenecer a su etiqueta; el segundo penaliza etiquetas distintas entre vecinos parecidos. Se resuelve de forma exacta con max-flow/min-cut para dos etiquetas. Con más de dos etiquetas el problema se vuelve NP-duro y se usan aproximaciones.</p>

<h4>Contornos activos (snakes)</h4>
<p>Un contorno deformable evoluciona minimizando una energía que combina suavidad interna y atracción a las características de la imagen:</p>
<pre><code>E = ∫ [ α·|v'(s)|² + β·|v''(s)|² + E_ext(v(s)) ] ds</code></pre>
<ul>
  <li><code>α</code> controla la resistencia a estirarse (continuidad).</li>
  <li><code>β</code> controla la resistencia a curvarse (suavidad).</li>
  <li><code>E_ext</code> atrae el contorno hacia bordes, normalmente el negativo de la magnitud del gradiente.</li>
</ul>
<p>Limitación: el contorno solo converge a mínimos locales cercanos, así que la inicialización importa. Los <em>level sets</em> resuelven el problema permitiendo cambios de topología, a costa de más cómputo.</p>

<h4>Cómo elegir</h4>
<table>
  <tr><th>Método</th><th>Cuándo usarlo</th><th>Limitación</th></tr>
  <tr><td>Umbral / Otsu</td><td>Objeto claro sobre fondo uniforme</td><td>Sensible a iluminación y a más de dos clases</td></tr>
  <tr><td>Crecimiento de regiones</td><td>Regiones conexas con criterio local</td><td>Depende de semillas y del orden</td></tr>
  <tr><td>Watershed</td><td>Objetos que se tocan (células, granos)</td><td>Sobre-segmentación sin marcadores</td></tr>
  <tr><td>Cortes de grafo</td><td>Segmentación global con datos y suavidad</td><td>Coste computacional; binario exacto</td></tr>
  <tr><td>Snakes</td><td>Contornos suaves con inicialización razonable</td><td>Mínimos locales</td></tr>
</table>

<h4>Qué se evalúa</h4>
<ul>
  <li>Explicar el criterio de Otsu y por qué es automático.</li>
  <li>Describir el problema de la sobre-segmentación en watershed y su solución.</li>
  <li>Interpretar los términos de la energía de un corte de grafo.</li>
  <li>Relacionar α y β de un snake con su comportamiento.</li>
</ul>
      `,
      keyPoints: [
        "Otsu maximiza la varianza entre clases, equivalente a minimizar la de dentro.",
        "El umbral adaptativo resuelve la iluminación no uniforme.",
        "Watershed sobre el gradiente necesita marcadores para no sobre-segmentar.",
        "Cortes de grafo minimizan datos + suavidad y son exactos para dos etiquetas.",
        "En snakes, α controla elasticidad y β rigidez; E_ext atrae a los bordes."
      ],
      traps: [
        "Aplicar Otsu a histogramas no bimodales y esperar una buena separación.",
        "Usar watershed sin marcadores y confundir sobre-segmentación con error del método.",
        "Creer que un snake encuentra el contorno global: converge al mínimo local más cercano."
      ],
      resources: [
        { type: "libro", title: "Computer Vision", author: "Shapiro y Stockman", note: "Segmentación, umbralización y crecimiento de regiones.", url: "" },
        { type: "libro", title: "Digital Image Processing", author: "González y Woods", note: "Otsu, watershed y morfología con detalle.", url: "" },
        { type: "libro", title: "Computer Vision: Algorithms and Applications", author: "Szeliski", note: "Capítulo 5: segmentación, cortes de grafo y contornos activos.", url: "https://szeliski.org/Book/" },
        { type: "video", title: "Segmentation (clases)", author: "Shree Nayar / CS231n", note: "Umbralización, regiones y métodos de frontera.", url: "https://fpcv.cs.columbia.edu/" }
      ],
      quiz: [
        { q: "¿Qué maximiza el método de Otsu?", options: ["La entropía", "La varianza entre las dos clases", "El contraste local", "El número de regiones"], answer: 1, explain: "Maximizar la varianza entre clases equivale a minimizar la varianza dentro de ellas." },
        { q: "¿Cuál es el principal problema de watershed sin marcadores?", options: ["Es lento", "Sobre-segmenta por cada mínimo local", "No funciona en color", "No detecta bordes"], answer: 1, explain: "Cada mínimo del gradiente genera su propia cuenca; los marcadores agrupan regiones." },
        { q: "En la energía de un corte de grafo, el término de datos mide:", options: ["La suavidad entre vecinos", "La preferencia de cada píxel por su etiqueta", "El número de iteraciones", "El contraste global"], answer: 1, explain: "D_p(L_p) mide cuánto se ajusta la etiqueta asignada a la evidencia del píxel." },
        { q: "En un contorno activo, aumentar β produce:", options: ["Un contorno más elástico", "Un contorno más rígido y suave", "Más iteraciones", "Menos bordes"], answer: 1, explain: "β penaliza la curvatura, es decir, favorece contornos suaves." },
        { q: "El umbral adaptativo es necesario cuando:", options: ["La imagen es binaria", "La iluminación no es uniforme", "Hay mucho ruido", "El objeto es pequeño"], answer: 1, explain: "Un umbral global falla cuando el fondo cambia de intensidad por zonas." }
      ]
    },
    {
      id: "vis-m5",
      title: "Vistas múltiples: cámara, geometría epipolar y 3D",
      level: "avanzado",
      hours: 6,
      objectives: [
        "Escribir el modelo de cámara con intrínsecos y extrínsecos en coordenadas homogéneas.",
        "Derivar la restricción epipolar y explicar qué representan E y F.",
        "Describir la calibración y la rectificación y para qué sirven.",
        "Explicar la triangulación y por qué la reconstrucción tiene ambigüedad de escala."
      ],
      lesson: `
<h4>Coordenadas homogéneas</h4>
<p>La proyección pinhole es lineal salvo por la división por <code>Z</code>. Las coordenadas homogéneas la convierten en una multiplicación de matrices: un punto 2D <code>(x, y)</code> se representa como <code>(x, y, 1)</code>, y dos vectores proporcionales son el mismo punto. Así, trasladar, rotar y proyectar se expresan como matrices y las composiciones son productos.</p>
<pre><code>p ~ K [R | t] P</code></pre>
<p>donde <code>P</code> es el punto 3D en homogéneas, <code>[R|t]</code> son los <strong>extrínsecos</strong> (posición y orientación de la cámara) y <code>K</code> los <strong>intrínsecos</strong>:</p>
<pre><code>K = [ f   0   cx ]
    [ 0   f   cy ]
    [ 0   0    1 ]</code></pre>
<p><code>f</code> es la focal en píxeles y <code>(cx, cy)</code> el punto principal. Si los píxeles no son cuadrados o los ejes no son perpendiculares aparecen más parámetros (<code>αx</code>, <code>αy</code>, <code>s</code>). El símbolo <code>~</code> indica igualdad salvo escala: el resultado de la multiplicación es un vector homogéneo y hay que dividir por la tercera componente para obtener píxeles.</p>

<h4>Geometría epipolar</h4>
<p>Con dos cámaras, un punto <code>X</code> y los dos centros de proyección <code>O</code> y <code>O'</code> forman un plano. La proyección de <code>X</code> en la segunda imagen está obligada a estar sobre la intersección de ese plano con el plano imagen: la <strong>línea epipolar</strong>. Esto convierte una búsqueda 2D en una búsqueda 1D, que es la base de la correspondencia estéreo.</p>
<p>La restricción se expresa con la matriz fundamental:</p>
<pre><code>x'ᵀ F x = 0</code></pre>
<div class="callout"><div class="ct">De dónde sale</div><p>Los tres puntos <code>O</code>, <code>O'</code> y <code>X</code> son coplanares, y esa coplanariedad se puede escribir con un producto mixto: el vector <code>t</code> que une los centros, la dirección del rayo en la primera cámara y la de la segunda. Usando el producto vectorial como matriz antisimétrica <code>[t]_×</code>, la condición es <code>x'ᵀ [t]_× R x = 0</code>. Definiendo <code>E = [t]_× R</code> (matriz esencial, en coordenadas normalizadas) y añadiendo las matrices intrínsecas <code>F = K'⁻ᵀ E K⁻¹</code>, se obtiene la restricción en píxeles.</p></div>
<p>Propiedades que se preguntan:</p>
<ul>
  <li><code>F</code> tiene rango 2 y 7 grados de libertad (9 elementos menos escala y menos la restricción de determinante cero).</li>
  <li>Los epipolos son los núcleos de <code>F</code> y <code>Fᵀ</code>.</li>
  <li><code>E</code> contiene la rotación y la traslación entre cámaras; <code>F</code> incluye además los intrínsecos.</li>
  <li>Con 8 o más correspondencias se estima <code>F</code> linealmente (algoritmo de 8 puntos); con menos, hay soluciones degeneradas.</li>
</ul>

<h4>Calibración y rectificación</h4>
<p>Calibrar es estimar <code>K</code>, la distorsión y la posición de la cámara. Se usa un patrón de calibración de geometría conocida (por ejemplo, un tablero de ajedrez) y se resuelven las correspondencias entre puntos conocidos y sus proyecciones. Con la cámara calibrada, la <strong>rectificación</strong> transforma las dos imágenes para que las líneas epipolares sean horizontales: la búsqueda de correspondencias pasa a ser una búsqueda en la misma fila.</p>

<h4>Triangulación y reconstrucción</h4>
<p>Con dos cámaras calibradas y una correspondencia, el punto 3D es la intersección de los dos rayos. En la práctica los rayos no se cortan por el ruido, así que se busca el punto que minimiza la distancia a ambos (método del punto medio o minimización del error de reproyección).</p>
<p>Dos consecuencias que hay que saber:</p>
<ul>
  <li>La reconstrucción es <strong>ambigua en escala</strong>: sin una distancia conocida en la escena, solo se recupera la forma salvo un factor. Es la misma ambigüedad que en estéreo cuando no se conoce <code>B</code>.</li>
  <li>Más de dos vistas mejora la precisión y permite hacer <em>bundle adjustment</em>: optimizar conjuntamente puntos y cámaras minimizando el error de reproyección.</li>
</ul>

<h4>Álgebra lineal que se usa</h4>
<p>La descomposición en valores singulares (SVD) es la herramienta central: resuelve mínimos cuadrados, obtiene el núcleo de una matriz (para <code>F</code>) y permite imponer rango 2 proyectando el menor valor singular a cero. Los autovalores y autovectores aparecen en la descomposición de <code>E</code> (que da la traslación y la rotación salvo signos) y en la homografía.</p>

<h4>Qué se evalúa</h4>
<ul>
  <li>Escribir <code>p ~ K[R|t]P</code> e identificar cada bloque.</li>
  <li>Explicar la restricción epipolar y qué información contiene <code>F</code>.</li>
  <li>Justificar por qué la rectificación simplifica la correspondencia.</li>
  <li>Explicar la ambigüedad de escala y cómo se resuelve.</li>
</ul>
      `,
      keyPoints: [
        "p ~ K[R|t]P: extrínsecos sitúan la cámara; intrínsecos convierten a píxeles.",
        "La restricción epipolar x'ᵀFx = 0 reduce la búsqueda de correspondencias a 1D.",
        "F tiene rango 2 y 7 grados de libertad; E = [t]×R contiene rotación y traslación.",
        "La rectificación pone las líneas epipolares horizontales.",
        "La reconstrucción 3D es ambigua en escala sin una medida conocida."
      ],
      traps: [
        "Confundir E (coordenadas normalizadas) con F (coordenadas de píxel).",
        "Olvidar el signo o la escala al interpretar una reconstrucción.",
        "Creer que la calibración es opcional para reconstruir métricamente."
      ],
      resources: [
        { type: "libro", title: "Multiple View Geometry in Computer Vision", author: "Hartley y Zisserman", note: "La referencia del área: matrices esencial y fundamental, calibración y triangulación.", url: "" },
        { type: "libro", title: "Introductory Techniques for 3-D Computer Vision", author: "Trucco y Verri", note: "Texto de la bibliografía básica, más accesible que Hartley-Zisserman.", url: "" },
        { type: "libro", title: "Computer Vision: Algorithms and Applications", author: "Szeliski", note: "Capítulo 11: geometría de múltiples vistas y estructura desde movimiento.", url: "https://szeliski.org/Book/" },
        { type: "video", title: "Multiple View Geometry (clases)", author: "Shree Nayar / CS231n", note: "Cámara, epipolar y reconstrucción con diagramas.", url: "https://fpcv.cs.columbia.edu/" }
      ],
      quiz: [
        { q: "En el modelo p ~ K[R|t]P, ¿qué representa K?", options: ["La posición de la cámara", "Los parámetros intrínsecos", "La estructura 3D", "La rotación"], answer: 1, explain: "K contiene focal y punto principal; [R|t] son los extrínsecos." },
        { q: "La restricción epipolar x'ᵀFx = 0 sirve para:", options: ["Calcular la focal", "Restringir la correspondencia a una línea", "Eliminar el ruido", "Segmentar"], answer: 1, explain: "Dado un punto en una imagen, su correspondiente está sobre una línea concreta de la otra." },
        { q: "¿Cuántos grados de libertad tiene la matriz fundamental?", options: ["9", "8", "7", "5"], answer: 2, explain: "9 elementos menos la escala y la restricción de rango 2 dan 7." },
        { q: "La rectificación estéreo logra que:", options: ["Las imágenes tengan el mismo brillo", "Las líneas epipolares sean horizontales", "La focal sea igual", "Desaparezca la distorsión"], answer: 1, explain: "Así la correspondencia se busca en la misma fila y la búsqueda pasa a 1D." },
        { q: "La reconstrucción 3D a partir de dos vistas sin medidas conocidas es:", options: ["Exacta", "Ambigua en escala", "Imposible", "Solo válida para planos"], answer: 1, explain: "Solo se recupera la forma salvo un factor de escala global." }
      ]
    },
    {
      id: "vis-m6",
      title: "Movimiento, seguimiento y clasificación",
      level: "avanzado",
      hours: 6,
      objectives: [
        "Derivar la ecuación de flujo óptico y explicar el problema de apertura.",
        "Aplicar el filtro de Kalman en sus dos fases y explicar qué corrige cada una.",
        "Describir la localización Monte Carlo con partículas.",
        "Explicar PCA y comparar clasificadores estadísticos, SVM y redes."
      ],
      lesson: `
<h4>Flujo óptico</h4>
<p>El flujo óptico es el movimiento aparente de los píxeles entre dos imágenes consecutivas. Se basa en la <strong>constancia de brillo</strong>: un punto mantiene su intensidad al desplazarse.</p>
<pre><code>I(x + u, y + v, t + 1) = I(x, y, t)</code></pre>
<p>Expandiendo por Taylor y quedándose con el término lineal:</p>
<pre><code>Ix·u + Iy·v + It ≈ 0</code></pre>
<div class="callout"><div class="ct">De dónde sale</div><p>Si el brillo se conserva, la derivada total respecto al tiempo es cero: <code>dI/dt = Ix·dx/dt + Iy·dy/dt + It = 0</code>. Llamando <code>u = dx/dt</code> y <code>v = dy/dt</code> se obtiene la ecuación. Es una sola ecuación con dos incógnitas: de ahí el <strong>problema de apertura</strong>, que solo permite medir la componente del movimiento perpendicular al borde.</p></div>
<p><strong>Lucas-Kanade</strong> supone que el flujo es constante en una ventana pequeña. Con <code>n</code> píxeles se plantea un sistema sobredeterminado y se resuelve por mínimos cuadrados:</p>
<pre><code>[u, v]ᵀ = (AᵀA)⁻¹ Aᵀ b</code></pre>
<p>El método funciona bien cuando <code>AᵀA</code> está bien condicionada, es decir, cuando la ventana contiene gradientes en dos direcciones (esquinas). En regiones planas o en bordes rectos el sistema es degenerado: es la misma información que da Harris.</p>
<p><strong>Horn-Schunck</strong> añade un término de regularización que penaliza cambios bruscos en el campo de flujo y resuelve el problema de forma global y densa. Con movimiento grande, ambos métodos fallan sin una pirámide que reduzca la escala del desplazamiento.</p>

<h4>Filtro de Kalman</h4>
<p>Kalman estima el estado de un sistema dinámico con ruido, combinando predicción y medición. El estado evoluciona y se observa así:</p>
<pre><code>x_t = F·x_(t−1) + B·u_t + ruido
z_t = H·x_t + ruido</code></pre>
<p>El algoritmo alterna dos fases:</p>
<pre><code>Predicción:
  x⁻ = F·x + B·u
  P⁻ = F·P·Fᵀ + Q

Actualización:
  K  = P⁻·Hᵀ·(H·P⁻·Hᵀ + R)⁻¹
  x  = x⁻ + K·(z − H·x⁻)
  P  = (I − K·H)·P⁻</code></pre>
<p>La ganancia <code>K</code> pondera la confianza en el modelo frente a la medición: si el ruido de medición <code>R</code> es grande, <code>K</code> es pequeña y se hace más caso a la predicción; si <code>P</code> es grande, se hace más caso a la medición. Es óptimo para sistemas lineales con ruido gaussiano; para sistemas no lineales se usan el filtro extendido (linealización) o el filtro de partículas.</p>
<p>Ejemplo de estado con velocidad constante y paso <code>dt</code>:</p>
<pre><code>F = [ 1  dt ]      H = [ 1  0 ]
    [ 0   1 ]</code></pre>
<p>El estado guarda posición y velocidad; la medición solo observa posición, y el filtro infiere la velocidad.</p>

<h4>Localización Monte Carlo</h4>
<p>El filtro de partículas representa la creencia con un conjunto de muestras ponderadas. En cada paso: se <strong>propaga</strong> cada partícula con el modelo de movimiento, se <strong>pondera</strong> según lo probable que sea la medición, y se <strong>remuestrea</strong> para concentrar partículas donde hay más verosimilitud. No supone linealidad ni gaussianidad, pero necesita suficientes partículas y sufre cuando la creencia es muy estrecha (pocas partículas cubren mal el estado real).</p>

<h4>Reducción de dimensiones y clasificación</h4>
<p>Clasificar con miles de píxeles directamente suele ser malo: hay más dimensiones que ejemplos y el ruido domina. Se reducen dimensiones y se eligen características.</p>
<ul>
  <li><strong>PCA</strong>: calcula la matriz de covarianza, obtiene sus autovectores y proyecta sobre los de mayor autovalor. La varianza explicada por cada componente es su autovalor dividido por la suma. Ejemplo: con autovalores 4 y 1 en dos dimensiones, la primera componente explica <code>4/5 = 80 %</code>.</li>
  <li><strong>LDA</strong>: busca direcciones que separan clases, no solo que explican varianza.</li>
  <li><strong>Selección de características</strong>: elige un subconjunto mediante filtros (información mutua), envolventes (probar clasificadores) o métodos embebidos.</li>
</ul>
<table>
  <tr><th>Clasificador</th><th>Idea</th><th>Ventaja</th><th>Límite</th></tr>
  <tr><td>Estadístico (bayesiano)</td><td>Modela p(x|clase) y decide por máxima probabilidad a posteriori</td><td>Interpretable, con incertidumbre</td><td>Necesita suponer distribuciones</td></tr>
  <tr><td>SVM</td><td>Maximiza el margen entre clases; kernels para fronteras no lineales</td><td>Bueno con pocos datos y alta dimensión</td><td>Coste con muchos ejemplos; elección de kernel</td></tr>
  <tr><td>Redes neuronales</td><td>Aprenden características y frontera de forma conjunta</td><td>Estado del arte con muchos datos</td><td>Datos y cómputo; opacidad</td></tr>
</table>
<p>La SVM busca el hiperplano que maximiza el margen <code>2/||w||</code> sujeto a <code>y_i(w·x_i + b) ≥ 1</code>. El margen es la distancia entre las dos clases: maximizarla mejora la generalización. El <em>kernel trick</em> permite fronteras no lineales sin calcular explícitamente la transformación. Los vectores de soporte son los puntos que tocan el margen; el resto no influye en la frontera.</p>

<h4>Qué se evalúa</h4>
<ul>
  <li>Derivar <code>Ix u + Iy v + It = 0</code> y explicar el problema de apertura.</li>
  <li>Escribir las ecuaciones de Kalman y explicar qué hace la ganancia.</li>
  <li>Calcular la varianza explicada por PCA con autovalores dados.</li>
  <li>Comparar un clasificador estadístico, una SVM y una red neuronal.</li>
</ul>
      `,
      keyPoints: [
        "Flujo óptico: Ix·u + Iy·v + It = 0, una ecuación con dos incógnitas.",
        "Lucas-Kanade resuelve por mínimos cuadrados en una ventana; falla en zonas planas o bordes.",
        "Kalman alterna predicción y actualización; la ganancia K pondera modelo y medición.",
        "Las partículas representan creencias no gaussianas sin linealizar.",
        "PCA: la varianza explicada por una componente es su autovalor entre la suma."
      ],
      traps: [
        "Confundir flujo óptico con movimiento real: sombras y superficies sin textura los separan.",
        "Aplicar Kalman a un sistema no lineal sin linealizar ni usar partículas.",
        "Usar PCA para clasificar: maximiza varianza, no separación entre clases."
      ],
      resources: [
        { type: "libro", title: "Computer Vision", author: "Shapiro y Stockman", note: "Flujo óptico, seguimiento y clasificación.", url: "" },
        { type: "libro", title: "Computer Vision: Algorithms and Applications", author: "Szeliski", note: "Capítulos 8 y 14: flujo, tracking y reconocimiento.", url: "https://szeliski.org/Book/" },
        { type: "libro", title: "Probabilistic Robotics", author: "Thrun, Burgard y Fox", note: "Kalman, filtros de partículas y localización Monte Carlo.", url: "" },
        { type: "video", title: "Motion and Classification (clases)", author: "Shree Nayar / CS231n", note: "Flujo óptico y clasificadores con ejemplos visuales.", url: "https://fpcv.cs.columbia.edu/" }
      ],
      quiz: [
        { q: "La ecuación de flujo óptico tiene:", options: ["Dos ecuaciones y dos incógnitas", "Una ecuación y dos incógnitas", "Una ecuación y una incógnita", "Dos ecuaciones y una incógnita"], answer: 1, explain: "Ix·u + Iy·v + It = 0 liga las dos componentes del movimiento; de ahí el problema de apertura." },
        { q: "¿Qué problema resuelve Lucas-Kanade frente a la ecuación original?", options: ["El ruido térmico", "El problema de apertura, suponiendo flujo constante en una ventana", "La distorsión de la lente", "El aliasing"], answer: 1, explain: "Con varios píxeles se obtiene un sistema sobredeterminado que se resuelve por mínimos cuadrados." },
        { q: "En Kalman, si el ruido de medición R es muy grande, la ganancia K tiende a:", options: ["1", "0", "Infinito", "Negativo"], answer: 1, explain: "Con mediciones poco fiables, el filtro confía más en la predicción y apenas corrige." },
        { q: "PCA con autovalores 4 y 1: ¿qué porcentaje de varianza explica la primera componente?", options: ["25 %", "50 %", "80 %", "100 %"], answer: 2, explain: "4/(4+1) = 0,8, es decir, el 80 %." },
        { q: "¿Qué caracteriza a una SVM?", options: ["Modela densidades de clase", "Maximiza el margen entre clases", "Reduce dimensiones", "Estima el flujo óptico"], answer: 1, explain: "La frontera se elige maximizando el margen; solo los vectores de soporte la determinan." }
      ]
    }
  ],
  books: [
    { type: "libro", title: "Computer Vision", author: "Shapiro y Stockman", note: "Texto base del curso oficial: formación de imágenes, features, registro, segmentación y geometría.", url: "" },
    { type: "libro", title: "Computer Vision: Algorithms and Applications", author: "Richard Szeliski", note: "Gratuito en línea y muy completo; el mejor complemento práctico al programa.", url: "https://szeliski.org/Book/" },
    { type: "libro", title: "Computer Vision: A Modern Approach", author: "Forsyth y Ponce", note: "Bibliografía complementaria con tratamiento formal de geometría y clasificación.", url: "" },
    { type: "libro", title: "Digital Image Processing", author: "González y Woods", note: "Referencia de procesamiento digital de imágenes, filtrado y morfología.", url: "" },
    { type: "libro", title: "Multiple View Geometry in Computer Vision", author: "Hartley y Zisserman", note: "Para dominar la geometría epipolar, la calibración y la reconstrucción 3D.", url: "" },
    { type: "libro", title: "Introductory Techniques for 3-D Computer Vision", author: "Trucco y Verri", note: "Bibliografía básica del curso, más accesible que Hartley-Zisserman.", url: "" }
  ],
  videos: [
    { type: "video", title: "First Principles of Computer Vision", author: "Shree Nayar, Columbia", note: "Serie completa con demostraciones de óptica, features, estéreo y movimiento.", url: "https://fpcv.cs.columbia.edu/" },
    { type: "video", title: "CS231n: Deep Learning for Computer Vision", author: "Stanford", note: "Para la parte de clasificación moderna: CNN, entrenamiento y transferencia.", url: "https://cs231n.stanford.edu/" },
    { type: "video", title: "OpenCV tutorials", author: "OpenCV", note: "Implementación práctica de Sobel, Canny, Hough, Harris, SIFT y calibración.", url: "https://docs.opencv.org/" }
  ],
  courses: [
    { type: "curso", title: "First Principles of Computer Vision", author: "Columbia University", note: "Curso abierto con vídeos y ejercicios de visión clásica y moderna.", url: "https://fpcv.cs.columbia.edu/" }
  ]
});