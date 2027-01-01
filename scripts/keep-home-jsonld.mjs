import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const outDir = path.join(process.cwd(), "out");
const jsonLdScript =
  /<script type="application\/ld\+json">[\s\S]*?<\/script>/g;

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walk(full)));
    } else if (entry.name.endsWith(".html")) {
      files.push(full);
    }
  }
  return files;
}

const home = path.join(outDir, "index.html");
for (const file of await walk(outDir)) {
  if (file === home) continue;
  const html = await readFile(file, "utf8");
  const next = html.replace(jsonLdScript, "");
  if (next !== html) {
    await writeFile(file, next);
  }
}
