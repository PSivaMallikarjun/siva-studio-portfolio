import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { projects, about, journey, process, credentials } from './content.js';
import './style.css';
import { createParticleExperience } from './brain.js';
const app=document.querySelector('#app');
app.innerHTML=`
<header class="top"><a class="brand" href="#" aria-label="Studio home"><span class="monogram">S<span>.</span></span><span>Siva’s Studio<small>SIVA MALLIKARJUN PARVATHAM</small></span></a><button class="contactTop" data-panel="contact">Get in touch <span>↗</span></button></header>
<main>
<div class="motion-track" id="motion-track"><section class="motion-hero" id="motion-hero" aria-label="Intelligence in motion">
<div class="motion-copy"><div class="motion-kicker"><i></i> <span id="beat-kicker">SIVA / AI ENGINEERING</span></div><h1 id="beat-title">Intelligence<br>in <em>motion.</em></h1><p id="beat-description">I’m Siva Mallikarjun, an AI and software developer building agentic systems and cloud applications.</p><div class="hero-actions"><button class="blue-button" data-panel="work">Explore projects <span>↗</span></button><button class="studio-button" id="enter-studio">Enter 3D studio <span>→</span></button></div></div>
<div class="brain-view" id="brain-view" aria-label="Interactive particle sculpture. Scroll to change form and drag to rotate."><div class="brain-caption"><span>FIG. 01</span> Particle ring</div></div>
<div class="scroll-hint">SCROLL TO TRANSFORM ↓</div><div class="motion-index" aria-label="Scroll scenes"><button data-scene="0" aria-pressed="true">01 Ring</button><button data-scene="1" aria-pressed="false">02 Stars</button><button data-scene="2" aria-pressed="false">03 Galaxy</button><button data-scene="3" aria-pressed="false">04 Line</button><button data-scene="4" aria-pressed="false">05 Brain</button></div>
<div class="scroll-progress"><span></span></div>
</section></div>
<section class="living-section" id="living-section"><div class="living-inner"><div class="panel-eyebrow">SIVA’S STUDIO / PORTFOLIO</div><h2>Explore the work.</h2><p>Projects, experience and the ideas behind my AI engineering practice.</p><div class="living-projects">${projects.map(([name,type],i)=>`<button data-living-project="${i}"><small>PROJECT ${String(i+1).padStart(2,'0')}</small><strong>${name}</strong><span>${type} ↗</span></button>`).join('')}</div><button class="living-studio" id="living-studio">Enter the 3D studio →</button></div></section>
<section class="stage studio-stage" id="studio-stage" hidden>
<section class="intro"><div class="eyebrow"><i></i> HYDERABAD, INDIA</div><h1>A room full<br> of <em>ideas.</em></h1><p>Welcome to my interactive portfolio. Explore the objects in my studio to discover my work, journey and approach to AI.</p><button class="primary" data-panel="work">Explore my work <span>↗</span></button></section>
<div class="scene" id="scene" aria-label="Interactive 3D studio room"><div class="scene-loading">Preparing the studio…</div><div class="hotspots" id="hotspots"></div></div>
<div class="scene-tools"><button id="back-motion" aria-label="Return to motion hero" title="Return to motion hero">←</button><button id="rotate" aria-label="Rotate room" title="Rotate room">⟳</button><button id="reset" aria-label="Reset room view" title="Reset view">⌂</button></div>
</section></main>
<footer class="bottom"><div class="hint"><span class="mouse">✧</span><span>Explore the studio<small>Drag the brain · Enter the room</small></span></div><nav aria-label="Portfolio sections"><button data-panel="journey">Journey</button><button data-panel="about">About</button><button data-panel="work">Work</button><button data-panel="process">Process</button><button data-panel="credentials">Credentials</button></nav><span class="edition">STUDIO / 2026</span></footer>
<dialog id="panel" aria-labelledby="panel-title"><div class="panel-inner"><button class="close" aria-label="Close panel">×</button><div id="panel-content"></div></div></dialog>`;
const panel=document.querySelector('#panel'), content=document.querySelector('#panel-content');
let current='', page=0, selected=-1, previousFocus=null;
const titles={journey:'My Journey So Far',about:'About Me',work:'Selected Work',process:'Creative Process',contact:'Get in Touch',credentials:'Learning & Credentials'};
function render(){
 let html='';
 if(current==='journey') html='<div class="timeline">'+journey.map(([year,title,desc])=>`<article><span>${year}</span><div><h3>${title}</h3><p>${desc}</p></div></article>`).join('')+'</div>';
 if(current==='about'){let [title,desc]=about[page];html=`<div class="book"><span class="chapter">CHAPTER 0${page+1}</span><h3>${title}</h3><p>${desc}</p></div><div class="pager"><button data-page="-1" ${page===0?'disabled':''}>← Previous</button><span>${page+1} / ${about.length}</span><button data-page="1" ${page===about.length-1?'disabled':''}>Next →</button></div>`;}
 if(current==='work'){html=selected>=0?`<button class="back" data-back>← All projects</button><article class="book"><span class="chapter">${projects[selected][1]}</span><h3>${projects[selected][0]}</h3><p>${projects[selected][2]}</p><a class="primary" href="${projects[selected][3]}" target="_blank" rel="noopener noreferrer">Open project ↗</a></article>`:'<div class="project-list">'+projects.map(([name,type,desc],i)=>`<button data-project="${i}"><span class="number">${String(i+1).padStart(2,'0')}</span><span><strong>${name}</strong><small>${type}</small></span><b>↗</b></button>`).join('')+'</div>';}
 if(current==='process') html='<div class="timeline">'+process.map(([n,title,desc])=>`<article><span>${n}</span><div><h3>${title}</h3><p>${desc}</p></div></article>`).join('')+'</div>';
 if(current==='credentials') html='<p>Credentials listed on the original portfolio.</p><ul class="credentials">'+credentials.map(c=>`<li>${c}</li>`).join('')+'</ul>';
 if(current==='contact') html=`<p>For AI engineering roles, collaborations or a conversation, reach out through these channels.</p><div class="contact-links"><a href="mailto:sivamallikarjun2601@gmail.com">Email Siva ↗</a><a href="https://github.com/PSivaMallikarjun" target="_blank" rel="noopener noreferrer">GitHub ↗</a><a href="https://linkedin.com/in/sivamallikarjun/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a></div>`;
 content.innerHTML=`<div class="panel-eyebrow">SIVA’S STUDIO / ${current.toUpperCase()}</div><h2 id="panel-title">${titles[current]}</h2>${html}`;
}
function openPanel(key){if(!titles[key])return; previousFocus=document.activeElement;current=key;page=0;selected=-1;render();if(!panel.open)panel.showModal();document.querySelector('.close').focus();}
document.addEventListener('click',e=>{let el=e.target.closest('[data-panel],[data-page],[data-project],[data-back],.close');if(!el)return;if(el.dataset.panel)openPanel(el.dataset.panel);else if(el.dataset.page){page=Math.max(0,Math.min(about.length-1,page+Number(el.dataset.page)));render();content.querySelector('[data-page="1"]:not(:disabled)')?.focus();}else if(el.dataset.project!==undefined){selected=Number(el.dataset.project);render();content.querySelector('[data-back]')?.focus();}else if(el.hasAttribute('data-back')){selected=-1;render();}else panel.close();});
panel.addEventListener('click',e=>{if(e.target===panel)panel.close();});
panel.addEventListener('close',()=>previousFocus?.focus());
const studioHidden=()=>document.querySelector('#studio-stage').hidden;
const host=document.querySelector('#scene'), spots=document.querySelector('#hotspots');
let renderer;
try { renderer=new THREE.WebGLRenderer({antialias:true,alpha:true}); } catch { host.innerHTML='<div class="fallback">3D view unavailable. Use the section links below to explore.</div>'; }
if(renderer){
 renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
 renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.35;
 host.prepend(renderer.domElement);host.querySelector('.scene-loading')?.remove();
 const scene=new THREE.Scene(), camera=new THREE.OrthographicCamera(-8,8,6,-6,.1,100);
 const room=new THREE.Group();scene.add(room);
 const materials={};
 function mat(c,rough=.75,metal=0){let k=c+'_'+rough+'_'+metal;return materials[k]??=new THREE.MeshStandardMaterial({color:c,roughness:rough,metalness:metal});}
 function mesh(g,m,x,y,z,parent=room){let o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;}
 function box(x,y,z,a,b,c,col,p=room,r=.025){return mesh(new RoundedBoxGeometry(a,b,c,2,Math.min(r,a/3,b/3,c/3)),typeof col==='string'?mat(col):col,x,y,z,p);}
 function cyl(x,y,z,top,bot,h,col,p=room,n=32){return mesh(new THREE.CylinderGeometry(top,bot,h,n),typeof col==='string'?mat(col):col,x,y,z,p);}
 function ball(x,y,z,a,b,c,col,p=room){let o=mesh(new THREE.SphereGeometry(1,20,14),typeof col==='string'?mat(col):col,x,y,z,p);o.scale.set(a,b,c);return o;}
 function rod(a,b,r,col,p=room){let A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),d=B.clone().sub(A);let o=mesh(new THREE.CylinderGeometry(r,r,d.length(),12),mat(col,.45,.25),...A.clone().add(B).multiplyScalar(.5).toArray(),p);o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());return o;}
 const walnut='#70432c', edge='#412a22', brass='#c49454', cream='#e8d4ae', sage='#718679', dark='#26332e';
 // A cutaway room with individually laid floorboards.
 box(0,-.22,0,10.5,.38,6.8,edge);
 for(let i=0;i<20;i++){let x=-4.99+i*.525;box(x,-.013,0,.515,.08,6.55,['#a66d46','#ad744d','#a87149','#b17b52'][i%4]);}
 box(0,2.6,-3.36,10.5,5.4,.22,'#ad8164');
 box(-5.16,2.6,0,.22,5.4,6.7,'#936d56');
 box(0,.15,-3.19,10.2,.24,.12,edge);box(-5.0,.15,0,.12,.24,6.5,edge);
 box(0,5.27,-3.35,10.55,.12,.3,cream);box(-5.16,5.27,0,.3,.12,6.7,cream);
 // Printed artwork and screen textures.
 function texture(w,h,draw){let c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);let t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;}
 function art(type){return texture(400,480,(c,w,h)=>{c.fillStyle=['#e5cda5','#b8c2a1','#e5cda5'][type];c.fillRect(0,0,w,h);
 c.fillStyle=['#b55f42','#456958','#a56b42'][type];
 if(type===0){c.beginPath();c.arc(200,195,105,Math.PI,0);c.fill();c.fillRect(95,195,210,130);c.fillStyle='#e5cda5';c.beginPath();c.arc(200,195,57,Math.PI,0);c.fill();c.fillRect(143,195,114,132);}
 if(type===1){for(let i=0;i<6;i++){c.beginPath();c.arc(200,235,35+i*24,0,Math.PI*2);c.strokeStyle='#456958';c.lineWidth=9;c.stroke();}}
 if(type===2){for(let i=0;i<5;i++){c.beginPath();c.moveTo(35,170+i*26);c.bezierCurveTo(110,70+i*26,250,260+i*20,370,140+i*26);c.lineWidth=13;c.strokeStyle='#a56b42';c.stroke();}}
 c.fillStyle='#5b4938';c.font='15px monospace';c.fillText(['FORM STUDY / 01','FIELD NOTES / 02','MOTION / 03'][type],38,438);
 });}
 const hit=[];
 function interactive(group,key,anchor){group.userData.panel=key;hit.push(group);return {key,pos:new THREE.Vector3(...anchor)};}
 let anchors=[];
 function frame(x,y,w,h,t){let p=new THREE.Group();room.add(p);box(x,y,-3.18,w+.16,h+.16,.17,edge,p);box(x,y,-3.07,w+.035,h+.035,.045,brass,p);
 let m=new THREE.MeshStandardMaterial({map:art(t),roughness:.9});mesh(new THREE.PlaneGeometry(w-.07,h-.07),m,x,y,-3.035,p);return p;}
 let frames=new THREE.Group();room.add(frames);frames.add(frame(-2.9,3.68,1.13,1.48,0),frame(-1.48,3.88,.98,1.18,1),frame(-.23,3.74,1.02,1.35,2));
 anchors.push(interactive(frames,'journey',[-1.5,4.7,-2.9]));
 // Wall shelf and books
 let shelf=new THREE.Group();room.add(shelf);
 box(2.65,2.95,-2.87,3.45,.18,.77,walnut,shelf);
 for(let x of [1.25,4.05]){rod([x,2.87,-2.55],[x,2.45,-3.13],.045,brass,shelf);}
 let bookcols=['#7b8d74','#b56643','#d1ac73','#435c51','#b99b76','#8e5544'];
 for(let i=0;i<10;i++){let x=1.15+i*.18,h=.64+(i%4)*.085;box(x,3.04+h/2,-2.82,.15,h,.48,bookcols[i%6],shelf);box(x,3.15,-2.568,.11,.025,.012,brass,shelf);}
 box(3.52,3.1,-2.8,.85,.11,.52,'#9d5439',shelf);box(3.5,3.22,-2.8,.78,.10,.49,'#c1a47a',shelf);
 anchors.push(interactive(shelf,'about',[2.65,4.13,-2.7]));
 // Rug
 box(.1,.045,.35,6.5,.035,3.55,'#72574b');
 for(let j=0;j<3;j++){let z=-1.32+j*.12;box(.1,.07,z,6.25,.012,.028,cream);box(.1,.07,2.03-j*.12,6.25,.012,.028,cream);}
 // Desk and legs
 let desk=new THREE.Group();room.add(desk);
 box(.1,1.32,-.02,5.2,.22,2.12,walnut,desk,.07);
 box(.1,1.44,-.02,5.15,.035,2.07,'#95613f',desk);
 for(let x of [-2.15,2.35])for(let z of [-.8,.76]){box(x,.65,z,.15,1.26,.15,edge,desk);cyl(x,.12,z,.105,.105,.08,brass,desk);}
 box(.1,.55,-.8,4.6,.12,.12,edge,desk);
 // Laptop with custom UI on screen
 let laptop=new THREE.Group();room.add(laptop);laptop.position.set(.15,1.47,-.13);
 box(0,.035,.12,1.63,.07,1.04,mat('#424c48',.34,.55),laptop,.04);
 box(0,.076,.36,.46,.012,.28,'#64706a',laptop);
 for(let r=0;r<4;r++)for(let k=0;k<12;k++)box(-.68+k*.123,.08,-.23+r*.115,.102,.015,.083,'#202b28',laptop,.009);
 let lid=new THREE.Group();laptop.add(lid);lid.position.set(0,.06,-.39);lid.rotation.x=-.16;
 box(0,.51,0,1.65,1.04,.065,mat('#394640',.4,.5),lid,.045);
 let screen=texture(640,390,(c,w,h)=>{c.fillStyle='#172b27';c.fillRect(0,0,w,h);c.fillStyle='#9aba91';c.font='bold 24px sans-serif';c.fillText('Selected work',26,42);c.fillStyle='#657e6c';c.fillRect(26,57,588,2);for(let i=0;i<6;i++){let x=27+(i%3)*198,y=80+Math.floor(i/3)*144;c.fillStyle=['#466c59','#715340','#375d5b'][i%3];c.fillRect(x,y,181,124);c.strokeStyle='#b6d2a7';c.lineWidth=2;c.beginPath();c.arc(x+90,y+53,30,0,Math.PI*2);c.stroke();c.fillStyle='#d0dbbc';c.font='13px monospace';c.fillText('PROJECT 0'+(i+1),x+12,y+110);}});
 mesh(new THREE.PlaneGeometry(1.5,.89),new THREE.MeshStandardMaterial({map:screen,emissive:'#71876b',emissiveIntensity:.23}),0,.52,.039,lid);
 anchors.push(interactive(laptop,'work',[.15,2.8,-.3]));
 // Journal
 let journal=new THREE.Group();room.add(journal);journal.position.set(1.72,1.49,.27);journal.rotation.y=-.22;
 box(0,.03,0,.73,.07,.91,'#9e4f38',journal);box(.02,.07,0,.68,.07,.85,cream,journal);box(0,.115,0,.73,.035,.91,'#a65c42',journal);
 box(-.26,.138,0,.025,.01,.84,brass,journal);
 anchors.push(interactive(journal,'about',[1.75,1.8,.4]));
 // Anglepoise lamp
 let lamp=new THREE.Group();room.add(lamp);
 cyl(-1.91,1.53,-.52,.36,.39,.13,dark,lamp);
 rod([-1.91,1.59,-.52],[-2.14,2.36,-.55],.052,brass,lamp);
 rod([-2.14,2.36,-.55],[-1.61,2.79,-.5],.052,brass,lamp);
 ball(-2.14,2.36,-.55,.09,.09,.09,brass,lamp);
 let shade=cyl(-1.56,2.69,-.48,.12,.34,.3,dark,lamp);shade.rotation.z=.2;
 cyl(-1.53,2.54,-.48,.27,.27,.025,new THREE.MeshStandardMaterial({color:'#ffcf83',emissive:'#ffad50',emissiveIntensity:1}),lamp);
 let light=new THREE.PointLight('#ffbd74',12,5,2);light.position.set(-1.55,2.45,-.42);scene.add(light);
 // Camera on desk
 let cam=new THREE.Group();room.add(cam);cam.position.set(-1.12,1.65,.55);cam.rotation.y=.22;
 box(0,.14,0,.5,.29,.24,'#27312e',cam);box(-.08,.3,0,.19,.09,.17,'#36423b',cam);
 let lens=cyl(0,.14,.18,.13,.13,.19,mat('#35403a',.3,.4),cam);lens.rotation.x=Math.PI/2;
 let glass=cyl(0,.14,.285,.085,.085,.012,mat('#466c68',.17,.45),cam);glass.rotation.x=Math.PI/2;
 anchors.push(interactive(cam,'process',[-1.12,2.02,.58]));
 // Mug
 cyl(1.14,1.66,-.67,.15,.13,.34,'#d2ab75');cyl(1.14,1.837,-.67,.12,.12,.008,'#483325');
 let handle=mesh(new THREE.TorusGeometry(.105,.026,12,28),mat('#d2ab75'),1.31,1.69,-.67);
 // Plant pots with individually angled leaves
 function plant(x,y,z,s){let p=new THREE.Group();room.add(p);p.position.set(x,y,z);p.scale.setScalar(s);
 cyl(0,.25,0,.32,.23,.5,'#a75f42',p);cyl(0,.49,0,.34,.34,.09,'#bd7551',p);cyl(0,.54,0,.28,.28,.025,'#44362a',p);
 for(let i=0;i<13;i++){let a=i*2.39996, h=.75+(i%4)*.17,dx=Math.cos(a)*(.18+(i%3)*.12),dz=Math.sin(a)*(.18+(i%3)*.12);
 rod([0,.53,0],[dx,h,dz],.014,'#577046',p);
 let l=ball(dx,h+.12,dz,.12,.28,.075,['#66845b','#789064','#4d704e'][i%3],p);l.rotation.z=-dx*1.8;l.rotation.x=dz*1.8;}
 return p;}
 plant(4.25,0,1.55,1.45);plant(-3.65,0,-1.95,1.1);
 // Chair
 let chair=new THREE.Group();room.add(chair);chair.position.set(.25,0,1.72);chair.rotation.y=-.13;
 cyl(0,.39,0,.065,.065,.65,mat('#6e6a53',.4,.4),chair);
 for(let i=0;i<5;i++){let a=i*Math.PI*2/5;rod([0,.22,0],[Math.cos(a)*.54,.11,Math.sin(a)*.54],.038,edge,chair);}
 box(0,.76,0,.88,.16,.8,sage,chair,.12);box(0,1.16,.33,.89,.83,.15,sage,chair,.13);
 // Side wall trim detail
 for(let z of [-2.5,-1.2,.1,1.4,2.7])box(-5.025,.67,z,.04,.95,.035,'#79583f');
 scene.add(new THREE.HemisphereLight('#ffe2b3','#806955',2.0));
 let sun=new THREE.DirectionalLight('#ffe1af',3.1);sun.position.set(3,9,5);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:.5,far:35});sun.shadow.normalBias=.035;scene.add(sun);
 let fill=new THREE.DirectionalLight('#c5d9de',1.1);fill.position.set(-4,5,1);scene.add(fill);
 const labels={journey:'01  Journey',about:'02  About',work:'03  Work',process:'04  Process'};
 // One label per section, attached to the room in screen space.
 let visibleAnchors=anchors.slice(0,3).concat(anchors.filter(a=>a.key==='process'));
 let pins=visibleAnchors.map(a=>{let b=document.createElement('button');b.className='pin';b.dataset.panel=a.key;b.innerHTML='<span class="pin-dot"></span>'+labels[a.key];spots.append(b);return b;});
 let yaw=.52, targetYaw=.52, pitch=.43, targetPitch=.43, dragging=false, startX=0,startY=0,lastX=0,lastY=0,moved=false;
 let width=1,height=1;
 function resize(){width=host.clientWidth;height=host.clientHeight;if(!width||!height)return;renderer.setSize(width,height,false);}
 new ResizeObserver(resize).observe(host);resize();
 function updateCamera(){
 let radius=20;camera.position.set(radius*Math.sin(yaw)*Math.cos(pitch),2.0+radius*Math.sin(pitch),radius*Math.cos(yaw)*Math.cos(pitch));camera.lookAt(0,2,0);camera.updateMatrixWorld();
 // Fit all corners of the cutaway into the available viewport.
 let maxX=0,maxY=0;for(let x of [-5.4,5.4])for(let y of [-.5,5.5])for(let z of [-3.6,3.5]){
 let v=new THREE.Vector3(x,y,z).applyMatrix4(camera.matrixWorldInverse);maxX=Math.max(maxX,Math.abs(v.x));maxY=Math.max(maxY,Math.abs(v.y));}
 let aspect=width/height, half=Math.max(maxY*1.08,maxX*1.07/aspect);
 camera.left=-half*aspect;camera.right=half*aspect;camera.top=half;camera.bottom=-half;camera.updateProjectionMatrix();
 }
 let ray=new THREE.Raycaster(),mouse=new THREE.Vector2();
 function pick(e){let r=renderer.domElement.getBoundingClientRect();mouse.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(mouse,camera);
 let hits=ray.intersectObjects(hit,true);if(!hits.length)return null;let obj=hits[0].object;while(obj&&!obj.userData.panel)obj=obj.parent;return obj?.userData.panel;}
 renderer.domElement.addEventListener('pointerdown',e=>{if(e.button!==0)return;dragging=true;moved=false;startX=lastX=e.clientX;startY=lastY=e.clientY;renderer.domElement.setPointerCapture(e.pointerId);});
 renderer.domElement.addEventListener('pointermove',e=>{if(dragging){if(Math.hypot(e.clientX-startX,e.clientY-startY)>5)moved=true;if(moved){targetYaw=THREE.MathUtils.clamp(targetYaw-(e.clientX-lastX)*.007,-.25,1.15);targetPitch=THREE.MathUtils.clamp(targetPitch+(e.clientY-lastY)*.004,.18,.78);}lastX=e.clientX;lastY=e.clientY;renderer.domElement.style.cursor='grabbing';}else renderer.domElement.style.cursor=pick(e)?'pointer':'grab';});
 renderer.domElement.addEventListener('pointerup',e=>{if(dragging&&!moved){let key=pick(e);if(key)openPanel(key);}dragging=false;renderer.domElement.style.cursor='grab';});
 renderer.domElement.addEventListener('pointercancel',()=>{dragging=false;});
 document.querySelector('#rotate').addEventListener('click',()=>{targetYaw=targetYaw>=1?-.25:Math.min(1.15,targetYaw+.42);});
 document.querySelector('#reset').addEventListener('click',()=>{targetYaw=.52;targetPitch=.43;});
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 function animate(){requestAnimationFrame(animate);if(studioHidden())return;let ease=reduced.matches?1:.12;yaw+=(targetYaw-yaw)*ease;pitch+=(targetPitch-pitch)*ease;updateCamera();renderer.render(scene,camera);
 visibleAnchors.forEach((a,i)=>{let v=a.pos.clone().project(camera);pins[i].style.left=(v.x*.5+.5)*width+'px';pins[i].style.top=(-v.y*.5+.5)*height+'px';});
 }
 animate();
}

