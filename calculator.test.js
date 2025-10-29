const { add, subtract, multiply, divide } = require('./calculator');

describe('Testes da Calculadora', () => {

  test('deve somar 1 + 2 e retornar 3', () => {
    expect(add(1, 2)).toBe(3);
  });

  test('deve subtrair 5 - 2 e retornar 3', () => {
    expect(subtract(5, 2)).toBe(3);
  });

  test('deve multiplicar 3 * 4 e retornar 12', () => {
    expect(multiply(3, 4)).toBe(12);
  });

  test('deve dividir 10 / 2 e retornar 5', () => {
    expect(divide(10, 2)).toBe(5);
  });

  test('deve lançar um erro ao dividir por zero', () => {
    expect(() => divide(10, 0)).toThrow("Não é possível dividir por zero");
  });

});