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
  const dist = player.speed * dt;
  if (input.up) player.y -= dist;
  if (input.down) player.y += dist;
  if (input.left) player.x -= dist;
  if (input.right) player.x += dist;

  player.x = clamp(player.x, player.r, bounds.w - player.r);
  player.y = clamp(player.y, player.r, bounds.h - player.r);
}