const hero=document.querySelector('#motion-hero'), studio=document.querySelector('#studio-stage');
const track=document.querySelector('#motion-track'), living=document.querySelector('#living-section');
const beats=[
 ['SIVA / AI ENGINEERING','Intelligence<br>in <em>motion.</em>','I’m Siva Mallikarjun, an AI and software developer building agentic systems and cloud applications.','Particle ring'],
 ['01 / SIGNALS','From signals<br>to <em>insight.</em>','Useful AI starts with understanding the signals in data, documents and user interactions.','Starfield'],
 ['02 / CONNECTIONS','Connected<br><em>knowledge.</em>','My work connects retrieval, reasoning and tools into practical agentic workflows.','Spiral galaxy'],
 ['03 / DELIVERY','A clear path<br>to <em>production.</em>','From prototypes to cloud deployment, I focus on testing, observability and reliable services.','Linear flow'],
 ['04 / INTELLIGENCE','Built for<br><em>intelligence.</em>','Explore my projects and the interactive studio to see how these ideas come together.','Neural form']
];
const experience=createParticleExperience(document.querySelector('#brain-view'),i=>{
 const [k,t,d,c]=beats[i];
 if(hero.dataset.beat===String(i))return;
 hero.dataset.beat=String(i);
 document.querySelector('#beat-kicker').textContent=k;
 document.querySelector('#beat-title').innerHTML=t;
 document.querySelector('#beat-description').textContent=d;
 document.querySelector('.brain-caption').innerHTML='<span>FIG. 0'+(i+1)+'</span> '+c;
 document.querySelectorAll('[data-scene]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.scene)===i)));
});
function showStudio(show){
 track.hidden=show;living.hidden=show;studio.hidden=!show;experience.setActive(!show);
 window.scrollTo({top:0,behavior:'instant'});window.dispatchEvent(new Event('resize'));
 if(show)document.querySelector('#rotate').focus();else document.querySelector('#enter-studio').focus();
}
document.querySelector('#enter-studio').addEventListener('click',()=>showStudio(true));
document.querySelector('#living-studio').addEventListener('click',()=>showStudio(true));
document.querySelector('#back-motion').addEventListener('click',()=>showStudio(false));
document.querySelector('.brand').addEventListener('click',e=>{e.preventDefault();showStudio(false);});
document.querySelectorAll('[data-scene]').forEach(b=>b.addEventListener('click',()=>experience.goTo(Number(b.dataset.scene))));
document.querySelectorAll('[data-living-project]').forEach(b=>b.addEventListener('click',()=>{
 previousFocus=b;current='work';selected=Number(b.dataset.livingProject);render();panel.showModal();document.querySelector('.close').focus();
}));
