import test from "node:test";
import assert from "node:assert/strict";

import { greet, farewell } from "../src/greeting.js";

test("greets a name", () => {
  assert.equal(greet("Ada"), "Hello, Ada!");
});

test("trims surrounding whitespace", () => {
  assert.equal(greet("  Ada  "), "Hello, Ada!");
});

test("rejects an empty name", () => {
  assert.throws(() => greet(""), TypeError);
});

test("rejects a non-string name", () => {
  assert.throws(() => greet(42), TypeError);
});

test("says farewell to a name", () => {
  assert.equal(farewell("Ada"), "Goodbye, Ada!");
});

test("farewell trims surrounding whitespace", () => {
  assert.equal(farewell("  Ada  "), "Goodbye, Ada!");
});

test("farewell rejects an empty name", () => {
  assert.throws(() => farewell(""), TypeError);
});

test("farewell rejects a non-string name", () => {
  assert.throws(() => farewell(42), TypeError);
});
