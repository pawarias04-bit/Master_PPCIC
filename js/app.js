/* ============================================================
   app.js — Enrutado, acciones de interfaz y avisos
   ============================================================ */
(function () {
  "use strict";

  var App = {};
  var notified = {};

  var TITLES = {
    panel: "Panel",
    ruta: "Ruta de estudio",
    horario: "Horario diario",
    plan: "Plan de estudios",
    documentos: "Documentos de admisión",
    programa: "Programa",
    fundamentos: "Fundamentos previos",
    estudio: "Estudio",
    quiz: "Quiz",
    simulacro: "Simulacro",
    evaluaciones: "Evaluaciones",
    recordatorios: "Recordatorios",
    recomendaciones: "Recomendaciones",
    tutor: "Tutor IA",
    ajustes: "Ajustes"
  };

  /* ---------- Enrutado ---------- */

  function parseHash() {
    var h = (location.hash || "").replace(/^#\/?/, "");
    if (!h) return { name: "panel", arg: "" };
    var parts = h.split("/");
    return { name: parts[0] || "panel", arg: parts.slice(1).join("/") };
  }

  function navigate(route) {
    var target = "#/" + route;
    if (location.hash === target) render();
    else location.hash = target;
  }
  App.navigate = navigate;

  function render() {
    var r = parseHash();
    var view = document.getElementById("view");
    var out;

    switch (r.name) {
      case "ruta": out = Views.ruta(); break;
      case "horario": out = Views.horario(); break;
      case "plan": out = Views.plan(); break;
      case "documentos": out = Views.documentos ? Views.documentos() : ""; break;
      case "programa": out = Views.programa(r.arg); break;
      case "fundamentos": out = Views.fundamentos(); break;
      case "estudio": out = Views.estudio(r.arg); break;
      case "quiz": out = Views.quiz(r.arg); break;
      case "simulacro": out = Views.simulacro(); break;
      case "evaluaciones": out = Views.evaluaciones(); break;
      case "recordatorios": out = Views.recordatorios(); break;
      case "recomendaciones": out = Views.recomendaciones(); break;
      case "tutor": out = Views.tutor(); break;
      case "ajustes": out = Views.ajustes(); break;
      default: out = Views.panel();
    }

    view.innerHTML = out;
    document.getElementById("topbarTitle").textContent = TITLES[r.name] || "Panel";

    // Nav activo
    var items = document.querySelectorAll(".nav-item");
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      var route = it.getAttribute("data-route");
      var on = (route === r.name) ||
        (route === "plan" && ["programa", "fundamentos", "estudio"].indexOf(r.name) !== -1);
      it.classList.toggle("active", on);
    }

    updateGlobalBar();
    updateCountdown();

    // El reloj del simulacro solo corre mientras se ve su vista.
    if (r.name === "simulacro") Views.simulacroEnsureTimer();
    else Views.simulacroStopTimer();

    if (r.name === "tutor") Views.scrollChat();
    document.getElementById("sidebar").classList.remove("open");
  }

  App.rerender = render;

  function updateGlobalBar() {
    var pr = Plan.progress();
    var bar = document.getElementById("globalBar");
    var pct = document.getElementById("globalPct");
    if (bar) bar.style.width = pr.pct + "%";
    if (pct) pct.textContent = pr.pct + "%";
  }

  function updateCountdown() {
    var box = document.getElementById("sideCountdown");
    if (!box) return;
    var d = Store.daysToExam();
    var pr = Plan.progress();
    if (d === null) {
      box.innerHTML = "<b>Sin fecha de prueba</b><br>Fíjala en Ajustes para ver la cuenta atrás.";
    } else if (d < 0) {
      box.innerHTML = "<b>La fecha ya pasó</b><br>Actualízala en Ajustes.";
    } else {
      box.innerHTML = "<b>" + d + " días</b> para la prueba<br>" + pr.done + "/" + pr.withContent + " unidades del plan dominadas";
    }
  }

  /* ---------- Tema ---------- */

  // El tema puede ser "light", "dark" o "system". En "system" se resuelve
  // con la preferencia del sistema operativo y se actualiza si cambia.
  function resolvedTheme() {
    var t = Store.state.theme || "dark";
    if (t !== "system") return t;
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) return "dark";
    return "light";
  }

  function applyTheme() {
    var resolved = resolvedTheme();
    document.documentElement.setAttribute("data-theme", resolved);

    var btn = document.getElementById("themeToggle");
    if (btn) {
      // Muestra el modo al que pasarías al pulsar.
      btn.textContent = resolved === "dark" ? "☀" : "☾";
      btn.setAttribute("aria-label", resolved === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro");
      btn.title = resolved === "dark" ? "Modo claro" : "Modo oscuro";
    }
  }

  function watchSystemTheme() {
    if (!window.matchMedia) return;
    var mq = window.matchMedia("(prefers-color-scheme: dark)");
    var onChange = function () {
      if ((Store.state.theme || "dark") === "system") applyTheme();
    };
    if (mq.addEventListener) mq.addEventListener("change", onChange);
    else if (mq.addListener) mq.addListener(onChange);
  }

  /* ---------- Confirmación ---------- */

  function confirmModal(title, msg, onYes) {
    UI.modal({
      title: title,
      body: "<p>" + UI.esc(msg) + "</p>",
      footer: '<button class="btn" data-action="modal-close">Cancelar</button>' +
              '<button class="btn btn-danger" data-action="modal-yes">Confirmar</button>',
      onMount: function (root) {
        var b = root.querySelector('[data-action="modal-yes"]');
        b.addEventListener("click", function () {
          UI.closeModal();
          onYes();
        });
      }
    });
  }

  /* ---------- Recordatorios y avisos ---------- */

  function nextOccurrence(iso, repeat) {
    var d = new Date(iso);
    if (repeat === "diario") d.setDate(d.getDate() + 1);
    else if (repeat === "semanal") d.setDate(d.getDate() + 7);
    else return null;
    return d.toISOString();
  }

  function checkReminders() {
    var due = Store.dueReminders();
    if (!due.length) return;
    due.forEach(function (r) {
      if (notified[r.id]) return;
      notified[r.id] = true;
      r.notifiedAt = new Date().toISOString();
      var body = (r.note ? r.note + " · " : "") + UI.fmtDate(r.due, true);
      if ("Notification" in window && Notification.permission === "granted") {
        try { new Notification("Estudio: " + r.title, { body: body }); } catch (e) { /* ignorar */ }
      }
      UI.toast("Recordatorio: " + r.title, "ok");
    });
    Store.save();
    if (parseHash().name === "recordatorios" || parseHash().name === "panel") render();
  }

  /* ---------- Exportar / importar ---------- */

  function exportData() {
    var data = JSON.stringify(Store.state, null, 2);
    var blob = new Blob([data], { type: "application/json" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "maestria-progreso-" + new Date().toISOString().slice(0, 10) + ".json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
    UI.toast("Copia exportada.", "ok");
  }

  function importData(file) {
    var reader = new FileReader();
    reader.onload = function () {
      var parsed = null;
      try { parsed = JSON.parse(String(reader.result)); } catch (e) { parsed = null; }
      if (!parsed || typeof parsed !== "object") { UI.toast("El archivo no es un JSON válido.", "bad"); return; }
      Store.state = Object.assign({}, Store.state, parsed);
      Store.save();
      applyTheme();
      render();
      UI.toast("Progreso importado.", "ok");
    };
    reader.readAsText(file);
  }

  /* ---------- Acciones ---------- */

  function handleAction(action, el) {
    switch (action) {

      case "go":
        navigate(el.getAttribute("data-route"));
        break;

      case "toggle-theme":
        // Alterna entre claro y oscuro según lo que se está viendo ahora.
        // «Automático» se elige en Ajustes.
        Store.state.theme = (resolvedTheme() === "dark") ? "light" : "dark";
        Store.save();
        applyTheme();
        render();
        break;

      case "set-theme":
        var t = el.getAttribute("data-theme");
        if (["light", "dark", "system"].indexOf(t) === -1) break;
        Store.state.theme = t;
        Store.save();
        applyTheme();
        render();
        UI.toast(t === "system" ? "Tema automático." : (t === "light" ? "Modo claro." : "Modo oscuro."));
        break;

      case "toggle-sidebar":
        document.getElementById("sidebar").classList.toggle("open");
        break;

      case "modal-close":
        UI.closeModal();
        break;

      case "modal-yes":
        UI.closeModal();
        break;

      /* --- Documentos de admisión --- */

      case "doc-toggle":
        if (Views.documentosActions) {
          var docId = el.getAttribute("data-doc");
          var docStep = el.getAttribute("data-step");
          Views.documentosActions.toggle(docId, docStep);
          var docPr = Views.documentosActions.progress();
          render();
          if (docPr.pct === 100) UI.toast("¡Documentos completos! 🎉", "ok");
          else if (docPr.pct > 0 && docPr.pct % 25 === 0) UI.toast("Avance: " + docPr.pct + "% del expediente.", "ok");
        }
        break;

      /* --- Estudio --- */

      case "status":
        Store.setTopic(el.getAttribute("data-module"), { status: el.getAttribute("data-value") });
        render();
        break;

      case "confidence":
        var v = Number(el.getAttribute("data-value"));
        var mid = el.getAttribute("data-module");
        var cur = Store.topic(mid).confidence;
        Store.setTopic(mid, { confidence: cur === v ? 0 : v });
        render();
        break;

      case "ask-tutor":
        Views.tutorState.ctxModule = el.getAttribute("data-module") || "";
        navigate("tutor");
        setTimeout(function () {
          var ta = document.getElementById("tutorInput");
          if (ta) ta.focus();
        }, 60);
        break;

      /* --- Quiz --- */

      case "quiz-pick":
        Views.quizActions.pick(Number(el.getAttribute("data-index")));
        render();
        break;

      case "quiz-check":
        Views.quizActions.check();
        render();
        break;

      case "quiz-next":
        Views.quizActions.next();
        render();
        break;

      case "quiz-restart":
        Views.quizActions.restart();
        render();
        break;

      case "quiz-retry-wrong":
        Views.quizActions.retryWrong();
        render();
        break;

      /* --- Simulacro --- */

      case "sm-start":
        var scope = (document.getElementById("smScope") || {}).value || "debil";
        var blocks = [];
        if (scope === "elegir") {
          var boxes = document.querySelectorAll(".smBlock");
          for (var bi = 0; bi < boxes.length; bi++) {
            if (boxes[bi].checked) blocks.push(boxes[bi].value);
          }
          if (!blocks.length) { UI.toast("Elige al menos un bloque.", "bad"); break; }
        }
        // Si el alcance es 'elegir' pero están todos marcados, equivale a 'todas'.
        if (scope === "elegir" && blocks.length === Plan.BLOCK_IDS.length) scope = "todas";

        Views.simulacroActions.start({
          count: Number((document.getElementById("smCount") || {}).value) || 30,
          minutes: Number((document.getElementById("smMinutes") || {}).value) || 0,
          scope: scope,
          blocks: blocks
        });
        render();
        break;

      case "sm-start-model":
        var model = Views.simulacroActions.findModel(el.getAttribute("data-model"));
        if (!model) { UI.toast("Ese examen modelo no existe.", "bad"); break; }
        Views.simulacroActions.startModel(model);
        render();
        break;

      case "sm-pick":
        Views.simulacroActions.pick(Number(el.getAttribute("data-index")));
        render();
        break;

      case "sm-clear":
        Views.simulacroActions.clear();
        render();
        break;

      case "sm-flag":
        Views.simulacroActions.flag();
        render();
        break;

      case "sm-prev":
        Views.simulacroActions.prev();
        render();
        break;

      case "sm-next":
        Views.simulacroActions.next();
        render();
        break;

      case "sm-goto":
        Views.simulacroActions.goto(Number(el.getAttribute("data-index")));
        render();
        break;

      case "sm-submit":
        var left = Views.simulacroActions.unanswered();
        if (left > 0) {
          confirmModal("Entregar el simulacro",
            "Te quedan " + left + " de " + Views.simulacroActions.total() +
            " preguntas sin responder. Las no respondidas cuentan como falladas. ¿Entregar igualmente?",
            function () { Views.simulacroActions.submit(); render(); });
        } else {
          Views.simulacroActions.submit();
          render();
        }
        break;

      case "sm-new":
        Views.simulacroActions.reset();
        render();
        break;

      case "sm-retry-wrong":
        if (Views.simulacroActions.fromWrong()) render();
        break;

      case "simulacro-del":
        Store.removeSimulacro(el.getAttribute("data-id"));
        render();
        UI.toast("Simulacro borrado.");
        break;

      /* --- Evaluaciones --- */

      case "attempt-del":
        var atts = Store.state.attempts[el.getAttribute("data-module")] || [];
        var at = el.getAttribute("data-at");
        Store.state.attempts[el.getAttribute("data-module")] = atts.filter(function (a) { return a.at !== at; });
        Store.save();
        render();
        UI.toast("Intento borrado.");
        break;

      /* --- Recordatorios --- */

      case "rem-add":
        var title = (document.getElementById("remTitle") || {}).value || "";
        var due = (document.getElementById("remDue") || {}).value || "";
        if (!title.trim() || !due) { UI.toast("Pon un título y una fecha.", "bad"); break; }
        Store.addReminder({
          title: title.trim(),
          due: new Date(due).toISOString(),
          repeat: (document.getElementById("remRepeat") || {}).value || "none",
          moduleId: (document.getElementById("remModule") || {}).value || "",
          note: (document.getElementById("remNote") || {}).value || ""
        });
        delete notified[Store.state.reminders[Store.state.reminders.length - 1].id];
        render();
        UI.toast("Recordatorio añadido.", "ok");
        break;

      case "reminder-done":
        var rid = el.getAttribute("data-id");
        var rem = null;
        Store.state.reminders.forEach(function (r) { if (r.id === rid) rem = r; });
        if (rem) {
          var nxt = nextOccurrence(rem.due, rem.repeat);
          if (nxt) {
            Store.addReminder({ title: rem.title, due: nxt, repeat: rem.repeat, moduleId: rem.moduleId, note: rem.note });
          }
          Store.updateReminder(rid, { done: true, doneAt: new Date().toISOString() });
        }
        render();
        break;

      case "reminder-reopen":
        Store.updateReminder(el.getAttribute("data-id"), { done: false });
        render();
        break;

      case "reminder-del":
        Store.removeReminder(el.getAttribute("data-id"));
        render();
        UI.toast("Recordatorio eliminado.");
        break;

      case "notif-permission":
        if ("Notification" in window) {
          Notification.requestPermission().then(function () { render(); });
        } else {
          UI.toast("Este navegador no soporta avisos del sistema.", "bad");
        }
        break;

      /* --- Tutor --- */

      case "tutor-send":
        var ta = document.getElementById("tutorInput");
        var text = ta ? ta.value : "";
        if (!text.trim()) { UI.toast("Escribe una pregunta.", "bad"); break; }
        ta.value = "";
        Views.tutorSend(text.trim());
        break;

      case "tutor-clear":
        Views.tutorState.messages = [];
        render();
        break;

      case "tutor-save":
        var msgs = Views.tutorState.messages;
        var lastUser = null, lastAI = null;
        for (var i = msgs.length - 1; i >= 0; i--) {
          if (!lastAI && msgs[i].role === "assistant") lastAI = msgs[i].content;
          else if (lastAI && msgs[i].role === "user") { lastUser = msgs[i].content; break; }
        }
        if (!lastAI) { UI.toast("Todavía no hay respuesta que guardar.", "bad"); break; }
        Store.addDoubt({
          q: lastUser || "(sin pregunta)",
          a: lastAI,
          disciplineId: "",
          moduleId: Views.tutorState.ctxModule || ""
        });
        UI.toast("Duda guardada.", "ok");
        break;

      /* --- Ajustes --- */

      case "quick-plan":
        var qd = (document.getElementById("quickExam") || {}).value || "";
        var qh = Number((document.getElementById("quickHours") || {}).value) || 3;
        if (!qd) { UI.toast("Elige la fecha de tu prueba.", "bad"); break; }
        Store.state.settings.examDate = qd;
        Store.state.settings.hoursPerWeek = Math.round(qh * 7);
        Store.save();
        render();
        UI.toast("Plan calculado: " + qh + " h al día (" + Math.round(qh * 7) + " h por semana).", "ok");
        break;

      case "save-plan":
        Store.state.settings.studentName = (document.getElementById("setName") || {}).value || "";
        Store.state.settings.examDate = (document.getElementById("setExam") || {}).value || "";
        Store.state.settings.hoursPerWeek = Number((document.getElementById("setHours") || {}).value) || 10;
        Store.save();
        updateCountdown();
        render();
        UI.toast("Plan guardado.", "ok");
        break;

      case "save-ai":
        var aic = Store.state.settings.ai;
        aic.provider = (document.getElementById("aiProvider") || {}).value || "anthropic";
        aic.model = (document.getElementById("aiModel") || {}).value || "";
        aic.baseUrl = ((document.getElementById("aiBase") || {}).value || "").trim();
        aic.apiKey = (document.getElementById("aiKey") || {}).value || "";
        aic.maxTokens = Number((document.getElementById("aiTokens") || {}).value) || 1600;
        aic.temperature = Number((document.getElementById("aiTemp") || {}).value);
        if (isNaN(aic.temperature)) aic.temperature = 0.3;
        Store.save();
        UI.toast("Configuración de IA guardada.", "ok");
        break;

      case "test-ai":
        var out = document.getElementById("aiTestOut");
        // Guarda lo escrito antes de probar, para no probar valores viejos.
        handleAction("save-ai", el);
        if (out) out.innerHTML = '<span class="small muted">Probando conexión…</span>';
        AI.test().then(function (txt) {
          if (out) out.innerHTML = '<span class="chip chip-ok">Conexión correcta</span> <span class="small muted">' + UI.esc(txt.slice(0, 160)) + "</span>";
        }).catch(function (err) {
          if (out) out.innerHTML = '<div class="callout warn" style="margin-top:8px"><div class="ct">Fallo de conexión</div><p>' + UI.esc(err.message) + "</p></div>";
        });
        break;

      case "export":
        exportData();
        break;

      case "import":
        var f = document.getElementById("importFile");
        if (f) f.click();
        break;

      case "wipe":
        confirmModal("Borrar todo el progreso",
          "Se borran módulos marcados, quizzes, evaluaciones, recordatorios, notas y dudas. No se puede deshacer. ¿Exportaste antes una copia?",
          function () {
            Store.reset();
            applyTheme();
            render();
            UI.toast("Todo borrado.", "ok");
          });
        break;

      default:
        break;
    }
  }

  /* ---------- Eventos ---------- */

  document.addEventListener("click", function (e) {
    if (!e.target.closest) return;
    // No interferir con enlaces reales.
    if (e.target.tagName === "A" && e.target.getAttribute("href")) return;

    // 1) Elementos con acción declarada (incluye data-action="go" + data-route).
    var act = e.target.closest("[data-action]");
    if (act) { handleAction(act.getAttribute("data-action"), act); return; }

    // 2) Cualquier elemento con solo data-route, como el menú lateral.
    var nav = e.target.closest("[data-route]");
    if (nav) {
      e.preventDefault();
      navigate(nav.getAttribute("data-route"));
    }
  });

  document.addEventListener("change", function (e) {
    var t = e.target;
    if (t.matches && t.matches("[data-notes]")) {
      Store.setTopic(t.getAttribute("data-notes"), { notes: t.value });
      UI.toast("Nota guardada.");
    }
    if (t.id === "smScope") {
      var wrap = document.getElementById("smBlockWrap");
      if (wrap) wrap.classList.toggle("hide", t.value !== "elegir");
    }
    if (t.matches && t.matches("[data-tutor-ctx]")) {
      Views.tutorState.ctxModule = t.value;
      UI.toast(!t.value ? "Contexto libre." : (t.value.indexOf("u:") === 0 ? "Contexto anclado a la unidad." : "Contexto anclado al módulo."));
    }
    if (t.matches && t.matches("[data-doc-link]") && Views.documentosActions) {
      Views.documentosActions.setLink(t.getAttribute("data-doc-link"), t.value);
      render();
      UI.toast(t.value.trim() ? "Enlace guardado." : "Enlace eliminado.");
    }
    if (t.matches && t.matches("[data-doc-note]") && Views.documentosActions) {
      Views.documentosActions.setNote(t.getAttribute("data-doc-note"), t.value);
      UI.toast("Nota guardada.");
    }
    if (t.id === "importFile" && t.files && t.files[0]) importData(t.files[0]);
  });

  document.addEventListener("keydown", function (e) {
    if (e.target && e.target.id === "tutorInput") {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        var btn = document.querySelector('[data-action="tutor-send"]');
        if (btn) btn.click();
      }
    }
    if (e.key === "Escape") UI.closeModal();
  });

  window.addEventListener("hashchange", function () {
    render();
    var v = document.getElementById("view");
    if (v) v.scrollIntoView ? window.scrollTo(0, 0) : null;
  });

  /* ---------- Arranque ---------- */

  function boot() {
    Store.load();

    // Permite forzar el tema desde la URL: index.html?theme=light
    var mt = /[?&]theme=(light|dark)\b/.exec(location.search);
    if (mt && Store.state.theme !== mt[1]) {
      Store.state.theme = mt[1];
      Store.save();
    }

    applyTheme();
    watchSystemTheme();

    if (!window.CURRICULUM || !(window.CURRICULUM.disciplines || []).length) {
      document.getElementById("view").innerHTML =
        '<div class="empty"><div class="e">⚠</div><h3>No se cargó el contenido</h3>' +
        "<p>Los archivos de <code>data/disciplinas/</code> no están disponibles. Comprueba que la carpeta completa se copió sin perder archivos.</p></div>";
      return;
    }

    if (!location.hash) location.hash = "#/panel";
    render();

    setInterval(checkReminders, 30000);
    setTimeout(checkReminders, 3000);

    window.addEventListener("beforeunload", function () { Store.save(); });
  }

  App.boot = boot;
  window.App = App;

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
