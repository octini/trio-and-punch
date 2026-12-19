// Trio + Punch built-site check — portable, zero-dependency (Node builtins only).
//
// Scans a built site directory (default `<root>/build`, recursively
// `.html` files) for defects that only exist after build: missing
// lang/title/meta description, wrong h1 count, missing skip link or
// `#main-content` target, duplicate ids, images without alt text,
// form controls without an accessible name, and internal
// href/src/srcset URLs that do not resolve under the built output.
// Pure and portable: copy this file into any project and run
// `node scripts/check-site.mjs`.
//
// Usage:
//   node scripts/check-site.mjs [--root <dir>] [--dist <dir>] [--base <prefix>] [--json]
// Exit codes: 0 clean, 1 findings or missing dist, 2 bad arguments.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

// ---------- small helpers ----------

function toPosix(p) {
  return p.replace(/\\/g, '/');
}

function normalizePath(p) {
  const parts = [];
  for (const seg of p.split('/')) {
    if (seg === '' || seg === '.') continue;
    if (seg === '..') parts.pop();
    else parts.push(seg);
  }
  return parts.join('/');
}

function posixDirname(p) {
  const i = p.lastIndexOf('/');
  return i === -1 ? '' : p.slice(0, i);
}

function decodeEntities(value) {
  return String(value)
    .replace(/&#x([0-9a-fA-F]+);/g, (raw, hex) => {
      const n = Number.parseInt(hex, 16);
      if (!Number.isFinite(n) || n < 0 || n > 0x10ffff) return raw;
      try {
        return String.fromCodePoint(n);
      } catch {
        return raw;
      }
    })
    .replace(/&#(\d+);/g, (raw, dec) => {
      const n = Number.parseInt(dec, 10);
      if (!Number.isFinite(n) || n < 0 || n > 0x10ffff) return raw;
      try {
        return String.fromCodePoint(n);
      } catch {
        return raw;
      }
    })
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#39;/g, "'");
}

// Blank out the contents of <script>/<style> elements and HTML
// comments (offsets and the script/style tags themselves preserved)
// so text inside them never counts as markup.
function maskScriptStyle(html) {
  return html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script\s*>/gi, (m) => {
      const openEnd = m.indexOf('>');
      const closeStart = m.toLowerCase().lastIndexOf('</script');
      return m.slice(0, openEnd + 1) + ' '.repeat(Math.max(0, closeStart - openEnd - 1)) + m.slice(closeStart);
    })
    .replace(/<style\b[^>]*>[\s\S]*?<\/style\s*>/gi, (m) => {
      const openEnd = m.indexOf('>');
      const closeStart = m.toLowerCase().lastIndexOf('</style');
      return m.slice(0, openEnd + 1) + ' '.repeat(Math.max(0, closeStart - openEnd - 1)) + m.slice(closeStart);
    })
    .replace(/<!--[\s\S]*?-->/g, (m) => ' '.repeat(m.length));
}

