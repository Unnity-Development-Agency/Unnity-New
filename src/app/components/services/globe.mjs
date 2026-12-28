// Camera latitude and longitude, followed by clockwise roll in degrees.
// Regenerate the WebPs with node scripts/render-service-earth.mjs after changes.
export const cameras = {
  india: [16, 79, -24],
  singapore: [-10, 105, -24],
  "united-arab-emirates": [12, 57, -24],
  "united-kingdom": [39, 0, -24],
  "united-states": [23, -98, -24],
  australia: [-41, 136, -24],
};

export const rad = Math.PI / 180;

export function projectCity(camera, coordinates) {
  const [pitch, center, roll] = camera.map((value) => value * rad);
  const [lat, lon] = coordinates.map((value) => value * rad);
  const east = Math.cos(lat) * Math.sin(lon - center);
  const north =
    Math.sin(lat) * Math.cos(pitch) -
    Math.cos(lat) * Math.cos(lon - center) * Math.sin(pitch);
  return {
    left: 50 + 50 * (east * Math.cos(roll) + north * Math.sin(roll)) + "%",
    top: 50 + 50 * (east * Math.sin(roll) - north * Math.cos(roll)) + "%",
  };
}
