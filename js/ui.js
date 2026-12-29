/* ============================================================
   ui.js — Utilidades de interfaz y búsqueda en el currículo
   ============================================================ */
(function () {
  "use strict";

  var UI = {};

  UI.esc = function (s) {
    return String(s === null || s === undefined ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  };

  UI.fmtDate = function (iso, withTime) {
    if (!iso) return "—";
    var d = new Date(iso);
    if (isNaN(d)) return "—";
    var opt = { day: "2-digit", month: "short", year: "numeric" };
    if (withTime) { opt.hour = "2-digit"; opt.minute = "2-digit"; }
    try { return d.toLocaleDateString("es-ES", opt); } catch (e) { return d.toISOString().slice(0, 10); }
  };

  UI.relTime = function (iso) {
    if (!iso) return "nunca";
    var diff = Date.now() - new Date(iso).getTime();
    var m = Math.round(diff / 60000);
    if (m < 1) return "ahora mismo";
    if (m < 60) return "hace " + m + " min";
    var h = Math.round(m / 60);
    if (h < 24) return "hace " + h + " h";
    var d = Math.round(h / 24);
    if (d < 30) return "hace " + d + " d";
    return UI.fmtDate(iso);
  };

  UI.toLocalInput = function (iso) {
    if (!iso) return "";
    var d = new Date(iso);
    if (isNaN(d)) return "";
    var p = function (n) { return String(n).padStart(2, "0"); };
    return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate()) + "T" + p(d.getHours()) + ":" + p(d.getMinutes());
  };

  UI.nowLocalInput = function (offsetHours) {
    var d = new Date(Date.now() + (offsetHours || 0) * 3600000);
    return UI.toLocalInput(d.toISOString());
  };

  /* ---------- Componentes ---------- */

  UI.ring = function (pct, color, small) {
    var c = color || "var(--accent)";
    return '<div class="ring' + (small ? " ring-sm" : "") + '" style="--p:' + (pct || 0) + ';--c:' + c + '"><span>' + (pct || 0) + "%</span></div>";
  };

  UI.bar = function (pct, color) {
    return '<div class="bar"><i style="width:' + (pct || 0) + '%;background:' + (color || "linear-gradient(90deg,var(--accent),var(--accent-2))") + '"></i></div>';
  };

  UI.statusChip = function (prog) {
    if (prog.pct === 100) return '<span class="chip chip-ok">Dominado</span>';
    if (prog.passed) return '<span class="chip chip-warn">Aprobado ' + prog.best + "%</span>";
    if (prog.read) return '<span class="chip chip-accent">Leído</span>';
    return '<span class="chip">Sin empezar</span>';
  };

  UI.toast = function (msg, kind) {
    var root = document.getElementById("toastRoot");
    if (!root) return;
    var el = document.createElement("div");
    el.className = "toast" + (kind ? " " + kind : "");
    el.textContent = msg;
    root.appendChild(el);
    setTimeout(function () {
      el.style.transition = "opacity .3s, transform .3s";
      el.style.opacity = "0";
      el.style.transform = "translateY(6px)";
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 320);
    }, 4200);
  };

  UI.modal = function (opts) {
    UI.closeModal();
    var back = document.createElement("div");
    back.className = "modal-back";
    back.innerHTML =
      '<div class="modal' + (opts.wide ? " wide" : "") + '" role="dialog" aria-modal="true">' +
        '<div class="modal-h">' +
          '<div class="grow"><h3>' + UI.esc(opts.title || "") + "</h3>" +
          (opts.subtitle ? '<p class="small muted" style="margin:0">' + UI.esc(opts.subtitle) + "</p>" : "") +
          "</div>" +
          '<button class="btn btn-ghost btn-icon" data-action="modal-close" aria-label="Cerrar">✕</button>' +
        "</div>" +
        '<div class="modal-b">' + (opts.body || "") + "</div>" +
        (opts.footer ? '<div class="modal-f">' + opts.footer + "</div>" : "") +
      "</div>";

    back.addEventListener("mousedown", function (e) { if (e.target === back) UI.closeModal(); });
    document.getElementById("modalRoot").appendChild(back);
    if (typeof opts.onMount === "function") opts.onMount(back);
    return back;
  };

  UI.closeModal = function () {
    var root = document.getElementById("modalRoot");
    if (root) root.innerHTML = "";
  };

  /* ---------- Búsqueda en el currículo ---------- */

  function C() { return window.CURRICULUM || { disciplines: [] }; }

  UI.curriculum = C;

  UI.disciplines = function () { return C().disciplines || []; };

  UI.findDiscipline = function (id) {
    var list = UI.disciplines();
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  };

  // Las lecciones escritas para unidades del plan (data/unidades/) no
  // pertenecen a ninguna disciplina antigua: comparten este grupo.
  var PLAN_DISC = { id: "plan", name: "Plan oficial", short: "Plan oficial", icon: "▤", color: "#7c5cff" };
  UI.planDiscipline = PLAN_DISC;

  UI.unitLessons = function () {
    var out = [];
    (window.UNIT_LESSONS || []).forEach(function (group) {
      (group.lessons || []).forEach(function (l) { out.push({ programSlug: group.programSlug, lesson: l }); });
    });
    return out;
  };

  UI.allModules = function () {
    var out = [];
    UI.disciplines().forEach(function (d) {
      (d.modules || []).forEach(function (m) { out.push({ disc: d, mod: m }); });
    });
    UI.unitLessons().forEach(function (x) { out.push({ disc: PLAN_DISC, mod: x.lesson }); });
    return out;
  };

  // Módulos obligatorios: los que cuentan para el plan del examen.
  UI.requiredModules = function () {
    return UI.allModules().filter(function (x) { return !x.mod.optional; });
  };

  // Módulos opcionales: ampliación del producto, fuera del plan y del simulacro.
  UI.optionalModules = function () {
    return UI.allModules().filter(function (x) { return !!x.mod.optional; });
  };

  UI.findModule = function (id) {
    var all = UI.allModules();
    for (var i = 0; i < all.length; i++) {
      if (all[i].mod.id === id) return all[i];
    }
    return null;
  };

  UI.findTopicContext = function (topicId) {
    // Los módulos actúan como tema de estudio: el id del módulo es el id del tema.
    var hit = UI.findModule(topicId);
    if (hit) return hit;
    var all = UI.allModules();
    for (var i = 0; i < all.length; i++) {
      var topics = all[i].mod.topics || [];
      for (var j = 0; j < topics.length; j++) {
        if (topics[j].id === topicId) return { disc: all[i].disc, mod: all[i].mod, topic: topics[j] };
      }
    }
    return null;
  };

  UI.totalHours = function () {
    var h = 0;
    UI.allModules().forEach(function (x) { h += Number(x.mod.hours) || 0; });
    return h;
  };

  UI.resourceIcon = function (type) {
    var map = { libro: "▤", video: "▶", curso: "◈", paper: "▦", practica: "⚙", otro: "◆" };
    return map[String(type || "").toLowerCase()] || "◆";
  };

  window.UI = UI;
})();
