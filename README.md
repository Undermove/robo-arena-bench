# Robo Arena

A small top-down robot arena game (vanilla JS + Canvas, Vite + Vitest + Playwright).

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
  physics.js   vector math + collisions
  player.js    player movement
  enemy.js     wave spawning + AI
  score.js     score + combo multiplier
  render.js    canvas drawing
  game.js      wires it all together
  main.js      browser entry point
tests/         unit tests (Vitest)
e2e/           visual tests (Playwright)
```
