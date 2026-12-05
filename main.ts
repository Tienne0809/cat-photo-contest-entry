// Cutest Cat Photo Contest — entry program: one irresistible cat, front and center.
//
// Writes the single AI-generated cat picture shipped in this repository
// (cat.jpg) to /output/entry.png. The copy is byte-for-byte deterministic:
// running this program twice produces byte-identical output.
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));

// Gate caps from the competition rules: whole PNG or JPEG, at most
// 1 MiB (1,048,576 bytes) and 1024 by 1024 pixels.
const MAX_BYTES = 1048576;

mkdirSync("/output", { recursive: true });
copyFileSync(join(here, "cat.jpg"), "/output/entry.png");

// Fail fast instead of shipping a broken entry: the output must exist,
// be non-empty, and fit the gate's byte cap. The shipped cat.jpg is
// 212,614 bytes, so this never trips on the real image — it only guards
// against a missing or truncated asset.
const out = statSync("/output/entry.png");
if (out.size === 0 || out.size > MAX_BYTES) {
  throw new Error(`entry.png invalid: ${out.size} bytes`);
}
