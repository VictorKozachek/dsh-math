/**
 * Тесты вычислительного движка: арифметика, макросы научных операций,
 * символьная производная, численные интеграл/корни/экстремум и правило поиска.
 */
import { test } from "node:test";
import assert from "node:assert/strict";

await import("../src/calc.js");
const C = globalThis.DshCalc;

test("арифметика и приоритеты", () => {
  assert.equal(C.compute("2 + 2").text, "4");
  assert.equal(C.compute("2 * 3^2").text, "18");
  assert.equal(C.compute("2^3^2").text, "512"); // степень правоассоциативна
  assert.equal(C.compute("-2^2").text, "-4"); // унарный минус слабее степени
  assert.equal(C.compute("3!").text, "6");
  assert.equal(C.compute("1 - 2 - 3").text, "-4"); // вычитание слева направо
});

test("неявное умножение", () => {
  assert.equal(C.compute("2pi").text, "6.283185307");
  assert.equal(C.compute("2(3 + 4)").text, "14");
  assert.equal(C.compute("3sin(pi/2)").text, "3");
});

test("ans — результаты предыдущих строк сообщения", () => {
  const text = "= 2+2\n= ans*3\n= ans1 + ans2";
  const first = C.findCalc(text, 0);
  assert.equal(first.data.text, "4");
  const second = C.findCalc(text, first.end);
  assert.equal(second.data.text, "12");
  const third = C.findCalc(text, second.end);
  assert.equal(third.data.text, "16");
  // без истории ans — неизвестная переменная, строка остаётся текстом
  assert.equal(C.findCalc("= ans + 1", 0), undefined);
});

test("factor — разложение на ветви", () => {
  const common = C.compute("factor(a*x + a*y)");
  assert.equal(common.ok, true);
  assert.match(common.text, /a = 0/);
  assert.match(common.text, /x \+ y = 0/);

  const squares = C.compute("factor(x^2 - 1)");
  assert.match(squares.text, /x - 1 = 0/);
  assert.match(squares.text, /x \+ 1 = 0/);

  const model = C.compute("factor(H_S*sin(2*alpha) - (K/2)*m*sin(2*alpha)*cos(2*alpha))");
  assert.match(model.text, /sin.*= 0/);
  assert.match(model.text, /H_S/);
});

test("stationary — стационарные точки", () => {
  const result = C.compute("stationary(sin(alpha)*cos(alpha), alpha, 0, 3.14159)");
  assert.equal(result.ok, true);
  assert.match(result.text, /alpha = 0\.785398/);

  const tag = C.findCalc("#stationary sin(2*alpha)^2, alpha, 0, 1.5708", 0);
  assert.ok(tag);
  assert.match(tag.data.text, /0\.785398/);
});

test("векторный анализ", () => {
  const gradient = C.compute("grad(x^2*y, x, y)");
  assert.equal(gradient.ok, true);
  assert.match(gradient.latex, /2x/);
  assert.match(gradient.latex, /x\^\{2\}/);
  assert.match(gradient.latex, /pmatrix/);

  assert.equal(C.compute("div([x^2, x*y], x, y)").text, "3x");
  assert.equal(C.compute("curl([-y, x], x, y)").text, "2");
  assert.match(C.compute("curl([-y, x, 0], x, y, z)").latex, /pmatrix/);
  assert.match(C.compute("lap(x^2*y + sin(x), x, y)").text, /2y - 2/);
});

test("3D-график", () => {
  const surface = C.findCalc("plot3(sin(x)*cos(y), x, y, -3, 3, -3, 3)", 0);
  assert.ok(surface);
  assert.ok(surface.data.svg.startsWith("<svg"));
  assert.match(surface.data.svg, /<path/);
  assert.match(surface.data.text, /z: min = -0\.99/);

  const paraboloid = C.findCalc("= plot3(x^2 + y^2, x, y, -2, 2, -2, 2)", 0);
  assert.ok(paraboloid);
  assert.match(paraboloid.data.text, /max = 8/);
});

