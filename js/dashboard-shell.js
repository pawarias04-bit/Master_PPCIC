/* ============================================================
   dashboard-shell.js — Capa visual que compone el Panel con el
   estilo del dashboard violeta (banner, 3 tarjetas, continuar,
   columna derecha con anillo y gráfico de barras).
   No cambia ninguna lógica: solo reorganiza y presenta datos
   que ya exponen Store/UI y reusa los data-action existentes.
   Quitar su <script> devuelve la vista del Panel original.
   ============================================================ */
(function () {
  "use strict";

  var E = function (s) { return UI.esc(s); };

  /* ---------- Activación de la piel ---------- */

  function enableSkin() {
    document.body.classList.add("skin-dashboard");
    reflectThemeOnBody();
  }

  /* data-theme vive en :root. Para que el CSS pueda aplicar los
     tokens oscuros al propio body.skin-dashboard sin pelear con
     especificidades, replicamos el atributo en el body. */
  function reflectThemeOnBody() {
    var t = document.documentElement.getAttribute("data-theme") || "";
    if (t) document.body.setAttribute("data-theme", t);
    else document.body.removeAttribute("data-theme");
  }

  // El tema puede cambiar en Ajustes o con el toggle: observamos :root.
  var themeObserver = new MutationObserver(reflectThemeOnBody);

  /* ---------- Sidebar: títulos de grupo ---------- */

  function enhanceSidebar() {
    var nav = document.getElementById("nav");
    if (!nav || nav.querySelector(".nav-group")) return;

    // Define qué va en cada grupo. Las rutas que no existan se ignoran.
    var groups = [
      { title: "GENERAL", routes: ["panel", "ruta", "horario", "disciplinas"] },
      { title: "ESTUDIO", routes: ["quiz", "simulacro", "evaluaciones", "tutor"] },
      { title: "AJUSTES", routes: ["recordatorios", "recomendaciones", "ajustes"] }
    ];

    // Guardamos los nodos originales por ruta.
    var byRoute = {};
    var items = nav.querySelectorAll(".nav-item");
    for (var i = 0; i < items.length; i++) {
      byRoute[items[i].getAttribute("data-route")] = items[i];
    }

    // Reconstruimos el orden insertando separadores. Solo mete
    // rutas conocidas; si falta alguna, la lista queda como estaba.
    var usadas = {};
    var nuevos = document.createDocumentFragment();
    groups.forEach(function (g) {
      var titulo = document.createElement("div");
      titulo.className = "nav-group";
      titulo.textContent = g.title;
      nuevos.appendChild(titulo);
      g.routes.forEach(function (r) {
        if (byRoute[r]) { nuevos.appendChild(byRoute[r]); usadas[r] = true; }
      });
    });
    // Rutas que no entraron en ningún grupo: las dejamos al final.
    for (var k in byRoute) {
      if (!usadas[k]) nuevos.appendChild(byRoute[k]);
    }
    nav.innerHTML = "";
    nav.appendChild(nuevos);
  }

  /* ---------- Topbar: buscador + botones + chip de perfil ---------- */

  function enhanceTopbar() {
    var bar = document.querySelector(".topbar");
    if (!bar || bar.querySelector(".db-search")) return;

    var right = bar.querySelector(".topbar-right");
    if (!right) return;

    // Buscador en el centro.
    var search = document.createElement("div");
    search.className = "db-search";
    search.innerHTML =
      '<span class="db-search-icon" aria-hidden="true">' +
        '<svg viewBox="0 0 16 16" fill="none" width="16" height="16">' +
          '<circle cx="7" cy="7" r="5" stroke="currentColor" stroke-width="1.6"/>' +
          '<path d="M11 11 L14 14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>' +
        '</svg>' +
      '</span>' +
      '<input id="dbSearchInput" type="text" placeholder="Buscar módulo o disciplina..." autocomplete="off" aria-label="Buscar">' +
      '<div class="db-search-results" id="dbSearchResults" role="listbox"></div>';
    bar.insertBefore(search, right);
    wireSearch(search);

    // Chip de perfil con las iniciales del nombre del estudiante.
    var profile = document.createElement("div");
    profile.className = "db-profile";
    profile.title = "Tu perfil (editable en Ajustes)";
    profile.innerHTML =
      '<span class="db-avatar" id="dbAvatar">E</span>' +
      '<span class="db-pname" id="dbPName">Estudiante</span>';
    profile.setAttribute("data-action", "go");
    profile.setAttribute("data-route", "ajustes");
    profile.style.cursor = "pointer";
    right.appendChild(profile);

    refreshProfile();
  }

  function refreshProfile() {
    var st = Store.settings ? Store.settings() : {};
    var name = (st.studentName || "").trim();
    var inic = name ? name.split(/\s+/).map(function (p) { return p.charAt(0); }).slice(0, 2).join("").toUpperCase() : "E";
    var av = document.getElementById("dbAvatar");
    var pn = document.getElementById("dbPName");
    if (av) av.textContent = inic || "E";
    if (pn) pn.textContent = name || "Estudiante";
  }

  /* ---------- Búsqueda en el currículo ---------- */

  function wireSearch(root) {
    var input = root.querySelector("input");
    var panel = root.querySelector(".db-search-results");
    if (!input || !panel) return;

    var idx = buildSearchIndex();
    var focus = -1;
    var current = [];

    function render(term) {
      term = (term || "").trim().toLowerCase();
      panel.innerHTML = "";
      focus = -1;
      if (!term) { panel.classList.remove("open"); current = []; return; }
      current = idx.filter(function (e) { return e.hay.indexOf(term) !== -1; }).slice(0, 8);
      if (!current.length) {
        panel.innerHTML = '<div class="db-sr-empty">Sin resultados para "' + E(term) + '"</div>';
      } else {
        current.forEach(function (e, i) {
          var el = document.createElement("div");
          el.className = "db-sr";
          el.setAttribute("role", "option");
          el.setAttribute("data-action", "go");
          el.setAttribute("data-route", e.route);
          el.innerHTML =
            '<span>' + e.icon + '</span>' +
            '<span>' + E(e.title) + '</span>' +
            '<span class="db-sr-d">' + E(e.sub) + '</span>';
          el.addEventListener("mouseenter", function () { setFocus(i); });
          panel.appendChild(el);
        });
      }
      panel.classList.add("open");
    }

    function setFocus(i) {
      focus = i;
      var items = panel.querySelectorAll(".db-sr");
      items.forEach(function (n, k) { n.classList.toggle("focus", k === i); });
    }

    input.addEventListener("input", function () { render(input.value); });
    input.addEventListener("focus",  function () { if (input.value) render(input.value); });
    input.addEventListener("blur",   function () { setTimeout(function () { panel.classList.remove("open"); }, 140); });
    input.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") { e.preventDefault(); if (current.length) setFocus((focus + 1) % current.length); }
      else if (e.key === "ArrowUp") { e.preventDefault(); if (current.length) setFocus((focus - 1 + current.length) % current.length); }
      else if (e.key === "Enter") {
        if (focus >= 0 && current[focus]) {
          e.preventDefault();
          App.navigate(current[focus].route);
          input.value = "";
          panel.classList.remove("open");
          input.blur();
        }
      } else if (e.key === "Escape") {
        input.value = ""; panel.classList.remove("open");
      }
    });
  }

  function buildSearchIndex() {
    var out = [];
    UI.disciplines().forEach(function (d) {
      out.push({
        title: d.name, sub: (d.modules || []).length + " módulos",
        icon: d.icon, route: "disciplina/" + d.id,
        hay: (d.name + " " + (d.short || "") + " " + (d.blurb || "")).toLowerCase()
      });
      (d.modules || []).forEach(function (m) {
        out.push({
          title: m.title, sub: d.short || d.name,
          icon: d.icon, route: "estudio/" + m.id,
          hay: (m.title + " " + d.name + " " + (m.level || "")).toLowerCase()
        });
      });
    });
    return out;
  }

  /* ---------- Panel: nueva composición visual ---------- */

  function nextStepLocal() {
    // Reusa la lógica interna de Views cuando está expuesta; si no, hace un fallback mínimo.
    if (Views._internal && typeof Views._internal.nextStep === "function") return Views._internal.nextStep();
    var all = UI.allModules();
    for (var i = 0; i < all.length; i++) {
      var p = Store.moduleProgress(all[i].mod);
      if (!p.read) return { item: all[i], why: "Sin estudiar todavía" };
    }
    for (var j = 0; j < all.length; j++) {
      var q = Store.moduleProgress(all[j].mod);
      if (!q.passed) return { item: all[j], why: q.best === null ? "Falta el quiz" : "Repasar quiz (" + q.best + "%)" };
    }
    return null;
  }

  function orderedLocal() {
    if (Views._internal && typeof Views._internal.orderedModules === "function") return Views._internal.orderedModules();
    return UI.allModules();
  }

  // Racha: días consecutivos (hacia atrás desde hoy) con al menos
  // una actividad registrada. Cuenta quizzes y simulacros.
  function streakDays() {
    var set = {};
    var add = function (iso) {
      if (!iso) return;
      var d = new Date(iso);
      if (isNaN(d)) return;
      set[d.getFullYear() + "-" + d.getMonth() + "-" + d.getDate()] = true;
    };
    (Store.allAttempts() || []).forEach(function (a) { add(a.at); });
    (Store.allSimulacros ? Store.allSimulacros() : []).forEach(function (s) { add(s.at); });

    var count = 0;
    var cursor = new Date();
    for (var i = 0; i < 365; i++) {
      var key = cursor.getFullYear() + "-" + cursor.getMonth() + "-" + cursor.getDate();
      if (set[key]) count++;
      else if (i > 0) break; // permite que hoy aún esté vacío
      cursor.setDate(cursor.getDate() - 1);
    }
    return count;
  }

  // Tres cubos de 10 días para el gráfico de barras: [20-30, 10-20, 0-10] días atrás.
  function activityBuckets() {
    var attempts = (Store.allAttempts() || []).concat(Store.allSimulacros ? Store.allSimulacros() : []);
    var now = Date.now();
    var buckets = [
      { from: 30, to: 20, count: 0, label: "Hace 20-30" },
      { from: 20, to: 10, count: 0, label: "Hace 10-20" },
      { from: 10, to: 0,  count: 0, label: "Últimos 10" }
    ];
    attempts.forEach(function (a) {
      var t = a.at ? new Date(a.at).getTime() : NaN;
      if (isNaN(t)) return;
      var daysAgo = Math.floor((now - t) / 86400000);
      if (daysAgo < 0 || daysAgo >= 30) return;
      for (var i = 0; i < buckets.length; i++) {
        if (daysAgo >= buckets[i].to && daysAgo < buckets[i].from) { buckets[i].count++; break; }
      }
    });
    return buckets;
  }

  function greeting() {
    var h = new Date().getHours();
    if (h < 6)  return "Buenas noches";
    if (h < 13) return "Buenos días";
    if (h < 20) return "Buenas tardes";
    return "Buenas noches";
  }

  function pickContinuing() {
    // Prefiere módulos empezados (read=true) pero sin terminar.
    var all = orderedLocal();
    var started = [];
    var pending = [];
    all.forEach(function (x) {
      var p = Store.moduleProgress(x.mod);
      if (p.read && p.pct < 100) started.push({ x: x, p: p });
      else if (p.pct < 100) pending.push({ x: x, p: p });
    });
    var pick = started.slice(0, 3);
    for (var i = 0; pick.length < 3 && i < pending.length; i++) pick.push(pending[i]);
    return pick.slice(0, 3);
  }

  function renderPanel() {
    var st = Store.settings();
    var ov = Store.overall(UI.curriculum());
    var next = nextStepLocal();
    var discs = UI.disciplines();
    var cont = pickContinuing();
    var buckets = activityBuckets();
    var maxB = Math.max(1, buckets[0].count, buckets[1].count, buckets[2].count);
    var mostRecentBucket = buckets[2].count >= buckets[1].count && buckets[2].count >= buckets[0].count ? 2 :
                           buckets[1].count >= buckets[0].count ? 1 : 0;
    var racha = streakDays();
    var saludo = greeting() + (st.studentName ? ", " + st.studentName : "");

    var html = [];
    html.push('<div class="db-panel">');

    // ---- Columna principal ----
    html.push('<div class="db-col-main">');

    // Banner: aviso de fecha si falta, si no banner violeta normal.
    if (!st.examDate) {
      html.push(
        '<div class="callout warn">' +
          '<div class="ct">Falta la fecha de tu prueba</div>' +
          '<p>Sin ella no puedo calcular tu plan ni avisarte si el ritmo alcanza.</p>' +
          '<div class="grid grid-3">' +
            '<div class="field"><label>Fecha de la prueba</label><input type="date" id="quickExam"></div>' +
            '<div class="field"><label>Horas por día</label><input type="number" id="quickHours" min="1" max="16" value="3"></div>' +
            '<div class="field" style="display:flex;align-items:flex-end"><button class="btn btn-primary" data-action="quick-plan">Calcular mi plan</button></div>' +
          '</div>' +
        '</div>');
    }

    html.push('<div class="db-banner">');
    html.push('<div class="db-banner-tag">PANEL DE ESTUDIO</div>');
    if (next) {
      html.push('<h1 class="db-banner-title">' + E(saludo) + ', continúa con ' + E(next.item.mod.title) + '</h1>');
    } else {
      html.push('<h1 class="db-banner-title">' + E(saludo) + ', terminaste el programa — repite quizzes o amplía la biblioteca</h1>');
    }
    if (racha >= 2) {
      html.push('<div class="db-banner-sub">Llevas <strong>' + racha + ' días seguidos</strong> estudiando. Mantén el ritmo. 🔥</div>');
    } else if (racha === 1) {
      html.push('<div class="db-banner-sub">Empezaste hoy. Un día cada día es más que mil de golpe.</div>');
    } else {
      html.push('<div class="db-banner-sub">Haz una sesión corta hoy. Los retornos se acumulan.</div>');
    }
    if (next) {
      html.push('<button class="db-banner-cta" data-action="go" data-route="estudio/' + E(next.item.mod.id) + '">' +
        'Seguir estudiando <span class="db-arrow" aria-hidden="true">›</span></button>');
    } else {
      html.push('<button class="db-banner-cta" data-action="go" data-route="simulacro">' +
        'Hacer un simulacro <span class="db-arrow" aria-hidden="true">›</span></button>');
    }
    html.push('</div>'); // /db-banner

    // 3 (hasta 5) tarjetas pequeñas: progreso por disciplina.
    html.push('<div class="db-mini">');
    discs.forEach(function (d) {
      var dp = Store.disciplineProgress(d);
      html.push(
        '<div class="db-mini-card" data-action="go" data-route="disciplina/' + E(d.id) + '">' +
          '<div class="db-mini-ic">' + (d.icon || "◆") + '</div>' +
          '<div class="db-mini-body">' +
            '<div class="db-mini-count"><span>' + dp.modulesDone + '/' + dp.modulesTotal + ' módulos</span>' +
              '<span class="dot"></span><span>' + dp.pct + '%</span></div>' +
            '<div class="db-mini-title">' + E(d.short || d.name) + '</div>' +
          '</div>' +
          '<button class="db-mini-more" aria-label="Más opciones" title="Abrir disciplina">⋯</button>' +
        '</div>');
    });
    html.push('</div>'); // /db-mini

    // Continuar estudiando
    html.push('<div>' +
      '<div class="db-section-h"><h2>Continuar estudiando</h2>' +
      '<button class="db-see-all" data-action="go" data-route="ruta">Ver ruta completa →</button></div>');
    if (cont.length) {
      html.push('<div class="db-continue">');
      cont.forEach(function (c) {
        var color = c.x.disc.color || "#7c5cff";
        var color2 = shade(color, -20);
        html.push(
          '<div class="db-cc" data-action="go" data-route="estudio/' + E(c.x.mod.id) + '">' +
            '<div class="db-cc-cover" style="background:linear-gradient(135deg,' + color + ' 0%,' + color2 + ' 100%)">' +
              '<span>' + (c.x.disc.icon || "✦") + '</span>' +
            '</div>' +
            '<div class="db-cc-body">' +
              '<span class="db-cc-tag">' + E(c.x.disc.short || c.x.disc.name) + '</span>' +
              '<div class="db-cc-title">' + E(c.x.mod.title) + '</div>' +
              '<div class="db-cc-bar"><i style="width:' + c.p.pct + '%"></i></div>' +
              '<div class="db-cc-foot"><span>' + c.p.pct + '% · ' + (c.x.mod.hours || "—") + ' h</span>' +
                '<span>' + E(c.x.mod.level || "") + '</span></div>' +
            '</div>' +
          '</div>');
      });
      html.push('</div>');
    } else {
      html.push('<div class="card"><p style="margin:0" class="muted">Aún no empezaste ningún módulo. Pulsa "Seguir estudiando" en el banner para arrancar.</p></div>');
    }
    html.push('</div>'); // /continuar

    // Resumen del último simulacro + hoy
    var lastSim = Store.lastSimulacro ? Store.lastSimulacro() : null;
    if (lastSim) {
      var scls = lastSim.pct >= 85 ? "chip-ok" : (lastSim.pct >= 70 ? "chip-warn" : "chip-bad");
      html.push(
        '<div class="row">' +
          '<span class="chip ' + scls + '">' + lastSim.pct + '%</span>' +
          '<div class="grow"><div class="t">Último simulacro: ' + lastSim.score + ' de ' + lastSim.total + '</div>' +
          '<div class="d">' + UI.fmtDate(lastSim.at, true) + '</div></div>' +
          '<button class="btn btn-sm" data-action="go" data-route="simulacro">Otro simulacro</button>' +
          '<button class="btn btn-sm btn-ghost" data-action="go" data-route="evaluaciones">Detalle</button>' +
        '</div>');
    }

    // Hoy y próximos 7 días (usa los mismos data-action que la vista original)
    var due = Store.dueReminders ? Store.dueReminders() : [];
    var soon = Store.upcomingReminders ? Store.upcomingReminders(7) : [];
    if (due.length || soon.length) {
      html.push('<div class="db-section-h"><h2>Hoy y próximos 7 días</h2></div>');
      html.push('<div class="list">');
      due.forEach(function (r) {
        html.push('<div class="row"><span class="chip chip-bad">Vencido</span><div class="grow"><div class="t">' + E(r.title) + '</div><div class="d">' + UI.fmtDate(r.due, true) + '</div></div>' +
          '<button class="btn btn-sm" data-action="reminder-done" data-id="' + E(r.id) + '">Hecho</button></div>');
      });
      soon.forEach(function (r) {
        html.push('<div class="row"><span class="chip">' + UI.relTime(r.due) + '</span><div class="grow"><div class="t">' + E(r.title) + '</div><div class="d">' + UI.fmtDate(r.due, true) + '</div></div>' +
          '<button class="btn btn-sm" data-action="reminder-done" data-id="' + E(r.id) + '">Hecho</button></div>');
      });
      html.push('</div>');
    }

    html.push('</div>'); // /db-col-main

    // ---- Columna derecha ----
    html.push('<div class="db-col-side">');

    // Estadística (anillo global + saludo)
    html.push('<div class="db-stat-card">' +
      '<h3>Estadística <span class="btn btn-ghost btn-sm" data-action="go" data-route="evaluaciones">Detalle</span></h3>' +
      '<div class="db-ring-wrap">' +
        '<div class="db-big-ring" style="--p:' + ov.pct + '"><div class="db-avatar-big">' + (greetingEmoji()) + '</div></div>' +
        '<span class="db-big-pct">' + ov.pct + '%</span>' +
      '</div>' +
      '<div class="db-greet">' + E(saludo) + ' 🔥</div>' +
      '<div class="db-sub">' + (racha >= 2 ? racha + " días seguidos — sigue así." :
        (ov.avgQuiz === null ? "Haz tu primer quiz para medir avance." :
          "Media de quizzes: " + ov.avgQuiz + "%")) + '</div>' +

      // Gráfico de barras
      '<div class="db-bars" role="img" aria-label="Actividad reciente: ' +
        buckets.map(function (b) { return b.label + ": " + b.count; }).join(", ") + '">' +
        '<div class="db-y"><span>' + maxB + '</span><span>0</span></div>' +
        buckets.map(function (b, i) {
          var h = Math.round((b.count / maxB) * 90);
          var cls = i === mostRecentBucket ? "db-bar highlight" : "db-bar";
          return '<div class="' + cls + '"><i style="height:' + h + '%" title="' + b.count + ' actividades"></i><span class="db-bl">' + b.label + '</span></div>';
        }).join("") +
      '</div>' +
    '</div>');

    // Prioridad de repaso
    var weak = Store.weakModules(UI.curriculum(), 4).filter(function (w) { return w.prog.best !== null || w.prog.read; });
    html.push('<div class="db-stat-card">' +
      '<h3>Prioridad de repaso</h3>');
    if (!weak.length) {
      html.push('<p class="muted small" style="margin:0">Aún no hay datos. Haz quizzes para que aparezcan tus puntos flojos.</p>');
    } else {
      html.push('<div class="db-weak">');
      weak.slice(0, 4).forEach(function (w) {
        var label = w.prog.best === null ? "Sin evaluar" : ("Mejor: " + w.prog.best + "%");
        html.push(
          '<div class="db-wrow">' +
            '<span class="db-wico" style="color:' + w.disc.color + '">' + (w.disc.icon || "●") + '</span>' +
            '<div class="db-wt" title="' + E(w.mod.title) + '">' + E(w.mod.title) + '</div>' +
            '<button class="db-wgo" data-action="go" data-route="estudio/' + E(w.mod.id) + '" title="' + E(label) + '">Repasar</button>' +
          '</div>');
      });
      html.push('</div>');
    }
    html.push('<button class="db-see-more" data-action="go" data-route="ruta">Ver toda la ruta</button>');
    html.push('</div>');

    html.push('</div>'); // /db-col-side
    html.push('</div>'); // /db-panel

    return html.join("");
  }

  // Emoji para el avatar del anillo según la hora del día.
  function greetingEmoji() {
    var h = new Date().getHours();
    if (h < 6)  return "🌙";
    if (h < 13) return "☀";
    if (h < 20) return "✦";
    return "🌙";
  }

  // Oscurecido/aclarado muy simple de color hex para degradados pastel.
  function shade(hex, pct) {
    var h = (hex || "#7c5cff").replace("#", "");
    if (h.length === 3) h = h.split("").map(function (c) { return c + c; }).join("");
    var n = parseInt(h, 16);
    var r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    var f = (100 + pct) / 100;
    r = Math.max(0, Math.min(255, Math.round(r * f)));
    g = Math.max(0, Math.min(255, Math.round(g * f)));
    b = Math.max(0, Math.min(255, Math.round(b * f)));
    return "#" + ((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1);
  }

  /* ---------- Hero compartido por vista ---------- */

  // Configuración por ruta: etiqueta, título, subtítulo, icono, y opcionalmente
  // un action principal (botón) que se añade a la derecha del hero.
  var HEROES = {
    ruta: { tag: "RUTA", ic: "⌁", title: "Ruta de estudio",
      sub: "De fundamentos a especialización. Cada bloque se apoya en el anterior.",
      act: '<button class="btn btn-primary" data-action="go" data-route="horario">Ver horario de hoy</button>' },
    horario: { tag: "HORARIO", ic: "▦", title: "Horario diario",
      sub: "Qué estudiar cada día de aquí a la prueba. Los domingos son de repaso." },
    disciplinas: { tag: "DISCIPLINAS", ic: "▤", title: "Las cinco disciplinas",
      sub: "Cubren el perfil de egreso. Entra en cada una para ver módulos y biblioteca." },
    disciplina: { tag: "DISCIPLINA", ic: "✦", title: "Disciplina",
      sub: "Ruta interna, módulos y recursos de la disciplina." },
    estudio: { tag: "ESTUDIO", ic: "☰", title: "Estudio",
      sub: "Lee la lección, anota lo tuyo y evalúate con el quiz al terminar." },
    quiz: { tag: "QUIZ", ic: "◐", title: "Quiz por módulo",
      sub: "Autoevaluación rápida con corrección inmediata y explicación." },
    simulacro: { tag: "SIMULACRO", ic: "◑", title: "Simulacro de examen",
      sub: "Cruza las cinco disciplinas, con temporizador y revisión al entregar." },
    evaluaciones: { tag: "EVALUACIONES", ic: "▲", title: "Historial de evaluaciones",
      sub: "Todos tus quizzes y simulacros, promedio por disciplina y puntos débiles." },
    recordatorios: { tag: "RECORDATORIOS", ic: "◔", title: "Recordatorios",
      sub: "Con repetición diaria o semanal. El navegador avisa mientras la página esté abierta." },
    recomendaciones: { tag: "RECOMENDACIONES", ic: "▣", title: "Recomendaciones",
      sub: "Libros, cursos y una rutina semanal sugerida por disciplina." },
    tutor: { tag: "TUTOR IA", ic: "✦", title: "Tutor IA",
      sub: "Chat para resolver dudas. Trae tu propia clave: se configura en Ajustes." },
    ajustes: { tag: "AJUSTES", ic: "⚙", title: "Ajustes",
      sub: "Apariencia, fecha de la prueba, IA, exportar e importar tus datos." }
  };

  function renderHero(route, overrides) {
    var h = HEROES[route];
    if (!h) return "";
    var tag = (overrides && overrides.tag) || h.tag;
    var title = (overrides && overrides.title) || h.title;
    var sub = (overrides && overrides.sub) || h.sub;
    var ic = (overrides && overrides.ic) || h.ic;
    var act = (overrides && overrides.act !== undefined) ? overrides.act : (h.act || "");
    return '<div class="db-hero">' +
      '<div class="db-hero-ic">' + ic + '</div>' +
      '<div class="db-hero-txt">' +
        '<div class="db-hero-tag">' + E(tag) + '</div>' +
        '<h1 class="db-hero-title">' + E(title) + '</h1>' +
        (sub ? '<p class="db-hero-sub">' + E(sub) + '</p>' : '') +
      '</div>' +
      (act ? '<div class="db-hero-act">' + act + '</div>' : '') +
    '</div>';
  }

  // Envuelve el HTML del view en un contenedor .db-view-wrap y
  // le antepone un hero. Para evitar títulos duplicados, quita del
  // HTML original el primer <h1>…</h1> (y el <p class="lead"> que le
  // siga) aunque estén dentro de un .spread u otro envoltorio.
  function wrapWithHero(route, inner, overrides) {
    var stripped = stripOriginalTitle(inner);
    return renderHero(route, overrides) +
      '<div class="db-view-wrap">' + stripped + '</div>';
  }

  function stripOriginalTitle(html) {
    if (!html) return html;
    // Quita el primer <h1 ...>...</h1> (no captura anidados; los views
    // existentes no los tienen). Después, quita un <p class="lead">
    // contiguo si aparece justo después.
    var out = html.replace(/<h1\b[^>]*>[\s\S]*?<\/h1>/, "");
    out = out.replace(/^\s*<p[^>]*class="[^"]*\blead\b[^"]*"[^>]*>[\s\S]*?<\/p>/, "");
    return out;
  }

  /* ---------- Disciplinas: tarjetas tipo curso ---------- */

  function renderDisciplinas() {
    var html = [];
    html.push('<div class="db-course-grid">');
    UI.disciplines().forEach(function (d) {
      var dp = Store.disciplineProgress(d);
      var color = d.color || "#7c5cff";
      var color2 = shade(color, -22);
      var hours = (d.modules || []).reduce(function (a, m) { return a + (Number(m.hours) || 0); }, 0);
      html.push(
        '<div class="db-course" data-action="go" data-route="disciplina/' + E(d.id) + '">' +
          '<div class="db-course-cover" style="background:linear-gradient(135deg,' + color + ' 0%,' + color2 + ' 100%)">' +
            '<span>' + (d.icon || "◆") + '</span>' +
          '</div>' +
          '<div class="db-course-body">' +
            '<div class="db-course-meta"><span>' + (d.modules || []).length + ' módulos</span>' +
              '<span style="opacity:.5">·</span><span>' + hours + ' h</span>' +
              '<span style="margin-left:auto;color:' + color + ';font-weight:700">' + dp.pct + '%</span></div>' +
            '<h3 class="db-course-title">' + E(d.short || d.name) + '</h3>' +
            '<p class="db-course-sub">' + E(d.blurb || "") + '</p>' +
            '<div class="db-course-bar"><i style="width:' + dp.pct + '%"></i></div>' +
            '<div class="db-course-foot">' +
              '<span class="chip">' + dp.modulesDone + '/' + dp.modulesTotal + ' dominados</span>' +
              '<span class="btn btn-sm btn-ghost">Abrir →</span>' +
            '</div>' +
          '</div>' +
        '</div>');
    });
    html.push('</div>');
    return html.join("");
  }

  /* ---------- Patch del Views.panel + demás vistas ---------- */

  var panelOriginal = null;
  var originals = {};

  function patchViews() {
    if (!window.Views || panelOriginal) return;

    // Panel: reemplazo completo (ya tenía su propio banner).
    panelOriginal = Views.panel;
    Views.panel = function () {
      try { return renderPanel(); }
      catch (err) {
        try { console.error("[dashboard-shell] panel falló, vuelvo al original", err); } catch (e) {}
        return panelOriginal();
      }
    };

    // Vistas sencillas: envoltura con hero + HTML original.
    ["ruta", "horario", "simulacro", "evaluaciones", "recordatorios",
     "recomendaciones", "tutor", "ajustes"].forEach(function (name) {
      if (typeof Views[name] !== "function") return;
      originals[name] = Views[name];
      Views[name] = function () {
        try { return wrapWithHero(name, originals[name].apply(Views, arguments)); }
        catch (err) {
          try { console.error("[dashboard-shell] " + name + " falló", err); } catch (e) {}
          return originals[name].apply(Views, arguments);
        }
      };
    });

    // Disciplinas: reemplazo de la rejilla por tarjetas tipo curso.
    if (typeof Views.disciplinas === "function") {
      originals.disciplinas = Views.disciplinas;
      Views.disciplinas = function () {
        try { return wrapWithHero("disciplinas", renderDisciplinas()); }
        catch (err) {
          try { console.error("[dashboard-shell] disciplinas falló", err); } catch (e) {}
          return originals.disciplinas.apply(Views, arguments);
        }
      };
    }

    // Disciplina individual: hero con icono/color/título reales.
    if (typeof Views.disciplina === "function") {
      originals.disciplina = Views.disciplina;
      Views.disciplina = function (id) {
        try {
          var d = UI.findDiscipline(id);
          var ovr = d ? { title: d.name, sub: d.blurb || "", ic: d.icon || "✦", tag: "DISCIPLINA" } : null;
          return wrapWithHero("disciplina", originals.disciplina.call(Views, id), ovr);
        } catch (err) {
          try { console.error("[dashboard-shell] disciplina falló", err); } catch (e) {}
          return originals.disciplina.call(Views, id);
        }
      };
    }

    // Estudio (lección): hero con nombre del módulo + icono de la disciplina.
    if (typeof Views.estudio === "function") {
      originals.estudio = Views.estudio;
      Views.estudio = function (id) {
        try {
          var hit = UI.findModule(id);
          var ovr = hit ? {
            title: hit.mod.title,
            sub: hit.disc.name + " · " + (hit.mod.hours || "—") + " h estimadas",
            ic: hit.disc.icon || "☰",
            tag: "ESTUDIO"
          } : null;
          return wrapWithHero("estudio", originals.estudio.call(Views, id), ovr);
        } catch (err) {
          try { console.error("[dashboard-shell] estudio falló", err); } catch (e) {}
          return originals.estudio.call(Views, id);
        }
      };
    }

    // Quiz: distinto según sea lista, pregunta o resultado.
    if (typeof Views.quiz === "function") {
      originals.quiz = Views.quiz;
      Views.quiz = function (moduleId) {
        try {
          var ovr = null;
          if (moduleId) {
            var hit = UI.findModule(moduleId);
            if (hit) {
              ovr = {
                title: "Quiz · " + hit.mod.title,
                sub: hit.disc.name + " · " + (hit.mod.quiz || []).length + " preguntas",
                ic: "◐", tag: "QUIZ"
              };
            }
          }
          return wrapWithHero("quiz", originals.quiz.call(Views, moduleId), ovr);
        } catch (err) {
          try { console.error("[dashboard-shell] quiz falló", err); } catch (e) {}
          return originals.quiz.call(Views, moduleId);
        }
      };
    }
  }

  /* ---------- Reacciones a eventos del app ---------- */

  function onHashChange() { refreshProfile(); }

  /* ---------- Arranque ---------- */

  function init() {
    patchViews();
    enableSkin();
    enhanceSidebar();
    enhanceTopbar();
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    window.addEventListener("hashchange", onHashChange);
    // Si el panel ya está pintado (boot ya corrió), pide un rerender.
    if (window.App && App.rerender) App.rerender();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
