// The differences planted in each level. A mutation changes one node on the
// right panel only: repaint it, hide it, shift it, resize it, flip it, or
// add a piece the left panel does not have. Every mutation yields a hotspot
// (centre + radius) the player can click on either panel.

import {
  lantern, star, moon, cloud, tree, cat, boat, lighthouse, stall, jar,
  teapot, cup, suitcase, clockFace, kite, pumpkin, flower, signBoard,
  window_, bird, umbrella, balloon, trainCar,
} from './art.js';

function repaint(nodeId, painter, label) {
  return { node: nodeId, kind: 'repaint', painter, label };
}
function hide(nodeId, label) {
  return { node: nodeId, kind: 'hide', label };
}
function shift(nodeId, dx, dy, label) {
  return { node: nodeId, kind: 'shift', dx, dy, label };
}
function resize(nodeId, factor, label) {
  return { node: nodeId, kind: 'resize', factor, label };
}
function flip(nodeId, label) {
  return { node: nodeId, kind: 'flip', label };
}
function add(id, x, y, painter, r, label) {
  return { node: id, kind: 'add', x, y, painter, r, label };
}

export const DIFFERENCES = {
  market: [
    repaint('lantern2', () => lantern('#e4572e'), 'The middle lantern changed colour'),
    hide('cat', 'The cat slipped away'),
    repaint('jar2', () => jar('#95d5b2'), 'A jar on the left stall changed colour'),
    shift('balloon', 34, -12, 'The balloon drifted'),
    repaint('winC', () => window_('#3a4a6b'), 'A window went dark'),
    resize('moon', 0.78, 'The moon shrank'),
    repaint('sign', () => signBoard('TEA'), 'The stall sign was repainted'),
    add('extraStar', 150, 70, () => star(7, '#fff3c4'), 18, 'A new star appeared'),
  ],
  harbor: [
    repaint('lighthouse', () => lighthouse('#2a6f97'), 'The lighthouse bands changed colour'),
    flip('boatA', 'The big boat turned around'),
    hide('bird2', 'A bird flew off'),
    shift('boatB', -30, 8, 'A boat drifted closer'),
    repaint('cat', () => cat('#e8e3d8', '#c0392b'), 'The pier cat is a different cat'),
    resize('cloud1', 0.72, 'A cloud thinned out'),
    repaint('sign', () => signBoard('PIER 8', '#5b4232'), 'The pier number changed'),
    hide('star1', 'The evening star set early'),
    add('extraJar', 494, 440, () => jar('#8ecae6'), 20, 'An extra jar on the pier'),
  ],
  garden: [
    repaint('teapot', () => teapot('#2a9d8f'), 'The teapot changed colour'),
    hide('cup2', 'One cup was cleared away'),
    repaint('flower3', () => flower('#ff8fa3'), 'A flower changed colour'),
    shift('kite', -36, 14, 'The kite dipped'),
    resize('treeM', 1.3, 'The small tree grew'),
    hide('bird1', 'The bird left the garden'),
    repaint('cat', () => cat('#2e2a3a', '#ffd166'), 'A different cat is napping'),
    repaint('sign', () => signBoard('CAKE', '#5a9367'), 'The garden sign changed'),
    add('extraCup', 252, 376, () => cup('#c77dff'), 18, 'An extra cup appeared'),
    flip('bench', 'The bench was turned around'),
  ],
  station: [
    repaint('clock', () => clockFace(140), 'The station clock shows another time'),
    repaint('train', () => trainCar('#2a6f97'), 'The train was repainted'),
    hide('case3', 'A suitcase was taken away'),
    shift('cat', 40, 0, 'The station cat moved along'),
    repaint('lantern1', () => lantern('#ff8fa3'), 'A platform lantern changed colour'),
    repaint('sign', () => signBoard('PLATFORM 5', '#22223b'), 'The platform number changed'),
    flip('umbrella', 'The umbrella flipped'),
    resize('case1', 0.75, 'A suitcase shrank'),
    hide('jar1', 'The jar by the bench is gone'),
    add('extraBalloon', 160, 210, () => balloon('#ffd166'), 22, 'A balloon escaped onto the platform'),
  ],
  festival: [
    repaint('lantern3', () => lantern('#2a9d8f'), 'A festival lantern changed colour'),
    hide('pumpkin2', 'A pumpkin rolled away'),
    shift('kite', 30, 18, 'The kite swung across'),
    repaint('treeR', () => tree('#5a9367'), 'One tree stayed green'),
    resize('moon', 1.22, 'The paper moon grew'),
    flip('cat', 'The cat turned to face the other way'),
    repaint('balloon1', () => balloon('#e4572e'), 'A balloon changed colour'),
    hide('star1', 'A star hid behind the hill'),
    repaint('sign', () => signBoard('HARVEST', '#5e503f'), 'The festival sign changed'),
    add('extraPumpkin', 540, 444, () => pumpkin('#e07b39'), 22, 'An extra pumpkin joined the row'),
    shift('jar1', 26, -6, 'The jar was nudged'),
    repaint('lantern1', () => lantern('#c77dff'), 'A lantern changed colour'),
  ],
};

export function applyDifferences(nodes, diffs) {
  const byId = new Map(nodes.map((n) => [n.id, { ...n }]));
  const hotspots = [];
  for (const diff of diffs) {
    if (diff.kind === 'add') {
      const added = { id: diff.node, x: diff.x, y: diff.y, s: 1, flip: false, r: diff.r, painter: diff.painter };
      byId.set(diff.node, added);
      hotspots.push({ id: diff.node, x: diff.x, y: diff.y, r: diff.r, label: diff.label });
      continue;
    }
    const target = byId.get(diff.node);
    if (!target) continue;
    const base = nodes.find((n) => n.id === diff.node);
    if (diff.kind === 'repaint') target.painter = diff.painter;
    if (diff.kind === 'hide') target.hidden = true;
    if (diff.kind === 'shift') { target.x += diff.dx; target.y += diff.dy; }
    if (diff.kind === 'resize') target.s = base.s * diff.factor;
    if (diff.kind === 'flip') target.flip = !base.flip;
    hotspots.push({
      id: diff.node,
      x: (base.x + target.x) / 2,
      y: (base.y + target.y) / 2,
      r: Math.max(base.r, target.r) + Math.abs(target.x - base.x) / 2,
      label: diff.label,
    });
  }
  return { rightNodes: [...byId.values()], hotspots };
}
