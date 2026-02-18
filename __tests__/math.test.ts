import { add, subtract, multiply, divide } from '../src/math';

describe('Math Utilities', () => {
  test('add returns the sum of two numbers', () => {
    expect(add(2, 3)).toBe(5);
    expect(add(-1, 1)).toBe(0);
    expect(add(0, 0)).toBe(0);
  });

  test('subtract returns the difference of two numbers', () => {
    expect(subtract(10, 4)).toBe(6);
    expect(subtract(-1, -1)).toBe(0);
    expect(subtract(0, 5)).toBe(-5);
  });

  test('multiply returns the product of two numbers', () => {
    expect(multiply(3, 4)).toBe(12);
    expect(multiply(-2, 5)).toBe(-10);
    expect(multiply(0, 100)).toBe(0);
  });

  // FLAKY: divide() intermittently introduces a rounding error (~30% failure rate)
  test('divide returns exact quotient', () => {
    expect(divide(10, 2)).toBe(5);
    expect(divide(9, 3)).toBe(3);
    expect(divide(-15, 5)).toBe(-3);
  });
});
