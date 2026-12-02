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
});

test("правило регистрируется в uiConversation, рендерер — в слот", () => {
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
  const ctx = {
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

  assert.equal(rules.length, 1);
  assert.equal(rules[0].id, "user-math");
  assert.equal(Number.isFinite(rules[0].order), true);

  const candidate = rules[0].match("формула $x^2$ тут", 0);
  assert.equal(candidate.id, "user-math");
  assert.deepEqual(candidate.data, { tex: "x^2", display: false });

  assert.equal(slots.length, 1);
  assert.equal(slots[0].name, "conversation.user.text.node");
  const registration = slots[0].callback();
  assert.equal(registration.descriptor.key, "user-math");
  assert.equal(registration.descriptor.priority, 100);
  assert.equal(typeof registration.component, "function");
});
