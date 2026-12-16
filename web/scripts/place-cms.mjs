/**
 * The admin panel lives at /cms, not /admin.html. Vite builds it as admin.html (the
 * entry file); this moves it to dist/cms/index.html so /cms resolves like any
 * directory and admin.html no longer exists to be found by a crawler or a guess.
 * Its JS and CSS stay in dist/assets, referenced root-absolute. Runs after `npm run build`.
 */
import { existsSync, mkdirSync, renameSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const webRoot = dirname(dirname(fileURLToPath(import.meta.url)));
const from = join(webRoot, "dist", "admin.html");
const toDir = join(webRoot, "dist", "cms");
if (!existsSync(from)) throw new Error(`place-cms: ${from} does not exist; did the build produce admin.html?`);
mkdirSync(toDir, { recursive: true });
renameSync(from, join(toDir, "index.html"));
console.log("  cms      dist/admin.html -> dist/cms/index.html");
