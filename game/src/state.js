// Game state and rules: level setup, marking a spot, scoring with combos,
// hints, the countdown, and level / game completion.

import { LEVELS } from './scenes.js';
import { DIFFERENCES, applyDifferences } from './differences.js';
import { playFind, playMiss, playHint, playTick, playClear, playTimeUp } from './audio.js';

export const HINTS_PER_LEVEL = 3;
export const MISS_TIME_PENALTY = 5;
export const HINT_SCORE_COST = 150;
export const COMBO_WINDOW_MS = 9000;

export function createGame() {
  return {
    screen: 'start',
    levelIndex: 0,
    scene: null,
    leftNodes: [],
    rightNodes: [],
    hotspots: [],
    found: new Set(),
    freshId: null,
    wrongMark: null,
    hintSpot: null,
    mirror: null,
    keyboardRing: null,
    score: 0,
    levelScore: 0,
    combo: 0,
    lastFindAt: 0,
    mistakes: 0,
    hintsLeft: HINTS_PER_LEVEL,
    timeLeft: 0,
    timeLimit: 0,
    paused: false,
    lastTickSecond: -1,
    stars: 0,
    levelResults: [],
    message: '',
    messageKind: 'info',
  };
}

export function startLevel(game, levelIndex, now = performance.now()) {
  const level = LEVELS[levelIndex];
  const scene = level.build();
  const { rightNodes, hotspots } = applyDifferences(scene.nodes, DIFFERENCES[level.id]);
  game.levelIndex = levelIndex;
  game.scene = scene;
  game.leftNodes = scene.nodes;
  game.rightNodes = rightNodes;
  game.hotspots = hotspots;
  game.found = new Set();
  game.freshId = null;
  game.wrongMark = null;
  game.hintSpot = null;
  game.mirror = null;
  game.keyboardRing = null;
  game.levelScore = 0;
  game.combo = 0;
  game.lastFindAt = 0;
  game.mistakes = 0;
  game.hintsLeft = HINTS_PER_LEVEL;
  game.timeLimit = level.timeLimit;
  game.timeLeft = level.timeLimit;
  game.paused = false;
  game.lastTickSecond = -1;
  game.screen = 'play';
  game.message = `Find ${hotspots.length} differences`;
  game.messageKind = 'info';
  game.levelStartedAt = now;
  return game;
}

export function remaining(game) {
  return game.hotspots.length - game.found.size;
}

export function markSpot(game, point, now = performance.now()) {
  if (game.screen !== 'play' || game.paused) return 'ignored';
  const hit = game.hotspots.find((h) => {
    if (game.found.has(h.id)) return false;
    const dx = point.x - h.x;
    const dy = point.y - h.y;
    return dx * dx + dy * dy <= h.r * h.r;
  });
  if (!hit) {
    game.mistakes += 1;
    game.combo = 0;
    game.timeLeft = Math.max(0, game.timeLeft - MISS_TIME_PENALTY);
    game.wrongMark = { x: point.x, y: point.y, until: now + 650 };
    game.message = `Not there — ${MISS_TIME_PENALTY} seconds lost`;
    game.messageKind = 'bad';
    playMiss();
    return 'miss';
  }
  game.found.add(hit.id);
  game.freshId = hit.id;
  game.hintSpot = null;
  game.combo = now - game.lastFindAt <= COMBO_WINDOW_MS ? game.combo + 1 : 1;
  game.lastFindAt = now;
  const gained = 100 + (game.combo - 1) * 40 + Math.round(game.timeLeft / 6);
  game.levelScore += gained;
  game.score += gained;
  game.message = `${hit.label}  +${gained}${game.combo > 1 ? `  ·  combo ×${game.combo}` : ''}`;
  game.messageKind = 'good';
  playFind(game.combo);
  if (remaining(game) === 0) finishLevel(game);
  return 'found';
}

export function useHint(game, rng = Math.random) {
  if (game.screen !== 'play' || game.paused) return false;
  if (game.hintsLeft <= 0) {
    game.message = 'No hints left on this level';
    game.messageKind = 'bad';
    return false;
  }
  const unfound = game.hotspots.filter((h) => !game.found.has(h.id));
  if (unfound.length === 0) return false;
  const spot = unfound[Math.floor(rng() * unfound.length)];
  game.hintSpot = { x: spot.x, y: spot.y, id: spot.id };
  game.hintsLeft -= 1;
  game.combo = 0;
  const cost = Math.min(HINT_SCORE_COST, game.levelScore);
  game.levelScore -= cost;
  game.score -= cost;
  game.message = `Hint: look inside the dashed circle  (−${cost})`;
  game.messageKind = 'info';
  playHint();
  return true;
}

export function tick(game, dtSeconds, now = performance.now()) {
  if (game.wrongMark && now > game.wrongMark.until) game.wrongMark = null;
  if (game.screen !== 'play' || game.paused) return;
  game.timeLeft -= dtSeconds;
  const whole = Math.ceil(game.timeLeft);
  if (whole <= 10 && whole >= 0 && whole !== game.lastTickSecond) {
    game.lastTickSecond = whole;
    playTick();
  }
  if (game.timeLeft <= 0) {
    game.timeLeft = 0;
    game.screen = 'timeup';
    game.message = 'Time up';
    playTimeUp();
  }
}

function finishLevel(game) {
  const timeBonus = Math.round(game.timeLeft) * 5;
  game.levelScore += timeBonus;
  game.score += timeBonus;
  const cleanRun = game.mistakes === 0;
  game.stars = cleanRun && game.timeLeft > game.timeLimit * 0.3 ? 3 : game.mistakes <= 3 ? 2 : 1;
  game.levelResults[game.levelIndex] = {
    stars: game.stars,
    score: game.levelScore,
    mistakes: game.mistakes,
    timeLeft: Math.round(game.timeLeft),
  };
  game.screen = game.levelIndex + 1 >= LEVELS.length ? 'gameclear' : 'levelclear';
  playClear();
}

export function totalStars(game) {
  return game.levelResults.reduce((sum, r) => sum + (r ? r.stars : 0), 0);
}
