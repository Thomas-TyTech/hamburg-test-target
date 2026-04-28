import { describe, it } from "node:test";
import assert from "node:assert";
import { add, subtract, multiply } from "../index.ts";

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
});
