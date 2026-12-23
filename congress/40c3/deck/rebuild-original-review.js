// Build a review derivative from the untouched historical generator.
// The source under ../originals is read-only reference material.
const fs = require("fs");
const path = require("path");
const Module = require("module");

const root = path.resolve(__dirname, "../..");
const sourcePath = path.join(root, "40c3/originals/ops/create_deck.js");
const outputPath = path.join(__dirname, "dist/fediverse_40c3_kurzpraesentation_review.pptx");
const source = fs.readFileSync(sourcePath, "utf8");
const patched = source
  .replace("EINWÄNDE", "EINW.")
  .replace(
    "const out='/mnt/data/fediverse_congress_40c3/slides/fediverse_40c3_kurzpraesentation.pptx';",
    `const out=${JSON.stringify(outputPath)};`
  );

fs.mkdirSync(path.dirname(outputPath), {recursive: true});
const generated = new Module(sourcePath, module);
generated.filename = sourcePath;
generated.paths = Module._nodeModulePaths(__dirname);
generated._compile(patched, sourcePath);

setTimeout(() => {
  if (!fs.existsSync(outputPath)) {
    console.error("Expected review derivative was not created:", outputPath);
    process.exitCode = 1;
    return;
  }
  console.log("Wrote review derivative:", outputPath);
}, 500);
