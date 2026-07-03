// 2D vector helpers used across the game and covered by unit tests.
// A vector is a plain object { x, y }. A circle is { x, y, r }.

/** Euclidean length of a vector. */
export function length(v) {
  return Math.hypot(v.x, v.y);
}

/** Clamp a number into the [min, max] range. */
export function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

/**
 * Return a unit vector pointing the same direction as `v`.
 * The zero vector maps to { x: 0, y: 0 }.
 */
export function normalize(v) {
  const len = Math.hypot(v.x, v.y);
  if (len === 0) return { x: 0, y: 0 };
  return { x: v.x / len, y: v.y / len };
}

/** Distance between two points. */
export function distance(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

/** True when two circles overlap. */
export function circleCollision(a, b) {
  return distance(a, b) < a.r + b.r;
}
