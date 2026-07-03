import { describe, it, expect } from 'vitest';
import { spawnWave, updateEnemies } from '../src/enemy.js';

const bounds = { w: 800, h: 600 };

describe('enemy', () => {
  it('wave N has 3*N enemies', () => {
    expect(spawnWave(1, bounds)).toHaveLength(3);
    expect(spawnWave(3, bounds)).toHaveLength(9);
  });

  it('enemy hp scales with the wave', () => {
    for (const e of spawnWave(2, bounds)) {
      expect(e.hp).toBe(3);
    }
  });

  it('enemies spawn inside the arena', () => {
    for (const e of spawnWave(4, bounds)) {
      expect(e.x).toBeGreaterThanOrEqual(0);
      expect(e.x).toBeLessThanOrEqual(bounds.w);
      expect(e.y).toBeGreaterThanOrEqual(0);
      expect(e.y).toBeLessThanOrEqual(bounds.h);
    }
  });

  it('enemies move toward the target', () => {
    const target = { x: 400, y: 300 };
    const [e] = spawnWave(1, bounds);
    const before = Math.hypot(e.x - target.x, e.y - target.y);
    updateEnemies([e], target, 0.5);
    const after = Math.hypot(e.x - target.x, e.y - target.y);
    expect(after).toBeLessThan(before);
  });
});
