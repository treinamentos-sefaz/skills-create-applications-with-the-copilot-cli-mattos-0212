const { spawnSync } = require('child_process');
const path = require('path');
const {
  addition,
  subtraction,
  multiplication,
  division,
  modulo,
  power,
  squareRoot,
} = require('../calculator');

describe('addition', () => {
  test('2 + 3 = 5', () => expect(addition(2, 3)).toBe(5));
  test('números negativos', () => expect(addition(-2, -3)).toBe(-5));
  test('positivo + negativo', () => expect(addition(5, -8)).toBe(-3));
  test('zero é elemento neutro', () => expect(addition(7, 0)).toBe(7));
  test('decimais', () => expect(addition(0.5, 0.25)).toBeCloseTo(0.75));
  test('números grandes', () => expect(addition(1e15, 1e15)).toBe(2e15));
});

describe('subtraction', () => {
  test('10 - 4 = 6', () => expect(subtraction(10, 4)).toBe(6));
  test('resultado negativo', () => expect(subtraction(4, 10)).toBe(-6));
  test('subtrair negativo', () => expect(subtraction(3, -2)).toBe(5));
  test('subtrair zero', () => expect(subtraction(9, 0)).toBe(9));
  test('decimais', () => expect(subtraction(0.3, 0.1)).toBeCloseTo(0.2));
});

describe('multiplication', () => {
  test('45 * 2 = 90', () => expect(multiplication(45, 2)).toBe(90));
  test('por zero', () => expect(multiplication(123, 0)).toBe(0));
  test('negativo * negativo', () => expect(multiplication(-4, -3)).toBe(12));
  test('negativo * positivo', () => expect(multiplication(-4, 3)).toBe(-12));
  test('decimais', () => expect(multiplication(0.5, 0.5)).toBeCloseTo(0.25));
  test('por um', () => expect(multiplication(8, 1)).toBe(8));
});

describe('division', () => {
  test('20 / 5 = 4', () => expect(division(20, 5)).toBe(4));
  test('resultado decimal', () => expect(division(1, 4)).toBe(0.25));
  test('negativos', () => expect(division(-10, 2)).toBe(-5));
  test('negativo / negativo', () => expect(division(-10, -2)).toBe(5));
  test('zero dividido por número', () => expect(division(0, 5)).toBe(0));
  test('divisão por zero lança erro', () => {
    expect(() => division(10, 0)).toThrow('Divisão por zero');
  });
  test('0 / 0 lança erro', () => {
    expect(() => division(0, 0)).toThrow();
  });
});

describe('modulo', () => {
  test('5 % 2 = 1', () => expect(modulo(5, 2)).toBe(1));
  test('módulo decimal', () => expect(modulo(5.5, 2)).toBeCloseTo(1.5));
  test('10 % 3 = 1', () => expect(modulo(10, 3)).toBe(1));
  test('divisível', () => expect(modulo(10, 5)).toBe(0));
  test('dividendo negativo', () => expect(modulo(-7, 3)).toBe(-1));
  test('módulo por zero lança erro', () => {
    expect(() => modulo(5, 0)).toThrow('Módulo por zero');
  });
});

describe('power', () => {
  test('2^3 = 8', () => expect(power(2, 3)).toBe(8));
  test('base negativa', () => expect(power(-2, 3)).toBe(-8));
  test('2^8 = 256', () => expect(power(2, 8)).toBe(256));
  test('expoente zero', () => expect(power(5, 0)).toBe(1));
  test('expoente negativo', () => expect(power(2, -2)).toBe(0.25));
  test('expoente fracionário', () => expect(power(9, 0.5)).toBe(3));
  test('0^0 = 1', () => expect(power(0, 0)).toBe(1));
});

describe('squareRoot', () => {
  test('√-0 não lança erro', () => expect(squareRoot(-0) + 0).toBe(0));
  test('√16 = 4', () => expect(squareRoot(16)).toBe(4));
  test('√0 = 0', () => expect(squareRoot(0)).toBe(0));
  test('não inteiro', () => expect(squareRoot(2)).toBeCloseTo(1.41421356));
  test('número negativo lança erro', () => {
    expect(() => squareRoot(-1)).toThrow('raiz quadrada');
  });
});

describe('CLI', () => {
  const script = path.join(__dirname, '..', 'calculator.js');
  const run = (...args) =>
    spawnSync('node', [script, ...args], { encoding: 'utf8' });

  test.each([
    [['add', '2', '3'], '5'],
    [['subtract', '10', '4'], '6'],
    [['multiply', '45', '2'], '90'],
    [['divide', '20', '5'], '4'],
    [['modulo', '5', '2'], '1'],
    [['modulo', '10', '3'], '1'],
    [['power', '2', '3'], '8'],
    [['power', '2', '8'], '256'],
    [['sqrt', '16'], '4'],
  ])('%j imprime %s', (args, expected) => {
    const r = run(...args);
    expect(r.status).toBe(0);
    expect(r.stdout.trim()).toBe(expected);
  });

  test('divisão por zero retorna erro', () => {
    const r = run('divide', '1', '0');
    expect(r.status).toBe(1);
    expect(r.stderr).toMatch(/Divisão por zero/);
  });

  test('operando inválido', () => {
    const r = run('add', 'a', '2');
    expect(r.status).toBe(1);
    expect(r.stderr).toMatch(/números válidos/);
  });

  test('sqrt de negativo retorna erro', () => {
    const r = run('sqrt', '-4');
    expect(r.status).toBe(1);
    expect(r.stderr).toMatch(/raiz quadrada/);
  });

  test('modulo por zero retorna erro', () => {
    const r = run('modulo', '5', '0');
    expect(r.status).toBe(1);
    expect(r.stderr).toMatch(/Módulo por zero/);
  });

  test('operação desconhecida', () => {
    const r = run('foo', '2', '3');
    expect(r.status).toBe(1);
    expect(r.stderr).toMatch(/Operação inválida/);
  });

  test('argumentos ausentes', () => {
    const r = run('add', '1');
    expect(r.status).toBe(1);
    expect(r.stderr).toMatch(/Uso:/);
  });
});
