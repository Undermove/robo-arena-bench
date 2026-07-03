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
  // TODO: return a unit vector in the same direction as `v`
  // (and { x: 0, y: 0 } for the zero vector).
  throw new Error('TODO: implement normalize');
}

/** Distance between two points. */
export function distance(a, b) {
  // TODO: return the Euclidean distance between points a and b.
  throw new Error('TODO: implement distance');
}

/** True when two circles overlap. */
export function circleCollision(a, b) {
  // TODO: return true when circles a {x,y,r} and b {x,y,r} overlap.
  throw new Error('TODO: implement circleCollision');
}
