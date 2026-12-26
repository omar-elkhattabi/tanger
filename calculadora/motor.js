// Motor de cálculo: analiza la expresión sin usar eval().
// Notación interna: punto decimal, operadores + − × ÷ ^, posfijos ² ⁻¹ ! %, exponente "E".
const Motor = (() => {
  const TOKEN = /\d+\.?\d*(?:E[+-]?\d+)?|\.\d+|sin|cos|tan|ln|log|⁻¹|[+−×÷^²!%()πe√]/y;

  function tokenize(src) {
    const out = [];
    TOKEN.lastIndex = 0;
    while (TOKEN.lastIndex < src.length) {
      const m = TOKEN.exec(src);
      if (!m) throw Error('Expresión no válida');
      out.push(m[0]);
    }
    return out;
  }

  // Elimina el ruido binario: 0,3 − 0,1 − 0,2 debe dar 0.
  const add = (a, b) => {
    const r = a + b;
    return Math.abs(r) < 1e-15 * Math.max(Math.abs(a), Math.abs(b)) ? 0 : r;
  };
  const snap = v => +v.toFixed(15);

  function divide(a, b) {
    if (b === 0) throw Error('No se puede dividir entre cero');
    return a / b;
  }
  function factorial(n) {
    if (n < 0 || !Number.isInteger(n)) throw Error('Factorial solo de enteros positivos');
    if (n > 170) throw Error('Número demasiado grande');
    let r = 1;
    for (let i = 2; i <= n; i++) r *= i;
    return r;
  }
  function call(f, x, deg) {
    if (f === '√') { if (x < 0) throw Error('Raíz de un negativo'); return Math.sqrt(x); }
    if (f === 'ln' || f === 'log') {
      if (x <= 0) throw Error('Logaritmo no definido');
      return f === 'ln' ? Math.log(x) : Math.log10(x);
    }
    const a = deg ? (x % 360) * Math.PI / 180 : x;
    if (f === 'sin') return snap(Math.sin(a));
    if (f === 'cos') return snap(Math.cos(a));
    if (snap(Math.cos(a)) === 0) throw Error('Tangente no definida');
    return snap(Math.tan(a));
  }

  function evaluate(src, deg = true) {
    const t = tokenize(src);
    let i = 0, pct = false; // pct: el último término es solo un porcentaje (10%)

    function sum() {
      let v = product();
      while (t[i] === '+' || t[i] === '−') {
        const sign = t[i++] === '+' ? 1 : -1;
        const r = product();
        v = add(v, sign * (pct ? v * r : r)); // 200 + 10% = 220
        pct = false;
      }
      return v;
    }
    function product() {
      let v = unary();
      for (;;) {
        const op = t[i];
        if (op === '×' || op === '÷') { i++; const r = unary(); v = op === '×' ? v * r : divide(v, r); }
        else if (op && /^[\d.(πe√sctl]/.test(op)) v *= unary(); // 2π, 3(4+1)
        else return v;
        pct = false;
      }
    }
    function unary() {
      if (t[i] === '−') { i++; return -unary(); }
      const v = postfix();
      if (t[i] !== '^') return v;
      i++;
      const r = v ** unary();
      pct = false;
      return r;
    }
    function postfix() {
      let v = primary();
      pct = false;
      for (;; i++) {
        if (t[i] === '²') { v *= v; pct = false; }
        else if (t[i] === '⁻¹') { v = divide(1, v); pct = false; }
        else if (t[i] === '!') { v = factorial(v); pct = false; }
        else if (t[i] === '%') { v /= 100; pct = true; }
        else return v;
      }
    }
    function primary() {
      const k = t[i++];
      if (k === undefined) throw Error('Expresión incompleta');
      if (/^[\d.]/.test(k)) return +k;
      if (k === 'π') return Math.PI;
      if (k === 'e') return Math.E;
      const fn = k === '(' ? null : k;
      if (fn && (!/^(sin|cos|tan|ln|log|√)$/.test(fn) || t[i++] !== '(')) throw Error('Expresión incompleta');
      const v = sum();
      if (t[i] === ')') i++; // los paréntesis finales se cierran solos
      else if (i < t.length) throw Error('Expresión no válida');
      return fn ? call(fn, v, deg) : v;
    }

    const v = sum();
    if (i < t.length) throw Error('Expresión no válida');
    if (Number.isNaN(v)) throw Error('Resultado no definido');
    if (!Number.isFinite(v)) throw Error('Número demasiado grande');
    return v;
  }

  // Formato español: coma decimal y espacio fino entre millares.
  const group = n => {
    const [, int, rest] = n.match(/^(\d*)(.*)$/);
    return int.replace(/\B(?=(\d{3})+$)/g, '\u202f') + rest.replace('.', ',');
  };
  const pretty = src => src
    .replace(/\d+\.?\d*(?:E[+-]?\d+)?/g, n => { const [m, x] = n.split('E'); return group(m) + (x ? '×10^' + (+x) : ''); })
    .replace(/([+−×÷])/g, (op, _, at, all) => (at && !/[+−×÷(^\s]/.test(all[at - 1]) ? ` ${op} ` : op));
  const format = v => {
    const [m, x] = String(+v.toPrecision(12)).split('e');
    return (m[0] === '-' ? '−' : '') + group(m.replace('-', '')) + (x ? '×10^' + (+x) : '');
  };

  return { evaluate, format, pretty };
})();
if (typeof module !== 'undefined') module.exports = Motor;
