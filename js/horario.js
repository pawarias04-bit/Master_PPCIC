/* ============================================================
   horario.js — Plan diario de estudio hasta la prueba
   Reparte los módulos que faltan entre los días disponibles,
   respetando el orden del plan (básicas → especializadas → fundamentos previos)
   y reservando un día semanal para repaso y simulacro.

   El plan se recalcula cada vez que abres la vista, a partir de lo
   que te queda pendiente. Eso significa que se autocorrige: si te
   atrasas, los días siguientes se reajustan solos.
   ============================================================ */
(function () {
  "use strict";

  var Views = window.Views;
  var E = function (s) { return UI.esc(s); };

  var DIAS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
  var MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio",
               "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

  function fechaLarga(d) {
    return DIAS[d.getDay()] + ", " + d.getDate() + " de " + MESES[d.getMonth()];
  }

  function fechaCorta(d) {
    return d.getDate() + " " + MESES[d.getMonth()].slice(0, 3);
  }

  function sameDay(a, b) {
    return a.getFullYear() === b.getFullYear() &&
           a.getMonth() === b.getMonth() &&
           a.getDate() === b.getDate();
  }

  /* ---------- Construcción del plan ---------- */

  function buildPlan() {
    var st = Store.settings();
    var days = Store.daysToExam();

    if (days === null) return { error: "sin-fecha" };
    if (days < 0) return { error: "pasada" };

    var horasPorDia = (Number(st.hoursPerWeek) || 28) / 7;

    // Módulos pendientes en el orden recomendado.
    var pendientes = [];
    Views._internal.orderedModules().forEach(function (x) {
      // Los módulos opcionales no entran en el plan del examen.
      if (x.mod.optional) return;
      var prog = Store.moduleProgress(x.mod);
      if (prog.pct >= 100) return;
      var h = Number(x.mod.hours) || 4;
      // Si ya leyó la lección y solo le falta aprobar el quiz, queda menos trabajo.
      if (prog.read && !prog.passed) h = Math.max(1, Math.round(h * 0.4));
      pendientes.push({
        disc: x.disc, mod: x.mod, hours: h,
        remaining: h, prog: prog,
        // Los módulos de nivel base van primero dentro del conjunto pendiente.
        level: x.mod.level || "intermedio"
      });
    });

    // Calendario: hoy incluido. Los domingos son de repaso, no de contenido nuevo.
    var hoy = new Date();
    hoy.setHours(0, 0, 0, 0);

    var plan = [];
    for (var i = 0; i <= days; i++) {
      var d = new Date(hoy);
      d.setDate(d.getDate() + i);
      plan.push({
        date: d,
        esDomingo: d.getDay() === 0,
        items: [],
        hours: 0,
        type: d.getDay() === 0 ? "repaso" : "contenido"
      });
    }

    // Reparto secuencial del contenido por los días laborables, en orden.
    var cursor = 0;
    var diasContenido = 0;
    var diasSinContenido = 0;
    var empezados = {};   // para distinguir «empieza hoy» de «continúa»

    plan.forEach(function (day) {
      if (day.esDomingo) return;
      diasContenido++;
      var capacidad = horasPorDia;

      while (cursor < pendientes.length && day.hours < capacidad - 1e-9) {
        var p = pendientes[cursor];
        var hueco = capacidad - day.hours;
        var toma = Math.min(p.remaining, hueco);
        if (toma <= 0) { cursor++; continue; }
        day.items.push({
          moduleId: p.mod.id,
          title: p.mod.title,
          disc: p.disc,
          level: p.level,
          hours: Math.round(toma * 10) / 10,
          completo: Math.abs(toma - p.hours) < 1e-9,
          // «continúa» solo si ya se empezó en un día anterior.
          continua: !!empezados[p.mod.id],
          yaLeido: p.prog.read
        });
        empezados[p.mod.id] = true;
        day.hours = Math.round((day.hours + toma) * 10) / 10;
        p.remaining -= toma;
        if (p.remaining <= 1e-9) cursor++;
      }

      if (!day.items.length) {
        day.type = "consolidar";
        diasSinContenido++;
      } else if (day.hours > capacidad + 1e-9) {
        day.excedido = true;
      }
    });

    var horasNecesarias = pendientes.reduce(function (a, p) { return a + p.hours; }, 0);
    var capacidadTotal = diasContenido * horasPorDia;
    var sobra = capacidadTotal - horasNecesarias;

    return {
      plan: plan,
      hoy: hoy,
      dias: days,
      horasPorDia: Math.round(horasPorDia * 10) / 10,
      horasNecesarias: Math.round(horasNecesarias * 10) / 10,
      capacidadTotal: Math.round(capacidadTotal * 10) / 10,
      sobra: Math.round(sobra * 10) / 10,
      alcanza: cursor >= pendientes.length,
      sinAsignar: pendientes.slice(cursor).map(function (p) { return { mod: p.mod, disc: p.disc, hours: p.remaining }; }),
      pendientes: pendientes.length,
      diasContenido: diasContenido,
      diasConsolidar: diasSinContenido,
      primerModulo: pendientes.length ? pendientes[0] : null
    };
  }

  // Expuesto para poder verificar el reparto sin depender del render.
  Views.horarioPlan = buildPlan;

  /* ---------- Render de un día ---------- */

  function renderDia(day, hoyDate) {
    var esHoy = sameDay(day.date, hoyDate);
    var html = ['<div class="day' + (esHoy ? " day-today" : "") + '">'];
    html.push('<div class="day-h">' +
      '<span class="fecha">' + (esHoy ? "Hoy, " : "") + E(DIAS[day.date.getDay()]) +
      ' <span>' + day.date.getDate() + " de " + MESES[day.date.getMonth()] + "</span></span>");

    if (day.type === "repaso") {
      html.push('<span class="chip chip-warn">Repaso y simulacro</span>');
    } else if (day.type === "consolidar") {
      html.push('<span class="chip chip-ok">Consolidar</span>');
    } else {
      html.push('<span class="chip chip-accent">' + day.hours + " h</span>");
    }
    html.push("</div>");

    if (day.type === "repaso") {
      html.push('<div class="small muted" style="padding-left:4px">Sin contenido nuevo. Rehaz los quizzes de los módulos con peor resultado y, si te queda energía, un simulacro de 20 preguntas.</div>' +
        '<div class="gap mt-sm"><button class="btn btn-sm" data-action="go" data-route="simulacro">Hacer un simulacro</button>' +
        '<button class="btn btn-sm btn-ghost" data-action="go" data-route="evaluaciones">Ver puntos débiles</button></div>');
    } else if (day.type === "consolidar" && !day.items.length) {
      html.push('<div class="small muted" style="padding-left:4px">No queda contenido pendiente para este día. Adelanta el temario, repasa o descansa: también forma parte del plan.</div>');
    } else {
      day.items.forEach(function (it) {
        var prog = Store.moduleProgress(UI.findModule(it.moduleId).mod);
        var hecho = prog.pct === 100;
        html.push('<div class="task' + (hecho ? " hecho" : "") + '">' +
          '<span class="ico" style="color:' + it.disc.color + '">●</span>' +
          '<div class="grow"><div class="t">' + E(it.title) + (it.continua ? ' <span class="muted small">(continúa)</span>' : "") + "</div>" +
          '<div class="d">' + it.hours + " h · " + E(Plan.contextLabel(it.moduleId)) +
          (it.yaLeido ? " · falta el quiz" : "") + "</div></div>" +
          '<button class="btn btn-sm' + (hecho ? "" : " btn-primary") + '" data-action="go" data-route="estudio/' + E(it.moduleId) + '">' +
          (hecho ? "Repasar" : "Estudiar") + "</button>" +
          '<button class="btn btn-sm btn-ghost" data-action="go" data-route="quiz/' + E(it.moduleId) + '">Quiz</button>' +
        "</div>");
      });
    }

    return html.join("") + "</div>";
  }

  /* ---------- Vista ---------- */

  Views.horario = function () {
    var p = buildPlan();
    var html = [];

    if (p.error === "sin-fecha") {
      html.push("<h1>Horario</h1>");
      html.push('<p class="lead">Para armar tu plan diario necesito saber cuándo es la prueba y cuántas horas le dedicas.</p>');
      html.push('<div class="card mt"><div class="grid grid-3">' +
        '<div class="field"><label>Fecha de la prueba</label><input type="date" id="quickExam" value="' + E(Plan.meta.examDate || "2027-04-08") + '"></div>' +
        '<div class="field"><label>Horas por día</label><input type="number" id="quickHours" min="1" max="16" value="3"></div>' +
        '<div class="field" style="display:flex;align-items:flex-end"><button class="btn btn-primary" data-action="quick-plan">Calcular mi horario</button></div>' +
      "</div></div>");
      return html.join("");
    }

    if (p.error === "pasada") {
      html.push("<h1>Horario</h1>");
      html.push('<div class="callout warn mt"><div class="ct">La fecha de la prueba ya pasó</div>' +
        "<p>Actualízala en Ajustes para poder calcular el plan.</p>" +
        '<button class="btn btn-sm btn-primary" data-action="go" data-route="ajustes">Ir a Ajustes</button></div>');
      return html.join("");
    }

    html.push("<h1>Horario</h1>");
    html.push('<p class="lead">Qué estudiar cada día, repartiendo lo que te queda por los días que tienes. ' +
      "El plan se recalcula cada vez que abres esta sección, así que si un día te atrasas los siguientes se reajustan solos.</p>");

    // Resumen del reparto
    html.push('<div class="grid grid-4 mt">');
    html.push('<div class="stat"><div class="k">Ritmo</div><div class="v">' + p.horasPorDia + ' h</div><div class="s">por día laborable</div></div>');
    html.push('<div class="stat"><div class="k">Te queda</div><div class="v">' + p.horasNecesarias + ' h</div><div class="s">' + p.pendientes + " módulos sin completar</div></div>");
    html.push('<div class="stat"><div class="k">Días hasta la prueba</div><div class="v">' + p.dias + '</div><div class="s">plan de ' + p.plan.length +
      " días: " + p.diasContenido + " laborables y " + p.plan.filter(function (d) { return d.esDomingo; }).length + " de repaso</div></div>");
    html.push('<div class="stat"><div class="k">Margen</div><div class="v">' + (p.sobra >= 0 ? "+" + p.sobra : p.sobra) + ' h</div><div class="s">' +
      (p.sobra >= 0 ? "tiempo libre para repasar" : "faltan horas por cubrir") + "</div></div>");
    html.push("</div>");

    // Diagnóstico honesto
    if (!p.alcanza) {
      html.push('<div class="callout warn mt"><div class="ct">No alcanza con este ritmo</div>' +
        "<p>Con " + p.horasPorDia + " h al día no llegas a cubrir " + p.horasNecesarias + " h antes de la prueba: quedan <strong>" +
        p.sinAsignar.length + " módulos sin hueco</strong> (" + p.sinAsignar.reduce(function (a, s) { return a + s.hours; }, 0) + " h).</p>" +
        "<p>Tres salidas, en orden de preferencia: sube las horas diarias en Ajustes; deja los fundamentos previos para el final y recórtalos a lo esencial " +
        "(lee la lección y el quiz, deja la bibliografía); o acepta cubrir el temario completo sin profundizar. " +
        "Lo que no funciona es ignorarlo y descubrirlo cuando ya no haya margen.</p>" +
        '<div class="btn-row"><button class="btn btn-sm" data-action="go" data-route="ajustes">Ajustar horas</button>' +
        '<button class="btn btn-sm btn-ghost" data-action="go" data-route="ruta">Ver el orden por niveles</button></div></div>');
    } else if (p.sobra > p.horasPorDia * 3) {
      html.push('<div class="callout ok mt"><div class="ct">Vas sobrado</div>' +
        "<p>Te quedan <strong>" + p.sobra + " h libres</strong> después de cubrir todo el temario. Úsalas en repaso espaciado y simulacros: " +
        "es lo que convierte «haberlo leído» en «saberlo».</p></div>");
    }

    // Hoy
    var diaHoy = p.plan[0];
    html.push("<h2>Hoy</h2>");
    html.push('<div class="card">' + renderDia(diaHoy, p.hoy) + "</div>");

    if (p.primerModulo && diaHoy.items.length) {
      html.push('<div class="callout mt-sm"><div class="ct">Por dónde vas</div><p>El horario sigue el orden del plan oficial: básicas, ' +
        "luego especializadas y optativas, y al final los fundamentos previos. " +
        "Ahora mismo empiezas por <strong>" + E(p.primerModulo.mod.title) + "</strong> (" +
        E(Plan.contextLabel(p.primerModulo.mod.id)) + ").</p></div>");
    }

    // Próximos 7 días
    html.push("<h2>Próximos 7 días</h2>");
    html.push('<div class="card">');
    p.plan.slice(1, 8).forEach(function (d) { html.push(renderDia(d, p.hoy)); });
    html.push("</div>");

    // Plan completo por semanas
    html.push("<h2>Plan completo</h2>");
    var semanas = [];
    var actual = null;
    p.plan.forEach(function (d) {
      // Se agrupa por semana natural: lunes como primer día.
      var inicio = d.date.getDay() === 1;
      if (!actual || inicio) {
        actual = { desde: d.date, items: [] };
        semanas.push(actual);
      }
      actual.items.push(d);
    });

    semanas.forEach(function (s, i) {
      var primera = s.items[0].date;
      var ultima = s.items[s.items.length - 1].date;
      var horas = s.items.reduce(function (a, d) { return a + d.hours; }, 0);
      var hechos = s.items.reduce(function (a, d) {
        return a + d.items.filter(function (it) { return Store.moduleProgress(UI.findModule(it.moduleId).mod).pct === 100; }).length;
      }, 0);
      var totalTareas = s.items.reduce(function (a, d) { return a + d.items.length; }, 0);

      html.push('<details class="week"' + (i === 0 ? " open" : "") + ">" +
        "<summary>Semana del " + fechaCorta(primera) + " al " + fechaCorta(ultima) +
        ' <span class="chip">' + Math.round(horas * 10) / 10 + " h</span>" +
        (totalTareas ? ' <span class="chip ' + (hechos === totalTareas ? "chip-ok" : "") + '">' + hechos + "/" + totalTareas + " tareas</span>" : "") +
        "</summary><div class=\"week-body\">");
      s.items.forEach(function (d) { html.push(renderDia(d, p.hoy)); });
      html.push("</div></details>");
    });

    html.push('<div class="callout mt"><div class="ct">Cómo está armado</div>' +
      "<p>Los domingos no llevan contenido nuevo: son de repaso y simulacro, porque lo que no se repasa se olvida. " +
      "Los módulos se asignan en el orden de la Ruta de estudio, y cada día se llena hasta tu límite de horas; " +
      "si un módulo no cabe entero en un día, continúa al siguiente. Cuando terminas el temario, los días restantes pasan a consolidación.</p></div>");

    return html.join("");
  };
})();
