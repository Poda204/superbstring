const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

const superbString = require("../dist/index.js");

test("exports every documented public API", () => {
  assert.deepEqual(Object.keys(superbString).sort(), [
    "addPrefix",
    "addSuffix",
    "alphabetize",
    "alternateCase1",
    "alternateCase2",
    "base64Decode",
    "base64Encode",
    "camelCase",
    "capitalize",
    "charCount",
    "chunkText",
    "compare",
    "constantCase",
    "decodeUri",
    "dotCase",
    "duplicate",
    "encodeUri",
    "extractCodeBlocks",
    "extractEmails",
    "extractJson",
    "extractNumber",
    "extractText",
    "extractUrls",
    "getDummyText",
    "getRandomCharacters",
    "invertCase",
    "isSlug",
    "joinString",
    "kebabCase",
    "lowerCase",
    "noCase",
    "normalizeLineEndings",
    "normalizeUnicode",
    "normalizeWhitespace",
    "paraToSingleLine",
    "pascalCase",
    "pascalSnakeCase",
    "pathCase",
    "removeAllSpaces",
    "removeAllSymbols",
    "removeCodeBlocks",
    "removeDuplicateLines",
    "removeExtraSpaces",
    "removeMarkdown",
    "reverse",
    "reverseTitleCase",
    "rotate13Deg",
    "safeJsonParse",
    "sentenceCase",
    "sentenceCount",
    "slugify",
    "snakeCase",
    "splitIntoParagraphs",
    "splitString",
    "stripHtml",
    "titleCase",
    "toggleCase",
    "trainCase",
    "truncate",
    "truncateWords",
    "upperCase",
    "wordCount",
    "zalgo",
  ]);
});

test("splitString replaces delimiters with newlines", () => {
  assert.equal(superbString.splitString("Hello World", " "), "Hello\nWorld");
  assert.equal(superbString.splitString("a,b,c", ","), "a\nb\nc");
  assert.equal(superbString.splitString(""), "");
});

test("joinString replaces newline characters with spaces", () => {
  assert.equal(superbString.joinString("Hello\nWorld"), "Hello World");
  assert.equal(superbString.joinString(""), "");
});

test("base64 helpers encode, decode, and compare ASCII strings", () => {
  const encoded = superbString.base64Encode("The quick brown fox.");
  assert.equal(encoded, "VGhlIHF1aWNrIGJyb3duIGZveC4=");
  assert.equal(superbString.base64Decode(encoded), "The quick brown fox.");
  assert.equal(superbString.compare("The quick brown fox.", encoded), true);
  assert.equal(superbString.compare("different", encoded), false);
  assert.equal(superbString.compare("anything", "not valid base64"), false);
});

test("base64Decode throws for malformed base64", () => {
  assert.throws(() => superbString.base64Decode("!!!!"));
});

test("space helpers normalize or remove whitespace", () => {
  assert.equal(
    superbString.removeExtraSpaces("   One   space   between   each   word    "),
    "One space between each word"
  );
  assert.equal(superbString.removeExtraSpaces("Hello ,   world !"), "Hello, world!");
  assert.equal(superbString.removeExtraSpaces(""), "");
  assert.equal(superbString.removeAllSpaces("   No   space\tanywhere\n"), "Nospaceanywhere");
  assert.equal(superbString.removeAllSpaces(""), "");
});

test("removeExtraSpaces preserves spaces before non-punctuation symbols and Unicode", () => {
  for (const input of ["Hello (world)", "cost $5", "2 + 2 = 4", "un élève"]) {
    assert.equal(superbString.removeExtraSpaces(input), input);
  }
  assert.equal(superbString.removeExtraSpaces("Hello , world"), "Hello, world");
  assert.equal(superbString.removeExtraSpaces("Wait . What ? Yes ! No ; maybe : okay"), "Wait. What? Yes! No; maybe: okay");
});

test("removeAllSymbols keeps alphanumeric characters and spaces only", () => {
  assert.equal(superbString.removeAllSymbols("Hello, World!"), "Hello World");
  assert.equal(superbString.removeAllSymbols("abc/123_$"), "abc123");
  assert.equal(superbString.removeAllSymbols(""), "");
});

test("duplicate repeats strings and preserves native repeat errors", () => {
  assert.equal(superbString.duplicate("ha", 3), "hahaha");
  assert.equal(superbString.duplicate("ha"), "haha");
  assert.equal(superbString.duplicate("ha", 0), "");
  assert.throws(() => superbString.duplicate("ha", -1), RangeError);
});

test("reverse reverses UTF-16 code units", () => {
  assert.equal(superbString.reverse("hello"), "olleh");
  assert.equal(superbString.reverse(""), "");
  assert.equal(superbString.reverse("a🙂"), "\ude42\ud83da");
});

