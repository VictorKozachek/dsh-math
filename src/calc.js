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
      if ("+-*/^%!(),=".indexOf(ch) !== -1) {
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
    if (this.peek() !== null && this.peek().value === "=") {
      this.next();
      return eq(left, this.parseAdditive());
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

    throw new Error("неожиданный токен «" + token.value + "»");
  };

  /** Разобрать строку в AST. */
  function parse(source) {
    return new Parser(tokenize(source)).parse();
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
        throw new Error("неизвестная переменная: " + node.name);
      case "un":
        return node.op === "-" ? -evaluate(node.a, vars) : evaluate(node.a, vars);
      case "bin":
        return evaluateBinary(node, vars);
      case "eq":
        throw new Error("«=» допустимо только внутри solve");
      case "call":
        return evaluateCall(node, vars);
      default:
        throw new Error("неизвестный узел выражения");
    }
  }

  function evaluateBinary(node, vars) {
    var left = evaluate(node.l, vars);
    var right = evaluate(node.r, vars);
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

    if (name === "factorial") return factorial(evaluate(args[0], vars));

    var fn = FUNCS[name];
    if (fn === void 0) throw new Error("неизвестная функция: " + name);
    return fn.apply(null, evaluateArgs(args, vars));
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
        return node.name;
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

  // ------------------------------------------------------------------ ОДУ
  /** Заменить y'' и y' в правой части на ypp и yp — их понимает обычный парсер. */
  function odeRhs(source) {
    return String(source).replace(/y''/g, "ypp").replace(/y'/g, "yp");
  }

  var NUMBER_LITERAL = "-?\\d+(?:\\.\\d+)?(?:[eE][+-]?\\d+)?";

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
      var parts = splitCommas(text);
      if (parts.length < 2) throw new Error("#ode: нужны уравнение и начальное условие");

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

      for (var i = 1; i < parts.length; i += 1) {
        var part = parts[i];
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
          x0 = evaluate(parse(second[1]), {});
          dy0 = evaluate(parse(odeRhs(second[2])), {});
          continue;
        }
        var slope = /^\s*y'\s*\(([^)]*)\)\s*=\s*(.+)$/.exec(part);
        if (slope !== null) {
          if (order !== 2) throw new Error("#ode: y'(0) лишнее для уравнения первого порядка");
          x0 = evaluate(parse(slope[1]), {});
          dy0 = evaluate(parse(odeRhs(slope[2])), {});
          continue;
        }
        var first = /^\s*y\s*\(([^)]*)\)\s*=\s*(.+)$/.exec(part);
        if (first !== null) {
          x0 = evaluate(parse(first[1]), {});
          y0 = evaluate(parse(odeRhs(first[2])), {});
          continue;
        }
        throw new Error("#ode: непонятная часть «" + part.trim() + "»");
      }

      if (y0 === null || x0 === null) throw new Error("#ode: нет начального условия y(x0) = …");
      if (order === 2 && dy0 === null) throw new Error("#ode: для второго порядка нужно y'(x0) = …");
      if (from === null) {
        from = x0;
        to = x0 + 1;
      } else if (Math.abs(from - x0) > 1e-9) {
        throw new Error("#ode: диапазон должен начинаться с точки начального условия");
      }
      if (!(to > from)) throw new Error("#ode: конец диапазона должен быть больше начала");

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

      // Компактная таблица: x и y (для второго порядка ещё y').
      var cols = "c|" + new Array(samples.length).join("c");
      var xs = samples.map(function (item) { return formatNumber(Number(item.x.toPrecision(4))); });
      var ys = samples.map(function (item) { return formatNumber(Number(item.y.toPrecision(6))); });
      var rows = ["x & " + xs.join(" & ")];
      rows.push("\\hline y & " + ys.join(" & "));
      if (order === 2) {
        var ds = samples.map(function (item) { return formatNumber(Number(item.dy.toPrecision(6))); });
        rows.push("y' & " + ds.join(" & "));
      }
      var latex = "\\begin{array}{" + cols + "} " + rows.join(" \\\\ ") + " \\end{array}";

      var text = samples.map(function (item) {
        return "y(" + formatNumber(item.x) + ") = " + formatNumber(item.y);
      }).join(", ");

      return { ok: true, latex: latex, text: text };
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
      // «= x^2 - 4x + 3 = 0» — уравнение: решаем относительно единственной переменной
      var result = ast.type === "eq" ? solveEquation(ast) : evaluate(ast, vars || {});
      return formatResult(result);
    } catch (error) {
      return { ok: false, reason: String((error && error.message) || error) };
    }
  }

  function formatResult(result) {
    if (result !== null && typeof result === "object") {
      if (typeof result.symbolic === "string") return { ok: true, latex: result.symbolic, text: result.symbolic };
      if (Array.isArray(result.roots)) {
        var list = result.roots
          .map(function (value) {
            return formatNumber(value);
          })
          .join(",\\ ");
        var rootName = result.name || "x";
        return {
          ok: true,
          latex: result.roots.length === 0 ? "\\text{нет корней}" : rootName + " = " + list,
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
  /** Теги-директивы: `#solve`, `#diff`, `#int`, `#eval`. */
  var TAGS = /^\s*#(solve|diff|int|integrate|eval|calc|ode)\s+(.+?)\s*$/;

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

    while (index <= source.length) {
      var lineEnd = source.indexOf("\n", index);
      if (lineEnd === -1) lineEnd = source.length;

      var line = source.slice(index, lineEnd);
      var result = null;

      var plain = /^\s*=\s*(?!=)(.+?)\s*$/.exec(line);
      if (plain !== null) {
        result = compute(plain[1]);
      } else {
        var tagged = TAGS.exec(line);
        if (tagged !== null) {
          try {
            result = tagged[1] === "ode"
              ? computeOde(tagged[2])
              : compute(buildTagExpression(tagged[1], tagged[2]));
          } catch (error) {
            result = null;
          }
        }
      }

      if (result !== null && result.ok) {
        return {
          id: "user-calc",
          start: index,
          end: lineEnd,
          data: { expr: line.trim(), latex: result.latex, text: result.text },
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
    computeOde: computeOde,
    collectVars: collectVars,
    formatNumber: formatNumber,
    CONSTANTS: CONSTANTS,
    version: "0.3.0",
  };
})(typeof globalThis !== "undefined" ? globalThis : this);
