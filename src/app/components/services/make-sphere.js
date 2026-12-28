// Precompute the orthographic projection once. Rotation then only changes
// the source column per pixel, with no repeated trig or per-frame allocations.
export function makeSphere(canvas, image, pitch = 19 * Math.PI / 180) {
  const sin = Math.sin(pitch), cos = Math.cos(pitch);
  const size = Math.min(960, Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 1.5)));
  const w = image.naturalWidth, h = image.naturalHeight;
  const source = document.createElement("canvas");
  source.width = w;
  source.height = h;
  const texture = source.getContext("2d", { willReadFrequently: true });
  texture.drawImage(image, 0, 0);
  const pixels = new Uint32Array(texture.getImageData(0, 0, w, h).data.buffer);
  source.width = 0;
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d");
  const frame = ctx.createImageData(size, size);
  const output = new Uint32Array(frame.data.buffer);
  const lookup = new Int32Array(output.length).fill(-1);
  for (let row = 0; row < size; row++) {
    const y = 1 - (row + 0.5) * 2 / size;
    for (let col = 0; col < size; col++) {
      const x = (col + 0.5) * 2 / size - 1;
      const z2 = 1 - x*x - y*y;
      if (z2 < 0) continue;
      const z = Math.sqrt(z2);
      const u = 0.5 + Math.atan2(x, cos*z - sin*y) / (2*Math.PI);
      const v = 0.5 - Math.asin(cos*y + sin*z) / Math.PI;
      lookup[row*size + col] = Math.min(h-1, Math.floor(v*h))*w + Math.floor(u*w) % w;
    }
  }
  return (offset) => {
    for (let i = 0; i < lookup.length; i++) {
      const index = lookup[i];
      if (index >= 0) output[i] = pixels[index + offset - (index % w + offset >= w ? w : 0)];
    }
    ctx.putImageData(frame, 0, 0);
  };
}