test("параметры в ОДУ и системах", () => {
  const ode = C.findCalc("#ode y' = -k*y, y(0) = 1, k = 2, x = 0..5", 0);
  assert.ok(ode);
  assert.match(ode.data.latex, /e\}\^\{-2x\}/);

  const decimal = C.findCalc("#ode y' = -k*y, y(0) = 1, k = 2.5, x = 0..5", 0);
  assert.ok(decimal);
  assert.match(decimal.data.latex, /-2\.5x/);

  const system = C.findCalc("#sys x' = -k*x, x(0) = 1, k = 3, t = 0..4", 0);
  assert.ok(system);
  assert.match(system.data.latex, /-3t/);

  const initial = C.findCalc("#ode y' = -y, y(0) = k, k = 2, x = 0..3", 0);
  assert.ok(initial);
  assert.match(initial.data.latex, /2\\mathrm/);
});

test("ряды Тейлора", () => {
  const sine = C.compute("series(sin(x), x, 0, 5)");
  assert.equal(sine.ok, true);
  assert.match(sine.latex, /\\frac\{1\}\{6\}/);
  assert.match(sine.latex, /x\^\{3\}/);
  assert.match(sine.latex, /x\^\{5\}/);
  assert.match(sine.latex, /\\mathcal\{O\}/);

  const geometric = C.compute("series(1/(1-x), x, 0, 3)");
  assert.match(geometric.latex, /1 \+ x/);
  assert.match(geometric.latex, /x\^\{3\}/);

  const cosine = C.compute("series(cos(x), x)");
  assert.match(cosine.latex, /\\frac\{1\}\{2\}/);
});

test("неравенства и интервалы", () => {
  const above = C.compute("solve(x^2 - 1 > 0, x)");
  assert.equal(above.ok, true);
  assert.match(above.latex, /\(-\\infty, -1\)/);
  assert.match(above.latex, /\(1, \\infty\)/);
  assert.ok(above.text.includes("∪"));

  const between = C.compute("solve(x^2 - 1 < 0, x)");
  assert.match(between.latex, /\(-1, 1\)/);

  const nonStrict = C.compute("solve(x^2 - 1 >= 0, x)");
  assert.match(nonStrict.latex, /\(-\\infty, -1\]/);
  assert.match(nonStrict.latex, /\[1, \\infty\)/);

  assert.match(C.compute("solve(x^2 > 0, x)").latex, /\(-\\infty, 0\)/);
  assert.match(C.compute("solve(x >= 2, x)").latex, /\[2, \\infty\)/);
  assert.match(C.compute("solve(x^2 + 1 > 0, x)").latex, /-\\infty, \\infty/);
  assert.equal(C.compute("solve(x^2 + 1 < 0, x)").text, "нет решений");

  // без знака «=» в сообщении и без указания переменной
  const natural = C.findCalc("solve(x^2 - 1 > 0, x)", 0);
  assert.ok(natural);
  assert.ok(natural.data.text.includes("∞"));
  assert.ok(C.compute("x^2 - 1 > 0").ok);

  // тригонометрия в пределах диапазона
  const trig = C.compute("solve(sin(x) >= 0, x, 0, 6.2832)");
  assert.match(trig.latex, /\[0, 3\.14159\]/);
});

test("пределы", () => {
  assert.equal(C.compute("limit(sin(x)/x, x, 0)").text, "1");
  assert.equal(C.compute("limit((x^2-1)/(x-1), x, 1)").text, "2");
  assert.equal(C.compute("limit((1+1/x)^x, x, inf)").text, "2.71828183");
  assert.equal(C.compute("limit(1/x, x, inf)").text, "0");
  assert.equal(C.compute("limit(1/x, x, 0)").ok, false);
  assert.equal(C.compute("limit(sin(1/x), x, 0)").ok, false);
});

test("численные суммы", () => {
  assert.equal(C.compute("sum(k^2, k, 1, 100)").text, "338350");
  assert.equal(C.compute("sum(1/k^2, k, 1, 1000)").ok, true);
  assert.equal(C.compute("sum([1,2,3])").text, "6");
  assert.equal(C.compute("sum(k, k, 1, 1.5)").ok, false);
});

test("комплексные числа", () => {
  assert.equal(C.compute("(1+i)(1-i)").text, "2");
  assert.equal(C.compute("i^2").text, "-1");
  assert.equal(C.compute("(1+i)^2").text, "2i");
  assert.match(C.compute("abs(1+2i)").text, /2\.236/);
  assert.match(C.compute("arg(i)").text, /1\.5707/);
  assert.equal(C.compute("Re(1+2i)").text, "1");
  assert.equal(C.compute("Im(1+2i)").text, "2");
  assert.equal(C.compute("conj(1+2i)").text, "1 - 2i");
  assert.equal(C.compute("e^(i*pi)").text, "-1");
  assert.equal(C.compute("sqrt(-1)").text, "i");
  assert.equal(C.compute("(1+2i)/(3-i)").text, "0.1 + 0.7i");
  assert.equal(C.findCalc("= 2+3i", 0).data.text, "2 + 3i");
});

