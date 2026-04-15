import add, { add as addNamed, addMultiple } from '../src/add.js';
import subtract, { subtract as subtractNamed } from '../src/subtract.js';
import multiply, { multiply as multiplyNamed } from '../src/multiply.js';
import divide, { divide as divideNamed } from '../src/divide.js';
import {
  add as addFromIndex,
  subtract as subtractFromIndex,
  multiply as multiplyFromIndex,
  divide as divideFromIndex,
  divide as divideNamedFromIndex,
} from '../src/index.js';

describe('ai-assisted-math utilities', () => {
  test('add returns the sum of two numbers', () => {
    expect(add(1, 2)).toBe(3);
    expect(addNamed(4, 5)).toBe(9);
    expect(addFromIndex(7, 8)).toBe(15);
  });

  test('addMultiple returns the sum of many numbers', () => {
    expect(addMultiple(1, 2, 3, 4)).toBe(10);
    expect(addMultiple()).toBe(0);
  });

  test('subtract returns the difference of two numbers', () => {
    expect(subtract(10, 3)).toBe(7);
    expect(subtractNamed(5, 2)).toBe(3);
    expect(subtractFromIndex(8, 6)).toBe(2);
  });

  test('multiply returns the product of two numbers', () => {
    expect(multiply(6, 7)).toBe(42);
    expect(multiplyNamed(3, 5)).toBe(15);
    expect(multiplyFromIndex(4, 4)).toBe(16);
  });

  test('divide returns the quotient of two numbers', () => {
    expect(divide(10, 2)).toBe(5);
    expect(divideNamed(12, 3)).toBe(4);
    expect(divideFromIndex(9, 3)).toBe(3);
  });

  test('divide throws when divisor is zero', () => {
    expect(() => divide(1, 0)).toThrow('Division by zero is not allowed.');
    expect(() => divideNamed(1, 0)).toThrow('Division by zero is not allowed.');
    expect(() => divideFromIndex(1, 0)).toThrow('Division by zero is not allowed.');
    expect(() => divideNamedFromIndex(1, 0)).toThrow('Division by zero is not allowed.');
  });
});
