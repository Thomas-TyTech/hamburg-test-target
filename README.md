# Hamburg Test Target

A simple utility library providing basic math operations and string utilities for testing and development purposes.

## Installation

```bash
npm install hamburg-test-target
```

## Usage

This library provides both math and string utility functions that you can import and use in your TypeScript/JavaScript projects.

### Math Operations

The main math functions are available from the root of the package:

```typescript
import { add, subtract, multiply } from 'hamburg-test-target';

// Addition
const sum = add(2, 3);
console.log(sum); // 5

// Subtraction
const difference = subtract(10, 4);
console.log(difference); // 6

// Multiplication
const product = multiply(3, 7);
console.log(product); // 21
```

### String Utilities

String utility functions are available from the `src/strings` module:

```typescript
import { reverse, camelToKebab } from 'hamburg-test-target/src/strings';

// Reverse a string
const reversed = reverse("hello");
console.log(reversed); // "olleh"

// Convert camelCase to kebab-case
const kebabCase = camelToKebab("myVariableName");
console.log(kebabCase); // "my-variable-name"
```

## API Reference

### Math Functions

#### `add(a: number, b: number): number`
Returns the sum of two numbers.

- **Parameters:**
  - `a` (number): The first number
  - `b` (number): The second number
- **Returns:** The sum of `a` and `b`

#### `subtract(a: number, b: number): number`
Returns the difference between two numbers.

- **Parameters:**
  - `a` (number): The number to subtract from
  - `b` (number): The number to subtract
- **Returns:** The difference of `a` minus `b`

#### `multiply(a: number, b: number): number`
Returns the product of two numbers.

- **Parameters:**
  - `a` (number): The first number
  - `b` (number): The second number
- **Returns:** The product of `a` and `b`

### String Functions

#### `reverse(str: string): string`
Reverses the characters in a string.

- **Parameters:**
  - `str` (string): The string to reverse
- **Returns:** The reversed string

#### `camelToKebab(str: string): string`
Converts camelCase strings to kebab-case.

- **Parameters:**
  - `str` (string): The camelCase string to convert
- **Returns:** The kebab-case string

## Development

### Running Tests

```bash
npm test
```

This will run all tests for both math operations and string utilities using Node.js built-in test runner.

### Linting

```bash
npm run lint
```

## Examples

Here are some practical examples of using the library:

```typescript
import { add, subtract, multiply } from 'hamburg-test-target';
import { reverse, camelToKebab } from 'hamburg-test-target/src/strings';

// Calculate the area of a rectangle
const width = 5;
const height = 3;
const area = multiply(width, height);
console.log(`Area: ${area} square units`); // Area: 15 square units

// Calculate a running total
let total = 0;
total = add(total, 10);
total = add(total, 25);
total = subtract(total, 5);
console.log(`Final total: ${total}`); // Final total: 30

// Process strings
const userInput = "userName";
const apiEndpoint = camelToKebab(userInput);
console.log(`/api/${apiEndpoint}`); // /api/user-name

const message = "Hello World";
const secretMessage = reverse(message);
console.log(secretMessage); // dlroW olleH
```

## License

This package is intended for testing and development purposes.