test("функции и постоянные", () => {
  assert.equal(C.compute("sin(pi/2)").text, "1");
  assert.equal(C.compute("ln(e)").text, "1");
  assert.equal(C.compute("sqrt(16)").text, "4");
  assert.equal(C.compute("log10(1000)").text, "3");
  assert.equal(C.compute("max(2, 5)").text, "5");
  assert.ok(C.compute("hbar").ok);
  assert.equal(C.compute("hbar").text, "1.054572e-34");
});

test("символьная производная", () => {
  const linear = C.compute("diff(x^2, x)");
  assert.equal(linear.ok, true);
  assert.match(linear.latex, /2x/);

  const sine = C.compute("diff(sin(x), x)");
  assert.equal(sine.ok, true);
  assert.match(sine.latex, /cos/);

  const product = C.compute("diff(x^3, x)");
  assert.match(product.latex, /3/);
  assert.match(product.latex, /x\^\{2\}/);
});

test("численный интеграл", () => {
  assert.equal(C.compute("integrate(sin(x), x, 0, pi)").text, "2");
  assert.ok(Math.abs(Number(C.compute("integrate(x, x, 0, 1)").text) - 0.5) < 1e-9);
  // обратный порядок пределов меняет знак
  assert.ok(Number(C.compute("integrate(x, x, 1, 0)").text) < 0);
});

test("корни уравнения", () => {
  const quadratic = C.compute("solve(x^2 - 4x + 3, x)");
  assert.equal(quadratic.ok, true);
  assert.match(quadratic.text, /1/);
  assert.match(quadratic.text, /3/);

  // запись с «=» тоже понимается
  const withEquals = C.compute("solve(x^2 - 4x + 3 = 0, x)");
  assert.equal(withEquals.ok, true);

  const none = C.compute("solve(x^2 + 1, x)");
  assert.equal(none.ok, true);
  assert.match(none.text, /нет корней/);
});

test("экстремум функции", () => {
  const minimum = C.compute("min(sin(x), x, 0, 2pi)");
  assert.equal(minimum.ok, true);
  assert.match(minimum.text, /-1|−1/);
  const maximum = C.compute("max(sin(x), x, 0, 2pi)");
  assert.match(maximum.text, /1/);
});

test("ошибки не роняют вычисление", () => {
  assert.equal(C.compute("2 +").ok, false);
  assert.equal(C.compute("sin(").ok, false);
  assert.equal(C.compute("foo(2)").ok, false);
  assert.equal(C.compute("1/0").text, "Infinity");
});

test("строка-вычисление находится", () => {
  const candidate = C.findCalc("= 2 + 2", 0);
  assert.ok(candidate);
  assert.equal(candidate.id, "user-calc");
  assert.equal(candidate.data.expr, "= 2 + 2");
  assert.equal(candidate.data.text, "4");
  assert.equal(candidate.start, 0);
  assert.equal(candidate.end, 7);
});

test("вычисление ищется с начала строки", () => {
  const text = "текст\n   = 3*3\nещё текст";
  const candidate = C.findCalc(text, 0);
  assert.ok(candidate);
  assert.equal(candidate.data.text, "9");
  assert.equal(text.slice(candidate.start, candidate.end), "   = 3*3");
});

test("уравнение решается автоматически", () => {
  const candidate = C.findCalc("= x^2 - 4x + 3 = 0", 0);
  assert.ok(candidate);
  assert.match(candidate.data.text, /x = 1/);
  assert.match(candidate.data.text, /3/);

  // без переменной — понятная ошибка, строка остаётся текстом
  assert.equal(C.findCalc("= 2 + 2 = 4", 0), undefined);
});

