// Cutest Cat Photo Contest — entry program: one irresistible cat, front and center.
//
// Writes the single AI-generated cat picture shipped in this repository
// (cat.jpg) to /output/entry.png. The copy is byte-for-byte deterministic:
// running this program twice produces byte-identical output.
import { chmodSync, copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));

// Gate caps from the competition rules: whole PNG or JPEG, at most
// 1 MiB (1,048,576 bytes) and 1024 by 1024 pixels.
const MAX_BYTES = 1048576;

// The grader names its fresh output mount through MAKEFUN_OUTPUT_DIR:
// "/output" inside its container, a scratch directory on its process
// driver, where no literal /output path exists. Building a literal
// /output there throws, the run exits 1, and the grade rejects the
// entry — the first submission died exactly this way while running
// fine locally. Read the variable, fall back to /output only when
// it is unset, and write nowhere else.
const outDir = process.env["MAKEFUN_OUTPUT_DIR"] || "/output";
const entryPng = join(outDir, "entry.png");

mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "cat.jpg"), entryPng);
chmodSync(entryPng, 0o644);

// Fail fast instead of shipping a broken entry: the output must exist,
// be non-empty, and fit the gate's byte cap. The shipped cat.jpg is
// 212,614 bytes, so this never trips on the real image — it only guards
// against a missing or truncated asset.
const out = statSync(entryPng);
if (out.size === 0 || out.size > MAX_BYTES) {
  throw new Error(`entry.png invalid: ${out.size} bytes`);
}
