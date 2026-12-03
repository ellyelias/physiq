// Builds the public copy of PhysiQ that GitHub Pages serves.
//
//   node tools/build_site.mjs <source dir> <output dir>
//
// Run by .github/workflows/pages.yml on every push to main; you never need to run it by hand.
// The repository keeps the readable source. The copy students download is minified and its
// local names are mangled (terser), so the app is much harder to read, reuse or modify.
// Files that only belong to the teacher (Apps Script, build tools, README, answer folders)
// are left out of the public site altogether.
//
// Needs terser:  npm install --no-save terser@5.36.0

import fs from 'node:fs';
import path from 'node:path';
import { minify } from 'terser';

const [src, out] = process.argv.slice(2).map(p => path.resolve(p || ''));
if (!src || !out || src === out) {
  console.error('usage: node tools/build_site.mjs <source dir> <output dir>');
  process.exit(2);
}

const NOTICE = '/* PhysiQ by Cikgu Suhaili. © 2026 Cikgu Suhaili. Hak cipta terpelihara / All rights reserved. Do not copy, modify or redistribute without written permission. */';

// paths (relative to src, with forward slashes) that are never published
const SKIP = [
  '.git', '.github', '.gitignore', 'node_modules', 'tools', 'Code.gs', 'README.md',
  'downloads/qa', 'downloads/teacher', 'package.json', 'package-lock.json', '_site'
];
const skipped = rel => SKIP.some(s => rel === s || rel.startsWith(s + '/'));

const TERSER = {
  ecma: 2020,
  compress: { passes: 2 },
  mangle: true,              // local names only; globals shared between files are left alone
  toplevel: false,
  format: { comments: false, preamble: NOTICE }
};

let nJs = 0, nHtml = 0, nCopy = 0, before = 0, after = 0;

async function minifyJs(code, where) {
  const r = await minify(code, TERSER);
  if (r.code == null) throw new Error('terser produced no output for ' + where);
  return r.code;
}

// minify every classic inline <script> block in an HTML page; scripts with src= or a
// non-JavaScript type (JSON, templates, modules) are left exactly as they are
async function minifyHtml(html, where) {
  const re = /<script(\s[^>]*)?>([\s\S]*?)<\/script>/gi;
  let res = '', last = 0, m, i = 0;
  while ((m = re.exec(html))) {
    const attrs = m[1] || '', body = m[2];
    res += html.slice(last, m.index);
    last = re.lastIndex;
    const type = (attrs.match(/\btype\s*=\s*["']?([^"'\s>]+)/i) || [])[1];
    const isJs = !type || /^(text|application)\/(javascript|ecmascript)$/i.test(type);
    if (/\bsrc\s*=/i.test(attrs) || !isJs || !body.trim()) { res += m[0]; continue; }
    i++;
    const code = await minifyJs(body, `${where} (inline script ${i})`);
    res += `<script${attrs}>${code}</script>`;
  }
  return res + html.slice(last);
}

async function walk(dir) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const abs = path.join(dir, ent.name);
    const rel = path.relative(src, abs).split(path.sep).join('/');
    if (skipped(rel) || abs === out) continue;
    const dest = path.join(out, rel);
    if (ent.isDirectory()) { fs.mkdirSync(dest, { recursive: true }); await walk(abs); continue; }
    if (!ent.isFile()) continue;
    const ext = path.extname(ent.name).toLowerCase();
    if (ext === '.js') {
      const code = fs.readFileSync(abs, 'utf8');
      const min = await minifyJs(code, rel);
      fs.writeFileSync(dest, min);
      before += code.length; after += min.length; nJs++;
    } else if (ext === '.html') {
      const html = fs.readFileSync(abs, 'utf8');
      const min = await minifyHtml(html, rel);
      fs.writeFileSync(dest, min);
      before += html.length; after += min.length; nHtml++;
    } else {
      fs.copyFileSync(abs, dest); nCopy++;
    }
  }
}

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
try {
  await walk(src);
} catch (e) {
  console.error('BUILD FAILED, nothing was published:', e.message || e);
  process.exit(1);
}
fs.writeFileSync(path.join(out, '.nojekyll'), '');
console.log(`Built ${out}: ${nJs} scripts and ${nHtml} pages minified (${(before / 1e6).toFixed(1)} MB -> ${(after / 1e6).toFixed(1)} MB), ${nCopy} other files copied.`);
