/**
 * Браузерная половина `dsh-math`.
 *
 * Формат файла: классическая обёртка `window.__ModuleLoader__.load`, которую
 * ядро DSH материализует лениво (`factory(require)` → exports). React берётся из
 * базовой таблицы модулей оболочки, поэтому ни сборщика, ни JSX не нужно —
 * `lib/client.js` собирается из этого файла скриптом `tools/build.mjs` вместе
 * с KaTeX и mhchem.
 *
 * Что делает плагин.
 *
 *  1. Формулы в сообщениях пользователя. Сообщения пользователя рисуются как
 *     простой текст (`UserText`), markdown там не работает — значит, и KaTeX
 *     тоже. Плагин добавляет ровно одно исключение: находит `$...$` и
 *     `$$...$$` и рисует их так же, как в ответах ассистента. Для этого
 *     используются документированные механизмы:
 *       - `ctx.uiConversation.userText.register(rule)` — синхронный
 *         `match(text, from)` возвращает кандидата `{ id, start, end, data }`;
 *       - слот `conversation.user.text.node` — рендерер узла с тем же `key`.
 *
 *  2. Формулы в ответах ассистента. Их рисует сама оболочка, но без пакета
 *     физических макросов и без mhchem: `\abs{x}`, `\ket{\psi}`, `\ce{H2O}`
 *     для неё — неизвестные команды, и она показывает красный исходник.
 *     Плагин доводит готовый DOM: такие формулы он перерисовывает своим KaTeX
 *     с макропакетом, а совсем неразборные заменяет аккуратным бейджем
 *     «формула» с раскрываемым исходником и ошибкой в подсказке.
 *
 *  3. По клику на формулу её TeX копируется в буфер обмена.
 *
 * Точки расширения markdown-узлов у ответов ассистента в DSH не объявлены,
 * поэтому второй пункт сделан постобработкой DOM — сознательно и аккуратно:
 * обрабатываются только готовые узлы, результаты помечаются атрибутом и повторно
 * не трогаются.
 */
/**
 * Диагностический маркер уровня бандла: виден в DevTools, даже если фабрика
 * почему-либо не запустилась. `loaded: true` — файл доехал до браузера;
 * `katex`/`calc` — встроенные библиотеки поднялись; `active` — apply() вызван.
 */
globalThis.__dshMath = {
  id: "@vkozachek/dsh-math",
  loaded: true,
  katex: globalThis.katex !== void 0,
  calc: globalThis.DshCalc !== void 0,
  active: false,
};

