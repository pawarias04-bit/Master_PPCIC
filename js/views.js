/* ============================================================
   views.js — Vistas principales: panel, ruta, disciplinas, estudio
   ============================================================ */
(function () {
  "use strict";

  var Views = {};
  var E = function (s) { return UI.esc(s); };

  /* ---------- Lógica de "próximo paso" y planes ---------- */

  var LEVEL_ORDER = ["base", "intermedio", "avanzado"];
  var LEVEL_LABEL = { base: "Fundamentos", intermedio: "Núcleo", avanzado: "Especialización" };

  function orderedModules() {
    var all = UI.allModules();
    all.sort(function (a, b) {
      var la = LEVEL_ORDER.indexOf(a.mod.level || "intermedio");
      var lb = LEVEL_ORDER.indexOf(b.mod.level || "intermedio");
      if (la !== lb) return la - lb;
      var ia = UI.disciplines().indexOf(a.disc);
      var ib = UI.disciplines().indexOf(b.disc);
      if (ia !== ib) return ia - ib;
      return (a.mod.hours || 0) - (b.mod.hours || 0);
    });
    return all;
  }

  function nextStep() {
    var ord = orderedModules().filter(function (x) { return !x.mod.optional; });
    for (var i = 0; i < ord.length; i++) {
      var p = Store.moduleProgress(ord[i].mod);
      if (!p.read) return { item: ord[i], why: "Sin estudiar todavía" };
    }
    for (var j = 0; j < ord.length; j++) {
      var q = Store.moduleProgress(ord[j].mod);
      if (!q.passed) return { item: ord[j], why: q.best === null ? "Falta el quiz" : "Quiz en " + q.best + "% · conviene repasar" };
    }
    return null;
  }

  function plan() {
    var st = Store.settings();
    var days = Store.daysToExam();
    var pending = 0, hoursLeft = 0;
    UI.requiredModules().forEach(function (x) {
      var p = Store.moduleProgress(x.mod);
      if (p.pct < 100) { pending++; hoursLeft += Number(x.mod.hours) || 0; }
    });
    var weeks = days === null ? null : Math.max(0, Math.floor(days / 7));
    var hoursAvail = weeks === null ? null : weeks * (Number(st.hoursPerWeek) || 0);
    var needed = Math.max(hoursLeft, 1);
    var perWeekNeeded = weeks && weeks > 0 ? Math.round(needed / weeks * 10) / 10 : null;
    return {
      days: days, weeks: weeks, hoursLeft: hoursLeft, hoursAvail: hoursAvail,
      perWeekNeeded: perWeekNeeded, pending: pending,
      onTrack: hoursAvail === null ? null : hoursAvail >= needed
    };
  }

  /* ============================================================
     PANEL
     ============================================================ */

  Views.panel = function () {
    var st = Store.settings();
    var ov = Store.overall(UI.curriculum());
    var p = plan();
    var next = nextStep();
    var html = [];

    html.push('<h1>Panel de progreso</h1>');
    html.push('<p class="lead">' + (st.studentName ? "Hola, " + E(st.studentName) + ". " : "") +
      "Aquí ves de un golpe qué llevas, qué te falta y qué toca hoy.</p>");

    // Sin fecha no hay plan: se pide aquí mismo, sin obligar a ir a Ajustes.
    if (!st.examDate) {
      html.push('<div class="callout warn mt"><div class="ct">Falta la fecha de tu prueba</div>' +
        "<p>Sin ella no puedo calcular tu plan ni avisarte si el ritmo alcanza.</p>" +
        '<div class="grid grid-3">' +
          '<div class="field"><label>Fecha de la prueba</label><input type="date" id="quickExam"></div>' +
          '<div class="field"><label>Horas por día</label><input type="number" id="quickHours" min="1" max="16" value="3"></div>' +
          '<div class="field" style="display:flex;align-items:flex-end"><button class="btn btn-primary" data-action="quick-plan">Calcular mi plan</button></div>' +
        "</div></div>");
    }

    // Estadísticas
    html.push('<div class="grid grid-4 mt">');
    html.push('<div class="stat"><div class="k">Progreso global</div><div class="v">' + ov.pct + '%</div><div class="s">' + ov.modulesDone + " de " + ov.modulesTotal + " módulos dominados</div></div>");
    html.push('<div class="stat"><div class="k">Promedio en quizzes</div><div class="v">' + (ov.avgQuiz === null ? "—" : ov.avgQuiz + "%") + '</div><div class="s">' + ov.exams + " evaluaciones registradas</div></div>");
    html.push('<div class="stat"><div class="k">Horas de contenido</div><div class="v">' + UI.totalHours() + '</div><div class="s">' + p.hoursLeft + " h aún pendientes</div></div>");
    html.push('<div class="stat"><div class="k">Días hasta la prueba</div><div class="v">' + (p.days === null ? "—" : p.days) + '</div><div class="s">' +
      (p.days === null ? "Fija la fecha en Ajustes" : (p.onTrack === null ? "" : (p.onTrack ? "Vas en ritmo" : "Ritmo justo: sube horas/semana"))) + "</div></div>");
    html.push("</div>");

    // Último simulacro: el indicador más parecido a la prueba real.
    var lastSim = Store.lastSimulacro();
    if (lastSim) {
      var scls = lastSim.pct >= 85 ? "chip-ok" : (lastSim.pct >= 70 ? "chip-warn" : "chip-bad");
      var peor = null;
      UI.disciplines().forEach(function (d) {
        var b = lastSim.byDiscipline ? lastSim.byDiscipline[d.id] : null;
        if (!b || !b.total) return;
        var p = b.score / b.total;
        if (!peor || p < peor.p) peor = { p: p, d: d };
      });
      html.push('<div class="row mt">' +
        '<span class="chip ' + scls + '">' + lastSim.pct + "%</span>" +
        '<div class="grow"><div class="t">Último simulacro: ' + lastSim.score + " de " + lastSim.total + "</div>" +
        '<div class="d">' + UI.fmtDate(lastSim.at, true) +
        (peor ? " · lo más flojo: " + E(peor.d.short || peor.d.name) + " (" + Math.round(peor.p * 100) + "%)" : "") +
        "</div></div>" +
        '<button class="btn btn-sm" data-action="go" data-route="simulacro">Otro simulacro</button>' +
        '<button class="btn btn-sm btn-ghost" data-action="go" data-route="evaluaciones">Detalle</button>' +
      "</div>");
    }

    // Siguiente paso
    html.push('<h2>Siguiente paso</h2>');
    if (next) {
      var m = next.item;
      html.push('<div class="card">' +
        '<div class="card-h">' +
          '<div class="ring ring-sm" style="--p:' + Store.moduleProgress(m.mod).pct + ';--c:' + m.disc.color + '"><span>' + Store.moduleProgress(m.mod).pct + "%</span></div>" +
          '<div class="grow"><h3>' + E(m.mod.title) + "</h3>" +
          '<p class="small muted">' + E(m.disc.name) + " · " + E(next.why) + " · " + (m.mod.hours || "—") + " h</p></div>" +
        "</div>" +
        '<div class="btn-row">' +
          '<button class="btn btn-primary" data-action="go" data-route="estudio/' + E(m.mod.id) + '">Estudiar ahora</button>' +
          '<button class="btn" data-action="go" data-route="quiz/' + E(m.mod.id) + '">Ir al quiz</button>' +
          '<button class="btn btn-ghost" data-action="ask-tutor" data-module="' + E(m.mod.id) + '">Preguntar al tutor</button>' +
        "</div></div>");
    } else {
      html.push('<div class="card"><p style="margin:0">Terminaste todo el contenido cargado y aprobaste los quizzes. Buen momento para repetir los quizzes con menos tiempo o ampliar la bibliografía.</p></div>');
    }

    // Prioridad de repaso
    var weak = Store.weakModules(UI.curriculum(), 4).filter(function (w) { return w.prog.best !== null || w.prog.read; });
    html.push('<h2>Prioridad de repaso</h2>');
    if (!weak.length) {
      html.push('<div class="card"><p style="margin:0" class="muted">Aún no hay datos suficientes. Estudia y haz quizzes para que aparezcan aquí tus puntos flojos.</p></div>');
    } else {
      html.push('<div class="list">');
      weak.forEach(function (w) {
        var label = w.prog.best === null ? "Sin evaluar" : ("Mejor quiz: " + w.prog.best + "%");
        if (w.sim && w.sim.asked >= 2) {
          label += " · en simulacros: " + w.sim.correct + "/" + w.sim.asked + " (" + w.sim.pct + "%)";
        }
        var cls = w.prog.best === null ? "" : (w.prog.best < 70 ? "chip-bad" : "chip-warn");
        html.push('<div class="row">' +
          '<span class="ico" style="color:' + w.disc.color + '">●</span>' +
          '<div class="grow"><div class="t">' + E(w.mod.title) + '</div><div class="d">' + E(w.disc.short || w.disc.name) + " · " + label + "</div></div>" +
          '<span class="chip ' + cls + '">' + (w.prog.best === null ? "Repasar" : w.prog.best + "%") + "</span>" +
          '<button class="btn btn-sm" data-action="go" data-route="estudio/' + E(w.mod.id) + '">Repasar</button>' +
          '<button class="btn btn-sm" data-action="go" data-route="quiz/' + E(w.mod.id) + '">Quiz</button>' +
        "</div>");
      });
      html.push("</div>");
    }

    // Hoy / recordatorios
    var due = Store.dueReminders();
    var soon = Store.upcomingReminders(7);
    html.push('<h2>Hoy y próximos 7 días</h2>');
    if (!due.length && !soon.length) {
      html.push('<div class="card"><p style="margin:0" class="muted">Sin recordatorios activos. ' +
        '<button class="btn btn-sm" data-action="go" data-route="recordatorios">Crear uno</button></p></div>');
    } else {
      html.push('<div class="list">');
      due.forEach(function (r) {
        html.push('<div class="row"><span class="chip chip-bad">Vencido</span><div class="grow"><div class="t">' + E(r.title) + '</div><div class="d">' + UI.fmtDate(r.due, true) + "</div></div>" +
          '<button class="btn btn-sm" data-action="reminder-done" data-id="' + E(r.id) + '">Hecho</button></div>');
      });
      soon.forEach(function (r) {
        html.push('<div class="row"><span class="chip">' + UI.relTime(r.due) + '</span><div class="grow"><div class="t">' + E(r.title) + '</div><div class="d">' + UI.fmtDate(r.due, true) + "</div></div>" +
          '<button class="btn btn-sm" data-action="reminder-done" data-id="' + E(r.id) + '">Hecho</button></div>');
      });
      html.push("</div>");
    }

    // Progreso por disciplina
    html.push('<h2>Progreso por disciplina</h2>');
    html.push('<div class="list">');
    UI.disciplines().forEach(function (d) {
      var dp = Store.disciplineProgress(d);
      var pct = dp.pct === null ? 0 : dp.pct;
      html.push('<div class="row" style="cursor:pointer" data-action="go" data-route="disciplina/' + E(d.id) + '">' +
        '<span class="ico">' + d.icon + "</span>" +
        '<div class="grow"><div class="t">' + E(d.name) + '</div>' +
        '<div class="mt-sm">' + UI.bar(pct, d.color) + "</div></div>" +
        '<span class="small muted">' + (dp.modulesTotal ? dp.modulesDone + "/" + dp.modulesTotal : "sin obligatorios") + "</span>" +
        '<b class="small">' + (dp.pct === null ? "Opcional" : dp.pct + "%") + "</b>" +
      "</div>");
    });
    html.push("</div>");

    return html.join("");
  };

  /* ============================================================
     RUTA DE ESTUDIO
     ============================================================ */

  Views.ruta = function () {
    var p = plan();
    var html = [];
    var ord = orderedModules();
    var groups = { base: [], intermedio: [], avanzado: [] };
    ord.forEach(function (x) { (groups[x.mod.level || "intermedio"]).push(x); });

    html.push("<h1>Ruta de estudio</h1>");
    html.push('<p class="lead">El orden recomendado va de fundamentos a especialización. Cada bloque se apoya en el anterior: ' +
      "si saltas los fundamentos, la especialización se vuelve memorización sin criterio.</p>");

    // Cómo funciona la ruta
    html.push('<div class="callout mt"><div class="ct">Cómo usar esta ruta</div>' +
      "<p>1) Estudia la lección del módulo. 2) Autoevalúate con el quiz y revisa los errores. " +
      "3) Si bajas de 70%, vuelve a la lección antes de avanzar. 4) Marca tu confianza real, no tu deseo.</p></div>");

    // Plan estimado
    html.push("<h2>Plan estimado</h2>");
    html.push('<div class="grid grid-3">');
    html.push('<div class="stat"><div class="k">Horas pendientes</div><div class="v">' + p.hoursLeft + '</div><div class="s">módulos sin completar</div></div>');
    html.push('<div class="stat"><div class="k">Semanas disponibles</div><div class="v">' + (p.weeks === null ? "—" : p.weeks) + '</div><div class="s">' + (p.days === null ? "fija la fecha de la prueba" : p.days + " días") + "</div></div>");
    html.push('<div class="stat"><div class="k">Ritmo necesario</div><div class="v">' + (p.perWeekNeeded === null ? "—" : p.perWeekNeeded + " h") + '</div><div class="s">por semana, a ' + (Store.settings().hoursPerWeek || 0) + " h/semana declaradas</div></div>");
    html.push("</div>");
    if (p.onTrack === false) {
      html.push('<div class="callout warn mt-sm"><div class="ct">Aviso de ritmo</div><p>Con ' + Store.settings().hoursPerWeek + " h/semana no alcanzas a cubrir " + p.hoursLeft +
        " h antes de la prueba. Opciones: subir horas, priorizar los módulos de nivel Núcleo, o recortar la bibliografía a lo esencial de cada lección.</p></div>");
    }

    // Bloques
    LEVEL_ORDER.forEach(function (lvl) {
      var list = groups[lvl];
      if (!list.length) return;
      var doneCount = 0;
      list.forEach(function (x) { if (Store.moduleProgress(x.mod).pct === 100) doneCount++; });
      html.push('<h2>' + LEVEL_LABEL[lvl] + ' <span class="chip">' + doneCount + "/" + list.length + "</span></h2>");
      html.push('<div class="route">');
      list.forEach(function (x) {
        var prog = Store.moduleProgress(x.mod);
        var cls = prog.pct === 100 ? "done" : (prog.pct > 0 ? "current" : "");
        html.push('<div class="route-step ' + cls + '"><div class="card" style="padding:13px 15px">' +
          '<div class="spread"><div class="grow">' +
            '<div class="t" style="font-weight:600">' + E(x.mod.title) + "</div>" +
            '<div class="small muted">' + x.disc.icon + " " + E(x.disc.short || x.disc.name) + " · " + (x.mod.hours || "—") + " h · " + E(x.mod.level || "") + (x.mod.optional ? ' · <span class="chip">Opcional</span>' : "") + "</div>" +
          "</div>" +
          UI.statusChip(prog) +
          "</div>" +
          '<div class="btn-row mt-sm">' +
            '<button class="btn btn-sm btn-primary" data-action="go" data-route="estudio/' + E(x.mod.id) + '">' + (prog.read ? "Repasar lección" : "Estudiar") + "</button>" +
            '<button class="btn btn-sm" data-action="go" data-route="quiz/' + E(x.mod.id) + '">Quiz</button>' +
          "</div>" +
        "</div></div>");
      });
      html.push("</div>");
    });

    return html.join("");
  };

  /* ============================================================
     DISCIPLINAS
     ============================================================ */

  Views.disciplinas = function () {
    var html = [];
    html.push("<h1>Disciplinas</h1>");
    html.push('<p class="lead">Las áreas cubren los conocimientos que exige el perfil de egreso. Entra en cada una para ver su ruta interna, sus módulos y su bibliografía. Los módulos marcados como opcionales amplían el producto pero no cuentan para el plan del examen.</p>');
    html.push('<div class="grid grid-auto mt">');
    UI.disciplines().forEach(function (d) {
      var dp = Store.disciplineProgress(d);
      var pct = dp.pct === null ? 0 : dp.pct;
      html.push('<div class="card" style="cursor:pointer" data-action="go" data-route="disciplina/' + E(d.id) + '">' +
        '<div class="card-h">' +
          '<div class="ring" style="--p:' + pct + ";--c:" + d.color + '"><span>' + (dp.pct === null ? "—" : dp.pct + "%") + "</span></div>" +
          '<div class="grow"><h3>' + d.icon + " " + E(d.name) + "</h3>" +
          '<p class="small muted">' + (d.modules || []).length + " módulos · " +
            (d.modules || []).reduce(function (a, m) { return a + (Number(m.hours) || 0); }, 0) + " h</p></div>" +
        "</div>" +
        '<p class="small">' + E(d.blurb || "") + "</p>" +
        '<div class="btn-row"><span class="chip chip-accent">' + (dp.modulesTotal ? dp.modulesDone + "/" + dp.modulesTotal + " dominados" : "Solo módulos opcionales") + "</span>" +
        '<span class="btn btn-sm btn-ghost">Abrir →</span></div>' +
      "</div>");
    });
    html.push("</div>");
    return html.join("");
  };

  Views.disciplina = function (id) {
    var d = UI.findDiscipline(id);
    if (!d) return '<div class="empty"><div class="e">∅</div>Disciplina no encontrada.</div>';
    var dp = Store.disciplineProgress(d);
    var html = [];

    html.push('<button class="btn btn-ghost btn-sm" data-action="go" data-route="disciplinas">← Todas las disciplinas</button>');
    html.push('<h1 class="mt-sm">' + d.icon + " " + E(d.name) + "</h1>");
    html.push('<p class="lead">' + E(d.blurb || "") + "</p>");

    html.push('<div class="grid grid-3 mt">');
    html.push('<div class="stat"><div class="k">Avance</div><div class="v">' + (dp.pct === null ? "—" : dp.pct + "%") + '</div><div class="s">' + (dp.modulesTotal ? dp.modulesDone + " de " + dp.modulesTotal + " módulos obligatorios" : "sin módulos obligatorios") + "</div></div>");
    html.push('<div class="stat"><div class="k">Módulos</div><div class="v">' + (d.modules || []).length + '</div><div class="s">' + (d.modules || []).reduce(function (a, m) { return a + (Number(m.hours) || 0); }, 0) + " horas de contenido</div></div>");
    html.push('<div class="stat"><div class="k">Promedio quizzes</div><div class="v">' + discAvg(d) + '</div><div class="s">mejor resultado por módulo</div></div>');
    html.push("</div>");

    if (d.why) {
      html.push('<div class="callout mt"><div class="ct">Por qué importa para la prueba</div><p>' + d.why + "</p></div>");
    }

    if (d.route && d.route.length) {
      html.push("<h2>Ruta dentro de la disciplina</h2>");
      html.push('<div class="route">');
      d.route.forEach(function (s, i) {
        html.push('<div class="route-step"><div class="card" style="padding:13px 15px">' +
          '<div class="t" style="font-weight:600">' + (i + 1) + ". " + E(s.title) + "</div>" +
          '<div class="small muted">' + E(s.detail || "") + "</div></div></div>");
      });
      html.push("</div>");
    }

    html.push("<h2>Módulos</h2>");
    html.push('<div class="list">');
    (d.modules || []).forEach(function (m) {
      var prog = Store.moduleProgress(m);
      html.push('<div class="row">' +
        '<div class="grow">' +
          '<div class="t">' + E(m.title) + (m.optional ? ' <span class="chip">Opcional</span>' : "") + "</div>" +
          '<div class="d">' + E(m.level || "") + " · " + (m.hours || "—") + " h · " + (m.quiz || []).length + " preguntas de quiz</div>" +
          '<div class="mt-sm">' + UI.bar(prog.pct, d.color) + "</div>" +
        "</div>" +
        UI.statusChip(prog) +
        '<button class="btn btn-sm btn-primary" data-action="go" data-route="estudio/' + E(m.id) + '">' + (prog.read ? "Repasar" : "Estudiar") + "</button>" +
        '<button class="btn btn-sm" data-action="go" data-route="quiz/' + E(m.id) + '">Quiz</button>' +
      "</div>");
    });
    html.push("</div>");

    if (d.books || d.videos || d.courses) {
      html.push("<h2>Biblioteca de la disciplina</h2>");
      html.push('<div class="grid grid-2">');
      html.push(resourceColumn("Libros", d.books));
      html.push(resourceColumn("Videos y cursos", (d.videos || []).concat(d.courses || [])));
      html.push("</div>");
    }

    return html.join("");
  };

  function discAvg(d) {
    var vals = [];
    (d.modules || []).forEach(function (m) {
      var b = Store.bestPct(m.id);
      if (b !== null) vals.push(b);
    });
    if (!vals.length) return "—";
    var s = 0;
    vals.forEach(function (v) { s += v; });
    return Math.round(s / vals.length) + "%";
  }

  function resourceColumn(title, list) {
    list = list || [];
    var out = '<div class="card"><h4>' + E(title) + "</h4>";
    if (!list.length) return out + '<p class="small muted">Sin entradas.</p></div>';
    out += '<div class="list">' + list.map(resourceRow).join("") + "</div>";
    return out + "</div>";
  }

  function resourceRow(r) {
    var ico = UI.resourceIcon(r.type);
    var title = r.url ? '<a href="' + E(r.url) + '" target="_blank" rel="noopener">' + E(r.title) + "</a>" : E(r.title);
    return '<div class="res"><div class="ico">' + ico + '</div><div class="grow">' +
      '<div class="t">' + title + "</div>" +
      (r.author ? '<div class="a">' + E(r.author) + "</div>" : "") +
      (r.note ? '<div class="n">' + E(r.note) + "</div>" : "") +
    "</div>" + (r.type ? '<span class="chip">' + E(r.type) + "</span>" : "") + "</div>";
  }

  /* ============================================================
     ESTUDIO (lección)
     ============================================================ */

  Views.estudio = function (moduleId) {
    var hit = UI.findModule(moduleId);
    if (!hit) return '<div class="empty"><div class="e">∅</div>Módulo no encontrado.</div>';
    var d = hit.disc, m = hit.mod;
    var prog = Store.moduleProgress(m);
    var t = Store.topic(m.id);
    var ord = orderedModules();
    var idx = -1;
    ord.forEach(function (x, i) { if (x.mod.id === m.id) idx = i; });
    var prev = idx > 0 ? ord[idx - 1] : null;
    var next = idx >= 0 && idx < ord.length - 1 ? ord[idx + 1] : null;

    Store.markVisited(m.id);

    var html = [];
    html.push('<button class="btn btn-ghost btn-sm" data-action="go" data-route="disciplina/' + E(d.id) + '">← ' + E(d.short || d.name) + "</button>");
    html.push('<div class="spread mt-sm"><div><h1 style="margin-bottom:4px">' + E(m.title) + (m.optional ? ' <span class="chip">Opcional</span>' : "") + "</h1>" +
      '<p class="muted small" style="margin:0">' + d.icon + " " + E(d.name) + "</p></div>" + UI.statusChip(prog) + "</div>");

    html.push('<div class="gap mt-sm">' +
      '<span class="chip">' + E(m.level || "intermedio") + "</span>" +
      '<span class="chip">' + (m.hours || "—") + " h estimadas</span>" +
      '<span class="chip">' + (m.quiz || []).length + " preguntas</span>" +
      (prog.best !== null ? '<span class="chip chip-accent">Mejor quiz: ' + prog.best + "%</span>" : "") +
    "</div>");

    // Objetivos
    if (m.objectives && m.objectives.length) {
      html.push('<div class="card mt"><h4 style="margin-top:0">Al terminar sabrás</h4><ul style="margin:0;padding-left:20px">');
      m.objectives.forEach(function (o) { html.push("<li>" + o + "</li>"); });
      html.push("</ul></div>");
    }

    // Lección
    html.push('<div class="card mt"><div class="lesson">' + (m.lesson || "<p>Contenido pendiente.</p>") + "</div></div>");

    // Puntos clave
    if (m.keyPoints && m.keyPoints.length) {
      html.push('<div class="card"><h4 style="margin-top:0">Puntos clave para memorizar</h4><ul style="margin:0;padding-left:20px">');
      m.keyPoints.forEach(function (k) { html.push("<li>" + k + "</li>"); });
      html.push("</ul></div>");
    }

    // Errores frecuentes
    if (m.traps && m.traps.length) {
      html.push('<div class="callout warn"><div class="ct">Errores frecuentes en el examen</div><ul style="margin:0;padding-left:20px">');
      m.traps.forEach(function (k) { html.push("<li>" + k + "</li>"); });
      html.push("</ul></div>");
    }

    // Recursos del módulo
    if (m.resources && m.resources.length) {
      html.push('<h2>Para profundizar</h2><div class="list">');
      m.resources.forEach(function (r) { html.push(resourceRow(r)); });
      html.push("</div>");
    }

    // Autoevaluación y estado
    html.push('<h2>Tu estado en este módulo</h2>');
    html.push('<div class="card">');
    html.push('<div class="field"><label>¿Cómo te sientes con este tema? (autoevaluación honesta)</label><div class="gap">');
    for (var i = 1; i <= 5; i++) {
      html.push('<button class="btn btn-sm' + (t.confidence === i ? " btn-primary" : "") + '" data-action="confidence" data-module="' + E(m.id) + '" data-value="' + i + '">' + i + "</button>");
    }
    html.push('<span class="small muted">1 = perdido · 5 = lo explico sin mirar</span></div></div>');

    html.push('<div class="field"><label>Notas personales (se guardan en este navegador)</label>' +
      '<textarea data-notes="' + E(m.id) + '" placeholder="Dudas, fórmulas que se te olvidan, ideas propias...">' + E(t.notes || "") + "</textarea>" +
      '<div class="hint">Se guarda automáticamente al salir del campo.</div></div>');

    html.push('<div class="btn-row">' +
      '<button class="btn' + (t.status === "estudiando" ? " btn-primary" : "") + '" data-action="status" data-module="' + E(m.id) + '" data-value="estudiando">Marcar como estudiando</button>' +
      '<button class="btn' + (t.status === "dominado" ? " btn-primary" : "") + '" data-action="status" data-module="' + E(m.id) + '" data-value="dominado">Marcar como dominado</button>' +
      (t.status !== "todo" ? '<button class="btn btn-ghost" data-action="status" data-module="' + E(m.id) + '" data-value="todo">Reiniciar</button>' : "") +
      '<button class="btn" data-action="go" data-route="quiz/' + E(m.id) + '">Hacer el quiz</button>' +
      '<button class="btn btn-ghost" data-action="ask-tutor" data-module="' + E(m.id) + '">Preguntar al tutor</button>' +
    "</div></div>");

    // Navegación
    html.push('<div class="spread mt">');
    html.push(prev ? '<button class="btn" data-action="go" data-route="estudio/' + E(prev.mod.id) + '">← ' + E(prev.mod.title) + "</button>" : "<span></span>");
    html.push(next ? '<button class="btn" data-action="go" data-route="estudio/' + E(next.mod.id) + '">' + E(next.mod.title) + " →</button>" : "<span></span>");
    html.push("</div>");

    return html.join("");
  };

  Views._internal = { orderedModules: orderedModules, nextStep: nextStep, plan: plan, resourceRow: resourceRow, discAvg: discAvg, LEVEL_ORDER: LEVEL_ORDER, LEVEL_LABEL: LEVEL_LABEL };
  window.Views = Views;
})();
