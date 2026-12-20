/* Episode pack: Unit 5 "Jelajah IPAS" (Episode 13-15), science and social studies for grade 4: plants, states of matter, and the
   cultures of Indonesia; in the other languages episode 15 is about the country of that language (negara.js). Needs tempat.js (places, labels, cards) listed before it in index.json.
   What is asked is picked at random by K.ipas, plain data without 3D, checked by test/ipas.mjs. */
(function(){
const rnd=n=>Math.floor(Math.random()*n);
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};

const ipas={
  // --- plants ---
  BAGIAN:['akar','batang','daun','bunga','buah'],SEBAB:['air','cahaya','pupuk','ulat'],FOTO:3,
  bagian:()=>shuffle(ipas.BAGIAN),
  // four sick plants: [cause, wording 0/1]; sometimes two have the same cause, so the last one cannot be guessed
  sakit(){const l=shuffle(ipas.SEBAB).map(s=>[s,rnd(2)]);if(rnd(2))l[3]=[l[0][0],1-l[0][1]];return shuffle(l);},
  // --- states of matter ---
  ZAT:{padat:['es','batu','buku','kayu'],cair:['air','susu','minyak','sirup'],gas:['balon','gelembung','uap']},
  zat:()=>shuffle([['padat',3],['cair',3],['gas',2]].flatMap(([k,n])=>shuffle(ipas.ZAT[k]).slice(0,n).map(id=>[id,k]))),
  // change: [from, to, tool]
  UBAH:{cair:['padat','cair','panas'],beku:['cair','padat','dingin'],uap:['cair','gas','panas'],embun:['gas','cair','dingin'],sublim:['padat','gas','panas']},
  ubah(){const k=Object.keys(ipas.UBAH);return shuffle(k).slice(0,4).map(id=>({id,opsi:[id,...shuffle(k.filter(x=>x!==id)).slice(0,2)]}));},
  // --- Indonesia ---
  PULAU:['sumatra','jawa','kalimantan','sulawesi','papua'],
  ASAL:{rendang:'sumatra',pempek:'sumatra',saman:'sumatra',gudeg:'jawa',angklung:'jawa',reog:'jawa',banjar:'kalimantan',sasirangan:'kalimantan',bekantan:'kalimantan',
    coto:'sulawesi',anoa:'sulawesi',pakarena:'sulawesi',noken:'papua',sentani:'papua',jaya:'papua'},
  // five things to find, at most two from one island
  asal(from=ipas.ASAL){const n={},o=[];for(const id of shuffle(Object.keys(from))){const p=from[id];if((n[p]||0)>1)continue;n[p]=(n[p]||0)+1;o.push(id);if(o.length===5)break;}return o;},
  SIKAP:3,dua:n=>shuffle([...Array(n).keys()]).slice(0,2)
};
K.ipas=ipas;
if(!K.kit||!K.tempat)return; // only the data is needed for the test

const {P,m,PI,V}=K.kit,L=K.kit.L||((id)=>id),T=K.tempat,{box,part,ell,lathe,M}=K,esc=T.esc;
const CO='#7a55a8',SH='#5b3d82';
const put=(U,o,x,y,z,ry=0)=>{o.position.set(x,y,z);o.rotation.y=ry;U.W.add(o);return o;};
const grp=(parent,x=0,y=0,z=0)=>{const g=new THREE.Group();g.position.set(x,y,z);if(parent)parent.add(g);return g;};
function kid(U,id,x,z,ry=0){const c=K.makeChar(id,'diri');put(U,c,x,0,z,ry);K.snapPose(c);return c;}
const wave=(U,c,ms=2200)=>{c.userData.pose='lambai';U.after(ms,()=>{if(c.userData.pose==='lambai')c.userData.pose='diri';});};
const li=(mark,text,cls='')=>`<li class="${cls}"><b>${mark}</b><span>${text}</span></li>`;
const para=(t,st='')=>`<p${st?` style="${st}"`:''}>${esc(t)}</p>`;
const NOTE='margin:0;color:#1d4f91';
const anchor=(U,x,z,y=0)=>put(U,new THREE.Group(),x,y,z);
// answer buttons; opts are texts, the first one is right
function quiz(opts,basis=28){const order=shuffle(opts.map((_,i)=>i)),out=new Set();
  return {out,html:()=>`<div class="opts">${order.map(i=>`<button type="button" data-a="${i}"${out.has(i)?' disabled':''} style="flex-basis:${basis}%;min-height:48px">${esc(opts[i])}</button>`).join('')}</div>`};}
const ghost=new THREE.MeshBasicMaterial({visible:false});
const touch=(g,geo,p,r)=>{const o=part(geo,ghost,g,p,r,false);K.noEdge.push(o);return o;}; // an unseen, larger place to tap
const tube=(r,h)=>new THREE.CylinderGeometry(r,r,h,16);

/* ---------- things of the plant clinic ---------- */
const REM={
  air(){const g=grp();part(new THREE.CylinderGeometry(0.2,0.23,0.36,24),m.blue,g,[0,0.18,0]);part(tube(0.035,0.42),m.blue,g,[0.31,0.27,0],[0,0,-0.85]);
    part(new THREE.CylinderGeometry(0.09,0.04,0.07,16),m.blue,g,[0.48,0.42,0],[0,0,-0.85]);part(new THREE.TorusGeometry(0.14,0.025,8,18,PI),m.blue,g,[-0.2,0.2,0],[0,0,PI/2]);return g;},
  cahaya(){const g=grp(),s=grp(g,0,0.3,0);part(new THREE.SphereGeometry(0.19,24,16),m.yellow,s);
    for(let i=0;i<10;i++){const a=i/10*PI*2;part(new THREE.ConeGeometry(0.045,0.13,8),m.gold,s,[Math.cos(a)*0.28,Math.sin(a)*0.28,0],[0,0,a-PI/2]);}return g;},
  pupuk(){const g=grp();box(0.38,0.46,0.2,m.white,g,[0,0.23,0]);box(0.385,0.16,0.205,m.green,g,[0,0.22,0],null,false);box(0.3,0.05,0.12,m.white,g,[0,0.48,0]);
    for(const s of [-1,1])part(ell(0.035,0.07,0.02,10,8),T.mat.leaf2,g,[s*0.035,0.23,0.108],[0,0,-s*0.6],false);return g;},
  ulat(){const g=grp(),h=grp(g,0,0.3,0);h.rotation.z=0.5;for(const s of [-1,1])box(0.045,0.5,0.06,T.mat.steel,h,[s*0.055,0,0],[0,0,s*-0.12]);box(0.14,0.1,0.07,m.red,h,[0,0.24,0]);return g;}
};
// a potted plant that shows what is wrong with it; userData.heal() makes it green again
function patient(cause){
  const g=grp(),leafM=M({air:0xb59a4a,cahaya:0xe3dc8e,pupuk:0xa9bb63,ulat:0x6fae4e}[cause]),soilM=M(cause==='air'?0xc7a374:0x5d4029),ok=new THREE.Color(0x4f9e4a),wet=new THREE.Color(0x5d4029);
  part(lathe([[0,0],[0.24,0],[0.33,0.42],[0.36,0.46],[0.3,0.46],[0.29,0.4],[0,0.4]],28),m.pot,g);part(tube(0.29,0.03),soilM,g,[0,0.42,0]);
  const top=grp(g,0,0.43,0),leaves=[],extra=grp(g);part(tube(0.035,0.62),m.leaf,top,[0,0.31,0]);
  for(let i=0;i<6;i++){const h=grp(top,0,0.2+i*0.08,0),l=grp(h);h.rotation.y=i*2.4;part(ell(0.19,0.025,0.1,16,10),leafM,l,[0.2,0,0]);
    if(cause==='ulat')for(const [x,z] of [[0.14,0.03],[0.24,-0.03],[0.29,0.03]])part(tube(0.024,0.056),m.soil,l,[x,0,z],null,false).userData.hole=1;leaves.push(l);}
  const droop=k=>leaves.forEach(l=>{l.rotation.z=0.35-1.45*k;});
  const s0=cause==='pupuk'?0.5:1,d0=cause==='air'?1:cause==='cahaya'?0.45:0;top.scale.setScalar(s0);droop(d0);
  if(cause==='air')for(let i=0;i<4;i++)box(0.2,0.004,0.012,m.woodD,extra,[Math.cos(i*1.7)*0.12,0.437,Math.sin(i*1.7)*0.12],[0,i*1.1,0],false);
  if(cause==='cahaya'){box(1.15,1.45,0.05,m.dark,extra,[0,0.72,-0.5]);for(const s of [-1,1])box(0.05,1.45,0.95,m.dark,extra,[s*0.58,0.72,-0.04]);box(1.2,0.05,1.0,m.dark,extra,[0,1.46,-0.04]);}
  if(cause==='ulat'){const c=grp(extra,0.14,0.83,0.2);for(let i=0;i<5;i++)part(new THREE.SphereGeometry(0.045,12,10),i%2?m.yellow:T.mat.leaf2,c,[i*0.06,Math.sin(i*1.3)*0.015,0]);
    for(const z of [-0.018,0.018])part(new THREE.SphereGeometry(0.01,8,6),m.dark,c,[0.275,0.02,z],null,false);}
  g.userData.heal=()=>{const a=leafM.color.clone(),b=soilM.color.clone();extra.visible=false;g.traverse(o=>{if(o.userData.hole)o.visible=false;});
    K.tween(900,k=>{leafM.color.lerpColors(a,ok,k);soilM.color.lerpColors(b,wet,k);top.scale.setScalar(s0+(1.12-s0)*k);droop(d0*(1-k));});};
  return g;
}
// a large tomato plant in a glass box, so that its roots can be seen; every part can be tapped
function bigPlant(){
  const g=grp(),o={},mk=id=>(o[id]=grp(g)),root=M(0xf0dfb8);
  box(1.7,0.72,0.56,m.soil,g,[0,0.36,0]);box(1.76,0.06,0.62,T.mat.trunk,g,[0,0.03,0]);for(const s of [-1,1])box(0.04,0.78,0.62,m.aqua,g,[s*0.87,0.39,0]);
  const a=mk('akar'),line=(x0,y0,x1,y1,r)=>part(new THREE.CylinderGeometry(r,r*0.5,Math.hypot(x1-x0,y1-y0),10),root,a,[(x0+x1)/2,(y0+y1)/2,0.3],[0,0,Math.atan2(x1-x0,y0-y1)],false);
  line(0,0.72,0,0.16,0.04);for(const s of [-1,1]){line(0,0.6,s*0.42,0.36,0.028);line(s*0.42,0.36,s*0.66,0.16,0.02);line(0,0.42,s*0.28,0.14,0.022);line(s*0.22,0.48,s*0.6,0.5,0.018);}
  touch(a,new THREE.BoxGeometry(1.7,0.66,0.2),[0,0.36,0.32]);
  const b=mk('batang');part(new THREE.CylinderGeometry(0.045,0.065,1.3,14),m.leaf,b,[0,1.35,0]);touch(b,tube(0.13,1.1),[0,1.3,0]);
  const d=mk('daun');for(const [s,y] of [[-1,1.0],[1,1.2],[-1,1.45],[1,1.65]]){const h=grp(d,0,y,0);h.rotation.set(0,s<0?PI:0,0.3);
    part(ell(0.3,0.03,0.15,18,10),T.mat.leaf2,h,[0.34,0,0],[s*0.5,0,0]);touch(h,new THREE.SphereGeometry(0.28,10,8),[0.38,0,s*0.05]);}
  const f=mk('bunga'),c=grp(f,0,2.08,0.08);c.rotation.x=0.9;for(let i=0;i<7;i++){const t=i/7*PI*2;part(ell(0.13,0.03,0.075,12,8),m.yellow,c,[Math.cos(t)*0.17,0,Math.sin(t)*0.17],[0,-t,0]);}
  part(ell(0.1,0.06,0.1,16,10),m.orange,c,[0,0.03,0]);touch(c,new THREE.SphereGeometry(0.34,10,8),[0,0,0]);
  const bu=mk('buah');for(const [x,y] of [[-0.2,1.16],[0.24,0.98],[0.2,1.42]]){part(new THREE.SphereGeometry(0.115,18,14),m.red,bu,[x,y,0.2]);part(ell(0.06,0.015,0.06,10,6),m.leaf,bu,[x,y+0.11,0.2],null,false);
    part(tube(0.012,0.2),m.leaf,bu,[x*0.6,y+0.13,0.12],[0.7,0,-Math.sign(x)*0.8],false);touch(bu,new THREE.SphereGeometry(0.18,10,8),[x,y,0.22]);}
  return {g,o};
}

/* ---------- things of the lab ---------- */
const glassM=M(0xe4f2f8,{opacity:0.45}),oil=M(0xe6b52e),syrup=M(0xc22a3a),puff=M(0xffffff,{opacity:0.75}),ice=M(0xa9def2,{opacity:0.85}),bubble=M(0xcdeaf7,{opacity:0.45});
const cup=mt=>{const g=grp();part(lathe([[0,0],[0.15,0],[0.19,0.42],[0.175,0.42],[0.14,0.03],[0,0.03]],24),glassM,g);part(new THREE.CylinderGeometry(0.168,0.142,0.28,24),mt,g,[0,0.18,0]);return g;};
const jar=mt=>{const g=grp();part(lathe([[0,0],[0.14,0],[0.14,0.34],[0.055,0.44],[0.055,0.54],[0,0.54]],24),mt,g);part(tube(0.065,0.07),m.white,g,[0,0.56,0]);return g;};
const cloud=(g,y,n=5)=>{for(let i=0;i<n;i++)part(new THREE.SphereGeometry(0.09+i%2*0.04,14,10),puff,g,[Math.sin(i*2.1)*0.12,y+i*0.085,Math.cos(i*2.1)*0.08],null,false);return g;};
const THING={
  es(){const g=grp();box(0.36,0.36,0.36,ice,g,[0,0.18,0],[0,0.4,0]);return g;},
  batu(){const g=grp();part(ell(0.25,0.17,0.2,9,6),m.grey,g,[0,0.16,0]);part(ell(0.13,0.1,0.12,8,6),T.mat.stone,g,[0.2,0.09,0.1]);return g;},
  buku(){const g=grp(),b=P.book(m.red);b.scale.setScalar(1.5);g.add(b);return g;},
  kayu(){const g=grp();part(tube(0.13,0.6),T.mat.trunk,g,[0,0.14,0],[0,0,PI/2]);for(const s of [-1,1])part(tube(0.11,0.01),m.card,g,[s*0.305,0.14,0],[0,0,PI/2],false);return g;},
  air:()=>cup(T.mat.water),susu:()=>cup(m.white),minyak:()=>jar(oil),sirup:()=>jar(syrup),
  balon(){const g=grp();part(ell(0.2,0.24,0.2),m.purple,g,[0,0.62,0]);part(new THREE.ConeGeometry(0.04,0.06,10),m.purple,g,[0,0.37,0]);part(tube(0.008,0.34),m.white,g,[0,0.18,0],null,false);return g;},
  gelembung(){const g=grp();for(const [x,y,r] of [[0,0.2,0.17],[0.2,0.42,0.12],[-0.17,0.47,0.1],[0.03,0.62,0.07]])part(new THREE.SphereGeometry(r,18,14),bubble,g,[x,y,0],null,false);return g;},
  uap(){const g=grp();part(lathe([[0,0],[0.2,0],[0.22,0.1],[0.15,0.26],[0,0.29]],24),m.teal,g);part(tube(0.03,0.2),m.teal,g,[0.24,0.17,0],[0,0,-0.9]);part(new THREE.TorusGeometry(0.12,0.018,8,16,PI),m.dark,g,[0,0.26,0]);
    const c=cloud(grp(g,0.36,0.22,0),0.04,4);c.scale.setScalar(0.8);return g;},
  kapur(){const g=grp();for(const [x,z] of [[-0.12,0],[0.12,0.03],[0,-0.15]])part(new THREE.SphereGeometry(0.1,18,12),m.white,g,[x,0.1,z]);return g;},
  kabut:()=>cloud(grp(),0.1,6),
  titik(){const g=grp();part(lathe([[0,0],[0.26,0.02],[0.28,0.05],[0,0.04]],24),T.mat.steel,g);for(let i=0;i<8;i++)part(ell(0.045,0.05,0.045,10,8),T.mat.water,g,[Math.cos(i*2.4)*0.04*(i%4+1),0.08,Math.sin(i*2.4)*0.04*(i%4+1)],null,false);return g;}
};

/* ---------- the map of Indonesia: outlines as [longitude, latitude] ---------- */
const PETA={
  sumatra:[[95.3,5.6],[97.5,5.2],[98.7,3.8],[100.4,2.5],[101.5,1.8],[103.1,.6],[103.8,-1],[104.9,-2.3],[106,-3.1],[105.8,-5.8],[104.6,-5.8],[103,-4.6],[101.6,-3.2],[100.5,-1.2],[99.1,.3],[98.6,1.9],[96.9,3.4],[95.4,4.8]],
  jawa:[[105.2,-6.8],[106.1,-5.9],[107.5,-6.1],[108.6,-6.6],[110.4,-6.8],[110.9,-6.3],[111.6,-6.6],[112.7,-6.8],[113,-7.5],[114.4,-7.7],[114.5,-8.7],[112.5,-8.5],[110,-8.1],[108.5,-7.9],[106.4,-7.5]],
  kalimantan:[[109,1.5],[109.6,2],[110,1.3],[111.5,1],[113,1.4],[114.5,1.5],[115.5,2.9],[115.7,4.2],[117.6,4.1],[117.8,2.9],[118.9,1],[117.6,.6],[117.4,-.9],[116.3,-1.8],[116.3,-3.5],[114.6,-4.1],[113.3,-3.2],[111.8,-3.4],[110.2,-2.9],[109.9,-1.2],[109.1,.2]],
  sulawesi:[[119.4,-5.5],[119.5,-3.5],[118.8,-2.8],[119.2,-1.2],[119.7,.1],[120,.9],[121,1.3],[123,1],[124.3,1],[125.2,1.7],[124.6,.3],[123.2,.2],[121,.4],[120.2,0],[120.2,-.9],[121.4,-.9],[123.3,-.6],[123.4,-1.1],[121.9,-1.7],[122.4,-3.2],[123,-4.3],[122.1,-4.9],[121.4,-4.7],[121.4,-3.8],[120.9,-2.8],[120.3,-3],[120.5,-4.5],[120.4,-5.6]],
  papua:[[131,-.8],[132.5,-.4],[134.1,-.9],[134.3,-2.6],[135.2,-3.3],[137,-1.8],[138.5,-1.8],[141,-2.6],[141,-9.1],[139.5,-8.1],[138.2,-8.3],[137.9,-7.6],[138.6,-6.6],[138,-5.5],[135.5,-4.5],[133.7,-3.9],[132.8,-4],[132.2,-2.9],[133.6,-2.5],[132.2,-2.2],[131,-1.4]]
};
const KECIL=[[115.2,-8.4,.5,.35],[116.4,-8.6,.4,.35],[118,-8.6,1,.35],[121.2,-8.6,1.5,.3],[120,-9.7,.7,.35],[124.6,-9.5,1.3,.45,.45],[127.9,.8,.4,.9],[129.4,-3.1,1.2,.35],[126.7,-3.4,.6,.45],[106.4,-2.3,.5,.45],[122.8,-5,.35,.5],[134.5,-6.2,.35,.8]]; // smaller islands: [lon, lat, half width, half height, turn]
const SK=0.196,ZC=0.3,mapX=lon=>(lon-118.1)*SK,mapZ=lat=>ZC-(lat+2.4)*SK*1.08;
const TGH={sumatra:[101.6,-.5],jawa:[110,-7.4],kalimantan:[113.7,-.7],sulawesi:[120.6,-2.2],papua:[138.2,-4.6]}; // where the house stands
function peta(U){
  const land={},base=put(U,new THREE.Group(),0,0,0),C={sumatra:0x6bb35a,jawa:0xe98a2c,kalimantan:0x3d9a62,sulawesi:0xe0b02c,papua:0xa86bb5};
  box(9.7,0.04,4.3,m.white,base,[0,0.015,ZC+0.05]);box(9.5,0.05,4.1,M(0x7fc6e6),base,[0,0.03,ZC+0.05]);
  for(const [id,pts] of Object.entries(PETA)){
    const s=new THREE.Shape();pts.forEach(([a,b],i)=>s[i?'lineTo':'moveTo'](mapX(a),-mapZ(b)));s.closePath();
    const geo=new THREE.ExtrudeGeometry(s,{depth:0.09,bevelEnabled:true,bevelSize:0.02,bevelThickness:0.02,bevelSegments:2});geo.rotateX(-PI/2);
    part(geo,M(C[id]),land[id]=grp(base,0,0.06,0));
  }
  const s=M(0x9bc48a);for(const [a,b,w,h,r] of KECIL)part(new THREE.CylinderGeometry(1,1,0.1,18).scale(w*SK,1,h*SK),s,base,[mapX(a),0.1,mapZ(b)],[0,r||0,0]);
  return land;
}
// the map of another country (negara.js), drawn in the same way
function petaNegara(U,N){
  const land={},base=put(U,new THREE.Group(),0,0,0),{X,Z}=N,mid=M(0xbfcfae);
  box(N.w+0.2,0.04,4.3,m.white,base,[0,0.015,ZC+0.05]);box(N.w,0.05,4.1,M(0x7fc6e6),base,[0,0.03,ZC+0.05]);
  const add=(pts,g,mt,h)=>{const s=new THREE.Shape();pts.forEach(([a,b],i)=>s[i?'lineTo':'moveTo'](X(a),-Z(b)));s.closePath();
    const geo=new THREE.ExtrudeGeometry(s,{depth:h,bevelEnabled:true,bevelSize:0.012,bevelThickness:0.012,bevelSegments:2});geo.rotateX(-PI/2);part(geo,mt,g);};
  const low=grp(base,0,0.05,0);for(const p of N.netral)add(p,low,mid,0.05);
  for(const id of N.daerah){land[id]=grp(base,0,0.06,0);const mt=M(N.warna[id]);for(const p of N.peta[id])add(p,land[id],mt,0.09);touch(land[id],tube(N.r*0.72,0.1),[X(N.titik[id][0]),0.08,Z(N.titik[id][1])]);} // small regions get a larger place to tap
  if(N.bingkai){const [[a,b],[c,d]]=N.bingkai,x=(X(a)+X(c))/2,z=(Z(b)+Z(d))/2,w=X(c)-X(a),h=Z(b)-Z(d);for(const s of [-1,1]){box(w,0.02,0.025,m.white,base,[x,0.065,z+s*h/2],null,false);box(0.025,0.02,h,m.white,base,[x+s*w/2,0.065,z],null,false);}}
  return land;
}
// traditional houses, about 1 wide
const post=(g,xs,zs,h,mt=m.woodD)=>{for(const x of xs)for(const z of zs)box(0.05,h,0.05,mt,g,[x,h/2,z]);};
function gable(w,h,d,lift){ // a saddle roof whose ends rise like horns by `lift`
  const n=14,p=[],ix=[];for(let i=0;i<=n;i++){const t=i/n*2-1,x=t*w/2,y=h+lift*Math.abs(t)**3,e=lift*0.45*t*t;p.push(x,e,-d/2,x*1.06,y,0,x,e,d/2);}
  for(let i=0;i<n;i++){const a=i*3,b=a+3;ix.push(a,a+1,b,b,a+1,b+1,a+1,a+2,b+1,b+1,a+2,b+2);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();return g;}
const two={side:THREE.DoubleSide},thatch=M(0x6f5236,two),tile=M(0xa84b32,two),darkRoof=M(0x4a3a32,two);
const RUMAH={
  sumatra(){const g=grp();post(g,[-0.32,-0.1,0.1,0.32],[-0.14,0.14],0.16);box(0.8,0.26,0.36,m.red,g,[0,0.29,0]);box(0.81,0.05,0.365,m.gold,g,[0,0.3,0],null,false);
    for(const x of [-0.24,0,0.24])box(0.09,0.12,0.37,m.dark,g,[x,0.3,0],null,false);part(gable(1.05,0.2,0.52,0.3),darkRoof,g,[0,0.42,0]);part(gable(0.62,0.16,0.4,0.26),darkRoof,g,[0,0.58,0]);return g;},
  jawa(){const g=grp();box(0.95,0.05,0.75,T.mat.stone,g,[0,0.025,0]);post(g,[-0.4,0.4],[-0.3,0.3],0.36);box(0.5,0.3,0.4,m.wood,g,[0,0.2,0]);box(0.12,0.24,0.41,m.woodD,g,[0,0.17,0],null,false);
    part(new THREE.CylinderGeometry(0.36,0.74,0.13,4,1).rotateY(PI/4).scale(1,1,0.8),tile,g,[0,0.42,0]);part(new THREE.CylinderGeometry(0.17,0.35,0.24,4,1).rotateY(PI/4).scale(1.1,1,0.8),tile,g,[0,0.6,0]);box(0.3,0.04,0.05,m.woodD,g,[0,0.73,0]);return g;},
  kalimantan(){const g=grp();post(g,[-0.48,-0.24,0,0.24,0.48],[-0.15,0.15],0.26);box(1.12,0.22,0.38,m.wood,g,[0,0.37,0]);for(let i=0;i<5;i++)box(0.08,0.12,0.39,m.woodD,g,[-0.44+i*0.22,0.36,0],null,false);
    part(gable(1.25,0.22,0.56,0),thatch,g,[0,0.47,0]);box(0.12,0.03,0.34,m.woodD,g,[0,0.14,0.34],[0.75,0,0]);return g;},
  sulawesi(){const g=grp();post(g,[-0.2,0,0.2],[-0.12,0.12],0.24);box(0.54,0.26,0.34,m.dark,g,[0,0.36,0]);box(0.545,0.06,0.345,m.red,g,[0,0.42,0],null,false);box(0.545,0.04,0.345,m.yellow,g,[0,0.31,0],null,false);
    part(gable(1.2,0.18,0.46,0.42),thatch,g,[0,0.49,0]);for(const s of [-1,1])box(0.035,0.72,0.035,m.woodD,g,[s*0.48,0.36,0]);return g;},
  papua(){const g=grp();part(tube(0.3,0.3),m.wood,g,[0,0.15,0]);for(let i=0;i<14;i++){const a=i/14*PI*2;box(0.02,0.3,0.02,m.woodD,g,[Math.cos(a)*0.3,0.15,Math.sin(a)*0.3],null,false);}
    box(0.14,0.22,0.04,m.dark,g,[0,0.11,0.295],null,false);part(lathe([[0.44,0],[0.4,0.13],[0.28,0.27],[0.1,0.36],[0,0.38]],28),thatch,g,[0,0.27,0]);return g;}
};
ipas.bantu={gable,post,thatch}; // also used by negara.js

/* ---------- episode 15: Indonesia here, the other countries in negara.js; both give the same kind of object ---------- */
function nusantara(){
  const PN={sumatra:L('Sumatra','Sumatra'),jawa:L('Jawa','Java'),kalimantan:L('Kalimantan','Kalimantan'),sulawesi:L('Sulawesi','Sulawesi'),papua:L('Papua','Papua')};
  const HN={sumatra:L('Rumah Gadang','Rumah Gadang'),jawa:L('Joglo','Joglo'),kalimantan:L('Rumah Betang','Rumah Betang'),sulawesi:L('Tongkonan','Tongkonan'),papua:L('Honai','Honai')};
  const SUKU={sumatra:L('rumah suku Minangkabau','home of the Minangkabau people'),jawa:L('rumah suku Jawa','home of the Javanese people'),kalimantan:L('rumah suku Dayak','home of the Dayak people'),
    sulawesi:L('rumah suku Toraja','home of the Toraja people'),papua:L('rumah suku Dani','home of the Dani people')};
  const CLUE={sumatra:L('Belum tepat. Suku Minangkabau berasal dari Sumatra Barat.','Not quite. The Minangkabau come from West Sumatra.'),jawa:L('Belum tepat. Joglo berasal dari Jawa Tengah dan Yogyakarta.','Not quite. The joglo comes from Central Java and Yogyakarta.'),
    kalimantan:L('Belum tepat. Suku Dayak tinggal di Kalimantan.','Not quite. The Dayak live in Kalimantan.'),sulawesi:L('Belum tepat. Suku Toraja tinggal di Sulawesi Selatan.','Not quite. The Toraja live in South Sulawesi.'),
    papua:L('Belum tepat. Suku Dani tinggal di pegunungan Papua.','Not quite. The Dani live in the mountains of Papua.')};
  const IT={rendang:[L('rendang','rendang, a rich beef dish'),L('Sumatra Barat','West Sumatra')],pempek:[L('pempek','pempek fish cakes'),L('Sumatra Selatan','South Sumatra')],saman:[L('tari Saman','the Saman dance'),L('Aceh, Sumatra','Aceh, Sumatra')],
    gudeg:[L('gudeg','gudeg, a sweet jackfruit stew'),L('Yogyakarta, Jawa','Yogyakarta, Java')],angklung:[L('angklung','the angklung, a bamboo instrument'),L('Jawa Barat','West Java')],reog:[L('reog Ponorogo','the Reog Ponorogo dance'),L('Jawa Timur','East Java')],
    banjar:[L('soto Banjar','soto Banjar soup'),L('Kalimantan Selatan','South Kalimantan')],sasirangan:[L('kain sasirangan','sasirangan cloth'),L('Kalimantan Selatan','South Kalimantan')],
    bekantan:[L('bekantan, monyet berhidung panjang','the long-nosed proboscis monkey'),L('hutan bakau Kalimantan','the mangrove forests of Kalimantan')],
    coto:[L('coto Makassar','coto Makassar soup'),L('Sulawesi Selatan','South Sulawesi')],anoa:[L('anoa, kerbau kecil','the anoa, a tiny buffalo'),L('hutan Sulawesi','the forests of Sulawesi')],pakarena:[L('tari Pakarena','the Pakarena dance'),L('Sulawesi Selatan','South Sulawesi')],
    noken:[L('noken, tas rajut','the noken, a knotted bag'),L('Papua','Papua')],sentani:[L('Danau Sentani','Lake Sentani'),L('Papua','Papua')],jaya:[L('Puncak Jaya, gunung tertinggi di Indonesia','Puncak Jaya, the highest mountain of Indonesia'),L('Papua','Papua')]};
  const pos=id=>V(mapX(TGH[id][0]),0.17,mapZ(TGH[id][1]));
  return {daerah:ipas.PULAU,PN,HN,SUKU,CLUE,IT,ASAL:ipas.ASAL,pos,model:RUMAH,gambar:peta,jarak:id=>id==='jawa'?0.6:0.72,besar:id=>id==='jawa'?0.62:0.72,
    tanda(id){const p=pos(id),up=id==='kalimantan';return [up?p.x-0.15:p.x+(id==='sulawesi'?0.25:0),up?mapZ(3):p.z+(id==='jawa'?0.16:0.4),!up];},
    teks:{guru:L('Bu Guru: "Indonesia punya banyak suku dan budaya. Ayo kita kenali!"','Teacher: "Indonesia has many peoples and cultures. Let us get to know them!"'),
      tempat:L('Letakkan 5 rumah adat','Place 5 traditional houses'),asal:L('Temukan asal budaya daerah','Find where each culture comes from'),judul:L('Rumah adat','Traditional houses'),
      nomor:n=>L(`Asal budaya ${n} dari 5`,`Where from? ${n} of 5`),tanya:x=>L(`Di pulau mana kita menemukan ${x}?`,`On which island do we find ${x}?`),ketuk:L('Ketuk pulaunya di peta.','Tap the island on the map.'),
      bukan:d=>L(`Bukan di ${d}. Coba pulau lain.`,`Not on ${d}. Try another island.`),betul:t=>L(`Betul! Asalnya dari ${t}.`,`Right! It comes from ${t}.`)}};
}
function negara(D){
  const [lon,lat]=D.proj,sx=D.sk*Math.cos(lat*PI/180),X=a=>(a-lon)*sx,Z=b=>ZC-(b-lat)*D.sk,col=(o,i)=>Object.fromEntries(Object.entries(o).map(([k,v])=>[k,i.map?i.map(j=>v[j]):v[i]]));
  const pos=id=>V(X(D.titik[id][0]),0.17,Z(D.titik[id][1]));
  return {...D,X,Z,PN:D.nama,HN:col(D.rumah,0),SUKU:col(D.rumah,1),CLUE:col(D.rumah,2),IT:col(D.asal,[1,2]),ASAL:col(D.asal,0),pos,gambar:U=>petaNegara(U,{...D,X,Z}),jarak:()=>D.r,besar:()=>D.s,
    tanda:id=>[X(D.label[id][0]),Z(D.label[id][1]),true]};
}

K.addPack({
  units:[{id:'u5',premium:true,title:{id:'Jelajah IPAS',en:'Nature and Culture'},color:CO,shade:SH}],
  episodes:[
  /* ---- 13: garden, plants ---- */
  {
    id:'ipa1',unit:'u5',no:13,title:{id:'Klinik Tanaman',en:'Plant Clinic'},color:CO,shade:SH,icon:'search',
    blurb:{id:'Di kebun: kenali bagian tumbuhan dan sembuhkan tanaman',en:'In the garden: learn the parts of a plant and heal sick plants'},time:230,max:700,
    goal:{id:'Beberapa tanaman di kebun sekolah sakit! Kenali dulu bagian-bagian tumbuhan, lalu cari penyebab sakitnya dan rawat sampai segar kembali.',
          en:'Some plants in the school garden are ill! First learn the parts of a plant, then find out what is wrong and care for them until they are fresh again.'},
    how:{id:'Ketuk bagian tumbuhan · seret alat ke tanaman yang sakit · jawaban salah mengurangi 20 poin',en:'Tap the parts of the plant · drag the right tool to each sick plant · a wrong answer costs 20 points'},
    build(G,R){
      const U=T.kebun(R);U.view(3.5,0.3,2.7);
      const guru=kid(U,'guruP',-2.6,-1.5,0.5),me=kid(U,'murL',2.5,-1.5,-0.5),me2=kid(U,'murJ',3.2,-1.1,-0.5);
      G.say(L('Bu Guru: "Amati dulu tanamannya, seperti ilmuwan sejati!"','Teacher: "Look at the plants closely first, like a real scientist!"'));
      G.task('bagian',L('Temukan bagian tumbuhan','Find the parts of the plant'),5,40);
      G.task('rawat',L('Sembuhkan 4 tanaman','Heal 4 plants'),4,55);
      G.task('foto',L('Jawab soal fotosintesis','Answer questions about photosynthesis'),2,40);
      const card=U.card('');card.el.classList.add('tall');
      const NM={akar:L('Akar','Roots'),batang:L('Batang','Stem'),daun:L('Daun','Leaf'),bunga:L('Bunga','Flower'),buah:L('Buah','Fruit')};
      const ASK={akar:L('Bagian mana yang menyerap air dari dalam tanah?','Which part takes in water from the soil?'),
        batang:L('Bagian mana yang menegakkan tumbuhan dan mengalirkan air ke daun?','Which part holds the plant up and carries water to the leaves?'),
        daun:L('Bagian mana yang menjadi tempat tumbuhan memasak makanannya?','In which part does the plant make its food?'),
        bunga:L('Bagian mana yang menarik lebah dan kupu-kupu untuk penyerbukan?','Which part attracts bees and butterflies for pollination?'),
        buah:L('Bagian mana yang melindungi biji?','Which part protects the seeds?')};
      const {g:big,o:parts}=bigPlant();put(U,big,0,0,1.1);big.scale.setScalar(1.9);
      const order=ipas.bagian(),LBL={akar:[0.62,0.3,0.3],batang:[0,0.82,0.1],daun:[0.75,1.3,0],bunga:[0,2.35,0],buah:[-0.3,1.12,0.2]};let n=0,phase='bagian';
      const showPart=()=>{card.title(L(`Bagian tumbuhan ${n+1} dari 5`,`Part ${n+1} of 5`));card.set(para(ASK[order[n]])+para(L('Ketuk bagian itu pada tanaman.','Tap that part of the plant.'),NOTE));card.fold(false);};
      for(const id of ipas.BAGIAN)parts[id].userData.tap=()=>{
        if(phase!=='bagian'||n>4)return;const at=V(0,2.6,1);
        if(id!==order[n]){U.wrong(G,20,at);G.say(L(`Itu bagian lain: ${NM[id]}. Coba lagi.`,`That is another part: ${NM[id]}. Try again.`));return;}
        U.tag(grp(big,...LBL[id]),NM[id],{dy:0,color:CO});G.done('bagian',at);n++;if(n>4){phase='';wave(U,guru,1500);U.after(1800,clinic);}else showPart();
      };
      showPart();
      // the clinic: four pots and four tools; a tool flies back after it was used
      function clinic(){
        phase='rawat';big.visible=false;
        const SY={air:[L('Daunnya layu dan tanahnya kering sampai retak.','Its leaves hang down and the soil is dry and cracked.'),L('Sudah seminggu lupa disiram.','Nobody has watered it for a week.')],
          cahaya:[L('Disimpan di tempat gelap. Daunnya pucat kekuningan.','It is kept in a dark place. Its leaves are pale yellow.'),L('Tertutup kotak sepanjang hari, batangnya lemah dan pucat.','It stands in a box all day. Its stem is weak and pale.')],
          pupuk:[L('Air dan cahayanya cukup, tetapi tetap kerdil.','It has enough water and light, but it stays small.'),L('Tanahnya sudah lama dipakai, zat haranya habis.','Its soil is old and has no nutrients left.')],
          ulat:[L('Daunnya berlubang-lubang seperti digigit.','Its leaves are full of holes, as if something bit them.'),L('Ada hama kecil yang memakan daunnya.','A small pest is eating its leaves.')]};
        const TOOL={air:L('Penyiram','Watering can'),cahaya:L('Matahari','Sunlight'),pupuk:L('Pupuk','Fertiliser'),ulat:L('Penjepit','Tongs')};
        const q=ipas.sakit(),fit=new Set();
        const show=()=>card.set(`<ul>${q.map(([c,v],i)=>li(fit.has(i)?'✓':i+1,esc(SY[c][v]),fit.has(i)?'ok':'')).join('')}</ul>`);
        card.title(L('Tanaman yang sakit','The sick plants'));show();card.fold(false);
        q.forEach(([c],i)=>{const x=-2.4+i*1.6,p=put(U,patient(c),x,0,0.35),tg=U.tag(p,String(i+1),{dy:1.85,cls:'q'});p.scale.setScalar(1.3);
          G.zone({kinds:['alat'],pos:V(x,0,0.35),r:0.78,label:'',wrong:{alat:L('Belum tepat. Baca lagi keluhan tanaman itu.','Not quite. Read again what is wrong with that plant.')},accept(o){
            if(fit.has(i))return false;
            if(o.userData.alat!==c){U.wrong(G,20,V(x,1.8,0.3));return false;}
            fit.add(i);tg.el.textContent='✓';tg.w=0;p.userData.heal();const f=o.position.clone();K.tween(450,k=>o.position.lerpVectors(f,o.userData.drag.home,k));show();G.done('rawat',V(x,1.6,0));
            if(fit.size===4){phase='';U.after(500,()=>{G.drag.length=0;});wave(U,me);wave(U,me2);U.after(1800,()=>foto(0));}return true;}});});
        shuffle(ipas.SEBAB).forEach((id,i)=>{const o=put(U,REM[id](),-2.4+i*1.6,0,2.6);o.scale.setScalar(1.5);o.userData.alat=id;U.tag(o,TOOL[id],{dy:-0.05,below:true,color:CO});G.draggable(o,'alat');});
      }
      const FQ=ipas.dua(ipas.FOTO);let answer=()=>{};
      function foto(i){
        const Q=[[L('Untuk memasak makanan, daun memerlukan air, karbon dioksida, dan …','To make food, leaves need water, carbon dioxide and …'),L('cahaya matahari','sunlight'),L('tanah liat','clay'),L('angin kencang','strong wind')],
          [L('Saat fotosintesis, tumbuhan menghasilkan makanan dan gas yang kita hirup, yaitu …','In photosynthesis a plant makes food and the gas we breathe in, which is …'),L('oksigen','oxygen'),L('karbon dioksida','carbon dioxide'),L('asap','smoke')],
          [L('Daun berwarna hijau karena mengandung …','Leaves are green because they contain …'),L('klorofil','chlorophyll'),L('cat hijau','green paint'),L('air hujan','rain water')]][FQ[i]];
        const z=quiz(Q.slice(1)),draw=()=>card.set(para(Q[0])+z.html());let over=false;
        card.title(L(`Fotosintesis ${i+1} dari 2`,`Photosynthesis ${i+1} of 2`));card.fold(false);draw();
        answer=k=>{if(over)return;if(k){z.out.add(k);U.wrong(G,20,V(0,1.5,0));G.say(L('Belum tepat. Coba pikirkan lagi.','Not quite. Think again.'));draw();return;}
          over=true;G.done('foto',V(0,1.6,0));if(i<1)U.after(1600,()=>foto(1));};
      }
      card.on(b=>{if(G.running&&b.dataset.a!=null)answer(+b.dataset.a);});
    }
  },
  /* ---- 14: lab, states of matter ---- */
  {
    id:'ipa2',unit:'u5',no:14,title:{id:'Padat, Cair, Gas',en:'Solid, Liquid, Gas'},color:CO,shade:SH,icon:'fire',
    blurb:{id:'Di lab: kelompokkan benda dan ubah wujudnya',en:'In the lab: sort things and change their state'},time:230,max:670,
    goal:{id:'Selamat datang di lab IPAS! Kelompokkan benda padat, cair, dan gas, lalu panaskan atau dinginkan benda untuk mengubah wujudnya.',
          en:'Welcome to the science lab! Sort the solids, liquids and gases, then heat things or cool them down to change their state.'},
    how:{id:'Seret benda ke meja yang tepat · lalu seret ke kompor atau kulkas · jawaban salah mengurangi 20 poin',en:'Drag each thing to the right table · then drag things to the stove or the fridge · a wrong answer costs 20 points'},
    build(G,R){
      const U=T.lab(R);U.view(4.1,0.35,3.1);
      const guru=kid(U,'guruL',0,-2.2,0);
      G.say(L('Pak Guru: "Di lab kita bekerja dengan tertib dan hati-hati, ya!"','Teacher: "In the lab we work calmly and carefully!"'));
      G.task('pilah',L('Kelompokkan 8 benda','Sort 8 things'),8,25);
      G.task('ubah',L('Ubah wujud benda','Change the state'),4,30);
      G.task('nama',L('Sebutkan nama perubahannya','Name the change'),4,40);
      const card=U.card('');card.el.classList.add('tall');
      const WJ={padat:L('Padat','Solid'),cair:L('Cair','Liquid'),gas:L('Gas','Gas')},HC={padat:'#a86f3a',cair:'#2f6ea8',gas:'#7a55a8'};
      const NM={es:L('Es batu','Ice cube'),batu:L('Batu','Stone'),buku:L('Buku','Book'),kayu:L('Kayu','Wood'),air:L('Air','Water'),susu:L('Susu','Milk'),minyak:L('Minyak','Oil'),sirup:L('Sirup','Syrup'),
        balon:L('Isi balon','Air in a balloon'),gelembung:L('Isi gelembung','Air in bubbles'),uap:L('Uap air','Steam')};
      const FACT={padat:L('Benda padat bentuknya tetap walaupun dipindahkan.','A solid keeps its shape wherever you put it.'),cair:L('Zat cair mengalir dan mengikuti bentuk wadahnya.','A liquid flows and takes the shape of its container.'),
        gas:L('Gas menyebar dan memenuhi seluruh ruang.','A gas spreads out and fills all the space.')};
      card.title(L('Wujud zat','States of matter'));card.set(`<ul>${Object.keys(WJ).map(k=>`<li><span><span style="color:${HC[k]};font-weight:900">${esc(WJ[k])}:</span> ${esc(FACT[k])}</span></li>`).join('')}</ul>`);
      const first=[],cnt={padat:0,cair:0,gas:0};let left=8;
      Object.keys(WJ).forEach((k,i)=>{const x=-2.75+i*2.75,g=put(U,new THREE.Group(),x,0,-0.25);first.push(g);part(new THREE.CylinderGeometry(1.1,1.05,0.1,44),m.white,g,[0,0.05,0]);
        part(new THREE.CylinderGeometry(1.0,1.0,0.02,44),[m.card,T.mat.sky,m.pink][i],g,[0,0.105,0],null,false);const a=anchor(U,x,-1.25);first.push(a);U.tag(a,WJ[k],{dy:0.35,cls:'big',color:HC[k]});
        G.zone({kinds:['padat','cair','gas'],pos:V(x,0,-0.25),r:1.15,label:'',wrong:FACT,accept(o){
          if(o.userData.drag.kind!==k){U.wrong(G,20,V(x,1.2,-0.25));return false;}
          const s=[[-0.5,-0.2],[0.5,-0.2],[0,0.42]][cnt[k]++];o.userData.tg.remove();G.settle(o,V(x+s[0],0.115,-0.25+s[1]),0,0.95);G.done('pilah',V(x,1.3,-0.25));
          if(!--left){wave(U,guru,1500);U.after(1700,change);}return true;}});});
      ipas.zat().forEach(([id,k],i)=>{const o=put(U,THING[id](),-3.15+(i%4)*2.1,0,i<4?1.55:3);o.scale.setScalar(1.4);o.userData.tg=U.tag(o,NM[id],{dy:-0.05,below:true});G.draggable(o,k);first.push(o);});
      // second half: a stove and a fridge
      const qs=ipas.ubah(),CH={cair:L('Mencair','Melting'),beku:L('Membeku','Freezing'),uap:L('Menguap','Evaporating'),embun:L('Mengembun','Condensing'),sublim:L('Menyublim','Sublimating')};
      const DO={cair:L('Ubah es batu menjadi air.','Turn the ice cube into water.'),beku:L('Ubah air menjadi es batu.','Turn the water into ice.'),uap:L('Ubah air menjadi uap.','Turn the water into steam.'),
        embun:L('Ubah uap air menjadi titik-titik air.','Turn the steam into drops of water.'),sublim:L('Ubah kapur barus yang padat langsung menjadi gas.','Turn the solid mothballs straight into gas.')};
      const FROM={cair:'es',beku:'air',uap:'air',embun:'uap',sublim:'kapur'},TO={cair:'air',beku:'es',uap:'kabut',embun:'titik',sublim:'kabut'};
      let n=-1,phase='',z=null,now=[],hint=false;
      function change(){
        first.forEach(o=>{o.visible=false;});G.drag.length=0;G.zones.length=0;
        const st=put(U,new THREE.Group(),-2.2,0,-0.2);box(1.5,0.7,1.1,m.grey,st,[0,0.35,0]);box(1.52,0.05,1.12,m.dark,st,[0,0.72,0]);box(1.1,0.36,0.03,m.dark,st,[0,0.3,0.555],null,false);
        for(const x of [-0.45,-0.15,0.15,0.45])part(tube(0.045,0.04),m.red,st,[x,0.6,0.57],[PI/2,0,0],false);
        const fl=grp(st,0,0.75,0.05);part(new THREE.TorusGeometry(0.4,0.03,8,28),m.metal,fl,[0,0.03,0],[PI/2,0,0]);
        for(let i=0;i<9;i++){const a=i/9*PI*2;part(new THREE.ConeGeometry(0.07,0.2,10),i%2?m.orange:T.mat.lampOn,fl,[Math.cos(a)*0.28,0.1,Math.sin(a)*0.28],null,false);}
        U.tick((dt,t)=>{fl.children.forEach((c,i)=>{if(i)c.scale.y=1+Math.sin(t*9+i*2)*0.25;});});
        const fr=put(U,new THREE.Group(),2.2,0,-0.2);box(1.4,0.8,1.1,T.mat.sky,fr,[0,0.4,0]);box(1.16,0.02,0.86,m.white,fr,[0,0.805,0],null,false);box(1.3,0.95,0.07,T.mat.sky,fr,[0,1.2,-0.58],[-0.22,0,0]);
        for(let i=0;i<7;i++)part(ell(0.13,0.07,0.12,12,8),m.white,fr,[Math.cos(i*2.4)*0.4,0.83,Math.sin(i*2.4)*0.28]);
        U.tag(anchor(U,-2.2,0.55),L('Kompor · panas','Stove · hot'),{dy:0,below:true,color:'#d7262e'});U.tag(anchor(U,2.2,0.55),L('Kulkas · dingin','Fridge · cold'),{dy:0,below:true,color:'#2f6ea8'});
        for(const [tool,x] of [['panas',-2.2],['dingin',2.2]])G.zone({kinds:['zat'],pos:V(x,0,-0.2),r:1.1,label:'',
          wrong:{zat:L('Belum tepat. Panas membuat benda mencair atau menguap. Dingin membuat benda membeku atau mengembun.','Not quite. Heat makes things melt or evaporate. Cold makes them freeze or condense.')},accept(o){
          if(phase!=='seret')return false;const c=qs[n];if(ipas.UBAH[c.id][2]!==tool){U.wrong(G,20,V(x,1.7,0));return false;}
          phase='tunggu';G.settle(o,V(x,0.83,-0.1),0,1.5,()=>{K.sfx(tool==='panas'?'rub':'gem');const b=put(U,THING[TO[c.id]](),x,0.83,-0.1);now.push(b);
            K.tween(1100,k=>{o.scale.setScalar(Math.max(0.01,1.5*(1-k)));b.scale.setScalar(Math.max(0.01,1.5*k));}).then(()=>{o.visible=false;});
            G.done('ubah',V(x,2,0));U.after(1500,()=>{phase='nama';z=quiz(c.opsi.map(i=>CH[i]));hint=false;name();});});return true;}});
        next();
      }
      const name=()=>{const c=ipas.UBAH[qs[n].id];card.set(para(L('Apa nama perubahan wujud ini?','What is this change called?'))
        +(hint?`<p style="text-align:center;font-size:19px;font-weight:900;margin:2px 0"><bdi>${esc(WJ[c[0]])}</bdi> ${K.rtl&&K.rtl()?'←':'→'} <bdi>${esc(WJ[c[1]])}</bdi></p>`:'')+z.html());card.fold(false);};
      function next(){
        now.forEach(o=>{o.visible=false;});now=[];n++;if(n>3){wave(U,guru,4000);return;}
        const c=qs[n],o=put(U,THING[FROM[c.id]](),0,0,1.5);o.scale.setScalar(1.6);now.push(o);G.drag.length=0;G.draggable(o,'zat');phase='seret';
        card.title(L(`Percobaan ${n+1} dari 4`,`Experiment ${n+1} of 4`));card.set(para(DO[c.id])+para(L('Dipanaskan atau didinginkan? Seret bendanya.','Heat it or cool it? Drag it there.'),NOTE));card.fold(false);
      }
      card.on(b=>{if(!G.running||phase!=='nama'||b.dataset.a==null)return;const i=+b.dataset.a;
        if(i){z.out.add(i);hint=true;U.wrong(G,20,V(0,1.6,0));G.say(L('Belum tepat. Lihat dari wujud apa menjadi wujud apa.','Not quite. Look at what it was and what it has become.'));name();return;}
        phase='';G.done('nama',V(0,1.6,0));U.after(1500,next);});
    }
  },
  /* ---- 15: school yard, the cultures of Indonesia ---- */
  {
    id:'ipa3',unit:'u5',no:15,title:{id:'Jelajah Nusantara',en:'Around the USA',ja:'日本めぐり',ko:'대한민국 한 바퀴',zh:'走遍中国',ar:'جولة في السعودية'},color:CO,shade:SH,icon:'home',
    blurb:{id:'Di halaman: susun rumah adat di peta raksasa',en:'In the school yard: put traditional houses on a giant map'},time:240,max:720,
    goal:{id:'Ada peta Indonesia raksasa di halaman sekolah! Letakkan rumah adat di pulaunya, temukan asal makanan dan kesenian daerah, lalu tunjukkan sikap saling menghormati.',
          en:'There is a giant map of the United States in the school yard! Put the traditional homes in their regions, find where famous places and traditions belong, then show respect for each other.',
          ja:'校庭に大きな日本地図があるよ！伝統の家を地方に置いて、名所や食べ物がどこのものか見つけ、おたがいを大切にする気持ちを見せよう。',
          ko:'학교 운동장에 커다란 우리나라 지도가 있어요! 전통 집을 알맞은 지역에 놓고, 유명한 곳과 음식이 어느 지역 것인지 찾고, 서로 존중하는 마음을 보여 주세요.',
          zh:'校园里有一张巨大的中国地图！把传统民居放到正确的地方，找出名胜和美食在哪里，再学会互相尊重。',
          ar:'في ساحة المدرسة خريطة ضخمة للمملكة العربية السعودية! ضع البيوت التراثية في مناطقها، واعثر على موطن الأكلات والمعالم، ثم أظهر احترامك للآخرين.'},
    how:{id:'Seret rumah adat ke pulaunya · ketuk pulau untuk menjawab · jawaban salah mengurangi 20 poin',en:'Drag the homes to their regions · tap a region to answer · a wrong answer costs 20 points',
      ja:'家を地方へドラッグ · 地方をタップして答える · まちがえると20ポイントへる',ko:'집을 알맞은 지역으로 끌어요 · 지역을 눌러 답해요 · 틀리면 20점이 깎여요',
      zh:'把房屋拖到正确的地方 · 点地图来回答 · 答错扣20分',ar:'اسحب البيوت إلى مناطقها · اضغط على المنطقة للإجابة · الإجابة الخاطئة تنقص 20 نقطة'},
    build(G,R){
      const U=T.halaman(R);const lie=K.camera.aspect>=0.9;U.view(lie?5.3:4.5,lie?1:0.25,2.5);U.tree.position.set(-6.3,0,-0.8);U.bench.visible=false;U.tap.visible=false;
      const guru=kid(U,'guruP',-2.9,-2.45,0.3),me=kid(U,'murJ2',1.7,-2.45,-0.15),me2=kid(U,'murL',2.6,-2.45,-0.3);
      const N=(ipas.NEGARA&&ipas.NEGARA[K.lang]&&negara(ipas.NEGARA[K.lang]))||nusantara(),{daerah,PN,HN,SUKU,CLUE,IT,ASAL,teks}=N;
      G.say(teks.guru);
      G.task('rumah',teks.tempat,5,45);
      G.task('asal',teks.asal,5,40);
      G.task('sikap',L('Pilih sikap saling menghormati','Choose to respect each other'),2,50);
      const card=U.card('');card.el.classList.add('tall');
      const land=N.gambar(U),pos=N.pos;
      for(const id of daerah){const [x,z,below]=N.tanda(id);U.tag(anchor(U,x,z,0.1),PN[id],{dy:0,below,color:CO});}
      const set=new Set(),homes=shuffle(daerah);let phase='rumah',n=-1,answer=()=>{};
      const show=()=>card.set(`<ul>${homes.map(id=>li(set.has(id)?'✓':'?',`${esc(HN[id])}: ${esc(SUKU[id])}`,set.has(id)?'ok':'')).join('')}</ul>`);
      card.title(teks.judul);show();
      for(const id of daerah){const p=pos(id);G.zone({kinds:daerah.slice(),pos:V(p.x,0,p.z),r:N.jarak(id),label:'',wrong:CLUE,accept(o){
        if(o.userData.drag.kind!==id){U.wrong(G,20,V(p.x,1.1,p.z));return false;}
        set.add(id);o.userData.tg.remove();o.userData.tap=()=>tapLand(id);G.settle(o,V(p.x,p.y,p.z-(id==='jawa'?0.05:0)),0,N.besar(id));show();G.done('rumah',V(p.x,1.2,p.z));
        if(set.size===5){phase='';wave(U,guru,1500);U.after(1800,ask);}return true;}});
        land[id].userData.tap=()=>tapLand(id);}
      homes.forEach((id,i)=>{const o=put(U,N.model[id](),-3.5+i*1.75,0,i%2?3.4:2.75);o.userData.tg=U.tag(o,HN[id],{dy:-0.05,below:true,color:CO});G.draggable(o,id);});
      // where does it come from? tap the island
      const qs=ipas.asal(ASAL);
      function ask(){
        n++;if(n>4){phase='';U.after(300,()=>manner(0));return;}phase='asal';card.title(teks.nomor(n+1));
        card.set(para(teks.tanya(IT[qs[n]][0]),'font-size:17px')+para(teks.ketuk,NOTE));card.fold(false);
      }
      function tapLand(id){
        if(phase!=='asal')return;const p=pos(id),from=IT[qs[n]][1];
        if(ASAL[qs[n]]!==id){U.wrong(G,20,V(p.x,1.1,p.z));G.say(teks.bukan(PN[id]));return;}
        phase='';G.done('asal',V(p.x,1.2,p.z));U.hop(land[id],0.16,420);U.after(800,()=>G.say(teks.betul(from)));U.after(2600,ask);
      }
      const pair=ipas.dua(ipas.SIKAP);
      function manner(i){
        const Q=[[L('Teman barumu berbicara dengan logat daerahnya. Apa sikapmu?','Your new classmate speaks with an accent from home. What do you do?'),L('Menyapanya dan mengajaknya bermain','Say hello and ask them to play'),
            L('Menirukan logatnya untuk ditertawakan','Copy the accent to make people laugh'),L('Menjauhinya','Stay away from them')],
          [L('Temanmu sedang beribadah sesuai agamanya. Apa sikapmu?','Your friend is praying in their own religion. What do you do?'),L('Menunggu dengan tenang','Wait quietly'),L('Menyalakan musik keras-keras','Play loud music'),L('Menariknya untuk bermain','Pull them away to play')],
          [L('Temanmu membawa makanan daerah yang belum kamu kenal. Apa sikapmu?','Your friend brings a regional dish you do not know. What do you do?'),L('Bertanya namanya dengan sopan','Politely ask what it is called'),L('Mengatakan makanannya aneh','Say that the food is weird'),L('Menutup hidung di depannya','Hold your nose in front of them')]][pair[i]];
        const z=quiz(Q.slice(1),100),draw=()=>card.set(para(Q[0])+z.html());let over=false;card.title(L(`Saling menghormati ${i+1} dari 2`,`Respect ${i+1} of 2`));card.fold(false);draw();
        answer=k=>{if(over)return;if(k){z.out.add(k);U.wrong(G,20,V(0,1.5,0));G.say(L('Belum tepat. Kita berbeda-beda, tetapi tetap saling menghormati.','Not quite. We are all different, but we always respect each other.'));draw();return;}
          over=true;G.done('sikap',V(0,1.5,0));wave(U,me);wave(U,me2);if(i<1)U.after(1600,()=>manner(1));};
      }
      card.on(b=>{if(G.running&&b.dataset.a!=null)answer(+b.dataset.a);});
    }
  }]
});
})();