test("slugify lowercases, hyphenates spaces, and removes punctuation", () => {
  assert.equal(superbString.slugify("Hello, World!"), "hello-world");
  assert.equal(superbString.slugify("Already-slugged"), "already-slugged");
  assert.equal(superbString.slugify(""), "");
});

test("case conversion helpers handle spaces, separators, numbers, and empty strings", () => {
  assert.equal(superbString.camelCase("hello world"), "helloWorld");
  assert.equal(superbString.camelCase("  user-id_value 42  "), "userIdValue42");
  assert.equal(superbString.camelCase("AlreadyMixed_value"), "alreadymixedValue");
  assert.equal(superbString.camelCase(""), "");

  assert.equal(superbString.pascalCase("hello world"), "HelloWorld");
  assert.equal(superbString.pascalCase("user-id_value 42"), "UserIdValue42");
  assert.equal(superbString.pascalCase(""), "");

  assert.equal(superbString.snakeCase("hello world"), "hello_world");
  assert.equal(superbString.snakeCase("user-id value_42"), "user_id_value_42");
  assert.equal(superbString.snakeCase("Hello, World!"), "hello_world");
  assert.equal(superbString.snakeCase(""), "");

  assert.equal(superbString.kebabCase("hello world"), "hello-world");
  assert.equal(superbString.kebabCase("user_id value-42"), "user-id-value-42");
  assert.equal(superbString.kebabCase("Hello, World!"), "hello-world");
  assert.equal(superbString.kebabCase(""), "");

  assert.equal(superbString.titleCase("hello world"), "Hello World");
  assert.equal(superbString.titleCase("user-id_value 42"), "User Id Value 42");
  assert.equal(superbString.titleCase("hello, world!"), "Hello World");
  assert.equal(superbString.titleCase(""), "");

  assert.equal(superbString.capitalize("hello world"), "Hello world");
  assert.equal(superbString.capitalize("h"), "H");
  assert.equal(superbString.capitalize(""), "");
});

test("case-string migration helpers convert predictable text cases", () => {
  assert.equal(superbString.lowerCase("Hello WORLD 123!"), "hello world 123!");
  assert.equal(superbString.upperCase("Hello world 123!"), "HELLO WORLD 123!");
  assert.equal(superbString.lowerCase(""), "");
  assert.equal(superbString.upperCase(""), "");

  assert.equal(superbString.constantCase("User profile-title_42"), "USER_PROFILE_TITLE_42");
  assert.equal(superbString.pascalSnakeCase("User profile-title_42"), "User_Profile_Title_42");
  assert.equal(superbString.trainCase("user profile-title_42"), "User-Profile-Title-42");
  assert.equal(superbString.dotCase("User profile-title_42"), "user.profile.title.42");
  assert.equal(superbString.pathCase("User profile-title_42"), "user/profile/title/42");
  assert.equal(superbString.constantCase(""), "");
  assert.equal(superbString.pascalSnakeCase(""), "");
  assert.equal(superbString.trainCase(""), "");
  assert.equal(superbString.dotCase(""), "");
  assert.equal(superbString.pathCase(""), "");
});

test("case-string migration helpers transform character casing", () => {
  assert.equal(superbString.invertCase("AbC 123!"), "aBc 123!");
  assert.equal(superbString.toggleCase("hello WORLD 123"), "hELLO wORLD 123");
  assert.equal(superbString.alternateCase1("hello world!"), "HeLlO WoRlD!");
  assert.equal(superbString.alternateCase2("hello world!"), "hElLo wOrLd!");
  assert.equal(superbString.reverseTitleCase("The quick brown fox"), "thE quicK browN foX");
  assert.equal(superbString.invertCase(""), "");
  assert.equal(superbString.toggleCase(""), "");
  assert.equal(superbString.alternateCase1(""), "");
  assert.equal(superbString.alternateCase2(""), "");
  assert.equal(superbString.reverseTitleCase(""), "");
});

test("case-string migration helpers normalize existing case styles", () => {
  assert.equal(superbString.noCase("userProfileTitle"), "user profile title");
  assert.equal(superbString.noCase("user-profile_title.test"), "user profile title test");
  assert.equal(superbString.noCase("User Profile Title"), "user profile title");
  assert.equal(superbString.noCase(""), "");

  assert.equal(superbString.sentenceCase("hELLO WORLD. tHIS is A TEST!"), "Hello world. This is a test!");
  assert.equal(superbString.sentenceCase("already sentence case."), "Already sentence case.");
  assert.equal(superbString.sentenceCase("no punctuation here"), "No punctuation here");
  assert.equal(
    superbString.sentenceCase("visit example.com or open index.js. thanks"),
    "Visit example.com or open index.js. Thanks"
  );
  assert.equal(superbString.sentenceCase("ÉLAN VITAL. ÉTÉ."), "Élan vital. Été.");
  assert.equal(superbString.sentenceCase(""), "");
});

