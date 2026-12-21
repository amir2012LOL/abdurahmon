export function makeVoxelCanvas(baseColor, accentColor) {
  const c = document.createElement("canvas");
  c.width = 16;
  c.height = 16;
  const ctx = c.getContext("2d");
  ctx.fillStyle = baseColor;
  ctx.fillRect(0, 0, 16, 16);
  ctx.fillStyle = accentColor;
  for (let y = 0; y < 16; y += 4) {
    for (let x = (y % 8 === 0 ? 0 : 4); x < 16; x += 8) {
      ctx.fillRect(x, y, 3, 3);
    }
  }
  return c;
}
