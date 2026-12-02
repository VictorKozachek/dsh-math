/**
 * Чистая логика `dsh-katex`: макропакет, разбор формул и поиск формул в тексте.
 *
 * Файл не трогает DOM и не знает про React: KaTeX передаётся снаружи. Поэтому
 * логику можно тестировать в node (`test/matcher.test.mjs`), а в браузере этот
 * же файл собирается в `lib/client.js` и кладёт функции в `globalThis.DshMath`.
 */
(function (root) {
  "use strict";

  /** Ключ узла: он же `id` правила, ключ рендерера и атрибут готового узла. */
  var KEY = "user-math";

  /** Порядок среди кандидатов с тем же `start`: пробельные правила его не занимают. */
  var ORDER = 30;

  /**
   * Макросы в духе пакетов physics и braket. Ими чинятся формулы научных
   * текстов, которые KaTeX отверг как неизвестные команды. Значение — шаблон
   * KaTeX: `#1`, `#2` — аргументы.
   */
  var MACROS = {
    "\\abs": "\\left|#1\\right|",
    "\\norm": "\\left\\|#1\\right\\|",
    "\\ket": "\\left|#1\\right\\rangle",
    "\\bra": "\\left\\langle#1\\right|",
    "\\braket": "\\left\\langle#1\\right\\rangle",
    "\\ip": "\\left\\langle#1\\right\\rangle",
    "\\Tr": "\\operatorname{Tr}",
    "\\tr": "\\operatorname{tr}",
    "\\dv": "\\frac{d#1}{d#2}",
    "\\pdv": "\\frac{\\partial#1}{\\partial#2}",
    "\\half": "\\frac{1}{2}",
    "\\eqdef": "\\overset{\\mathrm{def}}{=}",
    "\\R": "\\mathbb{R}",
    "\\C": "\\mathbb{C}",
    "\\N": "\\mathbb{N}",
    "\\Z": "\\mathbb{Z}",
    "\\Q": "\\mathbb{Q}",
  };

  /** Разделители, которые могли остаться в исходнике (markdown их обычно срезает). */
  var DELIMS = [
    /^\s*\$\$([\s\S]*)\$\$\s*$/,
    /^\s*\\\[([\s\S]*)\\\]\s*$/,
    /^\s*\$([\s\S]*)\$\s*$/,
    /^\s*\\\(([\s\S]*)\\\)\s*$/,
  ];

  /** Порядок производной в physics-записи: `\dv[2]{f}{x}`. */
  var DV_ORDER = /\\dv\s*\[\s*(\d+)\s*\]\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g;
  var PDV_ORDER = /\\pdv\s*\[\s*(\d+)\s*\]\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g;

  /**
   * Срезать внешние разделители, если они есть.
   *
   * @param src - исходник формулы.
   * @returns TeX без разделителей.
   */
  function stripDelimiters(src) {
    var text = String(src == null ? "" : src);
    for (var i = 0; i < DELIMS.length; i += 1) {
      var match = DELIMS[i].exec(text);
      if (match !== null) return match[1].trim();
    }
    return text.trim();
  }

  /**
   * Привести TeX к виду, который понимает KaTeX: частые опечатки и
   * physics-запись производных с порядком.
   *
   * @param tex - исходный TeX.
   * @returns Исправленный TeX.
   */
  function normalize(tex) {
    var out = String(tex == null ? "" : tex);

    // `\left{` / `\right}` — частая опечатка: в TeX скобки надо экранировать.
    out = out.replace(/\\left\{/g, "\\left\\{").replace(/\\right\}/g, "\\right\\}");

    out = out.replace(DV_ORDER, function (_all, order, f, x) {
      if (order === "1") return "\\frac{d" + f + "}{d" + x + "}";
      return "\\frac{d^{" + order + "}" + f + "}{d" + x + "^{" + order + "}}";
    });
    out = out.replace(PDV_ORDER, function (_all, order, f, x) {
      if (order === "1") return "\\frac{\\partial " + f + "}{\\partial " + x + "}";
      return (
        "\\frac{\\partial^{" + order + "}" + f + "}{\\partial " + x + "^{" + order + "}}"
      );
    });

    return out;
  }

  /**
   * Экранировать текст для вставки в HTML.
   *
   * @param value - произвольное значение.
   * @returns Безопасная строка.
   */
  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /**
   * Отрисовать формулу нашим KaTeX — с макропакетом и mhchem.
   *
   * `throwOnError: true` нужен, чтобы отличить успех от ошибки: иначе KaTeX
   * возвращает HTML с красным исходником, и «починить» формулу не отличить от
   * «не починить».
   *
   * @param katex - экземпляр KaTeX.
   * @param src - формула (возможно, с разделителями).
   * @param opts - `{ displayMode?: boolean, macros?: object }`.
   * @returns `{ ok: true, html, tex }` либо `{ ok: false, reason, tex }`.
   */
  function render(katex, src, opts) {
    var tex = normalize(stripDelimiters(src));
    if (tex === "") return { ok: false, reason: "пустая формула", tex: tex };

    var options = {
      displayMode: !!(opts && opts.displayMode),
      throwOnError: true,
      strict: "ignore",
      trust: false,
      output: "htmlAndMathml",
      macros: Object.assign({}, MACROS, (opts && opts.macros) || {}),
    };

    try {
      return { ok: true, html: katex.renderToString(tex, options), tex: tex };
    } catch (error) {
      return { ok: false, reason: String((error && error.message) || error), tex: tex };
    }
  }

  /**
   * Предыдущий символ — экранирующий обратный слэш?
   *
   * @param text - строка.
   * @param at - позиция.
   * @returns `true`, если перед позицией непарный `\`.
   */
  function escapedAt(text, at) {
    var count = 0;
    for (var i = at - 1; i >= 0 && text[i] === "\\"; i -= 1) count += 1;
    return count % 2 === 1;
  }

  /**
   * Найти ближайшую формулу в тексте пользовательского сообщения.
   *
   * Поддерживаются `$$...$$` (блочная, может занимать несколько строк) и
   * `$...$` (встроенная: без пустоты по краям, без перевода строки внутри,
   * закрывающий `$` не перед цифрой — чтобы не путать с ценами вроде `$5`).
   * Формула, которую KaTeX не разобрал, не становится узлом: текст остаётся
   * текстом, а поиск продолжается дальше.
   *
   * @param text - текст сообщения.
   * @param from - позиция, с которой искать.
   * @param katex - экземпляр KaTeX.
   * @returns Кандидат `{ id, start, end, data }` или `undefined`.
   */
  function findMath(text, from, katex) {
    var source = String(text == null ? "" : text);
    var index = Math.max(0, Number(from) || 0);

    while (index < source.length) {
      var best = -1;
      var kind = "";

      var dollar = source.indexOf("$", index);
      if (dollar !== -1 && !escapedAt(source, dollar)) {
        best = dollar;
        kind = source[dollar + 1] === "$" ? "display-dollar" : "dollar";
      }
      var paren = source.indexOf("\\(", index);
      if (paren !== -1 && !escapedAt(source, paren) && (best === -1 || paren < best)) {
        best = paren;
        kind = "paren";
      }
      var bracket = source.indexOf("\\[", index);
      if (bracket !== -1 && !escapedAt(source, bracket) && (best === -1 || bracket < best)) {
        best = bracket;
        kind = "bracket";
      }

      if (best === -1) return void 0;

      // LaTeX-разделители: \\( ... \\) и \\[ ... \\]. В сообщениях пользователя
      // markdown нет, поэтому обратный слэш не съедается и такие формулы живут.
      if (kind === "paren" || kind === "bracket") {
        var closer = kind === "paren" ? "\\)" : "\\]";
        var closeLatex = source.indexOf(closer, best + 2);
        if (closeLatex === -1) {
          index = best + 2;
          continue;
        }
        var latexTex = source.slice(best + 2, closeLatex).trim();
        var latexResult = render(katex, latexTex, { displayMode: kind === "bracket" });
        if (latexResult.ok) {
          return {
            id: KEY,
            start: best,
            end: closeLatex + 2,
            data: { tex: latexResult.tex, display: kind === "bracket" },
          };
        }
        index = closeLatex + 2;
        continue;
      }

      var isDisplay = kind === "display-dollar";
      var bodyStart = best + (isDisplay ? 2 : 1);

      if (isDisplay) {
        var closeDisplay = source.indexOf("$$", bodyStart);
        if (closeDisplay === -1) return void 0;
        var displayTex = source.slice(bodyStart, closeDisplay);
        if (displayTex.trim() !== "") {
          var displayResult = render(katex, displayTex, { displayMode: true });
          if (displayResult.ok) {
            return {
              id: KEY,
              start: best,
              end: closeDisplay + 2,
              data: { tex: displayResult.tex, display: true },
            };
          }
        }
        index = closeDisplay + 2;
        continue;
      }

      var cursor = bodyStart;
      var close = -1;
      while (cursor < source.length) {
        if (source[cursor] === "\n") break;
        if (source[cursor] === "$" && !escapedAt(source, cursor)) {
          close = cursor;
          break;
        }
        cursor += 1;
      }
      if (close === -1) {
        index = best + 1;
        continue;
      }

      var body = source.slice(bodyStart, close);
      var after = source[close + 1];
      var looksLikeMath =
        body !== "" &&
        body === body.trim() &&
        source[bodyStart] !== " " &&
        !/^\d/.test(after === void 0 ? "" : after);

      if (!looksLikeMath) {
        index = best + 1;
        continue;
      }

      var inlineResult = render(katex, body, { displayMode: false });
      if (inlineResult.ok) {
        return {
          id: KEY,
          start: best,
          end: close + 1,
          data: { tex: inlineResult.tex, display: false },
        };
      }
      index = best + 1;
    }

    return void 0;
  }

  root.DshMath = {
    KEY: KEY,
    ORDER: ORDER,
    MACROS: MACROS,
    stripDelimiters: stripDelimiters,
    normalize: normalize,
    escapeHtml: escapeHtml,
    render: render,
    findMath: findMath,
    version: "0.1.0",
  };
})(typeof globalThis !== "undefined" ? globalThis : this);
