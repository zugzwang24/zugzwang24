// Rebuild the README images with: node scripts/terminal.mjs
import { mkdir, writeFile } from 'node:fs/promises';
import { portrait } from './portrait.mjs';

const dir = new URL('../assets/terminal/', import.meta.url);
await mkdir(dir, { recursive: true });

const profile = {
  OS: 'Arch Linux',
  Host: 'Korea University Sejong Campus',
  Degree: 'Computer Science and Software Engineering',
  Location: 'Secret ;)',
  Editor: 'VS Code',
  Job: 'Guitarist',
  Lang: 'JavaScript, TypeScript, Python, C, C++',
  Stack: 'React, Next.js, Node.js, AWS',
  Tools: 'Figma, Docker, Discord, Notion, ERD Cloud',
  AI: 'ChatGPT, Gemini, Claude',
  '2025': 'LIKELION UNIV, 13th Cohort',
  '2026': 'President, UnderDog Revolution',
};
const command = 'sudo playlist --favorite';
const answer = 'cool kids always gotta be so late';
const user = 'junsu', host = 'zugzwang24';
const pink = '#ff86b1', white = '#ffedf4', blue = '#95d8ff', gold = '#ffcf85';
const fonts = "ui-monospace, 'Cascadia Mono', Consolas, 'Liberation Mono', 'DejaVu Sans Mono', Menlo, monospace";
const text = (x,y,s,fill = white,size = 13,bold = false) =>
  `<text x="${x}" y="${y}" fill="${fill}" font-size="${size}"${bold?' font-weight="700"':''}>${s}</text>`;
