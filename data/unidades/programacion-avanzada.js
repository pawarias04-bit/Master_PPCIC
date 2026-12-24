/* ============================================================
   Lecciones por unidad · PROGRAMACIÓN AVANZADA (básica)
   Una lección y un quiz por unidad oficial del plan PCIC.
   Nota: el PDF numera los subtemas de la unidad 2 como 1.1–1.9 y
   los agrupa con la unidad 1; aquí cada lección sigue el tema real.
   ============================================================ */
window.UNIT_LESSONS = window.UNIT_LESSONS || [];
window.UNIT_LESSONS.push({
  programSlug: "programacion-avanzada",
  lessons: [

    /* ---------------- Unidad 1 ---------------- */
    {
      id: "pa-u1",
      unitNum: 1,
      title: "Tipos de lenguajes de programación",
      level: "base",
      hours: 3,
      objectives: [
        "Distinguir compilación, interpretación y los esquemas mixtos (bytecode, JIT).",
        "Caracterizar los lenguajes de script, declarativos y visuales y sus usos típicos.",
        "Separar las propiedades de un lenguaje de las de su implementación."
      ],
      lesson: `
<h4>Lenguaje e implementación</h4>
<p>Antes de clasificar conviene una precisión que se pregunta mucho: <strong>«compilado» e «interpretado» son propiedades de una implementación, no del lenguaje</strong>. Python tiene un intérprete de referencia (CPython, que en realidad compila a bytecode) y compiladores JIT (PyPy); C tiene intérpretes. Lo que sí es propio del lenguaje es su sistema de tipos, su semántica y su paradigma. Aun así, cada lenguaje suele asociarse a un modo de ejecución dominante, y de eso trata la clasificación.</p>

<h4>1.1 Lenguajes compilados</h4>
<p>Un <strong>compilador</strong> traduce todo el programa, antes de ejecutarlo, a código máquina de una arquitectura concreta. Las fases clásicas son análisis léxico, sintáctico y semántico, generación de código intermedio, optimización y generación de código; después el <strong>enlazador</strong> une los módulos objeto y las bibliotecas en un ejecutable. Ejemplos: C, C++, Rust, Go, Fortran.</p>
<ul>
  <li><strong>Ventajas:</strong> ejecución rápida, errores de tipo detectados antes de ejecutar, optimizaciones globales.</li>
  <li><strong>Costes:</strong> ciclo editar-compilar-ejecutar más largo y un ejecutable por plataforma.</li>
</ul>

<h4>1.2 Lenguajes interpretados</h4>
<p>Un <strong>intérprete</strong> ejecuta el programa directamente, sentencia a sentencia o sobre una representación interna, sin producir un ejecutable. Es portable (basta con tener el intérprete) y da respuesta inmediata, pero cada operación paga el coste de ser analizada o despachada en tiempo de ejecución.</p>
<p>La mayoría de las implementaciones modernas son <strong>mixtas</strong>:</p>
<table>
  <tr><th>Esquema</th><th>Cómo funciona</th><th>Ejemplos</th></tr>
  <tr><td>Bytecode + máquina virtual</td><td>Se compila a un código intermedio portable que interpreta una VM</td><td>Java (JVM), C# (CLR), CPython</td></tr>
  <tr><td>Compilación JIT</td><td>La VM detecta el código que más se ejecuta y lo compila a código máquina durante la ejecución</td><td>HotSpot de la JVM, V8 de JavaScript, PyPy</td></tr>
  <tr><td>Compilación AOT de lenguajes de VM</td><td>Se compila a código nativo antes de distribuir</td><td>GraalVM native-image</td></tr>
</table>
<p>El JIT puede incluso superar a un compilador estático en algunos casos, porque optimiza con información real de la ejecución (qué ramas se toman, qué tipos aparecen).</p>

<h4>1.3 Lenguajes de script</h4>
<p>Los <strong>lenguajes de script</strong> nacieron para automatizar tareas y «pegar» programas existentes: shell de Unix, Perl, Python, Ruby, JavaScript, Lua. Rasgos habituales: tipado dinámico, sin paso de compilación visible, estructuras de datos de alto nivel incorporadas (listas, diccionarios, expresiones regulares) y una biblioteca orientada a archivos, procesos y red. Se usan para automatización, prototipos, análisis de datos, el navegador web y como lenguajes de extensión embebidos (Lua en videojuegos, Python en herramientas científicas). La frontera con los lenguajes «generales» es hoy difusa: Python o JavaScript sostienen sistemas enteros.</p>

<h4>1.4 Lenguajes declarativos</h4>
<p>Un programa <strong>imperativo</strong> dice <em>cómo</em> calcular, con una secuencia de órdenes que cambian el estado. Uno <strong>declarativo</strong> describe <em>qué</em> se quiere y deja el cómo al sistema.</p>
<ul>
  <li><strong>Funcionales</strong> (Haskell, Lisp, ML, Erlang): el cómputo es evaluación de funciones; se evitan el estado mutable y los efectos laterales, lo que facilita razonar y paralelizar. Funciones de orden superior, recursión e inmutabilidad.</li>
  <li><strong>Lógicos</strong> (Prolog): el programa es un conjunto de hechos y reglas; la ejecución busca demostraciones por unificación y resolución con retroceso.</li>
  <li><strong>De consulta y de dominio</strong>: SQL describe el resultado y el optimizador elige el plan de ejecución; HTML o las expresiones regulares también son declarativos.</li>
</ul>
<pre><code>-- SQL: que se quiere, no como recorrer las tablas
SELECT nombre FROM alumno WHERE promedio &gt;= 9 ORDER BY nombre;

% Prolog: hechos, una regla y una consulta
padre(juan, ana).  padre(ana, luis).
abuelo(X, Z) :- padre(X, Y), padre(Y, Z).
?- abuelo(juan, Quien).      % Quien = luis</code></pre>

<h4>1.5 Lenguajes visuales</h4>
<p>En un <strong>lenguaje visual</strong> el programa se construye manipulando elementos gráficos en lugar de texto: bloques encajables (Scratch, Blockly), diagramas de flujo de datos (LabVIEW, Simulink, nodos de herramientas de audio o gráficos) o diagramas de estados. Bajan la barrera de entrada y encajan bien con dominios que ya piensan en diagramas (control, señales), pero escalan peor: los programas grandes se vuelven difíciles de leer, comparar y versionar. UML, que se usa en este curso, es un lenguaje <em>de modelado</em> visual; algunas herramientas generan código a partir de él, pero no es un lenguaje de programación general.</p>

<h4>Otras dimensiones de clasificación</h4>
<ul>
  <li><strong>Tipado estático o dinámico:</strong> si los tipos se comprueban al compilar (Java, Rust) o al ejecutar (Python, JavaScript).</li>
  <li><strong>Tipado fuerte o débil:</strong> si el lenguaje impide o permite conversiones implícitas entre tipos incompatibles. Python es dinámico y fuerte; C es estático y relativamente débil.</li>
  <li><strong>Paradigma:</strong> imperativo, orientado a objetos, funcional, lógico. Casi todos los lenguajes actuales son multiparadigma.</li>
</ul>
`,
      keyPoints: [
        "Compilado o interpretado describe una implementación, no un lenguaje.",
        "Compilador: traduce todo antes de ejecutar; intérprete: ejecuta directamente, más portable y más lento.",
        "Esquemas mixtos: bytecode + VM (Java, C#, CPython) y compilación JIT (HotSpot, V8).",
        "Script: tipado dinámico, alto nivel, automatización y pegamento entre programas.",
        "Declarativo = qué, no cómo: funcional, lógico (Prolog), SQL.",
        "Visual: bloques o diagramas; accesible pero difícil de escalar. UML es de modelado, no de programación general.",
        "Estático/dinámico (cuándo se comprueban los tipos) es independiente de fuerte/débil (si se permiten conversiones implícitas)."
      ],
      traps: [
        "Decir que Java es un lenguaje interpretado sin más: se compila a bytecode y la JVM lo interpreta y lo compila con JIT.",
        "Confundir tipado dinámico con tipado débil: Python es dinámico pero fuerte.",
        "Presentar UML como un lenguaje de programación.",
        "Creer que declarativo significa que no hay ejecución paso a paso: la hay, pero la decide el sistema."
      ],
      resources: [
        { type: "libro", title: "Compilers: Principles, Techniques, and Tools", author: "Aho, Lam, Sethi y Ullman", note: "Bibliografía complementaria oficial. Capítulo 1: compiladores frente a intérpretes y fases de la compilación.", url: "" },
        { type: "libro", title: "Python in a Nutshell", author: "Alex Martelli", note: "Bibliografía complementaria oficial. Referencia de un lenguaje de script con tipado dinámico fuerte.", url: "" },
        { type: "libro", title: "The Practice of Programming", author: "Brian W. Kernighan y Rob Pike", note: "Bibliografía complementaria oficial. Capítulo sobre notación y elección de lenguaje según la tarea.", url: "" }
      ],
      quiz: [
        { q: "¿Qué afirmación sobre «lenguaje compilado» e «interpretado» es correcta?", options: ["Es una propiedad fija del lenguaje", "Es una propiedad de la implementación; un mismo lenguaje puede tener ambas", "Solo los lenguajes con tipado estático se pueden compilar", "Los lenguajes interpretados no tienen fase de análisis sintáctico"], answer: 1, explain: "Python tiene intérprete y compiladores JIT; C tiene intérpretes. Lo que describe el modo de ejecución es la implementación." },
        { q: "¿Cómo se ejecuta habitualmente un programa Java?", options: ["Se compila directamente a código máquina nativo", "Se compila a bytecode, que la JVM interpreta y compila con JIT", "Se interpreta línea a línea desde el código fuente", "Se traduce a C y luego se compila"], answer: 1, explain: "javac genera bytecode portable; la JVM lo interpreta al principio y compila a código nativo las partes que más se ejecutan." },
        { q: "¿Cuál de estos es un lenguaje lógico declarativo?", options: ["C", "Prolog", "Java", "Bash"], answer: 1, explain: "En Prolog el programa son hechos y reglas, y la ejecución busca demostraciones por unificación y retroceso." },
        { q: "Python es un lenguaje de tipado…", options: ["Estático y débil", "Dinámico y fuerte", "Estático y fuerte", "Dinámico y débil"], answer: 1, explain: "Los tipos se comprueban en ejecución (dinámico), pero no se mezclan tipos incompatibles implícitamente: \"1\" + 1 da error (fuerte)." },
        { q: "¿Qué ventaja puede tener un compilador JIT frente a uno estático?", options: ["No necesita máquina virtual", "Optimiza con información real de la ejecución, como las ramas y los tipos más frecuentes", "Genera ejecutables más pequeños", "Elimina la recolección de basura"], answer: 1, explain: "El JIT observa el programa en marcha y puede especializar el código para el caso común, algo que un compilador estático solo puede suponer." },
        { q: "¿Qué describe mejor a SQL?", options: ["Un lenguaje imperativo de bajo nivel", "Un lenguaje declarativo: se describe el resultado y el optimizador elige cómo obtenerlo", "Un lenguaje visual", "Un lenguaje de script para el sistema operativo"], answer: 1, explain: "Una consulta SQL dice qué filas se quieren; el plan de ejecución (índices, orden de las uniones) lo decide el gestor." }
      ]
    },

    /* ---------------- Unidad 2 ---------------- */
    {
      id: "pa-u2",
      unitNum: 2,
      title: "Conceptos de programación orientada a objetos",
      level: "intermedio",
      hours: 6,
      objectives: [
        "Modelar con clases, objetos, herencia, interfaces y relaciones de uso, y representarlas en UML.",
        "Usar iteradores, generadores y excepciones con criterio.",
        "Organizar el código en paquetes y módulos con una visibilidad adecuada."
      ],
      lesson: `
<p class="small">El PDF del plan numera estos subtemas como 1.1–1.9 y los coloca bajo la unidad 1; por su contenido corresponden a esta unidad.</p>

<h4>Clases y objetos</h4>
<p>Una <strong>clase</strong> define un tipo: los datos que guarda (atributos) y las operaciones que admite (métodos). Un <strong>objeto</strong> es una instancia concreta, con <strong>estado</strong> (los valores de sus atributos), <strong>comportamiento</strong> (sus métodos) e <strong>identidad</strong> (es distinto de otro objeto aunque tenga el mismo estado). El principio rector es la <strong>encapsulación</strong>: el estado es privado y solo se modifica a través de métodos que mantienen sus invariantes.</p>
<pre><code>public class Cuenta {
    private final String titular;
    private long saldo;                       // invariante: saldo &gt;= 0

    public Cuenta(String titular) { this.titular = titular; }

    public void retirar(long monto) {
        if (monto &gt; saldo) throw new IllegalArgumentException("Saldo insuficiente");
        saldo -= monto;
    }
    public long getSaldo() { return saldo; }
}</code></pre>

<h4>Herencia</h4>
<p>La <strong>herencia</strong> expresa una relación «es un»: una subclase reutiliza y especializa a su superclase y puede <strong>sobrescribir</strong> métodos. Con el <strong>enlace dinámico</strong>, la versión que se ejecuta depende del tipo real del objeto, no del tipo de la variable: eso es el <strong>polimorfismo</strong> de subtipos. La regla que dice cuándo una herencia está bien hecha es el <strong>principio de sustitución de Liskov</strong>: todo lo que vale para un objeto de la superclase debe seguir valiendo para uno de la subclase. Un cuadrado que hereda de rectángulo y rompe «cambiar el ancho no cambia el alto» lo viola.</p>
<p>Java solo permite herencia simple de clases; la herencia múltiple de tipos se consigue con interfaces.</p>

<h4>Relaciones de uso</h4>
<p>No todo es herencia. UML distingue varias relaciones entre clases, de más débil a más fuerte:</p>
<table>
  <tr><th>Relación</th><th>Significado</th><th>Notación UML</th></tr>
  <tr><td>Dependencia</td><td>Una clase usa otra de forma temporal (parámetro, variable local)</td><td>Flecha discontinua</td></tr>
  <tr><td>Asociación</td><td>Una clase conoce a otra de forma estable (atributo), con multiplicidades</td><td>Línea continua</td></tr>
  <tr><td>Agregación</td><td>Todo-parte en la que las partes existen por sí mismas</td><td>Rombo vacío</td></tr>
  <tr><td>Composición</td><td>Todo-parte en la que las partes viven y mueren con el todo</td><td>Rombo relleno</td></tr>
  <tr><td>Generalización</td><td>Herencia</td><td>Triángulo vacío</td></tr>
  <tr><td>Realización</td><td>Una clase implementa una interfaz</td><td>Triángulo vacío, línea discontinua</td></tr>
</table>
<p>Un consejo de diseño muy citado es <strong>preferir la composición a la herencia</strong>: delegar en un objeto contenido acopla menos que heredar su implementación.</p>

<h4>Interfaces</h4>
<p>Una <strong>interfaz</strong> declara un contrato (qué operaciones hay) sin fijar la implementación. Una clase puede implementar varias, lo que permite programar contra abstracciones: el código que recibe un <code>List&lt;String&gt;</code> funciona con un <code>ArrayList</code> o un <code>LinkedList</code>. Desde Java 8 las interfaces pueden traer métodos <code>default</code> con implementación. La diferencia con una clase abstracta: la clase abstracta puede tener estado y constructores, pero solo se hereda de una.</p>

<h4>Iteradores y generadores</h4>
<p>Un <strong>iterador</strong> recorre una colección sin exponer su estructura interna (patrón Iterator). En Java, <code>Iterable</code> ofrece <code>iterator()</code>, y el <code>Iterator</code> resultante tiene <code>hasNext()</code> y <code>next()</code>; el bucle for-each funciona con cualquier <code>Iterable</code>. Modificar la colección mientras se recorre lanza <code>ConcurrentModificationException</code>, salvo con el propio <code>iterator.remove()</code>.</p>
<p>Un <strong>generador</strong> es una función que produce una secuencia de valores bajo demanda y conserva su estado entre una entrega y la siguiente. En Python se escribe con <code>yield</code>:</p>
<pre><code>def fibonacci():
    a, b = 0, 1
    while True:          # secuencia infinita: solo se calcula lo que se pide
        yield a
        a, b = b, a + b

from itertools import islice
print(list(islice(fibonacci(), 10)))   # [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]</code></pre>
<p>Los generadores dan <strong>evaluación perezosa</strong>: permiten secuencias infinitas o muy grandes sin guardarlas en memoria. En Java el equivalente más cercano son los <code>Stream</code>.</p>

<h4>Manejo de excepciones</h4>
<p>Una <strong>excepción</strong> separa el flujo normal del tratamiento de errores: se lanza donde se detecta el problema y se captura donde se puede resolver. En Java hay dos familias: las <strong>comprobadas</strong> (subclases de <code>Exception</code>, como <code>IOException</code>), que el compilador obliga a capturar o declarar con <code>throws</code>, y las <strong>no comprobadas</strong> (<code>RuntimeException</code>, como <code>NullPointerException</code>), que suelen indicar errores de programación. El bloque <code>finally</code> se ejecuta siempre, y <code>try</code>-con-recursos cierra automáticamente lo que implementa <code>AutoCloseable</code>. Malas prácticas: capturar <code>Exception</code> y no hacer nada, o usar excepciones para el flujo normal.</p>

<h4>Paquetes y módulos</h4>
<p>Los <strong>paquetes</strong> agrupan clases relacionadas, crean espacios de nombres y controlan la visibilidad. En Java hay cuatro niveles: <code>public</code>, <code>protected</code>, de paquete (sin modificador) y <code>private</code>. Desde Java 9, los <strong>módulos</strong> (<code>module-info.java</code>) declaran qué paquetes se exportan y de qué otros módulos se depende. En Python, cada archivo es un módulo y cada directorio con módulos, un paquete. El objetivo es el mismo: <strong>alta cohesión dentro y bajo acoplamiento entre</strong> unidades.</p>
`,
      keyPoints: [
        "Objeto = estado + comportamiento + identidad; encapsulación para proteger invariantes.",
        "Herencia = «es un»; enlace dinámico da polimorfismo; Liskov dice cuándo es correcta.",
        "UML: dependencia, asociación, agregación (rombo vacío), composición (rombo relleno), generalización, realización.",
        "Interfaz = contrato sin implementación; una clase implementa varias pero hereda de una sola.",
        "Iterador recorre sin exponer la estructura; generador produce valores bajo demanda (yield, evaluación perezosa).",
        "Java: excepciones comprobadas (obligan a capturar o declarar) y no comprobadas (RuntimeException).",
        "Paquetes y módulos: espacios de nombres y visibilidad; alta cohesión, bajo acoplamiento."
      ],
      traps: [
        "Usar herencia para reutilizar código cuando no hay relación «es un»: mejor composición.",
        "Confundir agregación con composición: en la composición la parte no sobrevive al todo.",
        "Modificar una colección dentro de un for-each: ConcurrentModificationException.",
        "Capturar Exception de forma genérica y silenciar el error."
      ],
      resources: [
        { type: "libro", title: "Object-Oriented Analysis and Design with Applications", author: "Grady Booch y otros", note: "Bibliografía básica oficial. El modelo de objetos (abstracción, encapsulación, jerarquía) y su notación.", url: "" },
        { type: "libro", title: "The Unified Modeling Language User Guide", author: "Booch, Rumbaugh y Jacobson", note: "Bibliografía básica oficial. Diagramas de clases y relaciones entre clases.", url: "" },
        { type: "libro", title: "Java: an Object-Oriented Language", author: "M. Smith", note: "Bibliografía básica oficial. Clases, herencia, interfaces y excepciones en Java.", url: "" },
        { type: "libro", title: "Code Complete", author: "Steve McConnell", note: "Bibliografía complementaria oficial. Capítulos sobre clases de calidad y manejo de errores.", url: "" }
      ],
      quiz: [
        { q: "¿Qué establece el principio de sustitución de Liskov?", options: ["Que toda clase debe tener una interfaz", "Que un objeto de una subclase debe poder usarse donde se espera uno de la superclase sin romper su comportamiento", "Que la herencia múltiple está prohibida", "Que los atributos deben ser privados"], answer: 1, explain: "Si la subclase rompe lo que garantizaba la superclase (como el cuadrado que hereda de rectángulo), la herencia está mal planteada." },
        { q: "En UML, ¿qué relación indica que las partes no sobreviven a la destrucción del todo?", options: ["Asociación", "Agregación", "Composición", "Dependencia"], answer: 2, explain: "La composición (rombo relleno) ata el ciclo de vida de las partes al del todo; en la agregación (rombo vacío) las partes existen por sí mismas." },
        { q: "¿Qué hace un generador con yield en Python?", options: ["Crea una lista completa en memoria", "Produce los valores bajo demanda y conserva su estado entre entregas", "Lanza una excepción al terminar el bucle", "Ejecuta el cuerpo en otro hilo"], answer: 1, explain: "Cada next() reanuda la función donde se quedó; por eso puede describir secuencias infinitas sin guardarlas." },
        { q: "En Java, ¿qué distingue a una excepción comprobada?", options: ["Que hereda de RuntimeException", "Que el compilador obliga a capturarla o a declararla con throws", "Que no se puede capturar", "Que solo la lanza la JVM"], answer: 1, explain: "Las comprobadas, como IOException, forman parte de la firma del método; las RuntimeException no lo exigen." },
        { q: "¿Qué ocurre si se elimina un elemento de un ArrayList dentro de un bucle for-each que lo recorre?", options: ["Se elimina sin problema", "Se lanza ConcurrentModificationException", "El bucle se salta un elemento en silencio, siempre", "No compila"], answer: 1, explain: "El iterador detecta que la colección cambió por fuera; para borrar durante el recorrido hay que usar iterator.remove() o removeIf." },
        { q: "¿Cuál es una diferencia entre una interfaz y una clase abstracta en Java?", options: ["La interfaz puede tener constructores", "Una clase puede implementar varias interfaces pero heredar de una sola clase abstracta", "La clase abstracta no puede tener métodos implementados", "Las interfaces no pueden tener métodos default"], answer: 1, explain: "La herencia de clases es simple; las interfaces permiten herencia múltiple de tipo. La clase abstracta sí puede tener estado y constructores." }
      ]
    },

    /* ---------------- Unidad 3 ---------------- */
    {
      id: "pa-u3",
      unitNum: 3,
      title: "Concurrencia y distribución",
      level: "intermedio",
      hours: 7,
      objectives: [
        "Crear y coordinar hilos, y detectar condiciones de carrera e interbloqueos.",
        "Elegir entre cerrojos, monitores, variables atómicas y colas concurrentes.",
        "Construir comunicación cliente-servidor con sockets e invocación remota de métodos."
      ],
      lesson: `
<h4>3.1 Hilos de control</h4>
<p>Un <strong>hilo</strong> es un flujo de ejecución dentro de un proceso. Los hilos de un proceso comparten memoria (el montículo, los objetos) pero tienen pila propia. Eso hace la comunicación barata y, a la vez, peligrosa. <strong>Concurrencia</strong> es que varias tareas progresen intercaladas; <strong>paralelismo</strong>, que se ejecuten a la vez en varios núcleos.</p>
<p>En Java un hilo se crea con un <code>Runnable</code>, pero en la práctica se usa un <strong>ejecutor</strong> con un grupo de hilos reutilizables, que evita crear un hilo por tarea:</p>
<pre><code>ExecutorService pool = Executors.newFixedThreadPool(4);
Future&lt;Integer&gt; f = pool.submit(() -&gt; calcularAlgo());
int resultado = f.get();          // espera el resultado
pool.shutdown();</code></pre>
<p>Ciclo de vida: nuevo, ejecutable, bloqueado o en espera, terminado. <code>join()</code> espera a que otro hilo termine.</p>

<h4>3.2 Sincronización</h4>
<p>Una <strong>condición de carrera</strong> aparece cuando el resultado depende del orden en que se intercalan los hilos. El ejemplo clásico es <code>contador++</code>, que en realidad son tres pasos (leer, sumar, escribir): dos hilos pueden leer el mismo valor y perder un incremento. La parte del código que accede a datos compartidos es la <strong>sección crítica</strong>, y hay que garantizar exclusión mutua en ella.</p>
<ul>
  <li><strong>Monitores</strong> (<code>synchronized</code>): cada objeto tiene un cerrojo; solo un hilo ejecuta a la vez sus métodos sincronizados. <code>wait()</code> libera el cerrojo y espera una condición; <code>notifyAll()</code> despierta a quienes esperan. La espera se hace siempre en un bucle <code>while</code>, porque al despertar la condición puede no cumplirse.</li>
  <li><strong>Cerrojos explícitos</strong> (<code>ReentrantLock</code>, <code>ReadWriteLock</code>): más flexibles (intento con plazo, varias condiciones, lectores concurrentes).</li>
  <li><strong>Variables atómicas</strong> (<code>AtomicInteger</code>): operaciones indivisibles sin cerrojo, basadas en instrucciones compare-and-swap.</li>
  <li><strong>volatile</strong>: garantiza visibilidad entre hilos, pero <strong>no atomicidad</strong>; no arregla <code>contador++</code>.</li>
</ul>
<p>El riesgo opuesto es el <strong>interbloqueo</strong>: dos hilos esperan cada uno un cerrojo que tiene el otro. Requiere a la vez las cuatro condiciones de Coffman: exclusión mutua, retención y espera, no expropiación y <strong>espera circular</strong>. La prevención más práctica rompe la última: adquirir siempre los cerrojos en el mismo orden global. Otros problemas de vivacidad son la inanición (un hilo nunca consigue el recurso) y el livelock (los hilos reaccionan entre sí sin avanzar).</p>

<h4>3.3 Tipos de datos para la concurrencia</h4>
<p>En vez de sincronizar a mano, conviene usar estructuras diseñadas para ser compartidas. La más útil es la <strong>cola bloqueante</strong>, base del patrón <strong>productor-consumidor</strong>: <code>put()</code> espera si la cola está llena y <code>take()</code> si está vacía, así que la coordinación queda resuelta.</p>
<pre><code>BlockingQueue&lt;Pedido&gt; cola = new ArrayBlockingQueue&lt;&gt;(100);
// productor:  cola.put(pedido);
// consumidor: Pedido p = cola.take();  procesar(p);</code></pre>
<p>Otras: <code>ConcurrentHashMap</code> (mapa con bloqueo de grano fino y operaciones atómicas como <code>computeIfAbsent</code>), <code>CopyOnWriteArrayList</code> (para muchas lecturas y pocas escrituras), <code>ConcurrentLinkedQueue</code> (cola no bloqueante) y sincronizadores como <code>CountDownLatch</code> y <code>Semaphore</code>. Envolver una colección con <code>Collections.synchronizedList</code> protege cada operación, pero no las secuencias de operaciones (comprobar y luego actuar).</p>

<h4>3.4 Conexión a servidores</h4>
<p>La comunicación en red básica usa <strong>sockets</strong>. Con TCP (orientado a conexión, fiable y ordenado), el servidor abre un <code>ServerSocket</code> en un puerto y en un bucle llama a <code>accept()</code>, que devuelve un <code>Socket</code> por cliente; cada lado lee y escribe por flujos. UDP (<code>DatagramSocket</code>) envía datagramas sin conexión ni garantías, útil cuando importa más la latencia que la fiabilidad.</p>
<pre><code>try (ServerSocket server = new ServerSocket(5000)) {
    while (true) {
        Socket cliente = server.accept();          // bloquea hasta que llega alguien
        pool.submit(() -&gt; atender(cliente));       // un hilo del grupo por conexion
    }
}</code></pre>

<h4>3.5 Invocación de métodos remotos</h4>
<p>La <strong>invocación remota</strong> hace que llamar a un objeto de otra máquina parezca una llamada local. En Java RMI: se declara una interfaz que extiende <code>Remote</code>, cuyos métodos lanzan <code>RemoteException</code>; el servidor exporta la implementación y la registra con un nombre en el <strong>registro RMI</strong>; el cliente la busca y recibe un <strong>stub</strong> que serializa los argumentos, los envía, espera y deserializa el resultado. Los objetos que viajan por valor deben ser <code>Serializable</code>.</p>
<p>La lección importante es que una llamada remota <strong>no es</strong> una llamada local: puede fallar a medias, tarda órdenes de magnitud más y la red puede perder la respuesta (¿se ejecutó o no?). Por eso las interfaces remotas se diseñan con operaciones de grano grueso e idempotentes cuando es posible. RMI hoy se usa poco; sus sucesores son REST sobre HTTP, gRPC y la mensajería asíncrona, pero las ideas (stub, serialización, fallos parciales) son las mismas.</p>

<h4>3.6 Arquitectura cliente-servidor</h4>
<p>En el modelo <strong>cliente-servidor</strong> un servidor ofrece un servicio y muchos clientes lo piden. Variantes: <strong>dos capas</strong> (cliente y servidor de datos), <strong>tres capas</strong> (presentación, lógica de negocio y datos) y <em>n</em> capas. Decisiones de diseño:</p>
<ul>
  <li><strong>Con o sin estado:</strong> un servidor sin estado entre peticiones escala horizontalmente con facilidad; el estado se guarda en el cliente o en una base de datos.</li>
  <li><strong>Modelo de hilos:</strong> un hilo por conexión es simple pero no escala a miles de clientes; un grupo de hilos acota los recursos; la E/S no bloqueante atiende muchas conexiones con pocos hilos.</li>
</ul>
`,
      keyPoints: [
        "Hilos de un proceso comparten memoria y tienen pila propia; usar ejecutores en lugar de crear hilos a mano.",
        "Condición de carrera: contador++ no es atómico; proteger la sección crítica.",
        "synchronized/wait/notifyAll (esperar siempre en un while), ReentrantLock, AtomicInteger; volatile da visibilidad, no atomicidad.",
        "Interbloqueo: cuatro condiciones de Coffman; se previene ordenando la adquisición de cerrojos.",
        "Productor-consumidor con BlockingQueue: put espera si está llena, take si está vacía.",
        "Sockets TCP: ServerSocket.accept() devuelve un Socket por cliente; UDP sin conexión.",
        "RMI: interfaz Remote, stub, registro, serialización; una llamada remota puede fallar a medias.",
        "Cliente-servidor en 2, 3 o n capas; servidores sin estado escalan mejor."
      ],
      traps: [
        "Creer que volatile hace atómico un incremento.",
        "Usar if en lugar de while alrededor de wait().",
        "Suponer que una colección sincronizada protege secuencias de operaciones como «si no existe, insertar».",
        "Diseñar una interfaz remota como si las llamadas fueran locales: baratas, fiables y de grano fino."
      ],
      resources: [
        { type: "libro", title: "The Art of Multiprocessor Programming", author: "Maurice Herlihy y Nir Shavit", note: "Bibliografía complementaria oficial. Exclusión mutua, cerrojos, objetos concurrentes y colas.", url: "" },
        { type: "libro", title: "Core Java 2, Vol. II: Advanced Features", author: "Cay S. Horstmann y Gary Cornell", note: "Bibliografía básica oficial. Capítulos de hilos, redes (sockets) y objetos distribuidos (RMI).", url: "" },
        { type: "libro", title: "Software design for engineers and scientists", author: "John Allen Robinson", note: "Bibliografía básica oficial. Diseño de sistemas concurrentes y en red desde la ingeniería.", url: "" }
      ],
      quiz: [
        { q: "¿Por qué contador++ compartido entre hilos puede perder incrementos?", options: ["Porque los enteros de Java no son seguros", "Porque son tres pasos (leer, sumar, escribir) que dos hilos pueden intercalar", "Porque el recolector de basura lo interrumpe", "No puede: ++ es atómico en Java"], answer: 1, explain: "Si dos hilos leen el mismo valor antes de escribir, uno de los incrementos se pierde. Se arregla con synchronized o AtomicInteger." },
        { q: "¿Qué garantiza declarar una variable como volatile?", options: ["Que las operaciones sobre ella son atómicas", "Que los cambios son visibles para todos los hilos, pero no la atomicidad de operaciones compuestas", "Que solo un hilo puede leerla", "Que no se guarda en memoria principal"], answer: 1, explain: "volatile evita lecturas de valores obsoletos, pero leer-modificar-escribir sigue sin ser indivisible." },
        { q: "¿Cuál es la forma más práctica de prevenir interbloqueos entre varios cerrojos?", options: ["Usar más hilos", "Adquirir los cerrojos siempre en el mismo orden global", "Usar volatile en todos los campos", "Llamar a notify en lugar de notifyAll"], answer: 1, explain: "Un orden global rompe la espera circular, una de las cuatro condiciones necesarias del interbloqueo." },
        { q: "En el patrón productor-consumidor con una BlockingQueue, ¿qué hace take() si la cola está vacía?", options: ["Devuelve null", "Lanza una excepción", "Bloquea el hilo hasta que haya un elemento", "Crea un elemento por defecto"], answer: 2, explain: "put() bloquea si la cola está llena y take() si está vacía; la cola resuelve la coordinación sin wait/notify manual." },
        { q: "En un servidor TCP en Java, ¿qué devuelve ServerSocket.accept()?", options: ["Un DatagramPacket", "Un Socket conectado con el cliente que llegó", "El número de clientes conectados", "Un hilo nuevo"], answer: 1, explain: "accept() bloquea hasta que llega una conexión y devuelve un Socket por el que se lee y escribe con ese cliente." },
        { q: "¿Qué diferencia fundamental hay entre una llamada remota (RMI) y una local?", options: ["Ninguna: el stub la hace idéntica", "La remota puede fallar a medias, es mucho más lenta y la respuesta puede perderse", "La remota no admite parámetros", "La local siempre usa serialización"], answer: 1, explain: "El stub oculta la sintaxis, no la realidad de la red: fallos parciales y latencia obligan a diseñar operaciones de grano grueso." }
      ]
    },

    /* ---------------- Unidad 4 ---------------- */
    {
      id: "pa-u4",
      unitNum: 4,
      title: "Programación de aplicaciones web",
      level: "intermedio",
      hours: 7,
      objectives: [
        "Explicar la arquitectura MVC y aplicarla a una aplicación web Java.",
        "Describir el ciclo de vida de un servlet, la relación entre JSP y servlets y sus implicaciones de concurrencia.",
        "Acceder a una base de datos con JDBC de forma segura y eficiente."
      ],
      lesson: `
<h4>4.1 La arquitectura MVC</h4>
<p><strong>Modelo-Vista-Controlador</strong> separa una aplicación interactiva en tres responsabilidades:</p>
<ul>
  <li><strong>Modelo:</strong> los datos y las reglas de negocio. No sabe nada de cómo se muestran.</li>
  <li><strong>Vista:</strong> la presentación de los datos al usuario.</li>
  <li><strong>Controlador:</strong> recibe las acciones del usuario, invoca al modelo y elige la vista que responde.</li>
</ul>
<p>La ventaja es que cada parte cambia por separado: se puede rediseñar la interfaz sin tocar las reglas de negocio, probar el modelo sin servidor y ofrecer varias vistas de los mismos datos (una página HTML y una API JSON). En la web Java la variante habitual es el llamado <strong>Modelo 2</strong>:</p>
<pre><code>navegador --peticion HTTP--&gt; Servlet (controlador)
                               |  usa
                               v
                            Modelo (clases de negocio + acceso a datos)
                               |
          respuesta HTML &lt;-- JSP (vista) &lt;-- el servlet le pasa los datos</code></pre>
<p>Los marcos actuales (Spring MVC, Jakarta MVC) siguen esta misma estructura, con un controlador frontal que reparte las peticiones.</p>

<h4>4.2 Servlets y JSP</h4>
<p>Un <strong>servlet</strong> es una clase Java que atiende peticiones HTTP dentro de un <strong>contenedor</strong> (Tomcat, Jetty). Hereda de <code>HttpServlet</code> y sobrescribe <code>doGet</code>, <code>doPost</code>, etc., que reciben un <code>HttpServletRequest</code> (parámetros, cabeceras, sesión) y un <code>HttpServletResponse</code> (código de estado, cabeceras, cuerpo).</p>
<pre><code>@WebServlet("/alumnos")
public class AlumnosServlet extends HttpServlet {
    private AlumnoDao dao;                       // sin estado mutable por peticion

    @Override public void init() { dao = new AlumnoDao(fuenteDeDatos()); }

    @Override protected void doGet(HttpServletRequest req, HttpServletResponse resp)
            throws ServletException, IOException {
        req.setAttribute("alumnos", dao.listar());                   // modelo
        req.getRequestDispatcher("/WEB-INF/alumnos.jsp").forward(req, resp);   // vista
    }
}</code></pre>
<p><strong>Ciclo de vida:</strong> el contenedor crea <em>una sola instancia</em> del servlet, llama a <code>init()</code> una vez, después llama a <code>service()</code> (que despacha a <code>doGet</code>/<code>doPost</code>) por cada petición y, al retirarlo, a <code>destroy()</code>. Como varias peticiones se atienden a la vez en hilos distintos sobre la misma instancia, <strong>un servlet no debe guardar en sus atributos datos de una petición</strong>: se mezclarían entre usuarios. El estado por usuario va en la <strong>sesión</strong> (<code>HttpSession</code>), y el de cada petición, en variables locales o en atributos de la petición.</p>
<p>Una <strong>JSP</strong> es una página HTML con elementos dinámicos que el contenedor <strong>traduce a un servlet</strong> y compila la primera vez que se pide. En una arquitectura MVC solo debe presentar: muestra datos con el lenguaje de expresiones (<code>&#36;{alumno.nombre}</code>) y las etiquetas JSTL (<code>&lt;c:forEach&gt;</code>, <code>&lt;c:if&gt;</code>), y evita los scriptlets con código Java incrustado. Guardar las JSP bajo <code>WEB-INF</code> impide que se pidan directamente sin pasar por el controlador.</p>
<p>Desde Jakarta EE 9 (2020) los paquetes cambiaron de <code>javax.servlet</code> a <code>jakarta.servlet</code>; los conceptos son los mismos.</p>

<h4>4.3 Conexión a base de datos</h4>
<p><strong>JDBC</strong> es la API estándar de Java para bases de datos relacionales. El flujo: obtener una conexión, preparar la sentencia, ejecutarla, recorrer el <code>ResultSet</code> y cerrar todo.</p>
<pre><code>String sql = "SELECT id, nombre FROM alumno WHERE carrera = ?";
try (Connection con = dataSource.getConnection();
     PreparedStatement ps = con.prepareStatement(sql)) {
    ps.setString(1, carrera);                        // el valor nunca se concatena
    try (ResultSet rs = ps.executeQuery()) {
        while (rs.next()) lista.add(new Alumno(rs.getInt("id"), rs.getString("nombre")));
    }
}</code></pre>
<ul>
  <li><strong>PreparedStatement</strong> en lugar de concatenar texto: los parámetros viajan separados del SQL, lo que impide la <strong>inyección SQL</strong> y permite reutilizar el plan de la consulta.</li>
  <li><strong>Grupo de conexiones</strong> (<code>DataSource</code>): abrir una conexión es caro; el contenedor mantiene un grupo y las presta. Cerrar una conexión prestada la devuelve al grupo.</li>
  <li><strong>try-con-recursos:</strong> garantiza que conexión, sentencia y resultado se cierran aunque haya excepciones; las conexiones que no se cierran agotan el grupo.</li>
  <li><strong>Transacciones:</strong> con <code>setAutoCommit(false)</code> varias sentencias forman una unidad que se confirma con <code>commit()</code> o se deshace con <code>rollback()</code>, como una transferencia entre dos cuentas.</li>
</ul>
<p>El acceso a datos se aísla en clases <strong>DAO</strong> (objeto de acceso a datos) que forman parte del modelo; ni el servlet ni la JSP deberían contener SQL. Sobre JDBC trabajan las herramientas de mapeo objeto-relacional (JPA, Hibernate), que siguen la misma lógica por debajo.</p>
`,
      keyPoints: [
        "MVC: modelo (datos y negocio), vista (presentación), controlador (acciones y elección de vista).",
        "Modelo 2: servlet como controlador, JSP como vista, clases de negocio y DAO como modelo.",
        "Ciclo del servlet: una instancia, init() una vez, service() por petición en hilos concurrentes, destroy() al final.",
        "Nada de estado de petición en atributos del servlet; usar variables locales, atributos de petición o HttpSession.",
        "JSP se traduce a servlet; en MVC solo presenta, con EL y JSTL, sin scriptlets.",
        "JDBC con PreparedStatement (evita inyección SQL), DataSource con grupo de conexiones y try-con-recursos.",
        "Transacciones: setAutoCommit(false), commit() y rollback()."
      ],
      traps: [
        "Guardar datos de una petición en un atributo del servlet: se comparten entre todos los usuarios concurrentes.",
        "Construir SQL concatenando texto del usuario: inyección SQL.",
        "Poner lógica de negocio o SQL en la JSP.",
        "No cerrar conexiones JDBC: el grupo se agota y la aplicación se bloquea."
      ],
      resources: [
        { type: "libro", title: "Java for the Web with Servlets, JSP, and EJB", author: "Budi Kurniawan", note: "Bibliografía complementaria oficial. Ciclo de vida del servlet, JSP, sesiones y aplicaciones MVC.", url: "" },
        { type: "libro", title: "Java Database Programming: Servlet & JDBC", author: "Alan R. Williamson y Ceri L. Moran", note: "Bibliografía complementaria oficial. Acceso a datos con JDBC desde servlets.", url: "" },
        { type: "libro", title: "Core Java 2, Vol. II: Advanced Features", author: "Cay S. Horstmann y Gary Cornell", note: "Bibliografía básica oficial. Capítulo de programación de bases de datos con JDBC.", url: "" }
      ],
      quiz: [
        { q: "En el Modelo 2 de una aplicación web Java, ¿qué papel cumple el servlet?", options: ["Vista", "Controlador", "Modelo", "Base de datos"], answer: 1, explain: "El servlet recibe la petición, invoca al modelo y reenvía a la JSP que hace de vista." },
        { q: "¿Cuántas instancias de un servlet crea normalmente el contenedor?", options: ["Una por petición", "Una por usuario", "Una sola, que atiende peticiones concurrentes en varios hilos", "Una por hilo del sistema operativo"], answer: 2, explain: "Por eso los atributos del servlet son compartidos entre peticiones y no deben guardar datos de un usuario concreto." },
        { q: "¿Qué ocurre con una página JSP la primera vez que se solicita?", options: ["Se interpreta línea a línea en cada petición", "El contenedor la traduce a un servlet y la compila", "Se envía tal cual al navegador", "Se convierte en una consulta SQL"], answer: 1, explain: "Una JSP es, en el fondo, un servlet generado automáticamente a partir del HTML con elementos dinámicos." },
        { q: "¿Por qué se usa PreparedStatement en lugar de concatenar valores en el SQL?", options: ["Porque es la única forma de hacer SELECT", "Porque separa los parámetros del código SQL, evitando la inyección SQL", "Porque no necesita conexión", "Porque devuelve objetos en lugar de filas"], answer: 1, explain: "Los parámetros se envían aparte y nunca se interpretan como SQL; además el gestor puede reutilizar el plan de la consulta." },
        { q: "¿Dónde debe guardarse el estado propio de un usuario entre peticiones?", options: ["En atributos estáticos del servlet", "En atributos de instancia del servlet", "En la sesión (HttpSession) o en la base de datos", "En variables de la JSP"], answer: 2, explain: "La sesión asocia datos a cada usuario; los atributos del servlet los compartirían todos." },
        { q: "¿Para qué sirve setAutoCommit(false) en JDBC?", options: ["Para hacer la conexión de solo lectura", "Para agrupar varias sentencias en una transacción que se confirma con commit() o se deshace con rollback()", "Para cerrar la conexión automáticamente", "Para desactivar los PreparedStatement"], answer: 1, explain: "Con autocommit cada sentencia se confirma sola; desactivarlo permite que una transferencia de dos pasos sea todo o nada." }
      ]
    }
  ]
});
