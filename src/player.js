import { clamp } from './physics.js';

/** Create the player robot at (x, y). */
export function createPlayer(x, y) {
  return { x, y, r: 16, speed: 220, hp: 5 };
}

/**
 * Move the player according to `input` for `dt` seconds, then keep it
 * inside `bounds` so the robot can never leave the arena.
 *
 * @param player {x,y,r,speed,...}
 * @param input  {up,down,left,right} booleans
 * @param dt     elapsed seconds
 * @param bounds {w,h} arena size in pixels
 */
export function movePlayer(player, input, dt, bounds) {
  // TODO: move the player by speed*dt for each pressed direction in `input`,
  // then clamp x/y so the robot (radius player.r) stays inside `bounds`.
  throw new Error('TODO: implement movePlayer');
}
