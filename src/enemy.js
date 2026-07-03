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
  // TODO: return wave*3 enemies placed evenly on a ring around the arena
  // centre (radius min(w,h)/2 - 24), each with r:14, hp:1+wave, speed:60.
  throw new Error('TODO: implement spawnWave');
}

/** Move every enemy toward `target` for `dt` seconds. */
export function updateEnemies(enemies, target, dt) {
  for (const e of enemies) {
    const dir = normalize({ x: target.x - e.x, y: target.y - e.y });
    e.x += dir.x * e.speed * dt;
    e.y += dir.y * e.speed * dt;
  }
}
