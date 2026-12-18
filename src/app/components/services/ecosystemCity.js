// Cache an orthographic projection of a block grid. Drawing it once per resize
// keeps the cost of individual floors and windows out of the animation loop.
export function createCity(width, height, ratio) {
  const layer = document.createElement("canvas");
  layer.width = Math.ceil(width * ratio);
  layer.height = Math.ceil(height * ratio);
  const brush = layer.getContext("2d");
  if (!brush) return layer;
  brush.scale(ratio, ratio);
  const unit = Math.min(42, Math.max(18, width / 35));
  const rise = unit * .46;
  const mobile = width < 760;
  const reach = Math.ceil(width / unit / 2) + 3;
  const origin = height - unit * 3;
  const project = (x, z, y = 0) => [width / 2 + (x - z) * unit, origin + (x + z) * rise - y];
  function polygon(corners, fill, stroke) {
    brush.beginPath();
    for (const point of corners) brush.lineTo(...point);
    brush.closePath();
    brush.fillStyle = fill;
    brush.fill();
    brush.strokeStyle = stroke;
    brush.stroke();
  }
  const pattern = (x, z) => {
    const n = Math.sin(x * 43.71 + z * 17.47) * 3781.128;
    return n - Math.floor(n);
  };
  brush.lineWidth = .7;
  for (let depth = -12; depth <= 16; depth++) {
    for (let x = -reach; x <= reach; x++) {
      const z = depth - x;
      const [cx, cy] = project(x, z);
      if (cx < -unit || cx > width + unit) continue;
      const edge = Math.abs(cx - width / 2) / (width / 2);
      const intensity = Math.max(0, Math.min(1, (cy - height + unit * 4) / (unit * 4) + edge ** 4));
      if (intensity <= 0) continue;
      const hash = pattern(x, z);
      const floors = 1 + Math.floor(hash ** 2 * (3 + edge ** 3 * 9));
      const w = hash > .7 ? .55 : .73;
      const level = unit * .24;
      const h = floors * level;
      const vertex = (a, b, altitude) => project(x + a * w, z + b * w, altitude);
      const top = vertex(0, 0, h), right = vertex(1, 0, h);
      const front = vertex(1, 1, h), left = vertex(0, 1, h);
      const base = vertex(1, 1, 0);
      const strength = intensity * (mobile ? .62 : .84);
      brush.globalAlpha = strength;
      polygon([left, front, base, vertex(0, 1, 0)], "#21163d", "#7457a8");
      polygon([front, right, vertex(1, 0, 0), base], "#16122e", "#594581");
      polygon([top, right, front, left], "#39275d", "#a48adc");
      for (let f = 0; f < floors; f++) {
        for (let k = 0; k < 4; k++) {
          const light = pattern(x + k * .19, z - f * .37);
          if (light < .43) continue;
          const [px, py] = vertex((k + .35) / 4, 1, (f + .63) * level);
          brush.globalAlpha = strength * light * .84;
          brush.strokeStyle = light > .91 ? "#f5d4ff" : "#bfa4fc";
          brush.lineWidth = Math.max(.9, unit * .037);
          brush.beginPath();
          brush.moveTo(px, py);
          brush.lineTo(px + unit * .105, py + rise * .105);
          brush.stroke();
          brush.lineWidth = .7;
        }
      }
    }
  }
  brush.globalAlpha = 1;
  brush.globalCompositeOperation = "destination-in";
  const fade = brush.createLinearGradient(0, height - unit * 9, 0, height);
  fade.addColorStop(0, "transparent");
  fade.addColorStop(.65, "#0006");
  fade.addColorStop(1, "#000");
  brush.fillStyle = fade;
  brush.fillRect(0, 0, width, height);
  return layer;
}
