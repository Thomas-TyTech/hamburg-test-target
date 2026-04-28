# Math Utility Library

A simple utility library providing basic math operations for TypeScript and JavaScript projects.

## Installation

```bash
npm install
```

## Usage

This library provides three core math functions that you can import and use in your projects.

### Importing Functions

```typescript
import { add, subtract, multiply } from './index.js';
```

### Basic Operations

#### Addition
```typescript
const result = add(5, 3);
console.log(result); // 8
```

#### Subtraction
```typescript
const result = subtract(10, 4);
console.log(result); // 6
```

#### Multiplication
```typescript
const result = multiply(6, 7);
console.log(result); // 42
```

### Example Usage

```typescript
import { add, subtract, multiply } from './index.js';

// Calculate the area of a rectangle
const width = 8;
const height = 5;
const area = multiply(width, height);
console.log(`Area: ${area} square units`); // Area: 40 square units

// Calculate a total with tax
const subtotal = add(100, 50);
const tax = multiply(subtotal, 0.08);
const total = add(subtotal, tax);
console.log(`Total with tax: $${total}`); // Total with tax: $162

// Calculate change
const payment = 200;
const change = subtract(payment, total);
console.log(`Change: $${change}`); // Change: $38
```

## API Reference

### `add(a: number, b: number): number`
Returns the sum of two numbers.

**Parameters:**
- `a` (number): The first number
- `b` (number): The second number

**Returns:** The sum of a and b

### `subtract(a: number, b: number): number`
Returns the difference between two numbers.

**Parameters:**
- `a` (number): The number to subtract from
- `b` (number): The number to subtract

**Returns:** The difference of a minus b

### `multiply(a: number, b: number): number`
Returns the product of two numbers.

**Parameters:**
- `a` (number): The first number
- `b` (number): The second number

**Returns:** The product of a and b

## Running Tests

To run the test suite:

```bash
npm test
```

This will run all tests using Node.js built-in test runner and verify that all math operations work correctly.