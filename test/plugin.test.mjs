/**
 * Тесты упаковки: манифест, патч-слой, host-половина и собранный бандл.
 *
 * Бандл проверяется по-настоящему: в эмуляции браузера (`self`, `window`,
 * `__ModuleLoader__`) он исполняется, после чего фабрика вызывается с заглушкой
 * React. Так тест ловит и поломку сборки, и то, что KaTeX/mhchem внутри бандла
 * действительно работают.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (relative) => readFileSync(join(ROOT, relative), "utf8");
const manifest = JSON.parse(read("package.json"));

test("манифест описывает клиентский web-плагин", () => {
  assert.equal(manifest.name, "@vkozachek/dsh-math");
  assert.match(manifest.version, /^\d+\.\d+\.\d+$/);
  assert.equal(manifest.type, "module");
  assert.equal(manifest.dsh.client.platform, "web");
  assert.deepEqual(manifest.dsh.client.inject, []);
  assert.equal(manifest.dsh.bundle.patch, "./cordis.patch.yml");
  assert.equal(manifest.exports["./client"], "./lib/client.js");
  assert.equal(manifest.main, "lib/index.js");
  assert.equal(manifest.license, "MIT");
  assert.ok(manifest.files.includes("lib/client.js"));
  assert.ok(manifest.files.includes("cordis.patch.yml"));
  assert.equal(manifest.peerDependencies["@deepseek-ai/cordis"] !== undefined, true);
});

test("патч-слой монтирует ровно один ряд", () => {
  const patch = read("cordis.patch.yml");
  assert.match(patch, /^-\s*insert:/m);
  assert.match(patch, /id:\s*ui-math/);
  assert.match(patch, /name:\s*'@vkozachek\/dsh-math'/);
});

test("host-половина — пустой плагин с apply", async () => {
  const host = await import("../lib/index.js");
  assert.equal(typeof host.apply, "function");
  assert.deepEqual(host.inject, []);
});

test("бандл собран из KaTeX, mhchem и плагина", () => {
  const bundle = read("lib/client.js");
  assert.match(bundle, /dsh-math — формулы в чате DeepSeek Harness/);
  assert.match(bundle, /KaTeX 0\.18\.7/);
  assert.match(bundle, /mhchem/);
  assert.match(bundle, /window\.__ModuleLoader__\.load\(/);
  assert.match(bundle, /id: "@vkozachek\/dsh-math"/);
  assert.match(bundle, /conversation\.user\.text\.node/);
  assert.match(bundle, /findMath/);
});

test("бандл исполняется и регистрирует правило и рендерер", () => {
  const loaded = [];
  globalThis.self = globalThis;
  globalThis.window = {
    __ModuleLoader__: {
      load(descriptor) {
        loaded.push(descriptor);
      },
    },
  };

  // eslint-disable-next-line no-new-func
  new Function(read("lib/client.js"))();

  assert.equal(loaded.length, 1);
  const descriptor = loaded[0];
  assert.equal(descriptor.id, "@vkozachek/dsh-math");
  assert.equal(typeof descriptor.factory, "function");

  const React = {
    createElement(type, props, ...children) {
      return { type, props, children };
    },
    useMemo(factory) {
      return factory();
    },
    useState(initial) {
      return [initial, () => void 0];
    },
    useEffect() {},
  };

  const exports = descriptor.factory((id) => {
    if (id === "react") return React;
    throw new Error(`неожиданный модуль: ${id}`);
  });

  assert.equal(typeof exports.apply, "function");
  assert.deepEqual(exports.inject, ["slots", "uiConversation"]);
  assert.equal(typeof exports.__internals.UserMath, "function");
  assert.equal(exports.__internals.KEY, "user-math");

  // KaTeX и mhchem из бандла работают: макрос и химия.
  assert.equal(typeof globalThis.katex, "object");
  assert.equal(globalThis.DshMath.render(globalThis.katex, "\\abs{x}").ok, true);
  assert.equal(globalThis.DshMath.render(globalThis.katex, "\\ce{H2O}").ok, true);

  // Рендерер узла отдаёт готовую KaTeX-разметку.
  const node = exports.__internals.UserMath({
    node: { data: { tex: "\\ket{\\psi}", display: false } },
  });
  assert.match(node.props.dangerouslySetInnerHTML.__html, /class="katex"/);
  assert.equal(node.props["data-tex"], "\\ket{\\psi}");

  // Подсказки в композере: недописанный тег показывает синтаксис.
  const textOf = (node) => {
    if (node == null) return "";
    if (typeof node === "string") return node;
    if (Array.isArray(node)) return node.map(textOf).join(" ");
    return (node.children || []).map(textOf).join(" ");
  };
  const partial = exports.__internals.ComposerPreview({ input: { draft: "#od" } });
  assert.match(textOf(partial), /#ode/);
  const full = exports.__internals.ComposerPreview({ input: { draft: "#ode " } });
  assert.match(textOf(full), /y\(0\)/);
  assert.equal(exports.__internals.ComposerPreview({ input: { draft: "" } }), null);

  // Калькулятор: результат отрисован через KaTeX.
  const byKey = (node, key) => node.children.find((child) => child && child.props && child.props.key === key);

  const plot = exports.__internals.UserCalc({
    node: { data: { expr: "= plot(x, x, 0, 1)", svg: "<svg></svg>", text: "min = 0, max = 1" } },
  });
  assert.equal(byKey(plot, "svg").props.dangerouslySetInnerHTML.__html, "<svg></svg>");

  // функция, таблица и график вместе
  const analytical = exports.__internals.UserCalc({
    node: {
      data: {
        expr: "#ode y'' = -y, …, numeric, plot",
        svg: "<svg></svg>",
        latex: "y\\left(x\\right) = \\cos\\left(x\\right)",
        table: "\\begin{array}{cc} x & y \\end{array}",
        text: "min = -1, max = 1",
      },
    },
  });
  assert.match(byKey(analytical, "formula").props.dangerouslySetInnerHTML.__html, /class="katex"/);
  assert.match(byKey(analytical, "table").props.dangerouslySetInnerHTML.__html, /class="katex"/);
  assert.equal(byKey(analytical, "svg").props.dangerouslySetInnerHTML.__html, "<svg></svg>");

  const calc = exports.__internals.UserCalc({
    node: { data: { expr: "2 + 2", latex: "4", text: "4" } },
  });
  const result = byKey(calc, "formula");
  assert.match(result.props.dangerouslySetInnerHTML.__html, /class="katex"/);
  assert.equal(result.props["data-tex"], "4");
});

test("бандл не зависит от module/exports загрузчика", () => {
  const loaded = [];
  globalThis.self = globalThis;
  globalThis.window = {
    __ModuleLoader__: {
      load(descriptor) {
        loaded.push(descriptor);
      },
    },
  };
  delete globalThis.katex;
  delete globalThis.DshMath;
  delete globalThis.DshCalc;
  delete globalThis.__dshMath;

  const React = {
    createElement: (type, props) => ({ type, props }),
    useMemo: (factory) => factory(),
  };
  const fakeRequire = (id) => {
    if (id === "react") return React;
    throw new Error(`неожиданный модуль: ${id}`);
  };
  const fakeModule = { exports: {} };

  // Загрузчик может исполнять файл в области видимости с module/exports/require.
  // Бандл обязан остаться работоспособным: KaTeX уходит в globalThis, а фабрика
  // регистрируется через window.__ModuleLoader__.
  // eslint-disable-next-line no-new-func
  new Function("module", "exports", "require", read("lib/client.js"))(
    fakeModule, fakeModule.exports, fakeRequire);

  assert.equal(loaded.length, 1);
  assert.equal(loaded[0].id, "@vkozachek/dsh-math");
  assert.equal(typeof globalThis.katex, "object");
  assert.equal(globalThis.katex.version, "0.18.7");
  assert.equal(typeof globalThis.DshMath.render, "function");
  assert.equal(typeof globalThis.DshCalc.compute, "function");
  assert.equal(globalThis.__dshMath.loaded, true);
  assert.equal(globalThis.__dshMath.katex, true);
  assert.equal(globalThis.__dshMath.calc, true);

  const exports = loaded[0].factory(fakeRequire);
  assert.equal(typeof exports.apply, "function");
  assert.equal(globalThis.__dshMath.active, false); // apply() ещё не вызывали
});

test("правило регистрируется в uiConversation, рендерер — в слот", async () => {
  const loaded = [];
  globalThis.self = globalThis;
  globalThis.window = {
    __ModuleLoader__: {
      load(descriptor) {
        loaded.push(descriptor);
      },
    },
  };
  // eslint-disable-next-line no-new-func
  new Function(read("lib/client.js"))();

  const React = {
    createElement: (type, props) => ({ type, props }),
    useMemo: (factory) => factory(),
  };
  const exports = loaded[0].factory((id) => {
    if (id === "react") return React;
    throw new Error(`неожиданный модуль: ${id}`);
  });

  const rules = [];
  const slots = [];
  const sources = [];
  const ctx = {
    get(name) {
      if (name !== "inputTriggers") return void 0;
      return {
        registerSource(source) {
          sources.push(source);
          return () => {};
        },
      };
    },
    effect(fn) {
      return fn();
    },
    uiConversation: {
      userText: {
        register(rule) {
          rules.push(rule);
        },
      },
    },
    slots: {
      inject(name, callback) {
        slots.push({ name, callback });
      },
      register(descriptor, component) {
        return { descriptor, component };
      },
    },
    on() {},
  };

  exports.apply(ctx);

  assert.equal(rules.length, 2);
  const byId = (id) => rules.find((rule) => rule.id === id);
  assert.ok(byId("user-math"));
  assert.ok(byId("user-calc"));
  assert.equal(Number.isFinite(byId("user-math").order), true);

  const candidate = byId("user-math").match("формула $x^2$ тут", 0);
  assert.equal(candidate.id, "user-math");
  assert.deepEqual(candidate.data, { tex: "x^2", display: false });

  const calc = byId("user-calc").match("= 2 + 2", 0);
  assert.equal(calc.id, "user-calc");
  assert.equal(calc.data.expr, "= 2 + 2");
  assert.equal(calc.data.text, "4");

  // уравнение и теги работают через то же правило
  const equation = byId("user-calc").match("#solve x^2 - 4x + 3 = 0", 0);
  assert.ok(equation);
  assert.match(equation.data.text, /x = 1/);
  // обычное равенство не считается вычислением
  assert.equal(byId("user-calc").match("x = 2", 0), undefined);

  // меню: / → теги и палитра символов
  assert.equal(sources.length, 2);
  const tagSource = sources.find((source) => source.name === "math");
  const symbolSource = sources.find((source) => source.name === "symbols");
  assert.ok(tagSource);
  assert.ok(symbolSource);
  assert.equal(tagSource.trigger, "/");
  assert.equal(tagSource.name, "math");
  const filtered = await tagSource.candidates({}, { query: "sol" });
  assert.deepEqual(filtered.map((item) => item.value), ["#solve"]);
  const all = await tagSource.candidates({}, { query: "" });
  assert.equal(all.length, 10);
  assert.deepEqual(tagSource.onPick({ candidate: { value: "#solve", name: "solve" } }), { text: "#solve " });

  // палитра: символы вставляются в $…$
  const symbols = await symbolSource.candidates({}, { query: "fra" });
  assert.equal(symbols[0].name, "frac");
  assert.equal(symbols[0].value, "$\\frac{a}{b}$");
  assert.deepEqual(
    symbolSource.onPick({ candidate: { label: "\\alpha", value: "$\\alpha$" } }),
    { text: "$\\alpha$" },
  );

  assert.equal(slots.length, 3);
  const nodeSlots = slots.filter((slot) => slot.callback().descriptor.name === "conversation.user.text.node");
  const keys = nodeSlots.map((slot) => slot.callback().descriptor.key).sort();
  assert.deepEqual(keys, ["user-calc", "user-math"]);
  const dock = slots.find((slot) => slot.callback().descriptor.name === "conversation.input.dock");
  assert.equal(dock.callback().descriptor.id, "math-preview");
  assert.equal(dock.callback().descriptor.order, 5);
  assert.equal(typeof dock.callback().component, "function");
  const mathRegistration = slots.find((slot) => slot.callback().descriptor.key === "user-math");
  assert.equal(mathRegistration.name, "conversation.user.text.node");
  assert.equal(mathRegistration.callback().descriptor.priority, 100);
  assert.equal(typeof mathRegistration.callback().component, "function");
});
