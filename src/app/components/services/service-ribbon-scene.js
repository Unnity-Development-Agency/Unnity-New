import * as THREE from "three";

// A continuous satin surface: no texture downloads or per-frame geometry work.
export function createServiceRibbon(scene) {
  const root = new THREE.Group();
  const vertices = [],
    indices = [];
  const segments = 160;
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const x = (t - 0.5) * 13;
    const y = -1.7 + Math.sin(t * Math.PI * 2.15 - 0.6) * 0.65;
    const z = -1.5 + Math.sin(t * Math.PI * 2) * 0.45;
    const twist = t * Math.PI * 2.4;
    for (const edge of [-1, 1]) {
      vertices.push(
        x,
        y + Math.cos(twist) * edge * 0.34,
        z + Math.sin(twist) * edge * 0.34,
      );
    }
    if (i < segments) {
      const a = i * 2;
      indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(vertices, 3),
  );
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  const material = new THREE.MeshPhysicalMaterial({
    color: 0x8e76ac,
    metalness: 0.45,
    roughness: 0.48,
    clearcoat: 0.25,
    side: THREE.DoubleSide,
    envMapIntensity: 0.45,
  });
  root.add(new THREE.Mesh(geometry, material));
  const wireMaterial = new THREE.LineBasicMaterial({
    color: 0xe8def6,
    transparent: true,
    opacity: 0.65,
  });
  const edges = [-1, 1].map((_, side) => {
    const points = [];
    for (let i = 0; i <= segments; i++) {
      const offset = (i * 2 + side) * 3;
      points.push(new THREE.Vector3(...vertices.slice(offset, offset + 3)));
    }
    const edge = new THREE.BufferGeometry().setFromPoints(points);
    root.add(new THREE.Line(edge, wireMaterial));
    return edge;
  });
  scene.add(root);
  return {
    update(time, progress, viewWidth, compact) {
      root.scale.set(viewWidth / 12, compact ? 0.6 : 1, 1);
      root.position.y = (compact ? -0.95 : -0.15) + progress * 0.4;
      root.rotation.z = -0.06 + progress * 0.12;
      root.rotation.x = Math.sin(time * 0.18) * 0.08 + progress * 0.18;
    },
    dispose() {
      scene.remove(root);
      geometry.dispose();
      material.dispose();
      edges.forEach((edge) => edge.dispose());
      wireMaterial.dispose();
    },
  };
}