test("counting helpers return predictable basic counts", () => {
  assert.equal(superbString.wordCount("Hello, world! 123"), 3);
  assert.equal(superbString.wordCount("  multiple   spaces_and-hyphens  "), 4);
  assert.equal(superbString.wordCount(""), 0);

  assert.equal(superbString.charCount("hello"), 5);
  assert.equal(superbString.charCount("a🙂"), 2);
  assert.equal(superbString.charCount(""), 0);

  assert.equal(superbString.sentenceCount("One. Two! Three?"), 3);
  assert.equal(superbString.sentenceCount("Wait... really?! Yes."), 3);
  assert.equal(superbString.sentenceCount("No ending punctuation"), 0);
  assert.equal(superbString.sentenceCount(""), 0);
});

test("cleanup helpers remove duplicate lines and normalize unicode", () => {
  assert.equal(
    superbString.removeDuplicateLines("first\nsecond\nfirst\n\nsecond\nthird"),
    "first\nsecond\n\nthird"
  );
  assert.equal(superbString.removeDuplicateLines("same\r\nsame\r\nother"), "same\nother");
  assert.equal(superbString.removeDuplicateLines(""), "");

  assert.equal(superbString.normalizeUnicode("e\u0301"), "\u00e9");
  assert.equal(superbString.normalizeUnicode("\u00e9", "NFD"), "e\u0301");
  assert.equal(superbString.normalizeUnicode("", "NFKC"), "");
});

test("removeDuplicateLines preserves blank lines without leaving extras", () => {
  assert.equal(
    superbString.removeDuplicateLines("One.\n\nTwo.\n\nThree."),
    "One.\n\nTwo.\n\nThree."
  );
  assert.equal(
    superbString.removeDuplicateLines("One.\n\nTwo.\n\nOne.\n\nThree."),
    "One.\n\nTwo.\n\nThree."
  );
  assert.equal(
    superbString.removeDuplicateLines("\n\nOne.\n\nOne.\n\nTwo."),
    "\n\nOne.\n\nTwo."
  );
  assert.equal(
    superbString.removeDuplicateLines("One.\n\nTwo.\n\nOne."),
    "One.\n\nTwo."
  );
  assert.equal(
    superbString.removeDuplicateLines("One.\n\nTwo.\n\nOne.\n"),
    "One.\n\nTwo.\n"
  );
  assert.equal(
    superbString.removeDuplicateLines("One.\n\nTwo.\n\nOne.\n\n"),
    "One.\n\nTwo.\n"
  );
  assert.equal(
    superbString.removeDuplicateLines("One.\n\nTwo.\n\n\nOne.\n"),
    "One.\n\nTwo.\n"
  );
  assert.equal(
    superbString.removeDuplicateLines("One.\n\n\nOne.\n"),
    "One.\n"
  );
  assert.equal(
    superbString.removeDuplicateLines("One.\n\n\nTwo.\n\n"),
    "One.\n\n\nTwo.\n\n"
  );
  assert.equal(
    superbString.removeDuplicateLines("One.\n\nTwo.\n\nOne.\n\n\nThree."),
    "One.\n\nTwo.\n\nThree."
  );
  assert.equal(
    superbString.removeDuplicateLines("One.\n  \nTwo.\n  \nOne.\n  \nThree."),
    "One.\n  \nTwo.\n  \nThree."
  );
  assert.equal(
    superbString.removeDuplicateLines("One.\nTwo.\n\nOne.\nTwo."),
    "One.\nTwo."
  );
});

test("isSlug validates lowercase URL slug format", () => {
  assert.equal(superbString.isSlug("hello-world-123"), true);
  assert.equal(superbString.isSlug("hello"), true);
  assert.equal(superbString.isSlug(""), false);
  assert.equal(superbString.isSlug("Hello-world"), false);
  assert.equal(superbString.isSlug("-hello"), false);
  assert.equal(superbString.isSlug("hello-"), false);
  assert.equal(superbString.isSlug("hello--world"), false);
  assert.equal(superbString.isSlug("hello_world"), false);
  assert.equal(superbString.isSlug("hello world"), false);
});

test("truncate returns a substring up to the requested length", () => {
  assert.equal(superbString.truncate("Big Cat lives in the Jungle", 13), "Big Cat lives");
  assert.equal(superbString.truncate("hello", 10), "hello");
  assert.equal(superbString.truncate("hello", -1), "");
});

