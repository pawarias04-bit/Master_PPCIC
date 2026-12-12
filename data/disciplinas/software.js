/* ============================================================
   Disciplina 2 — Desarrollo y análisis de sistemas de software
   ============================================================ */
window.CURRICULUM = window.CURRICULUM || { meta: {}, disciplines: [] };
window.CURRICULUM.disciplines.push({
  id: "software",
  name: "Desarrollo y análisis de sistemas de software",
  short: "Software",
  icon: "🧩",
  color: "#3fd18b",
  blurb: "Cómo se construye software que se pueda mantener: procesos, requisitos, diseño modular, verificación y medición objetiva de la calidad.",
  why: "Es el área más 'de criterio': casi ninguna pregunta tiene una sola respuesta correcta, pero sí hay razonamientos defendibles y falacias evidentes (por ejemplo, creer que más pruebas compensan un mal diseño). El examen suele pedir distinguir conceptos que se confunden a diario: verificación frente a validación, acoplamiento frente a cohesión, prueba de caja negra frente a estructural.",
  guide: "Estudia primero el vocabulario con precisión. Después los atributos de calidad y las métricas: son la parte que se puede razonar con números. Los procesos (ágil, cascada) al final, porque sin entender calidad se memorizan sin criterio.",
  route: [
    { title: "Proceso y requisitos", detail: "Vocabulario y ciclo de vida. Aprender a distinguir requisito funcional de atributo de calidad." },
    { title: "Diseño y arquitectura", detail: "Modularidad, acoplamiento y cohesión, estilos arquitectónicos y sus compromisos." },
    { title: "Verificación y pruebas", detail: "Los niveles de prueba, las técnicas y qué garantiza cada una." },
    { title: "Arquitecturas distribuidas y consistencia", detail: "Patrones que resuelven lo que la distribución rompe: sagas, outbox, CAP y PACELC." },
    { title: "Especificación y verificación formal", detail: "Contratos, lógica de Hoare y verificación de modelos. Para componentes donde el fallo no es aceptable." },
    { title: "Entrega continua y operación", detail: "CI/CD, liberación progresiva, SLI/SLO y los indicadores que miden de verdad." },
    { title: "Evolución y mantenimiento", detail: "Leyes de Lehman, minería de repositorios, higuera estranguladora y análisis de impacto." }
  ],
  modules: [
    {
      id: "sw-m1",
      title: "Proceso de software, ciclos de vida y requisitos",
      level: "base",
      hours: 4,
      objectives: [
        "Distinguir requisitos funcionales de atributos de calidad y de restricciones.",
        "Comparar modelos de ciclo de vida y justificar la elección según el riesgo.",
        "Explicar qué aporta realmente la iteración frente a la entrega en cascada."
      ],
      lesson: `
<h4>Qué es un proceso de software</h4>
<p>Un proceso es el conjunto de actividades, roles y artefactos que convierten una necesidad en software funcionando. Todo proceso real contiene al menos cuatro actividades: <strong>especificación</strong>, <strong>desarrollo</strong>, <strong>validación</strong> y <strong>evolución</strong>. Los modelos de ciclo de vida son formas de organizar esas actividades, no religiones.</p>
<table>
  <tr><th>Modelo</th><th>Cuándo tiene sentido</th><th>Riesgo principal</th></tr>
  <tr><td>Cascada</td><td>Requisitos estables y verificables por contrato</td><td>Todo el riesgo se descubre al final; el cambio es carísimo</td></tr>
  <tr><td>Iterativo e incremental</td><td>Requisitos que se aclaran con el uso</td><td>Deriva de alcance si no hay criterio de salida por iteración</td></tr>
  <tr><td>Espiral</td><td>Proyectos grandes con riesgo alto y evaluable</td><td>Costoso de gestionar; exige pericia en análisis de riesgo</td></tr>
  <tr><td>Ágil (Scrum, XP, Kanban)</td><td>Entornos cambiantes con acceso al cliente</td><td>Se confunde con "sin planificación"; deuda técnica acumulada</td></tr>
  <tr><td>V y prototipos</td><td>Sistemas críticos y aclaración de interfaz de usuario</td><td>El prototipo se convierte en producto sin rediseño</td></tr>
</table>
<p>La pregunta de examen no es "¿cuál es el mejor?" sino "¿qué modelo reduce el riesgo <em>de este</em> proyecto?". Si los requisitos son estables y el contrato es fijo, la cascada no es un pecado. Si el cliente no sabe lo que quiere, la cascada es una forma cara de averiguarlo.</p>

<h4>Ingeniería de requisitos</h4>
<p>Conviene separar tres categorías que se mezclan constantemente:</p>
<ul>
  <li><strong>Requisitos funcionales:</strong> qué hace el sistema. "El sistema permite registrar una prealerta con número de serie."</li>
  <li><strong>Atributos de calidad (no funcionales):</strong> cómo de bien lo hace. Rendimiento, disponibilidad, seguridad, usabilidad, mantenibilidad, portabilidad. Son los que deciden la arquitectura.</li>
  <li><strong>Restricciones:</strong> condiciones impuestas que no se negocian. Lenguaje obligatorio, normativa, presupuesto, plataforma.</li>
</ul>
<p>Regla práctica: un atributo de calidad bien escrito es <strong>medible y tiene un escenario</strong>. "Debe ser rápido" no es un requisito. "El 95% de las consultas de historial responden en menos de 300 ms con 500 usuarios concurrentes" sí lo es, y además es verificable.</p>
<p>Las técnicas de elicitación se eligen según lo que falla: entrevistas cuando el cliente conoce su dominio, observación cuando hace cosas que no verbaliza, prototipos cuando no sabe lo que quiere, análisis de documentos cuando hay normativa. La <strong>validación de requisitos</strong> busca defectos antes de construir: un requisito ambiguo descubierto en la especificación cuesta dos órdenes de magnitud menos que el mismo malentendido en producción.</p>

<h4>Trazabilidad</h4>
<p>La trazabilidad liga requisito → diseño → código → prueba. No es burocracia: es lo único que permite responder "si cambio esto, ¿qué se rompe?" y "¿qué requisito cubre esta prueba?". En sistemas regulados es obligatoria; en cualquier sistema grande es la diferencia entre mantener y adivinar.</p>
`,
      keyPoints: [
        "Cuatro actividades: especificación, desarrollo, validación, evolución.",
        "El modelo se elige por perfil de riesgo, no por moda.",
        "Funcional = qué hace; atributo de calidad = cómo de bien; restricción = condición impuesta.",
        "Un atributo de calidad sin métrica y sin escenario no es un requisito.",
        "La validación de requisitos es la fase más rentable para encontrar defectos.",
        "Trazabilidad responde a 'qué se rompe si cambio esto'."
      ],
      traps: [
        "Clasificar 'el sistema debe ser seguro' como requisito funcional.",
        "Afirmar que ágil significa ausencia de planificación o de documentación útil.",
        "Elegir el modelo por costumbre en lugar de por perfil de riesgo del proyecto.",
        "Confundir requisito con diseño: 'usar una cola de mensajes' es una decisión de diseño, no un requisito.",
        "Aceptar requisitos no verificables y descubrir la ambigüedad en las pruebas de aceptación."
      ],
      resources: [
        { type: "libro", title: "Software Engineering", author: "Ian Sommerville", note: "Capítulos de procesos y de ingeniería de requisitos. Es el texto más equilibrado y el más citado en programas de posgrado.", url: "" },
        { type: "libro", title: "Software Engineering: A Practitioner's Approach", author: "Pressman & Maxim", note: "Alternativa a Sommerville, con más plantillas y ejemplos de proceso.", url: "" },
        { type: "libro", title: "Requirements Engineering: From System Goals to UML Models", author: "Axel van Lamsweerde", note: "El texto serio de requisitos. Para profundizar en objetivos y atributos de calidad.", url: "" },
        { type: "paper", title: "No Silver Bullet — Essence and Accident in Software Engineering", author: "Frederick Brooks (1986)", note: "Explica por qué no existe una bala de plata: complejidad esencial frente a accidental. Lectura obligada.", url: "" }
      ],
      quiz: [
        { q: "¿Cuál de estos es un atributo de calidad y no un requisito funcional?", options: ["El sistema envía un correo al aprobar una solicitud", "El sistema soporta 1000 transacciones por segundo con latencia p99 menor a 200 ms", "El usuario puede exportar informes a PDF", "El sistema calcula el impuesto según la provincia"], answer: 1, explain: "Rendimiento con métrica y escenario es un atributo de calidad. Los otros tres describen funciones." },
        { q: "¿Cuándo es defendible elegir un modelo en cascada?", options: ["Siempre que el equipo sea grande", "Cuando los requisitos son estables, verificables y el contrato es fijo", "Cuando el cliente no sabe lo que quiere", "Cuando se quiere entregar valor cada dos semanas"], answer: 1, explain: "La cascada es razonable con requisitos estables y verificables. Su debilidad es el cambio tardío, no la secuencia en sí." },
        { q: "El mayor riesgo del modelo en cascada es:", options: ["Que no permite documentar", "Que la retroalimentación llega cuando corregir es más caro", "Que impide asignar roles", "Que no sirve para software embebido"], answer: 1, explain: "El coste de corregir crece con el tiempo; en cascada el cliente ve el sistema cuando ya casi no hay margen." },
        { q: "¿Qué significa que un requisito sea verificable?", options: ["Que el cliente lo aprobó por escrito", "Que existe un procedimiento objetivo para comprobar si se cumple", "Que está escrito en lenguaje formal", "Que está trazado a una prueba unitaria"], answer: 1, explain: "Verificable = se puede comprobar de forma objetiva. 'Rápido' no lo es; 'p99 < 200 ms con 500 usuarios' sí." },
        { q: "La trazabilidad requisito → diseño → código → prueba sirve principalmente para:", options: ["Cumplir un trámite documental", "Evaluar el impacto de un cambio y la cobertura de las pruebas", "Aumentar la velocidad de compilación", "Reducir el número de requisitos"], answer: 1, explain: "Sin trazabilidad no se puede saber qué se rompe al cambiar algo ni qué requisito cubre cada prueba." }
      ]
    },
    {
      id: "sw-m2",
      title: "Diseño, modularidad y arquitectura de software",
      level: "base",
      hours: 5,
      objectives: [
        "Aplicar los criterios de acoplamiento y cohesión para evaluar un diseño.",
        "Distinguir arquitectura de diseño detallado y describir estilos arquitectónicos con sus compromisos.",
        "Explicar la ocultación de información y su relación con la mantenibilidad."
      ],
      lesson: `
<h4>Modularidad: la única idea que resuelve complejidad</h4>
<p>Un módulo debe tener <strong>una razón para cambiar</strong> y ocultar una decisión de diseño detrás de una interfaz estable. Los dos criterios clásicos para evaluar cualquier descomposición son:</p>
<ul>
  <li><strong>Cohesión:</strong> qué tan relacionadas están las responsabilidades dentro del módulo. Alta cohesión es deseable.</li>
  <li><strong>Acoplamiento:</strong> cuánto depende un módulo de los detalles de otro. Bajo acoplamiento es deseable.</li>
</ul>
<p>En el examen suele aparecer la escala de cohesión, de peor a mejor: casual (sin relación), lógica (parámetros que deciden el comportamiento), temporal (cosas que ocurren en el mismo momento, típico de una inicialización), procedimental, comunicacional, secuencial y funcional (todo el módulo contribuye a una única tarea bien definida). Y la escala de acoplamiento, de peor a mejor: por contenido (un módulo modifica datos internos del otro), común (variables globales compartidas), externo, por control (se pasa un flag que decide el comportamiento del otro), por datos (se pasan solo los datos necesarios) y por mensaje.</p>
<p>La <strong>ocultación de información</strong> de Parnas es la idea madre: cada módulo debe encapsular una decisión que probablemente cambie (formato de fichero, algoritmo, protocolo). Cuando el cambio llega, toca un módulo en lugar de veinte.</p>

<h4>Principios de diseño orientado a objetos</h4>
<p>Un resumen que hay que poder explicar sin recitar siglas:</p>
<ul>
  <li><strong>Responsabilidad única:</strong> una clase, una razón para cambiar.</li>
  <li><strong>Abierto/cerrado:</strong> extender comportamiento sin modificar código existente.</li>
  <li><strong>Sustitución de Liskov:</strong> un subtipo debe poder usarse donde se espera el tipo base sin sorpresas. Romperlo con excepciones no declaradas o precondiciones más fuertes es un error de diseño.</li>
  <li><strong>Segregación de interfaces:</strong> muchas interfaces específicas mejor que una general.</li>
  <li><strong>Inversión de dependencias:</strong> depender de abstracciones, no de implementaciones.</li>
</ul>
<p>Estos principios no son fines en sí mismos: son heurísticas para reducir el coste del cambio. Aplicarlos dogmáticamente produce jerarquías de abstracción que nadie entiende, que es el problema opuesto.</p>

<h4>Arquitectura: qué se decide aquí</h4>
<p>La arquitectura son las decisiones <strong>caras de revertir</strong>: descomposición en componentes, comunicación entre ellos, elección de tecnologías estructurales, y sobre todo el modo en que se satisfacen los atributos de calidad. El diseño detallado es lo barato de cambiar.</p>
<table>
  <tr><th>Estilo</th><th>Fortalece</th><th>Debilita</th></tr>
  <tr><td>Capas</td><td>Separación de responsabilidades, testeabilidad</td><td>Puede añadir latencia y capas vacías de contenido</td></tr>
  <tr><td>Cliente-servidor / 3 capas</td><td>Simplicidad, despliegue conocido</td><td>Escalado monolítico, acoplamiento al servidor central</td></tr>
  <tr><td>Microservicios</td><td>Despliegue independiente, escalado por servicio, autonomía de equipos</td><td>Complejidad distribuida, consistencia eventual, coste operativo alto</td></tr>
  <tr><td>Tuberías y filtros</td><td>Reutilización y composición de transformaciones</td><td>Poco adecuado para interacción intensiva</td></tr>
  <tr><td>Orientado a eventos</td><td>Desacoplamiento temporal, escalabilidad</td><td>Difícil de razonar, depuración compleja, orden no garantizado</td></tr>
  <tr><td>Repositorio / pizarra</td><td>Datos compartidos y consistencia central</td><td>Cuello de botella y acoplamiento al esquema</td></tr>
</table>
<p>La decisión clave que exige justificación: <strong>monolito o distribuido</strong>. La respuesta honesta casi siempre es "empieza monolito modular" salvo que exista una razón organizativa real (equipos independientes) o de escala demostrada. La distribución no es gratis: convierte llamadas en red, transacciones en sagas y errores en fallos parciales.</p>
`,
      keyPoints: [
        "Alta cohesión y bajo acoplamiento: los dos criterios que resumen un buen diseño.",
        "Ocultación de información: encapsular la decisión que probablemente cambie.",
        "Acoplamiento por contenido y por común es el peor; por datos y por mensaje es el mejor.",
        "SOLID son heurísticas para abaratar el cambio, no dogmas.",
        "Arquitectura = decisiones caras de revertir; diseño detallado = decisiones baratas.",
        "El estilo arquitectónico se elige por el atributo de calidad que prioriza, no por popularidad."
      ],
      traps: [
        "Confundir cohesión con acoplamiento: son ejes independientes del mismo diseño.",
        "Asumir que microservicios es siempre superior: distribuye el problema, no lo elimina.",
        "Violar Liskov reforzando precondiciones en el subtipo o lanzando excepciones nuevas.",
        "Llamar arquitectura a cualquier decisión técnica: solo lo son las caras de revertir.",
        "Encapsular por clases en lugar de por decisiones de diseño que cambian."
      ],
      resources: [
        { type: "libro", title: "Software Architecture in Practice", author: "Bass, Clements & Kazman", note: "El mejor texto sobre atributos de calidad y tácticas arquitectónicas. Los capítulos de tácticas son oro.", url: "" },
        { type: "libro", title: "Clean Architecture", author: "Robert C. Martin", note: "Lectura útil sobre fronteras y dependencias; tómalo como heurística, no como ley.", url: "" },
        { type: "paper", title: "On the Criteria To Be Used in Decomposing Systems into Modules", author: "D. L. Parnas (1972)", note: "El artículo que fundó la modularidad moderna. Seis páginas que hay que leer al menos una vez.", url: "" },
        { type: "libro", title: "Design Patterns", author: "Gamma, Helm, Johnson & Vlissides", note: "Catálogo clásico. Úsalo como vocabulario compartido, no como recetario a aplicar sin motivo.", url: "" }
      ],
      quiz: [
        { q: "Un módulo agrupa funciones sin relación entre sí solo porque se ejecutan al arrancar el sistema. ¿Qué tipo de cohesión es?", options: ["Funcional", "Secuencial", "Temporal", "Comunicacional"], answer: 2, explain: "Cohesión temporal: lo único que une a los elementos es el momento en que se ejecutan. Es de las más débiles." },
        { q: "El módulo A accede directamente a una variable interna del módulo B. ¿Qué tipo de acoplamiento es?", options: ["Por datos", "Por control", "Por contenido", "Por mensaje"], answer: 2, explain: "Acoplamiento por contenido: el peor de la escala, porque acopla a la representación interna." },
        { q: "¿Qué caracteriza al principio de sustitución de Liskov?", options: ["Que un subtipo puede usarse donde se espera el tipo base sin alterar el comportamiento esperado", "Que toda clase debe tener una interfaz", "Que la herencia es siempre preferible a la composición", "Que los módulos deben ocultar su información"], answer: 0, explain: "Si el subtipo refuerza precondiciones o cambia el contrato, el cliente se rompe aunque el compilador no lo detecte." },
        { q: "¿Por qué la decisión monolito frente a microservicios es arquitectónica?", options: ["Porque es popular", "Porque es costosa de revertir y condiciona atributos como escalabilidad y despliegue", "Porque la impone el framework", "Porque afecta al estilo de código"], answer: 1, explain: "Lo arquitectónico es lo caro de revertir y lo que determina cómo se logran los atributos de calidad." },
        { q: "Un equipo migra a microservicios y aparece complejidad en consistencia de datos y depuración. ¿Cómo se interpreta?", options: ["Se implementó mal y hay que insistir", "Es el coste inherente de distribuir: se cambió acoplamiento de código por acoplamiento en red y consistencia eventual", "Los microservicios siempre fallan", "Falta contratar más desarrolladores"], answer: 1, explain: "La distribución reemplaza problemas de compilación por problemas de red, transacciones distribuidas y observabilidad. Hay que contarlo antes de decidir." }
      ]
    },
    {
      id: "sw-m3",
      title: "Verificación, validación y pruebas",
      level: "intermedio",
      hours: 6,
      objectives: [
        "Distinguir verificación de validación y situar cada nivel de prueba.",
        "Elegir entre técnicas de caja negra y caja blanca según el objetivo.",
        "Interpretar cobertura con criterio y explicar por qué no garantiza ausencia de defectos."
      ],
      lesson: `
<h4>Verificación frente a validación</h4>
<p>La distinción más preguntada del área:</p>
<ul>
  <li><strong>Verificación:</strong> ¿estamos construyendo el producto <em>correctamente</em>? Se compara el software con su especificación.</li>
  <li><strong>Validación:</strong> ¿estamos construyendo el producto <em>correcto</em>? Se compara con lo que el usuario necesita.</li>
</ul>
<p>Puedes verificar perfectamente un sistema equivocado: cumplir al milímetro una especificación que no resuelve el problema real. Por eso la validación involucra al usuario y la verificación no necesariamente.</p>

<h4>Niveles de prueba</h4>
<table>
  <tr><th>Nivel</th><th>Qué comprueba</th><th>Quién lo hace típicamente</th></tr>
  <tr><td>Unitaria</td><td>Una unidad aislada (función, clase)</td><td>Desarrollo, automatizada</td></tr>
  <tr><td>De integración</td><td>Interacción entre unidades o componentes</td><td>Desarrollo, automatizada</td></tr>
  <tr><td>De sistema</td><td>El sistema completo contra los requisitos</td><td>QA</td></tr>
  <tr><td>De aceptación</td><td>Que satisface la necesidad del cliente</td><td>Cliente o usuario final</td></tr>
  <tr><td>De regresión</td><td>Que un cambio no rompió lo que funcionaba</td><td>Automatizada, en cada cambio</td></tr>
</table>
<p>La prueba de regresión no es un nivel, es una práctica transversal: cualquier suite que se ejecute al cambiar el código es, por definición, de regresión. Sin ella, refactorizar es apostar.</p>

<h4>Caja negra y caja blanca</h4>
<p>Las técnicas de <strong>caja negra</strong> derivan casos de la especificación, sin mirar el código: partición de equivalencia (agrupar entradas que deberían comportarse igual) y análisis de valores límite (probar los extremos de cada partición, donde se concentran los errores). También tablas de decisión y transición de estados.</p>
<p>Las técnicas de <strong>caja blanca</strong> derivan casos de la estructura: cobertura de sentencias, de decisiones, de condiciones, de caminos. La diferencia entre cobertura de decisiones y de condiciones importa mucho: puedes cubrir todas las decisiones con dos casos y no haber probado nunca la combinación de condiciones que falla. La <strong>cobertura de caminos</strong> completa es inalcanzable en bucles, de ahí que se usen criterios más débiles.</p>
<blockquote><p>Advertencia que se pregunta a menudo: <strong>la cobertura mide lo que se ejecutó, no lo que se comprobó</strong>. Un 100% de cobertura de sentencias con aserciones ausentes no detecta nada. La cobertura es un indicador de huecos, nunca una prueba de corrección.</p></blockquote>

<h4>Pruebas basadas en propiedades y en mutación</h4>
<p>Tres enfoques que conviene poder nombrar:</p>
<ul>
  <li><strong>Basadas en propiedades:</strong> en lugar de casos concretos, se afirma una propiedad que debe cumplirse para toda entrada (por ejemplo, ordenar y luego aplicar la inversa devuelve la lista original) y la herramienta genera entradas.</li>
  <li><strong>De mutación:</strong> se introducen fallos deliberados en el código y se mide si la suite los detecta. Mide la calidad de las pruebas, no del código. Un mutante que sobrevive señala una prueba inútil.</li>
  <li><strong>Diferencial:</strong> se comparan dos implementaciones contra la misma entrada.</li>
</ul>

<h4>Análisis estático y dinámico</h4>
<p>El <strong>análisis estático</strong> examina el código sin ejecutarlo: revisión, linters, análisis de flujo de datos, verificación de contratos. Detecta defectos temprano y es barato. El <strong>análisis dinámico</strong> ejecuta el programa: pruebas, perfilado, detección de fugas y de condiciones de carrera. Los dos se complementan y ninguno sustituye al otro: hay defectos que solo aparecen en ejecución y otros que solo se ven leyendo.</p>
`,
      keyPoints: [
        "Verificación: ¿lo construimos bien? Validación: ¿construimos lo correcto?",
        "Niveles: unitaria, integración, sistema, aceptación; regresión es transversal.",
        "Caja negra: partición de equivalencia y valores límite desde la especificación.",
        "Caja blanca: cobertura de sentencias, decisiones, condiciones y caminos.",
        "La cobertura mide ejecución, no verificación: sin aserciones no detecta nada.",
        "La prueba de mutación evalúa la calidad de la suite, no del programa.",
        "Estático y dinámico son complementarios."
      ],
      traps: [
        "Decir que la cobertura del 100% garantiza la ausencia de defectos.",
        "Confundir prueba de aceptación con prueba de sistema: la primera la define el cliente.",
        "Creer que la cobertura de decisiones implica cobertura de condiciones.",
        "Llamar 'caja blanca' a probar escribiendo casos a mano sin mirar la estructura.",
        "Usar la prueba de mutación para medir calidad del código en lugar de calidad de las pruebas.",
        "Suponer que las pruebas unitarias sustituyen a las de integración."
      ],
      resources: [
        { type: "libro", title: "Introduction to Software Testing", author: "Ammann & Offutt", note: "El texto de referencia de criterios de cobertura y técnicas. Explica con rigor la diferencia entre criterios de decisión y de condición.", url: "" },
        { type: "libro", title: "Lessons Learned in Software Testing", author: "Kaner, Bach & Pettichord", note: "Contexto práctico: cuándo una técnica aporta y cuándo es teatro.", url: "" },
        { type: "video", title: "Testing y cobertura (clases)", author: "Varios, MIT y Stanford", note: "Busca las sesiones sobre criterios de cobertura; los ejercicios de valores límite son los que más rentabilizan.", url: "" },
        { type: "paper", title: "An Investigation of the Therac-25 Accidents", author: "Leveson & Turner (1993)", note: "Caso real de verificación sin validación suficiente. Se cita mucho en exámenes de calidad.", url: "" }
      ],
      quiz: [
        { q: "Un sistema cumple perfectamente su especificación pero no resuelve el problema del usuario. ¿Qué falló?", options: ["La verificación", "La validación", "La cobertura de código", "La prueba de mutación"], answer: 1, explain: "La verificación compara con la especificación; la validación compara con la necesidad real. Cumplir una especificación equivocada es un fallo de validación." },
        { q: "¿Qué técnica de caja negra busca errores en los extremos de cada rango de entrada?", options: ["Partición de equivalencia", "Análisis de valores límite", "Cobertura de caminos", "Prueba de mutación"], answer: 1, explain: "Los valores límite cubren los extremos de cada partición, donde se concentra la mayoría de los defectos de frontera." },
        { q: "Se alcanza el 100% de cobertura de sentencias y no se detectan defectos. ¿Cuál es la explicación más probable?", options: ["La cobertura no es una medida válida", "Se ejecutaron todas las líneas pero sin aserciones que comprueben los resultados", "Faltan pruebas de integración", "El compilador optimizó el código"], answer: 1, explain: "Cobertura de sentencias solo confirma ejecución. Sin verificar resultados, un programa incorrecto puede cubrir el 100%." },
        { q: "¿Qué mide la prueba de mutación?", options: ["La calidad del código de producción", "La capacidad de la suite de pruebas para detectar fallos introducidos deliberadamente", "El rendimiento del sistema", "La cobertura de caminos"], answer: 1, explain: "Se introducen mutantes; los que sobreviven señalan pruebas débiles. Evalúa pruebas, no código." },
        { q: "¿Cuál es la diferencia entre prueba de sistema y de aceptación?", options: ["Son sinónimos", "La de sistema la ejecuta QA contra los requisitos; la de aceptación la define y ejecuta el cliente contra su necesidad", "La de aceptación es siempre automatizada", "La de sistema solo prueba la interfaz"], answer: 1, explain: "Cambia quién la define y contra qué se compara: requisitos frente a necesidad del cliente." }
      ]
    },
    {
      id: "sw-m4",
      title: "Análisis de sistemas: métricas, deuda técnica y evolución",
      level: "avanzado",
      hours: 5,
      objectives: [
        "Aplicar métricas de código y explicar qué mide y qué no mide cada una.",
        "Explicar la deuda técnica y sus tipos, y cuándo pagarla.",
        "Distinguir refactorización de reingeniería y de reescritura."
      ],
      lesson: `
<h4>Medir software: qué es medible de verdad</h4>
<p>Las métricas objetivas del código son proxies de mantenibilidad, no la mantenibilidad. Hay que saber qué mide cada familia:</p>
<table>
  <tr><th>Métrica</th><th>Qué mide</th><th>Lectura correcta</th></tr>
  <tr><td>Complejidad ciclomática (McCabe)</td><td>Caminos linealmente independientes; aristas − nodos + 2</td><td>Proxy del número mínimo de casos de prueba y de la dificultad de lectura</td></tr>
  <tr><td>Complejidad cognitiva</td><td>Coste de entender el flujo, penalizando el anidamiento</td><td>Más fiel a la experiencia humana que la ciclomática</td></tr>
  <tr><td>Líneas de código</td><td>Tamaño</td><td>Correlaciona con defectos, pero no distingue densidad de lenguaje</td></tr>
  <tr><td>Acoplamiento aferente/efluente (Ca, Ce)</td><td>Dependencias entrantes y salientes</td><td>Inestabilidad = Ce/(Ca+Ce)</td></tr>
  <tr><td>Profundidad de herencia, número de métodos</td><td>Estructura de clases</td><td>Valores extremos señalan clases con demasiada responsabilidad</td></tr>
</table>
<p>El principio de <strong>estabilidad de paquetes</strong> relaciona ambas: lo que muchos usan (alta Ca) debe ser difícil de cambiar y dependiente de pocas cosas (baja Ce). Los <strong>ciclos entre paquetes</strong> son el síntoma estructural más grave porque impiden razonar por capas y bloquean el despliegue independiente.</p>
<p>Regla de oro de la medición: <strong>una métrica sin umbral contextualizado y sin acción asociada es ruido</strong>. Un 15 de complejidad en un analizador de expresiones está bien; en un validador de formularios es una alerta.</p>

<h4>Deuda técnica</h4>
<p>El concepto (Ward Cunningham) es una metáfora financiera con consecuencias operativas: tomar atajos hoy genera intereses que se pagan en cada cambio futuro. Conviene distinguir cuatro cuadrantes según intención y conocimiento:</p>
<ul>
  <li><strong>Deliberada y prudente:</strong> "sabemos que esto no escala y lo arreglamos antes del lanzamiento". Deuda sana.</li>
  <li><strong>Deliberada e imprudente:</strong> "no hay tiempo para diseñar". Deuda que suele impagarse.</li>
  <li><strong>Inadvertida y prudente:</strong> "ahora que lo hicimos, entendemos cómo debía hacerse". Efecto natural de aprender.</li>
  <li><strong>Inadvertida e imprudente:</strong> "¿qué son capas?".</li>
</ul>
<p>Se paga o no según dos criterios: cuánto interés cobra (frecuencia con que ese código se toca) y cuánta capacidad de pago hay (presupuesto de la iteración). La deuda en código que nunca se modifica es irrelevante; la deuda en el camino crítico de cada cambio es letal. La <strong>deuda de pruebas</strong> y la de <strong>documentación de decisiones</strong> son las más caras de reconstruir.</p>

<h4>Refactorizar, reingeniería, reescribir</h4>
<ul>
  <li><strong>Refactorización:</strong> cambia la estructura sin cambiar el comportamiento externo, con pruebas que lo respalden. Es incremental y siempre verde.</li>
  <li><strong>Reingeniería:</strong> examina y transforma un sistema existente para reconstruirlo con mejor calidad, sin reescribir desde cero. Incluye ingeniería inversa y reestructuración de datos.</li>
  <li><strong>Reescritura (greenfield):</strong> tirar y empezar de nuevo. La opción más peligrosa: se pierde conocimiento tácito acumulado en el código (los casos raros que nadie documentó) y el sistema viejo hay que seguirlo manteniendo mientras tanto.</li>
</ul>
<blockquote><p>La trampa clásica de examen y de la industria: atribuir la lentitud del desarrollo a la "falta de reescritura" cuando el problema es el proceso y la ausencia de disciplina de diseño. Si el equipo no diseña bien, la reescritura reproduce el mismo problema con dos años menos de recorrido.</p></blockquote>

<h4>Evolución y análisis de impacto</h4>
<p>Ley de Lehman aplicada al software moderno: a medida que un sistema evoluciona, su complejidad crece salvo que se trabaje activamente para reducirla. Y su <strong>calidad se degrada</strong> si no se invierte en mantener la estructura. De ahí que la evolución sostenible no sea una fase, sino una práctica continua: cada cambio incluye su refactorización proporcional, y la arquitectura se documenta mediante decisiones registradas (por qué se eligió esto y qué alternativas se descartaron), no con diagramas que envejecen mal.</p>
`,
      keyPoints: [
        "Complejidad ciclomática = aristas − nodos + 2, proxy del mínimo de casos de prueba.",
        "Inestabilidad de un paquete = Ce/(Ca+Ce): los muy usados deben ser estables.",
        "Los ciclos entre paquetes son el peor síntoma estructural.",
        "Deuda técnica: se paga según el interés (cuánto se toca) y la capacidad de pago.",
        "Refactorizar = misma conducta externa; reingeniería = transformar con ingeniería inversa; reescribir = último recurso.",
        "Ninguna métrica sustituye al juicio: hace falta umbral contextualizado y acción asociada."
      ],
      traps: [
        "Usar líneas de código como medida de productividad.",
        "Proponer una reescritura total como primera opción ante un sistema con problemas.",
        "Confundir deuda técnica con código malo: la deuda deliberada y prudente es una decisión legítima.",
        "Olvidar que la deuda en código que nunca se modifica no genera intereses.",
        "Aplicar umbrales universales de complejidad sin considerar el dominio del módulo.",
        "Creer que refactorizar cambia el comportamiento observable (no debe)."
      ],
      resources: [
        { type: "libro", title: "Refactoring: Improving the Design of Existing Code", author: "Martin Fowler", note: "El catálogo de refactorizaciones y, más importante, el criterio de cuándo aplicarlas.", url: "" },
        { type: "libro", title: "Working Effectively with Legacy Code", author: "Michael Feathers", note: "Cómo meter pruebas en código sin pruebas. Práctico y brutalmente realista.", url: "" },
        { type: "paper", title: "A Metrics Suite for Object Oriented Design", author: "Chidamber & Kemerer (1994)", note: "El origen de las métricas CK que aún se usan en herramientas de análisis.", url: "" },
        { type: "libro", title: "Software Design X-Rays", author: "Adam Tornhill", note: "Análisis de repositorios reales: combina cambios y complejidad para encontrar el código que duele.", url: "" }
      ],
      quiz: [
        { q: "Un módulo tiene 12 aristas y 10 nodos en su grafo de flujo. ¿Cuál es su complejidad ciclomática?", options: ["3", "4", "12", "22"], answer: 1, explain: "V(G) = aristas − nodos + 2 = 12 − 10 + 2 = 4. Indica 4 caminos linealmente independientes." },
        { q: "¿Qué mide la complejidad cognitiva que la ciclomática no captura?", options: ["El número de clases", "El coste de comprensión, penalizando el anidamiento profundo", "El tamaño del binario", "El acoplamiento entre paquetes"], answer: 1, explain: "Dos funciones con el mismo número de ramas pueden diferir mucho en legibilidad según cuán anidadas estén." },
        { q: "Un paquete es usado por 40 paquetes y depende de 2. ¿Qué se concluye?", options: ["Es estable y debe permanecer estable; cualquier cambio rompe mucho", "Es inestable y debe abstraerse", "Tiene un ciclo de dependencias", "Su complejidad ciclomática es alta"], answer: 0, explain: "Alta Ca y baja Ce dan inestabilidad cercana a 0: es estable por definición y su cambio tiene alto impacto." },
        { q: "¿Cuál de estas es deuda técnica deliberada y prudente?", options: ["No diseñar porque no hay tiempo", "Implementar sin capas por desconocimiento", "Elegir una solución simple a sabiendas, con un plan de revisarla antes de escalar", "Duplicar código para ir más rápido sin registrarlo"], answer: 2, explain: "La decisión consciente, con motivo y plan de pago, es deuda sana. El resto es o imprudencia o desconocimiento." },
        { q: "¿Por qué la reescritura total es la opción más arriesgada ante un sistema legacy?", options: ["Porque cuesta dinero", "Porque se pierde el conocimiento tácito codificado en los casos raros y hay que mantener ambos sistemas durante la transición", "Porque el lenguaje antiguo es mejor", "Porque no permite refactorizar"], answer: 1, explain: "El código viejo contiene reglas de negocio no documentadas. La reingeniería incremental preserva ese conocimiento; la reescritura lo tira y lo redescubre a golpes de incidencia." }
      ]
    },
    {
      id: "sw-m5",
      title: "Arquitecturas de referencia, patrones distribuidos y consistencia",
      level: "intermedio",
      hours: 6,
      objectives: [
        "Describir los estilos arquitectónicos más usados y sus compromisos concretos.",
        "Explicar los patrones que resuelven los problemas que aparecen al distribuir.",
        "Razonar sobre consistencia con CAP y PACELC, e identificar qué exige una operación."
      ],
      lesson: `
<h4>Del diseño modular a la arquitectura de referencia</h4>
<p>Una <strong>arquitectura de referencia</strong> es una plantilla probada para un tipo de sistema. Reduce decisiones repetidas, pero hay que entender su compromiso, no aplicarla por costumbre.</p>
<table>
  <tr><th>Estilo</th><th>Regla de dependencia</th><th>Compromiso</th></tr>
  <tr><td>Capas (n-capas)</td><td>Una capa solo habla con la inmediatamente inferior</td><td>Simple y testeable; tiende a crear capas vacías que solo reenvían</td></tr>
  <tr><td>Hexagonal (puertos y adaptadores)</td><td>El dominio no depende de nada; la infraestructura depende del dominio</td><td>Dominio aislado y testeable sin base de datos; exige disciplina y mapeos</td></tr>
  <tr><td>Microkernel / plugins</td><td>El núcleo define puntos de extensión</td><td>Extensible sin recompilar; el contrato de extensión debe ser muy estable</td></tr>
  <tr><td>Tuberías y filtros</td><td>Cada etapa transforma y pasa</td><td>Composición y reutilización; malo para interacción intensiva</td></tr>
  <tr><td>Orientado a eventos</td><td>Productores publican, consumidores reaccionan</td><td>Desacopla y escala; el orden no está garantizado y depurar es difícil</td></tr>
  <tr><td>Microservicios</td><td>Cada servicio es dueño de sus datos</td><td>Despliegue y escalado independientes; a cambio, hay que resolver la distribución</td></tr>
</table>
<p>La idea más útil de la arquitectura hexagonal es de Parnas y Cockburn: <strong>el dominio de negocio no debe conocer la base de datos, el framework ni el protocolo</strong>. Todo lo externo entra por un puerto con adaptadores intercambiables. Si mañana cambias PostgreSQL por otro motor, el dominio no se toca.</p>

<h4>Microservicios: lo que la palabra esconde</h4>
<p>Repartir un sistema en servicios no elimina la complejidad: la convierte en complejidad de red, de datos y de operación. Estos son los patrones que resuelven cada problema real:</p>
<ul>
  <li><strong>Puerta de enlace (API gateway):</strong> punto único de entrada que enruta, autentica y limita tasa. Evita que el cliente conozca la topología interna.</li>
  <li><strong>Descubrimiento de servicios:</strong> los servicios cambian de dirección con el despliegue; el registro y descubrimiento resuelve el direccionamiento dinámico.</li>
  <li><strong>Cortocircuito (circuit breaker):</strong> si un servicio remoto falla repetidamente, se deja de llamar durante un tiempo. Evita que un fallo parcial se propague en cascada y agote los hilos del llamador.</li>
  <li><strong>Mamparo (bulkhead):</strong> aislar los recursos por dependencia para que el agotamiento de uno no hunda los demás. Igual que los compartimentos estancos de un barco.</li>
  <li><strong>Saga:</strong> una transacción de negocio que abarca varios servicios se ejecuta como una secuencia de transacciones locales, cada una con su <em>acción compensatoria</em>. No hay atomicidad distribuida: hay compensación.</li>
  <li><strong>Bandeja de salida (outbox):</strong> para publicar un evento y escribir en la base de datos de forma consistente, se escribe el evento en la misma transacción local y un proceso aparte lo publica. Resuelve el problema de "¿qué pasa si el commit tiene éxito y la publicación falla?".</li>
  <li><strong>CQRS:</strong> separar el modelo de escritura del de lectura. Permite optimizar cada uno por separado, a cambio de consistencia eventual entre ambos.</li>
  <li><strong>Captura de cambios (CDC) y abastecimiento de eventos:</strong> propagar cambios de datos como flujo de eventos para mantener proyecciones y cachés al día.</li>
</ul>
<div class="callout warn"><div class="ct">La pregunta que decide todo</div><p>Antes de distribuir, pregúntate si cada operación puede tolerar <strong>consistencia eventual</strong>. Si la respuesta es no (por ejemplo, un saldo o un cupo), entonces esa parte necesita transacciones locales fuertes y probablemente no debe partirse.</p></div>

<h4>CAP no es lo que se suele decir</h4>
<p>El teorema CAP dice que ante una <strong>partición de red</strong> (P) un sistema distribuido debe elegir entre <strong>consistencia linealizable</strong> (C) y <strong>disponibilidad</strong> (A). Tres precisiones que se preguntan:</p>
<ul>
  <li>Solo aplica <em>durante</em> una partición. Sin partición puedes tener ambas, y la partición no es opcional: las redes fallan, así que P no se elige.</li>
  <li>La elección real es qué degradar cuando la partición ocurre: o rechazas operaciones (CP, sacrificas disponibilidad) o aceptas datos posiblemente obsoletos (AP, sacrificas consistencia).</li>
  <li><strong>PACELC</strong> completa el análisis añadiendo el caso sin partición: si hay partición, C o A; <strong>si no la hay (E, else), latencia o consistencia</strong>. Esto explica decisiones reales: mantener la consistencia cuesta coordinación, y la coordinación cuesta latencia.</li>
</ul>
<p>Distinguir los modelos de consistencia intermedios evita discusiones estériles: <strong>linealizable</strong> (como una única copia), <strong>secuencial</strong> (orden global pero no en tiempo real), <strong>causal</strong> (respeta relaciones de causa) y <strong>de lectura de las propias escrituras</strong>. Muchos sistemas reales ofrecen <em>lecturas monotónicas</em> o <em>consistencia de sesión</em>, que suele ser suficiente para la interfaz de usuario.</p>

<h4>Contratos, versionado e idempotencia</h4>
<p>En un sistema distribuido, la interfaz es un contrato público que no puedes romper sin romper a alguien. Reglas operativas:</p>
<ul>
  <li><strong>Compatibilidad hacia atrás primero:</strong> añadir campos opcionales es seguro; quitarlos o cambiar su significado no lo es.</li>
  <li><strong>Versionar el contrato</strong> (en la ruta, en el esquema de eventos o en el encabezado) y mantener dos versiones durante una ventana de transición.</li>
  <li><strong>Idempotencia obligatoria en operaciones reintentables.</strong> Todo reintento existe porque la red no distingue "no llegó" de "llegó y no se pudo confirmar". Un identificador de operación que el servidor recuerde convierte un duplicado en un no-op.</li>
  <li><strong>Reintentos con retroceso exponencial y jitter</strong>, y siempre acotados. Sin límite, un reintento sincronizado de todos los clientes remata a un servicio que se estaba recuperando (tormenta de reintentos).</li>
</ul>
<p>Este módulo se cierra con una regla de criterio para el examen y para la vida: <strong>cada frontera de servicio es una frontera de transacción, y cada frontera de transacción es un lugar donde la consistencia deja de ser gratis</strong>. Distribuir es una decisión de arquitectura precisamente porque es cara de revertir.</p>
`,
      keyPoints: [
        "Hexagonal: el dominio no conoce infraestructura; todo lo externo entra por puertos y adaptadores.",
        "Circuit breaker y bulkhead evitan que un fallo parcial se convierta en caída total.",
        "Saga sustituye la transacción distribuida por transacciones locales con acciones compensatorias.",
        "Outbox resuelve la doble escritura: evento y datos en la misma transacción local.",
        "CAP solo aplica durante la partición; PACELC añade el intercambio latencia/consistencia sin partición.",
        "Idempotencia en toda operación reintentable; reintentos acotados con jitter.",
        "Cada frontera de servicio es una frontera de transacción."
      ],
      traps: [
        "Citar CAP como 'elige dos de tres': P no es opcional, y fuera de la partición no hay que elegir.",
        "Suponer que los eventos llegan en orden o una sola vez.",
        "Reintentar sin idempotencia, duplicando operaciones que no son repetibles.",
        "Usar una saga donde se necesitaba una transacción local fuerte.",
        "Confundir consistencia eventual con 'sin consistencia': es un modelo con garantías definidas.",
        "Compartir una base de datos entre microservicios: reintroduce el acoplamiento por esquema que se quería eliminar."
      ],
      resources: [
        { type: "libro", title: "Software Architecture: The Hard Parts", author: "Ford, Richards, Sadalage & Dehghani", note: "El mejor texto sobre decisiones distribuidas, sagas, contratos y trade-offs. Muy alineado con preguntas de posgrado.", url: "" },
        { type: "libro", title: "Designing Data-Intensive Applications", author: "Martin Kleppmann", note: "La referencia sobre consistencia, replicación y PACELC. Los capítulos 5, 7 y 9 son los relevantes aquí.", url: "" },
        { type: "paper", title: "Sagas", author: "Garcia-Molina & Salem (1987)", note: "El artículo que propuso las sagas para transacciones de larga duración. Sorprendentemente vigente.", url: "" },
        { type: "paper", title: "Life Beyond Distributed Transactions", author: "Pat Helland (2007)", note: "Explica por qué la transacción distribuida no escala y cómo se vive sin ella.", url: "" },
        { type: "libro", title: "Patterns of Enterprise Application Architecture", author: "Martin Fowler", note: "Catálogo base de patrones de dominio y de acceso a datos.", url: "" }
      ],
      quiz: [
        { q: "¿Qué afirma exactamente el teorema CAP?", options: ["Que hay que elegir dos de tres siempre", "Que durante una partición de red hay que elegir entre consistencia linealizable y disponibilidad", "Que la consistencia es imposible en distribuido", "Que las particiones se pueden evitar con buen diseño"], answer: 1, explain: "La elección solo se plantea mientras dura la partición. Sin partición se puede tener consistencia y disponibilidad; y la partición no es opcional, porque las redes fallan." },
        { q: "Una operación debe crear un pedido y publicar un evento sin riesgo de que una parte tenga éxito y la otra no. ¿Qué patrón aplica?", options: ["Saga", "Bandeja de salida (outbox)", "Circuit breaker", "CQRS"], answer: 1, explain: "Outbox escribe el evento y los datos en la misma transacción local; un proceso posterior publica, eliminando la doble escritura." },
        { q: "¿Para qué sirve el patrón circuit breaker?", options: ["Para balancear carga entre servicios", "Para dejar de llamar a una dependencia que falla repetidamente y evitar la caída en cascada", "Para caché de respuestas", "Para cifrar las comunicaciones"], answer: 1, explain: "Sin él, un servicio lento agota los hilos del llamador y propaga el fallo. El cortocircuito corta la llamada y da tiempo a la recuperación." },
        { q: "PACELC añade al análisis de CAP:", options: ["Un tercer eje de seguridad", "Que sin partición también hay un compromiso entre latencia y consistencia", "Que la partición es evitable", "Que la disponibilidad no importa"], answer: 1, explain: "El 'else' (sin partición) plantea latencia frente a consistencia: mantener consistencia exige coordinación, y coordinar cuesta tiempo." },
        { q: "Un cliente reintenta una petición de pago y el servidor no la registra como idempotente. ¿Qué ocurre?", options: ["Nada, el reintento se ignora", "Puede ejecutar el cobro dos veces, porque la red no distingue 'no llegó' de 'llegó sin confirmar'", "El servidor devuelve error siempre", "Se pierde la primera petición"], answer: 1, explain: "Es el motivo por el que la idempotencia es requisito en toda operación reintentable: se necesita una clave de operación que el servidor recuerde." },
        { q: "Dos microservicios escriben en la misma tabla de la misma base de datos. ¿Cuál es el problema?", options: ["Ninguno, es eficiente", "Reintroduce el acoplamiento por esquema: un cambio de esquema obliga a coordinar ambos despliegues y rompe la independencia", "Consume más memoria", "Impide usar transacciones"], answer: 1, explain: "Compartir datos acopla los ciclos de vida: se pierde justamente la propiedad por la que se eligió microservicios." }
      ]
    },
    {
      id: "sw-m6",
      title: "DevOps, integración y entrega continua, y operación en producción",
      level: "avanzado",
      hours: 5,
      objectives: [
        "Diseñar una cadena de integración y entrega continua con sus etapas y puertas de calidad.",
        "Explicar los indicadores que miden el rendimiento de entrega y qué los mejora.",
        "Distinguir SLI, SLO y SLA, y usar presupuestos de error para decidir."
      ],
      lesson: `
<h4>De la integración continua a la entrega continua</h4>
<p>Tres prácticas que se confunden y conviene separar:</p>
<ul>
  <li><strong>Integración continua (CI):</strong> cada cambio se integra en la rama principal varias veces al día y se verifica automáticamente (compilar, pruebas, análisis estático). El objetivo es que la rama principal esté siempre sana.</li>
  <li><strong>Entrega continua (CD):</strong> el artefacto está siempre en condiciones de desplegarse a producción, pero el despliegue lo aprueba una persona.</li>
  <li><strong>Despliegue continuo:</strong> cada cambio que pasa la cadena llega a producción sin intervención humana. Exige mucha confianza en la cadena y buenas prácticas de liberación progresiva.</li>
</ul>
<p>Una cadena típica, en orden de coste creciente y de valor decreciente de la señal: compilación y análisis estático → pruebas unitarias → pruebas de integración y contrato → pruebas de aceptación → empaquetado e imagen inmutable → despliegue a preproducción → pruebas de humo y carga → liberación progresiva. La regla de oro del diseño de la cadena es <strong>fallar rápido y barato</strong>: lo que tarda segundos va antes que lo que tarda media hora.</p>
<p>Un detalle que separa a quien ha operado de quien no: la <strong>prueba que falla de forma intermitente</strong> (flaky) es peor que ninguna, porque enseña al equipo a ignorar el rojo. Se cuarentenan y se arreglan, no se reintentan hasta que pasan.</p>

<h4>Estrategias de liberación</h4>
<table>
  <tr><th>Estrategia</th><th>Cómo funciona</th><th>Ventaja y coste</th></tr>
  <tr><td>Recreación</td><td>Se apaga la versión vieja y se levanta la nueva</td><td>Simple; implica interrupción del servicio</td></tr>
  <tr><td>Despliegue en rampa / rodante</td><td>Se sustituyen instancias por lotes</td><td>Sin interrupción; conviven dos versiones, cuidado con la compatibilidad</td></tr>
  <tr><td>Azul-verde</td><td>Dos entornos completos; se conmuta el tráfico</td><td>Reversión inmediata; duplica infraestructura</td></tr>
  <tr><td>Canario</td><td>Un porcentaje pequeño del tráfico usa la versión nueva</td><td>Riesgo acotado y medible; requiere observabilidad y enrutado fino</td></tr>
  <tr><td>Interruptores de funcionalidad</td><td>El código está desplegado pero desactivado</td><td>Desacopla despliegue de liberación; hay que limpiar los interruptores obsoletos</td></tr>
</table>
<p>La distinción clave que se pregunta: <strong>desplegar no es liberar</strong>. Con interruptores de funcionalidad, el código puede estar en producción sin estar activo, y activar una funcionalidad es una decisión de negocio, no técnica. Eso permite revertir en segundos sin volver a desplegar.</p>

<h4>Infraestructura como código e inmutabilidad</h4>
<p>La infraestructura se describe en archivos versionados (Terraform, Ansible, manifiestos declarativos) y se recrea en lugar de repararse. Ventajas: entornos reproducibles, revisión por pares de los cambios de infraestructura, y ausencia de "servidores mascota" que nadie se atreve a tocar. El principio de <strong>servidor inmutable</strong> dice que no se entra a arreglar una instancia: se reemplaza por una nueva construida desde la definición. De ahí que los contenedores encajen tan bien: el artefacto es idéntico en todas las etapas.</p>

<h4>Observabilidad: los tres pilares y su uso</h4>
<ul>
  <li><strong>Métricas:</strong> series numéricas agregadas (latencia, tasa de error, saturación, tráfico, el conjunto conocido como <em>las cuatro señales doradas</em>). Baratas, ideales para alertar.</li>
  <li><strong>Registros (logs):</strong> eventos discretos con contexto. Imprescindibles para investigar, caros si se guardan todos con todo el detalle.</li>
  <li><strong>Trazas distribuidas:</strong> el recorrido de una petición por varios servicios, con identificador de correlación. Sin esto, diagnosticar latencia en distribuido es adivinar.</li>
</ul>
<p>La diferencia entre monitoreo y observabilidad es de intención: monitoreo responde a preguntas que ya sabías hacer (¿está caído?); observabilidad permite responder preguntas nuevas sobre el sistema sin desplegar código nuevo.</p>

<h4>SLI, SLO, SLA y el presupuesto de error</h4>
<ul>
  <li><strong>SLI (indicador):</strong> lo que mides. "Proporción de peticiones con latencia por debajo de 300 ms".</li>
  <li><strong>SLO (objetivo):</strong> el valor que te propones. "99.9% de las peticiones en el mes".</li>
  <li><strong>SLA (acuerdo):</strong> el contrato con consecuencia contractual. Siempre <em>más laxo</em> que el SLO: si el SLO se incumple, se actúa; si el SLA se incumple, se paga.</li>
</ul>
<p>El <strong>presupuesto de error</strong> es la idea que cambia la cultura: si tu SLO es 99.9%, dispones de un 0.1% de fallo al mes para gastar. Mientras quede presupuesto, se puede arriesgar (desplegar más rápido, probar en producción); cuando se agota, se congela el cambio y se prioriza la estabilidad. Convierte la discusión entre desarrollo y operaciones en una decisión con datos en lugar de una pelea por el miedo.</p>

<h4>Los cuatro indicadores que importan</h4>
<p>La investigación empírica sobre equipos de alto rendimiento (proyecto DORA, replicado en varios estudios) encontró que el rendimiento de entrega se mide con cuatro indicadores, y que <strong>velocidad y estabilidad no son un compromiso: mejoran juntas</strong>. Esto contradice la creencia de que para ir rápido hay que aceptar más fallos.</p>
<pre><code>Velocidad:  1. Frecuencia de despliegue
            2. Tiempo desde el commit hasta produccion (lead time for changes)

Estabilidad: 3. Tasa de fallo en los cambios (cambios que causan degradacion)
             4. Tiempo de restauracion del servicio (MTTR)</code></pre>
<p>Y las capacidades que predicen esos resultados son técnicas y culturales a la vez: integración y entrega continuas, tronco único con ramas de vida corta, automatización de pruebas, arquitectura desacoplada (poder desplegar un componente sin desplegar todo), trabajo en lotes pequeños, y una cultura de aprendizaje sin culpa.</p>
<div class="callout"><div class="ct">Análisis sin culpa</div><p>Un postmortem útil responde a <strong>qué condiciones permitieron el fallo</strong>, no a quién se equivocó. Los sistemas complejos fallan por combinaciones de factores; buscar un culpable garantiza que la próxima vez nadie reporte el problema a tiempo. Se documenta la línea de tiempo, el impacto, la causa contribuyente y las acciones con responsable y fecha.</p></div>
`,
      keyPoints: [
        "CI = integrar y verificar siempre; entrega continua = siempre desplegable; despliegue continuo = sin intervención.",
        "La cadena se ordena por coste creciente para fallar rápido y barato.",
        "Una prueba intermitente es peor que ninguna prueba.",
        "Desplegar no es liberar: los interruptores de funcionalidad desacoplan ambos.",
        "Azul-verde da reversión inmediata; canario acota el riesgo midiendo.",
        "SLI mide, SLO se promete internamente, SLA se contrata y es más laxo.",
        "Presupuesto de error: convierte la discusión estabilidad/velocidad en una decisión con datos.",
        "DORA: velocidad y estabilidad mejoran juntas, no son un compromiso.",
        "Servidores inmutables: se reemplazan, no se reparan."
      ],
      traps: [
        "Confundir entrega continua con despliegue continuo.",
        "Alertar sobre causas en lugar de sobre síntomas que afectan al usuario (fatiga de alertas).",
        "Definir el SLA igual que el SLO o más estricto.",
        "Guardar todos los registros con todo el detalle: coste sin señal.",
        "Ignorar la compatibilidad entre versiones durante un despliegue rodante.",
        "Tratar la velocidad y la estabilidad como un compromiso inevitable."
      ],
      resources: [
        { type: "libro", title: "Accelerate", author: "Forsgren, Humble & Kim", note: "El estudio empírico de DORA. Los cuatro indicadores y las capacidades que los predicen son material preguntable directo.", url: "" },
        { type: "libro", title: "Continuous Delivery", author: "Humble & Farley", note: "El texto de referencia sobre diseño de cadenas de despliegue y liberación.", url: "" },
        { type: "libro", title: "Site Reliability Engineering", author: "Beyer, Jones, Petoff & Murphy (Google)", note: "Gratuito en línea. El origen de SLI/SLO y del presupuesto de error.", url: "https://sre.google/sre-book/table-of-contents/" },
        { type: "paper", title: "The Site Reliability Workbook", author: "Google SRE", note: "Continuación práctica del anterior, con casos de implantación de SLO.", url: "" },
        { type: "libro", title: "Release It!", author: "Michael Nygard", note: "Patrones de estabilidad en producción: cortocircuitos, mamparos, límites. Muy útil para preguntas de diseño resiliente.", url: "" }
      ],
      quiz: [
        { q: "¿Cuál es la diferencia entre entrega continua y despliegue continuo?", options: ["Son sinónimos", "En la entrega continua el artefacto siempre es desplegable pero una persona aprueba el paso a producción; en el despliegue continuo no hay intervención", "El despliegue continuo no usa pruebas", "La entrega continua solo aplica a móviles"], answer: 1, explain: "La diferencia está en si existe una aprobación humana antes de producción. Ambas exigen que la cadena esté siempre verde." },
        { q: "Un equipo oculta el despliegue de una funcionalidad detrás de un interruptor. ¿Qué gana?", options: ["Menos código", "Poder desplegar sin liberar y activar o desactivar en segundos sin volver a desplegar", "Evitar las pruebas", "Reducir el tamaño del binario"], answer: 1, explain: "El interruptor desacopla el acto técnico de desplegar del acto de negocio de liberar, y permite revertir de inmediato." },
        { q: "El SLO de disponibilidad es 99.9% mensual. ¿Qué es el presupuesto de error y para qué sirve?", options: ["El dinero reservado para incidencias", "El 0.1% de fallo disponible; mientras quede, se puede arriesgar en cambios, y al agotarse se prioriza la estabilidad", "El número de alertas permitidas", "El tiempo máximo de una interrupción"], answer: 1, explain: "Convierte las decisiones de velocidad contra estabilidad en una decisión basada en datos en lugar de en miedo." },
        { q: "Un SLA contractual se fija más estricto que el SLO interno. ¿Qué consecuencia tiene?", options: ["Ninguna", "Que se incumplirá el SLA antes que el SLO, con penalizaciones, sin haber tenido margen para reaccionar", "Mejora la disponibilidad", "Reduce el coste"], answer: 1, explain: "El SLA debe ser más laxo: es la red de seguridad contractual, no el objetivo operativo del equipo." },
        { q: "¿Qué encontró el proyecto DORA sobre velocidad y estabilidad?", options: ["Son un compromiso: más velocidad implica más fallos", "Se correlacionan positivamente: los equipos que despliegan más seguido también fallan menos y se recuperan antes", "Solo importa la velocidad", "Solo importa la estabilidad"], answer: 1, explain: "Las prácticas que aumentan la frecuencia de despliegue (lotes pequeños, automatización, arquitectura desacoplada) también reducen el riesgo de cada cambio." },
        { q: "¿Por qué una prueba intermitente se considera peor que no tenerla?", options: ["Porque consume recursos", "Porque enseña al equipo a ignorar el resultado en rojo y destruye la confianza en la cadena", "Porque tarda mucho", "Porque ocupa disco"], answer: 1, explain: "Una vez que el rojo deja de significar algo, la cadena pierde su función de puerta de calidad y los defectos pasan a producción." }
      ]
    },
    {
      id: "sw-m7",
      title: "Especificación formal y verificación de software",
      level: "avanzado",
      hours: 6,
      objectives: [
        "Escribir contratos con precondiciones, postcondiciones e invariantes y razonar con lógica de Hoare.",
        "Explicar qué aporta la verificación de modelos y qué garantiza frente a las pruebas.",
        "Reconocer los límites teóricos de la verificación automática y elegir la técnica según el riesgo."
      ],
      lesson: `
<h4>Por qué las pruebas no bastan</h4>
<p>Las pruebas muestran la presencia de errores, nunca su ausencia. Dijkstra lo formuló sin rodeos: el testing puede demostrar que hay errores, jamás que no los hay. Un sistema de voto, un control de reactor o un protocolo de consenso no se aceptan porque "pasan los tests": se exige un argumento de corrección sobre <em>todos</em> los comportamientos posibles. Aquí entran los métodos formales, que son técnicas basadas en matemáticas para especificar y verificar.</p>
<p>Y conviene decirlo desde el principio para no vender humo: <strong>la verificación formal es cara y no es aplicable a todo</strong>. El teorema de Rice (módulo de fundamentos) demuestra que ninguna herramienta puede ser a la vez correcta, completa y terminante para propiedades semánticas no triviales. La pregunta profesional no es "¿debería usar métodos formales?" sino "¿en qué componente el coste del fallo justifica el coste de la prueba?".</p>

<h4>Contratos: la forma más barata de formalizar</h4>
<p>Un <strong>contrato</strong> asocia a cada operación tres obligaciones:</p>
<ul>
  <li><strong>Precondición:</strong> lo que el llamador debe garantizar. Si no se cumple, el comportamiento no está definido: el error es del cliente.</li>
  <li><strong>Postcondición:</strong> lo que el módulo garantiza si la precondición se cumplió.</li>
  <li><strong>Invariante:</strong> propiedad que se cumple en todo estado observable externamente, antes y después de cada operación pública (pero no necesariamente durante).</li>
</ul>
<pre><code>/* Busqueda binaria sobre un arreglo ordenado */
requiere:  a esta ordenado de forma no decreciente y 0 &lt;= n
asegura:   (existe i en [0,n) con a[i] = x  y  devuelve i)
           o bien (no existe tal i  y  devuelve -1)</code></pre>
<p>El valor práctico es doble: documenta con precisión y, si el lenguaje lo permite (JML en Java, Eiffel, contratos y aserciones en muchos lenguajes), se comprueba en ejecución. Detalle de examen: <strong>el invariante de clase no tiene por qué cumplirse a mitad de un método</strong>; solo en los puntos de observación externa. Confundirlo lleva a escribir invariantes imposibles de mantener.</p>

<h4>Lógica de Hoare</h4>
<p>La lógica de Hoare formaliza el razonamiento sobre programas imperativos con tripletes:</p>
<pre><code>{P} S {Q}
P = precondicion (aserción sobre el estado antes)
S = sentencia o programa
Q = postcondicion (aserción sobre el estado despues)

Regla de la asignacion (hacia atras, sustituyendo):
   { Q[x := e] }  x := e  { Q }
Ejemplo: { x + 1 &gt; 0 }  x := x + 1  { x &gt; 0 }

Regla de la composicion:
   {P} S1 {R}   y   {R} S2 {Q}      =&gt;     {P} S1; S2 {Q}

Regla de la iteracion (invariante I que se conserva):
   {I ^ B} S {I}   =&gt;   {I} while B do S od {I ^ ¬B}</code></pre>
<p>El <strong>invariante de bucle</strong> es la herramienta central: una aserción que es cierta antes del bucle, se conserva en cada iteración y, junto con la negación de la condición, permite concluir la postcondición. Toda la corrección de un algoritmo iterativo se demuestra con él; y a la vez, un invariante débil explica por qué un algoritmo es incorrecto. La <strong>función variante</strong> (una expresión entera no negativa que decrece en cada iteración) demuestra la terminación.</p>

<h4>Verificación de modelos</h4>
<p>En lugar de razonar sobre el código, se construye un <strong>modelo</strong> abstracto del sistema y se exploran exhaustivamente sus estados para comprobar propiedades expresadas en <strong>lógica temporal</strong>:</p>
<ul>
  <li><strong>LTL</strong> (lógica temporal lineal): el tiempo es una secuencia de estados. Se expresa "siempre P", "finalmente Q", "P hasta Q".</li>
  <li><strong>CTL</strong> (lógica temporal arborescente): el tiempo se ramifica; se cuantifica sobre caminos con "en todos los caminos" y "existe un camino".</li>
</ul>
<p>Propiedades típicas que se comprueban: <strong>seguridad</strong> ("nunca ocurre algo malo": jamás dos procesos en la sección crítica), <strong>vivacidad</strong> ("tarde o temprano ocurre algo bueno": toda petición se atiende) y <strong>alcanzabilidad</strong> ("este estado es inalcanzable": el sistema no llega a interbloqueo).</p>
<p>La ventaja sobre las pruebas: la exploración es exhaustiva sobre el modelo, así que encuentra trazas de error que un test no habría producido, y las devuelve como contraejemplo ejecutable. Herramientas que conviene poder nombrar: SPIN (LTL sobre procesos concurrentes), NuSMV y TLA+, y <strong>Alloy</strong>, que es ligero y encuentra contraejemplos sobre invariantes estructurales con lógica de primer orden y búsqueda acotada. Los asistentes de pruebas interactivos (Coq, Isabelle, Dafny) van más allá y permiten verificación deductiva completa, a cambio de esfuerzo humano considerable.</p>
<div class="callout warn"><div class="ct">El límite del model checking</div><p>La exploración exhaustiva sufre el <strong>problema de la explosión de estados</strong>: el número de estados crece exponencialmente con las variables concurrentes. Se mitiga con abstracción, reducción de orden parcial, simetrías y búsqueda acotada, pero el resultado de una búsqueda acotada es "no encontré error hasta esta profundidad", <strong>no</strong> "no hay error". Un model check sin error es evidencia fuerte, no una demostración.</p></div>

<h4>Análisis estático e interpretación abstracta</h4>
<p>El análisis estático moderno es una forma industrial de estas ideas. La <strong>interpretación abstracta</strong> ejecuta el programa sobre dominios abstractos (signos, intervalos, formas de las estructuras) en lugar de valores concretos, garantizando que el resultado engloba todos los comportamientos reales. El analizador que demuestra que un índice no se sale de rango, o que una variable nunca es nula en ese punto, se apoya en este marco. Propiedades de un analizador útil: <strong>sólido</strong> (si dice "seguro", lo es) y típicamente incompleto (puede reportar falsos positivos). Es exactamente el compromiso que el teorema de Rice hace inevitable.</p>
<p>Criterio para el examen: los métodos formales se eligen por <strong>riesgo del componente</strong>, no por toda la aplicación. Protocolos de consenso, algoritmos de asignación de recursos, controladores críticos y algoritmos criptográficos son candidatos claros; una pantalla de listado no lo es.</p>
`,
      keyPoints: [
        "Las pruebas muestran presencia de errores, no ausencia: los métodos formales atacan la corrección universal.",
        "Contrato: precondición (obliga al cliente), postcondición (garantiza el módulo), invariante (estado observable).",
        "El invariante de clase solo debe cumplirse en los puntos de observación externa.",
        "Lógica de Hoare: {P} S {Q}; la asignación se razona sustituyendo hacia atrás.",
        "El invariante de bucle demuestra corrección parcial; la función variante, terminación.",
        "LTL lineal y CTL arborescente expresan seguridad, vivacidad y alcanzabilidad.",
        "La verificación de modelos es exhaustiva sobre el modelo y devuelve contraejemplos.",
        "Explosión de estados: la búsqueda acotada no demuestra ausencia de error.",
        "Interpretación abstracta: sólida e incompleta, por el teorema de Rice."
      ],
      traps: [
        "Afirmar que un sistema verificado formalmente carece de errores: se verifica el modelo o una especificación, y una especificación equivocada produce un sistema verificado que no resuelve el problema.",
        "Confundir corrección parcial (si termina, hace lo correcto) con terminación.",
        "Exigir que el invariante de clase se cumpla durante todo el método.",
        "Creer que la verificación de modelos prueba programas escritos en el lenguaje de producción, en lugar de un modelo.",
        "Interpretar 'sin contraejemplo hasta profundidad k' como demostración de corrección.",
        "Aplicar métodos formales a todo el sistema en vez de a los componentes de riesgo alto."
      ],
      resources: [
        { type: "libro", title: "The Science of Programming", author: "David Gries", note: "El desarrollo clásico de la lógica de Hoare y del razonamiento con invariantes de bucle.", url: "" },
        { type: "libro", title: "Principles of Model Checking", author: "Baier & Katoen", note: "El texto de referencia de LTL, CTL y algoritmos de verificación. Exigente pero completo.", url: "" },
        { type: "libro", title: "Software Abstractions: Logic, Language, and Analysis", author: "Daniel Jackson", note: "El libro de Alloy. Excelente para aprender a encontrar contraejemplos con poco esfuerzo.", url: "" },
        { type: "paper", title: "An Axiomatic Basis for Computer Programming", author: "C. A. R. Hoare (1969)", note: "El artículo fundacional de la lógica de Hoare. Sorprendentemente legible.", url: "" },
        { type: "paper", title: "Abstract Interpretation: A Unified Lattice Model", author: "Patrick Cousot & Radhia Cousot (1977)", note: "El origen del análisis estático moderno por interpretación abstracta.", url: "" }
      ],
      quiz: [
        { q: "En un contrato, ¿a quién obliga la precondición?", options: ["Al módulo, que debe cumplirla siempre", "Al llamador: si no la satisface, el comportamiento no está definido y el error es suyo", "A nadie, es informativa", "Al compilador"], answer: 1, explain: "La precondición es una obligación del cliente y una liberación para el módulo, que puede asumirla cierta." },
        { q: "¿Qué demuestra un invariante de bucle correctamente elegido, junto con la negación de la condición?", options: ["La terminación del bucle", "La corrección parcial: si el bucle termina, la postcondición se cumple", "El rendimiento asintótico", "La ausencia de excepciones"], answer: 1, explain: "El invariante da corrección parcial. La terminación se demuestra aparte, con una función variante que decrece en cada iteración." },
        { q: "Un verificador de modelos no encuentra contraejemplos y el análisis fue acotado a profundidad 20. ¿Qué se concluye?", options: ["El sistema es correcto", "No hay error alcanzable en 20 pasos; no es una demostración de corrección", "El modelo es incorrecto", "Hay error pero no se ve"], answer: 1, explain: "La búsqueda acotada es evidencia, no prueba. La corrección requiere exploración exhaustiva o verificación deductiva." },
        { q: "¿Qué expresa la propiedad de vivacidad en lógica temporal?", options: ["Que nunca ocurre algo malo", "Que tarde o temprano ocurre algo bueno, como que toda petición acabe atendida", "Que un estado es inalcanzable", "Que el sistema termina siempre"], answer: 1, explain: "Seguridad = nunca algo malo; vivacidad = finalmente algo bueno. Interbloqueo y hambruna se detectan con vivacidad." },
        { q: "¿Por qué un analizador estático serio puede reportar falsos positivos?", options: ["Por errores de implementación", "Porque el teorema de Rice implica que no puede ser correcto, completo y terminante a la vez; elige ser sólido e incompleto", "Porque el hardware falla", "Porque le faltan pruebas unitarias"], answer: 1, explain: "Ser sólido (sin falsos negativos) obliga a ser conservador, lo que produce falsos positivos en los casos límite." },
        { q: "Se verifica formalmente una especificación y se demuestra el sistema correcto, pero el sistema no resuelve el problema del usuario. ¿Qué falló?", options: ["La verificación", "La validación: la especificación no capturaba la necesidad real", "El model checker", "La lógica temporal"], answer: 1, explain: "La verificación formal garantiza que el software cumple la especificación. Si la especificación está equivocada, se obtiene un sistema verificado e inútil." }
      ]
    },
    {
      id: "sw-m8",
      title: "Evolución, mantenimiento y reingeniería de sistemas",
      level: "avanzado",
      hours: 5,
      objectives: [
        "Clasificar las actividades de mantenimiento y explicar las leyes de Lehman en términos prácticos.",
        "Planificar la modernización de un sistema legacy sin reescribirlo desde cero.",
        "Aplicar ingeniería inversa y análisis de impacto con criterio económico."
      ],
      lesson: `
<h4>El mantenimiento es la fase dominante</h4>
<p>En cualquier sistema que sobrevive, el mantenimiento consume la mayor parte del presupuesto total, muy por encima del desarrollo inicial. La clasificación clásica distingue cuatro tipos, y conviene saber cuál es cuál porque cada uno se gestiona distinto:</p>
<table>
  <tr><th>Tipo</th><th>Motivo</th><th>Ejemplo</th></tr>
  <tr><td>Correctivo</td><td>Defectos</td><td>Corregir un cálculo erróneo</td></tr>
  <tr><td>Adaptativo</td><td>Cambios del entorno</td><td>Nueva versión de la base de datos o del sistema operativo</td></tr>
  <tr><td>Perfectivo</td><td>Mejora solicitada</td><td>Añadir un filtro o mejorar el rendimiento</td></tr>
  <tr><td>Preventivo</td><td>Evitar problemas futuros</td><td>Refactorizar antes de que la complejidad bloquee el cambio</td></tr>
</table>
<p>Obsérvese que tres de los cuatro no son errores: el mantenimiento no es "arreglar cosas rotas", es la actividad normal de un sistema vivo. Y el preventivo es el único que reduce el coste futuro de los otros tres, lo que explica que se sacrifique primero cuando hay prisa: es el gasto cuya ausencia se paga más tarde.</p>

<h4>Las leyes de Lehman</h4>
<p>Formuladas observando sistemas reales, siguen siendo la mejor guía de expectativas:</p>
<ul>
  <li><strong>Cambio continuo:</strong> un sistema en uso debe cambiar o pierde utilidad. La estabilidad total no es un objetivo alcanzable.</li>
  <li><strong>Complejidad creciente:</strong> la complejidad aumenta con cada cambio salvo que se trabaje activamente para reducirla. De aquí sale la necesidad del mantenimiento preventivo.</li>
  <li><strong>Auto-regulación:</strong> la evolución es un proceso auto-regulado; el tamaño y la tasa de cambio tienden a límites estadísticos predecibles.</li>
  <li><strong>Conservación de la familiaridad organizativa:</strong> la tasa de cambio está limitada por cuánto puede absorber la organización. Un equipo no puede duplicar su ritmo simplemente decidiéndolo.</li>
  <li><strong>Conservación de la calidad:</strong> la calidad se degrada si no se invierte en mantenerla. Un sistema declarado "congelado" no se mantiene: se deteriora.</li>
  <li><strong>Crecimiento continuo:</strong> el contenido funcional crece para mantener la satisfacción del usuario.</li>
  <li><strong>Calidad decreciente:</strong> la calidad percibida decae si el sistema no se adapta a su entorno cambiante.</li>
  <li><strong>Retroalimentación:</strong> los sistemas evolutivos son sistemas de retroalimentación multiagente; hay que tratarlos como tales.</li>
</ul>

<h4>Analizar un sistema legacy</h4>
<p>La primera tarea no es tocar código, es <strong>entender qué hace realmente</strong>. Ahí entra la ingeniería inversa:</p>
<ul>
  <li><strong>Análisis de dependencias:</strong> qué módulos usan qué. Se apoya en el análisis estático y en datos de control de versiones.</li>
  <li><strong>Minería de repositorios:</strong> el historial revela mucho más que el código. Cruzar <em>frecuencia de cambio</em> con <em>complejidad</em> señala el código que duele: archivos que cambian mucho y son enrevesados. Un archivo complejísimo que nadie toca durante años no es un problema urgente; uno simple que cambia cada semana tampoco. El problema está en la intersección.</li>
  <li><strong>Análisis de acoplamiento por cambio:</strong> dos archivos que siempre se modifican juntos están acoplados, aunque el código no lo muestre. Es el acoplamiento que los compiladores no ven.</li>
  <li><strong>Recuperación de la arquitectura:</strong> inferir los módulos reales desde las dependencias observadas, y compararlos con los que alguien documentó alguna vez.</li>
  <li><strong>Identificación de conocimiento tácito:</strong> las reglas de negocio que solo están en el código y en la cabeza de dos personas. Aquí está el mayor riesgo de cualquier migración.</li>
</ul>

<h4>Estrategias de modernización</h4>
<table>
  <tr><th>Estrategia</th><th>Cómo</th><th>Cuándo</th></tr>
  <tr><td>Envolver y reemplazar por partes (higuera estranguladora)</td><td>Se interpone una fachada, se sustituye funcionalidad por módulos nuevos y el viejo se apaga gradualmente</td><td>La opción por defecto: mantiene el sistema en funcionamiento durante la transición</td></tr>
  <tr><td>Reingeniería en sitio</td><td>Reestructurar sin reescribir: extraer módulos, añadir pruebas, separar el dominio</td><td>Cuando la lógica de negocio es valiosa y el código está en mal estado pero es entendible</td></tr>
  <tr><td>Reescritura completa</td><td>Construir de nuevo y sustituir</td><td>Solo si el sistema es pequeño o el dominio cambió tanto que la lógica vieja estorba</td></tr>
  <tr><td>Reingeniería de datos</td><td>Limpiar y migrar la estructura de datos</td><td>Casi siempre necesario: el esquema viejo suele ser el verdadero ancla</td></tr>
</table>
<p>La estrategia de la higuera (llamada así por la planta que crece alrededor de un árbol hasta reemplazarlo) es la respuesta correcta por defecto en el examen y en la práctica, porque <strong>la reescritura total destruye conocimiento tácito y obliga a mantener dos sistemas en paralelo</strong>. El único caso claro para reescribir es un sistema pequeño con un dominio que ya no aplica.</p>
<div class="callout warn"><div class="ct">Por qué el sistema viejo es lento</div><p>Un sistema legacy parece lento porque arrastra <strong>años de parches que resuelven casos raros no documentados</strong>. Cada uno de esos parches era la respuesta a un incidente real. Al reescribir se pierden todos y se redescubren en producción, con usuarios enfadados. La migración incremental conserva ese conocimiento porque cada pieza se sustituye con el sistema viejo presente como referencia de comportamiento.</p></div>

<h4>Analizar el impacto y decidir con números</h4>
<p>Antes de cambiar algo hay que responder: qué se rompe, qué pruebas hay que rehacer, y qué se gana. El <strong>análisis de impacto</strong> se apoya en la trazabilidad (módulo de requisitos) y en el análisis de dependencias. La <strong>estimación de coste del cambio</strong> se puede cuantificar con criterios simples: número de módulos afectados, cobertura de pruebas existente en ellos, y cuántos equipos tienen que coordinarse. La conclusión que suele aparecer en el examen: <strong>el coste del cambio crece con el acoplamiento y con la falta de pruebas, no con el tamaño del código</strong>. Un sistema de un millón de líneas con módulos limpios y buenas pruebas se modifica barato; uno de cien mil enrevesado y sin pruebas, no.</p>
<p>Y una última idea que cierra la disciplina: la decisión de arquitectura que se documentó mal hace cinco años es la que hoy te obliga a un año de trabajo. Registrar las decisiones con su contexto y sus alternativas descartadas (un registro de decisiones arquitectónicas) es la forma más barata de no volver a discutir lo ya decidido y de saber <em>por qué</em> el sistema es como es.</p>
`,
      keyPoints: [
        "Mantenimiento: correctivo, adaptativo, perfectivo y preventivo; solo el primero es por defectos.",
        "Lehman: la complejidad y la degradación de calidad son la tendencia natural si no se invierte en contra.",
        "La familiaridad organizativa limita la tasa de cambio que una organización puede absorber.",
        "Minería de repositorios: cruzar frecuencia de cambio con complejidad localiza el código problemático.",
        "Existe acoplamiento que solo se ve en los cambios conjuntos, no en el código.",
        "La higuera estranguladora es la estrategia por defecto de modernización; la reescritura total, el último recurso.",
        "El sistema legacy codifica casos raros no documentados: por eso es lento y por eso la reescritura es arriesgada.",
        "El coste del cambio depende del acoplamiento y de la ausencia de pruebas, no del tamaño."
      ],
      traps: [
        "Definir el mantenimiento como corrección de errores: solo una de las cuatro categorías lo es.",
        "Proponer la reescritura completa como primera opción ante un sistema difícil.",
        "Usar la complejidad del código como único criterio de prioridad, ignorando la frecuencia de cambio.",
        "Suponer que un sistema 'congelado' se conserva: se degrada por evolución del entorno.",
        "Estimar el coste del cambio por líneas de código en lugar de por acoplamiento y cobertura.",
        "Migrar la funcionalidad y dejar el modelo de datos para después: el esquema suele ser la verdadera atadura."
      ],
      resources: [
        { type: "libro", title: "Working Effectively with Legacy Code", author: "Michael Feathers", note: "El texto práctico de referencia para meter pruebas en código sin pruebas y poder cambiarlo.", url: "" },
        { type: "libro", title: "Software Design X-Rays", author: "Adam Tornhill", note: "Minería de repositorios aplicada: cómo encontrar el código que duele cruzando cambios y complejidad.", url: "" },
        { type: "libro", title: "Refactoring: Improving the Design of Existing Code", author: "Martin Fowler", note: "El catálogo de transformaciones seguras y el criterio de cuándo aplicarlas.", url: "" },
        { type: "paper", title: "Programs, Life Cycles, and Laws of Software Evolution", author: "Meir M. Lehman (1980)", note: "El artículo original de las leyes de Lehman.", url: "" },
        { type: "paper", title: "Software Aging", author: "Parnas (1994)", note: "Por qué los sistemas se degradan con el tiempo y qué lo causa: una lectura corta y muy citada.", url: "" }
      ],
      quiz: [
        { q: "Adaptar un sistema para que funcione con una versión nueva del sistema operativo es mantenimiento:", options: ["Correctivo", "Adaptativo", "Perfectivo", "Preventivo"], answer: 1, explain: "El mantenimiento adaptativo responde a cambios del entorno, no a defectos ni a mejoras solicitadas." },
        { q: "Según Lehman, ¿qué ocurre con la complejidad de un sistema a lo largo de su evolución?", options: ["Se mantiene estable", "Aumenta con cada cambio salvo que se trabaje activamente en reducirla", "Disminuye al refactorizar automáticamente", "Depende solo del lenguaje"], answer: 1, explain: "Es la ley de complejidad creciente, y es la justificación del mantenimiento preventivo." },
        { q: "Un archivo tiene complejidad altísima pero no se ha modificado en cuatro años. ¿Debe ser la primera prioridad de refactorización?", options: ["Sí, por su complejidad", "No necesariamente: el código que nunca cambia no genera intereses; la prioridad está donde se cruzan complejidad y cambio frecuente", "Sí, porque la complejidad siempre es deuda", "Solo si tiene más de mil líneas"], answer: 1, explain: "La deuda técnica solo cobra intereses donde se toca. Cruzar frecuencia de cambio con complejidad es el criterio correcto." },
        { q: "¿Cuál es la ventaja principal de la migración incremental (higuera estranguladora)?", options: ["Es más rápida de programar", "Mantiene el sistema operativo durante la transición y conserva el conocimiento codificado en el sistema viejo como referencia", "No necesita pruebas", "Elimina el acoplamiento automáticamente"], answer: 1, explain: "Permite sustituir por partes sin apagón, y el sistema antiguo sirve de oráculo de comportamiento para los casos raros." },
        { q: "¿Por qué el código legacy suele contener reglas de negocio ausentes de la documentación?", options: ["Por mala práctica de los desarrolladores", "Porque cada caso raro se resolvió con un parche durante años, sin registrarlo en ninguna especificación", "Porque los lenguajes antiguos lo exigen", "Porque los requisitos nunca existieron"], answer: 1, explain: "Ese conocimiento tácito es el activo más valioso y el más frágil: se pierde al reescribir y se redescubre con incidentes." },
        { q: "¿De qué depende principalmente el coste de modificar un sistema?", options: ["Del número de líneas de código", "Del acoplamiento existente y de la cobertura de pruebas en la zona afectada", "Del lenguaje de programación", "Del número de desarrolladores"], answer: 1, explain: "Un sistema grande y bien modularizado con pruebas se cambia barato; uno pequeño y enrevesado sin pruebas, carísimo." }
      ]
    }
  ],
  books: [
    { type: "libro", title: "Software Engineering", author: "Ian Sommerville", note: "Textbook central del área. Cubre procesos, requisitos, diseño, pruebas y evolución.", url: "" },
    { type: "libro", title: "Software Architecture in Practice", author: "Bass, Clements & Kazman", note: "Atributos de calidad y tácticas arquitectónicas.", url: "" },
    { type: "libro", title: "Software Architecture: The Hard Parts", author: "Ford, Richards, Sadalage & Dehghani", note: "Decisiones distribuidas, sagas y contratos. El mejor texto para el módulo de arquitecturas distribuidas.", url: "" },
    { type: "libro", title: "Designing Data-Intensive Applications", author: "Martin Kleppmann", note: "Consistencia, replicación y modelos de datos. Fundamental para CAP y PACELC.", url: "" },
    { type: "libro", title: "Introduction to Software Testing", author: "Ammann & Offutt", note: "Criterios de cobertura y técnicas de prueba con rigor formal.", url: "" },
    { type: "libro", title: "Working Effectively with Legacy Code", author: "Michael Feathers", note: "Cómo intervenir código sin pruebas. Práctico y realista.", url: "" },
    { type: "libro", title: "Accelerate", author: "Forsgren, Humble & Kim", note: "Evidencia empírica sobre entrega continua y rendimiento de equipos.", url: "" },
    { type: "libro", title: "Site Reliability Engineering", author: "Beyer, Jones, Petoff & Murphy", note: "Gratuito en línea. SLI, SLO y presupuesto de error.", url: "https://sre.google/sre-book/table-of-contents/" },
    { type: "libro", title: "Refactoring", author: "Martin Fowler", note: "El catálogo y, sobre todo, el criterio de cuándo aplicarlo.", url: "" }
  ],
  videos: [
    { type: "video", title: "Software Engineering (curso)", author: "Varios, universidades abiertas", note: "Busca cursos que incluyan ejercicios de diseño de casos de prueba por partición de equivalencia.", url: "" },
    { type: "video", title: "Software Architecture (sesiones)", author: "SEI / Carnegie Mellon", note: "Material del Software Engineering Institute sobre atributos de calidad y tácticas.", url: "" }
  ],
  courses: [
    { type: "curso", title: "Software Design and Architecture", author: "Coursera / University of Alberta", note: "Buena introducción a estilos arquitectónicos con ejercicios.", url: "" }
  ]
});
