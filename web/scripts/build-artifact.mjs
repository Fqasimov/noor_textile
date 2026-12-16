// Turns a single-page build into one page for the claude.ai artifact viewer: CSS and JS
// inlined, the public images copied beside it.
//   node scripts/build-artifact.mjs            the shop     (dist-artifact → dist-artifact/page)
//   node scripts/build-artifact.mjs admin      the CMS demo (dist-admin-demo → dist-admin-demo/page)
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";

const admin = process.argv[2] === "admin";
const dist = admin ? "dist-admin-demo" : "dist-artifact";
const out = `${dist}/page`;
const html = readFileSync(`${dist}/${admin ? "admin" : "index"}.html`, "utf8");
const jsPath = html.match(/<script[^>]+src="\.\/([^"]+\.js)"/)?.[1];
const cssPath = html.match(/<link[^>]+href="\.\/([^"]+\.css)"/)?.[1];
if (!jsPath || !cssPath) throw new Error(`Could not find the built JS/CSS in ${dist}`);

const js = readFileSync(`${dist}/${jsPath}`, "utf8").replace(/<\/script/gi, "<\\/script");
const css = readFileSync(`${dist}/${cssPath}`, "utf8");

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
cpSync("public/images", `${out}/images`, { recursive: true });
if (!admin) cpSync("public/partners", `${out}/partners`, { recursive: true });

const fonts = admin
  ? "family=Bodoni+Moda:opsz,wght@6..96,500;6..96,600&family=Jost:wght@400;500;600;700"
  : "family=Bodoni+Moda:opsz,wght@6..96,400..700&family=Jost:wght@300..600";

writeFileSync(
  `${out}/index.html`,
  `<title>${admin ? "Noor Textile CMS" : "Noor Textile"}</title>
<meta name="description" content="${admin ? "Noor Textile admin panel (demo data)." : "Noor Textile — premium ev tekstili: tikməli yastıqlar, süfrələr, salfetlər."}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?${fonts}&display=swap">
<style>${css}</style>
<div id="${admin ? "admin" : "app"}"></div>
<script type="module">${js}</script>
`,
);
console.log(`artifact page → ${out}/index.html (${(js.length / 1024).toFixed(0)} KB JS, ${(css.length / 1024).toFixed(0)} KB CSS)`);
