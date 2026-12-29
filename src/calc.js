/**
 * Вычислительный движок `dsh-math`: разбор выражений и научные операции.
 *
 * Плагин превращает строку, начинающуюся с `=`, в результат прямо в сообщении:
 *
 *     = 2 + 2                     → 4
 *     = sin(pi/2)                 → 1
 *     = hbar                      → 1.0546e-34  (постоянная, СИ)
 *     = diff(x^3, x)              → 3x²           (символьная производная)
 *     = integrate(sin(x), x, 0, pi) → 2          (численный интеграл)
 *     = solve(x^2 - 4x + 3, x)    → x = 1, 3     (корни)
 *     = min(sin(x), x, 0, 2pi)    → −1          (минимум функции)
 *
 * Файл без DOM и React: парсер, вычислитель, символьное дифференцирование,
 * численные методы и перевод в LaTeX. Тестируется в node.
 */
(function (root) {
  "use strict";

  /** Физические постоянные в СИ; значения — CODATA 2018. */
  var CONSTANTS = {
    i: { re: 0, im: 1 },
    inf: Infinity,
    pi: Math.PI,
    tau: 2 * Math.PI,
    e: Math.E,
    phi: (1 + Math.sqrt(5)) / 2,
    hbar: 1.054571817e-34,
    h: 6.62607015e-34,
    c: 299792458,
    kB: 1.380649e-23,
    NA: 6.02214076e23,
    R: 8.314462618,
    me: 9.1093837015e-31,
    mp: 1.67262192369e-27,
    eps0: 8.8541878128e-12,
    mu0: 1.25663706212e-6,
    G: 6.6743e-11,
    g: 9.80665,
    inf: Infinity,
  };

  /** Греческие имена переменных в LaTeX. */
  var GREEK_TEX = {
    alpha: "\\alpha", beta: "\\beta", gamma: "\\gamma", delta: "\\delta",
    epsilon: "\\varepsilon", zeta: "\\zeta", eta: "\\eta", theta: "\\theta",
    iota: "\\iota", kappa: "\\kappa", lambda: "\\lambda", mu: "\\mu",
    nu: "\\nu", xi: "\\xi", omicron: "o", pi: "\\pi", rho: "\\rho",
    sigma: "\\sigma", tau: "\\tau", upsilon: "\\upsilon", phi: "\\varphi",
    chi: "\\chi", psi: "\\psi", omega: "\\omega",
    Gamma: "\\Gamma", Delta: "\\Delta", Theta: "\\Theta", Lambda: "\\Lambda",
    Xi: "\\Xi", Pi: "\\Pi", Sigma: "\\Sigma", Upsilon: "\\Upsilon",
    Phi: "\\Phi", Psi: "\\Psi", Omega: "\\Omega",
  };

  /** LaTeX-имена постоянных для результата. */
  var CONSTANT_TEX = {
    pi: "\\pi",
    tau: "2\\pi",
    e: "e",
    phi: "\\varphi",
    hbar: "\\hbar",
    h: "h",
    c: "c",
    kB: "k_B",
    NA: "N_A",
    R: "R",
    me: "m_e",
    mp: "m_p",
    eps0: "\\varepsilon_0",
    mu0: "\\mu_0",
    G: "G",
    g: "g",
  };

  /** Обычные функции одного-двух аргументов. */
  var FUNCS = {
    sin: Math.sin,
    cos: Math.cos,
    tan: Math.tan,
    asin: Math.asin,
    acos: Math.acos,
    atan: Math.atan,
    atan2: Math.atan2,
    sinh: Math.sinh,
    cosh: Math.cosh,
    tanh: Math.tanh,
    exp: Math.exp,
    ln: Math.log,
    log: Math.log,
    log10: Math.log10,
    log2: Math.log2,
    sqrt: Math.sqrt,
    abs: Math.abs,
    sign: Math.sign,
    floor: Math.floor,
    ceil: Math.ceil,
    round: Math.round,
    hypot: Math.hypot,
    arg: function (value) {
      return value >= 0 ? 0 : Math.PI;
    },
    Re: function (value) {
      return value;
    },
    Im: function () {
      return 0;
    },
    conj: function (value) {
      return value;
    },
    pow: Math.pow,
  };

  /** Производные этих функций — для символьного дифференцирования. */
  var DERIVATIVES = {
    sin: function (u, du) {
      return call("cos", [u]);
    },
    cos: function (u, du) {
      return neg(call("sin", [u]));
    },
    tan: function (u, du) {
      return div(du, pow(call("cos", [u]), num(2)));
    },
    exp: function (u, du) {
      return mul(du, call("exp", [u]));
    },
    ln: function (u, du) {
      return div(du, u);
    },
    log: function (u, du) {
      return div(du, u);
    },
    sqrt: function (u, du) {
      return div(du, mul(num(2), call("sqrt", [u])));
    },
    sinh: function (u, du) {
      return mul(du, call("cosh", [u]));
    },
    cosh: function (u, du) {
      return mul(du, call("sinh", [u]));
    },
    tanh: function (u, du) {
      return div(du, pow(call("cosh", [u]), num(2)));
    },
    abs: function (u, du) {
      return mul(call("sign", [u]), du);
    },
  };

  // ------------------------------------------------------------------ AST
  function num(value) {
    return { type: "num", value: value };
  }
  function cnst(name) {
    return { type: "const", name: name };
  }
  function variable(name) {
    return { type: "var", name: name };
  }
  function un(op, a) {
    return { type: "un", op: op, a: a };
  }
  function bin(op, l, r) {
    return { type: "bin", op: op, l: l, r: r };
  }
  function call(name, args) {
    return { type: "call", name: name, args: args };
  }
  function eq(l, r) {
    return { type: "eq", l: l, r: r };
  }
  function neg(a) {
    return un("-", a);
  }
  function add(l, r) {
    return bin("+", l, r);
  }
  function sub(l, r) {
    return bin("-", l, r);
  }
  function mul(l, r) {
    return bin("*", l, r);
  }
  function div(l, r) {
    return bin("/", l, r);
  }
  function pow(l, r) {
    return bin("^", l, r);
  }

  // ------------------------------------------------------------- токенайзер
  var NUMBER = /^(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/;
  var NAME = /^[A-Za-z_][A-Za-z0-9_]*/;

  /** Разбить строку на токены `{ type, value }`. */
  function tokenize(source) {
    var tokens = [];
    var i = 0;
    var text = String(source);

    while (i < text.length) {
      var rest = text.slice(i);
      if (/^\s+/.test(rest)) {
        i += /^\s+/.exec(rest)[0].length;
        continue;
      }

      var number = NUMBER.exec(rest);
      if (number !== null) {
        tokens.push({ type: "num", value: Number(number[0]) });
        i += number[0].length;
        continue;
      }

      var name = NAME.exec(rest);
      if (name !== null) {
        tokens.push({ type: "name", value: name[0] });
        i += name[0].length;
        continue;
      }

      var ch = text[i];
      if ("+-*/^%!(),=[]<>".indexOf(ch) !== -1) {
        var twoChar = text.slice(i, i + 2);
        if (twoChar === ">=" || twoChar === "<=") {
          tokens.push({ type: "op", value: twoChar });
          i += 2;
          continue;
        }
        tokens.push({ type: "op", value: ch });
        i += 1;
        continue;
      }

      throw new Error("неизвестный символ: " + ch);
    }

    return tokens;
  }

  // --------------------------------------------------------------- парсер
  function Parser(tokens) {
    this.tokens = tokens;
    this.pos = 0;
  }

  Parser.prototype.peek = function () {
    return this.tokens[this.pos] || null;
  };

  Parser.prototype.next = function () {
    var token = this.tokens[this.pos];
    this.pos += 1;
    return token;
  };

  Parser.prototype.expect = function (value) {
    var token = this.next();
    if (token === null || token.value !== value) {
      throw new Error("ожидалось «" + value + "»");
    }
    return token;
  };

  /** Начинается ли следующий токен с первичного выражения (для неявного умножения). */
  Parser.prototype.startsPrimary = function () {
    var token = this.peek();
    if (token === null) return false;
    return token.type === "num" || token.type === "name" ||
      (token.type === "op" && token.value === "(");
  };

  Parser.prototype.parse = function () {
    var expression = this.parseEquality();
    if (this.peek() !== null) {
      throw new Error("лишние символы");
    }
    return expression;
  };

  Parser.prototype.parseEquality = function () {
    var left = this.parseAdditive();
    var token = this.peek();
    if (token !== null && token.value === "=") {
      this.next();
      return eq(left, this.parseAdditive());
    }
    if (token !== null && (token.value === "<" || token.value === ">" ||
        token.value === "<=" || token.value === ">=")) {
      this.next();
      return { type: "cmp", op: token.value, l: left, r: this.parseAdditive() };
    }
    return left;
  };

  Parser.prototype.parseAdditive = function () {
    var node = this.parseMultiplicative();
    while (this.peek() !== null && (this.peek().value === "+" || this.peek().value === "-")) {
      var op = this.next().value;
      node = bin(op, node, this.parseMultiplicative());
    }
    return node;
  };

  Parser.prototype.parseMultiplicative = function () {
    var node = this.parseUnary();
    while (true) {
      var token = this.peek();
      if (token !== null && (token.value === "*" || token.value === "/" || token.value === "%")) {
        this.next();
        node = bin(token.value, node, this.parseUnary());
        continue;
      }
      // неявное умножение: 2x, 2(3+4), 3sin(x), (a+b)(a-b)
      if (this.startsPrimary()) {
        node = mul(node, this.parseUnary());
        continue;
      }
      return node;
    }
  };

  Parser.prototype.parseUnary = function () {
    var token = this.peek();
    if (token !== null && (token.value === "+" || token.value === "-")) {
      this.next();
      return un(token.value, this.parseUnary());
    }
    return this.parsePower();
  };

  Parser.prototype.parsePower = function () {
    var base = this.parsePostfix();
    if (this.peek() !== null && this.peek().value === "^") {
      this.next();
      return pow(base, this.parseUnary());
    }
    return base;
  };

  Parser.prototype.parsePostfix = function () {
    var node = this.parsePrimary();
    while (this.peek() !== null && this.peek().value === "!") {
      this.next();
      node = call("factorial", [node]);
    }
    return node;
  };

  Parser.prototype.parsePrimary = function () {
    var token = this.next();
    if (token === null) throw new Error("неожиданный конец выражения");

    if (token.type === "num") return num(token.value);

    if (token.type === "name") {
      var name = token.value;
      if (this.peek() !== null && this.peek().value === "(") {
        this.next();
        var args = [];
        if (this.peek() !== null && this.peek().value === ")") {
          this.next();
          return call(name, args);
        }
        args.push(this.parseEquality());
        while (this.peek() !== null && this.peek().value === ",") {
          this.next();
          args.push(this.parseEquality());
        }
        this.expect(")");
        return call(name, args);
      }
      if (Object.prototype.hasOwnProperty.call(CONSTANTS, name)) return cnst(name);
      return variable(name);
    }

    if (token.value === "(") {
      var inner = this.parseEquality();
      this.expect(")");
      return inner;
    }

    if (token.value === "[") {
      // [[1,2],[3,4]] — матрица; [1,2] — вектор-строка.
      if (this.peek() !== null && this.peek().value === "[") {
        var rows = [];
        while (true) {
          this.expect("[");
          var row = [this.parseEquality()];
          while (this.peek() !== null && this.peek().value === ",") {
            this.next();
            row.push(this.parseEquality());
          }
          this.expect("]");
          rows.push(row);
          if (this.peek() !== null && this.peek().value === ",") {
            this.next();
            continue;
          }
          break;
        }
        this.expect("]");
        return { type: "matrix", rows: rows };
      }
      var vector = [this.parseEquality()];
      while (this.peek() !== null && this.peek().value === ",") {
        this.next();
        vector.push(this.parseEquality());
      }
      this.expect("]");
      return { type: "vector", items: vector };
    }

    throw new Error("неожиданный токен «" + token.value + "»");
  };

  /** Разобрать строку в AST. */
  function parse(source) {
    return new Parser(tokenize(source)).parse();
  }

  /** История численных результатов (в пределах одного сообщения): ans, ans1, … */
  var HISTORY = [];

  function historyValueOf(name) {
    if (name === "ans") return HISTORY.length > 0 ? HISTORY[0] : void 0;
    var match = /^ans(\d+)$/.exec(name);
    if (match === null) return void 0;
    var index = Number(match[1]) - 1;
    return index >= 0 && index < HISTORY.length ? HISTORY[index] : void 0;
  }

  // ---------------------------------------------------------- комплексные
  function isComplex(value) {
    return value !== null && typeof value === "object" &&
      typeof value.re === "number" && typeof value.im === "number";
  }

  function toComplex(value) {
    return isComplex(value) ? value : { re: value, im: 0 };
  }

  function cAdd(a, b) {
    return { re: a.re + b.re, im: a.im + b.im };
  }

  function cSub(a, b) {
    return { re: a.re - b.re, im: a.im - b.im };
  }

  function cMul(a, b) {
    return { re: a.re * b.re - a.im * b.im, im: a.re * b.im + a.im * b.re };
  }

  function cDiv(a, b) {
    var denominator = b.re * b.re + b.im * b.im;
    return {
      re: (a.re * b.re + a.im * b.im) / denominator,
      im: (a.im * b.re - a.re * b.im) / denominator,
    };
  }

  function cExp(a) {
    var size = Math.exp(a.re);
    return { re: size * Math.cos(a.im), im: size * Math.sin(a.im) };
  }

  function cLog(a) {
    return { re: Math.log(Math.hypot(a.re, a.im)), im: Math.atan2(a.im, a.re) };
  }

  function cPow(a, b) {
    if (a.re === 0 && a.im === 0) {
      if (b.re === 0 && b.im === 0) return { re: 1, im: 0 };
      return { re: 0, im: 0 };
    }
    return cExp(cMul(b, cLog(a)));
  }

  function cSqrt(a) {
    return cPow(a, { re: 0.5, im: 0 });
  }

  /** Формула комплексного числа: `1 - 2i`, `i`, `-3i`, `0`. */
  function formatComplex(value) {
    var real = Math.abs(value.re) < 1e-12 ? 0 : value.re;
    var imaginary = Math.abs(value.im) < 1e-12 ? 0 : value.im;
    if (imaginary === 0) return formatNumber(real);
    var text = formatNumber(Math.abs(imaginary));
    var imaginaryText = (text === "1" ? "" : text) + "i";
    if (real === 0) return (imaginary < 0 ? "-" : "") + imaginaryText;
    return formatNumber(real) + (imaginary < 0 ? " - " : " + ") + imaginaryText;
  }

  function complexFunction(name, args) {
    var z = toComplex(args[0]);
    switch (name) {
      case "sin":
        return { re: Math.sin(z.re) * Math.cosh(z.im), im: Math.cos(z.re) * Math.sinh(z.im) };
      case "cos":
        return { re: Math.cos(z.re) * Math.cosh(z.im), im: -Math.sin(z.re) * Math.sinh(z.im) };
      case "tan":
        return cDiv(complexFunction("sin", [z]), complexFunction("cos", [z]));
      case "sinh":
        return { re: Math.sinh(z.re) * Math.cos(z.im), im: Math.cosh(z.re) * Math.sin(z.im) };
      case "cosh":
        return { re: Math.cosh(z.re) * Math.cos(z.im), im: Math.sinh(z.re) * Math.sin(z.im) };
      case "tanh":
        return cDiv(complexFunction("sinh", [z]), complexFunction("cosh", [z]));
      case "exp":
        return cExp(z);
      case "ln":
      case "log":
        return cLog(z);
      case "log10":
        return cDiv(cLog(z), { re: Math.LN10, im: 0 });
      case "log2":
        return cDiv(cLog(z), { re: Math.LN2, im: 0 });
      case "sqrt":
        return cSqrt(z);
      case "abs":
        return Math.hypot(z.re, z.im);
      case "arg":
        return Math.atan2(z.im, z.re);
      case "Re":
        return z.re;
      case "Im":
        return z.im;
      case "conj":
        return { re: z.re, im: -z.im };
      case "pow":
        return cPow(toComplex(args[0]), toComplex(args[1]));
      default:
        throw new Error("функция " + name + " не поддерживается для комплексных чисел");
    }
  }

  function complexBinary(op, a, b) {
    if (op === "+") return cAdd(a, b);
    if (op === "-") return cSub(a, b);
    if (op === "*") return cMul(a, b);
    if (op === "/") return cDiv(a, b);
    if (op === "^") return cPow(a, b);
    throw new Error("операция " + op + " не определена для комплексных чисел");
  }

  // ------------------------------------------------------------ вычисление
  function factorial(n) {
    if (n < 0 || Math.abs(n - Math.round(n)) > 1e-9) throw new Error("факториал: нужно целое ≥ 0");
    if (n > 170) return Infinity;
    var result = 1;
    for (var i = 2; i <= Math.round(n); i += 1) result *= i;
    return result;
  }

  function evaluateArgs(args, vars) {
    return args.map(function (arg) {
      return evaluate(arg, vars);
    });
  }

  function isVar(node, name) {
    return node !== null && node.type === "var" && (name === void 0 || node.name === name);
  }

  function requireVar(node, where) {
    if (!isVar(node)) throw new Error(where + ": второй аргумент должен быть переменной");
    return node.name;
  }

  function functionOf(node, name) {
    return function (x) {
      var scope = Object.assign({}, {});
      scope[name] = x;
      return evaluate(node, scope);
    };
  }

  /** Численное значение AST. */
  function evaluate(node, vars) {
    vars = vars || {};
    switch (node.type) {
      case "num":
        return node.value;
      case "const":
        return CONSTANTS[node.name];
      case "var":
        if (Object.prototype.hasOwnProperty.call(vars, node.name)) return vars[node.name];
        var fromHistory = historyValueOf(node.name);
        if (fromHistory !== void 0) return fromHistory;
        throw new Error("неизвестная переменная: " + node.name);
      case "un": {
        var operand = evaluate(node.a, vars);
        if (node.op !== "-") return operand;
        return isComplex(operand) ? { re: -operand.re, im: -operand.im } : -operand;
      }
      case "bin":
        return evaluateBinary(node, vars);
      case "eq":
        throw new Error("«=» допустимо только внутри solve");
      case "cmp":
        throw new Error("неравенство допустимо только внутри solve");
      case "call":
        return evaluateCall(node, vars);
      case "matrix":
        return node.rows.map(function (row) {
          return row.map(function (cell) {
            return evaluate(cell, vars);
          });
        });
      case "vector":
        return node.items.map(function (item) {
          return evaluate(item, vars);
        });
      default:
        throw new Error("неизвестный узел выражения");
    }
  }

  function evaluateBinary(node, vars) {
    var left = evaluate(node.l, vars);
    var right = evaluate(node.r, vars);
    if (isComplex(left) || isComplex(right)) return complexBinary(node.op, toComplex(left), toComplex(right));
    switch (node.op) {
      case "+":
        return left + right;
      case "-":
        return left - right;
      case "*":
        return left * right;
      case "/":
        return left / right;
      case "%":
        return left % right;
      case "^":
        return Math.pow(left, right);
      default:
        throw new Error("неизвестная операция: " + node.op);
    }
  }

  function evaluateCall(node, vars) {
    var name = node.name;
    var args = node.args;

    if (name === "diff") {
      if (args.length !== 2) throw new Error("diff(expr, x)");
      var dv = requireVar(args[1], "diff");
      return { symbolic: toLatex(simplify(differentiate(args[0], dv))) };
    }

    if (name === "integrate") {
      if (args.length !== 4) throw new Error("integrate(expr, x, a, b)");
      var iv = requireVar(args[1], "integrate");
      var a = evaluate(args[2], vars);
      var b = evaluate(args[3], vars);
      return { value: integrateNumeric(functionOf(args[0], iv), a, b) };
    }

    if (name === "solve") {
      if (args[0].type === "cmp") {
        var cmpVar;
        var cmpFrom = null;
        var cmpTo = null;
        if (args.length >= 2 && isVar(args[1])) {
          cmpVar = args[1].name;
          if (args.length > 2) cmpFrom = evaluate(args[2], vars);
          if (args.length > 3) cmpTo = evaluate(args[3], vars);
        } else {
          cmpVar = soloVariable(sub(args[0].l, args[0].r), "solve");
          if (args.length > 1) cmpFrom = evaluate(args[1], vars);
          if (args.length > 2) cmpTo = evaluate(args[2], vars);
        }
        return { solutionSet: inequalitySolution(args[0], cmpVar, cmpFrom, cmpTo) };
      }
      var target = args[0].type === "eq" ? sub(args[0].l, args[0].r) : args[0];
      var sv;
      var from = -100;
      var to = 100;
      if (args.length >= 2 && isVar(args[1])) {
        sv = args[1].name;
        if (args.length > 2) from = evaluate(args[2], vars);
        if (args.length > 3) to = evaluate(args[3], vars);
      } else {
        // переменная не указана — берём единственную из выражения
        sv = soloVariable(target, "solve");
        if (args.length > 1) from = evaluate(args[1], vars);
        if (args.length > 2) to = evaluate(args[2], vars);
      }
      return { roots: solveNumeric(functionOf(target, sv), from, to), name: sv };
    }

    if ((name === "min" || name === "max") && args.length === 4 && isVar(args[1])) {
      var mv = requireVar(args[1], name);
      var mFrom = evaluate(args[2], vars);
      var mTo = evaluate(args[3], vars);
      var found = extremumNumeric(functionOf(args[0], mv), mFrom, mTo, name === "max");
      return { value: found.value, at: found.at };
    }

    if (name === "min" || name === "max") {
      var values = evaluateArgs(args, vars);
      return name === "min" ? Math.min.apply(null, values) : Math.max.apply(null, values);
    }

    if (name === "det" || name === "inv" || name === "trace" || name === "transpose" ||
        name === "eig" || name === "linsolve") {
      return matrixOperation(name, args, vars);
    }

    if (name === "grad" || name === "div" || name === "curl" || name === "lap") {
      return vectorCalculus(name, args);
    }

    if (name === "factor") {
      if (args.length < 1 || args.length > 2) throw new Error("factor(expr[, x])");
      var factoredAst = factorCommon(args[0]);
      if (factoredAst === null) factoredAst = differenceOfSquares(args[0]);
      if (factoredAst === null) {
        if (args[0].type === "bin" && args[0].op === "*") factoredAst = simplify(args[0]);
        else throw new Error("factor: разложить не удалось (общих множителей нет)");
      }
      var branches = [];
      if (factoredAst.type === "bin" && factoredAst.op === "*") {
        productFactors(factoredAst).forEach(function (factor) {
          if (collectVars(factor).length > 0) branches.push(toLatex(factor) + " = 0");
        });
      } else if (collectVars(factoredAst).length > 0) {
        branches.push(toLatex(factoredAst) + " = 0");
      }
      return { factorBranches: { factored: toLatex(factoredAst), branches: branches } };
    }

    if (name === "stationary") {
      if (args.length < 1 || args.length > 4) throw new Error("stationary(expr, x[, a, b])");
      var stVar = args.length >= 2 ? requireVar(args[1], "stationary") : soloVariable(args[0], "stationary");
      var stFrom = args.length > 2 ? evaluate(args[2], vars) : -10;
      var stTo = args.length > 3 ? evaluate(args[3], vars) : 10;
      var stDeriv = combineLikeTerms(simplify(differentiate(args[0], stVar)));
      var stRoots = solveNumeric(functionOf(stDeriv, stVar), stFrom, stTo);
      return { stationarity: { name: stVar, derivative: toLatex(stDeriv), roots: stRoots } };
    }

    if (name === "series") {
      if (args.length < 2 || args.length > 4) throw new Error("series(expr, x[, x0[, n]])");
      var sVar = requireVar(args[1], "series");
      var sAt = args.length > 2 ? evaluate(args[2], vars) : 0;
      var sN = args.length > 3 ? evaluate(args[3], vars) : 5;
      if (!isFinite(sAt)) throw new Error("series: точка разложения должна быть конечной");
      if (!(sN >= 0) || sN > 12 || Math.abs(sN - Math.round(sN)) > 1e-9) throw new Error("series: порядок от 0 до 12");
      return { symbolic: taylorSeries(args[0], sVar, sAt, Math.round(sN)) };
    }

    if (name === "limit") {
      if (args.length !== 3) throw new Error("limit(expr, x, a)");
      var lVar = requireVar(args[1], "limit");
      var lAt = evaluate(args[2], vars);
      return { value: numericLimit(functionOf(args[0], lVar), lAt) };
    }

    if (name === "sum" && args.length === 4 && isVar(args[1])) {
      var kFrom = evaluate(args[2], vars);
      var kTo = evaluate(args[3], vars);
      return { value: sumNumeric(args[0], args[1].name, kFrom, kTo) };
    }

    if (name === "mean" || name === "median" || name === "var" || name === "std" || name === "sum") {
      return statistic(name, args, vars);
    }
    if (name === "linfit" || name === "corr") return fit(name, args, vars);

    if (name === "factorial") return factorial(evaluate(args[0], vars));

    var values = evaluateArgs(args, vars);
    if (values.some(isComplex)) return complexFunction(name, values);

    // Отрицательный аргумент — уходим в комплексную плоскость.
    if (name === "sqrt" && values.length === 1 && values[0] < 0) {
      return { re: 0, im: Math.sqrt(-values[0]) };
    }
    if ((name === "ln" || name === "log" || name === "log10" || name === "log2") &&
        values.length === 1 && values[0] < 0) {
      var base = name === "log10" ? Math.LN10 : (name === "log2" ? Math.LN2 : 1);
      return { re: Math.log(-values[0]) / base, im: Math.PI / base };
    }

    var fn = FUNCS[name];
    if (fn === void 0) throw new Error("неизвестная функция: " + name);
    return fn.apply(null, values);
  }

  // -------------------------------------------------------- символьная производная
  function simplify(node) {
    switch (node.type) {
      case "bin": {
        var l = simplify(node.l);
        var r = simplify(node.r);
        if (node.op === "+" || node.op === "-") {
          if (l.type === "num" && r.type === "num") {
            return num(node.op === "+" ? l.value + r.value : l.value - r.value);
          }
          if (r.type === "num" && r.value === 0) return l;
          if (l.type === "num" && l.value === 0) return node.op === "+" ? r : neg(r);
        }
        if (node.op === "*") {
          if (l.type === "num" && r.type === "num") return num(l.value * r.value);
          if (l.type === "num" && l.value === 0) return num(0);
          if (r.type === "num" && r.value === 0) return num(0);
          if (r.type === "num" && r.value === 1) return l;
          if (l.type === "num" && l.value === 1) return r;
        }
        if (node.op === "/") {
          if (r.type === "num" && r.value === 1) return l;
          if (l.type === "num" && l.value === 0) return num(0);
        }
        if (node.op === "^") {
          if (r.type === "num" && r.value === 1) return l;
          if (r.type === "num" && r.value === 0) return num(1);
        }
        return bin(node.op, l, r);
      }
      case "un":
        return node.op === "-" && node.a.type === "num" ? num(-node.a.value) : un(node.op, simplify(node.a));
      case "call":
        return call(node.name, node.args.map(simplify));
      default:
        return node;
    }
  }

  function differentiate(node, name) {
    switch (node.type) {
      case "num":
      case "const":
        return num(0);
      case "var":
        return num(node.name === name ? 1 : 0);
      case "un":
        return node.op === "-" ? neg(differentiate(node.a, name)) : differentiate(node.a, name);
      case "bin":
        return differentiateBinary(node, name);
      case "call":
        return differentiateCall(node, name);
      default:
        throw new Error("diff: не умею дифференцировать это выражение");
    }
  }

  function differentiateBinary(node, name) {
    var l = node.l;
    var r = node.r;
    var dl = differentiate(l, name);
    var dr = differentiate(r, name);

    if (node.op === "+") return add(dl, dr);
    if (node.op === "-") return sub(dl, dr);
    if (node.op === "*") return add(mul(dl, r), mul(l, dr));
    if (node.op === "/") return div(sub(mul(dl, r), mul(l, dr)), pow(r, num(2)));
    if (node.op === "^") {
      if (r.type === "num") {
        return mul(mul(num(r.value), pow(l, num(r.value - 1))), dl);
      }
      // u^v = exp(v ln u)
      return mul(node, add(mul(dr, call("ln", [l])), div(mul(r, dl), l)));
    }
    throw new Error("diff: неизвестная операция " + node.op);
  }

  function differentiateCall(node, name) {
    var rule = DERIVATIVES[node.name];
    if (rule === void 0 || node.args.length !== 1) {
      throw new Error("diff: не умею дифференцировать " + node.name);
    }
    return rule(node.args[0], differentiate(node.args[0], name));
  }

  /** Собрать имена переменных (не констант) из AST. */
  function collectVars(node, out) {
    var names = out || [];
    if (node === null || typeof node !== "object") return names;
    if (node.type === "var") {
      if (names.indexOf(node.name) === -1) names.push(node.name);
    } else if (node.type === "bin") {
      collectVars(node.l, names);
      collectVars(node.r, names);
    } else if (node.type === "un") {
      collectVars(node.a, names);
    } else if (node.type === "call") {
      node.args.forEach(function (arg) {
        collectVars(arg, names);
      });
    } else if (node.type === "eq") {
      collectVars(node.l, names);
      collectVars(node.r, names);
    }
    return names;
  }

  /** Единственная переменная выражения или понятная ошибка. */
  function soloVariable(node, where) {
    var names = collectVars(node);
    if (names.length === 0) throw new Error(where + ": в выражении нет переменной");
    if (names.length > 1) throw new Error(where + ": несколько переменных (" + names.join(", ") + ") — укажите нужную");
    return names[0];
  }

  /** Решить уравнение lhs = rhs относительно единственной переменной. */
  function solveEquation(node) {
    var target = node.type === "eq" ? sub(node.l, node.r) : node;
    var name = soloVariable(target, "solve");
    var fn = function (x) {
      var scope = {};
      scope[name] = x;
      return evaluate(target, scope);
    };
    return { roots: solveNumeric(fn, -100, 100), name: name };
  }

  // ------------------------------------------------------------ ряды и пределы
  /** Рациональное приближение числа (для красивых коэффициентов Тейлора). */
  function rationalOf(value, maxDenominator) {
    var sign = value < 0 ? -1 : 1;
    var x = Math.abs(value);
    var h0 = 0;
    var h1 = 1;
    var k0 = 1;
    var k1 = 0;
    var b = x;
    for (var i = 0; i < 30; i += 1) {
      var a = Math.floor(b);
      var h2 = a * h1 + h0;
      var k2 = a * k1 + k0;
      if (k2 > maxDenominator) break;
      h0 = h1;
      h1 = h2;
      k0 = k1;
      k1 = k2;
      if (Math.abs(x - h1 / k1) < 1e-9 * Math.max(1, x)) return { p: sign * h1, q: k1 };
      var frac = b - a;
      if (frac < 1e-12) break;
      b = 1 / frac;
    }
    return null;
  }

  /** Коэффициент Тейлора в LaTeX: дроби, где это красиво. */
  function coefficientTex(value) {
    if (isZero(value)) return "0";
    var rat = rationalOf(value, 1000);
    if (rat !== null) {
      if (rat.q === 1) return String(rat.p);
      return (rat.p < 0 ? "-" : "") + "\\frac{" + Math.abs(rat.p) + "}{" + rat.q + "}";
    }
    return formatNumber(Number(value.toPrecision(8)));
  }

  /** Ряд Тейлора до порядка n: коэффициенты по производным в точке x0. */
  function taylorSeries(ast, varName, at, order) {
    var node = ast;
    var parts = [];
    var shift = isZero(at) ? varName : "\\left(" + varName + " - " + texNumber(at) + "\\right)";
    for (var k = 0; k <= order; k += 1) {
      var scope = {};
      scope[varName] = at;
      var value;
      try {
        value = evaluate(node, scope);
      } catch (error) {
        throw new Error("series: производная порядка " + k + " не определена в точке разложения");
      }
      if (!isFinite(value)) {
        throw new Error("series: выражение не определено в точке разложения (порядок " + k + ")");
      }
      var coefficient = value / factorial(k);
      if (k < order) node = simplify(differentiate(node, varName));
      if (isZero(coefficient)) continue;

      var power;
      if (k === 0) power = "";
      else if (k === 1) power = shift;
      else power = (isZero(at) ? varName : shift) + "^{" + k + "}";

      var text;
      if (k > 0 && isZero(coefficient - 1)) text = "";
      else if (k > 0 && isZero(coefficient + 1)) text = "-";
      else text = coefficientTex(coefficient);
      parts.push(text + power);
    }
    parts.push("\\mathcal{O}\\left(" + (isZero(at) ? varName : shift) + "^{" + (order + 1) + "}\\right)");
    return joinSum(parts);
  }

  /** Значение функции в точке (NaN при ошибке). */
  function tryNumber(fn, at) {
    try {
      var value = fn(at);
      return typeof value === "number" ? value : NaN;
    } catch (error) {
      return NaN;
    }
  }

  /** Односторонний предел по последовательности шагов. */
  function sideLimit(fn, at, sign) {
    var values = [];
    var steps = [1e-3, 1e-5, 1e-7];
    for (var i = 0; i < steps.length; i += 1) {
      var value = tryNumber(fn, at + sign * steps[i]);
      if (isFinite(value)) values.push(value);
    }
    if (values.length < 2) return null;
    var last = values[values.length - 1];
    var previous = values[values.length - 2];
    if (Math.abs(last) > 1e10) return { diverge: true };
    if (Math.abs(last - previous) > 1e-3 * (1 + Math.abs(last))) return null;
    return { value: last };
  }

  /** Округлить почти целые/почти простые значения. */
  function tidyNumber(value) {
    if (Math.abs(value) < 1e-10) return 0;
    if (Math.abs(value - Math.round(value)) < 1e-7 * Math.max(1, Math.abs(value))) return Math.round(value);
    return Number(value.toPrecision(10));
  }

  /** Численный предел: двусторонний, а также при x → ±∞. */
  function numericLimit(fn, at) {
    if (at === Infinity || at === -Infinity) {
      var direction = at === Infinity ? 1 : -1;
      var points = [1e3, 1e5, 1e7];
      var sequence = [];
      for (var i = 0; i < points.length; i += 1) {
        var valueAt = tryNumber(fn, direction * points[i]);
        if (isFinite(valueAt)) sequence.push(valueAt);
      }
      if (sequence.length < 2) throw new Error("limit: не удалось вычислить");
      var last = sequence[sequence.length - 1];
      var previous = sequence[sequence.length - 2];
      if (Math.abs(last) > 1e10) throw new Error("limit: расходится");
      if (Math.abs(last - previous) > 1e-2 * (1 + Math.abs(last))) throw new Error("limit: не сходится");
      // Экстраполяция Ричардсона: v(x) = L + a/x → L ≈ (r·v(rx) − v(x))/(r − 1).
      var ratio = points[points.length - 1] / points[points.length - 2];
      return tidyNumber((ratio * last - previous) / (ratio - 1));
    }

    var direct = tryNumber(fn, at);
    var left = sideLimit(fn, at, -1);
    var right = sideLimit(fn, at, 1);
    if (left !== null && left.diverge && right !== null && right.diverge) throw new Error("limit: расходится");
    var hasLeft = left !== null && left.value !== void 0;
    var hasRight = right !== null && right.value !== void 0;
    if (hasLeft && hasRight) {
      if (Math.abs(left.value - right.value) > 1e-3 * (1 + Math.abs(left.value))) {
        throw new Error("limit: левый и правый пределы разные");
      }
      return tidyNumber((left.value + right.value) / 2);
    }
    if (hasRight) return tidyNumber(right.value);
    if (hasLeft) return tidyNumber(left.value);
    if (direct === Infinity || direct === -Infinity) throw new Error("limit: расходится");
    if (isFinite(direct)) return tidyNumber(direct);
    throw new Error("limit: не определён");
  }

  /** Численная сумма ∑ f(k) при k = a…b. */
  function sumNumeric(ast, varName, from, to) {
    if (!isFinite(from) || !isFinite(to)) throw new Error("sum: пределы должны быть конечными");
    if (Math.abs(from - Math.round(from)) > 1e-9 || Math.abs(to - Math.round(to)) > 1e-9) {
      throw new Error("sum: пределы должны быть целыми");
    }
    var start = Math.round(from);
    var end = Math.round(to);
    if (end - start > 200000) throw new Error("sum: слишком много слагаемых (максимум 200000)");
    var total = 0;
    for (var k = start; k <= end; k += 1) {
      var scope = {};
      scope[varName] = k;
      var value = evaluate(ast, scope);
      if (!isFinite(value)) throw new Error("sum: слагаемое не определено при k = " + k);
      total += value;
    }
    return total;
  }

  /** Разложить сумму/разность на слагаемые со знаками. */
  function signedTerms(node, sign, out) {
    if (node.type === "bin" && node.op === "+") {
      signedTerms(node.l, sign, out);
      signedTerms(node.r, sign, out);
    } else if (node.type === "bin" && node.op === "-") {
      signedTerms(node.l, sign, out);
      signedTerms(node.r, -sign, out);
    } else {
      out.push({ sign: sign, node: node });
    }
    return out;
  }

  /** Числовой коэффициент и «основа» слагаемого. */
  function factorNumeric(node) {
    if (node.type === "num") return { coef: node.value, base: null };
    if (node.type === "un" && node.op === "-") {
      var inner = factorNumeric(node.a);
      return { coef: -inner.coef, base: inner.base };
    }
    if (node.type === "bin" && node.op === "*") {
      var left = factorNumeric(node.l);
      var right = factorNumeric(node.r);
      var base = null;
      if (left.base === null) base = right.base;
      else if (right.base === null) base = left.base;
      else if (JSON.stringify(left.base) === JSON.stringify(right.base)) {
        base = bin("^", left.base, num(2));
      } else base = bin("*", left.base, right.base);
      return { coef: left.coef * right.coef, base: base };
    }
    return { coef: 1, base: node };
  }

  /** Привести подобные слагаемые: `2x + x` → `3x`, `−sin − sin` → `−2 sin`. */
  function combineLikeTerms(node) {
    if (node.type !== "bin" || (node.op !== "+" && node.op !== "-")) return node;
    var terms = signedTerms(node, 1, []);
    var groups = [];
    terms.forEach(function (item) {
      var factored = factorNumeric(item.node);
      var coef = item.sign * factored.coef;
      var key = factored.base === null ? "" : JSON.stringify(factored.base);
      var existing = null;
      groups.forEach(function (group) {
        if (group.key === key) existing = group;
      });
      if (existing !== null) existing.coef += coef;
      else groups.push({ key: key, coef: coef, base: factored.base });
    });
    var parts = [];
    groups.forEach(function (group) {
      if (isZero(group.coef)) return;
      var magnitude = Math.abs(group.coef);
      var term;
      if (group.base === null) term = num(magnitude);
      else if (isZero(magnitude - 1)) term = group.base;
      else term = bin("*", num(magnitude), group.base);
      parts.push(group.coef < 0 ? un("-", term) : term);
    });
    if (parts.length === 0) return num(0);
    var total = parts[0];
    for (var i = 1; i < parts.length; i += 1) total = add(total, parts[i]);
    return simplify(total);
  }

  /** Подставить числовые параметры в AST (для #ode/#sys). */
  function substituteParams(node, params) {
    if (node === null || typeof node !== "object") return node;
    if (node.type === "var" && Object.prototype.hasOwnProperty.call(params, node.name)) {
      var value = params[node.name];
      if (isComplex(value)) throw new Error("параметр не может быть комплексным");
      return { type: "num", value: value };
    }
    if (node.type === "bin") {
      return { type: "bin", op: node.op, l: substituteParams(node.l, params), r: substituteParams(node.r, params) };
    }
    if (node.type === "un") {
      return { type: "un", op: node.op, a: substituteParams(node.a, params) };
    }
    if (node.type === "call") {
      return {
        type: "call",
        name: node.name,
        args: node.args.map(function (arg) {
          return substituteParams(arg, params);
        }),
      };
    }
    if (node.type === "matrix") {
      return {
        type: "matrix",
        rows: node.rows.map(function (row) {
          return row.map(function (cell) {
            return substituteParams(cell, params);
          });
        }),
      };
    }
    if (node.type === "vector") {
      return {
        type: "vector",
        items: node.items.map(function (item) {
          return substituteParams(item, params);
        }),
      };
    }
    if (node.type === "eq" || node.type === "cmp") {
      return { type: node.type, op: node.op, l: substituteParams(node.l, params), r: substituteParams(node.r, params) };
    }
    return node;
  }

  /** Параметры вида `k = 2` в #ode/#sys (не диапазон и не условие). */
  function collectParams(parts) {
    var params = {};
    parts.forEach(function (part) {
      var match = /^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.+)$/.exec(part);
      if (match === null) return;
      if (/\.\./.test(part)) return; // диапазон
      if (/[(']/.test(part)) return; // условие или уравнение
      params[match[1]] = evaluate(parse(match[2]), params);
    });
    return params;
  }

  /** Разложить произведение на множители (AST). */
  function productFactors(node) {
    if (node.type === "bin" && node.op === "*") {
      return productFactors(node.l).concat(productFactors(node.r));
    }
    if (node.type === "bin" && node.op === "^" && node.r.type === "num" &&
        node.r.value > 1 && node.r.value <= 12 && Math.abs(node.r.value - Math.round(node.r.value)) < 1e-9) {
      var repeated = [];
      for (var i = 0; i < Math.round(node.r.value); i += 1) repeated.push(node.l);
      return repeated;
    }
    return [node];
  }

  /** Квадратный корень множителя (для разности квадратов). */
  function squareRootFactor(node) {
    if (node.type === "bin" && node.op === "^" && node.r.type === "num" && Math.abs(node.r.value - 2) < 1e-9) {
      return node.l;
    }
    if (node.type === "num" && node.value >= 0) {
      var root = Math.sqrt(node.value);
      if (Math.abs(root - Math.round(root)) < 1e-9) return num(Math.round(root));
    }
    return null;
  }

  /** Разность квадратов: a² − b² → (a − b)(a + b). */
  function differenceOfSquares(ast) {
    var terms = signedTerms(ast, 1, []);
    if (terms.length !== 2) return null;
    function squarePart(term) {
      var factored = factorNumeric(term.node);
      var magnitude = Math.abs(factored.coef);
      var radicand;
      if (factored.base === null) radicand = num(magnitude);
      else if (Math.abs(magnitude - 1) < 1e-9) radicand = factored.base;
      else return null;
      var root = squareRootFactor(radicand);
      return root === null ? null : { sign: term.sign, root: root };
    }
    var first = squarePart(terms[0]);
    var second = squarePart(terms[1]);
    if (first === null || second === null || first.sign === second.sign) return null;
    var positive = first.sign > 0 ? first.root : second.root;
    var negative = first.sign > 0 ? second.root : first.root;
    return simplify(bin("*", sub(positive, negative), add(positive, negative)));
  }

  /** Вынести общие множители: a·x + a·y → a(x + y). */
  function factorCommon(ast) {
    if (!(ast.type === "bin" && (ast.op === "+" || ast.op === "-"))) return null;
    var terms = signedTerms(ast, 1, []);
    if (terms.length < 2) return null;
    var parsed = terms.map(function (item) {
      var factored = factorNumeric(item.node);
      var coef = item.sign * factored.coef;
      var factors = factored.base === null ? [] : productFactors(factored.base);
      return { coef: coef, factors: factors };
    });
    var counts = null;
    parsed.forEach(function (term) {
      var local = {};
      term.factors.forEach(function (factor) {
        var key = JSON.stringify(factor);
        local[key] = (local[key] || 0) + 1;
      });
      if (counts === null) {
        counts = local;
        return;
      }
      Object.keys(counts).forEach(function (key) {
        counts[key] = Math.min(counts[key], local[key] || 0);
      });
    });
    var commonKeys = Object.keys(counts).filter(function (key) {
      return counts[key] > 0;
    });
    if (commonKeys.length === 0) return null;

    var remainingParts = [];
    parsed.forEach(function (term) {
      var factors = term.factors.slice();
      commonKeys.forEach(function (key) {
        var removed = 0;
        factors = factors.filter(function (factor) {
          if (removed < counts[key] && JSON.stringify(factor) === key) {
            removed += 1;
            return false;
          }
          return true;
        });
      });
      var magnitude = Math.abs(term.coef);
      var coefficient = isZero(magnitude - 1) ? 1 : magnitude;
      var product = null;
      factors.forEach(function (factor) {
        product = product === null ? factor : bin("*", product, factor);
      });
      var piece = product;
      if (piece === null) piece = num(coefficient);
      else if (coefficient !== 1) piece = bin("*", num(coefficient), piece);
      remainingParts.push(term.coef < 0 ? un("-", piece) : piece);
    });
    var sum = remainingParts[0];
    for (var i = 1; i < remainingParts.length; i += 1) sum = add(sum, remainingParts[i]);
    sum = simplify(sum);

    var commonProduct = null;
    commonKeys.forEach(function (key) {
      var factor = JSON.parse(key);
      for (var c = 0; c < counts[key]; c += 1) {
        commonProduct = commonProduct === null ? factor : bin("*", commonProduct, factor);
      }
    });
    if (commonProduct === null) return null;
    return simplify(bin("*", commonProduct, sum));
  }

  // ------------------------------------------------------ векторный анализ
  /**
   * Символьный векторный анализ: grad, div, curl, lap.
   *
   * @param name - имя операции.
   * @param args - AST-аргументы (первый — выражение или вектор).
   * @returns `{ symbolic }` (скаляр) либо `{ symbolicVector: [latex…] }`.
   */
  function vectorCalculus(name, args) {
    if (name === "grad" || name === "lap") {
      if (args.length < 2) throw new Error(name + "(expr, x, y, …)");
      var variables = args.slice(1).map(function (arg) {
        return requireVar(arg, name);
      });
      var combined = null;
      variables.forEach(function (variable) {
        var derivative = simplify(differentiate(args[0], variable));
        if (name === "lap") derivative = simplify(differentiate(derivative, variable));
        combined = combined === null ? derivative : add(combined, derivative);
      });
      var finalAst = simplify(combineLikeTerms(combined));
      if (name === "lap") return { symbolic: toLatex(finalAst) };
      return {
        symbolicVector: variables.map(function (variable) {
          return toLatex(combineLikeTerms(simplify(differentiate(args[0], variable))));
        }),
      };
    }

    if (args[0].type !== "vector") {
      throw new Error(name + ": первый аргумент — вектор [Fx, Fy, …]");
    }
    var components = args[0].items;
    var vars = args.slice(1).map(function (arg) {
      return requireVar(arg, name);
    });

    if (name === "div") {
      if (components.length !== vars.length) {
        throw new Error("div: число компонент и переменных должно совпадать");
      }
      var total = null;
      components.forEach(function (component, index) {
        var derivative = simplify(differentiate(component, vars[index]));
        total = total === null ? derivative : add(total, derivative);
      });
      return { symbolic: toLatex(combineLikeTerms(simplify(total))) };
    }

    if (vars.length === 2 && components.length === 2) {
      var dFy = simplify(differentiate(components[1], vars[0]));
      var dFx = simplify(differentiate(components[0], vars[1]));
      return { symbolic: toLatex(combineLikeTerms(simplify(sub(dFy, dFx)))) };
    }
    if (vars.length !== 3 || components.length !== 3) {
      throw new Error("curl: [Fx, Fy, Fz] и x, y, z (или [Fx, Fy] и x, y)");
    }
    var x = vars[0];
    var y = vars[1];
    var z = vars[2];
    var cx = simplify(sub(differentiate(components[2], y), differentiate(components[1], z)));
    var cy = simplify(sub(differentiate(components[0], z), differentiate(components[2], x)));
    var cz = simplify(sub(differentiate(components[1], x), differentiate(components[0], y)));
    return {
      symbolicVector: [
        toLatex(combineLikeTerms(cx)),
        toLatex(combineLikeTerms(cy)),
        toLatex(combineLikeTerms(cz)),
      ],
    };
  }

  // ------------------------------------------------------------ неравенства
  /** Полиномиальное/непрерывное выражение без тригонометрии и делений на x. */
  function isPolynomial(node) {
    if (node.type === "call" || node.type === "matrix" || node.type === "vector") return false;
    if (node.type === "num" || node.type === "const" || node.type === "var") return true;
    if (node.type === "un") return isPolynomial(node.a);
    if (node.type === "bin") {
      if (node.op === "^") return collectVars(node.r).length === 0 && isPolynomial(node.l);
      if (node.op === "/") return isPolynomial(node.l) && collectVars(node.r).length === 0;
      if (node.op === ",") return false;
      return isPolynomial(node.l) && isPolynomial(node.r);
    }
    return false;
  }

  /** Корни f(x) на отрезке: смена знака + касания (чётная кратность). */
  function inequalityRoots(fn, from, to) {
    var roots = solveNumeric(fn, from, to);
    var steps = 2000;
    var h = (to - from) / steps;
    for (var i = 1; i < steps; i += 1) {
      var x = from + i * h;
      var value = Math.abs(tryNumber(fn, x));
      if (!isFinite(value) || value > 1e-6) continue;
      var left = Math.abs(tryNumber(fn, x - h));
      var right = Math.abs(tryNumber(fn, x + h));
      if (value <= left && value <= right) pushRoot(roots, x);
    }
    return roots.sort(function (a, b) {
      return a - b;
    });
  }

  function satisfiesInequality(op, value) {
    if (!isFinite(value)) return false;
    if (op === ">") return value > 1e-9;
    if (op === "<") return value < -1e-9;
    if (op === ">=") return value >= -1e-7;
    if (op === "<=") return value <= 1e-7;
    return false;
  }

  function autoInequality(cmp) {
    var name = soloVariable(sub(cmp.l, cmp.r), "solve");
    return { solutionSet: inequalitySolution(cmp, name, null, null) };
  }

  /** Множество решений неравенства как объединение интервалов. */
  function inequalitySolution(cmp, varName, from, to) {
    var target = sub(cmp.l, cmp.r);
    var fn = functionOf(target, varName);
    var polynomial = isPolynomial(target);
    var lo = from === null ? (polynomial ? -100 : -10) : from;
    var hi = to === null ? (polynomial ? 100 : 10) : to;
    if (!(hi > lo)) throw new Error("solve: конец диапазона должен быть больше начала");

    var roots = inequalityRoots(fn, lo, hi);
    var strict = cmp.op === ">" || cmp.op === "<";
    var tolerance = 1e-7;
    var cells = [];

    if (polynomial) {
      if (roots.length === 0) {
        var probeValue = tryNumber(fn, 0);
        if (probeValue === 0) probeValue = tryNumber(fn, 1);
        if (satisfiesInequality(cmp.op, probeValue)) {
          cells.push({ lo: -Infinity, hi: Infinity, loClosed: false, hiClosed: false });
        }
      } else {
        for (var i = 0; i <= roots.length; i += 1) {
          var cellLo = i === 0 ? -Infinity : roots[i - 1];
          var cellHi = i === roots.length ? Infinity : roots[i];
          var probe = i === 0
            ? roots[0] - 1
            : i === roots.length ? roots[roots.length - 1] + 1 : (roots[i - 1] + roots[i]) / 2;
          if (satisfiesInequality(cmp.op, tryNumber(fn, probe))) {
            cells.push({ lo: cellLo, hi: cellHi, loClosed: false, hiClosed: false });
          }
        }
      }
    } else {
      var cuts = [lo].concat(roots).concat([hi]);
      for (var k = 0; k + 1 < cuts.length; k += 1) {
        var a = cuts[k];
        var b = cuts[k + 1];
        if (!(b > a)) continue;
        if (!satisfiesInequality(cmp.op, tryNumber(fn, (a + b) / 2))) continue;
        var loClosed = !strict && Math.abs(tryNumber(fn, a)) <= tolerance;
        var hiClosed = !strict && Math.abs(tryNumber(fn, b)) <= tolerance;
        cells.push({ lo: a, hi: b, loClosed: loClosed, hiClosed: hiClosed });
      }
    }

    if (!strict) {
      roots.forEach(function (root) {
        if (Math.abs(tryNumber(fn, root)) > tolerance) return;
        var left = null;
        var right = null;
        cells.forEach(function (cell) {
          if (cell.hi === root) left = cell;
          if (cell.lo === root) right = cell;
        });
        if (left !== null) left.hiClosed = true;
        if (right !== null) right.loClosed = true;
        if (left === null && right === null) {
          cells.push({ lo: root, hi: root, loClosed: true, hiClosed: true });
        }
      });
    }

    cells.sort(function (p, q) {
      return p.lo - q.lo;
    });
    var merged = [];
    cells.forEach(function (cell) {
      var last = merged[merged.length - 1];
      if (last !== void 0 && last.hi === cell.lo && (last.hiClosed || cell.loClosed)) {
        last.hi = cell.hi;
        last.hiClosed = cell.hiClosed;
      } else {
        merged.push({ lo: cell.lo, hi: cell.hi, loClosed: cell.loClosed, hiClosed: cell.hiClosed });
      }
    });

    // Убираем численные «щели» у границ (ширина меньше 1e-4), но не точки.
    var clean = merged.filter(function (interval) {
      if (interval.lo === -Infinity || interval.hi === Infinity) return true;
      if (interval.hi <= interval.lo) return true;
      return interval.hi - interval.lo >= 1e-4;
    });

    return { name: varName, intervals: clean };
  }

  // ---------------------------------------------------------- статистика
  function numbersOf(args, vars, where) {
    var values = args.map(function (arg) {
      return evaluate(arg, vars);
    });
    if (values.length === 1 && Array.isArray(values[0])) values = values[0];
    values.forEach(function (value) {
      if (typeof value !== "number" || !isFinite(value)) throw new Error(where + ": нужны числа");
    });
    return values;
  }

  function statistic(name, args, vars) {
    var values = numbersOf(args, vars, name);
    if (values.length === 0) throw new Error(name + ": пустые данные");
    var total = values.reduce(function (acc, value) { return acc + value; }, 0);
    var mean = total / values.length;

    if (name === "sum") return total;
    if (name === "mean") return mean;
    if (name === "median") {
      var sorted = values.slice().sort(function (p, q) { return p - q; });
      var middle = Math.floor(sorted.length / 2);
      return sorted.length % 2 === 1 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
    }
    var variance = values.reduce(function (acc, value) {
      return acc + (value - mean) * (value - mean);
    }, 0) / values.length;
    if (name === "var") return variance;
    if (name === "std") return Math.sqrt(variance);
    throw new Error("неизвестная статистика: " + name);
  }

  /** Линейная регрессия y = a·x + b или коэффициент корреляции. */
  function fit(name, args, vars) {
    var values = args.map(function (arg) {
      return evaluate(arg, vars);
    });
    if (values.length !== 2 || !Array.isArray(values[0]) || !Array.isArray(values[1])) {
      throw new Error(name + ": нужны два вектора, например linfit([1,2,3], [2,4,7])");
    }
    var xs = values[0];
    var ys = values[1];
    if (xs.length !== ys.length || xs.length < 2) throw new Error(name + ": векторы разной длины или слишком короткие");
    var n = xs.length;
    var meanX = xs.reduce(function (acc, value) { return acc + value; }, 0) / n;
    var meanY = ys.reduce(function (acc, value) { return acc + value; }, 0) / n;
    var sxx = 0;
    var sxy = 0;
    var syy = 0;
    for (var i = 0; i < n; i += 1) {
      sxx += (xs[i] - meanX) * (xs[i] - meanX);
      sxy += (xs[i] - meanX) * (ys[i] - meanY);
      syy += (ys[i] - meanY) * (ys[i] - meanY);
    }
    if (sxx === 0) throw new Error(name + ": все x одинаковые");
    var slope = sxy / sxx;
    var intercept = meanY - slope * meanX;
    var ssRes = 0;
    for (var j = 0; j < n; j += 1) {
      var predicted = slope * xs[j] + intercept;
      ssRes += (ys[j] - predicted) * (ys[j] - predicted);
    }
    var r2 = syy === 0 ? 1 : 1 - ssRes / syy;
    if (name === "corr") return slope >= 0 ? Math.sqrt(Math.max(0, r2)) : -Math.sqrt(Math.max(0, r2));
    return { fit: { slope: slope, intercept: intercept, r2: r2 } };
  }

  // ------------------------------------------------------------- матрицы
  function asMatrix(value, where) {
    if (!Array.isArray(value) || value.length === 0 || !Array.isArray(value[0])) {
      throw new Error(where + ": нужна матрица вида [[a, b], [c, d]]");
    }
    var width = value[0].length;
    value.forEach(function (row) {
      if (row.length !== width) throw new Error(where + ": строки разной длины");
    });
    return value;
  }

  function requireSquare(matrix, where) {
    if (matrix.length !== matrix[0].length) throw new Error(where + ": матрица должна быть квадратной");
    return matrix;
  }

  /** Определитель методом Гаусса с выбором главного элемента. */
  function determinant(matrix) {
    var n = matrix.length;
    var a = matrix.map(function (row) {
      return row.slice();
    });
    var result = 1;
    for (var col = 0; col < n; col += 1) {
      var pivot = col;
      for (var row = col + 1; row < n; row += 1) {
        if (Math.abs(a[row][col]) > Math.abs(a[pivot][col])) pivot = row;
      }
      if (Math.abs(a[pivot][col]) < 1e-12) return 0;
      if (pivot !== col) {
        var swap = a[pivot];
        a[pivot] = a[col];
        a[col] = swap;
        result = -result;
      }
      result *= a[col][col];
      for (var r = col + 1; r < n; r += 1) {
        var factor = a[r][col] / a[col][col];
        for (var c = col; c < n; c += 1) a[r][c] -= factor * a[col][c];
      }
    }
    return result;
  }

  function inverse(matrix) {
    var n = matrix.length;
    var a = matrix.map(function (row, index) {
      return row.concat(
        row.map(function (_, j) {
          return j === index ? 1 : 0;
        }),
      );
    });
    for (var col = 0; col < n; col += 1) {
      var pivot = col;
      for (var row = col + 1; row < n; row += 1) {
        if (Math.abs(a[row][col]) > Math.abs(a[pivot][col])) pivot = row;
      }
      if (Math.abs(a[pivot][col]) < 1e-12) throw new Error("inv: матрица вырождена");
      var swap = a[pivot];
      a[pivot] = a[col];
      a[col] = swap;
      var divisor = a[col][col];
      for (var c = 0; c < 2 * n; c += 1) a[col][c] /= divisor;
      for (var r = 0; r < n; r += 1) {
        if (r === col) continue;
        var factor = a[r][col];
        for (var c2 = 0; c2 < 2 * n; c2 += 1) a[r][c2] -= factor * a[col][c2];
      }
    }
    return a.map(function (row) {
      return row.slice(n);
    });
  }

  function transpose(matrix) {
    return matrix[0].map(function (_, col) {
      return matrix.map(function (row) {
        return row[col];
      });
    });
  }

  function trace(matrix) {
    var sum = 0;
    for (var i = 0; i < matrix.length; i += 1) sum += matrix[i][i];
    return sum;
  }

  function eigenvalues2x2(matrix) {
    var a = matrix[0][0];
    var b = matrix[0][1];
    var c = matrix[1][0];
    var d = matrix[1][1];
    var tr = a + d;
    var det = a * d - b * c;
    var discriminant = tr * tr - 4 * det;
    if (discriminant < -1e-12) {
      var real = tr / 2;
      var imaginary = Math.sqrt(-discriminant) / 2;
      return [{ re: real, im: imaginary }, { re: real, im: -imaginary }];
    }
    var root = Math.sqrt(Math.max(0, discriminant));
    return [(tr - root) / 2, (tr + root) / 2];
  }

  function solveLinear(system, rhs) {
    var n = system.length;
    var a = system.map(function (row) {
      return row.slice();
    });
    var b = rhs.slice();
    for (var col = 0; col < n; col += 1) {
      var pivot = col;
      for (var row = col + 1; row < n; row += 1) {
        if (Math.abs(a[row][col]) > Math.abs(a[pivot][col])) pivot = row;
      }
      if (Math.abs(a[pivot][col]) < 1e-12) throw new Error("linsolve: система вырождена");
      var swap = a[pivot];
      a[pivot] = a[col];
      a[col] = swap;
      var swapB = b[pivot];
      b[pivot] = b[col];
      b[col] = swapB;
      for (var r = col + 1; r < n; r += 1) {
        var factor = a[r][col] / a[col][col];
        for (var c = col; c < n; c += 1) a[r][c] -= factor * a[col][c];
        b[r] -= factor * b[col];
      }
    }
    var x = new Array(n);
    for (var i = n - 1; i >= 0; i -= 1) {
      var sum = b[i];
      for (var j = i + 1; j < n; j += 1) sum -= a[i][j] * x[j];
      x[i] = sum / a[i][i];
    }
    return x;
  }

  function matrixOperation(name, args, vars) {
    if (name === "linsolve") {
      if (args.length !== 2) throw new Error("linsolve(A, b)");
      var system = requireSquare(asMatrix(evaluate(args[0], vars), "linsolve"), "linsolve");
      var rhs = evaluate(args[1], vars);
      if (!Array.isArray(rhs) || Array.isArray(rhs[0])) throw new Error("linsolve: b должен быть вектором");
      if (rhs.length !== system.length) throw new Error("linsolve: размеры A и b не совпадают");
      return { solution: solveLinear(system, rhs) };
    }

    var matrix = asMatrix(evaluate(args[0], vars), name);
    if (name === "det") return determinant(requireSquare(matrix, "det"));
    if (name === "inv") return inverse(requireSquare(matrix, "inv"));
    if (name === "trace") return trace(requireSquare(matrix, "trace"));
    if (name === "transpose") return transpose(matrix);
    if (name === "eig") {
      requireSquare(matrix, "eig");
      if (matrix.length !== 2) throw new Error("eig: поддерживаются матрицы 2×2");
      return { eigen: eigenvalues2x2(matrix) };
    }
    throw new Error("неизвестная матричная операция: " + name);
  }

  // -------------------------------------------------------------- LaTeX
  function formatNumber(value) {
    if (!isFinite(value)) return String(value);
    if (value === 0) return "0";
    var magnitude = Math.abs(value);
    if (magnitude >= 1e-4 && magnitude < 1e6) {
      var rounded = Number(value.toPrecision(10));
      return String(rounded);
    }
    return value.toExponential(6).replace(/e([+-])(\d)$/, "e$10$2");
  }

  function toLatex(node, parentPrecedence) {
    parentPrecedence = parentPrecedence || 0;
    switch (node.type) {
      case "num":
        return formatNumber(node.value);
      case "const":
        return CONSTANT_TEX[node.name] || node.name;
      case "var":
        return Object.prototype.hasOwnProperty.call(GREEK_TEX, node.name) ? GREEK_TEX[node.name] : node.name;
      case "eq":
        return toLatex(node.l, 1) + " = " + toLatex(node.r, 1);
      case "un":
        return "-" + toLatex(node.a, 3);
      case "call": {
        var arg = node.args
          .map(function (item) {
            return toLatex(item, 0);
          })
          .join(", ");
        var known = { sqrt: "\\sqrt", abs: "\\left|", ln: "\\ln", log: "\\ln", exp: "\\exp" };
        if (node.name === "sqrt") return "\\sqrt{" + toLatex(node.args[0], 0) + "}";
        if (node.name === "abs") return "\\left|" + toLatex(node.args[0], 0) + "\\right|";
        if (node.name === "factorial") return toLatex(node.args[0], 3) + "!";
        if (known[node.name] !== void 0 && node.args.length === 1) {
          return known[node.name] + "\\left(" + arg + "\\right)";
        }
        if (node.args.length === 1) {
          return "\\" + (node.name === "ln" ? "ln" : node.name) + "\\left(" + arg + "\\right)";
        }
        return "\\operatorname{" + node.name + "}\\left(" + arg + "\\right)";
      }
      case "bin": {
        var precedence = { "+": 1, "-": 1, "*": 2, "/": 2, "%": 2, "^": 3 }[node.op] || 0;
        var precedenceOf = function (child) {
          if (child.type === "bin") return { "+": 1, "-": 1, "*": 2, "/": 2, "%": 2, "^": 3 }[child.op] || 0;
          if (child.type === "un") return 3;
          return 4; // атомы (число, имя, вызов, константа) связываются крепче любой операции
        };
        var wrap = function (child, side) {
          var text = toLatex(child, precedence);
          var childPrecedence = precedenceOf(child);
          if (childPrecedence < precedence) text = "\\left(" + text + "\\right)";
          if (childPrecedence === precedence && side === "right" && (node.op === "-" || node.op === "/")) {
            text = "\\left(" + text + "\\right)";
          }
          return text;
        };
        if (node.op === "/") return "\\frac{" + toLatex(node.l, 0) + "}{" + toLatex(node.r, 0) + "}";
        if (node.op === "+" && node.r.type === "un" && node.r.op === "-") {
          return wrap(node.l, "left") + " - " + toLatex(node.r.a, 0);
        }
        if (node.op === "-" && node.r.type === "un" && node.r.op === "-") {
          return wrap(node.l, "left") + " + " + toLatex(node.r.a, 0);
        }
        if (node.op === "*") {
          // «3x²» читается лучше, чем «3 \cdot x²»; между выражениями — \cdot.
          if (node.l.type === "num") return wrap(node.l, "left") + wrap(node.r, "right");
          return wrap(node.l, "left") + " \\cdot " + wrap(node.r, "right");
        }
        if (node.op === "^") return wrap(node.l, "left") + "^{" + toLatex(node.r, 0) + "}";
        if (node.op === "%") return wrap(node.l, "left") + " \\bmod " + wrap(node.r, "right");
        return wrap(node.l, "left") + " " + node.op + " " + wrap(node.r, "right");
      }
      default:
        return "?";
    }
  }

  // ---------------------------------------------------------- численные методы
  function integrateNumeric(fn, a, b) {
    var sign = 1;
    if (b < a) {
      var swap = a;
      a = b;
      b = swap;
      sign = -1;
    }
    var intervals = 2000;
    var h = (b - a) / intervals;
    var sum = fn(a) + fn(b);
    for (var i = 1; i < intervals; i += 1) {
      sum += fn(a + i * h) * (i % 2 === 0 ? 2 : 4);
    }
    return (sign * sum * h) / 3;
  }

  function solveNumeric(fn, from, to) {
    var steps = 4000;
    var h = (to - from) / steps;
    var roots = [];
    var previousX = from;
    var previousY = fn(from);

    for (var i = 1; i <= steps; i += 1) {
      var x = from + i * h;
      var y = fn(x);
      if (previousY === 0) pushRoot(roots, previousX);
      if (previousY * y < 0) {
        pushRoot(roots, bisect(fn, previousX, x));
      }
      previousX = x;
      previousY = y;
    }
    if (previousY === 0) pushRoot(roots, previousX);
    return roots.sort(function (p, q) {
      return p - q;
    });
  }

  function pushRoot(roots, value) {
    var rounded = Number(value.toPrecision(10));
    for (var i = 0; i < roots.length; i += 1) {
      if (Math.abs(roots[i] - rounded) < 1e-6 * (1 + Math.abs(rounded))) return;
    }
    if (roots.length < 8) roots.push(rounded);
  }

  function bisect(fn, a, b) {
    var fa = fn(a);
    for (var i = 0; i < 80; i += 1) {
      var mid = (a + b) / 2;
      var fm = fn(mid);
      if (fa * fm <= 0) {
        b = mid;
      } else {
        a = mid;
        fa = fm;
      }
    }
    return (a + b) / 2;
  }

  function extremumNumeric(fn, a, b, wantMax) {
    var samples = 2000;
    var bestX = a;
    var bestY = fn(a);
    for (var i = 1; i <= samples; i += 1) {
      var x = a + ((b - a) * i) / samples;
      var y = fn(x);
      if (wantMax ? y > bestY : y < bestY) {
        bestX = x;
        bestY = y;
      }
    }
    // уточнение золотым сечением вокруг лучшей точки выборки
    var step = (b - a) / samples;
    var lo = Math.max(a, bestX - 2 * step);
    var hi = Math.min(b, bestX + 2 * step);
    var ratio = (Math.sqrt(5) - 1) / 2;
    var x1 = hi - ratio * (hi - lo);
    var x2 = lo + ratio * (hi - lo);
    var f1 = fn(x1);
    var f2 = fn(x2);
    for (var k = 0; k < 100; k += 1) {
      if (wantMax ? f1 < f2 : f1 > f2) {
        lo = x1;
        x1 = x2;
        f1 = f2;
        x2 = lo + ratio * (hi - lo);
        f2 = fn(x2);
      } else {
        hi = x2;
        x2 = x1;
        f2 = f1;
        x1 = hi - ratio * (hi - lo);
        f1 = fn(x1);
      }
    }
    var at = (lo + hi) / 2;
    return { at: at, value: fn(at) };
  }

  // --------------------------------------------------------------- единицы
  /**
   * Размерности: M — масса, L — длина, T — время, TH — температура,
   * N — количество вещества, I — ток.
   */
  function dimEqual(a, b) {
    var keys = Object.keys(a).concat(Object.keys(b));
    for (var i = 0; i < keys.length; i += 1) {
      if ((a[keys[i]] || 0) !== (b[keys[i]] || 0)) return false;
    }
    return true;
  }

  function dimAdd(a, b, sign) {
    var out = {};
    Object.keys(a).forEach(function (key) {
      out[key] = a[key];
    });
    Object.keys(b).forEach(function (key) {
      out[key] = (out[key] || 0) + sign * b[key];
    });
    Object.keys(out).forEach(function (key) {
      if (out[key] === 0) delete out[key];
    });
    return out;
  }

  function dimScale(a, factor) {
    var out = {};
    Object.keys(a).forEach(function (key) {
      if (a[key] * factor !== 0) out[key] = a[key] * factor;
    });
    return out;
  }

  function dimText(a) {
    var names = { M: "масса", L: "длина", T: "время", TH: "температура", N: "количество", I: "ток" };
    var keys = Object.keys(a).filter(function (key) {
      return a[key] !== 0;
    });
    if (keys.length === 0) return "безразмерная";
    return keys
      .map(function (key) {
        return (names[key] || key) + "^" + a[key];
      })
      .join("·");
  }

  /** Единицы СИ и их десятичные кратные: имя → множитель к СИ и размерность. */
  var UNITS = {};
  function unit(name, factor, dim) {
    UNITS[name] = { factor: factor, dim: dim };
  }

  var U_L = { L: 1 };
  var U_T = { T: 1 };
  var U_M = { M: 1 };
  var U_TH = { TH: 1 };
  var U_N = { N: 1 };
  var U_I = { I: 1 };
  var U_ENERGY = { M: 1, L: 2, T: -2 };
  var U_FORCE = { M: 1, L: 1, T: -2 };
  var U_PRESSURE = { M: 1, L: -1, T: -2 };
  var U_POWER = { M: 1, L: 2, T: -3 };
  var U_VOLT = { M: 1, L: 2, T: -3, I: -1 };
  var U_FREQ = { T: -1 };

  unit("m", 1, U_L);
  unit("cm", 1e-2, U_L);
  unit("mm", 1e-3, U_L);
  unit("um", 1e-6, U_L);
  unit("nm", 1e-9, U_L);
  unit("pm", 1e-12, U_L);
  unit("fm", 1e-15, U_L);
  unit("km", 1e3, U_L);
  unit("Å", 1e-10, U_L);
  unit("angstrom", 1e-10, U_L);

  unit("s", 1, U_T);
  unit("ms", 1e-3, U_T);
  unit("us", 1e-6, U_T);
  unit("ns", 1e-9, U_T);
  unit("ps", 1e-12, U_T);
  unit("fs", 1e-15, U_T);
  unit("min", 60, U_T);
  unit("h", 3600, U_T);
  unit("hour", 3600, U_T);

  unit("kg", 1, U_M);
  unit("g", 1e-3, U_M);
  unit("mg", 1e-6, U_M);
  unit("ug", 1e-9, U_M);
  unit("t", 1e3, U_M);

  unit("K", 1, U_TH);
  unit("mK", 1e-3, U_TH);

  unit("mol", 1, U_N);
  unit("mmol", 1e-3, U_N);
  unit("umol", 1e-6, U_N);

  unit("Hz", 1, U_FREQ);
  unit("kHz", 1e3, U_FREQ);
  unit("MHz", 1e6, U_FREQ);
  unit("GHz", 1e9, U_FREQ);
  unit("THz", 1e12, U_FREQ);

  unit("J", 1, U_ENERGY);
  unit("kJ", 1e3, U_ENERGY);
  unit("MJ", 1e6, U_ENERGY);
  unit("eV", 1.602176634e-19, U_ENERGY);
  unit("meV", 1.602176634e-22, U_ENERGY);
  unit("keV", 1.602176634e-16, U_ENERGY);
  unit("MeV", 1.602176634e-13, U_ENERGY);
  unit("GeV", 1.602176634e-10, U_ENERGY);
  unit("cal", 4.184, U_ENERGY);
  unit("kcal", 4184, U_ENERGY);

  unit("N", 1, U_FORCE);
  unit("kN", 1e3, U_FORCE);
  unit("mN", 1e-3, U_FORCE);

  unit("Pa", 1, U_PRESSURE);
  unit("kPa", 1e3, U_PRESSURE);
  unit("MPa", 1e6, U_PRESSURE);
  unit("GPa", 1e9, U_PRESSURE);
  unit("bar", 1e5, U_PRESSURE);
  unit("mbar", 1e2, U_PRESSURE);
  unit("atm", 101325, U_PRESSURE);
  unit("Torr", 101325 / 760, U_PRESSURE);

  unit("W", 1, U_POWER);
  unit("kW", 1e3, U_POWER);
  unit("MW", 1e6, U_POWER);
  unit("mW", 1e-3, U_POWER);

  unit("A", 1, U_I);
  unit("mA", 1e-3, U_I);
  unit("uA", 1e-6, U_I);
  unit("V", 1, U_VOLT);
  unit("mV", 1e-3, U_VOLT);
  unit("kV", 1e3, U_VOLT);
  unit("T", 1, { M: 1, T: -2, I: -1 });
  unit("mT", 1e-3, { M: 1, T: -2, I: -1 });

  unit("L", 1e-3, { L: 3 });
  unit("mL", 1e-6, { L: 3 });
  unit("rad", 1, {});
  unit("deg", Math.PI / 180, {});

  /** Размерности физических постоянных из CONSTANTS. */
  var CONST_DIM = {
    h: { M: 1, L: 2, T: -1 },
    hbar: { M: 1, L: 2, T: -1 },
    c: { L: 1, T: -1 },
    kB: { M: 1, L: 2, T: -2, TH: -1 },
    NA: { N: -1 },
    R: { M: 1, L: 2, T: -2, TH: -1, N: -1 },
    me: { M: 1 },
    mp: { M: 1 },
  };

  /**
   * Вычислить выражение с единицами: значение в СИ и размерность.
   */
  function evalUnits(node, scope) {
    switch (node.type) {
      case "num":
        return { value: node.value, dim: {} };
      case "const":
        if (isComplex(CONSTANTS[node.name])) {
          throw new Error("комплексные числа не поддерживаются вместе с единицами");
        }
        return { value: CONSTANTS[node.name], dim: Object.assign({}, CONST_DIM[node.name] || {}) };
      case "var":
        if (scope !== void 0 && Object.prototype.hasOwnProperty.call(scope, node.name)) {
          return { value: scope[node.name], dim: {} };
        }
        if (UNITS[node.name] !== void 0) return { value: UNITS[node.name].factor, dim: Object.assign({}, UNITS[node.name].dim) };
        throw new Error("неизвестная единица или переменная: " + node.name);
      case "un": {
        var inner = evalUnits(node.a, scope);
        return node.op === "-" ? { value: -inner.value, dim: inner.dim } : inner;
      }
      case "bin": {
        var left = evalUnits(node.l, scope);
        var right = evalUnits(node.r, scope);
        if (node.op === "+" || node.op === "-") {
          if (!dimEqual(left.dim, right.dim)) {
            throw new Error("нельзя сложить " + dimText(left.dim) + " и " + dimText(right.dim));
          }
          return { value: node.op === "+" ? left.value + right.value : left.value - right.value, dim: left.dim };
        }
        if (node.op === "*") return { value: left.value * right.value, dim: dimAdd(left.dim, right.dim, 1) };
        if (node.op === "/") return { value: left.value / right.value, dim: dimAdd(left.dim, right.dim, -1) };
        if (node.op === "^") {
          if (Object.keys(right.dim).length !== 0) throw new Error("показатель степени должен быть безразмерным");
          if (Object.keys(left.dim).length !== 0) {
            if (Math.abs(right.value - Math.round(right.value)) > 1e-9) {
              throw new Error("степень размерной величины должна быть целой");
            }
            return { value: Math.pow(left.value, right.value), dim: dimScale(left.dim, Math.round(right.value)) };
          }
          return { value: Math.pow(left.value, right.value), dim: {} };
        }
        throw new Error("операция " + node.op + " не поддерживается с единицами");
      }
      case "call": {
        var args = node.args.map(function (arg) {
          return evalUnits(arg, scope);
        });
        args.forEach(function (arg) {
          if (Object.keys(arg.dim).length !== 0) {
            throw new Error("функция " + node.name + ": аргумент должен быть безразмерным");
          }
        });
        var fn = FUNCS[node.name];
        if (fn === void 0) throw new Error("неизвестная функция: " + node.name);
        return { value: fn.apply(null, args.map(function (arg) { return arg.value; })), dim: {} };
      }
      case "matrix":
      case "vector":
        throw new Error("матрицы и векторы не поддерживаются с единицами");
      default:
        throw new Error("не умею работать с размерностями в этом выражении");
    }
  }

  /** Экранировать текст для `\text{…}` в LaTeX. */
  function escapeLatexText(text) {
    return String(text).replace(/[\\{}%$#&_^~]/g, function (ch) {
      return "\\" + ch;
    });
  }

  /** Найти верхнеуровневую стрелку конверсии `->` или ` to `. */
  function splitArrow(text) {
    var depth = 0;
    for (var i = 0; i < text.length; i += 1) {
      var ch = text[i];
      if (ch === "(") depth += 1;
      else if (ch === ")") depth -= 1;
      else if (depth === 0) {
        if (text.slice(i, i + 2) === "->") return [text.slice(0, i), text.slice(i + 2)];
        if (text.slice(i, i + 4) === " to " && i > 0) return [text.slice(0, i), text.slice(i + 4)];
      }
    }
    return null;
  }

  /** Конверсия единиц: `5 eV -> J`. */
  function computeConversion(valueText, unitText) {
    try {
      var quantity = evalUnits(parse(valueText), {});
      var target = evalUnits(parse(unitText), {});
      if (!dimEqual(quantity.dim, target.dim)) {
        throw new Error("несовместимые размерности: " + dimText(quantity.dim) + " и " + dimText(target.dim));
      }
      var value = quantity.value / target.value;
      var shown = formatNumber(Number(value.toPrecision(6)));
      var label = String(unitText).trim();
      return {
        ok: true,
        latex: shown + "\\ \\text{" + escapeLatexText(label) + "}",
        text: shown + " " + label,
      };
    } catch (error) {
      return { ok: false, reason: String((error && error.message) || error) };
    }
  }

  // --------------------------------------------------------------- графики
  /**
   * Построить SVG-график функции: `plot(sin(x)/x, x, 0, 10)`.
   *
   * @param body - текст внутри plot(...) или после `#plot`.
   * @returns `{ ok: true, svg, text }` либо `{ ok: false, reason }`.
   */
  /**
   * Собрать SVG-график из точек [[x, y], ...].
   *
   * @param samples - точки выборки (могут содержать NaN — они режут кривую).
   * @param a - начало диапазона по x.
   * @param b - конец диапазона по x.
   * @returns `{ ok: true, svg, text }` либо `{ ok: false, reason }`.
   */
  /** Пунктиры для нескольких кривых на одном графике. */
  var CHART_DASHES = ["", "6 4", "2 3", "8 3 2 3", "1 2"];

  /** Экранировать текст для SVG. */
  function escapeXml(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /**
   * Собрать SVG-график из нескольких серий.
   *
   * @param series - `[{ label, points }]`, точки `[x, y]` (NaN режет кривую).
   * @param a - начало диапазона по x.
   * @param b - конец диапазона по x.
   * @returns `{ ok: true, svg, text }` либо `{ ok: false, reason }`.
   */
  function chartFromSeries(series, a, b) {
    try {
      var allValues = [];
      series.forEach(function (item) {
        item.points.forEach(function (point) {
          if (isFinite(point[1])) allValues.push(point[1]);
        });
      });
      if (allValues.length < 2) throw new Error("функция нигде не определена");

      var yMin = Math.min.apply(null, allValues);
      var yMax = Math.max.apply(null, allValues);
      if (yMin === yMax) {
        yMin -= 1;
        yMax += 1;
      }
      var pad = (yMax - yMin) * 0.08;
      yMin -= pad;
      yMax += pad;

      var W = 340;
      var H = 200;
      var left = 44;
      var right = 10;
      var top = 12;
      var bottom = 26;

      function sx(x) {
        return left + ((x - a) / (b - a)) * (W - left - right);
      }
      function sy(y) {
        return top + ((yMax - y) / (yMax - yMin)) * (H - top - bottom);
      }
      function f(value) {
        return Number(value.toPrecision(5));
      }

      var jumpLimit = (yMax - yMin) * 0.6;

      var grid = "";
      for (var g = 0; g <= 4; g += 1) {
        var gx = left + ((W - left - right) * g) / 4;
        var gy = top + ((H - top - bottom) * g) / 4;
        grid += '<line x1="' + f(gx) + '" y1="' + top + '" x2="' + f(gx) + '" y2="' +
          (H - bottom) + '" stroke="currentColor" stroke-opacity="0.12"/>';
        grid += '<line x1="' + left + '" y1="' + f(gy) + '" x2="' + (W - right) + '" y2="' +
          f(gy) + '" stroke="currentColor" stroke-opacity="0.12"/>';
      }

      var axes = "";
      if (yMin <= 0 && yMax >= 0) {
        axes += '<line x1="' + left + '" y1="' + f(sy(0)) + '" x2="' + (W - right) + '" y2="' +
          f(sy(0)) + '" stroke="currentColor" stroke-opacity="0.5"/>';
      }
      if (a <= 0 && b >= 0) {
        axes += '<line x1="' + f(sx(0)) + '" y1="' + top + '" x2="' + f(sx(0)) + '" y2="' +
          (H - bottom) + '" stroke="currentColor" stroke-opacity="0.5"/>';
      }

      var paths = series
        .map(function (item, index) {
          var dash = CHART_DASHES[index % CHART_DASHES.length];
          var segments = [];
          var current = [];
          var previousY = null;
          item.points.forEach(function (point) {
            if (!isFinite(point[1])) {
              if (current.length > 1) segments.push(current);
              current = [];
              previousY = null;
              return;
            }
            if (previousY !== null && Math.abs(point[1] - previousY) > jumpLimit) {
              if (current.length > 1) segments.push(current);
              current = [];
            }
            current.push([sx(point[0]), sy(point[1])]);
            previousY = point[1];
          });
          if (current.length > 1) segments.push(current);
          return segments
            .map(function (segment) {
              return (
                '<path d="' +
                segment
                  .map(function (point, i) {
                    return (i === 0 ? "M" : "L") + f(point[0]) + " " + f(point[1]);
                  })
                  .join(" ") +
                '" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"' +
                (dash === "" ? "" : ' stroke-dasharray="' + dash + '"') + "/>"
              );
            })
            .join("");
        })
        .join("");

      var labels =
        '<text x="' + left + '" y="' + (H - 8) + '" font-size="10" fill="currentColor" opacity="0.7">' +
        f(a) + '</text>' +
        '<text x="' + (W - right) + '" y="' + (H - 8) + '" font-size="10" fill="currentColor" ' +
        'opacity="0.7" text-anchor="end">' + f(b) + '</text>' +
        '<text x="' + (left - 6) + '" y="' + (top + 10) + '" font-size="10" fill="currentColor" ' +
        'opacity="0.7" text-anchor="end">' + f(yMax) + '</text>' +
        '<text x="' + (left - 6) + '" y="' + (H - bottom) + '" font-size="10" fill="currentColor" ' +
        'opacity="0.7" text-anchor="end">' + f(yMin) + '</text>';

      var legend = "";
      if (series.length > 1) {
        legend = series
          .map(function (item, index) {
            var y = top + 8 + index * 12;
            var dash = CHART_DASHES[index % CHART_DASHES.length];
            return (
              '<line x1="' + (left + 6) + '" y1="' + y + '" x2="' + (left + 22) + '" y2="' + y +
              '" stroke="currentColor" stroke-width="1.8"' +
              (dash === "" ? "" : ' stroke-dasharray="' + dash + '"') + "/>" +
              '<text x="' + (left + 26) + '" y="' + (y + 3) + '" font-size="9" fill="currentColor" opacity="0.8">' +
              escapeXml(item.label) + "</text>"
            );
          })
          .join("");
      }

      var svg =
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + " " + H + '" width="' + W +
        '" height="' + H + '" role="img" aria-label="plot">' + grid + axes + paths + labels + legend + "</svg>";

      return {
        ok: true,
        svg: svg,
        text: "min = " + formatNumber(Number(Math.min.apply(null, allValues).toPrecision(6))) +
          ", max = " + formatNumber(Number(Math.max.apply(null, allValues).toPrecision(6))),
      };
    } catch (error) {
      return { ok: false, reason: String((error && error.message) || error) };
    }
  }

  /** Собрать SVG-график из точек [[x, y], ...]. */
  function chartFromPoints(samples, a, b) {
    return chartFromSeries([{ label: "y", points: samples }], a, b);
  }

  /** 3D-поверхность z = f(x, y) каркасом в изометрической проекции. */
  function computePlot3(body) {
    try {
      var parts = splitCommas(body);
      if (parts.length !== 7) throw new Error("plot3: нужно «выражение, x, y, xmin, xmax, ymin, ymax»");
      var exprAst = parse(parts[0]);
      var xName = parts[1].trim();
      var yName = parts[2].trim();
      if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(xName) || !/^[A-Za-z_][A-Za-z0-9_]*$/.test(yName)) {
        throw new Error("plot3: имена осей должны быть идентификаторами");
      }
      var xMin = evaluate(parse(parts[3]), {});
      var xMax = evaluate(parse(parts[4]), {});
      var yMin = evaluate(parse(parts[5]), {});
      var yMax = evaluate(parse(parts[6]), {});
      if (!(xMax > xMin) || !(yMax > yMin)) throw new Error("plot3: пределы должны быть возрастающими");

      var N = 18;
      var grid = [];
      var zValues = [];
      for (var i = 0; i <= N; i += 1) {
        var row = [];
        var x = xMin + ((xMax - xMin) * i) / N;
        for (var j = 0; j <= N; j += 1) {
          var y = yMin + ((yMax - yMin) * j) / N;
          var z = NaN;
          try {
            var scope = {};
            scope[xName] = x;
            scope[yName] = y;
            z = evaluate(exprAst, scope);
          } catch (error) {
            z = NaN;
          }
          if (isFinite(z)) zValues.push(z);
          row.push({ x: x, y: y, z: z });
        }
        grid.push(row);
      }
      if (zValues.length < 4) throw new Error("plot3: функция нигде не определена");
      var zMin = Math.min.apply(null, zValues);
      var zMax = Math.max.apply(null, zValues);
      if (zMin === zMax) {
        zMin -= 1;
        zMax += 1;
      }

      var sizeX = xMax - xMin;
      var sizeY = yMax - yMin;
      var scaleXY = Math.max(sizeX, sizeY);
      var zRange = zMax - zMin;
      function project(point) {
        var ux = (point.x - (xMin + xMax) / 2) / scaleXY;
        var uy = (point.y - (yMin + yMax) / 2) / scaleXY;
        var uz = (point.z - (zMin + zMax) / 2) / (zRange || 1);
        return { sx: (ux - uy) * 0.866, sy: (ux + uy) * 0.5 - uz * 0.6 };
      }

      var projected = grid.map(function (row) {
        return row.map(function (point) {
          return isFinite(point.z) ? project(point) : null;
        });
      });
      var xs = [];
      var ys = [];
      projected.forEach(function (row) {
        row.forEach(function (point) {
          if (point !== null) {
            xs.push(point.sx);
            ys.push(point.sy);
          }
        });
      });
      var minSx = Math.min.apply(null, xs);
      var maxSx = Math.max.apply(null, xs);
      var minSy = Math.min.apply(null, ys);
      var maxSy = Math.max.apply(null, ys);
      var W = 360;
      var H = 260;
      var pad = 18;
      var scale = Math.min(
        (W - 2 * pad) / (maxSx - minSx || 1),
        (H - 2 * pad) / (maxSy - minSy || 1),
      );
      var offsetX = pad + ((W - 2 * pad) - (maxSx - minSx) * scale) / 2;
      var offsetY = pad + ((H - 2 * pad) - (maxSy - minSy) * scale) / 2;
      function mapX(value) {
        return offsetX + (value - minSx) * scale;
      }
      function mapY(value) {
        return offsetY + (value - minSy) * scale;
      }

      var paths = [];
      function polyline(points) {
        var current = [];
        points.forEach(function (point) {
          if (point === null) {
            if (current.length > 1) paths.push(current);
            current = [];
            return;
          }
          current.push([mapX(point.sx), mapY(point.sy)]);
        });
        if (current.length > 1) paths.push(current);
      }
      for (var r = 0; r <= N; r += 1) polyline(projected[r]);
      for (var c = 0; c <= N; c += 1) {
        polyline(projected.map(function (row) {
          return row[c];
        }));
      }

      var lines = paths.map(function (segment) {
        return '<path d="' + segment.map(function (point, index) {
          return (index === 0 ? "M" : "L") + point[0].toFixed(1) + " " + point[1].toFixed(1);
        }).join(" ") + '" fill="none" stroke="currentColor" stroke-width="0.9" stroke-opacity="0.55"/>';
      }).join("");

      var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + " " + H + '" width="' + W +
        '" height="' + H + '" role="img" aria-label="surface">' + lines + "</svg>";

      return {
        ok: true,
        svg: svg,
        text: "z: min = " + formatNumber(Number(zMin.toPrecision(6))) +
          ", max = " + formatNumber(Number(zMax.toPrecision(6))) +
          ", " + xName + " ∈ [" + formatNumber(xMin) + ", " + formatNumber(xMax) + "], " +
          yName + " ∈ [" + formatNumber(yMin) + ", " + formatNumber(yMax) + "]",
      };
    } catch (error) {
      return { ok: false, reason: String((error && error.message) || error) };
    }
  }

  /** Построить SVG-график функции: `plot(sin(x)/x, x, 0, 10)`. */
  function computePlot(body) {
    try {
      var parts = splitCommas(body);
      if (parts.length !== 3 && parts.length !== 4) {
        throw new Error("plot: нужно «выражение, x, a, b»");
      }
      var exprText = parts[0];
      var varName = parts.length === 4 ? parts[1].trim() : "x";
      var a = evaluate(parse(parts[parts.length - 2]), {});
      var b = evaluate(parse(parts[parts.length - 1]), {});
      if (!(b > a)) throw new Error("plot: конец должен быть больше начала");

      var ast = parse(exprText);
      var samples = [];
      for (var i = 0; i <= 240; i += 1) {
        var x = a + ((b - a) * i) / 240;
        var y = NaN;
        try {
          var scope = {};
          scope[varName] = x;
          y = evaluate(ast, scope);
        } catch (error) {
          y = NaN;
        }
        samples.push([x, y]);
      }
      return chartFromPoints(samples, a, b);
    } catch (error) {
      return { ok: false, reason: String((error && error.message) || error) };
    }
  }

  // ------------------------------------------------------------------ ОДУ
  /** Имя переменной для LaTeX (греческие — символом). */
  function nameTex(name) {
    return Object.prototype.hasOwnProperty.call(GREEK_TEX, name) ? GREEK_TEX[name] : name;
  }

  /** Заменить y'' и y' в правой части на ypp и yp — их понимает обычный парсер. */
  function odeRhs(source) {
    return String(source).replace(/y''/g, "ypp").replace(/y'/g, "yp");
  }

  /**
   * Привести запись ОДУ/системы к канонической: `y`` и типографские штрихи
   * считаются производной, `;` и «точка с пробелом» — разделителями частей.
   */
  function normalizeOdeText(source) {
    return String(source)
      .replace(/[`′’‘]/g, "'")
      .replace(/;\s*/g, ", ")
      .replace(/\.\s+(?=[A-Za-z_(])/g, ", ");
  }

  var NUMBER_LITERAL = "-?\\d+(?:\\.\\d+)?(?:[eE][+-]?\\d+)?";

  // ------------------------------------------------- аналитическое решение ОДУ
  function probe(fn, x, y) {
    try {
      return fn(x, y);
    } catch (error) {
      return NaN;
    }
  }

  /** Линейность/постоянство правой части: y' = a·y + b. */
  function detectLinearFirst(rhs, xName) {
    var fn = function (x, y) {
      var scope = {};
      scope[xName] = x;
      scope.y = y;
      return evaluate(rhs, scope);
    };
    var b = fn(0, 0);
    var a = fn(0, 1) - b;
    if (!isFinite(a) || !isFinite(b)) return null;
    var xs = [-2, 1.5, 3];
    var ys = [-3, 0, 2, 4];
    for (var i = 0; i < xs.length; i += 1) {
      for (var j = 0; j < ys.length; j += 1) {
        var predicted = a * ys[j] + b;
        var actual = fn(xs[i], ys[j]);
        if (!isFinite(actual) || Math.abs(actual - predicted) > 1e-9 * (1 + Math.abs(predicted))) return null;
      }
    }
    return { a: a, b: b };
  }

  /** Красивое число для формул. */
  function texNumber(value) {
    return formatNumber(Number(value.toPrecision(6)));
  }

  /** Эквивалентность нулю с допуском. */
  function isZero(value, scale) {
    return Math.abs(value) <= 1e-9 * (1 + Math.abs(scale || 0));
  }

  /** Коэффициент в формуле: 1 → ничего, −1 → «−», иначе число. */
  function coeffTex(value) {
    if (isZero(value - 1)) return "";
    if (isZero(value + 1)) return "-";
    return texNumber(value);
  }

  /** Множитель e^(s·(x − x0)) в LaTeX. */
  function expTex(rate, x0, xName) {
    var tau = isZero(x0) ? xName : xName + " - " + texNumber(x0);
    if (isZero(rate)) return "";
    var exponent;
    if (isZero(rate - 1)) exponent = tau;
    else if (isZero(rate + 1)) exponent = "-" + tau;
    else if (isZero(x0)) exponent = texNumber(rate) + tau;
    else exponent = texNumber(rate) + "\\left(" + tau + "\\right)";
    return "\\mathrm{e}^{" + exponent + "}";
  }

  /** Разложить сумму/разность на слагаемые со знаками. */
  function flattenTerms(node, sign, out) {
    if (node.type === "bin" && node.op === "+") {
      flattenTerms(node.l, sign, out);
      flattenTerms(node.r, sign, out);
    } else if (node.type === "bin" && node.op === "-") {
      flattenTerms(node.l, sign, out);
      flattenTerms(node.r, -sign, out);
    } else {
      out.push({ sign: sign, node: node });
    }
    return out;
  }

  /** Аргумент вида ω·x (линейный, без свободного члена). */
  function parseLinearArg(arg, xName) {
    var vars = collectVars(arg);
    if (vars.length !== 1 || vars[0] !== xName) return null;
    var zero = {};
    zero[xName] = 0;
    var one = {};
    one[xName] = 1;
    var atZero = evaluate(arg, zero);
    if (!isFinite(atZero) || Math.abs(atZero) > 1e-9) return null;
    var omega = evaluate(arg, one);
    if (!isFinite(omega) || Math.abs(omega) < 1e-12) return null;
    return omega;
  }

  /** Слагаемое вида F·sin(ωx) или F·cos(ωx). */
  function parseTrigTerm(node, xName) {
    var coeff = 1;
    var trig = node;
    if (node.type === "bin" && node.op === "*") {
      if (collectVars(node.l).indexOf(xName) === -1) {
        coeff = evaluate(node.l, {});
        trig = node.r;
      } else {
        coeff = evaluate(node.r, {});
        trig = node.l;
      }
    }
    if (trig.type !== "call" || (trig.name !== "sin" && trig.name !== "cos")) return null;
    var omega = parseLinearArg(trig.args[0], xName);
    if (omega === null || !isFinite(coeff)) return null;
    return { kind: trig.name, F: coeff, omega: omega };
  }

  /**
   * Разобрать правую часть: y'' = a·y + b·y' + c + F·sin(ωx).
   *
   * @returns `{ a, b, c, force }` либо `null`, если класс не распознан.
   */
  function analyzeSecond(rhs, xName) {
    var terms = flattenTerms(rhs, 1, []);
    var a = 0;
    var b = 0;
    var c = 0;
    var force = null;

    for (var i = 0; i < terms.length; i += 1) {
      var item = terms[i];
      var vars = collectVars(item.node);
      var hasY = vars.indexOf("y") !== -1;
      var hasYP = vars.indexOf("yp") !== -1;
      var hasX = vars.indexOf(xName) !== -1;

      if (hasY && hasYP) return null;

      if (hasY || hasYP) {
        if (hasX) return null;
        var origin = {};
        origin[xName] = 0;
        origin.y = 0;
        origin.yp = 0;
        var atOrigin = evaluate(item.node, origin);
        if (!isFinite(atOrigin) || Math.abs(atOrigin) > 1e-9) return null;
        var atY = evaluate(item.node, { x: 0, y: 1, yp: 0 });
        var atYP = evaluate(item.node, { x: 0, y: 0, yp: 1 });
        var twiceY = evaluate(item.node, { x: 0, y: 2, yp: 0 });
        var twiceYP = evaluate(item.node, { x: 0, y: 0, yp: 2 });
        if (!isFinite(atY) || !isFinite(atYP)) return null;
        if (Math.abs(twiceY - 2 * atY) > 1e-9 * (1 + Math.abs(2 * atY))) return null;
        if (Math.abs(twiceYP - 2 * atYP) > 1e-9 * (1 + Math.abs(2 * atYP))) return null;
        if (hasY) a += item.sign * atY;
        else b += item.sign * atYP;
        continue;
      }

      if (!hasX) {
        c += item.sign * evaluate(item.node, {});
        continue;
      }

      var parsed = parseTrigTerm(item.node, xName);
      if (parsed === null || force !== null) return null;
      parsed.F *= item.sign;
      force = parsed;
    }

    if (!isFinite(a) || !isFinite(b) || !isFinite(c)) return null;
    return { a: a, b: b, c: c, force: force };
  }

  /** Кусок формулы F·sin(ωx) / F·cos(ωx). */
  function trigPiece(coeff, fn, omega, xName) {
    if (isZero(coeff)) return "";
    var factor = isZero(omega - 1) ? "" : texNumber(omega);
    return coeffTex(coeff) + "\\" + fn + "\\left(" + factor + xName + "\\right)";
  }

  /** Соединить слагаемые в сумму, аккуратно с минусами. */
  function joinSum(parts) {
    var out = "";
    parts.forEach(function (part) {
      if (part === "") return;
      if (out === "") out = part;
      else if (part.charAt(0) === "-") out += " - " + part.slice(1);
      else out += " + " + part;
    });
    return out === "" ? "0" : out;
  }

  /**
   * Явное решение линейного ОДУ (для второго порядка — с вынуждающей силой).
   */
  function buildAnalytic(linear, order, x0, y0, dy0, xName) {
    var tau = xName + (isZero(x0) ? "" : " - " + texNumber(x0));

    if (order === 1) {
      var a = linear.a;
      var b = linear.b;
      if (isZero(a, Math.abs(b))) {
        var slope = b;
        var offset = y0 - slope * x0;
        var partsLine = [texNumber(offset)];
        if (!isZero(slope)) {
          var shift = isZero(x0) ? xName : "\\left(" + xName + " - " + texNumber(x0) + "\\right)";
          partsLine.push(coeffTex(slope) + shift);
        }
        return {
          latex: "y\\left(" + xName + "\\right) = " + joinSum(partsLine),
          text: "y = " + joinSum([texNumber(offset), isZero(slope) ? "" : textCoeff(slope) + xName]),
        };
      }
      var constant = -b / a;
      var amplitude = y0 - constant;
      var body = isZero(amplitude) ? "" : coeffTex(amplitude) + expTex(a, x0, xName);
      var latex = "y\\left(" + xName + "\\right) = " + joinSum([body, isZero(constant) ? "" : texNumber(constant)]);
      return {
        latex: latex,
        text: "y = " + texNumber(y0) + "·e^(" + texNumber(a) + "·(" + xName + " - " + texNumber(x0) + "))" +
          (isZero(constant) ? "" : " + " + texNumber(constant)),
      };
    }

    // Второй порядок: y'' = a·y + b·y' + c + F·sin/cos(ωx).
    var A = linear.a;
    var B = linear.b;
    var C = linear.c;
    var value = 0;
    var slope = 0;
    var pieces = [];

    if (!isZero(C)) {
      if (isZero(A, Math.abs(C))) return null;
      var constantPart = -C / A;
      value += constantPart;
      pieces.push(texNumber(constantPart));
    }

    if (linear.force !== null) {
      var F = linear.force.F;
      var omega = linear.force.omega;
      var kind = linear.force.kind;
      var natural = omega * omega + A;
      var resonant = Math.abs(natural) < 1e-9 && isZero(B);

      if (resonant) {
        // Резонанс: y'' + ω²y = F·sin(ωx) → y_p = −F/(2ω)·x·cos(ωx).
        var amplitude2 = (kind === "sin" ? -F : F) / (2 * omega);
        value += amplitude2 * x0 * (kind === "sin" ? Math.cos(omega * x0) : Math.sin(omega * x0));
        slope += amplitude2 * (
          kind === "sin"
            ? Math.cos(omega * x0) - omega * x0 * Math.sin(omega * x0)
            : Math.sin(omega * x0) + omega * x0 * Math.cos(omega * x0)
        );
        var factorTex2 = isZero(omega - 1) ? "" : texNumber(omega);
        var resonantFn = kind === "sin" ? "cos" : "sin";
        pieces.push(coeffTex(amplitude2) + xName + "\\" + resonantFn + "\\left(" + factorTex2 + xName + "\\right)");
      } else {
        var denominator = natural * natural + B * B * omega * omega;
        var P = kind === "sin" ? (-F * natural) / denominator : (F * B * omega) / denominator;
        var Q = kind === "sin" ? (-F * B * omega) / denominator : (-F * natural) / denominator;
        value += P * Math.sin(omega * x0) + Q * Math.cos(omega * x0);
        slope += P * omega * Math.cos(omega * x0) - Q * omega * Math.sin(omega * x0);
        pieces.push(trigPiece(P, "sin", omega, xName));
        pieces.push(trigPiece(Q, "cos", omega, xName));
      }
    }

    var homY0 = y0 - value;
    var homDY0 = dy0 - slope;
    var disc = B * B + 4 * A;
    var homParts = [];
    var homText = "";

    if (disc > 1e-12) {
      var root1 = (B + Math.sqrt(disc)) / 2;
      var root2 = (B - Math.sqrt(disc)) / 2;
      if (Math.abs(root1 - root2) < 1e-9) {
        var c2 = homDY0 - root1 * homY0;
        homParts.push("\\left(" + texNumber(homY0) + " + " + texNumber(c2) + "\\left(" + tau + "\\right)\\right)" +
          expTex(root1, x0, xName));
        homText = "(" + texNumber(homY0) + " + " + texNumber(c2) + "(" + xName + " - " + texNumber(x0) + "))·e^(" +
          texNumber(root1) + "(" + xName + " - " + texNumber(x0) + "))";
      } else {
        var second = (homDY0 - root1 * homY0) / (root2 - root1);
        var first = homY0 - second;
        if (!isZero(first)) homParts.push(coeffTex(first) + expTex(root1, x0, xName));
        if (!isZero(second)) homParts.push(coeffTex(second) + expTex(root2, x0, xName));
        homText = texNumber(first) + "e^(" + texNumber(root1) + xName + ") + " + texNumber(second) +
          "e^(" + texNumber(root2) + xName + ")";
      }
    } else if (disc < -1e-12) {
      var beta = B / 2;
      var omega0 = Math.sqrt(-disc) / 2;
      var c1 = homY0;
      var c2t = (homDY0 - beta * c1) / omega0;
      var omegaFactor = isZero(omega0 - 1) ? "" : texNumber(omega0);
      var trig = [];
      if (!isZero(c1)) trig.push(coeffTex(c1) + "\\cos\\left(" + omegaFactor + tau + "\\right)");
      if (!isZero(c2t)) trig.push(coeffTex(c2t) + "\\sin\\left(" + omegaFactor + tau + "\\right)");
      var trigTex = trig.length === 0 ? "" : trig.join(" + ");
      var damp = expTex(beta, x0, xName);
      if (trig.length > 0) {
        homParts.push(damp === "" ? trigTex : damp + "\\left(" + trigTex + "\\right)");
      }
      homText = (damp === "" ? "" : "e^(" + texNumber(beta) + "x)·") + "(" +
        (isZero(c1) ? "" : texNumber(c1) + "cos(" + texNumber(omega0) + xName + ")") +
        (isZero(c2t) ? "" : (isZero(c1) ? "" : " + ") + texNumber(c2t) + "sin(" + texNumber(omega0) + xName + ")") + ")";
    } else {
      var root = B / 2;
      var c2d = homDY0 - root * homY0;
      homParts.push("\\left(" + texNumber(homY0) + " + " + texNumber(c2d) + "\\left(" + tau + "\\right)\\right)" +
        expTex(root, x0, xName));
      homText = "(" + texNumber(homY0) + " + " + texNumber(c2d) + "·(" + xName + " - " + texNumber(x0) + "))·e^(" +
        texNumber(root) + xName + ")";
    }

    var allParts = homParts.slice();
    pieces.forEach(function (piece) {
      if (piece !== "") allParts.push(piece);
    });
    var texSum = joinSum(allParts);
    var textParts = [];
    if (homText !== "") textParts.push(homText);
    pieces.forEach(function (piece) {
      if (piece !== "") textParts.push(piece);
    });

    return {
      latex: "y\\left(" + xName + "\\right) = " + texSum,
      text: "y = " + textParts.join(" + "),
    };
  }

  /**
   * Посчитать ОДУ методом Рунге—Кутты 4-го порядка.
   *
   * Синтаксис: `y' = f(x, y), y(0) = 1, x = 0..5`
   * (второй порядок: `y'' = f(x, y, y'), y(0) = 1, y'(0) = 0, x = 0..5`).
   *
   * @param text - правая часть тега `#ode`.
   * @returns `{ ok: true, latex, text }` либо `{ ok: false, reason }`.
   */
  function computeOde(text) {
    try {
      var parts = splitCommas(normalizeOdeText(text));
      if (parts.length < 1) throw new Error("#ode: нужно уравнение вида y' = …");
      var params = collectParams(parts);
      if (params.y !== void 0 || params.yp !== void 0 || params.ypp !== void 0) {
        throw new Error("#ode: y — искомая функция, а не параметр");
      }

      var head = /^\s*y('{1,2})\s*=\s*(.+)$/.exec(parts[0]);
      if (head === null) throw new Error("#ode: начните с y' = … или y'' = …");
      var order = head[1].length;
      var rhs = parse(odeRhs(head[2]));

      var xName = "x";
      var x0 = null;
      var y0 = null;
      var dy0 = null;
      var from = null;
      var to = null;
      var wantPlot = false;
      var wantNumeric = false;

      for (var i = 1; i < parts.length; i += 1) {
        var part = parts[i];
        if (/^\s*plot\s*$/i.test(part)) {
          wantPlot = true;
          continue;
        }
        if (/^\s*numeric\s*$/i.test(part)) {
          wantNumeric = true;
          continue;
        }
        if (Object.prototype.hasOwnProperty.call(params, (/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*/.exec(part) || [])[1] || "")) {
          continue; // параметр
        }
        var range = new RegExp("^\\s*([A-Za-z_][A-Za-z0-9_]*)\\s*=\\s*(" + NUMBER_LITERAL +
          ")\\s*\\.\\.\\s*(" + NUMBER_LITERAL + ")\\s*$").exec(part);
        if (range !== null) {
          xName = range[1];
          from = Number(range[2]);
          to = Number(range[3]);
          continue;
        }
        var second = /^\s*y''\s*\(([^)]*)\)\s*=\s*(.+)$/.exec(part);
        if (second !== null) {
          if (order !== 2) throw new Error("#ode: y'(0) лишнее для уравнения первого порядка");
          x0 = evaluate(parse(second[1]), params);
          dy0 = evaluate(parse(odeRhs(second[2])), params);
          continue;
        }
        var slope = /^\s*y'\s*\(([^)]*)\)\s*=\s*(.+)$/.exec(part);
        if (slope !== null) {
          if (order !== 2) throw new Error("#ode: y'(0) лишнее для уравнения первого порядка");
          x0 = evaluate(parse(slope[1]), params);
          dy0 = evaluate(parse(odeRhs(slope[2])), params);
          continue;
        }
        var first = /^\s*y\s*\(([^)]*)\)\s*=\s*(.+)$/.exec(part);
        if (first !== null) {
          x0 = evaluate(parse(first[1]), params);
          y0 = evaluate(parse(odeRhs(first[2])), params);
          continue;
        }
        throw new Error("#ode: непонятная часть «" + part.trim() + "»");
      }

      rhs = substituteParams(rhs, params);

      if (y0 === null) {
        // Без начальных условий — общее решение (если уравнение линейное).
        if (dy0 !== null) throw new Error("#ode: задайте y(x0) = … вместе с y'(x0) = …");
        var linearGeneral = order === 1 ? detectLinearFirst(rhs, xName) : analyzeSecond(rhs, xName);
        if (linearGeneral === null) throw new Error("#ode: для численного решения нужны y(x0) = …");
        var general = generalSolution(linearGeneral, order, xName);
        if (general === null) throw new Error("#ode: аналитики нет — задайте y(x0) = …");
        if (wantPlot || wantNumeric) throw new Error("#ode: таблица и график требуют начальных условий");
        return { ok: true, latex: general.latex, text: general.text };
      }
      if (order === 2 && dy0 === null) throw new Error("#ode: для второго порядка нужно y'(x0) = …");
      if (from === null) {
        from = x0;
        to = x0 + 1;
      } else if (Math.abs(from - x0) > 1e-9) {
        throw new Error("#ode: диапазон должен начинаться с точки начального условия");
      }
      if (!(to > from)) throw new Error("#ode: конец диапазона должен быть больше начала");

      var linear = order === 1
        ? detectLinearFirst(rhs, xName)
        : analyzeSecond(rhs, xName);
      var analytic = linear === null ? null : buildAnalytic(linear, order, x0, y0, order === 2 ? dy0 : void 0, xName);

      var steps = 2000;
      var h = (to - from) / steps;
      var state = order === 2 ? [y0, dy0] : [y0];
      var samples = [];
      var wanted = 5;
      var nextSample = 0;

      function deriv(x, s) {
        var scope = {};
        scope[xName] = x;
        scope.y = s[0];
        if (order === 2) scope.yp = s[1];
        var d = order === 2 ? [s[1], evaluate(rhs, scope)] : [evaluate(rhs, scope)];
        if (d.some(function (v) { return !isFinite(v); })) {
          throw new Error("#ode: решение ушло в бесконечность");
        }
        return d;
      }

      function sample(x, s) {
        samples.push({ x: x, y: s[0], dy: s.length > 1 ? s[1] : void 0 });
      }

      sample(from, state);
      for (var step = 0; step < steps; step += 1) {
        var x = from + step * h;
        var k1 = deriv(x, state);
        var k2 = deriv(x + h / 2, state.map(function (v, idx) { return v + (h / 2) * k1[idx]; }));
        var k3 = deriv(x + h / 2, state.map(function (v, idx) { return v + (h / 2) * k2[idx]; }));
        var k4 = deriv(x + h, state.map(function (v, idx) { return v + h * k3[idx]; }));
        state = state.map(function (v, idx) {
          return v + (h / 6) * (k1[idx] + 2 * k2[idx] + 2 * k3[idx] + k4[idx]);
        });
        var nextX = from + (step + 1) * h;
        if (samples.length < wanted && nextX >= from + (to - from) * samples.length / (wanted - 1) - 1e-12) {
          sample(nextX, state);
        }
      }
      if (samples.length < wanted) sample(to, state);

      // Таблица строится всегда: она нужна и как самостоятельный результат,
      // и как подпись под графиком при `numeric, plot`.
      var cols = "c|" + new Array(samples.length).join("c");
      var xs = samples.map(function (item) { return formatNumber(Number(item.x.toPrecision(4))); });
      var ys = samples.map(function (item) { return formatNumber(Number(item.y.toPrecision(6))); });
      var rows = ["x & " + xs.join(" & ")];
      rows.push("\\hline y & " + ys.join(" & "));
      if (order === 2) {
        var ds = samples.map(function (item) { return formatNumber(Number(item.dy.toPrecision(6))); });
        rows.push("y' & " + ds.join(" & "));
      }
      var tableLatex = "\\begin{array}{" + cols + "} " + rows.join(" \\\\ ") + " \\end{array}";
      var tableText = samples.map(function (item) {
        return "y(" + formatNumber(item.x) + ") = " + formatNumber(item.y);
      }).join(", ");

      // Функция решения выводится всегда, если она найдена; флаги numeric/plot
      // только добавляют таблицу и/или график к ней.
      var result = {
        ok: true,
        latex: analytic === null ? "" : analytic.latex,
        text: analytic === null ? tableText : analytic.text,
      };
      if (wantNumeric || analytic === null) {
        result.table = tableLatex;
        result.text = analytic === null ? tableText : analytic.text + "; " + tableText;
      }
      if (wantPlot) {
        var chart = chartFromPoints(
          samples.map(function (item) {
            return [item.x, item.y];
          }),
          from,
          to,
        );
        if (!chart.ok) return chart;
        result.svg = chart.svg;
        result.text += "; " + chart.text;
      }
      return result;

    } catch (error) {
      return { ok: false, reason: String((error && error.message) || error) };
    }
  }

  // ------------------------------------------------------------- результат
  /**
   * Посчитать выражение и вернуть результат для отрисовки.
   *
   * @returns `{ ok: true, latex, text }` либо `{ ok: false, reason }`.
   */
  function compute(source, vars) {
    try {
      var ast = parse(source);
      // «= x^2 - 4x + 3 = 0» — уравнение, «= x^2 - 1 > 0» — неравенство.
      var result = ast.type === "eq" ? solveEquation(ast)
        : ast.type === "cmp" ? autoInequality(ast)
        : evaluate(ast, vars || {});
      var formatted = formatResult(result);
      formatted.value = result;
      return formatted;
    } catch (error) {
      return { ok: false, reason: String((error && error.message) || error) };
    }
  }

  function matrixLatex(rows) {
    return "\\begin{pmatrix}" + rows
      .map(function (row) {
        return row.map(function (value) {
          return typeof value === "string" ? value : formatNumber(value);
        }).join(" & ");
      })
      .join(" \\\\ ") + "\\end{pmatrix}";
  }

  /** Текст матрицы/вектора для буфера обмена. */
  function matrixText(rows) {
    return "[" + rows
      .map(function (row) {
        return "[" + row.map(function (value) {
          return typeof value === "string" ? value : formatNumber(value);
        }).join(", ") + "]";
      })
      .join(", ") + "]";
  }

  function formatResult(result) {
    if (isComplex(result)) {
      var complexText = formatComplex(result);
      return { ok: true, latex: complexText, text: complexText };
    }
    if (Array.isArray(result)) {
      if (result.length > 0 && Array.isArray(result[0])) {
        return { ok: true, latex: matrixLatex(result), text: matrixText(result) };
      }
      return {
        ok: true,
        latex: matrixLatex(result.map(function (value) { return [value]; })),
        text: matrixText(result.map(function (value) { return [value]; })),
      };
    }

    if (result !== null && typeof result === "object") {
      if (Array.isArray(result.eigen)) {
        var eigenvalueText = function (value) {
          if (typeof value === "number") return formatNumber(Number(value.toPrecision(10)));
          var real = formatNumber(Number(value.re.toPrecision(10)));
          var imaginary = Math.abs(Number(value.im.toPrecision(10)));
          if (isZero(value.im)) return real;
          var imaginaryText = isZero(imaginary - 1) ? "i" : texNumber(imaginary) + "i";
          if (isZero(value.re)) return (value.im < 0 ? "-" : "") + imaginaryText;
          return real + (value.im < 0 ? " - " : " + ") + imaginaryText;
        };
        var eigenvalues = result.eigen.map(eigenvalueText);
        return { ok: true, latex: "\\lambda = " + eigenvalues.join(",\\ "), text: "λ = " + eigenvalues.join(", ") };
      }
      if (result.fit !== void 0) {
        var fit = result.fit;
        var slopeTex = texNumber(fit.slope);
        var interceptTex = texNumber(Math.abs(fit.intercept));
        var signTex = fit.intercept < 0 ? "-" : "+";
        var r2Tex = texNumber(Math.max(0, fit.r2));
        return {
          ok: true,
          latex: "y = " + slopeTex + "x " + signTex + " " + interceptTex + ",\\quad r^2 = " + r2Tex,
          text: "y = " + slopeTex + "x " + signTex + " " + interceptTex + ", r² = " + r2Tex,
        };
      }
      if (Array.isArray(result.solution)) {
        var names = ["x", "y", "z", "w"];
        var solution = result.solution.map(function (value) {
          return formatNumber(Number(value.toPrecision(10)));
        });
        var pairs = result.solution.map(function (value, index) {
          return (names[index] || "x" + (index + 1)) + " = " + formatNumber(Number(value.toPrecision(10)));
        });
        return {
          ok: true,
          latex: matrixLatex(solution.map(function (value) { return [value]; })),
          text: pairs.join(", "),
        };
      }
    }

    if (result !== null && typeof result === "object") {
      if (typeof result.symbolic === "string") return { ok: true, latex: result.symbolic, text: result.symbolic };
      if (result.factorBranches !== void 0) {
        var fb = result.factorBranches;
        var factoredLatex = fb.factored + " = 0";
        if (fb.branches.length > 1) {
          factoredLatex += " \\;\\Rightarrow\\; " + fb.branches.join(" \\;\\text{or}\\; ");
        }
        return {
          ok: true,
          latex: factoredLatex,
          text: fb.factored + " = 0" + (fb.branches.length > 1 ? " ⇒ " + fb.branches.join(" or ") : ""),
        };
      }
      if (result.stationarity !== void 0) {
        var st = result.stationarity;
        var stRootsTex = st.roots.length === 0
          ? "\\text{нет стационарных точек}"
          : nameTex(st.name) + " = " + st.roots.map(function (value) {
            return texNumber(value);
          }).join(",\\ ");
        return {
          ok: true,
          latex: st.derivative + " = 0 \\;\\Rightarrow\\; " + stRootsTex,
          text: st.derivative + " = 0 ⇒ " + (st.roots.length === 0
            ? "нет стационарных точек"
            : st.name + " = " + st.roots.map(function (value) {
              return texNumber(value);
            }).join(", ")),
        };
      }
      if (Array.isArray(result.symbolicVector)) {
        return {
          ok: true,
          latex: "\\begin{pmatrix}" + result.symbolicVector.join(" \\\\ ") + "\\end{pmatrix}",
          text: "[" + result.symbolicVector.join(", ") + "]",
        };
      }
      if (result.solutionSet !== void 0) {
        var set = result.solutionSet;
        if (set.intervals.length === 0) return { ok: true, latex: "\\text{нет решений}", text: "нет решений" };
        var intervalTex = function (interval) {
          var lo = interval.lo === -Infinity ? "-\\infty" : texNumber(interval.lo);
          var hi = interval.hi === Infinity ? "\\infty" : texNumber(interval.hi);
          return (interval.loClosed ? "[" : "(") + lo + ", " + hi + (interval.hiClosed ? "]" : ")");
        };
        var intervalText = function (interval) {
          var lo = interval.lo === -Infinity ? "-∞" : texNumber(interval.lo);
          var hi = interval.hi === Infinity ? "∞" : texNumber(interval.hi);
          return (interval.loClosed ? "[" : "(") + lo + ", " + hi + (interval.hiClosed ? "]" : ")");
        };
        return {
          ok: true,
          latex: nameTex(set.name) + " \\in " + set.intervals.map(intervalTex).join(" \\cup "),
          text: set.name + " ∈ " + set.intervals.map(intervalText).join(" ∪ "),
        };
      }
      if (Array.isArray(result.roots)) {
        var list = result.roots
          .map(function (value) {
            return formatNumber(value);
          })
          .join(",\\ ");
        var rootName = result.name || "x";
        return {
          ok: true,
          latex: result.roots.length === 0 ? "\\text{нет корней}" : nameTex(rootName) + " = " + list,
          text: result.roots.length === 0 ? "нет корней" : rootName + " = " + result.roots.join(", "),
        };
      }
      if (typeof result.value === "number") {
        var value = formatNumber(result.value);
        if (typeof result.at === "number") {
          return {
            ok: true,
            latex: value + "\\ \\text{при } x = " + formatNumber(result.at),
            text: value + " при x = " + formatNumber(result.at),
          };
        }
        return { ok: true, latex: value, text: value };
      }
    }
    var plain = formatNumber(result);
    return { ok: true, latex: plain, text: plain };
  }

  /**
   * Найти в тексте строку-вычисление: первая непробельная — `=` (не `==`).
   *
   * @param text - текст сообщения пользователя.
   * @param from - с чего искать.
   * @returns Кандидат `{ id, start, end, data }` или `undefined`.
   */
  /** Кусок формулы с учётом сдвига t0: F·cos(ω(t − t0)), F·sin(…). */
  function trigShift(coeff, fn, omega, t0, xName) {
    if (isZero(coeff)) return "";
    var tau = isZero(t0) ? xName : xName + " - " + texNumber(t0);
    var factor = isZero(omega - 1) ? "" : texNumber(omega);
    return coeffTex(coeff) + "\\" + fn + "\\left(" + factor + tau + "\\right)";
  }

  /** Линейная система с постоянными коэффициентами: A и свободный член b. */
  function detectLinearSystem(equations, names, tName) {
    var n = names.length;
    var base = {};
    base[tName] = 0;
    names.forEach(function (name) {
      base[name] = 0;
    });
    var A = [];
    var b = [];
    for (var i = 0; i < n; i += 1) {
      var rhs = equations[i].rhs;
      var zero = evaluate(rhs, base);
      if (!isFinite(zero) || Math.abs(zero) > 1e-9) return null;
      var row = [];
      var sum = zero;
      for (var j = 0; j < n; j += 1) {
        var at1Scope = {};
        at1Scope[tName] = 0;
        names.forEach(function (name, k) {
          at1Scope[name] = k === j ? 1 : 0;
        });
        var at1 = evaluate(rhs, at1Scope);
        var at2Scope = {};
        at2Scope[tName] = 0;
        names.forEach(function (name, k) {
          at2Scope[name] = k === j ? 2 : 0;
        });
        var at2 = evaluate(rhs, at2Scope);
        if (!isFinite(at1) || Math.abs(at2 - 2 * at1) > 1e-9 * (1 + Math.abs(2 * at1))) return null;
        row.push(at1);
        sum += at1;
      }
      // Смешанные члены вроде x·y ловятся проверкой на векторе из единиц.
      var ones = {};
      ones[tName] = 0;
      names.forEach(function (name) {
        ones[name] = 1;
      });
      var atOnes = evaluate(rhs, ones);
      if (!isFinite(atOnes) || Math.abs(atOnes - sum) > 1e-9 * (1 + Math.abs(sum))) return null;
      A.push(row);
      b.push(zero);
    }
    return { A: A, b: b };
  }

  /** Коэффициент в текстовой формуле. */
  function textCoeff(value) {
    if (isZero(value - 1)) return "";
    if (isZero(value + 1)) return "-";
    return texNumber(value);
  }

  /** Текст слагаемого C·e^(λ(t − t0)). */
  function termText(coeff, rate, t0, tName) {
    if (isZero(coeff)) return "";
    if (isZero(rate)) return textCoeff(coeff);
    var tau = isZero(t0) ? texNumber(rate) + tName : texNumber(rate) + "(" + tName + " - " + texNumber(t0) + ")";
    return textCoeff(coeff) + "e^(" + tau + ")";
  }

  /** Текст решения колебательной моды e^(a(t − t0))(P·cos + Q·sin). */
  function dampedText(P, Q, real, omega, t0, tName) {
    var factor = isZero(omega - 1) ? "" : texNumber(omega);
    var tau = isZero(t0) ? factor + tName : factor + "(" + tName + " - " + texNumber(t0) + ")";
    var parts = [];
    if (!isZero(P)) parts.push(textCoeff(P) + "cos(" + tau + ")");
    if (!isZero(Q)) parts.push(textCoeff(Q) + "sin(" + tau + ")");
    var inner = parts.length === 0 ? "0" : parts.join(" + ");
    var expArg = isZero(t0) ? tName : "(" + tName + " - " + texNumber(t0) + ")";
    return isZero(real) ? inner : "e^(" + texNumber(real) + expArg + ")(" + inner + ")";
  }

  /** Общее решение линейного ОДУ (без начальных условий), с C₁, C₂. */
  function generalSolution(linear, order, xName) {
    if (order === 1) {
      var a = linear.a;
      var b = linear.b;
      if (isZero(a)) {
        return {
          latex: "y\\left(" + xName + "\\right) = C_1" + (isZero(b) ? "" : " + " + texNumber(b) + xName),
          text: "y = C1" + (isZero(b) ? "" : " + " + texNumber(b) + xName),
        };
      }
      var particular = -b / a;
      var parts = ["C_1" + expTex(a, 0, xName)];
      if (!isZero(particular)) parts.push(texNumber(particular));
      return {
        latex: "y\\left(" + xName + "\\right) = " + joinSum(parts),
        text: "y = C1e^(" + texNumber(a) + xName + ")" +
          (isZero(particular) ? "" : " + " + texNumber(particular)),
      };
    }

    var A = linear.a;
    var B = linear.b;
    var C = linear.c;
    var disc = B * B + 4 * A;
    var hom = [];
    var homText = [];

    if (disc > 1e-12) {
      var r1 = (B + Math.sqrt(disc)) / 2;
      var r2 = (B - Math.sqrt(disc)) / 2;
      hom.push("C_1" + expTex(r1, 0, xName));
      hom.push("C_2" + expTex(r2, 0, xName));
      homText.push("C1e^(" + texNumber(r1) + xName + ")");
      homText.push("C2e^(" + texNumber(r2) + xName + ")");
    } else if (disc < -1e-12) {
      var beta = B / 2;
      var omega = Math.sqrt(-disc) / 2;
      var factor = isZero(omega - 1) ? "" : texNumber(omega);
      var trig = "C_1\\cos\\left(" + factor + xName + "\\right) + C_2\\sin\\left(" + factor + xName + "\\right)";
      var damp = expTex(beta, 0, xName);
      hom.push(damp === "" ? trig : damp + "\\left(" + trig + "\\right)");
      homText.push((damp === "" ? "" : "e^(" + texNumber(beta) + xName + ")") +
        "(C1cos(" + factor + xName + ") + C2sin(" + factor + xName + "))");
    } else {
      var root = B / 2;
      hom.push("\\left(C_1 + C_2" + xName + "\\right)" + expTex(root, 0, xName));
      homText.push("(C1 + C2" + xName + ")" + expTex(root, 0, xName));
    }

    var pieces = [];
    if (!isZero(C)) {
      if (isZero(A)) return null;
      pieces.push(texNumber(-C / A));
    }

    if (linear.force !== null) {
      var F = linear.force.F;
      var omegaF = linear.force.omega;
      var kind = linear.force.kind;
      var natural = omegaF * omegaF + A;
      var resonant = Math.abs(natural) < 1e-9 && isZero(B);
      if (resonant) {
        var amplitude = (kind === "sin" ? -F : F) / (2 * omegaF);
        var factor2 = isZero(omegaF - 1) ? "" : texNumber(omegaF);
        pieces.push(coeffTex(amplitude) + xName + "\\" + (kind === "sin" ? "cos" : "sin") +
          "\\left(" + factor2 + xName + "\\right)");
      } else {
        var denominator = natural * natural + B * B * omegaF * omegaF;
        var P = kind === "sin" ? (-F * natural) / denominator : (F * B * omegaF) / denominator;
        var Q = kind === "sin" ? (-F * B * omegaF) / denominator : (-F * natural) / denominator;
        pieces.push(trigPiece(P, "sin", omegaF, xName));
        pieces.push(trigPiece(Q, "cos", omegaF, xName));
      }
    }

    return {
      latex: "y\\left(" + xName + "\\right) = " + joinSum(hom.concat(pieces)),
      text: "y = " + homText.join(" + ") + (pieces.length === 0 ? "" : " + " + pieces.join(" + ")),
    };
  }

  /** Явное решение линейной системы (n = 1, 2) через собственные моды. */
  function analyticSystem(A, b, names, t0, x0, tName) {
    var n = names.length;
    b.forEach(function (value) {
      if (Math.abs(value) > 1e-9) n = -1;
    });
    if (n === -1) return null;

    if (n === 1) {
      var a = A[0][0];
      if (isZero(a)) {
        return {
          latex: names[0] + "\\left(" + tName + "\\right) = " + texNumber(x0[0]),
          text: names[0] + " = " + texNumber(x0[0]),
        };
      }
      return {
        latex: names[0] + "\\left(" + tName + "\\right) = " + coeffTex(x0[0]) + expTex(a, t0, tName),
        text: names[0] + " = " + textCoeff(x0[0]) + "e^(" +
          (isZero(t0) ? texNumber(a) + tName : texNumber(a) + "(" + tName + " - " + texNumber(t0) + ")") + ")",
      };
    }

    if (n !== 2) return null;
    var a11 = A[0][0];
    var a12 = A[0][1];
    var a21 = A[1][0];
    var a22 = A[1][1];
    var trace = a11 + a22;
    var determinant = a11 * a22 - a12 * a21;
    var discriminant = trace * trace - 4 * determinant;
    var lines = [];
    var texts = [];

    if (discriminant < -1e-12) {
      // Комплексные λ = real ± i·omega.
      var real = trace / 2;
      var omega = Math.sqrt(-discriminant) / 2;
      var vx = real - a22;
      var vy = omega;
      if (Math.abs(vx) + Math.abs(vy) < 1e-9) {
        vx = a12;
        vy = real - a11;
      }
      var u = [vx, a21];
      var w = [vy, 0];
      var detC = u[0] * w[1] - u[1] * w[0];
      if (Math.abs(detC) < 1e-12) return null;
      var C1 = (x0[0] * w[1] - x0[1] * w[0]) / detC;
      var C2 = (u[0] * x0[1] - u[1] * x0[0]) / detC;
      var damp = expTex(real, t0, tName);
      for (var i = 0; i < 2; i += 1) {
        var P = C1 * u[i] + C2 * w[i];
        var Q = C2 * u[i] - C1 * w[i];
        var inner = joinSum([
          trigShift(P, "cos", omega, t0, tName),
          trigShift(Q, "sin", omega, t0, tName),
        ]);
        var body = damp === "" ? inner : damp + "\\left(" + inner + "\\right)";
        lines.push(names[i] + "\\left(" + tName + "\\right) = " + body);
        texts.push(names[i] + " = " + dampedText(P, Q, real, omega, t0, tName));
      }
    } else if (discriminant > 1e-12) {
      var root = Math.sqrt(discriminant);
      var lambda1 = (trace - root) / 2;
      var lambda2 = (trace + root) / 2;
      var eigenvector = function (lambda) {
        var r1 = a11 - lambda;
        var r2 = a12;
        var r3 = a21;
        var r4 = a22 - lambda;
        if (Math.abs(r2) + Math.abs(r3) > 1e-9) {
          if (Math.abs(r2) >= Math.abs(r3)) return [r2, -r1];
          return [r4, -r3];
        }
        return [1, 0];
      };
      var v1 = eigenvector(lambda1);
      var v2 = eigenvector(lambda2);
      var detV = v1[0] * v2[1] - v1[1] * v2[0];
      if (Math.abs(detV) < 1e-12) return null;
      var k1 = (x0[0] * v2[1] - x0[1] * v2[0]) / detV;
      var k2 = (v1[0] * x0[1] - v1[1] * x0[0]) / detV;
      for (var j = 0; j < 2; j += 1) {
        var sum = joinSum([
          isZero(k1 * v1[j]) ? "" : coeffTex(k1 * v1[j]) + expTex(lambda1, t0, tName),
          isZero(k2 * v2[j]) ? "" : coeffTex(k2 * v2[j]) + expTex(lambda2, t0, tName),
        ]);
        lines.push(names[j] + "\\left(" + tName + "\\right) = " + sum);
        texts.push(names[j] + " = " + joinSum([
          termText(k1 * v1[j], lambda1, t0, tName),
          termText(k2 * v2[j], lambda2, t0, tName),
        ]));
      }
    } else {
      return null; // кратный корень — численно
    }

    return {
      latex: "\\begin{gathered}" + lines.join(" \\\\ ") + "\\end{gathered}",
      text: texts.join("; "),
    };
  }

  /**
   * Численно решить систему ОДУ первого порядка.
   *
   * Синтаксис: `x' = -x + y, y' = x - y, x(0) = 1, y(0) = 0, t = 0..10`
   * (флаг `plot` рисует все переменные на одном графике).
   *
   * @param body - аргументы тега `#sys`.
   * @returns `{ ok: true, table, svg?, text }` либо `{ ok: false, reason }`.
   */
  function computeSystem(body) {
    try {
      var parts = splitCommas(normalizeOdeText(body));
      var params = collectParams(parts);
      var equations = [];
      var conditions = {};
      var tName = "t";
      var from = null;
      var to = null;
      var t0 = null;
      var wantPlot = false;
      var wantNumeric = false;

      parts.forEach(function (part) {
        if (/^\s*plot\s*$/i.test(part)) {
          wantPlot = true;
          return;
        }
        if (/^\s*numeric\s*$/i.test(part)) {
          wantNumeric = true;
          return;
        }
        if (Object.prototype.hasOwnProperty.call(params, (/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*/.exec(part) || [])[1] || "")) {
          return; // параметр
        }
        var equation = /^\s*([A-Za-z_][A-Za-z0-9_]*)'\s*=\s*(.+)$/.exec(part);
        if (equation !== null) {
          equations.push({ name: equation[1], rhs: parse(equation[2]) });
          return;
        }
        var range = new RegExp("^\\s*([A-Za-z_][A-Za-z0-9_]*)\\s*=\\s*(" + NUMBER_LITERAL +
          ")\\s*\\.\\.\\s*(" + NUMBER_LITERAL + ")\\s*$").exec(part);
        if (range !== null) {
          tName = range[1];
          from = Number(range[2]);
          to = Number(range[3]);
          return;
        }
        var condition = /^\s*([A-Za-z_][A-Za-z0-9_]*)\s*\(\s*([^)]*)\s*\)\s*=\s*(.+)$/.exec(part);
        if (condition !== null) {
          var point = evaluate(parse(condition[2]), params);
          if (t0 === null) t0 = point;
          else if (Math.abs(t0 - point) > 1e-9) throw new Error("#sys: начальные условия в разных точках");
          conditions[condition[1]] = evaluate(parse(condition[3]), params);
          return;
        }
        throw new Error("#sys: непонятная часть «" + part.trim() + "»");
      });

      if (equations.length === 0) throw new Error("#sys: нужны уравнения вида x' = …");
      if (t0 === null) throw new Error("#sys: нет начальных условий");
      equations.forEach(function (equation) {
        if (conditions[equation.name] === void 0) throw new Error("#sys: нет начального условия для " + equation.name);
      });
      equations.forEach(function (equation) {
        equation.rhs = substituteParams(equation.rhs, params);
      });
      var equationNames = equations.map(function (equation) {
        return equation.name;
      });
      Object.keys(params).forEach(function (name) {
        if (equationNames.indexOf(name) !== -1 || name === tName) {
          throw new Error("#sys: параметр не может называться как переменная: " + name);
        }
      });
      Object.keys(conditions).forEach(function (name) {
        if (equationNames.indexOf(name) === -1) {
          throw new Error("#sys: начальное условие для " + name + " лишнее");
        }
      });
      if (from === null) {
        from = t0;
        to = t0 + 1;
      } else if (Math.abs(from - t0) > 1e-9) {
        throw new Error("#sys: диапазон должен начинаться с точки начального условия");
      }
      if (!(to > from)) throw new Error("#sys: конец диапазона должен быть больше начала");

      var names = equations.map(function (equation) {
        return equation.name;
      });
      var steps = 2000;
      var h = (to - from) / steps;
      var initial = names.map(function (name) {
        return conditions[name];
      });
      var linearSystem = detectLinearSystem(equations, names, tName);
      var analytic = linearSystem === null ? null : analyticSystem(linearSystem.A, linearSystem.b, names, t0, initial, tName);

      var state = initial.slice();

      function deriv(t, values) {
        var scope = {};
        scope[tName] = t;
        names.forEach(function (name, index) {
          scope[name] = values[index];
        });
        return equations.map(function (equation) {
          var value = evaluate(equation.rhs, scope);
          if (!isFinite(value)) throw new Error("#sys: решение ушло в бесконечность");
          return value;
        });
      }

      var samples = [];
      function sample(t, values) {
        samples.push({ t: t, values: values.slice() });
      }

      var wanted = 5;
      sample(from, state);
      for (var step = 0; step < steps; step += 1) {
        var t = from + step * h;
        var k1 = deriv(t, state);
        var k2 = deriv(t + h / 2, state.map(function (value, index) { return value + (h / 2) * k1[index]; }));
        var k3 = deriv(t + h / 2, state.map(function (value, index) { return value + (h / 2) * k2[index]; }));
        var k4 = deriv(t + h, state.map(function (value, index) { return value + h * k3[index]; }));
        state = state.map(function (value, index) {
          return value + (h / 6) * (k1[index] + 2 * k2[index] + 2 * k3[index] + k4[index]);
        });
        var nextT = from + (step + 1) * h;
        if (samples.length < wanted && nextT >= from + ((to - from) * samples.length) / (wanted - 1) - 1e-12) {
          sample(nextT, state);
        }
      }
      if (samples.length < wanted) sample(to, state);

      var ts = samples.map(function (item) {
        return formatNumber(Number(item.t.toPrecision(4)));
      });
      var cols = "c|" + new Array(samples.length).join("c");
      var rows = [tName + " & " + ts.join(" & ")];
      names.forEach(function (name, index) {
        rows.push(name + " & " + samples.map(function (item) {
          return formatNumber(Number(item.values[index].toPrecision(6)));
        }).join(" & "));
      });
      var tableLatex = "\\begin{array}{" + cols + "} " + rows.join(" \\\\ ") + " \\end{array}";
      var tableText = samples.map(function (item) {
        return tName + " = " + formatNumber(item.t) + ": " + names.map(function (name, index) {
          return name + " = " + formatNumber(item.values[index]);
        }).join(", ");
      }).join("; ");

      var result = {
        ok: true,
        latex: analytic === null ? "" : analytic.latex,
        text: analytic === null ? tableText : analytic.text,
      };
      if (analytic === null || wantNumeric) {
        result.table = tableLatex;
        result.text = analytic === null ? tableText : analytic.text + "; " + tableText;
      }
      if (wantPlot) {
        var chart = chartFromSeries(
          names.map(function (name, index) {
            return {
              label: name,
              points: samples.map(function (item) {
                return [item.t, item.values[index]];
              }),
            };
          }),
          from,
          to,
        );
        if (!chart.ok) return chart;
        result.svg = chart.svg;
        result.text += "; " + chart.text;
      }
      return result;
    } catch (error) {
      return { ok: false, reason: String((error && error.message) || error) };
    }
  }

  /** Теги-директивы: `#solve`, `#diff`, `#int`, `#eval`. */
  var TAGS = /^\s*#(solve|diff|int|integrate|eval|calc|ode|sys|plot3|plot|factor|stationary)\s+(.+?)\s*$/;

  /** Разбить аргументы по запятым верхнего уровня. */
  function splitCommas(text) {
    var parts = [];
    var depth = 0;
    var current = "";
    for (var i = 0; i < text.length; i += 1) {
      var ch = text[i];
      if (ch === "(" || ch === "[") depth += 1;
      else if (ch === ")" || ch === "]") depth -= 1;
      if (ch === "," && depth === 0) {
        parts.push(current.trim());
        current = "";
        continue;
      }
      current += ch;
    }
    if (current.trim() !== "") parts.push(current.trim());
    return parts;
  }

  /** Превратить строку с тегом в вызов движка. */
  function buildTagExpression(tag, body) {
    if (tag === "solve") return "solve(" + body + ")";
    if (tag === "factor") return "factor(" + body + ")";
    if (tag === "stationary") return "stationary(" + body + ")";
    if (tag === "eval" || tag === "calc") return body;
    if (tag === "diff") {
      return body.indexOf(",") === -1 ? "diff(" + body + ", x)" : "diff(" + body + ")";
    }
    if (tag === "int" || tag === "integrate") {
      var parts = splitCommas(body);
      if (parts.length !== 3) throw new Error("#int: нужно «выражение, a, b»");
      var vars = collectVars(parse(parts[0]));
      if (vars.length !== 1) throw new Error("#int: в выражении должна быть ровно одна переменная");
      return "integrate(" + parts[0] + ", " + vars[0] + ", " + parts[1] + ", " + parts[2] + ")";
    }
    throw new Error("неизвестный тег #" + tag);
  }

  /**
   * Найти в тексте строку-вычисление.
   *
   * Поддерживаются:
   *   `= выражение`              — вычислить;
   *   `= x^2 - 4x + 3 = 0`       — уравнение: решается автоматически;
   *   `#solve x^2 - 4x + 3 = 0`  — то же явным тегом;
   *   `#diff x^3`                — производная (переменная x по умолчанию);
   *   `#int sin(x), 0, pi`       — определённый интеграл;
   *   `#eval 2^10`               — просто значение.
   *
   * @param text - текст сообщения пользователя.
   * @param from - с чего искать.
   * @returns Кандидат `{ id, start, end, data }` или `undefined`.
   */
  function findCalc(text, from) {
    var source = String(text == null ? "" : text);
    var index = Math.max(0, Number(from) || 0);
    if (index === 0) HISTORY.length = 0;

    while (index <= source.length) {
      var lineEnd = source.indexOf("\n", index);
      if (lineEnd === -1) lineEnd = source.length;

      var line = source.slice(index, lineEnd);
      var result = null;

      // Естественный ввод: строка начинается с известной функции — вычисляем.
      if (result === null) {
        var bare = /^\s*(mean|median|std|var|sum|linfit|corr|det|inv|trace|transpose|eig|linsolve|plot3|plot|diff|integrate|solve|grad|div|curl|lap|factor|stationary)\s*\(([\s\S]*)\)\s*$/.exec(line);
        if (bare !== null) {
          if (bare[1] === "plot") result = computePlot(bare[2]);
          else if (bare[1] === "plot3") result = computePlot3(bare[2]);
          else result = compute(bare[1] + "(" + bare[2] + ")");
        }
      }

      var plain = /^\s*=\s*(?!=)(.+?)\s*$/.exec(line);
      if (plain !== null) {
        var plot3Call = /^\s*plot3\s*\(([\s\S]*)\)\s*$/.exec(plain[1]);
        var plotCall = plot3Call === null ? /^\s*plot\s*\(([\s\S]*)\)\s*$/.exec(plain[1]) : null;
        var arrow = plot3Call === null && plotCall === null ? splitArrow(plain[1]) : null;
        if (plot3Call !== null) {
          result = computePlot3(plot3Call[1]);
        } else if (plotCall !== null) {
          result = computePlot(plotCall[1]);
        } else {
          result = arrow === null ? compute(plain[1]) : computeConversion(arrow[0], arrow[1]);
        }
      } else {
        var tagged = TAGS.exec(line);
        if (tagged !== null) {
          try {
            if (tagged[1] === "ode") {
              result = computeOde(tagged[2]);
            } else if (tagged[1] === "sys") {
              result = computeSystem(tagged[2]);
            } else if (tagged[1] === "plot3") {
              result = computePlot3(tagged[2]);
            } else if (tagged[1] === "plot") {
              result = computePlot(tagged[2]);
            } else if (tagged[1] === "eval" || tagged[1] === "calc") {
              var tagArrow = splitArrow(tagged[2]);
              result = tagArrow === null
                ? compute(tagged[2])
                : computeConversion(tagArrow[0], tagArrow[1]);
            } else {
              result = compute(buildTagExpression(tagged[1], tagged[2]));
            }
          } catch (error) {
            result = null;
          }
        }
      }

      if (result !== null && result.ok) {
        if (typeof result.value === "number" || isComplex(result.value)) {
          HISTORY.unshift(result.value);
          if (HISTORY.length > 20) HISTORY.pop();
        }
        return {
          id: "user-calc",
          start: index,
          end: lineEnd,
          data: {
            expr: line.trim(),
            latex: result.latex || "",
            table: result.table || "",
            text: result.text,
            svg: result.svg || "",
          },
        };
      }

      if (lineEnd >= source.length) break;
      index = lineEnd + 1;
    }

    return void 0;
  }

  root.DshCalc = {
    parse: parse,
    evaluate: evaluate,
    differentiate: differentiate,
    simplify: simplify,
    toLatex: toLatex,
    compute: compute,
    findCalc: findCalc,
    history: function () {
      return HISTORY.slice();
    },
    computeOde: computeOde,
    computeSystem: computeSystem,
    computeConversion: computeConversion,
    computePlot: computePlot,
    UNITS: UNITS,
    collectVars: collectVars,
    formatNumber: formatNumber,
    CONSTANTS: CONSTANTS,
    version: "0.3.0",
  };
})(typeof globalThis !== "undefined" ? globalThis : this);
