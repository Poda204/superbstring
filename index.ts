/**
 * Replaces delimiter occurrences in a string with newline characters.
 *
 * @param {string} str - The string to be split.
 * @param {string} [delimiter=" "] - The delimiter to replace. Defaults to a space character.
 * @returns {string} The string with delimiter occurrences replaced by newline characters.
 */
export const splitString = (str: string, delimiter: string = " ") => {
  const splittedString = str.split(delimiter).join("\n");
  return splittedString;
};

/**
 * Joins a string by replacing newline characters with spaces.
 *
 * @param {string} str - The input string to be joined.
 * @returns {string} The joined string with newline characters replaced by spaces.
 */
export const joinString = (str: string) => {
  const joinedString = str.replace(/\n/g, " ");
  return joinedString;
};

/**
 * Encodes a string using Base64 encoding.
 *
 * @param {string} str - The string to be encoded.
 * @returns {string} The encoded string.
 */
export const base64Encode = (str: string) => {
  const encodedStr = btoa(str);
  return encodedStr;
};

/**
 * Compares a string with the Base64 encoded string.
 *
 * @param {string} str - The string to compare.
 * @param {string} encodedStr - The encoded string to compare against.
 * @returns {boolean} - Returns `true` if the string matches the encoded string, `false` otherwise.
 */
export const compare = (str: string, encodedStr: string) => {
  try {
    let decodedStr = atob(encodedStr);

    if (str !== decodedStr) {
      return false;
    }

    return true;
  } catch (error) {
    return false;
  }
};

/**
 * Decodes a Base64-encoded string.
 *
 * @param {string} encodedStr - The Base64-encoded string to decode.
 * @returns {string} The decoded string.
 */
export const base64Decode = (encodedStr: string) => {
  const decodedStr = atob(encodedStr);
  return decodedStr;
};

/**
 * Removes extra spaces from a given string.
 *
 * @param {string} str - The input string.
 * @returns {string} The string with extra spaces removed.
 */
export const removeExtraSpaces = (str: string) => {
  const extraSpaceFreeStr = str
    .replace(/\s+/g, " ")
    .replace(/^\s+|\s+$/g, "")
    .replace(/ +([.,!?;:])/g, "$1");
  return extraSpaceFreeStr;
};

/**
 * Removes all spaces from a given text.
 *
 * @returns {string} The text with all spaces removed.
 */
export const removeAllSpaces = (str: string) => {
  const allSpaceFreeStr = str.replace(/\s+/g, "");
  return allSpaceFreeStr;
};

/**
 * Removes all symbols from a given string.
 *
 * @param {string} str - The input string.
 * @returns {string} The modified string with symbols removed.
 */
export const removeAllSymbols = (str: string) => {
  const regex = /[0-9A-Za-z ]/g;
  const letters = str.match(regex);
  const symbolFreeStr = letters ? letters.join("") : "";
  return symbolFreeStr;
};

const getAsciiWords = (str: string) => {
  return str.match(/[0-9A-Za-z]+/g) || [];
};

const lowerAsciiWord = (word: string) => {
  return word.toLowerCase();
};

const capitalizeAsciiWord = (word: string) => {
  const lowerWord = lowerAsciiWord(word);
  return lowerWord.charAt(0).toUpperCase() + lowerWord.slice(1);
};

const joinWords = (
  str: string,
  transform: (word: string) => string,
  separator: string
) => {
  return getAsciiWords(str).map(transform).join(separator);
};

/**
 * Converts a string to camelCase using ASCII word boundaries.
 *
 * @param {string} str - The input string.
 * @returns {string} The camelCase string.
 */
export const camelCase = (str: string) => {
  const words = getAsciiWords(str);
  return words
    .map((word, index) => {
      return index === 0 ? lowerAsciiWord(word) : capitalizeAsciiWord(word);
    })
    .join("");
};

/**
 * Converts a string to PascalCase using ASCII word boundaries.
 *
 * @param {string} str - The input string.
 * @returns {string} The PascalCase string.
 */
export const pascalCase = (str: string) => {
  return getAsciiWords(str).map(capitalizeAsciiWord).join("");
};

/**
 * Converts a string to snake_case using ASCII word boundaries.
 *
 * @param {string} str - The input string.
 * @returns {string} The snake_case string.
 */
export const snakeCase = (str: string) => {
  return getAsciiWords(str).map(lowerAsciiWord).join("_");
};

/**
 * Converts a string to kebab-case using ASCII word boundaries.
 *
 * @param {string} str - The input string.
 * @returns {string} The kebab-case string.
 */
export const kebabCase = (str: string) => {
  return getAsciiWords(str).map(lowerAsciiWord).join("-");
};

/**
 * Converts a string to Title Case using ASCII word boundaries.
 *
 * @param {string} str - The input string.
 * @returns {string} The Title Case string.
 */
export const titleCase = (str: string) => {
  return getAsciiWords(str).map(capitalizeAsciiWord).join(" ");
};

/**
 * Uppercases the first character and leaves the rest unchanged.
 *
 * @param {string} str - The input string.
 * @returns {string} The capitalized string.
 */
export const capitalize = (str: string) => {
  return str.charAt(0).toUpperCase() + str.slice(1);
};

/**
 * Converts a string to lowercase.
 *
 * @param {string} str - The input string.
 * @returns {string} The lowercase string.
 */
export const lowerCase = (str: string) => {
  return str.toLowerCase();
};

/**
 * Converts a string to uppercase.
 *
 * @param {string} str - The input string.
 * @returns {string} The uppercase string.
 */
export const upperCase = (str: string) => {
  return str.toUpperCase();
};

/**
 * Converts a string to CONSTANT_CASE using ASCII word boundaries.
 *
 * @param {string} str - The input string.
 * @returns {string} The CONSTANT_CASE string.
 */
export const constantCase = (str: string) => {
  return joinWords(str, (word) => word.toUpperCase(), "_");
};

/**
 * Converts a string to Pascal_Snake_Case using ASCII word boundaries.
 *
 * @param {string} str - The input string.
 * @returns {string} The Pascal_Snake_Case string.
 */
export const pascalSnakeCase = (str: string) => {
  return joinWords(str, capitalizeAsciiWord, "_");
};

/**
 * Converts a string to Train-Case using ASCII word boundaries.
 *
 * @param {string} str - The input string.
 * @returns {string} The Train-Case string.
 */
export const trainCase = (str: string) => {
  return joinWords(str, capitalizeAsciiWord, "-");
};

/**
 * Converts a string to dot.case using ASCII word boundaries.
 *
 * @param {string} str - The input string.
 * @returns {string} The dot.case string.
 */
export const dotCase = (str: string) => {
  return joinWords(str, lowerAsciiWord, ".");
};

/**
 * Converts a string to path/case using ASCII word boundaries.
 *
 * @param {string} str - The input string.
 * @returns {string} The path/case string.
 */
export const pathCase = (str: string) => {
  return joinWords(str, lowerAsciiWord, "/");
};