test("теги #solve, #diff, #int, #eval", () => {
  const solve = C.findCalc("#solve x^2 - 4x + 3 = 0", 0);
  assert.ok(solve);
  assert.match(solve.data.text, /x = 1/);

  const diff = C.findCalc("#diff x^3", 0);
  assert.ok(diff);
  assert.match(diff.data.latex, /3/);

  const diffVar = C.findCalc("#diff x^3, x", 0);
  assert.ok(diffVar);
  assert.match(diffVar.data.latex, /3/);

  const integral = C.findCalc("#int sin(x), 0, pi", 0);
  assert.ok(integral);
  assert.equal(integral.data.text, "2");

  const value = C.findCalc("#eval 2^10", 0);
  assert.ok(value);
  assert.equal(value.data.text, "1024");
});

test("матрицы и линейная алгебра", () => {
  assert.equal(C.compute("det([[1,2],[3,4]])").text, "-2");
  assert.equal(C.compute("trace([[1,2],[3,4]])").text, "5");
  assert.equal(C.compute("det([[1,2],[2,4]])").text, "0");

  const inverse = C.compute("inv([[1,2],[3,4]])");
  assert.equal(inverse.ok, true);
  assert.match(inverse.latex, /\\begin\{pmatrix\}/);
  assert.match(inverse.text, /-2/);

  const eigen = C.compute("eig([[2,1],[1,2]])");
  assert.match(eigen.text, /1/);
  assert.match(eigen.text, /3/);

  const solved = C.compute("linsolve([[2,1],[1,-1]], [5,1])");
  assert.equal(solved.text, "x = 2, y = 1");
});

test("вырожденные и неподходящие матрицы остаются текстом", () => {
  assert.equal(C.findCalc("= inv([[1,2],[2,4]])", 0), undefined);
  assert.equal(C.findCalc("= det([[1,2,3],[4,5,6]])", 0), undefined);
  assert.equal(C.findCalc("= eig([[1,2,3],[4,5,6],[7,8,9]])", 0), undefined); // только 2×2
});

test("комплексные собственные значения", () => {
  const rotation = C.compute("eig([[0,-1],[1,0]])");
  assert.equal(rotation.ok, true);
  assert.equal(rotation.text, "λ = i, -i");

  const spiral = C.compute("eig([[1,-1],[1,1]])");
  assert.equal(spiral.text, "λ = 1 + i, 1 - i");

  const real = C.compute("eig([[2,1],[1,2]])");
  assert.equal(real.text, "λ = 1, 3");
});

test("естественный ввод без знака =", () => {
  const fit = C.findCalc("linfit([1,2,3], [2.1,3.9,6.1])", 0);
  assert.ok(fit);
  assert.match(fit.data.text, /2x/);
  assert.match(fit.data.text, /r²/);

  assert.equal(C.findCalc("det([[1,2],[3,4]])", 0).data.text, "-2");
  assert.equal(C.findCalc("mean([1,2,3,4])", 0).data.text, "2.5");

  // проза и неизвестные функции не трогаются
  assert.equal(C.findCalc("sin(x) + 1", 0), undefined);
  assert.equal(C.findCalc("обычный текст", 0), undefined);
});

test("статистика по данным", () => {
  assert.equal(C.compute("mean([1,2,3,4])").text, "2.5");
  assert.equal(C.compute("median([1,2,3,4])").text, "2.5");
  assert.equal(C.compute("sum([1,2,3,4])").text, "10");
  assert.equal(C.compute("var([1,2,3,4])").text, "1.25");
  assert.match(C.compute("std([1,2,3,4])").text, /1\.118/);

  const fit = C.compute("linfit([1,2,3], [2.1,3.9,6.1])");
  assert.match(fit.text, /2x/);
  assert.match(fit.text, /r²/);
  assert.match(fit.latex, /r\^2/);

  const corr = C.compute("corr([1,2,3], [2.1,3.9,6.1])");
  assert.match(corr.text, /0\.998/);

  // ошибки не ломают сообщение
  assert.equal(C.findCalc("= mean([])", 0), undefined);
  assert.equal(C.findCalc("= linfit([1,1], [2,3])", 0), undefined);
});

test("единицы и конверсии", () => {
  const joules = C.findCalc("= 5 eV -> J", 0);
  assert.ok(joules);
  assert.match(joules.data.text, /8\.01/);
  assert.match(joules.data.text, / J$/);

  const length = C.findCalc("= 1.2 nm -> m", 0);
  assert.ok(length);
  assert.match(length.data.text, /1\.2/);

  const photon = C.findCalc("= h*c/(500 nm) -> eV", 0);
  assert.ok(photon);
  assert.match(photon.data.text, /2\.47/);

  const thermal = C.findCalc("#eval kB*300 K -> meV", 0);
  assert.ok(thermal);
  assert.match(thermal.data.text, /25\.8/);

  const force = C.findCalc("= 2.5 kg*9.81 m/s^2 -> N", 0);
  assert.ok(force);
  assert.match(force.data.text, /24\.5/);
});

