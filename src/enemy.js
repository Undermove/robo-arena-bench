import { normalize } from './physics.js';

/**
 * Build a wave of enemy robots for the given wave number.
 * Enemies are placed evenly on a ring centred in the arena so that
 * spawning is fully deterministic (no randomness -> testable).
 *
 * Rules:
 *   - number of enemies = wave * 3
 *   - each enemy hp      = 1 + wave
 *   - each enemy sits on a circle of radius min(w, h) / 2 - 24 around the centre
 *
 * @param wave   1-based wave number
 * @param bounds {w,h} arena size
 * @returns array of enemies { x, y, r, hp, speed }
 */
export function spawnWave(wave, bounds) {
  const count = wave * 3;
  const cx = bounds.w / 2;
  const cy = bounds.h / 2;
  const radius = Math.min(bounds.w, bounds.h) / 2 - 24;

  const enemies = [];
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2;
    enemies.push({
      x: cx + Math.cos(angle) * radius,
      y: cy + Math.sin(angle) * radius,
      r: 14,
      hp: 1 + wave,
      speed: 60,
    });
  }
  return enemies;
}

/** Move every enemy toward `target` for `dt` seconds. */
export function updateEnemies(enemies, target, dt) {
  for (const e of enemies) {
    const dir = normalize({ x: target.x - e.x, y: target.y - e.y });
    e.x += dir.x * e.speed * dt;
    e.y += dir.y * e.speed * dt;
  }
}
