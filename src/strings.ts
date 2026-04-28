/**
 * Reverses the characters in a string
 * @param str - The string to reverse
 * @returns The reversed string
 */
export function reverse(str: string): string {
  return str.split('').reverse().join('');
}

/**
 * Converts camelCase to kebab-case
 * @param str - The camelCase string to convert
 * @returns The kebab-case string
 */
export function camelToKebab(str: string): string {
  return str.replace(/[A-Z]/g, (match) => `-${match.toLowerCase()}`);
}
