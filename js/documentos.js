/* ============================================================
   documentos.js — Checklist de documentos legales y trámites
   del proceso de admisión, con barra de progreso motivadora,
   enlace y nota por documento. El estado vive en Store.state.documentos.
   ============================================================ */
(function () {
  "use strict";

  var Views = window.Views;
  var E = function (s) { return UI.esc(s); };

  // Catálogo editable: para añadir un documento nuevo basta con una entrada
  // más aquí (id único, título, fase, y uno o varios pasos/plecas).
  var DOCS = [
    {
      id: "equivalencia-notas", phase: "Documentos base",
      title: "Equivalencia de notas",
      steps: [{ id: "obtenida", label: "Obtenida" }]
    },
    {
      id: "acta-nacimiento", phase: "Documentos base",
      title: "Acta de nacimiento",
      steps: [
        { id: "obtenida", label: "La tengo" },
        { id: "legalizada", label: "Legalizada" }
      ]
    },
    {
      id: "pasaporte", phase: "Documentos base",
      title: "Pasaporte en regla",
      steps: [{ id: "en-regla", label: "En regla" }]
    },
    {
      id: "notas-plan-tematico", phase: "Documentos base",
      title: "Notas y plan temático obtenidos",
      steps: [{ id: "obtenidos", label: "Obtenidos" }]
    },
    {
      id: "notas-plan-legalizados", phase: "Documentos base",
      title: "Notas y plan temáticos legalizados",
      steps: [{ id: "legalizados", label: "Legalizados" }]
    },
    {
      id: "notas-equivalencia-mx", phase: "Documentos base",
      title: "Notas obtenidas con su equivalencia MX",
      steps: [{ id: "equivalencia", label: "Equivalencia MX" }]
    },
    {
      id: "registro-completado", phase: "Proceso de admisión",
      title: "Registro completado",
      steps: [{ id: "completado", label: "Completado" }]
    },
    {
      id: "prueba-admision", phase: "Proceso de admisión",
      title: "Prueba de admisión completada",
      steps: [{ id: "completada", label: "Completada" }]
    },
    {
      id: "entrevista", phase: "Proceso de admisión",
      title: "Entrevista",
      steps: [{ id: "realizada", label: "Realizada" }]
    },
    {
      id: "resultados", phase: "Proceso de admisión",
      title: "Resultados",
      steps: [{ id: "recibidos", label: "Recibidos" }]
    },
    {
      id: "cartas-beca", phase: "Beca, visa y viaje",
      title: "Cartas para la beca",
      steps: [{ id: "listas", label: "Listas" }]
    },
    {
      id: "carta-visa", phase: "Beca, visa y viaje",
      title: "Carta de la visa",
      steps: [{ id: "lista", label: "Lista" }]
    },
    {
      id: "pedir-cita-embajada", phase: "Beca, visa y viaje",
      title: "Pedir cita en la embajada",
      steps: [{ id: "solicitada", label: "Solicitada" }]
    },
    {
      id: "cita", phase: "Beca, visa y viaje",
      title: "Cita",
      steps: [{ id: "agendada", label: "Agendada" }]
    },
    {
      id: "visa", phase: "Beca, visa y viaje",
      title: "Visa",
      steps: [{ id: "obtenida", label: "Obtenida" }]
    },
    {
      id: "pasajes", phase: "Beca, visa y viaje",
      title: "Pasajes",
      steps: [{ id: "comprados", label: "Comprados" }]
    },
    {
      id: "vuelo", phase: "Beca, visa y viaje",
      title: "Vuelo",
      steps: [{ id: "reservado", label: "Reservado" }]
    }
  ];

  function allState() {
    if (!Store.state.documentos || typeof Store.state.documentos !== "object" || Array.isArray(Store.state.documentos)) {
      Store.state.documentos = {};
    }
    return Store.state.documentos;
  }

  function itemState(id) {
    var all = allState();
    var x = all[id];
    if (!x || typeof x !== "object" || Array.isArray(x)) {
      x = { checks: {}, link: "", note: "" };
      all[id] = x;
    }
    if (!x.checks || typeof x.checks !== "object" || Array.isArray(x.checks)) x.checks = {};
    if (typeof x.link !== "string") x.link = "";
    if (typeof x.note !== "string") x.note = "";
    return x;
  }

  function findDoc(id) {
    for (var i = 0; i < DOCS.length; i++) if (DOCS[i].id === id) return DOCS[i];
    return null;
  }

  // Solo se convierten en enlace los http(s) o dominios reconocibles.
  function safeUrl(raw) {
    var s = String(raw || "").trim();
    if (!s) return null;
    if (/^https?:\/\//i.test(s)) return s;
    if (/^[\w.-]+\.[a-z]{2,}(?:[/?#].*)?$/i.test(s)) return "https://" + s;
    return null;
  }

  function progress() {
    var total = 0, done = 0, itemsDone = 0;
    DOCS.forEach(function (d) {
      var st = itemState(d.id);
      var all = true;
      d.steps.forEach(function (s) {
        total++;
        if (st.checks[s.id]) done++;
        else all = false;
      });
      if (all) itemsDone++;
    });
    return {
      done: done, total: total,
      pct: total ? Math.round(done / total * 100) : 0,
      itemsDone: itemsDone, itemsTotal: DOCS.length
    };
  }

  function nextPending() {
    for (var i = 0; i < DOCS.length; i++) {
      var d = DOCS[i], st = itemState(d.id);
      for (var j = 0; j < d.steps.length; j++) {
        if (!st.checks[d.steps[j].id]) {
          return { doc: d, step: d.steps[j] };
        }
      }
    }
    return null;
  }

  function motivation(pct) {
    if (pct >= 100) return {
      title: "¡Expediente completo!",
      msg: "Ya tienes todos los documentos y trámites en verde. Ahora solo queda confirmar fechas y disfrutar el camino."
    };
    if (pct >= 75) return {
      title: "Casi lo tienes",
      msg: "Tres cuartas partes del camino están hechas. Lo que queda es pura logística: cierra los últimos pendientes."
    };
    if (pct >= 50) return {
      title: "Más de la mitad",
      msg: "La mitad del papeleo ya está lista. Sigue así y verás cómo la lista se vacía."
    };
    if (pct >= 25) return {
      title: "Vas tomando ritmo",
      msg: "El avance se nota. Un documento a la vez y el expediente queda listo."
    };
    if (pct > 0) return {
      title: "Buen arranque",
      msg: "Ya diste el primer paso. Marca el siguiente y suma otro más."
    };
    return {
      title: "Empieza por lo que tengas a mano",
      msg: "No necesitas tenerlo todo hoy. Marca el primer documento que ya tengas y celebra el avance."
    };
  }

  Views.documentos = function () {
    var pr = progress();
    var mot = motivation(pr.pct);
    var next = nextPending();
    var html = [];

    html.push("<h1>Documentos de admisión</h1>");
    html.push('<p class="lead">Aquí llevas el control de tus documentos legales y trámites de admisión. ' +
      "Marca cada avance, guarda el enlace a tu carpeta y anota lo que falta. El progreso se guarda en este navegador.</p>");

    // Tarjeta de progreso motivadora
    html.push('<div class="card mt doc-progress">' +
      '<div class="spread"><div class="grow">' +
        '<div class="small muted">Tu avance</div>' +
        '<h2 style="margin:4px 0 0">' + pr.done + " de " + pr.total + " pasos completados</h2>" +
        '<p class="small muted" style="margin:4px 0 0">' + pr.itemsDone + " de " + pr.itemsTotal + " documentos completos</p>" +
      "</div>" +
      '<div class="ring" style="--p:' + pr.pct + ';--c:var(--ok)"><span>' + pr.pct + "%</span></div>" +
      "</div>" +
      '<div class="mt-sm">' + UI.bar(pr.pct, "var(--ok)") + "</div>" +
      '<div class="callout ' + (pr.pct >= 100 ? "ok" : "") + ' mt-sm"><div class="ct">' + E(mot.title) + "</div>" +
        '<p style="margin:0">' + E(mot.msg) + "</p></div>" +
      (next
        ? '<p class="small muted" style="margin:10px 0 0">Siguiente pendiente: <strong>' + E(next.doc.title) +
          "</strong> · " + E(next.step.label) + "</p>"
        : "") +
    "</div>");

    // Documentos agrupados por fase, conservando el orden del catálogo.
    var phases = [];
    DOCS.forEach(function (d) {
      if (phases.indexOf(d.phase) === -1) phases.push(d.phase);
    });

    phases.forEach(function (phase) {
      html.push('<h2 class="doc-phase">' + E(phase) + "</h2>");
      DOCS.filter(function (d) { return d.phase === phase; }).forEach(function (d) {
        var st = itemState(d.id);
        var complete = d.steps.every(function (s) { return !!st.checks[s.id]; });
        var url = safeUrl(st.link);

        html.push('<div class="card doc-item' + (complete ? " done" : "") + '">');
        html.push('<div class="spread"><div class="grow"><div class="t" style="font-weight:650">' + E(d.title) + "</div></div>" +
          (complete ? '<span class="chip chip-ok">Completo</span>' : '<span class="chip">Pendiente</span>') +
          "</div>");

        html.push('<div class="doc-checks">');
        d.steps.forEach(function (s) {
          var on = !!st.checks[s.id];
          html.push('<label class="doc-check' + (on ? " done" : "") + '">' +
            '<input type="checkbox" data-action="doc-toggle" data-doc="' + E(d.id) + '" data-step="' + E(s.id) + '"' +
              (on ? " checked" : "") + ">" +
            "<span>" + E(s.label) + "</span></label>");
        });
        html.push("</div>");

        html.push('<div class="doc-fields">' +
          '<div class="field" style="margin:0"><label>Enlace</label>' +
            '<input type="url" data-doc-link="' + E(d.id) + '" value="' + E(st.link) + '" placeholder="https://drive.google.com/...">' +
            (url ? '<div class="doc-link"><a href="' + E(url) + '" target="_blank" rel="noopener">Abrir enlace ↗</a></div>' : "") +
          "</div>" +
          '<div class="field" style="margin:0"><label>Nota</label>' +
            '<input type="text" data-doc-note="' + E(d.id) + '" value="' + E(st.note) + '" placeholder="Dónde está, folio, qué falta...">' +
          "</div>" +
        "</div>");

        html.push("</div>");
      });
    });

    html.push('<div class="callout mt"><div class="ct">Cómo se guarda</div>' +
      "<p>Los enlaces y notas viven en este navegador. Para respaldarlos o pasarlos a otro equipo, usa " +
      "<strong>Ajustes → Exportar JSON</strong>. Los enlaces no se suben a ningún servicio.</p></div>");

    return html.join("");
  };

  Views.documentosActions = {
    list: function () { return DOCS; },
    doc: findDoc,
    toggle: function (id, step) {
      if (!findDoc(id)) return false;
      var st = itemState(id);
      st.checks[step] = !st.checks[step];
      Store.save();
      return st.checks[step];
    },
    setLink: function (id, value) {
      if (!findDoc(id)) return;
      itemState(id).link = String(value || "").trim();
      Store.save();
    },
    setNote: function (id, value) {
      if (!findDoc(id)) return;
      itemState(id).note = String(value || "");
      Store.save();
    },
    progress: progress,
    nextPending: nextPending,
    motivation: motivation
  };
})();
