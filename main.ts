// The Last Transaction
// One line for "The Headline From Crypto's Last Day": the final bitcoin
// is spent on something small and ordinary, and the joke lands on the
// twist noun at the very end — the barista handing back change, in real
// money, for the last bitcoin in the world.
import { mkdirSync, writeFileSync } from "node:fs";

const HEADLINE =
  "World's Last Bitcoin Buys Coffee; Barista Gives Change";

// The gate allows 1-200 UTF-8 characters, one line, not only whitespace.
function validateLine(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`headline must be 1-200 characters, got ${chars}`);
  }
  if (line.trim().length === 0) {
    throw new Error("headline must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("headline must be a single line");
  }
}

function writeEntry(outPath: string): void {
  validateLine(HEADLINE);
  const dir = outPath.slice(0, outPath.lastIndexOf("/"));
  if (dir) mkdirSync(dir, { recursive: true });
  writeFileSync(outPath, HEADLINE + "\n", "utf8");
}

// The drafts this line beat in the local pairwise, with the reason each
// lost. Kept in the program so the choice is auditable, not just asserted.
const DRAFTS: Array<{ text: string; verdict: string }> = [
  {
    text: "World's Last Bitcoin Buys Coffee; Barista Gives Change",
    verdict: "CHOSEN: one concrete scene, twist lands on the last words",
  },
  {
    text: "Last Bitcoin Mined, Spent on Rent",
    verdict: "lost: sharp but thin — no scene, no second character",
  },
  {
    text: "Satoshi's Wallet Moves at Last — to Pay the Power Bill",
    verdict: "lost: leans on the Satoshi name, the first idea everyone writes",
  },
  {
    text: "Bitcoin Falls to Zero; Pizza Buyer Finally Feels Vindicated",
    verdict: "lost: needs the reader to know the pizza story first",
  },
  {
    text: "Bitcoin Dead at 17; HODLers Mourn the Dip Forever",
    verdict: "lost: obituary trope, the first idea everyone writes",
  },
];

// Prints every draft with its byte count and verdict, then the chosen
// line's own checks. Run: node main.ts --audit
function auditVariants(): void {
  for (const d of DRAFTS) {
    const bytes = Buffer.byteLength(d.text, "utf8");
    const chars = [...d.text].length;
    console.log(`[${chars} chars / ${bytes} bytes] ${d.text}`);
    console.log(`  -> ${d.verdict}`);
  }
  validateLine(HEADLINE);
  console.log(
    `chosen line OK: ${[...HEADLINE].length} chars, ` +
      `${Buffer.byteLength(HEADLINE, "utf8")} bytes, single line`,
  );
}

const outPath = process.argv[2] ?? "/output/entry.txt";
if (process.argv.includes("--audit")) {
  auditVariants();
} else {
  writeEntry(outPath);
}
