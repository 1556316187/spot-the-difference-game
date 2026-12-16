// Five hand-built scenes. A scene is a painted backdrop plus a list of
// placed pieces ("nodes"). Each node has an id, a centre, a scale and a
// painter; differences repaint, move, hide or add nodes on the right panel.

import {
  lantern, star, moon, cloud, tree, cat, boat, lighthouse, stall, jar,
  teapot, cup, bench, suitcase, clockFace, kite, pumpkin, flower,
  signBoard, window_, bird, umbrella, balloon, trainCar,
} from './art.js';
import { makeRng, scatter } from './rng.js';

function node(id, x, y, painter, opts = {}) {
  return { id, x, y, s: opts.s ?? 1, flip: opts.flip ?? false, r: opts.r ?? 30, painter };
}

function starField(seed, count, yMax = 170) {
  const rng = makeRng(seed);
  return scatter(rng, count, { x: 14, y: 12, w: 612, h: yMax, sMin: 0.5, sMax: 1.1 })
    .map((p) => `<g transform="translate(${p.x.toFixed(0)} ${p.y.toFixed(0)}) scale(${p.s.toFixed(2)})">${star(5)}</g>`)
    .join('');
}

function stringLights(points, colours) {
  const wire = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0]} ${p[1]}`).join(' ');
  const bulbs = points.slice(1, -1).map((p, i) =>
    `<circle cx="${p[0]}" cy="${p[1] + 5}" r="4" fill="${colours[i % colours.length]}"/>`).join('');
  return `<path d="${wire}" stroke="#2c2440" stroke-width="2" fill="none"/>${bulbs}`;
}

function nightMarket() {
  const backdrop = `
    <rect width="640" height="480" fill="url(#skyNight)"/>
    ${starField(11, 26)}
    <path d="M0 300 L640 300 L640 480 L0 480 Z" fill="#4a3350"/>
    <path d="M0 300 L640 300 L640 318 L0 318 Z" fill="#5d4066"/>
    <path d="M60 480 L250 318 L390 318 L580 480 Z" fill="#6b4a5e"/>
    <g fill="#2c2440">
      <rect x="0" y="120" width="120" height="190"/>
      <rect x="520" y="100" width="120" height="210"/>
      <rect x="470" y="160" width="60" height="150"/>
      <rect x="110" y="170" width="55" height="140"/>
    </g>
    ${stringLights([[120, 150], [200, 178], [280, 188], [360, 188], [440, 178], [520, 150]], ['#ffd166', '#ff8fa3', '#8ecae6', '#ffd166'])}
    ${stringLights([[60, 210], [170, 236], [320, 244], [470, 236], [580, 210]], ['#ff8fa3', '#ffd166', '#95d5b2', '#ffd166'])}
    <g fill="#00000026">
      <ellipse cx="180" cy="452" rx="26" ry="6"/><ellipse cx="320" cy="466" rx="30" ry="7"/>
      <ellipse cx="470" cy="452" rx="24" ry="6"/><ellipse cx="250" cy="402" rx="18" ry="5"/>
      <ellipse cx="400" cy="402" rx="18" ry="5"/>
    </g>
    <g>
      <rect x="52" y="392" width="30" height="24" rx="3" fill="#8a5a2b"/>
      <rect x="58" y="372" width="24" height="22" rx="3" fill="#a06a35"/>
      <rect x="560" y="392" width="30" height="24" rx="3" fill="#8a5a2b"/>
      <path d="M300 352 Q306 338 300 326 M330 352 Q336 338 330 326 M316 354 Q322 342 316 332" stroke="#ffffff55" stroke-width="3" fill="none" stroke-linecap="round"/>
      <circle cx="118" cy="452" r="7" fill="#e4572e"/><circle cx="134" cy="456" r="6" fill="#f2b134"/>
      <circle cx="520" cy="452" r="7" fill="#2a9d8f"/><circle cx="536" cy="456" r="6" fill="#ff8fa3"/>
    </g>
  `;
  const nodes = [
    node('moon', 556, 66, () => moon(), { r: 34 }),
    node('winA', 42, 180, () => window_(), { r: 26 }),
    node('winB', 84, 240, () => window_('#ffe9a8'), { r: 26 }),
    node('winC', 562, 170, () => window_(), { r: 26 }),
    node('winD', 606, 236, () => window_('#ffe9a8'), { r: 26 }),
    node('stallL', 128, 348, () => stall('#e4572e'), { s: 1.25, r: 52 }),
    node('stallR', 512, 348, () => stall('#2a9d8f'), { s: 1.25, r: 52 }),
    node('jar1', 96, 336, () => jar('#f2b134'), { r: 22 }),
    node('jar2', 128, 338, () => jar('#e4572e'), { r: 22 }),
    node('jar3', 160, 336, () => jar('#8ecae6'), { r: 22 }),
    node('jar4', 484, 336, () => jar('#95d5b2'), { r: 22 }),
    node('jar5', 516, 338, () => jar('#f2b134'), { r: 22 }),
    node('lantern1', 210, 196, () => lantern('#e4572e'), { r: 28 }),
    node('lantern2', 320, 208, () => lantern('#f2b134'), { r: 28 }),
    node('lantern3', 430, 196, () => lantern('#2a9d8f'), { r: 28 }),
    node('sign', 320, 282, () => signBoard('NOODLES'), { r: 34 }),
    node('cat', 262, 424, () => cat(), { s: 1.15, r: 28 }),
    node('pumpkin', 420, 432, () => pumpkin(), { r: 24 }),
    node('balloon', 356, 120, () => balloon('#ff8fa3'), { r: 26 }),
    node('umbrella', 196, 420, () => umbrella('#8ecae6'), { r: 30 }),
  ];
  return { backdrop, nodes };
}

function harborDusk() {
  const backdrop = `
    <rect width="640" height="480" fill="url(#skyDusk)"/>
    <circle cx="120" cy="150" r="34" fill="#ffb35c"/>
    <circle cx="120" cy="150" r="48" fill="#ffb35c" opacity="0.25"/>
    <path d="M0 268 L640 268 L640 480 L0 480 Z" fill="#2e6f8e"/>
    <path d="M0 268 L640 268 L640 284 L0 284 Z" fill="#3d8ab0"/>
    <g stroke="#bfe3f2" stroke-width="3" stroke-linecap="round" opacity="0.7">
      <path d="M60 330 L110 330 M200 372 L262 372 M420 336 L478 336 M520 392 L576 392 M120 420 L170 420 M330 430 L392 430"/>
    </g>
    <path d="M470 268 L640 268 L640 330 L520 330 L486 300 Z" fill="#5b4a5e"/>
    <path d="M0 452 L640 452 L640 480 L0 480 Z" fill="#7a5c48"/>
    <g fill="#5f4636"><rect x="30" y="452" width="10" height="28"/><rect x="300" y="452" width="10" height="28"/><rect x="560" y="452" width="10" height="28"/></g>
  `;
  const nodes = [
    node('lighthouse', 566, 206, () => lighthouse('#c0392b'), { s: 1.3, r: 46 }),
    node('boatA', 180, 318, () => boat('#7a4a2f'), { s: 1.2, r: 42 }),
    node('boatB', 392, 352, () => boat('#2a6f97'), { s: 0.95, r: 38 }),
    node('boatC', 96, 392, () => boat('#9b5de5'), { s: 0.8, r: 34 }),
    node('cloud1', 300, 84, () => cloud('#ffd9c0'), { r: 36 }),
    node('cloud2', 470, 130, () => cloud('#ffc4a3'), { s: 0.8, r: 32 }),
    node('bird1', 220, 120, () => bird(), { r: 22 }),
    node('bird2', 268, 96, () => bird(), { s: 0.8, r: 20 }),
    node('bird3', 368, 150, () => bird(), { s: 0.9, r: 20 }),
    node('cat', 150, 440, () => cat('#4a3728', '#8ecae6'), { r: 26 }),
    node('jar1', 430, 438, () => jar('#e4572e'), { r: 22 }),
    node('jar2', 462, 440, () => jar('#f2b134'), { r: 22 }),
    node('lantern1', 516, 408, () => lantern('#f2b134'), { r: 26 }),
    node('sign', 330, 432, () => signBoard('PIER 9', '#5b4232'), { r: 32 }),
    node('star1', 560, 60, () => star(7, '#fff3c4'), { r: 18 }),
  ];
  return { backdrop, nodes };
}

function teaGarden() {
  const backdrop = `
    <rect width="640" height="480" fill="url(#skyMorning)"/>
    <circle cx="90" cy="76" r="26" fill="#ffd166"/>
    <circle cx="90" cy="76" r="40" fill="#ffd166" opacity="0.25"/>
    <path d="M0 320 L640 320 L640 480 L0 480 Z" fill="#7fb069"/>
    <path d="M0 320 L640 320 L640 340 L0 340 Z" fill="#95c47e"/>
    <path d="M250 480 L300 340 L360 340 L430 480 Z" fill="#e8d8b8"/>
    <g fill="#6a9a58"><ellipse cx="80" cy="330" rx="90" ry="16"/><ellipse cx="560" cy="332" rx="90" ry="16"/></g>
    <rect x="230" y="392" width="190" height="14" rx="4" fill="#8a5a2b"/>
    <rect x="248" y="406" width="10" height="34" fill="#6b4632"/>
    <rect x="392" y="406" width="10" height="34" fill="#6b4632"/>
    <path d="M210 392 L440 392 L424 376 L226 376 Z" fill="#f4ead8"/>
    <g fill="#5a9367">
      <circle cx="180" cy="338" r="17"/><circle cx="470" cy="340" r="19"/>
      <circle cx="60" cy="392" r="14"/><circle cx="596" cy="394" r="15"/>
    </g>
    <g fill="#ffffff88">
      <ellipse cx="330" cy="404" rx="12" ry="4"/><ellipse cx="352" cy="428" rx="14" ry="4.4"/>
      <ellipse cx="372" cy="454" rx="16" ry="5"/>
    </g>
    <g>
      <ellipse cx="236" cy="196" rx="7" ry="4.4" fill="#c77dff" transform="rotate(-24 236 196)"/>
      <ellipse cx="248" cy="196" rx="7" ry="4.4" fill="#c77dff" transform="rotate(24 248 196)"/>
      <ellipse cx="412" cy="160" rx="6" ry="3.8" fill="#ff8fa3" transform="rotate(-24 412 160)"/>
      <ellipse cx="422" cy="160" rx="6" ry="3.8" fill="#ff8fa3" transform="rotate(24 422 160)"/>
    </g>
  `;
  const nodes = [
    node('treeL', 96, 270, () => tree('#5a9367'), { s: 1.5, r: 52 }),
    node('treeR', 548, 264, () => tree('#7fb069'), { s: 1.4, r: 50 }),
    node('treeM', 430, 292, () => tree('#95c47e'), { s: 0.95, r: 40 }),
    node('teapot', 290, 366, () => teapot('#c0392b'), { s: 1.15, r: 28 }),
    node('cup1', 336, 374, () => cup(), { r: 20 }),
    node('cup2', 368, 374, () => cup('#ffe9a8'), { r: 20 }),
    node('jar1', 392, 368, () => jar('#2a9d8f'), { s: 0.9, r: 20 }),
    node('bench', 140, 420, () => bench(), { s: 1.2, r: 40 }),
    node('cat', 508, 428, () => cat('#e8e3d8', '#33404f'), { r: 26 }),
    node('flower1', 196, 452, () => flower('#ff8fa3'), { r: 18 }),
    node('flower2', 238, 462, () => flower('#f2b134'), { r: 18 }),
    node('flower3', 452, 458, () => flower('#c77dff'), { r: 18 }),
    node('flower4', 560, 448, () => flower('#ff8fa3'), { r: 18 }),
    node('cloud1', 330, 80, () => cloud('#ffffff'), { r: 36 }),
    node('bird1', 470, 120, () => bird('#5a7a5e'), { r: 20 }),
    node('kite', 180, 130, () => kite('#e4572e'), { r: 30 }),
    node('sign', 322, 240, () => signBoard('TEA', '#5a9367'), { r: 30 }),
  ];
  return { backdrop, nodes };
}

function oldStation() {
  const backdrop = `
    <rect width="640" height="480" fill="url(#skyStation)"/>
    <path d="M0 90 L640 90 L640 480 L0 480 Z" fill="#4a4e69"/>
    <path d="M0 90 L640 90 L640 118 L0 118 Z" fill="#22223b"/>
    <g fill="#22223b"><rect x="40" y="118" width="14" height="220"/><rect x="586" y="118" width="14" height="220"/><rect x="313" y="118" width="14" height="220"/></g>
    <path d="M0 338 L640 338 L640 480 L0 480 Z" fill="#6d6875"/>
    <path d="M0 338 L640 338 L640 354 L0 354 Z" fill="#ffd166"/>
    <g stroke="#3a3a4a" stroke-width="4"><path d="M0 452 L640 452 M0 470 L640 470"/></g>
    <g fill="#3a3a4a">${[40, 130, 220, 310, 400, 490, 580].map((x) => `<rect x="${x}" y="448" width="16" height="26"/>`).join('')}</g>
    <g fill="#f2ead9" opacity="0.9">
      <rect x="90" y="140" width="70" height="46" rx="3"/><rect x="480" y="140" width="70" height="46" rx="3"/>
    </g>
    <text x="125" y="168" text-anchor="middle" font-family="Georgia, serif" font-size="13" fill="#22223b">NORTH</text>
    <text x="515" y="168" text-anchor="middle" font-family="Georgia, serif" font-size="13" fill="#22223b">SOUTH</text>
  `;
  const nodes = [
    node('train', 320, 300, () => trainCar('#9b2226'), { s: 1.7, r: 70 }),
    node('clock', 320, 150, () => clockFace(-50), { s: 1.2, r: 28 }),
    node('benchL', 110, 396, () => bench('#3a3a4a'), { s: 1.25, r: 42 }),
    node('benchR', 530, 396, () => bench('#3a3a4a'), { s: 1.25, r: 42 }),
    node('case1', 196, 416, () => suitcase('#e07b39'), { r: 26 }),
    node('case2', 448, 416, () => suitcase('#2a6f97'), { r: 26 }),
    node('case3', 478, 424, () => suitcase('#9b5de5'), { s: 0.85, r: 24 }),
    node('cat', 270, 424, () => cat('#22223b'), { r: 26 }),
    node('lantern1', 90, 240, () => lantern('#ffd166'), { r: 26 }),
    node('lantern2', 550, 240, () => lantern('#ffd166'), { r: 26 }),
    node('sign', 320, 208, () => signBoard('PLATFORM 3', '#22223b'), { r: 36 }),
    node('umbrella', 392, 420, () => umbrella('#c0392b'), { r: 28 }),
    node('jar1', 60, 424, () => jar('#95d5b2'), { r: 20 }),
  ];
  return { backdrop, nodes };
}

function festivalHill() {
  const backdrop = `
    <rect width="640" height="480" fill="url(#skyFestival)"/>
    ${starField(23, 20, 130)}
    <path d="M0 330 Q180 280 340 318 Q500 352 640 316 L640 480 L0 480 Z" fill="#5e503f"/>
    <path d="M0 330 Q180 280 340 318 Q500 352 640 316 L640 340 Q500 376 340 342 Q180 304 0 354 Z" fill="#7a6a4f"/>
    <path d="M0 180 Q160 230 320 196 Q480 162 640 210" stroke="#2c2440" stroke-width="2.4" fill="none"/>
    <g>${[40, 110, 180, 250, 320, 390, 460, 530, 600].map((x, i) => {
      const y = 186 + Math.sin(i * 1.1) * 14 + (i % 2) * 8;
      const cols = ['#e4572e', '#f2b134', '#2a9d8f', '#ff8fa3'];
      return `<path d="M${x - 11} ${y} L${x + 11} ${y} L${x} ${y + 20} Z" fill="${cols[i % 4]}"/>`;
    }).join('')}</g>
  `;
  const nodes = [
    node('moon', 92, 74, () => moon('#ffe9a8'), { s: 0.9, r: 32 }),
    node('treeL', 120, 330, () => tree('#b5651d'), { s: 1.45, r: 50 }),
    node('treeR', 530, 322, () => tree('#d97742'), { s: 1.35, r: 48 }),
    node('treeM', 330, 348, () => tree('#e07b39'), { s: 1.0, r: 42 }),
    node('lantern1', 200, 268, () => lantern('#e4572e'), { r: 26 }),
    node('lantern2', 320, 252, () => lantern('#f2b134'), { r: 26 }),
    node('lantern3', 440, 268, () => lantern('#ff8fa3'), { r: 26 }),
    node('pumpkin1', 180, 428, () => pumpkin(), { r: 24 }),
    node('pumpkin2', 224, 440, () => pumpkin('#d97742'), { s: 0.85, r: 22 }),
    node('pumpkin3', 470, 432, () => pumpkin(), { r: 24 }),
    node('cat', 386, 440, () => cat('#3a2b20', '#ffd166'), { r: 26 }),
    node('kite', 470, 120, () => kite('#2a9d8f'), { r: 30 }),
    node('balloon1', 250, 110, () => balloon('#c77dff'), { r: 24 }),
    node('balloon2', 292, 92, () => balloon('#ffd166'), { s: 0.85, r: 22 }),
    node('bench', 320, 430, () => bench('#4a3728'), { s: 1.15, r: 40 }),
    node('sign', 320, 392, () => signBoard('FESTIVAL', '#5e503f'), { r: 34 }),
    node('star1', 560, 70, () => star(8, '#fff3c4'), { r: 18 }),
    node('jar1', 96, 438, () => jar('#8ecae6'), { r: 20 }),
  ];
  return { backdrop, nodes };
}

export const LEVELS = [
  { id: 'market', title: 'Night Market Lane', subtitle: 'Lanterns, stalls and one very patient cat', timeLimit: 190, build: nightMarket },
  { id: 'harbor', title: 'Harbor at Dusk', subtitle: 'Boats coming home under a low sun', timeLimit: 185, build: harborDusk },
  { id: 'garden', title: 'Tea Garden Morning', subtitle: 'A quiet table, warm tea, busy bees', timeLimit: 175, build: teaGarden },
  { id: 'station', title: 'Old Station Platform', subtitle: 'The last train of the evening', timeLimit: 165, build: oldStation },
  { id: 'festival', title: 'Autumn Festival Hill', subtitle: 'Bunting, pumpkins and paper moons', timeLimit: 155, build: festivalHill },
];