test("несовместимые размерности остаются текстом", () => {
  assert.equal(C.findCalc("= 5 eV -> m", 0), undefined);
  assert.equal(C.findCalc("= 3 m + 2 s", 0), undefined);
  assert.equal(C.findCalc("= sin(2 m)", 0), undefined);
});

test("инлайн-график", () => {
  const sine = C.findCalc("= plot(sin(x), x, 0, 6.2832)", 0);
  assert.ok(sine);
  assert.ok(sine.data.svg.startsWith("<svg"));
  assert.match(sine.data.svg, /<path/);
  assert.match(sine.data.text, /min = -1/);
  assert.match(sine.data.text, /max = 1/);

  const parabola = C.findCalc("#plot x^2, -1, 1", 0);
  assert.ok(parabola);
  assert.match(parabola.data.text, /max = 1/);
  assert.match(parabola.data.text, /min = 0/);
});

test("битая постановка графика остаётся текстом", () => {
  assert.equal(C.findCalc("= plot(sin, 0, 1)", 0), undefined);
  assert.equal(C.findCalc("= plot(sin(x), 1, 1)", 0), undefined);
});

test("ОДУ первого порядка", () => {
  const growth = C.findCalc("#ode y' = y, y(0) = 1, x = 0..2", 0);
  assert.ok(growth);
  assert.match(growth.data.latex, /\\mathrm\{e\}\^\{x\}/); // e^x

  const decay = C.findCalc("#ode y' = -y, y(0) = 1, x = 0..5", 0);
  assert.ok(decay);
  assert.match(decay.data.latex, /\\mathrm\{e\}\^\{-x\}/);

  // численная таблица — по флагу numeric
  const table = C.findCalc("#ode y' = y, y(0) = 1, x = 0..2, numeric", 0);
  assert.match(table.data.text, /y\(2\) = 7\.389/); // e^2
  assert.match(table.data.table, /\\begin\{array\}/);
  assert.match(table.data.latex, /\\mathrm\{e\}\^\{x\}/); // функция остаётся
});

test("ОДУ второго порядка: гармонический осциллятор", () => {
  const oscillator = C.findCalc("#ode y'' = -y, y(0) = 1, y'(0) = 0, x = 0..6.2832", 0);
  assert.ok(oscillator);
  assert.match(oscillator.data.latex, /\\cos/); // y = cos x

  const table = C.findCalc("#ode y'' = -y, y(0) = 1, y'(0) = 0, x = 0..6.2832, numeric", 0);
  assert.match(table.data.text, /y\(3\.1416\) = -1/); // y(pi) = -1
  assert.match(table.data.text, /y\(6\.2832\) = 0\.999/); // y(2pi) ≈ 1
});

test("ОДУ с затуханием", () => {
  const damped = C.findCalc("#ode y'' = -y - 0.2y', y(0) = 1, y'(0) = 0, x = 0..10", 0);
  assert.ok(damped);
  assert.match(damped.data.latex, /\\mathrm\{e\}/);
  assert.match(damped.data.latex, /\\sin/);

  const table = C.findCalc("#ode y'' = -y - 0.2y', y(0) = 1, y'(0) = 0, x = 0..10, numeric", 0);
  const values = table.data.text.match(/y\([^)]*\) = (-?[\d.]+)/g);
  assert.ok(values.length >= 5);
});

