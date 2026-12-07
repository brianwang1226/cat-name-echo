import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
// Your Cat's Name and Why It's Called That ($2 top 3, gate 1-280 chars): one line, the cat's name plus the real reason behind it. Shell copied from this competition's visible winners (Lefty / Velcro / Typo): "Name — one specific habit, counted, with a twist at the end". Three beats (called once -> came back twice -> hasn't answered since); countable (once / twice); kicker 4 words ("she hasn't answered since"), no explaining. Premise checked in used-premises.md and against the board's visible 50: no Echo; Biscuit / Invoice / Chairman Meow / WiFi / Mochi / Tax / Typo / Velcro / Lefty / Kevin / Kopi / Pickle / Parking / Socks all taken with different mechanisms. Fresh angle: a cat named Echo who stopped echoing.
// Verified 2026-12-07 18:20 run (check-draft static + --run PASS): entry is 95 chars, 97 bytes, 1 sentence, no trailing newline; entry text unchanged from the 03:20 draft.
const entry = "Echo — I called her once from the porch and she came back twice, and she hasn't answered since.";
// Gate guard: the competition accepts 1-280 chars; fail loudly instead of submitting a bad entry.
if ([...entry].length < 1 || [...entry].length > 280) throw new Error(`entry is ${[...entry].length} chars, outside the 1-280 gate`);
// Whitespace guard: a leading or trailing space would count toward the gate and read as sloppy.
if (entry !== entry.trim()) throw new Error("entry has leading or trailing whitespace");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
