/* ============================================================
   Disciplina — Redes de computadoras
   Alineada a la actividad obligatoria de elección "Redes de
   Computadoras" del PPCIC-UNAM (Tomo II, pp. 28-31).
   ============================================================ */
window.CURRICULUM = window.CURRICULUM || { meta: {}, disciplines: [] };
window.CURRICULUM.disciplines.push({
  id: "redes",
  name: "Redes de computadoras",
  short: "Redes",
  icon: "🌐",
  color: "#5ec8a0",
  blurb: "Cómo viajan los bits de una máquina a otra: medios, entramado, control de errores, acceso al medio, direccionamiento, ruteo y transporte. Es la materia donde casi todo se demuestra con fórmulas y trazas.",
  why: "Es una de las obligatorias de elección del PPCIC y la base de la línea de Redes y Seguridad. El examen suele pedir cálculos concretos: capacidad de Shannon, utilización de ventana deslizante, CRC, subredes, Dijkstra, RTO de TCP. También aparecen preguntas conceptuales de OSI, CSMA/CD y congestión.",
  guide: "Aprende primero el recorrido de un paquete y las cuatro capas. Después, una fórmula por módulo con su ejemplo numérico. No memorices resultados: deriva la expresión y comprueba las unidades.",
  route: [
    { title: "Fundamentos y arquitecturas", detail: "Circuitos frente a paquetes, OSI frente a TCP/IP, topologías y el producto ancho de banda-retardo." },
    { title: "Capa física", detail: "Señales, Nyquist, Shannon, ruido y medios. Las dos fórmulas que limitan todo lo demás." },
    { title: "Enlace de datos", detail: "Entramado, CRC, Hamming, control de flujo y ARQ. Aquí se aprende a contar bits y retardos." },
    { title: "Acceso al medio y LAN", detail: "ALOHA, CSMA/CD, CSMA/CA, Ethernet y switches. Por qué el medio compartido impone un límite." },
    { title: "Red y ruteo", detail: "IPv4, subredes, fragmentación, Dijkstra, vectores de distancia e IPv6." },
    { title: "Transporte y congestión", detail: "UDP, TCP, RTT, ventanas, AIMD, equidad y simulación de colas." }
  ],
  modules: [
    {
      id: "red-m1",
      title: "Fundamentos: conmutación, arquitecturas y topologías",
      level: "base",
      hours: 5,
      objectives: [
        "Distinguir conmutación de circuitos de conmutación de paquetes y explicar cuándo conviene cada una.",
        "Relacionar las capas de OSI con las de TCP/IP y describir la encapsulación.",
        "Comparar topologías y clasificaciones de red por costo, tolerancia a fallos y escalabilidad.",
        "Calcular el producto ancho de banda-retardo y explicar qué representa."
      ],
      lesson: `
<h4>Por qué existen las redes</h4>
<p>Una computadora aislada solo puede usar sus propios recursos. Una red permite compartir enlaces, almacenamiento, servicios y, sobre todo, intercambiar información entre procesos que corren en máquinas distintas. El problema central no es «conectar cables»: es decidir <strong>cómo se comparte un recurso escaso</strong> (el ancho de banda), <strong>cómo se encuentran los destinos</strong> (el direccionamiento) y <strong>qué se hace cuando algo falla</strong> (la confiabilidad). Cada capa del modelo de red responde a una de esas preguntas.</p>

<h4>Conmutación de circuitos frente a conmutación de paquetes</h4>
<p>En una red de <strong>circuitos</strong>, como la telefonía tradicional, se reserva un camino completo antes de transmitir. Durante la llamada, ese ancho de banda queda asignado aunque nadie hable. En una red de <strong>paquetes</strong>, como Internet, los datos se dividen en paquetes que comparten los enlaces y cada nodo los reenvía según su destino.</p>
<table>
  <tr><th></th><th>Circuitos</th><th>Paquetes</th></tr>
  <tr><td>Reserva</td><td>Ancho de banda fijo por conexión</td><td>Compartido, sin reserva</td></tr>
  <tr><td>Latencia</td><td>Constante una vez establecido el circuito</td><td>Variable; depende de la cola</td></tr>
  <tr><td>Eficiencia</td><td>Baja si la fuente está inactiva</td><td>Alta por multiplexación estadística</td></tr>
  <tr><td>Garantías</td><td>Fáciles de dar</td><td>Requieren QoS explícita</td></tr>
  <tr><td>Ejemplo</td><td>Telefonía, conmutación óptica dedicada</td><td>IP, Ethernet, Internet</td></tr>
</table>
<p>La <strong>multiplexación estadística</strong> es la ventaja clave de los paquetes: si cada usuario solo transmite el 10 % del tiempo, un enlace puede admitir más usuarios que circuitos dedicados, a cambio de aceptar colas cuando muchos transmiten a la vez. Esa apuesta es la razón de que Internet sea barata y de que no garantice latencia.</p>

<h4>El modelo OSI y TCP/IP</h4>
<p>OSI describe siete capas; TCP/IP agrupa algunas. La correspondencia útil para el examen es:</p>
<table>
  <tr><th>OSI</th><th>TCP/IP</th><th>Función</th><th>PDU</th></tr>
  <tr><td>Aplicación, presentación, sesión</td><td>Aplicación</td><td>Servicio final: HTTP, DNS, correo</td><td>Mensaje</td></tr>
  <tr><td>Transporte</td><td>Transporte</td><td>Procesos, puertos, confiabilidad extremo a extremo</td><td>Segmento</td></tr>
  <tr><td>Red</td><td>Internet</td><td>Direccionamiento lógico y ruteo entre redes</td><td>Paquete/datagrama</td></tr>
  <tr><td>Enlace</td><td>Acceso a red</td><td>Tramas, direcciones físicas, acceso al medio</td><td>Trama</td></tr>
  <tr><td>Física</td><td>Acceso a red</td><td>Bits, señales, medios</td><td>Bit</td></tr>
</table>
<p>La <strong>encapsulación</strong> es el mecanismo que une las capas: cada una añade su cabecera al dato de la capa superior. Un mensaje HTTP se convierte en segmento TCP, luego en datagrama IP, luego en trama Ethernet y finalmente en bits. Al recibir, cada capa retira su cabecera y entrega el resto a la capa superior. Si una pregunta dice «qué PDU corresponde a la capa de red», la respuesta es datagrama o paquete IP.</p>

<h4>Topologías</h4>
<table>
  <tr><th>Topología</th><th>Ventaja</th><th>Problema</th></tr>
  <tr><td>Bus</td><td>Barata y simple</td><td>Un fallo en el bus afecta a todos; colisiones</td></tr>
  <tr><td>Anillo</td><td>Acceso ordenado, sin colisiones con token</td><td>Un corte puede partir el anillo; latencia acumulada</td></tr>
  <tr><td>Estrella</td><td>Un fallo de enlace solo afecta a un nodo; fácil de diagnosticar</td><td>Depende del nodo central; más cable</td></tr>
  <tr><td>Árbol</td><td>Escala por jerarquía; útil en campus</td><td>La raíz es un punto crítico</td></tr>
  <tr><td>Malla</td><td>Alta tolerancia a fallos y caminos alternativos</td><td>Muchos enlaces y costo de gestión</td></tr>
</table>
<p>La topología <strong>lógica</strong> puede diferir de la física: Ethernet con switch es físicamente una estrella y lógicamente un bus conmutado. En el examen importa distinguir ambas.</p>

<h4>Clasificación de redes</h4>
<ul>
  <li><strong>LAN</strong>: extensión limitada (un edificio o campus), alta velocidad, administración única.</li>
  <li><strong>MAN</strong>: cubre una ciudad; interconecta LAN mediante fibra o enlaces metropolitanos.</li>
  <li><strong>WAN</strong>: amplia extensión geográfica; enlaces contratados o públicos.</li>
  <li><strong>WLAN</strong>: LAN inalámbrica, IEEE 802.11 (Wi-Fi); Bluetooth para redes personales.</li>
  <li><strong>WMAN</strong>: red metropolitana inalámbrica, IEEE 802.16 (WiMAX).</li>
</ul>
<p>Las organizaciones que fijan estándares son ISO (modelo OSI), IEEE (802), IETF (RFC de Internet), ITU-T (telecomunicaciones) y EIA/TIA (cableado estructurado).</p>

<h4>El producto ancho de banda-retardo</h4>
<p>Un enlace no se describe solo por su velocidad. La cantidad de bits que pueden estar «en el aire» mientras el receptor aún no ha confirmado nada es:</p>
<pre><code>BDP = R × RTT</code></pre>
<p>donde <code>R</code> es la tasa en bits por segundo y <code>RTT</code> el tiempo de ida y vuelta.</p>
<div class="callout"><div class="ct">De dónde sale</div><p>Si el emisor transmite durante <code>RTT</code> segundos a tasa <code>R</code>, habrá puesto <code>R × RTT</code> bits en el enlace. Ese es el volumen mínimo que debe poder tener «en tránsito» para no quedarse esperando confirmaciones. Por eso una ventana menor que el BDP desperdicia capacidad: el emisor termina su ventana y se detiene antes de recibir el primer ACK.</p></div>
<p>Ejemplo. Un enlace de 100 Mbps con RTT de 80 ms tiene <code>BDP = 100×10^6 × 0,08 = 8×10^6</code> bits, es decir, 1 MB en tránsito. Una ventana de 64 KB no puede llenar ese enlace: su throughput máximo sería <code>64 KB / 0,08 s ≈ 6,5 Mbps</code>, no 100 Mbps. Este cálculo reaparece en el módulo de transporte.</p>

<h4>Retardo de store-and-forward</h4>
<p>Si un mensaje de <code>L</code> bits atraviesa <code>N</code> enlaces de tasa <code>R</code> sin propagación, cada nodo debe recibir la trama completa antes de reenviarla. El tiempo total es:</p>
<pre><code>T = N × (L / R)</code></pre>
<p>Si se divide en paquetes y se permite pipelining, el primero avanza mientras los demás se transmiten, y el total baja a <code>(N + P − 1) × (L_p / R)</code> para <code>P</code> paquetes. La conmutación de paquetes gana por paralelismo, no por magia.</p>

<h4>Qué se evalúa</h4>
<ul>
  <li>Elegir circuitos o paquetes para un requisito dado y justificarlo.</li>
  <li>Asignar una PDU a su capa y explicar la encapsulación.</li>
  <li>Calcular BDP, throughput máximo por ventana y retardo de store-and-forward.</li>
  <li>Distinguir topología física de lógica.</li>
</ul>
      `,
      keyPoints: [
        "Circuitos reservan; paquetes comparten. La multiplexación estadística explica la eficiencia de Internet.",
        "Cada capa añade una cabecera: mensaje, segmento, datagrama, trama, bit.",
        "BDP = R × RTT es el volumen de bits en tránsito; una ventana menor desperdicia el enlace.",
        "La topología lógica de Ethernet con switch no es la del bus físico.",
        "LAN, MAN, WAN y WLAN se distinguen por alcance y administración, no por protocolo."
      ],
      traps: [
        "Confundir topología física (cableado) con lógica (flujo de tramas).",
        "Usar RTT donde la fórmula pide un solo sentido, o viceversa, en retardos de propagación.",
        "Decir que una red de paquetes garantiza ancho de banda: no lo hace sin QoS."
      ],
      resources: [
        { type: "libro", title: "Computer Networking: A Top-Down Approach", author: "Kurose y Ross", note: "El texto base del curso oficial. Capítulos 1 y 2 para arquitectura y capa física.", url: "https://gaia.cs.umass.edu/kurose_ross/" },
        { type: "libro", title: "Computer Networks", author: "Andrew S. Tanenbaum", note: "Referencia clásica, muy completa en topologías y modelos de capas.", url: "" },
        { type: "libro", title: "Computer Networks: A Systems Approach", author: "Peterson y Davie", note: "Enfoque de sistemas, útil para entender el diseño de protocolos.", url: "" },
        { type: "video", title: "Introduction to Computer Networking (CS144)", author: "Stanford", note: "Curso completo con laboratorios; las primeras clases cubren capas y conmutación.", url: "https://cs144.github.io/" }
      ],
      quiz: [
        { q: "¿Qué ventaja principal ofrece la conmutación de paquetes frente a la de circuitos?", options: ["Garantiza latencia constante", "Aprovecha mejor el enlace mediante multiplexación estadística", "No necesita direccionamiento", "Elimina las colas"], answer: 1, explain: "Los paquetes comparten el enlace según la demanda; los circuitos reservan capacidad aunque no se use." },
        { q: "Un enlace de 10 Mbps tiene un RTT de 40 ms. ¿Cuál es su BDP?", options: ["400 kbit", "400 kbyte", "4 Mbit", "40 kbit"], answer: 0, explain: "BDP = R × RTT = 10×10^6 × 0,04 = 4×10^5 bits = 400 kbit." },
        { q: "¿Qué PDU corresponde a la capa de red en el modelo TCP/IP?", options: ["Trama", "Segmento", "Datagrama", "Bit"], answer: 2, explain: "La capa de red maneja paquetes o datagramas; el segmento es de transporte y la trama de enlace." },
        { q: "Un mensaje de 8000 bits cruza 4 enlaces de 1 Mbps sin propagación. ¿Cuánto tarda en store-and-forward?", options: ["8 ms", "16 ms", "32 ms", "2 ms"], answer: 2, explain: "T = N × L/R = 4 × 8000/10^6 = 32 ms." },
        { q: "¿Cuál es una desventaja de la topología en estrella?", options: ["No permite diagnóstico", "Depende del nodo central", "No se puede usar en LAN", "Impide el full duplex"], answer: 1, explain: "Todos los nodos dependen del concentrador o switch central; su fallo afecta a la red." }
      ]
    },
    {
      id: "red-m2",
      title: "Capa física: señales, capacidad y medios de transmisión",
      level: "base",
      hours: 5,
      objectives: [
        "Relacionar datos, señales, ancho de banda y tasa de bits.",
        "Aplicar los teoremas de Nyquist y Shannon y convertir entre dB y relación señal-ruido.",
        "Identificar atenuación, distorsión, ruido y diafonía en un enlace.",
        "Elegir un medio de transmisión justificando alcance, velocidad e inmunidad al ruido."
      ],
      lesson: `
<h4>De los bits a la señal</h4>
<p>La capa física convierte bits en una magnitud física que puede viajar por un medio: tensión eléctrica, luz o una onda electromagnética. Un <strong>dato</strong> es la información; una <strong>señal</strong> es su representación física. La <strong>tasa de bits</strong> es cuántos bits por segundo se transmiten; la <strong>tasa de símbolos</strong> (baudios) es cuántos cambios de señal por segundo. Si cada símbolo representa <code>M</code> niveles, un baudio puede transportar <code>log2(M)</code> bits.</p>
<p>El <strong>ancho de banda</strong> tiene dos acepciones que conviene no mezclar: en señales, es el rango de frecuencias que ocupa una señal (Hz); en redes, suele significar la tasa máxima de datos (bps). El contexto lo aclara, pero el examen puede pedir distinguirlas.</p>

<h4>Teorema de Nyquist: el límite sin ruido</h4>
<p>Para muestrear una señal de ancho de banda <code>B</code> sin perder información hacen falta <code>2B</code> muestras por segundo. Si cada muestra puede tomar <code>M</code> niveles, la capacidad máxima de un canal ideal es:</p>
<pre><code>C = 2B · log2(M)</code></pre>
<div class="callout"><div class="ct">De dónde sale</div><p>El factor 2 es la tasa de Nyquist: una señal limitada a <code>B</code> Hz queda determinada por muestras separadas <code>1/(2B)</code> segundos. Cada muestra codifica <code>log2(M)</code> bits porque con <code>M</code> niveles hay <code>M</code> símbolos posibles. El producto da bits por segundo. No dice nada del ruido: supone un canal perfecto.</p></div>
<p>Ejemplo. Un canal de 3 kHz con 8 niveles: <code>C = 2 × 3000 × log2(8) = 6000 × 3 = 18 000 bps = 18 kbps</code>.</p>

<h4>Teorema de Shannon: el límite con ruido</h4>
<p>En un canal real hay ruido térmico. La capacidad alcanzable es:</p>
<pre><code>C = B · log2(1 + S/N)</code></pre>
<p>donde <code>S/N</code> es la relación señal-ruido en potencia (lineal, no en dB).</p>
<div class="callout"><div class="ct">De dónde sale</div><p>La capacidad de un canal con ruido gaussiano blanco está limitada por la información mutua entre entrada y salida. El resultado clásico de Shannon muestra que crece linealmente con el ancho de banda y logarítmicamente con la relación señal-ruido. No es una fórmula de ingeniería aproximada: es una cota superior que ningún esquema de codificación puede superar.</p></div>
<p>Ejemplo. <code>B = 3,1 kHz</code> y <code>SNR = 30 dB</code>. Primero se convierte: <code>S/N = 10^(30/10) = 1000</code>. Entonces <code>C = 3100 × log2(1001) ≈ 3100 × 9,97 ≈ 30,9 kbps</code>. Si además el canal solo permite 8 niveles, Nyquist da 18,6 kbps y el sistema real no puede superar el menor de los dos límites: 18,6 kbps.</p>

<h4>Decibelios</h4>
<p>Las potencias se comparan en decibelios para comprimir rangos enormes:</p>
<pre><code>dB = 10 · log10(P_salida / P_entrada)
Para tensiones: dB = 20 · log10(V_salida / V_entrada)</code></pre>
<p>Un factor 2 en potencia son 3 dB; un factor 10, 10 dB; un factor 1000, 30 dB. Invertir la conversión es <code>P_salida/P_entrada = 10^(dB/10)</code>. Un error frecuente es usar 10 en lugar de 20 para tensiones, o aplicar la fórmula directamente a una SNR ya expresada en dB.</p>

<h4>Alteraciones de la transmisión</h4>
<ul>
  <li><strong>Atenución</strong>: la señal pierde potencia con la distancia; se compensa con repetidores o amplificadores.</li>
  <li><strong>Distorsión</strong>: distintas frecuencias viajan a distinta velocidad y la forma de onda se deforma.</li>
  <li><strong>Ruido</strong>: energía aleatoria (térmico, impulsivo, de intermodulación) que se suma a la señal.</li>
  <li><strong>Interferencia</strong>: señal ajena en la misma banda.</li>
  <li><strong>Diafonía</strong> (<em>crosstalk</em>): acoplamiento entre pares cercanos. NEXT es la diafonía en el extremo cercano; FEXT, en el extremo lejano.</li>
  <li><strong>Retardo de propagación</strong>: <code>d/v</code>, donde <code>v</code> es la velocidad de la señal en el medio (≈ 2×10^8 m/s en cobre y fibra).</li>
</ul>

<h4>Medios de transmisión</h4>
<table>
  <tr><th>Medio</th><th>Ventaja</th><th>Limitación típica</th></tr>
  <tr><td>Par trenzado (UTP/STP)</td><td>Barato, fácil de instalar, Cat 5e/6 para 1–10 Gbps</td><td>Sensible a interferencia; distancia limitada (100 m)</td></tr>
  <tr><td>Cable coaxial</td><td>Mayor inmunidad y ancho de banda que el par</td><td>Más rígido y caro; menos usado en LAN modernas</td></tr>
  <tr><td>Fibra óptica</td><td>Enorme ancho de banda, inmune a interferencia electromagnética, larga distancia</td><td>Costo de instalación y equipos; radio de curvatura</td></tr>
  <tr><td>Radio / Wi-Fi</td><td>Movilidad, sin cableado</td><td>Comparte medio, interferencia, menor seguridad física</td></tr>
  <tr><td>Microondas / satélite</td><td>Cobertura geográfica, enlaces punto a punto</td><td>Requiere línea de vista; latencia del satélite</td></tr>
</table>
<p>La fibra <strong>monomodo</strong> tiene un núcleo estrecho y transmite un solo modo, lo que reduce la dispersión y permite distancias muy largas. La <strong>multimodo</strong> tiene un núcleo mayor, es más barata de conectar y se usa en distancias cortas. El <strong>cableado estructurado</strong> (EIA/TIA 568 para cableado, 569 para rutas y espacios, 606 para etiquetado) estandariza cómo se instala y documenta una LAN.</p>

<h4>Equipos de interconexión de capa física</h4>
<p>Un <strong>repetidor</strong> regenera la señal y extiende el alcance; un <strong>hub</strong> es un repetidor multipuerto que repite lo que recibe en todos los puertos. Ambos trabajan en capa 1 y no filtran tráfico: todos los puertos comparten el mismo dominio de colisión. Un switch (capa 2) y un router (capa 3) resuelven problemas distintos, que se estudian más adelante.</p>

<h4>Qué se evalúa</h4>
<ul>
  <li>Calcular capacidad con Nyquist y Shannon y elegir el límite aplicable.</li>
  <li>Convertir dB a relación lineal y viceversa.</li>
  <li>Relacionar cada alteración con su causa y su mitigación.</li>
  <li>Elegir medio para un requisito de distancia, velocidad e inmunidad.</li>
</ul>
      `,
      keyPoints: [
        "Nyquist: C = 2B log2(M), canal ideal sin ruido.",
        "Shannon: C = B log2(1 + S/N), con S/N en lineal.",
        "dB de potencia: 10 log10(P1/P2); de tensión: 20 log10(V1/V2).",
        "Atenuación, distorsión, ruido y diafonía son alteraciones distintas.",
        "Fibra monomodo para larga distancia; multimodo para distancias cortas."
      ],
      traps: [
        "Usar la SNR en dB dentro de Shannon sin convertir a lineal.",
        "Aplicar Nyquist y Shannon y quedarse con el mayor: el sistema real está limitado por el menor.",
        "Confundir baudios con bits por segundo: solo coinciden si cada símbolo lleva un bit."
      ],
      resources: [
        { type: "libro", title: "Computer Networking: A Top-Down Approach", author: "Kurose y Ross", note: "Capítulo 2: señales, Nyquist, Shannon, medios y retardo.", url: "https://gaia.cs.umass.edu/kurose_ross/" },
        { type: "libro", title: "Data Communications and Networking", author: "Behrouz A. Forouzan", note: "Explicaciones muy visuales de modulación, dB y medios.", url: "" },
        { type: "libro", title: "Computer Networks", author: "Tanenbaum", note: "Capítulo de capa física con tratamiento detallado de medios y ruido.", url: "" },
        { type: "video", title: "Signals and Channels (clases)", author: "Stanford CS144", note: "Conexión entre ancho de banda, ruido y tasa de bits.", url: "https://cs144.github.io/" }
      ],
      quiz: [
        { q: "Un canal de 4 kHz sin ruido usa 16 niveles. ¿Capacidad según Nyquist?", options: ["8 kbps", "16 kbps", "32 kbps", "64 kbps"], answer: 2, explain: "C = 2 × 4000 × log2(16) = 8000 × 4 = 32 000 bps." },
        { q: "Una SNR de 20 dB equivale a una relación lineal de potencia de:", options: ["20", "100", "200", "1000"], answer: 1, explain: "S/N = 10^(20/10) = 100." },
        { q: "¿Qué fórmula describe la capacidad de un canal con ruido?", options: ["C = 2B log2(M)", "C = B log2(1 + S/N)", "C = R × RTT", "C = L/R"], answer: 1, explain: "Es el teorema de Shannon; Nyquist aplica al canal ideal sin ruido." },
        { q: "La diafonía en el extremo cercano se denomina:", options: ["FEXT", "NEXT", "SNR", "BDP"], answer: 1, explain: "NEXT (near-end crosstalk) ocurre en el extremo del transmisor; FEXT en el extremo lejano." },
        { q: "¿Qué medio ofrece mayor inmunidad a la interferencia electromagnética?", options: ["Par trenzado UTP", "Coaxial", "Fibra óptica", "Radio"], answer: 2, explain: "La fibra transmite luz y no conduce señales eléctricas, por lo que no le afecta la interferencia electromagnética." }
      ]
    },
    {
      id: "red-m3",
      title: "Enlace de datos: entramado, CRC, Hamming y ARQ",
      level: "intermedio",
      hours: 5,
      objectives: [
        "Explicar el entramado y el relleno de bits con un ejemplo.",
        "Calcular el CRC de una trama y construir un código de Hamming.",
        "Derivar la utilización de stop-and-wait y de ventana deslizante.",
        "Comparar Go-Back-N y Selective Repeat y elegir el tamaño de ventana correcto."
      ],
      lesson: `
<h4>Qué hace la capa de enlace</h4>
<p>La capa de enlace convierte un flujo de bits en <strong>tramas</strong> con límites claros, detecta errores, controla el flujo para no desbordar al receptor y, en algunos protocolos, corrige errores. Trabaja entre dos nodos directamente conectados: no conoce la ruta completa, solo el siguiente salto. Sus unidades son la trama y, dentro de ella, los bits de datos y control.</p>

<h4>Entramado y relleno de bits</h4>
<p>Para saber dónde empieza y termina una trama se usa una bandera. En HDLC la bandera es <code>01111110</code>. Si los datos contienen esa secuencia, el receptor la confundiría con el fin de trama. La solución es el <strong>relleno de bits</strong>: el emisor inserta un 0 después de cinco 1 consecutivos; el receptor elimina ese 0 tras cinco 1. Ejemplo:</p>
<pre><code>Datos:    1 1 1 1 1 0 1 1 1 1 1
Relleno:  1 1 1 1 1 0 0 1 1 1 1 1 0</code></pre>
<p>El relleno de bytes usa un carácter de escape (por ejemplo, ESC) antes del byte especial. Ambos métodos resuelven el mismo problema: la transparencia de los datos.</p>

<h4>Detección y corrección de errores</h4>
<p>Un código de detección añade redundancia para que el receptor descubra que algo cambió. Un código de corrección añade suficiente redundancia para reconstruir el dato. La paridad simple detecta un número impar de bits erróneos, pero no dos. El checksum suma palabras y es sencillo, pero débil. El CRC es el estándar en enlaces porque detecta muy bien las ráfagas.</p>
<h4>CRC: división polinómica</h4>
<p>El mensaje se trata como un polinomio binario. Se multiplica por <code>x^r</code> (se añaden <code>r</code> ceros), se divide por el polinomio generador <code>G(x)</code> de grado <code>r</code> y se envía el resto. El receptor divide lo recibido por el mismo <code>G(x)</code>; si el resto no es cero, hubo error.</p>
<pre><code>Mensaje:     1101
Generador:   1011  (x^3 + x + 1, grado 3)
Añadir 000:  1101000
Dividir entre 1011:
  1101000 ÷ 1011 = resto 001
Trama enviada: 1101 001</code></pre>
<p>El CRC con <code>r</code> bits detecta todas las ráfagas de error de longitud menor o igual a <code>r</code>, y muchas más largas con alta probabilidad. No corrige: si el resto no es cero, se descarta y se pide retransmisión.</p>

<h4>Código de Hamming</h4>
<p>Los bits de paridad se colocan en posiciones que son potencias de 2 (1, 2, 4, 8, …). Para <code>m</code> bits de datos hacen falta <code>r</code> bits de paridad que cumplan:</p>
<pre><code>2^r ≥ m + r + 1</code></pre>
<div class="callout"><div class="ct">De dónde sale</div><p>El receptor calcula <code>r</code> bits de síndrome. Con <code>r</code> bits se pueden representar <code>2^r</code> patrones: uno para «sin error» y uno por cada una de las <code>m+r</code> posiciones posibles. De ahí la desigualdad. Para <code>m=4</code>, <code>r=3</code> cumple <code>8 ≥ 8</code>; con <code>r=2</code> solo habría 4 patrones, insuficientes.</p></div>
<p>Ejemplo con datos <code>1011</code> (m=4, r=3). Posiciones 1…7; paridad en 1, 2 y 4:</p>
<table>
  <tr><th>Posición</th><th>1 (p1)</th><th>2 (p2)</th><th>3 (d1)</th><th>4 (p4)</th><th>5 (d2)</th><th>6 (d3)</th><th>7 (d4)</th></tr>
  <tr><td>Bit</td><td>0</td><td>1</td><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td></tr>
</table>
<p>Si el bit 5 se invierte, el síndrome resulta <code>101</code> = 5, que señala exactamente la posición errónea. Por eso Hamming corrige un error simple.</p>

<h4>Control de flujo: stop-and-wait</h4>
<p>El emisor envía una trama y espera su ACK antes de enviar la siguiente. La utilización del enlace es:</p>
<pre><code>U = Tf / (Tf + 2Tp) = 1 / (1 + 2a),    a = Tp / Tf</code></pre>
<p>donde <code>Tf = L/R</code> es el tiempo de transmisión y <code>Tp</code> el de propagación en un sentido.</p>
<div class="callout"><div class="ct">De dónde sale</div><p>El ciclo completo dura la transmisión de la trama más la ida y vuelta de propagación. La fracción útil es el tiempo que se está transmitiendo dividido por el ciclo total. Si <code>Tp</code> es grande frente a <code>Tf</code>, el enlace pasa la mayor parte del tiempo esperando y la utilización se desploma.</p></div>
<p>Ejemplo. <code>R = 1 Mbps</code>, <code>L = 1000 bits</code>, distancia 2000 km, <code>v = 2×10^8 m/s</code>: <code>Tf = 1 ms</code>, <code>Tp = 10 ms</code>, <code>a = 10</code>, <code>U = 1/21 ≈ 4,8 %</code>. El enlace está casi siempre vacío.</p>

<h4>Ventana deslizante</h4>
<p>El emisor puede tener hasta <code>N</code> tramas sin confirmar. La utilización es:</p>
<pre><code>U = min(1, N / (1 + 2a))</code></pre>
<p>Con el ejemplo anterior, <code>N=7</code> da <code>U = 7/21 = 33,3 %</code>; <code>N=21</code> da 100 %. La ventana necesaria para llenar el enlace es <code>N ≥ 1 + 2a</code>, que es otra forma del BDP expresado en tramas.</p>

<h4>ARQ: qué se retransmite</h4>
<table>
  <tr><th>Protocolo</th><th>Qué hace</th><th>Ventana máxima</th></tr>
  <tr><td>Stop-and-wait ARQ</td><td>Una trama; si no llega ACK, retransmite</td><td>1</td></tr>
  <tr><td>Go-Back-N (GBN)</td><td>Retransmite desde la trama perdida; el receptor descarta las posteriores</td><td><code>2^k − 1</code></td></tr>
  <tr><td>Selective Repeat (SR)</td><td>Retransmite solo la perdida; el receptor guarda las posteriores</td><td><code>2^(k−1)</code></td></tr>
</table>
<p>Con <code>k</code> bits de número de secuencia hay <code>2^k</code> números. En GBN la ventana no puede ser <code>2^k</code> porque el receptor no distinguiría una trama nueva de una retransmisión vieja. En SR la ventana se limita a la mitad por la misma razón. Con <code>k=3</code>: GBN admite 7 y SR admite 4.</p>
<p>GBN es más simple y eficiente cuando los errores son raros; SR desperdicia menos ancho de banda cuando hay pérdidas frecuentes, a costa de buffers y lógica en el receptor.</p>

<h4>Protocolos WAN</h4>
<p>SDLC fue el protocolo de enlace de IBM; HDLC es su versión estandarizada y LAPB/LAPF son derivados usados en X.25 y frame relay. PPP es el protocolo punto a punto de Internet: define entramado, control de enlace (LCP) y autenticación; SLIP es su predecesor, más simple y sin negociación. X.25 y frame relay ofrecen conmutación de paquetes sobre enlaces WAN, con distinto grado de control de errores y velocidad.</p>

<h4>Qué se evalúa</h4>
<ul>
  <li>Calcular CRC y construir un código de Hamming con su síndrome.</li>
  <li>Derivar y aplicar <code>U</code> para stop-and-wait y ventana deslizante.</li>
  <li>Elegir el tamaño de ventana correcto para GBN y SR.</li>
  <li>Explicar el relleno de bits y por qué es necesario.</li>
</ul>
      `,
      keyPoints: [
        "El relleno de bits evita que los datos imiten la bandera de fin de trama.",
        "El CRC divide el mensaje por un generador; resto cero significa trama válida.",
        "Hamming: 2^r ≥ m+r+1; el síndrome identifica la posición del error.",
        "Stop-and-wait: U = 1/(1+2a); ventana: U = min(1, N/(1+2a)).",
        "GBN usa ventana 2^k−1; SR usa 2^(k−1)."
      ],
      traps: [
        "Confundir el grado del generador CRC con el número de bits de resto: son iguales.",
        "Usar la ventana máxima de GBN en SR o al revés.",
        "Olvidar que 2a usa el RTT completo: ida y vuelta, no solo un sentido."
      ],
      resources: [
        { type: "libro", title: "Computer Networking: A Top-Down Approach", author: "Kurose y Ross", note: "Capítulo 3: entramado, CRC, ARQ, GBN y SR con ejemplos.", url: "https://gaia.cs.umass.edu/kurose_ross/" },
        { type: "libro", title: "Data Communications and Networking", author: "Forouzan", note: "Hamming, CRC y control de flujo explicados paso a paso.", url: "" },
        { type: "libro", title: "Computer Networks", author: "Tanenbaum", note: "Protocolos de enlace y WAN con contexto histórico.", url: "" },
        { type: "video", title: "Reliable Transport (clases)", author: "Stanford CS144", note: "Construcción incremental de un protocolo confiable con ventanas.", url: "https://cs144.github.io/" }
      ],
      quiz: [
        { q: "¿Por qué se inserta un 0 tras cinco 1 consecutivos en HDLC?", options: ["Para sincronizar el reloj", "Para que los datos no contengan la bandera 01111110 y se confundan con el fin de trama", "Para comprimir", "Para calcular el CRC"], answer: 1, explain: "El relleno de bits garantiza que la bandera solo aparezca como delimitador real." },
        { q: "Con generador 1011 y mensaje 1101, ¿qué resto produce el CRC?", options: ["000", "001", "101", "111"], answer: 1, explain: "Al dividir 1101000 entre 1011 el resto es 001; la trama enviada es 1101001." },
        { q: "Para 4 bits de datos, ¿cuántos bits de paridad necesita un código de Hamming?", options: ["2", "3", "4", "5"], answer: 1, explain: "2^3 = 8 ≥ 4+3+1 = 8; con 2 bits solo hay 4 patrones, insuficientes." },
        { q: "Con a = 10 y ventana N = 7, ¿cuál es la utilización máxima?", options: ["4,8 %", "33,3 %", "70 %", "100 %"], answer: 1, explain: "U = min(1, 7/(1+20)) = 7/21 ≈ 33,3 %." },
        { q: "Con 3 bits de número de secuencia, ¿qué ventana máxima admite Selective Repeat?", options: ["3", "4", "7", "8"], answer: 1, explain: "SR usa 2^(k−1) = 2^2 = 4; GBN usaría 2^3−1 = 7." }
      ]
    },
    {
      id: "red-m4",
      title: "Control de acceso al medio: ALOHA, CSMA y Ethernet",
      level: "intermedio",
      hours: 5,
      objectives: [
        "Distinguir acceso controlado de acceso aleatorio y sus garantías.",
        "Calcular el throughput de ALOHA puro y ranurado.",
        "Derivar el tamaño mínimo de trama de CSMA/CD y explicar CSMA/CA.",
        "Describir el aprendizaje de un switch y la formación de dominios de colisión."
      ],
      lesson: `
<h4>El problema del medio compartido</h4>
<p>En una LAN clásica, varios nodos comparten el mismo medio físico. Si dos transmiten a la vez, las señales se superponen y se corrompen: es una <strong>colisión</strong>. La subcapa de control de acceso al medio (MAC) decide quién puede transmitir y cuándo. Hay dos familias: <strong>acceso controlado</strong>, donde un coordinador o un testigo concede turnos, y <strong>acceso aleatorio</strong>, donde cada nodo decide y las colisiones se resuelven después.</p>
<p>El modelo IEEE 802 divide la capa de enlace en dos subcapas: LLC (control lógico, independiente del medio) y MAC (control de acceso, específico del medio). Ethernet, Token Ring y Wi-Fi son estándares MAC distintos.</p>

<h4>Acceso controlado</h4>
<p>En <strong>polling</strong>, un maestro pregunta a cada estación si tiene datos. En <strong>token passing</strong>, un testigo circula por el anillo y solo quien lo posee transmite. La ventaja es que no hay colisiones y el retardo puede acotarse; el problema es la dependencia del maestro o del testigo, y el costo de mantener el orden cuando hay pocos nodos activos.</p>

<h4>ALOHA</h4>
<p>En ALOHA puro, un nodo transmite en cuanto tiene una trama. Si dos tramas se solapan, ambas se pierden. Si las llegadas siguen un proceso de Poisson con carga <code>G</code> tramas por tiempo de trama, la probabilidad de que una trama no sufra colisión es la probabilidad de que no llegue otra en su ventana vulnerable. En ALOHA puro esa ventana es <code>2T</code> (la trama puede chocar con una que empezó antes o con una que empieza después):</p>
<pre><code>S = G · e^(−2G)
Máximo en G = 0,5:  S = 0,5 · e^(−1) ≈ 0,184</code></pre>
<p>En ALOHA ranurado, las transmisiones solo empiezan en límites de ranura, así que la ventana vulnerable se reduce a <code>T</code>:</p>
<pre><code>S = G · e^(−G)
Máximo en G = 1:  S = e^(−1) ≈ 0,368</code></pre>
<div class="callout"><div class="ct">De dónde sale</div><p>Si las llegadas son Poisson con tasa <code>G</code> por tiempo de trama, la probabilidad de cero llegadas en una ventana de duración <code>w</code> es <code>e^(−G·w/T)</code>. Multiplicando por la carga útil <code>G</code> se obtiene el throughput. Duplicar la ventana de ALOHA puro de <code>T</code> a <code>2T</code> es lo que cambia el exponente de <code>−G</code> a <code>−2G</code> y reduce el máximo a la mitad.</p></div>

<h4>CSMA: escuchar antes de transmitir</h4>
<p>Carrier Sense Multiple Access añade una regla: antes de transmitir, se escucha el medio. Si está ocupado, se espera. Las variantes difieren en la espera:</p>
<ul>
  <li><strong>No persistente</strong>: si el medio está ocupado, espera un tiempo aleatorio y vuelve a intentar. Reduce colisiones y aumenta el retardo.</li>
  <li><strong>1-persistente</strong>: si está libre, transmite con probabilidad 1; si está ocupado, espera y transmite en cuanto se libera. Alta utilización, alta probabilidad de colisión.</li>
  <li><strong>p-persistente</strong>: transmite con probabilidad <code>p</code> cuando el medio está libre; si no, espera una ranura. Permite calibrar la agresividad.</li>
</ul>

<h4>CSMA/CD: detectar la colisión mientras se transmite</h4>
<p>Ethernet clásico usa CSMA/CD (Collision Detection): escucha, transmite y sigue escuchando. Si detecta una colisión, aborta, envía una señal de jam y espera un tiempo aleatorio (backoff exponencial). Para que la detección funcione, el emisor debe seguir transmitiendo hasta que la señal del nodo más lejano llegue de vuelta. El tiempo máximo de ida y vuelta es <code>2τ</code>, donde <code>τ</code> es la propagación en un sentido. Por tanto, la trama debe durar al menos ese tiempo:</p>
<pre><code>L_min = 2τ · R</code></pre>
<div class="callout"><div class="ct">De dónde sale</div><p>Si la trama termina antes de que llegue la señal de colisión, el emisor cree que todo fue bien y no puede retransmitir. Para garantizar la detección, el tiempo de transmisión <code>L/R</code> debe ser mayor o igual que el peor caso de ida y vuelta <code>2τ</code>. Despejando, <code>L ≥ 2τR</code>.</p></div>
<p>Ejemplo. 10 Mbps, distancia 2500 m, <code>v = 2×10^8 m/s</code>: <code>τ = 12,5 µs</code>, <code>L_min = 2 × 12,5×10^−6 × 10×10^6 = 250 bits</code>. Ethernet de 10 Mbps normalizó 512 bits para incluir márgenes y repetidores.</p>

<h4>CSMA/CA: evitar la colisión en inalámbrico</h4>
<p>En Wi-Fi no se puede detectar una colisión mientras se transmite con la misma facilidad que en cable, y el nodo oculto es un problema real. CSMA/CA (Collision Avoidance) usa intercambio de tramas: el emisor envía un RTS (Request to Send), el receptor responde CTS (Clear to Send) y los demás nodos se silencian durante el tiempo anunciado. Además se usa ACK por trama y backoff aleatorio. La idea es <strong>reservar el medio</strong> antes de transmitir, no detectar después.</p>

<h4>Ethernet y switches</h4>
<p>Una trama Ethernet tiene direcciones MAC de 48 bits (destino y origen), tipo/longitud, datos y FCS (CRC-32). La dirección de difusión es <code>FF:FF:FF:FF:FF:FF</code>. Un <strong>hub</strong> repite a todos los puertos: todos comparten un dominio de colisión. Un <strong>switch</strong> aprende qué MAC está en cada puerto mirando el origen de las tramas y reenvía solo al puerto correcto. Cada puerto es su propio dominio de colisión; todos siguen en el mismo dominio de difusión salvo que se usen VLAN.</p>
<table>
  <tr><th>Dispositivo</th><th>Capa</th><th>Filtra por</th><th>Dominio de colisión</th></tr>
  <tr><td>Hub / repetidor</td><td>1</td><td>Nada</td><td>Uno compartido</td></tr>
  <tr><td>Switch / bridge</td><td>2</td><td>MAC</td><td>Uno por puerto</td></tr>
  <tr><td>Router</td><td>3</td><td>IP</td><td>Uno por interfaz</td></tr>
</table>
<p>El <strong>spanning tree</strong> (STP) evita bucles cuando hay switches redundantes: bloquea puertos hasta formar un árbol sin ciclos. Sin él, una trama de difusión podría circular indefinidamente.</p>
<p>Token Ring y FDDI usan paso de testigo; Fast Ethernet y Gigabit Ethernet mantienen el formato de trama y cambian la velocidad y el medio. En full duplex no hay colisiones porque transmitir y recibir usan pares distintos, y CSMA/CD se desactiva.</p>

<h4>Qué se evalúa</h4>
<ul>
  <li>Calcular el throughput máximo de ALOHA y explicar la diferencia entre puro y ranurado.</li>
  <li>Derivar <code>L_min = 2τR</code> y aplicarlo a un enlace concreto.</li>
  <li>Explicar por qué Wi-Fi usa CSMA/CA y no CSMA/CD.</li>
  <li>Distinguir dominio de colisión de dominio de difusión.</li>
</ul>
      `,
      keyPoints: [
        "ALOHA puro: S = G e^(−2G), máximo 18,4 %; ranurado: S = G e^(−G), máximo 36,8 %.",
        "CSMA/CD exige L ≥ 2τR para detectar la colisión antes de terminar la trama.",
        "CSMA/CA reserva el medio con RTS/CTS porque no puede detectar colisiones con facilidad.",
        "Un switch aprende MAC por puerto y crea un dominio de colisión por puerto.",
        "STP elimina bucles en topologías redundantes de switches."
      ],
      traps: [
        "Usar la fórmula de ALOHA ranurado para ALOHA puro; el exponente cambia.",
        "Creer que un switch separa dominios de difusión: sin VLAN, no lo hace.",
        "Olvidar que en full duplex no hay CSMA/CD porque no hay medio compartido."
      ],
      resources: [
        { type: "libro", title: "Computer Networking: A Top-Down Approach", author: "Kurose y Ross", note: "Capítulo 6: ALOHA, CSMA, Ethernet y switches.", url: "https://gaia.cs.umass.edu/kurose_ross/" },
        { type: "libro", title: "Computer Networks", author: "Tanenbaum", note: "Subcapa MAC con ALOHA, CSMA/CD y estándares 802.", url: "" },
        { type: "libro", title: "Ethernet: The Definitive Guide", author: "Spurgeon y Zimmerman", note: "Detalle práctico de tramas, switches y dominios.", url: "" },
        { type: "video", title: "Link Layer (clases)", author: "Stanford CS144", note: "Acceso al medio y Ethernet desde la implementación.", url: "https://cs144.github.io/" }
      ],
      quiz: [
        { q: "¿Cuál es el throughput máximo teórico de ALOHA puro?", options: ["18,4 %", "36,8 %", "50 %", "100 %"], answer: 0, explain: "S = G e^(−2G) se maximiza en G=0,5 con 0,5e^−1 ≈ 0,184." },
        { q: "¿Por qué ALOHA ranurado mejora a ALOHA puro?", options: ["Porque usa más potencia", "Porque reduce la ventana vulnerable de 2T a T", "Porque elimina las colisiones", "Porque usa CRC"], answer: 1, explain: "Al empezar solo en ranuras, una trama no puede chocar con otra que empezó antes de su ranura; la ventana se reduce a T." },
        { q: "Un enlace de 100 Mbps tiene τ = 10 µs. ¿Trama mínima para CSMA/CD?", options: ["100 bits", "1000 bits", "2000 bits", "10 000 bits"], answer: 2, explain: "L_min = 2τR = 2 × 10×10^−6 × 100×10^6 = 2000 bits." },
        { q: "¿Qué dispositivo separa dominios de colisión pero no de difusión?", options: ["Hub", "Switch", "Router", "Repetidor"], answer: 1, explain: "El switch crea un dominio de colisión por puerto, pero las difusiones siguen llegando a todos salvo VLAN." },
        { q: "¿Para qué sirve RTS/CTS en CSMA/CA?", options: ["Para comprimir tramas", "Para reservar el medio y mitigar el nodo oculto", "Para calcular el CRC", "Para asignar direcciones IP"], answer: 1, explain: "El intercambio anuncia cuánto tiempo se usará el medio; los demás nodos se silencian y se reduce el nodo oculto." }
      ]
    },
    {
      id: "red-m5",
      title: "Capa de red: IPv4, subredes, fragmentación y ruteo",
      level: "avanzado",
      hours: 6,
      objectives: [
        "Calcular direcciones de red, máscaras, rangos y número de hosts de una subred.",
        "Explicar el reenvío, ARP, DHCP y NAT en el camino de un paquete.",
        "Fragmentar un datagrama IPv4 según la MTU con offsets correctos.",
        "Aplicar Dijkstra y vectores de distancia, y distinguir RIP, OSPF y BGP."
      ],
      lesson: `
<h4>Qué resuelve la capa de red</h4>
<p>La capa de enlace entrega tramas entre nodos directamente conectados. La capa de red entrega paquetes entre redes distintas, posiblemente a miles de kilómetros. Para eso necesita un direccionamiento lógico (IP) y un mecanismo para decidir el siguiente salto (ruteo). Su servicio en Internet es <strong>no orientado a conexión</strong> y de <strong>mejor esfuerzo</strong>: no garantiza entrega, orden ni latencia. Esa simplicidad es lo que permite que routers de todo el mundo interoperen.</p>

<h4>IPv4: direcciones y máscaras</h4>
<p>Una dirección IPv4 tiene 32 bits, escritos como cuatro octetos decimales. La máscara indica qué bits identifican la red y cuáles el host. La notación CIDR <code>/p</code> dice que los primeros <code>p</code> bits son de red. El número de direcciones utilizables es:</p>
<pre><code>hosts = 2^(32−p) − 2</code></pre>
<p>Se restan dos porque la primera dirección identifica la red y la última es de difusión.</p>
<div class="callout"><div class="ct">De dónde sale</div><p>Quedan <code>32−p</code> bits para hosts, es decir, <code>2^(32−p)</code> combinaciones. La dirección con todos los bits de host en 0 se reserva para la red y la de todos en 1 para broadcast; ninguna se asigna a una interfaz. De ahí el −2.</p></div>
<p>Ejemplo. <code>192.168.10.0/26</code>: <code>2^(32−26) − 2 = 2^6 − 2 = 62</code> hosts. El bloque tiene 64 direcciones: <code>.0</code> red, <code>.1</code>–<code>.62</code> hosts, <code>.63</code> broadcast. Las subredes siguientes empiezan en <code>.64</code>, <code>.128</code> y <code>.192</code>.</p>
<p>Otro ejemplo. <code>172.16.0.0/22</code>: <code>2^10 − 2 = 1022</code> hosts; el bloque abarca <code>172.16.0.0</code>–<code>172.16.3.255</code>, porque el tercer octeto avanza de 4 en 4.</p>

<h4>Reenvío, ARP, DHCP y NAT</h4>
<p>Cuando un host envía a una IP que no está en su subred, la envía a su <strong>puerta de enlace</strong>. Para construir la trama necesita la MAC del siguiente salto, que obtiene con <strong>ARP</strong> (pregunta «¿quién tiene esta IP?» y recibe la MAC). <strong>DHCP</strong> asigna automáticamente IP, máscara, puerta de enlace y DNS. <strong>NAT</strong> traduce direcciones privadas a una pública y mantiene una tabla de puertos para distinguir conexiones; permite que muchos hosts compartan una IP, a costa de romper la conectividad entrante directa.</p>
<p>El reenvío usa <strong>coincidencia de prefijo más larga</strong>: si varias rutas coinciden, gana la máscara más específica. Una ruta por defecto <code>0.0.0.0/0</code> coincide con todo, pero pierde frente a cualquier prefijo más largo.</p>

<h4>Fragmentación IPv4</h4>
<p>Si un datagrama es mayor que la MTU del enlace, el router lo fragmenta. Cada fragmento lleva el mismo identificador, un desplazamiento medido en unidades de 8 bytes y el bit MF (More Fragments) mientras queden datos. El último fragmento lleva MF=0. El tamaño de datos de cada fragmento, salvo el último, debe ser múltiplo de 8.</p>
<p>Ejemplo. Datagrama de 4000 bytes (20 de cabecera + 3980 de datos), MTU 1500. Caben <code>1500−20 = 1480</code> bytes de datos por fragmento:</p>
<pre><code>Fragmento 1: datos 1480, offset 0,    MF=1
Fragmento 2: datos 1480, offset 185,  MF=1
Fragmento 3: datos 1020, offset 370,  MF=0</code></pre>
<p>Los offsets se dividen entre 8: <code>1480/8=185</code>, <code>2960/8=370</code>. Un error clásico es poner el offset en bytes en lugar de unidades de 8.</p>

<h4>Ruteo: estado de enlace</h4>
<p>En <strong>link-state</strong>, cada router conoce la topología completa (inunda sus enlaces) y ejecuta Dijkstra para calcular el árbol de caminos mínimos. Ejemplo con nodos A, B, C, D y costos A-B=1, A-C=4, B-C=2, B-D=5, C-D=1:</p>
<pre><code>Inicio: A=0; B,C,D=∞
Visitar A: B=1, C=4
Visitar B: C=min(4, 1+2)=3
Visitar C: D=min(∞, 3+1)=4
Resultado: A=0, B=1, C=3, D=4</code></pre>
<p>OSPF es el protocolo link-state de intradominio más usado. Inunda información de estado de enlace y converge rápido, a costa de más memoria y CPU.</p>

<h4>Ruteo: vectores de distancia</h4>
<p>En <strong>distance vector</strong>, cada router conoce solo a sus vecinos y sus distancias. Periódicamente intercambia su tabla y aplica la ecuación de Bellman-Ford:</p>
<pre><code>D_x(y) = min_v { c(x,v) + D_v(y) }</code></pre>
<p>Cada router prueba todos los vecinos <code>v</code>: costo del enlace hasta <code>v</code> más la distancia que <code>v</code> anuncia hacia <code>y</code>. El mínimo es su nueva distancia. RIP usa este esquema con métrica de saltos (máximo 15).</p>
<p>El problema clásico es el <strong>conteo hasta infinito</strong>: cuando un enlace falla, los routers pueden intercambiarse rutas obsoletas y aumentar la métrica poco a poco. Las mitigaciones son split horizon (no anunciar una ruta por la interfaz por la que se aprendió), poison reverse y temporizadores. BGP, el protocolo entre sistemas autónomos, no usa distancia sino políticas y atributos de camino; es interdominio, no intradominio.</p>

<h4>IPv6</h4>
<p>IPv6 usa 128 bits, lo que elimina la escasez de direcciones, y una cabecera fija de 40 bytes. Los routers no fragmentan: si un paquete es demasiado grande, devuelven ICMPv6 «Packet Too Big» y el origen ajusta. La transición se hace con doble pila (IPv4 e IPv6 a la vez), túneles y traducción. IPv6 no tiene broadcast; usa multicast y anycast.</p>
<p><strong>Multicast</strong> permite enviar a un grupo; IGMP gestiona la pertenencia en IPv4 y MLD en IPv6. <strong>RSVP</strong> reserva recursos por flujo y <strong>DiffServ</strong> marca clases de tráfico para dar prioridad sin reserva por flujo. Son dos enfoques distintos de QoS: reserva explícita frente a priorización agregada.</p>

<h4>Qué se evalúa</h4>
<ul>
  <li>Calcular máscara, red, broadcast y hosts de una subred.</li>
  <li>Fragmentar un datagrama con offsets y MF correctos.</li>
  <li>Ejecutar Dijkstra paso a paso y explicar Bellman-Ford.</li>
  <li>Distinguir RIP, OSPF y BGP por alcance y algoritmo.</li>
</ul>
      `,
      keyPoints: [
        "Hosts utilizables = 2^(32−p) − 2; se restan red y broadcast.",
        "El reenvío usa la coincidencia de prefijo más larga.",
        "Fragmentación: offsets en unidades de 8 bytes; MF=0 en el último.",
        "Link-state usa Dijkstra; distance vector usa Bellman-Ford.",
        "OSPF es intradominio; BGP es interdominio y basado en políticas."
      ],
      traps: [
        "Poner el offset de fragmentación en bytes en lugar de unidades de 8.",
        "Restar 2 en una subred /31 o /32, donde la regla cambia.",
        "Confundir OSPF (link-state) con RIP (distance vector)."
      ],
      resources: [
        { type: "libro", title: "Computer Networking: A Top-Down Approach", author: "Kurose y Ross", note: "Capítulo 5: IPv4, subredes, Dijkstra, OSPF, BGP e IPv6.", url: "https://gaia.cs.umass.edu/kurose_ross/" },
        { type: "libro", title: "TCP/IP Illustrated, Volume 1", author: "Stevens", note: "Referencia detallada de cabeceras, ARP, IP y fragmentación.", url: "" },
        { type: "libro", title: "Computer Networks", author: "Tanenbaum", note: "Algoritmos de ruteo y comparación de protocolos.", url: "" },
        { type: "video", title: "IP and Routing (clases)", author: "Stanford CS144", note: "Direccionamiento, reenvío y construcción de una tabla de rutas.", url: "https://cs144.github.io/" }
      ],
      quiz: [
        { q: "¿Cuántos hosts utilizables tiene 192.168.1.0/27?", options: ["30", "32", "62", "126"], answer: 0, explain: "2^(32−27) − 2 = 2^5 − 2 = 30." },
        { q: "Un datagrama de 4000 bytes con MTU 1500 se fragmenta. ¿Qué offset lleva el segundo fragmento?", options: ["1480", "185", "370", "2960"], answer: 1, explain: "El primer fragmento lleva 1480 bytes de datos; el offset se expresa en unidades de 8: 1480/8 = 185." },
        { q: "¿Qué algoritmo usa OSPF?", options: ["Bellman-Ford", "Dijkstra", "Prim", "Floyd-Warshall"], answer: 1, explain: "OSPF es link-state y calcula el árbol de caminos mínimos con Dijkstra." },
        { q: "¿Qué significa que el reenvío use la coincidencia de prefijo más larga?", options: ["Que gana la ruta con más saltos", "Que gana la ruta más específica entre las que coinciden", "Que gana la ruta más antigua", "Que se ignora la máscara"], answer: 1, explain: "Si varias rutas coinciden, se elige la de prefijo más largo, es decir, la más específica." },
        { q: "¿Qué protocolo de ruteo es interdominio y basado en políticas?", options: ["RIP", "OSPF", "BGP", "IGMP"], answer: 2, explain: "BGP conecta sistemas autónomos y decide por atributos y políticas, no solo por métrica." }
      ]
    },
    {
      id: "red-m6",
      title: "Transporte: UDP, TCP, congestión y simulación",
      level: "avanzado",
      hours: 6,
      objectives: [
        "Distinguir los servicios de UDP y TCP y el multiplexado por puertos.",
        "Calcular el RTO de TCP a partir de SRTT y RTTVAR.",
        "Explicar control de flujo, control de congestión y equidad.",
        "Usar métricas de cola y simulación para evaluar el rendimiento de una red."
      ],
      lesson: `
<h4>La capa de transporte</h4>
<p>La capa de red entrega paquetes entre hosts; la de transporte los entrega entre <strong>procesos</strong>. Para eso usa puertos: el par (IP origen, puerto origen, IP destino, puerto destino) identifica una conexión. El multiplexado permite que varios procesos compartan la misma IP; el demultiplexado entrega cada segmento al socket correcto.</p>
<p><strong>UDP</strong> es mínimo: puertos, longitud y checksum. No hay conexión, confirmaciones ni orden. Se usa para DNS, voz, video y juegos, donde llegar tarde es peor que perder un paquete. <strong>TCP</strong> ofrece un flujo de bytes confiable, ordenado y con control de flujo y congestión. Es la base de HTTP, correo y SSH.</p>

<h4>TCP: conexión y segmentos</h4>
<p>La conexión se establece con tres mensajes (three-way handshake): el cliente envía SYN con su número inicial; el servidor responde SYN-ACK con el suyo y confirma el del cliente; el cliente envía ACK. A partir de ahí, cada lado mantiene números de secuencia y de confirmación. La cabecera TCP mínima tiene 20 bytes e incluye puertos, secuencia, ACK, flags, ventana, checksum y puntero urgente.</p>
<p>La <strong>ventana anunciada</strong> (<code>rwnd</code>) es el control de flujo: el receptor dice cuántos bytes puede aceptar sin desbordarse. La <strong>ventana de congestión</strong> (<code>cwnd</code>) la calcula el emisor según la red. El emisor puede tener en vuelo el mínimo de ambas.</p>

<h4>Estimación del RTT y timeout</h4>
<p>TCP no puede usar un timeout fijo: el RTT varía. Jacobson/Karels propusieron suavizar la media y la desviación:</p>
<pre><code>SRTT   = (1 − α)·SRTT + α·RTT_muestra        α = 1/8
RTTVAR = (1 − β)·RTTVAR + β·|SRTT − RTT_muestra|   β = 1/4
RTO    = SRTT + 4·RTTVAR</code></pre>
<div class="callout"><div class="ct">De dónde sale</div><p><code>SRTT</code> es una media exponencial del RTT: pesa más lo reciente pero no reacciona de golpe a un pico. <code>RTTVAR</code> mide la variabilidad con la desviación absoluta media. El timeout se fija en la media más cuatro desviaciones para cubrir la mayoría de las variaciones sin esperar demasiado. Es la misma lógica que un intervalo de confianza, aplicada a un sistema que no puede medir la distribución completa.</p></div>
<p>Ejemplo. <code>SRTT = 100 ms</code>, <code>RTTVAR = 50 ms</code>, nueva muestra 120 ms:</p>
<pre><code>SRTT   = 0,875·100 + 0,125·120 = 102,5 ms
RTTVAR = 0,75·50 + 0,25·|102,5−120| = 37,5 + 4,375 = 41,875 ms
RTO    = 102,5 + 4·41,875 = 270 ms</code></pre>
<p>Si el RTO expira, se retransmite y se aplica backoff exponencial: el siguiente timeout se duplica. Además, TCP usa <strong>fast retransmit</strong>: si recibe tres ACK duplicados, retransmite sin esperar el timeout, porque los duplicados indican que un segmento se perdió pero los posteriores están llegando.</p>

<h4>Control de flujo y throughput</h4>
<p>La ventana limita cuántos datos pueden estar sin confirmar. Si la ventana es <code>W</code> bytes y el RTT es <code>RTT</code>, el throughput máximo es:</p>
<pre><code>throughput ≤ W / RTT</code></pre>
<p>Ejemplo. Ventana de 64 KiB y RTT de 100 ms: <code>65536 / 0,1 = 655 360 B/s ≈ 5,24 Mbps</code>. Aunque el enlace sea de 1 Gbps, sin una ventana mayor el flujo no lo aprovecha. Es el mismo BDP del módulo 1, ahora en bytes.</p>

<h4>Control de congestión</h4>
<p>El control de flujo protege al receptor; el de congestión protege a la red. TCP usa AIMD (Additive Increase, Multiplicative Decrease):</p>
<ul>
  <li><strong>Slow start</strong>: <code>cwnd</code> empieza pequeña y se duplica cada RTT hasta el umbral <code>ssthresh</code>.</li>
  <li><strong>Congestion avoidance</strong>: a partir del umbral, crece linealmente (un MSS por RTT).</li>
  <li><strong>Pérdida por timeout</strong>: <code>ssthresh = cwnd/2</code>, <code>cwnd = 1 MSS</code>, vuelve a slow start.</li>
  <li><strong>Pérdida por triple ACK duplicado</strong>: fast retransmit y fast recovery; <code>ssthresh = cwnd/2</code>, <code>cwnd = ssthresh + 3 MSS</code>.</li>
</ul>
<p>La intuición: crecer despacio para sondear la capacidad, retroceder mucho ante una pérdida para aliviar la congestión. El resultado es un diente de sierra. La aproximación de Mathis relaciona throughput con la tasa de pérdida <code>p</code>:</p>
<pre><code>BW ≈ (MSS / RTT) · (1,22 / √p)</code></pre>
<p>Ejemplo. MSS 1460 bytes, RTT 100 ms, <code>p = 0,01</code>: <code>BW ≈ (1460/0,1) × 12,2 ≈ 178 120 B/s ≈ 1,42 Mbps</code>. Es una aproximación, no una garantía, pero explica por qué la pérdida reduce tanto el rendimiento.</p>

<h4>Equidad</h4>
<p>Un protocolo es justo si los flujos que comparten un cuello de botella reciben una porción razonable. El índice de Jain mide la equidad de un reparto:</p>
<pre><code>J = (Σ x_i)^2 / (n · Σ x_i^2)</code></pre>
<p><code>J=1</code> significa reparto perfectamente igual; valores menores indican desigualdad. Ejemplo con dos flujos de 1 y 3 Mbps: <code>J = (4)^2 / (2 × (1+9)) = 16/20 = 0,8</code>. TCP tiende a la equidad porque AIMD reduce más a quien más ocupa, pero no la garantiza con RTT distintos ni con flujos UDP que no reducen.</p>

<h4>Colas y simulación</h4>
<p>Para evaluar una red se usan métricas: throughput, retardo extremo a extremo, pérdida, jitter y utilización. Un modelo simple es la cola M/M/1 (llegadas Poisson, servicio exponencial, un servidor):</p>
<pre><code>ρ = λ / μ
L = ρ / (1 − ρ)          (paquetes en el sistema)
W = 1 / (μ − λ)          (tiempo medio en el sistema)
Lq = ρ^2 / (1 − ρ)       (paquetes en cola)</code></pre>
<p>Ejemplo. <code>λ = 80 paquetes/s</code>, <code>μ = 100 paquetes/s</code>: <code>ρ = 0,8</code>, <code>L = 4</code>, <code>W = 1/20 = 50 ms</code>, <code>Lq = 3,2</code>. Al acercarse <code>ρ</code> a 1, la cola y el retardo crecen sin límite.</p>
<p>Los simuladores de red (NS-2/NS-3, OPNET) reproducen este comportamiento con eventos discretos: avanzan el reloj de evento en evento, no en pasos fijos. Sirven para comparar protocolos y configuraciones sin montar la red física. La clave metodológica es definir bien la carga, la topología, las métricas y el intervalo de confianza; una simulación sin repeticiones ni intervalos no demuestra nada.</p>

<h4>Qué se evalúa</h4>
<ul>
  <li>Calcular RTO con SRTT y RTTVAR, y explicar el backoff.</li>
  <li>Relacionar ventana, RTT y throughput.</li>
  <li>Describir slow start, AIMD y la reacción a pérdidas.</li>
  <li>Calcular métricas de M/M/1 y explicar para qué sirve simular.</li>
</ul>
      `,
      keyPoints: [
        "TCP ofrece flujo confiable y ordenado; UDP no ofrece nada de eso.",
        "RTO = SRTT + 4·RTTVAR; SRTT y RTTVAR se actualizan con medias exponenciales.",
        "Throughput ≤ ventana/RTT: la ventana debe cubrir el BDP.",
        "AIMD: crece lineal, reduce a la mitad; slow start duplica por RTT.",
        "M/M/1: ρ=λ/μ, L=ρ/(1−ρ), W=1/(μ−λ)."
      ],
      traps: [
        "Confundir control de flujo (receptor) con control de congestión (red).",
        "Usar la ventana anunciada como si fuera la de congestión: el emisor usa el mínimo.",
        "Aplicar M/M/1 con ρ ≥ 1: el sistema no es estable y las fórmulas no valen."
      ],
      resources: [
        { type: "libro", title: "Computer Networking: A Top-Down Approach", author: "Kurose y Ross", note: "Capítulo 3: UDP, TCP, RTT, control de flujo y congestión.", url: "https://gaia.cs.umass.edu/kurose_ross/" },
        { type: "libro", title: "TCP/IP Illustrated, Volume 1", author: "Stevens", note: "Tramas, handshake, retransmisiones y temporizadores reales.", url: "" },
        { type: "libro", title: "Data Networks", author: "Bertsekas y Gallager", note: "Fundamentos de colas y control de congestión.", url: "" },
        { type: "video", title: "Congestion Control (clases)", author: "Stanford CS144", note: "Implementación de control de congestión y ventanas.", url: "https://cs144.github.io/" }
      ],
      quiz: [
        { q: "Con SRTT = 200 ms y RTTVAR = 25 ms, ¿cuál es el RTO?", options: ["225 ms", "250 ms", "300 ms", "400 ms"], answer: 2, explain: "RTO = SRTT + 4·RTTVAR = 200 + 100 = 300 ms." },
        { q: "Una ventana de 32 KiB con RTT de 50 ms permite un throughput máximo de:", options: ["655 kbps", "5,24 Mbps", "32 Mbps", "1,6 Mbps"], answer: 1, explain: "32768 / 0,05 = 655 360 B/s ≈ 5,24 Mbps." },
        { q: "¿Qué hace TCP al recibir tres ACK duplicados?", options: ["Cierra la conexión", "Retransmite el segmento perdido sin esperar el timeout", "Duplica la ventana", "Ignora los ACK"], answer: 1, explain: "Es fast retransmit: los duplicados indican pérdida, pero los posteriores llegan." },
        { q: "¿Qué protege el control de flujo de TCP?", options: ["La red de la congestión", "Al receptor de un desbordamiento", "El enlace de colisiones", "El router de bucles"], answer: 1, explain: "La ventana anunciada limita lo que el emisor envía para no desbordar el buffer del receptor." },
        { q: "Con λ = 80 y μ = 100, ¿cuál es el tiempo medio en el sistema M/M/1?", options: ["20 ms", "50 ms", "80 ms", "100 ms"], answer: 1, explain: "W = 1/(μ−λ) = 1/20 s = 50 ms." }
      ]
    }
  ],
  books: [
    { type: "libro", title: "Computer Networking: A Top-Down Approach", author: "Kurose y Ross", note: "El texto base del curso oficial, con ejemplos y problemas de cada capa.", url: "https://gaia.cs.umass.edu/kurose_ross/" },
    { type: "libro", title: "Computer Networks", author: "Andrew S. Tanenbaum", note: "Referencia completa y clásica de todas las capas y protocolos.", url: "" },
    { type: "libro", title: "Computer Networks: A Systems Approach", author: "Peterson y Davie", note: "Diseño de protocolos desde la perspectiva de sistemas.", url: "" },
    { type: "libro", title: "TCP/IP Illustrated, Volume 1", author: "W. Richard Stevens", note: "Detalle de cabeceras y comportamiento real de IP, TCP y UDP.", url: "" },
    { type: "libro", title: "Data Communications and Networking", author: "Forouzan", note: "Explicaciones visuales de capa física, CRC, Hamming y LAN.", url: "" },
    { type: "libro", title: "Data Networks", author: "Bertsekas y Gallager", note: "Colas, control de congestión y fundamentos matemáticos.", url: "" }
  ],
  videos: [
    { type: "video", title: "Introduction to Computer Networking (CS144)", author: "Stanford", note: "Curso completo con laboratorios de implementación de TCP.", url: "https://cs144.github.io/" },
    { type: "video", title: "Computer Networking (clases)", author: "Kurose y Ross", note: "Videos complementarios del libro, por capítulo.", url: "https://gaia.cs.umass.edu/kurose_ross/" },
    { type: "video", title: "Wireshark tutorials", author: "Wireshark Foundation", note: "Captura y análisis real de tramas, ARP, IP y TCP.", url: "https://www.wireshark.org/" }
  ],
  courses: [
    { type: "curso", title: "Computer Networking", author: "Stanford CS144", note: "Curso abierto con laboratorios; refuerza el recorrido completo de una conexión.", url: "https://cs144.github.io/" }
  ]
});