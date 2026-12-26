// node --test calculadora/motor.test.js
const test = require('node:test'), assert = require('node:assert');
const { evaluate, format } = require('./motor.js');
const ok = {
  '2+3×4': '14', '(2+3)×4': '20', '0.1+0.2': '0,3', '0.3−0.1−0.2': '0', '200+10%': '220', '200−10%': '180',
  '200×10%': '20', '50%': '0,5', '100+10%×2': '100,2', '100+(5+5)%': '110', '−2²': '−4', '(−2)²': '4', '2^3^2': '512', '2^−1': '0,5',
  '2×−5+3': '−7', '2−−5': '7', '2π': '6,28318530718', '3(4+1)': '15', '(1+2': '3', '√(9': '3', '5!': '120', '4⁻¹': '0,25',
  'sin(180)': '0', 'sin(30)': '0,5', 'cos(60)': '0,5', 'tan(45)': '1', 'log(1000)': '3', 'ln(e)': '1',
  '0.333333333333333×3': '1', '1234567.5': '1\u202f234\u202f567,5', '1E+30×2': '2×10^30',
};
for (const [x, y] of Object.entries(ok)) test(`${x} = ${y}`, () => assert.equal(format(evaluate(x)), y));
for (const x of ['', '5÷0', '2+', '√(−1)', 'tan(90)', '171!', '2.5!', 'ln(0)', '10^999', '()', '5)'])
  test(`error: ${x}`, () => assert.throws(() => evaluate(x), Error));
test('radianes', () => assert.equal(format(evaluate('cos(π)', false)), '−1'));