test("аналитическое решение линейных ОДУ", () => {
  const oscillator = C.findCalc("#ode y'' = -y, y(0) = 1, y'(0) = 0, x = 0..6.2832", 0);
  assert.ok(oscillator);
  assert.match(oscillator.data.latex, /\\cos/);
  assert.match(oscillator.data.latex, /y\\left\(x\\right\)/);

  const damped = C.findCalc("#ode y'' = -y - 0.2y', y(0) = 1, y'(0) = 0, x = 0..10", 0);
  assert.match(damped.data.latex, /\\mathrm\{e\}\^\{-0\.1x\}/);
  assert.match(damped.data.latex, /\\sin/);

  const growth = C.findCalc("#ode y' = y, y(0) = 1, x = 0..2", 0);
  assert.match(growth.data.latex, /\\mathrm\{e\}\^\{x\}/);

  const forced = C.findCalc("#ode y' = -0.5y + 2, y(0) = 0, x = 0..5", 0);
  assert.match(forced.data.text, /\+ 4/);

  // numeric — по-прежнему таблица, нелинейное — тоже
  const numeric = C.findCalc("#ode y'' = -y, y(0) = 1, y'(0) = 0, x = 0..6.2832, numeric", 0);
  assert.match(numeric.data.table, /begin\{array\}/);
  assert.match(numeric.data.latex, /\\cos/); // формула остаётся
  const pendulum = C.findCalc("#ode y'' = -sin(y), y(0) = 1, y'(0) = 0, x = 0..6.28", 0);
  assert.match(pendulum.data.table, /begin\{array\}/);
  assert.equal(pendulum.data.latex, ""); // аналитики нет
});

test("ОДУ можно рисовать графиком", () => {
  const growth = C.findCalc("#ode y' = y, y(0) = 1, x = 0..2, plot", 0);
  assert.ok(growth);
  assert.ok(growth.data.svg.startsWith("<svg"));
  assert.match(growth.data.svg, /<path/);
  assert.match(growth.data.text, /min = 1/);
  assert.match(growth.data.text, /max = 7\.389/);

  const oscillator = C.findCalc("#ode y'' = -y, y(0) = 1, y'(0) = 0, x = 0..6.2832, plot", 0);
  assert.ok(oscillator);
  assert.ok(oscillator.data.svg.length > 0);
  assert.match(oscillator.data.text, /min = -1/);
});

test("вынуждающая сила и резонанс", () => {
  const forced = C.findCalc("#ode y'' = -y + sin(3x), y(0) = 0, y'(0) = 0, x = 0..10", 0);
  assert.ok(forced);
  assert.match(forced.data.latex, /\\sin\\left\(3x\\right\)/);
  assert.match(forced.data.latex, /0\.125/);

  const resonance = C.findCalc("#ode y'' = -y + sin(x), y(0) = 0, y'(0) = 0, x = 0..20", 0);
  assert.ok(resonance);
  assert.match(resonance.data.latex, /x\\cos/); // резонансное нарастание

  const damped = C.findCalc("#ode y'' = -y - 0.2y' + sin(3x), y(0) = 0, y'(0) = 0, x = 0..10", 0);
  assert.ok(damped);
  assert.match(damped.data.latex, /\\mathrm\{e\}/);
});

test("системы ОДУ: аналитическое решение", () => {
  const decay = C.findCalc("#sys x' = -2x, x(0) = 1, t = 0..5", 0);
  assert.ok(decay);
  assert.match(decay.data.latex, /e\}\^\{-2t\}/);
  assert.match(decay.data.text, /e\^\(-2t\)/);

  const oscillator = C.findCalc("#sys x' = y, y' = -x, x(0) = 1, y(0) = 0, t = 0..6.2832", 0);
  assert.ok(oscillator);
  assert.match(oscillator.data.latex, /\\cos/); // x = cos t
  assert.match(oscillator.data.latex, /\\sin/); // y = sin t

  // связанные осцилляторы: релаксация к 0.5
  const coupled = C.findCalc("#sys x' = -x + y, y' = x - y, x(0) = 1, y(0) = 0, t = 0..10", 0);
  assert.match(coupled.data.latex, /0\.5/);

  // затухающая спираль: e^{-0.1t}(cos t, sin t)
  const damped = C.findCalc("#sys x' = -0.1x - y, y' = x - 0.1y, x(0) = 1, y(0) = 0, t = 0..6.28", 0);
  assert.match(damped.data.text, /e\^\(-0\.1t\)/);
});

test("системы ОДУ: численная таблица и график", () => {
  const numeric = C.findCalc("#sys x' = y, y' = -x, x(0) = 1, y(0) = 0, t = 0..6.2832, numeric, plot", 0);
  assert.ok(numeric);
  assert.ok(numeric.data.svg.startsWith("<svg"));
  assert.match(numeric.data.svg, /stroke-dasharray/); // вторая кривая пунктиром
  assert.match(numeric.data.table, /y &/);
  assert.match(numeric.data.latex, /\\cos/); // формула остаётся

  // нелинейная система — только таблица
  const nonlinear = C.findCalc("#sys x' = -y, y' = -sin(x), x(0) = 1, y(0) = 0, t = 0..10", 0);
  assert.equal(nonlinear.data.latex, "");
  assert.match(nonlinear.data.table, /x &/);
});

