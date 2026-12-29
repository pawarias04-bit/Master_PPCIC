/* ============================================================
   store.js — Estado de la aplicación y persistencia local
   Todo se guarda en localStorage del navegador. Nada sale de
   tu máquina salvo lo que tú envíes al Tutor IA.
   ============================================================ */
(function () {
  "use strict";

  var KEY = "maestria.ciec.v1";

  // Fecha de la prueba que figura en el plan oficial (PDF del PCIC).
  var PLAN_EXAM_DATE = (window.PLAN && window.PLAN.meta && window.PLAN.meta.examDate) || "2027-04-08";
  var OLD_DEFAULT_EXAM_DATE = "2027-03-01";

  var DEFAULTS = {
    version: 3,
    theme: "dark",
    settings: {
      // Examen General de Conocimientos: 8 de abril de 2027 (convocatoria 2028-1).
      // A 4 h diarias (28 h/semana): el temario completo no cabe a 3 h/día.
      // Ambas cosas se cambian en Ajustes.
      examDate: PLAN_EXAM_DATE,
      hoursPerWeek: 28,
      studentName: "",
      ai: {
        provider: "anthropic",   // "anthropic" | "openai"
        baseUrl: "",
        apiKey: "",
        model: "",
        maxTokens: 1600,
        temperature: 0.3
      }
    },
    // topicId -> { status: "todo"|"estudiando"|"dominado", confidence: 0-5, seenAt, notes }
    topics: {},
    // moduleId -> [ { at, score, total, pct, answers:[idx], seconds } ]
    attempts: {},
    // { id, title, due (ISO), repeat: "none"|"diario"|"semanal", note, done, createdAt }
    reminders: [],
    // { id, q, a, at, disciplineId, moduleId, saved }
    doubts: [],
    // Exámenes de simulacro: abarcan varios módulos, así que se guardan aparte
    // de 'attempts' (que es por módulo y alimenta el progreso de cada uno).
    // { id, at, config, score, total, pct, seconds, byDiscipline, review }
    simulacros: [],
    // moduleId -> lastVisited ISO
    lastVisited: {},
    // Documentos de admisión: id -> { checks: { paso: true }, link, note }
    documentos: {}
  };

  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  function deepMerge(base, extra) {
    var out = clone(base);
    if (!extra || typeof extra !== "object") return out;
    Object.keys(extra).forEach(function (k) {
      var v = extra[k];
      if (v && typeof v === "object" && !Array.isArray(v) && out[k] && typeof out[k] === "object" && !Array.isArray(out[k])) {
        out[k] = deepMerge(out[k], v);
      } else if (v !== undefined) {
        out[k] = v;
      }
    });
    return out;
  }

  var Store = {
    // El estado real. Se expone como propiedad 'state' con carga perezosa,
    // para que ningún método pueda encontrarse con null.
    _state: null,

    load: function () {
      var raw = null;
      try { raw = localStorage.getItem(KEY); } catch (e) { raw = null; }
      var parsed = null;
      if (raw) { try { parsed = JSON.parse(raw); } catch (e) { parsed = null; } }
      this.state = deepMerge(DEFAULTS, parsed);
      // Migración v1 -> v2: la convocatoria oficial 2028-1 fija el Examen
      // General de Conocimientos el 8 de abril de 2027, no el 1 de marzo.
      if (parsed && (parsed.version || 1) < 2) {
        if (this.state.settings.examDate === OLD_DEFAULT_EXAM_DATE) this.state.settings.examDate = PLAN_EXAM_DATE;
        this.state.version = 2;
        this.save();
      }
      // Migración v2 -> v3: con 3 h/día el temario completo no cabe antes del
      // examen, así que el plan por defecto pasa a 4 h/día (28 h/semana).
      if (parsed && (parsed.version || 1) < 3) {
        if (this.state.settings.hoursPerWeek === 21) this.state.settings.hoursPerWeek = 28;
        this.state.version = 3;
        this.save();
      }
      return this.state;
    },

    ensure: function () { return this.state; },

    save: function () {
      try {
        localStorage.setItem(KEY, JSON.stringify(this.state));
        return true;
      } catch (e) {
        if (window.UI) UI.toast("No se pudo guardar: almacenamiento lleno o bloqueado.", "bad");
        return false;
      }
    },

    reset: function () {
      this.state = clone(DEFAULTS);
      this.save();
    },

    /* ---------- Accesos ---------- */

    settings: function () { return this.state.settings; },

    topic: function (id) {
      if (!this.state.topics[id]) {
        this.state.topics[id] = { status: "todo", confidence: 0, seenAt: null, notes: "" };
      }
      return this.state.topics[id];
    },

    setTopic: function (id, patch) {
      var t = this.topic(id);
      Object.keys(patch).forEach(function (k) { t[k] = patch[k]; });
      t.seenAt = new Date().toISOString();
      this.state.lastVisited[id] = t.seenAt;
      this.save();
      return t;
    },

    markVisited: function (id) {
      this.state.lastVisited[id] = new Date().toISOString();
      this.save();
    },

    attempts: function (moduleId) { return this.state.attempts[moduleId] || []; },

    lastAttempt: function (moduleId) {
      var a = this.attempts(moduleId);
      return a.length ? a[a.length - 1] : null;
    },

    bestPct: function (moduleId) {
      var a = this.attempts(moduleId), best = null;
      a.forEach(function (x) { if (best === null || x.pct > best) best = x.pct; });
      return best;
    },

    recordAttempt: function (moduleId, result) {
      if (!this.state.attempts[moduleId]) this.state.attempts[moduleId] = [];
      this.state.attempts[moduleId].push(result);
      this.save();
      return result;
    },

    allAttempts: function () {
      var out = [];
      var self = this;
      Object.keys(this.state.attempts).forEach(function (mid) {
        self.state.attempts[mid].forEach(function (a, i) {
          out.push(Object.assign({ moduleId: mid, n: i + 1 }, a));
        });
      });
      out.sort(function (x, y) { return new Date(y.at) - new Date(x.at); });
      return out;
    },

    /* ---------- Recordatorios ---------- */

    addReminder: function (r) {
      r.id = r.id || ("r" + Date.now() + Math.random().toString(36).slice(2, 6));
      r.createdAt = new Date().toISOString();
      r.done = false;
      this.state.reminders.push(r);
      this.state.reminders.sort(function (a, b) { return new Date(a.due) - new Date(b.due); });
      this.save();
      return r;
    },

    updateReminder: function (id, patch) {
      var list = this.state.reminders;
      for (var i = 0; i < list.length; i++) {
        if (list[i].id === id) {
          Object.keys(patch).forEach(function (k) { list[i][k] = patch[k]; });
          break;
        }
      }
      this.save();
    },

    removeReminder: function (id) {
      this.state.reminders = this.state.reminders.filter(function (r) { return r.id !== id; });
      this.save();
    },

    dueReminders: function () {
      var now = Date.now();
      return this.state.reminders.filter(function (r) {
        return !r.done && new Date(r.due).getTime() <= now;
      });
    },

    upcomingReminders: function (days) {
      var now = Date.now();
      var limit = now + (days || 7) * 86400000;
      return this.state.reminders.filter(function (r) {
        var t = new Date(r.due).getTime();
        return !r.done && t > now && t <= limit;
      });
    },

    /* ---------- Simulacros ---------- */

    recordSimulacro: function (s) {
      s.id = s.id || ("s" + Date.now() + Math.random().toString(36).slice(2, 6));
      s.at = new Date().toISOString();
      this.state.simulacros.push(s);
      this.save();
      return s;
    },

    allSimulacros: function () {
      return (this.state.simulacros || []).slice().sort(function (a, b) {
        return new Date(b.at) - new Date(a.at);
      });
    },

    lastSimulacro: function () {
      var a = this.allSimulacros();
      return a.length ? a[0] : null;
    },

    // Evolución por examen modelo: agrupa los intentos del mismo modelo y
    // calcula la tendencia de nota y de ritmo. Devuelve un grupo por modelo
    // con intentos, ordenados del más antiguo al más reciente.
    modelEvolution: function () {
      var groups = {};
      (this.state.simulacros || []).forEach(function (s) {
        var c = s.config || {};
        if (c.scope !== "modelo" || !c.modelId) return;
        if (!groups[c.modelId]) {
          groups[c.modelId] = { modelId: c.modelId, title: c.modelTitle || c.modelId, attempts: [] };
        }
        groups[c.modelId].attempts.push(s);
      });

      var paceOf = function (s) {
        return s.seconds && s.total ? Math.round(s.seconds / s.total) : null;
      };

      return Object.keys(groups).map(function (id) {
        var g = groups[id];
        g.attempts.sort(function (a, b) { return new Date(a.at) - new Date(b.at); });
        var first = g.attempts[0];
        var last = g.attempts[g.attempts.length - 1];
        var best = g.attempts.reduce(function (m, s) { return s.pct > m.pct ? s : m; }, first);
        var bestPace = g.attempts.reduce(function (p, s) {
          var x = paceOf(s);
          return (x !== null && (p === null || x < p)) ? x : p;
        }, null);
        return {
          modelId: id, title: g.title, attempts: g.attempts, count: g.attempts.length,
          first: first, last: last, best: best,
          deltaPct: last.pct - first.pct,
          lastPace: paceOf(last), bestPace: bestPace
        };
      }).sort(function (a, b) {
        return new Date(b.last.at) - new Date(a.last.at);
      });
    },

    removeSimulacro: function (id) {
      this.state.simulacros = (this.state.simulacros || []).filter(function (s) { return s.id !== id; });
      this.save();
    },

    // Rendimiento por módulo acumulado en simulacros: sirve para detectar
    // puntos débiles que los quizzes por módulo no revelan (preguntas sueltas
    // de muchos módulos, en condiciones de examen).
    simulacroModuleStats: function () {
      var out = {};
      (this.state.simulacros || []).forEach(function (s) {
        (s.review || []).forEach(function (r) {
          if (!out[r.moduleId]) out[r.moduleId] = { asked: 0, correct: 0, pct: 0 };
          out[r.moduleId].asked++;
          if (r.correct) out[r.moduleId].correct++;
        });
      });
      Object.keys(out).forEach(function (k) {
        out[k].pct = out[k].asked ? Math.round(out[k].correct / out[k].asked * 100) : 0;
      });
      return out;
    },

    /* ---------- Dudas guardadas ---------- */

    addDoubt: function (d) {
      d.id = d.id || ("d" + Date.now() + Math.random().toString(36).slice(2, 6));
      d.at = new Date().toISOString();
      this.state.doubts.push(d);
      this.save();
      return d;
    },

    removeDoubt: function (id) {
      this.state.doubts = this.state.doubts.filter(function (d) { return d.id !== id; });
      this.save();
    },

    /* ---------- Cálculo de progreso ---------- */

    // Un módulo cuenta 0.5 por leído y 0.5 por quiz aprobado (>=70%).
    moduleProgress: function (mod) {
      var st = this.state.topics[mod.id];
      var read = st && (st.status === "estudiando" || st.status === "dominado");
      var best = this.bestPct(mod.id);
      var passed = best !== null && best >= 70;
      var p = 0;
      if (read) p += 0.5;
      if (passed) p += 0.5;
      return { pct: Math.round(p * 100), read: !!read, passed: passed, best: best };
    },

    disciplineProgress: function (disc) {
      var self = this;
      var total = 0, sum = 0, done = 0, required = 0;
      (disc.modules || []).forEach(function (m) {
        // Los módulos opcionales no cuentan para el progreso del examen.
        if (m.optional) return;
        required++;
        var r = self.moduleProgress(m);
        sum += r.pct;
        total += 100;
        if (r.pct === 100) done++;
      });
      return {
        pct: total ? Math.round(sum / total * 100) : null,
        modulesDone: done,
        modulesTotal: required,
        optionalOnly: required === 0
      };
    },

    overall: function (cur) {
      var self = this;
      var sum = 0, n = 0, done = 0, totalMods = 0;
      (cur.disciplines || []).forEach(function (d) {
        var r = self.disciplineProgress(d);
        // Una disciplina compuesta solo de módulos opcionales no entra en la media.
        if (!r.modulesTotal) return;
        sum += r.pct; n++;
        done += r.modulesDone;
        totalMods += r.modulesTotal;
      });
      var attempts = this.allAttempts();
      var avgQuiz = null;
      if (attempts.length) {
        var s = 0;
        attempts.forEach(function (a) { s += a.pct; });
        avgQuiz = Math.round(s / attempts.length);
      }
      return {
        pct: n ? Math.round(sum / n) : 0,
        modulesDone: done,
        modulesTotal: totalMods,
        avgQuiz: avgQuiz,
        exams: attempts.length
      };
    },

    // Devuelve los módulos ordenados por prioridad de repaso:
    // fallados primero, luego no estudiados, luego flojos.
    weakModules: function (limit) {
      var self = this;
      var items = [];
      var sim = this.simulacroModuleStats();
      UI.allModules().forEach(function (x) {
        var m = x.mod;
        var r = self.moduleProgress(m);
        var score;
        if (r.best === null) score = r.read ? 40 : 60;          // sin evaluar
        else if (r.best < 70) score = 100 - r.best + 30;         // reprobado: prioridad alta
        else if (r.best < 85) score = 100 - r.best;              // aprobado flojo
        else score = 100 - r.best - 20;                          // dominado: baja prioridad

        // Bajo rendimiento en simulacros: es la señal más fiable, porque
        // son preguntas sueltas de muchos módulos y en condiciones de examen.
        var s = sim[m.id];
        if (s && s.asked >= 2 && s.pct < 60) score += 50;

        items.push({ disc: x.disc, mod: m, prog: r, score: score, sim: s || null });
      });
      items.sort(function (a, b) { return b.score - a.score; });
      return items.slice(0, limit || 5);
    },

    daysToExam: function () {
      var d = this.state.settings.examDate;
      if (!d) return null;
      var target = new Date(d + "T08:00:00");
      var now = new Date();
      var a = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      return Math.round((target - a) / 86400000);
    }
  };

  // Carga perezosa: leer Store.state antes de boot() lo inicializa solo.
  Object.defineProperty(Store, "state", {
    get: function () {
      if (!this._state) this.load();
      return this._state;
    },
    set: function (v) { this._state = v; },
    enumerable: true,
    configurable: true
  });

  window.Store = Store;
})();
