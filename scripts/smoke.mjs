import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { createRequire } from 'node:module';
import { compile } from 'tailwindcss';

// Fresh-import smoke: compiles src/styles/theme.css exactly as a Layout
// would import it and asserts the token-mapped utilities materialize,
// including the trio support fills and both component voices.
const require = createRequire(import.meta.url);
const entry = require.resolve('./src/styles/theme.css'.replace('./', '../'));
const base = dirname(entry);
const css = readFileSync(entry, 'utf8');

async function loadStylesheet(id, from) {
  const specifier = id === 'tailwindcss' ? 'tailwindcss/index.css' : id;
  const path = specifier.startsWith('.') ? resolve(from, specifier) : require.resolve(specifier, { paths: [from] });
  return { content: readFileSync(path, 'utf8'), base: dirname(path), path };
}

const { build } = await compile(css, { base, loadStylesheet });
const out = build([
  'ds:bg-paper',
  'ds:text-ink',
  'ds:bg-accent',
  'ds:bg-support-1',
  'ds:bg-support-2',
  'ds:rounded-card',
  'ds:shadow-soft',
  'ds:font-display',
  'ds:border-border',
]);

const buttonSrc = readFileSync(new URL('../src/components/ui/Button.astro', import.meta.url), 'utf8');
const cardSrc = readFileSync(new URL('../src/components/ui/Card.astro', import.meta.url), 'utf8');
const badgeSrc = readFileSync(new URL('../src/components/ui/Badge.astro', import.meta.url), 'utf8');
// Quiet block = everything from the first [data-voice selector to the end
// of the components layer. It must carry zero punch tokens.
const quietBlock = css.slice(css.indexOf('[data-voice="quiet"]'));
const punchTokens = ['3px 3px 0', '2px 2px 0', 'solid var(--ink)'];

const checks = [
  ['accent utility', out.includes('.ds\\:bg-accent')],
  ['paper utility', out.includes('.ds\\:bg-paper')],
  ['support-1 utility', out.includes('.ds\\:bg-support-1')],
  ['support-2 utility', out.includes('.ds\\:bg-support-2')],
  ['rounded-card utility', out.includes('.ds\\:rounded-card')],
  ['shadow-soft utility', out.includes('.ds\\:shadow-soft')],
  ['font-display utility', out.includes('.ds\\:font-display')],
  ['accent color value present', out.includes('--ds-color-accent') || out.includes('var(--accent')],
  ['dark variant wired', css.includes('@custom-variant dark')],
  ['punch default on Button', buttonSrc.includes('3px 3px 0 var(--ink)') && buttonSrc.includes('var(--border-punch)')],
  ['punch default on Card', cardSrc.includes('3px 3px 0 var(--ink)') && cardSrc.includes('var(--radius-punch)')],
  ['punch default on Badge', badgeSrc.includes('2px 2px 0 var(--ink)') && badgeSrc.includes('var(--border-punch)')],
  ['quiet wrapper wired', css.includes('[data-voice="quiet"]')],
  ['quiet wrapper carries zero punch tokens', punchTokens.every((t) => !quietBlock.includes(t))],
];

let failed = 0;
for (const [name, ok] of checks) {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}`);
  if (!ok) failed += 1;
}
if (failed > 0) process.exit(1);
console.log('smoke: theme.css compiles and utilities resolve');
