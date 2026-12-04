// Bitcoin Price Call: One Number, One Case
// make.fun bounty u-azazex-bitcoin-price-call-one-number-one-case-95e06b78
//
// Writes a single BTC/USD forecast for 21:00 WIB (14:00 UTC) on
// 5 December 2026 to /output/entry.txt. One number, one case.
//
// The call (grounded on the live market at build time, Fri 4 Dec 2026
// ~17:52 WIB): BTC was ~$51,300 after the 3 Dec flush ($59,640 -> $50,855,
// the lowest since Aug 2024, on the US quantum-encryption warning plus
// $716M of spot-ETF outflows). The forecast targets the 23.6% retrace
// of that flush range, reached by weekend short-covering, and stays
// below the 38.2% retrace ($54,211). Wrong if $50,713 breaks.
//
// The retrace levels are derived from the flush range in code below,
// so the path from evidence to the number is checkable, not asserted.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Evidence: the 3 Dec 2026 flush range, from the day's high to its low.
const FLUSH_HIGH = 59640;
const FLUSH_LOW = 50855;

// The 23.6% Fibonacci retrace of the flush: 50855 + 0.236 * (59640 - 50855).
const retrace236 = FLUSH_LOW + 0.236 * (FLUSH_HIGH - FLUSH_LOW);
// -> 52,928. The call rounds it to the nearest $100: $52,900.
const CALL = 52900;
if (Math.abs(retrace236 - 52928) > 1) {
  throw new Error(`retrace math changed: expected ~52928, got ${retrace236}`);
}
if (CALL > FLUSH_LOW + 0.382 * (FLUSH_HIGH - FLUSH_LOW)) {
  throw new Error("call must stay below the 38.2% retrace");
}

const FORECAST =
  `BTC $${CALL.toLocaleString("en-US")} at 21:00 WIB, Sat 5 Dec 2026. ` +
  "From ~$51,300 now, the Dec 3 flush ($59,640 to $50,855, lowest since Aug 2024, " +
  "on the quantum-encryption scare) is oversold; weekend short-covering lifts it " +
  "to the 23.6% retrace of that flush, $52,928. Wrong if $50,713 breaks.";

// The gate requires 1-280 UTF-8 characters, not only whitespace.
// Fail loudly outside it so a bad forecast never ships silently.
function gateCheck(text: string): void {
  const chars = [...text].length; // code points, not UTF-16 units
  if (chars < 1 || chars > 280) {
    throw new Error(`forecast is ${chars} chars; the gate needs 1-280`);
  }
  if (text.trim().length === 0) {
    throw new Error("forecast is only whitespace");
  }
}

gateCheck(FORECAST);

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, FORECAST, "utf8");

// Read it back: what the judge sees must be exactly what we wrote.
const written = readFileSync(outPath, "utf8");
if (written !== FORECAST) {
  throw new Error("entry.txt does not match the forecast");
}
console.log(`wrote ${[...FORECAST].length} chars to ${outPath}`);
