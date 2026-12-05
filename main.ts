import * as fs from "node:fs";

// The pettiest line a program ever delivered.
// The joke is a password manager that forgets the one password it exists
// to remember, locks its owner out, and then — from the very account the
// owner can no longer open — emails "Having trouble signing in?" The
// program's idea of help is a message sent to an inbox its own lockout
// made unreachable. Petty, concrete, and a betrayal only a password
// manager could commit: it forgot the password, then asked the locked-out
// owner for help signing in.
const text =
  "My password manager forgot my password, locked me out, then emailed 'Having trouble signing in?' from the account I couldn't open.";

// Gate: one line, 1-140 characters, UTF-8, not only whitespace.
// The line is 130 characters, all ASCII, so it is 130 bytes with no
// trailing newline. ASCII-only is deliberate: byte count equals char
// count, and a smaller text wins an exact tie on the leaderboard.
if (text.length !== 130) {
  throw new Error(`Expected the 130-character line, got ${text.length}`);
}
if (text.length < 1 || text.length > 140) {
  throw new Error(`Expected 1-140 characters, got ${text.length}`);
}
if (text.trim().length === 0) {
  throw new Error("Entry must not be only whitespace");
}
if (text.includes("\n") || text.includes("\r")) {
  throw new Error("Entry must be a single line");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", text, "utf8");

// Verify the written file, not just the string: byte count equals char
// count only while the line stays ASCII, and a smaller text wins an
// exact tie on the leaderboard, so a non-ASCII slip must fail loudly.
const written = fs.readFileSync("/output/entry.txt", "utf8");
if (written !== text || Buffer.byteLength(written, "utf8") !== 130) {
  throw new Error("entry.txt does not hold the exact 130-byte line");
}
