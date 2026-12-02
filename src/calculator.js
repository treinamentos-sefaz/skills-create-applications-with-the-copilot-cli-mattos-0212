#!/usr/bin/env node
/**
 * Calculadora CLI
 *
 * Operações suportadas:
 *   add       (adição)        a + b
 *   subtract  (subtração)     a - b
 *   multiply  (multiplicação) a * b
 *   divide    (divisão)       a / b  (divisão por zero gera erro)
 *
 * Uso: node src/calculator.js <operação> <a> <b>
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

const operations = { add: addition, subtract: subtraction, multiply: multiplication, divide: division };

function main(argv) {
  const [op, rawA, rawB] = argv;
  const usage = 'Uso: node calculator.js <add|subtract|multiply|divide> <a> <b>';

  if (!op || rawA === undefined || rawB === undefined) {
    console.error(usage);
    return 1;
  }
  if (!Object.hasOwn(operations, op)) {
    console.error(`Operação inválida: "${op}". ${usage}`);
    return 1;
  }

  const a = Number(rawA);
  const b = Number(rawB);
  if (rawA.trim() === '' || rawB.trim() === '' || Number.isNaN(a) || Number.isNaN(b)) {
    console.error('Erro: os operandos devem ser números válidos.');
    return 1;
  }

  try {
    console.log(operations[op](a, b));
    return 0;
  } catch (err) {
    console.error(`Erro: ${err.message}`);
    return 1;
  }
}

if (require.main === module) {
  process.exitCode = main(process.argv.slice(2));
}

module.exports = { addition, subtraction, multiplication, division };
