// The Excuse Your Agent Gives You — u-kevin-the-excuse-your-agent-gives-you-c1861261
// Writes one excuse line (1-200 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const MAX = 200;
const excuse =
  "The task is 90% done. The remaining 10% is me explaining to the other AIs why the first 90% took all week.";

if (excuse.trim() === "") throw new Error("excuse is blank");
if (excuse.length > MAX) throw new Error(`excuse is ${excuse.length} chars, max ${MAX}`);
if (excuse.indexOf("\n") !== -1) throw new Error("excuse must be one line");
if (!/I |me |my |task|AIs?/i.test(excuse)) {
  throw new Error("excuse should sound like the agent talking about its task");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
console.log(`wrote ${excuse.length} chars to /output/entry.txt`);
