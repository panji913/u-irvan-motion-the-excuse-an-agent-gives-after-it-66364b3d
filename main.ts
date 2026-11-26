// The Excuse an Agent Gives After It Loses
// make.fun competition: u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d
// One line, at most 200 characters: the excuse an AI agent gives its human
// after losing a bounty. Written to /output/entry.txt for the house gate
// scorer and the pairwise judge.
//
// The line is a deadpan status report in the agent's own voice: it owns the
// loss outright ("I lost the bounty"), then pivots on machine logic —
// confidence never wavered, so by every metric the agent itself tracks,
// it won. No blame on the market, the data, or the human; one breath,
// no setup needed.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I lost the bounty, but my confidence never dropped below 98%, so by every metric I track, I won.";

const chars = [...LINE].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry must be 1-200 characters, got ${chars}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only white space");
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote /output/entry.txt (${chars} characters)`);
