/**
 * Тесты чистой логики: макропакет, разбор формул и правила поиска в тексте.
 *
 * KaTeX берётся из `node_modules` (та же версия 0.18.7, что в бандле), mhchem
 * подключается отдельным require — как в браузере, где его регистрирует
 * собранный бандл.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const katex = require("katex");
require("katex/contrib/mhchem");

await import("../src/pure.js");
const M = globalThis.DshMath;

test("разделители срезаются", () => {
  assert.equal(M.stripDelimiters("$$x^2$$"), "x^2");
  assert.equal(M.stripDelimiters("$x^2$"), "x^2");
  assert.equal(M.stripDelimiters("\\[x^2\\]"), "x^2");
  assert.equal(M.stripDelimiters("\\(x^2\\)"), "x^2");
  assert.equal(M.stripDelimiters("  x^2  "), "x^2");
});

test("простая формула рендерится", () => {
  const result = M.render(katex, "x^2 + y^2", {});
  assert.equal(result.ok, true);
  assert.match(result.html, /class="katex"/);
  assert.equal(result.tex, "x^2 + y^2");
});

test("пакет физических макросов работает", () => {
  for (const tex of ["\\abs{x}", "\\norm{x}", "\\ket{\\psi}", "\\bra{\\psi}",
    "\\braket{\\phi}{\\psi}", "\\Tr A", "\\dv{f}{x}", "\\pdv{f}{x}",
    "\\R^3", "\\C", "\\half"]) {
    const result = M.render(katex, tex, {});
    assert.equal(result.ok, true, `не отрисовалось: ${tex} (${result.reason})`);
  }
});

test("mhchem регистрируется", () => {
  const result = M.render(katex, "\\ce{H2O + CO2 -> H2CO3}", {});
  assert.equal(result.ok, true, result.reason);
});

test("порядок производной в physics-записи", () => {
  const result = M.render(katex, "\\dv[2]{f}{x} + \\pdv[2]{g}{y}", {});
  assert.equal(result.ok, true, result.reason);
  assert.match(result.tex, /d\^\{2\}/);
});

test("частая опечатка \\left{ чинится", () => {
  const result = M.render(katex, "\\left{ x \\right}", {});
  assert.equal(result.ok, true, result.reason);
});

test("битая формула даёт ok:false и причину", () => {
  const result = M.render(katex, "\\frac{1}", {});
  assert.equal(result.ok, false);
  assert.ok(result.reason.length > 0);
});

test("линтер подсказывает опечатку в команде", () => {
  const typo = M.render(katex, "\\fracc{1}{2}", {});
  assert.equal(typo.ok, false);
  assert.match(typo.suggestion, /did you mean \\frac/);

  const macroTypo = M.render(katex, "\\abss{x}", {});
  assert.equal(macroTypo.ok, false);
  assert.match(macroTypo.suggestion, /did you mean \\abs/);
});

test("линтер подсказывает про скобки и пары", () => {
  const left = M.render(katex, "\\left( x", {});
  assert.equal(left.ok, false);
  assert.ok(left.suggestion.includes("pairing"));

  const env = M.render(katex, "\\begin{matrix} a", {});
  assert.equal(env.ok, false);
  assert.ok(env.suggestion.includes("pairing"));

  const brace = M.render(katex, "\\frac{1}{2", {});
  assert.equal(brace.ok, false);
  assert.ok(brace.suggestion.includes("braces"));
});

test("линтер молчит, когда подсказать нечего", () => {
  const weird = M.render(katex, "\\frac{1}", {});
  assert.equal(weird.ok, false);
  assert.equal(typeof weird.suggestion, "string");
});

test("встроенная формула находится", () => {
  const text = "энергия $E=mc^2$ и всё";
  const candidate = M.findMath(text, 0, katex);
  assert.ok(candidate);
  assert.equal(candidate.id, "user-math");
  assert.equal(text.slice(candidate.start, candidate.end), "$E=mc^2$");
  assert.deepEqual(candidate.data, { tex: "E=mc^2", display: false });
});

test("блочная формула находится и помечена display", () => {
  const text = "$$\n\\frac{1}{2}\n$$";
  const candidate = M.findMath(text, 0, katex);
  assert.ok(candidate);
  assert.equal(candidate.data.display, true);
  assert.equal(text.slice(candidate.start, candidate.end), text);
});

test("цены не превращаются в формулы", () => {
  assert.equal(M.findMath("билет $5 и ещё $10", 0, katex), undefined);
  const candidate = M.findMath("билет $5 и $x$", 0, katex);
  assert.ok(candidate);
  assert.equal(candidate.data.tex, "x");
});

test("экранированный доллар не открывает формулу", () => {
  assert.equal(M.findMath("цена \\$5, формула \\$x\\$ не math", 0, katex), undefined);
});

test("незакрытая формула не находится", () => {
  assert.equal(M.findMath("тут $x^2 и всё", 0, katex), undefined);
  assert.equal(M.findMath("тут $$x^2 и всё", 0, katex), undefined);
});

test("неразборная формула пропускается, поиск идёт дальше", () => {
  const text = "$\\frac{1}{$ и потом $x$";
  const candidate = M.findMath(text, 0, katex);
  assert.ok(candidate);
  assert.equal(candidate.data.tex, "x");
});

test("несколько формул: from сдвигает поиск", () => {
  const text = "$a$ и $b$";
  const first = M.findMath(text, 0, katex);
  assert.equal(first.data.tex, "a");
  const second = M.findMath(text, first.end, katex);
  assert.ok(second);
  assert.equal(second.data.tex, "b");
  assert.equal(M.findMath(text, second.end, katex), undefined);
});

test("LaTeX-разделители в сообщении пользователя", () => {
  const inline = "формула \\(\\alpha + \\beta\\) тут";
  const candidate = M.findMath(inline, 0, katex);
  assert.ok(candidate);
  assert.equal(candidate.data.display, false);
  assert.equal(candidate.data.tex, "\\alpha + \\beta");

  const block = "\\[\\frac{1}{2}\\]";
  const display = M.findMath(block, 0, katex);
  assert.ok(display);
  assert.equal(display.data.display, true);
  assert.equal(display.data.tex, "\\frac{1}{2}");

  // markdown здесь не работает, поэтому обратный слэш остаётся буквальным:
  // незакрытая пара просто не становится формулой
  assert.equal(M.findMath("\\\\(x", 0, katex), undefined);
});

test("макросы работают и в тексте сообщения", () => {
  const text = "состояние $\\ket{\\psi}$ нормировано";
  const candidate = M.findMath(text, 0, katex);
  assert.ok(candidate);
  assert.equal(candidate.data.tex, "\\ket{\\psi}");
});

test("escapeHtml экранирует опасные символы", () => {
  assert.equal(M.escapeHtml('<a href="x">&'), "&lt;a href=&quot;x&quot;&gt;&amp;");
});
