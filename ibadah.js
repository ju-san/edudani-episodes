/* Episode pack: Unit "Ibadah Harian" (ibd1-ibd3): wudu, the five prayers, fasting and charity.
   Needs tempat.js listed before it in index.json. Only what every school teaches the same way; details that differ between
   schools of law are left out. Have a teacher of religion check the texts after changing them.
   Everything is picked at random by K.ibadah, plain data without 3D, checked by test/ibadah.mjs. */
(function(){
const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};
const lain=(b,a,n=2)=>[b,...shuffle([...new Set(a)].filter(x=>x>0&&x!==b)).slice(0,n)];

const ibadah={
  // --- wudu, in order ---
  WUDU:['telapak','kumur','hidung','wajah','lengan','kepala','kaki'],
  BATAL:['toilet','kentut','tidur'],TIDAK:['minum','baca','jalan','bicara'],
  batal:()=>shuffle([...ibadah.BATAL,...ibadah.TIDAK]),
  SIAP:['air','baju','tempat','tayamum'],
  siap:()=>shuffle(ibadah.SIAP),
  // --- the five prayers: rakaat, and where the sun is (degrees: 0 rises, 90 highest, 180 sets) ---
  SALAT:{subuh:2,zuhur:4,asar:4,magrib:3,isya:4},MATAHARI:{subuh:-14,zuhur:98,asar:142,magrib:189,isya:230},
  waktu:()=>shuffle(Object.keys(ibadah.SALAT)).map(id=>({id,opsi:[id,...shuffle(Object.keys(ibadah.SALAT).filter(x=>x!==id)).slice(0,2)]})),
  // --- rakaat: one prayer, two together, three together, the whole day ---
  rakaat(){const s=Object.keys(ibadah.SALAT),u=shuffle(s);return [[u[0]],[u[1],u[2]],shuffle(s).slice(0,3),s].map(a=>{const p=a.slice().sort((x,y)=>s.indexOf(x)-s.indexOf(y)),n=p.reduce((t,x)=>t+ibadah.SALAT[x],0);return {p,n,opsi:lain(n,[n+1,n-1,n+2,n+3])};});},
  GERAK:['takbir','berdiri','rukuk','iktidal','sujud','duduk','salam'],
  // --- a day of fasting ---
  HARI:['sahur','subuh','siang','buka','tarawih'],
  // --- how long is the fast: from Subuh to Magrib, in minutes since midnight ---
  puasa:()=>[60,30,5].map(l=>{for(;;){const a=240+l*rnd(Math.floor(90/l)+1),b=l===60?1080+60*rnd(2):1050+l*rnd(Math.floor(90/l)+1),n=b-a;if(l<60&&(b%60)===(a%60))continue;if(l===5&&n%60===30)continue;return {a,b,n,opsi:lain(n,l===60?[n+60,n-60,n+120]:[n+60,n-60,n+30,n-30])};}}),
  // --- what counts as charity ---
  SEDEKAH:['senyum','makanan','duri','tolong','kata'],BUKAN:['ejek','coret','pamer','rebut'],
  sedekah:()=>shuffle([...ibadah.SEDEKAH,...shuffle(ibadah.BUKAN).slice(0,3)])
};
K.ibadah=ibadah;
if(!K.kit||!K.tempat)return; // plain data only (tests)

const {P,m,PI,V}=K.kit,L=K.kit.L||((id)=>id),T=K.tempat,{box,part,ell,lathe,M}=K,esc=T.esc,X=T.mat;
const {put,grp,kid,me:player,wave,para,big,touch,cyl,ball,cone,quiz,gone,panggung,simpan,urut,cari}=T.alat;
const CO='#1f8f7a',SH='#0f5f50',v3=(x,y,z)=>new THREE.Vector3(x,y,z),tall=()=>K.camera.aspect<0.9;
const glow=(c,o=1)=>new THREE.MeshBasicMaterial({color:c,toneMapped:false,transparent:o<1,opacity:o,depthWrite:o===1});
const steel=M(0xaab3bc,{rough:0.35}),krem=M(0xf1dfbd),kulit=M(0xe0b088),air=M(0x4fb4ea,{opacity:0.9}),putih=M(0xfaf8f2),kurma=M(0x6b3a1e),nyala=glow(0xffe28a),hijau=M(0x2c8f68);
const ring=(g,r,t,mt,p,rot,arc=PI*2)=>part(new THREE.TorusGeometry(r,t,10,36,arc),mt,g,p,rot);
const tetes=(g,x,y,z,s=1)=>{const o=grp(g,x,y,z);o.scale.setScalar(s);part(ball(0.08,16,12),air,o,null,null,false);part(cone(0.071,0.15,16),air,o,[0,0.1,0],null,false);return o;};
const sabit=(g,x,y,z,r,mt=m.gold)=>{const s=new THREE.Shape();s.absarc(0,0,r,0.896,PI*2-0.896,false);s.absarc(r*0.45,0,r*0.8,-1.35,1.35,true);return part(new THREE.ExtrudeGeometry(s,{depth:r*0.2,bevelEnabled:false,curveSegments:28}),mt,g,[x,y,z],[0,0,0.5]);};

/* ---------- the yard of a mosque: the building at the back, taps for wudu on the left ---------- */
function masjid(R){
  const U=T.begin(R,0xbfe6f7),W=U.W;T.ground(W,40,14,x=>{x.fillStyle='#8fc06a';x.fillRect(0,0,256,256);for(let i=0;i<60;i++){x.fillStyle=i%2?'#86b762':'#98c874';x.fillRect((i*61)%256,(i*83)%256,12,5);}});
  const pv=T.ground(W,10,5,x=>{x.fillStyle='#e9e4d8';x.fillRect(0,0,256,256);x.strokeStyle='#cfc8b8';x.lineWidth=5;for(let i=0;i<=2;i++){x.beginPath();x.moveTo(i*128,0);x.lineTo(i*128,256);x.moveTo(0,i*128);x.lineTo(256,i*128);x.stroke();}});pv.position.set(0,0.006,0.4);pv.scale.y=0.78;
  const g=grp(W,0,0,-4.6);box(6.2,1.9,2.0,putih,g,[0,0.95,0]);box(6.5,0.14,2.3,hijau,g,[0,1.95,0]);box(2.6,0.3,1.6,putih,g,[0,2.15,0]);part(new THREE.SphereGeometry(0.95,36,20,0,PI*2,0,PI*0.55),hijau,g,[0,2.3,0]);part(cyl(0.025,0.4),m.gold,g,[0,3.4,0]);sabit(g,0,3.68,0,0.14);
  for(const x of [-2.2,-1.1,0,1.1,2.2]){box(0.62,0.95,0.03,m.dark,g,[x,0.55,1.01],null,false);part(cyl(0.31,0.03),m.dark,g,[x,1.02,1.01],[PI/2,0,0],false);ring(g,0.33,0.03,m.gold,[x,1.02,1.03],null,PI);}
  for(const x of [-3.9,3.9]){const t=grp(g,x,0,0.2);part(cyl(0.26,2.9,0.32),putih,t,[0,1.45,0]);part(cyl(0.42,0.1),hijau,t,[0,2.45,0]);part(cone(0.32,0.6,24),hijau,t,[0,3.2,0]);part(ball(0.06),m.gold,t,[0,3.54,0]);}
  for(const [x,z,s] of [[-6.6,-3.6,1.2],[6.6,-3.8,1.25],[-7.4,0.4,1.0],[7.4,0.2,1.0]])T.tree(W,x,z,s);
  const k=grp(W,-4.5,0,-1.2,0.5);box(1.6,0.85,0.2,X.stone,k,[0,0.42,-0.15]);box(1.6,0.08,0.5,X.stone,k,[0,0.04,0.15]);for(const x of [-0.5,0,0.5]){box(0.05,0.05,0.18,steel,k,[x,0.66,0]);part(cyl(0.02,0.45),air,k,[x,0.42,0.08],null,false);}
  return U;
}
/* ---------- a plain wooden figure without a face, built from joints seen from the side (x forward, y up) ---------- */
const ruas=(g,a,b,r,mt)=>{const p=v3(...a),q=v3(...b),d=q.clone().sub(p),o=part(cyl(r,d.length(),r,14),mt,g);o.position.copy(p).add(q).multiplyScalar(0.5);o.quaternion.setFromUnitVectors(v3(0,1,0),d.normalize());for(const s of [p,q])part(ball(r,14,10),mt,g,[s.x,s.y,s.z]);return o;};
const SIKAP={ // hip, shoulder, head, knee, foot, elbow, hand (z: half the distance between left and right for the arms)
  berdiri:{h:[0,0.5],s:[0,0.88],k:[0,1.1],l:[0.01,0.27],f:[0,0.05],e:[0.03,0.68,0.2],t:[0.17,0.7,0.03]},
  takbir:{h:[0,0.5],s:[0,0.88],k:[0,1.1],l:[0.01,0.27],f:[0,0.05],e:[0.07,0.82,0.27],t:[0.06,1.08,0.2]},
  iktidal:{h:[0,0.5],s:[0,0.88],k:[0,1.1],l:[0.01,0.27],f:[0,0.05],e:[0,0.68,0.18],t:[0.02,0.47,0.18]},
  rukuk:{h:[-0.08,0.53],s:[0.32,0.55],k:[0.54,0.56],l:[0,0.28],f:[0,0.05],e:[0.22,0.41,0.16],t:[0.05,0.29,0.1]},
  sujud:{h:[-0.2,0.4],s:[0.17,0.24],k:[0.38,0.13],l:[-0.08,0.07],f:[-0.44,0.06],e:[0.22,0.12,0.24],t:[0.4,0.05,0.2]},
  duduk:{h:[-0.12,0.19],s:[-0.1,0.57],k:[-0.09,0.79],l:[0.24,0.09],f:[-0.2,0.05],e:[0.02,0.37,0.19],t:[0.17,0.19,0.1]}
};
const figur=(g,p,salam)=>{box(1.35,0.03,0.72,hijau,g,[0.05,0.015,0]);box(1.2,0.032,0.57,m.gold,g,[0.05,0.016,0],null,false);box(1.14,0.034,0.51,hijau,g,[0.05,0.017,0],null,false);
  const o=grp(g,0,0.03,0),q=SIKAP[p],d=(a,z)=>[a[0],a[1],z];ruas(o,d(q.h,0),d(q.s,0),0.135,putih);for(const z of [-1,1]){ruas(o,d(q.h,z*0.075),d(q.l,z*0.09),0.085,putih);ruas(o,d(q.l,z*0.09),d(q.f,z*0.09),0.062,putih);ruas(o,d(q.s,z*0.13),d(q.e,z*q.e[2]),0.052,putih);ruas(o,d(q.e,z*q.e[2]),d(q.t,z*q.t[2]),0.044,putih);part(ball(0.05,12,10),kulit,o,[q.t[0],q.t[1],z*q.t[2]]);part(ell(0.085,0.04,0.045),kulit,o,[q.f[0]+0.04,Math.max(0.04,q.f[1]-0.02),z*0.09]);}
  const k=grp(o,...d(q.k,0));part(ball(0.13,22,16),kulit,k);k.rotation.z=p==='rukuk'?-1.35:p==='sujud'?-2.1:0;part(cyl(0.128,0.11),m.dark,k,[0,0.09,0]);
  if(salam)for(const z of [-1,1]){const a=grp(o,0.02,0.86,z*0.33);part(cone(0.075,0.16,14),m.orange,a,[0,0,z*0.13],[z*PI/2,0,0]);box(0.06,0.06,0.18,m.orange,a);}return o;};
const GS={takbir(g){figur(g,'takbir');},berdiri(g){figur(g,'berdiri');},rukuk(g){figur(g,'rukuk');},iktidal(g){figur(g,'iktidal');},sujud(g){figur(g,'sujud');},duduk(g){figur(g,'duduk');},salam(g){figur(g,'duduk',true);}};

/* ---------- things ---------- */
const tangan=(g,x,y,z,s=1)=>{const o=grp(g,x,y,z);o.scale.setScalar(s);box(0.24,0.26,0.08,kulit,o);for(let i=0;i<4;i++){const h=[0.2,0.24,0.22,0.17][i];box(0.05,h,0.06,kulit,o,[-0.09+i*0.06,0.12+h/2,0]);part(ball(0.028,10,8),kulit,o,[-0.09+i*0.06,0.12+h,0]);}box(0.055,0.17,0.06,kulit,o,[0.16,0.03,0],[0,0,-0.6]);box(0.2,0.14,0.1,putih,o,[0,-0.19,0]);return o;};
const kepala=(g,y=0.55)=>{const o=grp(g,0,y,0);part(ell(0.3,0.35,0.3,28,20),kulit,o);part(new THREE.SphereGeometry(0.33,28,14,0,PI*2,0,PI*0.42),m.dark,o,[0,0.05,-0.03]);part(cyl(0.11,0.2),kulit,o,[0,-0.38,0]);part(cyl(0.2,0.1,0.32),putih,o,[0,-0.48,0]);return o;};
const WD={
  telapak(g){tangan(g,-0.2,0.45,0).rotation.z=-0.25;const b=tangan(g,0.2,0.45,0.05);b.scale.x=-1;b.rotation.z=0.25;for(const [x,y] of [[-0.4,0.95],[0,1.05],[0.4,0.95]])tetes(g,x,y,0.1);},
  kumur(g){part(lathe([[0,0],[0.2,0],[0.26,0.55],[0.23,0.55],[0.18,0.04],[0,0.04]],30),M(0xcfeaf7,{opacity:0.5}),g,[-0.15,0.03,0]);part(cyl(0.21,0.33,0.18),air,g,[-0.15,0.22,0],null,false);for(const [x,y,s] of [[0.3,0.75,1.3],[0.48,0.48,1],[0.15,0.92,0.9]])tetes(g,x,y,0.1,s);},
  hidung(g){g=grp(g);g.scale.setScalar(0.8);kepala(g);tetes(g,0,0.5,0.36,1.35);for(const s of [-1,1]){const a=grp(g,s*0.42,0.52,0.25);box(0.16,0.05,0.04,m.blue,a);part(cone(0.06,0.11,12),m.blue,a,[-s*0.12,0,0],[0,0,s*PI/2]);}},
  wajah(g){g=grp(g);g.scale.setScalar(0.8);kepala(g);for(const [x,y] of [[-0.17,0.6],[0.17,0.6],[0,0.42],[-0.1,0.76],[0.12,0.26]])tetes(g,x,y,0.33,0.9);},
  lengan(g){const o=grp(g,0,0.12,0);o.rotation.z=-0.2;part(cyl(0.09,0.55,0.11),kulit,o,[0,0.38,0]);box(0.26,0.16,0.26,putih,o,[0,0.08,0]);tangan(o,0,0.78,0,0.75).children.slice(-1)[0].visible=false;for(const [x,y] of [[-0.24,0.28],[0.24,0.45],[-0.24,0.62],[0.27,0.8]])tetes(o,x,y,0.1,0.95);},
  kepala(g){g=grp(g);g.scale.setScalar(0.8);kepala(g,0.48);tangan(g,0.36,0.98,0.05,0.62).rotation.z=1.25;for(const [x,y] of [[-0.2,1.0],[-0.36,0.75],[-0.02,1.12]])tetes(g,x,y,0.1,0.95);},
  kaki(g){for(const s of [-1,1]){const o=grp(g,s*0.2,0,0,s*0.1);part(ell(0.13,0.09,0.3),kulit,o,[0,0.09,0.1]);part(cyl(0.08,0.4),kulit,o,[0,0.3,-0.1]);box(0.22,0.18,0.22,putih,o,[0,0.55,-0.1]);for(let i=0;i<5;i++)part(ball(0.035,10,8),kulit,o,[-0.09+i*0.045,0.06,0.39-Math.abs(i-(s>0?1:3))*0.015]);}for(const [x,y] of [[-0.45,0.35],[0,0.5],[0.45,0.35]])tetes(g,x,y,0.25);}
};
const kata=(g,x,y,z,mt=m.white,s=1)=>{const o=grp(g,x,y,z);o.scale.setScalar(s);part(ell(0.34,0.23,0.07),mt,o);part(cone(0.08,0.2,14),mt,o,[-0.17,-0.24,0],[0,0,2.7]);for(let i=0;i<3;i++)part(ball(0.035,12,8),m.dark,o,[-0.13+i*0.13,0,0.07],null,false);return o;};
const BT={
  toilet(g){box(0.5,0.62,0.22,m.white,g,[0,0.68,-0.28]);part(ell(0.28,0.07,0.34),m.white,g,[0,0.44,0.05]);part(ell(0.18,0.03,0.23),air,g,[0,0.5,0.06],null,false);part(cyl(0.2,0.42,0.15),m.white,g,[0,0.21,0]);box(0.12,0.05,0.05,steel,g,[0,1.01,-0.28]);},
  kentut(g){for(const [x,y,r] of [[-0.25,0.42,0.24],[0.1,0.55,0.31],[0.4,0.4,0.21],[0.05,0.3,0.25]])part(ell(r*1.1,r*0.85,r*0.7),M(0xbfd8a0),g,[x,y,0]);for(let i=0;i<3;i++)box(0.24-i*0.04,0.04,0.04,m.leaf,g,[-0.62,0.3+i*0.13,0.1],[0,0,0.15],false);},
  tidur(g){box(1.2,0.22,0.75,m.wood,g,[0,0.16,0]);box(1.15,0.12,0.7,X.sheet,g,[0,0.31,0]);part(ell(0.16,0.07,0.25),m.white,g,[-0.42,0.41,0]);box(0.72,0.09,0.72,X.quilt,g,[0.2,0.38,0]);sabit(g,0.2,0.95,0,0.22,m.yellow);},
  minum(g){part(lathe([[0,0],[0.2,0],[0.26,0.62],[0.23,0.62],[0.18,0.04],[0,0.04]],30),M(0xcfeaf7,{opacity:0.5}),g,[0,0.03,0]);part(cyl(0.225,0.42,0.18),air,g,[0,0.27,0],null,false);},
  baca(g){for(const s of [-1,1])box(0.48,0.05,0.66,m.white,g,[s*0.24,0.32,0.05],[0.35,0,s*0.16]);box(1.0,0.04,0.7,m.red,g,[0,0.25,0.05],[0.35,0,0]);for(const s of [-1,1])for(let i=0;i<4;i++)box(0.32,0.01,0.025,m.grey,g,[s*0.24,0.42-i*0.045,-0.1+i*0.13],[0.35,0,s*0.16],false);box(0.6,0.16,0.35,m.woodD,g,[0,0.08,0]);},
  jalan(g){for(const [x,z,r] of [[-0.3,0.25,0.1],[0.05,-0.1,-0.1],[0.4,0.25,0.1]]){const o=grp(g,x,0,z,PI/2+r);box(0.24,0.06,0.6,m.white,o,[0,0.04,0]);part(ell(0.12,0.11,0.2),m.blue,o,[0,0.12,0.12]);box(0.22,0.2,0.25,m.blue,o,[0,0.17,-0.15]);}},
  bicara(g){kata(g,-0.22,0.5,0,m.aqua,0.95);kata(g,0.3,0.95,-0.05,m.yellow,0.95);}
};
const SW={
  air(g){box(0.3,1.0,0.24,X.stone,g,[0,0.5,-0.25]);box(0.09,0.09,0.4,steel,g,[0,0.8,0]);box(0.2,0.05,0.05,m.red,g,[0,0.9,0.02]);part(cyl(0.035,0.62),air,g,[0,0.45,0.17],null,false);part(ell(0.42,0.03,0.28),air,g,[0,0.05,0.2],null,false);for(const [x,y] of [[-0.25,0.25],[0.27,0.32]])tetes(g,x,y,0.25,0.8);},
  baju(g){box(0.72,0.8,0.16,putih,g,[0,0.55,0]);for(const s of [-1,1])box(0.34,0.28,0.16,putih,g,[s*0.45,0.8,0],[0,0,s*-0.5]);for(const [x,y,r] of [[-0.14,0.4,0.13],[0.18,0.62,0.1],[0.1,0.28,0.08]])part(ell(r*1.2,r,0.02),m.soil,g,[x,y,0.085],null,false);},
  tempat(g){box(1.2,0.04,0.75,m.red,g,[0,0.05,0]);box(1.05,0.045,0.6,m.gold,g,[0,0.051,0],null,false);box(0.98,0.05,0.53,m.red,g,[0,0.052,0],null,false);for(const [x,z,r] of [[0.25,0.1,0.2],[-0.2,-0.05,0.14]])part(ell(r*1.3,0.02,r),m.soil,g,[x,0.08,z],null,false);const s=grp(g,-0.5,0.4,-0.3);s.rotation.z=0.25;part(cyl(0.02,0.8),m.woodD,s,[0,0.2,0]);part(cone(0.15,0.3,14),m.yellow,s,[0,-0.25,0]);},
  tayamum(g){part(ell(0.55,0.16,0.4),M(0xd9b98a),g,[0,0.06,0]);tangan(g,-0.2,0.52,0.05,0.75).rotation.z=PI-0.2;const b=tangan(g,0.22,0.52,0.05,0.75);b.rotation.z=PI+0.2;const t=grp(g,0.6,0.95,0);tetes(t,0,0,0,1.5);box(0.42,0.055,0.04,m.red,t,[0,0.06,0.14],[0,0,PI/4],false);}
};
const HR={
  sahur(g){part(lathe([[0,0],[0.25,0],[0.45,0.08],[0.43,0.09],[0.24,0.03],[0,0.03]],36),m.white,g,[-0.1,0.02,0.1]);part(new THREE.SphereGeometry(0.21,24,12,0,PI*2,0,PI/2),krem,g,[-0.16,0.05,0.05]);part(ell(0.12,0.05,0.09),m.orange,g,[0.08,0.1,0.18]);for(let i=0;i<3;i++)part(ell(0.06,0.03,0.05),m.leaf,g,[-0.2+i*0.09,0.09,0.31]);sabit(g,0.35,0.95,-0.2,0.2,m.yellow);for(const [x,y] of [[-0.3,1.0],[-0.02,1.18]])part(new THREE.OctahedronGeometry(0.06),m.yellow,g,[x,y,-0.2]);},
  subuh(g){box(0.6,0.5,0.45,putih,g,[-0.1,0.25,0]);part(new THREE.SphereGeometry(0.24,26,14,0,PI*2,0,PI/2),hijau,g,[-0.1,0.5,0]);sabit(g,-0.1,0.83,0,0.07);part(cyl(0.08,1.05),putih,g,[0.42,0.52,0]);part(cone(0.11,0.22,18),hijau,g,[0.42,1.15,0]);box(0.17,0.3,0.02,m.dark,g,[-0.1,0.16,0.23],null,false);},
  siang(g){part(ball(0.28,26,18),m.yellow,g,[-0.15,0.95,-0.15]);for(let i=0;i<8;i++)box(0.05,0.14,0.05,m.orange,g,[-0.15+Math.sin(i*PI/4)*0.43,0.95+Math.cos(i*PI/4)*0.43,-0.15],[0,0,-i*PI/4]);const p=grp(g,0.2,0.02,0.25);part(lathe([[0,0],[0.25,0],[0.42,0.07],[0.4,0.08],[0.24,0.03],[0,0.03]],36),m.white,p);},
  buka(g){part(lathe([[0,0],[0.25,0],[0.42,0.08],[0.4,0.09],[0.24,0.03],[0,0.03]],36),m.gold,g,[-0.25,0.02,0.15]);for(let i=0;i<6;i++)part(ell(0.1,0.055,0.055),kurma,g,[-0.25+Math.cos(i*1.05)*0.15,0.1+(i%2)*0.05,0.15+Math.sin(i*1.05)*0.13],[0,i,0]);BT.minum(grp(g,0.4,0,0.05));part(ball(0.2,24,16),m.orange,g,[0.0,0.85,-0.3]);box(0.8,0.05,0.05,m.woodD,g,[0,0.74,-0.2]);},
  tarawih(g){figur(grp(g,-0.05,0,0.1),'berdiri');sabit(g,-0.45,0.95,-0.1,0.18,m.yellow);for(const [x,y] of [[0.4,1.1],[0.55,0.8]])part(new THREE.OctahedronGeometry(0.06),m.yellow,g,[x,y,-0.1]);}
};
const hati=(g,x,y,z,s,mt=m.red)=>{const o=grp(g,x,y,z);o.scale.setScalar(s);for(const k of [-1,1])part(ball(0.2,20,14),mt,o,[k*0.14,0.1,0]).scale.z=0.6;part(cone(0.31,0.42,28),mt,o,[0,-0.17,0],[PI,0,0]).scale.z=0.42;return o;};
const SD={
  senyum(g){part(cyl(0.46,0.1),m.yellow,g,[0,0.65,0],[PI/2,0,0]);ring(g,0.26,0.035,m.dark,[0,0.68,0.06],[0,0,PI],PI);part(cyl(0.2,0.08),m.white,g,[0,0.04,0]);part(cyl(0.03,0.25),m.grey,g,[0,0.15,0]);},
  makanan(g){box(0.8,0.4,0.55,m.card,g,[0,0.21,0]);for(const [x,c] of [[-0.24,m.red],[0,m.orange],[0.24,m.green]])part(ball(0.14),c,g,[x,0.48,0]);hati(g,0,0.2,0.29,0.4);},
  duri(g){box(1.2,0.02,0.6,X.stone,g,[0,0.02,0.2]);const o=grp(g,-0.05,0.3,0.15);o.rotation.z=0.35;part(cyl(0.035,1.0),X.trunk,o,null,[0,0,PI/2]);for(let i=0;i<6;i++)part(cone(0.035,0.17,8),m.leaf,o,[-0.4+i*0.16,(i%2?-1:1)*0.1,0],[i%2?PI:0,0,0]);box(0.3,0.07,0.06,m.green,g,[0.3,0.85,0]);part(cone(0.11,0.18,14),m.green,g,[0.53,0.85,0],[0,0,-PI/2]);},
  tolong(g){for(const [x,s] of [[-0.55,1],[-0.12,-1]])box(0.38,0.13,0.15,x<-0.3?m.blue:m.orange,g,[x+0.33,0.5,0.1],[0,0,s*0.12]);part(ell(0.13,0.12,0.11),kulit,g,[0,0.51,0.1]);hati(g,0,0.95,0,0.75);},
  kata(g){kata(g,0,0.6,0,m.green,1.4).children.slice(2).forEach(o=>{o.visible=false;});hati(g,0,0.62,0.1,0.5,m.pink);},
  ejek(g){kata(g,-0.3,0.9,0,m.red,1.1);const k=kata(g,0.4,0.5,0.1,m.red,0.8);k.scale.x*=-1;},
  coret(g){box(1.2,0.85,0.14,X.cream,g,[0,0.45,-0.1]);for(const [x,y,r,c] of [[-0.25,0.5,0.6,m.red],[-0.1,0.4,-0.7,m.red],[0.2,0.55,0.3,m.blue],[0.3,0.38,-0.4,m.purple]])box(0.5,0.05,0.02,c,g,[x,y,-0.02],[0,0,r],false);part(cyl(0.11,0.35),m.blue,g,[0.5,0.19,0.3]);part(cyl(0.05,0.08),m.white,g,[0.5,0.4,0.3]);},
  pamer(g){for(const [x,c] of [[-0.3,m.gold],[0.3,m.gold]])for(let i=0;i<4;i++)part(cyl(0.2,0.07),c,g,[x,0.06+i*0.075,0]);part(new THREE.OctahedronGeometry(0.24),M(0x7fd8ee,{rough:0.15}),g,[0,0.75,0]);kata(g,0.5,1.05,-0.1,m.orange,0.7);},
  rebut(g){part(ball(0.24),m.orange,g,[0,0.5,0]);for(const s of [-1,1]){const h=tangan(g,s*0.42,0.5,0.05,0.7);h.rotation.z=s*PI/2;}for(const s of [-1,1])box(0.17,0.04,0.04,m.red,g,[s*0.18,0.95,0],[0,0,s*0.8]);}
};

const suci=()=>[L('Belum tepat. Ingat urutannya: dari tangan sampai kaki.','Not quite. Remember the order: from the hands to the feet.'),L('Itu tidak membatalkan wudu. Coba cari yang lain.','That does not break your wudu. Look for another one.'),L('Belum tepat. Pilih yang bersih dan tidak boros.','Not quite. Choose what is clean and does not waste anything.')];
const salat=()=>[L('Belum tepat. Perhatikan letak Matahari dan warna langitnya.','Not quite. Look at where the sun is and at the colour of the sky.'),L('Belum tepat. Hitung lagi rakaatnya satu per satu.','Not quite. Count the rakaat again, one by one.'),L('Belum tepat. Bayangkan kamu sedang salat. Setelah itu gerakan apa?','Not quite. Imagine that you are praying. What comes next?')];
const puasa=()=>[L('Belum tepat. Pikirkan dari sebelum Subuh sampai malam.','Not quite. Think from before dawn until night.'),L('Belum tepat. Hitung dulu jamnya, lalu tambahkan menitnya.','Not quite. Count the hours first, then add the minutes.'),L('Itu bukan sedekah, malah membuat orang lain sedih.','That is not charity. It makes other people sad.')];

K.addPack({
  units:[{id:'u27',premium:true,title:{id:'Ibadah Harian',en:'Daily Worship'},color:CO,shade:SH}],
  episodes:[
  /* ---- wudu ---- */
  {
    id:'ibd1',unit:'u27',no:70,says:suci,
    title:{id:'Wudu yang Benar',en:'How to Do Wudu'},color:CO,shade:SH,icon:'gem',
    blurb:{id:'Di halaman masjid: urutkan wudu, cari yang membatalkannya, dan bersiap untuk salat',en:'In the mosque yard: put the steps of wudu in order, find what breaks it and get ready to pray'},time:210,max:345,
    goal:{id:'Sebelum salat, kita berwudu. Urutkan gerakannya, cari tahu apa yang membatalkannya, lalu siapkan diri untuk salat.',
          en:'Before we pray, we do wudu. Put the steps in order, find out what breaks it, then get ready to pray.'},
    how:{id:'Ketuk gerakan wudu sesuai urutannya · ketuk yang membatalkan wudu · pilih cara yang tepat · salah mengurangi 15 poin',en:'Tap the steps of wudu in order · tap what breaks wudu · choose the right way · a mistake costs 15 points'},
    build(G,R){
      const U=masjid(R),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Bu Guru: "Mulailah dengan niat dan Bismillah. Pakai air secukupnya, ya!"','Teacher: "Begin with your intention and Bismillah. Use only as much water as you need!"'));
      G.task('wudu',L('Urutkan 7 gerakan wudu','Put 7 steps of wudu in order'),7,10);
      G.task('batal',L('Cari 3 yang membatalkan wudu','Find 3 things that break wudu'),3,20);
      G.task('siap',L('Bersiap salat 4 kali','Get ready to pray 4 times'),4,20);
      const card=U.card('');let now=null;const me=player(U,tl?-1.8:-2.9,-1.9,0.5);kid(U,'guruP',tl?1.8:2.9,-2.0,-0.5);
      const NW={telapak:L('Telapak tangan','Hands'),kumur:L('Berkumur','Rinse your mouth'),hidung:L('Hidung','Nose'),wajah:L('Wajah','Face'),lengan:L('Tangan sampai siku','Arms to the elbows'),kepala:L('Kepala dan telinga','Head and ears'),kaki:L('Kaki sampai mata kaki','Feet to the ankles')};
      card.title(L('Urutan wudu','The steps of wudu'));card.set(para(L('Kamu sudah berniat dan membaca Bismillah. Apa yang dibasuh lebih dulu? Ketuk sesuai urutannya.','You have made your intention and said Bismillah. What do you wash first? Tap them in order.'),'margin:0'));
      urut(U,G,{ids:ibadah.WUDU,nama:NW,model:WD,task:'wudu',hint:()=>suci()[0],color:CO,next:p2});
      const NB={toilet:L('Buang air','Going to the toilet'),kentut:L('Kentut','Passing wind'),tidur:L('Tidur pulas','Deep sleep'),minum:L('Minum','Drinking'),baca:L('Membaca','Reading'),jalan:L('Berjalan','Walking'),bicara:L('Berbicara','Talking')};
      function p2(){card.title(L('Yang membatalkan wudu','What breaks wudu'));card.set(para(L('Ketuk 3 hal yang membuatmu harus berwudu lagi.','Tap the 3 things after which you must do wudu again.'),'margin:0'));card.fold(false);cari(U,G,{ids:ibadah.batal(),benar:id=>ibadah.BATAL.includes(id),nama:NB,model:BT,task:'batal',color:CO,hint:()=>suci()[1],next:()=>q3.show()});}
      const QS={air:[L('Kamu sedang mengusap kepala saat berwudu, tetapi keran masih mengalir deras. Apa yang kamu lakukan?','You are wiping your head, but the tap is still running fast. What do you do?'),L('Mengecilkan atau menutup keran','Turn the tap down or off'),L('Membiarkannya saja','Just leave it'),L('Membukanya lebih besar','Turn it up')],
        baju:[L('Bajumu kotor terkena lumpur. Sebentar lagi waktu salat. Apa yang kamu lakukan?','Your clothes are muddy and it is almost time to pray. What do you do?'),L('Mengganti dengan pakaian bersih','Change into clean clothes'),L('Menutupinya dengan tangan','Hide it with my hand'),L('Tidak jadi salat','Not pray at all')],
        tempat:[L('Alas salatmu terkena kotoran. Apa yang kamu lakukan?','Your prayer mat is dirty. What do you do?'),L('Memakai alas yang bersih','Use a clean mat'),L('Membaliknya saja','Just turn it over'),L('Memindahkannya ke sebelah teman','Push it over to a friend')],
        tayamum:[L('Tidak ada air sama sekali untuk berwudu. Apa yang kamu lakukan?','There is no water at all for wudu. What do you do?'),L('Bertayamum dengan debu yang bersih','Do tayammum with clean dust'),L('Tidak salat','Not pray'),L('Memakai jus buah','Use fruit juice')]};
      const q3=quiz(U,G,card,{list:ibadah.siap().map(id=>({id,opsi:QS[id].slice(1)})),task:'siap',title:i=>L(`Siap salat ${i+1} dari 4`,`Ready to pray ${i+1} of 4`),hint:()=>suci()[2],body:q=>para(QS[q.id][0],'margin:0'),show:q=>{if(now)gone(U,now);now=panggung(U,0,0.6,1.05);const h=grp(now,0,0.08,0,-0.25);SW[q.id](h);h.scale.setScalar(1.25);U.hop(h,0.2);},pos:()=>V(0,2,0.6),next:()=>wave(U,me)});
    }
  },
  /* ---- the five prayers ---- */
  {
    id:'ibd2',unit:'u27',no:71,says:salat,
    title:{id:'Salat Lima Waktu',en:'The Five Daily Prayers'},color:CO,shade:SH,icon:'star',
    blurb:{id:'Di halaman masjid: baca waktu salat dari Matahari, hitung rakaat, dan urutkan gerakannya',en:'In the mosque yard: tell the prayer time from the sun, count the rakaat and put the movements in order'},time:230,max:360,
    goal:{id:'Matahari menjadi penunjuk waktu salat! Tebak waktu salatnya, hitung jumlah rakaatnya, lalu urutkan gerakan salat.',
          en:'The sun tells us when to pray! Guess which prayer it is, count the rakaat, then put the movements in order.'},
    how:{id:'Lihat Matahari, lalu pilih waktu salatnya · pilih jumlah rakaat · ketuk gerakan sesuai urutannya · salah mengurangi 15 poin',en:'Look at the sun, then choose the prayer · choose the number of rakaat · tap the movements in order · a mistake costs 15 points'},
    build(G,R){
      const U=masjid(R),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Pak Guru: "Salat lima kali sehari melatih kita disiplin dan membuat hati tenang."','Teacher: "Praying five times a day teaches us discipline and makes our hearts calm."'));
      G.task('waktu',L('Tebak 5 waktu salat','Guess 5 prayer times'),5,16);
      G.task('rakaat',L('Hitung rakaat 4 kali','Count the rakaat 4 times'),4,20);
      G.task('gerak',L('Urutkan 7 gerakan salat','Put 7 movements in order'),7,9);
      const card=U.card('');let now=null;const me=player(U,tl?-1.8:-2.9,-1.9,0.5),guru=kid(U,'guruL',tl?1.8:2.9,-2.0,-0.5);
      const NS={subuh:L('Subuh','Fajr'),zuhur:L('Zuhur','Dhuhr'),asar:L('Asar','Asr'),magrib:L('Magrib','Maghrib'),isya:L('Isya','Isha')};
      /* part 1: the sun on its way over the land; the part under the ground is hidden */
      const r=tl?1.75:1.65,lt=put(U,new THREE.Group(),0,0,0.5),LG={subuh:0x5a6fa8,zuhur:0x8fd3f7,asar:0xbfdcf0,magrib:0xf09a5c,isya:0x1d2747},tl0=glow(0x8fd3f7),papan=part(new THREE.CircleGeometry(r+0.45,56,0,PI),tl0,lt,[0,0.32,-0.12],null,false);
      box((r+0.45)*2+0.1,0.32,0.9,m.leaf,lt,[0,0.16,0.2]);for(let i=0;i<13;i++){const a=i*PI/12;part(ball(0.028,8,6),glow(0xffffff),lt,[-Math.cos(a)*r,0.32+Math.sin(a)*r,-0.09],null,false);}
      const rumah=grp(lt,0.1,0.32,0.15);box(0.5,0.36,0.3,putih,rumah,[0,0.18,0]);part(new THREE.SphereGeometry(0.2,24,12,0,PI*2,0,PI/2),hijau,rumah,[0,0.36,0]);part(cyl(0.05,0.65),putih,rumah,[0.36,0.32,0]);part(cone(0.075,0.16,16),hijau,rumah,[0.36,0.72,0]);
      const mth=grp(lt),bola=part(ball(0.24,28,20),glow(0xffc93a),mth,null,null,false),sinar=part(ball(0.33,28,20),glow(0xffe28a,0.35),mth,null,null,false);sinar.renderOrder=2;
      const bintang=grp(lt);for(let i=0;i<14;i++){const a=0.25+(i*0.61)%(PI-0.5),q=r*(0.45+((i*37)%50)/100);part(ball(0.025+((i*7)%3)*0.008,8,6),glow(0xffffff),bintang,[Math.cos(a)*q,0.36+Math.sin(a)*q,-0.09],null,false);}sabit(bintang,-r*0.35,r*0.75,-0.08,0.17,glow(0xfff1b8));
      tl0.color.setHex(LG.zuhur);
      // east and west, so the way of the sun can be told
      const tg=[U.tag(grp(lt,-r-0.1,0,0.65),L('Timur','East'),{dy:0.05,below:true,color:CO}),U.tag(grp(lt,r+0.1,0,0.65),L('Barat','West'),{dy:0.05,below:true,color:CO})];let sudut=60;
      const taruh=d=>{sudut=d;const a=d*PI/180;mth.position.set(-Math.cos(a)*r,0.32+Math.sin(a)*r,-0.05);mth.visible=mth.position.y>0.02;};taruh(60);
      const QW={subuh:L('Fajar sudah terbit, tetapi Matahari belum muncul. Salat apa?','Dawn has broken, but the sun is not up yet. Which prayer is it?'),zuhur:L('Matahari baru saja bergeser ke barat dari titik tertingginya. Salat apa?','The sun has just moved west from its highest point. Which prayer is it?'),asar:L('Hari sudah sore dan Matahari condong ke barat. Salat apa?','It is late afternoon and the sun is low in the west. Which prayer is it?'),magrib:L('Matahari baru saja terbenam. Salat apa?','The sun has just set. Which prayer is it?'),isya:L('Langit sudah gelap dan cahaya merah sudah hilang. Salat apa?','The sky is dark and the red glow is gone. Which prayer is it?')};
      const q1=quiz(U,G,card,{list:ibadah.waktu().map(q=>({id:q.id,opsi:q.opsi.map(x=>NS[x])})),task:'waktu',basis:28,title:i=>L(`Waktu salat ${i+1} dari 5`,`Prayer time ${i+1} of 5`),hint:()=>salat()[0],body:q=>para(QW[q.id],'margin:0'),
        show:q=>{const a=sudut,e=ibadah.MATAHARI[q.id],c0=tl0.color.clone(),c1=new THREE.Color(LG[q.id]),s0=K.scene.background.clone&&K.scene.background.isColor?K.scene.background.clone():null,s1=new THREE.Color(LG[q.id]).lerp(new THREE.Color(0xbfe6f7),q.id==='isya'?0.15:0.4);bintang.visible=false;K.tween(1100,k=>{taruh(a+(e-a)*k);tl0.color.copy(c0).lerp(c1,k);if(s0&&U.alive())K.scene.background.copy(s0).lerp(s1,k);}).then(()=>{bintang.visible=q.id==='isya';});},
        pos:()=>V(0,2.6,0.5),next:()=>{gone(U,lt);tg.forEach(t=>t.remove());if(K.scene.background.isColor)K.scene.background.setHex(0xbfe6f7);q2.show();}});
      const q2=quiz(U,G,card,{list:ibadah.rakaat(),task:'rakaat',basis:28,title:i=>L(`Hitung rakaat ${i+1} dari 4`,`Count the rakaat ${i+1} of 4`),hint:()=>salat()[1],
        body:q=>q.p.length===5?para(L('Berapa rakaat salat wajib dalam satu hari satu malam?','How many rakaat of obligatory prayer are there in one day and night?'),'margin:0'):big(q.p.map(x=>NS[x]).join(' + '),20)+para(L('Berapa jumlah rakaatnya?','How many rakaat is that?'),'margin:0;text-align:center'),
        show:q=>{if(now)gone(U,now);now=put(U,new THREE.Group(),0,0,0.6);const d=tl?0.92:1.2;q.p.forEach((x,i)=>{const g=grp(now,(i-(q.p.length-1)/2)*d,0,0);part(cyl(0.4,0.06),m.white,g,[0,0.03,0]);U.tag(grp(g,0,0,0.42),NS[x],{dy:i%2?-0.3:0,below:true,color:CO});g.userData.n=ibadah.SALAT[x];});},
        right:q=>{let j=0;now.children.forEach(g=>{for(let i=0;i<(g.userData.n||0);i++){const b=box(0.42,0.2,0.42,hijau,g,[0,0.17+i*0.24,0]);b.visible=false;U.after(80+j++*85,()=>{b.visible=true;K.sfx('tick');});}});card.set(big((q.p.length>1?q.p.map(x=>ibadah.SALAT[x]).join(' + ')+' = ':'')+q.n,26));},pos:()=>V(0,1.9,0.6),gap:2900,next:()=>{gone(U,now);p3();}});
      const NG={takbir:L('Takbiratul ihram','Opening takbir'),berdiri:L('Membaca Al-Fatihah','Reciting Al-Fatihah'),rukuk:L('Rukuk','Bowing (ruku)'),iktidal:L('Iktidal','Standing up again'),sujud:L('Sujud','Prostrating (sujud)'),duduk:L('Tasyahud akhir','Final tashahhud'),salam:L('Salam','Salam')};
      function p3(){me.visible=guru.visible=true;card.title(L('Gerakan salat','The movements of prayer'));card.set(para(L('Ketuk ketujuh gerakan dari awal sampai akhir salat.','Tap the seven movements from the start to the end of the prayer.'),'margin:0'));card.fold(false);urut(U,G,{ids:ibadah.GERAK,nama:NG,model:GS,task:'gerak',hint:()=>salat()[2],color:CO,next:()=>wave(U,me)});}
      q1.show();
    }
  },
  /* ---- fasting and charity ---- */
  {
    id:'ibd3',unit:'u27',no:72,says:puasa,
    title:{id:'Puasa dan Sedekah',en:'Fasting and Charity'},color:CO,shade:SH,icon:'home',
    blurb:{id:'Di rumah: urutkan hari berpuasa, hitung lama puasa, dan temukan bentuk sedekah',en:'At home: put a day of fasting in order, work out how long it lasts and find different kinds of charity'},time:200,max:315,
    goal:{id:'Puasa melatih kita sabar dan peduli. Urutkan kegiatan sehari, hitung lama puasanya, lalu cari sedekah yang bisa kamu lakukan.',
          en:'Fasting teaches us to be patient and to care. Put the day in order, work out how long the fast is, then find charity that you can do.'},
    how:{id:'Ketuk kegiatan sesuai urutannya · pilih lama puasanya · ketuk yang termasuk sedekah · salah mengurangi 15 poin',en:'Tap the parts of the day in order · choose how long the fast is · tap what counts as charity · a mistake costs 15 points'},
    build(G,R){
      const U=T.keluarga(R),tl=tall();U.bantal.visible=false;U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Bu Guru: "Senyummu untuk saudaramu adalah sedekah. Mudah, kan?"','Teacher: "Your smile for another person is charity. That is easy, is it not?"'));
      G.task('hari',L('Urutkan hari berpuasa','Put the day of fasting in order'),5,10);
      G.task('lama',L('Hitung 3 lama puasa','Work out 3 lengths of the fast'),3,26);
      G.task('sedekah',L('Temukan 5 sedekah','Find 5 kinds of charity'),5,12);
      const card=U.card('');let now=null;const me=player(U,tl?-1.8:-2.9,-1.6,0.5);kid(U,'guruP',tl?1.8:2.9,-1.7,-0.5);
      const NH={sahur:L('Makan sahur','Suhoor meal'),subuh:L('Salat Subuh','Fajr prayer'),siang:L('Menahan lapar','Going without food'),buka:L('Berbuka puasa','Breaking the fast'),tarawih:L('Salat Tarawih','Tarawih prayer')};
      card.title(L('Sehari di bulan Ramadan','A day in Ramadan'));card.set(para(L('Ketuk kelima kegiatan dari yang paling awal.','Tap the five parts of the day, starting with the first.'),'margin:0'));
      urut(U,G,{ids:ibadah.HARI,nama:NH,model:HR,task:'hari',hint:()=>puasa()[0],color:CO,next:()=>q2.show()});
      const jm=t=>{const h=Math.floor(t/60),x=String(t%60).padStart(2,'0');return K.lang==='id'?`${String(h).padStart(2,'0')}.${x}`:`${h}:${x}`;},lama=n=>n%60?L(`${Math.floor(n/60)} jam ${n%60} menit`,`${Math.floor(n/60)} h ${n%60} min`):L(`${n/60} jam`,`${n/60} h`);
      const jam=(g,x,t,nm)=>{const o=grp(g,x,0,0);part(cyl(0.62,0.1),m.white,o,[0,0.95,0],[PI/2,0,0]);ring(o,0.62,0.05,nm===0?m.blue:m.orange,[0,0.95,0.04]);for(let i=0;i<12;i++)box(0.03,i%3?0.06:0.12,0.02,m.dark,o,[Math.sin(i*PI/6)*0.5,0.95+Math.cos(i*PI/6)*0.5,0.06],[0,0,-i*PI/6],false);
        for(const [l,w,a,c] of [[0.3,0.055,t/720*2*PI,m.dark],[0.44,0.035,(t%60)/60*2*PI,m.red]]){const k=grp(o,0,0.95,0.075);k.rotation.z=-a;box(w,l,0.02,c,k,[0,l/2,0],null,false);}part(ball(0.045,12,8),m.dark,o,[0,0.95,0.08],null,false);box(0.5,0.3,0.25,m.woodD,o,[0,0.15,0]);return o;};
      const q2=quiz(U,G,card,{list:ibadah.puasa().map(q=>({...q,opsi:q.opsi.map(lama)})),task:'lama',title:i=>L(`Lama puasa ${i+1} dari 3`,`How long is the fast? ${i+1} of 3`),hint:()=>puasa()[1],
        body:q=>para(L(`Subuh pukul ${jm(q.a)}. Magrib pukul ${jm(q.b)}. Berapa lama puasa hari itu?`,`Fajr is at ${jm(q.a)}. Maghrib is at ${jm(q.b)}. How long is the fast that day?`),'margin:0'),
        show:q=>{if(now)gone(U,now);now=put(U,new THREE.Group(),0,0,0.6);const d=tl?0.85:1.0;now.userData.t=[U.tag(jam(now,-d,q.a,0),`${L('Subuh','Fajr')} ${jm(q.a)}`,{dy:1.75,color:'#2f6ea8'}),U.tag(jam(now,d,q.b,1),`${L('Magrib','Maghrib')} ${jm(q.b)}`,{dy:1.75,color:'#c96a14'})];},
        right:q=>card.set(big(`${jm(q.a)} → ${jm(q.b)}`,22)+big(lama(q.n),20)),pos:()=>V(0,2.1,0.6),gap:2100,next:()=>{gone(U,now);p3();}});
      const NK={senyum:L('Tersenyum','Smiling'),makanan:L('Berbagi makanan','Sharing food'),duri:L('Menyingkirkan duri','Clearing thorns away'),tolong:L('Menolong orang','Helping people'),kata:L('Berkata baik','Kind words'),ejek:L('Mengejek','Teasing'),coret:L('Mencoret tembok','Drawing on walls'),pamer:L('Memamerkan harta','Showing off'),rebut:L('Berebut mainan','Grabbing toys')};
      function p3(){card.title(L('Apa saja sedekah itu?','What counts as charity?'));card.set(para(L('Sedekah tidak harus uang. Ketuk 5 kebaikan yang termasuk sedekah.','Charity does not have to be money. Tap the 5 good deeds that count as charity.'),'margin:0'));card.fold(false);cari(U,G,{ids:ibadah.sedekah(),benar:id=>ibadah.SEDEKAH.includes(id),nama:NK,model:SD,task:'sedekah',color:CO,hint:()=>puasa()[2],next:()=>wave(U,me)});}
    }
  }]
});
})();
