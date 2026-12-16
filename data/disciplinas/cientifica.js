/* ============================================================
   Disciplina — Modelación matemática y computacional
   Alineada a la actividad obligatoria de elección "Modelación
   Matemática y Computacional I" del PPCIC-UNAM (Tomo II, pp. 25-27).
   ============================================================ */
window.CURRICULUM = window.CURRICULUM || { meta: {}, disciplines: [] };
window.CURRICULUM.disciplines.push({
  id: "cientifica",
  name: "Modelación matemática y computacional",
  short: "Modelación",
  icon: "📐",
  color: "#4fb3c8",
  blurb: "Cómo se pasa de un fenómeno físico a una ecuación y de la ecuación a un programa: balances, transporte, medios porosos, mecánica del continuo y simulación numérica 1D.",
  why: "Es una obligatoria de elección y la puerta del campo de Computación Científica. El examen pide derivar un balance, reconocer la ley de Darcy, escribir Navier-Stokes o decidir si un esquema numérico es estable. Son problemas de derivar y sustituir, con unidades que hay que cuidar.",
  guide: "Aprende primero el método de balances: casi todas las ecuaciones del curso salen de ahí. Después transporte y Darcy, luego mecánica del continuo, y al final la simulación numérica, que es aplicar todo lo anterior en una malla.",
  route: [
    { title: "Sistemas continuos y balances", detail: "Derivada material, teorema de Reynolds y ecuación general de balance. El método del que salen todas las demás." },
    { title: "Transporte", detail: "Advección, difusión, ley de Fick y número de Péclet. De dónde sale cada término." },
    { title: "Medios porosos", detail: "Porosidad, ley de Darcy, velocidad real y ecuación de flujo." },
    { title: "Mecánica del continuo", detail: "Esfuerzos, deformaciones, elasticidad, Navier-Stokes y Bernoulli." },
    { title: "Simulación numérica 1D", detail: "Diferencias finitas, estabilidad, CFL y verificación. Dónde falla un esquema." }
  ],
  modules: [
    {
      id: "cm-m1",
      title: "Sistemas continuos y el método sistemático de balance",
      level: "base",
      hours: 5,
      objectives: [
        "Distinguir la descripción lagrangiana de la euleriana y derivar la derivada material.",
        "Formular un balance de una propiedad extensiva sobre un volumen de control.",
        "Derivar la ecuación general de balance y reconocer las ecuaciones de conservación como casos particulares.",
        "Aplicar el balance a un caso 1D con área variable."
      ],
      lesson: `
<h4>Qué es un sistema continuo</h4>
<p>En un medio continuo se supone que las propiedades están definidas en todo punto y varían de forma suave: se ignora la estructura molecular. Esa hipótesis permite usar cálculo diferencial e integral y es válida cuando la escala del problema es mucho mayor que la escala molecular. La modelación consistente sigue un método: definir el sistema, elegir las propiedades, escribir los balances, añadir las ecuaciones constitutivas y cerrar el problema con condiciones iniciales y de frontera.</p>

<h4>Dos formas de mirar el movimiento</h4>
<p>La descripción <strong>lagrangiana</strong> sigue a cada partícula: se etiqueta cada una y se describe su trayectoria. La <strong>euleriana</strong> fija la atención en un punto del espacio y observa qué pasa por él. En fluidos se usa la segunda, pero las leyes de Newton están escritas para partículas, así que hace falta un puente: la <strong>derivada material</strong>.</p>
<pre><code>Dφ/Dt = ∂φ/∂t + v · ∇φ</code></pre>
<div class="callout"><div class="ct">De dónde sale</div><p>Si una partícula se mueve, su posición cambia con velocidad <code>v</code>. Aplicando la regla de la cadena a <code>φ(x(t), y(t), z(t), t)</code>:</p><p><code>dφ/dt = ∂φ/∂t + (∂φ/∂x)(dx/dt) + (∂φ/∂y)(dy/dt) + (∂φ/∂z)(dz/dt)</code></p><p>Los cocientes de posiciones son las componentes de la velocidad, y la suma de los tres términos espaciales es <code>v·∇φ</code>. El primer término es el cambio local (lo que cambia en el punto fijo) y el segundo es el cambio convectivo (lo que llega arrastrado por el movimiento).</p></div>

<h4>Propiedades extensivas e intensivas</h4>
<p>Una propiedad <strong>extensiva</strong> depende del tamaño del sistema (masa, energía, cantidad de movimiento); una <strong>intensiva</strong> no (densidad, temperatura, concentración). Toda extensiva se escribe como integral de una intensiva por unidad de masa o volumen:</p>
<pre><code>B(t) = ∫_V ρ(x,t) · β(x,t) dV</code></pre>
<p>donde <code>β</code> es la propiedad por unidad de masa. Con <code>β = 1</code> se obtiene la masa; con <code>β = v</code>, la cantidad de movimiento; con <code>β = e + v²/2</code>, la energía.</p>

<h4>El postulado fundamental</h4>
<p>Toda propiedad extensiva cumple, sobre un volumen de control fijo:</p>
<pre><code>dB/dt = (generación interna) + (flujo neto que entra por la frontera)</code></pre>
<p>Es decir, lo que cambia dentro es lo que se produce más lo que atraviesa la superficie. Escrito con integrales de superficie:</p>
<pre><code>dB/dt = ∫_V s dV − ∮_S J · n dS</code></pre>
<p>con <code>s</code> la fuente por unidad de volumen y <code>J</code> el flujo (positivo hacia fuera).</p>

<h4>Teorema de Reynolds y ecuación general</h4>
<p>Para pasar de la visión lagrangiana a la euleriana se usa el teorema de transporte de Reynolds:</p>
<pre><code>d/dt ∫_V ρβ dV = ∫_V [ ∂(ρβ)/∂t + ∇·(ρβv) ] dV</code></pre>
<p>Igualando con el postulado y aplicando el teorema de la divergencia, como el volumen es arbitrario el integrando debe anularse:</p>
<pre><code>∂(ρβ)/∂t + ∇·(ρβ v) = s</code></pre>
<div class="callout"><div class="ct">De dónde sale</div><p>El término <code>∂(ρβ)/∂t</code> es la acumulación local; <code>∇·(ρβv)</code> es el transporte convectivo neto (lo que entra menos lo que sale); y <code>s</code> agrupa fuentes y sumideros. Ésta es la <strong>forma conservativa</strong>: si <code>s = 0</code>, lo que sale por la frontera es exactamente lo que disminuye dentro. Todas las ecuaciones del curso son esta misma ecuación con distintas elecciones de <code>β</code> y <code>s</code>.</p></div>
<table>
  <tr><th>Propiedad</th><th>β</th><th>Ecuación resultante</th></tr>
  <tr><td>Masa</td><td>1</td><td><code>∂ρ/∂t + ∇·(ρv) = 0</code> (continuidad)</td></tr>
  <tr><td>Cantidad de movimiento</td><td>v</td><td><code>ρ Dv/Dt = ∇·σ + ρf</code> (Cauchy)</td></tr>
  <tr><td>Energía</td><td>e + v²/2</td><td>Balance de energía con flujo de calor y trabajo</td></tr>
  <tr><td>Especie química</td><td>c/ρ</td><td>Transporte de solutos</td></tr>
</table>
<p>La <strong>forma no conservativa</strong> se obtiene expandiendo la divergencia y usando la continuidad. Para una especie de concentración <code>c</code>, con <code>ρ</code> constante:</p>
<pre><code>∂c/∂t + v·∇c = ∇·(D∇c) + R</code></pre>

<h4>Ejemplo: flujo 1D incompresible con área variable</h4>
<p>Para flujo estacionario incompresible en un tubo, la continuidad integrada sobre un volumen entre dos secciones da:</p>
<pre><code>v₁ A₁ = v₂ A₂</code></pre>
<p>Ejemplo. <code>A₁ = 0,01 m²</code>, <code>v₁ = 2 m/s</code>, <code>A₂ = 0,005 m²</code>: <code>v₂ = 2 × 0,01 / 0,005 = 4 m/s</code>. La velocidad se duplica al reducir el área a la mitad. Esta relación es el balance de masa aplicado, no una regla empírica.</p>

<h4>Qué se evalúa</h4>
<ul>
  <li>Calcular una derivada material con un campo de velocidad dado.</li>
  <li>Escribir el balance de una propiedad y reducir la ecuación general al caso pedido.</li>
  <li>Explicar la diferencia entre forma conservativa y no conservativa.</li>
  <li>Aplicar continuidad a un caso con área variable.</li>
</ul>
      `,
      keyPoints: [
        "Derivada material: Dφ/Dt = ∂φ/∂t + v·∇φ (cambio local más convectivo).",
        "Propiedad extensiva = integral de la intensiva por unidad de masa.",
        "Postulado: lo que cambia dentro = lo generado + lo que entra por la frontera.",
        "Ecuación general: ∂(ρβ)/∂t + ∇·(ρβv) = s.",
        "Masa con β=1 da continuidad; momento con β=v da la ecuación de Cauchy."
      ],
      traps: [
        "Confundir la derivada parcial con la material: la parcial ignora el movimiento.",
        "Olvidar el signo del flujo: positivo hacia fuera en el postulado.",
        "Aplicar la forma no conservativa a un problema con densidad variable sin ajustar."
      ],
      resources: [
        { type: "libro", title: "Numerical Modeling in Science and Engineering", author: "Allen, Herrera y Pinder", note: "Texto base del curso: formulación de modelos y balances.", url: "" },
        { type: "libro", title: "Introduction to the Mechanics of a Continuous Medium", author: "Lawrence E. Malvern", note: "Referencia de cinemática del continuo, derivada material y esfuerzos.", url: "" },
        { type: "libro", title: "Introduction to Continuum Mechanics", author: "Morton E. Gurtin", note: "Formulación rigurosa de los balances con notación clara.", url: "" },
        { type: "video", title: "18.085 Computational Science and Engineering I", author: "Gilbert Strang, MIT", note: "Balances, ecuaciones diferenciales y diferencias finitas con enfoque aplicado.", url: "https://ocw.mit.edu/courses/18-085-computational-science-and-engineering-i-fall-2008/" }
      ],
      quiz: [
        { q: "La derivada material de una propiedad escalar es:", options: ["∂φ/∂t", "v·∇φ", "∂φ/∂t + v·∇φ", "∇²φ"], answer: 2, explain: "Suma el cambio local en el punto y el cambio convectivo debido al movimiento." },
        { q: "En la ecuación general ∂(ρβ)/∂t + ∇·(ρβv) = s, el término ∇·(ρβv) representa:", options: ["La acumulación", "El transporte convectivo neto", "La fuente", "La difusión"], answer: 1, explain: "Es el flujo neto que entra menos el que sale, por unidad de volumen." },
        { q: "Si en un tubo el área se reduce de 0,02 m² a 0,005 m² y la velocidad inicial es 1 m/s, la velocidad final es:", options: ["0,25 m/s", "1 m/s", "4 m/s", "8 m/s"], answer: 2, explain: "v₂ = v₁A₁/A₂ = 1 × 0,02/0,005 = 4 m/s." },
        { q: "Elegir β = 1 en la ecuación general produce:", options: ["La ecuación de energía", "La ecuación de continuidad", "La ecuación de Cauchy", "La ley de Darcy"], answer: 1, explain: "β=1 corresponde a la masa, y el balance de masa es la ecuación de continuidad." },
        { q: "La forma conservativa de un balance se caracteriza por:", options: ["Usar la derivada material", "Escribir los términos como divergencias, de modo que se conserva exactamente lo que entra y sale", "No tener fuentes", "Ser siempre estacionaria"], answer: 1, explain: "Al expresar el transporte como divergencia, el balance discreto conserva la propiedad sin pérdidas artificiales." }
      ]
    },
    {
      id: "cm-m2",
      title: "Transporte: advección, difusión y ley de Fick",
      level: "intermedio",
      hours: 5,
      objectives: [
        "Derivar la ley de Fick a partir de un modelo de caminata aleatoria.",
        "Escribir la ecuación de advección-difusión y estimar la escala de tiempo de difusión.",
        "Interpretar el número de Péclet y decidir qué mecanismo domina.",
        "Resolver un caso estacionario 1D con condiciones de frontera."
      ],
      lesson: `
<h4>Dos mecanismos de transporte</h4>
<p>Una sustancia se mueve por dos mecanismos. La <strong>advección</strong> la arrastra con el fluido: el término <code>v·∇c</code>. La <strong>difusión</strong> la transporta de zonas de mayor a menor concentración por movimiento molecular aleatorio: el término <code>∇·(D∇c)</code>. La ecuación completa, para densidad constante, es:</p>
<pre><code>∂c/∂t + v·∇c = ∇·(D∇c) + R</code></pre>
<p>El término <code>R</code> agrupa reacciones o decaimiento. Si <code>R = −k·c</code>, la sustancia decae exponencialmente; si <code>R</code> es positivo, se produce.</p>

<h4>Ley de Fick</h4>
<pre><code>J = −D ∇c</code></pre>
<p>El flujo es proporcional al gradiente y va en sentido contrario: de mayor a menor concentración. <code>D</code> es el coeficiente de difusión, en <code>m²/s</code>.</p>
<div class="callout"><div class="ct">De dónde sale</div><p>Modelo de caminata aleatoria en 1D: una partícula salta <code>Δx</code> a izquierda o derecha con igual probabilidad cada <code>Δt</code>. La concentración a la izquierda de un plano es <code>c − (Δx/2)∂c/∂x</code> y a la derecha <code>c + (Δx/2)∂c/∂x</code>. El flujo neto es el número de partículas que cruzan por unidad de área y tiempo: <code>J = [c_izq·Δx/2 − c_der·Δx/2]/Δt = −(Δx²/(2Δt))·∂c/∂x</code>. Comparando con la ley de Fick se identifica <code>D = Δx²/(2Δt)</code>. Así, la difusión no es una fuerza: es el resultado estadístico del movimiento aleatorio.</p></div>
<p>La misma ley aparece en otros campos con otro nombre: Fourier para el calor (<code>q = −k∇T</code>) y Ohm para la corriente (<code>J = −σ∇V</code>). La estructura matemática es idéntica.</p>

<h4>Escala de tiempo de la difusión</h4>
<p>Del balance de magnitud <code>c/t ~ D c/L²</code> se obtiene el tiempo característico:</p>
<pre><code>t_difusión ~ L² / D</code></pre>
<p>Ejemplo. Un soluto con <code>D = 10⁻⁹ m²/s</code> en agua tarda en recorrer <code>L = 1 mm</code>: <code>t = (10⁻³)² / 10⁻⁹ = 1000 s ≈ 17 min</code>. Para <code>L = 1 cm</code>, el tiempo es 100 veces mayor (≈ 28 h). La dependencia cuadrática explica por qué la difusión es eficaz a escala pequeña y lenta a escala humana.</p>

<h4>Número de Péclet</h4>
<p>Compara el transporte advectivo con el difusivo:</p>
<pre><code>Pe = v · L / D</code></pre>
<p>Con <code>Pe ≫ 1</code> domina la advección y aparecen frentes abruptos; con <code>Pe ≪ 1</code> domina la difusión y los perfiles son suaves. Ejemplo: agua a <code>v = 10⁻³ m/s</code>, <code>L = 0,1 m</code>, <code>D = 10⁻⁹ m²/s</code>: <code>Pe = 10⁻⁴/10⁻⁹ = 10⁵</code>. La advección domina por completo.</p>

<h4>Caso estacionario 1D con solución exacta</h4>
<p>Con <code>v</code> constante y sin reacción, en régimen estacionario la ecuación es <code>v dc/dx = D d²c/dx²</code>. Con <code>c(0) = 0</code> y <code>c(L) = 1</code>, la solución es:</p>
<pre><code>c(x) = (1 − e^(Pe·x/L)) / (1 − e^Pe)</code></pre>
<p>Con <code>Pe = 10</code>, el perfil se concentra cerca de <code>x = L</code>: la difusión solo suaviza una capa de espesor relativo <code>≈ 1/Pe</code>. Este resultado es la base para entender por qué los esquemas numéricos de advección necesitan cuidado: el mismo número gobierna el error.</p>

<h4>Difusión en medios porosos</h4>
<p>En un medio poroso, la difusión efectiva es menor porque el camino es tortuoso: <code>D_ef = D·φ/τ</code>, con <code>φ</code> la porosidad y <code>τ</code> la tortuosidad. Además, si el soluto se adsorbe en la matriz, aparece un factor de retardo <code>R_d = 1 + ρ_b K_d / φ</code> que ralentiza el frente. Estos dos efectos explican por qué un contaminante tarda mucho más de lo que sugiere <code>D</code> en agua libre.</p>

<h4>Qué se evalúa</h4>
<ul>
  <li>Derivar Fick desde la caminata aleatoria y obtener <code>D = Δx²/(2Δt)</code>.</li>
  <li>Calcular tiempos de difusión y compararlos con el transporte advectivo.</li>
  <li>Interpretar <code>Pe</code> y predecir la forma del perfil.</li>
  <li>Escribir la ecuación con reacción y explicar el decaimiento.</li>
</ul>
      `,
      keyPoints: [
        "Transporte = advección (v·∇c) + difusión (∇·(D∇c)) + reacción.",
        "Ley de Fick: J = −D∇c; de la caminata aleatoria, D = Δx²/(2Δt).",
        "Tiempo de difusión ~ L²/D: cuadrático en la distancia.",
        "Péclet Pe = vL/D decide quién domina.",
        "En medios porosos: D_ef incluye porosidad y tortuosidad, y la adsorción añade retardo."
      ],
      traps: [
        "Olvidar que D tiene unidades de m²/s y no de m/s.",
        "Confundir el flujo J (cantidad por área y tiempo) con la velocidad del fluido.",
        "Aplicar el tiempo L²/D a un problema dominado por advección."
      ],
      resources: [
        { type: "libro", title: "Numerical Modeling in Science and Engineering", author: "Allen, Herrera y Pinder", note: "Ecuaciones de transporte, formulación y casos estacionarios.", url: "" },
        { type: "libro", title: "Computational Methods in Subsurface Flow", author: "Huyakorn y Pinder", note: "Transporte en medios porosos con difusión, adsorción y retardo.", url: "" },
        { type: "libro", title: "Introduction to the Mechanics of a Continuous Medium", author: "Malvern", note: "Flujos difusivos y su formulación en el continuo.", url: "" },
        { type: "video", title: "18.085 Computational Science and Engineering I", author: "Gilbert Strang, MIT", note: "Difusión, ecuaciones de transporte y estabilidad con ejemplos.", url: "https://ocw.mit.edu/courses/18-085-computational-science-and-engineering-i-fall-2008/" }
      ],
      quiz: [
        { q: "La ley de Fick establece que el flujo difusivo es:", options: ["Proporcional al gradiente y en su misma dirección", "Proporcional al gradiente y en sentido contrario", "Independiente del gradiente", "Proporcional a la divergencia"], answer: 1, explain: "J = −D∇c: el signo negativo indica que va de mayor a menor concentración." },
        { q: "En la caminata aleatoria 1D con paso Δx y tiempo Δt, el coeficiente de difusión es:", options: ["Δx/Δt", "Δx²/Δt", "Δx²/(2Δt)", "2Δx²/Δt"], answer: 2, explain: "Al igualar el flujo neto con la ley de Fick se obtiene D = Δx²/(2Δt)." },
        { q: "Un soluto con D = 10⁻⁹ m²/s difunde en 1 cm. ¿Tiempo característico aproximado?", options: ["10 s", "1000 s", "10⁵ s", "10⁷ s"], answer: 2, explain: "t ≈ L²/D = (10⁻²)²/10⁻⁹ = 10⁵ s (unas 28 horas)." },
        { q: "Con Pe = 100, ¿qué mecanismo domina?", options: ["La difusión", "La advección", "Ninguno", "La reacción"], answer: 1, explain: "Un Péclet alto indica que el transporte convectivo supera ampliamente al difusivo." },
        { q: "El factor de retardo en un medio poroso con adsorción hace que el frente:", options: ["Se acelere", "Se desplace más despacio", "No cambie", "Desaparezca"], answer: 1, explain: "Parte del soluto se adsorbe y deja de viajar con el fluido, lo que retrasa el frente." }
      ]
    },
    {
      id: "cm-m3",
      title: "Flujo en medios porosos: porosidad y ley de Darcy",
      level: "intermedio",
      hours: 5,
      objectives: [
        "Definir porosidad, saturación y permeabilidad con sus unidades.",
        "Aplicar la ley de Darcy y distinguirla de la ley de un fluido libre.",
        "Relacionar la velocidad de Darcy con la velocidad real en los poros.",
        "Derivar la ecuación de flujo en medios porosos para casos especiales."
      ],
      lesson: `
<h4>Qué es un medio poroso</h4>
<p>Un medio poroso es un sólido con huecos conectados por los que circula un fluido: suelos, rocas, filtros, tejidos. Se describe con:</p>
<ul>
  <li><strong>Porosidad</strong> <code>φ = V_poros / V_total</code>, adimensional, típicamente 0,05–0,4.</li>
  <li><strong>Saturación</strong> <code>S_i = V_i / V_poros</code>; en un sistema multifásico <code>Σ S_i = 1</code>.</li>
  <li><strong>Permeabilidad</strong> <code>k</code>, en <code>m²</code>; mide la facilidad con que el medio deja pasar el fluido. La unidad práctica es el darcy: <code>1 D ≈ 9,87×10⁻¹³ m²</code>.</li>
  <li><strong>Tortuosidad</strong> <code>τ</code>: cuánto más largo es el camino real que la distancia recta.</li>
</ul>
<p>La permeabilidad es una propiedad del medio, no del fluido; la viscosidad es del fluido. Confundirlas es el error más común del tema.</p>

<h4>Ley de Darcy</h4>
<p>Experimentalmente, el caudal por unidad de área es proporcional al gradiente de presión e inversamente proporcional a la viscosidad:</p>
<pre><code>q = −(k/μ) ∇p</code></pre>
<p>donde <code>q</code> es la <strong>velocidad de Darcy</strong> (caudal por área total, <code>m/s</code>), <code>k</code> la permeabilidad (<code>m²</code>), <code>μ</code> la viscosidad dinámica (<code>Pa·s</code>) y <code>p</code> la presión (<code>Pa</code>).</p>
<div class="callout"><div class="ct">De dónde sale (y de dónde no)</div><p>Darcy la obtuvo experimentalmente con columnas de arena: el caudal crecía linealmente con la diferencia de carga y el área, y decrecía con la longitud. La deducción desde Navier-Stokes se hace promediando el flujo en los poros; el resultado es que el término viscoso se convierte en un término de arrastre proporcional a la velocidad, y de ahí <code>q ∝ ∇p</code>. La ley deja de valer en flujo turbulento (Reynolds alto) o con gradientes enormes.</p></div>
<p>Ejemplo. <code>k = 10⁻¹² m²</code>, <code>μ = 10⁻³ Pa·s</code>, <code>Δp/L = 10⁵ Pa/m</code>:</p>
<pre><code>q = (10⁻¹² / 10⁻³) × 10⁵ = 10⁻⁴ m/s</code></pre>
<p>Si la porosidad es <code>φ = 0,2</code>, la velocidad media real en los poros es <code>v = q/φ = 5×10⁻⁴ m/s</code>.</p>

<h4>Velocidad de Darcy y velocidad real</h4>
<pre><code>v_real = q / φ</code></pre>
<p>La velocidad de Darcy es un caudal repartido por toda la sección, incluida la parte sólida; por eso es menor que la velocidad real del fluido, que solo circula por los huecos. En el examen, usar <code>q</code> donde se pide la velocidad del fluido es un error típico.</p>

<h4>Ecuación de flujo</h4>
<p>Combinando el balance de masa con Darcy:</p>
<pre><code>∂(φρ)/∂t + ∇·(ρq) = 0
q = −(k/μ)∇p</code></pre>
<p>Casos especiales:</p>
<ul>
  <li><strong>Fluido y matriz incompresibles, régimen estacionario</strong>: <code>∇·q = 0</code>, y sustituyendo Darcy, <code>∇·((k/μ)∇p) = 0</code>. Con <code>k</code> y <code>μ</code> constantes queda la ecuación de Laplace <code>∇²p = 0</code>.</li>
  <li><strong>Flujo transitorio con almacenamiento</strong>: aparece la ecuación de difusión de la presión, <code>φ c_t ∂p/∂t = ∇·((k/μ)∇p)</code>, donde <code>c_t</code> es la compresibilidad total. Tiene la misma forma que la ecuación del calor.</li>
  <li><strong>Flujo radial hacia un pozo</strong>: la solución estacionaria es logarítmica en el radio, <code>p(r) ∝ ln r</code>, y de ahí la ecuación de afluencia de un pozo.</li>
</ul>
<p>Que la ecuación de Laplace gobierne el flujo estacionario incompresible tiene una consecuencia práctica: se pueden reutilizar soluciones y analogías (por ejemplo, redes eléctricas) para resolver problemas de flujo.</p>

<h4>Rango de validez</h4>
<p>Darcy supone flujo laminar y régimen lento. El número de Reynolds del medio poroso se estima con <code>Re = ρ q d / μ</code>, donde <code>d</code> es un tamaño característico de poro. Con <code>Re</code> bajo (menor que ~1–10 según el medio) la ley es válida; con valores altos aparece una corrección no lineal (Forchheimer).</p>

<h4>Qué se evalúa</h4>
<ul>
  <li>Calcular <code>q</code> con Darcy y convertir unidades de permeabilidad.</li>
  <li>Distinguir velocidad de Darcy de velocidad real en los poros.</li>
  <li>Reducir la ecuación de flujo a Laplace en el caso estacionario incompresible.</li>
  <li>Justificar el rango de validez con el número de Reynolds.</li>
</ul>
      `,
      keyPoints: [
        "Porosidad φ = V_poros/V_total; saturación ΣS_i = 1.",
        "Permeabilidad en m² (1 D ≈ 9,87×10⁻¹³ m²); es propiedad del medio, no del fluido.",
        "Darcy: q = −(k/μ)∇p; la velocidad real en los poros es q/φ.",
        "Flujo estacionario incompresible: ∇²p = 0 (Laplace).",
        "Darcy vale en régimen laminar; con Re alto hay correcciones no lineales."
      ],
      traps: [
        "Confundir permeabilidad con porosidad: una no implica la otra.",
        "Usar la velocidad de Darcy como velocidad del fluido en los poros.",
        "Olvidar la viscosidad en la fórmula o mezclar unidades de darcy y m²."
      ],
      resources: [
        { type: "libro", title: "Computational Methods in Subsurface Flow", author: "Huyakorn y Pinder", note: "Darcy, ecuación de flujo y métodos numéricos asociados.", url: "" },
        { type: "libro", title: "Petroleum Reservoir Simulation", author: "Aziz y Settari", note: "Aplicación de Darcy y de las ecuaciones de flujo a yacimientos.", url: "" },
        { type: "libro", title: "Numerical Modeling in Science and Engineering", author: "Allen, Herrera y Pinder", note: "Formulación de modelos en medios porosos.", url: "" },
        { type: "video", title: "Groundwater flow (clases)", author: "Cursos abiertos de hidrología", note: "Darcy aplicado con ejemplos de acuíferos y pozos.", url: "" }
      ],
      quiz: [
        { q: "¿Cuál es la unidad de la permeabilidad en el SI?", options: ["Pa·s", "m²", "m/s", "Adimensional"], answer: 1, explain: "La permeabilidad tiene dimensiones de área; 1 darcy ≈ 9,87×10⁻¹³ m²." },
        { q: "Con k = 2×10⁻¹² m², μ = 10⁻³ Pa·s y Δp/L = 10⁴ Pa/m, la velocidad de Darcy es:", options: ["2×10⁻⁵ m/s", "2×10⁻⁴ m/s", "2×10⁻³ m/s", "2×10⁻⁶ m/s"], answer: 0, explain: "q = (2×10⁻¹²/10⁻³) × 10⁴ = 2×10⁻⁵ m/s." },
        { q: "Si la porosidad es 0,25 y la velocidad de Darcy es 10⁻⁴ m/s, la velocidad real en los poros es:", options: ["2,5×10⁻⁵ m/s", "10⁻⁴ m/s", "4×10⁻⁴ m/s", "2,5×10⁻⁴ m/s"], answer: 2, explain: "v = q/φ = 10⁻⁴/0,25 = 4×10⁻⁴ m/s." },
        { q: "En flujo estacionario incompresible con k y μ constantes, la ecuación de presión es:", options: ["Ecuación de onda", "Ecuación de Laplace", "Ecuación de advección", "Ecuación de Navier-Stokes"], answer: 1, explain: "∇·((k/μ)∇p)=0 se reduce a ∇²p = 0." },
        { q: "¿Cuál es una condición de validez de la ley de Darcy?", options: ["Flujo turbulento", "Flujo laminar y lento", "Gradientes muy altos", "Fluido compresible a alta velocidad"], answer: 1, explain: "Con flujo turbulento o gradientes extremos aparece comportamiento no lineal y Darcy falla." }
      ]
    },
    {
      id: "cm-m4",
      title: "Mecánica del continuo: esfuerzos, elasticidad y fluidos",
      level: "avanzado",
      hours: 5,
      objectives: [
        "Escribir los balances de masa, momento y energía en forma diferencial.",
        "Interpretar el tensor de esfuerzos y el gradiente de deformaciones.",
        "Aplicar la ley de Hooke generalizada y calcular los parámetros de Lamé.",
        "Derivar Navier-Stokes desde el balance de momento y usar Bernoulli."
      ],
      lesson: `
<h4>Los tres balances del continuo</h4>
<p>Todo medio continuo cumple tres leyes de conservación, que son la ecuación general con distintas propiedades:</p>
<pre><code>Masa:      ∂ρ/∂t + ∇·(ρv) = 0
Momento:   ρ (∂v/∂t + v·∇v) = ∇·σ + ρ f
Energía:   ρ De/Dt = σ : ∇v − ∇·q + ρ r</code></pre>
<p>En el momento, <code>σ</code> es el tensor de esfuerzos y <code>f</code> las fuerzas por unidad de masa (gravedad). En la energía, <code>σ : ∇v</code> es el trabajo de las fuerzas internas, <code>q</code> el flujo de calor y <code>r</code> las fuentes.</p>
<div class="callout"><div class="ct">De dónde sale la ecuación de Cauchy</div><p>Se aplica el balance de cantidad de movimiento a un volumen de control: la variación de momento es igual a las fuerzas de superficie (integral de <code>σ·n</code>) más las de volumen (integral de <code>ρf</code>). Con el teorema de la divergencia, la fuerza de superficie se convierte en la integral de <code>∇·σ</code>. Pasando la derivada de la integral de momento al interior y usando la continuidad, se obtiene <code>ρ Dv/Dt = ∇·σ + ρf</code>.</p></div>

<h4>Tensor de esfuerzos</h4>
<p>El esfuerzo en un punto depende del plano de corte; el tensor reúne las nueve componentes <code>σ_ij</code> (normal cuando <code>i = j</code>, cortante cuando no). Por conservación del momento angular el tensor es simétrico, lo que deja seis componentes independientes. La presión de un fluido en reposo es isotrópica: <code>σ = −p I</code>.</p>

<h4>Deformación y elasticidad</h4>
<p>El <strong>gradiente de deformaciones</strong> relaciona la configuración deformada con la de referencia: <code>F = ∂x/∂X</code>. En pequeñas deformaciones se usa el tensor de deformación lineal:</p>
<pre><code>ε = ½ (∇u + ∇uᵀ)</code></pre>
<p>La <strong>ley de Hooke generalizada</strong> relaciona esfuerzo y deformación en un material elástico isótropo:</p>
<pre><code>σ = λ · tr(ε) · I + 2 μ ε</code></pre>
<p>donde <code>λ</code> y <code>μ</code> son los parámetros de Lamé. Se relacionan con el módulo de Young <code>E</code> y el coeficiente de Poisson <code>ν</code>:</p>
<pre><code>μ = E / (2(1 + ν))
λ = E ν / ((1 + ν)(1 − 2ν))</code></pre>
<p>Ejemplo con acero, <code>E = 200 GPa</code> y <code>ν = 0,3</code>: <code>μ = 200/(2×1,3) ≈ 76,9 GPa</code> y <code>λ = 200×0,3/(1,3×0,4) ≈ 115,4 GPa</code>. En 1D, con una sola dirección de tracción, la ley se reduce a <code>σ = E ε</code>.</p>
<p>Sustituyendo Hooke en el balance de momento se obtiene la ecuación elastodinámica de Navier-Cauchy:</p>
<pre><code>ρ ü = (λ + μ) ∇(∇·u) + μ ∇²u + ρ f</code></pre>
<p>En estática (<code>ü = 0</code>) es la ecuación que gobierna el desplazamiento de un sólido elástico.</p>

<h4>Fluidos: de Newton a Navier-Stokes</h4>
<p>En un fluido newtoniano el esfuerzo viscoso es proporcional a la tasa de deformación:</p>
<pre><code>σ = −p I + 2 μ D,     D = ½(∇v + ∇vᵀ)</code></pre>
<p>Sustituyendo en la ecuación de Cauchy y suponiendo viscosidad constante:</p>
<pre><code>ρ (∂v/∂t + v·∇v) = −∇p + μ ∇²v + ρ f</code></pre>
<p>Ésta es la ecuación de Navier-Stokes. Cada término tiene un significado: la aceleración local, la convectiva (no lineal, la fuente de la turbulencia), el gradiente de presión, la difusión viscosa y las fuerzas externas.</p>
<p>Con <code>μ = 0</code> queda la ecuación de Euler, que describe fluidos ideales no viscosos. Para flujo estacionario, incompresible e irrotacional, integrando Euler a lo largo de una línea de corriente se obtiene Bernoulli:</p>
<pre><code>p + ½ ρ v² + ρ g z = constante</code></pre>
<div class="callout"><div class="ct">De dónde sale Bernoulli</div><p>A lo largo de una línea de corriente, la componente de la aceleración convectiva se escribe como <code>v dv/ds</code>. Integrando <code>−dp/ds = ρ v dv/ds + ρ g dz/ds</code> respecto al arco <code>s</code> se obtiene la suma constante. Es un balance de energía por unidad de volumen: presión, energía cinética y energía potencial. Solo vale en flujo ideal, estacionario e incompresible a lo largo de una línea de corriente.</p></div>
<p>Ejemplo. Agua (<code>ρ = 1000 kg/m³</code>) en un tubo horizontal: <code>v₁ = 1 m/s</code> con <code>p₁ = 200 kPa</code>, y el tubo se estrecha hasta <code>v₂ = 4 m/s</code>. Aplicando Bernoulli:</p>
<pre><code>p₂ = p₁ + ½ρ(v₁² − v₂²) = 200 000 + 500(1 − 16) = 192 500 Pa ≈ 192,5 kPa</code></pre>
<p>La presión baja donde la velocidad sube: es el mismo efecto que sustenta un ala.</p>

<h4>Número de Reynolds</h4>
<pre><code>Re = ρ v L / μ</code></pre>
<p>Compara inercia con viscosidad. Con <code>Re</code> bajo el flujo es laminar y ordenado; con <code>Re</code> alto aparecen inestabilidades y turbulencia. Ejemplo: agua a <code>v = 0,1 m/s</code> en un conducto de <code>L = 0,05 m</code> con <code>μ = 10⁻³ Pa·s</code>: <code>Re = 1000×0,1×0,05/0,001 = 5000</code>, régimen turbulento.</p>

<h4>Qué se evalúa</h4>
<ul>
  <li>Escribir y explicar los tres balances.</li>
  <li>Calcular parámetros de Lamé a partir de E y ν, o la ley de Hooke 1D.</li>
  <li>Derivar Navier-Stokes desde Cauchy y explicar cada término.</li>
  <li>Aplicar Bernoulli y calcular Reynolds.</li>
</ul>
      `,
      keyPoints: [
        "Tres balances: masa (continuidad), momento (Cauchy) y energía.",
        "El tensor de esfuerzos es simétrico; en un fluido en reposo σ = −pI.",
        "Hooke isótropo: σ = λ·tr(ε)I + 2με; μ = E/(2(1+ν)), λ = Eν/((1+ν)(1−2ν)).",
        "Navier-Stokes sale de Cauchy con σ = −pI + 2μD.",
        "Bernoulli es un balance de energía por volumen a lo largo de una línea de corriente."
      ],
      traps: [
        "Aplicar Bernoulli en flujo viscoso o con pérdidas sin añadir el término de pérdida.",
        "Confundir λ y μ de Lamé con la viscosidad y con la conductividad térmica (misma letra, distinto contexto).",
        "Olvidar que Navier-Stokes es no lineal por el término convectivo."
      ],
      resources: [
        { type: "libro", title: "Introduction to the Mechanics of a Continuous Medium", author: "Malvern", note: "Texto base del curso para esfuerzos, deformaciones y balances.", url: "" },
        { type: "libro", title: "Introduction to Continuum Mechanics", author: "Gurtin", note: "Formulación moderna y rigurosa de la elasticidad y los fluidos.", url: "" },
        { type: "libro", title: "Mathematical Principles of Mechanics and Electromagnetism", author: "Chao-Cheng Wang", note: "Referencia complementaria del curso.", url: "" },
        { type: "video", title: "Continuum mechanics (clases)", author: "Cursos abiertos de mecánica", note: "Esfuerzos, deformaciones y ecuaciones constitutivas con ejemplos.", url: "" }
      ],
      quiz: [
        { q: "La ecuación de Cauchy para el momento es:", options: ["ρ Dv/Dt = ∇·σ + ρf", "∂ρ/∂t + ∇·(ρv) = 0", "σ = Eε", "q = −(k/μ)∇p"], answer: 0, explain: "Es el balance de cantidad de movimiento con el tensor de esfuerzos." },
        { q: "Con E = 100 GPa y ν = 0,25, el parámetro μ de Lamé vale:", options: ["25 GPa", "40 GPa", "50 GPa", "80 GPa"], answer: 1, explain: "μ = E/(2(1+ν)) = 100/(2×1,25) = 40 GPa." },
        { q: "Navier-Stokes se obtiene sustituyendo en Cauchy:", options: ["La ley de Hooke", "σ = −pI + 2μD para fluido newtoniano", "La ley de Fick", "La ley de Darcy"], answer: 1, explain: "El esfuerzo de un fluido newtoniano combina presión isotrópica y término viscoso proporcional a la tasa de deformación." },
        { q: "Bernoulli es válido para:", options: ["Cualquier flujo", "Flujo ideal, estacionario e incompresible a lo largo de una línea de corriente", "Solo fluidos compresibles", "Solo flujo turbulento"], answer: 1, explain: "Sin viscosidad, sin régimen transitorio y sin cambios de densidad." },
        { q: "Con ρ = 1000 kg/m³, v = 0,2 m/s, L = 0,1 m y μ = 10⁻³ Pa·s, el Reynolds es:", options: ["200", "2000", "20 000", "200 000"], answer: 2, explain: "Re = 1000 × 0,2 × 0,1 / 10⁻³ = 20 000." }
      ]
    },
    {
      id: "cm-m5",
      title: "Simulación numérica 1D: diferencias finitas y estabilidad",
      level: "avanzado",
      hours: 6,
      objectives: [
        "Discretizar un modelo estacionario y resolver el sistema lineal resultante.",
        "Derivar el esquema explícito para la ecuación de difusión y su condición de estabilidad.",
        "Explicar la condición CFL y la difusión numérica en advección.",
        "Distinguir consistencia, estabilidad y convergencia, y verificar un esquema."
      ],
      lesson: `
<h4>De la ecuación a la malla</h4>
<p>Simular es reemplazar las derivadas por diferencias sobre una malla. Con puntos equiespaciados <code>x_i = iΔx</code> y tiempos <code>t_n = nΔt</code>, las aproximaciones básicas salen de las series de Taylor:</p>
<pre><code>(∂u/∂x)_i ≈ (u_(i+1) − u_(i−1)) / (2Δx)      error O(Δx²)
(∂²u/∂x²)_i ≈ (u_(i+1) − 2u_i + u_(i−1)) / Δx²   error O(Δx²)</code></pre>
<p>La diferencia central es de segundo orden; la hacia adelante o hacia atrás, de primero. El error de truncamiento es lo que se desprecia al sustituir la derivada por la diferencia, y su orden determina con qué rapidez mejora la solución al refinar la malla.</p>

<h4>Modelos estacionarios</h4>
<p>Un modelo estacionario 1D da una ecuación diferencial ordinaria con condiciones de frontera, por ejemplo <code>−(k u')' = f</code>. Discretizando en <code>N</code> nodos interiores se obtiene un sistema lineal tridiagonal <code>A u = b</code> que se resuelve directamente (algoritmo de Thomas, <code>O(N)</code>).</p>
<p>Ejemplo con <code>k = 1</code>, <code>f = 0</code>, fronteras <code>u(0) = 0</code> y <code>u(1) = 1</code>, y <code>Δx = 0,25</code> (tres nodos interiores): la solución discreta es lineal, <code>u = x</code>, y coincide con la exacta. Con <code>f ≠ 0</code> el perfil se curva y el sistema captura esa curvatura.</p>

<h4>Modelos difusivos: esquema explícito</h4>
<p>Para <code>u_t = α u_xx</code>, el esquema explícito (FTCS) es:</p>
<pre><code>u_i^(n+1) = u_i^n + r (u_(i+1)^n − 2u_i^n + u_(i−1)^n),    r = α Δt / Δx²</code></pre>
<p>Es sencillo, pero solo es estable si <code>r ≤ 1/2</code>.</p>
<div class="callout"><div class="ct">De dónde sale r ≤ 1/2</div><p>Se supone una solución de prueba <code>u_i^n = G^n e^{ik i Δx}</code> y se sustituye en el esquema. El factor de amplificación resulta <code>G = 1 − 4r sin²(kΔx/2)</code>. Para que el error no crezca hace falta <code>|G| ≤ 1</code> para todo <code>k</code>. El caso más desfavorable es <code>sin² = 1</code>, que exige <code>1 − 4r ≥ −1</code>, es decir, <code>r ≤ 1/2</code>. Éste es el análisis de von Neumann: estabilidad a partir del crecimiento de los modos de Fourier.</p></div>
<p>Ejemplo. Con <code>α = 10⁻⁶ m²/s</code> y <code>Δx = 0,01 m</code>:</p>
<pre><code>Δt ≤ 0,5 · Δx² / α = 0,5 × 10⁻⁴ / 10⁻⁶ = 50 s</code></pre>
<p>Si la malla se refina a <code>Δx = 0,001 m</code>, el paso de tiempo máximo cae a 0,5 s: el coste crece como <code>1/Δx²</code>. Ésa es la razón de usar esquemas implícitos.</p>
<p>El esquema <strong>implícito</strong> (Euler atrás) evalúa la segunda derivada en el tiempo nuevo y conduce a un sistema tridiagonal en cada paso. Es incondicionalmente estable, a costa de resolver un sistema. Crank-Nicolson promedia ambos tiempos y es de segundo orden, también incondicionalmente estable.</p>

<h4>Modelos no difusivos: advección</h4>
<p>Para <code>u_t + c u_x = 0</code>, el esquema <strong>upwind</strong> usa la diferencia en el sentido del flujo:</p>
<pre><code>u_i^(n+1) = u_i^n − C (u_i^n − u_(i−1)^n),    C = c Δt / Δx  (para c &gt; 0)</code></pre>
<p>La condición de estabilidad es la <strong>CFL</strong>: <code>C ≤ 1</code>.</p>
<div class="callout"><div class="ct">De dónde sale CFL y qué cuesta</div><p>CFL dice que la información no puede avanzar más de una celda por paso de tiempo: en <code>Δt</code> la onda recorre <code>cΔt</code>, y no debe superar <code>Δx</code>. Si se cumple, el esquema es estable. El precio es la <strong>difusión numérica</strong>: el esquema upwind equivale a resolver una ecuación de difusión con coeficiente añadido <code>D_num = (c Δx / 2)(1 − C)</code>. Es error de discretización disfrazado de física: suaviza frentes que deberían ser abruptos. Refinar la malla lo reduce, pero el esquema central (segundo orden) es inestable sin correcciones.</p></div>
<p>Ejemplo. Con <code>c = 1 m/s</code> y <code>Δx = 0,05 m</code>: <code>Δt ≤ 0,05 s</code>. Si se elige <code>Δt = 0,05 s</code>, entonces <code>C = 1</code> y <code>D_num = 0</code>: el esquema transporta exactamente. Con <code>Δt = 0,025 s</code>, <code>C = 0,5</code> y <code>D_num = (1×0,05/2)(0,5) = 0,0125 m²/s</code>, que puede ser enorme comparado con la difusión física.</p>

<h4>Consistencia, estabilidad y convergencia</h4>
<ul>
  <li><strong>Consistencia</strong>: el esquema tiende a la ecuación diferencial al refinar la malla (el error de truncamiento tiende a cero).</li>
  <li><strong>Estabilidad</strong>: los errores no se amplifican con los pasos.</li>
  <li><strong>Convergencia</strong>: la solución numérica tiende a la exacta.</li>
</ul>
<p>El <strong>teorema de equivalencia de Lax</strong> dice que, para un problema lineal bien planteado, consistencia más estabilidad implican convergencia. Por eso se estudia la estabilidad: es la condición que se puede comprobar antes de ejecutar.</p>
<p>La <strong>verificación</strong> práctica consiste en comparar con una solución exacta y medir cómo decrece el error al refinar. Si el esquema es de orden <code>p</code>, al dividir <code>Δx</code> entre 2 el error debe caer aproximadamente por <code>2^p</code>. Si no lo hace, hay un error de programación o una frontera mal tratada. Esto se distingue de la <strong>validación</strong>, que compara con datos experimentales.</p>

<h4>Qué se evalúa</h4>
<ul>
  <li>Escribir el esquema explícito y calcular el <code>Δt</code> máximo permitido.</li>
  <li>Derivar o explicar la condición de estabilidad con von Neumann.</li>
  <li>Aplicar CFL y estimar la difusión numérica.</li>
  <li>Distinguir consistencia, estabilidad, convergencia, verificación y validación.</li>
</ul>
      `,
      keyPoints: [
        "Diferencias centrales: error O(Δx²); hacia adelante: O(Δx).",
        "FTCS para difusión: r = αΔt/Δx² ≤ 1/2; el análisis de von Neumann lo demuestra.",
        "El esquema implícito es incondicionalmente estable pero resuelve un sistema.",
        "Advección upwind: CFL, C = cΔt/Δx ≤ 1, con difusión numérica D_num = (cΔx/2)(1−C).",
        "Lax: consistencia + estabilidad ⇒ convergencia."
      ],
      traps: [
        "Elegir Δt por comodidad sin comprobar r ≤ 1/2 o C ≤ 1: la solución explota.",
        "Confundir difusión numérica con difusión física del modelo.",
        "Llamar validación a comparar con la solución exacta: eso es verificación."
      ],
      resources: [
        { type: "libro", title: "Numerical Modeling in Science and Engineering", author: "Allen, Herrera y Pinder", note: "Texto base: formulación, discretización y estabilidad.", url: "" },
        { type: "libro", title: "Finite Difference Methods for Ordinary and Partial Differential Equations", author: "Randall J. LeVeque", note: "Estabilidad, consistencia y convergencia con demostraciones claras.", url: "" },
        { type: "libro", title: "Computational Methods in Subsurface Flow", author: "Huyakorn y Pinder", note: "Esquemas aplicados a flujo y transporte en medios porosos.", url: "" },
        { type: "video", title: "18.085 Computational Science and Engineering I", author: "Gilbert Strang, MIT", note: "Diferencias finitas, estabilidad y ecuaciones de difusión y advección.", url: "https://ocw.mit.edu/courses/18-085-computational-science-and-engineering-i-fall-2008/" }
      ],
      quiz: [
        { q: "En el esquema explícito para la difusión, la condición de estabilidad es:", options: ["r ≤ 1", "r ≤ 1/2", "r ≥ 1/2", "No hay condición"], answer: 1, explain: "El análisis de von Neumann da |G| ≤ 1 solo si r = αΔt/Δx² ≤ 1/2." },
        { q: "Con α = 10⁻⁶ m²/s y Δx = 0,02 m, el Δt máximo del esquema explícito es:", options: ["50 s", "100 s", "200 s", "500 s"], answer: 2, explain: "Δt ≤ 0,5Δx²/α = 0,5 × 4×10⁻⁴ / 10⁻⁶ = 200 s." },
        { q: "La condición CFL en advección establece que:", options: ["c Δt/Δx ≤ 1", "c Δx/Δt ≤ 1", "Δt ≤ Δx²/α", "No hay restricción"], answer: 0, explain: "La información no puede avanzar más de una celda por paso de tiempo." },
        { q: "La difusión numérica del esquema upwind vale:", options: ["(cΔx/2)(1−C)", "cΔx", "αΔt/Δx²", "c²Δt/2"], answer: 0, explain: "Depende del paso de malla y de C; desaparece cuando C = 1." },
        { q: "Verificar un código numérico consiste en:", options: ["Comparar con datos experimentales", "Comprobar que el error decrece con el orden esperado al refinar", "Aumentar la memoria", "Cambiar el lenguaje"], answer: 1, explain: "La verificación compara con soluciones exactas; la comparación con el experimento es validación." }
      ]
    }
  ],
  books: [
    { type: "libro", title: "Numerical Modeling in Science and Engineering", author: "Allen, Herrera y Pinder", note: "Texto base del curso: formulación de modelos, balances y métodos numéricos.", url: "" },
    { type: "libro", title: "Introduction to the Mechanics of a Continuous Medium", author: "Lawrence E. Malvern", note: "Referencia de cinemática, esfuerzos y ecuaciones constitutivas.", url: "" },
    { type: "libro", title: "Computational Methods in Subsurface Flow", author: "Huyakorn y Pinder", note: "Darcy, transporte en medios porosos y simulación numérica.", url: "" },
    { type: "libro", title: "Petroleum Reservoir Simulation", author: "Aziz y Settari", note: "Aplicación de las ecuaciones de flujo a yacimientos.", url: "" },
    { type: "libro", title: "Introduction to Continuum Mechanics", author: "Morton E. Gurtin", note: "Formulación moderna de la mecánica del continuo.", url: "" },
    { type: "libro", title: "Finite Difference Methods for Ordinary and Partial Differential Equations", author: "Randall J. LeVeque", note: "Estabilidad, consistencia y convergencia con ejemplos.", url: "" }
  ],
  videos: [
    { type: "video", title: "18.085 Computational Science and Engineering I", author: "Gilbert Strang, MIT", note: "Balances, diferencias finitas, estabilidad y ecuaciones de difusión y advección.", url: "https://ocw.mit.edu/courses/18-085-computational-science-and-engineering-i-fall-2008/" },
    { type: "video", title: "Numerical methods for PDEs (clases)", author: "Cursos abiertos de computación científica", note: "Esquemas explícitos e implícitos, von Neumann y verificación.", url: "" }
  ],
  courses: [
    { type: "curso", title: "Computational Science and Engineering I", author: "MIT OpenCourseWare", note: "Curso abierto con problemas de diferencias finitas y estabilidad.", url: "https://ocw.mit.edu/courses/18-085-computational-science-and-engineering-i-fall-2008/" }
  ]
});