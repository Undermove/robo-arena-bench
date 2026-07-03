import { createGame } from './game.js';

const canvas = document.getElementById('game');
const game = createGame(canvas);
game.start();

// Exposed so the visual (Playwright) test can assert the game booted.
window.__game = game;
window.__gameReady = true;
