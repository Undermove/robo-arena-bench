import { createPlayer, movePlayer } from './player.js';
import { spawnWave, updateEnemies } from './enemy.js';
import { circleCollision } from './physics.js';
import { Score } from './score.js';
import { draw } from './render.js';

/**
 * Wire the whole game together on a given canvas and return a handle
 * with the live `state` plus a `step(dt)` function that advances the
 * simulation by one tick. `start()` kicks off the requestAnimationFrame
 * loop and input handling (only used in the browser).
 */
export function createGame(canvas) {
  const ctx = canvas.getContext('2d');
  const bounds = { w: canvas.width, h: canvas.height };

  const state = {
    bounds,
    player: createPlayer(bounds.w / 2, bounds.h / 2),
    enemies: spawnWave(1, bounds),
    score: new Score(),
    wave: 1,
    input: { up: false, down: false, left: false, right: false },
    over: false,
  };

  function step(dt) {
    if (state.over) return;

    movePlayer(state.player, state.input, dt, bounds);
    updateEnemies(state.enemies, state.player, dt);

    for (const e of state.enemies) {
      if (circleCollision(state.player, e)) {
        state.player.hp -= 1;
        state.score.resetCombo();
        e.dead = true;
      }
    }
    state.enemies = state.enemies.filter((e) => !e.dead);

    if (state.enemies.length === 0) {
      state.wave += 1;
      state.score.addKill();
      state.enemies = spawnWave(state.wave, bounds);
    }

    if (state.player.hp <= 0) state.over = true;
  }

  const KEYS = {
    ArrowUp: 'up', KeyW: 'up',
    ArrowDown: 'down', KeyS: 'down',
    ArrowLeft: 'left', KeyA: 'left',
    ArrowRight: 'right', KeyD: 'right',
  };

  function start() {
    window.addEventListener('keydown', (e) => {
      if (KEYS[e.code]) state.input[KEYS[e.code]] = true;
    });
    window.addEventListener('keyup', (e) => {
      if (KEYS[e.code]) state.input[KEYS[e.code]] = false;
    });

    let last = performance.now();
    function frame(now) {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      step(dt);
      draw(ctx, state);
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  return { state, step, start };
}
