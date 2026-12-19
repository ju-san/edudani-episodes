/* Episode pack: Unit 6 "Mandiri di Rumah" (Episode 16-18), being useful at home: a safe kitchen and a balanced plate, saving energy,
   and the family laundry. Needs tempat.js (places, labels, cards) listed before it in index.json.
   What is asked is picked at random by K.mandiri, plain data without 3D, checked by test/mandiri.mjs. */
(function(){
const rnd=n=>Math.floor(Math.random()*n);
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};

const mandiri={
  // --- kitchen: 4 of these 6 spots are unsafe; two foods of every group go on the plate ---
  BAHAYA:['kompor','panci','pisau','sabun','lantai','kabel'],bahaya:()=>shuffle(mandiri.BAHAYA).slice(0,4),
  PIRING:{pokok:['nasi','jagung','kentang','roti'],lauk:['ikan','telur','tempe','ayam'],sayur:['wortel','brokoli','bayam','kubis'],buah:['pisang','jeruk','apel','semangka']},
  piring:()=>shuffle(Object.entries(mandiri.PIRING).flatMap(([k,l])=>shuffle(l).slice(0,2).map(id=>[id,k]))),
  // --- energy: all seven are switched on, two of them are really being used ---
  ALAT:['lampu','tv','kipas','radio','setrika','charger','laptop'],dipakai:()=>shuffle(mandiri.ALAT).slice(0,2),
  ENERGI:{lampu:'cahaya',kipas:'gerak',setrika:'panas',radio:'bunyi'},
  energi:()=>shuffle(Object.entries(mandiri.ENERGI)).map(([id,e])=>({id,opsi:[e,...shuffle(Object.values(mandiri.ENERGI).filter(x=>x!==e)).slice(0,2)]})),
  // --- laundry: [shape, kind]; pairs of socks [first colour, second colour]; whose shirt is it? ---
  CUCI:['putih','warna','lumpur'],cucian:()=>shuffle(mandiri.CUCI.flatMap(k=>['baju','celana','handuk'].map(b=>[b,k]))),
  kaus(){const all=[];for(let a=0;a<3;a++)for(let b=0;b<3;b++)if(a!==b)all.push([a,b]);const five=shuffle(all).slice(0,5);return shuffle([...five,...five]);},
  ORANG:['ayah','ibu','kakak','adik'],
  // shirts have a colour and a pattern (0/1). One owner is described, the others are compared with that owner
  pemilik(){const [a,b,c,d]=shuffle(mandiri.ORANG),w=rnd(2),p=rnd(2);
    return {baju:{[a]:[w,p],[b]:[w,1-p],[c]:[1-w,p],[d]:[1-w,1-p]},petunjuk:shuffle([['tahu',a],['warna',b,a],['corak',c,a],['beda',d,a]])};},
  cocok(q,s){const o=s[q[1]],r=s[q[2]];return q[0]==='tahu'||(q[0]==='warna'?o[0]===r[0]&&o[1]!==r[1]:q[0]==='corak'?o[1]===r[1]&&o[0]!==r[0]:o[0]!==r[0]&&o[1]!==r[1]);},
  BIASA:3,dua:n=>shuffle([...Array(n).keys()]).slice(0,2)
};
K.mandiri=mandiri;
if(!K.kit||!K.tempat)return; // only the data is needed for the test

const {P,m,PI,V}=K.kit,L=K.kit.L||((id)=>id),T=K.tempat,{box,part,ell,lathe,M}=K,esc=T.esc,X=T.mat;
const CO='#c9527a',SH='#9c3a5b';
const put=(U,o,x,y,z,ry=0)=>{o.position.set(x,y,z);o.rotation.y=ry;U.W.add(o);return o;};
const grp=(parent,x=0,y=0,z=0)=>{const g=new THREE.Group();g.position.set(x,y,z);if(parent)parent.add(g);return g;};
const HOME={murL:'koko:2',murJ:'gamis:0'}; // at home the children do not wear their uniform (apps without these clothes ignore it)
function kid(U,id,x,z,ry=0,s=1){const c=K.makeChar(id,'diri');put(U,c,x,0,z,ry);c.scale.multiplyScalar(s);if(K.dress&&HOME[id])K.dress(c,{baju:HOME[id]});K.snapPose(c);return c;}
const wave=(U,c,ms=2200)=>{c.userData.pose='lambai';U.after(ms,()=>{if(c.userData.pose==='lambai')c.userData.pose='diri';});};
const li=(mark,text,cls='')=>`<li class="${cls}"><b>${mark}</b><span>${text}</span></li>`;
const para=(t,st='')=>`<p${st?` style="${st}"`:''}>${esc(t)}</p>`;
const NOTE='margin:0;color:#1d4f91';
const anchor=(U,x,z,y=0)=>put(U,new THREE.Group(),x,y,z);
// answer buttons; opts are texts, the first one is right
// hints that are only made while playing; the episodes list them in `says`, so that tools/voice.mjs records them
const fakta=()=>({pokok:L('Makanan pokok memberi kita tenaga.','Staple food gives us energy.'),lauk:L('Lauk mengandung protein untuk pertumbuhan.','Side dishes have protein, which helps us grow.'),
          sayur:L('Sayur mengandung serat dan vitamin.','Vegetables have fibre and vitamins.'),buah:L('Buah mengandung banyak vitamin.','Fruit has a lot of vitamins.')});
const petunjuk=()=>[L('Belum tepat. Apa yang kita rasakan, lihat, atau dengar dari alat itu?','Not quite. What do we feel, see or hear from it?'),
  L('Belum tepat. Pilih cara yang paling hemat listrik.','Not quite. Choose what uses the least electricity.')];
function quiz(opts,basis=28){const order=shuffle(opts.map((_,i)=>i)),out=new Set();
  return {out,html:()=>`<div class="opts">${order.map(i=>`<button type="button" data-a="${i}"${out.has(i)?' disabled':''} style="flex-basis:${basis}%;min-height:48px">${esc(opts[i])}</button>`).join('')}</div>`};}
const ghost=new THREE.MeshBasicMaterial({visible:false});
const touch=(g,geo,p)=>{const o=part(geo,ghost,g,p,null,false);K.noEdge.push(o);return o;}; // an unseen, larger place to tap
const cyl=(r,h,r2=r,n=24)=>new THREE.CylinderGeometry(r,r2,h,n),ball=r=>new THREE.SphereGeometry(r,18,14);
const puff=M(0xffffff,{opacity:0.7});
const steam=(U,g,x,y,z)=>{const s=grp(g,x,y,z);for(let i=0;i<4;i++)part(ball(0.06+i*0.012),puff,s,[Math.sin(i*2)*0.05,i*0.11,0],null,false);U.tick((dt,t)=>{s.children.forEach((c,i)=>{c.position.x=Math.sin(t*2+i*2)*0.06;});});return s;};
function flames(U,g,r=0.2){const f=grp(g);for(let i=0;i<9;i++){const a=i/9*PI*2;part(new THREE.ConeGeometry(0.05,0.17,10),i%2?m.orange:X.lampOn,f,[Math.cos(a)*r,0.08,Math.sin(a)*r],null,false);}
  U.tick((dt,t)=>{f.children.forEach((c,i)=>{c.scale.y=1+Math.sin(t*9+i*2)*0.3;});});return f;}

/* ---------- food, about 0.5 wide ---------- */
const potato=M(0xc59a5f),corn=M(0xf5c83a),crust=M(0xc98a45),fry=M(0xb9692f),carrot=M(0xf0832a),melon=M(0xe5484d),cab=M(0xb9dd8f),fishM=M(0x6fa3c4),tempe=M(0xe9d7ad),yolk=M(0xf7a823);
const leaves=(g,n,r,mt,y=0.1,s=1)=>{for(let i=0;i<n;i++){const a=i/n*PI*2;part(ell(0.1*s,0.03,0.17*s,14,10),mt,g,[Math.sin(a)*r,y,Math.cos(a)*r],[-0.5,a,0]);}};
const FOOD={
  nasi(){const g=grp();part(lathe([[0,0],[0.14,0],[0.27,0.17],[0.25,0.17],[0.13,0.03],[0,0.03]],28),m.blue,g);part(ell(0.24,0.15,0.24,22,14),m.white,g,[0,0.17,0]);return g;},
  jagung(){const g=grp();part(ell(0.3,0.11,0.11,20,14),corn,g,[0.04,0.12,0]);for(const s of [-1,1])part(ell(0.2,0.05,0.09,14,10),X.leaf2,g,[-0.2,0.09,s*0.07],[0,s*0.3,0]);return g;},
  kentang(){const g=grp();for(const [x,z,r] of [[-0.14,0,0.3],[0.15,0.05,-0.4],[0.02,-0.15,1]])part(ell(0.17,0.12,0.13,14,10),potato,g,[x,0.12,z],[0,r,0]);return g;},
  roti(){const g=grp();box(0.5,0.16,0.26,crust,g,[0,0.1,0]);part(ell(0.27,0.11,0.15,20,12),crust,g,[0,0.18,0]);for(const x of [-0.12,0,0.12])box(0.025,0.02,0.2,tempe,g,[x,0.285,0],[0,0.4,0],false);return g;},
  ikan(){const g=grp();part(ell(0.28,0.1,0.14,22,14),fishM,g,[0,0.1,0]);part(new THREE.ConeGeometry(0.13,0.2,4),fishM,g,[0.34,0.1,0],[PI/2,0,PI/2]);part(ball(0.022),m.dark,g,[-0.19,0.17,0.04],null,false);return g;},
  telur(){const g=grp();part(ell(0.27,0.035,0.22,24,10),m.white,g,[0,0.04,0]);part(ell(0.1,0.07,0.1),yolk,g,[0.02,0.07,0]);return g;},
  tempe(){const g=grp();for(const [x,z,y] of [[-0.13,0,0.06],[0.14,0.03,0.06],[0,0,0.17]]){box(0.26,0.1,0.2,tempe,g,[x,y,z]);for(let i=0;i<3;i++)part(ball(0.022),crust,g,[x-0.07+i*0.07,y+0.048,z+(i%2?0.05:-0.04)],null,false);}return g;},
  ayam(){const g=grp();part(ell(0.2,0.14,0.14,20,14),fry,g,[-0.06,0.15,0]);part(cyl(0.035,0.24),m.white,g,[0.22,0.15,0],[0,0,PI/2]);for(const s of [-1,1])part(ball(0.045),m.white,g,[0.34,0.15,s*0.03]);return g;},
  wortel(){const g=grp();for(const z of [-0.09,0.09]){part(new THREE.ConeGeometry(0.075,0.42,16),carrot,g,[0.05,0.08,z],[0,0,-PI/2]);for(const r of [-0.4,0,0.4])part(ell(0.09,0.02,0.025,10,6),m.leaf,g,[-0.22,0.1,z],[0,r,0.3],false);}return g;},
  brokoli(){const g=grp();part(cyl(0.07,0.2,0.09),cab,g,[0,0.1,0]);for(const [x,y,z,r] of [[0,0.32,0,0.13],[-0.13,0.25,0.03,0.1],[0.13,0.25,0.02,0.1],[0,0.24,0.12,0.1],[0,0.25,-0.12,0.1]])part(new THREE.IcosahedronGeometry(r,1),m.leaf,g,[x,y,z]);return g;},
  bayam(){const g=grp();leaves(g,7,0.14,m.leaf,0.1);leaves(g,4,0.06,X.leaf2,0.17,0.8);return g;},
  kubis(){const g=grp();part(ball(0.2),cab,g,[0,0.2,0]);for(let i=0;i<5;i++){const a=i/5*PI*2;part(ell(0.15,0.17,0.05,14,10),X.leaf2,g,[Math.sin(a)*0.17,0.16,Math.cos(a)*0.17],[0.35*Math.cos(a),a,0]);}return g;},
  pisang(){const g=grp();for(const z of [-0.07,0.07])part(new THREE.TorusGeometry(0.24,0.055,10,20,PI*0.8),X.banana,g,[0,0.04,z],[-PI/2+0.3,0,0.3]);return g;},
  jeruk(){const g=grp();for(const x of [-0.14,0.14]){part(ball(0.14),m.orange,g,[x,0.14,0]);part(ell(0.05,0.012,0.03,10,6),m.leaf,g,[x+0.03,0.285,0],null,false);}return g;},
  apel(){const g=grp();part(ell(0.18,0.16,0.18),m.red,g,[0,0.16,0]);part(cyl(0.012,0.1),m.woodD,g,[0,0.35,0]);part(ell(0.06,0.015,0.03,10,6),m.leaf,g,[0.06,0.35,0],[0,0,0.4],false);return g;},
  semangka(){const g=grp();part(cyl(0.3,0.12,0.3,28).rotateX(PI/2),m.leaf,g,[0,0.02,0]);part(cyl(0.26,0.13,0.26,28).rotateX(PI/2),melon,g,[0,0.04,0],null,false);for(const [x,y] of [[-0.12,0.1],[0,0.16],[0.12,0.1]])part(ell(0.018,0.026,0.01,8,6),m.dark,g,[x,y,0.066],null,false);box(0.7,0.4,0.2,ghost,g,[0,-0.5,0],null,false);return g;}
};
// the plate: staple and side dish on the left half, vegetables and fruit on the right half
const plateTex=()=>K.canvasTex(512,512,x=>{x.fillStyle='#fffdf8';x.fillRect(0,0,512,512);x.translate(256,256);const a=PI/180;
  for(const [from,to,c] of [[150,270,'#edb94e'],[90,150,'#ec7f5f'],[-90,30,'#7cc05e'],[30,90,'#ee8fae']]){x.beginPath();x.moveTo(0,0);x.arc(0,0,226,from*a,to*a);x.closePath();x.fillStyle=c;x.fill();x.lineWidth=9;x.strokeStyle='#fffdf8';x.stroke();}});

/* ---------- laundry, lying flat ---------- */
const CLOTH=[M(0x3b78c4),M(0xd5473f),M(0xf0b429)],cream=M(0xfbfaf5),mud=M(0x7a5232),TWO=[M(0x3b78c4),M(0xe0574f)];
const WEAR={
  baju(a,b){const g=grp();box(0.46,0.07,0.56,a,g,[0,0.05,0]);for(const s of [-1,1])box(0.25,0.065,0.2,a,g,[s*0.31,0.05,-0.15],[0,s*-0.5,0]);box(0.16,0.075,0.05,b||m.grey,g,[0,0.052,-0.26],null,false);return g;},
  celana(a){const g=grp();box(0.48,0.07,0.18,a,g,[0,0.05,-0.2]);for(const s of [-1,1])box(0.2,0.068,0.46,a,g,[s*0.14,0.05,0.08],[0,s*0.12,0]);box(0.48,0.075,0.035,m.grey,g,[0,0.052,-0.27],null,false);return g;},
  handuk(a,b){const g=grp();box(0.6,0.06,0.44,a,g,[0,0.04,0]);for(const z of [-0.15,0.15])box(0.605,0.064,0.04,b||m.grey,g,[0,0.04,z],null,false);return g;}
};
function shirt(w,p){const g=WEAR.baju(TWO[w]);if(p)for(const z of [-0.14,-0.02,0.1,0.22])box(0.465,0.074,0.045,m.white,g,[0,0.05,z],null,false);return g;}
function sock(a,b){const g=grp();box(0.17,0.07,0.34,CLOTH[a],g,[0,0.05,-0.08]);part(ell(0.2,0.04,0.095,16,10),CLOTH[a],g,[0.1,0.05,0.12]);part(ell(0.07,0.043,0.07,14,10),CLOTH[b],g,[0.24,0.05,0.12]);
  for(const z of [-0.23,-0.13,-0.03])box(0.175,0.075,0.045,CLOTH[b],g,[0,0.052,z],null,false);touch(g,new THREE.BoxGeometry(0.75,0.2,0.75),[0.08,0.08,0]);return g;}

/* ---------- things that use electricity: {g, off()} ---------- */
const ALAT={
  lampu(){const g=grp();part(cyl(0.2,0.05,0.24),m.dark,g,[0,0.03,0]);part(cyl(0.025,1.3),m.metal,g,[0,0.68,0]);const b=part(cyl(0.2,0.36,0.32),X.lampOn,g,[0,1.42,0]);return {g,h:1.75,off(){b.material=X.lampOff;}};},
  tv(U){const g=grp();box(1.7,0.42,0.45,m.woodD,g,[0,0.21,0]);box(1.4,0.86,0.07,m.dark,g,[0,0.9,0]);const sm=new THREE.MeshBasicMaterial({color:0x7fd0ff}),s=box(1.28,0.74,0.01,sm,g,[0,0.9,0.042],null,false),pic=grp(g,0,0.9,0.055);
    part(ball(0.11),X.lampOn,pic,[-0.35,0.17,0],null,false).scale.z=0.05;box(1.28,0.2,0.005,m.leaf,pic,[0,-0.27,0],null,false);const c=box(0.3,0.14,0.006,m.red,pic,[0,-0.13,0.004],null,false);U.tick((dt,t)=>{c.position.x=Math.sin(t*1.3)*0.42;});
    return {g,h:1.4,off(){pic.visible=false;s.material=m.felt;}};},
  kipas(U){const g=grp();part(cyl(0.22,0.05,0.26),m.white,g,[0,0.03,0]);part(cyl(0.03,0.85),m.white,g,[0,0.45,0]);const h=grp(g,0,1.0,0.05);part(new THREE.TorusGeometry(0.36,0.022,8,32),m.blue,h);part(new THREE.TorusGeometry(0.2,0.01,6,28),m.blue,h,[0,0,0.05],null,false);
    const b=grp(h);for(let i=0;i<3;i++)part(ell(0.14,0.075,0.015,14,8),X.sky,b,[Math.cos(i*PI*2/3)*0.17,Math.sin(i*PI*2/3)*0.17,0],[0,0,i*PI*2/3]);part(ball(0.06),m.blue,h,[0,0,0.02]);let v=14;U.tick(dt=>{b.rotation.z-=dt*v;});return {g,h:1.42,off(){v=0;}};},
  radio(U){const g=grp();T.table(g,0,0,0.9,0.5,0.6);const r=grp(g,0,0.63,0);box(0.62,0.34,0.2,m.red,r,[0,0.17,0]);for(const s of [-1,1])part(cyl(0.1,0.02).rotateX(PI/2),m.dark,r,[s*0.18,0.15,0.105],null,false);box(0.2,0.06,0.01,m.card,r,[0,0.28,0.103],null,false);part(cyl(0.008,0.4),m.metal,r,[0.26,0.5,0],[0,0,-0.4]);
    const n=grp(r,0,0.55,0);for(const x of [-0.16,0.1]){part(ell(0.05,0.04,0.03,12,8),m.purple,n,[x,0,0.05],null,false);box(0.015,0.16,0.015,m.purple,n,[x+0.04,0.08,0.05],null,false);}U.tick((dt,t)=>{n.position.y=0.5+Math.abs(Math.sin(t*4))*0.12;});return {g,h:1.45,off(){n.visible=false;}};},
  setrika(U){const g=grp();box(1.15,0.05,0.4,X.sky,g,[0,0.72,0]);part(cyl(0.2,0.05),X.sky,g,[-0.575,0.72,0]);for(const s of [-1,1])box(0.04,0.92,0.04,m.metal,g,[0,0.36,s*0.1],[0,0,s*0.65]);
    const i=grp(g,0.2,0.75,0);box(0.3,0.07,0.17,X.steel,i,[0,0.04,0]);part(ell(0.17,0.1,0.085,16,10),m.blue,i,[0,0.1,0]);box(0.2,0.03,0.04,m.dark,i,[0.02,0.23,0]);for(const x of [-0.07,0.11])box(0.03,0.08,0.04,m.dark,i,[x,0.19,0]);const led=part(ball(0.025),new THREE.MeshBasicMaterial({color:0xff3b30}),i,[-0.13,0.15,0.05],null,false),s=steam(U,i,-0.2,0.12,0);return {g,h:1.35,off(){led.visible=s.visible=false;}};},
  charger(){const g=grp();T.table(g,0,0,0.9,0.5,0.6);const s=P.strip();s.children.slice(4).forEach(c=>{c.visible=false;});s.position.set(0.12,0.63,0.05);s.scale.setScalar(1.35);g.add(s);box(0.12,0.16,0.12,m.white,g,[0.12,0.76,0.05]);const led=part(ball(0.028),new THREE.MeshBasicMaterial({color:0x35d05a}),g,[0.12,0.78,0.12],null,false);
    part(new THREE.TorusGeometry(0.17,0.014,6,24,PI*1.5),m.cable,g,[-0.18,0.64,0.05],[PI/2,0,0.6],false);return {g,h:1.1,off(){led.visible=false;},use(){box(0.16,0.025,0.3,m.dark,g,[-0.3,0.645,0.08]);box(0.13,0.005,0.25,X.sky,g,[-0.3,0.66,0.08],null,false);}};},
  laptop(){const g=grp();T.table(g,0,0,1.1,0.6,0.6);const l=grp(g,0,0.63,0);box(0.56,0.03,0.36,m.grey,l,[0,0.015,0.04]);box(0.48,0.005,0.2,m.dark,l,[0,0.032,0.02],null,false);const s=grp(l,0,0.03,-0.14);s.rotation.x=-0.3;box(0.56,0.38,0.02,m.grey,s,[0,0.19,0]);const p=box(0.5,0.32,0.005,new THREE.MeshBasicMaterial({color:0x9fe0ff}),s,[0,0.19,0.013],null,false);return {g,h:1.15,off(){p.material=m.felt;}};}
};
const AT={tv:[0,-3.4],radio:[-2.15,-3.25],lampu:[2.1,-3.2],kipas:[3.75,-2.3],charger:[-3.85,-2.1],laptop:[-3.35,0.35],setrika:[3.3,0.25]};

K.addPack({
  units:[{id:'u6',premium:true,title:{id:'Mandiri di Rumah',en:'Helping at Home'},color:CO,shade:SH}],
  episodes:[
  /* ---- 16: kitchen ---- */
  {
    id:'rmh1',unit:'u6',no:16,says:()=>Object.values(fakta()),title:{id:'Dapur Aman dan Sehat',en:'A Safe and Healthy Kitchen'},color:CO,shade:SH,icon:'fire',
    blurb:{id:'Di dapur: temukan bahaya, lalu susun piring bergizi seimbang',en:'In the kitchen: find the dangers, then make a balanced meal'},time:240,max:620,
    goal:{id:'Ayo membantu di dapur! Temukan 4 hal yang berbahaya dan pilih tindakan yang aman, lalu isi piring makan siang dengan gizi seimbang.',
          en:'Let us help in the kitchen! Find 4 dangerous things and choose what is safe to do, then fill a plate for a balanced lunch.'},
    how:{id:'Ketuk benda yang berbahaya · seret makanan ke bagian piring yang tepat · jawaban salah mengurangi 20 poin',en:'Tap the dangerous things · drag each food to the right part of the plate · a wrong answer costs 20 points'},
    build(G,R){
      const U=T.dapur(R);U.view(3.6,0.45,1.9);
      const ibu=kid(U,'guruP',3.3,-1.9,-0.5),me=kid(U,'murL',-3.3,-1.2,0.5),me2=kid(U,'murJ',-3.4,0.1,0.6);
      G.say(L('Ibu: "Sebelum memasak, pastikan dapur kita aman dulu, ya!"','Mum: "Before we cook, let us make sure that the kitchen is safe!"'));
      G.task('bahaya',L('Temukan 4 bahaya','Find 4 dangers'),4,20);
      G.task('aman',L('Pilih tindakan yang aman','Choose the safe thing to do'),4,35);
      G.task('piring',L('Isi piring gizi seimbang','Fill a balanced plate'),8,25);
      const card=U.card('');card.el.classList.add('tall');
      const bad=new Set(mandiri.bahaya()),done=new Set(),spot={},first=[],tags=[];let now=null,z=null;
      const TOP=0.83; // of the worktop
      // every spot: a group and safe(), which shows it in its safe state
      const add=(id,x,y,zz,make)=>{const g=put(U,new THREE.Group(),x,y,zz);spot[id]={g,safe:make(g)};first.push(g);if(!bad.has(id))spot[id].safe();g.userData.tap=()=>tap(id);return g;};
      const stove=put(U,new THREE.Group(),-1.1,TOP,-3.2);box(1.9,0.05,0.66,m.dark,stove,[0,0.02,0]);for(const x of [-0.48,0.48])part(new THREE.TorusGeometry(0.2,0.025,8,24),m.metal,stove,[x,0.06,0.02],[PI/2,0,0]);first.push(stove);
      add('kompor',-1.58,TOP+0.05,-3.18,g=>{const f=flames(U,g,0.2);part(lathe([[0,0],[0.26,0],[0.32,0.1],[0.3,0.1],[0.25,0.02],[0,0.02]],28),m.felt,g,[0,0.14,0]);box(0.4,0.04,0.06,m.woodD,g,[-0.48,0.22,0]);const s=steam(U,g,0,0.28,0);touch(g,new THREE.BoxGeometry(0.85,0.7,0.8),[-0.1,0.2,0]);return ()=>{f.visible=s.visible=false;};});
      add('panci',-0.62,TOP+0.05,-3.18,g=>{const p=grp(g);part(lathe([[0,0],[0.26,0],[0.27,0.28],[0.25,0.28],[0.24,0.02],[0,0.02]],28),m.red,p,[0,0.03,0]);part(cyl(0.245,0.02),m.orange,p,[0,0.25,0],null,false);box(0.07,0.05,0.5,m.dark,p,[0,0.24,0.48]);const s=steam(U,g,0,0.36,0);touch(g,new THREE.BoxGeometry(0.8,0.6,1.1),[0,0.2,0.2]);return ()=>{p.rotation.y=2.3;s.visible=false;};});
      const tb=put(U,T.table(U.W,0,0,3.1,1.15,0.66),0,0,-0.75);first.push(tb);
      const bowl=put(U,new THREE.Group(),0.75,0.69,-0.85);part(lathe([[0,0],[0.18,0],[0.36,0.16],[0.34,0.16],[0.17,0.02],[0,0.02]],28),m.white,bowl);for(const [x,zz,mt] of [[-0.12,0.05,m.red],[0.13,0.06,m.orange],[0,-0.12,m.yellow]])part(ball(0.13),mt,bowl,[x,0.2,zz]);first.push(bowl);
      add('pisau',-0.75,0.69,-0.4,g=>{const k=grp(g);box(0.16,0.03,0.5,X.steel,k,[0,0.03,0.18]);box(0.09,0.06,0.32,m.woodD,k,[0,0.03,-0.22]);touch(g,new THREE.BoxGeometry(0.75,0.4,1.1),[0,0.1,0]);k.scale.setScalar(1.15);const b=grp(g,-0.35,0,-0.5);box(0.28,0.34,0.22,m.wood,b,[0,0.17,0]);for(const x of [-0.07,0.07])box(0.04,0.14,0.05,m.dark,b,[x,0.4,0]);return ()=>{k.position.set(-0.35,0.42,-0.5);k.rotation.x=PI/2;k.scale.setScalar(0.45);};});
      add('sabun',1.28,0.69,-0.75,g=>{const b=grp(g);part(lathe([[0,0],[0.13,0],[0.14,0.3],[0.06,0.42],[0,0.42]],20),m.green,b);part(cyl(0.05,0.1),m.white,b,[0,0.46,0]);box(0.18,0.05,0.07,m.white,b,[0.04,0.52,0]);box(0.2,0.16,0.01,m.yellow,b,[0,0.17,0.138],null,false);part(new THREE.ConeGeometry(0.05,0.09,3),m.dark,b,[0,0.18,0.146],[0,0,0],false);touch(b,new THREE.BoxGeometry(0.5,0.75,0.6),[0,0.3,0]);return ()=>{b.position.set(0.32,0.14,-2.4);};});
      add('lantai',-1.9,0.012,0.75,g=>{for(const [x,zz,a,b] of [[0,0,0.62,0.36],[0.45,0.14,0.36,0.24],[-0.42,0.13,0.3,0.2]])part(cyl(1,0.015,1,32).scale(a,1,b),X.water,g,[x,0,zz],null,false);touch(g,new THREE.BoxGeometry(1.7,0.2,0.9),[0,0.05,0]);return ()=>{g.children.forEach(c=>{if(c.material!==ghost)c.visible=false;});};});
      add('kabel',2.35,TOP,-3.2,g=>{part(lathe([[0,0],[0.2,0],[0.22,0.1],[0.15,0.28],[0,0.31]],24),m.teal,g,[-0.25,0,0]);part(new THREE.TorusGeometry(0.12,0.018,8,16,PI),m.dark,g,[-0.25,0.28,0]);
        box(0.22,0.22,0.04,m.white,g,[0.55,0.42,-0.28]);part(new THREE.TorusGeometry(0.3,0.022,8,26,PI),m.cable,g,[0.22,0.06,0.1],[-PI/2+0.1,0,PI]);const s=grp(g,0.22,0.1,0.4);for(let i=0;i<6;i++)box(0.025,0.2,0.025,i%2?m.orange:X.lampOn,s,[0,0,0],[0.6,0,i*PI/3],false);U.tick((dt,t)=>{s.scale.setScalar(0.8+Math.abs(Math.sin(t*7))*0.5);});touch(g,new THREE.BoxGeometry(1.3,0.7,0.9),[0.15,0.2,0.1]);return ()=>{s.visible=false;};});
      const ASK={kompor:[L('Kompor menyala, tetapi tidak ada yang menjaganya. Apa yang kamu lakukan?','The stove is burning and nobody is watching it. What do you do?'),L('Memanggil orang dewasa untuk mematikannya','Call a grown-up to turn it off'),L('Membiarkannya menyala','Leave it on'),L('Meniup apinya','Blow at the fire')],
        panci:[L('Gagang panci panas menjorok ke luar. Apa yang kamu lakukan?','The handle of a hot pot sticks out. What do you do?'),L('Meminta orang dewasa memutarnya ke dalam','Ask a grown-up to turn it inwards'),L('Menarik gagangnya','Pull the handle'),L('Bermain di dekatnya','Play close to it')],
        pisau:[L('Ada pisau di tepi meja. Apa yang kamu lakukan?','There is a knife at the edge of the table. What do you do?'),L('Meminta orang dewasa menyimpannya','Ask a grown-up to put it away'),L('Memakainya untuk bermain','Play with it'),L('Membiarkannya di sana','Leave it there')],
        sabun:[L('Cairan pembersih ada di sebelah makanan. Apa yang kamu lakukan?','There is cleaning liquid next to the food. What do you do?'),L('Meminta orang dewasa memindahkannya','Ask a grown-up to move it'),L('Mencicipinya','Taste it'),L('Membiarkannya di sana','Leave it there')],
        lantai:[L('Lantai dapur basah dan licin. Apa yang kamu lakukan?','The kitchen floor is wet and slippery. What do you do?'),L('Mengelapnya sampai kering','Wipe it dry'),L('Berlari melewatinya','Run across it'),L('Melompat-lompat di atasnya','Jump up and down on it')],
        kabel:[L('Kabel listrik ini terkelupas. Apa yang kamu lakukan?','This electric cable is broken. What do you do?'),L('Tidak menyentuhnya dan memberi tahu orang dewasa','Not touch it and tell a grown-up'),L('Memegangnya untuk memeriksa','Hold it to check it'),L('Menyiramnya dengan air','Pour water on it')]};
      const look=()=>{card.title(L(`Bahaya di dapur ${done.size} dari 4`,`Kitchen dangers ${done.size} of 4`));card.set(para(L('Apa yang bisa melukai orang di dapur ini? Ketuk bendanya.','What could hurt somebody in this kitchen? Tap it.')));card.fold(false);};
      const ask=()=>{card.set(para(ASK[now][0])+z.html());card.fold(false);};
      function tap(id){if(!G.running||now||done.has(id)||done.size>3)return;const p=spot[id].g.position,v=V(p.x,p.y+0.9,p.z);
        if(!bad.has(id)){U.wrong(G,20,v);G.say(L('Yang ini sudah aman. Cari yang lain.','This one is safe already. Look for another.'));return;}
        now=id;G.done('bahaya',v);z=quiz(ASK[id].slice(1),100);card.title(L('Apa yang harus dilakukan?','What should you do?'));ask();}
      card.on(b=>{if(!G.running||!now||b.dataset.a==null)return;const i=+b.dataset.a,s=spot[now],v=V(s.g.position.x,s.g.position.y+0.9,s.g.position.z);
        if(i){z.out.add(i);U.wrong(G,20,v);G.say(L('Itu berbahaya. Pilih tindakan yang aman.','That is dangerous. Choose the safe thing to do.'));ask();return;}
        done.add(now);now=null;s.safe();tags.push(U.tag(s.g,'✓',{dy:0.75,cls:'q'}));G.done('aman',v);look();if(done.size===4){wave(U,ibu,1500);U.after(1800,plate);}});
      look();
      function plate(){
        first.forEach(o=>{o.visible=false;});
        const pl=put(U,new THREE.Group(),0,0,-0.35);part(cyl(1.95,0.1,1.7,56),m.white,pl,[0,0.05,0]);const top=new THREE.Mesh(new THREE.CircleGeometry(1.86,56),new THREE.MeshStandardMaterial({map:plateTex(),roughness:0.6}));top.rotation.x=-PI/2;top.position.y=0.105;top.receiveShadow=true;pl.add(top);
        const WHERE={pokok:[-0.8,-0.75],lauk:[-0.62,0.75],sayur:[0.8,-0.75],buah:[0.62,0.75]},TAG={pokok:[-1.5,-1.75,false],lauk:[-1.75,0.85,true],sayur:[1.5,-1.75,false],buah:[1.75,0.85,true]};
        const GR={pokok:L('Makanan pokok','Staple food'),lauk:L('Lauk','Side dish'),sayur:L('Sayur','Vegetables'),buah:L('Buah','Fruit')};
        const FACT=fakta();
        const NM={nasi:L('Nasi','Rice'),jagung:L('Jagung','Corn'),kentang:L('Kentang','Potato'),roti:L('Roti','Bread'),ikan:L('Ikan','Fish'),telur:L('Telur','Egg'),tempe:L('Tempe','Tempeh'),ayam:L('Ayam','Chicken'),
          wortel:L('Wortel','Carrot'),brokoli:L('Brokoli','Broccoli'),bayam:L('Bayam','Spinach'),kubis:L('Kubis','Cabbage'),pisang:L('Pisang','Banana'),jeruk:L('Jeruk','Orange'),apel:L('Apel','Apple'),semangka:L('Semangka','Watermelon')};
        card.title(L('Piring gizi seimbang','A balanced plate'));card.set(`<ul>${Object.keys(GR).map(k=>`<li><span><span style="font-weight:900;color:${CO}">${esc(GR[k])}:</span> ${esc(FACT[k])}</span></li>`).join('')}</ul>`);card.fold(false);
        const cnt={pokok:0,lauk:0,sayur:0,buah:0};let left=8;
        for(const k of Object.keys(WHERE)){const [x,zz]=WHERE[k],[a,b,low]=TAG[k];U.tag(anchor(U,a,b),GR[k],{dy:0.15,below:low,color:CO});
          G.zone({kinds:Object.keys(WHERE),pos:V(x,0,zz-0.35),r:0.8,label:'',wrong:FACT,accept(o){if(o.userData.drag.kind!==k){U.wrong(G,20,V(x,1,zz));return false;}
            const n=cnt[k]++;o.userData.tg.remove();G.settle(o,V(x+(n?0.33:-0.33),0.11,zz-0.35+(n?0.12:-0.12)),0,1.15);G.done('piring',V(x,1,zz));if(!--left){wave(U,ibu,3000);wave(U,me,3000);wave(U,me2,3000);}return true;}});}
        mandiri.piring().forEach(([id,k],i)=>{const o=put(U,FOOD[id](),-2.7+(i%4)*1.8,0,i<4?2.2:3.2);o.scale.setScalar(1.3);o.userData.tg=U.tag(o,NM[id],{dy:-0.05,below:true});G.draggable(o,k);});
      }
    }
  },
  /* ---- 17: living room, saving energy ---- */
  {
    id:'rmh2',unit:'u6',no:17,says:petunjuk,title:{id:'Detektif Hemat Energi',en:'Energy Detective'},color:CO,shade:SH,icon:'search',
    blurb:{id:'Di ruang keluarga: matikan alat listrik yang tidak dipakai',en:'In the living room: switch off what nobody is using'},time:210,max:620,
    goal:{id:'Banyak alat listrik menyala di rumah! Matikan yang tidak dipakai, kenali perubahan energinya, lalu pilih kebiasaan hemat energi.',
          en:'So many things are switched on at home! Switch off what nobody is using, learn how energy changes, then choose habits that save energy.'},
    how:{id:'Ketuk alat yang menyala tanpa dipakai · biarkan yang sedang dipakai · jawaban salah mengurangi 20 poin',en:'Tap the things that are on but not in use · leave those in use · a wrong answer costs 20 points'},
    build(G,R){
      const U=T.keluarga(R);U.view(4.3,0.35,2.4);
      const ibu=kid(U,'guruP',-0.75,-0.1,0.3),me=kid(U,'murL',0.15,0.45,-0.3);
      G.say(L('Ibu: "Listrik itu berharga. Ayo kita pakai seperlunya!"','Mum: "Electricity is precious. Let us use only what we need!"'));
      G.task('mati',L('Matikan 5 alat yang tidak dipakai','Switch off 5 things nobody uses'),5,40);
      G.task('energi',L('Kenali perubahan energi','Learn how energy changes'),4,35);
      G.task('biasa',L('Pilih kebiasaan hemat energi','Choose habits that save energy'),2,50);
      const card=U.card('');card.el.classList.add('tall');
      const NM={lampu:L('Lampu','Lamp'),tv:L('Televisi','Television'),kipas:L('Kipas angin','Fan'),radio:L('Radio','Radio'),setrika:L('Setrika','Iron'),charger:L('Pengisi daya','Charger'),laptop:L('Laptop','Laptop')};
      const used=mandiri.dipakai(),off=new Set(),dev={};let phase='mati';
      const WHO=[['guruL',L('Ayah','Dad')],['murJ',L('Kakak','Big sister')]];
      const show=()=>{card.title(L(`Alat dimatikan ${off.size} dari 5`,`Switched off ${off.size} of 5`));card.set(para(L('Semua alat ini menyala. Mana yang tidak dipakai siapa pun? Ketuk untuk mematikannya.','All these things are on. Which ones is nobody using? Tap to switch them off.')));card.fold(false);};
      for(const id of mandiri.ALAT){const [x,zz]=AT[id],d=dev[id]=ALAT[id](U),side=Math.abs(x)>3;put(U,d.g,x,0,zz,side?-Math.sign(x)*0.5:0);const big=new THREE.Box3().setFromObject(d.g).getSize(new THREE.Vector3());
        touch(d.g,new THREE.BoxGeometry(Math.max(0.9,Math.min(1.7,big.x)),d.h,0.7),[0,d.h/2,0]);d.tg=U.tag(d.g,NM[id],{dy:d.h+0.02,color:CO});
        const w=used.indexOf(id);if(w>=0){const px=side?x-Math.sign(x)*0.95:x+(x>0?-0.8:0.8),pz=side?zz+0.15:zz+0.85,c=kid(U,WHO[w][0],px,pz,Math.atan2(x-px,zz-pz));c.userData.nm=WHO[w][1];d.who=WHO[w][1];if(d.use)d.use();}
        d.g.userData.tap=()=>{if(!G.running||phase!=='mati'||off.has(id))return;const v=V(x,d.h+0.2,zz);
          if(d.who){U.wrong(G,20,v);G.say(L(`${NM[id]} sedang dipakai ${d.who}.`,`${d.who} is using this: ${NM[id]}.`));return;}
          off.add(id);d.off();d.tg.el.textContent='✓ '+NM[id];d.tg.w=0;G.done('mati',v);show();if(off.size===5){phase='';wave(U,ibu,1500);U.after(1800,()=>energi(0));}};}
      show();
      let answer=()=>{};const E={cahaya:L('Energi cahaya','Light energy'),gerak:L('Energi gerak','Motion energy'),panas:L('Energi panas','Heat energy'),bunyi:L('Energi bunyi','Sound energy')},qs=mandiri.energi(),two=mandiri.dua(mandiri.BIASA);
      const run=(title,q,opts,basis,task,next,hint)=>{const z=quiz(opts,basis),draw=()=>card.set(para(q)+z.html());let over=false;card.title(title);card.fold(false);draw();
        answer=k=>{if(over)return;if(k){z.out.add(k);U.wrong(G,20,V(0,1.8,0));G.say(hint);draw();return;}over=true;G.done(task,V(0,1.9,0));U.after(1500,next);};};
      function energi(i){if(i>3){biasa(0);return;}const q=qs[i];U.hop(dev[q.id].g,0.18,450);
        run(L(`Perubahan energi ${i+1} dari 4`,`Energy change ${i+1} of 4`),{lampu:L('Lampu mengubah energi listrik terutama menjadi …','A lamp is made to turn electrical energy into …'),kipas:L('Kipas angin mengubah energi listrik menjadi …','A fan turns electrical energy into …'),
          setrika:L('Setrika mengubah energi listrik menjadi …','An iron turns electrical energy into …'),radio:L('Radio mengubah energi listrik menjadi …','A radio turns electrical energy into …')}[q.id],q.opsi.map(e=>E[e]),28,'energi',()=>energi(i+1),petunjuk()[0]);}
      function biasa(i){if(i>1){wave(U,ibu,3000);wave(U,me,3000);return;}
        const Q=[[L('Tidak ada orang di kamar, tetapi lampunya menyala. Apa yang kamu lakukan?','Nobody is in the bedroom, but the light is on. What do you do?'),L('Mematikan lampunya','Switch it off'),L('Membiarkannya menyala','Leave it on'),L('Menyalakan lampu yang lain','Switch on another light')],
          [L('Kamu sudah mengambil minum dari kulkas. Apa yang kamu lakukan?','You have taken your drink out of the fridge. What do you do?'),L('Segera menutup pintunya','Close the door at once'),L('Membiarkan pintunya terbuka','Leave the door open'),L('Berdiri lama di depannya','Stand in front of it for a while')],
          [L('Hari ini cerah dan kamu ingin membaca. Apa yang kamu lakukan?','It is a bright day and you want to read. What do you do?'),L('Membuka tirai dan membaca di dekat jendela','Open the curtains and read by the window'),L('Menutup tirai dan menyalakan semua lampu','Close the curtains and switch on all lights'),L('Menyalakan televisi','Switch on the television')]][two[i]];
        run(L(`Kebiasaan hemat ${i+1} dari 2`,`Saving habits ${i+1} of 2`),Q[0],Q.slice(1),100,'biasa',()=>biasa(i+1),petunjuk()[1]);}
      card.on(b=>{if(G.running&&b.dataset.a!=null)answer(+b.dataset.a);});
    }
  },
  /* ---- 18: back yard, the laundry ---- */
  {
    id:'rmh3',unit:'u6',no:18,title:{id:'Cucian Keluarga',en:'Family Laundry'},color:CO,shade:SH,icon:'people',
    blurb:{id:'Di halaman belakang: pilah cucian, pasangkan kaus kaki, dan cari pemilik baju',en:'In the back yard: sort the laundry, pair the socks and find who owns each shirt'},time:250,max:700,
    goal:{id:'Hari ini hari mencuci! Pilah cuciannya, pasangkan kaus kaki yang sama, lalu baca petunjuk untuk mengembalikan baju kepada pemiliknya.',
          en:'Today is laundry day! Sort the clothes, find the matching socks, then read the clues to give every shirt back to its owner.'},
    how:{id:'Seret cucian ke keranjang · ketuk dua kaus kaki yang sama · seret baju ke pemiliknya · jawaban salah mengurangi 20 poin',en:'Drag clothes to the baskets · tap two socks that match · drag shirts to their owners · a wrong answer costs 20 points'},
    build(G,R){
      const U=T.jemuran(R);U.view(3.9,0.3,2.8);
      const NM={ayah:L('Ayah','Dad'),ibu:L('Ibu','Mum'),kakak:L('Kakak','Big sister'),adik:L('Adik','Little brother')},PX={ayah:-2.7,ibu:-0.9,kakak:0.9,adik:2.7};
      const fam={ayah:kid(U,'guruL',PX.ayah,-2),ibu:kid(U,'guruP',PX.ibu,-2),kakak:kid(U,'murJ',PX.kakak,-1.95),adik:kid(U,'murL',PX.adik,-1.95,0,0.88)};
      G.say(L('Ibu: "Terima kasih sudah membantu. Pekerjaan jadi cepat selesai!"','Mum: "Thank you for helping. Together we finish quickly!"'));
      G.task('pilah',L('Pilah 9 cucian','Sort 9 clothes'),9,20);
      G.task('kaus',L('Pasangkan 5 kaus kaki','Match 5 pairs of socks'),5,25);
      G.task('milik',L('Kembalikan baju ke pemiliknya','Give the shirts to their owners'),4,45);
      const card=U.card('');card.el.classList.add('tall');
      const GR={putih:L('Putih','White'),warna:L('Berwarna','Coloured'),lumpur:L('Kena lumpur','Muddy')},HC={putih:'#6b7a86',warna:'#2f6ea8',lumpur:'#7a5232'};
      const WHY={putih:L('Pakaian putih dicuci terpisah supaya tidak terkena luntur.','Wash white clothes separately, so that no colour gets on them.'),warna:L('Pakaian berwarna bisa luntur, jadi jangan dicampur dengan yang putih.','Coloured clothes can lose colour, so do not mix them with white ones.'),
        lumpur:L('Pakaian yang kena lumpur direndam dan disikat dulu.','Soak and brush muddy clothes first.')};
      card.title(L('Pilah cucian','Sort the laundry'));card.set(`<ul>${mandiri.CUCI.map(k=>`<li><span><span style="font-weight:900;color:${HC[k]}">${esc(GR[k])}:</span> ${esc(WHY[k])}</span></li>`).join('')}</ul>`);
      const first=[],cnt={putih:0,warna:0,lumpur:0};let left=9,c3=0;
      const basket=(x,z,mt)=>{const g=put(U,new THREE.Group(),x,0,z);part(lathe([[0,0.02],[0.5,0.02],[0.66,0.4],[0.7,0.4],[0.7,0.45],[0.62,0.45],[0.48,0.06],[0,0.06]],32),mt,g);return g;};
      mandiri.CUCI.forEach((k,i)=>{const x=-2.75+i*2.75,b=basket(x,-0.45,[X.sky,m.teal,m.card][i]);first.push(b);b.userData.tg=U.tag(b,GR[k],{dy:0.62,color:HC[k]});
        G.zone({kinds:mandiri.CUCI,pos:V(x,0,-0.45),r:0.95,label:'',wrong:WHY,accept(o){if(o.userData.drag.kind!==k){U.wrong(G,20,V(x,1.2,-0.4));return false;}
          const n=cnt[k]++;G.settle(o,V(x,0.14+n*0.12,-0.45),n*0.7,1.2);G.done('pilah',V(x,1.3,-0.4));if(!--left){wave(U,fam.ibu,1400);U.after(1600,socks);}return true;}});});
      mandiri.cucian().forEach(([b,k],i)=>{const row=i<5?0:1,o=put(U,WEAR[b](k==='warna'?CLOTH[c3++]:cream,k==='warna'?m.white:null),row?-2.4+(i-5)*1.6:-3.2+i*1.6,0,row?2.75:1.5);
        if(k==='lumpur')for(const [x,z,r] of [[-0.1,0.02,0.1],[0.12,0.13,0.075],[0.05,-0.13,0.065]])part(cyl(r,0.02),mud,o,[x,0.083,z],null,false);
        o.scale.setScalar(1.45);G.draggable(o,k);first.push(o);});
      // pairs of socks
      function socks(){
        first.forEach(o=>{o.visible=false;});G.drag.length=0;G.zones.length=0;let sel=null,n=0;
        const mat=put(U,new THREE.Group(),0,0,1.3);box(7.4,0.03,3.0,m.card,mat,[0,0.015,0]);box(7.1,0.035,2.7,m.cardD,mat,[0,0.016,0],null,false);const bk=basket(0,-0.95,X.sky);bk.scale.setScalar(0.8);
        card.title(L('Pasangan kaus kaki','Pairs of socks'));card.set(para(L('Ketuk dua kaus kaki yang warna dan garisnya sama persis.','Tap two socks with exactly the same colour and stripes.')));card.fold(false);
        mandiri.kaus().forEach(([a,b],i)=>{const s=put(U,sock(a,b),-2.95+(i%5)*1.42,0.03,i<5?0.6:2.0);s.scale.setScalar(1.65);
          s.userData.tap=()=>{if(!G.running||s.userData.ok)return;if(sel===s){s.position.y=0.03;sel=null;return;}if(!sel){sel=s;s.position.y=0.4;K.sfx('pick');return;}
            const o=sel;sel=null;if(o.userData.ab!==s.userData.ab){o.position.y=0.03;U.wrong(G,20,V(s.position.x,0.9,s.position.z));G.say(L('Belum sama. Lihat warna ujung dan garisnya.','Not the same. Look at the colour of the toe and the stripes.'));return;}
            o.userData.ok=s.userData.ok=true;n++;G.done('kaus',V(s.position.x,0.9,s.position.z));for(const q of [o,s]){const f=q.position.clone(),to=V(q===o?-0.12:0.12,0.35+n*0.06,-0.95);K.tween(600,k=>{q.position.lerpVectors(f,to,k);q.position.y+=Math.sin(k*PI)*0.8;q.scale.setScalar(1.65-0.75*k);});}
            if(n===5){wave(U,fam.adik,1400);U.after(1900,()=>{mat.visible=bk.visible=false;[...U.W.children].forEach(w=>{if(w.userData.ab)w.visible=false;});owners();});}};s.userData.ab=a+''+b;});
      }
      // whose shirt is it?
      function owners(){
        const q=mandiri.pemilik(),ok=new Set(),W=[L('berwarna biru','blue'),L('berwarna merah','red')],C=[L('polos','plain'),L('bergaris','striped')];
        const say=([t,a,b])=>{const s=q.baju[a];return t==='tahu'?L(`Baju ${NM[a]} ${W[s[0]]} dan ${C[s[1]]}.`,`${NM[a]}: the shirt is ${W[s[0]]} and ${C[s[1]]}.`):t==='warna'?L(`Warna baju ${NM[a]} sama dengan baju ${NM[b]}, tetapi coraknya berbeda.`,`${NM[a]}: the same colour as the shirt of ${NM[b]}, but another pattern.`):
          t==='corak'?L(`Corak baju ${NM[a]} sama dengan baju ${NM[b]}, tetapi warnanya berbeda.`,`${NM[a]}: the same pattern as the shirt of ${NM[b]}, but another colour.`):L(`Warna dan corak baju ${NM[a]} berbeda dengan baju ${NM[b]}.`,`${NM[a]}: another colour and another pattern than the shirt of ${NM[b]}.`);};
        const show=()=>card.set(`<ul>${q.petunjuk.map(p=>li(ok.has(p[1])?'✓':'?',esc(say(p)),ok.has(p[1])?'ok':'')).join('')}</ul>`);
        card.title(L('Baju siapa ini?','Whose shirt is this?'));show();card.fold(false);
        for(const id of mandiri.ORANG){const x=PX[id],r=put(U,new THREE.Group(),x,0,-0.75);part(cyl(0.72,0.03,0.72,36),m.card,r,[0,0.015,0]);U.tag(r,NM[id],{dy:0.02,below:true,color:CO});U.after(60,()=>{});
          G.zone({kinds:['baju'],pos:V(x,0,-0.75),r:0.8,label:'',wrong:{baju:L('Belum tepat. Mulai dari petunjuk yang paling jelas.','Not quite. Start with the clearest clue.')},accept(o){if(o.userData.milik!==id){U.wrong(G,20,V(x,1.2,-0.7));return false;}
            ok.add(id);G.settle(o,V(x,0.04,-0.85),0,1.45);G.done('milik',V(x,1.4,-0.7));show();wave(U,fam[id],1600);return true;}});}
        shuffle(mandiri.ORANG).forEach((id,i)=>{const o=put(U,shirt(...q.baju[id]),-2.7+i*1.8,0,1.6);o.scale.setScalar(1.75);o.userData.milik=id;G.draggable(o,'baju');});
      }
    }
  }]
});
})();