const rule = (x,y,length) => `<path d="M${x} ${y}h${length}" stroke="#62354f" stroke-dasharray="5 3"/>`;
const account = `<tspan fill="${pink}">${user}</tspan><tspan fill="#ffc3d9">@</tspan>${host}`;
const prompt = account + `:<tspan fill="${blue}">~</tspan><tspan fill="${pink}">$</tspan>`;
function frame(w,h,title,desc,contents) {
  // Reserve space in the SVG viewport for the light outside the window.
  // Filter only the rim. Text and pixel art stay sharp.
  const pad = w < 400 ? 6 : 10;
  const width = w + 2 * pad, height = h + 2 * pad;
  const bounds = `x="-${pad}" y="-${pad}" width="${width}" height="${height}"`;
  const rim = `x=".75" y=".75" width="${w-1.5}" height="${h-1.5}" rx="10"`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="-${pad} -${pad} ${width} ${height}" font-family="${fonts}" role="img" aria-labelledby="title desc">
<title id="title">${title}</title>
<desc id="desc">${desc}</desc>
<defs>
  <linearGradient id="bg" x2=".94" y2=".45"><stop stop-color="#231520"/><stop offset=".64" stop-color="#160f19"/><stop offset="1" stop-color="#1b111c"/></linearGradient>
  <linearGradient id="edge" x2=".92" y2=".65">
    <stop stop-color="#ffe1f2"/><stop offset=".34" stop-color="#ff86bf"/>
    <stop offset=".69" stop-color="#ffabd2"/><stop offset="1" stop-color="#ffd6ed"/>
  </linearGradient>
  <filter id="halo" filterUnits="userSpaceOnUse" ${bounds} color-interpolation-filters="sRGB">
    <feGaussianBlur stdDeviation="${pad * .44}"/>
  </filter>
  <filter id="bloom" filterUnits="userSpaceOnUse" ${bounds} color-interpolation-filters="sRGB">
    <feGaussianBlur stdDeviation="1.6"/>
  </filter>
  <rect id="rim" ${rim} fill="none"/>
  <clipPath id="window"><rect ${rim}/></clipPath>
</defs>
<g clip-path="url(#window)">
<rect width="${w}" height="${h}" fill="url(#bg)"/>
${contents}
</g>
<use href="#rim" stroke="#ff2583" stroke-width="5" opacity=".68" filter="url(#halo)"/>
<use href="#rim" stroke="#ff419b" stroke-width="3" opacity=".96" filter="url(#bloom)"/>
<use href="#rim" stroke="url(#edge)" stroke-width="1.35"/>
</svg>\n`;
}

function titleBar(w) {
  return `<path fill="#321d2c" d="M0 0H${w}V32H0Z"/>
<path d="M0 32.5H${w}" stroke="#703852"/>
<path d="M15 12l5 5-5 5m7 0h6" stroke="${pink}" stroke-width="2" fill="none"/>
${text(36,21, 'zsh', '#ffc2d9',12,true)}
<path d="M69 9v15" stroke="#89506b"/>
${text(82,21,user+'@'+host+': ~', '#eec0d3',12,true)}
<g transform="translate(${w-67} 11)">
<path d="M0 10h10m12-9h9v9h-9Z" fill="none" stroke="#d9a1bd" stroke-width="1.4"/>
<rect x="41" y="-4" width="19" height="19" rx="4" fill="#a73d69"/>
<path d="M47 2l7 7m0-7-7 7" stroke="#fff1fa" stroke-width="1.5"/>
</g>`;
}
function row(x,y,key,gap,lines=[profile[key]],size=13) {
  const shade = /^20/.test(key) ? blue : pink;
  return text(x,y,key+':',shade,size,true) + lines.map((value,i) =>
    text(x+gap,y+18*i,value,key==='Job'?gold:white,size,key==='Job')).join('');
}
const desktopWidth = 800;
function introduction(mobile) {
  const w = mobile ? 360 : desktopWidth;
  const body = [
    titleBar(w),
    text(mobile?14:24,mobile?58:67,prompt+'  <tspan fill="#fff2f7">neofetch</tspan> <tspan fill="'+blue+'">--bocchi</tspan>',white,mobile?12.5:15,true)
  ];
  if (mobile) {
    body.push(
      portrait(9,127,3.35),
      text(132,92,account,white,14,true), rule(132,104,208),
      row(132,126,'OS',67),
      row(132,149,'Host',67,['Korea University','Sejong Campus']),
      row(132,190,'Degree',67,['Computer Science','and Software','Engineering']),
      row(132,249,'Location',79), row(132,272,'Editor',79), row(132,295,'Job',79),
      rule(15,315,330),
      row(15,340,'Lang',60,['JavaScript, TypeScript,','Python, C, C++']),
      row(15,383,'Stack',60),
      row(15,408,'Tools',60,['Figma, Docker, Discord,','Notion, ERD Cloud']),
      row(15,451,'AI',60),
      rule(15,470,330),
      row(15,496,'2025',60), row(15,521,'2026',60)
    );
  } else {
    const left = 253;
    const info = (y,key) => row(left,y,key,103,undefined,14);
    body.push(
      portrait(27,155,6),
      text(left,105,account,white,17,true), rule(left,119,w-left-26),
      info(146,'OS'), info(171,'Host'), info(196,'Degree'),
      info(221,'Location'), info(246,'Editor'), info(271,'Job'),
      info(305,'Lang'), info(330,'Stack'), info(355,'Tools'), info(380,'AI'),
      rule(left,399,w-left-26),
      info(426,'2025'), info(451,'2026')
    );
  }
  return frame(w,mobile?546:478,'Junsu | neofetch --bocchi',
    ['Bocchi holding a guitar.', ...['OS','Host','Degree','Location','Editor','Job','Lang','Stack','Tools','AI','2025','2026']
      .map(key=>key+': '+profile[key])].join(' '),body.join('\n'));
}

// A separate command-only panel. All text is visible without CSS animation.
function playlist(mobile) {
  const w = mobile ? 360 : desktopWidth, x = mobile ? 14 : 24;
  const prefix = mobile ? '<tspan fill="'+pink+'">junsu</tspan>:<tspan fill="'+blue+'">~</tspan>$' : prompt;
  const size = mobile ? 13 : 15;
  const step = size * 0.605;
  const start = x + Math.round((mobile ? 9 : 20) * step);
  const length = Math.round(command.length * step);
  const spacing = mobile ? 26 : 31;
  const baseline = mobile ? 25 : 30;
  const equalizer = [6,12,20,13,24,19,11,16,29,23,13,9,17,10,5].map((height,i) =>
    `<rect x="${w-105+i*5.5}" y="${54-height/2}" width="3" height="${height}" rx="1.5" fill="${i%3===0?'#ffb4cf':pink}" style="animation-delay:-${(i*37)%71/100}s"/>`
  ).join('');
  const contents = `<style>
    @media (prefers-reduced-motion: no-preference) {
      #reveal { animation: type 12s steps(${command.length},end) infinite }
      #input { animation: move 12s steps(${command.length},end) infinite }
      #cursor { animation: blink 1s step-end infinite }
      #output { animation: reply 12s linear infinite }
      #ready { animation: ready 12s linear infinite }
      #bars rect { transform-box:fill-box;transform-origin:center;animation:beat .65s ease-in-out alternate infinite }
    }
    @keyframes type { 0%,4% {width:0} 21%,100% {width:${length}px} }
    @keyframes move { 0%,4% {transform:translateX(0)} 21%,100% {transform:translateX(${length}px)} 0%,23%{opacity:1}23.1%,100%{opacity:0} }
    @keyframes reply { 0%,23% {opacity:0} 25%,98%{opacity:1} 100%{opacity:0} }
    @keyframes ready { 0%,27%{opacity:0} 28%,98%{opacity:1} 100%{opacity:0} }
    @keyframes blink { 50%{opacity:0} }
    @keyframes beat { from {transform:scaleY(.32)} to {transform:scaleY(1)} }
  </style>
  <clipPath id="typing"><rect id="reveal" x="${start}" y="6" width="${length}" height="32"/></clipPath>
  ${text(x,baseline,prefix,white,size,true)}
  <text x="${start}" y="${baseline}" fill="${white}" font-size="${size}" textLength="${length}" lengthAdjust="spacingAndGlyphs" clip-path="url(#typing)">${command}</text>
  <rect id="input" x="${start+1}" y="${baseline-size+2}" width="${Math.round(step)}" height="${size+1}" opacity="0" fill="${pink}"/>
  <g id="output">
    <path d="M${x+2} ${baseline+spacing-11}v12l10-6Z" fill="${gold}"/>
    ${text(x+22,baseline+spacing,answer,'#ffabc9',size,true)}${mobile?'':'\n    <g id="bars">'+equalizer+'</g>'}
  </g>
  <g id="ready">
    ${text(x,baseline+2*spacing,prefix,white,size,true)}
    <rect id="cursor" x="${start}" y="${baseline+2*spacing-size+2}" width="${Math.round(step)}" height="${size+1}" fill="${pink}"/>
  </g>`;
  return frame(w,mobile?94:112,command,answer,contents);
}
for (const mobile of [false,true]) {
  const suffix = mobile ? '-mobile.svg' : '.svg';
  for (const [name,draw] of [['neofetch',introduction],['player',playlist]]) {
    await writeFile(new URL(name + suffix, dir),draw(mobile));
  }
}
