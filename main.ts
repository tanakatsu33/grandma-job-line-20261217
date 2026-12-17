import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const entry = "Grandma, I show the town photos of a café's cakes all day, and get paid to argue politely with strangers who call the soup sad.";

function validateEntry(text: string): void {
  if (/[\r\n\u0085\u2028\u2029]/u.test(text)) {
    throw new Error("Entry must be one line.");
  }

  const sentences = [...new Intl.Segmenter("en", { granularity: "sentence" }).segment(text)];
  if (sentences.length !== 1 || !/[.!?]$/u.test(text)) {
    throw new Error("Entry must be one complete sentence.");
  }

  // Count whitespace-delimited words: café's stays one word; empty text has zero.
  const wordCount = (text.match(/\S+/gu) ?? []).length;
  if (wordCount > 25) {
    throw new Error("Entry must contain at most 25 words.");
  }

  // Count Unicode code points, not UTF-16 code units or UTF-8 bytes.
  const characterCount = [...text].length;
  if (characterCount > 200) {
    throw new Error("Entry must contain at most 200 characters.");
  }
}

validateEntry(entry);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), entry, "utf8");
