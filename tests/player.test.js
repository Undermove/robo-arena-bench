import { describe, it, expect } from 'vitest';
import { createPlayer, movePlayer } from '../src/player.js';

const bounds = { w: 800, h: 600 };

describe('player', () => {
  it('moves right at its speed', () => {
    const p = createPlayer(400, 300);
    movePlayer(p, { right: true }, 0.1, bounds);
    expect(p.x).toBeCloseTo(400 + p.speed * 0.1, 6);
    expect(p.y).toBe(300);
  });

  it('is clamped inside the arena', () => {
    const p = createPlayer(bounds.w - 4, 300);
    movePlayer(p, { right: true }, 1, bounds);
    expect(p.x).toBe(bounds.w - p.r);
  });

  it('does not move without input', () => {
    const p = createPlayer(100, 100);
    movePlayer(p, {}, 0.5, bounds);
    expect(p).toMatchObject({ x: 100, y: 100 });
  });
});
