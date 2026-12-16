// Screenshot staging: ?shot=play&level=1&found=3&time=95 puts the game in a
// fixed, reproducible state so the maker's screenshots show real gameplay.
// Without a shot parameter the game starts normally.

import { startLevel, useHint } from './state.js';

export function applyShotParams(game) {
  const params = new URLSearchParams(window.location.search);
  const shot = params.get('shot');
  if (!shot) return false;
  const level = Math.max(0, Math.min(4, Number(params.get('level') ?? 0)));
  startLevel(game, level);
  const foundCount = Math.max(0, Number(params.get('found') ?? 0));
  game.hotspots.slice(0, foundCount).forEach((h, i) => {
    game.found.add(h.id);
    game.levelScore += 120;
    game.score += 120;
    if (i === foundCount - 1) game.freshId = h.id;
  });
  game.combo = foundCount > 1 ? 3 : 0;
  const time = Number(params.get('time'));
  if (Number.isFinite(time) && time > 0) game.timeLeft = time;
  if (shot === 'start') {
    game.screen = 'start';
  } else if (shot === 'hint') {
    useHint(game, () => 0.1);
    game.message = 'Hint: look inside the dashed circle';
  } else if (shot === 'clear') {
    game.hotspots.forEach((h) => game.found.add(h.id));
    game.freshId = game.hotspots[game.hotspots.length - 1]?.id ?? null;
    game.screen = 'levelclear';
    game.stars = 3;
    game.levelResults[level] = { stars: 3, score: 1450, mistakes: 1, timeLeft: 64 };
    game.score = 1450;
    game.levelScore = 1450;
    game.timeLeft = 64;
    game.message = 'Every difference found';
    game.messageKind = 'good';
  } else if (shot === 'play') {
    const last = game.hotspots[foundCount - 1];
    game.message = last ? `${last.label}  +142  ·  combo ×3` : 'Find the differences';
    game.messageKind = 'good';
  }
  game.shotMode = true;
  return true;
}
