/* ============================================================
   views.js — Vistas principales: panel, ruta, plan de estudios,
   programa, fundamentos previos y estudio
   ============================================================ */
(function () {
  "use strict";

  var Views = {};
  var E = function (s) { return UI.esc(s); };

  /* ---------- Lógica de "próximo paso" y planes ---------- */

  function orderedModules() { return Plan.studyItems(); }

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
    // Los módulos opcionales no entran en el plan del examen.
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

  function catChip(id) {
    var cat = Plan.category(id);
    if (cat === "contenido") return '<span class="chip chip-ok">Unidad del plan</span>';
    if (cat === "apoyo") return '<span class="chip chip-accent">Material de apoyo</span>';
    if (cat === "fundamentos") return '<span class="chip">Fundamentos</span>';
    return "";
  }

  // Fila estudiable de un módulo legacy: título, progreso y accesos.
  function moduleRow(id, prefix) {
    var hit = UI.findModule(id);
    if (!hit) return "";
    var m = hit.mod, prog = Store.moduleProgress(m);
    return '<div class="row">' +
      '<div class="grow">' +
        '<div class="t">' + (prefix ? '<span class="muted small">' + E(prefix) + "</span> " : "") + E(m.title) + (m.optional ? ' <span class="chip">Opcional</span>' : "") + "</div>" +
        '<div class="d">' + (m.hours || "—") + " h · " + (m.quiz || []).length + " preguntas de quiz</div>" +
        '<div class="mt-sm">' + UI.bar(prog.pct, hit.disc.color) + "</div>" +
      "</div>" +
      UI.statusChip(prog) +
      '<button class="btn btn-sm btn-primary" data-action="go" data-route="estudio/' + E(m.id) + '">' + (prog.read ? "Repasar" : "Estudiar") + "</button>" +
      '<button class="btn btn-sm" data-action="go" data-route="quiz/' + E(m.id) + '">Quiz</button>' +
    "</div>";
  }

  /* ============================================================
     PANEL
     ============================================================ */

  Views.panel = function () {
    var st = Store.settings();
    var ov = Store.overall(UI.curriculum());
    var pr = Plan.progress();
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
    html.push('<div class="stat"><div class="k">Plan oficial</div><div class="v">' + pr.pct + '%</div><div class="s">' +
      pr.done + " de " + pr.withContent + " unidades con contenido · " + pr.withContent + "/" + pr.unitsTotal + " unidades cubiertas</div></div>");
    html.push('<div class="stat"><div class="k">Fundamentos previos</div><div class="v">' + pr.fundamentos.pct + '%</div><div class="s">' +
      pr.fundamentos.done + " de " + pr.fundamentos.total + " módulos · progreso aparte</div></div>");
    html.push('<div class="stat"><div class="k">Promedio en quizzes</div><div class="v">' + (ov.avgQuiz === null ? "—" : ov.avgQuiz + "%") + '</div><div class="s">' + ov.exams + " evaluaciones registradas</div></div>");
    html.push('<div class="stat"><div class="k">Días hasta la prueba</div><div class="v">' + (p.days === null ? "—" : p.days) + '</div><div class="s">' +
      (p.days === null ? "Fija la fecha en Ajustes" : (p.onTrack === null ? "" : (p.onTrack ? "Vas en ritmo" : "Ritmo justo: sube horas/semana"))) + "</div></div>");
    html.push("</div>");

    // Último simulacro: el indicador más parecido a la prueba real.
    var lastSim = Store.lastSimulacro();
    if (lastSim) {
      var scls = lastSim.pct >= 85 ? "chip-ok" : (lastSim.pct >= 70 ? "chip-warn" : "chip-bad");
      var peor = null;
      Plan.breakdown(lastSim.review).forEach(function (b) {
        if (!peor || b.pct < peor.pct) peor = b;
      });
      html.push('<div class="row mt">' +
        '<span class="chip ' + scls + '">' + lastSim.pct + "%</span>" +
        '<div class="grow"><div class="t">Último simulacro: ' + lastSim.score + " de " + lastSim.total + "</div>" +
        '<div class="d">' + UI.fmtDate(lastSim.at, true) +
        (peor ? " · lo más flojo: " + E(peor.label) + " (" + peor.pct + "%)" : "") +
        "</div></div>" +
        '<button class="btn btn-sm" data-action="go" data-route="simulacro">Otro simulacro</button>' +
        '<button class="btn btn-sm btn-ghost" data-action="go" data-route="evaluaciones">Detalle</button>' +
      "</div>");
    }

    // Siguiente paso
    html.push('<h2>Siguiente paso</h2>');
    if (next) {
      var m = next.item;
      var mp = Store.moduleProgress(m.mod).pct;
      html.push('<div class="card">' +
        '<div class="card-h">' +
          '<div class="ring ring-sm" style="--p:' + mp + ';--c:' + m.disc.color + '"><span>' + mp + "%</span></div>" +
          '<div class="grow"><h3>' + E(m.mod.title) + "</h3>" +
          '<p class="small muted">' + E(Plan.contextLabel(m.mod.id)) + " · " + E(next.why) + " · " + (m.mod.hours || "—") + " h</p></div>" +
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
    var weak = Store.weakModules(4).filter(function (w) { return w.prog.best !== null || w.prog.read; });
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
          '<div class="grow"><div class="t">' + E(w.mod.title) + '</div><div class="d">' + E(Plan.contextLabel(w.mod.id)) + " · " + label + "</div></div>" +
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

    // Progreso por bloque del plan
    html.push('<h2>Progreso por bloque</h2>');
    html.push('<div class="list">');
    Plan.blocks().forEach(function (b) {
      var sub = b.id === "fundamentos"
        ? b.studyDone + "/" + b.studyTotal + " módulos · no suma al plan"
        : b.programs + " programas · " + b.withContent + "/" + b.units + " unidades con contenido · " + b.studyDone + "/" + b.studyTotal + " módulos estudiables";
      html.push('<div class="row" style="cursor:pointer" data-action="go" data-route="' + E(b.route) + '">' +
        '<div class="grow"><div class="t">' + E(b.label) + '</div><div class="d">' + E(sub) + "</div>" +
        '<div class="mt-sm">' + UI.bar(b.pct) + "</div></div>" +
        '<b class="small">' + b.pct + "%</b>" +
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
    var pr = Plan.progress();
    var html = [];
    var ord = orderedModules();
    var groups = {};
    ord.forEach(function (x) { (groups[x.level] = groups[x.level] || []).push(x); });

    html.push("<h1>Ruta de estudio</h1>");
    html.push('<p class="lead">El orden sigue el plan oficial: primero las materias básicas, luego las especializadas y optativas, ' +
      "y al final los fundamentos previos que no entran en el temario de la prueba.</p>");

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
        " h antes de la prueba. Opciones: subir horas, priorizar las unidades del plan sobre los fundamentos previos, o recortar la bibliografía a lo esencial de cada lección.</p></div>");
    }

    Plan.LEVELS.forEach(function (lvl) {
      if (lvl.n === 3) {
        var pending = pr.unitsTotal - pr.withContent;
        html.push("<h2>" + E(lvl.label) + ' <span class="chip">' + pending + " unidades</span></h2>");
        html.push('<div class="callout"><p>' + pending + " de las " + pr.unitsTotal + " unidades oficiales todavía no tienen lección propia. " +
          "Mientras tanto, estúdialas con el temario y la bibliografía de cada programa.</p>" +
          '<button class="btn btn-sm" data-action="go" data-route="plan">Ver el plan de estudios</button></div>');
        return;
      }
      var list = groups[lvl.n] || [];
      if (!list.length) return;
      var doneCount = 0;
      list.forEach(function (x) { if (Store.moduleProgress(x.mod).pct === 100) doneCount++; });
      html.push("<h2>" + E(lvl.label) + ' <span class="chip">' + doneCount + "/" + list.length + "</span></h2>");
      html.push('<p class="small muted">' + E(lvl.detail) + "</p>");
      html.push('<div class="route">');
      list.forEach(function (x) {
        var prog = Store.moduleProgress(x.mod);
        var cls = prog.pct === 100 ? "done" : (prog.pct > 0 ? "current" : "");
        html.push('<div class="route-step ' + cls + '"><div class="card" style="padding:13px 15px">' +
          '<div class="spread"><div class="grow">' +
            '<div class="t" style="font-weight:600">' + E(x.mod.title) + "</div>" +
            '<div class="small muted">' + E(Plan.contextLabel(x.mod.id)) + " · " + (x.mod.hours || "—") + " h</div>" +
          "</div>" +
          UI.statusChip(prog) +
          "</div>" +
          '<div class="btn-row mt-sm">' +
            catChip(x.mod.id) +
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
     PLAN DE ESTUDIOS
     ============================================================ */

  function programCard(p) {
    var pp = Plan.programProgress(p);
    return '<div class="card" style="cursor:pointer" data-action="go" data-route="programa/' + E(p.slug) + '">' +
      "<h3>" + E(Plan.displayName(p)) + "</h3>" +
      '<p class="small muted">' + pp.units + " unidades · " + pp.hours + " h · " + (p.credits || "—") + " créditos</p>" +
      '<div class="gap">' +
        (pp.withContent ? '<span class="chip chip-ok">' + pp.withContent + " con contenido</span>" : '<span class="chip">Temario</span>') +
        (pp.apoyo.length ? '<span class="chip chip-accent">' + pp.apoyo.length + " de apoyo</span>" : "") +
      "</div>" +
      (pp.withContent ? '<div class="mt-sm">' + UI.bar(pp.pct) + "</div>" : "") +
    "</div>";
  }

  function programRow(p) {
    var pp = Plan.programProgress(p);
    return '<div class="row" style="cursor:pointer" data-action="go" data-route="programa/' + E(p.slug) + '">' +
      '<div class="grow"><div class="t">' + E(Plan.displayName(p)) + "</div>" +
      '<div class="d">' + pp.units + " unidades · " + pp.hours + " h" + (pp.apoyo.length ? " · " + pp.apoyo.length + " de apoyo" : "") + "</div></div>" +
      (pp.withContent ? '<span class="chip chip-ok">' + pp.withContent + " con contenido</span>" : "") +
    "</div>";
  }

  Views.plan = function () {
    var pr = Plan.progress();
    var html = [];
    html.push("<h1>Plan de estudios</h1>");
    html.push('<p class="lead">Plan oficial del PCIC (Tomo II). Solo las unidades con contenido suman al progreso del plan; ' +
      "las demás quedan como temario hasta tener lección propia.</p>");

    html.push('<div class="grid grid-4 mt">');
    html.push('<div class="stat"><div class="k">Programas</div><div class="v">' + pr.programsTotal + '</div><div class="s">sin contar las actividades de investigación</div></div>');
    html.push('<div class="stat"><div class="k">Unidades oficiales</div><div class="v">' + pr.unitsTotal + '</div><div class="s">' + pr.withContent + " con contenido</div></div>");
    html.push('<div class="stat"><div class="k">Progreso del plan</div><div class="v">' + pr.pct + '%</div><div class="s">' + pr.done + " de " + pr.withContent + " unidades con contenido dominadas</div></div>");
    html.push('<div class="stat"><div class="k">Material de apoyo</div><div class="v">' + pr.apoyo.total + '</div><div class="s">lecciones estudiables que no suman al plan</div></div>');
    html.push("</div>");

    Plan.sections().forEach(function (s) {
      if (s.informativo) return;
      var progs = Plan.programs().filter(function (p) { return p.sectionId === s.id; });
      html.push("<h2>" + E(s.name) + ' <span class="chip">' + progs.length + "</span></h2>");
      if (s.campos) {
        html.push('<p class="small muted">Agrupadas por campo de conocimiento. Elige las de tu campo.</p>');
        s.campos.forEach(function (c) {
          var withApoyo = c.programs.some(function (p) { return Plan.programProgress(p).apoyo.length; });
          html.push('<details class="week"><summary>' + E(c.name) + ' <span class="chip">' + c.programs.length + "</span>" +
            (withApoyo ? ' <span class="chip chip-accent">con material de apoyo</span>' : "") +
            '</summary><div class="week-body"><div class="list">' + c.programs.map(programRow).join("") + "</div></div></details>");
        });
      } else {
        html.push('<div class="grid grid-auto">' + progs.map(programCard).join("") + "</div>");
      }
    });

    html.push("<h2>Fundamentos previos</h2>");
    html.push('<div class="row" style="cursor:pointer" data-action="go" data-route="fundamentos">' +
      '<div class="grow"><div class="t">' + pr.fundamentos.total + " módulos fuera del temario oficial</div>" +
      '<div class="d">Matemáticas y extensiones de arquitectura, software, complejidad y proyectos. Progreso aparte.</div>' +
      '<div class="mt-sm">' + UI.bar(pr.fundamentos.pct) + "</div></div>" +
      '<b class="small">' + pr.fundamentos.pct + "%</b></div>");

    var inv = Plan.programs({ all: true }).filter(function (p) { return p.informativo; });
    if (inv.length) {
      html.push("<h2>Actividades de investigación</h2>");
      html.push('<p class="small muted">Informativas: forman parte del programa pero no del temario de la prueba.</p>');
      html.push('<div class="list">' + inv.map(programRow).join("") + "</div>");
    }

    return html.join("");
  };

  function subtopicList(u) {
    var st = u.subtopics || [];
    if (!st.length) return '<p class="small muted" style="margin:0">El PDF oficial no detalla subtemas para esta unidad.</p>';
    return '<ul style="margin:0;padding-left:18px">' + st.map(function (s) {
      var depth = String(s.num || "").split(".").length - 2;
      return '<li class="small" style="margin-left:' + Math.max(0, depth) * 16 + 'px">' + E(s.num) + " " + E(s.text) + "</li>";
    }).join("") + "</ul>";
  }

  Views.programa = function (slug) {
    var p = Plan.findProgram(slug);
    if (!p) return '<div class="empty"><div class="e">∅</div>Programa no encontrado.</div>';
    var pp = Plan.programProgress(p);
    var campo = Plan.campoOf(p);
    var html = [];

    html.push('<button class="btn btn-ghost btn-sm" data-action="go" data-route="plan">← Plan de estudios</button>');
    html.push('<h1 class="mt-sm">' + E(Plan.displayName(p)) + "</h1>");
    html.push('<p class="lead">' + E(Plan.sectionShort(p.sectionId)) + (campo ? " · " + E(campo) : "") + " · " + E(p.caracter || "") + "</p>");

    html.push('<div class="grid grid-4 mt">');
    html.push('<div class="stat"><div class="k">Unidades</div><div class="v">' + pp.units + '</div><div class="s">' + pp.withContent + " con contenido</div></div>");
    html.push('<div class="stat"><div class="k">Avance</div><div class="v">' + (pp.withContent ? pp.pct + "%" : "—") + '</div><div class="s">' + (pp.withContent ? "en las unidades con contenido" : "sin unidades con contenido aún") + "</div></div>");
    html.push('<div class="stat"><div class="k">Horas</div><div class="v">' + pp.hours + '</div><div class="s">' + (p.hoursWeek || "—") + " h/semana en el plan</div></div>");
    html.push('<div class="stat"><div class="k">Créditos</div><div class="v">' + (p.credits || "—") + '</div><div class="s">' + pp.apoyo.length + " lecciones de apoyo</div></div>");
    html.push("</div>");

    if (p.objetivoGeneral) {
      html.push('<div class="callout mt"><div class="ct">Objetivo general</div><p>' + E(p.objetivoGeneral) + "</p></div>");
    }

    html.push("<h2>Unidades</h2>");
    // Los objetivos específicos solo se emparejan con unidades si hay uno por unidad.
    var objs = p.objetivosEspecificos || [];
    var objPorUnidad = objs.length === (p.units || []).length;
    (p.units || []).forEach(function (u, i) {
      var contentId = Plan.unitContentId(p, u);
      var apoyo = Plan.unitApoyo(p, u);
      var objetivo = objPorUnidad ? objs[i] : null;
      html.push('<div class="card">');
      html.push('<div class="spread"><h3 style="margin:0">Unidad ' + u.num + " · " + E(u.title) + "</h3>" +
        (contentId ? '<span class="chip chip-ok">Con contenido</span>' : '<span class="chip">Temario</span>') + "</div>");
      html.push('<p class="small muted">' + ((u.hoursT || 0) + (u.hoursP || 0)) + " h" + (u.hoursP ? " (" + u.hoursT + " teoría, " + u.hoursP + " práctica)" : "") +
        (objetivo ? " · " + E(objetivo) : "") + "</p>");
      if (contentId || apoyo.length) {
        html.push('<div class="list mt-sm">');
        if (contentId) html.push(moduleRow(contentId, "Lección:"));
        apoyo.forEach(function (id) { html.push(moduleRow(id, "Apoyo:")); });
        html.push("</div>");
      } else {
        html.push('<p class="small muted">Sin lección todavía. Estúdiala con el temario y la bibliografía del programa.</p>');
      }
      html.push('<details class="week mt-sm"><summary>Temario oficial · ' + (u.subtopics || []).length + ' subtemas</summary><div class="week-body">' + subtopicList(u) + "</div></details>");
      html.push('<div class="btn-row mt-sm"><button class="btn btn-sm btn-ghost" data-action="ask-tutor" data-module="u:' + E(p.slug) + ":" + u.num + '">Preguntar al tutor sobre esta unidad</button></div>');
      html.push("</div>");
    });

    var progApoyo = Plan.programApoyo(p);
    if (progApoyo.length) {
      html.push("<h2>Material de apoyo del programa</h2>");
      html.push('<p class="small muted">Relacionado con el programa en conjunto, no con una unidad concreta. No suma al progreso del plan.</p>');
      html.push('<div class="list">' + progApoyo.map(function (id) { return moduleRow(id); }).join("") + "</div>");
    }

    var bib = Plan.bibliography(p);
    if (bib.basica.length || bib.complementaria.length) {
      html.push("<h2>Bibliografía oficial</h2>");
      html.push('<div class="grid grid-2">');
      [["Básica", bib.basica], ["Complementaria", bib.complementaria]].forEach(function (col) {
        html.push('<div class="card"><h4>' + col[0] + "</h4>");
        if (!col[1].length) html.push('<p class="small muted">Sin entradas en el plan.</p>');
        else html.push('<div class="list">' + col[1].map(function (b) {
          return '<div class="res"><div class="ico">▤</div><div class="grow"><div class="n">' + E(b.raw) + "</div>" +
            (b.usedCount > 1 ? '<div class="a">Citado en ' + b.usedCount + " programas</div>" : "") + "</div></div>";
        }).join("") + "</div>");
        html.push("</div>");
      });
      html.push("</div>");
    }

    if ((p.anomalies || []).length) {
      html.push('<div class="callout warn mt"><div class="ct">Particularidades del PDF oficial</div>' +
        "<p>El extractor dejó estas marcas sin corregir para no inventar contenido: " +
        p.anomalies.map(function (a) { return "<code>" + E(a) + "</code>"; }).join(", ") + ".</p></div>");
    }

    return html.join("");
  };

  /* ============================================================
     FUNDAMENTOS PREVIOS
     ============================================================ */

  Views.fundamentos = function () {
    var pr = Plan.progress().fundamentos;
    var items = orderedModules().filter(function (x) { return x.cat === "fundamentos"; });
    var hours = items.reduce(function (a, x) { return a + (Number(x.mod.hours) || 0); }, 0);
    var html = [];
    html.push('<button class="btn btn-ghost btn-sm" data-action="go" data-route="plan">← Plan de estudios</button>');
    html.push('<h1 class="mt-sm">Fundamentos previos</h1>');
    html.push('<p class="lead">Módulos que no forman parte del temario oficial: matemáticas y extensiones modernas de arquitectura, software, ' +
      "complejidad y proyectos. Sirven de base, pero su progreso va aparte y no suma al plan.</p>");

    html.push('<div class="grid grid-3 mt">');
    html.push('<div class="stat"><div class="k">Avance</div><div class="v">' + pr.pct + '%</div><div class="s">' + pr.done + " de " + pr.total + " módulos dominados</div></div>");
    html.push('<div class="stat"><div class="k">Módulos</div><div class="v">' + items.length + '</div><div class="s">con lección y quiz</div></div>');
    html.push('<div class="stat"><div class="k">Horas</div><div class="v">' + hours + '</div><div class="s">de contenido estimado</div></div>');
    html.push("</div>");

    var byDisc = {};
    var order = [];
    items.forEach(function (x) {
      if (!byDisc[x.disc.id]) { byDisc[x.disc.id] = []; order.push(x.disc); }
      byDisc[x.disc.id].push(x);
    });
    order.forEach(function (d) {
      html.push("<h2>" + d.icon + " " + E(d.short || d.name) + "</h2>");
      html.push('<div class="list">' + byDisc[d.id].map(function (x) { return moduleRow(x.mod.id); }).join("") + "</div>");
    });
    return html.join("");
  };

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
    var m = hit.mod;
    var prog = Store.moduleProgress(m);
    var t = Store.topic(m.id);
    var cat = Plan.category(m.id);
    var link = Plan.link(m.id);
    var ord = orderedModules();
    var idx = -1;
    ord.forEach(function (x, i) { if (x.mod.id === m.id) idx = i; });
    var prev = idx > 0 ? ord[idx - 1] : null;
    var next = idx >= 0 && idx < ord.length - 1 ? ord[idx + 1] : null;

    Store.markVisited(m.id);

    var html = [];
    if (link && link.program) {
      html.push('<button class="btn btn-ghost btn-sm" data-action="go" data-route="programa/' + E(link.program.slug) + '">← ' + E(Plan.displayName(link.program)) + "</button>");
    } else {
      html.push('<button class="btn btn-ghost btn-sm" data-action="go" data-route="fundamentos">← Fundamentos previos</button>');
    }
    html.push('<div class="spread mt-sm"><div><h1 style="margin-bottom:4px">' + E(m.title) + (m.optional ? ' <span class="chip">Opcional</span>' : "") + "</h1>" +
      '<p class="muted small" style="margin:0">' + E(Plan.contextLabel(m.id)) + "</p></div>" + UI.statusChip(prog) + "</div>");

    html.push('<div class="gap mt-sm">' +
      catChip(m.id) +
      (m.optional ? '<span class="chip">Opcional</span>' : "") +
      '<span class="chip">' + (m.hours || "—") + " h estimadas</span>" +
      '<span class="chip">' + (m.quiz || []).length + " preguntas</span>" +
      (prog.best !== null ? '<span class="chip chip-accent">Mejor quiz: ' + prog.best + "%</span>" : "") +
    "</div>");

    // Cómo encaja este módulo en el plan oficial
    if (cat === "contenido") {
      var unit = (link.program.units || []).filter(function (u) { return u.num === link.units[0]; })[0];
      if (unit) {
        html.push('<details class="week mt"><summary>Temario oficial · Unidad ' + unit.num + " · " + E(unit.title) +
          '</summary><div class="week-body">' + subtopicList(unit) + "</div></details>");
      }
    } else if (cat === "apoyo") {
      html.push('<div class="callout mt"><div class="ct">Material de apoyo</div><p>Esta lección cubre parte de ' +
        (link.units.length ? (link.units.length === 1 ? "la unidad " : "las unidades ") + link.units.join(", ") + " de " : "") +
        "<strong>" + E(Plan.displayName(link.program)) + "</strong>, pero no todos sus subtemas oficiales. " +
        "Cuenta para tu repaso, no para el progreso del plan.</p></div>");
    } else if (cat === "fundamentos") {
      html.push('<div class="callout mt"><div class="ct">Fundamentos previos</div><p>Este tema no forma parte del temario oficial. ' +
        "Sirve de base y tiene su propio progreso, aparte del plan.</p></div>");
    }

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
    html.push('<div class="spread lesson-nav mt">');
    html.push(prev ? '<button class="btn" data-action="go" data-route="estudio/' + E(prev.mod.id) + '">← ' + E(prev.mod.title) + "</button>" : "<span></span>");
    html.push(next ? '<button class="btn" data-action="go" data-route="estudio/' + E(next.mod.id) + '">' + E(next.mod.title) + " →</button>" : "<span></span>");
    html.push("</div>");

    return html.join("");
  };

  Views._internal = { orderedModules: orderedModules, nextStep: nextStep, plan: plan, resourceRow: resourceRow };
  window.Views = Views;
})();
