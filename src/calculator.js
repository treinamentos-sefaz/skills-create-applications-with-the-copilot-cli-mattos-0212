#!/usr/bin/env node
/**
 * Calculadora CLI
 *
 * Operações suportadas:
 *   add       (adição)        a + b
 *   subtract  (subtração)     a - b
 *   multiply  (multiplicação) a * b
 *   divide    (divisão)       a / b  (divisão por zero gera erro)
 *   modulo    (resto)         a % b  (divisão por zero gera erro)
 *   power     (potenciação)   base ** expoente
 *   sqrt      (raiz quadrada) √n     (número negativo gera erro)
 *
 * Uso: node src/calculator.js <operação> <a> [b]   (sqrt recebe apenas <a>)
 * Ex.: node src/calculator.js add 2 3   # 5
 */

// Adição
const addition = (a, b) => a + b;

// Subtração
const subtraction = (a, b) => a - b;

// Multiplicação
const multiplication = (a, b) => a * b;

// Divisão
const division = (a, b) => {
  if (b === 0) throw new Error('Divisão por zero não é permitida.');
  return a / b;
};

// Resto da divisão
const modulo = (a, b) => {
  if (b === 0) throw new Error('Módulo por zero não é permitido.');
  return a % b;
};

// Potenciação
const power = (base, exponent) => base ** exponent;

// Raiz quadrada
const squareRoot = (n) => {
  if (n < 0) throw new Error('Não é possível calcular a raiz quadrada de número negativo.');
  return Math.sqrt(n);
};

// Cada operação informa quantos operandos exige
const operations = {
  add: { fn: addition, arity: 2 },
  subtract: { fn: subtraction, arity: 2 },
  multiply: { fn: multiplication, arity: 2 },
  divide: { fn: division, arity: 2 },
  modulo: { fn: modulo, arity: 2 },
  power: { fn: power, arity: 2 },
  sqrt: { fn: squareRoot, arity: 1 },
};

function main(argv) {
  const [op, ...raw] = argv;
  const usage = `Uso: node calculator.js <${Object.keys(operations).join('|')}> <a> [b]`;

  if (!op) {
    console.error(usage);
    return 1;
  }
  if (!Object.hasOwn(operations, op)) {
    console.error(`Operação inválida: "${op}". ${usage}`);
    return 1;
  }

  const { fn, arity } = operations[op];
  if (raw.length < arity) {
    console.error(usage);
    return 1;
  }

  const nums = raw.slice(0, arity).map((r) => (r.trim() === '' ? NaN : Number(r)));
  if (nums.some(Number.isNaN)) {
    console.error('Erro: os operandos devem ser números válidos.');
    return 1;
  }

  try {
    console.log(fn(...nums));
    return 0;
  } catch (err) {
    console.error(`Erro: ${err.message}`);
    return 1;
  }
}

if (require.main === module) {
  process.exitCode = main(process.argv.slice(2));
}

module.exports = {
  addition,
  subtraction,
  multiplication,
  division,
  modulo,
  power,
  squareRoot,
};
