/* ============================================================
   Lecciones por unidad · ARQUITECTURA DE COMPUTADORAS (básica)
   Una lección y un quiz por unidad oficial del plan PCIC.
   El temario sigue el enfoque de Savage y Vázquez (Diseño de
   Microprocesadores, FI-UNAM) y de Lynch (Microprogrammed State
   Machine Design): máquinas de estados con memoria, secuenciadores,
   cartas ASM y el diseño de un 6811 microprogramado.
   ============================================================ */
window.UNIT_LESSONS = window.UNIT_LESSONS || [];
window.UNIT_LESSONS.push({
  programSlug: "arquitectura-de-computadoras",
  lessons: [

    /* ---------------- Unidad 1 ---------------- */
    {
      id: "arq-u1",
      unitNum: 1,
      title: "Conceptos básicos de arquitectura de computadoras",
      level: "base",
      hours: 3,
      objectives: [
        "Describir la estructura básica de una computadora y su ciclo de instrucción.",
        "Distinguir computadoras secuenciales CISC, procesadores encauzados RISC y computadoras paralelas.",
        "Explicar qué hace el controlador y la diferencia entre control cableado y microprogramado."
      ],
      lesson: `
<h4>1.1 Estructura básica de una computadora</h4>
<p>La organización clásica, llamada <strong>de von Neumann</strong>, tiene tres bloques unidos por buses:</p>
<ul>
  <li><strong>Unidad central de proceso (CPU):</strong> la <strong>unidad aritmética y lógica</strong> (ALU), que opera sobre los datos; los <strong>registros</strong>, memoria interna muy rápida; y la <strong>unidad de control</strong>, que genera las señales que coordinan todo.</li>
  <li><strong>Memoria:</strong> guarda instrucciones y datos en el mismo espacio de direcciones (programa almacenado).</li>
  <li><strong>Entrada/salida:</strong> comunica con el exterior, mapeada en memoria o en un espacio propio.</li>
</ul>
<p>Los buses son tres: el de <strong>direcciones</strong> (de la CPU a la memoria; su ancho fija cuánta memoria se puede direccionar: 16 bits dan 64 KB), el de <strong>datos</strong> (bidireccional; su ancho define en gran parte si el procesador es «de 8 bits» o «de 32 bits») y el de <strong>control</strong> (lectura, escritura, reloj, interrupciones). En la <strong>arquitectura Harvard</strong>, instrucciones y datos tienen memorias y buses separados, lo que permite leer la siguiente instrucción mientras se accede a un dato.</p>
<p>La CPU repite el <strong>ciclo de instrucción</strong>: <strong>búsqueda</strong> (lee la instrucción apuntada por el contador de programa y lo incrementa), <strong>decodificación</strong> (interpreta el código de operación) y <strong>ejecución</strong> (lee operandos, opera y guarda el resultado). Entre una instrucción y otra se atienden las interrupciones pendientes.</p>

<h4>1.2 Tipos de computadoras</h4>
<table>
  <tr><th></th><th>Secuencial CISC</th><th>Encauzada RISC</th></tr>
  <tr><td>Instrucciones</td><td>Muchas, de longitud variable, algunas complejas</td><td>Pocas y simples, de longitud fija</td></tr>
  <tr><td>Acceso a memoria</td><td>Muchas instrucciones operan directamente en memoria</td><td>Solo cargar y almacenar (<em>load/store</em>)</td></tr>
  <tr><td>Modos de direccionamiento</td><td>Numerosos</td><td>Pocos</td></tr>
  <tr><td>Registros</td><td>Pocos</td><td>Muchos (32 o más)</td></tr>
  <tr><td>Control</td><td>Normalmente microprogramado</td><td>Normalmente cableado</td></tr>
  <tr><td>Ciclos por instrucción</td><td>Varios, distintos según la instrucción</td><td>Cerca de 1 gracias al encauzamiento</td></tr>
  <tr><td>Ejemplos</td><td>Motorola 6811, Intel x86, VAX</td><td>MIPS, PowerPC, ARM, PIC</td></tr>
</table>
<p>En una computadora <strong>secuencial</strong> (CISC) cada instrucción termina antes de que empiece la siguiente; su idea era acercar el repertorio a los lenguajes de alto nivel y ahorrar memoria de programa. Los <strong>procesadores encauzados</strong> (RISC) simplifican las instrucciones para que el hardware pueda solaparlas en un <em>pipeline</em> (unidad 6). Las <strong>computadoras paralelas</strong> usan varios elementos de proceso a la vez y se clasifican con la taxonomía de Flynn (unidad 7). Hoy la frontera se ha difuminado: los x86 modernos traducen sus instrucciones CISC a microoperaciones de tipo RISC que se encauzan internamente.</p>

<h4>1.3 El controlador de la computadora</h4>
<p>El <strong>controlador</strong> (unidad de control) es una <strong>máquina de estados</strong>: según el estado actual, la instrucción en curso y las banderas, activa las señales que mueven los datos (cargar un registro, seleccionar la operación de la ALU, leer memoria) y decide el siguiente estado. Se puede describir con una <strong>carta ASM</strong> (máquina de estados algorítmica), que es la notación de todo el curso. Hay dos maneras de construirlo:</p>
<ul>
  <li><strong>Control cableado:</strong> la máquina de estados se implementa con compuertas y flip-flops. Es rápido, pero difícil de modificar y de depurar cuando el repertorio crece.</li>
  <li><strong>Control microprogramado:</strong> la máquina de estados se guarda en una <strong>memoria de control</strong> (ROM): cada palabra, o <strong>microinstrucción</strong>, contiene las señales de control y la información para elegir la siguiente. Cambiar el comportamiento es cambiar el contenido de la memoria. Lo propuso Wilkes en 1951 y es el método de las unidades 2, 3 y 5.</li>
</ul>
<p>El recorrido del curso va justo en ese orden: construir máquinas de estados con memorias (unidad 2), añadir un secuenciador (unidad 3), reunir los componentes de un procesador (unidad 4) y diseñar con ellos un procesador comercial microprogramado (unidad 5).</p>
`,
      keyPoints: [
        "Von Neumann: CPU (ALU, registros, control) + memoria común de instrucciones y datos + E/S, unidas por buses.",
        "Buses de direcciones (fija la memoria direccionable), datos y control; Harvard separa instrucciones y datos.",
        "Ciclo de instrucción: búsqueda, decodificación, ejecución; las interrupciones se atienden entre instrucciones.",
        "CISC: muchas instrucciones complejas, longitud variable, control microprogramado (6811, x86).",
        "RISC: pocas instrucciones simples, load/store, muchos registros, control cableado, encauzamiento (MIPS, PIC).",
        "El controlador es una máquina de estados que se describe con cartas ASM.",
        "Control cableado (rápido, rígido) frente a microprogramado (memoria de control, fácil de modificar)."
      ],
      traps: [
        "Confundir el ancho del bus de direcciones (cuánta memoria) con el del bus de datos (cuántos bits por transferencia).",
        "Decir que RISC significa menos potencia: significa instrucciones más simples que se pueden encauzar.",
        "Pensar que microprogramado quiere decir programado por el usuario: la memoria de control es interna al procesador.",
        "Olvidar que en la arquitectura de von Neumann instrucciones y datos comparten memoria y bus."
      ],
      resources: [
        { type: "libro", title: "Diseño de Microprocesadores", author: "Jesús Savage y Gabriel Vázquez (FI-UNAM)", note: "Bibliografía básica oficial y texto guía del curso: estructura de la computadora, controlador y cartas ASM.", url: "" },
        { type: "libro", title: "Computer System Architecture", author: "M. Morris Mano", note: "Bibliografía básica oficial. Organización básica, ciclo de instrucción y control microprogramado.", url: "" },
        { type: "libro", title: "Computer Organization and Design", author: "John L. Hennessy y David A. Patterson", note: "Bibliografía básica oficial. Capítulo 1 y la comparación de repertorios CISC y RISC.", url: "" }
      ],
      quiz: [
        { q: "Un procesador tiene un bus de direcciones de 16 bits. ¿Cuánta memoria puede direccionar directamente?", options: ["16 KB", "64 KB", "1 MB", "4 GB"], answer: 1, explain: "16 bits dan 2¹⁶ = 65 536 direcciones distintas, es decir, 64 KB si cada dirección es un byte." },
        { q: "¿Qué distingue a la arquitectura Harvard de la de von Neumann?", options: ["Usa más registros", "Tiene memorias y buses separados para instrucciones y datos", "No tiene unidad de control", "Solo ejecuta instrucciones RISC"], answer: 1, explain: "Al separar los caminos, puede buscar la siguiente instrucción mientras accede a un dato; los PIC son un ejemplo." },
        { q: "¿Cuál es un rasgo típico de una arquitectura RISC?", options: ["Instrucciones de longitud variable", "Muchas instrucciones que operan directamente sobre memoria", "Acceso a memoria solo con instrucciones de carga y almacenamiento", "Control siempre microprogramado"], answer: 2, explain: "El modelo load/store deja las operaciones para los registros, lo que simplifica las instrucciones y facilita el encauzamiento." },
        { q: "¿Qué ventaja principal tiene el control microprogramado frente al cableado?", options: ["Siempre es más rápido", "El comportamiento se cambia modificando el contenido de la memoria de control", "No necesita reloj", "No usa máquinas de estados"], answer: 1, explain: "La máquina de estados vive en una ROM; añadir o corregir instrucciones es reescribir microinstrucciones, no rediseñar compuertas." },
        { q: "¿En qué orden se realiza el ciclo de instrucción?", options: ["Ejecución, búsqueda, decodificación", "Búsqueda, decodificación, ejecución", "Decodificación, búsqueda, ejecución", "Búsqueda, ejecución, decodificación"], answer: 1, explain: "Se lee la instrucción apuntada por el contador de programa, se interpreta su código de operación y se ejecuta." },
        { q: "El Motorola 6811 es un ejemplo de procesador…", options: ["RISC encauzado", "CISC de 8 bits", "Paralelo MIMD", "Vectorial SIMD"], answer: 1, explain: "Tiene un repertorio amplio, instrucciones de longitud variable y varios modos de direccionamiento: es el CISC que se diseña en la unidad 5." }
      ]
    },

    /* ---------------- Unidad 2 ---------------- */
    {
      id: "arq-u2",
      unitNum: 2,
      title: "Máquinas de estados construidas con memorias",
      level: "intermedio",
      hours: 4,
      objectives: [
        "Implementar una máquina de estados con una memoria y un registro de estado.",
        "Comparar el direccionamiento por trayectoria, entrada-estado e implícito por tamaño de memoria y flexibilidad.",
        "Calcular el tamaño de la memoria necesaria para una máquina dada."
      ],
      lesson: `
<h4>La idea: una tabla de estados en una memoria</h4>
<p>Una máquina de estados síncrona tiene un <strong>registro de estado</strong> (flip-flops) y una lógica combinacional que, a partir del estado actual y de las entradas, calcula el estado siguiente y las salidas. Esa lógica es una función, y una función se puede guardar en una <strong>memoria</strong> (ROM, EPROM, o una memoria programable): la <strong>dirección</strong> se forma con el estado y las entradas, y la <strong>palabra</strong> leída contiene el estado siguiente y las salidas. En cada flanco de reloj, el registro carga el estado siguiente.</p>
<p>La ventaja es que cambiar la máquina es reprogramar la memoria, sin rediseñar compuertas: es el germen del control microprogramado. El problema es el <strong>tamaño</strong>: cada bit que se añade a la dirección duplica la memoria. Las tres formas de direccionamiento del temario son tres maneras de controlar ese crecimiento.</p>

<h4>2.1 Direccionamiento por trayectoria</h4>
<p>La dirección se forma con <strong>todos los bits del estado y todas las entradas</strong>. Cada palabra dice a qué estado ir y qué salidas activar para esa combinación concreta, de modo que cada «trayectoria» de la carta ASM tiene su propia palabra.</p>
<pre><code>direccion = [ estado (n bits) | entradas (m bits) ]
palabra   = [ estado siguiente (n bits) | salidas (k bits) ]
tamano    = 2^(n+m) palabras de (n + k) bits</code></pre>
<p>Es el esquema más general (permite salidas que dependen de las entradas, tipo Mealy) y el más directo de programar, pero crece exponencialmente con las entradas. Con 4 estados (n = 2), 3 entradas (m = 3) y 2 salidas: 2<sup>5</sup> = 32 palabras de 4 bits. Con 8 entradas ya serían 1 024 palabras, la mayoría repetidas, porque en cada estado normalmente solo importan una o dos entradas.</p>

<h4>2.2 Direccionamiento entrada-estado</h4>
<p>Aprovecha justo esa observación: en una carta ASM bien diseñada, <strong>cada estado pregunta por una sola entrada</strong> (o por muy pocas). Un <strong>multiplexor</strong> elige cuál, y su línea de selección sale de la propia palabra de memoria. La dirección ya no lleva todas las entradas, sino el estado y el bit seleccionado:</p>
<pre><code>direccion = [ estado (n bits) | entrada seleccionada (1 bit) ]
palabra   = [ estado siguiente | salidas | seleccion del multiplexor ]
tamano    = 2^(n+1) palabras</code></pre>
<p>En el ejemplo anterior bastan 2<sup>3</sup> = 8 palabras de 2 + 2 + 2 = 6 bits (la selección necesita 2 bits para elegir entre 3 entradas). La memoria ya no depende del número total de entradas, solo de cuántas se consultan a la vez. El precio es un multiplexor y la restricción de diseñar la carta ASM con una decisión por estado: una decisión múltiple se descompone en varios estados.</p>

<h4>2.3 Direccionamiento implícito</h4>
<p>Muchas secuencias de control son casi lineales: del estado 5 se va al 6, del 6 al 7, y solo de vez en cuando hay un salto condicional. El direccionamiento implícito sustituye el registro de estado por un <strong>contador</strong>: el estado siguiente es, <strong>implícitamente, el actual más uno</strong>, y la palabra solo indica cuándo romper esa secuencia.</p>
<pre><code>palabra = [ salidas | seleccion de la entrada a probar | direccion de salto ]
si la entrada seleccionada es verdadera: contador &lt;- direccion de salto
si no:                                   contador &lt;- contador + 1
tamano  = 2^n palabras (el estado es la unica fuente de direccion)</code></pre>
<p>La memoria es la más pequeña de los tres esquemas, porque la dirección es solo el estado, y no hay que guardar el estado siguiente en las secuencias lineales. A cambio, la carta ASM debe ordenarse para que los estados consecutivos ocupen direcciones consecutivas, y las salidas solo pueden depender del estado (tipo Moore), salvo que se añada lógica. Un contador con carga, un multiplexor de condiciones y una lógica que elija entre «incrementar» y «saltar» es exactamente un <strong>secuenciador</strong>, el tema de la unidad 3.</p>

<h4>Comparación</h4>
<table>
  <tr><th>Esquema</th><th>Dirección</th><th>Tamaño de memoria</th><th>Hardware extra</th><th>Restricción</th></tr>
  <tr><td>Por trayectoria</td><td>Estado + todas las entradas</td><td>2<sup>n+m</sup></td><td>Ninguno</td><td>Ninguna; crece rápido</td></tr>
  <tr><td>Entrada-estado</td><td>Estado + entrada elegida</td><td>2<sup>n+1</sup></td><td>Multiplexor</td><td>Una decisión por estado</td></tr>
  <tr><td>Implícito</td><td>Solo estado (contador)</td><td>2<sup>n</sup></td><td>Contador con carga y multiplexor</td><td>Estados ordenados; salidas de tipo Moore</td></tr>
</table>
`,
      keyPoints: [
        "Máquina de estados con memoria: dirección = estado (+ entradas); palabra = estado siguiente + salidas; un registro guarda el estado.",
        "Cada bit de dirección duplica la memoria: el diseño consiste en reducir los bits de dirección.",
        "Por trayectoria: estado + todas las entradas, 2^(n+m) palabras; general pero crece exponencialmente.",
        "Entrada-estado: un multiplexor elige una entrada por estado; 2^(n+1) palabras; la carta ASM debe tener una decisión por estado.",
        "Implícito: un contador da el siguiente estado (+1) salvo salto condicional; 2^n palabras; base del secuenciador.",
        "Reprogramar la memoria cambia la máquina sin rediseñar compuertas: germen del control microprogramado."
      ],
      traps: [
        "Calcular el tamaño de la memoria con n + m bits en el esquema entrada-estado: allí solo entra un bit de entrada.",
        "Olvidar los bits de selección del multiplexor al calcular el ancho de palabra.",
        "Aplicar direccionamiento implícito a una carta ASM sin ordenar los estados en direcciones consecutivas.",
        "Suponer que el esquema implícito admite salidas tipo Mealy sin lógica adicional."
      ],
      resources: [
        { type: "libro", title: "Microprogrammed State Machine Design", author: "Michael A. Lynch", note: "Bibliografía básica oficial. Desarrolla los esquemas de direccionamiento de máquinas de estados con memoria.", url: "" },
        { type: "libro", title: "Diseño de Microprocesadores", author: "Jesús Savage y Gabriel Vázquez (FI-UNAM)", note: "Bibliografía básica oficial y texto guía. Los capítulos de máquinas de estados con memoria siguen la notación del curso.", url: "" },
        { type: "libro", title: "Computer Engineering Hardware Design", author: "M. Morris Mano", note: "Bibliografía básica oficial. Diseño de lógica de control con ROM y cartas ASM.", url: "" }
      ],
      quiz: [
        { q: "Una máquina tiene 8 estados y 4 entradas y usa direccionamiento por trayectoria. ¿Cuántas palabras necesita la memoria?", options: ["32", "64", "128", "12"], answer: 2, explain: "8 estados son 3 bits; con las 4 entradas la dirección tiene 7 bits: 2⁷ = 128 palabras." },
        { q: "La misma máquina (8 estados, 4 entradas) con direccionamiento entrada-estado, ¿cuántas palabras necesita?", options: ["8", "16", "32", "128"], answer: 1, explain: "La dirección es el estado (3 bits) más la entrada seleccionada (1 bit): 2⁴ = 16 palabras." },
        { q: "En el direccionamiento entrada-estado, ¿de dónde salen las líneas de selección del multiplexor?", options: ["De las entradas externas", "De la propia palabra leída de la memoria", "De un contador independiente", "Del reloj"], answer: 1, explain: "Cada palabra indica qué entrada debe consultarse en ese estado, de modo que el estado decide qué pregunta hace." },
        { q: "¿Qué caracteriza al direccionamiento implícito?", options: ["La dirección incluye todas las entradas", "El estado siguiente es el actual más uno, salvo un salto condicional indicado en la palabra", "No necesita reloj", "Cada estado tiene dos palabras"], answer: 1, explain: "Un contador sustituye al registro de estado; la palabra solo dice qué entrada probar y a dónde saltar si es verdadera." },
        { q: "¿Qué restricción impone el direccionamiento entrada-estado a la carta ASM?", options: ["Que no tenga salidas", "Que cada estado pregunte por una sola entrada", "Que tenga como máximo 4 estados", "Que todos los estados sean consecutivos"], answer: 1, explain: "El multiplexor solo deja pasar una entrada por estado; las decisiones múltiples se reparten en varios estados." },
        { q: "¿Qué esquema necesita la memoria más pequeña para una misma máquina?", options: ["Por trayectoria", "Entrada-estado", "Implícito", "Los tres necesitan la misma"], answer: 2, explain: "La dirección es solo el estado (2ⁿ palabras); por trayectoria es 2ⁿ⁺ᵐ y entrada-estado, 2ⁿ⁺¹." }
      ]
    },

    /* ---------------- Unidad 3 ---------------- */
    {
      id: "arq-u3",
      unitNum: 3,
      title: "Máquinas de estados construidas con secuenciadores",
      level: "intermedio",
      hours: 4,
      objectives: [
        "Describir los bloques de un secuenciador y las instrucciones que ejecuta.",
        "Construir un controlador microprogramado con secuenciador, memoria de control y registro de microinstrucción.",
        "Traducir una carta ASM a un microprograma para un secuenciador."
      ],
      lesson: `
<h4>3.1 El secuenciador básico</h4>
<p>Un <strong>secuenciador</strong> es el circuito que calcula la dirección de la siguiente microinstrucción. Generaliza el contador del direccionamiento implícito (unidad 2) con más formas de elegir la dirección. Sus bloques son:</p>
<ul>
  <li><strong>Registro de microdirección</strong> (o contador de microprograma, μPC): la dirección actual.</li>
  <li><strong>Incrementador:</strong> calcula μPC + 1, la continuación secuencial.</li>
  <li><strong>Multiplexor de direcciones:</strong> elige la dirección siguiente entre μPC + 1, una dirección de salto que viene de la microinstrucción, una dirección que viene de fuera (por ejemplo, del código de operación) o el tope de una pila.</li>
  <li><strong>Pila de microdirecciones:</strong> permite llamar a microsubrutinas y regresar.</li>
  <li><strong>Multiplexor de condiciones y lógica de control:</strong> según la instrucción del secuenciador y la condición seleccionada (una bandera, una entrada), decide qué entrada del multiplexor de direcciones se usa.</li>
</ul>
<p>Con esos bloques el secuenciador ejecuta un pequeño repertorio de <strong>instrucciones de secuencia</strong>: continuar, saltar incondicionalmente, saltar si se cumple una condición, llamar a una microsubrutina (condicional o no), regresar, y saltar a la dirección externa (el «mapeo» del código de operación). Los secuenciadores comerciales de la época de los procesadores <em>bit-slice</em>, como el Am2910, ofrecían 16 instrucciones de este tipo, incluidas las de repetir con un contador interno.</p>

<h4>3.2 Secuenciadores y memorias</h4>
<p>Un controlador microprogramado completo une tres piezas:</p>
<pre><code>          +--------------+     microdireccion     +----------------------+
cond. --&gt; | secuenciador | ---------------------&gt; | memoria de control   |
codop --&gt; |              |                        | (microprograma, ROM) |
          +--------------+                        +----------------------+
                 ^                                           |
                 |   instruccion de secuencia,               v
                 |   seleccion de condicion,     +---------------------------+
                 +------ direccion de salto ---- | registro de microinstruc. |
                                                 +---------------------------+
                                                     |  senales de control
                                                     v  hacia la ruta de datos</code></pre>
<p>Cada <strong>microinstrucción</strong> tiene dos partes: un <strong>campo de control</strong> con las señales para la ruta de datos (cargar registros, operación de la ALU, leer o escribir memoria) y un <strong>campo de secuencia</strong> con la instrucción para el secuenciador, la condición a probar y la dirección de salto.</p>
<p>El <strong>registro de microinstrucción</strong> (registro de encauzamiento) guarda la microinstrucción leída. Así, mientras la ruta de datos ejecuta la microinstrucción actual, el secuenciador y la memoria ya están buscando la siguiente: es un pequeño <em>pipeline</em> que acorta el periodo de reloj. Su efecto colateral es que una condición calculada en un ciclo solo se puede usar para decidir un salto en el ciclo siguiente.</p>
<p>Formato de la microinstrucción: en el <strong>horizontal</strong>, cada señal de control tiene su propio bit (palabras anchas, máximo paralelismo, sin decodificar); en el <strong>vertical</strong>, las señales se codifican en campos que hay que decodificar (palabras estrechas, menos paralelismo).</p>

<h4>3.3 Implantación de cartas ASM con secuenciadores</h4>
<p>Una <strong>carta ASM</strong> tiene tres elementos: la <strong>caja de estado</strong> (rectángulo, con las salidas que se activan en ese estado, tipo Moore), la <strong>caja de decisión</strong> (rombo, con una condición y dos salidas, verdadera y falsa) y la <strong>caja de salida condicional</strong> (óvalo, con salidas que dependen de una condición, tipo Mealy). La traducción a microprograma es casi mecánica:</p>
<ol>
  <li>Se asigna una <strong>microdirección</strong> a cada caja de estado, ordenándolas para que los estados que se suceden sin decisión queden consecutivos (así basta «continuar»).</li>
  <li>Las <strong>salidas</strong> de cada estado se convierten en los bits del campo de control de su microinstrucción.</li>
  <li>Cada <strong>decisión</strong> se convierte en un salto condicional: la condición va en el campo de selección y el destino de la rama verdadera, en el campo de dirección; la rama falsa es la dirección siguiente.</li>
  <li>Las secuencias repetidas se convierten en <strong>microsubrutinas</strong> con llamada y regreso.</li>
  <li>El estado que interpreta el código de operación usa el salto a la <strong>dirección externa</strong>: es la decodificación de instrucciones de un procesador (unidad 5).</li>
</ol>
<p>Ejemplo: un estado que activa «cargar A» y luego pregunta por la bandera Z se escribe como una microinstrucción con el bit de «cargar A» encendido, la condición Z seleccionada, la instrucción «saltar si verdadero» y la dirección del estado al que lleva la rama verdadera.</p>
`,
      keyPoints: [
        "Secuenciador = μPC + incrementador + multiplexor de direcciones + pila + selección de condición.",
        "Instrucciones de secuencia: continuar, saltar, saltar condicional, llamar/regresar de microsubrutina, saltar a dirección externa (mapeo del codop).",
        "Controlador microprogramado = secuenciador + memoria de control + registro de microinstrucción.",
        "Microinstrucción = campo de control (señales a la ruta de datos) + campo de secuencia (instrucción, condición, dirección).",
        "El registro de microinstrucción encauza búsqueda y ejecución; una condición se usa en el ciclo siguiente.",
        "Horizontal: un bit por señal, palabras anchas; vertical: campos codificados, palabras estrechas.",
        "ASM a microprograma: estado → microdirección, salidas → bits de control, decisión → salto condicional."
      ],
      traps: [
        "Confundir la instrucción de máquina con la microinstrucción: una instrucción del programa se ejecuta con varias microinstrucciones.",
        "Olvidar el retardo que introduce el registro de microinstrucción al usar condiciones recién calculadas.",
        "No ordenar los estados de la carta ASM y llenar el microprograma de saltos incondicionales innecesarios.",
        "Confundir la caja de salida condicional (óvalo, Mealy) con la caja de estado (rectángulo, Moore)."
      ],
      resources: [
        { type: "libro", title: "Bit-slice Microprocessor Design", author: "John Mick y James Brick", note: "Bibliografía básica oficial. Secuenciadores de la familia Am2900 y diseño de controladores microprogramados.", url: "" },
        { type: "libro", title: "Microprogrammed State Machine Design", author: "Michael A. Lynch", note: "Bibliografía básica oficial. De la máquina de estados con memoria al secuenciador.", url: "" },
        { type: "libro", title: "Diseño de Microprocesadores", author: "Jesús Savage y Gabriel Vázquez (FI-UNAM)", note: "Bibliografía básica oficial y texto guía. Cartas ASM e implantación con secuenciadores.", url: "" }
      ],
      quiz: [
        { q: "¿Qué hace la instrucción «saltar a dirección externa» de un secuenciador en un procesador microprogramado?", options: ["Regresa de una microsubrutina", "Salta a la microrrutina que corresponde al código de operación de la instrucción", "Detiene el reloj", "Incrementa el contador de programa"], answer: 1, explain: "El código de operación (a través de una memoria de mapeo) da la dirección inicial de la microrrutina de cada instrucción: es la decodificación." },
        { q: "¿Para qué sirve el registro de microinstrucción?", options: ["Para guardar el contador de programa del usuario", "Para encauzar: mientras se ejecuta una microinstrucción ya se busca la siguiente", "Para almacenar las banderas", "Para multiplicar"], answer: 1, explain: "Separa la búsqueda de la microinstrucción de su ejecución y acorta el periodo de reloj, a costa de un ciclo de retardo en las condiciones." },
        { q: "¿Qué contiene el campo de secuencia de una microinstrucción?", options: ["Los datos que se suman", "La instrucción para el secuenciador, la condición que se prueba y la dirección de salto", "Las señales de la ALU", "El código de operación del programa"], answer: 1, explain: "El campo de control lleva las señales de la ruta de datos; el de secuencia dice cómo elegir la siguiente microinstrucción." },
        { q: "Al implantar una carta ASM con un secuenciador, ¿en qué se convierte una caja de decisión?", options: ["En una microsubrutina", "En un salto condicional sobre la condición de la caja", "En un bit del campo de control", "En una nueva memoria"], answer: 1, explain: "La condición se selecciona en el multiplexor de condiciones y la rama verdadera es la dirección de salto; la falsa, la siguiente." },
        { q: "¿Qué distingue una microinstrucción horizontal de una vertical?", options: ["La horizontal tiene un bit por señal de control; la vertical codifica las señales en campos", "La vertical es más ancha", "La horizontal no tiene campo de secuencia", "No hay diferencia"], answer: 0, explain: "La horizontal es ancha y permite activar muchas señales a la vez sin decodificar; la vertical ahorra bits pero necesita decodificadores." },
        { q: "En una carta ASM, ¿qué representa el óvalo (caja de salida condicional)?", options: ["Un estado", "Salidas que se activan solo si se cumple una condición previa, tipo Mealy", "El fin del algoritmo", "Una espera de reloj"], answer: 1, explain: "Las salidas del rectángulo dependen solo del estado (Moore); las del óvalo dependen además de la condición de la decisión anterior." }
      ]
    },

    /* ---------------- Unidad 4 ---------------- */
    {
      id: "arq-u4",
      unitNum: 4,
      title: "Componentes básicos de un procesador",
      level: "intermedio",
      hours: 4,
      objectives: [
        "Describir la función de cada componente de un procesador y cómo se conectan en la ruta de datos.",
        "Explicar cómo se calculan y usan las banderas de estado.",
        "Detallar el mecanismo de atención de interrupciones."
      ],
      lesson: `
<h4>4.1 Unidad de control de la computadora</h4>
<p>Es la máquina de estados de las unidades 2 y 3: un secuenciador, una memoria de control y un registro de microinstrucción, más una <strong>memoria de mapeo</strong> que convierte el código de operación en la dirección de su microrrutina. Toma como entradas el registro de instrucción, las banderas y las peticiones de interrupción, y produce todas las señales que gobiernan los demás componentes. Todo lo demás de esta unidad es la <strong>ruta de datos</strong> que ella controla.</p>

<h4>4.2 Unidad de procesos aritméticos (ALU)</h4>
<p>La <strong>ALU</strong> realiza las operaciones aritméticas (suma, resta, incremento, decremento, complemento a dos) y lógicas (AND, OR, OR exclusivo, complemento), además de corrimientos y rotaciones (a veces en una unidad aparte). Unas líneas de selección, que vienen de la unidad de control, eligen la operación. El núcleo es un <strong>sumador</strong>: la resta A − B se hace como A + complemento(B) + 1. La rapidez del sumador depende de cómo se propaga el acarreo: en cascada (simple y lento, proporcional al número de bits) o con <strong>acarreo anticipado</strong> (más compuertas, tiempo casi logarítmico). Multiplicación y división se hacen con sumas y corrimientos sucesivos, por microprograma o con hardware dedicado.</p>

<h4>4.3 Registros internos</h4>
<ul>
  <li><strong>Registros visibles al programador:</strong> acumuladores (operandos y resultados de la ALU), registros índice (para calcular direcciones), apuntador de pila.</li>
  <li><strong>Registros internos no visibles:</strong> el <strong>registro de instrucción</strong> (IR, guarda el código de operación en curso), el <strong>registro de direcciones de memoria</strong> (MAR, conectado al bus de direcciones), el <strong>registro de datos de memoria</strong> (MDR, conectado al bus de datos) y registros temporales para resultados intermedios de las microrrutinas.</li>
</ul>
<p>Los registros se conectan por <strong>buses internos</strong> con multiplexores o compuertas de tres estados; las señales de control de cada microinstrucción deciden qué registro pone su valor en el bus y cuál lo carga. Una operación típica en notación de transferencia de registros: <code>MAR &lt;- PC</code>, después <code>MDR &lt;- M[MAR]</code>, después <code>IR &lt;- MDR</code>.</p>

<h4>4.4 Unidad de control de programa</h4>
<p>Gestiona el flujo del programa del usuario a través del <strong>contador de programa</strong> (PC), que apunta a la siguiente instrucción:</p>
<ul>
  <li><strong>Secuencial:</strong> PC ← PC + longitud de la instrucción.</li>
  <li><strong>Salto absoluto:</strong> PC ← dirección indicada en la instrucción.</li>
  <li><strong>Salto relativo:</strong> PC ← PC + desplazamiento con signo (el que usan las ramificaciones condicionales).</li>
  <li><strong>Llamada a subrutina:</strong> se guarda la dirección de regreso en la <strong>pila</strong> (en memoria, apuntada por SP) y se salta; el regreso la recupera.</li>
</ul>

<h4>4.5 Registro de estados o banderas</h4>
<p>El <strong>registro de estado</strong> (o de código de condición) guarda información sobre el resultado de la última operación, que las instrucciones de ramificación consultan después:</p>
<table>
  <tr><th>Bandera</th><th>Se activa cuando…</th></tr>
  <tr><td>Z (cero)</td><td>El resultado es cero</td></tr>
  <tr><td>N (negativo)</td><td>El bit más significativo del resultado es 1</td></tr>
  <tr><td>C (acarreo)</td><td>Hay acarreo (o préstamo en la resta) fuera del bit más significativo: desbordamiento sin signo</td></tr>
  <tr><td>V (sobreflujo)</td><td>El resultado en complemento a dos no cabe: dos positivos dan negativo o dos negativos dan positivo</td></tr>
  <tr><td>H (medio acarreo)</td><td>Acarreo del bit 3 al 4, para el ajuste decimal (BCD)</td></tr>
  <tr><td>I (máscara)</td><td>Las interrupciones enmascarables están inhibidas</td></tr>
</table>
<p>Ejemplo en 8 bits: 0x7F + 0x01 = 0x80 activa N y V (127 + 1 no cabe en complemento a dos) pero no C. Y 0xFF + 0x01 = 0x00 activa Z y C pero no V (−1 + 1 = 0 es correcto con signo).</p>

<h4>4.6 Unidad de control de interrupciones</h4>
<p>Una <strong>interrupción</strong> es una petición de un dispositivo para que el procesador suspenda el programa y ejecute una rutina de servicio. La secuencia, que la unidad de control ejecuta como una microrrutina más:</p>
<ol>
  <li>Al terminar la instrucción en curso, se comprueba si hay peticiones y si no están enmascaradas (bandera I). Las <strong>no enmascarables</strong> se atienden siempre.</li>
  <li>Se <strong>guarda el contexto</strong> (PC, banderas y, según el procesador, los demás registros) en la pila.</li>
  <li>Se activa la máscara, para no ser interrumpido de inmediato por la misma fuente.</li>
  <li>Se carga en PC la dirección de la rutina de servicio, leída de un <strong>vector de interrupción</strong> (una posición fija de memoria por fuente).</li>
  <li>La rutina termina con una instrucción de <strong>regreso de interrupción</strong>, que restaura el contexto desde la pila.</li>
</ol>
<p>Cuando hay varias fuentes, la unidad resuelve la <strong>prioridad</strong> con una cadena de prioridad o un codificador. Las interrupciones permiten atender la E/S sin consultar continuamente a los dispositivos (sondeo).</p>
`,
      keyPoints: [
        "Unidad de control = secuenciador + memoria de control + memoria de mapeo del codop; gobierna la ruta de datos.",
        "ALU: operaciones aritméticas, lógicas y corrimientos; resta como suma del complemento a dos; acarreo en cascada o anticipado.",
        "Registros visibles (acumuladores, índices, SP) e internos (IR, MAR, MDR, temporales) unidos por buses internos.",
        "Control de programa: PC secuencial, salto absoluto, salto relativo, llamada y regreso con pila.",
        "Banderas: Z cero, N negativo, C acarreo (sin signo), V sobreflujo (con signo), H medio acarreo, I máscara.",
        "Interrupción: terminar instrucción, guardar contexto en pila, enmascarar, cargar PC del vector, regresar con RTI."
      ],
      traps: [
        "Confundir C (desbordamiento sin signo) con V (desbordamiento con signo en complemento a dos).",
        "Decir que la interrupción se atiende a mitad de instrucción: se atiende al terminarla.",
        "Olvidar que MAR y MDR son registros internos no accesibles para el programador.",
        "Pensar que la máscara I bloquea también las interrupciones no enmascarables."
      ],
      resources: [
        { type: "libro", title: "Diseño de Microprocesadores", author: "Jesús Savage y Gabriel Vázquez (FI-UNAM)", note: "Bibliografía básica oficial y texto guía. Diseño de cada componente del procesador con la notación del curso.", url: "" },
        { type: "libro", title: "Computer System Architecture", author: "M. Morris Mano", note: "Bibliografía básica oficial. Transferencia entre registros, ALU, banderas e interrupciones.", url: "" },
        { type: "libro", title: "Computer Organization and Design", author: "John L. Hennessy y David A. Patterson", note: "Bibliografía básica oficial. Construcción de la ALU y de la ruta de datos.", url: "" }
      ],
      quiz: [
        { q: "En 8 bits se suma 0x7F + 0x01 = 0x80. ¿Qué banderas se activan?", options: ["Z y C", "N y V", "C y V", "Solo Z"], answer: 1, explain: "El resultado tiene el bit 7 en 1 (N) y 127 + 1 no cabe en complemento a dos de 8 bits (V). No hay acarreo fuera del bit 7, así que C queda en 0." },
        { q: "¿Qué indica la bandera C (acarreo) tras una suma?", options: ["Que el resultado es negativo", "Que hubo desbordamiento interpretando los operandos sin signo", "Que hubo desbordamiento en complemento a dos", "Que las interrupciones están inhibidas"], answer: 1, explain: "C es el acarreo que sale del bit más significativo; para números con signo la bandera relevante es V." },
        { q: "¿Qué registro está conectado directamente al bus de direcciones para acceder a memoria?", options: ["El registro de instrucción (IR)", "El registro de direcciones de memoria (MAR)", "El acumulador", "El registro de estado"], answer: 1, explain: "MAR guarda la dirección que se presenta a la memoria; MDR guarda el dato que se lee o escribe." },
        { q: "¿Cuándo atiende normalmente el procesador una interrupción enmascarable que no está inhibida?", options: ["En cuanto llega, a mitad de la instrucción", "Al terminar la instrucción en curso", "Solo al reiniciar", "Cuando la pila está vacía"], answer: 1, explain: "La unidad de control comprueba las peticiones entre instrucciones, para guardar un contexto coherente." },
        { q: "¿Cómo se realiza la resta A − B en una ALU basada en un sumador?", options: ["A + B − 1", "A + complemento a uno de B + 1, es decir, A más el complemento a dos de B", "Con un circuito restador independiente obligatoriamente", "Desplazando A a la derecha"], answer: 1, explain: "El complemento a dos de B es su complemento bit a bit más uno; sumarlo equivale a restar B, y basta un sumador." },
        { q: "En una llamada a subrutina, ¿dónde se guarda la dirección de regreso?", options: ["En el registro de instrucción", "En la pila apuntada por SP", "En el registro de banderas", "En la memoria de control"], answer: 1, explain: "La pila permite anidar llamadas: cada regreso recupera la dirección más reciente." }
      ]
    },

    /* ---------------- Unidad 5 ---------------- */
    {
      id: "arq-u5",
      unitNum: 5,
      title: "Diseño de un procesador CISC de 8 bits: el 6811",
      level: "avanzado",
      hours: 5,
      objectives: [
        "Describir el modelo de programación del 6811: registros, banderas y espacio de direcciones.",
        "Clasificar sus instrucciones y modos de direccionamiento.",
        "Escribir la microrrutina de una instrucción con control microprogramado."
      ],
      lesson: `
<h4>5.1 Arquitectura del microprocesador 6811</h4>
<p>El <strong>MC68HC11</strong> («6811») de Motorola es un microcontrolador CISC de 8 bits con un espacio de direcciones de 16 bits (64 KB), en el que la memoria, los periféricos y la E/S comparten mapa (E/S mapeada en memoria). En el curso se diseña una copia de su procesador con los componentes de la unidad 4 y control microprogramado. Su <strong>modelo de programación</strong>:</p>
<table>
  <tr><th>Registro</th><th>Bits</th><th>Uso</th></tr>
  <tr><td>A y B</td><td>8 cada uno</td><td>Acumuladores; juntos forman D</td></tr>
  <tr><td>D (A:B)</td><td>16</td><td>Acumulador doble para operaciones de 16 bits</td></tr>
  <tr><td>IX, IY</td><td>16</td><td>Registros índice</td></tr>
  <tr><td>SP</td><td>16</td><td>Apuntador de pila</td></tr>
  <tr><td>PC</td><td>16</td><td>Contador de programa</td></tr>
  <tr><td>CCR</td><td>8</td><td>Banderas S X H I N Z V C</td></tr>
</table>
<p>En el CCR, S inhibe la instrucción de bajo consumo STOP, X es la máscara de la interrupción XIRQ, H el medio acarreo, I la máscara de interrupciones, y N, Z, V, C las banderas de resultado de la unidad 4. Al atender una interrupción, el 6811 guarda en la pila <strong>todos</strong> los registros (PC, IY, IX, A, B y CCR, 9 bytes), y la instrucción RTI los restaura.</p>

<h4>Modos de direccionamiento</h4>
<ul>
  <li><strong>Inmediato:</strong> el operando va en la instrucción. <code>LDAA #$20</code></li>
  <li><strong>Directo:</strong> dirección de 8 bits, solo para las primeras 256 posiciones; ahorra un byte y un ciclo. <code>LDAA $40</code></li>
  <li><strong>Extendido:</strong> dirección completa de 16 bits. <code>LDAA $1234</code></li>
  <li><strong>Indexado:</strong> IX o IY más un desplazamiento sin signo de 8 bits. <code>LDAA 5,X</code></li>
  <li><strong>Inherente:</strong> los operandos están implícitos en la instrucción. <code>INCA</code>, <code>MUL</code></li>
  <li><strong>Relativo:</strong> para las ramificaciones: PC + desplazamiento con signo de 8 bits (de −128 a +127). <code>BEQ etiqueta</code></li>
</ul>

<h4>5.2 Tipos de instrucciones</h4>
<table>
  <tr><th>Tipo</th><th>Ejemplos</th></tr>
  <tr><td>Transferencia de datos</td><td>LDAA, STAA, LDD, STD, LDX, TAB, TBA, XGDX</td></tr>
  <tr><td>Aritméticas</td><td>ADDA, ADCA, SUBA, SBCA, INCA, DECA, NEGA, DAA, MUL (A×B → D), IDIV (D/X → cociente en X, residuo en D)</td></tr>
  <tr><td>Lógicas</td><td>ANDA, ORAA, EORA, COMA</td></tr>
  <tr><td>Corrimientos y rotaciones</td><td>ASLA, ASRA, LSRA, ROLA, RORA</td></tr>
  <tr><td>Manipulación de bits</td><td>BSET, BCLR, BRSET, BRCLR</td></tr>
  <tr><td>Comparación y prueba</td><td>CMPA, CPX, TSTA, BITA</td></tr>
  <tr><td>Ramificaciones</td><td>BRA, BEQ, BNE, BCS, BCC, BMI, BGT, BLT…</td></tr>
  <tr><td>Saltos y subrutinas</td><td>JMP, JSR, BSR, RTS</td></tr>
  <tr><td>Pila</td><td>PSHA, PULA, PSHX, PULX</td></tr>
  <tr><td>Interrupciones y control</td><td>SWI, RTI, WAI, SEI, CLI, SEC, CLC, NOP</td></tr>
</table>
<p>Es un repertorio CISC típico: instrucciones de 1 a 4 bytes (las que usan IY llevan un byte de prefijo), con duraciones distintas según el modo de direccionamiento, y algunas complejas como IDIV, que tarda decenas de ciclos.</p>

<h4>5.3 Microprogramación</h4>
<p>En un procesador microprogramado, cada instrucción de máquina se ejecuta con una <strong>microrrutina</strong> guardada en la memoria de control. Todas comparten la <strong>microrrutina de búsqueda</strong>:</p>
<pre><code>busqueda:  MAR &lt;- PC
           MDR &lt;- M[MAR] ;  PC &lt;- PC + 1
           IR  &lt;- MDR
           saltar a MAPEO(IR)      ; la memoria de mapeo da la microrrutina del codop</code></pre>
<p>Ejemplo: <strong>LDAA inmediato</strong> (carga A con el byte que sigue al código de operación):</p>
<pre><code>ldaa_inm:  MAR &lt;- PC
           MDR &lt;- M[MAR] ;  PC &lt;- PC + 1
           A   &lt;- MDR ;  actualizar N y Z ;  V &lt;- 0
           saltar a busqueda</code></pre>
<p>La versión <strong>extendida</strong> de la misma instrucción añade la lectura de los dos bytes de dirección antes de leer el operando, por eso tarda más ciclos: en un CISC la duración depende del modo de direccionamiento. Para no repetir microcódigo, el cálculo de la dirección efectiva de cada modo se escribe una vez como <strong>microsubrutina</strong> que comparten todas las instrucciones con ese modo, y la memoria de mapeo apunta a la combinación adecuada. Antes de volver a búsqueda se comprueban las interrupciones pendientes y, si las hay, se salta a la microrrutina que guarda el contexto y carga el vector.</p>
<p>El proceso de diseño completo es: definir el modelo de programación, diseñar la ruta de datos (registros, ALU, buses), listar las señales de control, fijar el formato de la microinstrucción, escribir la carta ASM de búsqueda e interrupciones y de cada instrucción, y traducirla a microcódigo para el secuenciador (unidad 3).</p>
`,
      keyPoints: [
        "6811: CISC de 8 bits, 64 KB de espacio de direcciones, E/S mapeada en memoria.",
        "Registros: A y B (8 bits, juntos D de 16), IX, IY, SP, PC (16) y CCR (S X H I N Z V C).",
        "Modos: inmediato, directo (8 bits, primeras 256 posiciones), extendido (16 bits), indexado, inherente y relativo (−128 a +127).",
        "MUL: A×B → D. IDIV: D/X → cociente en X y residuo en D.",
        "Al interrumpir guarda todos los registros en la pila (9 bytes); RTI los restaura.",
        "Cada instrucción = microrrutina; búsqueda común: MAR ← PC, MDR ← M[MAR], PC ← PC + 1, IR ← MDR, salto a MAPEO(IR).",
        "El cálculo de la dirección efectiva por modo se comparte como microsubrutina."
      ],
      traps: [
        "Decir que el 6811 es de 16 bits por tener registros y direcciones de 16: su bus de datos y su ALU básica son de 8.",
        "Confundir el modo directo (dirección de 8 bits) con el inmediato (el operando en la instrucción).",
        "Olvidar que LDAA actualiza N y Z y pone V en cero.",
        "Pensar que todas las instrucciones duran lo mismo: en un CISC depende del modo de direccionamiento."
      ],
      resources: [
        { type: "libro", title: "Diseño de Microprocesadores", author: "Jesús Savage y Gabriel Vázquez (FI-UNAM)", note: "Bibliografía básica oficial y texto guía: diseño de una copia del 6811 con control microprogramado.", url: "" },
        { type: "libro", title: "M68HC11 Reference Manual", author: "Motorola", note: "No está en la bibliografía oficial. Referencia del repertorio, ciclos por instrucción y modos de direccionamiento.", url: "" },
        { type: "libro", title: "Microprogrammed State Machine Design", author: "Michael A. Lynch", note: "Bibliografía básica oficial. Organización del microcódigo y de la memoria de mapeo.", url: "" }
      ],
      quiz: [
        { q: "En el 6811, ¿qué registro de 16 bits se forma con los acumuladores A y B?", options: ["IX", "D", "SP", "CCR"], answer: 1, explain: "D = A:B, con A como byte alto; se usa en operaciones de 16 bits como LDD, ADDD y como resultado de MUL." },
        { q: "¿Qué modo de direccionamiento usa la instrucción LDAA 5,X?", options: ["Inmediato", "Directo", "Indexado", "Relativo"], answer: 2, explain: "La dirección efectiva es el contenido de IX más el desplazamiento 5." },
        { q: "¿Qué hace la instrucción MUL del 6811?", options: ["Multiplica D por X", "Multiplica A por B y deja el resultado de 16 bits en D", "Multiplica A por 2", "Multiplica IX por IY"], answer: 1, explain: "Es una instrucción inherente: A × B → D, sin operandos explícitos." },
        { q: "¿Cuál es el alcance de una ramificación relativa como BEQ en el 6811?", options: ["Cualquier dirección de 64 KB", "De −128 a +127 bytes respecto del PC", "Solo las primeras 256 posiciones", "De 0 a 255 bytes hacia delante"], answer: 1, explain: "El desplazamiento es de 8 bits con signo; para saltos más largos se usa JMP." },
        { q: "En un procesador microprogramado, ¿qué hace la microrrutina de búsqueda al final?", options: ["Regresa de la interrupción", "Salta a la microrrutina que indica la memoria de mapeo para el código de operación leído", "Pone el PC en cero", "Ejecuta MUL"], answer: 1, explain: "Tras cargar el código de operación en IR, la memoria de mapeo da la dirección de la microrrutina de esa instrucción." },
        { q: "¿Qué registros guarda el 6811 en la pila al atender una interrupción?", options: ["Solo PC", "PC y CCR", "Todos: PC, IY, IX, A, B y CCR", "Ninguno"], answer: 2, explain: "El 6811 guarda el contexto completo (9 bytes), por eso la rutina de servicio no necesita guardar registros a mano." }
      ]
    },

    /* ---------------- Unidad 6 ---------------- */
    {
      id: "arq-u6",
      unitNum: 6,
      title: "Computadoras tipo RISC y procesamiento encauzado",
      level: "intermedio",
      hours: 5,
      objectives: [
        "Definir el procesamiento encauzado y calcular su aceleración ideal y real.",
        "Describir el encauzamiento en ALUs y en los procesadores MIPS, PowerPC y PIC.",
        "Identificar dependencias entre registros y riesgos por saltos, y sus soluciones."
      ],
      lesson: `
<h4>6.1 Definición de procesamiento encauzado</h4>
<p>El <strong>encauzamiento</strong> (<em>pipeline</em>) divide una tarea en k etapas separadas por registros, de modo que, en cada ciclo, cada etapa trabaja sobre un elemento distinto, como una línea de ensamblaje. Ninguna instrucción termina antes (su <strong>latencia</strong> incluso crece un poco por los registros intermedios), pero termina una por ciclo: lo que mejora es el <strong>rendimiento</strong> (instrucciones por unidad de tiempo).</p>
<ul>
  <li>Sin encauzamiento, n tareas de k etapas de tiempo t tardan n·k·t.</li>
  <li>Con encauzamiento, tardan (k + n − 1)·t: k ciclos para llenar el cauce y uno por cada tarea adicional.</li>
  <li>La <strong>aceleración</strong> tiende a <strong>k</strong> cuando n es grande, siempre que las etapas estén equilibradas: el ciclo de reloj lo fija la etapa más lenta.</li>
</ul>

<h4>6.2 Encauzamiento en el diseño de ALUs</h4>
<p>Las operaciones aritméticas largas también se encauzan. Un <strong>sumador de punto flotante</strong> se divide en etapas: comparar exponentes, alinear mantisas, sumar y normalizar. Un <strong>multiplicador</strong> se encauza sumando los productos parciales en niveles de sumadores. Así, aunque una multiplicación tarde varios ciclos, se puede empezar una nueva en cada ciclo, que es justo lo que necesita el cálculo vectorial y el procesamiento de señales.</p>

<h4>6.3 Encauzamiento en los procesadores</h4>
<p>El cauce clásico de un RISC tiene cinco etapas:</p>
<pre><code>IF   busqueda de la instruccion        ciclo: 1   2   3   4   5   6   7
ID   decodificacion y lectura de regs   i1:   IF  ID  EX  MEM WB
EX   ejecucion en la ALU                i2:       IF  ID  EX  MEM WB
MEM  acceso a memoria de datos          i3:           IF  ID  EX  MEM WB
WB   escritura en el banco de regs</code></pre>
<p>Las características RISC hacen posible este cauce: instrucciones de longitud fija (la búsqueda y la decodificación son simples), formato regular (los registros se leen en paralelo con la decodificación), acceso a memoria solo en cargas y almacenamientos (una única etapa MEM) y muchos registros.</p>
<ul>
  <li><strong>MIPS:</strong> el RISC de referencia, de Hennessy en Stanford. 32 registros de propósito general (el registro 0 vale siempre cero), instrucciones de 32 bits con tres formatos (R, I y J), cauce de 5 etapas y, en sus versiones clásicas, <strong>salto retardado</strong>: la instrucción que sigue al salto se ejecuta siempre.</li>
  <li><strong>PowerPC:</strong> de la alianza IBM, Motorola y Apple. 32 registros enteros y 32 de punto flotante, un registro de condición dividido en ocho campos y unidades de ejecución separadas (entera, punto flotante, saltos) que trabajan en paralelo: es <strong>superescalar</strong>, emite varias instrucciones por ciclo.</li>
  <li><strong>PIC</strong> (Microchip): microcontrolador de arquitectura <strong>Harvard</strong> con un repertorio reducido (unas 35 instrucciones en la gama media). Su cauce de <strong>dos etapas</strong> solapa la búsqueda de la siguiente instrucción con la ejecución de la actual, de modo que casi todas tardan un ciclo de instrucción; los saltos tardan dos, porque hay que descartar la instrucción ya buscada.</li>
</ul>

<h4>6.4 Restricciones de diseño</h4>
<p>Los <strong>riesgos</strong> son situaciones que impiden que la siguiente instrucción avance en su ciclo. Los estructurales (dos etapas quieren el mismo recurso) se evitan duplicando recursos, como las memorias separadas de instrucciones y datos. Los otros dos son los del temario.</p>
<p><strong>6.4.1 Dependencias entre registros.</strong> La más importante es <strong>leer después de escribir</strong> (RAW): una instrucción necesita un registro que la anterior todavía no ha escrito.</p>
<pre><code>add $1, $2, $3     ; $1 se escribe en WB (ciclo 5)
sub $4, $1, $5     ; pero sub lee $1 en ID (ciclo 3)</code></pre>
<p>Soluciones: <strong>detener</strong> el cauce (insertar burbujas) hasta que el dato esté listo; <strong>adelantamiento</strong> (<em>forwarding</em>), que lleva el resultado desde la salida de EX o MEM directamente a la entrada de la ALU sin esperar a WB; y <strong>reordenar</strong> las instrucciones en el compilador. Aun con adelantamiento, una carga seguida de una instrucción que usa su resultado necesita <strong>un ciclo de espera</strong> en el cauce de 5 etapas, porque el dato llega al final de MEM. En procesadores con ejecución fuera de orden aparecen también las dependencias WAR y WAW, que se eliminan renombrando registros.</p>
<p><strong>6.4.2 Saltos condicionales.</strong> No se sabe qué instrucción buscar hasta que se resuelve el salto, y mientras tanto el cauce sigue buscando. Soluciones: detener el cauce; <strong>predecir que no se salta</strong> y descartar las instrucciones si la predicción falla; el <strong>salto retardado</strong> de MIPS (el compilador llena el hueco con una instrucción útil); y la <strong>predicción dinámica</strong> con tablas de historia (contadores de 2 bits por salto), que acierta más del 90% de las veces en programas reales. Cuanto más profundo es el cauce, más cara es cada predicción fallida.</p>
`,
      keyPoints: [
        "Encauzamiento: no reduce la latencia, aumenta el rendimiento; aceleración ideal k con etapas equilibradas.",
        "n tareas en un cauce de k etapas: (k + n − 1) ciclos.",
        "ALUs encauzadas: suma de punto flotante y multiplicación por etapas; una operación nueva por ciclo.",
        "Cauce RISC de 5 etapas: IF, ID, EX, MEM, WB; lo facilitan longitud fija, formato regular y load/store.",
        "MIPS: 32 registros, salto retardado. PowerPC: superescalar, registro de condición. PIC: Harvard, cauce de 2 etapas.",
        "Dependencia RAW: detener, adelantamiento o reordenar; carga seguida de uso cuesta 1 ciclo aun con adelantamiento.",
        "Saltos: detener, predecir no salto, salto retardado, predicción dinámica con contadores de 2 bits."
      ],
      traps: [
        "Decir que el encauzamiento hace más rápida cada instrucción: mejora el rendimiento, no la latencia.",
        "Olvidar que el ciclo lo fija la etapa más lenta: etapas desequilibradas reducen la aceleración.",
        "Creer que el adelantamiento elimina todas las esperas: la carga seguida de uso sigue necesitando una.",
        "Confundir el salto retardado (la instrucción siguiente se ejecuta siempre) con la predicción de saltos."
      ],
      resources: [
        { type: "libro", title: "Computer Organization and Design", author: "John L. Hennessy y David A. Patterson", note: "Bibliografía básica oficial. El capítulo de encauzamiento con MIPS, riesgos, adelantamiento y predicción.", url: "" },
        { type: "libro", title: "Computer System Architecture", author: "M. Morris Mano", note: "Bibliografía básica oficial. Encauzamiento aritmético y de instrucciones, y procesadores RISC.", url: "" },
        { type: "libro", title: "Diseño de Microprocesadores", author: "Jesús Savage y Gabriel Vázquez (FI-UNAM)", note: "Bibliografía básica oficial. Procesadores RISC y su comparación con el diseño CISC del curso.", url: "" }
      ],
      quiz: [
        { q: "Un cauce de 5 etapas procesa 100 instrucciones sin riesgos. ¿Cuántos ciclos tarda?", options: ["100", "104", "105", "500"], answer: 1, explain: "(k + n − 1) = 5 + 100 − 1 = 104 ciclos: 5 para la primera y uno por cada una de las 99 restantes." },
        { q: "¿Qué mejora el encauzamiento?", options: ["La latencia de cada instrucción", "El rendimiento: el número de instrucciones terminadas por unidad de tiempo", "El tamaño del programa", "El número de registros"], answer: 1, explain: "Cada instrucción tarda lo mismo o un poco más, pero se termina una por ciclo." },
        { q: "add $1,$2,$3 va seguida de sub $4,$1,$5. ¿Qué técnica evita detener el cauce en el MIPS de 5 etapas?", options: ["Salto retardado", "Adelantamiento del resultado de EX a la entrada de la ALU", "Predicción de saltos", "Duplicar la memoria"], answer: 1, explain: "El resultado de add ya existe al final de EX; el adelantamiento lo lleva a la ALU para sub sin esperar a WB." },
        { q: "¿Cuántos ciclos de espera necesita una carga seguida inmediatamente de una instrucción que usa el dato cargado, en el cauce de 5 etapas con adelantamiento?", options: ["0", "1", "2", "3"], answer: 1, explain: "El dato de la carga está disponible al final de MEM, un ciclo después de cuando la siguiente lo necesita en EX." },
        { q: "¿Qué caracteriza el cauce de los microcontroladores PIC de gama media?", options: ["Cinco etapas con predicción dinámica", "Dos etapas: busca la siguiente instrucción mientras ejecuta la actual; los saltos tardan dos ciclos", "No tienen encauzamiento", "Son superescalares de cuatro vías"], answer: 1, explain: "Su arquitectura Harvard permite solapar búsqueda y ejecución; un salto obliga a descartar la instrucción ya buscada." },
        { q: "¿Qué es el salto retardado de MIPS?", options: ["Un salto que espera a una interrupción", "La instrucción que sigue al salto se ejecuta siempre, y el compilador intenta poner allí algo útil", "Un predictor dinámico de 2 bits", "Un salto que tarda dos ciclos más que los demás"], answer: 1, explain: "Aprovecha el ciclo que, de otro modo, se perdería mientras se resuelve el salto." }
      ]
    },

    /* ---------------- Unidad 7 ---------------- */
    {
      id: "arq-u7",
      unitNum: 7,
      title: "Computadoras paralelas",
      level: "intermedio",
      hours: 4,
      objectives: [
        "Clasificar las computadoras paralelas con la taxonomía de Flynn.",
        "Describir las arquitecturas SIMD, MISD y MIMD con ejemplos.",
        "Estimar la aceleración de un programa paralelo con la ley de Amdahl."
      ],
      lesson: `
<h4>7.1 Características generales</h4>
<p>Una computadora paralela usa varios elementos de proceso a la vez para resolver un problema más rápido o resolver problemas más grandes. La clasificación más usada es la <strong>taxonomía de Flynn</strong>, según cuántos flujos de instrucciones y de datos hay:</p>
<table>
  <tr><th></th><th>Un flujo de datos</th><th>Varios flujos de datos</th></tr>
  <tr><td>Un flujo de instrucciones</td><td><strong>SISD</strong>: el procesador secuencial clásico</td><td><strong>SIMD</strong>: una instrucción sobre muchos datos</td></tr>
  <tr><td>Varios flujos de instrucciones</td><td><strong>MISD</strong>: varias instrucciones sobre un mismo flujo de datos</td><td><strong>MIMD</strong>: procesadores independientes</td></tr>
</table>
<p>Medidas: <strong>aceleración</strong> S(p) = T(1) / T(p) con p procesadores, y <strong>eficiencia</strong> E = S(p) / p. La <strong>ley de Amdahl</strong> pone el límite: si una fracción f del programa es estrictamente secuencial, S(p) = 1 / (f + (1 − f)/p), que nunca supera 1/f. Con un 10% secuencial, la aceleración máxima es 10 aunque haya mil procesadores. La <strong>ley de Gustafson</strong> matiza que, si el problema crece con el número de procesadores, la parte paralela domina y la aceleración puede escalar casi linealmente. Otro concepto clave es la <strong>granularidad</strong>: la cantidad de cómputo entre comunicaciones, que debe ser grande para que la comunicación no se coma la ganancia.</p>

<h4>7.2 Arquitecturas SIMD (matriciales)</h4>
<p>Una unidad de control emite cada instrucción a una <strong>matriz de elementos de proceso</strong>, que la aplican a la vez cada uno sobre su dato. Son eficientes para operaciones regulares sobre vectores y matrices: imágenes, señales, álgebra lineal. Ejemplos históricos: ILLIAC IV y la Connection Machine CM-2, con miles de procesadores de un bit. Hoy el modelo vive en las <strong>extensiones vectoriales</strong> de los procesadores (SSE, AVX, NEON), donde un registro de 256 bits contiene, por ejemplo, ocho números de 32 bits que se suman en una instrucción, y en las <strong>GPU</strong>, que ejecutan grupos de hilos en paso sincronizado. Su debilidad es el código con muchas bifurcaciones: los elementos que no toman una rama quedan ociosos.</p>

<h4>7.3 Arquitecturas MISD (superencauzamiento)</h4>
<p>Varias unidades aplican operaciones distintas, una tras otra, a un mismo flujo de datos. En forma pura casi no existen máquinas MISD, y su clasificación es discutida: el plan asocia esta categoría con el <strong>superencauzamiento</strong> (<em>superpipeline</em>), en el que el flujo de datos atraviesa una cadena de etapas especializadas, cada una con su propia operación. Se suele incluir también aquí a los <strong>arreglos sistólicos</strong>, en los que los datos fluyen rítmicamente por una red de celdas que hacen cada una una parte del cálculo (multiplicación de matrices, filtros), y a los sistemas redundantes que procesan el mismo dato con varias unidades para tolerar fallas. Un <strong>procesador superencauzado</strong>, en sentido estricto, divide su cauce en muchas etapas cortas para subir la frecuencia de reloj, a costa de riesgos más caros (unidad 6).</p>

<h4>7.4 Arquitecturas MIMD (interconectadas)</h4>
<p>Varios procesadores completos ejecutan cada uno su propio programa sobre sus propios datos. Es la categoría de los multinúcleos, servidores y supercomputadoras actuales. Se distinguen por la memoria:</p>
<ul>
  <li><strong>Memoria compartida</strong> (multiprocesadores): todos los procesadores ven el mismo espacio de direcciones y se comunican leyendo y escribiendo variables. Si el tiempo de acceso es igual para todos es <strong>UMA</strong> (multiprocesador simétrico, SMP); si depende de qué memoria se accede es <strong>NUMA</strong>. Cada procesador tiene su caché, y hay que mantener la <strong>coherencia</strong>, por espionaje del bus (protocolo MESI) o con directorios.</li>
  <li><strong>Memoria distribuida</strong> (multicomputadoras, clústeres): cada procesador tiene su memoria privada y se comunican por <strong>paso de mensajes</strong> (MPI). Escalan a miles de nodos, pero programarlos es más difícil.</li>
</ul>
<p>La <strong>red de interconexión</strong> determina el coste y el rendimiento de la comunicación: <strong>bus</strong> (barato, pero se satura con pocos procesadores), <strong>barra cruzada</strong> (conecta cualquier par sin bloqueo, coste p²), <strong>malla</strong> y <strong>toro</strong> (vecinos cercanos, se usan en supercomputadoras), <strong>hipercubo</strong> (p = 2<sup>d</sup> nodos, cada uno con d enlaces y diámetro d) y redes <strong>multietapa</strong> como la Omega (log<sub>2</sub> p etapas de conmutadores 2×2).</p>
`,
      keyPoints: [
        "Flynn: SISD, SIMD, MISD, MIMD según flujos de instrucciones y de datos.",
        "Aceleración S = T(1)/T(p), eficiencia E = S/p; Amdahl: S ≤ 1/f con f la fracción secuencial.",
        "SIMD: una instrucción sobre muchos datos; matrices de procesadores, extensiones vectoriales (SSE, AVX), GPU.",
        "MISD: casi sin ejemplos puros; el plan la asocia al superencauzamiento; se incluyen los arreglos sistólicos.",
        "MIMD con memoria compartida (UMA/SMP, NUMA, coherencia de caché MESI) o distribuida (paso de mensajes, MPI).",
        "Redes de interconexión: bus, barra cruzada (p²), malla, toro, hipercubo (2^d nodos, grado y diámetro d), Omega."
      ],
      traps: [
        "Olvidar la ley de Amdahl: más procesadores no compensan una parte secuencial grande.",
        "Clasificar un multinúcleo como SIMD: cada núcleo tiene su propio flujo de instrucciones (MIMD).",
        "Presentar MISD como una categoría con muchas máquinas comerciales.",
        "Confundir UMA con NUMA: en NUMA el tiempo de acceso depende de dónde está el dato."
      ],
      resources: [
        { type: "libro", title: "Computer System Architecture", author: "M. Morris Mano", note: "Bibliografía básica oficial. Procesamiento paralelo, taxonomía de Flynn y multiprocesadores.", url: "" },
        { type: "libro", title: "Computer Organization and Design", author: "John L. Hennessy y David A. Patterson", note: "Bibliografía básica oficial. Multiprocesadores, coherencia de caché y ley de Amdahl.", url: "" },
        { type: "libro", title: "Diseño de Microprocesadores", author: "Jesús Savage y Gabriel Vázquez (FI-UNAM)", note: "Bibliografía básica oficial. Clasificación de las computadoras paralelas en la terminología del curso.", url: "" }
      ],
      quiz: [
        { q: "Un programa tiene un 20% de código estrictamente secuencial. Según Amdahl, ¿cuál es la aceleración máxima con infinitos procesadores?", options: ["2", "5", "20", "Ilimitada"], answer: 1, explain: "S ≤ 1/f = 1/0,2 = 5: la parte secuencial siempre tarda lo mismo." },
        { q: "Las extensiones AVX de un procesador, que suman ocho números con una instrucción, son un ejemplo de…", options: ["SISD", "SIMD", "MISD", "MIMD"], answer: 1, explain: "Una sola instrucción opera a la vez sobre varios datos empaquetados en un registro ancho." },
        { q: "Un procesador de 8 núcleos que ejecutan programas distintos se clasifica como…", options: ["SIMD", "MISD", "MIMD", "SISD"], answer: 2, explain: "Cada núcleo tiene su propio flujo de instrucciones y de datos." },
        { q: "¿Qué distingue a un multiprocesador NUMA?", options: ["No tiene caché", "El tiempo de acceso a memoria depende de en qué módulo de memoria está el dato", "Usa solo paso de mensajes", "Tiene un único procesador"], answer: 1, explain: "Cada procesador accede más rápido a su memoria local que a la de otros nodos, aunque todos compartan espacio de direcciones." },
        { q: "Un hipercubo de dimensión d tiene 2ᵈ nodos. ¿Cuántos enlaces tiene cada nodo?", options: ["2", "d", "2ᵈ", "d²"], answer: 1, explain: "Cada nodo se conecta con los d nodos cuya etiqueta binaria difiere en un bit; el diámetro también es d." },
        { q: "¿Qué protocolo mantiene la coherencia de caché por espionaje del bus en multiprocesadores de memoria compartida?", options: ["MPI", "MESI", "TCP", "RAID"], answer: 1, explain: "MESI (modificado, exclusivo, compartido, inválido) hace que cada caché observe el bus e invalide o actualice sus copias." }
      ]
    }
  ]
});
