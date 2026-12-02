// The joke leans on a second self: the shadow is the punctual double
// who made it to the office on time, leaving the real person stuck in
// a bureaucratic identity check against their own silhouette. The
// program itself is deliberately boring — it just writes the line to
// /output/entry.txt — so the humor carries the whole entry.
//
// Late Line, Big Laugh — one funny excuse for being late to work.
//
// The entry is a single straight-faced line: the narrator's shadow
// clocked in on time, so the narrator has spent the morning proving
// they are the original. It is on-subject (an excuse for being late
// to work), short and punchy, and the twist lands inside the line
// itself — no setup, no explanation, nothing to unpack on a second read.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry I'm late — my shadow clocked in at nine, and I've spent the morning proving I'm the original.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
