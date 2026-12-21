import * as THREE from "three";
import { SVGLoader } from "three/addons/loaders/SVGLoader.js";

export async function createServiceLogos(scene, names, signal) {
  const groups = [];
  const resources = [];
  await Promise.all(names.slice(0, 8).map(async (name, index) => {
    try {
      const response = await fetch(`/images/technologies/${name}.svg`, { signal });
      if (!response.ok) return;
      const data = new SVGLoader().parse(await response.text());
      if (signal.aborted) return;
      const group = new THREE.Group();
      for (const path of data.paths) {
        if (path.userData.style.fill === "none") continue;
        // Solid brand-color faces and darker sides keep the SVG legible
        // without transparent-face sorting or blown-out studio reflections.
        const color = path.color.clone();
        const opacity = Number(path.userData.style.opacity ?? 1) * Number(path.userData.style.fillOpacity ?? 1);
        // Decorative SVG highlights must not become opaque extruded shells.
        // The underlying solid paths already form the complete brand mark.
        if (opacity < 1) continue;
        const face = new THREE.MeshBasicMaterial({ color, toneMapped: false });
        const side = new THREE.MeshBasicMaterial({ color: color.clone().multiplyScalar(0.55), toneMapped: false });
        resources.push(face, side);
        for (const shape of path.toShapes()) {
          const geometry = new THREE.ExtrudeGeometry(shape, {
            depth: 1.8, bevelEnabled: false, curveSegments: 12, steps: 1,
          });
          resources.push(geometry);
          const mesh = new THREE.Mesh(geometry, [face, side]);
          mesh.position.z = group.children.length * 0.025;
          group.add(mesh);
        }
      }
      const box = new THREE.Box3().setFromObject(group);
      if (box.isEmpty()) return;
      const size = box.getSize(new THREE.Vector3());
      const center = box.getCenter(new THREE.Vector3());
      group.children.forEach(mesh => mesh.position.sub(center));
      const scale = (index % 3 === 0 ? 0.68 : 0.48) / Math.max(size.x, size.y);
      group.scale.set(scale, -scale, scale);
      group.userData.scale = scale;
      group.userData.index = index;
      scene.add(group);
      groups.push(group);
    } catch (error) {
      if (error.name !== "AbortError") console.warn("Decorative service logo unavailable:", name);
    }
  }));
  return {
    update(time, viewWidth, compact, progress = 0) {
      groups.forEach(group => {
        const i = group.userData.index;
        const angle = (i / Math.min(names.length, 8)) * Math.PI * 2 - Math.PI / 2 + progress * Math.PI * 0.8;
        const centerX = compact ? 0 : viewWidth * 0.285;
        const centerY = compact ? 0 : 0.12;
        const scale = group.userData.scale;
        group.scale.set(scale, -scale, scale);
        group.position.set(
          centerX + Math.cos(angle) * viewWidth * (compact ? 0.34 : 0.165),
          centerY + Math.sin(angle) * (compact ? 2.15 : 1.6) + Math.sin(time * 0.22 + i) * 0.025,
          -0.3 + Math.sin(angle) * 0.5,
        );
        group.rotation.set(0.12, 0.2 + 0.12 * Math.sin(time * 0.18 + i * 0.8), (i % 2 ? 1 : -1) * 0.08);
      });
    },
    dispose() { groups.forEach(group => scene.remove(group)); resources.forEach(resource => resource.dispose()); },
  };
}
