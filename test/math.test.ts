import { describe, it } from "node:test";
import assert from "node:assert";
import { add, subtract, multiply, power, sqrt } from "../index.ts";

describe("math", () => {
  it("adds two numbers", () => {
    assert.strictEqual(add(2, 3), 5);
  });

  it("subtracts two numbers", () => {
    assert.strictEqual(subtract(5, 3), 2);
  });

  it("multiplies two numbers", () => {
    assert.strictEqual(multiply(3, 4), 12);
  });

  it("calculates power of two numbers", () => {
    assert.strictEqual(power(2, 3), 8);
    assert.strictEqual(power(5, 2), 25);
    assert.strictEqual(power(10, 0), 1);
    assert.strictEqual(power(3, 1), 3);
    assert.strictEqual(power(2, -1), 0.5);
  });

  it("calculates square root of a number", () => {
    assert.strictEqual(sqrt(4), 2);
    assert.strictEqual(sqrt(9), 3);
    assert.strictEqual(sqrt(16), 4);
    assert.strictEqual(sqrt(0), 0);
    assert.strictEqual(sqrt(1), 1);
  });

  it("throws error for negative square root", () => {
    assert.throws(() => sqrt(-1), /Cannot take square root of negative number/);
    assert.throws(() => sqrt(-5), /Cannot take square root of negative number/);
  });
});
