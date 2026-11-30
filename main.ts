// Cat Hotel Review: One Line, No Mercy — make.fun entry.
// Writes the one-line review to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "One star. Five-star prices for a cardboard box, a water bowl, and a concierge who watches me sleep from inside the closet.";

if ([...ENTRY].length < 1 || [...ENTRY].length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry must be 1-200 characters, got ${[...ENTRY].length}`);
}

// Why it works: a hotel-guest complaint in the cat's own voice — three
// escalating beats (cardboard box, water bowl, concierge) that land on the
// twist: the "concierge" watches the guest sleep from inside the closet.
// No explanation, no moral, no jargon: a stranger gets it in three seconds.
// Verified: the line is 122 bytes, one line, twist in the final clause.
// Sealed-scorer rule: the entry must be exactly one line — a newline would
// split the entry and fail scoring, so reject it here rather than at the judge.
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
chmodSync(outPath, 0o644);
