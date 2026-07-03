// All canvas drawing lives here. Pure presentation — no game rules.

export function draw(ctx, state) {
  const { bounds, player, enemies, score, wave, over } = state;

  // Arena background.
  ctx.fillStyle = '#0b0f1a';
  ctx.fillRect(0, 0, bounds.w, bounds.h);

  // Grid, for a bit of top-down flavour.
  ctx.strokeStyle = 'rgba(80, 120, 200, 0.15)';
  ctx.lineWidth = 1;
  for (let x = 0; x <= bounds.w; x += 40) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, bounds.h);
    ctx.stroke();
  }
  for (let y = 0; y <= bounds.h; y += 40) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(bounds.w, y);
    ctx.stroke();
  }

  // Enemies.
  for (const e of enemies) {
    ctx.fillStyle = '#e5484d';
    ctx.beginPath();
    ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Player.
  ctx.fillStyle = '#3dd68c';
  ctx.beginPath();
  ctx.arc(player.x, player.y, player.r, 0, Math.PI * 2);
  ctx.fill();

  // HUD.
  ctx.fillStyle = '#e6edf3';
  ctx.font = '16px monospace';
  ctx.fillText(`HP: ${player.hp}   Wave: ${wave}   Score: ${score.points}`, 12, 24);

  if (over) {
    ctx.fillStyle = 'rgba(0,0,0,0.6)';
    ctx.fillRect(0, 0, bounds.w, bounds.h);
    ctx.fillStyle = '#ffffff';
    ctx.font = '48px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('GAME OVER', bounds.w / 2, bounds.h / 2);
    ctx.textAlign = 'left';
  }
}
