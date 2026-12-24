/* ============================================================
   simulacro.js — Examen de práctica que cruza los bloques del plan
   Diferencias con el quiz por módulo:
     · No da respuesta hasta entregar (condiciones de examen).
     · Permite navegar, marcar preguntas y volver atrás.
     · Tiene temporizador opcional.
     · Prioriza los módulos donde vas flojo si así lo eliges.
   ============================================================ */
(function () {
  "use strict";

  var Views = window.Views;
  var E = function (s) { return UI.esc(s); };

  var SM = null;        // sesión activa
  var timerId = null;

  /* ---------- Selección de preguntas ---------- */

  // Muestreo aleatorio ponderado sin repetición (Efraimidis-Spirakis):
  // cada elemento recibe la clave rand^(1/peso) y se toman las claves mayores.
  // Un peso mayor empuja la clave hacia 1, así que los módulos flojos salen
  // antes, pero ninguno queda excluido y el orden sigue siendo aleatorio.
  // Ojo con el sentido: dividir por el peso invertiría la prioridad.
  function weightedSample(questions, count) {
    var scored = questions.map(function (q) {
      var w = q.weight || 1;
      return { q: q, key: Math.pow(Math.random(), 1 / w) };
    });
    scored.sort(function (a, b) { return b.key - a.key; });
    return scored.slice(0, count).map(function (x) { return x.q; });
  }

  // Alcances: "debil" (ponderado), "plan" (sin fundamentos previos),
  // "todas" y "elegir" (bloques del plan concretos).
  function poolFor(scope, selectedBlocks) {
    var sim = Store.simulacroModuleStats();
    var pool = [];

    Plan.studyItems().forEach(function (x) {
      var m = x.mod;
      var block = Plan.blockOf(m.id);
      if (scope === "plan" && block === "fundamentos") return;
      if (scope === "elegir" && selectedBlocks.indexOf(block) === -1) return;

      var built = Views.buildQuestions(m);
      var prog = Store.moduleProgress(m);
      var s = sim[m.id];

      // Peso: cuánto conviene que salga este módulo.
      var weight = 1;
      if (scope === "debil") {
        if (prog.best === null) weight = 3;                 // nunca evaluado
        else if (prog.best < 70) weight = 4;                // reprobado
        else if (prog.best < 85) weight = 2.5;              // aprobado flojo
        else weight = 1;                                    // dominado
        if (s && s.asked >= 2 && s.pct < 60) weight += 2;    // falla en simulacros
      }

      built.forEach(function (q) {
        pool.push({
          moduleId: m.id,
          blockId: block,
          moduleTitle: m.title,
          q: q.q,
          options: q.options,
          answer: q.answer,
          explain: q.explain,
          weight: weight
        });
      });
    });

    return pool;
  }

  function scopeLabel(config) {
    var sc = config && config.scope;
    if (sc === "debil") return "puntos débiles";
    if (sc === "repaso") return "repaso de falladas";
    if (sc === "plan") return "solo el plan oficial";
    if (sc === "elegir") {
      var bs = (config.blocks || []).map(Plan.blockLabel).filter(Boolean);
      return bs.length ? bs.join(", ") : "selección propia";
    }
    return "todo el temario";
  }
  Views.simulacroScopeLabel = scopeLabel;

  /* ---------- Inicio ---------- */

  function start(config) {
    var pool = poolFor(config.scope, config.blocks || []);
    if (!pool.length) { UI.toast("No hay preguntas con ese alcance.", "bad"); return null; }

    var count = Math.min(config.count, pool.length);
    var questions = weightedSample(pool, count);

    SM = {
      config: {
        count: count,
        minutes: config.minutes,
        scope: config.scope,
        blocks: config.blocks || []
      },
      questions: questions,
      answers: new Array(questions.length).fill(null),
      flagged: {},
      current: 0,
      startedAt: Date.now(),
      deadline: config.minutes ? Date.now() + config.minutes * 60000 : null,
      finished: false,
      result: null
    };

    startTimer();
    return SM;
  }

  // Simulacro de repaso: solo las preguntas falladas del examen anterior.
  function startFromWrong(previous) {
    var wrong = (previous.review || []).filter(function (r) { return !r.correct; });
    if (!wrong.length) { UI.toast("No hay preguntas falladas que repetir.", "ok"); return null; }

    var questions = wrong.map(function (r) {
      return {
        moduleId: r.moduleId,
        blockId: Plan.blockOf(r.moduleId),
        moduleTitle: r.moduleTitle,
        q: r.q,
        options: r.options,
        answer: r.answer,
        explain: r.explain,
        weight: 1
      };
    });

    SM = {
      config: { count: questions.length, minutes: null, scope: "repaso", blocks: [] },
      questions: questions,
      answers: new Array(questions.length).fill(null),
      flagged: {},
      current: 0,
      startedAt: Date.now(),
      deadline: null,
      finished: false,
      result: null
    };
    startTimer();
    return SM;
  }

  /* ---------- Temporizador ---------- */

  function startTimer() {
    stopTimer();
    timerId = setInterval(tick, 1000);
    tick();
  }

  function stopTimer() {
    if (timerId) { clearInterval(timerId); timerId = null; }
  }
  Views.simulacroStopTimer = stopTimer;

  // Al volver a la vista del simulacro, el reloj debe seguir corriendo.
  // El vencimiento es absoluto (deadline), así que el tiempo restante es
  // correcto aunque la pestaña haya estado en otra sección.
  Views.simulacroEnsureTimer = function () {
    if (SM && !SM.finished && !timerId) startTimer();
  };

  function remaining() {
    if (!SM || !SM.deadline) return null;
    return SM.deadline - Date.now();
  }

  function fmt(ms) {
    if (ms === null) return "sin límite";
    var s = Math.max(0, Math.round(ms / 1000));
    var m = Math.floor(s / 60);
    var r = s % 60;
    return (m < 10 ? "0" : "") + m + ":" + (r < 10 ? "0" : "") + r;
  }

  function tick() {
    if (!SM || SM.finished) { stopTimer(); return; }
    var el = document.getElementById("smTimer");
    var ms = remaining();
    if (el) {
      el.textContent = fmt(ms);
      el.className = "chip" + (ms !== null && ms < 5 * 60000 ? " chip-bad" : "");
    }
    if (ms !== null && ms <= 0) {
      stopTimer();
      UI.toast("Tiempo agotado. Se entrega el examen.", "bad");
      finish();
    }
  }

  /* ============================================================
     VISTAS
     ============================================================ */

  Views.simulacro = function () {
    if (!SM) return setup();
    if (SM.finished) return resultView();
    return examView();
  };

  function poolSize(scope, blocks) {
    return poolFor(scope, blocks).length;
  }

  function setup() {
    var total = poolSize("todas", []);
    var totalPlan = poolSize("plan", []);
    var html = [];

    html.push("<h1>Simulacro</h1>");
    html.push('<p class="lead">Un examen que cruza todo lo que puedes estudiar del plan, con preguntas de todos los módulos. ' +
      "No te dice si aciertas hasta que entregas: así mide lo que recuerdas de verdad, no lo que reconoces al ver la explicación.</p>");

    html.push('<div class="card mt"><h3>Configuración</h3>');
    html.push('<div class="grid grid-3">');
    html.push('<div class="field"><label>Número de preguntas</label><select id="smCount">' +
      [10, 20, 30, 50, 80, 120].filter(function (n) { return n <= total; }).map(function (n) {
        return '<option value="' + n + '"' + (n === 30 ? " selected" : "") + ">" + n + " preguntas</option>";
      }).join("") +
      '<option value="' + total + '">Todas (' + total + ")</option></select>" +
      '<div class="hint">Hay ' + total + " preguntas en total, " + totalPlan + " del plan oficial.</div></div>");

    html.push('<div class="field"><label>Tiempo límite</label><select id="smMinutes">' +
      '<option value="0">Sin límite</option>' +
      '<option value="15">15 minutos</option>' +
      '<option value="30">30 minutos</option>' +
      '<option value="45" selected>45 minutos</option>' +
      '<option value="60">60 minutos</option>' +
      '<option value="90">90 minutos</option>' +
      "</select>" +
      '<div class="hint">Como referencia: unos 90 segundos por pregunta.</div></div>');

    html.push('<div class="field"><label>Alcance</label><select id="smScope">' +
      '<option value="debil" selected>Solo mis puntos débiles (recomendado)</option>' +
      '<option value="plan">Solo el plan oficial (sin fundamentos)</option>' +
      '<option value="todas">Todo por igual</option>' +
      '<option value="elegir">Elegir bloques…</option>' +
      "</select></div>");
    html.push("</div>");

    html.push('<div id="smBlockWrap" class="field hide"><label>Bloques incluidos</label><div class="gap">');
    Plan.BLOCK_IDS.forEach(function (b) {
      html.push('<label class="q-opt" style="cursor:pointer;padding:8px 11px"><input type="checkbox" class="smBlock" value="' + E(b) + '" checked style="width:auto"> ' +
        '<span class="txt">' + E(Plan.blockLabel(b)) + " (" + poolSize("elegir", [b]) + ")</span></label>");
    });
    html.push("</div></div>");

    html.push('<div class="btn-row mt"><button class="btn btn-primary" data-action="sm-start">Empezar el simulacro</button>' +
      '<button class="btn btn-ghost" data-action="go" data-route="evaluaciones">Ver simulacros anteriores</button></div>');
    html.push("</div>");

    // Aviso honesto sobre qué mide
    html.push('<div class="callout mt"><div class="ct">Cómo interpretarlo</div>' +
      "<p>Un simulacro no sube el progreso de tus módulos: son preguntas sueltas, no el quiz completo. " +
      "Lo que sí hace es señalar qué módulos fallas <strong>en condiciones de examen</strong>, y esos entran en la Prioridad de repaso del Panel.</p></div>");

    if (Store.lastSimulacro()) {
      var last = Store.lastSimulacro();
      html.push('<div class="card"><div class="spread">' +
        '<div><h3 style="margin:0">Último simulacro: ' + last.pct + "%</h3>" +
        '<p class="small muted" style="margin:2px 0 0">' + last.score + " de " + last.total + " · " +
        UI.fmtDate(last.at, true) + (last.seconds ? " · " + Math.round(last.seconds / 60) + " min" : "") + "</p></div>" +
        '<button class="btn btn-sm" data-action="go" data-route="evaluaciones">Ver detalle</button>' +
      "</div></div>");
    }

    return html.join("");
  }

  function examView() {
    var q = SM.questions[SM.current];
    var n = SM.questions.length;
    var answered = SM.answers.filter(function (a) { return a !== null; }).length;
    var html = [];

    html.push('<div class="spread">');
    html.push("<div><h1 style='margin-bottom:3px'>Simulacro en curso</h1>" +
      '<p class="small muted" style="margin:0">' + answered + " de " + n + " respondidas · " +
      E(scopeLabel(SM.config)) + "</p></div>");
    html.push('<div class="gap"><span id="smTimer" class="chip">' + fmt(remaining()) + '</span>' +
      '<button class="btn btn-primary" data-action="sm-submit">Entregar</button></div>');
    html.push("</div>");

    html.push('<div class="mt-sm">' + UI.bar(Math.round(answered / n * 100)) + "</div>");

    // Navegador de preguntas
    html.push('<div class="card mt" style="padding:13px 15px"><div class="gap" style="gap:6px">');
    for (var i = 0; i < n; i++) {
      // La marca de revisión se superpone al estado actual: si no, al marcar
      // la pregunta que se está viendo no se vería ningún cambio.
      var cls = "btn btn-sm";
      if (SM.flagged[i]) cls += " sm-flagged";
      if (i === SM.current) cls += " btn-primary";
      else if (SM.answers[i] === null) cls += " btn-ghost";
      html.push('<button class="' + cls + '" data-action="sm-goto" data-index="' + i + '" title="Pregunta ' +
        (i + 1) + (SM.flagged[i] ? " — marcada para revisar" : "") + '">' + (i + 1) + "</button>");
    }
    html.push("</div></div>");

    html.push('<div class="card mt"><div class="spread">' +
      '<span class="chip">' + E(Plan.blockLabel(q.blockId)) + "</span>" +
      '<span class="small muted">Pregunta ' + (SM.current + 1) + " de " + n + "</span></div>");
    html.push('<h3 class="mt-sm">' + E(q.q) + "</h3>");

    q.options.forEach(function (opt, i) {
      var cls = "q-opt" + (SM.answers[SM.current] === i ? " sel" : "");
      html.push('<div class="' + cls + '" data-action="sm-pick" data-index="' + i + '">' +
        '<div class="key">' + "ABCDEFGH"[i] + "</div><div class=\"txt\">" + E(opt) + "</div></div>");
    });

    html.push('<div class="btn-row mt">' +
      '<button class="btn" data-action="sm-prev"' + (SM.current === 0 ? " disabled" : "") + ">← Anterior</button>" +
      '<button class="btn" data-action="sm-next"' + (SM.current + 1 >= n ? " disabled" : "") + ">Siguiente →</button>" +
      '<button class="btn btn-ghost" data-action="sm-flag">' + (SM.flagged[SM.current] ? "Quitar marca" : "Marcar para revisar") + "</button>" +
      (SM.answers[SM.current] !== null ? '<button class="btn btn-ghost" data-action="sm-clear">Borrar respuesta</button>' : "") +
    "</div></div>");

    html.push('<p class="small muted mt-sm">Las respuestas no se comprueban hasta entregar. Puedes moverte libremente entre preguntas.</p>');

    return html.join("");
  }

  function resultView() {
    var r = SM.result;
    var cls = r.pct >= 85 ? "ok" : (r.pct >= 70 ? "warn" : "bad");
    var verdict = r.pct >= 85 ? "Nivel sólido. Con este resultado la prueba de conocimientos está a tu alcance." :
                  (r.pct >= 70 ? "Aprobado. Repasa los módulos fallados antes de repetir." :
                   "Por debajo del umbral. Trabaja los módulos fallados con la lección completa y vuelve a intentarlo.");
    var html = [];

    html.push("<h1>Resultado del simulacro</h1>");
    html.push('<div class="card mt"><div class="card-h">' +
      '<div class="ring" style="--p:' + r.pct + ";--c:var(--" + cls + ')"><span>' + r.pct + "%</span></div>" +
      '<div class="grow"><h3>' + r.score + " de " + r.total + " correctas</h3>" +
      '<p class="small muted" style="margin:0">' + Math.round(r.seconds / 60) + " minutos · " +
      E(scopeLabel(r.config)) + " · registrado en Evaluaciones</p></div></div>" +
      '<div class="callout ' + (cls === "ok" ? "ok" : cls === "warn" ? "warn" : "") + '"><div class="ct">Lectura</div><p>' + E(verdict) + "</p></div></div>");

    // Desglose por bloque del plan
    html.push("<h2>Desglose por bloque</h2><div class=\"list\">");
    Plan.breakdown(r.review).forEach(function (b) {
      var chip = b.pct >= 70 ? "chip-ok" : (b.pct >= 50 ? "chip-warn" : "chip-bad");
      html.push('<div class="row">' +
        '<div class="grow"><div class="t">' + E(b.label) + (b.id === "fundamentos" ? ' <span class="small muted">· fuera del temario oficial</span>' : "") + "</div>" +
        '<div class="mt-sm">' + UI.bar(b.pct, b.pct >= 70 ? "var(--ok)" : (b.pct >= 50 ? "var(--warn)" : "var(--bad)")) + "</div></div>" +
        '<span class="chip ' + chip + '">' + b.score + "/" + b.total + "</span>" +
        '<b class="small">' + b.pct + "%</b></div>");
    });
    html.push("</div>");

    // Módulos fallados, agrupados
    var failed = r.review.filter(function (x) { return !x.correct; });
    if (failed.length) {
      var byModule = {};
      failed.forEach(function (x) {
        if (!byModule[x.moduleId]) byModule[x.moduleId] = { title: x.moduleTitle, n: 0 };
        byModule[x.moduleId].n++;
      });
      var mods = Object.keys(byModule).map(function (k) {
        return { id: k, title: byModule[k].title, ctx: Plan.contextLabel(k), n: byModule[k].n };
      }).sort(function (a, b) { return b.n - a.n; });

      html.push('<h2>Módulos a repasar <span class="chip">' + mods.length + "</span></h2>");
      html.push('<div class="callout warn"><div class="ct">Esto es lo que debes estudiar</div>' +
        "<p>Estos módulos han entrado en tu Prioridad de repaso del Panel, con más peso que el resto.</p></div>");
      html.push('<div class="list">');
      mods.forEach(function (m) {
        html.push('<div class="row"><div class="grow"><div class="t">' + E(m.title) + "</div>" +
          '<div class="d">' + E(m.ctx) + " · " + m.n + " fallada(s)</div></div>" +
          '<button class="btn btn-sm btn-primary" data-action="go" data-route="estudio/' + E(m.id) + '">Estudiar</button>' +
          '<button class="btn btn-sm" data-action="go" data-route="quiz/' + E(m.id) + '">Quiz del módulo</button></div>');
      });
      html.push("</div>");

      html.push("<h2>Revisión de las falladas</h2><div class=\"list\">");
      failed.forEach(function (x, i) {
        html.push('<div class="card" style="padding:14px 16px">' +
          '<div class="spread"><strong style="font-size:14px">' + (i + 1) + ". " + E(x.q) + "</strong>" +
          '<span class="chip">' + E(Plan.blockLabel(Plan.blockOf(x.moduleId))) + "</span></div>" +
          '<p class="small mt-sm" style="margin-bottom:0"><strong>Correcta:</strong> ' + E(x.options[x.answer]) + "</p>" +
          (x.yourAnswer === null
            ? '<p class="small muted" style="margin:4px 0 0"><em>Sin responder</em></p>'
            : '<p class="small muted" style="margin:4px 0 0"><strong>Elegiste:</strong> ' + E(x.options[x.yourAnswer]) + "</p>") +
          (x.explain ? '<p class="small muted" style="margin:6px 0 0">' + E(x.explain) + "</p>" : "") +
        "</div>");
      });
      html.push("</div>");
    } else {
      html.push('<div class="callout ok"><div class="ct">Sin fallos</div><p>Respondiste todo correctamente. Sube el número de preguntas o baja el tiempo límite para forzar más dificultad.</p></div>');
    }

    html.push('<div class="btn-row mt">' +
      '<button class="btn btn-primary" data-action="sm-new">Nuevo simulacro</button>' +
      (failed.length ? '<button class="btn" data-action="sm-retry-wrong">Repetir solo las falladas (' + failed.length + ")</button>" : "") +
      '<button class="btn btn-ghost" data-action="go" data-route="evaluaciones">Ver evaluaciones</button>' +
    "</div>");

    return html.join("");
  }

  /* ---------- Entrega y corrección ---------- */

  function finish() {
    if (!SM || SM.finished) return;
    stopTimer();

    var review = SM.questions.map(function (q, i) {
      var yours = SM.answers[i];
      return {
        moduleId: q.moduleId,
        blockId: q.blockId,
        moduleTitle: q.moduleTitle,
        q: q.q,
        options: q.options,
        answer: q.answer,
        yourAnswer: yours,
        correct: yours === q.answer,
        explain: q.explain
      };
    });

    var score = review.filter(function (x) { return x.correct; }).length;
    var total = review.length;
    var byBlock = {};
    Plan.breakdown(review).forEach(function (b) { byBlock[b.id] = { score: b.score, total: b.total }; });

    var seconds = Math.round((Date.now() - SM.startedAt) / 1000);
    var result = {
      score: score,
      total: total,
      pct: total ? Math.round(score / total * 100) : 0,
      seconds: seconds,
      byBlock: byBlock,
      review: review,
      config: SM.config
    };

    SM.result = result;
    SM.finished = true;

    Store.recordSimulacro({
      config: SM.config,
      score: score,
      total: total,
      pct: result.pct,
      seconds: seconds,
      byBlock: byBlock,
      review: review
    });

    UI.toast("Simulacro entregado: " + result.pct + "%", result.pct >= 70 ? "ok" : "bad");
  }

  /* ---------- Acciones expuestas al controlador ---------- */

  // Expuesto para poder verificar el reparto ponderado de forma determinista.
  Views.simulacroWeightedSample = weightedSample;

  Views.simulacroActions = {
    start: function (cfg) { return start(cfg); },
    pick: function (i) { if (SM && !SM.finished) SM.answers[SM.current] = i; },
    clear: function () { if (SM && !SM.finished) SM.answers[SM.current] = null; },
    flag: function () { if (SM && !SM.finished) SM.flagged[SM.current] = !SM.flagged[SM.current]; },
    prev: function () { if (SM && SM.current > 0) SM.current--; },
    next: function () { if (SM && SM.current + 1 < SM.questions.length) SM.current++; },
    goto: function (i) { if (SM && i >= 0 && i < SM.questions.length) SM.current = i; },
    submit: finish,
    fromWrong: function () { var prev = SM ? SM.result : null; return startFromWrong(prev); },
    reset: function () { stopTimer(); SM = null; },
    unanswered: function () {
      if (!SM) return 0;
      return SM.answers.filter(function (a) { return a === null; }).length;
    },
    total: function () { return SM ? SM.questions.length : 0; },
    session: function () { return SM; },
    poolSize: poolSize
  };
})();
