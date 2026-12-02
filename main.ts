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
