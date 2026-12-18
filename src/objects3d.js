import {WebGLRenderer,Scene,OrthographicCamera,PMREMGenerator,DirectionalLight,Group,Mesh,MeshPhysicalMaterial,MeshBasicMaterial,Color,Float32BufferAttribute,CapsuleGeometry,SphereGeometry,TorusGeometry,CylinderGeometry,LatheGeometry,TubeGeometry,ExtrudeGeometry,CircleGeometry,Shape,Vector2,Vector3,CatmullRomCurve3,CanvasTexture,SRGBColorSpace,NeutralToneMapping} from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {mergeGeometries,toCreasedNormals} from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// the Intera coin keeps the original logo colours (yellow, navy, red)
const GOLD='#ffb23e',NAVY='#1c1d1b',RED='#ffd27a',WHITE='#f7f6f2',SKY='#bdbab0';
// one part: geometry + colour + surface (0 smooth plastic, 1 metal, 2 glowing)
const part=(geo,color,type=0,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>{
  let q=geo.index?geo.toNonIndexed():geo;q=q.clone();
  if(rx)q.rotateX(rx);if(ry)q.rotateY(ry);if(rz)q.rotateZ(rz);q.translate(x,y,z);
  q.deleteAttribute('uv');q.clearGroups();
  const c=new Color(color),n=q.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++)c.toArray(a,i*3);
  q.setAttribute('color',new Float32BufferAttribute(a,3));return{q,type};
};
const box=(w,h,d,r)=>new RoundedBoxGeometry(w,h,d,6,r);
const tube=(pts,r,closed)=>new TubeGeometry(new CatmullRomCurve3(pts.map(p=>new Vector3(...p)),closed),96,r,18,closed);
const link=(w,h)=>Array.from({length:32},(_,i)=>{const a=i/32*Math.PI*2,c=Math.cos(a),s=Math.sin(a);return[Math.sign(c)*Math.abs(c)**.75*w,Math.sign(s)*Math.abs(s)**.75*h,0]});
const puff=(shape,d,b=.07)=>{const q=new ExtrudeGeometry(shape,{depth:d,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:6,curveSegments:40});q.translate(0,0,-d/2);return toCreasedNormals(q,.7)};
const arrow=()=>{const s=new Shape(),r=.1;s.moveTo(-.95,-.2);s.lineTo(.22,-.2);s.lineTo(.22,-.46);s.quadraticCurveTo(.22,-.64,.38,-.54);s.lineTo(1.08,-r);s.quadraticCurveTo(1.22,0,1.08,r);s.lineTo(.38,.54);s.quadraticCurveTo(.22,.64,.22,.46);s.lineTo(.22,.2);s.lineTo(-.95,.2);s.quadraticCurveTo(-1.15,.2,-1.15,0);s.quadraticCurveTo(-1.15,-.2,-.95,-.2);return s};
// coin: a lathed profile gives a rounded rim and lip
const coin=()=>{const p=[[0,.1],[.78,.1],[.81,.11],[.84,.15],[.88,.175],[.93,.175],[.97,.155],[.995,.11],[1,.06]],v=[...p,...p.map(([x,y])=>[x,-y]).reverse()].reverse().map(([x,y])=>new Vector2(x,y));
  return new LatheGeometry(v,96)};
