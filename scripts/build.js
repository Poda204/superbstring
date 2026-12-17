const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const dist = path.join(root, "dist");
const typescriptPackage = require.resolve("typescript/package.json");
const tsc = path.join(path.dirname(typescriptPackage), "bin", "tsc");
const compile = (...args) =>
  execFileSync(process.execPath, [tsc, ...args], { cwd: root, stdio: "inherit" });

fs.rmSync(dist, { recursive: true, force: true });
compile();
compile("--module", "es2015", "--moduleResolution", "bundler", "--outDir", "dist/esm");

// Marks this folder as ES modules. Bundlers read "sideEffects" from the nearest package.json.
fs.writeFileSync(
  path.join(dist, "esm", "package.json"),
  JSON.stringify({ type: "module", sideEffects: false }, null, 2) + "\n"
);
