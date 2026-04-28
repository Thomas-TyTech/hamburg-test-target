import { describe, it } from "node:test";
import assert from "node:assert";
import { reverse, camelToKebab } from "./strings.ts";

describe("reverse", () => {
  it("reverses a normal string", () => {
    assert.strictEqual(reverse("hello"), "olleh");
  });

  it("reverses a string with multiple words", () => {
    assert.strictEqual(reverse("hello world"), "dlrow olleh");
  });

  it("handles empty string", () => {
    assert.strictEqual(reverse(""), "");
  });

  it("handles single character", () => {
    assert.strictEqual(reverse("a"), "a");
  });

  it("handles string with special characters", () => {
    assert.strictEqual(reverse("hello!@#"), "#@!olleh");
  });

  it("handles string with numbers", () => {
    assert.strictEqual(reverse("abc123"), "321cba");
  });
});

describe("camelToKebab", () => {
  it("converts camelCase to kebab-case", () => {
    assert.strictEqual(camelToKebab("helloWorld"), "hello-world");
  });

  it("converts multiple capital letters", () => {
    assert.strictEqual(camelToKebab("thisIsATest"), "this-is-a-test");
  });

  it("handles empty string", () => {
    assert.strictEqual(camelToKebab(""), "");
  });

  it("handles single character lowercase", () => {
    assert.strictEqual(camelToKebab("a"), "a");
  });

  it("handles single character uppercase", () => {
    assert.strictEqual(camelToKebab("A"), "-a");
  });

  it("handles already lowercase string", () => {
    assert.strictEqual(camelToKebab("hello"), "hello");
  });

  it("handles string starting with capital letter", () => {
    assert.strictEqual(camelToKebab("HelloWorld"), "-hello-world");
  });

  it("handles consecutive capital letters", () => {
    assert.strictEqual(camelToKebab("XMLParser"), "-x-m-l-parser");
  });
});
