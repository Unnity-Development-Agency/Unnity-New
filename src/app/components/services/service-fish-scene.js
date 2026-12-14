import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { clone } from 'three/addons/utils/SkeletonUtils.js';

export async function createFishScene(host, signal) {
  const loader=new GLTFLoader();loader.setMeshoptDecoder(MeshoptDecoder);
  const response=await fetch('/models/services/reference-fish.glb',{signal});if(!response.ok)throw Error('Fish model unavailable');
  const asset=await loader.parseAsync(await response.arrayBuffer(),'/models/services/');if(signal.aborted)return null;
  const renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});
  renderer.setPixelRatio(Math.min(devicePixelRatio,innerWidth<700?1:1.5));renderer.setClearColor(0x000000,0);renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.25;Object.assign(renderer.domElement.style,{position:'absolute',inset:'0',display:'block'});host.appendChild(renderer.domElement);
  const scene=new THREE.Scene();const camera=new THREE.PerspectiveCamera(35,1,.1,100);camera.position.set(0,0,12);
  scene.add(new THREE.HemisphereLight(0xf7efff,0x51416a,3));const light=new THREE.DirectionalLight(0xffffff,4);light.position.set(0,3,5);scene.add(light);
  const fishes=[],mixers=[];
  for(let i=0;i<2;i++){
    const fish=clone(asset.scene);const bounds=new THREE.Box3().setFromObject(fish);const size=bounds.getSize(new THREE.Vector3());const center=bounds.getCenter(new THREE.Vector3());fish.position.sub(center);const group=new THREE.Group();group.add(fish);group.scale.setScalar(3.4/Math.max(size.x,size.y,size.z));scene.add(group);fishes.push(group);
    const mixer=new THREE.AnimationMixer(fish);asset.animations.forEach(clip=>mixer.clipAction(clip).play());mixers.push(mixer);
  }
  const preference=matchMedia('(prefers-reduced-motion: reduce)');let frame=0,last=0,time=0,visible=false,disposed=false,target=.5,progress=.5,compact=false;
  const section=host.closest('section');
  function measure(){const rect=section.getBoundingClientRect();target=THREE.MathUtils.clamp((innerHeight-rect.top)/(innerHeight+rect.height),0,1);}
  function render(delta){progress+=(target-progress)*.055;const motion=!preference.matches;const travel=motion?progress:.5;const span=compact?5.2:12;
    fishes.forEach((fish,i)=>{const direction=i===0?1:-1;fish.position.set((travel-.5)*span*direction+(i===0?-1.2:1.4),i===0?-.75+Math.sin(travel*Math.PI*2)*.7:1.15-Math.sin(travel*Math.PI*2)*.6,i===0?1.2:-.6);fish.rotation.set(.05*Math.sin(time*.4+i),i===0?Math.PI*.53:-Math.PI*.47,(i===0?-.2:.16)+Math.sin(time*.3+i)*.04);if(motion)mixers[i].update(delta*.7);else mixers[i].setTime(i*.7+.5);});renderer.render(scene,camera);}
  function tick(now){frame=0;if(disposed||!visible||document.hidden)return;const delta=last?Math.min((now-last)/1000,.05):0;last=now;time+=delta;render(delta);if(!preference.matches)frame=requestAnimationFrame(tick);}
  function sync(){cancelAnimationFrame(frame);last=0;if(visible&&!document.hidden){render(0);if(!preference.matches)frame=requestAnimationFrame(tick);}}
  const resize=new ResizeObserver(([entry])=>{const {width,height}=entry.contentRect;if(!width||!height)return;compact=width<700;renderer.setSize(width,height);camera.aspect=width/height;camera.updateProjectionMatrix();render(0);});resize.observe(host);
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();});observer.observe(host);
  window.addEventListener('scroll',measure,{passive:true});document.addEventListener('visibilitychange',sync);preference.addEventListener('change',sync);measure();host.dataset.ready='true';
  return {dispose(){disposed=true;cancelAnimationFrame(frame);resize.disconnect();observer.disconnect();window.removeEventListener('scroll',measure);document.removeEventListener('visibilitychange',sync);preference.removeEventListener('change',sync);mixers.forEach(m=>m.stopAllAction());asset.scene.traverse(object=>{if(object.isMesh){object.geometry.dispose();for(const material of Array.isArray(object.material)?object.material:[object.material]){for(const value of Object.values(material))if(value?.isTexture)value.dispose();material.dispose();}}});renderer.dispose();renderer.domElement.remove();}};
}
