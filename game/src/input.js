// Mouse and keyboard input. Clicking either panel marks a spot; hovering
// shows a mirrored ring on the twin panel. Arrow keys (or WASD) move a
// keyboard ring, Enter marks it, H asks for a hint, P pauses, M mutes.

import { toSceneCoords, VIEW_W, VIEW_H } from './render.js';
import { markSpot, useHint } from './state.js';
import { setMuted, isMuted } from './audio.js';

const KEY_STEP = 14;

export function attachInput(game, panels, refresh) {
  const { left, right } = panels;

  function onMove(event, panelEl, otherSide) {
    const point = toSceneCoords(event, panelEl);
    game.mirror = point;
    game.mirrorSide = otherSide;
    refresh();
  }
  function onLeave() {
    game.mirror = null;
    refresh();
  }
  function onClick(event, panelEl) {
    const point = toSceneCoords(event, panelEl);
    markSpot(game, point);
    refresh();
  }

  left.addEventListener('mousemove', (e) => onMove(e, left, 'right'));
  right.addEventListener('mousemove', (e) => onMove(e, right, 'left'));
  left.addEventListener('mouseleave', onLeave);
  right.addEventListener('mouseleave', onLeave);
  left.addEventListener('click', (e) => onClick(e, left));
  right.addEventListener('click', (e) => onClick(e, right));

  window.addEventListener('keydown', (event) => {
    if (game.screen !== 'play') return;
    const key = event.key.toLowerCase();
    const ring = game.keyboardRing ?? { x: VIEW_W / 2, y: VIEW_H / 2 };
    let handled = true;
    if (key === 'arrowleft' || key === 'a') ring.x -= KEY_STEP;
    else if (key === 'arrowright' || key === 'd') ring.x += KEY_STEP;
    else if (key === 'arrowup' || key === 'w') ring.y -= KEY_STEP;
    else if (key === 'arrowdown' || key === 's') ring.y += KEY_STEP;
    else if (key === 'enter' || key === ' ') {
      if (game.keyboardRing) markSpot(game, { ...game.keyboardRing });
    } else if (key === 'h') useHint(game);
    else if (key === 'p') game.paused = !game.paused;
    else if (key === 'm') setMuted(!isMuted());
    else handled = false;
    if (handled) {
      ring.x = Math.max(8, Math.min(VIEW_W - 8, ring.x));
      ring.y = Math.max(8, Math.min(VIEW_H - 8, ring.y));
      if (['arrowleft', 'arrowright', 'arrowup', 'arrowdown', 'a', 'd', 'w', 's'].includes(key)) {
        game.keyboardRing = ring;
      }
      event.preventDefault();
      refresh();
    }
  });
}