/**
 * Inverts uppercase and lowercase characters.
 *
 * @param {string} str - The input string.
 * @returns {string} The inverted-case string.
 */
export const invertCase = (str: string) => {
  return Array.from(str)
    .map((char) => {
      const upper = char.toUpperCase();
      const lower = char.toLowerCase();

      if (char === upper && char !== lower) {
        return lower;
      }

      if (char === lower && char !== upper) {
        return upper;
      }

      return char;
    })
    .join("");
};

/**
 * Lowercases words and uppercases the final character of each word.
 *
 * @param {string} str - The input string.
 * @returns {string} The reverse title case string.
 */
export const reverseTitleCase = (str: string) => {
  return str
    .toLowerCase()
    .split(" ")
    .map((word) => {
      return word.slice(0, -1) + word.slice(-1).toUpperCase();
    })
    .join(" ");
};

/**
 * Alternates character casing starting with uppercase.
 *
 * @param {string} str - The input string.
 * @returns {string} The alternating-case string.
 */
export const alternateCase1 = (str: string) => {
  return Array.from(str.toLowerCase())
    .map((char, index) => (index % 2 === 0 ? char.toUpperCase() : char))
    .join("");
};

/**
 * Alternates character casing starting with lowercase.
 *
 * @param {string} str - The input string.
 * @returns {string} The alternating-case string.
 */
export const alternateCase2 = (str: string) => {
  return Array.from(str.toUpperCase())
    .map((char, index) => (index % 2 === 0 ? char.toLowerCase() : char))
    .join("");
};

/**
 * Uppercases each word and lowercases its first character.
 *
 * @param {string} str - The input string.
 * @returns {string} The toggled-case string.
 */
export const toggleCase = (str: string) => {
  return str
    .toUpperCase()
    .split(" ")
    .map((word) => word.charAt(0).toLowerCase() + word.slice(1))
    .join(" ");
};

/**
 * Converts common separated and camelCase input to lowercase words.
 *
 * @param {string} str - The input string.
 * @returns {string} The no-case string.
 */
export const noCase = (str: string) => {
  return str
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/[\W_]+/g, " ")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");
};

/**
 * Converts basic sentences to sentence case.
 *
 * @param {string} str - The input string.
 * @returns {string} The sentence-cased string.
 */
export const sentenceCase = (str: string) => {
  const lower = str.toLowerCase();
  return lower.replace(/(^\s*\p{L}|[.!?]\s+\p{L})/gu, (match) => match.toUpperCase());
};

/**
 * Counts ASCII word-like sequences in a string.
 *
 * @param {string} str - The input string.
 * @returns {number} The word count.
 */
export const wordCount = (str: string) => {
  return getAsciiWords(str).length;
};

/**
 * Counts Unicode code points in a string.
 *
 * @param {string} str - The input string.
 * @returns {number} The character count.
 */
export const charCount = (str: string) => {
  return Array.from(str).length;
};

/**
 * Counts basic sentence-ending punctuation groups.
 *
 * @param {string} str - The input string.
 * @returns {number} The sentence count.
 */
export const sentenceCount = (str: string) => {
  const sentences = str.match(/[.!?]+/g) || [];
  return sentences.length;
};

/**
 * Removes repeated non-blank lines while preserving the first occurrence order and blank lines.
 *
 * Extra blank lines left behind by removing a duplicate are dropped.
 *
 * @param {string} str - The input string.
 * @returns {string} The text without duplicate lines.
 */
export const removeDuplicateLines = (str: string) => {
  const seen = new Set<string>();
  const lines = normalizeLineEndings(str).split("\n");
  const uniqueLines: string[] = [];
  let removedDuplicate = false;

  for (const line of lines) {
    if (line.trim() === "") {
      if (!removedDuplicate || uniqueLines[uniqueLines.length - 1].trim() !== "") {
        uniqueLines.push(line);
      }
      continue;
    }

    if (seen.has(line)) {
      removedDuplicate = true;
      continue;
    }

    seen.add(line);
    uniqueLines.push(line);
    removedDuplicate = false;
  }

  if (removedDuplicate) {
    while (uniqueLines.length > 0 && uniqueLines[uniqueLines.length - 1].trim() === "") {
      uniqueLines.pop();
    }
    if (lines[lines.length - 1].trim() === "") {
      uniqueLines.push("");
    }
  }

  return uniqueLines.join("\n");
};

/**
 * Normalizes Unicode using the native String.prototype.normalize method.
 *
 * @param {string} str - The input string.
 * @param {"NFC" | "NFD" | "NFKC" | "NFKD"} [form="NFC"] - The normalization form.
 * @returns {string} The normalized string.
 */
export const normalizeUnicode = (
  str: string,
  form: "NFC" | "NFD" | "NFKC" | "NFKD" = "NFC"
) => {
  return str.normalize(form);
};

/**
 * Checks whether a string is a lowercase URL slug.
 *
 * @param {string} str - The input string.
 * @returns {boolean} True when the string is a valid slug.
 */
export const isSlug = (str: string) => {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(str);
};

/**
 * Collapses repeated whitespace into single spaces and trims the result.
 *
 * @param {string} str - The input string.
 * @returns {string} The normalized string.
 */
export const normalizeWhitespace = (str: string) => {
  const normalizedStr = str.replace(/\s+/g, " ").trim();
  return normalizedStr;
};

/**
 * Converts CRLF and CR line endings to the requested newline style.
 *
 * @param {string} str - The input string.
 * @param {"\n" | "\r\n"} [newline="\n"] - The newline style to use.
 * @returns {string} The string with normalized line endings.
 */
export const normalizeLineEndings = (
  str: string,
  newline: "\n" | "\r\n" = "\n"
) => {
  const normalizedStr = str.replace(/\r\n|\r|\n/g, "\n").replace(/\n/g, newline);
  return normalizedStr;
};

const blockTags = new Set([
  "address", "article", "aside", "blockquote", "br", "dd", "details", "div",
  "dl", "dt", "fieldset", "figcaption", "figure", "footer", "form", "h1", "h2",
  "h3", "h4", "h5", "h6", "header", "hr", "li", "main", "nav", "ol", "option",
  "p", "pre", "section", "summary", "table", "tbody", "tfoot", "thead", "tr",
  "ul",
]);

const cellTags = new Set(["td", "th"]);

// Scans forward from a tag/declaration opener to the matching ">", ignoring ">" in quotes.
const findClosingAngleBracket = (str: string, startIndex: number) => {
  let quote = "";
  let valueState: "none" | "expected" | "unquoted" = "none";
  for (let i = startIndex; i < str.length; i++) {
    const char = str.charAt(i);
    if (quote !== "") {
      if (char === quote) {
        quote = "";
        valueState = "none";
      }
    } else if (char === ">") {
      return i;
    } else if (/\s/.test(char)) {
      if (valueState === "unquoted") {
        valueState = "none";
      }
    } else if (valueState === "expected") {
      if (char === '"' || char === "'") {
        quote = char;
      } else {
        valueState = "unquoted";
      }
    } else if (valueState === "none" && char === "=") {
      valueState = "expected";
    }
  }
  return -1;
};

