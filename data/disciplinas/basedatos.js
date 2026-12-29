/* ============================================================
   Disciplina — Bases de datos (opcional)
   Alineada a las actividades optativas "Bases de Datos I" y
   "Bases de Datos II" del PPCIC-UNAM (Tomo II, pp. 74-79).
   Todos los módulos son opcionales: amplían el producto pero no
   entran en el plan ni en el simulacro del examen.
   ============================================================ */
window.CURRICULUM = window.CURRICULUM || { meta: {}, disciplines: [] };
window.CURRICULUM.disciplines.push({
  id: "basedatos",
  name: "Bases de datos",
  short: "Bases de datos",
  icon: "🗄️",
  color: "#8fa3bf",
  blurb: "Del modelo entidad-relación al motor relacional: álgebra, SQL, normalización, índices, optimización, transacciones y recuperación. Contenido opcional de ampliación.",
  why: "Es el campo de Ingeniería de Software y Bases de Datos y una de las optativas más útiles del programa. Aunque no entra en el núcleo obligatorio, refuerza Ingeniería de Software y es material natural para el producto. Todos sus módulos están marcados como opcionales.",
  guide: "Empieza por el modelo relacional y el álgebra: SQL se entiende mucho mejor cuando se sabe qué expresión algebraica hay detrás. Después normalización, almacenamiento e índices, y al final transacciones y recuperación.",
  route: [
    { title: "Conceptos y modelado", detail: "DBMS, arquitectura de tres niveles, entidad-relación y UML." },
    { title: "Modelo relacional", detail: "Relaciones, claves, álgebra y cálculo relacional. La base matemática de SQL." },
    { title: "SQL", detail: "Definición, consulta, reuniones, agregación, vistas y acceso desde aplicaciones." },
    { title: "Integridad y normalización", detail: "Restricciones, dependencias funcionales, formas normales y descomposición." },
    { title: "Almacenamiento y consultas", detail: "Discos, archivos, índices, algoritmos de reunión y optimización." },
    { title: "Transacciones y recuperación", detail: "ACID, serialización, bloqueos, bitácoras y bases distribuidas." }
  ],
  modules: [
    {
      id: "bd-m1",
      title: "Conceptos de bases de datos y modelado entidad-relación",
      level: "base",
      hours: 5,
      optional: true,
      objectives: [
        "Distinguir base de datos de sistema manejador y describir la arquitectura de tres niveles.",
        "Modelar un dominio con entidad-relación y con diagramas de clases UML.",
        "Identificar entidades, atributos, relaciones y cardinalidades.",
        "Explicar qué aporta la independencia de datos."
      ],
      lesson: `
<h4>Qué es una base de datos</h4>
<p>Una <strong>base de datos</strong> es una colección organizada de datos relacionados que representa información de un dominio. Un <strong>sistema manejador de bases de datos</strong> (DBMS) es el software que permite definir, almacenar, consultar y controlar el acceso a esos datos. La diferencia importa: la base de datos es el contenido; el DBMS es el motor que lo gestiona.</p>
<p>Un DBMS aporta lo que un conjunto de archivos no da por sí solo: control de redundancia, restricciones de integridad, consultas declarativas, control de concurrencia, recuperación ante fallos y seguridad. Esa combinación es la razón por la que no se guarda todo en archivos planos.</p>

<h4>Arquitectura de tres niveles</h4>
<table>
  <tr><th>Nivel</th><th>Qué describe</th><th>Quién lo usa</th></tr>
  <tr><td>Físico o interno</td><td>Cómo se almacenan los datos: archivos, bloques, índices</td><td>Administrador del DBMS</td></tr>
  <tr><td>Conceptual o lógico</td><td>Qué datos hay y cómo se relacionan, sin detalle físico</td><td>Diseñador de la base</td></tr>
  <tr><td>Externo o de vistas</td><td>Qué parte ve cada usuario o aplicación</td><td>Usuarios y aplicaciones</td></tr>
</table>
<p>La separación produce <strong>independencia de datos</strong>: cambiar el almacenamiento físico no obliga a reescribir las consultas, y cambiar la vista de un usuario no afecta a los demás. Es la misma idea de encapsulamiento que se estudia en Programación Avanzada, aplicada a los datos.</p>
<p>Los usuarios típicos son el administrador de la base (DBA), los diseñadores, los programadores de aplicaciones y los usuarios finales. Cada uno necesita privilegios distintos.</p>

<h4>Modelos de datos</h4>
<p>Un modelo de datos es un conjunto de conceptos para describir la estructura. Los principales son el <strong>relacional</strong> (tablas), el <strong>entidad-relación</strong> (modelo conceptual), el orientado a objetos, el semiestructurado (XML, JSON) y los modelos analíticos (estrella, copo de nieve). El modelo conceptual se usa para diseñar; el relacional, para implementar.</p>

<h4>Modelo entidad-relación</h4>
<p>El modelo E-R describe el dominio con tres elementos:</p>
<ul>
  <li><strong>Entidad</strong>: objeto o concepto con existencia propia (Alumno, Curso).</li>
  <li><strong>Atributo</strong>: propiedad de una entidad (nombre, matrícula). Puede ser simple, compuesto, multivaluado o derivado.</li>
  <li><strong>Relación</strong>: asociación entre entidades (Inscripción entre Alumno y Curso).</li>
</ul>
<p>Las relaciones tienen <strong>cardinalidad</strong>: uno a uno, uno a muchos o muchos a muchos, y pueden tener atributos propios (la fecha de inscripción). También importa la <strong>participación</strong>: total si toda entidad debe participar, parcial si no.</p>
<p>Ejemplo. Un alumno se inscribe en muchos cursos y un curso tiene muchos alumnos: relación muchos a muchos. La fecha y la calificación son atributos de la relación, no de las entidades. Al pasar al modelo relacional, esa relación se convierte en una tabla intermedia con las claves de ambos lados.</p>
<p>Las <strong>claves</strong> identifican entidades: la clave candidata es un conjunto mínimo de atributos que identifica de forma única; entre ellas se elige la clave primaria. Una entidad débil no tiene clave propia y depende de otra (por ejemplo, una línea de pedido depende del pedido).</p>

<h4>UML como alternativa</h4>
<p>Un diagrama de clases UML expresa lo mismo con otra notación: clases, atributos, asociaciones y multiplicidades. La correspondencia es directa, y muchos equipos usan UML porque el mismo diagrama sirve para el diseño orientado a objetos y para la base de datos. La decisión de notación es secundaria; lo que importa es capturar entidades, relaciones y cardinalidades sin ambigüedad.</p>

<h4>Del modelo conceptual al relacional</h4>
<ol>
  <li>Cada entidad fuerte se convierte en una tabla con sus atributos y su clave primaria.</li>
  <li>Una relación uno a muchos se implementa con una clave foránea en el lado «muchos».</li>
  <li>Una relación muchos a muchos se convierte en una tabla intermedia con las claves de ambos lados.</li>
  <li>Una relación uno a uno puede fusionarse o usar clave foránea única.</li>
  <li>Las entidades débiles heredan la clave de la entidad de la que dependen.</li>
</ol>

<h4>Qué se evalúa</h4>
<ul>
  <li>Distinguir base de datos de DBMS y explicar los tres niveles.</li>
  <li>Dibujar un E-R con cardinalidades y atributos de relación.</li>
  <li>Elegir claves candidatas y primarias.</li>
  <li>Convertir un E-R a tablas relacionales.</li>
</ul>
      `,
      keyPoints: [
        "Base de datos = contenido; DBMS = motor que lo gestiona.",
        "Tres niveles: físico, conceptual y externo; de ahí la independencia de datos.",
        "E-R: entidades, atributos y relaciones con cardinalidad y participación.",
        "Muchos a muchos se resuelve con tabla intermedia; uno a muchos, con clave foránea.",
        "La clave candidata es mínima; la primaria se elige entre las candidatas."
      ],
      traps: [
        "Confundir entidad con tabla antes de pasar al modelo relacional.",
        "Poner en la entidad atributos que pertenecen a la relación (fecha de inscripción).",
        "Elegir como clave un conjunto que no es mínimo."
      ],
      resources: [
        { type: "libro", title: "Fundamentals of Database Systems", author: "Elmasri y Navathe", note: "Modelado E-R, modelo relacional y diseño con ejemplos.", url: "" },
        { type: "libro", title: "Database System Concepts", author: "Silberschatz, Korth y Sudarshan", note: "Arquitectura, modelos de datos y fundamentos relacionales.", url: "" },
        { type: "libro", title: "An Introduction to Database Systems", author: "C. J. Date", note: "Referencia clásica, especialmente clara en los fundamentos relacionales.", url: "" },
        { type: "video", title: "15-445 Database Systems", author: "CMU (Andy Pavlo)", note: "Curso completo; las primeras clases cubren modelos y arquitectura.", url: "https://15445.courses.cs.cmu.edu/" }
      ],
      quiz: [
        { q: "¿Cuál es la diferencia entre una base de datos y un DBMS?", options: ["Son sinónimos", "La base es el contenido organizado; el DBMS es el software que lo gestiona", "El DBMS son los datos y la base el programa", "La base solo guarda texto"], answer: 1, explain: "La base de datos es la colección; el sistema manejador es el motor que la define, consulta y controla." },
        { q: "¿Qué nivel de la arquitectura describe cómo se almacenan físicamente los datos?", options: ["Externo", "Conceptual", "Interno o físico", "Lógico"], answer: 2, explain: "El nivel interno describe archivos, bloques e índices." },
        { q: "Una relación muchos a muchos entre Alumno y Curso se implementa con:", options: ["Una clave foránea en Alumno", "Una clave foránea en Curso", "Una tabla intermedia con ambas claves", "Nada, se ignora"], answer: 2, explain: "La tabla intermedia permite múltiples combinaciones y puede llevar atributos propios como la fecha." },
        { q: "¿Qué es una clave candidata?", options: ["Cualquier atributo", "Un conjunto mínimo de atributos que identifica de forma única una entidad", "La clave foránea", "Un índice"], answer: 1, explain: "Debe identificar únicamente y no contener atributos redundantes; la primaria se elige entre las candidatas." },
        { q: "La independencia de datos consiste en:", options: ["No usar bases de datos", "Cambiar el nivel físico o externo sin reescribir las aplicaciones", "Duplicar los datos", "Eliminar los índices"], answer: 1, explain: "La separación de niveles permite cambiar almacenamiento o vistas sin afectar a los demás niveles." }
      ]
    },
    {
      id: "bd-m2",
      title: "Modelo relacional, álgebra y cálculo",
      level: "intermedio",
      hours: 5,
      optional: true,
      objectives: [
        "Definir relación, esquema, tupla, atributo y claves en el modelo relacional.",
        "Expresar consultas con álgebra relacional y estimar su cardinalidad.",
        "Distinguir álgebra de cálculo relacional y explicar por qué son equivalentes.",
        "Enunciar el sentido de las reglas de Codd."
      ],
      lesson: `
<h4>La relación</h4>
<p>En el modelo relacional, una <strong>relación</strong> es un conjunto de tuplas sobre un esquema. El esquema nombra atributos y dominios; cada tupla asigna un valor de cada dominio. Una tabla es una representación visual, pero la definición matemática es la de conjunto: no hay orden entre tuplas ni entre filas.</p>
<ul>
  <li><strong>Grado</strong>: número de atributos.</li>
  <li><strong>Cardinalidad</strong>: número de tuplas.</li>
  <li><strong>Superclave</strong>: conjunto de atributos que identifica de forma única.</li>
  <li><strong>Clave candidata</strong>: superclave mínima.</li>
  <li><strong>Clave primaria</strong>: la candidata elegida; no admite nulos.</li>
  <li><strong>Clave foránea</strong>: atributo que referencia la clave de otra relación.</li>
</ul>
<p>El modelo exige que los valores sean atómicos: no se permiten listas ni tablas anidadas. Esa restricción es la que hace posible el álgebra.</p>

<h4>Álgebra relacional</h4>
<p>El álgebra relacional es un conjunto de operadores que toman relaciones y producen relaciones. Los básicos son:</p>
<table>
  <tr><th>Operador</th><th>Símbolo</th><th>Qué hace</th></tr>
  <tr><td>Selección</td><td><code>σ_cond(R)</code></td><td>Filtra tuplas que cumplen una condición</td></tr>
  <tr><td>Proyección</td><td><code>π_atributos(R)</code></td><td>Elige columnas y elimina duplicados</td></tr>
  <tr><td>Producto cartesiano</td><td><code>R × S</code></td><td>Todas las combinaciones de tuplas</td></tr>
  <tr><td>Unión</td><td><code>R ∪ S</code></td><td>Tuplas de cualquiera (esquemas compatibles)</td></tr>
  <tr><td>Diferencia</td><td><code>R − S</code></td><td>Tuplas de R que no están en S</td></tr>
  <tr><td>Renombrado</td><td><code>ρ</code></td><td>Cambia nombres de atributos o relaciones</td></tr>
  <tr><td>Reunión natural</td><td><code>R ⋈ S</code></td><td>Combina por atributos comunes</td></tr>
</table>
<p>La reunión natural es un producto cartesiano seguido de una selección por igualdad en los atributos comunes y una proyección para eliminar duplicados. Se puede definir a partir de los operadores básicos, pero se usa como abreviatura porque aparece en casi toda consulta.</p>
<p>Ejemplo. «Nombres de alumnos inscritos en el curso de bases de datos»:</p>
<pre><code>π_nombre( σ_nombre_curso="Bases de datos"(
    Alumno ⋈ Inscripción ⋈ Curso ) )</code></pre>
<p>La consulta se lee de dentro hacia fuera: reunir las tres tablas, filtrar el curso y proyectar el nombre.</p>

<h4>Estimación de cardinalidad</h4>
<p>El optimizador necesita estimar cuántas tuplas produce cada operador. Una regla habitual para una reunión por igualdad es:</p>
<pre><code>|R ⋈ S| ≈ |R| · |S| / max(V(R,a), V(S,a))</code></pre>
<p>donde <code>V</code> es el número de valores distintos del atributo de reunión. Ejemplo: <code>|R| = 10 000</code>, <code>|S| = 1 000</code>, <code>V(R,a) = 500</code>, <code>V(S,a) = 400</code>: el resultado estimado es <code>10 000 × 1 000 / 500 = 20 000</code> tuplas. Si el atributo es clave en una de las relaciones, la estimación se ajusta a la cardinalidad de la otra.</p>
<div class="callout"><div class="ct">De dónde sale</div><p>Se supone que los valores del atributo se distribuyen de forma uniforme. Cada tupla de <code>R</code> tiene una probabilidad <code>1/V(S,a)</code> de encontrar una coincidencia en <code>S</code>, y hay <code>|R|</code> tuplas; de ahí <code>|R|·|S|/V</code> cuando <code>V</code> es el mismo a ambos lados. La fórmula es una aproximación: con distribuciones sesgadas, el error puede ser grande.</p></div>

<h4>Cálculo relacional</h4>
<p>El cálculo relacional describe el resultado con lógica: «el conjunto de tuplas <code>t</code> tales que existe una inscripción…». Hay dos variantes: cálculo de tuplas y cálculo de dominios. El álgebra es <em>procedimental</em> (dice cómo), el cálculo es <em>declarativo</em> (dice qué). Ambos tienen la misma potencia expresiva (teorema de equivalencia álgebra-cálculo), salvo por el tratamiento de duplicados y agregados.</p>

<h4>Reglas de Codd</h4>
<p>Las doce reglas de Codd son criterios para considerar que un sistema es realmente relacional: gestión de la información mediante relaciones, garantía de acceso lógico, tratamiento de nulos, catálogo dinámico, lenguaje de consulta, vistas, actualización a través de vistas, operaciones de alto nivel, independencia física y lógica, integridad y no subversión. En un examen suelen preguntarse los conceptos, no la lista literal: la idea central es que la estructura relacional y el acceso lógico no se rompan por detalles de implementación.</p>

<h4>Qué se evalúa</h4>
<ul>
  <li>Escribir una consulta en álgebra relacional y leerla de dentro hacia fuera.</li>
  <li>Calcular una estimación de cardinalidad de una reunión.</li>
  <li>Distinguir álgebra de cálculo por su carácter procedimental o declarativo.</li>
  <li>Explicar el papel de las claves y la integridad referencial.</li>
</ul>
      `,
      keyPoints: [
        "Relación = conjunto de tuplas; no hay orden y los valores son atómicos.",
        "Álgebra: σ selecciona, π proyecta, ⋈ reúne, × combina, ∪/− operan conjuntos.",
        "Reunión natural = producto + igualdad en atributos comunes + proyección.",
        "Estimación: |R⋈S| ≈ |R|·|S| / max(V(R,a), V(S,a)).",
        "Álgebra es procedimental; cálculo es declarativo; tienen la misma potencia."
      ],
      traps: [
        "Olvidar que la proyección elimina duplicados en el modelo formal.",
        "Aplicar la fórmula de cardinalidad con distribuciones muy sesgadas.",
        "Confundir clave candidata con clave primaria: la segunda es una elección."
      ],
      resources: [
        { type: "libro", title: "Database Systems: The Complete Book", author: "García-Molina, Ullman y Widom", note: "Álgebra y cálculo relacional con ejercicios; disponible en línea.", url: "http://infolab.stanford.edu/~ullman/dscb.html" },
        { type: "libro", title: "Fundamentals of Database Systems", author: "Elmasri y Navathe", note: "Modelo relacional, claves y álgebra con ejemplos resueltos.", url: "" },
        { type: "libro", title: "An Introduction to Database Systems", author: "C. J. Date", note: "Fundamentos formales y reglas de Codd.", url: "" },
        { type: "video", title: "Relational Algebra (clases)", author: "CMU 15-445", note: "Operadores y estimación de cardinalidad con ejemplos.", url: "https://15445.courses.cs.cmu.edu/" }
      ],
      quiz: [
        { q: "¿Qué hace la proyección π en álgebra relacional?", options: ["Filtra filas", "Elige columnas y elimina duplicados", "Combina tablas", "Ordena"], answer: 1, explain: "Selecciona un subconjunto de atributos; al ser una relación, no conserva duplicados." },
        { q: "La reunión natural R ⋈ S se define como:", options: ["R × S", "σ(R × S) por igualdad y π sin duplicados", "R ∪ S", "R − S"], answer: 1, explain: "Es producto cartesiano, selección por igualdad en atributos comunes y proyección." },
        { q: "Con |R|=10 000, |S|=1 000 y V(a)=500 en ambas, la cardinalidad estimada de R⋈S es:", options: ["10 000", "20 000", "500 000", "2 000"], answer: 1, explain: "10000×1000/500 = 20 000." },
        { q: "La diferencia esencial entre álgebra y cálculo relacional es:", options: ["El álgebra es procedimental y el cálculo declarativo", "El cálculo no puede expresar consultas", "El álgebra no usa relaciones", "Son idénticos en sintaxis"], answer: 0, explain: "Ambos tienen la misma potencia, pero el álgebra describe operaciones y el cálculo describe condiciones." },
        { q: "Una clave primaria:", options: ["Puede contener nulos", "Es una clave candidata elegida y no admite nulos", "Es siempre un solo atributo", "No identifica tuplas"], answer: 1, explain: "Se elige entre las candidatas y la integridad de entidad exige que no sea nula." }
      ]
    },
    {
      id: "bd-m3",
      title: "SQL: definición, consulta, reuniones y acceso desde aplicaciones",
      level: "intermedio",
      hours: 5,
      optional: true,
      objectives: [
        "Escribir consultas SQL con filtros, reuniones, agregación y subconsultas.",
        "Distinguir DDL de DML y explicar el papel de las vistas.",
        "Interpretar un plan de ejecución y decidir cuándo un índice ayuda.",
        "Acceder a una base desde una aplicación con JDBC y evitar la inyección SQL."
      ],
      lesson: `
<h4>Qué es SQL</h4>
<p>SQL es el lenguaje estándar de los sistemas relacionales. Se divide en:</p>
<ul>
  <li><strong>DDL</strong> (definición): <code>CREATE</code>, <code>ALTER</code>, <code>DROP</code> para esquemas, tablas, índices y vistas.</li>
  <li><strong>DML</strong> (manipulación): <code>SELECT</code>, <code>INSERT</code>, <code>UPDATE</code>, <code>DELETE</code>.</li>
  <li><strong>DCL</strong> (control): <code>GRANT</code>, <code>REVOKE</code>.</li>
  <li><strong>Transacciones</strong>: <code>BEGIN</code>, <code>COMMIT</code>, <code>ROLLBACK</code>.</li>
</ul>
<p>SQL es declarativo: se describe el resultado y el optimizador decide cómo obtenerlo. Esa es la razón por la que dos consultas equivalentes pueden tener planes y tiempos muy distintos.</p>

<h4>Consulta básica</h4>
<pre><code>SELECT a.nombre, COUNT(*) AS inscripciones
FROM Alumno a
JOIN Inscripcion i ON i.matricula = a.matricula
WHERE a.activo = TRUE
GROUP BY a.nombre
HAVING COUNT(*) &gt; 2
ORDER BY inscripciones DESC;</code></pre>
<p>El orden lógico de evaluación no es el orden en que se escribe: <code>FROM</code> y <code>JOIN</code> producen las filas, <code>WHERE</code> las filtra, <code>GROUP BY</code> agrupa, <code>HAVING</code> filtra grupos, <code>SELECT</code> calcula columnas y <code>ORDER BY</code> ordena. Entender ese orden resuelve la mayoría de las dudas sobre alias y agregados.</p>
<table>
  <tr><th>Cláusula</th><th>Qué hace</th></tr>
  <tr><td><code>WHERE</code></td><td>Filtra filas antes de agrupar</td></tr>
  <tr><td><code>GROUP BY</code></td><td>Agrupa por valores</td></tr>
  <tr><td><code>HAVING</code></td><td>Filtra grupos después de agregar</td></tr>
  <tr><td><code>ORDER BY</code></td><td>Ordena el resultado</td></tr>
</table>

<h4>Reuniones</h4>
<p>La reunión combina filas de dos tablas por una condición. Las variantes importan:</p>
<ul>
  <li><strong>INNER JOIN</strong>: solo filas con coincidencia.</li>
  <li><strong>LEFT JOIN</strong>: todas las de la izquierda, con nulos si no hay coincidencia.</li>
  <li><strong>RIGHT JOIN</strong>: simétrico.</li>
  <li><strong>FULL OUTER JOIN</strong>: todas las de ambos lados.</li>
  <li><strong>CROSS JOIN</strong>: producto cartesiano.</li>
</ul>
<p>Un error clásico es poner la condición de la segunda tabla en el <code>WHERE</code> después de un <code>LEFT JOIN</code>: eso elimina las filas sin coincidencia y convierte la reunión en interna. La condición debe ir en el <code>ON</code> si se quiere conservar el efecto del join externo.</p>

<h4>Subconsultas y vistas</h4>
<pre><code>SELECT nombre
FROM Alumno
WHERE matricula IN (
  SELECT matricula FROM Inscripcion WHERE curso_id = 7
);</code></pre>
<p>Una <strong>vista</strong> es una consulta con nombre que se comporta como una tabla. Sirve para simplificar, para controlar el acceso y para aislar a las aplicaciones del esquema físico. Una vista materializada guarda el resultado y hay que refrescarla; una vista normal se evalúa al consultarla.</p>

<h4>Optimización e índices</h4>
<p>El optimizador transforma el árbol de la consulta con equivalencias algebraicas (empujar selecciones y proyecciones, reordenar reuniones) y elige un plan por coste. Un <strong>índice</strong> acelera búsquedas por igualdad y por rango, a costa de espacio y de trabajo en cada inserción o actualización.</p>
<p>Cuándo ayuda un índice:</p>
<ul>
  <li>El filtro es selectivo: devuelve una fracción pequeña de la tabla.</li>
  <li>La columna se usa en reuniones o en <code>ORDER BY</code>.</li>
  <li>La consulta no devuelve una fracción grande de las filas: en ese caso, recorrer la tabla puede ser más barato.</li>
</ul>
<p>Un índice sobre una columna de baja cardinalidad (por ejemplo, «sexo») rara vez ayuda, porque cada valor aparece en demasiadas filas. Un índice compuesto sirve si las consultas filtran por su prefijo.</p>

<h4>Acceso desde aplicaciones: JDBC</h4>
<pre><code>try (Connection c = ds.getConnection();
     PreparedStatement ps = c.prepareStatement(
         "SELECT nombre FROM alumno WHERE matricula = ?")) {
    ps.setString(1, matricula);
    try (ResultSet rs = ps.executeQuery()) {
        if (rs.next()) return rs.getString("nombre");
    }
}</code></pre>
<p><code>PreparedStatement</code> con parámetros evita la inyección SQL: el valor viaja separado de la estructura de la consulta. Concatenar entrada del usuario es la causa típica de una vulnerabilidad que permite leer, modificar o borrar datos ajenos. El <em>pool</em> de conexiones evita abrir una conexión por petición, que es costoso.</p>

<h4>Qué se evalúa</h4>
<ul>
  <li>Escribir una consulta con join, agregación y <code>HAVING</code>.</li>
  <li>Explicar el orden lógico de evaluación.</li>
  <li>Decidir si un índice ayuda en un caso concreto.</li>
  <li>Reconocer y corregir una inyección SQL.</li>
</ul>
      `,
      keyPoints: [
        "SQL es declarativo: se describe el resultado y el optimizador decide el plan.",
        "Orden lógico: FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY.",
        "La condición de un LEFT JOIN va en ON, no en WHERE, si se quieren conservar las filas sin coincidencia.",
        "Un índice ayuda con filtros selectivos y columnas de reunión u ordenación.",
        "PreparedStatement con parámetros evita la inyección SQL."
      ],
      traps: [
        "Usar WHERE en lugar de HAVING para filtrar agregados.",
        "Convertir un LEFT JOIN en INNER sin querer al filtrar la tabla derecha en WHERE.",
        "Indexar columnas de baja cardinalidad esperando una gran mejora."
      ],
      resources: [
        { type: "libro", title: "SQL Performance Explained", author: "Markus Winand", note: "Índices y planes explicados con ejemplos prácticos.", url: "" },
        { type: "libro", title: "Database Systems: The Complete Book", author: "García-Molina, Ullman y Widom", note: "SQL, álgebra y optimización con ejercicios.", url: "http://infolab.stanford.edu/~ullman/dscb.html" },
        { type: "libro", title: "Learning SQL", author: "Alan Beaulieu", note: "Introducción práctica a consultas, joins y agregación.", url: "" },
        { type: "video", title: "SQL and Query Optimization (clases)", author: "CMU 15-445", note: "Join algorithms, índices y planes de ejecución.", url: "https://15445.courses.cs.cmu.edu/" }
      ],
      quiz: [
        { q: "¿Qué cláusula filtra grupos después de una agregación?", options: ["WHERE", "HAVING", "ORDER BY", "GROUP BY"], answer: 1, explain: "WHERE filtra filas antes de agrupar; HAVING filtra grupos ya agregados." },
        { q: "En un LEFT JOIN, ¿dónde debe ir la condición sobre la tabla derecha si se quieren conservar las filas sin coincidencia?", options: ["En WHERE", "En ON", "En ORDER BY", "En SELECT"], answer: 1, explain: "Si va en WHERE, las filas con nulo se descartan y el join externo se comporta como interno." },
        { q: "¿Cuándo es más probable que un índice aporte una gran mejora?", options: ["En una columna con dos valores posibles", "En un filtro selectivo por igualdad o rango", "Cuando se leen todas las filas", "En una tabla sin claves"], answer: 1, explain: "El índice reduce el número de bloques leídos cuando la condición discrimina pocas filas." },
        { q: "¿Qué construcción evita la inyección SQL?", options: ["Concatenar la entrada en la consulta", "Usar PreparedStatement con parámetros", "Usar SELECT *", "Ejecutar sin transacción"], answer: 1, explain: "El valor se envía separado de la estructura, así que no puede alterar la consulta." },
        { q: "El orden lógico de evaluación de una consulta comienza por:", options: ["SELECT", "FROM y JOIN", "ORDER BY", "GROUP BY"], answer: 1, explain: "Primero se construyen las filas de las tablas y sus reuniones; SELECT calcula columnas al final." }
      ]
    },
    {
      id: "bd-m4",
      title: "Integridad, dependencias funcionales y normalización",
      level: "avanzado",
      hours: 5,
      optional: true,
      objectives: [
        "Aplicar las restricciones de integridad de entidad, dominio, referencial y de usuario.",
        "Calcular el cierre de un conjunto de atributos y las claves candidatas.",
        "Aplicar las formas normales 1FN, 2FN, 3FN y BCNF.",
        "Descomponer una relación sin pérdida y explicar por qué la normalización reduce anomalías."
      ],
      lesson: `
<h4>Integridad</h4>
<p>Una base de datos debe rechazar estados inválidos. Las restricciones clásicas son:</p>
<ul>
  <li><strong>Integridad de entidad</strong>: la clave primaria no puede ser nula.</li>
  <li><strong>Integridad de dominio</strong>: cada valor pertenece al dominio del atributo (tipo, rango, formato).</li>
  <li><strong>Integridad referencial</strong>: una clave foránea debe referenciar una clave existente o ser nula, según la política.</li>
  <li><strong>Integridad de usuario</strong>: reglas del negocio, como «el saldo no puede ser negativo».</li>
</ul>
<p>Las acciones referenciales deciden qué pasa al borrar o actualizar la fila referenciada: <code>CASCADE</code> propaga, <code>SET NULL</code> anula, <code>RESTRICT</code> impide. Elegir mal puede borrar datos en cascada sin querer.</p>

<h4>Dependencias funcionales</h4>
<p>Una <strong>dependencia funcional</strong> <code>X → Y</code> dice que dos tuplas con el mismo valor de <code>X</code> tienen el mismo valor de <code>Y</code>. Es una restricción del dominio, no una observación sobre los datos actuales.</p>
<p>El <strong>cierre</strong> <code>X⁺</code> es el conjunto de atributos determinados por <code>X</code>. Se calcula iterativamente: empezar con <code>X</code>, añadir los atributos de las dependencias cuyo lado izquierdo ya está en el conjunto, repetir hasta que no cambie. Una clave candidata es un conjunto <code>X</code> tal que <code>X⁺</code> contiene todos los atributos y ningún subconjunto propio lo hace.</p>
<p>Ejemplo. <code>R(A,B,C,D)</code> con <code>F = {A→B, B→C, A→D}</code>:</p>
<pre><code>A⁺ = A, B, C, D   → A es clave candidata
B⁺ = B, C         → B no determina todo
C⁺ = C            → no es clave</code></pre>
<p>Las <strong>reglas de Armstrong</strong> (reflexividad, aumento y transitividad) permiten derivar todas las dependencias implicadas. De ellas salen la unión, la descomposición y la pseudotransitividad.</p>

<h4>Anomalías y por qué normalizar</h4>
<p>Sin normalizar aparecen tres anomalías:</p>
<ul>
  <li><strong>De inserción</strong>: no se puede guardar un dato sin otro que no corresponde.</li>
  <li><strong>De borrado</strong>: al borrar una fila se pierde información no relacionada.</li>
  <li><strong>De actualización</strong>: un dato repetido se actualiza en unas filas y en otras no.</li>
</ul>
<p>Normalizar consiste en descomponer para que cada hecho se guarde una sola vez. El precio es más reuniones al consultar; el beneficio es consistencia.</p>

<h4>Formas normales</h4>
<table>
  <tr><th>Forma</th><th>Condición</th><th>Qué elimina</th></tr>
  <tr><td>1FN</td><td>Todos los valores son atómicos</td><td>Listas y grupos repetidos</td></tr>
  <tr><td>2FN</td><td>1FN y todo atributo no primo depende por completo de la clave</td><td>Dependencias parciales</td></tr>
  <tr><td>3FN</td><td>2FN y no hay dependencias transitivas de la clave</td><td>Un no primo que determina a otro</td></tr>
  <tr><td>BCNF</td><td>Para toda dependencia no trivial X→Y, X es superclave</td><td>Dependencias de un no primo que no es superclave</td></tr>
</table>
<p>Ejemplo. <code>R(A,B,C)</code> con <code>F = {A→B, B→C}</code>. La clave es <code>A</code>; <code>B→C</code> es una dependencia transitiva (<code>A→B→C</code>), así que <code>R</code> está en 2FN pero no en 3FN. La descomposición en <code>R1(B,C)</code> y <code>R2(A,B)</code> está en BCNF y es <strong>sin pérdida</strong>, porque la intersección <code>{B}</code> es clave de <code>R1</code>.</p>
<div class="callout"><div class="ct">De dónde sale la prueba de pérdida</div><p>Una descomposición de <code>R</code> en <code>R1</code> y <code>R2</code> es sin pérdida si y solo si <code>R1 ∩ R2 → R1</code> o <code>R1 ∩ R2 → R2</code>. La idea es que los atributos comunes deben poder reconstruir una de las partes; si no, al reunir aparecen tuplas espurias que no estaban en el original.</p></div>
<p>La <strong>3FN</strong> siempre admite una descomposición sin pérdida y que preserva dependencias; la <strong>BCNF</strong> puede perder alguna dependencia. Ése es el compromiso que se pregunta: BCNF es más estricta, pero no siempre preserva todas las dependencias funcionales.</p>

<h4>Qué se evalúa</h4>
<ul>
  <li>Calcular un cierre y encontrar claves candidatas.</li>
  <li>Clasificar una relación en 1FN, 2FN, 3FN o BCNF.</li>
  <li>Descomponer y comprobar que la descomposición es sin pérdida.</li>
  <li>Relacionar cada anomalía con la forma normal que la elimina.</li>
</ul>
      `,
      keyPoints: [
        "Integridad: entidad (clave no nula), dominio, referencial y de usuario.",
        "Cierre X⁺: se calcula añadiendo atributos determinados hasta punto fijo.",
        "2FN elimina dependencias parciales; 3FN, transitivas; BCNF exige superclave a la izquierda.",
        "Descomposición sin pérdida: la intersección determina una de las partes.",
        "BCNF puede no preservar todas las dependencias; 3FN sí admite una descomposición que las preserva."
      ],
      traps: [
        "Confundir dependencia funcional con una coincidencia observada en los datos.",
        "Olvidar que un atributo primo es parte de alguna clave candidata.",
        "Creer que toda descomposición en BCNF preserva dependencias."
      ],
      resources: [
        { type: "libro", title: "Fundamentals of Database Systems", author: "Elmasri y Navathe", note: "Dependencias funcionales, normalización y algoritmos de descomposición.", url: "" },
        { type: "libro", title: "Database System Concepts", author: "Silberschatz, Korth y Sudarshan", note: "Formas normales y diseño relacional con ejemplos.", url: "" },
        { type: "libro", title: "An Introduction to Database Systems", author: "C. J. Date", note: "Tratamiento formal de dependencias y normalización.", url: "" },
        { type: "video", title: "Normalization (clases)", author: "CMU 15-445 / cursos de BD", note: "Cierre, BCNF y descomposición paso a paso.", url: "https://15445.courses.cs.cmu.edu/" }
      ],
      quiz: [
        { q: "¿Qué restricción impide que una clave primaria sea nula?", options: ["Integridad referencial", "Integridad de entidad", "Integridad de dominio", "Integridad de usuario"], answer: 1, explain: "La integridad de entidad exige que la clave primaria identifique siempre y no sea nula." },
        { q: "Con F = {A→B, B→C}, el cierre A⁺ es:", options: ["{A}", "{A,B}", "{A,B,C}", "{B,C}"], answer: 2, explain: "A determina B y B determina C, así que A⁺ = {A,B,C}." },
        { q: "Una relación en 2FN pero con una dependencia transitiva de la clave está como máximo en:", options: ["1FN", "2FN", "3FN", "BCNF"], answer: 1, explain: "La dependencia transitiva viola 3FN; por tanto está en 2FN y no en 3FN." },
        { q: "¿Qué condición define BCNF?", options: ["Todo atributo no primo depende de la clave", "Para toda dependencia no trivial X→Y, X es superclave", "No hay valores nulos", "Todos los valores son atómicos"], answer: 1, explain: "BCNF exige que el determinante de toda dependencia no trivial sea superclave." },
        { q: "Una descomposición en R1 y R2 es sin pérdida si:", options: ["R1 y R2 son disjuntas", "La intersección determina al menos una de las partes", "Tienen el mismo número de filas", "No hay claves foráneas"], answer: 1, explain: "Si R1∩R2 → R1 o R1∩R2 → R2, la reunión reconstruye exactamente la relación original." }
      ]
    },
    {
      id: "bd-m5",
      title: "Almacenamiento, índices y procesamiento de consultas",
      level: "avanzado",
      hours: 5,
      optional: true,
      objectives: [
        "Describir la jerarquía de memoria, discos y niveles RAID en una base de datos.",
        "Comparar organizaciones de archivos e índices, incluido el árbol B+.",
        "Calcular el coste de algoritmos de reunión y elegir el más adecuado.",
        "Explicar las etapas del procesamiento y la optimización de consultas."
      ],
      lesson: `
<h4>Por qué importa el almacenamiento</h4>
<p>Una base de datos vive en disco, y el disco es miles de veces más lento que la memoria. Por eso el coste se mide en <strong>accesos a bloque</strong>, no en operaciones de CPU. Toda la física del tema consiste en reducir el número de bloques leídos.</p>
<p>La jerarquía típica es: registros de la CPU, cachés, memoria principal, SSD, disco magnético y cinta. Cada nivel es más grande y más lento. Un SSD elimina la latencia mecánica pero sigue siendo mucho más lento que la RAM; por eso las bases siguen diseñándose para minimizar E/S.</p>

<h4>Discos y RAID</h4>
<p>Un disco magnético organiza los datos en pistas y sectores; el tiempo de acceso suma búsqueda, latencia rotacional y transferencia. <strong>RAID</strong> combina discos para mejorar rendimiento o tolerancia a fallos:</p>
<table>
  <tr><th>Nivel</th><th>Qué hace</th><th>Coste</th></tr>
  <tr><td>RAID 0</td><td>Distribuye (striping), sin redundancia</td><td>Un fallo pierde datos</td></tr>
  <tr><td>RAID 1</td><td>Espeja</td><td>Duplica el espacio</td></tr>
  <tr><td>RAID 5</td><td>Distribuye con paridad</td><td>Sobrevive a un fallo; escritura más costosa</td></tr>
  <tr><td>RAID 6</td><td>Doble paridad</td><td>Sobrevive a dos fallos</td></tr>
</table>

<h4>Organización de archivos</h4>
<ul>
  <li><strong>Montón (heap)</strong>: los registros se insertan donde hay sitio. Inserción rápida; búsqueda por recorrido completo.</li>
  <li><strong>Ordenado</strong>: los registros se mantienen por una clave. Búsqueda binaria rápida; inserción costosa.</li>
  <li><strong>Hash</strong>: una función distribuye los registros en cubetas. Búsqueda por igualdad muy rápida; no sirve para rangos.</li>
  <li><strong>Secuencial indexado</strong>: archivo ordenado más un índice denso o disperso.</li>
</ul>

<h4>Índices</h4>
<p>Un índice es una estructura auxiliar que asocia valores de una columna con la ubicación de las filas. El <strong>árbol B+</strong> es el estándar: mantiene todas las claves en las hojas, enlazadas entre sí, y los nodos internos solo guían la búsqueda. Soporta igualdad y rango con pocos accesos.</p>
<p>La altura de un B+ con factor de ramificación <code>f</code> y <code>n</code> claves es aproximadamente <code>log_f(n)</code>. Ejemplo: con <code>f = 100</code> y <code>n = 10⁶</code>, la altura es <code>log_100(10⁶) = 3</code>: tres niveles, es decir, tres o cuatro accesos a bloque para llegar a una hoja.</p>
<div class="callout"><div class="ct">De dónde sale la altura</div><p>Cada nodo interno tiene hasta <code>f</code> hijos, así que el número de hojas crece como <code>f^h</code> con la altura <code>h</code>. Igualando <code>f^h = n</code> y despejando, <code>h = log_f(n)</code>. Un factor alto explica por qué los árboles B+ son tan planos: con 100 hijos por nodo, un millón de claves cabe en tres niveles.</p></div>
<p>Un índice <strong>denso</strong> tiene una entrada por clave; uno <strong>disperso</strong>, una por bloque. Un índice <strong>primario</strong> ordena por la clave del archivo; uno <strong>secundario</strong> no altera el orden físico y suele ser denso.</p>

<h4>Procesamiento de consultas</h4>
<p>Una consulta pasa por: análisis sintáctico, traducción a álgebra, optimización lógica (equivalencias), estimación de costes y elección del plan físico. El optimizador compara alternativas: qué índice usar, en qué orden reunir y qué algoritmo de reunión emplear.</p>
<table>
  <tr><th>Reunión</th><th>Coste aproximado</th><th>Cuándo conviene</th></tr>
  <tr><td>Bucles anidados</td><td><code>B(R) + |R|·B(S)</code></td><td>Una relación pequeña o índice en S</td></tr>
  <tr><td>Ordenación y mezcla</td><td><code>B(R) + B(S)</code> más el coste de ordenar</td><td>Relaciones grandes y ya ordenadas o con índices</td></tr>
  <tr><td>Hash</td><td><code>B(R) + B(S)</code></td><td>Igualdad, memoria suficiente</td></tr>
</table>
<p>Ejemplo. <code>B(R) = 1 000</code>, <code>B(S) = 500</code>, <code>|R| = 100 000</code> tuplas. Bucles anidados: <code>1 000 + 100 000 × 500 = 50 001 000</code> bloques; hash: <code>1 500</code> bloques. La diferencia de cuatro órdenes de magnitud explica por qué la elección del algoritmo no es un detalle.</p>
<p>La evaluación de expresiones puede ser por <strong>materialización</strong> (cada operador escribe su resultado) o por <strong>pipeline</strong> (las tuplas pasan al siguiente operador sin escribirse). El pipeline ahorra E/S y es preferible cuando el operador lo permite.</p>

<h4>Qué se evalúa</h4>
<ul>
  <li>Explicar RAID y elegir un nivel para un requisito.</li>
  <li>Calcular la altura de un B+ y el coste de una búsqueda.</li>
  <li>Comparar algoritmos de reunión con sus costes.</li>
  <li>Describir las etapas de procesamiento y el papel del optimizador.</li>
</ul>
      `,
      keyPoints: [
        "El coste se mide en accesos a bloque, no en operaciones de CPU.",
        "RAID 0 no protege; RAID 1 espeja; RAID 5/6 añaden paridad.",
        "Montón: inserción rápida, búsqueda lenta; hash: igualdad rápida, sin rangos.",
        "B+: altura ≈ log_f(n); todas las claves en hojas enlazadas.",
        "Bucles anidados cuesta |R|·B(S); hash y mezcla rondan B(R)+B(S)."
      ],
      traps: [
        "Elegir hash para consultas por rango: no las soporta.",
        "Ignorar el coste de ordenar en sort-merge.",
        "Confundir índice denso con disperso: el denso tiene una entrada por clave."
      ],
      resources: [
        { type: "libro", title: "Database Systems: The Complete Book", author: "García-Molina, Ullman y Widom", note: "Almacenamiento, índices y algoritmos de consulta con cálculos de coste.", url: "http://infolab.stanford.edu/~ullman/dscb.html" },
        { type: "libro", title: "Database System Concepts", author: "Silberschatz, Korth y Sudarshan", note: "Organización física y procesamiento de consultas.", url: "" },
        { type: "libro", title: "Fundamentals of Database Systems", author: "Elmasri y Navathe", note: "Archivos, índices y optimización.", url: "" },
        { type: "video", title: "Storage and Query Processing (clases)", author: "CMU 15-445", note: "B+ trees, joins y optimización con ejemplos.", url: "https://15445.courses.cs.cmu.edu/" }
      ],
      quiz: [
        { q: "¿Qué nivel de RAID no ofrece tolerancia a fallos?", options: ["RAID 0", "RAID 1", "RAID 5", "RAID 6"], answer: 0, explain: "RAID 0 solo distribuye; un fallo de disco pierde los datos." },
        { q: "Con factor de ramificación 100 y 10⁶ claves, la altura aproximada de un B+ es:", options: ["2", "3", "6", "100"], answer: 1, explain: "log_100(10⁶) = 3." },
        { q: "¿Qué organización de archivo es mejor para búsquedas por rango?", options: ["Hash", "Montón", "Ordenada con índice", "Ninguna"], answer: 2, explain: "El orden físico y el índice permiten recorrer rangos; el hash solo sirve para igualdad." },
        { q: "El coste de una reunión por bucles anidados, con R exterior, es aproximadamente:", options: ["B(R)+B(S)", "B(R)+|R|·B(S)", "|R|·|S|/V", "log_f(n)"], answer: 1, explain: "Por cada tupla de R se recorre S completo, salvo que haya índice." },
        { q: "La evaluación por pipeline consiste en:", options: ["Escribir cada resultado intermedio en disco", "Pasar las tuplas al siguiente operador sin materializarlas", "Ordenar todas las tablas", "Usar solo hash"], answer: 1, explain: "Evita escribir resultados intermedios y ahorra E/S cuando el operador lo permite." }
      ]
    },
    {
      id: "bd-m6",
      title: "Transacciones, concurrencia, recuperación y bases distribuidas",
      level: "avanzado",
      hours: 6,
      optional: true,
      objectives: [
        "Explicar las propiedades ACID y la serialización de transacciones.",
        "Detectar conflictos con un grafo de precedencia y aplicar bloqueo bifásico.",
        "Describir la recuperación basada en bitácoras y los puntos de control.",
        "Comparar fragmentación, replicación y el protocolo de commit en dos fases."
      ],
      lesson: `
<h4>Qué es una transacción</h4>
<p>Una transacción es una unidad de trabajo que debe ejecutarse completa o no ejecutarse. Sus propiedades son ACID:</p>
<ul>
  <li><strong>Atomicidad</strong>: todo o nada.</li>
  <li><strong>Consistencia</strong>: lleva la base de un estado válido a otro.</li>
  <li><strong>Aislamiento</strong>: el efecto de transacciones concurrentes es como si se ejecutaran en serie.</li>
  <li><strong>Durabilidad</strong>: lo confirmado sobrevive a fallos.</li>
</ul>
<p>El aislamiento perfecto se llama <strong>serializable</strong>: el resultado es equivalente a alguna ejecución en serie. Los niveles más débiles (read committed, repeatable read) permiten anomalías a cambio de rendimiento.</p>

<h4>Serialización por conflictos</h4>
<p>Dos operaciones <strong>conflictúan</strong> si pertenecen a transacciones distintas, acceden al mismo dato y al menos una escribe. Un calendario es serializable por conflictos si su grafo de precedencia no tiene ciclos: una arista <code>T1 → T2</code> significa que una operación de T1 debe ir antes que una de T2.</p>
<p>Ejemplo. T1 lee A y escribe B; T2 lee B y escribe A. Si T1 lee A antes de que T2 escriba A, y T2 lee B antes de que T1 escriba B, hay aristas <code>T1→T2</code> y <code>T2→T1</code>: ciclo, no serializable.</p>

<h4>Control de concurrencia</h4>
<ul>
  <li><strong>Bloqueo bifásico (2PL)</strong>: una transacción adquiere bloqueos antes de liberar ninguno. Garantiza serialidad, pero puede producir interbloqueos.</li>
  <li><strong>Bloqueo estricto</strong>: mantiene los bloqueos exclusivos hasta el commit, lo que facilita la recuperación.</li>
  <li><strong>Marcas de tiempo</strong>: ordena por timestamp y aborta o espera si llega una operación vieja.</li>
  <li><strong>Validación optimista</strong>: ejecuta y valida al final; buena cuando hay pocos conflictos.</li>
</ul>
<p>El <strong>interbloqueo</strong> se detecta con un grafo de espera: si hay ciclo, se aborta una transacción. Se previene con orden de bloqueo, timeouts o espera limitada.</p>

<h4>Recuperación</h4>
<p>Una <strong>bitácora</strong> (log) registra las operaciones antes de aplicarlas. Con UNDO se deshacen las transacciones no confirmadas; con REDO se reaplican las confirmadas. Un <strong>punto de control</strong> reduce el trabajo de recuperación: obliga a escribir en disco y marca un punto seguro.</p>
<ul>
  <li><strong>Fallos de transacción</strong>: se deshace con la bitácora.</li>
  <li><strong>Fallos del sistema</strong>: se rehacen las confirmadas y se deshacen las pendientes.</li>
  <li><strong>Fallos de medio</strong>: se restauran copias y se reaplican bitácoras; el RAID y las copias son la defensa.</li>
</ul>
<p>La <strong>paginación sombra</strong> es una alternativa: escribe páginas nuevas y cambia el puntero de la tabla de páginas al confirmar. Es atómica y sencilla, pero fragmenta y complica la concurrencia.</p>

<h4>Bases de datos distribuidas</h4>
<p>Una base distribuida reparte datos entre nodos. Dos decisiones básicas:</p>
<ul>
  <li><strong>Fragmentación</strong>: horizontal (filas por nodo) o vertical (columnas por nodo).</li>
  <li><strong>Replicación</strong>: copias para disponibilidad y lectura local; el precio es mantener coherencia.</li>
</ul>
<p>El <strong>commit en dos fases (2PC)</strong> coordina una transacción entre nodos: el coordinador pregunta si todos pueden confirmar (fase de preparación) y, si todos responden sí, ordena confirmar (fase de commit). Si un participante falla, puede bloquearse; por eso existen variantes con timeout y recuperación. El teorema CAP resume la tensión: ante una partición de red hay que elegir entre consistencia y disponibilidad.</p>
<p>El procesamiento distribuido añade costes: latencia de red, coordinación y posibilidad de fallo parcial. La replicación mejora la lectura y la disponibilidad; la fragmentación mejora la localidad. La elección depende de la carga y de las garantías que exija la aplicación.</p>

<h4>Qué se evalúa</h4>
<ul>
  <li>Explicar ACID y distinguir serializable de otros niveles.</li>
  <li>Construir un grafo de precedencia y decidir si hay conflicto.</li>
  <li>Describir UNDO/REDO y el papel del checkpoint.</li>
  <li>Comparar fragmentación, replicación y 2PC.</li>
</ul>
      `,
      keyPoints: [
        "ACID: atomicidad, consistencia, aislamiento y durabilidad.",
        "Serializable por conflictos = grafo de precedencia sin ciclos.",
        "2PL garantiza serialidad; el bloqueo estricto facilita la recuperación.",
        "UNDO deshace no confirmadas; REDO reaplica confirmadas; el checkpoint acota el trabajo.",
        "Distribuidas: fragmentación y replicación; 2PC coordina el commit; CAP resume la tensión."
      ],
      traps: [
        "Confundir serializable con ejecutar en serie: es equivalente, no necesariamente secuencial.",
        "Creer que 2PL evita interbloqueos: garantiza serialidad, pero puede producirlos.",
        "Olvidar que un fallo durante 2PC puede dejar participantes bloqueados."
      ],
      resources: [
        { type: "libro", title: "Database System Concepts", author: "Silberschatz, Korth y Sudarshan", note: "Transacciones, concurrencia, recuperación y bases distribuidas.", url: "" },
        { type: "libro", title: "Database Systems: The Complete Book", author: "García-Molina, Ullman y Widom", note: "Serialización, bloqueos y recuperación con ejemplos.", url: "http://infolab.stanford.edu/~ullman/dscb.html" },
        { type: "libro", title: "Fundamentals of Database Systems", author: "Elmasri y Navathe", note: "Control de concurrencia y recuperación.", url: "" },
        { type: "video", title: "Transactions and Recovery (clases)", author: "CMU 15-445", note: "ACID, 2PL, logging y recuperación explicados con ejemplos.", url: "https://15445.courses.cs.cmu.edu/" }
      ],
      quiz: [
        { q: "¿Qué propiedad de ACID garantiza que lo confirmado sobrevive a un fallo?", options: ["Atomicidad", "Consistencia", "Aislamiento", "Durabilidad"], answer: 3, explain: "La durabilidad asegura que el commit persiste aunque el sistema falle después." },
        { q: "Un calendario es serializable por conflictos si:", options: ["Tiene muchas transacciones", "Su grafo de precedencia no tiene ciclos", "Usa solo lecturas", "No tiene índices"], answer: 1, explain: "Un ciclo indica un conflicto que no puede ordenarse como una ejecución en serie." },
        { q: "El bloqueo bifásico (2PL) garantiza:", options: ["Ausencia de interbloqueos", "Serialidad", "Durabilidad", "Que no hay abortos"], answer: 1, explain: "2PL garantiza serialidad, pero puede producir interbloqueos que hay que detectar o prevenir." },
        { q: "En la recuperación, REDO se aplica a:", options: ["Transacciones no confirmadas", "Transacciones confirmadas", "Solo lecturas", "Índices"], answer: 1, explain: "REDO reaplica lo confirmado que pudo no haberse written a disco; UNDO deshace lo no confirmado." },
        { q: "El protocolo 2PC sirve para:", options: ["Comprimir datos", "Coordinar el commit de una transacción distribuida", "Crear índices", "Normalizar"], answer: 1, explain: "El coordinador recoge la preparación de todos los nodos y luego ordena confirmar." }
      ]
    }
  ],
  books: [
    { type: "libro", title: "Fundamentals of Database Systems", author: "Elmasri y Navathe", note: "Modelado, modelo relacional, SQL, normalización y transacciones.", url: "" },
    { type: "libro", title: "Database System Concepts", author: "Silberschatz, Korth y Sudarshan", note: "Referencia completa de sistemas de bases de datos.", url: "" },
    { type: "libro", title: "Database Systems: The Complete Book", author: "García-Molina, Ullman y Widom", note: "Gratuito en línea. Álgebra, SQL, almacenamiento y consultas.", url: "http://infolab.stanford.edu/~ullman/dscb.html" },
    { type: "libro", title: "An Introduction to Database Systems", author: "C. J. Date", note: "Fundamentos formales y reglas de Codd.", url: "" },
    { type: "libro", title: "SQL Performance Explained", author: "Markus Winand", note: "Índices y planes de ejecución en la práctica.", url: "" }
  ],
  videos: [
    { type: "video", title: "15-445 Database Systems", author: "CMU (Andy Pavlo)", note: "Curso completo de implementación y uso de sistemas de bases de datos.", url: "https://15445.courses.cs.cmu.edu/" },
    { type: "video", title: "Database Systems (clases)", author: "Cursos abiertos de bases de datos", note: "Normalización, consultas y transacciones con ejemplos.", url: "" }
  ],
  courses: [
    { type: "curso", title: "15-445 Database Systems", author: "CMU", note: "Curso abierto con proyectos de almacenamiento, índices y transacciones.", url: "https://15445.courses.cs.cmu.edu/" }
  ]
});