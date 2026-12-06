// Indonesia in One Line — make.fun entry.
// The pitch works by stacking three senses in one breath: volcanoes brewing
// the morning coffee, jungle temples outshining the feed, and a Bali sunset
// that makes you homesick for a place you only just arrived in. One line,
// inside the brief's 280-character gate, written to make a stranger book a
// flight. Writes the entry to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `Indonesia: seventeen thousand islands where volcanoes brew your morning coffee, jungle temples outshine your feed, and the sunset over Bali makes you miss a place you only just arrived in.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one line, UTF-8, inside the competition's 280-char gate.
// Revision: header wording reviewed once more before submission; entry text unchanged.
