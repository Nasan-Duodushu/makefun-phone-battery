// Directions From Your Own Street — a battery at 3% gives evidence.
// One sunset, two ignored chargers, and a navigation request too far.
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const battery = Object.freeze({
  charge: "3%",
  verdict:
    "you filmed a four-minute sunset, ignored two chargers, and asked me for directions home from your own street",
});

const message = `${battery.charge} left: ${battery.verdict}.`;
const words = message.split(/\s+/).length;
if (words > 25) throw new Error(`${words} words, limit is 25`);
if (message.length > 200) throw new Error(`${message.length} chars, limit is 200`);

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
await mkdir(out, { recursive: true });
await writeFile(join(out, "entry.txt"), message + "\n");
console.log(`${words} words, ${message.length} chars`);
