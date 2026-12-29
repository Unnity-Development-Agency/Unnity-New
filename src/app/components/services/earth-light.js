// Build a small field of overlapping swells. The two axes wrap independently
// so the same field can drift indefinitely without a visible seam.
function waveField() {
  const field = new Float32Array(256 * 256);
  for (const cells of [8, 16, 32, 64, 128]) {
    const grid = Float32Array.from({ length: cells * cells }, () => Math.random() * 2 - 1);
    const sample = (x, y) => grid[(y % cells) * cells + x % cells];
    for (let y = 0; y < 256; y++) {
      const v = y * cells / 256, row = Math.floor(v);
      for (let x = 0; x < 256; x++) {
        const u = x * cells / 256, col = Math.floor(u);
        const a = sample(col, row) * (1 - u + col) + sample(col + 1, row) * (u - col);
        const b = sample(col, row + 1) * (1 - u + col) + sample(col + 1, row + 1) * (u - col);
        field[y * 256 + x] += a + (b - a) * (v - row);
      }
    }
  }
  return field;
}

const clamp = value => Math.max(0, Math.min(1, value));

function surfaceRenderer(canvas, image) {
  const size = Math.min(448, Math.ceil(canvas.clientWidth * 1.1));
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d");
  ctx.drawImage(image, 0, 0, size, size);
  const pixels = ctx.getImageData(0, 0, size, size).data;
  const frame = ctx.createImageData(size, size);
  const out = frame.data;
  const field = waveField();
  const water = [], ice = [];

  // Classify the already-projected image once. Only shade blue water and
  // bright, neutral snow. Compress the wave spacing towards the horizon.
  for (let i = 0; i < pixels.length; i += 4) {
    const r = pixels[i], g = pixels[i + 1], b = pixels[i + 2];
    const x = (i / 4 % size + .5) / size - .5;
    const y = (Math.floor(i / 4 / size) + .5) / size - .5;
    const depth = Math.sqrt(Math.max(0, 1 - 4 * (x*x + y*y)));
    if (depth < .12) continue;
    const ocean = clamp((b - r - 12) / 27) * clamp((b - g - 4) / 15) * clamp((105 - r) / 52);
    const snow = clamp((Math.min(r, g, b) - 134) / 60) * clamp((b - r + 13) / 12);
    if (ocean > 0) {
      const sun = Math.exp(-((x + .08) ** 2 * 24 + (y - .18) ** 2 * 8));
      // Bend the wave fronts around the sphere and break up straight grid lines.
      const warp = field[((i >> 2) & 255) + (Math.floor(i / 4 / size) & 255) * 256];
      const across = 213 * x + 61 * y + warp * .65;
      const along = 1080 * y / (1 + depth) + 130 * x * x - 48 * x + warp * 1.4;
      water.push(i, Math.floor(across), Math.floor(along), ocean * depth * (.37 + sun));
      out[i] = 128;
      out[i + 1] = 213;
      out[i + 2] = 255;
    } else if (snow > 0) {
      ice.push(i, Math.floor(x * 176 + y * 80), Math.floor(y * 190 - x * 70), snow * clamp(depth * 2.8));
    }
  }

  // Compact the pixel lists after classification so only the active areas
  // are traversed and retained for the lifetime of the animation.
  const waves = Float32Array.from(water);
  const frost = Float32Array.from(ice);
  return seconds => {
    const dx = seconds * 6, dy = seconds * 5;
    const a = Math.floor(dx), b = Math.floor(dy);
    const fx = dx - a, fy = dy - b;
    for (let j = 0; j < waves.length; j += 4) {
      const x = waves[j + 1], y = waves[j + 2];
      const u = (y & 255) * 256, v = ((x + 81) & 255) * 256;
      const swell = field[u + ((x + a) & 255)] * (1 - fx) + field[u + ((x + a + 1) & 255)] * fx;
      const ripple = field[v + ((y - b) & 255)] * (1 - fy) + field[v + ((y - b - 1) & 255)] * fy;
      const crest = Math.max(0, swell + ripple - .55);
      out[waves[j] + 3] = waves[j + 3] * (5 + Math.min(124, crest * crest * 11));
    }
    // Slower, broader shifts between cool shade and reflected light on ice.
    for (let j = 0; j < frost.length; j += 4) {
      const i = frost[j], x = frost[j + 1], y = (frost[j + 2] & 255) * 256;
      const light = field[y + ((x - b) & 255)] * (1 - fy) + field[y + ((x - b - 1) & 255)] * fy;
      out[i] = light > 0 ? 255 : 73;
      out[i + 1] = light > 0 ? 255 : 154;
      out[i + 2] = light > 0 ? 255 : 209;
      out[i + 3] = frost[j + 3] * Math.min(145, Math.abs(light) * 51);
    }
    ctx.putImageData(frame, 0, 0);
  };
}

export function animateSurface(root) {
  const image = root.querySelector(":scope > img");
  const canvas = root.querySelector(".svc-earth-light");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let visible = false, draw, timer;
  function paint() {
    if (!root.dataset.moving) {
      draw ??= surfaceRenderer(canvas, image);
      draw(performance.now() / 1000);
    }
    timer = setTimeout(paint, 1000 / 18);
  }
  function sync() {
    clearTimeout(timer);
    if (visible && !document.hidden && !motion.matches && image.complete && image.naturalWidth) paint();
  }
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  observer.observe(root);
  image.addEventListener("load", sync);
  document.addEventListener("visibilitychange", sync);
  motion.addEventListener("change", sync);
  return () => {
    clearTimeout(timer);
    observer.disconnect();
    image.removeEventListener("load", sync);
    document.removeEventListener("visibilitychange", sync);
    motion.removeEventListener("change", sync);
  };
}
