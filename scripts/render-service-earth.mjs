import sharp from "sharp";
import { cameras, rad } from "../src/app/components/services/globe.mjs";

const { data, info: { width, height } } = await sharp("public/images/industry-earth.webp").removeAlpha().raw().toBuffer({ resolveWithObject: true });
const size = 1080;
const pixels = Buffer.alloc(size * size * 3);

// Inverse orthographic projection of the industry texture, sampled once offline.
for (const [region, camera] of Object.entries(cameras)) {
  const [pitch, center, roll] = camera.map(value => value * rad);
  for (let i = 0; i < size * size; i++) {
    const x = (i % size + .5) * 2 / size - 1;
    const y = 1 - (Math.floor(i / size) + .5) * 2 / size;
    if (x*x + y*y > 1.005) continue;
    const z = Math.sqrt(Math.max(0, 1 - x*x - y*y));
    const east = x * Math.cos(roll) - y * Math.sin(roll);
    const north = y * Math.cos(roll) + x * Math.sin(roll);
    const lon = center + Math.atan2(east, z * Math.cos(pitch) - north * Math.sin(pitch));
    const lat = Math.asin(Math.min(1, Math.max(-1, north * Math.cos(pitch) + z * Math.sin(pitch))));
    const u = Math.floor(width * (1.5 + lon / (2 * Math.PI))) % width;
    const v = Math.min(height - 1, Math.floor(height * (.5 - lat / Math.PI)));
    const offset = (v * width + u) * 3;
    pixels.writeUIntLE(data.readUIntLE(offset, 3), i * 3, 3);
  }
  await sharp(pixels, { raw: { width: size, height: size, channels: 3 } })
    .webp({ quality: 82 }).toFile('src/app/components/services/earth/service-earth-' + region + '.webp');
}
