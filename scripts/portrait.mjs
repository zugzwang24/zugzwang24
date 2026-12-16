// Original static pixel portrait for the profile. Draw on a small grid so the
// two layout sizes use the same pixels, with no font or bitmap dependencies.
export function portrait() {
  const w = 88, h = 104;
  const grid = Array.from({ length: h }, () => Array(w).fill(''));
  function dot(color, x, y) {
    if (x >= 0 && x < w && y >= 0 && y < h) grid[y][x] = color;
  }
  function box(color, x, y, width, height) {
    for (let j = y; j < y + height; j++)
      for (let i = x; i < x + width; i++) dot(color, i, j);
  }
  function line(color, x, y, ...points) {
    for (let n = 0; n < points.length; n += 2) {
      const dx = points[n] - x, dy = points[n+1] - y;
      const steps = Math.max(Math.abs(dx), Math.abs(dy));
      for (let i = 0; i <= steps; i++)
        dot(color, x + Math.round(dx * i / steps), y + Math.round(dy * i / steps));
      x += dx; y += dy;
    }
  }
  function poly(color, ...points) {
    const ys = points.filter((_, i) => i % 2);
    for (let y = Math.min(...ys); y <= Math.max(...ys); y++) {
      const xs = [];
      for (let i = 0, j = points.length - 2; i < points.length; j = i, i += 2) {
        const a = points[i+1], b = points[j+1];
        if ((a > y) !== (b > y)) xs.push(points[i] + (points[j] - points[i]) * (y - a) / (b - a));
      }
      xs.sort((a,b) => a-b);
      for (let k = 0; k < xs.length; k += 2)
        for (let x = Math.ceil(xs[k]); x <= xs[k+1]; x++) dot(color, x, y);
    }
    line(color, ...points, points[0], points[1]);
  }
  const ink = '#32192f', wine = '#702f52', shade = '#ad476b', rose = '#db6087',
    pink = '#ff90b4', light = '#ffb2cb', shine = '#ffe1e8', white = '#fff8ec',
    skin = '#ffe3d5', blush = '#ffa4a5', peach = '#f38a8e', gold = '#f8c66b',
    brass = '#b58353', sky = '#7fdbff', denim = '#4990cc', black = '#171324',
    dark = '#302944', steel = '#615977', cream = '#ffe5b5';

  // Back hair, including the low side ponytail.
  poly(ink, 19,24, 55,21, 66,32, 67,55, 71,79, 65,74, 67,84, 16,82, 17,73,
    9,83, 11,71, 5,76, 9,64, 11,43, 13,32);
  poly(shade, 20,28, 63,29, 66,49, 65,53, 69,75, 61,68, 17,72, 12,78, 14,66,
    8,72, 11,62, 13,42);
  poly(rose, 20,29, 16,66, 11,68, 13,55, 13,39);
  poly(pink, 19,31, 16,54, 12,63, 15,37);
  line(light, 15,41, 15,49, 14,57);
  poly(wine, 21,39, 64,42, 63,74, 16,75);
  // Skirt and legs tucked under the guitar.
  poly(ink, 25,82, 51,76, 63,84, 64,93, 57,96, 56,101, 46,101, 43,97,
    40,101, 29,101, 27,96, 22,93);
  poly(dark, 24,83, 51,80, 61,86, 62,92, 49,95, 31,96, 24,92);
  poly(steel, 48,85, 52,84, 57,91, 55,92);
  line(black, 47,87, 49,94);
  box(black,31,96,8,4); box(black,46,96,8,4);
  line(steel, 30,99, 33,98, 35,98);
  line(steel, 48,98, 51,98, 53,99);
  // Pink tracksuit with striped sleeves.
  poly(ink, 22,60, 32,54, 48,53, 55,58, 59,70, 64,69, 64,78, 55,85, 57,89,
    47,91, 23,89, 18,76);
  poly(rose, 23,61, 34,56, 50,56, 54,60, 58,73, 62,72, 62,77, 53,83, 55,88,
    43,90, 25,88, 20,76);
  poly(pink, 32,57, 50,58, 55,66, 48,72, 46,83, 29,74);
  line(shine, 51,59, 54,64, 56,70);
  line(white, 49,59, 52,64, 54,70);
  poly(shade, 32,56, 43,62, 50,56, 48,64, 43,67, 32,62);
  line(wine, 42,62, 42,74);
  line(shine, 43,63, 43,72);
  line(ink, 43,63, 43,65);
  poly(black, 24,60, 29,58, 39,77, 34,79);
  line(steel, 26,60, 34,74);
  // Face and fringe shadow.
  poly(ink, 19,31, 30,17, 59,22, 65,34, 63,45, 59,51, 52,55, 45,58, 38,58,
    27,54, 21,49);
  poly(peach, 21,31, 32,19, 58,24, 63,36, 61,46, 57,51, 50,54, 45,56, 38,56,
    28,52, 22,47);
  poly(skin, 24,37, 35,29, 57,27, 62,37, 60,46, 56,51, 49,54, 44,56, 39,56,
    28,52, 23,46);
  // Drooping eyes and tiny wobbly mouth.
  function eye(x,y) {
    box(white, x, y, 9, 8);
    box(ink, x+1, y, 7, 8);
    box('#394678', x+2, y+1, 5, 6);
    box(denim, x+2, y+4, 5, 3);
    box(sky, x+3, y+5, 3, 2);
    box(white, x+2, y+1, 2, 2);
    dot(white, x+5, y+4);
    box(ink, x-1, y-1, 11, 2);
    dot(ink, x-2, y-2);
    dot(ink, x+10, y-2);
  }
  eye(30,38); eye(50,37);
  line(wine, 31,33, 37,31);
  line(wine, 51,30, 57,32);
  box(blush, 28,47, 7,2); box(blush, 54,46,6,2);
  for (let i of [29,32,55,58]) line(rose, i,47, i-1,48);
  line(wine, 41,51, 43,50, 45,51, 47,50);
  box(white, 37,47,1,2); dot(white, 36,48);
  // Hair silhouette and long, uneven bangs.
  poly(ink, 14,32, 16,20, 23,12, 32,8, 43,7, 38,4, 31,5, 35,2, 41,2, 47,7,
    55,10, 62,16, 67,25, 68,37, 65,33, 65,53, 62,59, 60,47, 60,37, 53,26,
    54,33, 49,29, 49,42, 45,46, 45,37, 42,33, 42,39, 38,32, 37,26, 34,34,
    27,42, 28,48, 30,57, 24,54, 25,62, 19,56, 16,45);
  poly(rose, 16,34, 17,22, 23,14, 32,10, 45,8, 39,3, 35,4, 40,3, 46,8,
    54,11, 61,17, 66,26, 67,33, 63,29, 64,51, 62,55, 61,37, 52,22, 52,30,
    48,26, 48,41, 46,43, 46,37, 40,29, 40,34, 38,29, 37,23, 33,33, 25,42,
    26,48, 28,54, 22,50, 23,58, 19,53, 17,42);
  poly(pink, 18,24, 24,15, 32,11, 45,9, 54,12, 60,17, 64,25, 61,23, 63,34,
    63,46, 62,36, 50,18, 51,27, 46,22, 47,39, 42,31, 39,21, 39,29,
    37,20, 33,31, 26,39, 29,30, 24,39, 23,46, 25,51, 21,47, 21,54, 19,48);
  poly(light, 20,25, 24,16, 32,12, 45,10, 52,12, 58,16, 62,23, 54,18,
    45,16, 37,17, 29,19, 24,25);
  line(rose, 31,16, 29,24, 26,31);
  line(light, 33,17, 32,24, 30,28);
  line(light, 42,18, 42,26, 44,31);
  line(light, 56,21, 60,26, 61,30);
  box(shine,26,18,3,2); box(shine,31,16,5,2); box(shine,31,18,3,1);
  box(shine,38,15,2,2); box(shine,51,16,3,1); box(shine,54,17,2,2);
  box(shine,20,35,2,4); dot(shine,21,40);
  // The two cube hair ties.
  poly(ink, 12,19, 21,17, 24,26, 15,29);
  poly(gold, 14,20, 20,19, 22,25, 16,27);
  line(white,15,21,19,20); line(brass,17,26,21,25);
  poly(ink, 10,25, 20,27, 18,36, 8,34);
  poly(denim, 11,27, 18,28, 17,34, 10,33);
  poly(sky, 11,27, 17,28, 16,32, 10,31);
  line(white,12,28,15,29);
  // Single-cut guitar. The neck, frets and strings share one angle.
  poly(ink, 11,79, 14,74, 20,71, 22,66, 26,63, 32,63, 38,66, 44,65,
    47,69, 44,74, 45,78, 41,81, 39,87, 36,92, 30,95, 21,95, 15,92, 11,87);
  poly(cream, 12,79, 16,74, 21,72, 24,66, 28,64, 32,64, 38,68, 44,66,
    45,69, 42,74, 43,78, 39,80, 37,87, 35,91, 29,94, 21,94, 15,90, 12,86);
  poly(black, 13,80, 17,75, 22,73, 25,67, 28,65, 32,65, 38,69, 44,68, 41,74,
    42,77, 38,80, 36,87, 34,90, 29,93, 21,93, 16,89, 13,85);
  line(dark,16,84,18,88,23,91,28,91);
  poly(cream, 27,81, 41,73, 39,79, 34,83, 29,84);
  poly(ink, 35,69, 74,49, 78,56, 39,76);
  poly(cream, 37,69, 74,50, 77,55, 39,75);
  poly(dark, 38,69, 74,51, 76,55, 40,74);
  for (let i = 0; i < 9; i++) {
    line(steel, 40+i*4, 68-i*2, 42+i*4, 72-i*2);
    if (i%2 === 0) box(cream, 43+i*4, 68-i*2,2,2);
  }
  for (let i = 0; i < 3; i++) {
    box(gold,71+i*4,48-i*2,2,3); box(gold,76+i*4,56-i*2,2,3);
  }
  poly(ink, 71,50, 81,44, 86,52, 76,57);
  poly(dark, 72,51, 81,46, 84,51, 76,55);
  line(gold,77,51,80,49,80,51,78,52);
  for (const x of [23,29,35]) {
    const y = 76 - (x-23)/2;
    line(gold,x-1,y-1,x+3,y+7);
    line(white,x,y-1,x+4,y+7);
    line(brass,x+1,y-1,x+5,y+7);
  }
  line(steel,20,81,71,55);
  line(steel,21,83,54,66);
  for (const [x,y] of [[26,87],[31,85],[29,90],[34,88]]) box(gold,x,y,2,2);
  box(gold,30,68,2,2);
  // Hands, cuffs and forearm in front of the instrument.
  poly(ink, 16,62, 24,59, 28,64, 23,71, 27,75, 24,81, 17,80, 12,75, 12,69);
  poly(rose, 17,63, 24,60, 26,64, 21,71, 26,75, 23,79, 17,78, 13,74, 13,70);
  poly(pink, 18,63, 24,61, 25,64, 19,71, 24,74, 21,77, 17,76, 14,73, 14,70);
  line(shine, 21,62, 14,70, 14,73, 20,77);
  line(white, 23,62, 16,70, 16,72, 21,75);
  line(shade, 25,72, 21,78);
  poly(ink, 26,73, 30,74, 32,77, 30,80, 26,80, 23,78);
  poly(skin, 26,74, 30,75, 30,78, 27,79, 24,78);
  line(peach,28,77,30,78);
  poly(ink, 54,63, 57,60, 62,60, 65,64, 64,70, 59,73, 55,69);
  poly(skin, 55,63, 58,61, 61,61, 64,65, 63,69, 59,71, 56,68);
  line(peach,58,62,59,65); line(peach,61,61,62,64);
  poly(ink, 55,72, 64,68, 66,74, 64,79, 60,82, 56,80, 54,76);
  poly(rose, 56,73, 63,70, 65,74, 63,78, 60,80, 57,79, 55,76);
  poly(pink, 56,73, 63,70, 63,75, 59,78, 56,76);
  line(shine,57,74,62,72);
  // Group horizontal runs by palette color. Only plain static SVG paths leave this file.
  const paths = new Map();
  grid.forEach((row,y) => {
    for (let x = 0; x < w;) {
      const color = row[x];
      let end = x + 1;
      while (end < w && row[end] === color) end++;
      if (color) paths.set(color, (paths.get(color) || '') + 'M' + x + ' ' + y + 'h' + (end-x) + 'v1H' + x + 'Z');
      x = end;
    }
  });
  return Array.from(paths, ([color,d]) => '<path fill="' + color + '" d="' + d + '"/>').join('\n');
}
