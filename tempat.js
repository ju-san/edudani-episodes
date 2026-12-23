/* Places outside the classroom, shared by episode packs. List this file before the units that use it in index.json.
   In build(G,R):  const U=K.tempat.perpus(R);   // also kantin, halaman, rumah, lapangan, koperasi, kebun, lab, dapur, keluarga, jemuran,
   // pasar, kota, taman
   The engine always builds the classroom first; a place empties that room and puts its own things in R.world.
   Same footprint as the classroom: x -5..5, back wall z=-4, camera at +z. Things can be dragged within x ±4.6, z ±3.6.
   U.tag(obj,text,opt)   label that follows an object (readable on a phone, unlike text on a 3D sign)
   U.card(title)         card with clues or buttons (call it after U.view); .set(html), .on(fn(button))
   U.after(ms,fn)        setTimeout that is dropped when the player leaves the episode
   U.tick(fn)            runs every frame until the player leaves
   U.wrong(G,n,pos)      take n points off and show it
   U.view(halfWidth,z,up) move the camera closer so that x ±halfWidth fills the screen; z / up: look further to the
                         front (landscape / upright phone, where a higher `up` keeps the scene above the card)
   U.hop(obj)            a little jump
   K.tempat.alat         small helpers: put, grp, kid, touch, opts, quiz (questions with answer buttons), ...
   K.tempat.walk(char,x,z,{speed,face,pose})  walk there (apps without walking: jump there); returns a Promise */
