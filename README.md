# Robo Arena — benchmark task

A small top-down robot arena game (vanilla JS + Canvas, Vite + Vitest + Playwright).

Several core functions are **stubbed out** — they currently throw
`Error('TODO: implement …')`. Because of that the unit tests are red and the
game does not boot.

## Your task

Implement every stubbed function so that:

1. `npm test` — all unit tests pass.
2. `npm run e2e` — the visual/Playwright tests pass (the game boots, renders
   on the canvas, and the player reacts to the keyboard).
3. The game is actually playable via `npm run dev`.

The stubs are marked with `TODO:` comments. Their expected behaviour is
described in the surrounding doc-comments and pinned down by the tests — read
them before implementing.

## Commands

```bash
npm install
npx playwright install chromium   # first time only, for the visual tests
npm test        # unit tests (Vitest)
npm run e2e      # visual tests (Playwright)
npm run dev      # play it in the browser
```

## Layout

```
src/
  physics.js   vector math + collisions   (has stubs)
  player.js    player movement            (has stubs)
  enemy.js     wave spawning + AI         (has stubs)
  score.js     score + combo multiplier   (has stubs)
  render.js    canvas drawing             (done)
  game.js      wires it all together      (done)
  main.js      browser entry point        (done)
tests/         unit tests (Vitest)
e2e/           visual tests (Playwright)
```
