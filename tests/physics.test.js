import { describe, it, expect } from 'vitest';
import { length, clamp, normalize, distance, circleCollision } from '../src/physics.js';

describe('physics', () => {
  it('length of a 3-4-5 triangle is 5', () => {
    expect(length({ x: 3, y: 4 })).toBe(5);
  });

  it('clamp keeps a value in range', () => {
    expect(clamp(12, 0, 10)).toBe(10);
    expect(clamp(-3, 0, 10)).toBe(0);
    expect(clamp(5, 0, 10)).toBe(5);
  });

  it('normalize returns a unit vector', () => {
    const u = normalize({ x: 3, y: 4 });
    expect(u.x).toBeCloseTo(0.6, 6);
    expect(u.y).toBeCloseTo(0.8, 6);
    expect(length(u)).toBeCloseTo(1, 6);
  });

  it('normalize of the zero vector is the zero vector', () => {
    expect(normalize({ x: 0, y: 0 })).toEqual({ x: 0, y: 0 });
  });

  it('distance between two points', () => {
    expect(distance({ x: 0, y: 0 }, { x: 6, y: 8 })).toBe(10);
  });

  it('circleCollision detects overlap and gap', () => {
    const a = { x: 0, y: 0, r: 10 };
    expect(circleCollision(a, { x: 5, y: 0, r: 10 })).toBe(true);
    expect(circleCollision(a, { x: 40, y: 0, r: 10 })).toBe(false);
  });
});
