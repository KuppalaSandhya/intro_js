const {
  isValid,
  machine,
} = require("/Users/kuppalasandhya/workspace/intro_js/FSM/even0AndOdd1.js");
const assert = require("node:assert");
const {describe, it} = require("node:test");

describe("parityCHceker checking even 0s", () => {
  it("one 0", () => {
    assert.strictEqual(isValid(machine, "0"), false);
  });
  it("two 0", () => {
    assert.strictEqual(isValid(machine, "00"), false);
  });
  it("three 0", () => {
    assert.strictEqual(isValid(machine, "000"), false);
  });
  it("four 0", () => {
    assert.strictEqual(isValid(machine, "0000"), false);
  });
  it("five 0", () => {
    assert.strictEqual(isValid(machine, "00000"), false);
  });
  it("six 0", () => {
    assert.strictEqual(isValid(machine, "000000"), false);
  });
});

describe("parityCHceker checking even 1s", () => {
  it("one 1", () => {
    assert.strictEqual(isValid(machine, "1"), true);
  });
  it("two 1", () => {
    assert.strictEqual(isValid(machine, "11"), false);
  });
  it("three 1", () => {
    assert.strictEqual(isValid(machine, "111"), true);
  });
  it("four 1", () => {
    assert.strictEqual(isValid(machine, "1111"), false);
  });
  it("five 1", () => {
    assert.strictEqual(isValid(machine, "11111"), true);
  });
  it("six 1", () => {
    assert.strictEqual(isValid(machine, "111111"), false);
  });
});

describe("parityCHceker", () => {
  it("one 1", () => {
    assert.strictEqual(isValid(machine, "1"), true);
  });
  it("one 1 , two 0", () => {
    assert.strictEqual(isValid(machine, "001"), true);
  });
  it("one 1 , two 0", () => {
    assert.strictEqual(isValid(machine, "100"), true);
  });
  it("three 1,two 0", () => {
    assert.strictEqual(isValid(machine, "01011"), true);
  });
  it("three 1", () => {
    assert.strictEqual(isValid(machine, "111"), true);
  });

  it("empty string", () => {
    assert.strictEqual(isValid(machine, ""), false);
  });
  it("one 0", () => {
    assert.strictEqual(isValid(machine, "0"), false);
  });
  it("two 0", () => {
    assert.strictEqual(isValid(machine, "00"), false);
  });
  it("two 1", () => {
    assert.strictEqual(isValid(machine, "11"), false);
  });
  it("two 1,two ", () => {
    assert.strictEqual(isValid(machine, "0011"), false);
  });
});