test("paraToSingleLine collapses whitespace to spaces", () => {
  assert.equal(
    superbString.paraToSingleLine("Why so serious?\nLet's put a smile\tthere."),
    "Why so serious? Let's put a smile there."
  );
  assert.equal(superbString.paraToSingleLine(""), "");
});

test("alphabetize sorts words with localeCompare", () => {
  assert.equal(
    superbString.alphabetize("Welcome to the world of JavaScript!"),
    "JavaScript! of the to Welcome world"
  );
  assert.equal(superbString.alphabetize(""), "");
});

test("zalgo preserves spaces and includes original characters", () => {
  const result = superbString.zalgo("ab cd");
  assert.match(result, /^a.*b.* c.*d.*/u);
});

test("rotate13Deg applies ROT13 to letters only", () => {
  assert.equal(superbString.rotate13Deg("Hello World!"), "Uryyb Jbeyq!");
  assert.equal(superbString.rotate13Deg("Uryyb Jbeyq!"), "Hello World!");
  assert.equal(superbString.rotate13Deg("123!?"), "123!?");
});

test("URI helpers encode, decode, and preserve native malformed URI errors", () => {
  const encoded = superbString.encodeUri("https://example.com/Hello, World!");
  assert.equal(encoded, "https://example.com/Hello,%20World!");
  assert.equal(superbString.decodeUri(encoded), "https://example.com/Hello, World!");
  assert.throws(() => superbString.decodeUri("%E0%A4%A"), URIError);
});

test("extractText keeps letters and spaces only", () => {
  assert.equal(superbString.extractText("3.14 is a pi number."), " is a pi number");
  assert.equal(superbString.extractText("abc/123_$"), "abc");
  assert.equal(superbString.extractText(""), "");
});

test("extractNumber keeps digits and spaces only", () => {
  assert.equal(superbString.extractNumber("4 apples, 3 oranges, 1 banana, 2 pears"), "4  3  1  2 ");
  assert.equal(superbString.extractNumber("abc/123_$"), "123");
  assert.equal(superbString.extractNumber(""), "");
});

test("addPrefix and addSuffix concatenate strings", () => {
  assert.equal(superbString.addPrefix("world", "hello "), "hello world");
  assert.equal(superbString.addSuffix("hello", " world"), "hello world");
  assert.equal(superbString.addPrefix("", "x"), "x");
  assert.equal(superbString.addSuffix("", "x"), "x");
});

test("getDummyText returns stable placeholder text", () => {
  const text = superbString.getDummyText();
  assert.equal(typeof text, "string");
  assert.ok(text.startsWith("Lorem ipsum dolor sit amet"));
  assert.ok(text.length > 100);
});