window.__ModuleLoader__.load({
  id: "@vkozachek/dsh-math",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;

    const React = require("react");
    const h = React.createElement;

    /** Логика из `src/pure.js` (в собранном файле уже лежит рядом). */
    const M = globalThis.DshMath;
    /** Вычислительный движок из `src/calc.js`. */
    const C = globalThis.DshCalc;
    /** KaTeX из собранного бандла; UMD-сборка кладёт его в `globalThis`. */
    const katex = globalThis.katex;
    /** Быстрая диагностика из консоли DevTools и для тестов. */
    const DIAG = globalThis.__dshMath || { id: "@vkozachek/dsh-math" };
    DIAG.katex = katex !== void 0;
    DIAG.calc = C !== void 0;


    /** Метки, чтобы постобработка не зацикливалась на собственных результатах. */
    const DONE = "data-dsh-math-done";
    const USER = "data-dsh-math-user";
    const STYLE_ID = "dsh-math-style";
    const DEBOUNCE_MS = 150;

    /** Блочная формула в сообщении пользователя: отдельной строкой, как уравнение. */
    const DISPLAY_STYLE = {
      display: "block",
      margin: "8px 0",
      textAlign: "left",
    };

    /** Стили плагина: бейдж вместо красного исходника и раскрываемый код. */
    const STYLE =
      "." + "dsh-math-errwrap{display:inline-flex;flex-direction:column;align-items:flex-start;vertical-align:baseline}" +
      ".dsh-math-err{display:inline-flex;align-items:center;gap:4px;padding:1px 7px;border-radius:6px;" +
      "border:1px dashed rgba(127,127,127,.55);background:rgba(127,127,127,.14);color:inherit;" +
      "font:inherit;font-size:.92em;cursor:pointer;white-space:nowrap;opacity:.85}" +
      ".dsh-math-err:hover{opacity:1}" +
      ".dsh-math-err::before{content:'\\2211';opacity:.6}" +
      ".dsh-math-src{margin-top:3px;padding:4px 7px;border-radius:6px;font-size:.85em;white-space:pre-wrap;" +
      "overflow-x:auto;max-width:min(72ch,100%);background:rgba(127,127,127,.12);" +
      "font-family:ui-monospace,SFMono-Regular,Menlo,monospace}" +
      ".dsh-math-copy{cursor:copy}";

    /**
     * Скопировать текст в буфер обмена, если браузер это разрешает.
     *
     * @param text - что копировать.
     */
    function copyText(text) {
      const clipboard = typeof navigator === "undefined" ? void 0 : navigator.clipboard;
      if (clipboard === void 0 || clipboard === null) return;
      if (typeof clipboard.writeText !== "function") return;
      clipboard.writeText(text).catch(() => void 0);
    }

    /**
     * TeX-исходник уже отрисованной формулы: KaTeX кладёт его в MathML-разметку.
     *
     * @param element - корень формулы.
     * @returns TeX или пустая строка.
     */
    function texOf(element) {
      const annotation = element.querySelector('annotation[encoding="application/x-tex"]');
      if (annotation !== null && typeof annotation.textContent === "string") {
        return annotation.textContent;
      }
      return element.getAttribute("data-tex") || "";
    }

    /**
     * Отрисовать формулу в span: HTML KaTeX кладётся через `dangerouslySetInnerHTML`,
     * поэтому компонент не зависит от JSX.
     *
     * @param tex - TeX.
     * @param display - блочная формула?
     * @returns Готовый React-узел.
     */
    function formulaNode(tex, display) {
      const result = M.render(katex, tex, { displayMode: display });
      const html = result.ok ? result.html : M.escapeHtml(tex);
      return h("span", {
        [USER]: "",
        "data-tex": result.tex,
        style: display ? DISPLAY_STYLE : void 0,
        title: "Click to copy TeX",
        className: "dsh-math-copy",
        dangerouslySetInnerHTML: { __html: html },
        onClick: () => copyText(result.tex),
      });
    }

    /**
     * Рендерер узла `conversation.user.text.node`: формула в сообщении пользователя.
     *
     * @param props - `{ node }`; `node.data` = `{ tex, display }`.
     * @returns Формула или исходный текст, если формула не разобралась.
     */
    function UserMath({ node }) {
      const data = (node && node.data) || {};
      const tex = typeof data.tex === "string" ? data.tex : "";
      const display = data.display === true;

      // Разбор повторяется только при смене текста: renderToString не бесплатный.
      return React.useMemo(() => formulaNode(tex, display), [tex, display]);
    }

    /** Моноширинное выражение калькулятора: приглушённое, рядом с результатом. */
    const CALC_EXPR_STYLE = {
      fontFamily: "ui-monospace,SFMono-Regular,Menlo,monospace",
      fontSize: "0.92em",
      opacity: 0.7,
      marginRight: "2px",
    };

    /** Оформление подсказок под полем ввода. */
    const HINT_BOX_STYLE = { margin: "4px 8px 0", padding: "2px 8px", fontSize: "0.9em", opacity: 0.85, borderLeft: "2px solid currentColor" };
    const HINT_LINE_STYLE = { fontFamily: "ui-monospace,SFMono-Regular,Menlo,monospace", fontSize: "0.85em", opacity: 0.8 };

    /**
     * Рендерер узла `conversation.user.text.node` для строки-вычисления:
     * строка, начинающаяся с `=`, превращается в «выражение → результат».
     *
     * @param props - `{ node }`; `node.data` = `{ expr, latex, text }`.
     * @returns Выражение и результат формулой.
     */
    function UserCalc({ node }) {
      const data = (node && node.data) || {};
      const expr = typeof data.expr === "string" ? data.expr : "";
      const latex = typeof data.latex === "string" ? data.latex : "";
      const table = typeof data.table === "string" ? data.table : "";
      const svg = typeof data.svg === "string" ? data.svg : "";

      return React.useMemo(() => {
        const formula = latex !== "" ? M.render(katex, latex, {}) : { ok: false };
        const grid = table !== "" ? M.render(katex, table, {}) : { ok: false };
        const formulaHtml = formula.ok ? formula.html : "";
        const gridHtml = grid.ok ? grid.html : "";

        const parts = [];
        parts.push(h("code", { key: "expr", style: CALC_EXPR_STYLE, title: "Expression: " + expr }, expr));
        if (formulaHtml !== "") {
          parts.push(h("span", {
            key: "formula",
            "data-tex": latex,
            style: { display: "block", margin: "4px 0" },
            dangerouslySetInnerHTML: { __html: formulaHtml },
            onClick: () => copyText(latex),
          }));
        }
        if (gridHtml !== "") {
          parts.push(h("span", {
            key: "table",
            style: { display: "block", margin: "4px 0" },
            dangerouslySetInnerHTML: { __html: gridHtml },
          }));
        }
        if (svg !== "") {
          parts.push(h("span", {
            key: "svg",
            title: "Click to download the chart (SVG)",
            style: { display: "block", marginTop: "4px", lineHeight: 0, cursor: "pointer" },
            dangerouslySetInnerHTML: { __html: svg },
            onClick: () => downloadSvg(svg, "plot.svg"),
          }));
        }
        if (data.text) {
          parts.push(h("span", { key: "note", style: { display: "block", fontSize: "0.85em", opacity: 0.7 } },
            data.text));
        }

        if (svg !== "") {
          return h("span", { className: "dsh-katex-plot", style: { display: "block", margin: "8px 0" } }, ...parts);
        }
        if (formulaHtml !== "" || gridHtml !== "") {
          return h("span", { className: "dsh-katex-calc", "data-dsh-katex-calc": "" }, ...parts);
        }
        return h("span", { className: "dsh-katex-calc", "data-dsh-katex-calc": "" },
          h("code", { key: "expr", style: CALC_EXPR_STYLE, title: "Expression: " + expr }, expr),
          h("span", { key: "note", style: { marginLeft: "6px" } }, String(data.text || "")));
      }, [expr, latex, table, svg, data.text]);
    }

    /**
     * Предпросмотр черновика в композере: полоса над полем ввода показывает,
     * как отрисуются формула или вычисление, пока вы печатаете.
     *
     * @param props - `{ session, input }`; `input.draft` — текст черновика.
     * @returns Полоса с формулой/результатом либо `null`.
     */
    function ComposerPreview({ input }) {
      const draft = input && typeof input.draft === "string" ? input.draft : "";

      return React.useMemo(() => {
        if (draft.trim() === "") return null;

        if (C !== void 0) {
          const calc = C.findCalc(draft, 0);
          if (calc && typeof calc.data.latex === "string" && calc.data.latex !== "") {
            const rendered = M.render(katex, calc.data.latex, {});
            if (rendered.ok) {
              return h(
                "div",
                {
                  className: "dsh-math-preview",
                  style: {
                    margin: "4px 8px 0",
                    padding: "2px 8px",
                    fontSize: "0.9em",
                    opacity: 0.9,
                    borderLeft: "2px solid currentColor",
                  },
                },
                h("span", { key: "result", dangerouslySetInnerHTML: { __html: rendered.html } }),
              );
            }
          }
        }

        const lastLine = draft.split("\n").pop() || "";

        // Набирают тег: `#`, `#o`, `#od`, … — показываем подходящие теги.
        const partial = /^\s*#([a-zA-Z]*)\s*$/.exec(lastLine);
        if (partial !== null) {
          const prefix = partial[1].toLowerCase();
          const matches = Object.keys(TAG_HINTS).filter((tag) => tag.startsWith(prefix));
          if (matches.length > 0) {
            return h(
              "div",
              { className: "dsh-math-preview", style: HINT_BOX_STYLE },
              matches.map((tag) => h("div", { key: tag, style: HINT_LINE_STYLE },
                "#" + tag + " — " + TAG_HINTS[tag].example)),
            );
          }
        }

        // Тег набран, но строка ещё не разбирается — подсказываем синтаксис.
        const full = /^\s*#(solve|diff|int|eval|ode|sys|plot3|plot|factor|stationary)\b/i.exec(lastLine);
        if (full !== null) {
          const tag = full[1].toLowerCase();
          return h(
            "div",
            { className: "dsh-math-preview", style: HINT_BOX_STYLE },
            h("div", { key: "example", style: HINT_LINE_STYLE }, TAG_HINTS[tag].example),
            h("div", { key: "note", style: HINT_LINE_STYLE }, TAG_HINTS[tag].note),
          );
        }

        if (M !== void 0) {
          const math = M.findMath(draft, 0);
          if (math) {
            const rendered = M.render(katex, math.data.tex, {});
            if (rendered.ok) {
              return h(
                "div",
                {
                  className: "dsh-math-preview",
                  style: {
                    margin: "4px 8px 0",
                    padding: "2px 8px",
                    fontSize: "0.9em",
                    opacity: 0.9,
                    borderLeft: "2px solid currentColor",
                  },
                },
                h("span", { key: "math", dangerouslySetInnerHTML: { __html: rendered.html } }),
              );
            }
          }
        }

        return null;
      }, [draft]);
    }

    /** Подсказки по синтаксису тегов — показываются, пока строка не разобрана. */
    const TAG_HINTS = {
      solve: { example: "#solve x^2 - 4x + 3 = 0", note: "equation → roots, or just = x^2 - 4x + 3 = 0" },
      diff: { example: "#diff x^3, x", note: "variable defaults to x" },
      int: { example: "#int sin(x), 0, pi", note: "expression, lower, upper" },
      eval: { example: "#eval 2^10", note: "just the value" },
      ode: { example: "#ode y' = -y, y(0) = 1, x = 0..5", note: "equation • y(x0) = … • range (optional); no IC → general solution" },
      sys: { example: "#sys x' = -y, y' = x, x(0) = 1, y(0) = 0, t = 0..6.28", note: "equations • IC for each • range" },
      plot: { example: "#plot sin(x), 0, 6.28", note: "expression, a, b" },
      plot3: { example: "#plot3 sin(x)*cos(y), x, y, -3, 3, -3, 3", note: "surface z = f(x, y) as a wireframe" },
      factor: { example: "#factor H_S*sin(2*alpha) - (K/2)*m*sin(2*alpha)*cos(2*alpha)", note: "factor out common terms → branches" },
      stationary: { example: "#stationary sin(2*alpha)^2, alpha, 0, 1.5708", note: "derivative = 0 → stationary angles" },
    };

    /** Теги-команды для меню композера (открывается по `/`, вставляет `#тег`). */
    const TAG_CANDIDATES = [
      { name: "solve", label: "#solve", value: "#solve", description: "equation → roots, e.g. #solve x^2 - 4x + 3 = 0" },
      { name: "diff", label: "#diff", value: "#diff", description: "symbolic derivative, e.g. #diff x^3, x" },
      { name: "int", label: "#int", value: "#int", description: "definite integral, e.g. #int sin(x), 0, pi" },
      { name: "eval", label: "#eval", value: "#eval", description: "evaluate an expression, e.g. #eval 2^10" },
      { name: "ode", label: "#ode", value: "#ode", description: "ODE, e.g. #ode y' = -y, y(0) = 1, x = 0..5" },
      { name: "sys", label: "#sys", value: "#sys", description: "ODE system, e.g. #sys x' = -y, y' = x, …" },
      { name: "plot", label: "#plot", value: "#plot", description: "chart, e.g. #plot sin(x), 0, 6.28" },
      { name: "plot3", label: "#plot3", value: "#plot3", description: "3D surface, e.g. #plot3 sin(x)*cos(y), x, y, -3, 3, -3, 3" },
      { name: "factor", label: "#factor", value: "#factor", description: "factor to branches, e.g. #factor x^2 - 1" },
      { name: "stationary", label: "#stationary", value: "#stationary", description: "stationary points, e.g. #stationary sin(2*alpha)^2, alpha, 0, 1.5708" },
    ];

    /** Палитра символов и конструкций: вставляются уже обёрнутыми в `$…$`. */
    const SYMBOL_CANDIDATES = [
      { name: "frac", label: "\\frac{a}{b}", description: "fraction" },
      { name: "sqrt", label: "\\sqrt{x}", description: "square root" },
      { name: "sum", label: "\\sum_{n=1}^{N}", description: "sum" },
      { name: "int", label: "\\int_a^b f\\,dx", description: "integral" },
      { name: "prod", label: "\\prod_{n}", description: "product" },
      { name: "limit", label: "\\lim_{x \\to 0}", description: "limit" },
      { name: "alpha", label: "\\alpha", description: "Greek" },
      { name: "beta", label: "\\beta", description: "Greek" },
      { name: "gamma", label: "\\gamma", description: "Greek" },
      { name: "delta", label: "\\delta", description: "Greek" },
      { name: "epsilon", label: "\\varepsilon", description: "Greek" },
      { name: "theta", label: "\\theta", description: "Greek" },
      { name: "lambda", label: "\\lambda", description: "Greek" },
      { name: "mu", label: "\\mu", description: "Greek" },
      { name: "nu", label: "\\nu", description: "Greek" },
      { name: "xi", label: "\\xi", description: "Greek" },
      { name: "pi", label: "\\pi", description: "Greek" },
      { name: "rho", label: "\\rho", description: "Greek" },
      { name: "sigma", label: "\\sigma", description: "Greek" },
      { name: "tau", label: "\\tau", description: "Greek" },
      { name: "phi", label: "\\varphi", description: "Greek" },
      { name: "chi", label: "\\chi", description: "Greek" },
      { name: "psi", label: "\\psi", description: "Greek" },
      { name: "omega", label: "\\omega", description: "Greek" },
      { name: "Gamma", label: "\\Gamma", description: "Greek" },
      { name: "Delta", label: "\\Delta", description: "Greek" },
      { name: "Theta", label: "\\Theta", description: "Greek" },
      { name: "Lambda", label: "\\Lambda", description: "Greek" },
      { name: "Pi", label: "\\Pi", description: "Greek" },
      { name: "Sigma", label: "\\Sigma", description: "Greek" },
      { name: "Phi", label: "\\Phi", description: "Greek" },
      { name: "Psi", label: "\\Psi", description: "Greek" },
      { name: "Omega", label: "\\Omega", description: "Greek" },
      { name: "hbar", label: "\\hbar", description: "reduced Planck constant" },
      { name: "infty", label: "\\infty", description: "infinity" },
      { name: "partial", label: "\\partial", description: "partial derivative" },
      { name: "nabla", label: "\\nabla", description: "nabla" },
      { name: "cdot", label: "\\cdot", description: "dot product" },
      { name: "times", label: "\\times", description: "times" },
      { name: "pm", label: "\\pm", description: "plus/minus" },
      { name: "leq", label: "\\leq", description: "less or equal" },
      { name: "geq", label: "\\geq", description: "greater or equal" },
      { name: "neq", label: "\\neq", description: "not equal" },
      { name: "approx", label: "\\approx", description: "approximately" },
      { name: "to", label: "\\to", description: "arrow" },
      { name: "ket", label: "\\ket{\\psi}", description: "state vector (macro)" },
      { name: "bra", label: "\\bra{\\psi}", description: "bra (macro)" },
      { name: "braket", label: "\\braket{\\phi}{\\psi}", description: "matrix element (macro)" },
      { name: "abs", label: "\\abs{x}", description: "absolute value (macro)" },
      { name: "norm", label: "\\norm{x}", description: "norm (macro)" },
      { name: "dv", label: "\\dv{f}{x}", description: "derivative (macro)" },
      { name: "pdv", label: "\\pdv{f}{x}", description: "partial derivative (macro)" },
      { name: "Tr", label: "\\Tr A", description: "trace (macro)" },
      { name: "ce", label: "\\ce{H2O}", description: "chemistry (mhchem)" },
      { name: "matrix", label: "\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}", description: "matrix" },
      { name: "cases", label: "\\begin{cases} a & x>0 \\\\ b & x<0 \\end{cases}", description: "piecewise" },
    ];

    /** Источник меню: символы вставляются как `$\alpha$`, `$\frac{a}{b}$` и т.п. */
    const MATH_SYMBOL_SOURCE = {
      trigger: "/",
      name: "symbols",
      order: 6,
      showGroupTitle: true,
      candidates(session, request) {
        const query = String((request && request.query) || "").toLowerCase();
        return Promise.resolve(
          SYMBOL_CANDIDATES.filter((item) => item.name.toLowerCase().startsWith(query)).map((item) => ({
            name: item.name,
            label: item.label,
            description: item.description,
            value: "$" + item.label + "$",
          })),
        );
      },
      onPick({ candidate }) {
        const value = candidate && typeof candidate.value === "string" ? candidate.value : "$" + candidate.label + "$";
        return { text: value };
      },
    };

    /**
     * Источник для меню композера: `/` открывает список тегов, выбор вставляет
     * `#solve ` (и т.п.) в поле ввода. Детекция триггера в ядре DSH зашита на
     * `/` и `@`, поэтому меню открывается по `/`, а вставляется уже `#тег`.
     */
    const MATH_TAG_SOURCE = {
      trigger: "/",
      name: "math",
      order: 5,
      showGroupTitle: true,
      candidates(session, request) {
        const query = String((request && request.query) || "").toLowerCase();
        const items = TAG_CANDIDATES.filter((item) => item.name.startsWith(query)).map((item) => ({
          name: item.name,
          label: item.label,
          description: item.description,
          value: item.value,
        }));
        return Promise.resolve(items);
      },
      onPick({ candidate }) {
        const value = candidate && typeof candidate.value === "string" ? candidate.value : candidate.name;
        return { text: value + " " };
      },
    };

    /** Вставить стили плагина один раз. */
    function injectStyle() {
      if (typeof document === "undefined") return;
      if (document.getElementById(STYLE_ID) !== null) return;
      const style = document.createElement("style");
      style.id = STYLE_ID;
      style.textContent = STYLE;
      document.head.appendChild(style);
    }

    /**
     * Заменить красный исходник, который показала оболочка, на что-то осмысленное:
     * перерисованную формулу или компактный бейдж.
     *
     * @param element - `.katex-error`.
     */
    function fixBroken(element) {
      if (element.hasAttribute(DONE)) return;
      element.setAttribute(DONE, "broken");

      const raw = element.textContent || "";
      const reason = element.getAttribute("title") || "";
      const result = M.render(katex, raw, { displayMode: false });

      if (result.ok) {
        const holder = document.createElement("span");
        holder.setAttribute(DONE, "fixed");
        holder.setAttribute("data-tex", result.tex);
        holder.className = "dsh-math-copy";
        holder.title =
          "Rendered by dsh-math (macro pack + mhchem). Click to copy TeX";
        holder.innerHTML = result.html;
        holder.addEventListener("click", () => copyText(result.tex));
        element.replaceWith(holder);
        return;
      }

      const wrap = document.createElement("span");
      wrap.className = "dsh-math-errwrap";
      wrap.setAttribute(DONE, "failed");

      const badge = document.createElement("button");
      badge.type = "button";
      badge.className = "dsh-math-err";
      badge.textContent = "formula";
      badge.title = "Formula is not parsed: " + (result.reason || reason || "KaTeX error") +
        (result.suggestion ? " — " + result.suggestion : "");

      const source = document.createElement("code");
      source.className = "dsh-math-src";
      source.hidden = true;
      source.textContent = raw;

      badge.addEventListener("click", () => {
        source.hidden = !source.hidden;
      });

      wrap.append(badge, source);
      element.replaceWith(wrap);
    }

    /**
     * Пометить корректно отрисованную оболочкой формулу: клик копирует TeX.
     *
     * @param element - корень `.katex`.
     */
    function enhanceFormula(element) {
      if (element.closest("[" + DONE + "]") !== null) return;
      if (element.closest("[" + USER + "]") !== null) return;
      const tex = texOf(element);
      if (tex === "") return;
      element.setAttribute(DONE, "ok");
      element.setAttribute("data-tex", tex);
      element.classList.add("dsh-math-copy");
      element.title = "Click to copy TeX";
      element.addEventListener("click", () => copyText(element.getAttribute("data-tex") || ""));
    }

    /** Обработать всё, что появилось в чате с прошлого прохода. */
    function scan() {
      if (typeof document === "undefined") return;
      injectStyle();
      document.querySelectorAll(".katex-error").forEach(fixBroken);
      document.querySelectorAll(".katex").forEach(enhanceFormula);
    }

    /** Наблюдатель за чатом: сообщения стримятся, DOM дорисовывается постепенно. */
    let observer = null;
    let timer = null;

    /** Запустить постобработку и наблюдение. */
    function start() {
      if (typeof document === "undefined") return;
      if (document.body === null) {
        // Плагин активируется после монтирования приложения, но на всякий случай
        // ждём готовности тела документа, а не подписываемся на пустоту.
        document.addEventListener("DOMContentLoaded", start, { once: true });
        return;
      }
      scan();
      if (typeof MutationObserver !== "function") return;
      if (observer !== null) return;
      observer = new MutationObserver(() => {
        if (timer !== null) return;
        timer = setTimeout(() => {
          timer = null;
          scan();
        }, DEBOUNCE_MS);
      });
      if (document.body !== null) observer.observe(document.body, { childList: true, subtree: true });
    }

    /** Остановить наблюдение (при выгрузке плагина). */
    function stop() {
      if (observer !== null) observer.disconnect();
      observer = null;
      if (timer !== null) clearTimeout(timer);
      timer = null;
    }

    /**
     * Регистрация правил и рендерера.
     *
     * @param ctx - клиентский контекст плагина.
     */
    function apply(ctx) {
      ctx.uiConversation.userText.register({
        id: M.KEY,
        order: M.ORDER,
        match(text, from) {
          return M.findMath(text, from, katex);
        },
      });

      ctx.slots.inject("conversation.user.text.node", () =>
        ctx.slots.register(
          { name: "conversation.user.text.node", key: M.KEY, priority: 100 },
          UserMath,
        ),
      );

      // Калькулятор: строка «= выражение» в сообщении пользователя.
      if (C !== void 0) {
        ctx.uiConversation.userText.register({
          id: "user-calc",
          order: M.ORDER + 5,
          match(text, from) {
            return C.findCalc(text, from);
          },
        });
        ctx.slots.inject("conversation.user.text.node", () =>
          ctx.slots.register(
            { name: "conversation.user.text.node", key: "user-calc", priority: 100 },
            UserCalc,
      ComposerPreview,
      MATH_TAG_SOURCE,
      MATH_SYMBOL_SOURCE,
          ),
        );
      }

      // Меню тегов в композере: `/` → выбор → вставка `#тег`.
      if (typeof ctx.get === "function") {
        const inputTriggers = ctx.get("inputTriggers");
        if (inputTriggers !== void 0 && typeof inputTriggers.registerSource === "function") {
          ctx.effect(() => inputTriggers.registerSource(MATH_TAG_SOURCE));
          ctx.effect(() => inputTriggers.registerSource(MATH_SYMBOL_SOURCE));
        }
      }

      // Предпросмотр черновика над полем ввода.
      if (M !== void 0) {
        ctx.slots.inject("conversation.input.dock", () =>
          ctx.slots.register(
            { name: "conversation.input.dock", id: "math-preview", order: 5 },
            ComposerPreview,
      MATH_TAG_SOURCE,
      MATH_SYMBOL_SOURCE,
          ),
        );
      }

      start();
      DIAG.active = true;
      console.info("[dsh-math] active:", DIAG.id,
        "| katex:", DIAG.katex, "| calc:", DIAG.calc);
      if (typeof document !== "undefined" && document.documentElement !== null) {
        document.documentElement.setAttribute("data-dsh-math-active", "1");
      }
      if (typeof ctx.on === "function") ctx.on("dispose", stop);
    }

    exports.apply = apply;
    exports.inject = ["slots", "uiConversation"];

    // Внутренности для тестов; рантайм DSH их не читает.
    exports.__internals = {
      UserMath,
      UserCalc,
      ComposerPreview,
      MATH_TAG_SOURCE,
      MATH_SYMBOL_SOURCE,
      formulaNode,
      fixBroken,
      enhanceFormula,
      scan,
      start,
      stop,
      copyText,
      texOf,
      KEY: M.KEY,
      ORDER: M.ORDER,
      DONE,
      USER,
      STYLE_ID,
    };

    return module.exports;
  },
});