(function(){
const {P,m,PI,V}=K.kit,L=K.kit.L||((id)=>id);
const {box,part,ell,lathe,M}=K;
// grown-ups are about 30% taller than the children, also in apps up to 1.24 where it was only 15%
if(K.makeChar&&!K.makeChar.tinggi){const buat=K.makeChar;K.makeChar=(id,pose)=>{const c=buat(id,pose);if(/^guru/.test(id)&&c.scale.x<1.22)c.scale.setScalar(1.22);return c;};K.makeChar.tinggi=true;}
const DIM=0.78; // how much softer the light is outside the classroom
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const at=(o,x,y,z,ry=0)=>{o.position.set(x,y,z);o.rotation.y=ry;return o;};
const grp=(parent,x=0,y=0,z=0,ry=0)=>{const g=at(new THREE.Group(),x,y,z,ry);if(parent)parent.add(g);return g;};
const mat={
  cream:M(0xfbf0d9),brick:M(0xc65f45),roof:M(0xb5482f),stone:M(0xcfd3d6),trunk:M(0x8a5e3b),leaf2:M(0x6bb35a),
  sky:M(0xa9dcf2),steel:M(0xc3ccd4,{rough:0.4}),water:M(0x6cc4ea,{opacity:0.8}),quilt:M(0x5b8fd6),quiltD:M(0x3f6fb3),sheet:M(0xf7f7f4),
  rug:M(0xe9a6a0),rugD:M(0xd98781),lampOn:new THREE.MeshBasicMaterial({color:0xffe28a}),lampOff:M(0xd9d4c5),plastic:M(0xe8c33a),leafWrap:M(0x4c8f46),banana:M(0xf2cf45)
};

/* ---------- labels, cards, timers: plain page elements on top of the 3D view ---------- */
const CSS=`
body:not(.playing) .epx{display:none}
.epx{position:fixed;inset:0;pointer-events:none;z-index:3;font-family:inherit}
.epx .tg{position:absolute;left:0;top:0;white-space:nowrap;background:#fff;color:#17202b;font-weight:900;font-size:13px;line-height:1;padding:5px 9px;border-radius:99px;box-shadow:0 2px 0 #0002;border:2px solid var(--c,#c4ccd5)}
.epx .tg.big{font-size:20px;padding:6px 11px}
.epx .tg.q{background:#f3c33c;border-color:#fff;font-size:17px;padding:5px 11px}
.epx .cd{position:absolute;z-index:1;pointer-events:auto;inset-inline-start:calc(10px + var(--sa-left,0px));top:calc(64px + var(--sa-top,0px));width:min(310px,36vw);background:#fff;border-radius:18px;box-shadow:0 4px 0 #c4ccd5;display:flex;flex-direction:column;max-height:calc(100% - 150px);overflow:hidden}
.epx .cd>button{all:unset;box-sizing:border-box;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:8px;min-height:44px;padding:8px 14px;font-weight:900;font-size:16px;line-height:1.2;color:#1d4f91}
.epx .cd>button:focus-visible{outline:3px solid #f3c33c;outline-offset:-3px;border-radius:18px}
.epx .cd>button i{font-style:normal;transition:transform .2s;flex:none}
.epx .cd.shut>button i{transform:rotate(180deg)}
.epx .cd.shut .bd{display:none}
.epx .bd{padding:0 14px 12px;overflow:auto;font-weight:700;font-size:15px;line-height:1.35}
.epx .bd p{margin:0 0 8px}
.epx .bd ul{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:6px}
.epx .bd li{display:flex;gap:8px;align-items:flex-start}
.epx .bd li>b{flex:none;width:22px;height:22px;border-radius:50%;display:grid;place-items:center;background:#eef3f8;color:#5d6670;font-size:13px;font-weight:900}
.epx .bd li.ok>b{background:#2f9e5b;color:#fff}.epx .bd li.no>b{background:#d7262e;color:#fff}
.epx .bd .wheels .go{flex:1;align-self:stretch;height:auto;min-height:44px;width:auto;margin:28px 0 3px;background:#d7262e;box-shadow:0 3px 0 #9e1820;font-size:17px}
.epx .bd .opts{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
.epx .bd .opts button{flex:1 1 40%;min-height:44px;padding:0 10px;font-size:15px}
.epx .bd .opts button:disabled{opacity:.4}
.epx .bd .wheels{display:flex;gap:10px;justify-content:center;margin:8px 0 2px}
.epx .bd .wheels div{display:flex;flex-direction:column;align-items:center;gap:4px;font-size:24px;font-weight:900;line-height:1}
.epx .bd .wheels button{min-height:40px;width:54px;padding:0;background:#1d4f91;box-shadow:0 3px 0 #123461;font-size:16px}
.epx .bd .wheels output{font-size:30px;width:54px;text-align:center;border:2px solid #d4d9de;border-radius:10px;padding:5px 0;box-sizing:border-box}
@media (orientation:portrait),(max-height:460px){.epx .tg{font-size:11px;padding:3px 7px}.epx .tg.big{font-size:15px;padding:3px 8px}.epx .tg.q{font-size:14px;padding:3px 9px}}
@media (orientation:portrait){.epx .cd{top:auto;bottom:calc(70px + var(--sa-bottom,0px));inset-inline:calc(10px + var(--sa-left,0px)) calc(10px + var(--sa-right,0px));width:auto;max-height:40%}.epx .cd.tall{max-height:50%}}
@media (max-height:460px){.epx .cd{top:calc(56px + var(--sa-top,0px));max-height:calc(100% - 66px)}.epx .bd{font-size:13px}.epx .cd>button{min-height:38px;font-size:14px}}
@media (prefers-reduced-motion:reduce){.epx .cd>button i{transition:none}}`;
{let st=document.getElementById('epxCss');if(!st){st=document.createElement('style');st.id='epxCss';document.head.appendChild(st);}st.textContent=CSS;}

// empty the classroom and start a fresh overlay; everything is taken down again when another room is built
function begin(R,sky){
  if(K.epxClean)K.epxClean();
  const W=R.world;W.children.slice().forEach(c=>W.remove(c));
  K.walls={left:grp(W),right:grp(W),back:grp(W)};K.lamps=[];
  const oldSky=K.scene.background;if(sky!=null)K.scene.background=new THREE.Color(sky);
  const root=document.createElement('div');root.className='epx';document.body.appendChild(root);
  const tags=[],ticks=[],tmp=new THREE.Vector3();let half=4.5,fr=0;
  // softer light than the classroom: weaker lights and reflections while a place is shown (undone in clean)
  const lights=[];K.scene.traverse(o=>{if(o.isDirectionalLight||o.isHemisphereLight){lights.push([o,o.intensity]);o.intensity*=DIM;}});
  const dimmed=new Map(),dim=()=>W.traverse(o=>{if(!o.isMesh)return;for(const mt of [].concat(o.material))if(mt&&typeof mt.envMapIntensity==='number'&&!dimmed.has(mt)){dimmed.set(mt,mt.envMapIntensity);mt.envMapIntensity*=DIM;}});
  const alive=()=>K.world===W;
  const shown=o=>{while(o&&o!==W){if(!o.visible)return false;o=o.parent;}return !!o;};
  const frame=(dt,t)=>{
    if(!alive()){clean();return;}
    if(fr++%30===0)dim(); // also things added later
    for(const f of ticks)f(dt,t);
    for(const g of tags){
      const ok=shown(g.obj);let p=null;
      if(ok){g.obj.getWorldPosition(tmp);tmp.y+=g.dy;p=K.toScreen(tmp);}
      g.el.hidden=!ok||p.behind;if(g.el.hidden)continue;
      const w=g.w||(g.w=g.el.offsetWidth/2+4),x=Math.min(innerWidth-w,Math.max(w,p.x)); // stay on the screen
      g.el.style.transform=`translate(${x.toFixed(1)}px,${p.y.toFixed(1)}px) translate(-50%,${g.below?'15%':'-100%'})`;
    }
  };
  function clean(){K.tickers.delete(frame);root.remove();K.scene.background=oldSky;lights.forEach(([o,i])=>{o.intensity=i;});dimmed.forEach((v,mt)=>{mt.envMapIntensity=v;});if(K.epxClean===clean)K.epxClean=null;}
  K.epxClean=clean;K.tickers.add(frame);
  return {
    W,walls:K.walls,alive,
    tag(obj,text,{dy=1.25,color,cls='',below=false}={}){
      const el=document.createElement('span');el.className='tg '+cls;el.textContent=text;el.hidden=true;if(color)el.style.setProperty('--c',color);root.appendChild(el);
      const g={obj,dy,el,below,w:0,remove(){el.remove();const i=tags.indexOf(g);if(i>=0)tags.splice(i,1);}};tags.push(g);return g;
    },
    card(title){
      const el=document.createElement('div');el.className='cd';el.dir='auto';
      el.innerHTML='<button type="button" aria-expanded="true"><span></span><i>▾</i></button><div class="bd"></div>';root.appendChild(el);
      const hd=el.querySelector('button'),bd=el.querySelector('.bd');
      const fold=f=>{el.classList.toggle('shut',f);hd.setAttribute('aria-expanded',String(!f));};
      hd.addEventListener('click',()=>fold(!el.classList.contains('shut')));
      const c={el,fold,title(t){hd.firstChild.textContent=t;},set(h){bd.innerHTML=h;},on(fn){bd.addEventListener('click',e=>{const b=e.target.closest('button');if(b&&!b.disabled)fn(b);});}};
      c.title(title);
      if(K.camera.aspect>=0.9){const w=K.view.r*Math.tan(K.camera.fov*PI/360)*K.camera.aspect;K.view.tgt.x-=(K.rtl&&K.rtl()?-1:1)*Math.max(0,Math.min(w*0.34,w*0.78-half));} // lying phone: use the free space next to the card
      return c;
    },
    after(ms,fn){setTimeout(()=>{if(alive())fn();},ms);},
    tick(fn){ticks.push(fn);},
    wrong(G,n,pos){
      G.score=Math.max(0,G.score-n);K.sfx('bad');if(!pos)return;
      const p=K.toScreen(pos),d=document.createElement('div');d.className='float minus';d.textContent='−'+n;d.style.left=p.x+'px';d.style.top=p.y+'px';
      document.body.appendChild(d);setTimeout(()=>d.remove(),1000);
    },
    view(halfW,z=0,up=0){
      half=halfW;
      const c=K.camera,t=Math.tan(c.fov*PI/360),v=K.view;
      v.r=Math.min(v.r,Math.max(halfW*1.12/(t*c.aspect),4.05/t));v.tgt.z+=c.aspect<0.9?up:z;
    },
    hop(o,h=0.28,ms=420){const y=o.position.y;return K.tween(ms,k=>{o.position.y=y+Math.sin(k*PI)*h;}).then(()=>{o.position.y=y;});}
  };
}

/* ---------- building blocks ---------- */
function sign(w,h,text,bg='#1d4f91',fg='#fff'){
  return P.poster(w,h,(x,cw,ch)=>{x.fillStyle=bg;x.fillRect(0,0,cw,ch);x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';
    let s=Math.round(ch*0.62);do{x.font=`900 ${s}px Nunito, sans-serif`;s-=2;}while(s>10&&x.measureText(text).width>cw*0.9);x.fillText(text,cw/2,ch/2);});
}
function ground(W,size,rep,draw){
  const t=K.canvasTex(256,256,draw);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep,rep);
  const f=new THREE.Mesh(new THREE.PlaneGeometry(size,size),new THREE.MeshStandardMaterial({map:t,color:0xcccccc,roughness:1,envMapIntensity:0.4}));
  f.rotation.x=-PI/2;f.position.set(0,0,1);f.receiveShadow=true;W.add(f);return f;
}
const tiles=(a,b,line)=>(x)=>{x.fillStyle=a;x.fillRect(0,0,256,256);x.fillStyle=b;x.fillRect(0,0,128,128);x.fillRect(128,128,128,128);x.strokeStyle=line;x.lineWidth=3;x.strokeRect(0,0,128,128);x.strokeRect(128,128,128,128);};
const planks=(a,b,line)=>(x)=>{for(let i=0;i<4;i++){x.fillStyle=i%2?a:b;x.fillRect(0,i*64,256,64);x.fillStyle=line;x.fillRect(0,i*64,256,3);x.fillRect((i*97+40)%256,i*64,3,64);}};
const grass=(x)=>{x.fillStyle='#8cc56a';x.fillRect(0,0,256,256);for(let i=0;i<90;i++){x.fillStyle=i%2?'#7eb95c':'#9bd078';x.fillRect((i*53)%256,(i*97)%256,9,4);}};
// three walls like the classroom's; they hide by themselves when the camera swings past them
function walls(U,wallHex,dadoHex,windows=[-2.2,0.9]){
  const w=M(wallHex),d=M(dadoHex),{left,right,back}=U.walls;
  box(10.4,3.2,0.2,w,back,[0,1.6,-4.1]);box(10.4,0.9,0.02,d,back,[0,0.45,-3.995],null,false);
  for(const [g,s] of [[left,-1],[right,1]]){box(0.2,3.2,9.2,w,g,[s*5.1,1.6,0.5]);box(0.02,0.9,9.2,d,g,[s*4.995,0.45,0.5],null,false);}
  for(const z of windows){const g=grp(left,-4.98,1.55,z);box(0.06,1.3,1.9,m.frame,g);box(0.02,1.18,1.78,mat.sky,g,[0.03,0,0],null,false);box(0.08,1.3,0.05,m.frame,g,[0.02,0,0]);box(0.08,0.05,1.9,m.frame,g,[0.02,0.1,0]);}
}
const bookTex=()=>K.canvasTex(512,512,(x,w,h)=>{
  const col=['#d7262e','#2f6ea8','#3d9a62','#f3c33c','#7a55a8','#e98a2c','#2f8f8a'];x.fillStyle='#8a5a2e';x.fillRect(0,0,w,h);let i=1;const R=n=>{const v=Math.sin(i++*12.9898)*43758.5453;return Math.floor((v-Math.floor(v))*n);};
  for(let r=0;r<4;r++){const y=r*128;x.fillStyle='#6f4522';x.fillRect(8,y+8,w-16,108);let px=14;
    while(px<w-34){const bw=16+R(14),bh=72+R(30);if(R(9)){x.fillStyle=col[R(7)];x.fillRect(px,y+116-bh,bw,bh);x.fillStyle='#ffffff66';x.fillRect(px+3,y+116-bh+12,bw-6,6);}px+=bw+2;}}});
function bookcase(parent,x,z,w,h,ry=0){
  const g=grp(parent,x,0,z,ry);box(w,h,0.42,m.woodD,g,[0,h/2,0]);
  const f=new THREE.Mesh(new THREE.PlaneGeometry(w-0.08,h-0.1),new THREE.MeshStandardMaterial({map:bookTex(),roughness:0.9,envMapIntensity:0.5}));f.position.set(0,h/2,0.215);g.add(f);return g;
}
function table(parent,x,z,w=1.5,d=0.7,h=0.58,top=m.wood){const g=grp(parent,x,0,z);box(w,0.05,d,top,g,[0,h,0]);for(const a of [-1,1])for(const b of [-1,1])box(0.05,h,0.05,m.metal,g,[a*(w/2-0.08),h/2,b*(d/2-0.08)]);return g;}
function bench(parent,x,z,w=1.5,mt=m.wood){const g=grp(parent,x,0,z);box(w,0.05,0.3,mt,g,[0,0.36,0]);for(const a of [-1,1])box(0.06,0.36,0.26,m.woodD,g,[a*(w/2-0.12),0.18,0]);return g;}
function tree(parent,x,z,s=1){const g=grp(parent,x,0,z);g.scale.setScalar(s);part(new THREE.CylinderGeometry(0.11,0.16,1.3,12),mat.trunk,g,[0,0.65,0]);
  for(const [a,b,c,r,q] of [[0,1.9,0,0.75,0],[-0.45,1.55,0.15,0.5,1],[0.48,1.6,-0.05,0.52,1],[0.05,1.5,0.4,0.45,0]])part(ell(r,r*0.85,r,18,12),q?mat.leaf2:m.leaf,g,[a,b,c]);return g;}
function binOf(parent,x,z,mt){const g=at(P.bin(),x,0,z);g.children.forEach(c=>{c.material=mt;});parent.add(g);return g;}
// things to hold, sort and pack
const I={
  cone(){const g=grp();box(0.36,0.04,0.36,m.orange,g,[0,0.02,0]);part(new THREE.ConeGeometry(0.14,0.42,20),m.orange,g,[0,0.24,0]);part(new THREE.CylinderGeometry(0.075,0.095,0.07,20),m.white,g,[0,0.25,0],null,false);return g;},
  bottle(){const g=grp();part(lathe([[0,0],[0.09,0],[0.095,0.26],[0.05,0.33],[0,0.33]],20),mat.sky,g);part(new THREE.CylinderGeometry(0.05,0.05,0.07,16),m.blue,g,[0,0.36,0]);return g;},
  shirt(){const g=grp();box(0.3,0.36,0.07,m.teal,g,[0,0.2,0]);for(const s of [1,-1])box(0.15,0.13,0.07,m.teal,g,[s*0.19,0.32,0],[0,0,s*-0.5]);box(0.1,0.12,0.075,m.white,g,[0,0.22,0.001],null,false);return g;},
  crayons(){const g=grp();box(0.34,0.2,0.1,m.yellow,g,[0,0.1,0]);[m.red,m.blue,m.green,m.purple].forEach((c,i)=>{const p=[-0.11+i*0.073,0.22,0];part(new THREE.CylinderGeometry(0.028,0.028,0.1,10),c,g,p);part(new THREE.ConeGeometry(0.028,0.05,10),c,g,[p[0],0.295,0]);});return g;},
  hat(){const g=grp();part(new THREE.SphereGeometry(0.17,20,10,0,PI*2,0,PI/2).scale(1,0.85,1),m.red,g,[0,0.03,0]);part(ell(0.15,0.015,0.13),m.red,g,[0,0.04,0.17]);return g;},
  robot(){const g=grp();box(0.2,0.2,0.14,m.purple,g,[0,0.22,0]);box(0.16,0.13,0.13,m.grey,g,[0,0.4,0]);for(const s of [1,-1]){box(0.06,0.12,0.08,m.grey,g,[s*0.055,0.06,0]);box(0.05,0.16,0.06,m.grey,g,[s*0.14,0.22,0]);part(new THREE.SphereGeometry(0.02,8,6),m.yellow,g,[s*0.04,0.41,0.068],null,false);}return g;},
  umbrella(){const g=grp();part(new THREE.ConeGeometry(0.1,0.5,10),m.purple,g,[0,0.33,0],[PI,0,0]);box(0.022,0.2,0.022,m.dark,g,[0,0.66,0]);part(new THREE.TorusGeometry(0.045,0.013,6,12,PI),m.dark,g,[0.045,0.75,0]);return g;},
  bookUp(mt,label){const g=grp();box(0.36,0.46,0.09,mt,g,[0,0.23,0]);box(0.33,0.44,0.07,m.white,g,[0.02,0.232,0],null,false);
    if(label){const t=K.canvasTex(64,64,(x)=>{x.fillStyle='#fff';x.font='900 60px Nunito, sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(label,32,35);});
      const p=new THREE.Mesh(new THREE.PlaneGeometry(0.26,0.26),new THREE.MeshBasicMaterial({map:t,transparent:true}));p.position.set(0,0.25,0.048);g.add(p);}return g;},
  peel(){const g=grp();for(let i=0;i<4;i++){const a=i/4*PI*2;part(ell(0.05,0.02,0.16),mat.banana,g,[Math.sin(a)*0.12,0.03,Math.cos(a)*0.12],[0,a,0]);}part(ell(0.04,0.07,0.04),mat.banana,g,[0,0.07,0]);return g;},
  leafWrap(){const g=grp();part(ell(0.2,0.03,0.13),mat.leafWrap,g,[0,0.03,0]);box(0.36,0.012,0.015,mat.leaf2,g,[0,0.06,0],null,false);return g;},
  star(){return P.trophy();}
};

/* ---------- the places ---------- */
// school library: tall bookcases, a reading corner, the librarian's desk
function perpus(R){
  const U=begin(R),W=U.W;ground(W,10,5,planks('#d9b184','#d1a675','#b78a5c'));walls(U,0xf1f3e6,0x8fbf9c);
  for(const x of [-3.5,-1.7,1.7,3.5])bookcase(U.walls.back,x,-3.76,1.7,2.1);
  const s=sign(1.7,0.34,L('PERPUSTAKAAN','LIBRARY'),'#2f7a55');at(s,0,2.72,-3.97);U.walls.back.add(s);
  const q=sign(1.5,0.62,L('Baca · Jaga · Kembalikan','Read · Care · Return'),'#fff7d6','#b3212c');at(q,0,1.75,-3.97);U.walls.back.add(q);
  table(W,0,-3.2,1.3,0.55);at(P.plant(false),4.45,0,-2.6);W.add(at(P.plant(false),4.5,0,-2.7));
  bookcase(U.walls.right,4.76,0.4,2.4,1.5,-PI/2);
  const pile=grp(W,0.35,0.61,-3.2);[m.red,m.blue,m.green].forEach((c,i)=>pile.add(at(P.book(c),0,i*0.042,0,i*0.25)));
  return U;
}
// canteen: food stall on the right, sink on the left, tables at the back
function kantin(R){
  const U=begin(R),W=U.W;ground(W,10,5,tiles('#efdcbf','#e6c99c','#d4b07d'));walls(U,0xf6e6cc,0xe8975a);
  const st=grp(W,3.6,0,0);U.stall=st; // the customers come from the left
  box(0.75,0.78,3.0,m.wood,st,[0,0.39,0]);box(0.9,0.05,3.1,m.white,st,[0,0.8,0]);
  for(const z of [-1.5,0.1])box(0.06,2.1,0.06,m.woodD,st,[-0.4,1.05,z]); // the awning covers the back half, so the cook stays in view
  for(let i=0;i<5;i++)box(1.25,0.04,0.4,i%2?m.white:m.red,st,[-0.1,2.12,-1.4+i*0.4],[0,0,0.16]);
  for(const [z,c] of [[-1.0,m.green],[-0.5,m.orange],[0.9,m.yellow]]){part(lathe([[0,0],[0.1,0],[0.17,0.1],[0.18,0.12],[0,0.12]],24),m.white,st,[0,0.83,z]);part(ell(0.14,0.07,0.14),c,st,[0,0.95,z]);}
  for(const z of [0.1,0.4])part(new THREE.CylinderGeometry(0.06,0.05,0.2,16),mat.water,st,[-0.15,0.93,z]);
  const s=sign(1.8,0.4,L('KANTIN SEHAT','HEALTHY CANTEEN'),'#e0702a');at(s,0.9,2.5,-3.97);U.walls.back.add(s);
  const q=sign(1.9,0.5,L('Budayakan antre','Please wait in line'),'#e9f8ee','#1f8a50');at(q,-1.7,2.45,-3.97);U.walls.back.add(q);
  for(const x of [-2.6,0]){table(W,x,-3.35,1.9,0.55);bench(W,x,-2.85,1.9);}
  const sk=U.sink=grp(W,-4.45,0,0.35,PI/2); // faces into the room
  box(1.0,0.62,0.5,m.white,sk,[0,0.31,0]);box(0.8,0.05,0.36,mat.steel,sk,[0,0.63,0.02]);box(0.05,0.28,0.05,m.metal,sk,[0,0.78,-0.16]);box(0.05,0.05,0.22,m.metal,sk,[0,0.9,-0.07]);
  U.water=part(new THREE.CylinderGeometry(0.025,0.03,0.24,10),mat.water,sk,[0,0.76,0.03]);U.water.visible=false;
  const mi=box(0.7,0.6,0.02,mat.sky,sk,[0,1.4,-0.22]);mi.castShadow=false;
  return U;
}
// the yard in front of the classroom
function halaman(R){
  const U=begin(R,0xbfe6f7),W=U.W;ground(W,34,12,grass);
  const pv=ground(W,9.6,6,tiles('#e3ddd0','#d8d0c0','#c5bba8'));pv.position.set(0,0.006,0.3);pv.scale.y=0.75;
  const b=U.walls.back; // school building
  box(10.4,2.7,0.3,mat.cream,b,[0,1.35,-4.1]);box(10.4,0.5,0.04,mat.brick,b,[0,0.25,-3.94],null,false);
  box(11,0.14,1.5,mat.roof,b,[0,2.85,-3.6],[0.22,0,0]);box(10.4,0.12,1.0,mat.stone,b,[0,0.06,-3.5]);
  for(const x of [-4.6,-1.55,1.55,4.6])box(0.16,2.6,0.16,m.white,b,[x,1.3,-3.1]);
  for(const x of [-3.1,3.1]){box(1.8,1.0,0.06,m.frame,b,[x,1.5,-3.93]);box(1.68,0.88,0.04,mat.sky,b,[x,1.5,-3.9],null,false);box(0.05,1.0,0.08,m.frame,b,[x,1.5,-3.9]);}
  box(1.2,2.15,0.05,m.frame,b,[0,1.1,-3.93]);box(1.04,2.0,0.04,m.dark,b,[0,1.05,-3.91],null,false);
  U.door=grp(b,-0.52,0.05,-3.88);box(1.04,2.0,0.06,m.door,U.door,[0.52,1.0,0]);part(new THREE.SphereGeometry(0.045,12,8),m.gold,U.door,[0.92,0.95,0.06]);
  const s=sign(0.9,0.28,K.T?K.T('KELAS 4A'):'KELAS 4A');at(s,0,2.72,-2.8);b.add(s);
  U.tree=tree(W,-4.1,0.1,1.05);tree(W,-7.4,-2.2,1.3);tree(W,7.6,-1.5,1.25);
  U.bench=bench(W,4.0,-0.6,1.5);U.bench.rotation.y=-0.35;
  const tp=U.tap=grp(W,3.35,0,-2.6);box(0.16,0.75,0.16,mat.stone,tp,[0,0.37,0]);box(0.05,0.05,0.22,m.metal,tp,[0,0.65,0.15]);
  U.drip=part(new THREE.CylinderGeometry(0.022,0.03,0.6,10),mat.water,tp,[0,0.33,0.24]);U.puddle=part(ell(0.5,0.012,0.32),mat.water,tp,[0.05,0.02,0.35],null,false);U.drip.visible=U.puddle.visible=false;
  return U;
}
// a child's bedroom on a school morning
function rumah(R){
  const U=begin(R),W=U.W;ground(W,10,5,planks('#dcae7c','#d3a26d','#b9854f'));walls(U,0xfdeedd,0xf3c9a5,[-0.4]);
  part(new THREE.CylinderGeometry(2.1,2.1,0.015,48),mat.rugD,W,[0,0.008,0.9],null,false);part(new THREE.CylinderGeometry(1.9,1.9,0.02,48),mat.rug,W,[0,0.01,0.9],null,false);
  // bed: the quilt and pillow lie untidy until they are tapped
  const b=U.bed=grp(W,-3.35,0,-2.6);
  box(2.6,0.28,1.5,m.wood,b,[0,0.2,0]);box(0.1,0.95,1.5,m.woodD,b,[-1.32,0.48,0]);box(2.5,0.14,1.4,mat.sheet,b,[0,0.4,0]);
  const pil=U.pillow=grp(b,0.7,0.5,0.5,0.9);part(ell(0.28,0.09,0.4),m.white,pil);
  const qu=U.quilt=grp(b,0.35,0.5,-0.1,0.5);box(1.7,0.1,1.44,mat.quilt,qu);box(0.3,0.11,1.45,mat.quiltD,qu,[-0.72,0.005,0],null,false);U.lump=part(ell(0.5,0.2,0.4),mat.quilt,qu,[0.1,0.1,0.1]);
  // desk with a lamp that is still on
  table(W,2.3,-3.4,1.7,0.7,0.66);const lp=U.lamp=grp(W,1.75,0.69,-3.4);
  part(new THREE.CylinderGeometry(0.13,0.15,0.04,20),m.red,lp,[0,0.02,0]);box(0.03,0.4,0.03,m.metal,lp,[0,0.22,0]);
  U.bulb=part(new THREE.CylinderGeometry(0.12,0.22,0.24,24),mat.lampOn,lp,[0,0.5,0]);U.lampOff=()=>{U.bulb.material=mat.lampOff;};
  const ch=P.chair();W.add(at(ch,2.5,0,-2.8,PI));
  box(1.2,2.1,0.6,m.woodD,W,[4.25,1.05,-3.6]);box(0.015,2.0,0.02,m.dark,W,[4.25,1.05,-3.29],null,false);for(const s of [1,-1])box(0.03,0.2,0.03,m.metal,W,[4.25+s*0.08,1.05,-3.27]);
  const pic=sign(1.5,0.5,L('Aku bisa sendiri!','I can do it myself!'),'#e8f1ff','#1d4f91');at(pic,0.2,2.1,-3.97);U.walls.back.add(pic);
  const ck=P.clock();at(ck,2.3,2.2,-3.97);U.walls.back.add(ck);
  return U;
}
// sports field with a locked equipment shed
function lapangan(R){
  const U=begin(R,0xb5e2f6),W=U.W;ground(W,40,14,grass);
  const ct=ground(W,9.4,1,(x)=>{x.fillStyle='#d98a5b';x.fillRect(0,0,256,256);x.strokeStyle='#fff';x.lineWidth=4;x.strokeRect(10,10,236,236);x.beginPath();x.moveTo(128,10);x.lineTo(128,246);x.stroke();x.beginPath();x.arc(128,128,34,0,PI*2);x.stroke();});
  ct.position.set(0,0.006,0.9);ct.scale.y=0.6;
  const fp=grp(W,-4.2,0,-3.2);box(0.5,0.16,0.5,mat.stone,fp,[0,0.08,0]);part(new THREE.CylinderGeometry(0.035,0.045,3.3,12),m.metal,fp,[0,1.65,0]);box(0.9,0.28,0.02,m.red,fp,[0.48,3.1,0]);box(0.9,0.28,0.02,m.white,fp,[0.48,2.82,0]);
  for(const x of [-7,-5.6,6.6])tree(W,x,-5,1.35);tree(W,0.2,-5.4,1.2);
  for(let x=-8;x<=8;x+=1)box(0.07,0.8,0.07,m.white,W,[x,0.4,-4.4]);box(16.4,0.07,0.05,m.white,W,[0,0.65,-4.4]);box(16.4,0.07,0.05,m.white,W,[0,0.35,-4.4]);
  // shed: open front, two doors on hinges, a padlock
  const s=U.shed=grp(W,2.9,0,-3.1);
  box(2.2,1.9,0.08,m.teal,s,[0,0.95,-0.5]);for(const a of [-1,1])box(0.08,1.9,1.0,m.teal,s,[a*1.06,0.95,0]);box(2.5,0.1,1.4,mat.roof,s,[0,1.98,0.05],[0.08,0,0]);
  box(2.0,0.02,0.9,m.dark,s,[0,0.012,0],null,false);box(1.9,0.05,0.4,m.wood,s,[0,0.95,-0.25]);
  s.add(at(P.ball(),-0.6,0.975,-0.25));s.add(at(P.ball(),-0.25,0.975,-0.25));s.add(at(P.trophy(),0.5,0.975,-0.25));
  const dl=grp(s,-1.02,0,0.5),dr=grp(s,1.02,0,0.5);box(1.01,1.84,0.06,m.wood,dl,[0.505,0.94,0]);box(1.01,1.84,0.06,m.wood,dr,[-0.505,0.94,0]);
  for(const [d,a] of [[dl,1],[dr,-1]])box(0.9,0.08,0.02,m.woodD,d,[a*0.5,1.4,0.035],null,false);
  const lk=U.lock=grp(s,0,0.9,0.6);box(0.34,0.3,0.12,m.gold,lk);part(new THREE.TorusGeometry(0.11,0.03,8,18,PI),m.metal,lk,[0,0.15,0]);box(0.05,0.1,0.02,m.dark,lk,[0,-0.01,0.065],null,false);
  const sg=sign(1.5,0.28,L('GUDANG OLAHRAGA','SPORTS SHED'),'#17485a');at(sg,0,2.25,0.45);s.add(sg);
  U.openShed=()=>{lk.visible=false;return K.tween(900,k=>{dl.rotation.y=-1.9*k;dr.rotation.y=1.9*k;});};
  return U;
}
// school shop: a long counter across the back with the goods on it (U.counter: its top is at y 0.82), shelves behind it
function koperasi(R){
  const U=begin(R),W=U.W;ground(W,10,5,tiles('#dfe9ec','#cfdde2','#b4c6cd'));walls(U,0xeef3ee,0x5fa8a0);
  for(const x of [-3.2,-1.1,1.1,3.2])bookcase(U.walls.back,x,-3.76,2.0,1.9);
  const s=sign(2.6,0.42,L('KOPERASI SEKOLAH','SCHOOL SHOP'),'#0f7f77');at(s,0,2.6,-3.97);U.walls.back.add(s);
  const c=U.counter=grp(W,0,0,-2.05);box(6.2,0.78,0.62,m.wood,c,[0,0.39,0]);box(6.4,0.05,0.74,m.white,c,[0,0.8,0]);box(6.2,0.1,0.02,m.teal,c,[0,0.62,0.32],null,false);
  W.add(at(P.plant(false),4.5,0,-2.9));W.add(at(P.plant(false),-4.5,0,-2.9));
  return U;
}
// school garden: open grass with a hedge, a water tank and a scarecrow; the middle is free for vegetable beds
function kebun(R){
  const U=begin(R,0xbfe6f7),W=U.W;ground(W,40,14,grass);
  const pl=ground(W,9.6,5,(x)=>{x.fillStyle='#c9a77a';x.fillRect(0,0,256,256);for(let i=0;i<70;i++){x.fillStyle=i%2?'#bd9a6c':'#d4b48a';x.fillRect((i*61)%256,(i*83)%256,10,5);}});pl.position.set(0,0.006,0.5);pl.scale.y=0.72;
  for(let x=-8;x<=8;x+=1)box(0.07,0.8,0.07,m.white,W,[x,0.4,-4.4]);box(16.4,0.07,0.05,m.white,W,[0,0.65,-4.4]);box(16.4,0.07,0.05,m.white,W,[0,0.35,-4.4]);
  tree(W,-5.6,-3.2,1.2);tree(W,6.2,-3.4,1.3);tree(W,-7.6,-5.4,1.4);tree(W,2.6,-6,1.3);
  const s=sign(2.1,0.42,L('KEBUN SEKOLAH','SCHOOL GARDEN'),'#3d7a3a'),b=grp(W,0,0,-3.6);for(const a of [-0.9,0.9])box(0.08,1.3,0.08,m.woodD,b,[a,0.65,0]);at(s,0,1.25,0.06);b.add(s);
  const t=grp(W,3.9,0,-2.8);part(new THREE.CylinderGeometry(0.5,0.5,1.1,28),m.teal,t,[0,0.75,0]);part(new THREE.CylinderGeometry(0.16,0.5,0.2,28),m.teal,t,[0,1.4,0]);for(const a of [-0.3,0.3])box(0.12,0.22,0.6,m.woodD,t,[a,0.1,0]);box(0.06,0.06,0.2,m.metal,t,[0,0.35,0.55]);
  const o=U.scarecrow=grp(W,-3.7,0,-2.6,0.25);box(0.07,1.5,0.07,m.woodD,o,[0,0.75,0]);box(1.2,0.06,0.06,m.woodD,o,[0,1.05,0]);box(0.5,0.55,0.18,m.blue,o,[0,0.9,0.02]);for(const a of [-1,1])box(0.36,0.16,0.14,m.blue,o,[a*0.4,1.06,0.02]);
  part(new THREE.SphereGeometry(0.2,20,14),m.card,o,[0,1.42,0]);part(new THREE.CylinderGeometry(0.34,0.36,0.03,24),m.yellow,o,[0,1.55,0]);part(new THREE.ConeGeometry(0.2,0.26,20),m.yellow,o,[0,1.68,0]);
  return U;
}
// science lab: a workbench with bottles and a microscope across the back; the middle of the room is free
function lab(R){
  const U=begin(R),W=U.W;ground(W,10,5,tiles('#e9edf2','#dbe2ea','#c0cad4'));walls(U,0xf1f4f8,0xa995cc);
  const c=U.bench=grp(W,0,0,-3.45);box(8.6,0.74,0.62,m.white,c,[0,0.37,0]);box(8.8,0.05,0.74,m.dark,c,[0,0.765,0]);for(let i=0;i<8;i++)box(0.02,0.6,0.02,m.grey,c,[-3.75+i*1.07,0.37,0.315],null,false);
  const flask=(x,mt)=>{const g=grp(c,x,0.79,0);part(lathe([[0,0],[0.17,0],[0.18,0.03],[0.06,0.26],[0.06,0.38],[0.075,0.39]],24),m.glass,g);part(lathe([[0,0.01],[0.155,0.01],[0.1,0.16],[0,0.16]],24),mt,g);};
  flask(-3.6,m.red);flask(-3.1,m.green);flask(-2.6,m.blue);
  const r=grp(c,-1.75,0.79,0);box(0.7,0.04,0.16,m.wood,r,[0,0.2,0]);box(0.7,0.04,0.16,m.wood,r,[0,0.02,0]);[m.purple,m.yellow,m.teal,m.orange].forEach((mt,i)=>part(new THREE.CylinderGeometry(0.04,0.04,0.34,14),mt,r,[-0.24+i*0.16,0.2,0]));
  const s=grp(c,2.2,0.79,0);box(0.3,0.05,0.34,m.dark,s,[0,0.03,0]);box(0.07,0.42,0.08,m.dark,s,[0,0.25,-0.12]);part(new THREE.CylinderGeometry(0.05,0.05,0.3,16),mat.steel,s,[0,0.42,0.02],[0.35,0,0]);box(0.2,0.03,0.18,mat.steel,s,[0,0.19,0.04]);
  const gl=grp(c,3.4,0.79,0);part(new THREE.SphereGeometry(0.2,24,16),mat.water.clone(),gl,[0,0.32,0]).material.opacity=1;for(const [a,b] of [[0.3,0.1],[2.2,-0.2],[4.2,0.3]])part(ell(0.09,0.07,0.03,12,8),m.green,gl,[Math.sin(a)*0.18,0.32+b*0.3,Math.cos(a)*0.18],[0,a,0],false);part(new THREE.CylinderGeometry(0.03,0.12,0.12,18),m.gold,gl,[0,0.06,0]);
  const sg=sign(2.1,0.42,L('LAB IPAS','SCIENCE LAB'),'#5b3d82');at(sg,0,2.55,-3.97);U.walls.back.add(sg);
  const q=sign(1.9,0.5,L('Tertib · Teliti · Aman','Calm · Careful · Safe'),'#fff7d6','#5b3d82');at(q,0,1.85,-3.97);U.walls.back.add(q);
  return U;
}
// kitchen: a worktop along the back wall, its top at y 0.83, free for x -2.2..3.3; the middle of the room is free
function dapur(R){
  const U=begin(R),W=U.W;ground(W,10,5,tiles('#f4ead8','#ead9bd','#d9c4a0'));walls(U,0xfff3df,0x9ccdb8,[0.6]);
  const c=U.counter=grp(W,0,0,-3.35);box(8.8,0.78,0.9,mat.cream,c,[0,0.39,0]);box(9,0.05,1,m.woodD,c,[0,0.805,0]);for(let i=0;i<8;i++){box(0.02,0.62,0.02,mat.stone,c,[-3.85+i*1.1,0.39,0.455],null,false);box(0.16,0.03,0.03,m.metal,c,[-3.3+i*1.1,0.62,0.46],null,false);}
  box(8.8,0.5,0.02,mat.sky,U.walls.back,[0,1.1,-3.985],null,false);for(const x of [-2.9,2.2]){box(2.2,0.75,0.4,m.wood,U.walls.back,[x,2.2,-3.8]);box(0.02,0.7,0.01,m.woodD,U.walls.back,[x,2.2,-3.595],null,false);for(const s of [-1,1])box(0.03,0.14,0.03,m.metal,U.walls.back,[x+s*0.1,2.1,-3.585],null,false);}
  box(0.9,0.02,0.5,mat.steel,c,[0.95,0.835,0.02],null,false);box(0.76,0.02,0.38,m.grey,c,[0.95,0.84,0.02],null,false);part(new THREE.TorusGeometry(0.14,0.025,8,18,PI),m.metal,c,[0.95,1.02,-0.12],[0,PI/2,0]);box(0.04,0.2,0.04,m.metal,c,[0.95,0.92,-0.26]);
  const f=grp(W,-3.95,0,-3.3);box(1.05,2.1,0.95,mat.steel,f,[0,1.05,0]);box(1.06,0.02,0.96,m.grey,f,[0,1.35,0],null,false);for(const y of [1.0,1.65])box(0.04,0.35,0.04,m.dark,f,[0.4,y,0.49]);
  const s=sign(1.7,0.42,L('Dapur Sehat','Healthy Kitchen'),'#fff7d6','#9c3a5b');at(s,-0.35,2.45,-3.97);U.walls.back.add(s);
  return U;
}
// living room in the daytime: bright windows, a round rug; things with a plug can stand along the walls
function keluarga(R){
  const U=begin(R),W=U.W;ground(W,10,5,planks('#e2bd8c','#d8ae7a','#c2955f'));walls(U,0xfdf1e2,0xb8cfa8,[-2.4,0.9]);
  part(new THREE.CylinderGeometry(1.95,1.95,0.015,48),mat.quiltD,W,[-0.2,0.008,0.3],null,false);part(new THREE.CylinderGeometry(1.75,1.75,0.02,48),mat.quilt,W,[-0.2,0.01,0.3],null,false);
  U.bantal=grp(W);for(const [x,z,mt] of [[0.95,-0.45,m.yellow],[-1.5,0.75,m.pink]])part(ell(0.34,0.12,0.34),mt,U.bantal,[x,0.12,z]);
  for(const x of [-0.95,0.95]){const w=grp(U.walls.back,x,2.15,-3.98);box(1.5,1.0,0.05,m.frame,w);box(1.38,0.88,0.02,mat.sky,w,[0,0,0.02],null,false);part(new THREE.SphereGeometry(0.14,18,12),mat.lampOn,w,[0.35,0.18,0.02],null,false).scale.z=0.1;box(0.05,0.95,0.06,m.frame,w);for(const s of [-1,1])box(0.2,1.12,0.07,mat.rug,w,[s*0.74,-0.02,0.04]);}
  const fr=sign(1.3,0.42,L('Keluargaku','My Family'),'#e8f1ff','#1d4f91');at(fr,-3.2,2.2,-3.97);U.walls.back.add(fr);const ck=P.clock();at(ck,3.1,2.25,-3.97);U.walls.back.add(ck);W.add(at(P.plant(false),4.5,0,-3.3));
  return U;
}
// back yard with two washing lines; the front is free
function jemuran(R){
  const U=begin(R,0xb5e2f6),W=U.W;ground(W,40,14,grass);const pv=ground(W,9.6,5,tiles('#d9d4c9','#cfc9bc','#b9b2a3'));pv.position.set(0,0.006,0.9);
  const h=grp(W,0,0,-5.6);box(9.5,2.7,1.2,mat.cream,h,[0,1.35,0]);box(10.2,0.16,1.9,mat.roof,h,[0,2.78,0.15],[0.16,0,0]);box(0.95,1.95,0.06,m.door,h,[-3.1,0.98,0.6]);for(const x of [0.2,2.9]){box(1.5,1.0,0.06,m.frame,h,[x,1.5,0.6]);box(1.36,0.86,0.02,mat.sky,h,[x,1.5,0.64],null,false);}
  for(const x of [-6.8,6.9])tree(W,x,-4.4,1.3);
  const ln=U.line=grp(W,0,0,-3.3);for(const x of [-4,4]){box(0.1,1.95,0.1,m.woodD,ln,[x,0.97,0]);box(0.08,0.08,0.7,m.woodD,ln,[x,1.9,0]);}for(const z of [-0.25,0.25])box(8,0.02,0.02,m.white,ln,[0,1.92,z],null,false);
  [[-3.1,0.8,m.teal],[-1.75,1.1,m.white],[-0.3,0.75,m.yellow],[1.05,1.1,mat.quilt],[2.6,0.85,m.pink]].forEach(([x,w,mt],i)=>{const g=grp(ln,x,1.92,i%2?-0.25:0.25);box(w,0.85,0.03,mt,g,[0,-0.42,0]);for(const s of [-1,1])box(0.05,0.13,0.06,m.wood,g,[s*w*0.38,0,0]);U.tick((dt,t)=>{g.rotation.x=Math.sin(t*1.4+i)*0.1;});});
  const sg=sign(1.7,0.4,L('Halaman Belakang','Back Yard'),'#fff7d6','#9c3a5b');at(sg,-1.5,1.72,0.62);h.add(sg);
  return U;
}
// market square: a stand with two steps for crates (tops at y 0.52 and 0.12), other stalls behind; the front is free
function pasar(R){
  const U=begin(R,0xbfe6f7),W=U.W;ground(W,40,14,grass);const pv=ground(W,10.5,5,tiles('#e8d9bd','#dfcdab','#c8b48e'));pv.position.set(0,0.006,0.4);
  const st=U.stand=grp(W,0,0,-0.85);box(7.1,0.5,1.05,m.wood,st,[0,0.25,0]);box(7.1,0.11,1.05,m.wood,st,[0,0.055,1.2]);box(7.1,0.06,0.04,m.teal,st,[0,0.46,0.53],null,false);
  for(const x of [-3.5,3.5])box(0.08,2.35,0.08,m.woodD,st,[x,1.17,-1.75]);for(let i=0;i<15;i++)box(0.5,0.05,1.0,i%2?m.white:m.teal,st,[-3.5+i*0.5,2.32,-1.75],[0.3,0,0]);
  for(const [x,mt] of [[-5.6,m.orange],[5.6,m.red]]){const g=grp(W,x,0,-3.6);box(2.4,0.75,0.8,m.woodD,g,[0,0.37,0]);for(const a of [-1.1,1.1])box(0.07,1.9,0.07,m.woodD,g,[a,0.95,0.3]);for(let i=0;i<6;i++)box(0.42,0.05,1.3,i%2?m.white:mt,g,[-1.05+i*0.42,1.9,0.1],[0.22,0,0]);for(let i=0;i<5;i++)part(new THREE.SphereGeometry(0.15,16,12),[m.red,m.yellow,m.green][i%3],g,[-0.8+i*0.4,0.86,0.1]);}
  tree(W,-2.2,-6,1.4);tree(W,3.2,-6.3,1.5);
  const s=sign(2.0,0.42,L('PASAR PAGI','MORNING MARKET'),'#0f7f77');at(s,0,2.02,-1.2);st.add(s);
  return U;
}
// town seen from above: roads along x=-3.6 -1.2 1.2 3.6 and z=-2.6 0 2.6; six blocks between them
function kota(R){
  const U=begin(R,0xbfe6f7),W=U.W;ground(W,40,14,grass);
  const road=M(0x6d7580),line=M(0xf4f1e6),xs=[-3.6,-1.2,1.2,3.6],zs=[-2.6,0,2.6];
  for(const x of xs)box(0.78,0.012,6.0,road,W,[x,0.006,0],null,false);for(const z of zs)box(8.0,0.012,0.78,road,W,[0,0.007,z],null,false);
  for(const z of zs)for(let i=0;i<3;i++)for(const a of [-0.45,0,0.45])box(0.26,0.005,0.045,line,W,[-2.4+i*2.4+a,0.0155,z],null,false);
  for(const x of xs)for(const z of [-1.3,1.3])for(const a of [-0.5,0,0.5])box(0.045,0.005,0.26,line,W,[x,0.0155,z+a],null,false);
  for(let i=0;i<3;i++)for(const z of [-1.3,1.3])box(1.62,0.03,1.8,mat.stone,W,[-2.4+i*2.4,0.015,z],null,false);
  for(const [x,z,s] of [[-5.1,-3.4,0.9],[-5.3,-0.6,0.8],[5.2,-2.6,0.95],[5.3,0.9,0.8],[-2.6,-4.3,0.8],[0.4,-4.5,0.9],[2.9,-4.2,0.8],[-5.2,2.4,0.75]])tree(W,x,z,s);
  return U;
}
// city park: grass with a path, a pond and flower beds; the middle is free
function taman(R){
  const U=begin(R,0xb5e2f6),W=U.W;ground(W,40,14,grass);
  const sand=M(0xe6d5ae),dirt=M(0x9a7350);box(13,0.012,0.85,sand,W,[0,0.006,0.05],null,false);box(0.85,0.012,3.0,sand,W,[0,0.0065,-2.0],null,false);
  part(new THREE.CylinderGeometry(1,1,0.02,44).scale(1.35,1,0.6),mat.stone,W,[-3.0,0.01,-3.5],null,false);part(new THREE.CylinderGeometry(1,1,0.02,44).scale(1.2,1,0.48),mat.water,W,[-3.0,0.02,-3.5],null,false);
  for(const [x,z,s] of [[-5.4,-2.2,1.2],[5.3,-2.8,1.3],[-1.0,-4.7,1.2],[3.4,-4.6,1.35],[5.9,0.8,1.1],[-6.0,1.2,1.1]])tree(W,x,z,s);
  const bed=grp(W,2.1,0,-3.5);part(new THREE.CylinderGeometry(1,1,0.08,36).scale(1.1,1,0.4),dirt,bed,[0,0.04,0]);for(let i=0;i<9;i++){const x=-0.8+i*0.2,z=i%2?0.14:-0.12;box(0.02,0.2,0.02,m.leaf,bed,[x,0.16,z]);part(new THREE.SphereGeometry(0.07,12,10),[m.red,m.yellow,m.pink][i%3],bed,[x,0.29,z]);}
  const s=sign(1.5,0.4,L('TAMAN KOTA','CITY PARK'),'#3d7a3a'),b=grp(W,0,0,-3.5);for(const a of [-0.65,0.65])box(0.07,1.0,0.07,m.woodD,b,[a,0.5,0]);at(s,0,0.95,0.06);b.add(s);
  return U;
}
// walk a character to x,z; apps from before K.walk just put it there
const walk=(c,x,z,o={})=>{if(K.walk)return K.walk(c,{x,z},o);c.position.x=x;c.position.z=z;if(o.face!=null)c.rotation.y=o.face;if(o.pose)c.userData.pose=o.pose;return Promise.resolve();};
/* ---------- small helpers for episodes: const {put,grp,kid,...}=K.tempat.alat ---------- */
const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};
const ghost=new THREE.MeshBasicMaterial({visible:false});
const alat={
  rnd,pick,shuffle,grp,
  put(U,o,x,y,z,ry=0){at(o,x,y,z,ry);U.W.add(o);return o;},
  kid(U,id,x,z,ry=0,s=1,nm=''){const c=K.makeChar(id,'diri');at(c,x,0,z,ry);U.W.add(c);c.scale.multiplyScalar(s);if(nm)c.userData.nm=nm;K.snapPose(c);return c;},
  // the child the player chose; dressed in the player's accessories by the game (userData.me)
  me(U,x,z,ry=0,s=1){const c=alat.kid(U,(K.player&&K.player()||{}).kind==='p'?'murJ2':'murL',x,z,ry,s);c.userData.me=true;return c;},
  // a friend for that child: a boy plays with a boy, a girl with a girl (a boy and a girl are never alone together)
  teman(U,x,z,ry=0,s=1){return alat.kid(U,(K.player&&K.player()||{}).kind==='p'?'murJ':'murL',x,z,ry,s);},
  wave(U,c,ms=2200){c.userData.pose='lambai';U.after(ms,()=>{if(c.userData.pose==='lambai')c.userData.pose='diri';});},
  cyl:(r,h,r2=r,n=28)=>new THREE.CylinderGeometry(r,r2,h,n),ball:(r,w=24,h=16)=>new THREE.SphereGeometry(r,w,h),cone:(r,h,n=32)=>new THREE.ConeGeometry(r,h,n),
  // an unseen block that makes a thing easier to tap: touch(group,[w,h,d],[x,y,z])
  touch(g,s,p){const o=part(new THREE.BoxGeometry(...s),ghost,g,p,null,false);K.noEdge.push(o);return o;},
  gone(U,o){o.visible=false;U.W.remove(o);},
  para:(t,st='')=>`<p${st?` style="${st}"`:''}>${esc(t)}</p>`,
  big:(t,px=20)=>`<p style="font-size:${px}px;font-weight:900;line-height:1.25;text-align:center;margin:0 0 8px">${esc(t)}</p>`,
  // answer buttons: list of [value,text]; `out`: values that were tried already. Read with card.on(b=>b.dataset.a)
  opts:(list,out=new Set(),basis=100)=>`<div class="opts">${list.map(([i,t])=>`<button type="button" data-a="${i}"${out.has(i)?' disabled':''} style="flex-basis:${basis}%;min-height:46px">${esc(t)}</button>`).join('')}</div>`,
  /* Questions with answer buttons, one after the other. o: list [{q,opsi:[right,wrong,...]}], task, title(n,total), body(q), hint(q), next(),
     optional show(q,n) when a question appears, right(q,n), pos(q) for the points, basis (button width in %), gap (ms before the next one), cost */
  quiz(U,G,card,o){
    let n=0,live=false,out=null,order=[];
    const draw=()=>card.set(o.body(o.list[n])+alat.opts(order.map(i=>[i,o.list[n].opsi[i]]),out,o.basis||100));
    const show=()=>{const q=o.list[n];out=new Set();order=shuffle(q.opsi.map((_,i)=>i));card.title(o.title(n,o.list.length));if(o.show)o.show(q,n);draw();card.fold(false);live=true;};
    const pos=q=>o.pos?o.pos(q):new THREE.Vector3(0,1.7,0);
    card.on(b=>{if(!live||!G.running||b.dataset.a==null)return;const i=+b.dataset.a,q=o.list[n];
      if(i){if(out.has(i))return;out.add(i);U.wrong(G,o.cost||15,pos(q));G.say(o.hint(q));draw();return;}
      live=false;G.done(o.task,pos(q));if(o.right)o.right(q,n);n++;U.after(o.gap||1400,()=>{if(n<o.list.length)show();else o.next();});});
    return {show};
  },
  // a round white stage; every one has its own material, so it can be coloured
  panggung(U,x=0,z=0.6,r=0.95){const g=alat.put(U,new THREE.Group(),x,0,z);g.userData.alas=part(alat.cyl(r,0.08,r,44),M(0xffffff),g,[0,0.04,0]);return g;},
  // things and labels that are taken away together: keep(o) gives o back, clear() removes all of them
  simpan(U){const s=[];return {keep(o){s.push(o);return o;},clear(){s.splice(0).forEach(o=>{if(o.el)o.remove();else alat.gone(U,o);});}};},
  // places for n (4-8) things in rows, for a view of about 3.4 (lying) or 2.4 (upright): [x, z, dy for the label: every other one hangs lower]
  kisi(i,n,tl){const k=tl?(n===4?2:3):(n>6?4:n===6?3:n),b=Math.floor(i/k),isi=Math.min(k,n-b*k),baris=Math.ceil(n/k),dx=tl?(k===2?2.0:1.55):(k===4?1.7:k===5?1.4:1.9);return [(i%k-(isi-1)/2)*dx,baris===1?0.8:tl?(baris===2?0:-0.55)+b*(k===2?1.9:1.55):0.1+b*1.75,i%k%2?-0.36:0];},
  // the same with the rows further apart so the names of the back row do not cover the front row
  kisiL(i,n,tl){const r=alat.kisi(i,n,tl);if(tl&&n>4){const b=Math.floor(i/3);r[1]+=n>6?b*0.27-0.1:b*0.4-0.2;}else if(tl&&n===4)r[1]+=Math.floor(i/2)*0.35-0.25;else if(!tl&&n>5)r[1]+=i<(n===6?3:4)?-0.6:0.15;return r;},
  strong:(t,c='#17202b')=>`<p style="margin:0;font-weight:900;color:${c}">${esc(t)}</p>`,
  /* Tap the things in the right order. o: ids (in the right order), nama {id:text}, model {id(g)}, task, hint(), next(), color, s (size) */
  urut(U,G,o){
    const tl=K.camera.aspect<0.9,kp=alat.simpan(U);let n=0,ac;do ac=shuffle(o.ids);while(ac.join()===o.ids.join());
    ac.forEach((id,i)=>{const [x,z,dy]=alat.kisiL(i,ac.length,tl),g=kp.keep(alat.panggung(U,x,z,0.62)),h=grp(g,0,0.08,0,-0.2);o.model[id](h);h.scale.setScalar(o.s||0.9);alat.touch(g,[1.3,1.4,1.3],[0,0.6,0]);
      const tg=kp.keep(U.tag(grp(g,0,0,0.6),o.nama[id],{dy,below:true,color:o.color}));
      g.userData.tap=()=>{if(!G.running||g.userData.set||n>=o.ids.length)return;const w=new THREE.Vector3(x,1.7,z);if(o.ids[n]!==id){U.wrong(G,15,w);G.say(o.hint());U.hop(g,0.08,240);return;}
        n++;g.userData.set=true;g.userData.alas.material.color.setHex(0x8fdca6);tg.el.textContent=n+'. '+o.nama[id];tg.w=0;tg.el.style.setProperty('--c','#2f9e5b');U.hop(g,0.3);G.done(o.task,w);if(n===o.ids.length)U.after(1700,()=>{kp.clear();o.next();});};});
  },
  /* Tap the one right thing out of a few, round after round. o: list [{ids:[right,wrong,...]}], model {id(g)}, nama {id:text} (optional), task,
     title(n,total), body(q), hint(q), next(), optional show(q,keep) for things that belong to the round, right(q,g), z (move the row), color, s, gap */
  tunjuk(U,G,card,o){
    const tl=K.camera.aspect<0.9,kp=alat.simpan(U);let n=0;
    const show=()=>{if(n===o.list.length){o.next();return;}const q=o.list[n];let live=true;card.title(o.title(n,o.list.length));card.set(o.body(q));card.fold(false);if(o.show)o.show(q,kp.keep);
      shuffle(q.ids).forEach((id,i)=>{const [x,z0,dy]=alat.kisiL(i,q.ids.length,tl),z=z0+(o.z||0),g=kp.keep(alat.panggung(U,x,z,0.62)),h=grp(g,0,0.08,0,-0.2);o.model[id](h);h.scale.setScalar(o.s||0.9);alat.touch(g,[1.3,1.4,1.3],[0,0.6,0]);
        const tg=o.nama?kp.keep(U.tag(grp(g,0,0,0.6),o.nama[id],{dy,below:true,color:o.color})):null;
        g.userData.tap=()=>{if(!G.running||!live)return;const w=new THREE.Vector3(x,1.7,z);if(id!==q.ids[0]){U.wrong(G,15,w);G.say(o.hint(q));U.hop(g,0.08,240);return;}
          live=false;n++;g.userData.alas.material.color.setHex(0x8fdca6);if(tg)tg.el.style.setProperty('--c','#2f9e5b');U.hop(g,0.35);G.done(o.task,w);if(o.right)o.right(q,h);U.after(o.gap||1700,()=>{kp.clear();show();});};});};
    return {show};
  },
  /* Find all the right things. o: ids, benar(id), nama {id:text} (optional), model {id(g)}, task, hint(id), next(), color, s, on(g,id) when one is found */
  cari(U,G,o){
    const tl=K.camera.aspect<0.9,kp=alat.simpan(U);let sisa=o.ids.filter(o.benar).length;
    o.ids.forEach((id,i)=>{const [x,z,dy]=alat.kisiL(i,o.ids.length,tl),g=kp.keep(alat.panggung(U,x,z,0.58)),h=grp(g,0,0.08,0,-0.2);o.model[id](h);h.scale.setScalar(o.s||0.9);alat.touch(g,[1.3,1.3,1.3],[0,0.55,0]);
      const tg=o.nama?kp.keep(U.tag(grp(g,0,0,0.58),o.nama[id],{dy,below:true,color:o.color})):null;
      g.userData.tap=()=>{if(!G.running||g.userData.set||!sisa)return;const w=new THREE.Vector3(x,1.6,z);if(!o.benar(id)){U.wrong(G,15,w);G.say(o.hint(id));U.hop(g,0.08,240);return;}
        g.userData.set=true;g.userData.alas.material.color.setHex(0x8fdca6);if(tg)tg.el.style.setProperty('--c','#2f9e5b');U.hop(g,0.35);if(o.on)o.on(h,id);G.done(o.task,w);if(!--sisa)U.after(1700,()=>{kp.clear();o.next();});};});
  }
};
K.tempat={alat,walk,begin,ground,walls,perpus,kantin,halaman,rumah,lapangan,koperasi,kebun,lab,dapur,keluarga,jemuran,pasar,kota,taman,items:I,sign,table,bench,tree,bookcase,binOf,mat,esc};
})();
