// Cutest Cat Photo Contest — entry program: one irresistible cat, front and center.
//
// Writes the single AI-generated cat picture shipped in this repository
// (cat.jpg) to /output/entry.png. The copy is byte-for-byte deterministic:
// running this program twice produces byte-identical output.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));

mkdirSync("/output", { recursive: true });
copyFileSync(join(here, "cat.jpg"), "/output/entry.png");
