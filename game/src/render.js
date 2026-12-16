// Turns a scene (backdrop + nodes) into one SVG panel, and draws the
// feedback layer: found rings, a hint pulse, a wrong-click cross and the
// mirrored cursor that links the two panels.

export const VIEW_W = 640;
export const VIEW_H = 480;

const DEFS = `
  <defs>
    <linearGradient id="skyNight" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#1d2440"/><stop offset="1" stop-color="#4a3350"/>
    </linearGradient>
    <linearGradient id="skyDusk" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#7a4a7e"/><stop offset="0.6" stop-color="#e07a5f"/><stop offset="1" stop-color="#f2b134"/>
    </linearGradient>
    <linearGradient id="skyMorning" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#a8d8ea"/><stop offset="1" stop-color="#eaf6fb"/>
    </linearGradient>
    <linearGradient id="skyStation" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2b2d42"/><stop offset="1" stop-color="#4a4e69"/>
    </linearGradient>
    <linearGradient id="skyFestival" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#232946"/><stop offset="1" stop-color="#5e503f"/>
    </linearGradient>
    <radialGradient id="lanternShade" cx="0.5" cy="0.4" r="0.8">
      <stop offset="0" stop-color="#ffffff" stop-opacity="0.35"/>
      <stop offset="1" stop-color="#000000" stop-opacity="0.18"/>
    </radialGradient>
  </defs>`;

function nodeSvg(n) {
  if (n.hidden) return '';
  const flip = n.flip ? ' scale(-1 1)' : '';
  return `<g transform="translate(${n.x} ${n.y})${flip} scale(${n.s})">${n.painter()}</g>`;
}

export function panelSvg(scene, nodes) {
  return `<svg viewBox="0 0 ${VIEW_W} ${VIEW_H}" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    ${DEFS}
    ${scene.backdrop}
    ${nodes.map(nodeSvg).join('')}
  </svg>`;
}

export function foundRing(hotspot, fresh) {
  const cls = fresh ? 'ring ring-fresh' : 'ring';
  return `<g class="${cls}" transform="translate(${hotspot.x} ${hotspot.y})">
    <circle r="${hotspot.r + 6}" fill="none" stroke="#ffd166" stroke-width="5"/>
    <circle r="${hotspot.r + 6}" fill="none" stroke="#fff7e0" stroke-width="1.6" stroke-dasharray="6 7"/>
    <g transform="translate(${hotspot.r - 2} ${-hotspot.r - 2})">
      <circle r="11" fill="#2a9d8f" stroke="#fff7e0" stroke-width="2.4"/>
      <path d="M-5 0 L-1.5 4 L5.5 -4" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
  </g>`;
}

export function feedbackSvg(state) {
  const parts = [];
  for (const h of state.hotspots) {
    if (state.found.has(h.id)) parts.push(foundRing(h, state.freshId === h.id));
  }
  if (state.hintSpot) {
    parts.push(`<g class="hint-pulse" transform="translate(${state.hintSpot.x} ${state.hintSpot.y})">
      <circle r="64" fill="#ffd166" opacity="0.16"/>
      <circle r="64" fill="none" stroke="#ffd166" stroke-width="3" stroke-dasharray="10 8"/>
      <circle r="46" fill="none" stroke="#fff7e0" stroke-width="2"/>
    </g>`);
  }
  if (state.wrongMark) {
    const w = state.wrongMark;
    parts.push(`<g class="wrong-x" transform="translate(${w.x} ${w.y})">
      <circle r="17" fill="#c0392b" opacity="0.92"/>
      <path d="M-7 -7 L7 7 M7 -7 L-7 7" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>
    </g>`);
  }
  if (state.mirror) {
    parts.push(`<g class="mirror-cursor" transform="translate(${state.mirror.x} ${state.mirror.y})">
      <circle r="15" fill="none" stroke="#ffffff" stroke-width="2" opacity="0.85"/>
      <circle r="2.4" fill="#ffffff"/>
    </g>`);
  }
  if (state.keyboardRing) {
    parts.push(`<g class="kbd-ring" transform="translate(${state.keyboardRing.x} ${state.keyboardRing.y})">
      <circle r="20" fill="none" stroke="#8ecae6" stroke-width="3"/>
      <circle r="2.4" fill="#8ecae6"/>
    </g>`);
  }
  return `<svg class="feedback" viewBox="0 0 ${VIEW_W} ${VIEW_H}" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${parts.join('')}</svg>`;
}

export function toSceneCoords(event, panelEl) {
  const rect = panelEl.getBoundingClientRect();
  const x = ((event.clientX - rect.left) / rect.width) * VIEW_W;
  const y = ((event.clientY - rect.top) / rect.height) * VIEW_H;
  return { x: Math.max(0, Math.min(VIEW_W, x)), y: Math.max(0, Math.min(VIEW_H, y)) };
}
