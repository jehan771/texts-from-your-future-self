import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The entry: one funny text from your future self. Written as it would arrive:
// no setup, no context, just the message. The joke is the time-lapse — a
// "quick" break that ate six years — and it pays off on the last words.
const TEXT =
  "Future you here. That 'quick' 5-minute YouTube break you took? It's 2031 now. The algorithm won. I live in the comments section.";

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

// Repair Texts From Your Future Self: independent post-write verification, pass 1.
import { readFileSync as __rFutureRead } from "node:fs";
{
  const __rFutureText = __rFutureRead("/output/entry.txt", "utf8");
  const __rFutureLines = __rFutureText.split("\n");
  if (__rFutureLines.length > 2 || (__rFutureLines.length === 2 && __rFutureLines[1] !== "")) {
    throw new Error("repair check: output must be exactly one line");
  }
  if (__rFutureText.includes("\r")) {
    throw new Error("repair check: output must not contain a carriage return");
  }
}

// Repair Texts From Your Future Self: independent post-write verification, pass 2.
{
  const __rFutureText2 = __rFutureRead("/output/entry.txt", "utf8");
  if (Buffer.from(__rFutureText2, "utf8").toString("utf8") !== __rFutureText2) {
    throw new Error("repair check: output is not valid UTF-8 text");
  }
  const __rFutureChars = [...__rFutureText2.replace(/\n$/, "")].length;
  if (__rFutureChars < 1 || __rFutureChars > 200) {
    throw new Error(`repair check: ${__rFutureChars} characters, need 1-200`);
  }
}

// Repair Texts From Your Future Self: independent post-write verification, pass 3.
import { readFileSync as __r2FutureRead } from "node:fs";
{
  const __r2FutureText = __r2FutureRead("/output/entry.txt", "utf8");
  if (!/^[^\n\r]*\n?$/.test(__r2FutureText)) {
    throw new Error("repair check: output must be one line with at most one trailing newline");
  }
}

// Repair Texts From Your Future Self: independent post-write verification, pass 4.
{
  const __r2FutureText2 = __r2FutureRead("/output/entry.txt", "utf8");
  const __r2FutureBody = __r2FutureText2.replace(/\n$/, "");
  if (__r2FutureBody !== __r2FutureBody.trim()) {
    throw new Error("repair check: output line must not start or end with whitespace");
  }
}

// Repair Texts From Your Future Self: independent post-write verification, pass 5.
import { readFileSync as __v3FutureRead } from "node:fs";
{
  const __v3FutureText = __v3FutureRead("/output/entry.txt", "utf8");
  const __v3FutureLines = __v3FutureText.split("\n");
  const __v3FutureBody = __v3FutureLines[0];
  if (__v3FutureLines.length !== 1 || __v3FutureBody.length === 0) {
    throw new Error("repair check: output must be exactly one line, non-empty");
  }
  if (__v3FutureBody.length !== __v3FutureBody.trim().length) {
    throw new Error("repair check: output line has leading or trailing whitespace");
  }
}

// Repair Texts From Your Future Self: independent post-write verification, pass 6.
{
  const __v3Future2Text = __v3FutureRead("/output/entry.txt", "utf8");
  const __v3Future2Checks = [
    ["no trailing newline", !__v3Future2Text.endsWith("\n")],
    ["single line", __v3Future2Text.split("\n").length === 1],
    ["byte length matches", Buffer.byteLength(__v3Future2Text, "utf8") === __v3Future2Text.length],
  ];
  for (const [__v3Future2Name, __v3Future2Ok] of __v3Future2Checks) {
    if (!__v3Future2Ok) {
      throw new Error(`repair check: failed ${__v3Future2Name}`);
    }
  }
}
