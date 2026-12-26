// Copies the version of the root package.json into backend/ and frontend/ (package.json and
// package-lock.json). Run by the "version" script of the root package.json, i.e. by `npm version`.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const { version } = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
if (!version) {
  console.error("No version in the root package.json");
  process.exit(1);
}

const update = (file, change) => {
  if (!existsSync(file)) return;
  const json = JSON.parse(readFileSync(file, "utf8"));
  change(json);
  writeFileSync(file, JSON.stringify(json, null, 2) + "\n");
};

for (const pkg of ["backend", "frontend"]) {
  update(join(root, pkg, "package.json"), (json) => {
    json.version = version;
  });
  update(join(root, pkg, "package-lock.json"), (json) => {
    json.version = version;
    if (json.packages?.[""]) json.packages[""].version = version;
  });
}
console.log(`backend and frontend set to version ${version}`);
