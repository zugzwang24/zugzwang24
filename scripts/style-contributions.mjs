import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

// Run from any directory: node scripts/style-contributions.mjs
// Platane/snk creates the two dist inputs; this script adds the profile's frame.
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const mono = "Consolas, 'Liberation Mono', monospace";
const themes = {
  light: {
    background: '#fffbfc', bar: '#f4dbe3', border: '#c48a9d',
    text: '#3a2432', muted: '#71475a', rule: '#efdce4',
    dots: ['#f8edf2', '#f5cfdf', '#ec9fc0', '#df6a9e', '#b93872'],
  },
  dark: {
    background: '#251d27', bar: '#392834', border: '#845268',
    text: '#ffedf3', muted: '#dba8bb', rule: '#523948',
    dots: ['#241b26', '#4d2c3f', '#77405e', '#ad5980', '#e88fb7'],
  },
};

// Embedded pixels keep the title consistent with TECH STACK without web fonts.
const glyphs = {
  B: ['11110', '10001', '10001', '11110', '10001', '10001', '11110'],
  C: ['01111', '10000', '10000', '10000', '10000', '10000', '01111'],
  I: ['11111', '00100', '00100', '00100', '00100', '00100', '11111'],
  N: ['10001', '11001', '11001', '10101', '10011', '10011', '10001'],
  O: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'],
  R: ['11110', '10001', '10001', '11110', '10100', '10010', '10001'],
  S: ['01111', '10000', '10000', '01110', '00001', '00001', '11110'],
  T: ['11111', '00100', '00100', '00100', '00100', '00100', '00100'],
  U: ['10001', '10001', '10001', '10001', '10001', '10001', '01110'],
};

function pixelTitle(label, color) {
  const pitch = 3.3;
  const rectangles = [];
  [...label].forEach((letter, index) => {
    glyphs[letter].forEach((row, y) => {
      [...row].forEach((pixel, x) => {
        if (pixel === '1') rectangles.push(
          `<rect x="${(25 + (index * 6 + x) * pitch).toFixed(2)}" y="${(45 + y * pitch).toFixed(2)}" width="2.98" height="2.98" rx="0.35"/>`,
        );
      });
    });
  });
  return `<g fill="${color}" aria-hidden="true">${rectangles.join('')}</g>`;
}

function attribute(tag, name) {
  return tag.match(new RegExp(`\\b${name}\\s*=\\s*(["'])(.*?)\\1`, 'i'))?.[2];
}