const half=s=>{const h=new Shape();h.absarc(s*.04,0,.5,Math.PI/2,s<0?Math.PI*1.5:-Math.PI/2,s>0);return h};
const faces=f=>[...f(0),...f(Math.PI)];
const MODEL={
  intera:()=>[part(coin(),'#ffc04a',1,0,0,0,Math.PI/2),...faces(r=>[part(puff(half(-1),.05,.035).translate(0,.14,.13),'#1b2f57',0,0,0,0,0,r),part(puff(half(1),.05,.035).translate(0,-.14,.13),'#e2382d',0,0,0,0,0,r)])],
  usdc:()=>[part(coin(),NAVY,0,0,0,0,Math.PI/2)],
  eth:()=>[part(coin(),RED,0,0,0,0,Math.PI/2)],
  agent:()=>[part(box(2,1.55,1.3,.5),WHITE),part(box(1.58,.98,.3,.15),NAVY,0,0,-.02,.58),
    ...[-.36,.36].map(x=>part(new CapsuleGeometry(.12,.16,8,20),SKY,2,x,.04,.72)),
    part(new TorusGeometry(.17,.038,12,24,Math.PI),SKY,2,0,-.2,.735,0,0,Math.PI),
    ...[-1,1].map(s=>part(box(.3,.66,.62,.14),RED,0,s*1.07,0,0)),
    part(new CapsuleGeometry(.06,.3,6,14),WHITE,0,0,.92,0),part(new SphereGeometry(.18,28,20),GOLD,1,0,1.2,0)],
  chain:()=>[part(tube(link(.8,.5),.17,true),GOLD,1,-.56,0,0),part(tube(link(.8,.5),.17,true),RED,0,.56,0,0,Math.PI/2)],
  key:()=>[part(new TorusGeometry(.47,.17,24,64),GOLD,1,-.82,0,0),part(new CapsuleGeometry(.15,1.45,10,24),GOLD,1,.42,0,0,0,0,Math.PI/2),part(box(.22,.5,.24,.08),GOLD,1,.72,-.28,0),part(box(.22,.62,.24,.08),GOLD,1,1.08,-.33,0)],
  lock:()=>[part(tube([[-.5,-.1,0],[-.5,.35,0],[-.42,.72,0],[0,1,0],[.42,.72,0],[.5,.35,0],[.5,-.1,0]],.14,false),WHITE,1),part(box(1.75,1.32,.8,.3),NAVY,0,0,-.5,0),
    part(new CylinderGeometry(.2,.2,.08,32),GOLD,1,0,-.38,.4,Math.PI/2),part(box(.16,.42,.08,.04),GOLD,1,0,-.65,.4)],
  swap:()=>[part(puff(arrow(),.16,.1),NAVY,0,0,.6,0),part(puff(arrow(),.16,.1),RED,0,0,-.6,0,0,0,Math.PI)],
  wallet:()=>[part(box(1.6,.9,.08,.04),WHITE,0,-.05,.62,.02,0,0,.05),part(box(1.5,.9,.08,.04),GOLD,0,.1,.48,.14,0,0,-.03),part(box(2.3,1.55,.62,.28),RED,0,0,-.12,0),part(box(2.34,.5,.66,.24),'#e89a12',0,0,-.66,0),
    part(box(.95,.5,.3,.14),NAVY,0,.78,-.08,.3),part(new SphereGeometry(.13,24,18),GOLD,1,.6,-.08,.46)]
};
const TEXT={usdc:'USDC',eth:'ETH'};
const label=(w)=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d'),t=new CanvasTexture(c);t.colorSpace=SRGBColorSpace;t.anisotropy=8;
  const paint=()=>{x.clearRect(0,0,256,256);x.font=`700 ${w.length>3?76:100}px "Bricolage Grotesque",sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillStyle='#f7f6f2';x.fillText(w,128,134);t.needsUpdate=true};
  paint();document.fonts?.load('700 80px "Bricolage Grotesque"').then(paint,()=>{});return t};

window.makeObjects3D=(after)=>{
  const cv=document.createElement('canvas');cv.className='objects';cv.setAttribute('aria-hidden','true');
  const R=new WebGLRenderer({canvas:cv,alpha:true,antialias:true,powerPreference:'high-performance'});
  R.toneMapping=NeutralToneMapping;R.toneMappingExposure=1.08;R.setClearColor(0,0);
  const S=new Scene(),cam=new OrthographicCamera(0,1,0,-1,1,90000);cam.position.z=80000;
  const pm=new PMREMGenerator(R);S.environment=pm.fromScene(new RoomEnvironment(),.035).texture;S.environmentIntensity=.75;pm.dispose();
  const sun=new DirectionalLight('#ffffff',2.3);sun.position.set(-.6,1,1.1);const rim=new DirectionalLight('#ffe9bf',1.3);rim.position.set(1,.1,-.4);S.add(sun,rim);
  const GEO={},TEX={},pool={},mask=new MeshBasicMaterial({colorWrite:false,transparent:true});
  const geo=k=>GEO[k]??=(()=>{const P=MODEL[k](),types=[0,1,2].filter(t=>P.some(p=>p.type===t)),gs=types.map(t=>mergeGeometries(P.filter(p=>p.type===t).map(p=>p.q)));return{g:mergeGeometries(gs,true),types}})();
  const mat=t=>t===2?new MeshBasicMaterial({vertexColors:true,transparent:true,toneMapped:false}):new MeshPhysicalMaterial({vertexColors:true,transparent:true,metalness:t?.38:0,roughness:t?.3:.34,clearcoat:t?.6:.7,clearcoatRoughness:.22});
  function make(k){
    const{g,types}=geo(k),o=new Group(),ms=types.map(mat),a=new Mesh(g,types.map(()=>mask)),b=new Mesh(g,ms);o.add(a,b);o.rotation.order='ZXY';
    const extra=[];
    if(TEXT[k]){TEX[k]??=label(TEXT[k]);const m=new MeshBasicMaterial({map:TEX[k],transparent:true,depthWrite:false,toneMapped:false});ms.push(m);
      for(const r of[0,Math.PI]){const d=new Mesh(new CircleGeometry(.78,48),m);d.rotation.y=r;d.position.z=r?-.112:.112;o.add(d);extra.push(d)}}
    for(const m of o.children)m.frustumCulled=false;
    S.add(o);return{o,a,b,extra,ms};
  }
  let w=0,h=0,d=0;
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();cv.remove();api.dead=true});
  const api={dead:false,render(list,W,H,dpr){
    if(w!==W||h!==H||d!==dpr){w=W;h=H;d=dpr;R.setPixelRatio(dpr);R.setSize(W,H,false);cam.right=W;cam.bottom=-H;cam.updateProjectionMatrix()}
    const used={};
    list.forEach((q,i)=>{
      const n=used[q.kind]=(used[q.kind]??-1)+1,s=(pool[q.kind]??=[])[n]??=make(q.kind);
      s.o.visible=true;s.o.position.set(q.X,-q.Y,i*700);s.o.scale.setScalar(q.k);s.o.rotation.set(q.b,q.a,-q.c);
      s.a.renderOrder=i*3;s.b.renderOrder=i*3+1;s.extra.forEach(e=>e.renderOrder=i*3+2);s.ms.forEach(m=>m.opacity=q.al);
    });
    for(const k in pool)pool[k].forEach((s,i)=>{if(i>(used[k]??-1))s.o.visible=false});
    R.render(S,cam);
  }};
  // prepare every model up front so scrolling never stutters
  for(const k in MODEL)(pool[k]=[make(k)]);R.compile(S,cam);
  after.after(cv);return api;
};
document.dispatchEvent(new Event('objects3d'));
