import * as THREE from 'three';

// One set of particles morphs between five original procedural forms.
export function createParticleExperience(host,onBeat=()=>{}) {
  const track=document.querySelector('#motion-track');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let active=true,progress=0,display=0;
  function bounds(){
    const hero=document.querySelector('#motion-hero');
    return {start:window.scrollY+track.getBoundingClientRect().top-document.querySelector('.top').offsetHeight,
      range:Math.max(1,track.offsetHeight-hero.offsetHeight)};
  }
  function goTo(i){const b=bounds();window.scrollTo({top:b.start+b.range*Math.max(0,Math.min(4,i))/4,behavior:reduced.matches?'instant':'smooth'});}
  let renderer;
  try{renderer=new THREE.WebGLRenderer({alpha:true,antialias:false,powerPreference:'high-performance'});}
  catch{host.classList.add('brain-fallback');return {goTo,setActive(v){active=v;}};}
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));
  renderer.outputColorSpace=THREE.SRGBColorSpace;
  host.prepend(renderer.domElement);
  const scene=new THREE.Scene(), camera=new THREE.PerspectiveCamera(36,1,.1,50);
  camera.position.z=7.2;
  let seed=18451;
  function random(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;}
  const N=matchMedia("(max-width: 800px)").matches?18000:42000, forms=Array.from({length:5},()=>new Float32Array(N*3)), seeds=new Float32Array(N);
  const put=(form,i,x,y,z)=>{forms[form][i*3]=x;forms[form][i*3+1]=y;forms[form][i*3+2]=z;};
  for(let i=0;i<N;i++){
    const u=random(),v=random(),q=random(),a=2*Math.PI*u,b=2*Math.PI*v;
    seeds[i]=q;
    // Torus with a tilted axis and a soft inner glow.
    const R=1.52,r=.28+q*.2;
    const x=(R+r*Math.cos(b))*Math.cos(a),y=(R+r*Math.cos(b))*Math.sin(a),z=r*Math.sin(b);
    put(0,i,x,y*.73-z*.68,y*.68+z*.73);
    // Uniform stars in a volume.
    put(1,i,(random()-.5)*5.1,(random()-.5)*3.5,(random()-.5)*3.0);
    // Four spiral arms with a denser galactic center.
    const rad=Math.pow(v,.72)*2.03,arm=(i%4)*Math.PI/2;
    const theta=arm+rad*2.3+(random()-.5)*(.22+rad*.18);
    const gx=rad*Math.cos(theta),gy=rad*Math.sin(theta),gz=(random()-.5)*(.11+.12*(1-v));
    put(2,i,gx,gy*.69-gz*.72,gy*.72+gz*.69);
    // A narrow luminous flow with a slight wave.
    const lx=(u-.5)*4.4;
    put(3,i,lx,Math.sin(lx*2)*.055+(random()-.5)*.075,(random()-.5)*.09);
    // Sample two folded hemispheres and a smaller cerebellum.
    const h=2*v-1,t=2*Math.PI*u,radial=Math.sqrt(1-h*h);
    const nx=radial*Math.cos(t),ny=h,nz=radial*Math.sin(t);
    const fold=Math.abs(.47*Math.sin(18*nx+2.4*Math.sin(5*ny+2*nz)+1.7*Math.cos(5*nz))
      +.38*Math.sin(17*ny+2.2*Math.sin(4*nz-2*nx)+1.9*Math.cos(5*nx))
      +.15*Math.sin(16*nz+2*Math.sin(4*nx+3*ny)));
    const disp=1-.09*Math.exp(-fold*8);
    if(i%12===0){put(4,i,-.75+nx*.57,-.79+ny*.4,nz*.47);}
    else if(i%28===0){put(4,i,-.38+nx*.17,-1.13+ny*.37,nz*.17);}
    else{const side=i%2?1:-1;put(4,i,nx*1.52*disp,ny*1.02*disp+.06,side*.4+nz*.61*disp);}
  }
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.BufferAttribute(forms[0],3));
  for(let i=1;i<5;i++)geometry.setAttribute('form'+i,new THREE.BufferAttribute(forms[i],3));
  geometry.setAttribute('seed',new THREE.BufferAttribute(seeds,1));
  const uniforms={uProgress:{value:0},uTime:{value:0},uPixel:{value:renderer.getPixelRatio()},uRotation:{value:new THREE.Vector2(0,0)},uPointer:{value:new THREE.Vector2(9,9)}};
  const material=new THREE.ShaderMaterial({
    uniforms,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
    vertexShader:`
      attribute vec3 form1; attribute vec3 form2; attribute vec3 form3; attribute vec3 form4;
      attribute float seed;
      uniform float uProgress; uniform float uTime; uniform float uPixel;
      uniform vec2 uRotation; uniform vec2 uPointer;
      varying vec3 vColor; varying float vAlpha;
      void main(){
        float p=clamp(uProgress,0.0,4.0);
        float f=fract(p); f=f*f*(3.0-2.0*f);
        vec3 a=position; vec3 b=form1;
        if(p>=1.0){a=form1;b=form2;}
        if(p>=2.0){a=form2;b=form3;}
        if(p>=3.0){a=form3;b=form4;}
        vec3 pos=p>=4.0?form4:mix(a,b,f);
        pos+=sin(vec3(seed*91.0,seed*73.0,seed*57.0)+uTime*.35)*.012;
        float ry=uRotation.x+sin(uTime*.19)*.15;
        float rx=uRotation.y;
        mat3 Y=mat3(cos(ry),0.,-sin(ry),0.,1.,0.,sin(ry),0.,cos(ry));
        mat3 X=mat3(1.,0.,0.,0.,cos(rx),sin(rx),0.,-sin(rx),cos(rx));
        pos=X*Y*pos;
        vec4 mv=modelViewMatrix*vec4(pos,1.);
        vec4 projected=projectionMatrix*mv;
        vec2 ndc=projected.xy/projected.w;
        float nearMouse=1.-smoothstep(.0,.45,distance(ndc,uPointer));
        mv.xy+=normalize(mv.xy-uPointer*2.+vec2(.001))*nearMouse*.09;
        gl_Position=projectionMatrix*mv;
        gl_PointSize=(2.1+seed*1.8)*uPixel*clamp(7.2/-mv.z,.55,1.6);
        float tint=clamp(pos.y*.25+.48+seed*.18,0.,1.);
        vec3 blue=vec3(.025,.20,1.0),cyan=vec3(.02,.85,1.0),violet=vec3(.42,.12,1.0);
        vColor=mix(mix(violet,blue,smoothstep(.05,.48,tint)),cyan,smoothstep(.42,.94,tint));
        vAlpha=(.45+.55*seed)*(.85+.15*sin(seed*60.+uTime*1.4));
      }`,
    fragmentShader:`
      varying vec3 vColor; varying float vAlpha;
      void main(){
        float d=length(gl_PointCoord-vec2(.5))*2.;
        if(d>1.)discard;
        float glow=pow(1.-d,1.15);
        gl_FragColor=vec4(vColor,glow*vAlpha);
      }`
  });
  const cloud=new THREE.Points(geometry,material);cloud.frustumCulled=false;scene.add(cloud);
  const canvas=renderer.domElement;
  function resize(){const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.position.z=w/h<.95?8.4:7.2;camera.updateProjectionMatrix();}
  new ResizeObserver(resize).observe(host);resize();
  let dragging=false,lastX=0,lastY=0,tx=0,ty=0;
  canvas.addEventListener('pointerdown',e=>{dragging=true;lastX=e.clientX;lastY=e.clientY;canvas.setPointerCapture(e.pointerId);});
  canvas.addEventListener('pointermove',e=>{
    const r=canvas.getBoundingClientRect();uniforms.uPointer.value.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);
    if(dragging){tx+=(e.clientX-lastX)*.009;ty=THREE.MathUtils.clamp(ty+(e.clientY-lastY)*.006,-1.2,1.2);lastX=e.clientX;lastY=e.clientY;}
  });
  function release(){dragging=false;uniforms.uPointer.value.set(9,9);}
  canvas.addEventListener('pointerup',release);canvas.addEventListener('pointercancel',release);
  canvas.addEventListener('pointerleave',()=>{if(!dragging)release();});
  let lastBeat=-1;
  function tick(time){
    requestAnimationFrame(tick);if(!active)return;
    const b=bounds();progress=THREE.MathUtils.clamp((window.scrollY-b.start)/b.range*4,0,4);
    display=reduced.matches?Math.round(progress):display+(progress-display)*.16;
    uniforms.uProgress.value=display;uniforms.uTime.value=reduced.matches?0:time*.001;
    uniforms.uRotation.value.set(tx,ty);
    const beat=Math.round(progress);
    if(beat!==lastBeat){lastBeat=beat;onBeat(beat);}
    const bar=document.querySelector('.scroll-progress span');if(bar)bar.style.transform='scaleX('+progress/4+')';
    renderer.render(scene,camera);
  }
  requestAnimationFrame(tick);
  return {goTo,setActive(v){active=v;if(v){resize();lastBeat=-1;}}};
}
