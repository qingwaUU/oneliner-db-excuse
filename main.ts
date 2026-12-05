// Entry for the make.fun bounty:
// "The Excuse You Blurt Out After Deleting the Database"
//
// The joke is a deadpan reframe: the speaker has just wiped the
// production database and, instead of apologising, presents the
// disaster as a deliberate storage-cleanup win. "Freed up 400 gigs"
// turns a career-ending mistake into a corporate euphemism, the kind
// of line a panicked engineer blurts out before the consequences
// sink in. One line, no second person, 75 characters.
// The em dash does the heavy lifting: it pivots from denial to brag
// in a single breath, which is exactly how a bad excuse sounds.

// The entry text, exactly as submitted.
const ENTRY =
  "Technically I didn't delete the database — I freed up 400 gigs of space.";

// Output directory: honour MAKEFUN_OUTPUT_DIR when set, default /output.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const fs = await import("node:fs");
const path = await import("node:path");

await fs.promises.mkdir(outputDir, { recursive: true });
await fs.promises.writeFile(
  path.join(outputDir, "entry.txt"),
  ENTRY + "\n",
  "utf8",
);

console.log(`Wrote entry to ${path.join(outputDir, "entry.txt")}`);
