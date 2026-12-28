import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "I fell asleep for months with Sigur Rós’s “Svefn-g-englar” on repeat in my headphones. Took me years to see the part I sang along to in print. Tjú.";

// Validation: line must be non-empty (not only whitespace)
if (!LINE.trim()) {
  throw new Error("Line must be non-empty and not only whitespace");
}

// Validation: at most 200 Unicode code points
const codePointCount = [...LINE].length;
if (codePointCount > 200) {
  throw new Error(`Line exceeds 200 code points (has ${codePointCount})`);
}

// Validation: no line-break characters (LF, CR, VT, FF, NEL, LS, PS)
const lineBreakPattern = /[\n\r\v\f\u{0085}\u{2028}\u{2029}]/u;
if (lineBreakPattern.test(LINE)) {
  throw new Error("Line contains forbidden line-break characters");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });

const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, LINE, "utf-8");

console.log(`Wrote ${codePointCount} characters to ${outputPath}`);
