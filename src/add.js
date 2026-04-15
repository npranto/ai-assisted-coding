/**
 * Adds two numbers together.
 *
 * @param {number} a - The first number to add.
 * @param {number} b - The second number to add.
 * @returns {number} The sum of the two numbers.
 */
export function add(a, b) {
  return a + b;
}

/**
 * Adds multiple numbers together.
 *
 * @param {...number} numbers - The numbers to add.
 * @returns {number} The sum of the numbers.
 */
export function addMultiple(...numbers) {
  return numbers.reduce((sum, num) => sum + num, 0);
}

export default add;
