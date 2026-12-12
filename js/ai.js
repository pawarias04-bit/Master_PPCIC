/* ============================================================
   ai.js — Cliente del Tutor IA + render de Markdown mínimo
   Soporta dos formas de API:
     · anthropic : POST {base}/v1/messages   (Claude y compatibles)
     · openai    : POST {base}/chat/completions (OpenAI y compatibles)
   La clave se guarda SOLO en el localStorage de este navegador.
   ============================================================ */
(function () {
  "use strict";

  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  /* ---------- Markdown mínimo y seguro ---------- */

  function inline(s) {
    return s
      .replace(/`([^`]+)`/g, function (_, c) { return "<code>" + c + "</code>"; })
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/(^|[\s(])\*([^*\n]+)\*/g, "$1<em>$2</em>")
      .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
  }

  function mdToHtml(src) {
    var text = esc(String(src || "")).replace(/\r\n/g, "\n");
    var blocks = [];
    // Bloques de código primero, para que nada dentro se reinterprete.
    text = text.replace(/```(\w*)\n([\s\S]*?)```/g, function (_, lang, code) {
      blocks.push('<pre><code data-lang="' + esc(lang) + '">' + code.replace(/\n$/, "") + "</code></pre>");
      return "\u0000B" + (blocks.length - 1) + "\u0000";
    });

    var lines = text.split("\n");
    var out = [];
    var listType = null;

    function closeList() { if (listType) { out.push("</" + listType + ">"); listType = null; } }

    lines.forEach(function (raw) {
      var line = raw.trim();
      if (!line) { closeList(); return; }

      if (/^\u0000B\d+\u0000$/.test(line)) { closeList(); out.push(line); return; }

      var h = /^(#{1,4})\s+(.*)$/.exec(line);
      if (h) { closeList(); var lv = Math.min(h[1].length + 2, 6); out.push("<h" + lv + ">" + inline(h[2]) + "</h" + lv + ">"); return; }

      if (/^&gt;\s?/.test(line)) { closeList(); out.push("<blockquote>" + inline(line.replace(/^&gt;\s?/, "")) + "</blockquote>"); return; }

      if (/^(-{3,}|\*{3,})$/.test(line)) { closeList(); out.push("<hr>"); return; }

      var ul = /^[-*+]\s+(.*)$/.exec(line);
      if (ul) {
        if (listType !== "ul") { closeList(); out.push("<ul>"); listType = "ul"; }
        out.push("<li>" + inline(ul[1]) + "</li>"); return;
      }

      var ol = /^\d+[.)]\s+(.*)$/.exec(line);
      if (ol) {
        if (listType !== "ol") { closeList(); out.push("<ol>"); listType = "ol"; }
        out.push("<li>" + inline(ol[1]) + "</li>"); return;
      }

      closeList();
      out.push("<p>" + inline(line) + "</p>");
    });
    closeList();

    var html = out.join("\n");
    html = html.replace(/\u0000B(\d+)\u0000/g, function (_, i) { return blocks[+i]; });
    return html;
  }

  /* ---------- Llamada al modelo ---------- */

  function trimSlash(u) { return String(u || "").replace(/\/+$/, ""); }

  function buildRequest(cfg, system, messages) {
    var base = trimSlash(cfg.baseUrl);
    if (cfg.provider === "openai") {
      return {
        url: base + "/chat/completions",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer " + cfg.apiKey
        },
        body: {
          model: cfg.model,
          max_tokens: Number(cfg.maxTokens) || 1600,
          temperature: Number(cfg.temperature) || 0.3,
          messages: [{ role: "system", content: system }].concat(messages)
        }
      };
    }
    // anthropic
    return {
      url: base + "/v1/messages",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": cfg.apiKey,
        "anthropic-version": "2023-06-01",
        "anthropic-dangerous-direct-browser-access": "true"
      },
      body: {
        model: cfg.model,
        max_tokens: Number(cfg.maxTokens) || 1600,
        temperature: Number(cfg.temperature) || 0.3,
        system: system,
        messages: messages
      }
    };
  }

  function readError(status, data) {
    var msg = "";
    if (data && data.error) msg = data.error.message || data.error.type || "";
    if (!msg && data && data.message) msg = data.message;
    if (!msg) msg = "HTTP " + status;
    return msg;
  }

  function extract(cfg, data) {
    if (!data) return "";
    if (cfg.provider === "openai") {
      if (data.choices && data.choices[0] && data.choices[0].message) return data.choices[0].message.content || "";
      if (data.choices && data.choices[0] && data.choices[0].text) return data.choices[0].text;
      return "";
    }
    if (Array.isArray(data.content)) {
      return data.content.map(function (b) { return b && b.type === "text" ? b.text : ""; }).join("").trim();
    }
    return "";
  }

  var AI = {
    md: mdToHtml,

    isConfigured: function (cfg) {
      cfg = cfg || Store.settings().ai;
      return !!(cfg && cfg.baseUrl && cfg.model && (cfg.apiKey || cfg.provider === "openai" && /localhost|127\.0\.0\.1/.test(cfg.baseUrl)));
    },

    // messages: [{role:"user"|"assistant", content:"..."}]
    send: function (system, messages, opts) {
      opts = opts || {};
      var cfg = Object.assign({}, Store.settings().ai, opts.override || {});
      if (!cfg.baseUrl) return Promise.reject(new Error("Falta la URL base del proveedor. Configúrala en Ajustes."));
      if (!cfg.model) return Promise.reject(new Error("Falta el nombre del modelo. Configúralo en Ajustes."));

      var req = buildRequest(cfg, system, messages);
      var ctrl = new AbortController();
      var timer = setTimeout(function () { ctrl.abort(); }, opts.timeout || 90000);

      return fetch(req.url, {
        method: "POST",
        headers: req.headers,
        body: JSON.stringify(req.body),
        signal: ctrl.signal
      }).then(function (res) {
        clearTimeout(timer);
        return res.text().then(function (txt) {
          var data = null;
          try { data = JSON.parse(txt); } catch (e) { data = null; }
          if (!res.ok) {
            var e = new Error(readError(res.status, data) || ("HTTP " + res.status));
            e.status = res.status;
            e.raw = txt.slice(0, 500);
            throw e;
          }
          if (!data) throw new Error("La respuesta no es JSON válido. Primeros caracteres: " + txt.slice(0, 200));
          var out = extract(cfg, data);
          if (!out) throw new Error("El proveedor respondió sin texto utilizable.");
          return out;
        });
      }).catch(function (err) {
        clearTimeout(timer);
        if (err.name === "AbortError") throw new Error("Tiempo de espera agotado. El modelo no respondió en " + Math.round((opts.timeout || 90000) / 1000) + " s.");
        if (err instanceof TypeError && /fetch|network|Failed/i.test(String(err.message))) {
          throw new Error("No se pudo conectar con " + req.url + ". Causas habituales: la URL está mal, no hay internet, o el navegador bloqueó la petición por CORS. " + err.message);
        }
        throw err;
      });
    },

    test: function () {
      return this.send(
        "Eres un asistente de prueba. Responde en una sola línea.",
        [{ role: "user", content: "Responde exactamente: conexión correcta." }],
        { timeout: 45000 }
      );
    }
  };

  window.AI = AI;
})();