/**
 * Removes HTML comments and tags from a string.
 *
 * @param {string} str - The input string.
 * @returns {string} The text with HTML tags removed.
 */
export const stripHtml = (str: string) => {
  // Scans once instead of using one regular expression, which is quadratic on unclosed tags.
  const parts: string[] = [];
  let copiedTo = 0;
  let index = str.indexOf("<");
  let hasCommentEnd = true;
  // A block element separates text with one newline and a table cell separates
  // adjacent cells with a space, dropping leading/trailing separators so that,
  // for example, "<p>Hello <strong>world</strong></p>" stays "Hello world".
  let pendingSeparator: "none" | "space" | "newline" = "none";

  // Works on the last pieces only, because rescanning all the output is quadratic.
  const trimTrailingSpaces = () => {
    while (parts.length > 0) {
      const last = parts[parts.length - 1];
      let end = last.length;
      while (end > 0 && (last[end - 1] === " " || last[end - 1] === "\t")) {
        end--;
      }
      if (end > 0) {
        parts[parts.length - 1] = last.slice(0, end);
        return;
      }
      parts.pop();
    }
  };

  const appendText = (text: string) => {
    if (text === "") {
      return;
    }
    if (pendingSeparator !== "none") {
      if (/^\s+$/.test(text)) {
        return; // Whitespace between separated elements adds nothing.
      }
      const sep = pendingSeparator === "newline" ? "\n" : " ";
      if (parts.length > 0 && !parts[parts.length - 1].endsWith("\n") && !text.startsWith("\n")) {
        trimTrailingSpaces();
        parts.push(sep);
        text = text.replace(/^[ \t]+/, "");
      }
      pendingSeparator = "none";
    }
    parts.push(text);
  };

  while (index !== -1) {
    let end = -1;
    let separator: "none" | "space" | "newline" = "none";
    if (hasCommentEnd && str.startsWith("<!--", index)) {
      const commentEnd = str.indexOf("-->", index + 4);
      hasCommentEnd = commentEnd !== -1;
      end = hasCommentEnd ? commentEnd + 3 : -1;
    } else if (/^<!doctype(?=\s|>)/i.test(str.slice(index, index + 10))) {
      const doctypeEnd = findClosingAngleBracket(str, index + 9);
      if (doctypeEnd === -1) {
        break; // Unclosed declaration: keep the rest of the input as text.
      }
      end = doctypeEnd + 1;
    } else {
      const tag = /^<(\/?)([A-Za-z][A-Za-z0-9-]*)/.exec(str.slice(index, index + 64));
      if (tag) {
        // Find the closing ">", ignoring any ">" inside quoted attribute values.
        // A quote only counts at the start of a value, so alt=Bob's is not quoted.
        const tagEnd = findClosingAngleBracket(str, index + tag[0].length);
        if (tagEnd === -1) {
          break; // Unclosed tag: keep the rest of the input as text.
        }
        end = tagEnd + 1;
        const name = tag[2].toLowerCase();
        const isClosing = tag[1] === "/";
        const isSelfClosing = /\/\s*$/.test(str.slice(index, tagEnd));
        if (blockTags.has(name)) {
          separator = "newline";
        } else if (cellTags.has(name)) {
          separator = "space";
        }
        if (!isClosing && !isSelfClosing && (name === "script" || name === "style")) {
          // Drop the element together with its content.
          const closeTag = new RegExp(`</${name}\\s*>`, "gi");
          closeTag.lastIndex = end;
          const close = closeTag.exec(str);
          end = close ? close.index + close[0].length : str.length;
        }
      }
    }

    if (end !== -1) {
      appendText(str.slice(copiedTo, index));
      copiedTo = end;
      if (separator === "newline" || (separator === "space" && pendingSeparator === "none")) {
        pendingSeparator = separator;
      }
    }
    index = str.indexOf("<", end === -1 ? index + 1 : end);
  }

  appendText(str.slice(copiedTo));
  return parts.join("");
};

