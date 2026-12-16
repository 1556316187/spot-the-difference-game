// Deterministic pseudo-random helpers. Scenes are seeded so both panels
// share identical decoration placement and screenshots are reproducible.

export function makeRng(seed) {
  let state = (seed >>> 0) || 1;
  return function next() {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    state >>>= 0;
    return state / 4294967296;
  };
}

export function range(rng, low, high) {
  return low + rng() * (high - low);
}

export function pick(rng, list) {
  return list[Math.floor(rng() * list.length) % list.length];
}

export function scatter(rng, count, box) {
  const points = [];
  for (let i = 0; i < count; i += 1) {
    points.push({
      x: range(rng, box.x, box.x + box.w),
      y: range(rng, box.y, box.y + box.h),
      s: range(rng, box.sMin ?? 0.7, box.sMax ?? 1.2),
    });
  }
  return points;
}
