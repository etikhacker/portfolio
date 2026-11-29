const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const pages = ['index.html', 'projects.html', 'about.html', 'contact.html'];
const js = fs.readFileSync(path.join(root, 'script.js'), 'utf8');

/**
 * Extract a top-level `translations` member block by brace matching.
 * Regex-based extraction truncates on the first nested `},`
 * (a pageTitle sub-object), which silently reports keys that do exist
 * as missing.
 */
function extractBlock(source, name) {
  const start = source.search(new RegExp('(^|\\n)\\s*' + name + ':\\s*\\{', 'm'));
  if (start < 0) return null;
  const open = source.indexOf('{', start);
  let depth = 0;
  let inString = false;
  let quote = '';
  for (let i = open; i < source.length; i++) {
    const ch = source[i];
    if (inString) {
      if (ch === '\\') { i++; continue; }
      if (ch === quote) inString = false;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === '`') { inString = true; quote = ch; continue; }
    if (ch === '{') depth++;
    else if (ch === '}') {
      depth--;
      if (depth === 0) return source.slice(open, i + 1);
    }
  }
  return null;
}

const azBlock = extractBlock(js, 'az');
const enBlock = extractBlock(js, 'en');

if (!azBlock || !enBlock) {
  console.error('FATAL: AZ/EN block not found in script.js');
  process.exit(1);
}

const azKeys = new Set((azBlock.match(/"([^"]+)":/g) || []).map((k) => k.slice(1, -2)));
const enKeys = new Set((enBlock.match(/"([^"]+)":/g) || []).map((k) => k.slice(1, -2)));

let ok = true;

for (const page of pages) {
  const html = fs.readFileSync(path.join(root, page), 'utf8');
  const used = new Set();

  for (const attr of ['data-i18n', 'data-i18n-html', 'data-i18n-aria']) {
    const re = new RegExp(attr + '="([^"]+)"', 'g');
    let m;
    while ((m = re.exec(html)) !== null) used.add(m[1]);
  }

  const missingAz = [...used].filter((k) => !azKeys.has(k));
  const missingEn = [...used].filter((k) => !enKeys.has(k));

  if (missingAz.length || missingEn.length) {
    ok = false;
    console.log(page);
    missingAz.forEach((k) => console.log('  missing AZ key:', k));
    missingEn.forEach((k) => console.log('  missing EN key:', k));
  } else {
    console.log(page + ' OK (' + used.size + ' i18n keys)');
  }
}

/* Every page must expose the same navigation chain, and each page
   must mark exactly one nav entry as the current one. */
const navOrder = ['index.html', 'projects.html', 'about.html', 'contact.html'];

for (const page of pages) {
  const html = fs.readFileSync(path.join(root, page), 'utf8');
  const nav = html.match(/<div class="navlinks">([\s\S]*?)<\/div>/);

  if (!nav) {
    ok = false;
    console.log(page + ': no .navlinks block found');
    continue;
  }

  const hrefs = [...nav[1].matchAll(/href="([^"]+\.html)"/g)].map((m) => m[1]);
  const current = [...nav[1].matchAll(/aria-current="page"/g)].length;

  const missing = navOrder.filter((h) => !hrefs.includes(h));
  if (missing.length) {
    ok = false;
    console.log(page + ': nav is missing ' + missing.join(', '));
  }
  if (current !== 1) {
    ok = false;
    console.log(page + ': expected exactly 1 aria-current="page", found ' + current);
  }
}

console.log(ok ? 'ALL OK' : 'FAILED');
process.exit(ok ? 0 : 1);
