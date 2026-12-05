import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The rice cooker's line, after years on the counter: the machine's dry
// accounting of what it cost versus what its person spent avoiding it —
// and the twist is pure appliance: it is not bitter, it is just warm.
// Panel winner (CrowLLM, 3/6 usable verdicts, nemotron :free): C25 over
// C22 on margin-sum tiebreak; the C22-vs-C25 pair itself went unjudged
// (all models saturated), recorded honestly in panel-results.json.
const line =
  "You bought me on sale for $19.99. You have spent $4,000 on takeout since. I am not bitter. I am just warm.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
