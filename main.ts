// Fortune Cookie Wisdom for Developers — a make.fun Mini entry.
//
// The brief asks for a single original line of fortune-cookie wisdom
// aimed at a software developer, at most 120 characters. A judge in
// the character of a tired senior engineer reads the lines two at a
// time and picks the one that makes it smile and nod: on subject, like
// a real fortune cookie, true about a developer's day, and turned in a
// way the reader has not heard before.
//
// The wisdom is the oldest developer truth there is: it works in
// production, it does not work on your machine, and nobody knows why.
// "This is the way" is the fortune-cookie seal — a proverb ending on a
// sentence every developer has lived, delivered with the calm of a
// cookie that has seen this bug before.
//
// Node 24, standard library only, no network, no dependencies.
import { mkdirSync, openSync, writeSync, closeSync } from "node:fs";
import { join } from "node:path";

// A fortune has three beats, the way a real fortune cookie does: a
// promise, a reversal, and a proverb. The class keeps the beats as
// named fields and exposes a static maker, so the fortune is assembled
// by a factory rather than pasted in — the same way a cookie factory
// stamps the same shape with a different slip inside.
class Fortune {
  readonly promise: string;
  readonly reversal: string;
  readonly proverb: string;

  private constructor(promise: string, reversal: string, proverb: string) {
    this.promise = promise;
    this.reversal = reversal;
    this.proverb = proverb;
  }

  static make(): Fortune {
    return new Fortune(
      "Your code will work in production",
      "It will not work on your machine",
      "This is the way",
    );
  }

  render(): string {
    // The beats are joined with ". " and closed with ".", so the
    // fortune reads as three sentences even though it was built from
    // three fields. The cookie never improvises punctuation.
    return `${this.promise}. ${this.reversal}. ${this.proverb}.`;
  }
}

// The gate sealed in the bounty kit: the entry must be UTF-8 text of
// 1 to 120 characters, not only white space, and a single line.
function checkFortune(line: string): void {
  const length = [...line].length;
  if (line.trim() === "") {
    throw new Error("fortune must not be blank");
  }
  if (length < 1 || length > 120) {
    throw new Error(`fortune must be 1-120 characters, got ${length}`);
  }
  if (line.includes("\n")) {
    throw new Error("fortune must be a single line");
  }
  // Three beats, three full stops: promise, reversal, proverb. A
  // fortune with a missing beat is not a fortune, it is a complaint.
  if (line.split(".").filter((part) => part.trim() !== "").length !== 3) {
    throw new Error("fortune must have exactly three beats");
  }
}

// Where the entry goes: $MAKEFUN_OUTPUT_DIR when the harness sets it,
// otherwise a local /output folder. The folder is created if needed.
function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function main(): void {
  const line = Fortune.make().render();
  checkFortune(line);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  // The file is written through an explicit file descriptor — open,
  // write, close — so the write is deliberate and complete: no
  // trailing newline, no extra bytes, and two runs always produce
  // byte-identical output.
  const fd = openSync(join(dir, "entry.txt"), "w");
  try {
    writeSync(fd, line, null, "utf8");
  } finally {
    closeSync(fd);
  }
}

main();
