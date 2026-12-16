// A dot leaves the terminal visible. All the pixels are static.
const pixels = [
  '.........pppppp..................',
  '.......pppppppppp................',
  '......pppppppppppp...............',
  '....wwwpppppppppppp..............',
  '....wwwdddpppppppppp.............',
  '....wwwdddpppppppppp.............',
  '....pppdddpppppppppp.............',
  '....pppppfpppffppppp.............',
  '....pppffffpfffffppp.............',
  '....ppffkkffffkkffpp.........d..d',
  '....ppffkkffffkkffpp........ppppp',
  '....ppffkkffffkkffpp.......pppppd',
  '....ppssffffffffsspp......ppppp..',
  '...pppfffffkkfffffppp......pppd..',
  '...ppppffffffffffpppp.....wdp....',
  '...ppp..pppppppp..ppp....wddd....',
  '...pp..ssss..ssss..pp..wwddd.....',
  '...pp.sssss..sssss.ppwwddd.......',
  '...p.ppssssssssssss.wwwwd........',
  '...p.pppssss.sssssswdwww.........',
  '...p.ppp.sssssssswwddppp.........',
  '.....ppppppppssswdddpppp.........',
  '....ppppp....pwwdddpppp..........',
  '...p..ppww...wdddsspp............',
  '..p....www.wwdddssss.............',
  '.p.....ww.wddd.ssss..............',
  'p........dddd.pssss..............',
  'p.....ws.....p.sss...............',
  'p......ws...p.pppp...............',
  'p.......w..p.sssss...............',
  '.p.........p.sssss...............',
  '..pp.....pp..sssss...............',
  '....ppppp.ss.sssss...............',
  '........ssss.sssss...............',
  '......pppppp.pppppp..............',
  '......pppppp.pppppp..............',
];
const colors = {
  p: '#cca9b7', s: '#957582', w: '#e8dfe2', d: '#7b626f', k: '#251f27', f: '#e8dfe2'
};

export function portrait(x, y, scale) {
  const paths = new Map();
  pixels.forEach((row,j) => {
    for (const { 0: run, index: i } of row.matchAll(/([a-z])\1*/g)) {
      const color = colors[run[0]];
      paths.set(color, (paths.get(color) ?? '') + `M${i} ${j}h${run.length}v1H${i}Z`);
    }
  });
  const drawing = Array.from(paths, ([color, path]) =>
    `<path fill="${color}" d="${path}"/>`
  );
  return `<g transform="translate(${x} ${y}) scale(${scale})" shape-rendering="crispEdges">
${drawing.join('\n')}
</g>`;
}
