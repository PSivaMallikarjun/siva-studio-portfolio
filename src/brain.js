import * as THREE from 'three';

// A procedural, original neural sculpture. The folds are displaced in 3D space.
export function createBrain(host) {
  let renderer;
  try { renderer=new THREE.WebGLRenderer({alpha:true,antialias:true}); }
  catch { host.classList.add('brain-fallback'); return {setActive(){}}; }
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));
  renderer.outputColorSpace=THREE.SRGBColorSpace;
  renderer.toneMapping=THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure=1.5;
  host.prepend(renderer.domElement);
  const scene=new THREE.Scene();
  const camera=new THREE.PerspectiveCamera(34,1,.1,60);
  camera.position.set(0,0,6.4);
  const sculpture=new THREE.Group();
  scene.add(sculpture);
  const low=new THREE.Color('#0346b9'), mid=new THREE.Color('#087fff'), high=new THREE.Color('#31e9ff');
  // Smooth deterministic interference fields make branching, curved sulci.
  function fold(x,y,z) {
    const a=Math.sin(19*x+2.4*Math.sin(5*y+2*z)+1.7*Math.cos(5*z));
    const b=Math.sin(17*y+2.2*Math.sin(4*z-2*x)+1.9*Math.cos(5*x));
    const c=Math.sin(16*z+2*Math.sin(4*x+3*y));
    return Math.min(1,Math.max(0,Math.abs(a*.47+b*.38+c*.15)));
  }
  function lobe(cx,cy,cz,sx,sy,sz,side) {
    const g=new THREE.SphereGeometry(1,224,144);
    const pos=g.attributes.position, colors=[];
    for(let i=0;i<pos.count;i++){
      let x=pos.getX(i), y=pos.getY(i), z=pos.getZ(i);
      let f=fold(x,y,z);
      let groove=Math.exp(-f*8);
      let r=1-.072*groove+.018*Math.sin(5*x+3*z)*Math.cos(5*y);
      // Flatten the inner side slightly at the longitudinal fissure.
      pos.setXYZ(i,cx+x*sx*r,cy+y*sy*r,cz+z*sz*r);
      let col=low.clone().lerp(mid,Math.min(1,f*2.5)).lerp(high,Math.min(.88,Math.max(0,f-.20)*.95+Math.max(0,y)*.17));
      colors.push(col.r,col.g,col.b);
    }
    g.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
    g.computeVertexNormals();
    const m=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.42,metalness:.1,emissive:0x004db6,emissiveIntensity:.5});
    sculpture.add(new THREE.Mesh(g,m));
  }
  lobe(-.045,.04,-.42,1.55,1.04,.63,-1);
  lobe(.045,.04,.42,1.55,1.04,.63,1);
  // Smaller cerebellum and brain stem.
  lobe(-.78,-.78,-.14,.65,.49,.59,0);
  const stem=new THREE.Mesh(new THREE.CapsuleGeometry(.19,.58,8,20),new THREE.MeshStandardMaterial({color:0x087aff,emissive:0x0044cb,emissiveIntensity:.6,roughness:.3}));
  stem.position.set(-.43,-1.13,-.05);stem.rotation.z=-.45;sculpture.add(stem);
  scene.add(new THREE.AmbientLight(0x3568ff,1.2));
  const key=new THREE.DirectionalLight(0x5deeff,3.5);key.position.set(1,4,4);scene.add(key);
  const rim=new THREE.PointLight(0x164dff,36,18);rim.position.set(-3,-1,2);scene.add(rim);
  const back=new THREE.PointLight(0x00caff,28,15);back.position.set(2,1,-3);scene.add(back);
  let w=1,h=1;
  function resize(){w=host.clientWidth;h=host.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.position.z=camera.aspect<.95?9.8:6.4;camera.updateProjectionMatrix();}
  new ResizeObserver(resize).observe(host);resize();
  let active=true, dragging=false, last=0, lastY=0, angle=-.12, targetX=0, targetY=0, base=performance.now(), prev=base;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const canvas=renderer.domElement;
  canvas.addEventListener('pointerdown',e=>{dragging=true;last=e.clientX;lastY=e.clientY;canvas.setPointerCapture(e.pointerId);});
  canvas.addEventListener('pointermove',e=>{
    if(dragging){angle+=(e.clientX-last)*.009;targetX=THREE.MathUtils.clamp(targetX+(e.clientY-lastY)*.006,-.7,.7);last=e.clientX;lastY=e.clientY;}
    else {let b=canvas.getBoundingClientRect();targetY=((e.clientX-b.left)/b.width-.5)*.3;}
  });
  canvas.addEventListener('pointerup',()=>{dragging=false;});
  canvas.addEventListener('pointercancel',()=>{dragging=false;});
  function tick(now){requestAnimationFrame(tick);let dt=Math.min(50,now-prev);prev=now;if(!active||!w||!h)return;
    if(!reduced.matches&&!dragging)angle+=dt*.00022;
    sculpture.rotation.y=angle+targetY;
    sculpture.rotation.x+=((-.14+targetX)-sculpture.rotation.x)*.08;
    sculpture.rotation.z=.08;
    renderer.render(scene,camera);
  }
  requestAnimationFrame(tick);
  return {setActive(value){active=value;if(value)resize();}};
}