function parseAttrs(attrText) {
  const attrs = new Map();
  const re = /([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
  let m;
  while ((m = re.exec(attrText)) !== null) {
    const name = m[1].toLowerCase();
    const raw = m[2] ?? m[3] ?? m[4] ?? '';
    if (!attrs.has(name)) attrs.set(name, decodeEntities(raw));
  }
  return attrs;
}

// All opening tags in document order: { name, attrs, index }.
function collectTags(html) {
  const tags = [];
  const re = /<([a-zA-Z][\w:-]*)\b([^>]*)>/g;
  let m;
  while ((m = re.exec(html)) !== null) {
    tags.push({ name: m[1].toLowerCase(), attrs: parseAttrs(m[2]), index: m.index });
  }
  return tags;
}

function hasNonEmpty(attrs, name) {
  const v = attrs.get(name);
  return v !== undefined && v.trim() !== '';
}

function collectHtmlFiles(distAbs) {
  const out = [];
  const walk = (dir) => {
    let entries;
    try {
      entries = readdirSync(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const entry of entries.sort((a, b) => a.name.localeCompare(b.name))) {
      if (entry.isDirectory()) walk(join(dir, entry.name));
      else if (entry.isFile() && entry.name.toLowerCase().endsWith('.html')) out.push(join(dir, entry.name));
    }
  };
  walk(distAbs);
  return out;
}

// Resolve an internal URL against the built output. Returns true when
// the target exists (file, directory index, or extensionless `.html`).
function urlResolves(distAbs, pageRel, base, url) {
  let pathPart = url.split(/[?#]/)[0];
  if (pathPart === '') return true;
  try {
    pathPart = decodeURIComponent(pathPart);
  } catch {
    // keep the raw path
  }
  let rel;
  if (pathPart.startsWith('/')) {
    let p = pathPart;
    const effectiveBase = base && base !== '/' ? base : '';
    if (effectiveBase) {
      if (p === effectiveBase || p.startsWith(`${effectiveBase}/`)) p = p.slice(effectiveBase.length) || '/';
      else return false;
    }
    rel = normalizePath(p.slice(1));
  } else {
    const dir = posixDirname(pageRel);
    const joined = dir ? `${dir}/${pathPart}` : pathPart;
    // Detect escaping the dist root before normalizing away `..`.
    const stack = [];
    let escapes = false;
    for (const seg of joined.split('/')) {
      if (seg === '' || seg === '.') continue;
      if (seg === '..') {
        if (stack.length === 0) escapes = true;
        else stack.pop();
      } else stack.push(seg);
    }
    if (escapes) return false;
    rel = stack.join('/');
  }
  const target = rel === '' ? distAbs : join(distAbs, rel);
  try {
    const st = statSync(target);
    if (st.isFile()) return true;
    if (st.isDirectory()) return existsSync(join(target, 'index.html'));
  } catch {
    // fall through to extensionless checks
  }
  if (rel !== '' && existsSync(join(distAbs, `${rel}.html`))) return true;
  return false;
}

function isSkippableUrl(url) {
  if (url === '' || url.startsWith('#')) return true;
  if (url.startsWith('//')) return true;
  if (url.includes('{') || url.includes('}')) return true;
  if (/^[a-z][a-z0-9+.-]*:/i.test(url)) return true; // http:, https:, mailto:, tel:, data:, javascript:, …
  return false;
}

// ---------- per-page checks ----------

function checkPage(htmlRaw, pageRel, distAbs, base) {
  const findings = [];
  const add = (code, message) => findings.push({ file: pageRel, code, message });
  const html = maskScriptStyle(htmlRaw);
  const tags = collectTags(html);

  // missing-lang
  const htmlTag = tags.find((t) => t.name === 'html');
  if (!htmlTag || !hasNonEmpty(htmlTag.attrs, 'lang')) {
    add('missing-lang', 'missing or empty lang attribute on <html>');
  }

  // missing-title
  const titleMatch = /<title\b[^>]*>([\s\S]*?)<\/title\s*>/i.exec(html);
  const titleText = titleMatch ? decodeEntities(titleMatch[1].replace(/<[^>]*>/g, '')).trim() : '';
  if (titleText === '') add('missing-title', 'missing or empty <title>');

  // missing-description
  const hasDescription = tags.some(
    (t) => t.name === 'meta' && (t.attrs.get('name') || '').toLowerCase() === 'description' && hasNonEmpty(t.attrs, 'content'),
  );
  if (!hasDescription) add('missing-description', 'missing or empty <meta name="description">');

  // h1-count (the design-system lab page is a specimen catalogue whose
  // AuthForm demo renders a second demo <h1>; exempt from exact-one
  // only, mirroring audit.mjs's lab-page exclusion, but still requires
  // at least one <h1>)
  const h1Count = tags.filter((t) => t.name === 'h1').length;
  if (pageRel === 'design/index.html') {
    if (h1Count < 1) add('h1-count', `expected at least one <h1>, found ${h1Count}`);
  } else if (h1Count !== 1) {
    add('h1-count', `expected exactly one <h1>, found ${h1Count}`);
  }

  // missing-main
  const hasMain = tags.some(
    (t) => t.name === 'main' && t.attrs.get('id') === 'main-content' && (t.attrs.get('tabindex') || '').trim() === '-1',
  );
  if (!hasMain) add('missing-main', 'no <main id="main-content" tabindex="-1">');

  // missing-skip-link
  const hasSkipLink = tags.some((t) => t.name === 'a' && (t.attrs.get('href') || '').trim() === '#main-content');
  if (!hasSkipLink) add('missing-skip-link', 'no skip link <a href="#main-content">');

  // duplicate-id
  const idCounts = new Map();
  for (const t of tags) {
    const id = t.attrs.get('id');
    if (id === undefined || id.trim() === '') continue;
    idCounts.set(id, (idCounts.get(id) || 0) + 1);
  }
  for (const [id, count] of idCounts) {
    if (count > 1) add('duplicate-id', `duplicate id "${id}" (${count} occurrences)`);
  }

  // img-alt
  for (const t of tags) {
    if (t.name !== 'img') continue;
    if (!t.attrs.has('alt')) {
      const src = t.attrs.get('src');
      add('img-alt', src ? `<img src="${src}"> is missing an alt attribute` : '<img> is missing an alt attribute');
    }
  }

  // unlabeled-control
  const labelFors = new Set();
  const labelSpans = [];
  const labelRe = /<label\b[^>]*>([\s\S]*?)<\/label\s*>/gi;
  let lm;
  while ((lm = labelRe.exec(html)) !== null) {
    const openTag = /<label\b([^>]*)>/i.exec(lm[0]);
    const forValue = openTag ? parseAttrs(openTag[1]).get('for') : undefined;
    if (forValue && forValue.trim() !== '') labelFors.add(forValue);
    labelSpans.push([lm.index, lm.index + lm[0].length]);
  }
  const insideLabel = (index) => labelSpans.some(([start, end]) => index >= start && index < end);
  const excludedInputTypes = new Set(['hidden', 'submit', 'button', 'reset', 'image']);
  for (const t of tags) {
    if (t.name !== 'input' && t.name !== 'select' && t.name !== 'textarea') continue;
    if (t.name === 'input' && excludedInputTypes.has((t.attrs.get('type') || 'text').trim().toLowerCase())) continue;
    const hasAriaName = hasNonEmpty(t.attrs, 'aria-label') || hasNonEmpty(t.attrs, 'aria-labelledby') || hasNonEmpty(t.attrs, 'title');
    const id = t.attrs.get('id');
    const hasLabelFor = id !== undefined && id.trim() !== '' && labelFors.has(id);
    if (!hasAriaName && !hasLabelFor && !insideLabel(t.index)) {
      const descriptor = id ? `<${t.name} id="${id}">` : `<${t.name}>`;
      add('unlabeled-control', `${descriptor} has no accessible name (no aria-label/aria-labelledby/title, no <label for>, not wrapped in a <label>)`);
    }
  }

  // broken-link
  const seenUrls = new Set();
  const candidates = [];
  for (const t of tags) {
    for (const attr of ['href', 'src']) {
      const v = t.attrs.get(attr);
      if (v !== undefined) candidates.push(v);
    }
    const srcset = t.attrs.get('srcset');
    if (srcset !== undefined && !srcset.trim().startsWith('data:')) {
      for (const part of srcset.split(/,\s+(?=\S)/)) {
        const token = part.trim().split(/\s+/)[0];
        if (token && !token.startsWith('data:')) candidates.push(token);
      }
    }
  }
  for (const rawUrl of candidates) {
    const url = decodeEntities(rawUrl).trim();
    if (isSkippableUrl(url) || seenUrls.has(url)) continue;
    seenUrls.add(url);
    if (!urlResolves(distAbs, pageRel, base, url)) {
      add('broken-link', `internal URL "${url}" does not resolve to a file under the built site`);
    }
  }

  return findings;
}

// ---------- public API ----------

export function checkSite({ root = process.cwd(), dist, base = '' } = {}) {
  const rootAbs = resolve(root);
  const distAbs = dist ? resolve(rootAbs, dist) : join(rootAbs, 'build');
  const normalizedBase = base && base !== '/' ? `/${normalizePath(String(base).replace(/^\/+/, ''))}` : '';
  if (!existsSync(distAbs)) {
    return {
      ok: false,
      pages: 0,
      findings: [{ file: toPosix(distAbs), code: 'missing-dist', message: `built site directory not found: ${distAbs}` }],
    };
  }
  const files = collectHtmlFiles(distAbs);
  const findings = [];
  for (const fileAbs of files) {
    const pageRel = toPosix(fileAbs.slice(distAbs.length).replace(/^[/\\]/, ''));
    findings.push(...checkPage(readFileSync(fileAbs, 'utf8'), pageRel, distAbs, normalizedBase));
  }
  findings.sort((a, b) =>
    a.file < b.file ? -1 : a.file > b.file ? 1 : a.code < b.code ? -1 : a.code > b.code ? 1 : a.message < b.message ? -1 : a.message > b.message ? 1 : 0,
  );
  return { ok: findings.length === 0, pages: files.length, findings };
}

// ---------- CLI ----------

const USAGE = `Usage: node scripts/check-site.mjs [--root <dir>] [--dist <dir>] [--base <prefix>] [--json] [--help]

Scans the built site (default <root>/build) for missing lang/title/description,
h1/main/skip-link problems, duplicate ids, missing alt text, unlabeled form
controls, and broken internal links. Exit 0 clean, 1 findings, 2 bad arguments.`;

function parseArgs(argv) {
  const options = { root: process.cwd(), dist: undefined, base: '', json: false, help: false };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--json') options.json = true;
    else if (arg === '--help' || arg === '-h') options.help = true;
    else if (arg === '--root' || arg === '--dist' || arg === '--base') {
      const value = argv[i + 1];
      if (value === undefined || value.startsWith('--')) return null;
      options[arg.slice(2)] = value;
      i += 1;
    } else return null;
  }
  return options;
}

function main() {
  const options = parseArgs(process.argv.slice(2));
  if (options === null) {
    console.error(USAGE);
    process.exitCode = 2;
    return;
  }
  if (options.help) {
    console.log(USAGE);
    return;
  }
  const result = checkSite({ root: options.root, dist: options.dist, base: options.base });
  if (options.json) {
    console.log(JSON.stringify(result, null, 2));
  } else {
    for (const finding of result.findings) console.log(`${finding.file}: ${finding.message}`);
    console.log(`site check: ${result.pages} pages, ${result.findings.length} error(s) — ${result.ok ? 'PASS' : 'FAIL'}`);
  }
  process.exitCode = result.ok ? 0 : 1;
}

const invokedAsScript =
  process.argv[1] !== undefined && import.meta.url === pathToFileURL(resolve(process.argv[1])).href;
if (invokedAsScript) main();