function embedSnake(source) {
  const match = source.match(/<svg\b[^>]*>[\s\S]*<\/svg\s*>/i);
  if (!match) throw new Error('Snake input must contain one complete SVG.');
  const svg = match[0];
  const opening = svg.match(/^<svg\b[^>]*>/i)[0];
  const box = attribute(opening, 'viewBox');
  const values = box?.trim().split(/[\s,]+/).map(Number);
  const width = values?.[2] ?? Number(attribute(opening, 'width'));
  const height = values?.[3] ?? Number(attribute(opening, 'height'));
  if (!(Number.isFinite(width) && width > 0 && Number.isFinite(height) && height > 0)) {
    throw new Error('Snake SVG requires a valid viewBox or numeric width/height.');
  }
  const scaledHeight = Math.round((570 * height / width) * 100) / 100;
  // Keep every inner element and keyframe. Only root placement changes.
  const preserved = opening
    .replace(/\s(?:x|y|width|height|viewBox|preserveAspectRatio)\s*=\s*(?:"[^"]*"|'[^']*')/gi, '')
    .replace(/>$/, '');
  const nested = `${preserved} x="25" y="112" width="570" height="${scaledHeight}" viewBox="${box ?? `0 0 ${width} ${height}`}" preserveAspectRatio="xMidYMid meet">${svg.slice(opening.length)}`;
  return { nested, scaledHeight };
}

function frame(source, theme, mode) {
  const { nested, scaledHeight } = embedSnake(source);
  const footer = Math.ceil(112 + scaledHeight + 14);
  const height = footer + 29;
  const legend = theme.dots.map((color, index) =>
    `<rect x="${487 + index * 13}" y="${footer - 8}" width="9" height="9" rx="1.8" fill="${color}" stroke="${theme.border}" stroke-opacity="0.3" stroke-width="0.5"/>`,
  ).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="620" height="${height}" viewBox="0 0 620 ${height}" role="img" aria-labelledby="contributions-title-${mode} contributions-desc-${mode}">
  <title id="contributions-title-${mode}">Junsu’s contributions</title>
  <desc id="contributions-desc-${mode}">A pink snake animation of zugzwang24’s GitHub contribution activity over the last twelve months, in a matching studio window.</desc>
  <style>@media (prefers-reduced-motion: reduce) { .contribution-animation * { animation-play-state: paused !important; } }</style>
  <rect x="1.5" y="1.5" width="617" height="${height - 3}" rx="10" fill="${theme.background}" stroke="${theme.border}" stroke-width="1.5"/>
  <path d="M11 2H609Q618 2 618 11V27H2V11Q2 2 11 2Z" fill="${theme.bar}"/>
  <path d="M2 27.5H618" fill="none" stroke="${theme.border}"/>
  <path d="M16 10.5h5l2.5 2.5h7v7.5H16z" fill="none" stroke="${theme.muted}" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="38" y="19" fill="${theme.muted}" font-family="${mono}" font-size="11.5" font-weight="600">junsu / activity</text>
  <path d="M563 17.5h8m8-5.5h7v6.3h-7z m16 0 6 6m0-6-6 6" fill="none" stroke="${theme.muted}" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/>
  ${pixelTitle('CONTRIBUTIONS', theme.text)}
  <text x="25" y="91" fill="${theme.muted}" font-family="${mono}" font-size="10.7" font-weight="600" letter-spacing="0.45">GITHUB ACTIVITY   /   LAST 12 MONTHS</text>
  <g transform="translate(552 45)" fill="none" stroke="${theme.muted}" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <rect x="0" y="3" width="38" height="34" rx="3"/>
    <path d="M0 13H38M10 0V7M28 0V7"/>
    <rect x="8" y="19" width="5" height="5" rx="1" fill="${theme.dots[2]}" stroke="none"/>
    <rect x="17" y="19" width="5" height="5" rx="1" fill="${theme.dots[3]}" stroke="none"/>
    <rect x="26" y="19" width="5" height="5" rx="1" fill="${theme.dots[4]}" stroke="none"/>
    <rect x="8" y="28" width="5" height="5" rx="1" fill="${theme.dots[1]}" stroke="none"/>
    <rect x="17" y="28" width="5" height="5" rx="1" fill="${theme.dots[2]}" stroke="none"/>
  </g>
  <path d="M23 105.5H597" stroke="${theme.rule}"/>
  <g class="contribution-animation">${nested}</g>
  <text x="25" y="${footer}" fill="${theme.muted}" font-family="${mono}" font-size="9.5" letter-spacing="0.4">ONE DAY AT A TIME.</text>
  <text x="456" y="${footer}" fill="${theme.muted}" font-family="${mono}" font-size="9">LESS</text>
  ${legend}
  <text x="557" y="${footer}" fill="${theme.muted}" font-family="${mono}" font-size="9">MORE</text>
</svg>\n`;
}

// Read both inputs before writing either output, so a missing input fails cleanly.
const sources = await Promise.all(Object.keys(themes).map((mode) =>
  readFile(resolve(root, 'dist', `snake-${mode}.svg`), 'utf8'),
));
const rendered = Object.entries(themes).map(([mode, theme], index) =>
  [mode, frame(sources[index], theme, mode)],
);
const output = resolve(root, 'assets', 'contributions');
await mkdir(output, { recursive: true });
for (const [mode, svg] of rendered) {
  const path = resolve(output, `contributions-${mode}.svg`);
  await writeFile(path, svg, 'utf8');
  console.log(`Created assets/contributions/contributions-${mode}.svg`);
}