test("getRandomCharacters returns requested length from documented character set", () => {
  assert.equal(superbString.getRandomCharacters(0), "");
  assert.equal(superbString.getRandomCharacters(-1), "");
  const result = superbString.getRandomCharacters(30);
  assert.equal(result.length, 30);
  assert.match(result, /^[A-Za-z0-9\-!%*~`()\[\]{}<>_]+$/);
});

test("normalizeWhitespace collapses repeated whitespace and trims", () => {
  assert.equal(superbString.normalizeWhitespace("  a   b\tc\n d  "), "a b c d");
  assert.equal(superbString.normalizeWhitespace("\n\t"), "");
  assert.equal(superbString.normalizeWhitespace(""), "");
});

test("normalizeLineEndings converts mixed line endings", () => {
  assert.equal(superbString.normalizeLineEndings("a\r\nb\rc\nd"), "a\nb\nc\nd");
  assert.equal(superbString.normalizeLineEndings("a\nb", "\r\n"), "a\r\nb");
  assert.equal(superbString.normalizeLineEndings(""), "");
});

test("stripHtml removes tags, comments, and attributes", () => {
  assert.equal(superbString.stripHtml("<p>Hello <strong>world</strong></p>"), "Hello world");
  assert.equal(superbString.stripHtml('<a href="https://example.com">Link</a><!-- note -->'), "Link");
  assert.equal(superbString.stripHtml("plain text"), "plain text");
  assert.equal(superbString.stripHtml("2 < 3 and <broken"), "2 < 3 and <broken");
});

test("stripHtml separates block elements and drops script/style content", () => {
  assert.equal(superbString.stripHtml("<p>One</p><p>Two</p>"), "One\nTwo");
  assert.equal(superbString.stripHtml("a<br>b"), "a\nb");
  assert.equal(superbString.stripHtml("<style>p{color:red}</style>Hi"), "Hi");
  assert.equal(superbString.stripHtml("a<script>if (a < b) { go(); }</script>b"), "ab");
  assert.equal(superbString.stripHtml('<a title="x > y">t</a>'), "t");
  assert.equal(superbString.stripHtml("<p>Hello <strong>world</strong></p>"), "Hello world");
  assert.equal(superbString.stripHtml("<ul><li>One</li><li>Two</li></ul>"), "One\nTwo");
  assert.equal(superbString.stripHtml("<DIV>One</DIV> <div>Two</div>"), "One\nTwo");
  assert.equal(superbString.stripHtml("<table><tr><td>Tea</td><td>5</td></tr></table>"), "Tea 5");
  assert.equal(
    superbString.stripHtml("<table><tr><th>Item</th><th>Qty</th></tr><tr><td>Tea</td><td>5</td></tr></table>"),
    "Item Qty\nTea 5"
  );
  assert.equal(superbString.stripHtml("<select><option>One</option><option>Two</option></select>"), "One\nTwo");
  assert.equal(superbString.stripHtml("<details><summary>More</summary>Body</details>"), "More\nBody");
  assert.equal(superbString.stripHtml("<!DOCTYPE html><p>Hi</p>"), "Hi");
  assert.equal(superbString.stripHtml("2 < 3 and <!DOCTYPE unclosed"), "2 < 3 and <!DOCTYPE unclosed");
});

test("stripHtml handles apostrophes in unquoted attribute values", () => {
  assert.equal(superbString.stripHtml("<img alt=Bob's>Hi <b>there</b>"), "Hi there");
  assert.equal(superbString.stripHtml("<a title=it's>text</a>"), "text");
  assert.equal(superbString.stripHtml("<a href=/?q='x>text</a> <b>more</b>"), "text more");
  assert.equal(superbString.stripHtml('<a title = "x > y">t</a>'), "t");
  assert.equal(superbString.stripHtml("<a title='x > y' alt=Bob's>t</a>"), "t");
});

test("stripHtml stays fast on many block elements and long runs of spaces", () => {
  const cases = [
    ["<p>some words</p>".repeat(50000), Array(50000).fill("some words").join("\n")],
    ["<p>a" + " ".repeat(100000) + "b</p><p>c</p>", "a" + " ".repeat(100000) + "b\nc"],
  ];
  for (const [input, expected] of cases) {
    const startedAt = Date.now();
    assert.ok(superbString.stripHtml(input) === expected);
    assert.ok(Date.now() - startedAt < 3000);
  }
});

test("removeMarkdown removes common lightweight markdown syntax", () => {
  assert.equal(
    superbString.removeMarkdown("# Title\n- **Hello** _world_ [site](https://example.com) `code`\n> quote"),
    "Title\nHello world site code\nquote"
  );
  assert.equal(superbString.removeMarkdown("plain text"), "plain text");
});

test("removeMarkdown keeps identifiers, URLs, math and code content", () => {
  for (const text of [
    "use snake_case_name here",
    "https://x.com/a_b_c",
    "2 * 3 * 4",
    "2*3*4",
    "unclosed **bold",
    "\u043F\u0440\u0438\u0432\u0435\u0442_\u043C\u0438\u0440_\u0434\u0430",
  ]) {
    assert.equal(superbString.removeMarkdown(text), text);
  }
  assert.equal(superbString.removeMarkdown("```js\nconst a = 1;\n```"), "const a = 1;");
  assert.equal(superbString.removeMarkdown("a\n~~~\n# b\n_c_\n~~~\nd"), "a\n# b\n_c_\nd");
  assert.equal(superbString.removeMarkdown("`a_b_c` and **`x*y*z`**"), "a_b_c and x*y*z");
  assert.equal(superbString.removeMarkdown("``a ` b``"), "a ` b");
});

test("removeMarkdown handles nested emphasis, links and rules", () => {
  assert.equal(superbString.removeMarkdown("**bold _nested_ text** ***both***"), "bold nested text both");
  assert.equal(superbString.removeMarkdown("**a*b**"), "a*b");
  assert.equal(superbString.removeMarkdown("~~gone~~"), "gone");
  assert.equal(superbString.removeMarkdown("[a](https://x.com/a_(b)) ![alt](i.png)"), "a alt");
  assert.equal(superbString.removeMarkdown("a\n\n---\n\n- b"), "a\n\nb");
});

test("cleanup and extraction stay fast on repeated unclosed syntax", () => {
  const count = 100000;
  const cases = [
    ["stripHtml", "<a"],
    ["stripHtml", "<!--"],
    ["stripHtml", "<!DOCTYPE "],
    ["extractEmails", "a"],
    ["extractEmails", "a@"],
    ["removeMarkdown", "["],
    ["removeMarkdown", "[a]("],
    ["removeMarkdown", " *a"],
    ["removeMarkdown", "` ``"],
  ].map(([name, unit]) => [name, unit.repeat(count)]);
  cases.push(["removeMarkdown", "a" + " ".repeat(count) + "a"]);

  for (const [name, input] of cases) {
    const startedAt = Date.now();
    superbString[name](input);
    const elapsed = Date.now() - startedAt;
    assert.ok(elapsed < 3000, `${name} took ${elapsed} ms on ${input.slice(0, 5)}`);
  }
});

test("stripHtml and extractEmails keep their matching rules", () => {
  assert.equal(superbString.stripHtml("a<!-- x > y --><b>c</b><!-- open"), "ac<!-- open");
  assert.deepEqual(superbString.extractEmails("a@b.co1 c@d.e-f.org. @x.com g@h.com@i.com"), [
    "a@b.co",
    "c@d.e-f.org",
    "g@h.com",
  ]);
});

test("extractUrls returns http and https URLs without trailing punctuation", () => {
  assert.deepEqual(superbString.extractUrls("See https://example.com, then http://a.test/path?q=1."), [
    "https://example.com",
    "http://a.test/path?q=1",
  ]);
  assert.deepEqual(superbString.extractUrls("(see https://en.wikipedia.org/wiki/Foo_(bar))"), [
    "https://en.wikipedia.org/wiki/Foo_(bar)",
  ]);
  assert.deepEqual(superbString.extractUrls("(Go to https://example.com.)"), ["https://example.com"]);
  assert.deepEqual(superbString.extractUrls("`https://a.com`"), ["https://a.com"]);
  assert.deepEqual(superbString.extractUrls("[https://a.com](https://a.com)"), [
    "https://a.com",
    "https://a.com",
  ]);
  assert.deepEqual(superbString.extractUrls("[https://a.com]"), ["https://a.com"]);
  assert.deepEqual(superbString.extractUrls("**https://a.com**"), ["https://a.com"]);
  assert.deepEqual(superbString.extractUrls("https://a.com/?q[]=1 http://[::1]:3000/x"), [
    "https://a.com/?q[]=1",
    "http://[::1]:3000/x",
  ]);
  assert.deepEqual(superbString.extractUrls("no url"), []);
});

test("extractUrls stays fast on long runs of punctuation and closing parentheses", () => {
  const dotInput = "http://a" + ".".repeat(40000) + "x";
  const parenInput = "http://a" + ")".repeat(40000) + "x";
  const bracketInput = "http://a" + "]".repeat(40000) + "x";
  const starInput = "http://a" + "*".repeat(40000) + "x";
  const trailingDotInput = "https://example.com" + ".".repeat(40000);
  const trailingParenInput = "https://example.com" + ")".repeat(40000);
  const trailingBracketInput = "https://example.com" + "]".repeat(40000);
  const trailingStarInput = "https://example.com" + "*".repeat(40000);

  for (const [input, expected] of [
    [dotInput, [dotInput]],
    [parenInput, [parenInput]],
    [bracketInput, [bracketInput]],
    [starInput, [starInput]],
    [trailingDotInput, ["https://example.com"]],
    [trailingParenInput, ["https://example.com"]],
    [trailingBracketInput, ["https://example.com"]],
    [trailingStarInput, ["https://example.com"]],
  ]) {
    const startedAt = Date.now();
    assert.deepEqual(superbString.extractUrls(input), expected);
    const elapsed = Date.now() - startedAt;
    assert.ok(elapsed < 1000, `extractUrls took ${elapsed} ms`);
  }
});

test("extractEmails returns valid email-looking addresses", () => {
  assert.deepEqual(superbString.extractEmails("no email here"), []);
  assert.deepEqual(superbString.extractEmails("Email one@example.com"), ["one@example.com"]);
  assert.deepEqual(superbString.extractEmails("Mail a+b@example.co.uk and user@test.io."), [
    "a+b@example.co.uk",
    "user@test.io",
  ]);
  assert.deepEqual(superbString.extractEmails("Copy one@example.com and one@example.com"), [
    "one@example.com",
    "one@example.com",
  ]);
  assert.deepEqual(superbString.extractEmails("bad @example and a@b and user@example"), []);
});

test("extractEmails declaration exposes a string array return type", () => {
  const declarations = fs.readFileSync(
    path.join(__dirname, "..", "dist", "index.d.ts"),
    "utf8"
  );

  assert.match(
    declarations,
    /export declare const extractEmails: \(str: string\) => string\[\];/
  );
});

test("truncateWords limits text by word count and appends suffix", () => {
  assert.equal(superbString.truncateWords("one two three", 5), "one two three");
  assert.equal(superbString.truncateWords("one two three", 3), "one two three");
  assert.equal(superbString.truncateWords("one two three", 2), "one two...");
  assert.equal(superbString.truncateWords("one two three", 0), "...");
  assert.equal(superbString.truncateWords("one two three", 2, " [more]"), "one two [more]");
});

test("splitIntoParagraphs returns trimmed non-empty paragraphs", () => {
  assert.deepEqual(superbString.splitIntoParagraphs(" first\r\n\r\nsecond\n\n\n third "), [
    "first",
    "second",
    "third",
  ]);
  assert.deepEqual(superbString.splitIntoParagraphs(" \n\t "), []);
});

test("chunkText chunks by character length and prefers whitespace boundaries", () => {
  assert.deepEqual(superbString.chunkText("short", 10), ["short"]);
  assert.deepEqual(superbString.chunkText("one two three four", 7), ["one two", "three", "four"]);
  assert.deepEqual(superbString.chunkText("abcdefghij", 4), ["abcd", "efgh", "ij"]);
  assert.deepEqual(superbString.chunkText("abcdef", 4, 2), ["abcd", "cdef"]);
  assert.deepEqual(superbString.chunkText("abc", 0), []);
  assert.deepEqual(superbString.chunkText("abcdef", 4, 10), ["abcd", "bcde", "cdef"]);
});

test("chunkText rejects invalid lengths instead of hanging", () => {
  for (const value of [undefined, null, NaN, "abc", "10", {}]) {
    assert.throws(() => superbString.chunkText("hello", value), TypeError);
  }
  assert.deepEqual(superbString.chunkText("hello", 0.5), []);
  assert.deepEqual(superbString.chunkText("hello", -1), []);
  assert.deepEqual(superbString.chunkText("abcde", 2.9), ["ab", "cd", "e"]);
  assert.deepEqual(superbString.chunkText("one two", Infinity), ["one two"]);
  assert.deepEqual(superbString.chunkText("abcdef", 4, NaN), ["abcd", "ef"]);
});

test("chunkText overlaps on word boundaries", () => {
  assert.deepEqual(superbString.chunkText("hello wonderful world", 10, 4), ["hello", "wonderful", "world"]);
  assert.deepEqual(superbString.chunkText("one two three four", 9, 4), ["one two", "two three", "four"]);
  assert.deepEqual(superbString.chunkText("aaa bbb ccccccccc", 10, 5), ["aaa bbb", "ccccccccc"]);
});

test("chunkText and truncate never split a surrogate pair", () => {
  const wave = "\u{1F44B}";
  assert.equal(superbString.truncate(wave + wave, 1), "");
  assert.equal(superbString.truncate(wave + wave, 2), wave);
  assert.equal(superbString.truncate(wave + wave, 3), wave);
  assert.deepEqual(superbString.chunkText(wave.repeat(3), 3), [wave, wave, wave]);
  assert.deepEqual(superbString.chunkText(wave.repeat(3), 3, 1), [wave, wave, wave]);
  assert.deepEqual(superbString.chunkText(wave.repeat(2), 1), [wave, wave]);
});

test("chunkText keeps its limits for many inputs", () => {
  const inputs = [
    "The quick brown fox jumps over the lazy dog. ".repeat(5),
    "  lead\n\nand   trail \t ",
    "\u{1F44B}a \u{1F680}\u{1F680}\u{1F680} b".repeat(4),
    "abcdefghijklmnopqrstuvwxyz",
    "\u041F\u0440\u0438\u0432\u0435\u0442 \u043C\u0438\u0440\r\n".repeat(4),
  ];
  // Counts a word as one token per three characters, like a rough tokenizer.
  const tokens = (text) => (text.match(/\S{1,3}/g) || []).length;

  for (const input of inputs) {
    const words = input.match(/\S+/g);
    for (let maxLength = 2; maxLength <= 30; maxLength++) {
      for (const overlap of [0, 1, 5, maxLength]) {
        for (const length of [undefined, tokens]) {
          const chunks = superbString.chunkText(input, { maxLength, overlap, length });
          for (const chunk of chunks) {
            assert.ok((length ? length(chunk) : chunk.length) <= maxLength);
            assert.equal(chunk, chunk.trim());
            assert.doesNotThrow(() => encodeURIComponent(chunk));
          }
          if (overlap === 0) {
            assert.equal(chunks.join("").replace(/\s/g, ""), words.join(""));
          }
          for (const word of words.filter((item) => item.length <= maxLength)) {
            assert.ok(length || chunks.some((chunk) => chunk.includes(word)));
          }
        }
      }
    }
  }
});

test("chunkText accepts a custom length function", () => {
  const words = (text) => (text.match(/\S+/g) || []).length;
  assert.deepEqual(
    superbString.chunkText("one two three four five", { maxLength: 2, length: words }),
    ["one two", "three four", "five"]
  );
  assert.deepEqual(
    superbString.chunkText("one two three four", { maxLength: 2, overlap: 1, length: words }),
    ["one two", "two three", "three four"]
  );
  assert.deepEqual(superbString.chunkText("one two three four", { maxLength: 7 }), ["one two", "three", "four"]);

  let calls = 0;
  superbString.chunkText("word ".repeat(10000), {
    maxLength: 100,
    length: (text) => {
      calls++;
      return words(text);
    },
  });
  assert.ok(calls < 100 * 20, `expected few length calls, got ${calls}`);
});

test("extractCodeBlocks returns fenced markdown code blocks", () => {
  assert.deepEqual(
    superbString.extractCodeBlocks("```js\nconsole.log(1);\n```\ntext\n```\nraw\n```"),
    [
      { language: "js", code: "console.log(1);" },
      { language: "", code: "raw" },
    ]
  );
  assert.deepEqual(superbString.extractCodeBlocks("no blocks"), []);
});

test("removeCodeBlocks removes fenced markdown code and keeps prose", () => {
  assert.equal(
    superbString.removeCodeBlocks("before\n```js\nconsole.log(1);\n```\nafter\n```\nraw\n```"),
    "before\nafter"
  );
  const withParagraphs = "Para one.\n\nPara two.\n\n```js\nx\n```\n\nPara three.";
  const cleaned = superbString.removeCodeBlocks(withParagraphs);
  assert.equal(cleaned, "Para one.\n\nPara two.\n\nPara three.");
  assert.deepEqual(superbString.splitIntoParagraphs(cleaned), ["Para one.", "Para two.", "Para three."]);
  assert.equal(
    superbString.removeCodeBlocks("A\n\n\n```js\nx\n```\n\n\nB\n\n```js\ny\n```\n\n```js\nz\n```\n\nC"),
    "A\n\nB\n\nC"
  );
});

test("safeJsonParse returns parsed JSON or fallback without throwing", () => {
  assert.deepEqual(superbString.safeJsonParse('{"ok":true}'), { ok: true });
  assert.deepEqual(superbString.safeJsonParse("[1,2]"), [1, 2]);
  assert.equal(superbString.safeJsonParse("true"), true);
  assert.equal(superbString.safeJsonParse("{bad"), null);
  assert.equal(superbString.safeJsonParse("{bad", "fallback"), "fallback");
});

test("safeJsonParse declaration returns the requested type", () => {
  const declarations = fs.readFileSync(
    path.join(__dirname, "..", "dist", "index.d.ts"),
    "utf8"
  );

  assert.match(
    declarations,
    /export declare function safeJsonParse\(str: string\): unknown;/
  );
  assert.match(
    declarations,
    /export declare function safeJsonParse<T>\(str: string\): T \| null;/
  );
  assert.match(
    declarations,
    /export declare function safeJsonParse<T>\(str: string, fallback: T\): T;/
  );
});

test("extractJson finds the first object or array in surrounding text", () => {
  const { extractJson } = superbString;
  assert.deepEqual(extractJson('Sure:\n```json\n{"a":1}\n```'), { a: 1 });
  assert.deepEqual(extractJson('The answer is {"a":1}.'), { a: 1 });
  assert.deepEqual(extractJson('{"text":"a } b \\" {","n":[1,-2.5e3,true,null,{}]} {"b":2}'), {
    text: 'a } b " {',
    n: [1, -2500, true, null, {}],
  });
  assert.deepEqual(extractJson('use {name} then [1, 2]'), [1, 2]);
  assert.deepEqual(extractJson('broken {"a": {"b": 1}, oops'), { b: 1 });
  assert.deepEqual(extractJson('{"a {"b":1}'), { b: 1 });
});

test("extractJson returns null when there is no valid object or array", () => {
  for (const text of ["", "no json", "42", '"text"', "{a: 1}", "[1,]", '{"a":1', "[01]", '["a\nb"]']) {
    assert.equal(superbString.extractJson(text), null);
  }
});

test("extractJson stays fast on many unclosed brackets", () => {
  for (const unit of ["{", "[", '{"a":', '["', '[","', "[1,"]) {
    const startedAt = Date.now();
    assert.equal(superbString.extractJson(unit.repeat(50000) + "x"), null);
    assert.ok(Date.now() - startedAt < 3000, unit);
  }
});

test("extractJson handles millions of escapes in a string without throwing", () => {
  const escapes = "\\n".repeat(4_000_000);
  const parsed = superbString.extractJson(`{"a":"${escapes}"}`);
  assert.equal(parsed.a.length, 4_000_000);

  const startedAt = Date.now();
  assert.equal(superbString.extractJson(`{"a":"${escapes}`), null);
  assert.ok(Date.now() - startedAt < 3000);
});