test("системы ОДУ: ошибки остаются текстом", () => {
  assert.equal(C.findCalc("#sys x' = -x, t = 0..5", 0), undefined); // нет НУ
  assert.equal(C.findCalc("#sys x' = -x, x(0) = 1, y(0) = 0, t = 0..5", 0), undefined); // лишнее НУ
  assert.equal(C.findCalc("#sys x' = -x, x(0) = 1, t = 2..5", 0), undefined); // диапазон не с t0
});

test("численная таблица вместе с графиком", () => {
  const combined = C.findCalc("#ode y'' = -y, y(0) = 1, y'(0) = 0, x = 0..6.2832, numeric, plot", 0);
  assert.ok(combined);
  assert.ok(combined.data.svg.startsWith("<svg"));
  assert.match(combined.data.table, /\\begin\{array\}/);
  assert.match(combined.data.latex, /\\cos/); // функция + таблица + график
  assert.match(combined.data.text, /min = -1/);
});

test("ОДУ без начальных условий — общее решение", () => {
  const first = C.findCalc("#ode y' = -y", 0);
  assert.ok(first);
  assert.match(first.data.latex, /C_1/);
  assert.match(first.data.latex, /e\}\^\{-x\}/);

  const second = C.findCalc("#ode y'' = -y", 0);
  assert.ok(second);
  assert.match(second.data.latex, /C_1\\cos/);
  assert.match(second.data.latex, /C_2\\sin/);

  // с флагами нужны начальные условия
  assert.equal(C.findCalc("#ode y'' = -y, plot", 0), undefined);
});

test("ОДУ: терпимость к записи", () => {
  // бэктик вместо апострофа
  const backtick = C.findCalc("#ode y` = -y", 0);
  assert.ok(backtick);
  assert.match(backtick.data.latex, /C_1/);

  // точка с пробелом вместо запятой
  const dotted = C.findCalc("#ode y' = -1. y(0)=1, x=0..5", 0);
  assert.ok(dotted);
  assert.match(dotted.data.latex, /1 - x/);
});

test("ОДУ: неправильные условия остаются текстом", () => {
  assert.equal(C.findCalc("#ode y'' = -y, y(0) = 1, x = 0..5", 0), undefined); // нет y'(0)
  assert.equal(C.findCalc("#ode y'' = -y, y(0) = 1, x = 0..5", 0), undefined); // нет y'(0)
  assert.equal(C.findCalc("#ode y' = y, y(0) = 1, x = 2..5", 0), undefined); // диапазон не с x0
  assert.equal(C.findCalc("#ode y' = y, y(0) = 1, x = 5..0", 0), undefined); // конец меньше начала
});

test("неизвестные теги не трогаются", () => {
  assert.equal(C.findCalc("#тег 2+2", 0), undefined);
  assert.equal(C.findCalc("#foo 2+2", 0), undefined);
  assert.equal(C.findCalc("#solve", 0), undefined);
  assert.equal(C.findCalc("#int sin(x), 0", 0), undefined);
});

test("обычное равенство не считается вычислением", () => {
  assert.equal(C.findCalc("x = 2", 0), undefined);
  assert.equal(C.findCalc("== 2", 0), undefined);
  assert.equal(C.findCalc("2 = 2", 0), undefined);
});

test("неразборное выражение остаётся текстом", () => {
  assert.equal(C.findCalc("= 2 +", 0), undefined);
  assert.equal(C.findCalc("= foo(2)", 0), undefined);
});

test("несколько вычислений подряд", () => {
  const text = "= 1+1\n= 2+2";
  const first = C.findCalc(text, 0);
  assert.equal(first.data.text, "2");
  const second = C.findCalc(text, first.end);
  assert.ok(second);
  assert.equal(second.data.text, "4");
  assert.equal(C.findCalc(text, second.end), undefined);
});

test("результат пригоден для KaTeX", () => {
  const diff = C.compute("diff(x^2, x)");
  assert.match(diff.latex, /^[\\a-zA-Z0-9^{}() +\-*.,=]+$/);
  const roots = C.compute("solve(x^2 - 4x + 3, x)");
  assert.match(roots.latex, /^x = /);
});
