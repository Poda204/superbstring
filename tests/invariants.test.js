const assert = require("node:assert/strict");
const test = require("node:test");

const {
  chunkText,
  invertCase,
  normalizeLineEndings,
  normalizeUnicode,
  normalizeWhitespace,
  removeDuplicateLines,
  rotate13Deg,
} = require("../dist/index.js");

const AWKWARD_INPUTS = [
  "",
  "   \t\r\n  ",
  "Hello 🌍🚀✨ café naïve",
  "Café Münster déjà vu",
  "Привет мир Привет",
  "line one\r\nline two\r\nline one\r\nline three",
  "One.\n\nTwo.\n\nOne.\n\nThree.",
  "word ".repeat(2500).trim(),
];

test("normalizeWhitespace is idempotent across awkward inputs", () => {
  for (const input of AWKWARD_INPUTS) {
    const once = normalizeWhitespace(input);
    const twice = normalizeWhitespace(once);
    assert.equal(twice, once);
  }
});

test("rotate13Deg is an involution across awkward inputs", () => {
  for (const input of AWKWARD_INPUTS) {
    assert.equal(rotate13Deg(rotate13Deg(input)), input);
  }
});

test("removeDuplicateLines never returns repeated non-blank lines", () => {
  for (const input of AWKWARD_INPUTS) {
    const lines = removeDuplicateLines(input)
      .split("\n")
      .filter((line) => line.trim() !== "");
    assert.equal(new Set(lines).size, lines.length);
  }
});

test("invertCase applied twice returns the original ASCII text", () => {
  const asciiInputs = [
    "",
    "   \t\r\n  ",
    "Hello, World! 123 _-+",
    "CamelCase_And_snake_case",
    "Line 1\r\nLine 2\r\n",
    "abcXYZ09 ".repeat(1000),
  ];

  for (const input of asciiInputs) {
    assert.equal(invertCase(invertCase(input)), input);
  }
});

test("chunkText never returns a chunk longer than maxLength", () => {
  for (const maxLength of [2, 5, 24]) {
    for (const input of AWKWARD_INPUTS) {
      const chunks = chunkText(input, maxLength);
      assert.ok(Array.isArray(chunks));
      for (const chunk of chunks) {
        assert.ok(chunk.length <= maxLength);
      }
    }
  }

  for (const input of AWKWARD_INPUTS) {
    const chunks = chunkText(input, 1);
    assert.ok(Array.isArray(chunks));
    for (const chunk of chunks) {
      // Surrogate pairs are kept intact rather than split mid-code-point.
      assert.ok(Array.from(chunk).length <= 1);
    }
  }
});

test("normalizeLineEndings is idempotent and strips bare CR when targeting LF", () => {
  for (const eol of ["\n", "\r\n"]) {
    for (const input of AWKWARD_INPUTS) {
      const once = normalizeLineEndings(input, eol);
      const twice = normalizeLineEndings(once, eol);
      assert.equal(twice, once);
      if (eol === "\n") {
        assert.equal(once.includes("\r"), false);
      }
    }
  }
});

test("normalizeUnicode is idempotent across awkward inputs", () => {
  for (const input of AWKWARD_INPUTS) {
    const once = normalizeUnicode(input);
    const twice = normalizeUnicode(once);
    assert.equal(twice, once);
  }
});
