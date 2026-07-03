import { test, expect } from '@playwright/test';

test('game boots and renders on the canvas', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));

  await page.goto('/');

  // The game signals readiness once createGame() succeeds.
  await page.waitForFunction(() => window.__gameReady === true, { timeout: 5000 });

  // No uncaught errors while booting (a stubbed function would throw here).
  expect(errors, `page errors: ${errors.join(' | ')}`).toHaveLength(0);

  // The canvas must not be blank — at least the player is drawn. Poll a few
  // animation frames so we do not race the very first paint.
  await page.waitForFunction(() => {
    const canvas = document.getElementById('game');
    const ctx = canvas.getContext('2d');
    const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < data.length; i += 4) {
      // any non-background, non-transparent pixel
      if (data[i + 3] > 0 && (data[i] > 20 || data[i + 1] > 20 || data[i + 2] > 30)) {
        return true;
      }
    }
    return false;
  }, { timeout: 5000 });

  await page.screenshot({ path: 'e2e/screenshot.png' });
});

test('player responds to keyboard input', async ({ page }) => {
  await page.goto('/');
  await page.waitForFunction(() => window.__gameReady === true, { timeout: 5000 });

  const startX = await page.evaluate(() => window.__game.state.player.x);
  await page.keyboard.down('ArrowRight');
  await page.waitForTimeout(300);
  await page.keyboard.up('ArrowRight');
  const endX = await page.evaluate(() => window.__game.state.player.x);

  expect(endX).toBeGreaterThan(startX);
});
