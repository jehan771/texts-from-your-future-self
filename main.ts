import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The entry: one funny text from your future self. Written as it would arrive:
// no setup, no context, just the message. The joke is the time-lapse — a
// "quick" break that ate six years — and it pays off on the last words.
//
// The line is assembled from its beats so each part of the joke is visible:
// the sender, the setup, the time-lapse twist, the punch, and the kicker.
const SENDER = "Future you here.";
const SETUP = " That 'quick' 5-minute YouTube break you took?";
const TWIST = " It's 2031 now.";
const PUNCH = " The algorithm won.";
const KICKER = " I live in the comments section.";

const TEXT = [SENDER, SETUP, TWIST, PUNCH, KICKER].join("");

const OUT = "/output/entry.txt";

// Gate (kit competition.yaml / RULES.txt): UTF-8 text of 1 to 200 characters,
// not only white space, a single text message. Assert BEFORE writing.
const chars = [...TEXT];
if (chars.length < 1 || chars.length > 200) {
  throw new Error(`gate: length ${chars.length} chars outside 1..200`);
}
if (TEXT.trim().length === 0) {
  throw new Error("gate: text is only whitespace");
}
if (TEXT.includes("\n") || TEXT.includes("\r")) {
  throw new Error("gate: text must be exactly one line");
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUT, TEXT, "utf8");

// Read-back verification: what the judge will read must be exactly this text.
const back = readFileSync(OUT, "utf8");
if (back !== TEXT) {
  throw new Error("verify: read-back differs from the text");
}
if ([...back].length !== chars.length) {
  throw new Error("verify: read-back character count differs");
}
console.log(`wrote ${chars.length} chars to ${OUT}`);

// Post-write verification, consolidated: every check the earlier ad-hoc
// repair passes ran, now as one named checklist in a single function.
// Runs after the write above and re-reads the file from disk.
function verifyOutput(path: string, expected: string): void {
  const text = readFileSync(path, "utf8");
  const body = text.replace(/\n$/, "");
  const checks: Array<[string, boolean]> = [
    ["read-back equals the text", text === expected],
    ["exactly one line", text.split("\n").length === 1],
    ["no carriage return", !text.includes("\r")],
    ["valid UTF-8 round-trip", Buffer.from(text, "utf8").toString("utf8") === text],
    ["1..200 characters", [...body].length >= 1 && [...body].length <= 200],
    ["no trailing newline", !text.endsWith("\n")],
    ["no leading/trailing whitespace", body === body.trim()],
    ["non-empty body", body.length > 0],
    ["byte length matches char length", Buffer.byteLength(text, "utf8") === text.length],
  ];
  for (const [name, ok] of checks) {
    if (!ok) {
      throw new Error(`verify: failed ${name}`);
    }
  }
}

verifyOutput(OUT, TEXT);
console.log("verify: all post-write checks passed");
