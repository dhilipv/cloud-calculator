import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { add, subtract, multiply, divide } from "./calculator.js";

describe("Calculator arithmetic operations", () => {
  it("adds two numbers", () => {
    assert.equal(add(10, 5), 15);
    assert.equal(add(-4, 6), 2);
  });

  it("subtracts two numbers", () => {
    assert.equal(subtract(10, 4), 6);
    assert.equal(subtract(3, 8), -5);
  });

  it("multiplies two numbers", () => {
    assert.equal(multiply(6, 7), 42);
    assert.equal(multiply(-3, 5), -15);
  });

  it("divides two numbers", () => {
    assert.equal(divide(20, 4), 5);
  });

  it("throws an error when dividing by zero", () => {
    assert.throws(() => divide(10, 0), /Cannot divide by zero/);
  });
});