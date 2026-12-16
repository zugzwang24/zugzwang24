// A dot is empty space. One letter is one square, at any display size.
const pixels = [
  '.......pppppp.......',
  '.....pppppppppp.....',
  '...ppppppppppppp....',
  '..yyypppppppppppp...',
  '..yyybbbpppppppppp..',
  '..yyybbbpppppppppp..',
  '..pppbbbpppppppppp..',
  '..pppppfpppffppppp..',
  '..pppffffpfffffppp..',
  '..ppffkkffffkkffpp..',
  '..ppffkkffffkkffpp..',
  '..ppffkkffffkkffpp..',
  '..pprrffffffffrrpp..',
  '.pppfffffkkfffffppp.',
  '.ppppffffffffffpppp.',
  '.pppssppppppppssppp.',
  '.pps..ssssssss..spp.',
];
const colors = {
  p: '#ff93bd', s: '#da598f', f: '#ffe4de', k: '#2c1b34',
  r: '#ff8597', b: '#70d6ff', y: '#ffda65',
};

export function portrait(x, y, scale) {
  // Combine adjacent squares of the same color into one horizontal run.
  const paths = Object.fromEntries(Object.keys(colors).map(key => [key, '']));
  pixels.forEach((row, j) => {
    for (const { 0: run, index: i } of row.matchAll(/([a-z])\1*/g)) {
      paths[run[0]] += `M${i} ${j}h${run.length}v1H${i}Z`;
    }
  });
  const drawing = Object.entries(colors).map(([key, color]) =>
    `<path fill="${color}" d="${paths[key]}"/>`
  );
  return `<g transform="translate(${x} ${y}) scale(${scale})" shape-rendering="crispEdges">
${drawing.join('\n')}
</g>`;
}
