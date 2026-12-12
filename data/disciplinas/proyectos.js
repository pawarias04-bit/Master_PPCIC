/* ============================================================
   Disciplina 4 — Administración de proyectos
   ============================================================ */
window.CURRICULUM = window.CURRICULUM || { meta: {}, disciplines: [] };
window.CURRICULUM.disciplines.push({
  id: "proyectos",
  name: "Administración de proyectos",
  short: "Proyectos",
  icon: "📅",
  color: "#8b7dff",
  blurb: "Planificación, estimación, riesgo y dirección de equipos. La parte del programa que evalúa si puedes llevar un proyecto complejo con plazos exigentes sin perder el control.",
  why: "El perfil de egreso menciona explícitamente 'desarrollar proyectos complejos con plazos demandantes'. En el examen se combinan definiciones precisas (triple restricción, tipos de contrato, técnicas de estimación) con cálculo concreto de camino crítico, PERT y valor ganado. Lo segundo se aprende practicando; lo primero, ordenando vocabulario.",
  guide: "Dedica tiempo al camino crítico y al valor ganado: son los dos bloques donde el examen pone números y donde un error de concepto se paga entero. El resto del área es vocabulario con criterio, que se asienta mejor si lo aplicas a un proyecto real tuyo.",
  route: [
    { title: "Marcos y alcance", detail: "Vocabulario de PMI, triple restricción y gestión del alcance. La base conceptual." },
    { title: "Tiempo y coste", detail: "Estimación, PERT, CPM, holguras y valor ganado. El bloque cuantitativo, el de más puntos." },
    { title: "Riesgo y calidad", detail: "Identificación, análisis y respuesta; aseguramiento frente a control de calidad." },
    { title: "Personas y agilidad", detail: "Equipos, liderazgo situacional, marcos ágiles, métricas de flujo y escalado." },
    { title: "Comunicación y gobernanza", detail: "Interesados, matrices de responsabilidad, PMO y escalado. Donde se pierden los proyectos bien planificados." },
    { title: "Viabilidad económica", detail: "VPN, TIR, coste de oportunidad y selección de portafolio. Decidir con números y no con entusiasmo." },
    { title: "Gestión del cambio", detail: "Kotter, ADKAR, cultura de Schein y adopción. Por qué un sistema correcto que nadie usa es un fracaso." },
    { title: "Negociación y liderazgo", detail: "Negociación por intereses, estilos de conflicto, equipos distribuidos y motivación." }
  ],
  modules: [
    {
      id: "py-m1",
      title: "Marcos de gestión, ciclo de vida y gestión del alcance",
      level: "base",
      hours: 4,
      objectives: [
        "Explicar la triple restricción y cómo interactúan alcance, tiempo, costo y calidad.",
        "Distinguir proyecto de operación y de programa y portafolio.",
        "Aplicar los procesos de gestión del alcance, incluida la verificación y el control."
      ],
      lesson: `
<h4>Qué es un proyecto y qué no</h4>
<p>Un <strong>proyecto</strong> es un esfuerzo <strong>temporal</strong> con un inicio y un fin definidos, que produce un resultado <strong>único</strong>. Una <strong>operación</strong> es continua y repetitiva. La distinción tiene consecuencias: la gestión de operaciones optimiza estabilidad y eficiencia, la de proyectos navega incertidumbre y novedad.</p>
<p>Los niveles de agrupación importan para el examen:</p>
<ul>
  <li><strong>Programa:</strong> conjunto de proyectos relacionados gestionados de forma coordinada para obtener beneficios que no se lograrían por separado.</li>
  <li><strong>Portafolio:</strong> conjunto de proyectos y programas, no necesariamente relacionados entre sí, seleccionados para cumplir objetivos estratégicos de la organización.</li>
  <li><strong>Oficina de gestión de proyectos (PMO):</strong> unidad que estandariza procesos y provee gobernanza. Puede ser de apoyo, de control o directiva.</li>
</ul>

<h4>La triple restricción y su lectura correcta</h4>
<p>Alcance, tiempo y costo forman el triángulo clásico, con la <strong>calidad</strong> en el centro. La restricción no significa que no se puedan cambiar, sino que <strong>no se pueden cambiar los tres a la vez sin consecuencias</strong>: pedir más alcance en el mismo plazo exige más recursos, y pedir lo mismo con menos recursos degrada calidad o plazo.</p>
<blockquote><p>Formulación moderna que conviene citar: el triángulo se complementa con la gestión de <strong>interesados</strong> y de <strong>riesgo</strong>. Un proyecto que cumple alcance, plazo y costo pero deja al cliente insatisfecho o introduce deuda técnica impagable ha fracasado igual. Los beneficios se miden después del cierre, no en el acta.</p></blockquote>

<h4>Grupos de procesos y áreas de conocimiento</h4>
<p>El marco clásico organiza 49 procesos en cinco grupos (inicio, planificación, ejecución, monitoreo y control, cierre) y diez áreas de conocimiento: integración, alcance, cronograma, costo, calidad, recursos, comunicaciones, riesgo, adquisiciones e interesados. Lo que hay que retener es la lógica, no la lista:</p>
<ul>
  <li><strong>Inicio:</strong> se autoriza el proyecto (acta de constitución) y se identifican los interesados.</li>
  <li><strong>Planificación:</strong> se define qué, cómo, cuándo, con quién y con qué riesgo. Es iterativa, no un evento único.</li>
  <li><strong>Ejecución y control:</strong> se ejecuta y se compara contra la línea base. Toda desviación relevante se tramita como solicitud de cambio.</li>
  <li><strong>Cierre:</strong> se acepta el entregable, se libera al equipo y se registran las lecciones aprendidas.</li>
</ul>

<h4>Gestión del alcance</h4>
<p>La secuencia es estricta y cada paso tiene su artefacto:</p>
<ol>
  <li><strong>Recopilar requisitos</strong> → documentos de requisitos y matriz de trazabilidad.</li>
  <li><strong>Definir el alcance</strong> → enunciado del alcance con entregables, criterios de aceptación, exclusiones y supuestos.</li>
  <li><strong>Crear la EDT/WBS</strong> → descomposición jerárquica en paquetes de trabajo. La regla es la <em>regla del 100%</em>: la EDT incluye todo el trabajo del proyecto, y los hijos suman exactamente el alcance del padre.</li>
  <li><strong>Verificar el alcance</strong> → aceptación formal del entregable por el cliente (aquí se dice "verificar", no "validar").</li>
  <li><strong>Controlar el alcance</strong> → gestionar cambios de alcance y evitar la <em>corrupción del alcance</em> (scope creep), que es la acumulación de cambios pequeños no aprobados.</li>
</ol>
<p>Un <strong>paquete de trabajo</strong> se estima con fiabilidad; un nivel superior no. De ahí que la EDT sea el punto de partida obligado para estimar tiempo y costo: estimar sobre algo que no está descompuesto es adivinar con formato.</p>

<h4>Enfoques predictivo, ágil e híbrido</h4>
<p>La elección se justifica por incertidumbre y por tipo de entrega, y es perfectamente válido tener un proyecto híbrido:</p>
<table>
  <tr><th>Enfoque</th><th>Cuándo</th><th>Documentación</th></tr>
  <tr><td>Predictivo (cascada)</td><td>Alcance estable, requisitos conocidos, entregable único</td><td>Extensa, línea base detallada</td></tr>
  <tr><td>Ágil</td><td>Alcance cambiante, entregas frecuentes, cliente accesible</td><td>Suficiente y viva; el producto es la medida</td></tr>
  <tr><td>Híbrido</td><td>Parte del sistema es estable y otra es exploratoria</td><td>Mixta, por componente</td></tr>
</table>
`,
      keyPoints: [
        "Proyecto: temporal y único. Operación: continua y repetitiva.",
        "Proyecto ⊂ programa ⊂ portafolio; el portafolio responde a la estrategia.",
        "Triple restricción: alcance, tiempo, costo con calidad en el centro; no se mueven los tres a la vez.",
        "Regla del 100% en la EDT: los hijos suman exactamente el alcance del padre.",
        "Verificar alcance = aceptación formal del entregable.",
        "Scope creep: cambios pequeños no aprobados que erosionan plazo y costo.",
        "El enfoque (predictivo, ágil, híbrido) se elige por incertidumbre, no por preferencia del equipo."
      ],
      traps: [
        "Confundir portafolio con programa: el portafolio no exige relación entre proyectos, sino alineación estratégica.",
        "Creer que ágil no documenta nada; documenta lo suficiente y de forma viva.",
        "Definir el alcance solo por lo que entra y no registrar las exclusiones explícitas.",
        "Estimar antes de tener la EDT descompuesta en paquetes de trabajo.",
        "Llamar 'control de alcance' a la aprobación inicial del enunciado.",
        "Aceptar la triple restricción como excusa para no negociar: la calidad también es una variable explícita."
      ],
      resources: [
        { type: "libro", title: "A Guide to the Project Management Body of Knowledge (PMBOK Guide)", author: "PMI", note: "La referencia oficial. Úsala como diccionario de conceptos: no se lee de corrido, se consulta por área.", url: "" },
        { type: "libro", title: "Project Management: A Systems Approach to Planning, Scheduling and Controlling", author: "Harold Kerzner", note: "Mucho más didáctico que el PMBOK y con casos. Bueno para entender el porqué de cada proceso.", url: "" },
        { type: "libro", title: "Making Things Happen: Mastering Project Management", author: "Scott Berkun", note: "La parte humana y práctica. Contrapeso realista al marco formal.", url: "" },
        { type: "video", title: "Project Management Foundations", author: "Cursos abiertos (Coursera o edX)", note: "Para fijar vocabulario rápido si vienes de ingeniería sin formación en gestión.", url: "" }
      ],
      quiz: [
        { q: "¿Cuál es la diferencia entre programa y portafolio?", options: ["Son sinónimos", "El programa agrupa proyectos relacionados; el portafolio agrupa proyectos y programas alineados con la estrategia, sin exigir relación entre ellos", "El portafolio siempre es más pequeño", "El programa solo existe en ágil"], answer: 1, explain: "El criterio de agrupación es distinto: relación de beneficio en el programa, alineación estratégica en el portafolio." },
        { q: "El cliente pide añadir funcionalidad sin ampliar plazo ni presupuesto. Según la triple restricción, ¿qué se verá afectado?", options: ["Nada, es un pedido razonable", "La calidad, el plazo o la satisfacción del equipo; algo tiene que ceder", "Solo el alcance", "El riesgo desaparece"], answer: 1, explain: "No se pueden mover los tres vértices a la vez. Si alcance crece con recursos y plazo fijos, el ajuste sale de calidad o de sobreesfuerzo del equipo." },
        { q: "¿Qué exige la regla del 100% en la EDT?", options: ["Que cada paquete cueste lo mismo", "Que la EDT incluya todo el trabajo del proyecto y que los elementos hijos sumen exactamente el alcance del padre", "Que haya 100 tareas", "Que cada tarea dure 100 horas o menos"], answer: 1, explain: "Es la garantía de que no hay trabajo fuera de la EDT ni duplicado dentro de ella." },
        { q: "Un jefe de área pide 'un pequeño añadido' cada semana sin pasar por control de cambios. ¿Qué fenómeno es y qué riesgo tiene?", options: ["Mejora continua; ningún riesgo", "Corrupción del alcance (scope creep), que erosiona plazo, costo y moral del equipo", "Gestión ágil correcta", "Compresión del cronograma"], answer: 1, explain: "El scope creep es acumulativo y letal precisamente porque cada cambio aislado parece insignificante." },
        { q: "¿Qué diferencia hay entre verificar el alcance y controlar el alcance?", options: ["Ninguna", "Verificar es la aceptación formal del entregable; controlar es gestionar los cambios del alcance", "Verificar es del cliente; controlar es del patrocinador", "Controlar es solo al cierre"], answer: 1, explain: "Verificar mira el entregable terminado contra los criterios de aceptación. Controlar gestiona el cambio durante todo el proyecto." }
      ]
    },
    {
      id: "py-m2",
      title: "Cronograma, estimación, PERT y camino crítico",
      level: "base",
      hours: 5,
      objectives: [
        "Construir una red de actividades y calcular camino crítico y holguras.",
        "Calcular duraciones esperadas con PERT y su varianza.",
        "Distinguir compresión por aplastamiento de compresión por solapamiento y sus riesgos."
      ],
      lesson: `
<h4>Secuencia de la gestión del cronograma</h4>
<p>Definir actividades → secuenciar (precedencias) → estimar recursos y duraciones → desarrollar el cronograma → controlarlo. Las dependencias se clasifican así:</p>
<table>
  <tr><th>Tipo</th><th>Significado</th></tr>
  <tr><td>Fin a inicio (FS)</td><td>La sucesora empieza cuando termina la predecesora. La más común.</td></tr>
  <tr><td>Inicio a inicio (SS)</td><td>Ambas empiezan a la vez, con posible retardo.</td></tr>
  <tr><td>Fin a fin (FF)</td><td>Ambas terminan a la vez.</td></tr>
  <tr><td>Inicio a fin (SF)</td><td>Poco frecuente en la práctica.</td></tr>
</table>
<p>Además hay <strong>adelantos</strong> (negative lag: solapar trabajo) y <strong>retardos</strong> (positive lag: esperas obligatorias, como el curado del hormigón o una ventana de despliegue).</p>

<h4>Técnicas de estimación</h4>
<ul>
  <li><strong>Análoga:</strong> por comparación con proyectos previos. Rápida y poco precisa; útil al inicio cuando no hay detalle.</li>
  <li><strong>Paramétrica:</strong> por modelo matemático con datos históricos (por ejemplo, horas por punto de función). Precisión proporcional a la calidad de los datos.</li>
  <li><strong>Por juicio de expertos:</strong> siempre presente, incluso cuando se usa otra técnica.</li>
  <li><strong>Tres valores (PERT):</strong> optimista, más probable, pesimista. Ver la fórmula más abajo.</li>
  <li><strong>Bottom-up:</strong> estimar cada paquete de trabajo y agregar. La más precisa y la más costosa.</li>
  <li><strong>Planning poker / estimación relativa:</strong> en marcos ágiles, busca consenso rápido por comparación entre elementos.</li>
</ul>

<h4>PERT: duración esperada</h4>
<pre><code>Duracion esperada:  tE = (O + 4M + P) / 6

Varianza:           sigma^2 = ( (P - O) / 6 )^2

Desviacion estandar: sigma = (P - O) / 6</code></pre>
<p>El peso 4 sobre el valor más probable refleja que la distribución se concentra en el centro. Ejemplo: O = 4, M = 8, P = 18 → tE = (4 + 32 + 18)/6 = 9 días, σ = (18−4)/6 = 2.33 días.</p>
<p>Sobre el camino crítico, las varianzas se <strong>suman</strong> (los tiempos son independientes) y la desviación del proyecto es la raíz de la suma. Con dos actividades críticas de σ² = 4 y σ² = 5, la desviación del proyecto es √9 = 3 días. Esto permite responder preguntas del tipo "¿probabilidad de terminar en 30 días?" normalizando: z = (30 − tE_proyecto)/σ_proyecto y leyendo en la tabla normal.</p>

<h4>Camino crítico y holguras</h4>
<p>Pasada hacia adelante (inicio temprano, ES; fin temprano, EF) y pasada hacia atrás (inicio tardío, LS; fin tardío, LF):</p>
<pre><code>ES = max( EF de todas las predecesoras )
EF = ES + duracion
LF = min( LS de todas las sucesoras )
LS = LF - duracion

Holgura total      = LS - ES  =  LF - EF
Holgura libre      = min( ES de las sucesoras ) - EF
Holgura del proyecto = 0 por definicion</code></pre>
<ul>
  <li><strong>Camino crítico:</strong> la secuencia más larga; todas sus actividades tienen holgura total cero. Determina la duración mínima del proyecto.</li>
  <li><strong>Holgura total:</strong> cuánto puede retrasarse una actividad sin retrasar el fin del proyecto. Se comparte a lo largo del camino.</li>
  <li><strong>Holgura libre:</strong> cuánto puede retrasarse sin afectar el inicio temprano de ninguna sucesora. Siempre menor o igual que la total.</li>
</ul>
<p>Puede haber <strong>más de un camino crítico</strong>, y entonces el riesgo del proyecto es mayor: un retraso en cualquiera de ellos retrasa el fin. Detalle que se pregunta: el camino crítico puede cambiar durante la ejecución si una actividad no crítica se retrasa más allá de su holgura. Por eso se revisa periódicamente.</p>

<h4>Compresión del cronograma</h4>
<ul>
  <li><strong>Aplastamiento (crashing):</strong> añadir recursos a actividades <em>críticas</em> para reducir su duración. Aumenta costo y rinde de forma decreciente; además, añadir gente a una tarea no divisible puede retrasarla.</li>
  <li><strong>Solapamiento (fast tracking):</strong> ejecutar en paralelo actividades que iban en secuencia. No cuesta dinero pero <strong>aumenta el riesgo de reproceso</strong>, sobre todo si hay dependencias de información.</li>
</ul>
<p>Para decidir aplastamiento se calcula el <strong>costo por día ahorrado</strong> de cada actividad crítica y se comprime primero la más barata, revisando después si aparecieron nuevos caminos críticos.</p>

<h4>Valor ganado (lo mínimo imprescindible)</h4>
<pre><code>PV = valor planificado     EV = valor ganado     AC = costo real

CV = EV - AC          variacion de costo      (>0 favorable)
SV = EV - PV          variacion de cronograma (>0 favorable)
CPI = EV / AC         indice de desempeno de costo    (>1 favorable)
SPI = EV / PV         indice de desempeno cronograma  (>1 favorable)
EAC = BAC / CPI       estimacion a la conclusion
ETC = EAC - AC        estimacion para terminar</code></pre>
<p>La interpretación que más se pregunta: un <strong>SPI de 0.9</strong> significa que se ha ganado el 90% del valor planificado para la fecha; y un <strong>CPI de 0.8</strong> con BAC de 1000 proyecta un costo final de 1250. SV y CV se miden en unidades monetarias, no en días ni en porcentajes.</p>
`,
      keyPoints: [
        "PERT: tE = (O + 4M + P)/6; σ = (P − O)/6; σ² = ((P−O)/6)².",
        "En el camino crítico las varianzas se suman y la desviación del proyecto es la raíz.",
        "Holgura total = LS − ES; holgura libre = min(ES sucesoras) − EF; libre ≤ total.",
        "El camino crítico es la secuencia más larga y tiene holgura total cero; puede haber varios.",
        "Aplastamiento = más recursos en actividades críticas (sube costo); solapamiento = paralelizar (sube riesgo).",
        "CV = EV − AC; SV = EV − PV; CPI = EV/AC; SPI = EV/PV; EAC = BAC/CPI.",
        "SV y CV se expresan en dinero, no en tiempo."
      ],
      traps: [
        "Calcular la desviación del proyecto sumando σ en lugar de σ².",
        "Confundir holgura libre con holgura total o invertir la desigualdad.",
        "Aplastar una actividad no crítica: no reduce la duración del proyecto.",
        "Interpretar SPI o CPI como porcentajes de tiempo o de dinero gastado en lugar de valor.",
        "Suponer que hay un único camino crítico.",
        "Confundir EAC (costo total previsto) con ETC (lo que falta por gastar)."
      ],
      resources: [
        { type: "libro", title: "Project Management: A Systems Approach", author: "Harold Kerzner", note: "Los capítulos de redes, PERT/CPM y valor ganado traen ejercicios resueltos muy parecidos a los de examen.", url: "" },
        { type: "libro", title: "Practice Standard for Scheduling", author: "PMI", note: "Detalle formal de construcción de cronogramas y cálculo de holguras.", url: "" },
        { type: "libro", title: "Practice Standard for Earned Value Management", author: "PMI", note: "El texto corto de referencia para valor ganado y sus variaciones.", url: "" },
        { type: "practica", title: "Resolver redes a mano", author: "Ejercicio propio", note: "Toma cinco redes de actividades y calcula a mano ES, EF, LS, LF, holguras y camino crítico. Con diez ejercicios se automatiza.", url: "" }
      ],
      quiz: [
        { q: "Una actividad tiene O = 5, M = 8, P = 17. ¿Cuál es la duración esperada PERT?", options: ["8 días", "9 días", "10 días", "10.5 días"], answer: 1, explain: "tE = (5 + 4·8 + 17)/6 = (5 + 32 + 17)/6 = 54/6 = 9 días." },
        { q: "Dos actividades del camino crítico tienen varianzas 4 y 5 (días²). ¿Cuál es la desviación estándar del proyecto?", options: ["3 días", "9 días", "4.5 días", "√5 días"], answer: 0, explain: "Las varianzas se suman: 4 + 5 = 9. La desviación es √9 = 3 días." },
        { q: "Una actividad tiene ES = 10, duración = 4, LS = 13. ¿Cuál es su holgura total?", options: ["1", "3", "4", "7"], answer: 1, explain: "Holgura total = LS − ES = 13 − 10 = 3 días." },
        { q: "¿Cuál es el riesgo principal del solapamiento (fast tracking) frente al aplastamiento?", options: ["Aumenta el costo directo", "Aumenta el riesgo de reproceso al paralelizar actividades con dependencias de información", "Reduce la calidad del equipo", "Cambia el camino crítico a la fuerza"], answer: 1, explain: "Solapar no cuesta dinero extra pero asume que la información estará disponible antes de estarlo, lo que suele generar retrabajo." },
        { q: "BAC = 200 000, EV = 80 000, AC = 100 000. ¿Cuál es el CPI y qué indica?", options: ["1.25; se gasta menos de lo previsto", "0.8; por cada unidad gastada se genera 0.8 de valor, así que el proyecto va sobre costo", "0.8; el proyecto va atrasado en cronograma", "1.25; el proyecto va adelantado"], answer: 1, explain: "CPI = EV/AC = 80 000/100 000 = 0.8. Indica sobrecosto. El EAC sería BAC/CPI = 250 000. El atraso de cronograma lo mide SPI = EV/PV, que aquí no se puede calcular por falta de PV." }
      ]
    },
    {
      id: "py-m3",
      title: "Riesgo, calidad, costo y adquisiciones",
      level: "intermedio",
      hours: 5,
      objectives: [
        "Aplicar el ciclo de gestión de riesgo con análisis cualitativo y cuantitativo.",
        "Distinguir aseguramiento de calidad de control de calidad.",
        "Elegir el tipo de contrato adecuado según el perfil de riesgo."
      ],
      lesson: `
<h4>Gestión del riesgo: el ciclo completo</h4>
<ol>
  <li><strong>Planificar</strong> la gestión del riesgo: cómo se identifican, analizan y responden.</li>
  <li><strong>Identificar:</strong> tormenta de ideas, listas de verificación, entrevistas, análisis DAFO, técnica Delphi. Se documentan en el registro de riesgos. Aquí entran también las <em>oportunidades</em>, no solo las amenazas.</li>
  <li><strong>Análisis cualitativo:</strong> probabilidad × impacto en una matriz, con urgencia y tolerancia. Prioriza para asignar atención.</li>
  <li><strong>Análisis cuantitativo:</strong> valor monetario esperado, simulación de Monte Carlo, árboles de decisión. Solo se aplica a los riesgos priorizados.</li>
  <li><strong>Planificar respuestas</strong> y <strong>monitorear</strong> el registro durante todo el proyecto.</li>
</ol>
<p>Las estrategias de respuesta a <strong>amenazas</strong>: <strong>evitar</strong> (eliminar la causa), <strong>transferir</strong> (seguro, garantía, contrato de precio fijo), <strong>mitigar</strong> (reducir probabilidad o impacto) y <strong>aceptar</strong> (activa, con reserva, o pasiva). Para <strong>oportunidades</strong> las equivalentes son <strong>explotar</strong>, <strong>compartir</strong>, <strong>mejorar</strong> y <strong>aceptar</strong>. Deformar esta correspondencia es un error habitual.</p>
<p>Dos conceptos que se confunden siempre:</p>
<ul>
  <li><strong>Reserva para contingencias:</strong> cubre riesgos <em>identificados</em> (los del registro). La gestiona el director del proyecto.</li>
  <li><strong>Reserva de gestión:</strong> cubre riesgos <em>no identificados</em>. Requiere aprobación de la dirección para usarse. No forma parte de la línea base de costo.</li>
</ul>
<pre><code>Valor monetario esperado (EMV) = probabilidad x impacto
Ejemplo: 20% de probabilidad de perder 50 000  =>  EMV = -10 000</code></pre>

<h4>Gestión de la calidad</h4>
<p>La diferencia entre los tres procesos es lo que se pregunta:</p>
<table>
  <tr><th>Proceso</th><th>Pregunta</th><th>Enfoque</th></tr>
  <tr><td>Planificar la calidad</td><td>¿Qué es calidad para este proyecto?</td><td>Criterios, métricas y estándares aplicables</td></tr>
  <tr><td>Aseguramiento (QA)</td><td>¿El proceso es capaz de producir calidad?</td><td>Orientado al proceso, proactivo, auditorías</td></tr>
  <tr><td>Control (QC)</td><td>¿El resultado cumple los criterios?</td><td>Orientado al producto, reactivo, inspecciones y mediciones</td></tr>
</table>
<p>Conceptos asociados: <strong>prevención sobre inspección</strong> (cuesta menos evitar el defecto que encontrarlo), <strong>costo de la calidad</strong> (prevención, evaluación, fallo interno y fallo externo: el externo es el más caro porque daña la reputación), <strong>muestreo</strong> y, para el control estadístico, <strong>límites de control</strong> frente a <strong>límites de especificación</strong>. Los límites de control los calcula el sistema a partir de sus datos; los de especificación los fija el cliente. Confundirlos es una trampa clásica.</p>
<p>Mejora continua: el ciclo PDCA (planificar, hacer, verificar, actuar) de Deming, y herramientas como el diagrama de causa-efecto, el diagrama de Pareto (el 80% de los problemas viene del 20% de las causas), el histograma y el diagrama de control.</p>

<h4>Tipos de contrato y reparto de riesgo</h4>
<table>
  <tr><th>Contrato</th><th>Riesgo lo asume</th><th>Cuándo conviene</th></tr>
  <tr><td>Precio fijo firme (FFP)</td><td>Proveedor</td><td>Alcance muy bien definido; el proveedor debe poder estimar con confianza</td></tr>
  <tr><td>Precio fijo con incentivo (FPIF)</td><td>Compartido</td><td>Se quiere premiar rendimiento por encima del objetivo</td></tr>
  <tr><td>Tiempo y materiales (T&amp;M)</td><td>Comprador</td><td>Trabajo exploratorio de duración corta; exige techo y control</td></tr>
  <tr><td>Costos reembolsables (CPFF, CPIF)</td><td>Comprador</td><td>Alcance incierto y largo plazo; el proveedor cobra el costo más un honorario</td></tr>
</table>
<p>Regla de criterio: cuanto más incierto es el alcance, menos apropiado es el precio fijo, porque el proveedor cargará la prima de riesgo en el precio. Y en el contrato de costo reembolsable el incentivo a la eficiencia es mínimo, así que exige auditoría de costos.</p>
`,
      keyPoints: [
        "Ciclo: planificar, identificar, analizar (cualitativa y cuantitativa), responder, monitorear.",
        "Amenazas: evitar, transferir, mitigar, aceptar. Oportunidades: explotar, compartir, mejorar, aceptar.",
        "Reserva de contingencias cubre riesgos identificados; la de gestión, los no identificados.",
        "EMV = probabilidad × impacto.",
        "QA mira el proceso y es proactivo; QC mira el producto y es reactivo.",
        "Límites de control los calcula el sistema; de especificación los fija el cliente.",
        "Cuanto más incierto el alcance, menos adecuado el precio fijo."
      ],
      traps: [
        "Usar estrategias de oportunidad para amenazas o al revés.",
        "Confundir aseguramiento de calidad con control de calidad.",
        "Considerar la reserva de gestión como parte de la línea base de costo.",
        "Contratar a precio fijo firme con alcance indefinido: el proveedor cargará la prima o pedirá renegociar.",
        "Decir que el coste de prevención es un desperdicio: es el más rentable de los cuatro costes de calidad.",
        "Incluir dentro del registro de riesgos solo amenazas y olvidar oportunidades."
      ],
      resources: [
        { type: "libro", title: "PMBOK Guide", author: "PMI", note: "Capítulos de riesgo, calidad y adquisiciones. Los cuadros de estrategias de respuesta son el material preguntable.", url: "" },
        { type: "libro", title: "The Six Sigma Handbook", author: "Pyzdek & Keller", note: "Para control estadístico de procesos y las herramientas de calidad con base estadística.", url: "" },
        { type: "libro", title: "Out of the Crisis", author: "W. Edwards Deming", note: "El origen de los 14 puntos y de la idea de que la calidad se construye, no se inspecciona.", url: "" },
        { type: "paper", title: "The Six Systems of Organizational Effectiveness", author: "Varios", note: "Lectura de contexto sobre calidad organizacional; útil para preguntas de ensayo.", url: "" }
      ],
      quiz: [
        { q: "¿Cuál es la diferencia entre reserva de contingencias y reserva de gestión?", options: ["Son sinónimos", "La de contingencias cubre riesgos identificados y la gestiona el director; la de gestión cubre no identificados y requiere aprobación superior", "La de gestión es para imprevistos del equipo", "La de contingencias no se usa nunca"], answer: 1, explain: "La distinción está en si el riesgo estaba en el registro. Solo la de contingencias forma parte de la línea base de costo." },
        { q: "Se contrata un seguro para cubrir el riesgo de daño a equipos. ¿Qué estrategia es?", options: ["Evitar", "Transferir", "Mitigar", "Aceptar"], answer: 1, explain: "El seguro traslada la consecuencia económica a un tercero. Mitigar reduciría probabilidad o impacto; evitar eliminaría la causa." },
        { q: "Un equipo audita sus procesos para verificar que son capaces de producir entregables de calidad. ¿Qué proceso es?", options: ["Control de calidad", "Aseguramento de calidad", "Planificación de calidad", "Validación del alcance"], answer: 1, explain: "Mira el proceso y es proactivo: eso es aseguramiento (QA). El control (QC) miraría el producto terminado." },
        { q: "El cliente fija especificaciones de 10 ± 0.5 mm y el sistema produce con límites naturales de 9.8 a 10.2 mm. ¿Qué se concluye?", options: ["El proceso está fuera de control", "El proceso es capaz: los límites de control están dentro de los de especificación", "Hay que cambiar las especificaciones", "Falta inspección al 100%"], answer: 1, explain: "Si los límites naturales del proceso caben dentro de la especificación, el proceso es capaz. Si los excedieran, habría que mejorar el proceso o negociar la tolerancia." },
        { q: "Un proyecto tiene alcance muy incierto y exploratorio. ¿Qué tipo de contrato es más adecuado?", options: ["Precio fijo firme", "Precio fijo con incentivo", "Tiempo y materiales o costo reembolsable", "Precio unitario cerrado"], answer: 2, explain: "Con alcance incierto, el precio fijo obliga al proveedor a incluir una prima de riesgo alta, o a renegociar después. El reembolsable traslada ese riesgo al comprador a cambio de flexibilidad." }
      ]
    },
    {
      id: "py-m4",
      title: "Equipos, agilidad, métricas y escalado",
      level: "avanzado",
      hours: 5,
      objectives: [
        "Aplicar el modelo de etapas de desarrollo de equipos y el liderazgo situacional.",
        "Distinguir métricas de flujo de métricas de vanidad y usarlas para decidir.",
        "Explicar los compromisos de los marcos ágiles y los problemas del escalado."
      ],
      lesson: `
<h4>Equipos: etapas y liderazgo</h4>
<p>El modelo de Tuckman describe cinco etapas: <strong>formación</strong> (cortesía, dependencia del líder), <strong>tormenta</strong> (conflicto por roles y poder), <strong>normalización</strong> (reglas y confianza), <strong>desempeño</strong> (trabajo autónomo y productivo) y <strong>disolución</strong>. La consecuencia práctica es que el conflicto en la etapa de tormenta es <em>esperado y necesario</em>: suprimirlo solo lo desplaza.</p>
<p>El <strong>liderazgo situacional</strong> de Hersey-Blanchard ajusta el estilo al desarrollo del colaborador: <strong>dirigir</strong> (alta tarea, baja relación) para quien empieza; <strong>entrenar</strong> (alta tarea, alta relación) para quien tiene algo de competencia y poca confianza; <strong>apoyar</strong> (baja tarea, alta relación) para quien es competente pero inseguro; <strong>delegar</strong> (baja tarea, baja relación) para el experto comprometido. Recitar los cuatro sin relacionarlos con el nivel de desarrollo no da puntos.</p>
<p>Sobre motivación, dos teorías que se citan: <strong>Herzberg</strong> con factores higiénicos (salario, condiciones: su ausencia desmotiva, su presencia no motiva) y motivadores (logro, reconocimiento, crecimiento); y la <strong>jerarquía de Maslow</strong>, útil como vocabulario aunque su validez empírica sea discutida.</p>

<h4>Marcos ágiles: qué compromete cada uno</h4>
<ul>
  <li><strong>Scrum:</strong> iteraciones de duración fija (sprints, normalmente 2 semanas) con un incremento potencialmente entregable. Tres roles (dueño de producto, scrum master, equipo de desarrollo), cinco eventos (sprint, planificación, diaria, revisión, retrospectiva) y tres artefactos (lista de producto, lista del sprint, incremento) con sus compromisos. La <strong>definición de terminado</strong> es lo que impide declarar "hecho" algo sin pruebas.</li>
  <li><strong>Kanban:</strong> flujo continuo, sin iteraciones. Limita el trabajo en curso (WIP) para exponer cuellos de botella y usa el tiempo de ciclo como métrica principal. No prescribe roles ni eventos.</li>
  <li><strong>XP:</strong> prácticas técnicas: desarrollo guiado por pruebas, programación en parejas, integración continua, diseño simple, propiedad colectiva del código.</li>
  <li><strong>Lean:</strong> eliminar desperdicio, entregar lo antes posible, decidir lo más tarde posible, construir calidad desde el inicio.</li>
</ul>
<p>Los cuatro valores del manifiesto ágil son preferencias, no negaciones: personas sobre procesos, software funcionando sobre documentación exhaustiva, colaboración con el cliente sobre negociación contractual, respuesta al cambio sobre seguir un plan. Malinterpretarlos como "no hace falta documentación" es el error más común y el más penalizado en un examen de posgrado.</p>

<h4>Métricas de flujo</h4>
<pre><code>Lead time    = desde que se pide hasta que se entrega
Cycle time   = desde que se empieza hasta que se entrega
Throughput   = elementos entregados por unidad de tiempo
WIP          = trabajo en curso

Ley de Little:  WIP = Throughput x Cycle time</code></pre>
<p>De la ley de Little sale la conclusión operativa de Kanban: si el tiempo de ciclo es demasiado alto, o se reduce el WIP o se aumenta el throughput; reducir el WIP es la palanca que está bajo tu control. Y por eso <strong>limitar el trabajo en curso</strong> acelera la entrega aunque parezca que se trabaja en menos cosas.</p>
<p>La <strong>velocidad</strong> (story points por sprint) sirve para planificar el propio equipo, no para comparar entre equipos. Comparar velocidades es la métrica de vanidad más extendida: los puntos son relativos a cada equipo, así que la comparación no significa nada. En gestión de valor, el indicador honesto es el <strong>tiempo hasta el valor</strong> y el impacto del resultado, no el volumen de producción.</p>

<h4>Escalado y configuración organizativa</h4>
<p>Cuando varios equipos deben coordinarse aparecen marcos de escalado: <strong>SAFe</strong> (estructurado, con trenes de liberación y planificación de iteraciones), <strong>LeSS</strong> (extiende Scrum manteniéndolo simple: un solo dueño de producto y una sola lista de producto para varios equipos), <strong>Nexus</strong> y <strong>Spotify model</strong> (que en realidad es una descripción de cultura, no un marco prescriptivo: confundirlo es habitual).</p>
<p>Los tres problemas reales del escalado, que son los que el examen quiere oír:</p>
<ul>
  <li><strong>Acoplamiento arquitectónico:</strong> si dos equipos deben modificar el mismo componente, ningún marco de escalado arregla la coordinación; hay que rediseñar la arquitectura o el reparto de propiedad del código.</li>
  <li><strong>Dependencias entre equipos:</strong> cada dependencia es una espera. Se reducen con interfaces estables y contratos claros.</li>
  <li><strong>Pérdida de propósito:</strong> en organizaciones grandes la conexión entre el trabajo diario y el resultado de negocio se diluye. Los marcos lo mitigan con objetivos comunes y métricas de resultado, no de actividad.</li>
</ul>
<blockquote><p>Criterio de nivel posgrado: <strong>la agilidad es una propiedad del sistema organizativo, no de las ceremonias</strong>. Adoptar sprints y diarias sin cambiar la forma de decidir, priorizar y medir produce "agile de fachada": más reuniones, la misma rigidez.</p></blockquote>
`,
      keyPoints: [
        "Tuckman: formación, tormenta, normalización, desempeño, disolución; el conflicto es esperado.",
        "Liderazgo situacional: dirigir, entrenar, apoyar, delegar según competencia y compromiso.",
        "Herzberg: los factores higiénicos evitan insatisfacción pero no motivan.",
        "Scrum prescribe roles, eventos y artefactos; Kanban limita el WIP y mide tiempo de ciclo.",
        "Ley de Little: WIP = Throughput × Cycle time.",
        "La velocidad es relativa al equipo; compararla entre equipos no significa nada.",
        "La agilidad es del sistema organizativo, no de las ceremonias."
      ],
      traps: [
        "Interpretar los valores ágiles como negación de la documentación o de la planificación.",
        "Usar la velocidad para comparar el rendimiento de equipos distintos.",
        "Explicar el modelo de Spotify como marco prescriptivo de escalado.",
        "Confundir lead time con cycle time.",
        "Aumentar el WIP para 'avanzar más rápido': es precisamente lo que alarga el tiempo de ciclo.",
        "Suponer que un marco de escalado resuelve dependencias arquitectónicas."
      ],
      resources: [
        { type: "libro", title: "Scrum: The Art of Doing Twice the Work in Half the Time", author: "Jeff Sutherland", note: "Introducción accesible a Scrum y al porqué de las iteraciones cortas.", url: "" },
        { type: "libro", title: "Kanban: Successful Evolutionary Change for Your Technology Business", author: "David J. Anderson", note: "El texto de referencia sobre flujo, WIP y tiempo de ciclo.", url: "" },
        { type: "libro", title: "Accelerate", author: "Forsgren, Humble & Kim", note: "El estudio empírico sobre qué prácticas predicen rendimiento. Los cuatro indicadores de entrega son muy preguntables.", url: "" },
        { type: "libro", title: "The Five Dysfunctions of a Team", author: "Patrick Lencioni", note: "Confianza, conflicto, compromiso, responsabilidad y resultados. Marco simple y útil para preguntas de equipo.", url: "" },
        { type: "video", title: "Agile y escalado (charlas)", author: "Varios (Agile Alliance, conferencias)", note: "Busca las sesiones críticas con el escalado, no solo las promocionales: dan mejor criterio de examen.", url: "" }
      ],
      quiz: [
        { q: "En el modelo de Tuckman, un equipo que discute por roles y poder está en la etapa de:", options: ["Formación", "Tormenta", "Normalización", "Desempeño"], answer: 1, explain: "La tormenta es la etapa de conflicto. Suprimirla en lugar de gestionarla suele desplazar el problema al futuro." },
        { q: "Un colaborador es muy competente y está comprometido con la tarea. ¿Qué estilo de liderazgo situacional corresponde?", options: ["Dirigir", "Entrenar", "Apoyar", "Delegar"], answer: 3, explain: "Alta competencia y alto compromiso corresponden a delegación: baja orientación a tarea y a relación." },
        { q: "Un equipo reduce su WIP a la mitad manteniendo el mismo throughput. Según la ley de Little, ¿qué ocurre con el tiempo de ciclo?", options: ["Se duplica", "Se reduce a la mitad", "No cambia", "Depende del número de personas"], answer: 1, explain: "Cycle time = WIP / Throughput. Si el WIP se reduce a la mitad con el mismo throughput, el tiempo de ciclo se reduce a la mitad." },
        { q: "Un directivo compara la velocidad de dos equipos para decidir cuál rinde más. ¿Qué error comete?", options: ["Ninguno, es una comparación válida", "Los puntos de historia son relativos a cada equipo; la comparación no es significativa", "Debería comparar el lead time en su lugar", "Debería comparar el número de personas"], answer: 1, explain: "La escala de puntos la construye cada equipo. Compararla es como comparar dólares con euros sin tipo de cambio." },
        { q: "Dos equipos ágiles deben modificar el mismo componente con frecuencia y la coordinación falla. ¿Cuál es el diagnóstico correcto?", options: ["Falta un marco de escalado más completo", "Es un problema de acoplamiento arquitectónico: ningún marco de escalado lo resuelve sin rediseñar la propiedad del código", "Falta una reunión diaria conjunta", "Hay que aumentar el WIP"], answer: 1, explain: "El escalado coordina, no desacopla. Si dos equipos tocan el mismo artefacto hay que cambiar la arquitectura o la propiedad del código." }
      ]
    },
    {
      id: "py-m5",
      title: "Comunicación, interesados y gobernanza",
      level: "intermedio",
      hours: 5,
      objectives: [
        "Analizar interesados con las matrices adecuadas y elegir estrategia para cada uno.",
        "Diseñar un plan de comunicaciones que resuelva necesidades reales de información.",
        "Explicar los modelos de gobernanza y el papel del comité directivo y de la PMO."
      ],
      lesson: `
<h4>La comunicación como sistema, no como buena voluntad</h4>
<p>El modelo básico sigue siendo el más útil para diagnosticar: el <strong>emisor</strong> codifica un mensaje, lo envía por un <strong>canal</strong>, el <strong>receptor</strong> lo decodifica, y todo el proceso está expuesto al <strong>ruido</strong> y a la <strong>retroalimentación</strong>. Cuando un proyecto comunica mal, el problema casi nunca es la intención: es el canal, la codificación o la ausencia de confirmación de recepción.</p>
<p>Dos conceptos que se preguntan y que rara vez se aplican bien:</p>
<ul>
  <li><strong>Regla de la comunicación no verbal y del canal:</strong> para transmitir información compleja el texto escrito es superior (queda registrado y se revisa); para transmitir intención, desacuerdo o urgencia, el canal sincrónico y rico en señales (reunión, llamada) evita malentendidos que el correo amplifica.</li>
  <li><strong>Costo del malentendido:</strong> es asimétrico. Un requisito mal transmitido se descubre en la aceptación; un desacuerdo no explicitado se descubre en la crisis. De ahí que la comunicación del proyecto no se planifique por simpatía, sino por <em>riesgo de interpretación errónea</em>.</li>
</ul>
<p>Elementos de un <strong>plan de comunicaciones</strong> que sí sirve: quién necesita qué información, para qué decisión, con qué formato, con qué frecuencia, por qué canal y quién es responsable de emitirla. Si un informe no alimenta ninguna decisión, sobra.</p>

<h4>Matriz de responsabilidades (RACI)</h4>
<table>
  <tr><th>Rol</th><th>Significado</th><th>Regla</th></tr>
  <tr><td>R — Responsable de hacer</td><td>Ejecuta el trabajo</td><td>Puede haber varios</td></tr>
  <tr><td>A — Aprobador</td><td>Rinde cuentas del resultado</td><td><strong>Exactamente uno</strong> por actividad</td></tr>
  <tr><td>C — Consultado</td><td>Aporta información antes de decidir</td><td>Comunicación bidireccional</td></tr>
  <tr><td>I — Informado</td><td>Se le comunica la decisión</td><td>Comunicación unidireccional</td></tr>
</table>
<p>El valor de la RACI está en la restricción de un único aprobador por actividad. La causa documentada de muchos retrasos organizativos es tener dos: cuando algo va mal, ninguno de los dos responde, y cuando va bien, los dos se atribuyen el mérito.</p>

<h4>Análisis de interesados</h4>
<p>Un interesado es cualquiera que afecta o es afectado por el proyecto. La clasificación clásica combina dos dimensiones:</p>
<table>
  <tr><th>Poder / Interés</th><th>Bajo interés</th><th>Alto interés</th></tr>
  <tr><td><strong>Alto poder</strong></td><td>Mantener satisfecho: puede bloquear sin involucrarse</td><td>Gestionar de cerca: aliado clave, participa en decisiones</td></tr>
  <tr><td><strong>Bajo poder</strong></td><td>Monitorear con esfuerzo mínimo</td><td>Mantener informado: suele ser quien detecta problemas reales</td></tr>
</table>
<p>El cuadrante que se descuida siempre es <strong>alto poder y bajo interés</strong>: no participa, no se queja, y un día bloquea el proyecto con una objeción que nadie anticipó. El modelo de <strong>saliencia</strong> de Mitchell añade una tercera dimensión —la urgencia— y clasifica por cuántos de los tres atributos reúne cada interesado (poder, legitimidad, urgencia). Los que reúnen los tres son los definitivos; los que reúnen uno son latentes y pueden activarse.</p>

<h4>Gobernanza</h4>
<p>La gobernanza responde a: quién decide qué, con qué autoridad y con qué rendición de cuentas. Sus piezas habituales:</p>
<ul>
  <li><strong>Comité directivo o consejo del proyecto:</strong> instancia de decisión sobre alcance, presupuesto y prioridades. Resuelve lo que el director del proyecto no puede resolver.</li>
  <li><strong>Patrocinador:</strong> ejecutivo que respalda el proyecto, aprueba el acta y libera recursos. Su desentendimiento es la causa número uno de fracaso en proyectos de cambio.</li>
  <li><strong>Oficina de gestión de proyectos (PMO):</strong> puede ser de <em>apoyo</em> (plantillas y asesoría), de <em>control</em> (exige cumplimiento de metodología) o <em>directiva</em> (gestiona directamente los proyectos). Elegir el tipo es una decisión organizativa con impacto real en la autonomía de los equipos.</li>
  <li><strong>Escalado:</strong> reglas explícitas de cuándo y a quién se eleva un problema, con plazos. Sin reglas explícitas, el escalado se convierte en política y el proyecto pierde tiempo en negociaciones informales.</li>
</ul>
<p>Sobre <strong>ética profesional</strong> —tema que aparece en exámenes de certificación y que en un posgrado se plantea como responsabilidad de ingeniería— los principios que se citan son responsabilidad, respeto, imparcialidad y honestidad. La obligación interesante es la de <strong>informar con exactitud sobre el estado del proyecto</strong>: reportar un avance optimista para evitar una conversación difícil es una falta profesional, no una cortesía, porque impide la única reacción que puede salvar el proyecto a tiempo.</p>
`,
      keyPoints: [
        "El plan de comunicaciones se diseña por riesgo de interpretación errónea, no por simpatía.",
        "Un informe que no alimenta ninguna decisión es desperdicio.",
        "RACI: exactamente un Aprobador por actividad.",
        "Interesados: alto poder y bajo interés es el cuadrante que se descuida y luego bloquea.",
        "Saliencia de Mitchell: poder, legitimidad y urgencia; los definitivos reúnen los tres.",
        "PMO de apoyo, de control o directiva: cambia la autonomía del equipo.",
        "El escalado necesita reglas explícitas y plazos o se convierte en política.",
        "Reportar con exactitud el estado es una obligación profesional, no una opción de cortesía."
      ],
      traps: [
        "Diseñar la comunicación por lo que es cómodo emitir en lugar de por lo que se necesita decidir.",
        "Poner dos aprobadores en una misma actividad en la RACI.",
        "Ignorar a los interesados con poder y poco interés.",
        "Confundir patrocinador con director de proyecto.",
        "Suavizar el estado real del proyecto para evitar conflicto.",
        "Suponer que una PMO directiva es siempre preferible: reduce la autonomía y puede frenar la entrega."
      ],
      resources: [
        { type: "libro", title: "PMBOK Guide", author: "PMI", note: "Capítulo de gestión de las comunicaciones y de los interesados.", url: "" },
        { type: "libro", title: "Making Things Happen", author: "Scott Berkun", note: "La parte humana de dirigir: comunicación, política y confianza.", url: "" },
        { type: "paper", title: "Toward a Theory of Stakeholder Identification and Salience", author: "Mitchell, Agle & Wood (1997)", note: "El modelo de saliencia con poder, legitimidad y urgencia.", url: "" },
        { type: "libro", title: "Crucial Conversations", author: "Patterson, Grenny, McMillan & Switzler", note: "Cómo sostener las conversaciones de alto riesgo que los proyectos evitan y luego pagan.", url: "" }
      ],
      quiz: [
        { q: "En una matriz RACI, ¿cuántos aprobadores (A) debe haber por actividad?", options: ["Ninguno", "Exactamente uno", "Al menos dos", "Los que determine el cliente"], answer: 1, explain: "La rendición de cuentas es indivisible. Con dos aprobadores nadie responde cuando algo falla." },
        { q: "Un directivo con mucho poder sobre el presupuesto no muestra interés en el proyecto. ¿Qué estrategia corresponde?", options: ["Monitorear con esfuerzo mínimo", "Mantenerlo satisfecho: puede bloquear sin involucrarse", "Gestionarlo de cerca", "Informarlo semanalmente con todo el detalle"], answer: 1, explain: "Es el cuadrante alto poder y bajo interés, el que más se descuida y el que produce bloqueos tardíos." },
        { q: "¿Qué añade el modelo de saliencia de Mitchell a la matriz poder/interés?", options: ["El coste del interesado", "La urgencia, junto con el poder y la legitimidad", "La antigüedad en la organización", "El departamento al que pertenece"], answer: 1, explain: "Clasifica por cuántos de los tres atributos reúne cada interesado; los que tienen los tres son los definitivos." },
        { q: "Un informe de avance mensual que nadie usa para decidir. ¿Qué se concluye?", options: ["Es útil por transparencia", "Es desperdicio: la comunicación debe alimentar decisiones, no acumularse", "Debe enviarse más a menudo", "Debe tener más detalle"], answer: 1, explain: "Cada artefacto de comunicación debe justificarse por la decisión que habilita." },
        { q: "¿Cuál es la diferencia entre una PMO de control y una directiva?", options: ["Ninguna, son sinónimos", "La de control exige cumplimiento de la metodología; la directiva gestiona directamente los proyectos", "La directiva solo asesora", "La de control no existe en la práctica"], answer: 1, explain: "El tipo de PMO determina cuánta autonomía conservan los equipos y quién toma las decisiones operativas." },
        { q: "El director del proyecto sabe que hay un retraso grave y presenta un informe optimista para evitar una conversación difícil. ¿Cómo se evalúa?", options: ["Es una decisión de gestión aceptable", "Es una falta profesional: impide la única reacción que podía corregir el rumbo a tiempo", "Es correcto si se corrige antes del siguiente informe", "Es irrelevante si el proyecto acaba bien"], answer: 1, explain: "Informar con exactitud es una obligación del rol: un informe inexacto elimina la capacidad de reacción de quien decide." }
      ]
    },
    {
      id: "py-m6",
      title: "Viabilidad económico-financiera y selección de proyectos",
      level: "intermedio",
      hours: 5,
      objectives: [
        "Calcular valor presente neto, tasa interna de retorno y período de recuperación.",
        "Explicar por qué el VPN es el criterio principal y qué defectos tienen los otros.",
        "Aplicar criterios de priorización y descartar los costes hundidos correctamente."
      ],
      lesson: `
<h4>El valor del dinero en el tiempo</h4>
<p>Toda decisión de inversión parte de una idea simple: un euro hoy vale más que un euro mañana, porque puede invertirse. La actualización traslada flujos futuros al presente:</p>
<pre><code>Valor presente de un flujo futuro:
   VP = VF / (1 + r)^n

r = tasa de descuento (coste de oportunidad del capital)
n = numero de periodos

Valor presente de una serie de flujos:
   VPN = suma de  VP_i  -  inversion_inicial</code></pre>
<p>La <strong>tasa de descuento</strong> es el concepto que más se equivoca. No es "el interés que paga el banco": es el <strong>coste de oportunidad</strong>, es decir, el rendimiento que se obtendría empleando ese capital en la mejor alternativa de riesgo comparable. Un proyecto debe superar esa tasa para merecer la inversión, porque si no, se está destruyendo valor respecto a la alternativa.</p>

<h4>Los tres criterios y sus defectos</h4>
<table>
  <tr><th>Criterio</th><th>Cómo se calcula</th><th>Defecto</th></tr>
  <tr><td>VPN</td><td>Suma de flujos actualizados menos inversión</td><td>Ninguno conceptual: es el criterio principal. Aceptar si VPN mayor que 0</td></tr>
  <tr><td>TIR</td><td>Tasa que hace VPN = 0; aceptar si supera la tasa de descuento</td><td>Puede haber varias TIR o ninguna; no refleja el tamaño; supone reinversión a la propia TIR</td></tr>
  <tr><td>Período de recuperación</td><td>Tiempo hasta recuperar la inversión</td><td>Ignora todo lo que ocurre después y no descuenta el tiempo (salvo la variante descontada)</td></tr>
</table>
<p>Ejemplo numérico que conviene saber resolver de cabeza:</p>
<pre><code>Inversion inicial: 100 000
Flujos: anio 1 = 60 000, anio 2 = 60 000
Tasa de descuento r = 10%

VPN = 60 000/1.10 + 60 000/1.21 - 100 000
    = 54 545 + 49 587 - 100 000
    = +4 132   =>  el proyecto crea valor, se acepta</code></pre>
<p>Tres reglas de examen que se fallan con frecuencia:</p>
<ul>
  <li><strong>Los costes hundidos son irrelevantes.</strong> Lo ya gastado no se recupera y no debe influir en la decisión de continuar. Seguir adelante solo porque "ya hemos invertido mucho" es la falacia del coste hundido, y es la que mantiene vivos proyectos muertos.</li>
  <li><strong>Se comparan alternativas, no proyectos aislados.</strong> La pregunta correcta no es "¿este proyecto da VPN positivo?" sino "¿este uso del capital rinde más que el siguiente mejor uso?".</li>
  <li><strong>El riesgo se refleja en la tasa.</strong> Un proyecto incierto se descuenta a una tasa mayor; no se "arregla" ajustando los flujos al alza de forma optimista.</li>
</ul>

<h4>Costes que hay que saber nombrar</h4>
<ul>
  <li><strong>Coste del ciclo de vida:</strong> desarrollo más operación, mantenimiento, licencias y retirada. Un sistema barato de construir y carísimo de operar es una mala decisión disfrazada de ahorro.</li>
  <li><strong>Coste total de propiedad:</strong> incluye infraestructura, personal, formación, soporte y cumplimiento.</li>
  <li><strong>Coste de oportunidad:</strong> lo que se deja de ganar por destinar recursos a esta opción.</li>
  <li><strong>Comparación construir frente a comprar o suscribir:</strong> se resuelve comparando valori presente de costes de cada alternativa <em>en el mismo horizonte temporal</em>, y considerando que construir añade coste de mantenimiento futuro que comprar traslada al proveedor.</li>
</ul>

<h4>Criterios de priorización y selección de portafolio</h4>
<p>Cuando hay más proyectos que capacidad, la selección es un problema de asignación de recursos escasos. Los métodos habituales, de menos a más formalidad:</p>
<ul>
  <li><strong>Puntuación ponderada (scoring):</strong> se definen criterios (valor estratégico, riesgo, retorno, esfuerzo), se ponderan y se puntúa cada proyecto. Simple, transparente y fácilmente manipulable si los pesos se eligen a conveniencia.</li>
  <li><strong>Clasificación por valor y esfuerzo:</strong> una matriz que separa lo que da mucho valor con poco esfuerzo (hacer ya), mucho valor con mucho esfuerzo (planificar), poco valor con poco esfuerzo (relleno) y poco valor con mucho esfuerzo (no hacer).</li>
  <li><strong>Modelos de optimización:</strong> selección bajo restricciones de presupuesto y personal, formulada como programación entera. Da la solución óptima pero exige datos que muchas organizaciones no tienen.</li>
  <li><strong>Criterios de priorización ágiles:</strong> MoSCoW (debe, debería, podría, no ahora), el modelo de Kano (básico, de desempeño, de deleite) y el coste del retraso ponderado (WSJF), que ordena por valor dividido entre tamaño, poniendo precio explícito a no hacerlo ahora.</li>
</ul>
<div class="callout"><div class="ct">La pregunta que ordena todo</div><p>Un portafolio se decide con una pregunta incómoda: <strong>¿qué proyecto vamos a <em>dejar de hacer</em> para hacer este?</strong> Si la respuesta es "ninguno, se hace todo a la vez", lo que ocurrirá es que todos avanzarán despacio y los plazos se incumplirán en conjunto. La capacidad finita es la restricción, y negarla no la elimina.</p></div>
`,
      keyPoints: [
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
      traps: [
        "Aceptar un proyecto por su TIR sin comprobar que el VPN sea positivo y comparable.",
        "Continuar un proyecto por lo ya invertido (falacia del coste hundido).",
        "Ajustar flujos al alza para hacer rentable un proyecto en lugar de subir la tasa.",
        "Comparar construir y comprar en horizontes temporales distintos.",
        "Olvidar los costes de operación y mantenimiento al evaluar la alternativa barata.",
        "Priorizar por scoring cuando los pesos se fijaron para justificar la decisión ya tomada."
      ],
      resources: [
        { type: "libro", title: "Project Management: A Systems Approach", author: "Harold Kerzner", note: "Capítulos de viabilidad económica, VPN, TIR y selección de proyectos.", url: "" },
        { type: "libro", title: "Corporate Finance", author: "Brealey, Myers & Allen", note: "Para los fundamentos financieros con rigor: actualización, coste de capital y presupuesto de capital.", url: "" },
        { type: "libro", title: "The Principles of Product Development Flow", author: "Donald Reinertsen", note: "El coste del retraso y por qué priorizar por valor dividido entre tamaño es defendible.", url: "" },
        { type: "libro", title: "Waltzing with Bears", author: "DeMarco & Lister", note: "Gestión de riesgo en proyectos con enfoque económico: por qué ocultar el riesgo es lo caro.", url: "" }
      ],
      quiz: [
        { q: "Una inversión de 100 000 genera 60 000 en el año 1 y 60 000 en el año 2. Con r = 10%, ¿cuál es el VPN?", options: ["20 000", "4 132 aproximadamente", "-4 132", "120 000"], answer: 1, explain: "54 545 + 49 587 − 100 000 = +4 132. Positivo: crea valor a esa tasa de descuento." },
        { q: "¿Qué representa la tasa de descuento en un análisis de VPN?", options: ["El interés de un préstamo", "El coste de oportunidad del capital: el rendimiento de la mejor alternativa de riesgo comparable", "La inflación del país", "El margen de beneficio esperado"], answer: 1, explain: "Si el proyecto no supera esa tasa, se destruye valor respecto a emplear el capital en otra cosa." },
        { q: "Se han gastado 500 000 en un proyecto y el VPN de lo que queda por hacer es negativo. ¿Qué recomienda el análisis?", options: ["Continuar para no perder lo invertido", "Cancelar: los 500 000 son un coste hundido y no deben influir en la decisión de seguir", "Continuar y aumentar el presupuesto", "Repetir el análisis hasta que dé positivo"], answer: 1, explain: "Es la falacia del coste hundido. Solo cuentan los flujos futuros frente a las alternativas actuales." },
        { q: "¿Cuál es el defecto principal del período de recuperación como criterio de decisión?", options: ["Es difícil de calcular", "Ignora todos los flujos posteriores a la recuperación y no descuenta el tiempo", "Requiere conocer la TIR", "Solo sirve para proyectos públicos"], answer: 1, explain: "Puede preferir un proyecto que recupera rápido y luego no rinde nada frente a otro con recuperación más lenta y retorno mucho mayor." },
        { q: "Un proveedor ofrece una licencia mensual y el equipo propone construir la misma funcionalidad. ¿Qué hay que comparar?", options: ["Solo el coste de desarrollo", "El valor presente de los costes de cada alternativa en el mismo horizonte, incluyendo operación, mantenimiento y soporte", "Solo la licencia anual", "El número de desarrolladores disponibles"], answer: 1, explain: "Construir traslada al equipo un coste de mantenimiento permanente; suscribir lo traslada al proveedor a cambio de una cuota." },
        { q: "¿Por qué la TIR puede ser un criterio engañoso?", options: ["Porque siempre es menor que el VPN", "Porque puede haber varias tasas que anulen el VPN o ninguna, y no refleja el tamaño de la inversión", "Porque no tiene en cuenta el tiempo", "Porque solo aplica a bonos"], answer: 1, explain: "Con flujos que cambian de signo más de una vez puede haber múltiples TIR. Además, un proyecto pequeño con TIR altísima puede aportar menos valor absoluto que uno grande con TIR menor." }
      ]
    },
    {
      id: "py-m7",
      title: "Gestión del cambio organizacional y adopción",
      level: "avanzado",
      hours: 5,
      objectives: [
        "Explicar por qué la mayoría de los fracasos de proyecto son de adopción y no técnicos.",
        "Aplicar los modelos de Kotter y ADKAR con sus diferencias y su uso conjunto.",
        "Diagnosticar cultura organizacional con el modelo de Schein y anticipar resistencia."
      ],
      lesson: `
<h4>El problema no es el software</h4>
<p>Un sistema técnicamente correcto que nadie usa es un fracaso completo. La distinción que ordena este módulo: un proyecto entrega <strong>salidas</strong> (el sistema funcionando), habilita <strong>resultados</strong> (el proceso mejora) y solo genera <strong>beneficios</strong> si hay <strong>adopción</strong>. Muchas metodologías de gestión se detienen en las salidas, que es la parte que el equipo controla, y por eso el valor nunca llega.</p>
<p>La consecuencia práctica para el examen: cuando una pregunta describe un proyecto que cumplió alcance, plazo y presupuesto pero no generó el beneficio esperado, la respuesta casi siempre es <strong>fallo de gestión del cambio</strong>, no fallo técnico ni de planificación.</p>

<h4>Kotter: ocho pasos para el cambio</h4>
<ol>
  <li><strong>Crear sentido de urgencia:</strong> sin urgencia compartida no hay movimiento. La urgencia se construye con datos y con consecuencias visibles, no con discursos.</li>
  <li><strong>Formar una coalición guía</strong> con autoridad, credibilidad, liderazgo y capacidad de comunicación.</li>
  <li><strong>Formular una visión clara</strong> y una estrategia para lograrla. Una visión que requiere un párrafo explicativo no es una visión.</li>
  <li><strong>Comunicar la visión</strong> por muchos canales y con el ejemplo de los líderes.</li>
  <li><strong>Eliminar obstáculos:</strong> procesos, sistemas de incentivos y estructuras que impiden actuar de la forma nueva. Este paso es el que más se salta, y es el que explica la mayoría de los fracasos: se pide cambio con incentivos que premian lo viejo.</li>
  <li><strong>Generar victorias a corto plazo</strong> visibles y sin ambigüedad, para sostener el esfuerzo.</li>
  <li><strong>Consolidar y no declarar la victoria demasiado pronto.</strong> La recaída es el patrón más documentado.</li>
  <li><strong>Anclar los cambios en la cultura</strong> para que sobrevivan al impulso inicial.</li>
</ol>

<h4>ADKAR: el modelo del individuo</h4>
<p>Kotter describe el cambio organizacional descendente; ADKAR (Prosci) describe lo que tiene que ocurrir <strong>dentro de cada persona</strong>, en orden y sin saltos:</p>
<pre><code>A - Awareness  (conciencia):  por que hay que cambiar
D - Desire     (deseo):       quiero participar en el cambio
K - Knowledge  (conocimiento): se como cambiar
A - Ability    (capacidad):   puedo hacerlo en mi trabajo real, con mis herramientas
R - Reinforcement (refuerzo):  se sostiene con incentivos y seguimiento</code></pre>
<p>Su valor diagnóstico es que los bloqueos ocurren en un punto concreto, y el remedio es distinto en cada caso. Un equipo con conocimiento y sin deseo no necesita más formación: necesita entender qué gana y qué pierde. Un equipo con deseo y sin capacidad no necesita motivación: necesita que se le quiten barreras. <strong>Confundir la etapa es el error más frecuente: se responde con formación a un problema de deseo</strong>.</p>

<h4>Cultura organizacional: el modelo de Schein</h4>
<p>La cultura es la razón por la que los cambios no se anclan. Schein la describe en tres niveles, de lo visible a lo profundo:</p>
<ul>
  <li><strong>Artefactos:</strong> lo observable — oficinas, procesos, vocabulario, organigrama, qué se premia en la práctica.</li>
  <li><strong>Valores declarados:</strong> la estrategia, la misión, lo que la organización dice valorar.</li>
  <li><strong>Supuestos básicos subyacentes:</strong> creencias dadas por ciertas que nadie discute, y que determinan el comportamiento real. Aquí está la cultura de verdad.</li>
</ul>
<p>La brecha entre valores declarados y supuestos básicos explica la frase que aparece en proyectos de cambio: "aquí se dice que se fomenta el error aprendido, pero quien falla no asciende". Un cambio que contradice un supuesto básico no se sostiene con más comunicación: exige cambiar incentivos y decisiones visibles.</p>

<h4>Difusión y resistencia</h4>
<p>La <strong>curva de difusión de innovaciones</strong> (Rogers) describe la adopción en el tiempo y clasifica a los adoptantes en innovadores, adoptadores tempranos, mayoría temprana, mayoría tardía y rezagados. Su utilidad práctica es que la resistencia no es un bloque homogéneo: hay que ganar primero a los adoptadores tempranos, que son los que dan credibilidad al resto. La masa crítica se alcanza en el punto de inflexión de la curva, no al principio.</p>
<p>Sobre la <strong>resistencia</strong>, tres precisiones que cambian la respuesta:</p>
<ul>
  <li>No es irracional ni obstruccionismo gratuito: suele señalar una <strong>pérdida real</strong> (estatus, autonomía, dominio, comodidad) o información que la dirección no tiene.</li>
  <li>Se gestiona con <strong>participación temprana</strong>, no con imposición. Quien participó en el diseño resiste mucho menos.</li>
  <li>Las reacciones emocionales ante el cambio siguen un patrón predecible: negación, resistencia activa, exploración y compromiso. Confundir la fase de resistencia con una oposición definitiva lleva a abandonar cambios que estaban madurando.</li>
</ul>
<div class="callout"><div class="ct">Medir adopción, no solo entrega</div><p>Si el objetivo es la adopción, hay que medirla: porcentaje de uso real, profundidad de uso, procesos migrados, tiempo ahorrado. Un indicador de proyecto que solo cuenta entregas permitirá declarar el éxito sin ningún beneficio. Para cerrar el círculo hay que definir los indicadores de adopción <strong>antes</strong> de desplegar, en el mismo plan donde se define el alcance.</p></div>
`,
      keyPoints: [
        "Salidas, resultados y beneficios son tres niveles: sin adopción no hay valor.",
        "Cuando un proyecto cumple alcance, plazo y coste pero no genera beneficio, falla la gestión del cambio.",
        "Kotter: urgencia, coalición, visión, comunicación, eliminar obstáculos, victorias tempranas, consolidar, anclar.",
        "ADKAR es individual y ordenado: conciencia, deseo, conocimiento, capacidad, refuerzo.",
        "Un problema de deseo no se resuelve con formación.",
        "Schein: artefactos, valores declarados y supuestos básicos; la cultura real está en los supuestos.",
        "La resistencia señala pérdidas reales y se gestiona con participación temprana.",
        "Hay que medir adopción, y definir sus indicadores antes de desplegar."
      ],
      traps: [
        "Atribuir a un problema técnico lo que es falta de adopción.",
        "Responder con formación a la falta de deseo, o con motivación a la falta de capacidad.",
        "Pedir cambio sin cambiar los incentivos que premian la conducta anterior.",
        "Declarar el éxito en el despliegue sin medir uso ni beneficio.",
        "Tratar la resistencia como obstrucción irracional en lugar de como información.",
        "Confundir los valores declarados de la organización con su cultura real."
      ],
      resources: [
        { type: "libro", title: "Leading Change", author: "John P. Kotter", note: "Los ocho pasos, con los casos que los originaron.", url: "" },
        { type: "libro", title: "ADKAR: A Model for Change in Business, Government and Our Community", author: "Jeffrey Hiatt", note: "El modelo individual y su uso diagnóstico.", url: "" },
        { type: "libro", title: "Organizational Culture and Leadership", author: "Edgar Schein", note: "Los tres niveles de la cultura. Fundamental para entender por qué los cambios no se anclan.", url: "" },
        { type: "libro", title: "Diffusion of Innovations", author: "Everett Rogers", note: "La curva de adopción y sus categorías, con la noción de masa crítica.", url: "" },
        { type: "libro", title: "Switch", author: "Heath & Heath", note: "Versión práctica y breve de la gestión del cambio: dirigir al jinete, motivar al elefante y allanar el camino.", url: "" }
      ],
      quiz: [
        { q: "Un proyecto entrega el sistema en plazo y presupuesto, pero el proceso no mejora. ¿Cuál es la causa más probable?", options: ["Un fallo técnico", "Falta de adopción: no hay gestión del cambio", "Error en la estimación", "Falta de pruebas"], answer: 1, explain: "Las salidas se entregaron, pero los beneficios requieren que la gente use el sistema y cambie su forma de trabajar." },
        { q: "Un equipo sabe perfectamente cómo usar la nueva herramienta pero no la usa. Según ADKAR, ¿en qué etapa está el bloqueo?", options: ["Conocimiento", "Deseo", "Capacidad", "Refuerzo"], answer: 1, explain: "Tiene conocimiento pero no deseo. Más formación no sirve: hay que trabajar qué gana y qué pierde con el cambio." },
        { q: "En el modelo de Schein, ¿dónde está la cultura real de una organización?", options: ["En los artefactos visibles", "En los supuestos básicos subyacentes, que se dan por ciertos y no se discuten", "En la misión publicada", "En el organigrama"], answer: 1, explain: "Los valores declarados pueden contradecir los supuestos básicos, y en ese caso el comportamiento sigue a los supuestos." },
        { q: "Un proyecto pide a los equipos adoptar un proceso nuevo, pero las evaluaciones de desempeño siguen premiando la conducta anterior. ¿Qué paso de Kotter se omitió?", options: ["Crear urgencia", "Eliminar obstáculos: los incentivos que impiden actuar de la forma nueva", "Generar victorias tempranas", "Formar la coalición"], answer: 1, explain: "Es el paso que más se salta y la causa más común de recaída: se pide cambio mientras se recompensa lo viejo." },
        { q: "Los usuarios se resisten al nuevo sistema. ¿Cuál es la interpretación más útil?", options: ["Son obstruccionistas", "Señalan una pérdida real (autonomía, comodidad, estatus) o información que la dirección desconoce", "Falta formación técnica", "El sistema es defectuoso"], answer: 1, explain: "La resistencia suele ser información, y se gestiona con participación temprana en el diseño del cambio." },
        { q: "¿Cuándo deben definirse los indicadores de adopción?", options: ["Después del despliegue, con datos reales", "Antes de desplegar, en el mismo plan donde se define el alcance", "Nunca: basta con medir entregas", "Al cerrar el proyecto"], answer: 1, explain: "Si no se definen antes, no habrá línea base ni forma de saber si el beneficio llegó, y el proyecto se declarará exitoso por entregar." }
      ]
    },
    {
      id: "py-m8",
      title: "Negociación, conflicto y liderazgo de equipos",
      level: "avanzado",
      hours: 5,
      objectives: [
        "Distinguir negociación posicional de negociación por intereses y aplicar el método de Harvard.",
        "Elegir un estilo de gestión de conflicto según la situación, en lugar de tener un estilo fijo.",
        "Explicar qué hace funcionar a un equipo distribuido y cómo se degrada la confianza."
      ],
      lesson: `
<h4>Negociación: posiciones frente a intereses</h4>
<p>La negociación posicional consiste en defender una cifra o una postura y ceder por tramos. Su problema es que consume valor: las partes se anclan, el acuerdo refleja el poder relativo y no la calidad de las razones, y la relación se deteriora en cada ronda.</p>
<p>El método de negociación por intereses (Harvard) se apoya en cuatro elementos:</p>
<ol>
  <li><strong>Separar las personas del problema:</strong> atacar el problema sin atacar a quien lo plantea. Duro con el asunto, suave con la persona.</li>
  <li><strong>Centrarse en los intereses, no en las posiciones:</strong> la posición es lo que se pide; el interés es por qué se pide. Detrás de "necesito dos semanas más" suele haber "temo desplegar sin pruebas de carga".</li>
  <li><strong>Generar opciones de beneficio mutuo:</strong> ampliar el pastel antes de repartirlo. Casi siempre hay diferencias de prioridades, de plazos y de tolerancia al riesgo que permiten intercambios (negociación integrativa).</li>
  <li><strong>Insistir en criterios objetivos:</strong> precios de referencia, normas técnicas, precedentes, costes demostrables. Un criterio externo despersonaliza la discusión.</li>
</ol>
<pre><code>Conceptos que hay que nombrar con precision:

MAAN (BATNA): mejor alternativa a un acuerdo negociado.
   Es el punto de comparacion. Sin MAAN claro se acepta
   cualquier cosa y se negocia desde el miedo.

ZOPA: zona de posible acuerdo, el solapamiento entre lo
   minimo aceptable de cada parte. Si no existe, no hay
   acuerdo posible y forzarlo es un error.

Anclaje: el primer numero dicho influye en el resultado,
   por eso conviene preparar datos antes de empezar.</code></pre>
<p>Sobre el <strong>anclaje</strong>, la recomendación práctica que se pregunta: llegar con criterios objetivos y datos propios, porque quien no tiene referencia acepta el marco del otro. Y una advertencia que distingue la negociación de posiciones de la integrativa: en proyectos de software los recursos, el alcance y la fecha suelen ser negociables, pero <strong>la calidad no debería serlo</strong>: vender calidad a cambio de plazo produce un acuerdo que se pagará con intereses.</p>

<h4>Conflictos: estilos y elección</h4>
<p>El modelo de Thomas-Kilmann describe cinco estilos según dos dimensiones (cuánto se atiende a los propios intereses y cuánto a los de la otra parte):</p>
<table>
  <tr><th>Estilo</th><th>Cuándo es adecuado</th><th>Cuándo es dañino</th></tr>
  <tr><td>Competir</td><td>Emergencias, decisiones de vida o muerte, asuntos de principios</td><td>Uso habitual: destruye la confianza y silencia información</td></tr>
  <tr><td>Colaborar</td><td>Asuntos importantes, tiempo disponible, relación a largo plazo</td><td>Conflictos triviales donde el coste supera el beneficio</td></tr>
  <tr><td>Comprometerse</td><td>Soluciones temporales, plazos ajustados, posiciones de igual poder</td><td>Como salida por defecto: acuerdos mediocres que nadie defiende</td></tr>
  <tr><td>Evitar</td><td>Tema trivial, momento inadecuado, necesidad de enfriar</td><td>Evasión crónica: el conflicto se acumula y estalla peor</td></tr>
  <tr><td>Ceder</td><td>El asunto importa mucho más al otro y la relación prima</td><td>De forma sistemática: se pierde credibilidad</td></tr>
</table>
<p>Lo que se evalúa no es tener un estilo favorito, sino <strong>elegirlo según la situación</strong>. Un director que compite siempre y otro que evita siempre cometen el mismo error con distinto signo.</p>

<h4>Equipos distribuidos</h4>
<p>La distribución rompe tres cosas que en co-locación eran gratis: la comunicación informal, la sincronía y la confianza por contacto. Las prácticas que compensan:</p>
<ul>
  <li><strong>Comunicación asíncrona por defecto:</strong> decisiones escritas, documentos compartidos y canales con contexto. Si una decisión no está escrita, no existe para quien está en otro huso horario.</li>
  <li><strong>Solapamiento de horario explícito:</strong> unas horas de coincidencia garantizada valen más que la disponibilidad nominal todo el día.</li>
  <li><strong>Contratos de trabajo claros:</strong> qué se espera, cuándo y en qué formato. La ambigüedad que en co-locación se resuelve preguntando, en distribuido se resuelve suponiendo.</li>
  <li><strong>Contexto escrito para las decisiones:</strong> sobre todo el <em>por qué</em>. Sin él, las decisiones se reinterpretan mal y se reabren constantemente.</li>
</ul>
<p>Sobre la <strong>confianza</strong>, el modelo más útil la descompone en tres componentes: <strong>competencia</strong> (hace bien su trabajo), <strong>benevolencia</strong> (le importa el interés del equipo y no solo el suyo) y <strong>integridad</strong> (cumple lo que dice). En equipos distribuidos la benevolencia es la que más se erosiona, porque no se observan las señales informales que la sostienen, y de ahí que las prácticas de reconocimiento explícito tengan tanto peso.</p>

<h4>Liderazgo y motivación</h4>
<p>Dos distinciones que se preguntan:</p>
<ul>
  <li><strong>Liderazgo transaccional frente a transformacional:</strong> el primero intercambia recompensa por cumplimiento y es adecuado para operaciones estables; el segundo cambia expectativas y capacidades, y es el que se necesita en contextos de cambio. No son excluyentes: un buen responsable usa ambos según la situación.</li>
  <li><strong>Motivación extrínseca e intrínseca:</strong> los incentivos externos funcionan para tareas mecánicas y pueden <em>empeorar</em> el rendimiento en tareas creativas o de resolución de problemas (el efecto de sobrejustificación). Para trabajo cognitivo, los tres motores que importan son <strong>autonomía, maestría y propósito</strong>. Es la razón por la que la microgestión degrada el rendimiento de un equipo competente.</li>
</ul>
<p>Y un cierre que resume bien el área: <strong>los proyectos complejos con plazos exigentes no fallan por falta de herramientas de planificación, sino por falta de criterio en las decisiones y por mala gestión de las personas que tienen que sostenerlas</strong>. El perfil de egreso pide, literalmente, "espíritu de crítica constructiva y consolidación del equipo de trabajo": eso no se logra con un diagrama de Gantt.</p>
`,
      keyPoints: [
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
      traps: [
        "Negociar sobre posiciones cuando el problema es de intereses.",
        "Confundir MAAN con el límite mínimo aceptable: es la alternativa que existe si no hay acuerdo.",
        "Tener un único estilo de gestión de conflicto para todas las situaciones.",
        "Vender calidad para conservar la fecha: se paga con intereses.",
        "Suponer que en un equipo distribuido la comunicación informal surgirá sola.",
        "Aplicar incentivos externos a tareas creativas, donde pueden reducir la motivación."
      ],
      resources: [
        { type: "libro", title: "Getting to Yes", author: "Fisher, Ury & Patton", note: "El método de negociación por intereses de Harvard, breve y directo.", url: "" },
        { type: "libro", title: "Getting Past No", author: "William Ury", note: "Cómo negociar con quien no colabora: romper el ciclo de acción y reacción.", url: "" },
        { type: "libro", title: "The Five Dysfunctions of a Team", author: "Patrick Lencioni", note: "Confianza, conflicto, compromiso, responsabilidad y resultados. Marco claro para preguntas de equipo.", url: "" },
        { type: "libro", title: "Drive", author: "Daniel H. Pink", note: "Autonomía, maestría y propósito, y el efecto perverso de los incentivos en trabajo cognitivo.", url: "" },
        { type: "libro", title: "Peopleware", author: "DeMarco & Lister", note: "El clásico sobre por qué los equipos rinden o no rinden, y el coste de interrumpirlos.", url: "" }
      ],
      quiz: [
        { q: "El cliente exige dos semanas más de plazo. Al preguntar, resulta que teme desplegar sin pruebas de carga. ¿Qué elemento del método de Harvard se aplicó?", options: ["Separar personas del problema", "Centrarse en intereses en lugar de posiciones", "Generar opciones de beneficio mutuo", "Insistir en criterios objetivos"], answer: 1, explain: "La posición era 'dos semanas'; el interés era la confianza en la estabilidad. Conocer el interés abre opciones que la posición cierra." },
        { q: "¿Qué es el MAAN (BATNA)?", options: ["El mínimo aceptable en la negociación", "El mejor resultado posible", "La mejor alternativa a un acuerdo negociado: lo que se hará si no hay acuerdo", "La primera oferta"], answer: 2, explain: "Es el punto de comparación que determina si conviene aceptar. Confundirlo con el mínimo aceptable es el error más común." },
        { q: "Dos partes tienen rangos aceptables que no se solapan. ¿Qué implica?", options: ["Hay que negociar más tiempo", "No existe zona de posible acuerdo: el acuerdo es imposible y forzarlo produce un compromiso que se incumplirá", "Basta con generar más opciones", "Hay que usar criterios objetivos"], answer: 1, explain: "Sin ZOPA, la única salida honesta es cambiar las condiciones (ampliar el pastel) o reconocer que no hay trato." },
        { q: "Un conflicto menor surge en una reunión con el equipo, con plazos ajustados y sin impacto relevante. ¿Qué estilo de Thomas-Kilmann es más adecuado?", options: ["Competir", "Colaborar en profundidad", "Evitar o comprometer rápidamente, según el caso", "Ceder siempre"], answer: 2, explain: "Para lo trivial con coste superior al beneficio, gastar tiempo en colaboración es un mal uso del recurso. El criterio es la situación, no la preferencia." },
        { q: "En un equipo distribuido en tres husos horarios, ¿qué práctica es imprescindible?", options: ["Reuniones diarias de todos", "Comunicación asíncrona escrita y decisiones documentadas con su contexto", "Más correos de seguimiento", "Centralizar todas las decisiones en un líder"], answer: 1, explain: "Sin registro escrito, quien no coincidió en horario carece de la decisión y de su porqué, y la reinterpretará." },
        { q: "Se aplican bonificaciones por productividad medida en líneas de código a un equipo que hace trabajo de diseño complejo. ¿Qué se espera?", options: ["Mejora clara", "Posible deterioro: los incentivos externos pueden reducir la motivación intrínseca en tareas cognitivas y desplazar el foco a la métrica", "Ningún efecto", "Mejora solo si la bonificación es grande"], answer: 1, explain: "El efecto de sobrejustificación y la ley de Goodhart se combinan: la métrica se convierte en el objetivo y deja de medir lo que importaba." }
      ]
    }
  ],
  books: [
    { type: "libro", title: "A Guide to the Project Management Body of Knowledge (PMBOK Guide)", author: "PMI", note: "Referencia formal de conceptos y procesos.", url: "" },
    { type: "libro", title: "Project Management: A Systems Approach to Planning, Scheduling and Controlling", author: "Harold Kerzner", note: "El más didáctico para redes, PERT/CPM y valor ganado.", url: "" },
    { type: "libro", title: "Accelerate", author: "Forsgren, Humble & Kim", note: "Evidencia empírica sobre prácticas de entrega y rendimiento organizacional.", url: "" },
    { type: "libro", title: "Kanban", author: "David J. Anderson", note: "Flujo, WIP y tiempo de ciclo con base operativa.", url: "" },
    { type: "libro", title: "Leading Change", author: "John P. Kotter", note: "Los ocho pasos del cambio organizacional y sus casos de origen.", url: "" },
    { type: "libro", title: "Getting to Yes", author: "Fisher, Ury & Patton", note: "Negociación por intereses: el método de Harvard, breve y aplicable.", url: "" },
    { type: "libro", title: "Corporate Finance", author: "Brealey, Myers & Allen", note: "Fundamentos financieros para VPN, TIR y coste de capital.", url: "" },
    { type: "libro", title: "Peopleware", author: "DeMarco & Lister", note: "Por qué los equipos rinden y el coste real de la interrupción y la microgestión.", url: "" }
  ],
  videos: [
    { type: "video", title: "Project Management Foundations", author: "Cursos abiertos", note: "Rápido para fijar vocabulario de PMI si vienes de ingeniería.", url: "" },
    { type: "video", title: "Agile y Scrum (sesiones)", author: "Scrum Alliance y conferencias", note: "Prefiere charlas con casos reales y críticas al escalado.", url: "" }
  ],
  courses: [
    { type: "curso", title: "Gestión de Proyectos", author: "Coursera / universidades iberoamericanas", note: "Suele incluir ejercicios de camino crítico y valor ganado, que es lo que rentabiliza.", url: "" }
  ]
});
