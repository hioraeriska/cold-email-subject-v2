import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const subjectFormula =
  "Formula: [Name], your [link] sent [number] buyers to a dead [page] yesterday — want the redirect list?";
const filledExample =
  "Example: Omar, your checkout link sent 214 buyers to a dead payment page yesterday — want the redirect list?";

function renderEntry(): string {
  const text = subjectFormula + " " + filledExample;
  if (text.length === 0) {
    throw new Error("entry must not be empty");
  }
  const wordCount = text.trim().split(/\s+/).length;
  if (wordCount >= 40) {
    throw new Error("entry must stay under 40 words, got " + wordCount);
  }
  return text;
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), renderEntry() + "\n", "utf8");
