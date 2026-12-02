/**
 * Сборка браузерного бандла `lib/client.js`.
 *
 * Файл — один: ядро DSH грузит его как обычный скрипт-обёртку
 * `window.__ModuleLoader__.load`, поэтому KaTeX и mhchem кладутся в него
 * целиком. Отдельного сборщика (rollup/vite) не нужно: порядок частей
 * фиксированный, а KaTeX уже поставляется готовой UMD-сборкой.
 *
 *   node tools/build.mjs
 */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..");

/** Версия KaTeX должна совпадать с той, что в оболочке DSH: иначе разъедется CSS. */
const KATEX_VERSION = "0.18.7";

/**
 * Прочитать файл проекта.
 *
 * @param {string} relative - путь от корня пакета.
 * @returns {string} Содержимое.
 */
function read(relative) {
  return readFileSync(join(ROOT, relative), "utf8");
}

/**
 * Убрать хвостовые комментарии `sourceMappingURL`: в склеенном файле они
 * закомментировали бы весь следующий код.
 *
 * @param {string} code - исходный текст.
 * @returns {string} Текст без комментариев карты.
 */
function stripSourceMaps(code) {
  return code.replace(/^\/\/# sourceMappingURL=.*$/gm, "");
}

const katex = stripSourceMaps(read("node_modules/katex/dist/katex.min.js"));
const mhchem = stripSourceMaps(read("node_modules/katex/dist/contrib/mhchem.min.js"));
const pure = read("src/pure.js");
const calc = read("src/calc.js");
const client = read("src/client.js");

const version = JSON.parse(read("node_modules/katex/package.json")).version;
if (version !== KATEX_VERSION) {
  throw new Error(`KaTeX ${version} не совпадает с ожидаемой ${KATEX_VERSION}`);
}

const banner = `/*!
 * dsh-math — формулы в чате DeepSeek Harness.
 * Собранный файл, не редактировать: источник — src/pure.js + src/client.js,
 * сборка — tools/build.mjs.
 *
 * KaTeX ${version} © Khan Academy, MIT — https://katex.org
 * mhchem — расширение KaTeX, MIT.
 */
`;

const output = `${banner}(function () {
/* ---- KaTeX ${version}: UMD, принудительно глобальная ветка ---- */
(function (module, exports, define, require) {
${katex}
})(void 0, void 0, void 0, void 0);

/* ---- mhchem: регистрирует \\ce и \\pu в globalThis.katex ---- */
(function (module, exports, define, require) {
${mhchem}
})(void 0, void 0, void 0, void 0);
/* ---- чистая логика плагина ---- */
${pure}
/* ---- вычислительный движок ---- */
${calc}
/* ---- браузерная половина плагина ---- */
${client}
})();
`;

writeFileSync(join(ROOT, "lib/client.js"), output);

const kb = (output.length / 1024).toFixed(1);
console.log(`lib/client.js: ${kb} КБ (KaTeX ${version} + mhchem + плагин)`);
