/* ============================================================
   medios.js — Ruta audiovisual curada
   Convierte los videos ya citados por el temario en una guía:
   qué ver, en qué orden, qué observar y qué preguntas responder.
   ============================================================ */
window.MEDIA_GUIDES = window.MEDIA_GUIDES || {

  arquitecturas: [
    {
      order: 0,
      title: "Digital Design & Computer Architecture",
      author: "Onur Mutlu, ETH Zürich",
      url: "",
      moduleId: "arq-m1",
      watch: "Si vienes de cero, empieza por aquí. Mira las sesiones de lógica combinacional, registros y máquinas de estados. No pases a cachés hasta saber dibujar el camino de datos de una instrucción.",
      focus: [
        "Cómo se pasa de una compuerta a un registro y de un registro a una máquina de estados.",
        "Qué papel tiene el reloj y por qué el estado se actualiza en flancos.",
        "La diferencia entre diseñar hardware y programar software."
      ],
      questions: [
        "¿Qué elementos mínimos necesita una máquina de estados para recordar su estado?",
        "¿Por qué una instrucción necesita varias etapas y no una sola operación?"
      ]
    },
    {
      order: 1,
      title: "Computer Architecture (curso completo)",
      author: "Onur Mutlu, ETH Zürich",
      url: "https://www.youtube.com/playlist?list=PL5Q2soXY2Zi9OhoVQBXYFIZywZXCPl4M_",
      moduleId: "arq-m1",
      watch: "Sesiones 1 y 2 antes de estudiar métricas. Luego las sesiones de jerarquía de memoria. Pausa en cada fórmula de CPI y AMAT y reprodúcela con tus propios números.",
      focus: [
        "El contrato ISA frente a la implementación microarquitectónica.",
        "Por qué el tiempo de ejecución es la métrica y el CPI solo un ingrediente.",
        "Los supuestos que hace la ley de Amdahl y cuándo no se cumplen."
      ],
      questions: [
        "¿Qué puede cambiar entre dos procesadores con la misma ISA?",
        "¿Por qué el CPI efectivo es un promedio ponderado y no una constante?",
        "¿Cuál es el techo de speedup si el 10 % del trabajo es secuencial?"
      ]
    },
    {
      order: 2,
      title: "Cache memory (clases)",
      author: "Onur Mutlu",
      url: "",
      moduleId: "arq-m2",
      watch: "Después de la sesión de jerarquía. Detente en las trazas de accesos y en las políticas de reemplazo; reproduce a mano una secuencia de 10 direcciones.",
      focus: [
        "Cómo se descompone una dirección en etiqueta, índice y desplazamiento.",
        "Por qué LRU no siempre es la mejor política.",
        "La diferencia entre fallo obligatorio, de capacidad y de conflicto."
      ],
      questions: [
        "¿Qué tipo de fallo elimina aumentar la asociatividad y cuál no?",
        "¿Cómo cambia la tasa de fallos al duplicar el tamaño de bloque?"
      ]
    },
    {
      order: 3,
      title: "Branch prediction y ejecución fuera de orden",
      author: "Onur Mutlu",
      url: "",
      moduleId: "arq-m3",
      watch: "Míralo después de entender el pipeline básico. Dibuja el camino de una instrucción con un salto mal predicho y cuenta los ciclos perdidos.",
      focus: [
        "Por qué la especulación es necesaria para llenar el pipeline.",
        "Qué información usa un predictor y cómo se mide su acierto.",
        "Cómo se recupera el estado tras un fallo de predicción."
      ],
      questions: [
        "¿Qué ocurre con las instrucciones ejecutadas especulativamente cuando la predicción falla?",
        "¿Por qué el coste de un fallo depende de la profundidad del pipeline?"
      ]
    },
    {
      order: 4,
      title: "Diseño de procesadores: control y pipeline clásico",
      author: "Patterson y Hennessy / Onur Mutlu",
      url: "",
      moduleId: "arq-m9",
      watch: "Busca las clases de unidad de control y de pipeline de 5 etapas. Dibuja a mano el camino de datos con las cinco etapas y localiza dónde se resuelve un salto y dónde se detecta un riesgo de datos.",
      focus: [
        "Cómo se convierte una secuencia de control en una máquina de estados o en microcódigo.",
        "Qué etapa resuelve el salto y cuántos ciclos cuesta un fallo de predicción.",
        "Por qué el pipeline mejora el throughput y no la latencia de una instrucción."
      ],
      questions: [
        "¿Cuántos ciclos de parada provoca una carga seguida de uso?",
        "¿Por qué RISC favorece el pipeline más que CISC?"
      ]
    }
  ],

  complejidad: [
    {
      order: 1,
      title: "Introduction to Algorithms (6.006)",
      author: "MIT OpenCourseWare",
      url: "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/",
      moduleId: "cx-m1",
      watch: "Clases 1 a 5: modelo RAM, notación asintótica, ordenación y recurrencias. Resuelve los problem sets 1 y 2 antes de seguir; sin práctica, el video no fija nada.",
      focus: [
        "Cómo se define formalmente O, Ω y Θ y por qué se ignoran constantes.",
        "El árbol de recursión y el método maestro.",
        "La cota Ω(n log n) de la ordenación por comparación."
      ],
      questions: [
        "¿Por qué 3n² + 5n es Θ(n²)?",
        "¿Qué casos del método maestro cubren las recurrencias divide y vencerás?"
      ]
    },
    {
      order: 2,
      title: "Design and Analysis of Algorithms (6.046)",
      author: "MIT OpenCourseWare",
      url: "https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/",
      moduleId: "cx-m3",
      watch: "No lo veas completo. Selecciona programación dinámica, flujos en redes y algoritmos de aproximación; son los temas que más se preguntan.",
      focus: [
        "Cómo se define un subproblema y una recurrencia en dinámica.",
        "La relación entre flujo máximo y corte mínimo.",
        "Qué garantía ofrece un algoritmo de aproximación."
      ],
      questions: [
        "¿Qué dos propiedades debe tener un problema para resolverse con programación dinámica?",
        "¿Por qué el corte mínimo es una cota superior del flujo máximo?"
      ]
    },
    {
      order: 3,
      title: "Theory of Computation (18.404J)",
      author: "MIT OpenCourseWare (Sipser)",
      url: "https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/",
      moduleId: "cx-m4",
      watch: "Clases de NP, NP-completitud y Cook-Levin. Pausa antes de cada reducción e intenta reconstruirla; el examen suele pedir el argumento, no el nombre.",
      focus: [
        "La definición de verificación polinómica.",
        "Cómo se reduce un problema conocido a uno nuevo.",
        "Por qué demostrar que un problema es NP-completo requiere dos partes."
      ],
      questions: [
        "¿Qué significa que un problema esté en NP?",
        "¿Por qué Cook-Levin demuestra que SAT es NP-completo?"
      ]
    },
    {
      order: 4,
      title: "Advanced Data Structures (6.851)",
      author: "MIT OpenCourseWare (Demaine)",
      url: "https://ocw.mit.edu/courses/6-851-advanced-data-structures-spring-2012/",
      moduleId: "cx-m5",
      watch: "Solo después de dominar las estructuras básicas. Elige las clases de estructuras persistentes y memoria externa; el resto es profundización opcional.",
      focus: [
        "Qué significa persistencia y qué operaciones conserva.",
        "Cómo cambia el análisis cuando los accesos a disco dominan.",
        "El coste amortizado en estructuras con reconstrucción."
      ],
      questions: [
        "¿Qué diferencia hay entre una estructura efímera y una persistente?",
        "¿Por qué el modelo de memoria externa cambia las cotas?"
      ]
    }
  ],

  fundamentos: [
    {
      order: 1,
      title: "Linear Algebra (18.06)",
      author: "Gilbert Strang, MIT OpenCourseWare",
      url: "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/",
      moduleId: "fd-m1",
      watch: "Clases de eliminación gaussiana, proyecciones, autovalores y SVD. Salta las demostraciones que no uses, pero resuelve los ejemplos numéricos.",
      focus: [
        "Qué representa el espacio columna y cuándo un sistema no tiene solución.",
        "La interpretación geométrica de la proyección.",
        "Qué nos dice la SVD sobre una matriz."
      ],
      questions: [
        "¿Por qué la solución de mínimos cuadrados usa la proyección ortogonal?",
        "¿Qué relación hay entre el rango y la invertibilidad?"
      ]
    },
    {
      order: 2,
      title: "Mathematics for Computer Science (6.042J)",
      author: "MIT OpenCourseWare",
      url: "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/",
      moduleId: "fd-m2",
      watch: "Inducción, invariantes, conteo y teoría de números. Haz los ejercicios de cada sesión; la lógica se aprende demostrando, no mirando.",
      focus: [
        "Cómo se construye una demostración por inducción fuerte.",
        "Qué es un invariante y cómo se usa para demostrar corrección.",
        "El principio del palomar y el conteo con repetición."
      ],
      questions: [
        "¿Qué diferencia hay entre inducción débil y fuerte?",
        "¿Cómo se demuestra que un algoritmo conserva un invariante?"
      ]
    },
    {
      order: 3,
      title: "Probabilistic Systems Analysis (6.041)",
      author: "MIT OpenCourseWare (Tsitsiklis)",
      url: "https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/",
      moduleId: "fd-m3",
      watch: "Probabilidad condicional, Bayes, esperanza y varianza. Tapa la solución de cada ejemplo y resuélvelo antes de comprobar.",
      focus: [
        "La diferencia entre P(A|B) y P(B|A).",
        "Cómo se calcula la esperanza de una variable compuesta.",
        "Qué mide la varianza y por qué importa en el análisis experimental."
      ],
      questions: [
        "¿Cuándo dos eventos son independientes?",
        "¿Por qué la varianza de una suma depende de la covarianza?"
      ]
    },
    {
      order: 4,
      title: "Theory of Computation (18.404J)",
      author: "MIT OpenCourseWare (Sipser)",
      url: "https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/",
      moduleId: "fd-m4",
      watch: "Autómatas finitos, lenguajes libres de contexto, diagonalización e indecidibilidad. La clase del teorema de Rice es la más rentable para el examen.",
      focus: [
        "Qué lenguajes reconoce un autómata finito y cuáles no.",
        "El argumento de diagonalización de Turing.",
        "Por qué el problema de la parada no se puede decidir."
      ],
      questions: [
        "¿Por qué un autómata finito no puede reconocer aⁿbⁿ?",
        "¿Qué implica el teorema de Rice para las propiedades semánticas?"
      ]
    },
    {
      order: 5,
      title: "Teoría de la computación (18.404J)",
      author: "MIT OpenCourseWare (Sipser)",
      url: "https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/",
      moduleId: "fd-m9",
      watch: "Clases de autómatas finitos, lemas de bombeo, gramáticas y máquinas de Turing. El propio Sipser demuestra el bombeo en pizarra: cópialo con tus propias cadenas hasta que salga sin mirar.",
      focus: [
        "La construcción de subconjuntos y por qué el DFA puede crecer a 2^n estados.",
        "El lema de bombeo como herramienta de refutación, no de construcción.",
        "La diferencia entre decidible y recursivamente enumerable."
      ],
      questions: [
        "¿Por qué el lema de bombeo no sirve para demostrar que un lenguaje es regular?",
        "¿Qué distingue una máquina que decide de una que solo acepta?"
      ]
    },
    {
      order: 6,
      title: "Lógica computacional y verificación (clases)",
      author: "Cursos abiertos de métodos formales",
      url: "",
      moduleId: "fd-m10",
      watch: "Sesiones de lógica modal, verificación de modelos y programación lógica. Escribe una propiedad de un protocolo en CTL y compruébala sobre un modelo de dos o tres estados a mano.",
      focus: [
        "La semántica de mundos posibles y los axiomas K, T, S4 y S5.",
        "Los operadores de CTL y su lectura en lenguaje natural.",
        "Por qué la negación por fallo no es una negación lógica."
      ],
      questions: [
        "¿Qué propiedad de la relación de accesibilidad corresponde al axioma 4?",
        "¿Por qué SAT es NP-completo y 2-SAT está en P?"
      ]
    }
  ],

  software: [
    {
      order: 1,
      title: "Software Engineering (curso)",
      author: "Universidad abierta (MIT, Stanford)",
      url: "",
      moduleId: "sw-m1",
      watch: "Sesiones de ciclos de vida, requisitos y especificación. Toma notas de qué artefacto produce cada fase y quién lo revisa.",
      focus: [
        "Diferencia entre requisito funcional y no funcional.",
        "Qué ciclo de vida encaja con requisitos cambiantes.",
        "Cómo se verifica que un requisito está bien escrito."
      ],
      questions: [
        "¿Por qué un requisito ambiguo es un defecto, no una interpretación?",
        "¿Qué ventaja y qué coste tiene un ciclo iterativo?"
      ]
    },
    {
      order: 2,
      title: "Testing y cobertura (clases)",
      author: "Varios, MIT y Stanford",
      url: "",
      moduleId: "sw-m3",
      watch: "Busca las sesiones de partición de equivalencia, valores límite y criterios de cobertura. Resuelve los ejercicios antes de ver la solución.",
      focus: [
        "Cómo se eligen casos que representan clases enteras.",
        "La diferencia entre cobertura de sentencias, ramas y caminos.",
        "Por qué cobertura al 100 % no garantiza ausencia de fallos."
      ],
      questions: [
        "¿Por qué los valores límite detectan más fallos que los valores típicos?",
        "¿Qué caminos quedan sin cubrir con cobertura de ramas?"
      ]
    },
    {
      order: 3,
      title: "Software Architecture (sesiones)",
      author: "SEI / Carnegie Mellon",
      url: "",
      moduleId: "sw-m5",
      watch: "Atributos de calidad y tácticas arquitectónicas. Elige un atributo (rendimiento, disponibilidad, modificabilidad) y sigue su hilo en dos sesiones.",
      focus: [
        "Cómo un atributo de calidad se traduce en una decisión de diseño.",
        "Qué táctica mejora disponibilidad y qué coste introduce.",
        "La diferencia entre arquitectura y diseño detallado."
      ],
      questions: [
        "¿Por qué la arquitectura se evalúa antes de implementar?",
        "¿Qué tensión existe entre rendimiento y modificabilidad?"
      ]
    }
  ],

  proyectos: [
    {
      order: 1,
      title: "Project Management Foundations",
      author: "Cursos abiertos (Coursera, edX)",
      url: "",
      moduleId: "py-m1",
      watch: "Dos o tres horas para fijar vocabulario: acta, EDT, interesados, alcance. No sustituye al libro, pero ordena los conceptos.",
      focus: [
        "Qué contiene un acta de constitución y qué no.",
        "Cómo se descompone el alcance en una EDT.",
        "Quién es responsable de aprobar un cambio de alcance."
      ],
      questions: [
        "¿Qué diferencia hay entre alcance del producto y alcance del proyecto?",
        "¿Por qué la EDT no incluye dependencias temporales?"
      ]
    },
    {
      order: 2,
      title: "Agile y Scrum (sesiones)",
      author: "Scrum Alliance y conferencias",
      url: "",
      moduleId: "py-m4",
      watch: "Prefiere charlas con casos reales y críticas al escalado. Evita las sesiones promocionales: dan vocabulario, no criterio.",
      focus: [
        "Qué problema resuelve una iteración corta.",
        "Qué decisiones pertenecen al equipo y cuáles al producto.",
        "Los límites del escalado ágil."
      ],
      questions: [
        "¿Qué se inspecciona y adapta en una retrospectiva?",
        "¿Por qué duplicar el número de equipos no duplica la entrega?"
      ]
    }
  ],

  programacion: [
    {
      order: 1,
      title: "Compilers (CS143)",
      author: "Stanford",
      url: "",
      moduleId: "prg-m1",
      watch: "Sesiones de análisis léxico, sintáctico y semántico. No necesitas el backend de generación de código para el examen; céntrate en las fases y sus errores.",
      focus: [
        "Qué produce cada fase y qué error detecta.",
        "Cómo se construye un árbol sintáctico a partir de una expresión.",
        "Por qué el análisis semántico necesita una tabla de símbolos."
      ],
      questions: [
        "¿En qué fase se detecta un tipo incompatible?",
        "¿Por qué la precedencia se resuelve en la gramática y no en el léxico?"
      ]
    },
    {
      order: 2,
      title: "Object-Oriented Programming (6.031)",
      author: "MIT",
      url: "",
      moduleId: "prg-m2",
      watch: "Sesiones de contratos, invariantes y pruebas. Escribe el contrato de una clase antes de programarla y compáralo con el del video.",
      focus: [
        "Cómo se expresa una precondición y una poscondición.",
        "Qué significa que un objeto sea inmutable.",
        "Por qué encapsular es una decisión de diseño y no solo de visibilidad."
      ],
      questions: [
        "¿Qué invariante protege una cuenta bancaria sin sobregiro?",
        "¿Qué ventaja tiene un objeto inmutable en concurrencia?"
      ]
    },
    {
      order: 3,
      title: "Polymorphism and Dynamic Dispatch",
      author: "Curso de estructuras de datos (MIT/Stanford)",
      url: "",
      moduleId: "prg-m3",
      watch: "Mira la explicación de la vtable y dibuja en papel la memoria de un objeto y su tabla. Después predice qué método se ejecuta en un ejemplo con tres clases.",
      focus: [
        "La diferencia entre el tipo declarado y el tipo real.",
        "Cómo se resuelve una llamada sobrescrita en ejecución.",
        "Qué coste tiene el despacho dinámico."
      ],
      questions: [
        "¿Qué entrada de la vtable se usa si la subclase no sobrescribe el método?",
        "¿Por qué el compilador no puede resolver una llamada polimórfica siempre?"
      ]
    },
    {
      order: 4,
      title: "Java Collections Framework",
      author: "Oracle / Java",
      url: "",
      moduleId: "prg-m4",
      watch: "Recorrido por List, Set, Map e iteradores. Prueba en código el coste de insertar al inicio de un ArrayList frente a una LinkedList.",
      focus: [
        "Qué estructura elegir según el patrón de acceso.",
        "Qué significa el coste amortizado del ArrayList.",
        "Cuándo un iterador lanza ConcurrentModificationException."
      ],
      questions: [
        "¿Por qué HashMap es O(1) promedio y no en el peor caso?",
        "¿Qué operación es O(n) en ArrayList y O(1) en LinkedList?"
      ]
    },
    {
      order: 5,
      title: "Java Concurrency (tutorial)",
      author: "Jakob Jenkov",
      url: "https://jenkov.com/tutorials/java-concurrency/index.html",
      moduleId: "prg-m5",
      watch: "Hilos, synchronized, wait/notify y colas. Ejecuta cada ejemplo y provoca una carrera quitando la sincronización; verla fallar enseña más que leerla.",
      focus: [
        "Qué comparte y qué no comparte dos hilos del mismo proceso.",
        "Por qué wait debe ir dentro de un while.",
        "Cómo se evita un interbloqueo con un orden de cerrojos."
      ],
      questions: [
        "¿Qué tres pasos componen un incremento no atómico?",
        "¿Qué condiciones de Coffman cumple un interbloqueo de dos cerrojos?"
      ]
    },
    {
      order: 6,
      title: "Servlets and JSP (tutorial)",
      author: "Curso de Java EE",
      url: "",
      moduleId: "prg-m6",
      watch: "Ciclo de vida del servlet y flujo MVC. Monta un servlet mínimo que reciba un parámetro y devuelva HTML; entenderás el contenedor en 20 minutos.",
      focus: [
        "Quién crea el servlet y cuántas instancias hay.",
        "Por qué la misma instancia atiende peticiones concurrentes.",
        "Qué responsabilidad tiene cada componente de MVC."
      ],
      questions: [
        "¿Qué método se ejecuta en cada petición y cuál una sola vez?",
        "¿Por qué HTTP sin estado obliga a usar sesiones o cookies?"
      ]
    }
  ],

  redes: [
    {
      order: 1,
      title: "Computer Networking (videos del libro)",
      author: "Kurose y Ross",
      url: "https://gaia.cs.umass.edu/kurose_ross/",
      moduleId: "red-m1",
      watch: "Un video por capítulo, en el orden del libro. Empieza por introducción y capa física; después enlace, red y transporte. Resuelve los problemas del final de cada capítulo antes de pasar al siguiente.",
      focus: [
        "El recorrido completo de un paquete y la encapsulación.",
        "La diferencia entre retardo de transmisión, propagación y cola.",
        "Cómo se relaciona cada capa con un dispositivo de interconexión."
      ],
      questions: [
        "¿Qué capa decide el siguiente salto y qué capa decide el siguiente proceso?",
        "¿Por qué el retardo de cola no aparece en una fórmula cerrada simple?"
      ]
    },
    {
      order: 2,
      title: "Introduction to Computer Networking (CS144)",
      author: "Stanford",
      url: "https://cs144.github.io/",
      moduleId: "red-m4",
      watch: "Clases de enlace, direccionamiento IP y transporte. Si puedes, haz los laboratorios de ventana deslizante y TCP: convierten las fórmulas en comportamiento observable.",
      focus: [
        "Cómo se implementa una ventana deslizante real.",
        "Qué información lleva una trama y qué decide un switch.",
        "Cómo se construye una tabla de rutas y se aplica el prefijo más largo."
      ],
      questions: [
        "¿Qué estado debe guardar el receptor de Selective Repeat?",
        "¿Por qué el emisor no puede enviar más allá del mínimo de rwnd y cwnd?"
      ]
    },
    {
      order: 3,
      title: "Wireshark tutorials",
      author: "Wireshark Foundation",
      url: "https://www.wireshark.org/",
      moduleId: "red-m5",
      watch: "Captura un ping, una resolución ARP y una conexión TCP a un sitio. Filtra por protocolo e identifica cabeceras, handshake y números de secuencia.",
      focus: [
        "La relación entre una captura real y las cabeceras del libro.",
        "Cómo se ve un handshake TCP y un ACK duplicado.",
        "Qué campos cambian entre IPv4 e IPv6."
      ],
      questions: [
        "¿Qué tramas aparecen antes de que salga el primer paquete IP hacia Internet?",
        "¿Cómo distinguirías una retransmisión de un paquete nuevo en la captura?"
      ]
    }
  ],

  ia: [
    {
      order: 1,
      title: "6.034 Artificial Intelligence",
      author: "MIT OpenCourseWare (Winston)",
      url: "https://ocw.mit.edu/courses/6-034-artificial-intelligence-fall-2010/",
      moduleId: "ia-m2",
      watch: "Clases de búsqueda, heurísticas, restricciones y juegos. Winston explica en pizarra por qué A* es óptimo y cómo se poda; mira esas dos sesiones antes de hacer ejercicios.",
      focus: [
        "La diferencia entre búsqueda informada y no informada.",
        "Cómo se comprueba la admisibilidad de una heurística.",
        "La poda alfa-beta sobre un árbol dibujado a mano."
      ],
      questions: [
        "¿Por qué una heurística admisible garantiza optimalidad en A*?",
        "¿Qué ramas se podan en un nodo MIN y por qué?"
      ]
    },
    {
      order: 2,
      title: "CS188 Introduction to Artificial Intelligence",
      author: "UC Berkeley",
      url: "https://inst.eecs.berkeley.edu/~cs188/",
      moduleId: "ia-m3",
      watch: "Clases de CSP, juegos y lógica. Los proyectos de búsqueda y multiagente son la mejor forma de fijar minimax, expectiminimax y consistencia de arcos.",
      focus: [
        "MRV, grado y LCV aplicados a mapas y reinas.",
        "Minimax con poda y con nodos de azar.",
        "Encadenamiento y resolución en lógica."
      ],
      questions: [
        "¿Qué diferencia hay entre forward checking y consistencia de arcos?",
        "¿Cuándo conviene expectiminimax en lugar de minimax?"
      ]
    },
    {
      order: 3,
      title: "AIMA: código y ejercicios",
      author: "Russell y Norvig",
      url: "https://aima.cs.berkeley.edu/",
      moduleId: "ia-m6",
      watch: "Usa el código del libro para ejecutar un planificador STRIPS y comparar el resultado con tu plan escrito a mano. Los ejercicios de los capítulos 10 a 12 son los más rentables para planificación.",
      focus: [
        "Cómo se representa un estado y una acción en STRIPS/PDDL.",
        "Qué significa que dos acciones sean mutex en un grafo de plan.",
        "Cómo se detecta que un grafo de plan se estabiliza."
      ],
      questions: [
        "¿Qué literales añade y borra la acción Comprar(x)?",
        "¿Por qué un grafo estabilizado no implica que exista plan?"
      ]
    }
  ],

  vision: [
    {
      order: 1,
      title: "First Principles of Computer Vision",
      author: "Shree Nayar, Columbia",
      url: "https://fpcv.cs.columbia.edu/",
      moduleId: "vis-m1",
      watch: "Empieza por las clases de formación de imágenes y sensores. Nayar hace demostraciones físicas con lentes y luces que explican mejor que un diagrama por qué la proyección pierde profundidad.",
      focus: [
        "La geometría del modelo pinhole y el papel de la focal.",
        "Cómo afectan las aberraciones y la distorsión radial.",
        "La diferencia entre muestreo y cuantificación."
      ],
      questions: [
        "¿Por qué un objeto lejano y uno cercano pueden proyectar del mismo tamaño?",
        "¿Qué artefacto aparece si se muestrea por debajo de Nyquist?"
      ]
    },
    {
      order: 2,
      title: "Features y matching (clases)",
      author: "Shree Nayar / Stanford CS231n",
      url: "https://fpcv.cs.columbia.edu/",
      moduleId: "vis-m2",
      watch: "Clases de bordes, Harris y espacio-escala. Reproduce un Canny paso a paso sobre una imagen pequeña y comprueba cómo cambia el resultado al mover los umbrales.",
      focus: [
        "La diferencia entre supresión de no-máximos y umbralización.",
        "Por qué Harris detecta esquinas y no bordes rectos.",
        "Cómo el espacio-escala da invarianza a SIFT."
      ],
      questions: [
        "¿Qué autovalores indican una esquina en Harris?",
        "¿Por qué SIFT necesita asignar una orientación dominante?"
      ]
    },
    {
      order: 3,
      title: "Multiple view geometry y estéreo (clases)",
      author: "Shree Nayar / CS231n",
      url: "https://fpcv.cs.columbia.edu/",
      moduleId: "vis-m5",
      watch: "Clases de cámara, epipolar y estéreo. Dibuja el plano epipolar con dos centros de proyección y comprueba la fórmula Z = fB/d con tus propios números.",
      focus: [
        "Qué información contiene la matriz fundamental frente a la esencial.",
        "Por qué la rectificación reduce la búsqueda a una fila.",
        "Cómo crece el error de profundidad con la distancia."
      ],
      questions: [
        "¿Por qué la reconstrucción 3D tiene ambigüedad de escala?",
        "¿Qué pasa con la disparidad cuando el objeto se acerca?"
      ]
    }
  ],

  cientifica: [
    {
      order: 1,
      title: "18.085 Computational Science and Engineering I",
      author: "Gilbert Strang, MIT",
      url: "https://ocw.mit.edu/courses/18-085-computational-science-and-engineering-i-fall-2008/",
      moduleId: "cm-m5",
      watch: "Clases de diferencias finitas y estabilidad, y las dedicadas a la ecuación de difusión y de onda. Strang conecta el esquema con la intuición física: por qué r ≤ 1/2 y qué pasa cuando se viola.",
      focus: [
        "Cómo se obtiene un esquema a partir de Taylor.",
        "La interpretación del factor de amplificación de von Neumann.",
        "La diferencia entre esquema explícito e implícito en coste y estabilidad."
      ],
      questions: [
        "¿Por qué el esquema explícito exige Δt proporcional a Δx²?",
        "¿Qué significa que un esquema sea incondicionalmente estable?"
      ]
    },
    {
      order: 2,
      title: "Balances y mecánica del continuo (clases)",
      author: "Cursos abiertos de mecánica",
      url: "",
      moduleId: "cm-m1",
      watch: "Sesiones de derivada material, teorema de Reynolds y esfuerzos. Escribe el balance de una propiedad cualquiera y reduce la ecuación general a continuidad y a Cauchy; si puedes hacerlo sin mirar, el módulo está dominado.",
      focus: [
        "La diferencia entre descripción lagrangiana y euleriana.",
        "Cómo se pasa del balance integral a la forma diferencial.",
        "El significado físico de cada término de la ecuación general."
      ],
      questions: [
        "¿Qué término desaparece en régimen estacionario?",
        "¿Por qué el tensor de esfuerzos es simétrico?"
      ]
    }
  ],

  basedatos: [
    {
      order: 1,
      title: "15-445 Database Systems",
      author: "CMU (Andy Pavlo)",
      url: "https://15445.courses.cs.cmu.edu/",
      moduleId: "bd-m5",
      watch: "Clases de almacenamiento, índices B+ y algoritmos de reunión. Pavlo dibuja los árboles y calcula costes en pizarra; pausa y reproduce los cálculos con tus propios números.",
      focus: [
        "Por qué el coste se mide en accesos a bloque.",
        "Cómo se calcula la altura de un B+ y para qué sirve.",
        "Cuándo conviene bucles anidados, ordenación-mezcla o hash."
      ],
      questions: [
        "¿Por qué un hash no sirve para consultas por rango?",
        "¿Qué diferencia de coste hay entre bucles anidados y hash en el ejemplo del módulo?"
      ]
    },
    {
      order: 2,
      title: "Modelado y normalización (clases)",
      author: "Cursos abiertos de bases de datos",
      url: "",
      moduleId: "bd-m4",
      watch: "Sesiones de dependencias funcionales, cierre y formas normales. Haz el ejercicio de descomponer una relación con dos o tres dependencias y comprueba si tu descomposición es sin pérdida.",
      focus: [
        "Cómo se calcula el cierre de un conjunto de atributos.",
        "La diferencia entre 3FN y BCNF.",
        "Por qué BCNF puede no preservar dependencias."
      ],
      questions: [
        "¿Qué condición debe cumplir la intersección para que la descomposición sea sin pérdida?",
        "¿Qué anomalía elimina la 3FN que la 2FN no elimina?"
      ]
    }
  ]
};