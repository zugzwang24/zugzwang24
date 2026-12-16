// Rebuild the README images with: node scripts/terminal.mjs
import { mkdir, writeFile } from 'node:fs/promises';
import { portrait } from './portrait.mjs';

const dir = new URL('../assets/terminal/', import.meta.url);
await mkdir(dir, { recursive: true });

const profile = {
  Host: 'Korea University Sejong Campus',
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
const swatches = ['#73334f','#ab436d','#e25c91','#ff8bb8','#ffc2d3','#ffe8e6','#ffcf85','#91d6f9'];
const fonts = "ui-monospace, 'Cascadia Mono', Consolas, 'Liberation Mono', 'DejaVu Sans Mono', Menlo, monospace";
const text = (x,y,s,fill = white,size = 13,bold = false) =>
  `<text x="${x}" y="${y}" fill="${fill}" font-size="${size}"${bold?' font-weight="700"':''}>${s}</text>`;
const rule = (x,y,length) => `<path d="M${x} ${y}h${length}" stroke="#62354f" stroke-dasharray="5 3"/>`;
const account = `<tspan fill="${pink}">${user}</tspan><tspan fill="#ffc3d9">@</tspan>${host}`;
const prompt = account + `:<tspan fill="${blue}">~</tspan><tspan fill="${pink}">$</tspan>`;
function frame(w,h,title,desc,contents) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" font-family="${fonts}" role="img" aria-labelledby="title desc">
<title id="title">${title}</title>
<desc id="desc">${desc}</desc>
<defs>
  <linearGradient id="bg" x2=".94" y2=".45"><stop stop-color="#231520"/><stop offset=".64" stop-color="#160f19"/><stop offset="1" stop-color="#1b111c"/></linearGradient>
  <linearGradient id="edge" x2="1" y2=".75"><stop stop-color="#bf6088"/><stop offset=".6" stop-color="#64364f"/><stop offset="1" stop-color="#a65679"/></linearGradient>
  <clipPath id="window"><rect x=".75" y=".75" width="${w-1.5}" height="${h-1.5}" rx="10"/></clipPath>
</defs>
<g clip-path="url(#window)">
<rect width="${w}" height="${h}" fill="url(#bg)"/>
${contents}
</g>
<rect x=".75" y=".75" width="${w-1.5}" height="${h-1.5}" rx="10" stroke="url(#edge)" stroke-width="1.5" fill="none"/>
</svg>\n`;
}

function titleBar(w) {
  return `<path fill="#321d2c" d="M0 0H${w}V32H0Z"/>
<path d="M0 32.5H${w}" stroke="#703852"/>
<path d="M15 12l5 5-5 5m7 0h6" stroke="${pink}" stroke-width="2" fill="none"/>
${text(36,21, 'zsh', '#ffc2d9',12,true)}
<g text-anchor="middle">${text(w/2,21,user+'@'+host+': ~', '#eec0d3',12,true)}</g>
<g transform="translate(${w-67} 11)">
<path d="M0 10h10m12-9h9v9h-9Z" fill="none" stroke="#d9a1bd" stroke-width="1.4"/>
<rect x="41" y="-4" width="19" height="19" rx="4" fill="#a73d69"/>
<path d="M47 2l7 7m0-7-7 7" stroke="#fff1fa" stroke-width="1.5"/>
</g>`;
}
function artwork(x,y,scale) {
  return `<g transform="translate(${x} ${y}) scale(${scale})">
<defs>
  <radialGradient id="aura"><stop stop-color="#a83d66" stop-opacity=".48"/><stop offset="1" stop-color="#98325c" stop-opacity="0"/></radialGradient>
  <path id="spark" d="M-1-4h2v3h3v2H1v3h-2V1h-3v-2h3Z"/>
</defs>
<ellipse cx="43" cy="52" rx="53" ry="61" fill="url(#aura)"/>
<g shape-rendering="crispEdges">
<ellipse cx="41" cy="99" rx="32" ry="3" fill="#100b17"/>
<use href="#spark" x="10" y="12" fill="${pink}"/>
<use href="#spark" x="70" y="90" fill="${blue}"/>
<use href="#spark" x="6" y="54" fill="${gold}"/>
<use href="#spark" x="71" y="32" fill="#ffe2ed"/>
<path d="M68 9l12-3v11h-2v1h-4v-4h4V9l-8 2v9h-2v1h-4v-4h4Z" fill="${pink}"/>
<path d="M8 89v-7h2v2h3v2H9v5H5v-3h3Z" fill="${blue}"/>
<path d="M47 1h2v2h-2zM80 37h2v2h-2zM8 42h2v2H8zM79 74h2v2h-2zM17 94h2v2h-2z" fill="#c15c85"/>
${portrait()}
</g></g>`;
}
function palette(x,y,size) {
  return swatches.map((c,i) =>
    `<rect x="${x+i*size}" y="${y}" width="${size}" height="${size*.78}" fill="${c}"/>`
  ).join('\n');
}
function row(x,y,key,gap,lines=[profile[key]],size=13) {
  const shade = /^20/.test(key) ? blue : pink;
  return text(x,y,key+':',shade,size,true) + lines.map((value,i) =>
    text(x+gap,y+18*i,value,key==='Job'?gold:white,size,key==='Job')).join('');
}
function introduction(mobile) {
  const w = mobile ? 360 : 620;
  const body = [
    titleBar(w),
    text(mobile?14:18,58,prompt+'  <tspan fill="#fff2f7">neofetch</tspan> <tspan fill="'+blue+'">--bocchi</tspan>',white,mobile?13:14,true)
  ];
  if (mobile) {
    body.push(
      artwork(8,79,1.27),
      text(133,90,account,white,15,true), rule(133,101,207),
      row(133,121,'Host',51,['Korea University','Sejong Campus']),
      row(133,164,'Location',79), row(133,185,'Editor',79), row(133,206,'Job',79),
      palette(22,217,10), rule(15,241,330),
      row(15,264,'Lang',60,['JavaScript, TypeScript,','Python, C, C++'],14),
      row(15,305,'Stack',60,undefined,14),
      row(15,328,'Tools',60,['Figma, Docker, Discord,','Notion, ERD Cloud'],14),
      row(15,369,'AI',60,undefined,14),
      rule(15,386,330),
      row(15,409,'2025',60,undefined,14), row(15,432,'2026',60,undefined,14)
    );
  } else {
    body.push(
      artwork(9,82,2), palette(32,308,16),
      text(198,90,account,white,16,true), rule(198,101,401),
      row(198,122,'Host',82), row(198,143,'Location',82),
      row(198,164,'Editor',82), row(198,185,'Job',82),
      row(198,212,'Lang',82), row(198,233,'Stack',82),
      row(198,254,'Tools',82), row(198,275,'AI',82),
      rule(198,288,401),
      row(198,308,'2025',82), row(198,329,'2026',82)
    );
  }
  return frame(w,mobile?452:350,'Junsu | neofetch --bocchi',
    ['Bocchi with her guitar.', ...['Host','Location','Editor','Job','Lang','Stack','Tools','AI','2025','2026']
      .map(key=>key+': '+profile[key])].join(' '),body.join('\n'));
}

// A separate command-only panel. All text is visible without CSS animation.
function playlist(mobile) {
  const w = mobile?360:620, x = mobile?14:18;
  const prefix = mobile ? '<tspan fill="'+pink+'">junsu</tspan>:<tspan fill="'+blue+'">~</tspan>$' : prompt;
  const start = x + (mobile?76:168), size = 14, length = command.length * 8.45;
  const equalizer = [6,12,20,13,24,19,11,16,29,23,13,9,17,10,5].map((height,i) =>
    `<rect x="${w-105+i*5.5}" y="${43-height/2}" width="3" height="${height}" rx="1.5" fill="${i%3===0?'#ffb4cf':pink}" style="animation-delay:-${(i*37)%71/100}s"/>`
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
  <clipPath id="typing"><rect id="reveal" x="${start}" y="6" width="${length}" height="27"/></clipPath>
  ${text(x,25,prefix,white,size,true)}
  <text x="${start}" y="25" fill="${white}" font-size="${size}" textLength="${length}" lengthAdjust="spacingAndGlyphs" clip-path="url(#typing)">${command}</text>
  <rect id="input" x="${start+1}" y="13" width="8" height="15" opacity="0" fill="${pink}"/>
  <g id="output">
    <path d="M${x+2} 40v12l10-6Z" fill="${gold}"/>
    ${text(x+22,51,answer,'#ffabc9',size,true)}${mobile?'':'\n    <g id="bars">'+equalizer+'</g>'}
  </g>
  <g id="ready">
    ${text(x,77,prefix,white,size,true)}
    <rect id="cursor" x="${start}" y="65" width="8" height="15" fill="${pink}"/>
  </g>`;
  return frame(w,94,command,answer,contents);
}
for (const mobile of [false,true]) {
  const suffix = mobile ? '-mobile.svg' : '.svg';
  for (const [name,draw] of [['profile',introduction],['playlist',playlist]]) {
    await writeFile(new URL(name + suffix, dir),draw(mobile));
  }
}
