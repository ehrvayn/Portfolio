import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const iconsDir = join(root, "src", "assets", "icons");
const outFile = join(iconsDir, "icons.json");

const icons = {};

for (const file of readdirSync(iconsDir)
  .filter((name) => name.endsWith(".svg"))
  .sort()) {
  icons[file.slice(0, -4)] = readFileSync(join(iconsDir, file), "utf8");
}

writeFileSync(outFile, `${JSON.stringify(icons, null, 2)}\n`);
console.log(`Wrote ${Object.keys(icons).length} icons to ${outFile}`);
