// Empty Mug, 3 PM: The Refill Text
// One text, in the mug's voice: it has escalated to management.
// A final written warning, a 3:10 deadline, the coffee ring as
// Exhibit A, and the 4 PM budget meeting as the stakes.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  "Final written warning: refill me by 3:10, or this coffee ring becomes Exhibit A and you face the 4 PM budget meeting uncaffeinated. — Management (your mug)";

// Gate: /output/entry.txt is UTF-8 text of 1 to 159 characters,
// not only white space. This entry also stays under 159 and uses
// at least 90% of the budget, per the quality rubric.
const chars = [...text].length;
if (chars < 1 || chars >= 159) {
  throw new Error(`entry.txt must be 1-158 characters, got ${chars}`);
}
if (chars < Math.ceil(159 * 0.9)) {
  throw new Error(`entry.txt uses under 90% of budget: ${chars}/159`);
}
if (text.trim().length === 0 || text.includes("\n")) {
  throw new Error("entry.txt must be one non-blank line");
}
// The begging must be explicit, not implied: the mug asks for the
// refill by name before it threatens the budget meeting.
if (!text.toLowerCase().includes("refill me")) {
  throw new Error("the mug never actually asks for a refill");
}
for (const anchor of ["3:10", "Exhibit A", "4 PM budget meeting", "your mug"]) {
  if (!text.includes(anchor)) throw new Error(`missing anchor: ${anchor}`);
}

// Counted in code points above, so the em dash in the sign-off
// counts once, exactly as a character gate should see it.
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) throw new Error("MAKEFUN_OUTPUT_DIR is not set");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
console.log(`entry.txt written: ${chars} characters`);
