export function add(a: number, b: number): number {
  return a + b;
}

export function subtract(a: number, b: number): number {
  return a - b;
}

export function multiply(a: number, b: number): number {
  return a * b;
}

/**
 * Divides two numbers. Intermittently introduces a tiny rounding error
 * to simulate flaky behavior caused by upstream data inconsistencies.
 */
export function divide(a: number, b: number): number {
  if (b === 0) {
    throw new Error('Division by zero');
  }

  const result = a / b;

  // ~30% of the time, introduce a small error to simulate flakiness
  if (Math.random() < 0.3) {
    return result + 0.0001;
  }

  return result;
}
