// Balanced brackets checker — make.fun "First to pass: balanced brackets checker".
//
// Reads the single /input/<id>.in file and writes /output/<id>.out with one
// line per input line: "true" when the line's brackets () [] {} are balanced
// and properly nested, "false" otherwise. Every other character is ignored,
// wherever it stands. Lines end at LF and nowhere else, so the scan below
// works byte by byte: bytes of multibyte UTF-8 characters, a byte-order
// mark, NUL and other separators never equal an ASCII bracket byte or LF,
// which makes them ignored exactly as the rules require. An iterative stack
// holds the closing byte each open bracket expects, so nesting depth is
// bounded only by memory, never by the call stack.

import fs from "fs";
import path from "path";

process.umask(0o022);

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const names = fs.readdirSync(inputDir).sort();
let inputName = null;
for (const name of names) {
  if (name.endsWith(".in")) {
    inputName = name;
    break;
  }
}
if (inputName === null && names.length > 0) {
  inputName = names[0];
}
const id = inputName.endsWith(".in") ? inputName.slice(0, -3) : inputName;
const data = fs.readFileSync(path.join(inputDir, inputName));

// Expected closer for each opener byte: ( -> )  [ -> ]  { -> }
const closerFor = new Int16Array(128);
closerFor[40] = 41;
closerFor[91] = 93;
closerFor[123] = 125;

const results = [];
const stack = [];
let ok = true;

for (let i = 0; i < data.length; i++) {
  const b = data[i];
  if (b === 10) {
    // LF: the line ends here and nowhere else. An empty line, or a line
    // with no bracket at all, has nothing to close and is balanced.
    results.push(ok && stack.length === 0 ? "true" : "false");
    ok = true;
    stack.length = 0;
  } else if (b < 128 && closerFor[b] !== 0) {
    stack.push(closerFor[b]);
  } else if (b === 41 || b === 93 || b === 125) {
    // A closer must match the most recent opener still open on this line;
    // crossing kinds, or a closer with nothing open, unbalances the line.
    if (stack.pop() !== b) {
      ok = false;
    }
  }
  // Every other byte is ignored entirely.
}

// The brief ends every line with an LF, the last one too, so a file that
// ends in LF has no further line. Bytes after a final LF would be one more
// line; an empty file has no lines at all.
if (data.length > 0 && data[data.length - 1] !== 10) {
  results.push(ok && stack.length === 0 ? "true" : "false");
}

fs.mkdirSync(outputDir, { recursive: true, mode: 0o755 });
const out = results.length > 0 ? results.join("\n") + "\n" : "";
fs.writeFileSync(path.join(outputDir, id + ".out"), out);
