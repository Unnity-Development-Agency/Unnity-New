import * as THREE from "three";
import { FontLoader } from "three/addons/loaders/FontLoader.js";
import { TextGeometry } from "three/addons/geometries/TextGeometry.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { createServiceLogos } from "./service-logo-scene";

export async function createLetterScene(host, initial, signal, revealText, logos = []) {
  const response = await fetch("/fonts/helvetiker_bold.typeface.json", {
    signal,
  });
  if (!response.ok) throw new Error("Letter font unavailable");
  const font = new FontLoader().parse(await response.json());
  if (signal.aborted) return null;
  const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(
    Math.min(Math.max(devicePixelRatio, 1.5), 2),
  );
  renderer.setClearColor(0x030106, 0);
  Object.assign(renderer.domElement.style, {
    position: "absolute",
    inset: "0",
    display: "block",
  });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.95;
  renderer.localClippingEnabled = true;
  host.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const studio = new RoomEnvironment();
  const environment = pmrem.fromScene(studio, 0.04);
  scene.environment = environment.texture;
  studio.dispose();
  pmrem.dispose();
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
  camera.position.set(0, 0, 10);
  const letter = new THREE.Group();
  scene.add(letter);
  const geometry = new TextGeometry(initial, {
    font,
    size: 3.8,
    depth: 0.6,
    curveSegments: 24,
    bevelEnabled: true,
    bevelThickness: 0.085,
    bevelSize: 0.065,
    bevelSegments: 5,
  });
  geometry.computeBoundingBox();
  const box = geometry.boundingBox;
  const center = box.getCenter(new THREE.Vector3());
  const width = box.max.x - box.min.x;
  const scale = Math.min(1, 3.2 / width);
  geometry.translate(-center.x, -center.y, -0.3);
  const surface = new THREE.MeshPhysicalMaterial({
    color: 0x8060b0,
    metalness: 0.65,
    roughness: 0.24,
    envMapIntensity: 1.2,
    clearcoat: 1,
    clearcoatRoughness: 0.1,
    emissive: 0x16052b,
    emissiveIntensity: 0.16,
  });
  const mesh = new THREE.Mesh(geometry, surface);
  letter.add(mesh);
  const sideSurface = surface.clone();
  sideSurface.color.setHex(0x251344);
  sideSurface.roughness = 0.22;
  mesh.material = [surface, sideSurface];
  const word = new THREE.Group();
  const clipLeft = new THREE.Plane(new THREE.Vector3(1, 0, 0), 0);
  const clipRight = new THREE.Plane(new THREE.Vector3(-1, 0, 0), 0);
  const wordFront = surface.clone();
  const wordSide = sideSurface.clone();
  wordFront.clippingPlanes = wordSide.clippingPlanes = [clipLeft, clipRight];
  scene.add(word);
  const glyphs = [];
  let wordWidth = 0;
  for (const character of revealText || "") {
    if (character === " ") { wordWidth += 0.45; continue; }
    const glyphGeometry = new TextGeometry(character, {
      font, size: 1, depth: 0.42, curveSegments: 32,
      bevelEnabled: true, bevelThickness: 0.055, bevelSize: 0.035, bevelSegments: 6,
    });
    glyphGeometry.computeBoundingBox();
    const bounds = glyphGeometry.boundingBox;
    const glyph = new THREE.Mesh(glyphGeometry, [wordFront, wordSide]);
    glyphGeometry.translate(-bounds.min.x, -0.5, -0.21);
    glyph.userData.offset = wordWidth;
    wordWidth += bounds.max.x - bounds.min.x + 0.1;
    glyphs.push(glyph);
    word.add(glyph);
  }
  word.visible = false;
  const lights = new THREE.Group();
  scene.add(lights);
  const key = new THREE.DirectionalLight(0xf4eaff, 2.5);
  key.position.set(-1, 4, 4);
  lights.add(key);
  const side = new THREE.PointLight(0xbca3e6, 22, 18);
  side.position.set(5, 1, 5);
  lights.add(side);
  const rim = new THREE.PointLight(0x7352ae, 24, 15);
  rim.position.set(-3, 2, 0);
  lights.add(rim);
  scene.add(new THREE.HemisphereLight(0xe5d7ff, 0x352044, 1.8));
  const edgeMaterial = new THREE.MeshBasicMaterial({
    color: new THREE.Color(1.5, 0.75, 2.2),
    toneMapped: false,
  });
  const paths = [];
  const edgeGeometries = [];
  for (const shape of font.generateShapes(initial, 3.8)) {
    for (const path of [shape, ...shape.holes]) {
      const points = path.getSpacedPoints(160);
      paths.push(points);
      for (const z of [-0.35, 0.38]) {
        const curve = new THREE.CatmullRomCurve3(
          points.map(
            (p) => new THREE.Vector3(p.x - center.x, p.y - center.y, z),
          ),
          true,
        );
        const tube = new THREE.TubeGeometry(curve, 220, 0.012, 5, true);
        edgeGeometries.push(tube);
        letter.add(new THREE.Mesh(tube, edgeMaterial));
      }
    }
  }
  // Outward moving light particles follow the actual glyph silhouette.
  const count = revealText ? 0 : innerWidth < 700 ? 350 : 900;
  const positions = new Float32Array(count * 3),
    directions = new Float32Array(count * 3),
    seeds = new Float32Array(count);
  let seed = initial.charCodeAt(0) * 7187;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const edgePoints = paths.flat();
  for (let i = 0; i < count; i++) {
    const point = edgePoints[Math.floor(random() * edgePoints.length)];
    const x = point.x - center.x,
      y = point.y - center.y;
    const offset = i * 3;
    positions[offset] = x;
    positions[offset + 1] = y;
    positions[offset + 2] = random() * 0.8 - 0.4;
    const angle = Math.atan2(y, x) + (random() - 0.5) * 1.6;
    const distance = 0.15 + Math.pow(random(), 2) * 1.3;
    directions[offset] = Math.cos(angle) * distance;
    directions[offset + 1] = Math.sin(angle) * distance;
    directions[offset + 2] = (random() - 0.5) * 1.7;
    seeds[i] = random();
  }
  const particleGeometry = new THREE.BufferGeometry();
  particleGeometry.setAttribute(
    "position",
    new THREE.BufferAttribute(positions, 3),
  );
  particleGeometry.setAttribute(
    "aDirection",
    new THREE.BufferAttribute(directions, 3),
  );
  particleGeometry.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));
  const particleMaterial = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uMotion: { value: 1 },
      uPixelRatio: { value: renderer.getPixelRatio() },
    },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: `attribute vec3 aDirection; attribute float aSeed; uniform float uTime; uniform float uMotion; uniform float uPixelRatio; varying float vAlpha; void main(){float phase=fract(aSeed+uTime*.08*uMotion);vec3 p=position+aDirection*(.15+phase*1.8);p.xy+=vec2(sin(aSeed*60.+uTime*.6),cos(aSeed*80.+uTime*.5))*.025*uMotion;vec4 view=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*view;gl_PointSize=(1.+aSeed*2.)*uPixelRatio*(9./-view.z);vAlpha=(1.-phase)*(.25+aSeed*.6);}`,
    fragmentShader: `varying float vAlpha;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float core=smoothstep(.5,.04,d);gl_FragColor=vec4(.66,.15,1.,core*vAlpha);}`,
  });
  letter.add(new THREE.Points(particleGeometry, particleMaterial));
  const target = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType });
  target.samples = Math.min(4, renderer.capabilities.maxSamples);
  const composer = new EffectComposer(renderer, target);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.28, 0.3, 1.1);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());
  const preference = matchMedia("(prefers-reduced-motion: reduce)");
  let visible = true,
    paused = false,
    frame = 0,
    last = 0,
    time = 0,
    disposed = false,
    scroll = 0,
    smoothScroll = 0;
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  let compact = false;
  let logoScene;
  createServiceLogos(scene, logos, signal).then(result => {
    if (disposed) result.dispose();
    else { logoScene = result; sync(); }
  });
  let revealProgress = 0;
  const scrollState = { progress: 0 };
  const hero = host.parentElement;
  const copy = hero.querySelector(".svc-hero-content");
  let scrollContext;
  if (revealText) {
    gsap.registerPlugin(ScrollTrigger);
    scrollContext = gsap.matchMedia();
    scrollContext.add("(prefers-reduced-motion: no-preference)", () => {
      hero.classList.add("svc-word-reveal");
      const animation = gsap.to(scrollState, { progress: 1, ease: "none", scrollTrigger: {
        trigger: hero, start: "top top", end: () => `+=${Math.max(420, innerHeight * 0.6)}`,
        pin: true, anticipatePin: 1, invalidateOnRefresh: true, scrub: 0.65,
      }, onUpdate: () => { revealProgress = scrollState.progress; } });
      return () => {
        animation.scrollTrigger?.kill();
        animation.kill();
        hero.classList.remove("svc-word-reveal");
        copy.style.removeProperty("opacity");
        copy.style.removeProperty("transform");
        hero.style.removeProperty("--studio-scroll");
        copy.inert = false;
        revealProgress = 0;
      };
    });
  }
  let smoothReveal = 0;
  function render(delta = 1 / 60) {
    const motion = !preference.matches && !paused;
    const ease = 1 - Math.exp(-5 * delta);
    if (motion) {
      pointer.x += (pointer.tx - pointer.x) * ease;
      pointer.y += (pointer.ty - pointer.y) * ease;
      smoothScroll += (scroll - smoothScroll) * ease;
      smoothReveal += (revealProgress - smoothReveal) * (1 - Math.exp(-9 * delta));
    }
    letter.rotation.set(
      0.06 + pointer.y * 0.14 + smoothScroll * 0.12,
      -0.3 + pointer.x * 0.35 + Math.sin(time * 0.35) * 0.08 + smoothScroll * 1.1,
      0.06 + Math.sin(time * 0.25) * 0.018 - smoothScroll * 0.08,
    );
    const viewHeight = 2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const fit = compact ? Math.min(0.85, camera.aspect * viewHeight * 0.7 / (width * scale)) : Math.min(0.95, camera.aspect * viewHeight * 0.32 / (width * scale));
    letter.scale.setScalar(scale * fit * 0.48);
    letter.position.set(
      compact ? 0 : camera.aspect * viewHeight * 0.265,
      compact ? (revealText ? -1.8 : -0.35) : 0,
      0,
    );
    letter.position.y +=
      Math.sin(time * 0.45) * 0.045 - smoothScroll * 0.18;
    particleMaterial.uniforms.uTime.value = time;
    particleMaterial.uniforms.uMotion.value = motion ? 1 : 0;
    if (revealText) {
      const progress = preference.matches ? 0 : smoothReveal;
      hero.style.setProperty("--studio-scroll", progress.toFixed(4));
      copy.style.opacity = "1";
      copy.style.transform = "none";
      copy.inert = false;
      const retreat = THREE.MathUtils.smoothstep(progress, 0.02, 0.24);
      letter.position.z = -retreat * 12;
      letter.scale.multiplyScalar(1 - retreat);
      letter.visible = retreat < 0.995;
      word.visible = progress >= 0.08;
      const reveal = THREE.MathUtils.clamp((progress - 0.08) / 0.32, 0, 1);
      const availableWidth = camera.aspect * viewHeight * (compact ? 0.82 : 0.36);
      const worldWidth = camera.aspect * viewHeight;
      clipLeft.constant = compact ? worldWidth * 0.46 : -worldWidth * 0.065;
      clipRight.constant = worldWidth * 0.47;
      const wordScale = Math.min(0.8, availableWidth / (2.5 + (wordWidth - 2.5) * reveal));
      word.scale.setScalar(wordScale);
      word.position.set(compact ? 0 : camera.aspect * viewHeight * 0.275, compact ? -1.8 : 0, 0);
      const settle = THREE.MathUtils.smoothstep(progress, 0.4, 0.85);
      word.rotation.set(0.16 - settle * 0.08, -0.24 + settle * 0.18, -0.025);
      glyphs.forEach((glyph, index) => {
        const arrival = THREE.MathUtils.clamp(reveal * (glyphs.length + 2) - index, 0, 1);
        const eased = 1 - Math.pow(1 - arrival, 3);
        glyph.visible = arrival > 0;
        glyph.position.x = glyph.userData.offset - (2.5 + (wordWidth - 2.5) * reveal) / 2 + (1 - eased) * (wordWidth + 3);
        glyph.position.z = -(1 - eased) * 2;
        glyph.rotation.y = -0.12 - (1 - eased) * 0.6;
      });
    }
    logoScene?.update(time, camera.aspect * viewHeight, compact, preference.matches ? 0 : smoothReveal);
    composer.render();
  }
  function tick(now) {
    frame = 0;
    if (disposed || !visible || document.hidden) return;
    const delta = last ? Math.min((now - last) / 1000, 0.06) : 1 / 60;
    time += delta;
    last = now;
    render(delta);
    if (!preference.matches && !paused) frame = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);
    frame = 0;
    last = 0;
    if (visible && !document.hidden) {
      render();
      if (!preference.matches && !paused) frame = requestAnimationFrame(tick);
    }
  }
  const resize = new ResizeObserver(([entry]) => {
    const { width, height } = entry.contentRect;
    if (!width || !height) return;
    compact = matchMedia("(max-width: 760px)").matches;
    renderer.setSize(width, height);
    composer.setSize(width, height);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    render();
  });
  resize.observe(host);
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  observer.observe(host);
  const move = (event) => {
    const rect = host.getBoundingClientRect();
    pointer.tx = (event.clientX - rect.left) / rect.width - 0.5;
    pointer.ty = (event.clientY - rect.top) / rect.height - 0.5;
  };
  const onScroll = () => {
    const hero = host.parentElement;
    scroll = THREE.MathUtils.clamp(-hero.getBoundingClientRect().top / hero.clientHeight, 0, 1);
  };
  const leave = () => { pointer.tx = 0; pointer.ty = 0; };
  host.parentElement.addEventListener("pointerleave", leave);
  host.parentElement.addEventListener("pointermove", move, { passive: true });
  window.addEventListener("scroll", onScroll, { passive: true });
  document.addEventListener("visibilitychange", sync);
  preference.addEventListener("change", sync);
  host.dataset.ready = "true";
  sync();
  return {
    pause(value) {
      paused = value;
      sync();
    },
    dispose() {
      disposed = true;
      cancelAnimationFrame(frame);
      resize.disconnect();
      observer.disconnect();
      host.parentElement?.removeEventListener("pointermove", move);
      host.parentElement?.removeEventListener("pointerleave", leave);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", sync);
      preference.removeEventListener("change", sync);
      geometry.dispose();
      scrollContext?.revert();
      glyphs.forEach(glyph => glyph.geometry.dispose());
      surface.dispose();
      sideSurface.dispose();
      wordFront.dispose();
      wordSide.dispose();
      environment.dispose();
      logoScene?.dispose();
      edgeGeometries.forEach((item) => item.dispose());
      edgeMaterial.dispose();
      particleGeometry.dispose();
      particleMaterial.dispose();
      composer.passes.forEach((pass) => pass.dispose?.());
      composer.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
