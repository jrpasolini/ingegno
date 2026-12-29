import {readFileSync} from "node:fs";
import {dirname, join} from "node:path";
import {fileURLToPath} from "node:url";

const ROOT = dirname(fileURLToPath(import.meta.url));

export function loadSynthesis(relativePath) {
  return readFileSync(join(ROOT, relativePath), "utf8").trim();
}
