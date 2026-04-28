import { describe, it } from "node:test";
import assert from "node:assert";
import { add, subtract, multiply, divide } from "../index.ts";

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

  it("divides two numbers", () => {
    assert.strictEqual(divide(12, 3), 4);
    assert.strictEqual(divide(10, 2), 5);
    assert.strictEqual(divide(7, 2), 3.5);
  });

  it("throws error when dividing by zero", () => {
    assert.throws(
      () => divide(10, 0),
      {
        name: "Error",
        message: "Cannot divide by zero",
      }
    );
  });
});
