// Fastest word-length histogram — Node 22, zero dependencies.
//
// Contract: read the single input file in /input/<id>.in, write one line
// "<length> <count>" per word length that occurs (ascending length) to
// /output/<id>.out. stdin is closed, stdout is not read. A word is a
// maximal run of ASCII letters (A-Z, a-z); every other byte separates
// words, including bytes 128-255, digits, punctuation and NUL. No words
// means an empty output file (still written).
//
// Speed notes: the whole file is read once as a Buffer and scanned one
// byte at a time — no decoding, no split, no regex. Node startup
// dominates the graders' timings, so this file stays minimal: one fs
// import.

import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';

// Mount stand-ins: the kit's process driver exposes the case mounts only
// via MAKEFUN_INPUT_DIR / MAKEFUN_OUTPUT_DIR; the docker grader mounts
// them at /input and /output (and sets the same vars to those paths).
const inDir = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const inName = readdirSync(inDir)[0];
const id = inName.slice(0, -3); // strip ".in"
const buf = readFileSync(inDir + '/' + inName);
const len = buf.length;

// counts[l] = words of length l. Grows: one hidden test is a single run
// of about 100,000 letters.
let counts = new Uint32Array(1024);
let maxLen = 0;
let run = 0;
for (let i = 0; i < len; i++) {
  const c = buf[i];
  if ((c >= 65 && c <= 90) || (c >= 97 && c <= 122)) {
    run++;
  } else if (run > 0) {
    if (run >= counts.length) {
      const bigger = new Uint32Array(Math.max(run + 1, counts.length * 2));
      bigger.set(counts);
      counts = bigger;
    }
    counts[run]++;
    if (run > maxLen) maxLen = run;
    run = 0;
  }
}
if (run > 0) {
  if (run >= counts.length) {
    const bigger = new Uint32Array(Math.max(run + 1, counts.length * 2));
    bigger.set(counts);
    counts = bigger;
  }
  counts[run]++;
  if (run > maxLen) maxLen = run;
}

let out = '';
for (let l = 1; l <= maxLen; l++) {
  if (counts[l] !== 0) out += l + ' ' + counts[l] + '\n';
}
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/' + id + '.out', out);
