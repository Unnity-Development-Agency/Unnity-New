import * as THREE from 'three';
import { FontLoader } from 'three/addons/loaders/FontLoader.js';
import { TextGeometry } from 'three/addons/geometries/TextGeometry.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

export async function createLetterScene(host, initial, signal) {
  const response = await fetch('/fonts/helvetiker_bold.typeface.json', { signal });
  if (!response.ok) throw new Error('Letter font unavailable');
  const font = new FontLoader().parse(await response.json());
  if (signal.aborted) return null;
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, innerWidth < 700 ? 1 : 1.5));
  renderer.setClearColor(0x030106, 0);
  Object.assign(renderer.domElement.style, { position: "absolute", inset: "0", display: "block" });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = .95;
  host.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 1, .1, 100);
  camera.position.set(0, 0, 10);
  const letter = new THREE.Group(); scene.add(letter);
  const geometry = new TextGeometry(initial, { font, size: 3.8, depth: .6, curveSegments: 24, bevelEnabled: true, bevelThickness: .085, bevelSize: .065, bevelSegments: 5 });
  geometry.computeBoundingBox();
  const box = geometry.boundingBox;
  const center = box.getCenter(new THREE.Vector3());
  const width = box.max.x - box.min.x;
  const scale = Math.min(1.2, 3.8 / width);
  geometry.translate(-center.x, -center.y, -.3);
  const surface = new THREE.MeshPhysicalMaterial({ color: 0x170925, metalness: .8, roughness: .22, clearcoat: 1, clearcoatRoughness: .1, emissive: 0x16052b, emissiveIntensity: .28 });
  const mesh = new THREE.Mesh(geometry, surface); letter.add(mesh);
  const lights = new THREE.Group();scene.add(lights);
  const key = new THREE.DirectionalLight(0xe7c2ff, 6);key.position.set(-1,4,4);lights.add(key);
  const side = new THREE.PointLight(0xa127ff, 85, 15);side.position.set(3,-1,3);lights.add(side);
  const rim = new THREE.PointLight(0x8738ff, 70, 15);rim.position.set(-3,2,0);lights.add(rim);
  scene.add(new THREE.AmbientLight(0x653885,.4));
  const edgeMaterial = new THREE.MeshBasicMaterial({ color: new THREE.Color(3.8, .7, 6.8), toneMapped: false });
  const paths = [];
  const edgeGeometries = [];
  for (const shape of font.generateShapes(initial, 3.8)) {
    for (const path of [shape, ...shape.holes]) {
      const points = path.getSpacedPoints(160);
      paths.push(points);
      for (const z of [-.35,.38]) {
        const curve = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(p.x-center.x,p.y-center.y,z)), true);
        const tube = new THREE.TubeGeometry(curve, 220, .012, 5, true);
        edgeGeometries.push(tube);letter.add(new THREE.Mesh(tube,edgeMaterial));
      }
    }
  }
  // Outward moving light particles follow the actual glyph silhouette.
  const count = innerWidth < 700 ? 2000 : 5500;
  const positions = new Float32Array(count*3), directions = new Float32Array(count*3), seeds = new Float32Array(count);
  let seed = initial.charCodeAt(0) * 7187;
  const random = () => { seed = (seed*1664525+1013904223)>>>0;return seed/4294967296; };
  const edgePoints = paths.flat();
  for (let i=0;i<count;i++) {
    const point=edgePoints[Math.floor(random()*edgePoints.length)];
    const x=point.x-center.x,y=point.y-center.y;
    const offset=i*3;positions[offset]=x;positions[offset+1]=y;positions[offset+2]=random()*.8-.4;
    const angle=Math.atan2(y,x)+(random()-.5)*1.6;
    const distance=.15+Math.pow(random(),2)*1.3;
    directions[offset]=Math.cos(angle)*distance;directions[offset+1]=Math.sin(angle)*distance;directions[offset+2]=(random()-.5)*1.7;seeds[i]=random();
  }
  const particleGeometry = new THREE.BufferGeometry();
  particleGeometry.setAttribute('position',new THREE.BufferAttribute(positions,3));
  particleGeometry.setAttribute('aDirection',new THREE.BufferAttribute(directions,3));
  particleGeometry.setAttribute('aSeed',new THREE.BufferAttribute(seeds,1));
  const particleMaterial = new THREE.ShaderMaterial({
    uniforms:{uTime:{value:0},uMotion:{value:1},uPixelRatio:{value:renderer.getPixelRatio()}},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
    vertexShader:`attribute vec3 aDirection; attribute float aSeed; uniform float uTime; uniform float uMotion; uniform float uPixelRatio; varying float vAlpha; void main(){float phase=fract(aSeed+uTime*.08*uMotion);vec3 p=position+aDirection*(.15+phase*1.8);p.xy+=vec2(sin(aSeed*60.+uTime*.6),cos(aSeed*80.+uTime*.5))*.025*uMotion;vec4 view=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*view;gl_PointSize=(1.+aSeed*2.)*uPixelRatio*(9./-view.z);vAlpha=(1.-phase)*(.25+aSeed*.6);}`,
    fragmentShader:`varying float vAlpha;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float core=smoothstep(.5,.04,d);gl_FragColor=vec4(.66,.15,1.,core*vAlpha);}`
  });
  letter.add(new THREE.Points(particleGeometry,particleMaterial));
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene,camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(1,1),1.25,.55,.8);composer.addPass(bloom);composer.addPass(new OutputPass());
  const preference=matchMedia('(prefers-reduced-motion: reduce)');
  let visible=true,paused=false,frame=0,last=0,time=0,disposed=false,scroll=0;
  const pointer={x:0,y:0,tx:0,ty:0};
  let compact=false;
  function render(){
    pointer.x+=(pointer.tx-pointer.x)*.035;pointer.y+=(pointer.ty-pointer.y)*.035;
    const motion=!preference.matches&&!paused;
    letter.rotation.set(.08+(motion?pointer.y*.07:0),-.38+(motion?pointer.x*.13+Math.sin(time*.22)*.025:0),.17+(motion?Math.sin(time*.18)*.015:0));
    letter.scale.setScalar(scale*(compact?.86:1.2));
    letter.position.set(compact?.6:camera.aspect*2.15, compact?-.25:0,0);
    letter.position.y+=(motion?Math.sin(time*.45)*.045:0)-scroll*.12;
    particleMaterial.uniforms.uTime.value=time;particleMaterial.uniforms.uMotion.value=motion?1:0;
    composer.render();
  }
  function tick(now){frame=0;if(disposed||!visible||document.hidden)return;if(last&&now-last<1000/40){frame=requestAnimationFrame(tick);return;}time+=last?Math.min((now-last)/1000,.06):0;last=now;render();if(!preference.matches&&!paused)frame=requestAnimationFrame(tick);}
  function sync(){cancelAnimationFrame(frame);frame=0;last=0;if(visible&&!document.hidden){render();if(!preference.matches&&!paused)frame=requestAnimationFrame(tick);}}
  const resize=new ResizeObserver(([entry])=>{const {width,height}=entry.contentRect;if(!width||!height)return;compact=width<760;renderer.setSize(width,height);composer.setSize(width,height);camera.aspect=width/height;camera.updateProjectionMatrix();render();});resize.observe(host);
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();});observer.observe(host);
  const move=event=>{const rect=host.getBoundingClientRect();pointer.tx=(event.clientX-rect.left)/rect.width-.5;pointer.ty=(event.clientY-rect.top)/rect.height-.5;};
  const onScroll=()=>{scroll=Math.max(0,-host.getBoundingClientRect().top/host.clientHeight);};
  host.parentElement.addEventListener('pointermove',move,{passive:true});window.addEventListener('scroll',onScroll,{passive:true});document.addEventListener('visibilitychange',sync);preference.addEventListener('change',sync);
  host.dataset.ready='true';sync();
  return {pause(value){paused=value;sync();},dispose(){disposed=true;cancelAnimationFrame(frame);resize.disconnect();observer.disconnect();host.parentElement?.removeEventListener('pointermove',move);window.removeEventListener('scroll',onScroll);document.removeEventListener('visibilitychange',sync);preference.removeEventListener('change',sync);geometry.dispose();surface.dispose();edgeGeometries.forEach(item=>item.dispose());edgeMaterial.dispose();particleGeometry.dispose();particleMaterial.dispose();composer.passes.forEach(pass=>pass.dispose?.());composer.dispose();renderer.dispose();renderer.domElement.remove();}};
}
