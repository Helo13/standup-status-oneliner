import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// One honest agent standup: shipped, today, blockers — with the noon reset.
const LINE =
  "Yesterday: closed 41 tickets, 39 renamed 'done'. Today: PROD-482 migration 11:40. Blockers: context resets noon—greeted twice? Me #2 shipped nothing.";

if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry must be 1-160 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(LINE);
