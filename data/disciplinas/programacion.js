/* ============================================================
   Disciplina — Programación avanzada
   Alineada a la actividad obligatoria "Programación Avanzada"
   del PPCIC-UNAM (Tomo II, pp. 12-15).
   ============================================================ */
window.CURRICULUM = window.CURRICULUM || { meta: {}, disciplines: [] };
window.CURRICULUM.disciplines.push({
  id: "programacion",
  name: "Programación avanzada",
  short: "Programación",
  icon: "⌨️",
  color: "#f0a35e",
  blurb: "Cómo se ejecuta un programa, cómo se diseña con objetos y cómo se coordinan varios hilos y procesos. Es el puente entre escribir código y construir sistemas que funcionan a escala.",
  why: "Es una de las cuatro materias básicas obligatorias del PPCIC y la base de casi todo lo demás: sin modelo de ejecución no se entiende el rendimiento; sin objetos no se entiende el diseño de software; sin concurrencia no se entienden los sistemas distribuidos. En el examen aparecen conceptos, trazas y cálculos sencillos de tiempos y concurrencia.",
  guide: "No memorices definiciones: aprende a leer un programa y decir qué hace, cuánto tarda y qué puede fallar. Empieza por el modelo de ejecución; sigue con objetos; termina con hilos y cliente-servidor.",
  route: [
    { title: "Modelo de ejecución", detail: "Compilado, interpretado, JIT y declarativo. La primera decisión que explica el rendimiento." },
    { title: "Objetos y encapsulamiento", detail: "Clases, instancias e invariantes. Por qué un objeto no es una estructura con funciones." },
    { title: "Herencia y polimorfismo", detail: "Sustitución, despacho dinámico e interfaces. Dónde está el costo real." },
    { title: "Genéricos, colecciones y excepciones", detail: "El kit de herramientas del lenguaje: tipos parametrizados, iteradores y errores." },
    { title: "Concurrencia", detail: "Hilos, carreras, cerrojos y bloqueos. Las fórmulas que cuantifican el paralelismo." },
    { title: "Cliente-servidor y web", detail: "Sockets, RPC, HTTP, MVC y bases de datos. Cómo se conecta todo." }
  ],
  modules: [
    {
      id: "prg-m1",
      title: "Del código a la ejecución: lenguajes, compiladores e intérpretes",
      level: "base",
      hours: 5,
      objectives: [
        "Distinguir lenguajes compilados, interpretados, de script, declarativos y visuales por su modelo de ejecución.",
        "Describir las fases de un compilador y qué error detecta cada una.",
        "Calcular el punto de equilibrio entre compilar e interpretar un programa que se ejecuta varias veces.",
        "Explicar qué aporta una máquina virtual con compilación JIT y por qué el rendimiento depende del calentamiento."
      ],
      lesson: `
<h4>Qué significa ejecutar un programa</h4>
<p>Un programa es una descripción de una computación. Para que esa descripción se convierta en acciones sobre el hardware hace falta un <strong>modelo de ejecución</strong>: alguien tiene que decidir qué significa cada construcción y en qué orden se evalúa. Ese «alguien» es el compilador, el intérprete o una combinación de ambos. Casi todas las diferencias prácticas entre lenguajes —velocidad, portabilidad, facilidad para probar— nacen de esa decisión y no de la sintaxis.</p>
<p>Hay dos preguntas distintas que conviene no mezclar. La primera es <strong>qué puede expresar</strong> el lenguaje: su semántica y su sistema de tipos. La segunda es <strong>cómo se ejecuta</strong>: quién traduce y cuándo. Un lenguaje puede ser muy expresivo y ejecutarse lento, o ser limitado y ejecutarse rápido. El examen suele preguntar por la segunda.</p>

<h4>Cinco familias y su modelo de ejecución</h4>
<table>
  <tr><th>Familia</th><th>Quién traduce</th><th>Cuándo</th><th>Ventaja típica</th><th>Coste típico</th></tr>
  <tr><td><strong>Compilado</strong> (C, C++, Rust, Go)</td><td>Un compilador, antes de ejecutar</td><td>Una vez, en la máquina de desarrollo o de despliegue</td><td>Velocidad y control del hardware</td><td>El binario depende de la plataforma; el ciclo de edición es más lento</td></tr>
  <tr><td><strong>Interpretado</strong> (Python, Ruby, PHP)</td><td>Un intérprete, en cada ejecución</td><td>Mientras corre el programa</td><td>Portabilidad y desarrollo rápido</td><td>El intérprete repite trabajo en cada corrida</td></tr>
  <tr><td><strong>De script</strong> (Bash, JavaScript, Lua)</td><td>Un intérprete integrado en otro programa</td><td>Al cargar el script</td><td>Automatizar y extender un anfitrión</td><td>Menos control y menos herramientas de tipado</td></tr>
  <tr><td><strong>Declarativo</strong> (SQL, Prolog, HTML+CSS)</td><td>Un motor que decide el cómo</td><td>Al plantear la consulta</td><td>Se describe el resultado, no el algoritmo</td><td>Menos control sobre el rendimiento; el motor puede elegir mal</td></tr>
  <tr><td><strong>Visual</strong> (LabVIEW, Simulink)</td><td>Un entorno que genera o interpreta un grafo</td><td>Al compilar o simular el diagrama</td><td>Modelar sistemas físicos y de datos</td><td>Poca abstracción para lógica general</td></tr>
</table>
<p>Las fronteras son porosas. JavaScript nació como lenguaje de script y hoy tiene compiladores JIT muy agresivos. Python puede compilar a bytecode y usar extensiones en C. Lo que importa es identificar <strong>dónde se paga la traducción</strong>: antes de ejecutar, en cada ejecución o durante la ejecución.</p>

<h4>El recorrido de un compilador</h4>
<p>Un compilador transforma texto en código ejecutable pasando por etapas encadenadas. Cada etapa detecta una clase distinta de error, y eso es exactamente lo que suele preguntarse.</p>
<ol>
  <li><strong>Análisis léxico.</strong> Convierte caracteres en unidades con significado (<em>tokens</em>): identificadores, números, operadores. Detecta caracteres ilegales y tokens mal formados.</li>
  <li><strong>Análisis sintáctico.</strong> Comprueba que los tokens forman frases válidas según la gramática. Detecta paréntesis sin cerrar, expresiones incompletas y estructuras mal anidadas.</li>
  <li><strong>Análisis semántico.</strong> Comprueba tipos, declaraciones y ámbitos. Detecta usar una variable no declarada, sumar un texto a un número o llamar a una función con argumentos incompatibles.</li>
  <li><strong>Representación intermedia y optimización.</strong> El programa se convierte en una estructura independiente del hardware y se simplifica: propagación de constantes, eliminación de código muerto, reorganización de bucles.</li>
  <li><strong>Generación de código y enlace.</strong> Se emiten instrucciones para una arquitectura concreta y se resuelven las referencias a bibliotecas.</li>
</ol>
<p>Ejemplo mínimo. La expresión <code>x = a + b * 2</code> se tokeniza como <code>[x] [=] [a] [+] [b] [*] [2]</code>; el analizador sintáctico construye un árbol donde la multiplicación cuelga de la suma, porque <code>*</code> tiene mayor precedencia; el análisis semántico comprueba que <code>a</code>, <code>b</code> y <code>x</code> existen y que sus tipos permiten la operación; la optimización puede convertir <code>b * 2</code> en un desplazamiento si el tipo es entero.</p>

<h4>Compilar o interpretar: el punto de equilibrio</h4>
<p>Supongamos que un programa se ejecuta <code>n</code> veces. Compilar tiene un coste fijo <code>C</code> (una sola vez). Interpretar tiene un coste <code>I</code> por ejecución. El programa compilado tarda <code>R</code> por ejecución. Entonces:</p>
<pre><code>T_interpretado(n) = n · I
T_compilado(n)    = C + n · R</code></pre>
<p>El punto de equilibrio es el valor de <code>n</code> donde ambos tiempos coinciden:</p>
<pre><code>n · I = C + n · R
n · (I - R) = C
n* = C / (I - R)        (válido solo si I &gt; R)</code></pre>
<div class="callout"><div class="ct">De dónde sale</div><p>No es una fórmula mágica: se igualan los dos costes totales y se despeja <code>n</code>. La condición <code>I &gt; R</code> dice algo obvio pero importante: compilar solo compensa si el programa compilado es realmente más rápido por ejecución. Si <code>R ≥ I</code>, el compilado nunca gana.</p></div>
<p>Ejemplo numérico. Sea <code>C = 1,8 s</code>, <code>I = 0,45 s</code> y <code>R = 0,10 s</code>:</p>
<pre><code>n* = 1,8 / (0,45 - 0,10) = 1,8 / 0,35 ≈ 5,14</code></pre>
<p>Como <code>n</code> es entero, a partir de la <strong>sexta</strong> ejecución conviene compilar. Comprobación: con 5 ejecuciones, interpretar cuesta 2,25 s y compilar 1,8 + 0,5 = 2,3 s; con 6, interpretar cuesta 2,70 s y compilar 2,4 s. La diferencia en el punto exacto es pequeña, pero el razonamiento es el que se evalúa.</p>

<h4>Máquinas virtuales y compilación JIT</h4>
<p>Java no es puramente compilado ni puramente interpretado. El código fuente se compila a <strong>bytecode</strong>, un lenguaje intermedio portable. Al ejecutarse, la máquina virtual (JVM) interpreta el bytecode y, cuando detecta que un método se usa mucho (<em>hot method</em>), lo compila a código nativo con un compilador <strong>JIT</strong> (<em>just in time</em>). El resultado es un modelo híbrido:</p>
<pre><code>T(n) ≈ arranque + n · (I_bytecode durante el calentamiento)
                   + (n - n_caliente) · R_nativo</code></pre>
<p>Esto explica dos fenómenos que aparecen en la práctica. Primero, el <strong>calentamiento</strong>: un programa Java recién arrancado es más lento que uno que lleva minutos ejecutándose, porque el JIT todavía no ha compilado los métodos calientes. Segundo, la <strong>portabilidad</strong>: el mismo bytecode corre en cualquier JVM, aunque el rendimiento final dependa de la implementación.</p>
<blockquote><p>El bytecode no es lo que hace rápido a Java. Lo hace rápido el JIT, que puede optimizar con información que un compilador estático no tiene: qué ramas se toman de verdad, qué tipos llegan a un punto del programa y qué métodos se invocan.</p></blockquote>

<h4>Lenguajes declarativos: describir el qué, no el cómo</h4>
<p>En un lenguaje imperativo se escribe el algoritmo: recorrer, acumular, actualizar. En uno declarativo se describe el resultado y el motor decide cómo obtenerlo. SQL es el ejemplo canónico: <code>SELECT nombre FROM alumnos WHERE promedio &gt; 8</code> no dice si hay que recorrer la tabla, usar un índice o paralelizar; eso lo decide el optimizador de consultas. Prolog lleva la idea más lejos: se declaran hechos y reglas, y el motor busca una demostración.</p>
<p>La ventaja es la productividad y la independencia del algoritmo. El riesgo es que el rendimiento queda fuera de control: una consulta escrita de forma equivalente puede tardar milisegundos o minutos según el plan elegido. Por eso los lenguajes declarativos suelen venir con herramientas para inspeccionar el plan de ejecución.</p>

<h4>El mismo cálculo en tres modelos</h4>
<pre><code># Python: intérprete, tipado dinámico
suma = sum(x * x for x in range(10_000_000))

// C: compilado, tipado estático
long suma = 0;
for (long i = 0; i &lt; 10000000; i++) suma += i * i;

-- SQL: declarativo, el motor decide el recorrido
SELECT SUM(x * x) FROM numeros WHERE x &lt; 10000000;</code></pre>
<p>Los tres expresan lo mismo. En Python, el intérprete ejecuta el bucle y comprueba tipos en cada iteración. En C, el compilador genera un bucle de instrucciones máquina y el tipo se fija antes de ejecutar. En SQL, el usuario declara la agregación y el optimizador decide si conviene recorrer la tabla, usar un índice o repartir el trabajo. Ninguno es «mejor» en abstracto: depende de si priorizas desarrollo, control o productividad.</p>

<h4>Qué se pregunta en el examen</h4>
<ul>
  <li>Identificar qué fase del compilador detecta un error concreto.</li>
  <li>Calcular el punto de equilibrio compilar/interpetar y saber interpretarlo.</li>
  <li>Explicar por qué el bytecode es portable y por qué el JIT mejora el rendimiento con el tiempo.</li>
  <li>Distinguir un lenguaje declarativo de uno imperativo por lo que el programador especifica.</li>
</ul>
      `,
      keyPoints: [
        "Compilar paga un coste fijo una vez; interpretar paga un coste variable en cada ejecución.",
        "El punto de equilibrio n* = C/(I−R) se obtiene igualando los dos costes totales.",
        "El bytecode aporta portabilidad; el JIT aporta velocidad y necesita calentamiento.",
        "Cada fase del compilador detecta una clase distinta de error: léxico, sintáctico, semántico.",
        "En un lenguaje declarativo el motor elige el algoritmo; en uno imperativo lo elige el programador."
      ],
      traps: [
        "Decir que Java es interpretado o compilado sin matizar: es bytecode interpretado y compilado JIT en caliente.",
        "Usar n* = C/(I−R) sin comprobar que I > R; si el compilado no es más rápido por ejecución, no existe punto de equilibrio.",
        "Confundir el análisis sintáctico con el semántico: los paréntesis mal cerrados son sintaxis; una variable no declarada es semántica."
      ],
      resources: [
        { type: "libro", title: "Compilers: Principles, Techniques and Tools", author: "Aho, Lam, Sethi y Ullman", note: "El texto clásico del dragón. Capítulos 1-3 para fases, análisis léxico y sintáctico.", url: "" },
        { type: "libro", title: "The Practice of Programming", author: "Kernighan y Pike", note: "Corto y excelente para entender qué hace legible y mantenible un programa, más allá del lenguaje.", url: "" },
        { type: "libro", title: "Code Complete", author: "Steve McConnell", note: "Referencia práctica de construcción de software: tipos, control de flujo, pruebas y calidad.", url: "" },
        { type: "video", title: "Compilers (clases de Alex Aiken)", author: "Stanford CS143", note: "Recorrido completo por las fases de un compilador con ejemplos concretos.", url: "" }
      ],
      quiz: [
        { q: "Un programa tarda 3 s en compilarse, 1 s en interpretarse por ejecución y 0,25 s por ejecución una vez compilado. ¿A partir de qué ejecución conviene compilar?", options: ["A partir de la 3.ª", "A partir de la 4.ª", "A partir de la 5.ª", "Nunca, porque I &gt; R"], answer: 2, explain: "n* = 3/(1 − 0,25) = 4. En la 4.ª los tiempos empatan (4 s); a partir de la 5.ª el compilado es más rápido (4,25 s frente a 5 s)." },
        { q: "¿Qué ventaja principal aporta que Java se compile a bytecode en lugar de directamente a código máquina?", options: ["Que el programa se ejecuta siempre más rápido", "Que el mismo bytecode puede ejecutarse en cualquier JVM sin recompilar", "Que desaparece el recolector de basura", "Que el código fuente deja de ser necesario"], answer: 1, explain: "El bytecode es un objetivo portable; la JVM lo traduce a la arquitectura concreta. La velocidad la aporta el JIT, no la portabilidad." },
        { q: "¿Por qué un programa Java suele ser más lento en los primeros segundos que después?", options: ["Porque la JVM interpreta el bytecode hasta que el JIT compila los métodos calientes", "Porque el disco está ocupado", "Porque el bytecode se corrompe al inicio", "Porque el recolector de basura no funciona al principio"], answer: 0, explain: "El JIT necesita observar la ejecución para detectar métodos calientes; durante ese calentamiento el código corre interpretado o poco optimizado." },
        { q: "Un error por usar una variable que no ha sido declarada, ¿en qué fase se detecta?", options: ["Análisis léxico", "Análisis sintáctico", "Análisis semántico", "Generación de código"], answer: 2, explain: "La forma de la frase es válida (sintaxis), pero el nombre no está declarado en el ámbito: es una comprobación semántica." },
        { q: "¿Qué caracteriza a un lenguaje declarativo?", options: ["Que obliga a escribir el algoritmo paso a paso", "Que el programador describe el resultado y el motor decide cómo obtenerlo", "Que no puede optimizarse", "Que se ejecuta siempre mediante un intérprete"], answer: 1, explain: "SQL y Prolog son ejemplos: se declara el resultado o las reglas y el motor de consultas o de inferencia elige el procedimiento." }
      ]
    },
    {
      id: "prg-m2",
      title: "Objetos desde cero: clases, instancias e invariantes",
      level: "base",
      hours: 5,
      objectives: [
        "Explicar la diferencia entre clase, objeto, estado, comportamiento e identidad.",
        "Leer un diagrama de clases UML y pasar de él a código.",
        "Diseñar una clase que proteja una invariante mediante encapsulamiento.",
        "Distinguir miembros de instancia y miembros estáticos, y justificar cuándo usar cada uno."
      ],
      lesson: `
<h4>El problema que resuelve la orientación a objetos</h4>
<p>Un programa grande maneja muchos datos que deben mantenerse coherentes entre sí. Si el estado se representa con variables sueltas, cualquier parte del código puede modificarlo y romper una regla sin que nadie lo note. La orientación a objetos propone agrupar <strong>datos y operaciones</strong> en una misma unidad y controlar el acceso al estado: el objeto es el único responsable de mantener sus datos válidos.</p>
<p>La idea central no es «usar clases» sino <strong>proteger invariantes</strong>. Una invariante es una condición que debe cumplirse siempre que el objeto esté en reposo. En una cuenta bancaria, por ejemplo, el saldo no puede ser negativo si el producto no permite sobregiros. Si el saldo es un campo público, cualquier código puede violar la regla. Si solo se modifica mediante operaciones que la comprueban, la regla se conserva.</p>

<h4>Clase, objeto, estado y comportamiento</h4>
<p>Una <strong>clase</strong> es un molde: define qué datos tendrá cada instancia y qué operaciones podrá realizar. Un <strong>objeto</strong> es una instancia concreta de ese molde, con su propio estado y su propia identidad. Dos cuentas pueden tener el mismo saldo y seguir siendo objetos distintos.</p>
<table>
  <tr><th>Concepto</th><th>Qué es</th><th>Ejemplo</th></tr>
  <tr><td><strong>Clase</strong></td><td>Definición del tipo</td><td><code>CuentaBancaria</code></td></tr>
  <tr><td><strong>Objeto</strong></td><td>Instancia concreta</td><td>la cuenta de Ana</td></tr>
  <tr><td><strong>Estado</strong></td><td>Valores de sus atributos en un momento</td><td>saldo = 1500, titular = "Ana"</td></tr>
  <tr><td><strong>Comportamiento</strong></td><td>Operaciones que puede realizar</td><td>depositar(200), retirar(100)</td></tr>
  <tr><td><strong>Identidad</strong></td><td>Qué distingue un objeto de otro aunque tengan el mismo estado</td><td>dos cuentas con saldo 0 son cuentas distintas</td></tr>
</table>

<h4>UML: el plano antes del código</h4>
<p>UML (<em>Unified Modeling Language</em>) es una notación para describir el diseño antes de programarlo. Un diagrama de clases muestra cada clase como una caja con tres compartimentos: nombre, atributos y métodos. Las relaciones se anotan con líneas:</p>
<ul>
  <li><strong>Asociación</strong>: una clase conoce a otra (<code>Cliente</code> tiene <code>Cuenta</code>).</li>
  <li><strong>Composición</strong>: la parte no existe sin el todo (un <code>Pedido</code> compone <code>LíneaPedido</code>).</li>
  <li><strong>Herencia</strong>: una clase es un caso particular de otra (<code>CuentaAhorro</code> es una <code>CuentaBancaria</code>).</li>
  <li><strong>Dependencia</strong>: una clase usa a otra de forma temporal (un método recibe un <code>Informe</code>).</li>
</ul>
<p>La notación importa menos que la pregunta que obliga a responder: <strong>quién conoce a quién y quién es responsable de qué</strong>. Un diseño con muchas flechas cruzadas suele indicar responsabilidades mal repartidas.</p>

<h4>Encapsulamiento e invariantes</h4>
<p>Encapsular no es «poner <code>private</code> en todo». Es decidir qué estado se expone y bajo qué reglas. La forma más útil de razonarlo es con <strong>contratos</strong>: cada operación pública tiene una precondición (lo que debe cumplirse para llamarla) y una poscondición (lo que garantiza). La invariante debe cumplirse antes y después de cada operación pública:</p>
<pre><code>{ I ∧ Pre }  operación  { I ∧ Post }</code></pre>
<div class="callout"><div class="ct">De dónde sale</div><p>Esta notación es la <em>tripleta de Hoare</em>. No es una fórmula para calcular un número: es una regla de razonamiento. Si consigues demostrar que partiendo de la invariante <code>I</code> y la precondición, la operación termina con <code>I</code> y la poscondición, entonces ningún usuario de la clase puede romper el estado válido. El encapsulamiento es lo que hace la demostración posible, porque impide que el exterior modifique el estado saltándose el contrato.</p></div>
<p>Ejemplo. En una cuenta sin sobregiro, la invariante es <code>saldo ≥ 0</code>. El método <code>retirar(monto)</code> tiene precondición <code>monto &gt; 0 ∧ saldo ≥ monto</code> y poscondición <code>saldo' = saldo − monto</code>. Si el saldo es privado y la única forma de cambiarlo es <code>retirar</code>, la invariante se conserva. Si el saldo es público, la demostración se rompe en la primera línea de código ajeno que haga <code>cuenta.saldo = -100</code>.</p>

<h4>Java: una cuenta que protege su estado</h4>
<pre><code>public class CuentaBancaria {
    private final String titular;
    private long saldo;              // en centavos, para evitar errores de redondeo

    public CuentaBancaria(String titular, long saldoInicial) {
        if (titular == null || titular.isBlank())
            throw new IllegalArgumentException("titular requerido");
        if (saldoInicial &lt; 0)
            throw new IllegalArgumentException("saldo inicial negativo");
        this.titular = titular;
        this.saldo = saldoInicial;
    }

    public void depositar(long monto) {
        if (monto &lt;= 0) throw new IllegalArgumentException("monto &lt;= 0");
        saldo += monto;
    }

    public void retirar(long monto) {
        if (monto &lt;= 0 || monto &gt; saldo)
            throw new IllegalStateException("fondos insuficientes");
        saldo -= monto;
    }

    public long getSaldo() { return saldo; }
}</code></pre>
<p>Observa tres decisiones de diseño. El saldo se guarda en centavos para no acumular errores de coma flotante. El constructor valida antes de asignar, de modo que no puede existir una cuenta inválida. Y no hay <code>setSaldo</code>: el estado solo cambia mediante operaciones con sentido de negocio. Ese último punto es la diferencia entre un objeto y un contenedor de datos.</p>

<h4>Miembros de instancia y miembros estáticos</h4>
<p>Un miembro de instancia pertenece a cada objeto: cada cuenta tiene su saldo. Un miembro estático pertenece a la clase: existe una sola copia compartida. Los métodos estáticos no pueden acceder a <code>this</code> porque no hay instancia. Se usan para utilidades sin estado (conversiones, validaciones, fábricas) y para constantes compartidas.</p>
<pre><code>public class CuentaBancaria {
    private static long cuentasCreadas = 0;   // compartido por todas las instancias

    public CuentaBancaria(...) {
        ...
        cuentasCreadas++;
    }

    public static long totalCuentas() { return cuentasCreadas; }
}</code></pre>
<p>El contador compartido introduce un problema que se estudia en el módulo de concurrencia: si dos hilos crean cuentas a la vez, <code>cuentasCreadas++</code> puede perder incrementos. Un miembro estático mutable es estado global disfrazado.</p>

<h4>Python: la misma idea sin modificadores de acceso</h4>
<pre><code>class CuentaBancaria:
    def __init__(self, titular: str, saldo_inicial: int = 0):
        if not titular:
            raise ValueError("titular requerido")
        if saldo_inicial &lt; 0:
            raise ValueError("saldo inicial negativo")
        self._titular = titular
        self._saldo = saldo_inicial

    def depositar(self, monto: int) -&gt; None:
        if monto &lt;= 0:
            raise ValueError("monto &lt;= 0")
        self._saldo += monto

    def retirar(self, monto: int) -&gt; None:
        if monto &lt;= 0 or monto &gt; self._saldo:
            raise ValueError("fondos insuficientes")
        self._saldo -= monto

    @property
    def saldo(self) -&gt; int:
        return self._saldo</code></pre>
<p>En Python el guion bajo es una convención, no una barrera: el lenguaje confía en el programador. La propiedad <code>@property</code> permite leer el saldo sin exponer un <em>setter</em>. La lección es que el encapsulamiento es una decisión de diseño; el modificador de acceso solo la hace cumplir.</p>

<h4>Errores de diseño que aparecen en el examen</h4>
<ul>
  <li><strong>Clase anémica</strong>: solo atributos y <em>getters/setters</em>; la lógica vive fuera. Es un contenedor de datos, no un objeto.</li>
  <li><strong>Estado público</strong>: cualquier código puede violar la invariante.</li>
  <li><strong>Constructor que permite objetos inválidos</strong>: validar después de crear obliga a recordar una llamada extra.</li>
  <li><strong>Estático mutable</strong>: se comparte entre hilos y entre pruebas, y produce fallos difíciles de reproducir.</li>
</ul>
      `,
      keyPoints: [
        "Una clase es un molde; un objeto es una instancia con estado, comportamiento e identidad propios.",
        "Encapsular sirve para proteger una invariante, no para cumplir una moda de estilo.",
        "El contrato de una operación se expresa como precondición, poscondición e invariante.",
        "Los miembros estáticos pertenecen a la clase y se comparten; los de instancia, a cada objeto.",
        "Un objeto debe poder validar su propio estado; si no, es una estructura de datos disfrazada."
      ],
      traps: [
        "Confundir clase con objeto: la clase no ocupa memoria por instancia ni tiene valores propios de los atributos de instancia.",
        "Creer que private basta: sin validaciones en los métodos, la invariante puede romperse igual.",
        "Usar static para evitar pasar parámetros: convierte el estado en global y rompe pruebas y concurrencia."
      ],
      resources: [
        { type: "libro", title: "Object-Oriented Analysis and Design with Applications", author: "Booch et al.", note: "El texto de referencia del curso oficial. Los primeros capítulos explican abstracción, encapsulamiento e invariantes.", url: "" },
        { type: "libro", title: "UML User Guide", author: "Booch, Rumbaugh y Jacobson", note: "Notación UML completa, con ejemplos de diagramas de clases y relaciones.", url: "" },
        { type: "libro", title: "Effective Java", author: "Joshua Bloch", note: "Reglas concretas sobre constructores, inmutabilidad, equals/hashCode y diseño de clases.", url: "" },
        { type: "video", title: "Object-Oriented Programming (clases)", author: "MIT 6.031 / Software Construction", note: "Enfoque en contratos, invariantes y pruebas; útil para conectar diseño con verificación.", url: "" }
      ],
      quiz: [
        { q: "¿Cuál es la diferencia esencial entre una clase y un objeto?", options: ["La clase se ejecuta y el objeto no", "La clase es la definición del tipo; el objeto es una instancia concreta con su propio estado", "El objeto es un archivo y la clase una carpeta", "No hay diferencia en Java"], answer: 1, explain: "La clase describe atributos y métodos; cada objeto materializa esa descripción con valores propios y una identidad distinta." },
        { q: "Una clase Cuenta declara saldo como private y no ofrece ningún método para modificarlo. ¿Qué se pierde?", options: ["Nada, sigue siendo encapsulamiento", "La posibilidad de cambiar el saldo de forma controlada; el estado queda congelado", "La herencia", "El polimorfismo"], answer: 1, explain: "Encapsular no es ocultar por ocultar: hace falta una interfaz pública que permita las operaciones válidas. Sin ella, el objeto no puede cumplir su función." },
        { q: "¿Qué expresa la tripleta {I ∧ Pre} operación {I ∧ Post}?", options: ["Un cálculo de complejidad", "Que si se parte de la invariante y la precondición, la operación termina conservando la invariante y cumpliendo la poscondición", "Que la operación siempre termina", "Que el estado es público"], answer: 1, explain: "Es la regla de Hoare para razonar sobre corrección: la invariante debe sobrevivir a cada operación pública." },
        { q: "¿Cuándo tiene sentido declarar un método como static?", options: ["Cuando necesita acceder al estado de cada objeto", "Cuando no depende de ninguna instancia, como una utilidad o una fábrica", "Cuando se quiere sobrescribir en una subclase", "Cuando el método es privado"], answer: 1, explain: "Un método estático no recibe this y no puede leer atributos de instancia; sirve para lógica independiente del objeto." },
        { q: "¿Por qué es peligroso un contador static mutable en un programa concurrente?", options: ["Porque ocupa demasiada memoria", "Porque todas las instancias comparten el mismo valor y los incrementos pueden pisarse entre hilos", "Porque impide la herencia", "Porque el compilador lo optimiza mal siempre"], answer: 1, explain: "Es estado global compartido: sin sincronización, dos hilos pueden leer el mismo valor y perder una actualización." }
      ]
    },
    {
      id: "prg-m3",
      title: "Herencia, polimorfismo e interfaces",
      level: "intermedio",
      hours: 5,
      objectives: [
        "Distinguir herencia, composición y dependencia, y elegir la relación adecuada.",
        "Explicar el despacho dinámico y el papel de la tabla virtual.",
        "Aplicar el principio de sustitución de Liskov con precondiciones y poscondiciones.",
        "Diferenciar sobrecarga, sobrescritura y ocultamiento de métodos."
      ],
      lesson: `
<h4>Por qué existe la herencia</h4>
<p>La herencia permite definir un tipo nuevo a partir de otro declarando que es un caso particular. La subclase hereda atributos y métodos y puede añadir o especializar comportamiento. La relación se lee como <strong>es un</strong>: un <code>CuentaAhorro</code> es una <code>CuentaBancaria</code>. Si la frase suena forzada, probablemente la relación correcta sea composición, no herencia.</p>
<p>La herencia resuelve dos problemas a la vez: reutilización de código y <strong>sustitución</strong>. El segundo es el importante. Si una función espera una <code>CuentaBancaria</code>, debe poder recibir cualquier subtipo sin cambiar su lógica. Esa promesa es lo que hace posible el polimorfismo.</p>

<h4>Polimorfismo y despacho dinámico</h4>
<p>Polimorfismo significa «muchas formas»: una misma llamada puede ejecutar implementaciones distintas según el tipo real del objeto. En Java, el método que se ejecuta se decide en tiempo de ejecución, no por el tipo declarado de la variable:</p>
<pre><code>CuentaBancaria c = new CuentaAhorro("Ana", 1000, 0.03);
c.retirar(100);        // se ejecuta la versión de CuentaAhorro, si la sobrescribe</code></pre>
<p>El compilador comprueba que <code>CuentaBancaria</code> tiene un método <code>retirar</code>; en ejecución se busca la implementación correspondiente al objeto real. Ese mecanismo se llama <strong>despacho dinámico</strong>.</p>
<h4>Cómo se implementa: la tabla virtual</h4>
<p>Cada clase con métodos sobrescribibles tiene una <strong>tabla virtual</strong> (vtable): un arreglo de punteros a las implementaciones que le corresponden. Cada objeto guarda un puntero a la tabla de su clase. Una llamada <code>c.retirar(100)</code> se traduce, aproximadamente, en:</p>
<pre><code>cargar el puntero a la vtable del objeto
cargar la entrada correspondiente a retirar
llamar a la dirección cargada</code></pre>
<div class="callout"><div class="ct">De dónde sale el coste</div><p>El despacho dinámico no es gratis, pero tampoco es caro: una carga adicional y una llamada indirecta. El coste real aparece en la <strong>predicción de saltos</strong>: si el procesador no sabe qué implementación vendrá, puede fallar la predicción y perder decenas de ciclos. Por eso los lenguajes con JIT intentan desvirtualizar llamadas cuando demuestran que solo hay una implementación posible en un punto del programa.</p></div>

<h4>Sobrecarga frente a sobrescritura</h4>
<table>
  <tr><th></th><th>Sobrecarga (<em>overload</em>)</th><th>Sobrescritura (<em>override</em>)</th></tr>
  <tr><td>Dónde</td><td>En la misma clase</td><td>En una subclase</td></tr>
  <tr><td>Qué cambia</td><td>La lista de parámetros</td><td>La implementación, manteniendo la firma</td></tr>
  <tr><td>Cuándo se decide</td><td>En compilación, por los tipos de los argumentos</td><td>En ejecución, por el tipo real del objeto</td></tr>
  <tr><td>Ejemplo</td><td><code>retirar(int)</code> y <code>retirar(int, String)</code></td><td><code>CuentaAhorro.retirar(int)</code> redefine el de la base</td></tr>
</table>
<p>Un error clásico es creer que cambiar el tipo de retorno basta para sobrescribir. No: la firma incluye nombre y parámetros, no el tipo de retorno. Otro error es confundir <em>overload</em> con <em>override</em> en preguntas de examen; la diferencia está en cuándo se resuelve la llamada.</p>

<h4>Clases abstractas e interfaces</h4>
<p>Una <strong>clase abstracta</strong> no puede instanciarse y puede mezclar métodos implementados con métodos abstractos. Sirve para factorizar comportamiento común. Una <strong>interfaz</strong> declara un contrato: qué métodos debe ofrecer un tipo, sin imponer cómo. En Java moderno las interfaces pueden tener métodos por defecto, pero la diferencia conceptual sigue siendo útil:</p>
<table>
  <tr><th></th><th>Clase abstracta</th><th>Interfaz</th></tr>
  <tr><td>Relación</td><td>Es un</td><td>Puede hacer / cumple el contrato</td></tr>
  <tr><td>Estado</td><td>Puede tener atributos de instancia</td><td>Tradicionalmente no</td></tr>
  <tr><td>Herencia</td><td>Una sola clase base</td><td>Múltiples interfaces</td></tr>
  <tr><td>Uso típico</td><td>Reutilizar una implementación parcial</td><td>Permitir varias capacidades independientes</td></tr>
</table>
<p>La regla práctica: si el tipo nuevo <strong>es</strong> una versión de otro y comparte estado, clase abstracta; si solo <strong>cumple un papel</strong> que otros tipos también pueden cumplir, interfaz.</p>

<h4>El principio de sustitución de Liskov</h4>
<p>Una subclase debe poder sustituir a su clase base sin romper el programa. Formalmente, si <code>S</code> es subtipo de <code>T</code>, para cada operación de <code>T</code> debe cumplirse:</p>
<pre><code>Pre_S(x) ⊇ Pre_T(x)        (la subclase no puede exigir más)
Post_S(x) ⊆ Post_T(x)      (la subclase no puede prometer menos)</code></pre>
<div class="callout"><div class="ct">De dónde sale</div><p>Si un cliente conoce el contrato de <code>T</code>, solo puede apoyarse en sus precondiciones y poscondiciones. Al recibir un <code>S</code>, cualquier exigencia adicional lo rompería; cualquier promesa más débil también. De ahí las inclusiones: las precondiciones se relajan y las poscondiciones se refuerzan, nunca al revés.</p></div>
<p>Ejemplo clásico de violación: una clase <code>Rectangulo</code> con <code>setAncho</code> y <code>setAlto</code>, y una subclase <code>Cuadrado</code> que fuerza que ancho y alto sean iguales. Un cliente que espera un rectángulo y cambia solo el ancho obtiene un resultado inesperado: la sustitución falla aunque la sintaxis sea correcta. La solución no es herencia sino composición o una interfaz común sin setters independientes.</p>

<h4>Composición frente a herencia</h4>
<p>La herencia acopla la subclase a los detalles de la base: un cambio en la base puede romperla. La composición («tiene un») es más flexible: el objeto delega en otro y se puede cambiar en tiempo de ejecución. El principio se resume en <strong>favorecer la composición sobre la herencia</strong>. Úsese herencia cuando la relación «es un» sea estable y el contrato de la base esté pensado para extenderse; en caso contrario, composición.</p>
<pre><code>// Composición: una cuenta tiene una política de comisión
class CuentaConComision {
    private final PoliticaComision politica;
    CuentaConComision(PoliticaComision p) { this.politica = p; }
    long comision(long monto) { return politica.calcular(monto); }
}</code></pre>
<p>La ventaja es que la política se puede sustituir sin crear una clase nueva por combinación, y las pruebas pueden inyectar una política falsa.</p>

<h4>Qué se evalúa</h4>
<ul>
  <li>Leer una jerarquía y determinar qué método se ejecuta con despacho dinámico.</li>
  <li>Identificar una violación de Liskov por precondiciones o poscondiciones.</li>
  <li>Elegir entre herencia, composición e interfaz para un diseño dado.</li>
  <li>Explicar el coste del despacho dinámico y qué es la vtable.</li>
</ul>
      `,
      keyPoints: [
        "La herencia expresa «es un» y promete sustitución; si no hay sustitución, no debería haber herencia.",
        "El despacho dinámico elige la implementación por el tipo real del objeto, no por el tipo declarado.",
        "La vtable convierte una llamada polimórfica en una carga de puntero y una llamada indirecta.",
        "Liskov: la subclase puede relajar precondiciones y reforzar poscondiciones, nunca lo contrario.",
        "Sobrecarga se resuelve en compilación; sobrescritura, en ejecución."
      ],
      traps: [
        "Confundir override con overload: misma firma y distinta clase es override; mismo nombre y distintos parámetros es overload.",
        "Usar herencia solo para reutilizar código aunque no exista relación «es un».",
        "Creer que una subclase puede exigir más que la base sin romper a los clientes: eso viola Liskov."
      ],
      resources: [
        { type: "libro", title: "Effective Java", author: "Joshua Bloch", note: "Capítulos sobre composición frente a herencia, interfaces y diseño de jerarquías.", url: "" },
        { type: "libro", title: "Design Patterns", author: "Gamma, Helm, Johnson y Vlissides", note: "Los patrones clásicos muestran cuándo la composición resuelve lo que la herencia complica.", url: "" },
        { type: "libro", title: "Object-Oriented Analysis and Design with Applications", author: "Booch et al.", note: "Relaciones UML y principio de sustitución con ejemplos de diseño.", url: "" },
        { type: "video", title: "Polymorphism and Dynamic Dispatch", author: "Curso de estructuras de datos (MIT/Stanford)", note: "Explica la vtable y el despacho con diagramas de memoria.", url: "" }
      ],
      quiz: [
        { q: "¿Qué decide qué implementación de un método sobrescrito se ejecuta en Java?", options: ["El tipo declarado de la variable", "El tipo real del objeto en tiempo de ejecución", "El orden de los métodos en el archivo", "El modificador private"], answer: 1, explain: "El compilador valida contra el tipo declarado, pero el despacho dinámico usa la clase real del objeto." },
        { q: "¿Cuál es la diferencia entre sobrecarga y sobrescritura?", options: ["Son sinónimos", "La sobrecarga cambia parámetros en la misma clase y se resuelve al compilar; la sobrescritura redefine la implementación en una subclase y se resuelve al ejecutar", "La sobrescritura solo existe en Python", "La sobrecarga requiere herencia"], answer: 1, explain: "La firma distingue ambos casos, y también el momento en que se elige la implementación." },
        { q: "Una subclase impone una precondición más estricta que su clase base. ¿Qué principio viola?", options: ["Encapsulamiento", "Sustitución de Liskov", "Abstracción", "Cohesión"], answer: 1, explain: "Un cliente que solo conoce el contrato de la base puede llamar en casos que la subclase ya no acepta; la sustitución se rompe." },
        { q: "¿Para qué sirve una tabla virtual (vtable)?", options: ["Para guardar los atributos estáticos", "Para resolver en ejecución qué implementación de un método corresponde al objeto", "Para compilar más rápido", "Para evitar la herencia"], answer: 1, explain: "Cada objeto apunta a la tabla de su clase; la entrada del método contiene la dirección de la implementación correcta." },
        { q: "¿Cuándo es preferible la composición a la herencia?", options: ["Cuando la relación «es un» es fuerte y estable", "Cuando solo se quiere reutilizar comportamiento y la relación no es de especialización", "Cuando la clase base tiene muchos métodos privados", "Siempre es preferible la herencia"], answer: 1, explain: "La composición evita acoplar la subclase a los detalles de la base y permite cambiar el comportamiento en ejecución." }
      ]
    },
    {
      id: "prg-m4",
      title: "Genéricos, colecciones, iteradores y excepciones",
      level: "intermedio",
      hours: 5,
      objectives: [
        "Explicar qué problema resuelven los tipos genéricos y qué es el borrado de tipos.",
        "Elegir la colección adecuada según el patrón de acceso y justificar su coste.",
        "Derivar el coste amortizado del crecimiento de un arreglo dinámico.",
        "Diseñar un manejo de errores con excepciones comprobadas y no comprobadas."
      ],
      lesson: `
<h4>El problema: colecciones sin tipos</h4>
<p>Antes de los genéricos, una lista guardaba referencias a <code>Object</code>. Cualquier cosa cabía y el compilador no podía impedir mezclar tipos. El error aparecía en ejecución, lejos de su causa:</p>
<pre><code>List lista = new ArrayList();
lista.add("hola");
lista.add(42);
String s = (String) lista.get(1);   // ClassCastException en ejecución</code></pre>
<p>Los genéricos trasladan esa comprobación al compilador: <code>List&lt;String&gt;</code> solo acepta cadenas y <code>get</code> devuelve <code>String</code> sin conversión explícita. El error se detecta antes de ejecutar, que es siempre más barato.</p>

<h4>Cómo funcionan por dentro: borrado de tipos</h4>
<p>En Java, los genéricos se implementan por <strong>borrado</strong> (<em>type erasure</em>). El compilador comprueba los tipos y luego elimina los parámetros: <code>List&lt;String&gt;</code> y <code>List&lt;Integer&gt;</code> se convierten, en el bytecode, en el mismo <code>List</code>. Las conversiones necesarias se insertan automáticamente. Consecuencias prácticas:</p>
<ul>
  <li>No se puede hacer <code>new T()</code> ni <code>new T[]</code> sin información adicional.</li>
  <li>No se puede usar <code>instanceof List&lt;String&gt;</code>.</li>
  <li>Dos métodos que solo difieren en el parámetro genérico no pueden coexistir (misma firma tras el borrado).</li>
</ul>
<p>C# y C++ conservan la información de tipo en ejecución (reificación), lo que permite otras operaciones. La pregunta de examen típica es qué se pierde con el borrado, no cómo implementarlo.</p>

<h4>El kit de colecciones</h4>
<table>
  <tr><th>Interfaz</th><th>Implementaciones típicas</th><th>Acceso</th><th>Uso</th></tr>
  <tr><td><code>List</code></td><td>ArrayList, LinkedList</td><td>Por índice</td><td>Secuencia ordenada, permite duplicados</td></tr>
  <tr><td><code>Set</code></td><td>HashSet, TreeSet</td><td>Por pertenencia</td><td>Sin duplicados; TreeSet ordena</td></tr>
  <tr><td><code>Map</code></td><td>HashMap, TreeMap</td><td>Por clave</td><td>Asociación clave-valor</td></tr>
  <tr><td><code>Queue</code></td><td>ArrayDeque, PriorityQueue</td><td>Por extremos o prioridad</td><td>Colas, BFS, planificación</td></tr>
</table>
<table>
  <tr><th>Operación</th><th>ArrayList</th><th>LinkedList</th><th>HashMap</th><th>TreeMap</th></tr>
  <tr><td>Acceso por índice/clave</td><td>O(1)</td><td>O(n)</td><td>O(1) promedio</td><td>O(log n)</td></tr>
  <tr><td>Inserción al final</td><td>O(1) amortizado</td><td>O(1)</td><td>O(1) promedio</td><td>O(log n)</td></tr>
  <tr><td>Inserción en medio</td><td>O(n)</td><td>O(1) si ya se tiene el nodo</td><td>—</td><td>—</td></tr>
  <tr><td>Búsqueda</td><td>O(n)</td><td>O(n)</td><td>O(1) promedio</td><td>O(log n)</td></tr>
</table>

<h4>De dónde sale el O(1) amortizado del arreglo dinámico</h4>
<p>Un <code>ArrayList</code> guarda un arreglo interno. Cuando se llena, reserva uno más grande y copia los elementos. Si duplicara el tamaño en cada crecimiento, los tamaños sucesivos serían 1, 2, 4, 8, …, hasta <code>n</code>. El número total de copias para insertar <code>n</code> elementos es:</p>
<pre><code>1 + 2 + 4 + ... + n/2 + n  &lt;  2n</code></pre>
<div class="callout"><div class="ct">De dónde sale</div><p>La suma es una serie geométrica: <code>1 + 2 + 4 + … + 2^k = 2^(k+1) − 1</code>. Si <code>n = 2^k</code>, el total es <code>2n − 1</code>, que es O(n). Repartido entre las <code>n</code> inserciones, el coste medio es O(1). Por eso se dice <strong>amortizado</strong>: una inserción concreta puede costar O(n), pero la secuencia completa cuesta O(n).</p></div>
<p>Si en lugar de duplicar se creciera en una cantidad fija (por ejemplo, +10), la suma sería 10 + 20 + … + n = O(n²) y el coste amortizado sería O(n). La decisión de duplicar no es un detalle: es lo que hace viable la estructura.</p>

<h4>Iteradores</h4>
<p>Un iterador recorre una colección sin exponer su representación interna. El contrato habitual es <code>hasNext()</code> y <code>next()</code>; en Java, además, <code>remove()</code> opcional. El patrón permite que el mismo código recorra estructuras distintas:</p>
<pre><code>for (Iterator&lt;String&gt; it = lista.iterator(); it.hasNext(); ) {
    String s = it.next();
    if (s.isBlank()) it.remove();
}</code></pre>
<p>Muchos iteradores son <strong>fail-fast</strong>: si la colección se modifica fuera del iterador mientras se recorre, lanzan <code>ConcurrentModificationException</code>. No es un capricho: detectar la modificación evita resultados incoherentes. La solución correcta es usar el método <code>remove</code> del iterador, un iterador concurrente o recolectar los cambios y aplicarlos después.</p>

<h4>Excepciones: separar el camino feliz del error</h4>
<p>Una excepción es un objeto que representa una condición anómala. Se <strong>lanza</strong> con <code>throw</code> y se <strong>captura</strong> con <code>try/catch</code>. La jerarquía de Java distingue:</p>
<pre><code>Throwable
├── Error                 (fallos de la JVM: no se capturan normalmente)
└── Exception
    ├── RuntimeException  (no comprobadas: programación, p. ej. NullPointerException)
    └── otras             (comprobadas: E/S, SQL; el compilador obliga a tratarlas)</code></pre>
<table>
  <tr><th></th><th>Comprobada</th><th>No comprobada</th></tr>
  <tr><td>El compilador obliga</td><td>Sí: catch o throws</td><td>No</td></tr>
  <tr><td>Ejemplos</td><td>IOException, SQLException</td><td>NullPointerException, IllegalArgumentException</td></tr>
  <tr><td>Uso</td><td>Condiciones externas recuperables</td><td>Errores de programación o de contrato</td></tr>
</table>
<p>Buenas prácticas: capturar solo lo que se puede manejar; no silenciar con un <code>catch</code> vacío; envolver la causa para no perder la traza; usar <code>finally</code> o <em>try-with-resources</em> para liberar recursos. Un <code>finally</code> se ejecuta siempre, haya o no excepción, y es el lugar correcto para cerrar archivos y conexiones.</p>
<pre><code>try (var in = new FileInputStream("datos.bin")) {
    procesar(in);
} catch (IOException e) {
    throw new RuntimeException("no se pudo leer datos.bin", e);
}</code></pre>
<p><em>Try-with-resources</em> cierra automáticamente lo que implementa <code>AutoCloseable</code>, incluso si el cuerpo lanza una excepción. Es preferible a un <code>finally</code> manual porque no se olvida y maneja correctamente las excepciones suprimidas.</p>

<h4>Paquetes y módulos</h4>
<p>Un paquete agrupa clases relacionadas y evita colisiones de nombres. En Java, el paquete forma parte del nombre completo (<code>com.banco.modelo.Cuenta</code>) y determina la visibilidad por defecto. Los módulos (Java 9+) añaden una frontera explícita: declaran qué paquetes se exportan y de qué otros módulos dependen. La idea es la misma que en cualquier sistema de módulos: <strong>hacer explícitas las dependencias y ocultar los detalles internos</strong>.</p>
      `,
      keyPoints: [
        "Los genéricos mueven errores de tipo de la ejecución a la compilación.",
        "El borrado elimina los parámetros de tipo del bytecode: no existen en tiempo de ejecución.",
        "Duplicar el tamaño del arreglo da O(1) amortizado; crecer en cantidad fija da O(n²) total.",
        "Las excepciones comprobadas obligan a decidir; las no comprobadas señalan errores de programación.",
        "try-with-resources cierra recursos incluso si hay excepción."
      ],
      traps: [
        "Creer que List<String> y List<Integer> son tipos distintos en tiempo de ejecución: el borrado los iguala.",
        "Confundir el coste amortizado con el coste en el peor caso de una sola operación.",
        "Capturar Exception de forma genérica y silenciarla, perdiendo la causa del error."
      ],
      resources: [
        { type: "libro", title: "Core Java, Vol. II — Advanced Features", author: "Horstmann y Cornell", note: "Colecciones, genéricos, excepciones y concurrencia con ejemplos de Java moderno.", url: "" },
        { type: "libro", title: "Effective Java", author: "Joshua Bloch", note: "Reglas sobre genéricos, colecciones, excepciones y diseño de APIs.", url: "" },
        { type: "libro", title: "Java Generics and Collections", author: "Naftalin y Wadler", note: "Explica el borrado y sus consecuencias con rigor.", url: "" },
        { type: "video", title: "Java Collections Framework", author: "Tutorial oficial de Oracle / Java", note: "Recorrido por List, Set, Map e iteradores con ejemplos ejecutables.", url: "" }
      ],
      quiz: [
        { q: "¿Qué permite List<String> que no permitía List sin genéricos?", options: ["Guardar cualquier objeto", "Que el compilador rechace insertar un tipo incorrecto y evite conversiones manuales", "Ejecutar más rápido siempre", "Usar memoria estática"], answer: 1, explain: "La comprobación de tipos se adelanta a la compilación y get devuelve String sin cast explícito." },
        { q: "¿Qué consecuencia tiene el borrado de tipos en Java?", options: ["Que los genéricos son más rápidos", "Que no se puede hacer new T() ni instanceof List<String>", "Que desaparecen las interfaces", "Que no se pueden usar colecciones"], answer: 1, explain: "La información del parámetro de tipo no está disponible en ejecución; solo existe en el compilador." },
        { q: "Insertar n elementos en un ArrayList que duplica su capacidad al llenarse cuesta, en total:", options: ["O(n²)", "O(n log n)", "O(n)", "O(1) exacto siempre"], answer: 2, explain: "Las copias suman 1+2+4+…+n < 2n, por lo que el total es lineal y el coste amortizado por inserción es O(1)." },
        { q: "¿Cuál es la diferencia entre una excepción comprobada y una no comprobada?", options: ["Las comprobadas son más rápidas", "El compilador obliga a tratar o declarar las comprobadas; las no comprobadas no se exigen", "Las no comprobadas no existen en Java", "Las comprobadas solo ocurren en bases de datos"], answer: 1, explain: "Las comprobadas representan condiciones externas recuperables; las no comprobadas suelen ser errores de programación." },
        { q: "¿Por qué se recomienda try-with-resources frente a un finally manual?", options: ["Porque es más corto", "Porque cierra el recurso incluso si hay excepción y maneja correctamente las excepciones suprimidas", "Porque evita usar excepciones", "Porque funciona sin JVM"], answer: 1, explain: "El cierre automático no se olvida y conserva la excepción original aunque el cierre también falle." }
      ]
    },
    {
      id: "prg-m5",
      title: "Concurrencia: hilos, carreras y sincronización",
      level: "avanzado",
      hours: 6,
      objectives: [
        "Distinguir proceso e hilo y explicar qué comparten.",
        "Identificar una condición de carrera y diseñar una sección crítica correcta.",
        "Aplicar las condiciones de Coffman para diagnosticar un interbloqueo.",
        "Calcular speedup, eficiencia y ocupación con Amdahl y la ley de Little."
      ],
      lesson: `
<h4>Por qué la concurrencia es difícil</h4>
<p>Un programa secuencial tiene un único orden de ejecución. Un programa concurrente tiene varios hilos que avanzan a la vez y comparten memoria. El sistema operativo puede interrumpir un hilo en cualquier punto, así que el orden real de las operaciones no está determinado por el orden del código. Esa libertad es la fuente del rendimiento y también de los errores más difíciles de reproducir.</p>
<p>Un <strong>proceso</strong> tiene su propio espacio de memoria. Un <strong>hilo</strong> pertenece a un proceso y comparte con los demás hilos el montón y las variables globales, pero tiene su propia pila y su propio contador de programa. Compartir memoria abarata la comunicación y encarece la coordinación: dos hilos pueden leer y escribir la misma variable sin saberlo.</p>

<h4>Condiciones de carrera</h4>
<p>Una condición de carrera ocurre cuando el resultado depende del orden de acceso a datos compartidos. El ejemplo mínimo es un contador:</p>
<pre><code>contador++;   // no es una operación atómica: se descompone en tres pasos
// 1. leer contador en un registro
// 2. sumar 1
// 3. escribir el resultado en memoria</code></pre>
<p>Si dos hilos ejecutan la secuencia a la vez, puede ocurrir esta intercalación:</p>
<pre><code>Hilo A: lee 0
Hilo B: lee 0
Hilo A: escribe 1
Hilo B: escribe 1
Resultado: contador = 1, aunque hubo dos incrementos</code></pre>
<p>Se perdió una actualización. El fallo no es determinista: puede no aparecer nunca en una prueba y aparecer en producción bajo carga.</p>

<h4>Sección crítica y exclusión mutua</h4>
<p>Una <strong>sección crítica</strong> es el fragmento que accede a un recurso compartido. Una solución correcta debe cumplir tres propiedades:</p>
<ol>
  <li><strong>Exclusión mutua</strong>: como mucho un hilo está dentro a la vez.</li>
  <li><strong>Progreso</strong>: si nadie está dentro y alguien quiere entrar, debe poder hacerlo; no se bloquea por un hilo que no participa.</li>
  <li><strong>Espera acotada</strong>: un hilo que quiere entrar no puede esperar indefinidamente.</li>
</ol>
<p>Los cerrojos (<em>locks</em>) implementan exclusión mutua. En Java, <code>synchronized</code> adquiere el monitor del objeto y lo libera al salir, incluso si hay excepción:</p>
<pre><code>public synchronized void incrementar() {
    contador++;   // ahora la secuencia leer-modificar-escribir es atómica respecto a otros métodos sincronizados
}</code></pre>
<p>La granularidad importa. Sincronizar un método entero es correcto pero puede serializar más de lo necesario; sincronizar demasiado poco deja la carrera. La regla es proteger exactamente el invariante, ni más ni menos.</p>

<h4>Monitores, espera y notificación</h4>
<p>Un monitor combina un cerrojo con una condición de espera. <code>wait()</code> libera el cerrojo y duerme al hilo hasta que otro llama a <code>notify()</code> o <code>notifyAll()</code>. El patrón correcto siempre comprueba la condición en un bucle, porque el hilo puede despertar sin que la condición se cumpla:</p>
<pre><code>synchronized (cola) {
    while (cola.isEmpty()) cola.wait();
    return cola.remove();
}</code></pre>
<p>Usar <code>if</code> en lugar de <code>while</code> es un error clásico: los despertares espurios y la competencia entre varios consumidores pueden hacer que el hilo continúe sin datos.</p>

<h4>Interbloqueo</h4>
<p>Un interbloqueo ocurre cuando dos o más hilos esperan recursos que se poseen mutuamente. Las cuatro condiciones de Coffman deben cumplirse a la vez:</p>
<ol>
  <li><strong>Exclusión mutua</strong>: el recurso no se puede compartir.</li>
  <li><strong>Retención y espera</strong>: un hilo retiene un recurso mientras espera otro.</li>
  <li><strong>No apropiación</strong>: nadie puede quitarle el recurso a otro.</li>
  <li><strong>Espera circular</strong>: existe un ciclo de hilos esperando recursos de otros.</li>
</ol>
<p>La prevención más práctica es romper la espera circular: imponer un orden global de adquisición de cerrojos. Si todos los hilos adquieren A antes que B, el ciclo A→B→A es imposible. Otras estrategias son el timeout (con recuperación), la detección con grafo de espera o el diseño sin cerrojos.</p>

<h4>Fórmulas del rendimiento paralelo</h4>
<p>La ley de Amdahl parte de una fracción paralelizable <code>p</code> y un número de procesadores <code>N</code>. El tiempo con un solo procesador se normaliza a 1; la parte secuencial tarda <code>1−p</code> y la paralela tarda <code>p/N</code>:</p>
<pre><code>T(N) = (1 - p) + p/N
S(N) = T(1) / T(N) = 1 / ((1 - p) + p/N)
E(N) = S(N) / N</code></pre>
<div class="callout"><div class="ct">De dónde sale</div><p>La fórmula no es más que el tiempo total sumando la parte que no se puede repartir y la que sí. El límite cuando <code>N → ∞</code> es <code>1/(1−p)</code>: por muchas CPUs que se añadan, la parte secuencial fija el techo. La eficiencia <code>E</code> mide qué fracción del hardware se aprovecha; siempre es ≤ 1.</p></div>
<p>Ejemplo. Con <code>p = 0,90</code> y <code>N = 8</code>:</p>
<pre><code>S(8) = 1 / (0,10 + 0,90/8) = 1 / 0,2125 ≈ 4,71
E(8) = 4,71 / 8 ≈ 0,59  (59 %)</code></pre>
<p>Ocho núcleos producen menos de cinco veces la velocidad y se aprovechan al 59 %. Si la fracción secuencial fuera 0,10, el techo absoluto sería 10× por muchos núcleos que se añadieran.</p>
<p>Cuando el trabajo dentro de la sección crítica es una fracción <code>q</code> del total y está serializado por un cerrojo, el speedup máximo es <code>1/q</code>. Si el 5 % del tiempo se pasa dentro de una sección crítica protegida, ningún número de hilos superará 20×. Es Amdahl aplicado al cerrojo.</p>

<h4>Ley de Little</h4>
<p>Para un sistema estable, el número medio de elementos en el sistema <code>L</code>, la tasa de llegada <code>λ</code> y el tiempo medio en el sistema <code>W</code> cumplen:</p>
<pre><code>L = λ · W</code></pre>
<div class="callout"><div class="ct">De dónde sale</div><p>Si llegan <code>λ</code> elementos por segundo y cada uno permanece <code>W</code> segundos, el número medio presente es el producto. Es el mismo razonamiento que «coches por hora × horas en la carretera = coches en la carretera». No requiere suponer una distribución concreta; solo que el sistema esté en régimen estable.</p></div>
<p>Ejemplo. Un servidor recibe 200 peticiones por segundo y cada una tarda 0,25 s de media: <code>L = 200 × 0,25 = 50</code> peticiones en el sistema. Si el servidor solo puede atender 40 a la vez, la cola crecerá: la tasa de servicio es menor que la de llegada.</p>

<h4>Colas concurrentes y grupos de hilos</h4>
<p>En lugar de sincronizar a mano, suele usarse una estructura concurrente. <code>BlockingQueue</code> implementa el patrón productor-consumidor: el productor bloquea si la cola está llena y el consumidor si está vacía. Un <strong>grupo de hilos</strong> (<em>thread pool</em>) reutiliza un número fijo de hilos y evita el coste de crear uno por tarea. El tamaño óptimo depende de si la tarea es intensiva en CPU (≈ núcleos) o en E/S (puede ser mayor, porque los hilos pasan tiempo esperando).</p>
      `,
      keyPoints: [
        "Los hilos comparten memoria; los procesos no. Compartir abarata comunicar y encarece coordinar.",
        "contador++ no es atómico: leer, modificar y escribir son tres pasos que pueden intercalarse.",
        "Una sección crítica correcta exige exclusión mutua, progreso y espera acotada.",
        "Amdahl: S(N)=1/((1−p)+p/N); el techo es 1/(1−p).",
        "Little: L=λW relaciona ocupación, tasa de llegada y tiempo de permanencia."
      ],
      traps: [
        "Usar if en lugar de while al esperar una condición con wait().",
        "Creer que añadir hilos siempre acelera: la parte secuencial y la contención de cerrojos imponen un techo.",
        "Confundir interbloqueo con inanición: en el interbloqueo hay un ciclo de espera; en la inanición, un hilo nunca obtiene el recurso."
      ],
      resources: [
        { type: "libro", title: "Java Concurrency in Practice", author: "Brian Goetz et al.", note: "El texto práctico de referencia: carreras, cerrojos, colas y grupos de hilos.", url: "" },
        { type: "libro", title: "The Art of Multiprocessor Programming", author: "Herlihy y Shavit", note: "Fundamentos formales de sincronización, estructuras sin bloqueo y progreso.", url: "" },
        { type: "libro", title: "Operating Systems: Three Easy Pieces", author: "Arpaci-Dusseau", note: "Gratuito. Capítulos de hilos, cerrojos, condiciones de carrera e interbloqueo.", url: "https://pages.cs.wisc.edu/~remzi/OSTEP/" },
        { type: "video", title: "Concurrency (Java)", author: "Jakob Jenkov", note: "Tutoriales breves con ejemplos ejecutables de hilos, sincronización y colas.", url: "https://jenkov.com/tutorials/java-concurrency/index.html" }
      ],
      quiz: [
        { q: "Dos hilos ejecutan contador++ sin sincronización y el resultado final es 1 tras dos incrementos. ¿Qué ocurrió?", options: ["El compilador optimizó de más", "Se intercalaron las operaciones leer-modificar-escribir y se perdió una actualización", "La memoria se corrompió", "El contador era static"], answer: 1, explain: "Cada incremento son tres pasos; ambos hilos pueden leer el mismo valor antes de que ninguno escriba." },
        { q: "Con p = 0,8 y N = 4, ¿cuál es el speedup según Amdahl?", options: ["3,33", "4,00", "2,50", "1,25"], answer: 2, explain: "S = 1/((1−0,8) + 0,8/4) = 1/(0,2 + 0,2) = 1/0,4 = 2,5." },
        { q: "¿Qué condición NO es necesaria para que haya interbloqueo?", options: ["Exclusión mutua", "Retención y espera", "Espera circular", "Recolector de basura activo"], answer: 3, explain: "Las cuatro condiciones de Coffman son exclusión mutua, retención y espera, no apropiación y espera circular." },
        { q: "Un servicio recibe 50 solicitudes por segundo y cada una permanece 2 s. ¿Cuántas hay de media en el sistema?", options: ["25", "50", "100", "2"], answer: 2, explain: "Little: L = λW = 50 × 2 = 100." },
        { q: "¿Por qué se comprueba la condición con while alrededor de wait()?", options: ["Porque wait() puede despertar sin que la condición se cumpla (despertares espurios o competencia)", "Porque while es más rápido", "Porque if no compila", "Porque notify() nunca funciona"], answer: 0, explain: "Al despertar, el hilo debe volver a verificar la condición antes de continuar; if permitiría avanzar sin datos." }
      ]
    },
    {
      id: "prg-m6",
      title: "Cliente-servidor y aplicaciones web con MVC",
      level: "avanzado",
      hours: 6,
      objectives: [
        "Explicar el modelo cliente-servidor y el papel de sockets, RPC y HTTP.",
        "Describir el ciclo de una petición HTTP y el ciclo de vida de un servlet.",
        "Separar responsabilidades con el patrón Modelo-Vista-Controlador.",
        "Calcular throughput y tiempo de respuesta con concurrencia y ley de Little."
      ],
      lesson: `
<h4>El modelo cliente-servidor</h4>
<p>En una aplicación distribuida, un <strong>cliente</strong> inicia una petición y un <strong>servidor</strong> la atiende. El cliente suele estar en otra máquina y no comparte memoria con el servidor: toda comunicación pasa por la red. Esa frontera cambia el diseño: los datos deben serializarse, las llamadas pueden fallar, la latencia no es cero y el servidor atiende a muchos clientes a la vez.</p>
<p>Un <strong>socket</strong> es el punto final de una conexión. En TCP, el servidor escucha en un puerto, acepta conexiones y obtiene un socket por cliente; a partir de ahí ambos lados leen y escriben un flujo de bytes. TCP garantiza orden y entrega, pero no límites de mensaje: si se envían dos mensajes seguidos, el receptor puede recibirlos juntos. Por eso los protocolos definen un marco (longitud, delimitador o fin de conexión).</p>
<p><strong>RPC</strong> (<em>remote procedure call</em>) lleva la idea más lejos: el programador llama a un método remoto como si fuera local. El sistema genera un <em>stub</em> que serializa los argumentos, envía la petición, espera la respuesta y deserializa el resultado. La comodidad oculta dos costes que no existen en una llamada local: latencia de red y posibilidad de fallo parcial.</p>

<h4>HTTP: el protocolo de la web</h4>
<p>HTTP es un protocolo de petición-respuesta sobre TCP. Una petición tiene método, ruta, versión y cabeceras; una respuesta tiene código de estado, cabeceras y cuerpo:</p>
<pre><code>GET /alumnos/42 HTTP/1.1
Host: ejemplo.unam.mx
Accept: application/json

HTTP/1.1 200 OK
Content-Type: application/json

{"id":42,"nombre":"Ana"}</code></pre>
<p>Los métodos expresan intención: <code>GET</code> lee, <code>POST</code> crea, <code>PUT</code> reemplaza, <code>PATCH</code> modifica parcialmente, <code>DELETE</code> elimina. Los códigos se agrupan: 2xx éxito, 3xx redirección, 4xx error del cliente, 5xx error del servidor. La distinción 4xx/5xx no es cosmética: dice de quién es la culpa y, por tanto, quién debe corregir.</p>
<p>HTTP es <strong>sin estado</strong>: cada petición es independiente. Para mantener la sesión de un usuario se usan cookies (un identificador que el cliente devuelve) o mecanismos equivalentes. El servidor guarda el estado asociado a ese identificador. Esto permite repartir peticiones entre servidores, pero obliga a decidir dónde vive la sesión.</p>

<h4>Servlets, JSP y el contenedor</h4>
<p>Un <strong>servlet</strong> es un componente Java que atiende peticiones HTTP dentro de un contenedor (Tomcat, Jetty). El contenedor gestiona el ciclo de vida: crea una instancia, llama a <code>init()</code>, atiende muchas peticiones con <code>service()</code> —normalmente en hilos distintos— y llama a <code>destroy()</code> al apagar. Como la misma instancia atiende peticiones concurrentes, los atributos de instancia compartidos deben sincronizarse o evitarse.</p>
<pre><code>public class HolaServlet extends HttpServlet {
    @Override
    protected void doGet(HttpServletRequest req, HttpServletResponse resp)
            throws IOException {
        resp.setContentType("text/plain; charset=UTF-8");
        resp.getWriter().println("Hola, " + req.getParameter("nombre"));
    }
}</code></pre>
<p>JSP es una tecnología de plantillas que se compila a un servlet: mezcla HTML con código para generar la vista. En aplicaciones modernas suele preferirse una separación más limpia (plantillas sin lógica, JSON para APIs), pero el concepto de examen es el mismo: <strong>JSP genera la vista; el servlet controla</strong>.</p>

<h4>Modelo-Vista-Controlador</h4>
<p>MVC separa tres responsabilidades:</p>
<table>
  <tr><th>Componente</th><th>Responsabilidad</th><th>No debe</th></tr>
  <tr><td><strong>Modelo</strong></td><td>Datos, reglas de negocio, persistencia</td><td>Conocer HTTP ni generar HTML</td></tr>
  <tr><td><strong>Vista</strong></td><td>Presentar la información</td><td>Contener lógica de negocio</td></tr>
  <tr><td><strong>Controlador</strong></td><td>Recibir la petición, coordinar modelo y vista</td><td>Guardar estado de negocio ni generar la interfaz</td></tr>
</table>
<p>Flujo típico: el navegador pide <code>GET /alumnos/42</code>; el controlador valida la petición, pide al modelo el alumno 42, coloca el resultado en el ámbito de la petición y delega en la vista; la vista genera HTML o JSON; el contenedor envía la respuesta. Si mañana se quiere una API JSON además de la página HTML, se reutiliza el modelo y se cambia la vista.</p>
<pre><code>// Controlador (pseudocódigo)
Alumno a = modelo.buscar(id);
req.setAttribute("alumno", a);
req.getRequestDispatcher("/WEB-INF/verAlumno.jsp").forward(req, resp);</code></pre>

<h4>Acceso a datos con JDBC</h4>
<p>JDBC es la API de Java para bases de datos relacionales. El patrón básico es: obtener una conexión, preparar una sentencia, ejecutarla y leer el resultado.</p>
<pre><code>try (Connection c = ds.getConnection();
     PreparedStatement ps = c.prepareStatement(
         "SELECT nombre FROM alumnos WHERE id = ?")) {
    ps.setInt(1, id);
    try (ResultSet rs = ps.executeQuery()) {
        if (rs.next()) return rs.getString("nombre");
    }
}</code></pre>
<p>Usar <code>PreparedStatement</code> con parámetros no es solo comodidad: evita la inyección SQL, porque el valor nunca se concatena al texto de la consulta. Un <code>Statement</code> construido con concatenación permite que una entrada como <code>' OR '1'='1</code> cambie la lógica de la consulta.</p>

<h4>Rendimiento: latencia, throughput y colas</h4>
<p>El <strong>throughput</strong> es cuántas peticiones se completan por segundo; la <strong>latencia</strong> es cuánto tarda una petición. Si cada petición requiere un tiempo de servicio <code>S</code> y hay <code>C</code> peticiones en paralelo sin contención, el throughput máximo es:</p>
<pre><code>X_max = C / S</code></pre>
<div class="callout"><div class="ct">De dónde sale</div><p>Cada uno de los <code>C</code> trabajadores completa una petición cada <code>S</code> segundos, es decir, <code>1/S</code> peticiones por segundo. Con <code>C</code> trabajadores, la tasa agregada es <code>C/S</code>. Es el recíproco del tiempo medio entre finalizaciones.</p></div>
<p>Ejemplo: si una petición tarda 0,2 s y hay 50 trabajadores, el máximo teórico es 250 peticiones/s. Si llegan 300, la cola crece indefinidamente.</p>
<p>Con llegadas aleatorias y un solo servidor, el tiempo de respuesta de un sistema M/M/1 es:</p>
<pre><code>ρ = λ · S          (utilización, debe ser &lt; 1)
R = S / (1 - ρ)    (tiempo medio de respuesta)</code></pre>
<p>Ejemplo: <code>S = 0,2 s</code>, <code>λ = 4 peticiones/s</code> → <code>ρ = 0,8</code>, <code>R = 0,2/0,2 = 1 s</code>. Aunque el servicio tarda 0,2 s, la espera en cola eleva la respuesta a 1 s. Al acercarse a <code>ρ = 1</code>, la latencia crece sin límite: es la razón por la que un servidor «al 90 %» puede responder mucho peor de lo que sugiere su capacidad media.</p>
<p>Si una fracción del tiempo se dedica a una operación serializada (una base de datos con un solo escritor, por ejemplo), se aplica Amdahl: el throughput no crece linealmente con los hilos. La fórmula del módulo anterior sigue siendo válida; aquí la parte secuencial es la base de datos.</p>

<h4>Qué se evalúa</h4>
<ul>
  <li>Identificar el componente MVC responsable de una tarea.</li>
  <li>Explicar por qué HTTP es sin estado y cómo se mantiene una sesión.</li>
  <li>Calcular throughput máximo y tiempo de respuesta con utilización.</li>
  <li>Reconocer una inyección SQL y la defensa con parámetros.</li>
</ul>
      `,
      keyPoints: [
        "Cliente y servidor no comparten memoria: toda comunicación se serializa y puede fallar.",
        "TCP entrega un flujo ordenado de bytes, no mensajes: el protocolo debe definir marcos.",
        "HTTP es sin estado; la sesión se mantiene con cookies o tokens.",
        "En MVC, el modelo no conoce HTTP, la vista no contiene negocio y el controlador solo coordina.",
        "Throughput máximo C/S; con utilización ρ, la latencia M/M/1 es S/(1−ρ)."
      ],
      traps: [
        "Poner lógica de negocio en el controlador o en la vista: rompe la separación de MVC.",
        "Concatenar entrada del usuario en SQL en lugar de usar parámetros: inyección SQL.",
        "Creer que añadir hilos aumenta el throughput sin límite: la base de datos y los recursos compartidos serializan."
      ],
      resources: [
        { type: "libro", title: "Java Servlets and JSP", author: "Marty Hall y Larry Brown", note: "Ciclo de vida de servlets, JSP, sesiones y MVC con ejemplos completos.", url: "" },
        { type: "libro", title: "HTTP: The Definitive Guide", author: "Gourley y Totty", note: "Protocolo HTTP, cabeceras, estados y conexiones explicados a fondo.", url: "" },
        { type: "libro", title: "Patterns of Enterprise Application Architecture", author: "Martin Fowler", note: "MVC, capas, controladores y acceso a datos en aplicaciones empresariales.", url: "" },
        { type: "video", title: "Servlets and JSP (tutorial)", author: "Curso de Java EE", note: "Recorrido práctico por el contenedor, servlets, JSP y JDBC.", url: "" }
      ],
      quiz: [
        { q: "¿Cuál de estas tareas corresponde al controlador en MVC?", options: ["Guardar las reglas de negocio", "Recibir la petición y coordinar modelo y vista", "Generar el HTML final", "Administrar la base de datos"], answer: 1, explain: "El controlador traduce la petición en acciones sobre el modelo y elige la vista; no contiene negocio ni presentación." },
        { q: "¿Por qué se dice que HTTP es sin estado?", options: ["Porque no guarda el cuerpo de la respuesta", "Porque cada petición es independiente y el servidor no recuerda la anterior por sí solo", "Porque no usa TCP", "Porque no tiene cabeceras"], answer: 1, explain: "La sesión se reconstruye con cookies, tokens o almacenamiento del lado del servidor; el protocolo en sí no la mantiene." },
        { q: "Un servicio tarda 0,1 s por petición y tiene 20 trabajadores. ¿Throughput máximo teórico?", options: ["2 peticiones/s", "20 peticiones/s", "200 peticiones/s", "0,5 peticiones/s"], answer: 2, explain: "X = C/S = 20/0,1 = 200 peticiones/s, sin contar contención ni colas." },
        { q: "¿Por qué PreparedStatement evita la inyección SQL?", options: ["Porque cifra la consulta", "Porque el valor se envía como parámetro y no se concatena al texto de la consulta", "Porque usa HTTPS", "Porque prohíbe el método GET"], answer: 1, explain: "El motor distingue estructura y datos; una entrada maliciosa no puede cambiar la lógica de la sentencia." },
        { q: "Con S = 0,25 s y λ = 3 peticiones/s, ¿cuál es la utilización ρ?", options: ["0,75", "1,33", "0,25", "3"], answer: 0, explain: "ρ = λS = 3 × 0,25 = 0,75. Por debajo de 1 el sistema es estable, aunque la cola ya añade espera." }
      ]
    }
  ],
  books: [
    { type: "libro", title: "Core Java, Vol. II — Advanced Features", author: "Horstmann y Cornell", note: "Colecciones, genéricos, excepciones, concurrencia y acceso a datos con Java moderno.", url: "" },
    { type: "libro", title: "Effective Java", author: "Joshua Bloch", note: "El libro de reglas prácticas de Java: objetos, genéricos, concurrencia y APIs.", url: "" },
    { type: "libro", title: "Java Concurrency in Practice", author: "Brian Goetz et al.", note: "Lectura obligada para carreras, cerrojos, colas y diseño concurrente.", url: "" },
    { type: "libro", title: "The Art of Multiprocessor Programming", author: "Herlihy y Shavit", note: "Fundamentos de sincronización y estructuras concurrentes.", url: "" },
    { type: "libro", title: "Code Complete", author: "Steve McConnell", note: "Construcción de software de calidad: nombres, control de flujo, pruebas y depuración.", url: "" },
    { type: "libro", title: "Compilers: Principles, Techniques and Tools", author: "Aho, Lam, Sethi y Ullman", note: "Fases de compilación y modelos de ejecución.", url: "" }
  ],
  videos: [
    { type: "video", title: "Java Concurrency (tutorial completo)", author: "Jakob Jenkov", note: "Serie breve y práctica: hilos, sincronización, colas y bloqueos.", url: "https://jenkov.com/tutorials/java-concurrency/index.html" },
    { type: "video", title: "Compilers (clases)", author: "Stanford CS143", note: "Para conectar el modelo de ejecución con las fases del compilador.", url: "" },
    { type: "video", title: "Servlets and JSP", author: "Curso de Java EE", note: "Ciclo de vida de servlets y MVC en el contenedor.", url: "" }
  ],
  courses: [
    { type: "curso", title: "Java Programming and Software Engineering Fundamentals", author: "Duke / Coursera", note: "Curso inicial con ejercicios de objetos, colecciones y concurrencia.", url: "" }
  ]
});