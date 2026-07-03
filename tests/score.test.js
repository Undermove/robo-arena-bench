import { describe, it, expect } from 'vitest';
import { Score } from '../src/score.js';

describe('score', () => {
  it('applies the combo multiplier on consecutive kills', () => {
    const s = new Score();
    expect(s.addKill()).toBe(100); // combo 1
    expect(s.addKill()).toBe(300); // combo 2 -> +200
    expect(s.addKill()).toBe(600); // combo 3 -> +300
    expect(s.combo).toBe(3);
  });

  it('resetCombo restarts the multiplier but keeps points', () => {
    const s = new Score();
    s.addKill();
    s.addKill();
    s.resetCombo();
    expect(s.combo).toBe(0);
    expect(s.addKill()).toBe(400); // back to combo 1 -> +100
  });

  it('tracks the best score', () => {
    const s = new Score();
    s.addKill();
    s.addKill();
    expect(s.best).toBe(300);
  });
});