const isMarkdownWordChar = (char: string) => {
  return (
    char !== "" &&
    !/[\s!-/:-@[-^`{-~\u00A1-\u00BF\u2000-\u206F\u3000-\u303F\uE000-\uF8FF]/.test(char)
  );
};

// Removes matched emphasis and strikethrough markers from one line in a single pass.
const removeEmphasis = (line: string) => {
  type Opener = { end: number; count: number; size: number; canClose: boolean };
  const removed: boolean[] = [];
  const openers: { [marker: string]: Opener[] } = { "*": [], _: [], "~": [] };
  const markerRuns = /\*+|_+|~+/g;
  let match = markerRuns.exec(line);

  while (match) {
    const marker = match[0].charAt(0);
    const start = match.index;
    const end = start + match[0].length;
    const before = line.charAt(start - 1);
    const after = line.charAt(end);
    const isInsideWord =
      marker === "_"
        ? isMarkdownWordChar(before) && isMarkdownWordChar(after)
        : marker === "*" && /\d/.test(before) && /\d/.test(after);
    const isMarker = !isInsideWord && (marker !== "~" || match[0].length === 2);
    const canOpen =
      isMarker &&
      /\S/.test(after) &&
      (marker !== "_" || !isMarkdownWordChar(before));
    const canClose =
      isMarker &&
      /\S/.test(before) &&
      (marker !== "_" || !isMarkdownWordChar(after));
    const size = match[0].length;
    let remaining = size;

    if (canClose) {
      const stack = openers[marker];
      // CommonMark rule of three: keeps the inner "*" of "**a*b**" as text.
      const isPair = (opener: Opener) =>
        !(canOpen || opener.canClose) ||
        (opener.size + size) % 3 !== 0 ||
        size % 3 === 0;

      while (remaining > 0) {
        // Mismatches are rare, so a short look back keeps this linear.
        const lowest = Math.max(0, stack.length - 8);
        let position = stack.length - 1;
        while (position >= lowest && !isPair(stack[position])) {
          position--;
        }
        if (position < lowest) {
          break;
        }
        stack.length = position + 1;
        const opener = stack[position];
        const count = Math.min(remaining, opener.count);
        for (let offset = 0; offset < count; offset++) {
          removed[opener.end - 1 - offset] = true;
          removed[end - remaining + offset] = true;
        }
        opener.end -= count;
        opener.count -= count;
        remaining -= count;
        if (opener.count === 0) {
          stack.pop();
        }
      }
    }

    if (canOpen && remaining > 0) {
      openers[marker].push({ end, count: remaining, size, canClose });
    }
    match = markerRuns.exec(line);
  }

  return line
    .split("")
    .filter((_, index) => !removed[index])
    .join("");
};

/**
 * Removes common Markdown syntax while keeping readable text.
 *
 * The content of inline code and fenced code is kept unchanged.
 *
 * @param {string} str - The Markdown string.
 * @returns {string} The string with common Markdown markers removed.
 */
export const removeMarkdown = (str: string) => {
  // Code is swapped for placeholders so that later steps cannot change it.
  let placeholder = 0xe000;
  while (placeholder < 0xf8ff && str.includes(String.fromCharCode(placeholder))) {
    placeholder++;
  }
  const mark = String.fromCharCode(placeholder);
  const codes: string[] = [];
  const hideCode = (code: string) => mark + (codes.push(code) - 1) + mark;

  const lines: string[] = [];
  const sourceLines = str.split("\n");
  for (let index = 0; index < sourceLines.length; index++) {
    const fence = /^(\s*(?:(?:[-*+]|\d+\.)\s+)?)(`{3,}|~{3,})(.*)/.exec(sourceLines[index]);
    if (!fence || (fence[2].charAt(0) === "`" && fence[3].includes("`"))) {
      lines.push(sourceLines[index]);
      continue;
    }

    const code: string[] = [];
    for (index++; index < sourceLines.length; index++) {
      const line = sourceLines[index].trim();
      if (
        line.length >= fence[2].length &&
        line === fence[2].charAt(0).repeat(line.length)
      ) {
        break;
      }
      code.push(sourceLines[index]);
    }
    lines.push(fence[1] + hideCode(code.join("\n")));
  }

  // Pairs each run of backticks with the next run of the same length in its paragraph.
  const prose = lines.join("\n");
  const runs: { start: number; end: number; paragraph: number; next: number }[] = [];
  const runPattern = /`+|\n[^\S\n]*(?=\n)/g;
  let paragraph = 0;
  let run = runPattern.exec(prose);
  while (run) {
    if (run[0].charAt(0) === "\n") {
      paragraph++;
    } else {
      runs.push({ start: run.index, end: run.index + run[0].length, paragraph, next: -1 });
    }
    run = runPattern.exec(prose);
  }
  const nextByLength: { [length: number]: number } = {};
  for (let index = runs.length - 1; index >= 0; index--) {
    const length = runs[index].end - runs[index].start;
    const next = nextByLength[length];
    if (next !== undefined && runs[next].paragraph === runs[index].paragraph) {
      runs[index].next = next;
    }
    nextByLength[length] = index;
  }
  let text = "";
  let copiedTo = 0;
  for (let index = 0; index < runs.length; index++) {
    const next = runs[index].next;
    if (next !== -1) {
      text += prose.slice(copiedTo, runs[index].start);
      text += hideCode(prose.slice(runs[index].end, runs[next].start));
      copiedTo = runs[next].end;
      index = next;
    }
  }
  text += prose.slice(copiedTo);

  const linkTarget = "\\((?!\\))[^()]*(?:\\([^()]*\\)[^()]*)*\\)";
  text = text
    .replace(new RegExp("!\\[([^\\[\\]]*)\\]" + linkTarget, "g"), "$1")
    .replace(new RegExp("\\[([^\\[\\]]+)\\]" + linkTarget, "g"), "$1");

  const output: string[] = [];
  let skipBlankLines = false;
  let keptLines = 0;
  for (const sourceLine of text.split("\n")) {
    const line = sourceLine
      .replace(/^#{1,6}\s+/, "")
      .replace(/^\s*>\s?/, "")
      .replace(/^\s*(?:[-*+]|\d+\.)\s+/, "");
    const isRule = /^[-*_]{3,}$/.test(line.trim());

    if (skipBlankLines && line.trim() === "") {
      continue;
    }
    skipBlankLines = isRule;

    // Blank lines before a quote, list item or rule are dropped.
    if (isRule || /^\s*(?:>|(?:[-*+]|\d+\.)\s)/.test(sourceLine)) {
      while (output.length > keptLines && output[output.length - 1] === "") {
        output.pop();
      }
    }

    if (isRule && keptLines > 0 && keptLines === output.length) {
      continue;
    }

    let end = line.length;
    while (end > 0 && /[ \t]/.test(line.charAt(end - 1))) {
      end--;
    }
    output.push(isRule ? "" : removeEmphasis(line.slice(0, end)));
    if (isRule) {
      keptLines = output.length;
    }
  }

  return output
    .join("\n")
    .replace(new RegExp(mark + "(\\d+)" + mark, "g"), (_, index) => codes[Number(index)])
    .trim();
};

const trailingUrlPunctuation = new Set([".", ",", "!", "?", ";", ":", "`", "*"]);

const trimTrailingUrlPunctuation = (url: string) => {
  let openParens = 0;
  let closeParens = 0;
  let openBrackets = 0;
  let closeBrackets = 0;
  for (let i = 0; i < url.length; i++) {
    const c = url[i];
    if (c === "(") openParens++;
    else if (c === ")") closeParens++;
    else if (c === "[") openBrackets++;
    else if (c === "]") closeBrackets++;
  }

  let end = url.length;
  while (end > 0) {
    const ch = url[end - 1];
    if (trailingUrlPunctuation.has(ch)) {
      end--;
    } else if (ch === ")" && closeParens > openParens) {
      end--;
      closeParens--;
    } else if (ch === "]" && closeBrackets > openBrackets) {
      end--;
      closeBrackets--;
    } else {
      break;
    }
  }

  return url.slice(0, end);
};

const splitMarkdownLinkUrls = (raw: string): string[] => {
  const parts: string[] = [];
  let start = 0;
  let searchFrom = 0;

  while (true) {
    const sep = raw.indexOf("](", searchFrom);
    if (sep === -1) break;
    if (raw.startsWith("http://", sep + 2) || raw.startsWith("https://", sep + 2)) {
      parts.push(raw.slice(start, sep));
      start = sep + 2;
      searchFrom = start;
    } else {
      searchFrom = sep + 2;
    }
  }

  parts.push(raw.slice(start));
  return parts;
};

/**
 * Extracts HTTP and HTTPS URLs from a string.
 *
 * @param {string} str - The input string.
 * @returns {string[]} A list of URLs.
 */
export const extractUrls = (str: string) => {
  const urls = str.match(/https?:\/\/[^\s<>"']+/g) || [];
  return urls.flatMap(splitMarkdownLinkUrls).map(trimTrailingUrlPunctuation);
};

/**
 * Extracts email-looking addresses from a string.
 *
 * @param {string} str - The input string.
 * @returns {string[]} A list of email addresses.
 */
export const extractEmails = (str: string): string[] => {
  // Expands outwards from each "@" so long text without one stays cheap.
  const emails: string[] = [];
  let searchFrom = 0;
  let at = str.indexOf("@");

  while (at !== -1) {
    let start = at;
    while (start > searchFrom && /[A-Z0-9._%+-]/i.test(str.charAt(start - 1))) {
      start--;
    }

    let domainEnd = at + 1;
    let emailEnd = -1;
    let dot = -1;
    while (/[A-Z0-9.-]/i.test(str.charAt(domainEnd))) {
      const char = str.charAt(domainEnd);
      if (char === ".") {
        dot = domainEnd > at + 1 ? domainEnd : -1;
      } else if (!/[A-Z]/i.test(char)) {
        dot = -1;
      } else if (dot !== -1 && domainEnd - dot >= 2) {
        emailEnd = domainEnd + 1;
      }
      domainEnd++;
    }

    if (start < at && emailEnd !== -1) {
      emails.push(str.slice(start, emailEnd));
      searchFrom = emailEnd;
    }
    at = str.indexOf("@", at + 1);
  }

  return emails;
};

/**
 * Duplicates a given string a specified number of times.
 *
 * @param {string} str - The string to be duplicated.
 * @param {number} [count=2] - The number of times the string should be duplicated. Default is 2.
 * @returns {string} The duplicated string.
 */
export const duplicate = (str: string, count: number = 2) => {
  const duplicatedStr = str.repeat(count);
  return duplicatedStr;
};

/**
 * Reverses a given string.
 *
 * @param {string} str - The string to be reversed.
 * @returns {string} The reversed string.
 */
export const reverse = (str: string) => {
  const reversedStr = str.split("").reverse().join("");
  return reversedStr;
};

/**
 * Converts a string into a slug by removing special characters and replacing spaces with hyphens.
 * @param {string} str - The string to be slugified.
 * @returns {string} - The slugified string.
 */
export const slugify = (str: string) => {
  const slugifiedStr = str
    .toLowerCase()
    .replace(/ /g, "-")
    .replace(/[^\w-]+/g, "");
  return slugifiedStr;
};

const splitsSurrogatePair = (str: string, index: number) => {
  return (
    /[\uD800-\uDBFF]/.test(str.charAt(index - 1)) &&
    /[\uDC00-\uDFFF]/.test(str.charAt(index))
  );
};

/**
 * Truncates a string to a specified length without splitting a surrogate pair.
 *
 * @param {string} str - The string to be truncated.
 * @param {number} length - The maximum length of the truncated string.
 * @returns {string} The truncated string.
 */
export const truncate = (str: string, length: number) => {
  const truncatedStr = str.substring(0, length);
  return splitsSurrogatePair(str, truncatedStr.length)
    ? truncatedStr.slice(0, -1)
    : truncatedStr;
};

/**
 * Truncates a string to a maximum number of words.
 *
 * @param {string} str - The string to truncate.
 * @param {number} maxWords - The maximum number of words to keep.
 * @param {string} [suffix="..."] - The suffix appended when text is truncated.
 * @returns {string} The word-limited string.
 */
export const truncateWords = (
  str: string,
  maxWords: number,
  suffix: string = "..."
) => {
  const words = str.trim().match(/\S+/g) || [];

  if (maxWords <= 0) {
    return words.length > 0 ? suffix : "";
  }

  if (words.length <= maxWords) {
    return words.join(" ");
  }

  const truncatedStr = words.slice(0, maxWords).join(" ") + suffix;
  return truncatedStr;
};

/**
 * Converts a paragraph to a single line by removing extra whitespace.
 *
 * @param {string} str - The paragraph to be converted.
 * @returns {string} The converted paragraph as a single line.
 */
export const paraToSingleLine = (str: string) => {
  const singleLine = str.replace(/\s+/g, " ");
  return singleLine;
};

/**
 * Splits text into trimmed, non-empty paragraphs.
 *
 * @param {string} str - The input text.
 * @returns {string[]} Paragraphs from the text.
 */
export const splitIntoParagraphs = (str: string) => {
  const paragraphs = normalizeLineEndings(str)
    .split(/\n\s*\n/g)
    .map((paragraph) => paragraph.trim())
    .filter((paragraph) => paragraph.length > 0);
  return paragraphs;
};

export type ChunkTextOptions = {
  /** Maximum chunk length, in the unit returned by `length`. */
  maxLength: number;
  /** Maximum length shared by neighbouring chunks. Defaults to 0. */
  overlap?: number;
  /** Measures text, for example in tokens. Defaults to the number of UTF-16 code units. */
  length?: (text: string) => number;
};

/**
 * Splits text into chunks, preferring whitespace breaks and never splitting a surrogate pair.
 *
 * A single character that is longer than `maxLength` is returned whole in its own chunk.
 *
 * @param {string} str - The input text.
 * @param {number | ChunkTextOptions} maxLengthOrOptions - Maximum chunk length, or an options object.
 * @param {number} [overlap=0] - Maximum overlap between chunks. Ignored when an options object is passed.
 * @returns {string[]} Text chunks.
 * @throws {TypeError} When the maximum length is not a number.
 */
export const chunkText = (
  str: string,
  maxLengthOrOptions: number | ChunkTextOptions,
  overlap: number = 0
): string[] => {
  const options: ChunkTextOptions =
    typeof maxLengthOrOptions === "object" && maxLengthOrOptions !== null
      ? maxLengthOrOptions
      : { maxLength: maxLengthOrOptions, overlap };

  if (typeof options.maxLength !== "number" || Number.isNaN(options.maxLength)) {
    throw new TypeError("chunkText: maxLength must be a number");
  }

  const measure = options.length;
  const maxLength = Math.floor(options.maxLength);
  const maxOverlap = Math.max(
    0,
    Math.min(Math.floor(options.overlap || 0), maxLength - 1)
  );

  if (maxLength <= 0) {
    return [];
  }

  const isSpace = (index: number) => /\s/.test(str.charAt(index));
  const fits = (from: number, to: number, limit: number) =>
    measure ? measure(str.slice(from, to)) <= limit : to - from <= limit;

  let textEnd = str.length;
  while (textEnd > 0 && isSpace(textEnd - 1)) {
    textEnd--;
  }

  const skipSpaces = (index: number) => {
    while (index < textEnd && isSpace(index)) {
      index++;
    }
    return index;
  };

  // Measuring can be slow, so search outwards from the size of the previous chunk.
  let sizeGuess = Math.min(maxLength * 4, textEnd);
  const findLongestFit = (from: number) => {
    if (!measure) {
      return Math.min(from + maxLength, textEnd);
    }

    let low = from;
    let high = Math.min(from + sizeGuess, textEnd);
    while (fits(from, high, maxLength)) {
      if (high === textEnd) {
        return textEnd;
      }
      low = high;
      high = Math.min(from + (high - from) * 2, textEnd);
    }
    while (high - low > 1) {
      const middle = Math.floor((low + high) / 2);
      if (fits(from, middle, maxLength)) {
        low = middle;
      } else {
        high = middle;
      }
    }
    return low;
  };

  // Moves a cut back to the last whitespace, or off the middle of a surrogate pair.
  const alignCut = (from: number, cut: number) => {
    if (cut >= textEnd) {
      return textEnd;
    }
    if (isSpace(cut)) {
      while (isSpace(cut - 1)) {
        cut--;
      }
      return cut;
    }

    let space = cut - 1;
    while (space > from && !isSpace(space)) {
      space--;
    }
    while (space > from && isSpace(space - 1)) {
      space--;
    }
    if (space > from) {
      return space;
    }

    const safeCut = splitsSurrogatePair(str, cut) ? cut - 1 : cut;
    if (safeCut > from) {
      return safeCut;
    }
    return from + (splitsSurrogatePair(str, from + 1) ? 2 : 1);
  };

  const findOverlapStart = (from: number, end: number) => {
    let low = measure ? from : Math.max(from, end - maxOverlap);
    let high = end;
    while (measure && low < high) {
      const middle = Math.floor((low + high) / 2);
      if (fits(middle, end, maxOverlap)) {
        high = middle;
      } else {
        low = middle + 1;
      }
    }

    let start = low;
    if (start > from && !isSpace(start) && !isSpace(start - 1)) {
      let wordStart = start;
      while (wordStart < end && !isSpace(wordStart)) {
        wordStart++;
      }
      // Inside one unbroken run of text there is no word boundary to prefer.
      const endsMidWord = wordStart === end && end < textEnd && !isSpace(end);
      if (!endsMidWord) {
        start = wordStart;
      }
    }
    if (splitsSurrogatePair(str, start)) {
      start++;
    }
    return skipSpaces(start);
  };

  const chunks: string[] = [];
  let start = skipSpaces(0);
  let previousEnd = start;

  while (start < textEnd) {
    let end = alignCut(start, findLongestFit(start));

    // Some tokenizers count a shorter text as longer, so check the final cut.
    while (measure && !fits(start, end, maxLength)) {
      const shorter = alignCut(start, end - 1);
      if (shorter >= end) {
        break;
      }
      end = shorter;
    }

    if (end <= previousEnd && start < previousEnd) {
      // The overlap left no room for new text, so continue without it.
      start = skipSpaces(previousEnd);
      continue;
    }

    chunks.push(str.slice(start, end));
    sizeGuess = Math.max(1, end - start);
    previousEnd = end;

    if (end >= textEnd) {
      break;
    }
    start = maxOverlap > 0 ? findOverlapStart(start, end) : skipSpaces(end);
    if (start >= end) {
      start = skipSpaces(end);
    }
  }

  return chunks;
};

/**
 * Alphabetizes the words in a given string.
 *
 * @param {string} str - The input string to alphabetize.
 * @returns {string} - The alphabetized string.
 */
export const alphabetize = (str: string) => {
  const alphabetizedStr = str
    .split(" ")
    .sort(function (a, b) {
      return a.localeCompare(b);
    })
    .join(" ")
    .toString();
  return alphabetizedStr;
};

/**
 * Generates a zalgo text by adding random diacritic characters to each character in the input string.
 * @param {string} str - The input string.
 * @returns {string} The zalgo text generated from the input string.
 */
export const zalgo = (str: string) => {
  type ZalgoType = {
    chars: {
      [index: number]: string[];
    };
    random: (len: number) => number;
    generate: (str: string) => string;
  };
  var Z: ZalgoType = {
    chars: {
      0: [
        /* up */ "\u030d" /*     ̍     */,
        "\u030e" /*     ̎     */,
        "\u0304" /*     ̄     */,
        "\u0305" /*     ̅     */,
        "\u033f" /*     ̿     */,
        "\u0311" /*     ̑     */,
        "\u0306" /*     ̆     */,
        "\u0310" /*     ̐     */,
        "\u0352" /*     ͒     */,
        "\u0357" /*     ͗     */,
        "\u0351" /*     ͑     */,
        "\u0307" /*     ̇     */,
        "\u0308" /*     ̈     */,
        "\u030a" /*     ̊     */,
        "\u0342" /*     ͂     */,
        "\u0343" /*     ̓     */,
        "\u0344" /*     ̈́     */,
        "\u034a" /*     ͊     */,
        "\u034b" /*     ͋     */,
        "\u034c" /*     ͌     */,
        "\u0303" /*     ̃     */,
        "\u0302" /*     ̂     */,
        "\u030c" /*     ̌     */,
        "\u0350" /*     ͐     */,
        "\u0300" /*     ̀     */,
        "\u0301" /*     ́     */,
        "\u030b" /*     ̋     */,
        "\u030f" /*     ̏     */,
        "\u0312" /*     ̒     */,
        "\u0313" /*     ̓     */,
        "\u0314" /*     ̔     */,
        "\u033d" /*     ̽     */,
        "\u0309" /*     ̉     */,
        "\u0363" /*     ͣ     */,
        "\u0364" /*     ͤ     */,
        "\u0365" /*     ͥ     */,
        "\u0366" /*     ͦ     */,
        "\u0367" /*     ͧ     */,
        "\u0368" /*     ͨ     */,
        "\u0369" /*     ͩ     */,
        "\u036a" /*     ͪ     */,
        "\u036b" /*     ͫ     */,
        "\u036c" /*     ͬ     */,
        "\u036d" /*     ͭ     */,
        "\u036e" /*     ͮ     */,
        "\u036f" /*     ͯ     */,
        "\u033e" /*     ̾     */,
        "\u035b" /*     ͛     */,
        "\u0346" /*     ͆     */,
        "\u031a" /*     ̚     */,
      ],
      1: [
        /* down */ "\u0316" /*     ̖     */,
        "\u0317" /*     ̗     */,
        "\u0318" /*     ̘     */,
        "\u0319" /*     ̙     */,
        "\u031c" /*     ̜     */,
        "\u031d" /*     ̝     */,
        "\u031e" /*     ̞     */,
        "\u031f" /*     ̟     */,
        "\u0320" /*     ̠     */,
        "\u0324" /*     ̤     */,
        "\u0325" /*     ̥     */,
        "\u0326" /*     ̦     */,
        "\u0329" /*     ̩     */,
        "\u032a" /*     ̪     */,
        "\u032b" /*     ̫     */,
        "\u032c" /*     ̬     */,
        "\u032d" /*     ̭     */,
        "\u032e" /*     ̮     */,
        "\u032f" /*     ̯     */,
        "\u0330" /*     ̰     */,
        "\u0331" /*     ̱     */,
        "\u0332" /*     ̲     */,
        "\u0333" /*     ̳     */,
        "\u0339" /*     ̹     */,
        "\u033a" /*     ̺     */,
        "\u033b" /*     ̻     */,
        "\u033c" /*     ̼     */,
        "\u0345" /*     ͅ     */,
        "\u0347" /*     ͇     */,
        "\u0348" /*     ͈     */,
        "\u0349" /*     ͉     */,
        "\u034d" /*     ͍     */,
        "\u034e" /*     ͎     */,
        "\u0353" /*     ͓     */,
        "\u0354" /*     ͔     */,
        "\u0355" /*     ͕     */,
        "\u0356" /*     ͖     */,
        "\u0359" /*     ͙     */,
        "\u035a" /*     ͚     */,
        "\u0323" /*     ̣     */,
      ],
      2: [
        /* mid */ "\u0315" /*     ̕     */,
        "\u031b" /*     ̛     */,
        "\u0340" /*     ̀     */,
        "\u0341" /*     ́     */,
        "\u0358" /*     ͘     */,
        "\u0321" /*     ̡     */,
        "\u0322" /*     ̢     */,
        "\u0327" /*     ̧     */,
        "\u0328" /*     ̨     */,
        "\u0334" /*     ̴     */,
        "\u0335" /*     ̵     */,
        "\u0336" /*     ̶     */,
        "\u034f" /*     ͏     */,
        "\u035c" /*     ͜     */,
        "\u035d" /*     ͝     */,
        "\u035e" /*     ͞     */,
        "\u035f" /*     ͟     */,
        "\u0360" /*     ͠     */,
        "\u0362" /*     ͢     */,
        "\u0338" /*     ̸     */,
        "\u0337" /*     ̷      */,
        "\u0361" /*     ͡     */,
        "\u0489" /*     ҉_     */,
      ],
    },
    random: function (len: number) {
      if (len === 1) return 0;
      return !!len ? Math.floor(Math.random() * len + 1) - 1 : Math.random();
    },
    generate: function (str: string) {
      var str_arr = str.split(""),
        output = str_arr.map(function (a) {
          if (a === " ") return a;
          for (var i = 0, l = Z.random(16); i < l; i++) {
            var rand = Z.random(3);
            a += Z.chars[rand][Z.random(Z.chars[rand].length)];
          }
          return a;
        });
      return output.join("");
    },
  };
  const zalgoStr = Z.generate(str);
  return zalgoStr;
};

/**
 * Rotates each character in a string by 13 positions in the alphabet.
 * Non-alphabetic characters remain unchanged.
 *
 * @param {string} str - The input string to be rotated.
 * @returns {string} The rotated string.
 */
export const rotate13Deg = (str: string) => {
  const a = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const b = "nopqrstuvwxyzabcdefghijklmNOPQRSTUVWXYZABCDEFGHIJKLM";
  const rotatedStr = str.replace(/[a-z]/gi, (c) => b[a.indexOf(c)]);
  return rotatedStr;
};

/**
 * Encodes a URI string.
 *
 * @param {string} str - The URI string to be encoded.
 * @returns {string} - The encoded URI string.
 */
export const encodeUri = (str: string) => {
  const encodedUri = encodeURI(str);
  return encodedUri;
};

/**
 * Decodes a URI string.
 *
 * @param {string} str - The URI string to decode.
 * @returns {string} - The decoded URI string.
 */
export const decodeUri = (str: string) => {
  const decodedUri = decodeURI(str);
  return decodedUri;
};

/**
 * Extracts alphabetic characters from a given string.
 *
 * @param {string} str - The input string from which alphabetic characters will be extracted.
 * @returns {string} - The extracted alphabetic characters as a single string.
 */
export const extractText = (str: string) => {
  const regex = /[A-Za-z ]/g;
  const letters = str.match(regex);
  const extractedText = letters ? letters.join("") : "";
  return extractedText;
};

/**
 * Extracts numbers from a given string.
 *
 * @param {string} str - The input string from which numbers need to be extracted.
 * @returns {string} - The extracted numbers as a string.
 */
export const extractNumber = (str: string) => {
  const regex = /[0-9 ]/g;
  const nums = str.match(regex);
  const extractedNumber = nums ? nums.join("") : "";
  return extractedNumber;
};

/**
 * Adds a prefix to a given string.
 *
 * @param {string} str - The string to add the prefix to.
 * @param {string} prefix - The prefix to add to the string.
 * @returns {string} The resulting string with the prefix added.
 */
export const addPrefix = (str: string, prefix: string) => {
  const prefixedStr = prefix.concat(str);
  return prefixedStr;
};

/**
 * Concatenates a suffix to a given string.
 *
 * @param {string} str - The original string.
 * @param {string} suffix - The suffix to be added.
 * @returns {string} - The string with the suffix added.
 */
export const addSuffix = (str: string, suffix: string) => {
  const suffixedStr = str.concat(suffix);
  return suffixedStr;
};

/**
 * Generates dummy text using the "Lorem ipsum" placeholder text.
 * @returns {string} The generated dummy text.
 */
export const getDummyText = () => {
  let dummyText =
    "Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime mollitia, molestiae quas vel sint commodi repudiandae consequuntur voluptatum laborum numquam blanditiis harum quisquam eius sed odit fugiat iusto fuga praesentium optio, eaque rerum! Provident similique accusantium nemo autem. Veritatis obcaecati tenetur iure eius earum ut molestias architecto voluptate aliquam nihil, eveniet aliquid culpa officia aut! Impedit sit sunt quaerat, odit, tenetur error, harum nesciunt ipsum debitis quas aliquid. Reprehenderit, quia. Quo neque error repudiandae fuga? Ipsa laudantium molestias eos sapiente officiis modi at sunt excepturi expedita sint? Sed quibusdam recusandae alias error harum maxime adipisci amet laborum. Perspiciatis minima nesciunt dolorem! Officiis iure rerum voluptates a cumque velit quibusdam sed amet tempora. Sit laborum ab, eius fugit doloribus tenetur fugiat, temporibus enim commodi iusto libero magni deleniti quod quam consequuntur! Commodi minima excepturi repudiandae velit hic maxime doloremque. Quaerat provident commodi consectetur veniam similique ad earum omnis ipsum saepe, voluptas, hic voluptates pariatur est explicabo fugiat, dolorum eligendi quam cupiditate excepturi mollitia maiores labore suscipit quas? Nulla, placeat. Voluptatem quaerat non architecto ab laudantium modi minima sunt esse temporibus sint culpa, recusandae aliquam numquam totam ratione voluptas quod exercitationem fuga. Possimus quis earum veniam quasi aliquam eligendi, placeat qui corporis!";
  return dummyText;
};

/**
 * Generates a random string of characters.
 *
 * @param {number} length - The length of the random string to generate.
 * @returns {string} The randomly generated string.
 */
export const getRandomCharacters = (length: number) => {
  const characters =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-!%*~`_()[]{}<>";
  let randomCharacters = "";
  const chaactersLength = characters.length;

  for (let i = 0; i < length; i++) {
    randomCharacters += characters.charAt(
      Math.floor(Math.random() * chaactersLength)
    );
  }

  return randomCharacters;
};

export type CodeBlock = {
  language: string;
  code: string;
};

/**
 * Extracts triple-backtick fenced Markdown code blocks.
 *
 * @param {string} str - The Markdown string.
 * @returns {CodeBlock[]} Extracted code blocks.
 */
export const extractCodeBlocks = (str: string) => {
  const blocks: CodeBlock[] = [];
  const codeBlockRegex = /```([^\r\n`]*)\r?\n([\s\S]*?)```/g;
  let match = codeBlockRegex.exec(str);

  while (match) {
    blocks.push({
      language: match[1].trim(),
      code: match[2].replace(/^\r?\n|\r?\n$/g, ""),
    });
    match = codeBlockRegex.exec(str);
  }

  return blocks;
};

/**
 * Removes triple-backtick fenced Markdown code blocks.
 *
 * @param {string} str - The Markdown string.
 * @returns {string} The string with code blocks removed.
 */
export const removeCodeBlocks = (str: string) => {
  const ranges: Array<[number, number]> = [];
  let cursor = 0;

  while (cursor < str.length) {
    const open = str.indexOf("```", cursor);
    if (open === -1) break;
    const lineEnd = str.indexOf("\n", open + 3);
    if (lineEnd === -1) break;
    const info = str.slice(open + 3, lineEnd);
    if (info.includes("`")) {
      cursor = open + 3;
      continue;
    }
    const close = str.indexOf("```", lineEnd + 1);
    if (close === -1) break;
    ranges.push([open, close + 3]);
    cursor = close + 3;
  }

  if (ranges.length === 0) return str.trim();

  const countLeadingNewlines = (text: string) => {
    let i = 0;
    let count = 0;
    while (i < text.length) {
      if (text[i] === "\r" && text[i + 1] === "\n") {
        i += 2;
        count++;
      } else if (text[i] === "\n") {
        i++;
        count++;
      } else {
        break;
      }
    }
    return { count, rest: text.slice(i) };
  };

  const countTrailingNewlines = (text: string) => {
    let i = text.length;
    let count = 0;
    while (i > 0) {
      if (text[i - 1] === "\n") {
        i -= i >= 2 && text[i - 2] === "\r" ? 2 : 1;
        count++;
      } else {
        break;
      }
    }
    return { count, rest: text.slice(0, i) };
  };

  let out = "";
  let pos = 0;
  let pendingNewlines = 0;
  let removedBefore = false;

  for (const [start, end] of ranges) {
    const chunk = str.slice(pos, start);
    if (!removedBefore) {
      const trailing = countTrailingNewlines(chunk);
      out = trailing.rest;
      pendingNewlines = trailing.count;
      removedBefore = true;
    } else {
      const leading = countLeadingNewlines(chunk);
      if (leading.rest.trim() === "") {
        const trailing = countTrailingNewlines(chunk);
        pendingNewlines = Math.min(Math.max(pendingNewlines, leading.count, trailing.count), 2);
      } else {
        if (out.length > 0) {
          out += "\n".repeat(Math.min(Math.max(pendingNewlines, leading.count), 2));
        }
        const trailing = countTrailingNewlines(leading.rest);
        out += trailing.rest;
        pendingNewlines = trailing.count;
      }
    }
    pos = end;
  }

  const tail = countLeadingNewlines(str.slice(pos));
  if (tail.rest.length > 0) {
    if (out.length > 0) {
      out += "\n".repeat(Math.min(Math.max(pendingNewlines, tail.count), 2));
    }
    out += tail.rest;
  }

  return out.trim();
};

/**
 * Parses JSON without throwing.
 *
 * The type parameter `T` is not checked at runtime. It only tells TypeScript
 * what shape you expect.
 *
 * @param {string} str - The JSON string to parse.
 * @param {unknown} [fallback=null] - The value returned when parsing fails.
 * @returns {unknown} Parsed JSON or the fallback value.
 */
export function safeJsonParse(str: string): unknown;
export function safeJsonParse<T>(str: string): T | null;
export function safeJsonParse<T>(str: string, fallback: T): T;
export function safeJsonParse(str: string, fallback?: unknown): unknown {
  try {
    const parsedJson = JSON.parse(str);
    return parsedJson;
  } catch (error) {
    return fallback === undefined ? null : fallback;
  }
}

/**
 * Finds where the JSON object or array at `start` ends.
 *
 * Every container seen is recorded in `ends`: its end index, or -1 when it is invalid.
 * This lets the caller skip nested containers that were already checked.
 */
const scanJsonContainer = (str: string, start: number, ends: Map<number, number>) => {
  const stack: number[] = [];
  const stringText = /[^"\\\u0000-\u001F]*/y;
  // Bound per-match escape repetitions so millions of escapes never exhaust the regex stack.
  const escapeChunk = /(?:\\(?:["\\/bfnrt]|u[0-9A-Fa-f]{4})[^"\\\u0000-\u001F]*){1,1024}/y;
  const scalar = /true|false|null|-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?/y;
  const space = /[ \t\r\n]*/y;
  const read = (pattern: RegExp, index: number) => {
    pattern.lastIndex = index;
    return pattern.test(str) ? pattern.lastIndex : -1;
  };
  const readString = (index: number) => {
    if (str.charCodeAt(index) !== 34) {
      return -1;
    }
    let cursor = read(stringText, index + 1);
    while (cursor < str.length) {
      const code = str.charCodeAt(cursor);
      if (code === 34) {
        return cursor + 1;
      }
      if (code !== 92) {
        return -1;
      }
      cursor = read(escapeChunk, cursor);
      if (cursor === -1) {
        return -1;
      }
    }
    return -1;
  };

  let index = start;
  let expected: "value" | "first" | "key" | "next" = "value";

  while (index !== -1) {
    index = read(space, index);
    const char = str.charAt(index);
    const isObject = str.charAt(stack[stack.length - 1]) === "{";

    if ((expected === "first" || expected === "next") && char === (isObject ? "}" : "]")) {
      index++;
      ends.set(stack.pop() as number, index);
      if (stack.length === 0) {
        return;
      }
      expected = "next";
    } else if (expected === "next") {
      if (char !== ",") {
        break;
      }
      index++;
      expected = isObject ? "key" : "value";
    } else if (expected === "key" || (expected === "first" && isObject)) {
      index = readString(index);
      if (index !== -1) {
        index = read(space, index);
        index = str.charAt(index) === ":" ? index + 1 : -1;
      }
      expected = "value";
    } else if (char === "{" || char === "[") {
      stack.push(index);
      index++;
      expected = "first";
    } else {
      index = char === '"' ? readString(index) : read(scalar, index);
      expected = "next";
    }
  }

  stack.forEach((open) => ends.set(open, -1));
};

/**
 * Finds and parses the first valid JSON object or array in a text, such as model output.
 *
 * Works with fenced code blocks and surrounding prose. It does not repair invalid JSON.
 * The type parameter is not checked at runtime.
 *
 * @param {string} str - The text to search.
 * @returns {unknown} The parsed object or array, or `null` when none is found.
 */
export const extractJson = <T = unknown>(str: string): T | null => {
  const ends = new Map<number, number>();
  const containerStart = /[{[]/g;
  let match = containerStart.exec(str);

  while (match) {
    if (!ends.has(match.index)) {
      scanJsonContainer(str, match.index, ends);
    }
    const end = ends.get(match.index) as number;
    if (end !== -1) {
      return JSON.parse(str.slice(match.index, end));
    }
    match = containerStart.exec(str);
  }

  return null;
};
