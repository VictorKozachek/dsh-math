/**
 * Демонстрация: рендер формул плагина (KaTeX + пакет макросов + mhchem)
 * в самостоятельную HTML-страницу.
 *
 * Запуск: node tools/render-example.mjs
 * Результат: examples/hamiltonian.html
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const katex = require("katex");
require("katex/contrib/mhchem");
await import("../src/pure.js");
const M = globalThis.DshMath;

/** Формулы для страницы: id, заголовок и LaTeX. */
const FORMULAS = [
  {
    id: "2.1",
    title: "Исходный гамильтониан диссертации (2.1) — одноосный спиновый нематик, S = 1",
    tex: String.raw`\hat H = -\frac{1}{2}\sum_{n_1,n_2}\left[J_{n_1n_2}\,(\mathbf S_{n_1}\cdot\mathbf S_{n_2}) + K_{n_1n_2}\,(\mathbf S_{n_1}\cdot\mathbf S_{n_2})^2\right] - \frac{\beta}{2}\sum_n \left(S_n^z\right)^2`,
  },
  {
    id: "2sub",
    title: "Двухподрешёточная (ферримагнитная) версия: S = 1 с J, K; σ = 1/2 с J̃; межподрешёточная связь A",
    tex: String.raw`\hat H = -\frac{1}{2}\sum_{\langle i,j\rangle}\left[J\,\mathbf S_i\cdot\mathbf S_j + K\,(\mathbf S_i\cdot\mathbf S_j)^2\right] - \frac{\tilde J}{2}\sum_{\langle i,j\rangle}\boldsymbol\sigma_i\cdot\boldsymbol\sigma_j - A\sum_{\langle i,j\rangle}\mathbf S_i\cdot\boldsymbol\sigma_j`,
  },
  {
    id: "eigen",
    title: "Собственные функции одноузельного гамильтониана (2.5) — с макросом \\ket плагина",
    tex: String.raw`\ket{\psi(\pm1)} = \cos\theta\,\ket{1} \pm \sin\theta\,\ket{-1}, \qquad \ket{\psi(0)} = \ket{0}`,
  },
  {
    id: "macros",
    title: "Пакет макросов плагина (в обычном KaTeX они неизвестны и дали бы ошибку)",
    tex: String.raw`\abs{x}, \quad \dv{f}{x}, \quad \pdv[2]{f}{x}, \quad \Tr A, \quad \braket{\phi}{\psi}, \quad \ce{H2O}`,
  },
];

const rendered = FORMULAS.map((formula) => {
  const result = M.render(katex, formula.tex, { display: true });
  if (!result.ok) {
    throw new Error(`формула ${formula.id} не отрисовалась: ${result.reason}`);
  }
  return { ...formula, html: result.html };
});

const blocks = rendered
  .map(
    (item) => `      <section class="card">
        <h2>${item.id}. ${item.title}</h2>
        <div class="formula">${item.html}</div>
        <pre class="source">${item.tex.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</pre>
      </section>`,
  )
  .join("\n");

const page = `<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="utf-8">
  <title>dsh-math: гамильтониан через плагин</title>
  <link rel="stylesheet" href="../node_modules/katex/dist/katex.min.css">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
           max-width: 980px; margin: 32px auto; padding: 0 20px; line-height: 1.5; }
    h1 { font-size: 22px; }
    .card { border: 1px solid rgba(127,127,127,.25); border-radius: 10px;
            padding: 14px 18px; margin: 18px 0; }
    .card h2 { font-size: 15px; font-weight: 600; margin: 0 0 10px; }
    .formula { overflow-x: auto; padding: 6px 0; }
    .source { font-size: 12px; opacity: .65; white-space: pre-wrap; margin: 8px 0 0; }
    .note { font-size: 13px; opacity: .75; }
  </style>
</head>
<body>
  <h1>Гамильтониан, отрисованный движком dsh-math</h1>
  <p class="note">
    Каждая формула прошла через тот же рендерер, что использует плагин в чате:
    встроенный KaTeX 0.18.7, пакет физических макросов и mhchem. Страница собрана
    скриптом <code>tools/render-example.mjs</code>, исходники формул — ниже каждой
    карточки.
  </p>
${blocks}
  <p class="note">
    Чтобы проверить это в живом чате, отправьте себе сообщение (мы уже проверяли:
    так же отрисуется в пузыре пользователя):
    <code>$$\\hat H = -\\frac{1}{2}\\sum_{n_1,n_2}\\left[J_{n_1n_2}\\,(\\mathbf S_{n_1}\\cdot\\mathbf S_{n_2}) + K_{n_1n_2}\\,(\\mathbf S_{n_1}\\cdot\\mathbf S_{n_2})^2\\right] - \\frac{\\beta}{2}\\sum_n\\left(S_n^z\\right)^2$$</code>
  </p>
</body>
</html>
`;

mkdirSync(new URL("../examples/", import.meta.url), { recursive: true });
writeFileSync(new URL("../examples/hamiltonian.html", import.meta.url), page, "utf8");
console.log(`examples/hamiltonian.html: ${page.length} байт, формул: ${rendered.length}`);
