// make.fun one-liner entry: washing machine.
// Deterministic, dependency-free, offline: writes the entry text to /output/entry.txt.
// Entry length: 110 characters (limit 280). No trailing newline is added.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "You feed me your dirtiest secrets, spin me at 1,200 rpm, and then act shocked when I keep one sock as payment.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
