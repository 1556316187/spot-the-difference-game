// Boot: builds the game, paints both panels, wires buttons and input, and
// runs the animation loop that drives the countdown and feedback layer.

import { createGame, startLevel, tick, useHint } from './state.js';
import { panelSvg, feedbackSvg } from './render.js';
import { renderHud, renderOverlays, renderLevelButtons } from './hud.js';
import { attachInput } from './input.js';
import { applyShotParams } from './shots.js';
import { LEVELS } from './scenes.js';

const game = createGame();
const leftPanel = document.getElementById('panelLeft');
const rightPanel = document.getElementById('panelRight');
const leftArt = document.getElementById('artLeft');
const rightArt = document.getElementById('artRight');
const leftFb = document.getElementById('fbLeft');
const rightFb = document.getElementById('fbRight');

function paintPanels() {
  leftArt.innerHTML = panelSvg(game.scene, game.leftNodes);
  rightArt.innerHTML = panelSvg(game.scene, game.rightNodes);
}

function paintFeedback() {
  const leftState = { ...game, mirror: game.mirrorSide === 'left' ? game.mirror : null };
  const rightState = { ...game, mirror: game.mirrorSide === 'right' ? game.mirror : null };
  leftFb.innerHTML = feedbackSvg(leftState);
  rightFb.innerHTML = feedbackSvg(rightState);
}

function refresh() {
  paintFeedback();
  renderHud(game);
  renderOverlays(game);
}

function begin(levelIndex) {
  startLevel(game, levelIndex);
  paintPanels();
  refresh();
}

document.getElementById('hintBtn').addEventListener('click', () => { useHint(game); refresh(); });
document.getElementById('pauseBtn').addEventListener('click', () => { game.paused = !game.paused; refresh(); });
document.getElementById('restartBtn').addEventListener('click', () => begin(game.levelIndex));
document.getElementById('resumeBtn').addEventListener('click', () => { game.paused = false; refresh(); });
document.getElementById('nextLevelBtn').addEventListener('click', () => begin(game.levelIndex + 1));
document.getElementById('retryBtn').addEventListener('click', () => begin(game.levelIndex));
document.getElementById('playAgainBtn').addEventListener('click', () => {
  game.score = 0;
  game.levelResults = [];
  begin(0);
});
document.getElementById('menuBtn').addEventListener('click', () => {
  game.screen = 'start';
  renderLevelButtons(game, begin);
  refresh();
});

attachInput(game, { left: leftPanel, right: rightPanel }, refresh);

const shotMode = applyShotParams(game);
if (!shotMode) startLevel(game, 0);
if (game.screen === 'start') game.screen = 'start';
paintPanels();
renderLevelButtons(game, begin);
if (!shotMode) game.screen = 'start';
refresh();

let lastFrame = performance.now();
function loop(now) {
  const dt = Math.min(0.1, (now - lastFrame) / 1000);
  lastFrame = now;
  if (!game.shotMode) {
    const before = game.screen;
    tick(game, dt, now);
    if (game.screen !== before) refresh();
    else { paintFeedback(); renderHud(game); }
  }
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

export { game, LEVELS };
