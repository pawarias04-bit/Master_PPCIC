/* ============================================================
   views2.js — Quiz, evaluaciones, recordatorios, recomendaciones,
   tutor IA y ajustes.
   ============================================================ */
(function () {
  "use strict";

  var Views = window.Views;
  var E = function (s) { return UI.esc(s); };

  /* ============================================================
     QUIZ
     ============================================================ */

  var QS = null; // sesión activa

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function buildQuestions(mod) {
    var qs = (mod.quiz || []).slice();
    return qs.map(function (q) {
      var opts = (q.options || []).map(function (text, i) { return { text: text, correct: i === q.answer }; });
      opts = shuffle(opts);
      var ci = -1;
      opts.forEach(function (o, i) { if (o.correct) ci = i; });
      return { q: q.q, options: opts.map(function (o) { return o.text; }), answer: ci, explain: q.explain || "" };
    });
  }

  function startSession(moduleId, onlyWrong) {
    var hit = UI.findModule(moduleId);
    if (!hit) return null;
    var qs = buildQuestions(hit.mod);
    if (onlyWrong && QS && QS.moduleId === moduleId && QS.result) {
      var keep = [];
      QS.result.review.forEach(function (r, i) {
        if (!r.correct) keep.push(qs[i]);
      });
      if (keep.length) qs = keep;
    }
    QS = {
      moduleId: moduleId,
      disc: hit.disc,
      module: hit.mod,
      questions: qs,
      answers: [],
      current: 0,
      chosen: null,
      revealed: false,
      startedAt: Date.now(),
      result: null
    };
    return QS;
  }

  Views.quiz = function (moduleId) {
    if (!moduleId) return quizList();
    if (!QS || QS.moduleId !== moduleId || QS.result) startSession(moduleId);
    if (QS && QS.result) return quizReview();
    return quizRun();
  };

  function quizList() {
    var html = [];
    html.push("<h1>Quiz</h1>");
    html.push('<p class="lead">Cada módulo tiene su propio banco de preguntas. Al terminar, el resultado se registra en Evaluaciones y alimenta tus estadísticas.</p>');

    var items = Plan.studyItems();
    Plan.BLOCK_IDS.forEach(function (bid) {
      var list = items.filter(function (x) { return Plan.blockOf(x.mod.id) === bid; });
      if (!list.length) return;
      var evaluated = list.filter(function (x) { return Store.bestPct(x.mod.id) !== null; }).length;
      html.push("<h2>" + E(Plan.blockLabel(bid)) + ' <span class="chip">' + evaluated + "/" + list.length + "</span></h2>");
      if (bid === "fundamentos") html.push('<p class="small muted">Fuera del temario oficial: no suman al progreso del plan.</p>');
      html.push('<div class="list">');
      list.forEach(function (x) {
        var m = x.mod;
        var best = Store.bestPct(m.id);
        var n = Store.attempts(m.id).length;
        var cls = best === null ? "" : (best >= 70 ? "chip-ok" : "chip-bad");
        html.push('<div class="row">' +
          '<div class="grow"><div class="t">' + E(m.title) + (m.optional ? ' <span class="chip">Opcional</span>' : "") + "</div>" +
          '<div class="d">' + E(Plan.contextLabel(m.id)) + " · " + (m.quiz || []).length + " preguntas" + (n ? " · " + n + " intento(s)" : "") + "</div></div>" +
          '<span class="chip ' + cls + '">' + (best === null ? "Sin evaluar" : "Mejor " + best + "%") + "</span>" +
          '<button class="btn btn-sm btn-primary" data-action="go" data-route="quiz/' + E(m.id) + '">' + (n ? "Repetir" : "Empezar") + "</button>" +
        "</div>");
      });
      html.push("</div>");
    });
    return html.join("");
  }

  function quizRun() {
    var q = QS.questions[QS.current];
    var n = QS.questions.length;
    var pct = Math.round((QS.current / n) * 100);
    var html = [];

    html.push('<button class="btn btn-ghost btn-sm" data-action="go" data-route="quiz">← Todos los quizzes</button>');
    html.push('<div class="spread mt-sm"><div><h1 style="margin-bottom:3px">' + E(QS.module.title) + "</h1>" +
      '<p class="small muted" style="margin:0">' + E(Plan.contextLabel(QS.moduleId)) + "</p></div>" +
      '<span class="chip">Pregunta ' + (QS.current + 1) + " de " + n + "</span></div>");
    html.push('<div class="mt-sm">' + UI.bar(pct) + "</div>");

    html.push('<div class="card mt"><h3>' + E(q.q) + "</h3>");
    q.options.forEach(function (opt, i) {
      var cls = "q-opt";
      if (QS.revealed) {
        if (i === q.answer) cls += " ok";
        else if (i === QS.chosen) cls += " bad";
      } else if (QS.chosen === i) cls += " sel";
      html.push('<div class="' + cls + '" data-action="quiz-pick" data-index="' + i + '">' +
        '<div class="key">' + "ABCDEFGH"[i] + "</div><div class=\"txt\">" + E(opt) + "</div></div>");
    });

    if (QS.revealed) {
      var ok = QS.chosen === q.answer;
      html.push('<div class="explain"><strong style="color:var(--' + (ok ? "ok" : "bad") + ')">' +
        (ok ? "Correcto." : "Incorrecto. La respuesta correcta es la " + "ABCDEFGH"[q.answer] + ".") + "</strong>" +
        (q.explain ? "<br>" + E(q.explain) : "") + "</div>");
    }

    html.push('<div class="btn-row mt">');
    if (!QS.revealed) {
      html.push('<button class="btn btn-primary" data-action="quiz-check"' + (QS.chosen === null ? " disabled" : "") + ">Comprobar</button>");
      html.push('<span class="small muted">Elige una opción.</span>');
    } else {
      html.push('<button class="btn btn-primary" data-action="quiz-next">' + (QS.current + 1 < n ? "Siguiente pregunta" : "Ver resultado") + "</button>");
    }
    html.push('<button class="btn btn-ghost ml" data-action="go" data-route="estudio/' + E(QS.moduleId) + '">Ver la lección</button>');
    html.push("</div></div>");

    return html.join("");
  }

  function quizReview() {
    var r = QS.result;
    var html = [];
    var cls = r.pct >= 85 ? "ok" : (r.pct >= 70 ? "warn" : "bad");
    var msg = r.pct >= 85 ? "Dominas el tema. Repásalo en una semana para fijarlo." :
              (r.pct >= 70 ? "Aprobado. Repasa las preguntas falladas antes de avanzar." :
               "Por debajo del umbral. Vuelve a la lección completa antes de reintentar.");

    html.push('<button class="btn btn-ghost btn-sm" data-action="go" data-route="quiz">← Todos los quizzes</button>');
    html.push('<h1 class="mt-sm">Resultado</h1>');
    html.push('<div class="card"><div class="card-h">' +
      '<div class="ring" style="--p:' + r.pct + ";--c:var(--" + cls + ')"><span>' + r.pct + "%</span></div>" +
      '<div class="grow"><h3>' + E(QS.module.title) + "</h3>" +
      '<p class="small muted" style="margin:0">' + r.score + " de " + r.total + " correctas · guardado en Evaluaciones</p></div></div>" +
      '<div class="callout ' + (cls === "ok" ? "ok" : cls === "warn" ? "warn" : "") + '"><div class="ct">Lectura del resultado</div><p>' + E(msg) + "</p></div>" +
    "</div>");

    html.push("<h2>Revisión</h2><div class=\"list\">");
    r.review.forEach(function (x, i) {
      html.push('<div class="card" style="padding:14px 16px">' +
        '<div class="spread"><strong style="font-size:14px">' + (i + 1) + ". " + E(x.q) + "</strong>" +
        '<span class="chip ' + (x.correct ? "chip-ok" : "chip-bad") + '">' + (x.correct ? "Bien" : "Fallada") + "</span></div>" +
        '<p class="small mt-sm" style="margin-bottom:0"><strong>Correcta:</strong> ' + E(x.options[x.answer]) + "</p>" +
        (x.yourAnswer === null || x.correct ? "" : '<p class="small muted" style="margin:4px 0 0"><strong>Elegiste:</strong> ' + E(x.options[x.yourAnswer]) + "</p>") +
        (x.explain ? '<p class="small muted" style="margin:6px 0 0">' + E(x.explain) + "</p>" : "") +
      "</div>");
    });
    html.push("</div>");

    html.push('<div class="btn-row mt">' +
      '<button class="btn btn-primary" data-action="quiz-restart">Repetir el quiz</button>' +
      (r.pct < 100 ? '<button class="btn" data-action="quiz-retry-wrong">Repetir solo las falladas</button>' : "") +
      '<button class="btn" data-action="go" data-route="estudio/' + E(QS.moduleId) + '">Volver a la lección</button>' +
      '<button class="btn btn-ghost" data-action="go" data-route="evaluaciones">Ver evaluaciones</button>' +
    "</div>");

    return html.join("");
  }

  // Se comparte con el simulacro para no tener dos implementaciones distintas
  // del mezclado de opciones y del reajuste del índice correcto.
  Views.buildQuestions = buildQuestions;

  // Acciones del quiz (app.js las enruta aquí)
  Views.quizActions = {
    pick: function (i) {
      if (!QS || QS.revealed) return;
      QS.chosen = i;
    },
    check: function () {
      if (!QS || QS.chosen === null) return;
      QS.answers[QS.current] = QS.chosen;
      QS.revealed = true;
    },
    next: function () {
      if (!QS) return;
      if (QS.current + 1 < QS.questions.length) {
        QS.current++;
        QS.chosen = null;
        QS.revealed = false;
      } else {
        finish();
      }
    },
    restart: function () { startSession(QS.moduleId, false); },
    retryWrong: function () { startSession(QS.moduleId, true); },
    hasSession: function () { return !!QS; },
    session: function () { return QS; }
  };

  function finish() {
    var review = QS.questions.map(function (q, i) {
      var yours = QS.answers[i];
      if (yours === undefined) yours = null;
      return {
        q: q.q,
        options: q.options,
        answer: q.answer,
        yourAnswer: yours,
        correct: yours === q.answer,
        explain: q.explain
      };
    });
    var score = review.filter(function (r) { return r.correct; }).length;
    var total = review.length;
    var pct = total ? Math.round(score / total * 100) : 0;
    var seconds = Math.round((Date.now() - QS.startedAt) / 1000);
    QS.result = { score: score, total: total, pct: pct, review: review, seconds: seconds };

    Store.recordAttempt(QS.moduleId, {
      at: new Date().toISOString(),
      score: score,
      total: total,
      pct: pct,
      seconds: seconds,
      answers: QS.answers.slice()
    });

    if (pct >= 70 && Store.topic(QS.moduleId).status === "todo") {
      Store.setTopic(QS.moduleId, { status: "estudiando" });
    }
    UI.toast("Quiz guardado: " + pct + "%", pct >= 70 ? "ok" : "bad");
  }

  /* ============================================================
     EVALUACIONES
     ============================================================ */

  function pctChip(p) { return p >= 70 ? "chip-ok" : (p >= 50 ? "chip-warn" : "chip-bad"); }

  Views.evaluaciones = function () {
    var attempts = Store.allAttempts();
    var sims = Store.allSimulacros();
    var html = [];

    html.push("<h1>Evaluaciones</h1>");
    html.push('<p class="lead">Historial completo de tus quizzes y simulacros, con evolución y puntos débiles por bloque del plan.</p>');

    if (!attempts.length && !sims.length) {
      return html.join("") + '<div class="empty"><div class="e">◐</div>Sin evaluaciones registradas.<br>' +
        '<div class="btn-row mt-sm" style="justify-content:center">' +
        '<button class="btn btn-primary" data-action="go" data-route="quiz">Hacer el primer quiz</button>' +
        '<button class="btn" data-action="go" data-route="simulacro">Hacer un simulacro</button></div></div>';
    }

    var items = Plan.studyItems();

    if (attempts.length) {
      var sum = 0, best = 0, worst = 101;
      attempts.forEach(function (a) { sum += a.pct; if (a.pct > best) best = a.pct; if (a.pct < worst) worst = a.pct; });
      var avg = Math.round(sum / attempts.length);

      html.push('<div class="grid grid-4 mt">');
      html.push('<div class="stat"><div class="k">Evaluaciones</div><div class="v">' + attempts.length + '</div><div class="s">intentos de quiz</div></div>');
      html.push('<div class="stat"><div class="k">Promedio</div><div class="v">' + avg + '%</div><div class="s">' + (avg >= 70 ? "por encima del umbral" : "bajo el umbral del 70%") + "</div></div>");
      html.push('<div class="stat"><div class="k">Mejor resultado</div><div class="v">' + best + '%</div><div class="s">tu techo actual</div></div>');
      html.push('<div class="stat"><div class="k">Peor resultado</div><div class="v">' + worst + '%</div><div class="s">a vigilar</div></div>');
      html.push("</div>");
    }

    // Por bloque del plan: media del mejor quiz de cada módulo evaluado.
    html.push("<h2>Desglose por bloque</h2><div class=\"list\">");
    Plan.BLOCK_IDS.forEach(function (bid) {
      var mods = items.filter(function (x) { return Plan.blockOf(x.mod.id) === bid; });
      var vals = [];
      mods.forEach(function (x) { var b = Store.bestPct(x.mod.id); if (b !== null) vals.push(b); });
      var bAvg = vals.length ? Math.round(vals.reduce(function (a, b) { return a + b; }, 0) / vals.length) : null;
      html.push('<div class="row" style="cursor:pointer" data-action="go" data-route="' + (bid === "fundamentos" ? "fundamentos" : "plan") + '">' +
        '<div class="grow"><div class="t">' + E(Plan.blockLabel(bid)) +
          (bid === "fundamentos" ? ' <span class="small muted">· fuera del temario oficial</span>' : "") + "</div>" +
        '<div class="mt-sm">' + UI.bar(bAvg || 0) + "</div></div>" +
        '<span class="small muted">' + vals.length + " evaluados · " + (mods.length - vals.length) + " pendientes</span>" +
        '<b class="small">' + (bAvg === null ? "—" : bAvg + "%") + "</b>" +
      "</div>");
    });
    html.push("</div>");

    // Módulos sin evaluar, en el orden de la ruta (primero lo del plan).
    // Los opcionales quedan fuera de pendientes: son ampliación voluntaria.
    var pending = items.filter(function (x) { return !x.mod.optional && Store.bestPct(x.mod.id) === null; });
    if (pending.length) {
      var pendPlan = pending.filter(function (x) { return x.cat !== "fundamentos"; }).length;
      html.push('<details class="week mt"><summary>Pendientes de evaluar <span class="chip">' + pending.length + "</span>" +
        ' <span class="small muted">' + pendPlan + " del plan · " + (pending.length - pendPlan) + " de fundamentos</span>" +
        '</summary><div class="week-body"><div class="list">');
      pending.forEach(function (x) {
        html.push('<div class="row"><div class="grow"><div class="t">' + E(x.mod.title) + '</div><div class="d">' + E(Plan.contextLabel(x.mod.id)) + "</div></div>" +
          '<button class="btn btn-sm" data-action="go" data-route="quiz/' + E(x.mod.id) + '">Evaluar</button></div>');
      });
      html.push("</div></div></details>");
    }

    // Simulacros
    html.push('<h2>Simulacros <span class="chip">' + sims.length + "</span></h2>");
    if (!sims.length) {
      html.push('<div class="card"><p style="margin:0" class="muted">Todavía no has hecho ningún simulacro. ' +
        'Es la mejor forma de saber qué recuerdas en condiciones de examen. ' +
        '<button class="btn btn-sm btn-primary" data-action="go" data-route="simulacro">Empezar uno</button></p></div>');
    } else {
      html.push('<div class="list">');
      sims.forEach(function (s) {
        var cls = s.pct >= 85 ? "chip-ok" : (s.pct >= 70 ? "chip-warn" : "chip-bad");
        html.push('<div class="card" style="padding:14px 16px">' +
          '<div class="spread"><div class="grow">' +
            '<div class="t" style="font-weight:600">' + s.score + "/" + s.total + " · " + E(Views.simulacroScopeLabel(s.config)) + "</div>" +
            '<div class="d">' + UI.fmtDate(s.at, true) +
              (s.seconds ? " · " + Math.round(s.seconds / 60) + " min" : "") +
              (s.seconds && s.total ? " · " + Math.round(s.seconds / s.total) + " s/pregunta" : "") + "</div>" +
          "</div>" +
          '<span class="chip ' + cls + '">' + s.pct + "%</span>" +
          '<button class="btn btn-sm btn-ghost btn-danger" data-action="simulacro-del" data-id="' + E(s.id) + '">✕</button>' +
          "</div>" +
          '<div class="gap mt-sm">' + Plan.breakdown(s.review).map(function (b) {
            return '<span class="chip ' + pctChip(b.pct) + '">' + E(b.label) + " " + b.score + "/" + b.total + "</span>";
          }).join("") + "</div>" +
        "</div>");
      });
      html.push("</div>");
    }

    // Evolución por examen modelo
    var evo = Store.modelEvolution();
    if (evo.length) {
      html.push('<h2>Evolución por examen modelo</h2>');
      html.push('<p class="small muted">Solo aparecen los modelos que has hecho. Compara la primera y la última nota, y el ritmo.</p>');
      html.push('<div class="list">');
      evo.forEach(function (g) {
        var delta = g.deltaPct;
        var cls = delta > 0 ? "chip-ok" : (delta < 0 ? "chip-bad" : "chip");
        var signo = delta > 0 ? "+" : "";
        html.push('<div class="card" style="padding:14px 16px">' +
          '<div class="spread"><div class="grow">' +
            '<div class="t" style="font-weight:600">' + E(g.title) + "</div>" +
            '<div class="d">' + g.count + " intento(s) · mejor " + g.best.pct + "% · última " + g.last.pct + "%</div>" +
          "</div>" +
          '<span class="chip ' + cls + '">' + signo + delta + " pts</span>" +
          "</div>");
        html.push('<div class="small muted mt-sm">' + g.attempts.map(function (s) {
          var ritmo = (s.seconds && s.total) ? " · " + Math.round(s.seconds / s.total) + " s/p" : "";
          return UI.fmtDate(s.at, true) + ": " + s.pct + "%" + ritmo;
        }).join(" → ") + "</div>");
        if (g.lastPace !== null) {
          html.push('<div class="small mt-sm">Ritmo actual: ' + g.lastPace + " s/pregunta" +
            (g.bestPace !== null && g.bestPace !== g.lastPace ? " · mejor: " + g.bestPace + " s/pregunta" : "") +
            "</div>");
        }
        html.push("</div>");
      });
      html.push("</div>");
    }

    // Historial
    html.push("<h2>Historial de quizzes</h2>");
    if (!attempts.length) {
      html.push('<div class="card"><p style="margin:0" class="muted">Sin quizzes todavía. ' +
        '<button class="btn btn-sm" data-action="go" data-route="quiz">Ir a los quizzes</button></p></div>');
    } else {
      html.push('<div class="list">');
      attempts.forEach(function (a) {
        var hit = UI.findModule(a.moduleId);
        var title = hit ? hit.mod.title : a.moduleId;
        var cls = a.pct >= 70 ? "chip-ok" : "chip-bad";
        html.push('<div class="row">' +
          '<span class="chip ' + cls + '">' + a.pct + "%</span>" +
          '<div class="grow"><div class="t">' + E(title) + "</div>" +
          '<div class="d">' + UI.fmtDate(a.at, true) + " · " + a.score + "/" + a.total + (a.seconds ? " · " + Math.round(a.seconds / 60 * 10) / 10 + " min" : "") +
            (hit ? " · " + E(Plan.contextLabel(a.moduleId)) : "") + "</div></div>" +
          '<button class="btn btn-sm btn-ghost" data-action="go" data-route="estudio/' + E(a.moduleId) + '">Repasar</button>' +
          '<button class="btn btn-sm btn-ghost btn-danger" data-action="attempt-del" data-module="' + E(a.moduleId) + '" data-at="' + E(a.at) + '">Borrar</button>' +
        "</div>");
      });
      html.push("</div>");
    }

    return html.join("");
  };

  /* ============================================================
     RECORDATORIOS
     ============================================================ */

  Views.recordatorios = function () {
    var html = [];
    var perm = ("Notification" in window) ? Notification.permission : "no-soportado";
    var due = Store.dueReminders();
    var rest = Store.state.reminders.filter(function (r) { return !r.done; });
    var done = Store.state.reminders.filter(function (r) { return r.done; });

    html.push("<h1>Recordatorios</h1>");
    html.push('<p class="lead">Planifica sesiones de estudio y repasos. Los avisos del sistema se disparan mientras esta página esté abierta en el navegador; si la cierras, verás la lista al volver.</p>');

    if (perm === "default") {
      html.push('<div class="callout warn"><div class="ct">Avisos del navegador</div><p>Concede permiso para que te avise aunque estés en otra pestaña. ' +
        '<button class="btn btn-sm btn-primary" data-action="notif-permission">Conceder permiso</button></p></div>');
    } else if (perm === "denied") {
      html.push('<div class="callout warn"><div class="ct">Avisos del navegador</div><p>Los bloqueaste para este sitio. Habilítalos en la barra de direcciones si los quieres. La lista seguirá funcionando igual.</p></div>');
    } else if (perm === "granted") {
      html.push('<div class="callout ok"><div class="ct">Avisos activos</div><p>Permiso concedido. Te avisaré de los vencimientos mientras la página esté abierta.</p></div>');
    }

    // Formulario
    html.push('<div class="card mt"><h3>Nuevo recordatorio</h3>' +
      '<div class="grid grid-3">' +
        '<div class="field"><label>Título</label><input type="text" id="remTitle" placeholder="Repasar complejidad asintótica"></div>' +
        '<div class="field"><label>Fecha y hora</label><input type="datetime-local" id="remDue" value="' + UI.nowLocalInput(24) + '"></div>' +
        '<div class="field"><label>Repetición</label><select id="remRepeat">' +
          '<option value="none">Una sola vez</option><option value="diario">Cada día</option><option value="semanal">Cada semana</option>' +
        "</select></div>" +
      "</div>" +
      '<div class="grid grid-2">' +
        '<div class="field"><label>Módulo relacionado (opcional)</label><select id="remModule"><option value="">— Ninguno —</option>' +
          UI.allModules().map(function (x) { return '<option value="' + E(x.mod.id) + '">' + E(x.mod.title) + "</option>"; }).join("") +
        "</select></div>" +
        '<div class="field"><label>Nota (opcional)</label><input type="text" id="remNote" placeholder="Capítulo 4, ejercicios 1-8"></div>' +
      "</div>" +
      '<button class="btn btn-primary" data-action="rem-add">Añadir recordatorio</button>' +
    "</div>");

    function renderGroup(title, list, chipCls, chipText) {
      if (!list.length) return "";
      var out = '<h2>' + title + ' <span class="chip">' + list.length + "</span></h2><div class=\"list\">";
      list.forEach(function (r) {
        var hit = r.moduleId ? UI.findModule(r.moduleId) : null;
        out += '<div class="row">' +
          '<span class="chip ' + chipCls + '">' + chipText(r) + "</span>" +
          '<div class="grow"><div class="t"' + (r.done ? ' style="text-decoration:line-through;opacity:.6"' : "") + ">" + E(r.title) + "</div>" +
          '<div class="d">' + UI.fmtDate(r.due, true) +
            (r.repeat && r.repeat !== "none" ? " · " + E(r.repeat) : "") +
            (hit ? " · " + E(hit.mod.title) : "") +
            (r.note ? " · " + E(r.note) : "") + "</div></div>" +
          (hit ? '<button class="btn btn-sm btn-ghost" data-action="go" data-route="estudio/' + E(hit.mod.id) + '">Estudiar</button>' : "") +
          (!r.done ? '<button class="btn btn-sm" data-action="reminder-done" data-id="' + E(r.id) + '">Hecho</button>' :
                     '<button class="btn btn-sm btn-ghost" data-action="reminder-reopen" data-id="' + E(r.id) + '">Reabrir</button>') +
          '<button class="btn btn-sm btn-ghost btn-danger" data-action="reminder-del" data-id="' + E(r.id) + '">✕</button>' +
        "</div>";
      });
      return out + "</div>";
    }

    html.push(renderGroup("Vencidos", due, "chip-bad", function (r) { return "Vencido"; }));
    var upcoming = rest.filter(function (r) { return Store.dueReminders().indexOf(r) === -1; });
    html.push(renderGroup("Pendientes", upcoming, "", function (r) { return UI.relTime(r.due); }));
    html.push(renderGroup("Completados", done, "chip-ok", function () { return "Hecho"; }));

    if (!Store.state.reminders.length) {
      html.push('<div class="empty"><div class="e">◔</div>Todavía no hay recordatorios. Crea el primero arriba.</div>');
    }

    return html.join("");
  };

  /* ============================================================
     RECOMENDACIONES
     ============================================================ */

  Views.recomendaciones = function () {
    var st = Store.settings();
    var html = [];
    html.push("<h1>Recomendaciones</h1>");
    html.push('<p class="lead">Qué leer y qué ver. Primero la bibliografía oficial de las materias obligatorias; después, las lecturas y videos que acompañan a las lecciones.</p>');

    // Rutina sugerida
    var h = Number(st.hoursPerWeek) || 10;
    html.push('<div class="card mt"><h3>Rutina semanal sugerida (' + h + " h/semana)</h3>");
    html.push('<div class="lesson"><ul>');
    html.push("<li><strong>Repaso espaciado (15 min/día):</strong> abre el Panel y rehaz el quiz del módulo con peor resultado. Sale del olvido y cuesta poco.</li>");
    html.push("<li><strong>Bloques de " + Math.max(1, Math.round(h / 3)) + " h:</strong> una lección completa + su quiz, sin saltar entre materias en el mismo bloque.</li>");
    html.push("<li><strong>Unidades sin lección:</strong> estúdialas con el temario oficial y la bibliografía básica de su programa; el Tutor IA puede anclarse a esa unidad.</li>");
    html.push("<li><strong>Un día de solo práctica:</strong> ejercicios del libro de referencia, no lectura nueva.</li>");
    html.push("<li><strong>Simulacro semanal:</strong> 20–30 preguntas con el alcance «solo el plan oficial» y cronómetro.</li>");
    html.push("</ul></div></div>");

    // Bibliografía oficial de las obligatorias (básicas y especializadas).
    html.push("<h2>Bibliografía oficial de las materias obligatorias</h2>");
    html.push('<p class="small muted">Bibliografía básica de cada programa, tal como aparece en el plan. La complementaria está en la página de cada programa.</p>');
    ["basicas", "especializadas"].forEach(function (sid) {
      html.push("<h3>" + E(Plan.sectionShort(sid)) + "</h3>");
      Plan.programs().filter(function (p) { return p.sectionId === sid; }).forEach(function (p) {
        var bib = Plan.bibliography(p).basica;
        html.push('<details class="week"><summary>' + E(Plan.displayName(p)) + ' <span class="chip">' + bib.length + "</span></summary>" +
          '<div class="week-body">' +
          (bib.length
            ? '<div class="list">' + bib.map(function (b) {
                return '<div class="res"><div class="ico">▤</div><div class="grow"><div class="n">' + E(b.raw) + "</div></div></div>";
              }).join("") + "</div>"
            : '<p class="small muted">El plan no trae bibliografía básica para este programa.</p>') +
          '<div class="btn-row mt-sm"><button class="btn btn-sm" data-action="go" data-route="programa/' + E(p.slug) + '">Ver el programa</button></div>' +
          "</div></details>");
      });
    });
    html.push('<p class="small muted">Las optativas traen su propia bibliografía en la página de cada programa. ' +
      '<button class="btn btn-sm btn-ghost" data-action="go" data-route="plan">Ir al plan de estudios</button></p>');

    // Recursos curados que acompañan a las lecciones, por área temática.
    html.push("<h2>Lecturas y videos de las lecciones</h2>");
    html.push('<p class="small muted">Selección que acompaña a los 40 módulos de estudio, agrupada por área temática. Es apoyo: no sustituye a la bibliografía oficial.</p>');
    UI.disciplines().forEach(function (d) {
      var books = d.books || [], media = (d.videos || []).concat(d.courses || []);
      var guide = (window.MEDIA_GUIDES || {})[d.id] || [];
      html.push('<details class="week"><summary>' + d.icon + " " + E(d.name) + ' <span class="chip">' + (books.length + media.length) + "</span>" +
        (guide.length ? ' <span class="chip chip-accent">ruta audiovisual</span>' : "") + "</summary>" +
        '<div class="week-body">' +
        (d.guide ? '<p class="small">' + d.guide + "</p>" : "") +
        '<div class="grid grid-2">' +
          '<div class="card"><h4 style="margin-top:0">Libros</h4><div class="list">' +
            (books.map(Views._internal.resourceRow).join("") || '<p class="small muted">Sin entradas.</p>') + "</div></div>" +
          '<div class="card"><h4 style="margin-top:0">Videos y cursos</h4><div class="list">' +
            (media.map(Views._internal.resourceRow).join("") || '<p class="small muted">Sin entradas.</p>') + "</div></div>" +
        "</div>");
      if (guide.length) {
        html.push('<div class="card mt"><h4 style="margin-top:0">Ruta audiovisual</h4>' +
          '<p class="small muted">Orden sugerido. No es una lista para acumular: cada video tiene una tarea concreta y preguntas que deberías poder responder al terminarlo.</p>');
        guide.slice().sort(function (a, b) { return (a.order || 0) - (b.order || 0); }).forEach(function (g) {
          var ref = g.moduleId ? UI.findModule(g.moduleId) : null;
          html.push('<div class="lesson" style="padding:12px 0;border-top:1px solid var(--line)">');
          html.push('<p style="margin:0 0 4px"><strong>' + (g.order ? g.order + ". " : "") + E(g.title) + "</strong>" +
            (g.author ? ' <span class="small muted">— ' + E(g.author) + "</span>" : "") + "</p>");
          var links = [];
          if (g.url) links.push('<a href="' + E(g.url) + '" target="_blank" rel="noopener">Abrir el video</a>');
          if (ref) links.push('<a data-action="go" data-route="estudio/' + E(ref.mod.id) + '">Módulo: ' + E(ref.mod.title) + "</a>");
          if (links.length) html.push('<p class="small">' + links.join(" · ") + "</p>");
          if (g.watch) html.push("<p>" + E(g.watch) + "</p>");
          if (g.focus && g.focus.length) {
            html.push('<p class="small" style="margin-bottom:2px"><strong>Qué observar</strong></p><ul class="small">' +
              g.focus.map(function (x) { return "<li>" + E(x) + "</li>"; }).join("") + "</ul>");
          }
          if (g.questions && g.questions.length) {
            html.push('<p class="small" style="margin-bottom:2px"><strong>Preguntas guía</strong></p><ol class="small">' +
              g.questions.map(function (x) { return "<li>" + E(x) + "</li>"; }).join("") + "</ol>");
          }
          html.push("</div>");
        });
        html.push("</div>");
      }
      html.push("</div></details>");
    });

    html.push('<div class="callout mt"><div class="ct">Cómo elegir</div><p>No leas dos libros del mismo tema en paralelo: elige uno como principal y usa el otro solo como consulta cuando algo no te cierre. ' +
      "Para la prueba pesa más resolver problemas que acumular lecturas.</p></div>");

    return html.join("");
  };

  /* ============================================================
     TUTOR IA
     ============================================================ */

  // ctxModule es un id de módulo ("cx-m1") o una unidad del plan ("u:<slug>:<num>").
  var TUTOR = { messages: [], ctxModule: "", busy: false };

  function unitCtx(v) {
    var m = /^u:([^:]+):(\d+)$/.exec(v || "");
    if (!m) return null;
    var p = Plan.findProgram(m[1]);
    if (!p) return null;
    var u = (p.units || []).filter(function (x) { return x.num === Number(m[2]); })[0];
    return u ? { program: p, unit: u } : null;
  }

  function unitLabel(c) { return Plan.displayName(c.program) + " · Unidad " + c.unit.num + " · " + c.unit.title; }

  function subtopicsText(u) {
    return (u.subtopics || []).slice(0, 40).map(function (s) { return s.num + " " + s.text; }).join("; ");
  }

  Views.tutor = function () {
    var cfg = Store.settings().ai;
    var html = [];
    html.push("<h1>Tutor IA</h1>");
    html.push('<p class="lead">Pregunta lo que no entiendas. Puedes anclar la conversación a un módulo, o a una unidad del plan desde la página de su programa, para que la IA use su temario como contexto.</p>');

    if (!AI.isConfigured(cfg)) {
      html.push('<div class="callout warn"><div class="ct">Falta configurar el modelo</div>' +
        "<p>Ve a <strong>Ajustes → Tutor IA</strong> y pon la URL base, la clave y el nombre del modelo. Sin eso no puedo responder nada: no hay ninguna IA embebida en esta página.</p>" +
        '<button class="btn btn-sm btn-primary" data-action="go" data-route="ajustes">Ir a Ajustes</button></div>');
    }

    html.push('<div class="card mt"><div class="spread">' +
      '<div class="field" style="margin:0;flex:1"><label>Contexto de la conversación</label>' +
      '<select data-tutor-ctx>' + '<option value="">Sin contexto específico</option>' +
      tutorUnitOption() + tutorModuleOptions() + "</select></div>" +
      '<button class="btn btn-ghost btn-sm" data-action="tutor-clear">Limpiar conversación</button>' +
    "</div></div>");

    html.push('<div class="chat-wrap"><div class="chat-log" id="chatLog">');
    if (!TUTOR.messages.length) {
      html.push('<div class="msg sys">Pregunta lo que quieras: "explícame la diferencia entre complejidad amortizada y en el peor caso", "ponme un ejemplo de pipeline en CPU", "hazme 3 preguntas de repaso sobre esto".</div>');
    }
    TUTOR.messages.forEach(function (m) {
      if (m.role === "user") html.push('<div class="msg me">' + E(m.content) + "</div>");
      else html.push('<div class="msg ai">' + AI.md(m.content) + "</div>");
    });
    if (TUTOR.busy) html.push('<div class="msg ai typing"><i></i><i></i><i></i></div>');
    html.push("</div>");

    html.push('<div class="chat-input">' +
      '<textarea id="tutorInput" placeholder="Escribe tu pregunta y pulsa Enviar (Enter)…"></textarea>' +
      '<button class="btn btn-primary" data-action="tutor-send"' + (TUTOR.busy ? " disabled" : "") + ">Enviar</button>" +
      '<button class="btn btn-ghost" data-action="tutor-save" title="Guardar la última respuesta en tus dudas">Guardar duda</button>' +
    "</div></div>");

    return html.join("");
  };

  function tutorUnitOption() {
    var c = unitCtx(TUTOR.ctxModule);
    if (!c) return "";
    return '<optgroup label="Unidad del plan"><option value="' + E(TUTOR.ctxModule) + '" selected>' + E(unitLabel(c)) + "</option></optgroup>";
  }

  function tutorModuleOptions() {
    var items = Plan.studyItems();
    return Plan.BLOCK_IDS.map(function (bid) {
      var list = items.filter(function (x) { return Plan.blockOf(x.mod.id) === bid; });
      return '<optgroup label="' + E(Plan.blockLabel(bid)) + '">' + list.map(function (x) {
        return '<option value="' + E(x.mod.id) + '"' + (TUTOR.ctxModule === x.mod.id ? " selected" : "") + ">" + E(x.mod.title) + "</option>";
      }).join("") + "</optgroup>";
    }).join("");
  }

  Views.tutorSend = function (text) {
    if (!text || TUTOR.busy) return;
    TUTOR.messages.push({ role: "user", content: text });
    TUTOR.busy = true;
    render();

    AI.send(tutorSystem(), tutorMessages()).then(function (out) {
      TUTOR.messages.push({ role: "assistant", content: out });
      TUTOR.busy = false;
      render();
      scrollChat();
    }).catch(function (err) {
      TUTOR.busy = false;
      TUTOR.messages.push({ role: "assistant", content: "**Error al consultar el modelo.** " + err.message });
      render();
      scrollChat();
      UI.toast("Error del tutor: " + err.message, "bad");
    });
  };

  function tutorMessages() {
    // Últimos 12 turnos para no disparar el costo.
    return TUTOR.messages.slice(-12).map(function (m) { return { role: m.role, content: m.content }; });
  }

  function tutorSystem() {
    var st = Store.settings();
    var parts = [];
    parts.push("Eres un tutor de posgrado en Ciencias e Ingeniería de la Computación, en español neutro y directo. " +
      "Enseñas para una prueba de conocimientos de maestría. Explicas con rigor pero sin adornos, usas ejemplos concretos y " +
      "terminas casi siempre con una pregunta corta para comprobar que el alumno entendió. Si el alumno se equivoca, lo corriges sin rodeos. " +
      "No inventes datos: si algo no lo sabes con seguridad, dilo. Usa Markdown sencillo (listas, negritas, bloques de código).");
    if (st.studentName) parts.push("El alumno se llama " + st.studentName + ".");

    var ctx = TUTOR.ctxModule;
    var uc = unitCtx(ctx);
    var hit = uc ? null : (ctx ? UI.findModule(ctx) : null);
    if (uc) {
      var lessonId = Plan.unitContentId(uc.program, uc.unit);
      var lesson = lessonId ? UI.findModule(lessonId) : null;
      parts.push("Contexto: estudiamos la unidad " + uc.unit.num + " \"" + uc.unit.title + "\" del programa \"" + Plan.displayName(uc.program) +
        "\" (" + Plan.sectionShort(uc.program.sectionId) + ") del plan oficial del PCIC. " +
        "Subtemas oficiales: " + (subtopicsText(uc.unit) || "el plan no los detalla") + ". " +
        (uc.program.objetivoGeneral ? "Objetivo general del programa: " + uc.program.objetivoGeneral + " " : "") +
        (lesson ? "La aplicación tiene la lección \"" + lesson.mod.title + "\" para esta unidad. "
                : "Esta unidad no tiene lección propia en la aplicación: explica a partir del temario oficial. ") +
        "Cíñete a estos subtemas salvo que el alumno pida ampliar.");
    } else if (hit) {
      var cat = Plan.category(ctx);
      var link = Plan.link(ctx);
      var place = "";
      if (cat === "contenido") {
        var u = (link.program.units || []).filter(function (x) { return x.num === link.units[0]; })[0];
        place = "Cubre la unidad " + link.units[0] + " del programa \"" + Plan.displayName(link.program) + "\" del plan oficial" +
          (u ? "; subtemas oficiales: " + subtopicsText(u) : "") + ". ";
      } else if (cat === "apoyo") {
        place = "Es material de apoyo de " + (link.units.length ? "las unidades " + link.units.join(", ") + " de " : "") +
          "\"" + Plan.displayName(link.program) + "\": no cubre todos los subtemas oficiales. ";
      } else if (cat === "fundamentos") {
        place = "Es un fundamento previo: no forma parte del temario oficial de la prueba. ";
      }
      parts.push("Contexto: estamos estudiando el módulo \"" + hit.mod.title + "\". " + place +
        "Objetivos del módulo: " + (hit.mod.objectives || []).join("; ") + ". " +
        "Cíñete a este temario salvo que el alumno pida ampliar.");
    }

    var pr = Plan.progress();
    var ov = Store.overall(UI.curriculum());
    parts.push("Progreso actual del alumno: " + pr.pct + "% del plan oficial (" + pr.done + " de " + pr.withContent +
      " unidades con lección dominadas; " + pr.withContent + " de " + pr.unitsTotal + " unidades oficiales tienen lección en la aplicación), " +
      pr.fundamentos.pct + "% en fundamentos previos, promedio " + (ov.avgQuiz === null ? "sin datos" : ov.avgQuiz + "%") + " en quizzes.");
    var weak = Store.weakModules(3);
    if (weak.length) {
      parts.push("Módulos donde va más flojo: " + weak.map(function (w) { return w.mod.title + " (" + Plan.contextLabel(w.mod.id) + ")"; }).join("; ") +
        ". Tenlo en cuenta si pide recomendaciones.");
    }
    return parts.join(" ");
  }
  Views.tutorSystemPrompt = tutorSystem;

  function scrollChat() {
    var log = document.getElementById("chatLog");
    if (log) log.scrollTop = log.scrollHeight;
  }
  Views.scrollChat = scrollChat;

  Views.tutorState = TUTOR;

  /* ============================================================
     AJUSTES
     ============================================================ */

  Views.ajustes = function () {
    var st = Store.settings();
    var ai = st.ai || {};
    var html = [];
    html.push("<h1>Ajustes</h1>");
    html.push('<p class="lead">Todo lo de esta aplicación vive en tu navegador. Nada se envía a ningún servidor salvo las preguntas que tú escribas al Tutor IA.</p>');

    var tema = Store.state.theme || "dark";

    html.push('<div class="card mt"><h3>Apariencia</h3>' +
      '<p class="small">Elige cómo se ve la aplicación. Con «Automático» sigue la preferencia de tu sistema operativo y cambia sola si tú la cambias.</p>' +
      '<div class="btn-row">' +
        '<button class="btn' + (tema === "light" ? " btn-primary" : "") + '" data-action="set-theme" data-theme="light">☀ Modo claro</button>' +
        '<button class="btn' + (tema === "dark" ? " btn-primary" : "") + '" data-action="set-theme" data-theme="dark">☾ Modo oscuro</button>' +
        '<button class="btn' + (tema === "system" ? " btn-primary" : "") + '" data-action="set-theme" data-theme="system">◐ Automático</button>' +
      "</div>" +
      '<div class="hint mt-sm">También tienes el icono de sol y luna en la barra superior, disponible en cualquier sección.</div>' +
    "</div>");

    html.push('<div class="card"><h3>Plan de estudio</h3>' +
      '<div class="grid grid-3">' +
        '<div class="field"><label>Tu nombre (opcional)</label><input type="text" id="setName" value="' + E(st.studentName || "") + '"></div>' +
        '<div class="field"><label>Fecha de la prueba</label><input type="date" id="setExam" value="' + E(st.examDate || "") + '"></div>' +
        '<div class="field"><label>Horas de estudio por semana</label><input type="number" id="setHours" min="1" max="112" value="' + E(st.hoursPerWeek || 10) + '">' +
          '<div class="hint">Equivale a ' + Math.round((Number(st.hoursPerWeek) || 10) / 7 * 10) / 10 + " h al día.</div></div>" +
      "</div>" +
      '<button class="btn btn-primary" data-action="save-plan">Guardar</button>' +
    "</div>");

    html.push('<div class="card"><h3>Tutor IA</h3>' +
      '<p class="small">Esta aplicación no incluye ningún modelo. Conecta el que ya uses. Los dos formatos más comunes: ' +
      "<strong>Anthropic</strong> (<code>/v1/messages</code>) y <strong>OpenAI-compatible</strong> (<code>/chat/completions</code>).</p>" +
      '<div class="grid grid-2">' +
        '<div class="field"><label>Formato de API</label><select id="aiProvider">' +
          '<option value="anthropic"' + (ai.provider === "anthropic" ? " selected" : "") + ">Anthropic (/v1/messages)</option>" +
          '<option value="openai"' + (ai.provider === "openai" ? " selected" : "") + ">OpenAI-compatible (/chat/completions)</option>" +
        "</select></div>" +
        '<div class="field"><label>Nombre del modelo</label><input type="text" id="aiModel" value="' + E(ai.model || "") + '" placeholder="p. ej. claude-sonnet-5-5 o el id de tu proveedor"></div>' +
      "</div>" +
      '<div class="field"><label>URL base (sin la ruta final)</label><input type="text" id="aiBase" value="' + E(ai.baseUrl || "") + '" placeholder="https://api.anthropic.com">' +
        '<div class="hint">Se le añade <code>/v1/messages</code> o <code>/chat/completions</code> según el formato.</div></div>' +
      '<div class="field"><label>Clave de API</label><input type="password" id="aiKey" value="' + E(ai.apiKey || "") + '" autocomplete="off">' +
        '<div class="hint">Se guarda en este navegador. Si el proveedor no exige clave (un servidor local), déjala vacía.</div></div>' +
      '<div class="grid grid-2">' +
        '<div class="field"><label>Máximo de tokens por respuesta</label><input type="number" id="aiTokens" min="200" max="8000" value="' + E(ai.maxTokens || 1600) + '"></div>' +
        '<div class="field"><label>Temperatura</label><input type="number" id="aiTemp" min="0" max="1" step="0.1" value="' + E(ai.temperature === undefined ? 0.3 : ai.temperature) + '"></div>' +
      "</div>" +
      '<div class="btn-row"><button class="btn btn-primary" data-action="save-ai">Guardar</button>' +
      '<button class="btn" data-action="test-ai">Probar conexión</button></div>' +
      '<div id="aiTestOut" class="mt-sm"></div>' +
      '<div class="callout warn mt"><div class="ct">Si falla la conexión</div><p>Desde una página abierta como archivo local, el navegador puede bloquear la petición por CORS. ' +
        "Suele venir del encabezado <code>Access-Control-Allow-Origin</code> del proveedor, no de esta aplicación. La prueba de conexión te dirá el error exacto.</p></div>" +
    "</div>");

    html.push('<div class="card"><h3>Datos</h3>' +
      '<p class="small">Copia de seguridad de tu progreso, notas, quizzes y recordatorios.</p>' +
      '<div class="btn-row">' +
        '<button class="btn" data-action="export">Exportar JSON</button>' +
        '<button class="btn" data-action="import">Importar JSON</button>' +
        '<input type="file" id="importFile" accept="application/json" class="hide">' +
        '<button class="btn btn-danger" data-action="wipe">Borrar todo</button>' +
      "</div>" +
    "</div>");

    html.push('<div class="card"><h3>Acerca de</h3><p class="small" style="margin:0">' +
      "Maestría · Ciencia e Ingeniería de la Computación — panel de estudio local. " +
      "Plan oficial: " + Plan.progress().programsTotal + " programas y " + Plan.progress().unitsTotal + " unidades. " +
      UI.allModules().length + " módulos de estudio, " + UI.totalHours() + " horas de contenido estimadas.</p></div>");

    return html.join("");
  };

  function render() {
    if (window.App && App.rerender) App.rerender();
  }

  window.Views = Views;
})();
