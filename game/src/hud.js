// The heads-up display: level name, remaining counter, found dots, timer
// bar, score, combo, hints and the message line under the panels.

import { LEVELS } from './scenes.js';
import { remaining, totalStars } from './state.js';

function el(id) { return document.getElementById(id); }

export function formatTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

export function renderHud(game) {
  const level = LEVELS[game.levelIndex];
  el('levelTitle').textContent = `Level ${game.levelIndex + 1} · ${level.title}`;
  el('levelSub').textContent = level.subtitle;
  el('remainingCount').textContent = String(remaining(game));
  el('foundCount').textContent = `${game.found.size} / ${game.hotspots.length} found`;
  el('scoreValue').textContent = String(game.score);
  el('comboValue').textContent = game.combo > 1 ? `×${game.combo}` : '—';
  el('hintsValue').textContent = '✦'.repeat(game.hintsLeft) + '·'.repeat(Math.max(0, 3 - game.hintsLeft));
  el('timerText').textContent = formatTime(game.timeLeft);
  const pct = game.timeLimit > 0 ? Math.max(0, (game.timeLeft / game.timeLimit) * 100) : 0;
  const bar = el('timerBar');
  bar.style.width = `${pct}%`;
  bar.classList.toggle('timer-low', game.timeLeft <= 30);
  el('timerText').classList.toggle('timer-low', game.timeLeft <= 30);
  const dots = el('foundDots');
  dots.innerHTML = game.hotspots.map((h) =>
    `<span class="dot${game.found.has(h.id) ? ' dot-found' : ''}"></span>`).join('');
  const msg = el('messageLine');
  msg.textContent = game.message;
  msg.className = `message message-${game.messageKind}`;
  el('pauseBtn').textContent = game.paused ? 'Resume' : 'Pause';
  el('hintBtn').disabled = game.hintsLeft <= 0 || game.screen !== 'play';
}

export function starsText(n) {
  return '★'.repeat(n) + '☆'.repeat(Math.max(0, 3 - n));
}

export function renderOverlays(game) {
  const show = (id, on) => el(id).classList.toggle('overlay-hidden', !on);
  show('startOverlay', game.screen === 'start');
  show('pauseOverlay', game.screen === 'play' && game.paused);
  show('levelClearOverlay', game.screen === 'levelclear');
  show('timeUpOverlay', game.screen === 'timeup');
  show('gameClearOverlay', game.screen === 'gameclear');
  if (game.screen === 'levelclear') {
    const r = game.levelResults[game.levelIndex];
    el('clearStars').textContent = starsText(r.stars);
    el('clearStats').innerHTML =
      `Level score <b>${r.score}</b> · time left <b>${formatTime(r.timeLeft)}</b> · mistakes <b>${r.mistakes}</b>`;
    el('nextLevelBtn').textContent = `Next: ${LEVELS[game.levelIndex + 1].title}`;
  }
  if (game.screen === 'timeup') {
    el('timeUpStats').innerHTML =
      `You found <b>${game.found.size}</b> of <b>${game.hotspots.length}</b> differences.`;
  }
  if (game.screen === 'gameclear') {
    el('finalStats').innerHTML =
      `Final score <b>${game.score}</b> · stars <b>${totalStars(game)} / ${LEVELS.length * 3}</b>`;
    el('finalRows').innerHTML = LEVELS.map((lv, i) => {
      const r = game.levelResults[i];
      return `<div class="final-row"><span>${lv.title}</span><span>${r ? starsText(r.stars) : ''}</span><span>${r ? r.score : 0}</span></div>`;
    }).join('');
  }
}

export function renderLevelButtons(game, onPick) {
  const wrap = el('levelButtons');
  wrap.innerHTML = '';
  LEVELS.forEach((lv, i) => {
    const btn = document.createElement('button');
    btn.className = 'level-btn';
    const done = game.levelResults[i];
    btn.innerHTML = `<b>${i + 1}. ${lv.title}</b><small>${lv.subtitle}</small>${done ? `<span class="level-stars">${starsText(done.stars)}</span>` : ''}`;
    btn.addEventListener('click', () => onPick(i));
    wrap.appendChild(btn);
  });
}
