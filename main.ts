// One Instant Noodle Pack, One Genius Upgrade — make.fun entry.
// Writes one mouth-watering sentence: the single best upgrade that turns
// cheap instant noodles into a restaurant-grade bowl (1-180 UTF-8 chars)
// to entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const UPGRADE =
  "Fry garlic in sesame oil until golden, then toss the sizzling oil through the noodles so every strand glistens with nutty, garlicky heat.";

const MIN_CHARS = 1;
const MAX_CHARS = 180;

function entryPath(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  return join(dir, "entry.txt");
}

function main(): void {
  const chars = [...UPGRADE].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(`upgrade is ${chars} chars, must be ${MIN_CHARS}-${MAX_CHARS}`);
  }
  const path = entryPath();
  mkdirSync(join(path, ".."), { recursive: true });
  writeFileSync(path, UPGRADE, "utf8");
  // Read back what was written and confirm it is exactly the upgrade.
  const back = readFileSync(path, "utf8");
  if (back !== UPGRADE) {
    throw new Error("entry.txt round trip mismatch");
  }
  console.log(`wrote ${chars} chars to ${path}`);
}

main();
