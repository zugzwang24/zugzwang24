// Embedded SVGs inherit the GitHub page's color-scheme, even when the OS differs.
// Keep one copy of the drawing (including the snake keyframes) per layout.
import { readFile, writeFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const stack = 'junsu-pink-tech-stack/assets/stack/tech-stack';

async function makeCard(base, suffix = '') {
  const [dark, light] = await Promise.all(['dark', 'light'].map(theme =>
    readFile(new URL(base + '-' + theme + suffix + '.svg', root), 'utf8')
  ));

  // Both variants have the same geometry. Map the frame, icons and text.
  const paints = svg => [...svg.matchAll(/\b(fill|stroke)="(#[a-f0-9]{6})"/gi)];
  const darkPaints = paints(dark);
  const lightPaints = paints(light);
  const rules = new Map();
  if (!darkPaints.length || darkPaints.length !== lightPaints.length) {
    throw new Error('Mismatched artwork for ' + base);
  }
  darkPaints.forEach(([, attr, from], i) => {
    const [, targetAttr, to] = lightPaints[i];
    const selector = '[' + attr + '="' + from + '"]';
    const rule = selector + '{' + attr + ':' + to + '}';
    if (attr !== targetAttr || (rules.has(selector) && rules.get(selector) !== rule)) {
      throw new Error('Inconsistent theme colors for ' + selector);
    }
    rules.set(selector, rule);
  });
  const css = [...rules.values()];

  // snk defines its grid and snake colors on :root, separate from the frame.
  if (base.startsWith('assets/contributions/')) {
    const palette = light.match(/:root\{[^}]*--cs:[^}]*\}/)?.[0];
    if (!palette) throw new Error('Missing snake palette');
    css.push(palette);
  }
  const styles = '<style>@media (prefers-color-scheme: light){' + css.join('') + '}</style>';
  const svg = dark.trimEnd().replace(/<\/svg>$/, styles + '</svg>\n');
  await writeFile(new URL(base + suffix + '.svg', root), svg);
}

await makeCard(stack);
await makeCard(stack, '-mobile');
await makeCard('assets/contributions/contributions');
