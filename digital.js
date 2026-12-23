/* Episode pack: Unit "Aman di Dunia Digital" (dig1-dig3): private things and passwords, checking the facts, using a screen wisely.
   Needs tempat.js listed before it in index.json. The passwords in it are only examples made up on the spot.
   Everything is picked at random by K.digital, plain data without 3D, checked by test/digital.mjs. */
(function(){
const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};

const digital={
  // --- private or not ---
  RAHASIA:['sandi','alamat','telepon','sekolah','kode'],BOLEH:['warna','hobi','makanan','bacaan','hewan'],
  data:()=>shuffle([...shuffle(digital.RAHASIA).slice(0,4),...shuffle(digital.BOLEH).slice(0,4)]),
  // --- passwords: how many of the five signs of a strong one it has ---
  KATA:['Mango','Robot','Tiger','Pasta','Cloud','Lemon','Panda','Comet'],
  SYARAT:{panjang:s=>s.length>=12,besar:s=>/[A-Z]/.test(s),kecil:s=>/[a-z]/.test(s),angka:s=>/\d/.test(s),tanda:s=>/[^A-Za-z0-9]/.test(s)},
  kuat:s=>Object.values(digital.SYARAT).filter(f=>f(s)).length,
  sandi(){const [a,b,c,d,e,f]=shuffle(digital.KATA),k=(x,y)=>`${x}${2+rnd(8)}${2+rnd(8)}${pick(['!','#','%','*'])}${y}`;
    return [[k(a,b),'123456',pick(['aaaaaa','abcdef','qwerty'])],[k(c,d),e.toLowerCase()+(10+rnd(90)),'password'],[k(e,f),pick([a,b])+rnd(10),c+pick(['!','#'])]];},
  JAGA:['teman','asing','otp','lokasi','pinjam'],
  jaga:()=>shuffle(digital.JAGA).slice(0,4),
  // --- two photos, one of them edited: nine places, three things are different ---
  BENDA:['rumah','bola','mobil','bunga','kotak','jamur'],WARNA:['merah','biru','kuning','ungu'],
  foto(){const isi=shuffle([0,1,2,3,4,5,6,7,8]).slice(0,7).sort((a,b)=>a-b),asli=Array(9).fill(null);isi.forEach(i=>{asli[i]={j:pick(digital.BENDA),w:pick(digital.WARNA),s:1};});
    const edit=asli.map(o=>o&&{...o}),kosong=[0,1,2,3,4,5,6,7,8].filter(i=>!asli[i]),pilih=shuffle(isi),cara=shuffle(['warna','besar','jenis','baru']).slice(0,3),beda=[];
    for(const c of cara){if(c==='baru'){const i=pick(kosong);edit[i]={j:pick(digital.BENDA),w:pick(digital.WARNA),s:1};beda.push(i);continue;}
      const i=pilih.pop(),o=edit[i];if(c==='warna')o.w=pick(digital.WARNA.filter(x=>x!==o.w));else if(c==='besar')o.s=1.65;else o.j=pick(digital.BENDA.filter(x=>x!==o.j));beda.push(i);}
    return {asli,edit,beda};},
  HOAKS:['sebar','lama','ajaib','kata','gratis'],
  hoaks:()=>shuffle(digital.HOAKS).slice(0,4),
  // --- a message that everybody passes on to k new people: how many get it in round r ---
  rantai:()=>[[2,3+rnd(2)],[3,2+rnd(2)],[4+rnd(2),2]].map(([k,r])=>{const n=k**r;return {k,r,n,opsi:[n,k*r,n+k]};}),
  // --- screen time in minutes ---
  layar:()=>[[60,2,0],[60,3,0],[60,3,1]].map(([batas,k,lewat])=>{for(;;){const a=Array.from({length:k},()=>5*(2+rnd(5))),t=a.reduce((x,y)=>x+y,0),s=batas-t;if(new Set(a).size<k||(lewat?s>=0||s<-25:s<=0||s>30))continue;const n=Math.abs(s);return {batas,a,lewat,n,opsi:[n,...shuffle([n-5,n+5,n+10].filter(x=>x>0)).slice(0,2)]};}}),
  SERU:['bola','buku','lukis','kebun','masak','balok'],LAYAR:['tablet','tv','konsol'],
  seru:()=>shuffle([...shuffle(digital.SERU).slice(0,5),...digital.LAYAR]),
  BIJAK:['mata','malam','komentar','foto','makan','iklan'],
  bijak:()=>shuffle(digital.BIJAK).slice(0,5)
};
K.digital=digital;
if(!K.kit||!K.tempat)return; // plain data only (tests)

const {P,m,PI,V}=K.kit,L=K.kit.L||((id)=>id),T=K.tempat,{box,part,ell,lathe,M}=K,esc=T.esc,X=T.mat;
const {put,grp,kid,me:player,wave,para,big,touch,cyl,ball,cone,quiz,gone,panggung,simpan,cari}=T.alat;
const CO='#6a4fcf',SH='#47329a',v3=(x,y,z)=>new THREE.Vector3(x,y,z),tall=()=>K.camera.aspect<0.9;
const glow=(c,o=1)=>new THREE.MeshBasicMaterial({color:c,toneMapped:false,transparent:o<1,opacity:o,depthWrite:o===1});
const steel=M(0xaab3bc,{rough:0.35}),layarM=M(0xeaf6ff),krem=M(0xf1dfbd),biruL=glow(0x9fdcff);

/* ---------- things ---------- */
const besar=(f,s,y=0)=>g=>{const o=f();o.scale.setScalar(s);o.position.y=y;g.add(o);};
const hp=(g,s=1,isi)=>{const o=grp(g,0,0,0);o.scale.setScalar(s);const b=grp(o,0,0.62,0);b.rotation.x=-0.12;box(0.62,1.15,0.09,m.dark,b);box(0.54,1.0,0.02,layarM,b,[0,0.01,0.05],null,false);box(0.62,0.06,0.4,m.grey,o,[0,0.03,-0.02]);if(isi)isi(b);return b;};
const kata=(g,x,y,z,mt=m.white,s=1)=>{const o=grp(g,x,y,z);o.scale.setScalar(s);part(ell(0.34,0.23,0.07),mt,o);part(cone(0.08,0.2,14),mt,o,[-0.17,-0.24,0],[0,0,2.7]);for(let i=0;i<3;i++)part(ball(0.035,12,8),m.dark,o,[-0.13+i*0.13,0,0.07],null,false);return o;};
const gembok=(g,mt=m.gold,s=1)=>{const o=grp(g);o.scale.setScalar(s);box(0.75,0.6,0.28,mt,o,[0,0.31,0]);const b=part(new THREE.TorusGeometry(0.24,0.06,10,28,PI),steel,o,[0,0.6,0]);part(cyl(0.075,0.02),m.dark,o,[0,0.36,0.145],[PI/2,0,0],false);box(0.05,0.17,0.02,m.dark,o,[0,0.26,0.145],null,false);o.userData.b=b;return o;};
const silang=(g,x,y,z,s=1)=>{const o=grp(g,x,y,z);o.scale.setScalar(s);for(const r of [PI/4,-PI/4])box(0.6,0.12,0.06,m.red,o,null,[0,0,r],false);return o;};
const DT={
  sandi(g){gembok(g);},
  alamat(g){box(0.8,0.55,0.6,X.cream,g,[0,0.28,0]);part(cone(0.66,0.42,4),X.roof,g,[0,0.76,0],[0,PI/4,0]);box(0.2,0.35,0.02,m.door,g,[0,0.18,0.31],null,false);part(ball(0.12),m.red,g,[0.5,1.05,0.1]);part(cone(0.09,0.22,16),m.red,g,[0.5,0.9,0.1],[PI,0,0]);},
  telepon(g){hp(g,0.85,b=>{for(let i=0;i<9;i++)part(cyl(0.055,0.02),m.blue,b,[-0.15+(i%3)*0.15,0.2-Math.floor(i/3)*0.17,0.065],[PI/2,0,0],false);part(cyl(0.07,0.02),m.green,b,[0,-0.34,0.065],[PI/2,0,0],false);});},
  sekolah(g){box(1.1,0.55,0.45,X.cream,g,[0,0.28,0]);box(1.2,0.08,0.55,X.roof,g,[0,0.59,0]);box(0.36,0.85,0.5,X.brick,g,[0,0.43,0.02]);part(cone(0.32,0.25,4),X.roof,g,[0,0.98,0.02],[0,PI/4,0]);part(cyl(0.1,0.02),m.white,g,[0,0.68,0.28],[PI/2,0,0],false);box(0.16,0.3,0.02,m.door,g,[0,0.15,0.28],null,false);for(const x of [-0.38,0.38])box(0.17,0.2,0.02,X.sky,g,[x,0.32,0.235],null,false);},
  kode(g){box(0.95,0.55,0.06,m.white,g,[0,0.45,0],[-0.2,0,0]);for(let i=0;i<4;i++)part(cyl(0.065,0.02),m.dark,g,[-0.3+i*0.2,0.42,0.05],[PI/2-0.2,0,0],false);box(0.95,0.14,0.065,m.purple,g,[0,0.63,-0.035],[-0.2,0,0],false);box(0.6,0.05,0.35,m.grey,g,[0,0.03,0]);},
  warna(g){part(cyl(0.5,0.07),m.wood,g,[0,0.05,0]);[m.red,m.yellow,m.blue,m.green,m.purple].forEach((c,i)=>part(ell(0.12,0.06,0.12),c,g,[Math.cos(i*1.1+0.4)*0.31,0.1,Math.sin(i*1.1+0.4)*0.31]));},
  hobi(g){besar(P.ball,2.4)(g);},
  makanan(g){part(lathe([[0,0],[0.25,0],[0.45,0.08],[0.43,0.09],[0.24,0.03],[0,0.03]],36),m.white,g);part(new THREE.SphereGeometry(0.21,24,12,0,PI*2,0,PI/2),krem,g,[-0.06,0.03,-0.05]);part(ell(0.13,0.05,0.09),m.orange,g,[0.18,0.08,0.08]);for(let i=0;i<3;i++)part(ell(0.06,0.03,0.05),m.leaf,g,[-0.1+i*0.09,0.07,0.21]);},
  bacaan(g){for(let i=0;i<3;i++){const h=grp(g,0,0.02+i*0.13,0,i*0.22-0.2);box(0.72,0.12,0.9,[m.blue,m.red,m.green][i],h,[0,0.06,0]);box(0.7,0.09,0.86,m.white,h,[0.03,0.06,0.01],null,false);}},
  hewan(g){part(ell(0.26,0.2,0.08),m.orange,g,[0,0.34,0.05],[-0.3,0,0]);for(const [x,y] of [[-0.3,0.58],[-0.1,0.72],[0.13,0.72],[0.33,0.58]])part(ell(0.085,0.11,0.07),m.orange,g,[x,y,0]);box(0.9,0.06,0.5,m.wood,g,[0,0.05,0]);}
};
const JG={
  teman(g){gembok(g,m.gold,0.8);kata(g,0.6,1.05,-0.1,m.aqua,0.9);},
  asing(g){hp(g,1,b=>{part(ball(0.13,18,12),m.grey,b,[0,0.18,0.08],null,false);part(ell(0.2,0.14,0.05),m.grey,b,[0,-0.08,0.07],null,false);});kata(g,0.62,1.1,0,m.yellow,0.85);},
  otp(g){DT.telepon(grp(g,-0.35,0,0));DT.kode(grp(g,0.55,0,0.25));},
  lokasi(g){box(1.2,0.05,0.9,m.green,g,[0,0.03,0]);box(1.2,0.055,0.14,krem,g,[0,0.032,0.1],[0,0.3,0],false);box(0.14,0.055,0.9,krem,g,[0.2,0.033,0],null,false);part(ball(0.2),m.red,g,[0,0.8,0]);part(cone(0.155,0.45,20),m.red,g,[0,0.46,0],[PI,0,0]);part(ball(0.085),m.white,g,[0,0.82,0.14],null,false);},
  pinjam(g){box(1.2,0.75,0.06,m.dark,g,[0,0.52,-0.28],[-0.15,0,0]);box(1.08,0.63,0.02,layarM,g,[0,0.525,-0.24],[-0.15,0,0],false);box(1.2,0.06,0.75,m.grey,g,[0,0.1,0.13]);for(let r=0;r<3;r++)for(let i=0;i<7;i++)box(0.11,0.02,0.1,m.dark,g,[-0.42+i*0.14,0.14,-0.05+r*0.14],null,false);const k=gembok(g,m.gold,0.42);k.position.set(0,0.4,-0.17);}
};
const WM={merah:m.red,biru:m.blue,kuning:m.yellow,ungu:m.purple};
const FO={
  rumah(g,c){box(0.36,0.26,0.3,m.white,g,[0,0.13,0]);part(cone(0.3,0.2,4),c,g,[0,0.36,0],[0,PI/4,0]);box(0.09,0.16,0.02,m.dark,g,[0,0.08,0.155],null,false);},
  bola(g,c){part(ball(0.18),c,g,[0,0.18,0]);part(new THREE.TorusGeometry(0.18,0.018,8,30),m.white,g,[0,0.18,0],[0.5,0.3,0],false);},
  mobil(g,c){box(0.46,0.13,0.24,c,g,[0,0.14,0]);box(0.25,0.12,0.21,m.white,g,[-0.02,0.26,0]);for(const x of [-0.14,0.14])for(const z of [-0.12,0.12])part(cyl(0.065,0.05),m.dark,g,[x,0.07,z],[PI/2,0,0]);},
  bunga(g,c){part(cyl(0.015,0.28),m.leaf,g,[0,0.14,0]);for(let i=0;i<6;i++)part(ell(0.07,0.07,0.03),c,g,[Math.sin(i*1.047)*0.1,0.33+Math.cos(i*1.047)*0.1,0]);part(ball(0.055,14,10),c===m.yellow?m.orange:m.yellow,g,[0,0.33,0.03],null,false);},
  kotak(g,c){box(0.3,0.3,0.3,c,g,[0,0.15,0]);box(0.31,0.05,0.31,m.white,g,[0,0.16,0],null,false);},
  jamur(g,c){part(cyl(0.06,0.2,0.08),m.white,g,[0,0.1,0]);part(new THREE.SphereGeometry(0.19,24,12,0,PI*2,0,PI/2),c,g,[0,0.18,0]);for(const [x,y,z] of [[0.08,0.32,0.08],[-0.1,0.28,0.09],[0,0.36,-0.02]])part(ball(0.03,10,8),m.white,g,[x,y,z],null,false);}
};
const HX={
  sebar(g){hp(g,1);for(const [x,y,r] of [[0.55,1.0,0.5],[0.65,0.65,0],[0.55,0.3,-0.5]]){const a=grp(g,x,y,0);a.rotation.z=r;box(0.28,0.08,0.05,m.red,a);part(cone(0.1,0.17,14),m.red,a,[0.2,0,0],[0,0,-PI/2]);}kata(g,-0.02,0.75,0.12,m.yellow,0.7);},
  lama(g){box(1.0,0.75,0.05,m.white,g,[-0.2,0.6,0],[-0.1,0,0]);box(0.88,0.56,0.02,X.sky,g,[-0.2,0.64,0.035],[-0.1,0,0],false);box(0.88,0.2,0.025,m.aqua,g,[-0.2,0.46,0.055],[-0.1,0,0],false);box(0.24,0.2,0.03,m.orange,g,[-0.35,0.62,0.05],[-0.1,0,0],false);part(cyl(0.27,0.06),m.white,g,[0.55,0.35,0.25],[PI/2,0,0]);part(new THREE.TorusGeometry(0.27,0.04,10,34),m.red,g,[0.55,0.35,0.28]);box(0.03,0.17,0.02,m.dark,g,[0.55,0.42,0.3],null,false);box(0.13,0.03,0.02,m.dark,g,[0.5,0.35,0.3],null,false);},
  ajaib(g){part(lathe([[0,0],[0.3,0],[0.34,0.35],[0.13,0.65],[0.13,0.85],[0,0.85]],30),M(0x9a7ae0,{opacity:0.7}),g);part(cyl(0.12,0.15),m.wood,g,[0,0.92,0]);for(const [x,y,s] of [[-0.5,0.7,0.11],[0.52,0.9,0.13],[0.45,0.35,0.09],[-0.45,1.1,0.08]])part(new THREE.OctahedronGeometry(s),m.yellow,g,[x,y,0]);},
  kata(g){for(const [x,y,s,c] of [[-0.45,0.4,0.8,m.grey],[0.05,0.75,0.95,m.grey],[0.5,1.15,1.1,m.orange]])kata(g,x,y,0,c,s);},
  gratis(g){hp(g,1,b=>{box(0.34,0.26,0.05,m.red,b,[0,-0.05,0.08],null,false);box(0.07,0.27,0.055,m.yellow,b,[0,-0.05,0.082],null,false);box(0.4,0.07,0.055,m.yellow,b,[0,0.1,0.082],null,false);});part(cone(0.09,0.2,3),m.dark,g,[0.2,0.35,0.35],[0,0,0.5]);}
};
const SR={
  bola(g){besar(P.ball,2.3)(g);},buku(g){DT.bacaan(g);},
  lukis(g){box(0.8,0.6,0.05,m.white,g,[0,0.75,0],[-0.12,0,0]);part(cyl(0.12,0.02),m.yellow,g,[0.2,0.86,0.03],[PI/2,0,0],false);part(cone(0.2,0.28,3),m.green,g,[-0.12,0.68,0.05],null,false).scale.z=0.1;for(const s of [-1,1])box(0.05,1.0,0.05,m.woodD,g,[s*0.28,0.5,-0.06],[0,0,s*0.12]);},
  kebun(g){part(cyl(0.3,0.34,0.22),m.orange,g,[0,0.18,0]);part(cyl(0.27,0.03),m.woodD,g,[0,0.35,0],null,false);part(cyl(0.02,0.4),m.leaf,g,[0,0.55,0]);for(const s of [-1,1])part(ell(0.17,0.03,0.09),m.leaf,g,[s*0.16,0.58,0],[0,0,s*0.5]);part(ell(0.12,0.03,0.07),m.leaf,g,[0,0.78,0],[0.5,0,0]);},
  masak(g){part(cyl(0.38,0.32,0.36),m.red,g,[0,0.2,0]);part(cyl(0.39,0.05),steel,g,[0,0.38,0]);for(const s of [-1,1])box(0.16,0.05,0.12,m.dark,g,[s*0.45,0.28,0]);const s=grp(g,0.12,0.6,0);s.rotation.z=-0.4;box(0.05,0.6,0.05,m.wood,s);},
  balok(g){for(const [x,y,c] of [[-0.27,0.17,m.red],[0.27,0.17,m.blue],[-0.02,0.5,m.yellow]])box(0.4,0.32,0.4,c,g,[x,y,0]);part(cone(0.28,0.32,4),m.green,g,[-0.02,0.83,0],[0,PI/4,0]);},
  tablet(g){box(0.95,0.68,0.06,m.dark,g,[0,0.42,0],[-0.3,0,0]);box(0.84,0.57,0.02,biruL,g,[0,0.43,0.035],[-0.3,0,0],false);part(cone(0.11,0.17,3),m.white,g,[0,0.42,0.06],[0,0,-PI/2],false).scale.z=0.1;box(0.5,0.05,0.4,m.grey,g,[0,0.03,-0.05]);},
  tv(g){box(1.05,0.65,0.09,m.dark,g,[0,0.55,0]);box(0.94,0.54,0.02,biruL,g,[0,0.55,0.05],null,false);box(0.1,0.18,0.08,m.dark,g,[0,0.15,0]);box(0.55,0.05,0.3,m.dark,g,[0,0.03,0]);},
  konsol(g){const c=grp(g,0,0.3,0);c.rotation.x=0.7;box(0.6,0.12,0.34,m.white,c);for(const s of [-1,1])part(ell(0.2,0.08,0.26),m.white,c,[s*0.32,0,0.05]);box(0.17,0.03,0.05,m.dark,c,[-0.3,0.09,0],null,false);box(0.05,0.03,0.17,m.dark,c,[-0.3,0.09,0],null,false);for(const [x,z,k] of [[0.3,-0.07,m.red],[0.3,0.07,m.blue],[0.23,0,m.yellow],[0.37,0,m.green]])part(cyl(0.032,0.03),k,c,[x,0.09,z],null,false);}
};
const BJ={
  mata(g){part(cyl(0.42,0.08),m.white,g,[-0.15,0.55,0],[PI/2,0,0]);part(new THREE.TorusGeometry(0.42,0.05,10,40),m.purple,g,[-0.15,0.55,0.03]);box(0.04,0.26,0.03,m.dark,g,[-0.15,0.66,0.06],null,false);box(0.2,0.04,0.03,m.dark,g,[-0.06,0.55,0.06],null,false);const t=grp(g,0.62,0,-0.1);part(cyl(0.05,0.4),X.trunk,t,[0,0.2,0]);part(ball(0.25),m.leaf,t,[0,0.58,0]);},
  malam(g){box(1.2,0.22,0.75,m.wood,g,[0,0.16,0]);box(1.15,0.12,0.7,X.sheet,g,[0,0.31,0]);part(ell(0.16,0.07,0.25),m.white,g,[-0.42,0.41,0]);box(0.72,0.09,0.72,X.quilt,g,[0.2,0.38,0]);const s=new THREE.Shape();s.absarc(0,0,0.24,1.015,5.268,false);s.absarc(0.12,0,0.204,-1.538,1.538,true);part(new THREE.ExtrudeGeometry(s,{depth:0.05,bevelEnabled:false}),m.yellow,g,[0.25,1.05,0],[0,0,0.45]);hp(grp(g,-0.95,0,0.35),0.45);},
  komentar(g){hp(g,1,b=>{box(0.36,0.14,0.03,m.aqua,b,[-0.05,0.28,0.07],null,false);box(0.36,0.14,0.03,m.red,b,[0.05,0.06,0.07],null,false);box(0.36,0.14,0.03,m.aqua,b,[-0.05,-0.16,0.07],null,false);});kata(g,0.62,1.05,0,m.red,0.8);},
  foto(g){box(0.95,0.6,0.3,m.dark,g,[0,0.4,0]);part(cyl(0.22,0.18),steel,g,[0,0.4,0.2],[PI/2,0,0]);part(cyl(0.16,0.02),X.sky,g,[0,0.4,0.3],[PI/2,0,0],false);box(0.26,0.12,0.2,m.dark,g,[0,0.75,0]);part(cyl(0.06,0.05),m.red,g,[0.34,0.72,0]);box(0.12,0.07,0.02,m.white,g,[-0.34,0.6,0.16],null,false);},
  makan(g){DT.makanan(grp(g,-0.4,0,0.2));SR.tablet(grp(g,0.4,0,-0.1));},
  iklan(g){hp(g,1,b=>{box(0.44,0.44,0.04,m.yellow,b,[0,0.1,0.07],null,false);box(0.3,0.12,0.05,m.green,b,[0,-0.28,0.07],null,false);const s=silang(b,0.17,0.27,0.1,0.2);s.children.forEach(c=>{c.material=m.dark;});});}
};

const rahasia=()=>[L('Belum tepat. Kalau orang asing tahu ini, apakah kamu masih aman?','Not quite. If a stranger knew this, would you still be safe?'),L('Kata sandi itu mudah ditebak. Cari yang panjang dan bercampur huruf, angka, serta tanda.','That password is easy to guess. Look for a long one that mixes letters, numbers and signs.'),L('Itu belum aman. Kalau ragu, selalu bertanya kepada orang tua.','That is not safe yet. If you are not sure, always ask your parents.')];
const fakta=()=>[L('Yang itu sama saja. Bandingkan lagi kedua fotonya.','That one is the same. Compare the two photos again.'),L('Belum tepat. Apa yang membuat berita ini mencurigakan?','Not quite. What makes this news suspicious?'),L('Belum tepat. Setiap orang meneruskan lagi, jadi jumlahnya dikali terus.','Not quite. Everybody passes it on again, so you keep multiplying.')];
const gawai=()=>[L('Belum tepat. Jumlahkan dulu semua menitnya, lalu bandingkan dengan batasnya.','Not quite. Add up all the minutes first, then compare them with the limit.'),L('Itu masih memakai layar. Cari kegiatan yang lain.','That still uses a screen. Look for something else.'),L('Belum tepat. Pilih yang sehat dan sopan.','Not quite. Choose what is healthy and polite.')];

K.addPack({
  units:[{id:'u22',premium:true,title:{id:'Aman di Dunia Digital',en:'Safe in the Digital World'},color:CO,shade:SH}],
  episodes:[
  /* ---- private things ---- */
  {
    id:'dig1',unit:'u22',no:55,says:rahasia,
    title:{id:'Jaga Rahasiamu',en:'Keep It Private'},color:CO,shade:SH,icon:'lock',
    blurb:{id:'Di kamar: simpan data pribadi di brankas, pilih kata sandi yang kuat, dan hadapi orang asing',en:'In your room: lock away private things, choose strong passwords and know what to do with strangers'},time:200,max:390,
    goal:{id:'Tidak semua hal boleh dibagikan di internet! Simpan yang rahasia di brankas, pilih kata sandi yang kuat, lalu jaga dirimu dari orang asing.',
          en:'You should not share everything on the internet! Lock the private things away, choose a strong password, then keep yourself safe from strangers.'},
    how:{id:'Ketuk brankas atau papan · ketuk gembok dengan kata sandi terkuat · pilih tindakan yang aman · salah mengurangi 15 poin',en:'Tap the safe or the board · tap the padlock with the strongest password · choose what is safe · a mistake costs 15 points'},
    build(G,R){
      const U=T.rumah(R),tl=tall();U.quilt.rotation.y=0;U.quilt.position.z=0;U.lump.visible=false;U.pillow.position.set(-0.9,0.5,0);U.pillow.rotation.y=0;U.view(tl?2.4:3.4,0.6,1.9);
      G.say(L('Bu Guru: "Data pribadi itu seperti kunci rumah. Jangan diberikan kepada sembarang orang!"','Teacher: "Your private details are like the key to your house. Do not give them to just anybody!"'));
      G.task('data',L('Pilah 8 data','Sort 8 pieces of information'),8,13);
      G.task('sandi',L('Pilih 3 kata sandi terkuat','Choose the 3 strongest passwords'),3,25);
      G.task('jaga',L('Pilih 4 tindakan yang aman','Choose 4 safe actions'),4,20);
      const card=U.card('');let phase='',n=0,now=null;const kp=simpan(U),me=player(U,tl?-1.8:-2.7,-1.4,0.5);kid(U,'guruP',tl?1.8:2.8,-1.5,-0.5);
      /* part 1: the safe and the notice board */
      const ND={sandi:L('Kata sandi','Your password'),alamat:L('Alamat rumah','Your home address'),telepon:L('Nomor telepon','Your phone number'),sekolah:L('Nama sekolah dan jam pulang','Your school and when you go home'),kode:L('Kode rahasia dari SMS','A secret code from a text message'),warna:L('Warna kesukaan','Your favourite colour'),hobi:L('Hobi','Your hobby'),makanan:L('Makanan kesukaan','Your favourite food'),bacaan:L('Buku kesukaan','Your favourite book'),hewan:L('Hewan kesukaan','Your favourite animal')},ds=digital.data();
      const bk=kp.keep(put(U,new THREE.Group(),tl?-1.05:-1.3,0,-0.2)),pp=kp.keep(put(U,new THREE.Group(),tl?1.05:1.3,0,-0.2));
      box(1.15,1.15,0.8,m.grey,bk,[0,0.62,0]);box(1.0,1.0,0.02,m.dark,bk,[0,0.62,0.405],null,false);const dr=grp(bk,-0.48,0.62,0.42);box(0.96,0.96,0.08,steel,dr,[0.48,0,0]);part(new THREE.TorusGeometry(0.17,0.03,8,30),m.gold,dr,[0.52,0,0.07]);for(let i=0;i<3;i++)box(0.38,0.035,0.035,m.gold,dr,[0.52,0,0.07],[0,0,i*PI/3]);for(const x of [-0.42,0.42])box(0.16,0.08,0.6,m.dark,bk,[x,0.04,0]);
      box(1.35,0.95,0.07,m.wood,pp,[0,0.85,0]);box(1.22,0.82,0.02,krem,pp,[0,0.85,0.045],null,false);for(const s of [-1,1])box(0.07,1.35,0.07,m.woodD,pp,[s*0.55,0.65,-0.05]);for(const [x,y,c] of [[-0.35,1.02,m.yellow],[0.05,0.72,m.aqua],[0.4,1.0,m.pink]])box(0.28,0.28,0.015,c,pp,[x,y,0.06],[0,0,x*0.2],false);
      for(const [g,j,t] of [[bk,'RAHASIA',L('Rahasia','Private')],[pp,'BOLEH',L('Boleh dibagikan','Fine to share')]]){touch(g,[1.5,1.6,1.2],[0,0.75,0]);kp.keep(U.tag(grp(g,0,0,0.5),t,{dy:0,below:true,color:CO}));g.userData.tap=()=>simpanke(j,g);}
      function p1(){phase='data';const id=ds[n];card.title(L(`Rahasia atau boleh? ${n+1} dari 8`,`Private or not? ${n+1} of 8`));card.set(big(ND[id],17)+para(L('Simpan di brankas atau tempel di papan?','Into the safe or onto the board?'),'margin:0;text-align:center'));card.fold(false);if(now)gone(U,now);now=panggung(U,0,1.75,0.72);const h=grp(now,0,0.08,0,-0.2);DT[id](h);now.userData.h=h;U.hop(h,0.2);}
      function simpanke(j,g){if(!G.running||phase!=='data')return;const id=ds[n],w=V(g.position.x,1.9,g.position.z);if(!digital[j].includes(id)){U.wrong(G,15,w);G.say(rahasia()[0]);U.hop(g,0.08,240);return;}
        phase='';const h=now.userData.h,a=v3(0,0.08,1.75),e=v3(g.position.x,0.65,g.position.z+0.3);now.remove(h);U.W.add(h);h.position.copy(a);K.sfx('pick');if(g===bk)K.tween(260,k=>{dr.rotation.y=-1.5*k;});K.tween(520,k=>{h.position.lerpVectors(a,e,k);h.position.y+=Math.sin(k*PI)*0.8;h.scale.setScalar(1-k*0.75);}).then(()=>{gone(U,h);if(!U.alive())return;K.sfx('drop');if(g===bk)K.tween(260,k=>{dr.rotation.y=-1.5*(1-k);});else U.hop(g,0.1,240);});
        G.done('data',w);n++;U.after(1100,()=>{if(n<8)p1();else{kp.clear();gone(U,now);now=null;n=0;p2();}});}
      /* part 2: three padlocks */
      const ps=digital.sandi(),NY={panjang:L('Panjang, 12 huruf atau lebih','Long: 12 characters or more'),besar:L('Ada huruf besar','Has capital letters'),kecil:L('Ada huruf kecil','Has small letters'),angka:L('Ada angka','Has numbers'),tanda:L('Ada tanda, misalnya ! atau #','Has a sign such as ! or #')};
      const syarat=s=>`<ul>${Object.entries(digital.SYARAT).map(([k,f])=>`<li class="${s&&f(s)?'ok':''}"><b>${s&&f(s)?'✓':'•'}</b><span>${esc(NY[k])}</span></li>`).join('')}</ul>`;
      function p2(){phase='sandi';kp.clear();card.title(L(`Kata sandi terkuat ${n+1} dari 3`,`Strongest password ${n+1} of 3`));card.set(syarat(null)+para(L('Ketuk gembok yang paling sulit dibuka orang lain.','Tap the padlock that is hardest for others to open.'),'margin:8px 0 0'));card.el.classList.add('tall');card.fold(false);
        T.alat.shuffle(ps[n]).forEach((s,i)=>{const [x,z]=tl?[[-0.75,-0.35],[0.75,0.65],[-0.75,1.65]][i]:[(i-1)*2.0,0.6],g=kp.keep(panggung(U,x,z,0.62)),h=grp(g,0,0.08,0),k=gembok(h,[m.gold,steel,m.orange][i]);touch(g,[1.6,1.2,1.2],[0,0.5,0]);const tg=kp.keep(U.tag(g,s,{dy:1.05,cls:'q'}));tg.el.dir='ltr';g.userData.tap=()=>pilih(s,g,k);});}
      function pilih(s,g,k){if(!G.running||phase!=='sandi')return;const w=V(g.position.x,1.9,g.position.z);if(s!==ps[n][0]){U.wrong(G,15,w);G.say(rahasia()[1]);const b=k.userData.b;K.tween(300,t=>{b.position.y=0.6+Math.sin(t*PI)*0.16;});return;}
        phase='';G.done('sandi',w);g.userData.alas.material.color.setHex(0x8fdca6);U.hop(g,0.3);card.set(syarat(s));n++;U.after(2600,()=>{if(n<3)p2();else{kp.clear();card.el.classList.remove('tall');q3.show();}});}
      /* part 3 */
      const QJ={teman:[L('Sahabatmu meminta kata sandi akun gimmu. Apa yang kamu lakukan?','Your best friend asks for the password of your game. What do you do?'),L('Menolak dengan sopan','Say no politely'),L('Memberikannya karena dia sahabat','Give it, because it is your best friend'),L('Menuliskannya di grup obrolan','Write it in the group chat')],
        asing:[L('Orang yang hanya kamu kenal di gim mengajakmu bertemu. Apa yang kamu lakukan?','Somebody you only know from a game wants to meet you. What do you do?'),L('Tidak mau dan memberi tahu orang tua','Say no and tell your parents'),L('Pergi sendiri diam-diam','Go there alone in secret'),L('Mengirim alamat rumah','Send your home address')],
        otp:[L('Seseorang menelepon dan meminta kode rahasia dari SMS. Apa yang kamu lakukan?','Somebody calls and asks for the secret code from a text message. What do you do?'),L('Menutup telepon dan memberi tahu orang tua','Hang up and tell your parents'),L('Membacakan kodenya','Read out the code'),L('Meminta dia menelepon lagi nanti','Ask to be called again later')],
        lokasi:[L('Sebuah gim ingin mengetahui lokasimu. Apa yang kamu lakukan?','A game wants to know where you are. What do you do?'),L('Bertanya kepada orang tua dulu','Ask your parents first'),L('Langsung menekan "Izinkan"','Press "Allow" at once'),L('Menulis alamatmu di gim','Type your address into the game')],
        pinjam:[L('Kamu selesai memakai komputer sekolah. Apa yang harus kamu lakukan?','You have finished using a school computer. What should you do?'),L('Keluar dari akunmu','Log out of your account'),L('Membiarkan akunmu terbuka','Leave your account open'),L('Menyimpan kata sandi di komputer itu','Save your password on that computer')]};
      const q3=quiz(U,G,card,{list:digital.jaga().map(id=>({id,opsi:QJ[id].slice(1)})),task:'jaga',title:i=>L(`Jaga dirimu ${i+1} dari 4`,`Stay safe ${i+1} of 4`),hint:()=>rahasia()[2],body:q=>para(QJ[q.id][0],'margin:0'),show:q=>{if(now)gone(U,now);now=panggung(U,0,0.6,1.1);const h=grp(now,0,0.08,0,-0.2);JG[q.id](h);h.scale.setScalar(1.1);U.hop(h,0.2);},pos:()=>V(0,2,0.6),next:()=>wave(U,me)});
      p1();
    }
  },
  /* ---- facts ---- */
  {
    id:'dig2',unit:'u22',no:56,says:fakta,
    title:{id:'Cek Dulu Faktanya',en:'Check the Facts First'},color:CO,shade:SH,icon:'search',
    blurb:{id:'Di perpustakaan: temukan bagian foto yang diedit, kenali tanda hoaks, dan hitung pesan berantai',en:'In the library: find what was edited in a photo, spot the signs of fake news and count a chain message'},time:220,max:380,
    goal:{id:'Tidak semua yang ada di internet itu benar! Temukan foto yang diedit, kenali tanda berita bohong, lalu lihat betapa cepatnya hoaks menyebar.',
          en:'Not everything on the internet is true! Find what was changed in the photo, spot the signs of fake news, then see how fast it spreads.'},
    how:{id:'Bandingkan dua foto, ketuk yang berbeda · pilih tanda hoaks · hitung penerima pesan · salah mengurangi 15 poin',en:'Compare two photos and tap what is different · choose the sign of fake news · count who gets the message · a mistake costs 15 points'},
    build(G,R){
      const U=T.perpus(R),tl=tall();U.view(tl?2.2:3.4,0.6,1.9);const v=K.view,phi0=v.phi,r0=v.r;
      G.say(L('Pak Guru: "Foto pun bisa diubah dengan komputer. Jadi, jangan langsung percaya!"','Teacher: "Even a photo can be changed with a computer. So do not believe it at once!"'));
      G.task('beda',L('Temukan 6 bagian yang diedit','Find 6 edited things'),6,13);
      G.task('hoaks',L('Kenali 4 tanda hoaks','Spot 4 signs of fake news'),4,22);
      G.task('rantai',L('Hitung 3 pesan berantai','Work out 3 chain messages'),3,28);
      const card=U.card('');let phase='',n=0,now=null,sisa=0;const kp=simpan(U),me=player(U,tl?-1.7:-2.9,-1.6,0.5),guru=kid(U,'guruL',tl?1.7:2.9,-1.7,-0.5);
      /* part 1: the photo and its edited twin */
      const fs=[digital.foto(),digital.foto()];
      function p1(){phase='beda';kp.clear();me.visible=guru.visible=false;v.phi=tl?0.6:0.68;if(!tl)v.r=r0*0.84;const f=fs[n];sisa=f.beda.length;card.title(L(`Foto ${n+1} dari 2`,`Photo ${n+1} of 2`));card.set(para(L('Ada 3 bagian yang diubah di foto editan. Ketuk ketiganya!','Three things were changed in the edited photo. Tap all three!'),'margin:0'));card.fold(false);
        [[f.asli,L('Foto asli','Original'),0],[f.edit,L('Foto editan','Edited'),1]].forEach(([isi,t,e])=>{const [x,z]=tl?[0,e?1.75:-0.75]:[(e?1:-1)*1.55,0.5],b=kp.keep(put(U,new THREE.Group(),x,0,z));box(2.7,0.08,tl?2.15:2.6,m.white,b,[0,0.04,0]);box(2.5,0.02,tl?1.95:2.4,m.green,b,[0,0.085,0],null,false);
          kp.keep(U.tag(grp(b,0,0,tl?-1.05:-1.3),t,{dy:0.12,color:e?'#d7262e':'#2f9e5b'}));
          isi.forEach((o,i)=>{const g=grp(b,(i%3-1)*0.82,0.09,(Math.floor(i/3)-1)*(tl?0.62:0.76));if(o){const h=grp(g);FO[o.j](h,WM[o.w]);h.scale.setScalar(o.s*(tl?1.05:1.2));}if(!e||!o)return;touch(g,[0.78,0.6,tl?0.6:0.74],[0,0.25,0]);g.userData.tap=()=>cek(i,g,f);});});}
      function cek(i,g,f){if(!G.running||phase!=='beda'||g.userData.set)return;const p=g.getWorldPosition(v3(0,0,0)),w=V(p.x,1.1,p.z);if(!f.beda.includes(i)){U.wrong(G,15,w);G.say(fakta()[0]);return;}
        g.userData.set=true;part(new THREE.TorusGeometry(0.36,0.035,10,40),m.red,g,[0,0.03,0],[PI/2,0,0],false);U.hop(g,0.2);G.done('beda',w);if(!--sisa){phase='';n++;U.after(1800,()=>{if(n<2)p1();else{kp.clear();v.phi=phi0;v.r=r0;me.visible=guru.visible=true;q2.show();}});}}
      /* part 2 */
      const BR={sebar:['“'+L('SEBARKAN SEKARANG! Besok semua sekolah libur satu tahun!','SHARE THIS NOW! From tomorrow all schools are closed for a year!')+'”',L('Menyuruh orang cepat-cepat menyebarkannya','It tells people to pass it on quickly'),L('Bercerita tentang sekolah','It is about schools'),L('Tulisannya pendek','It is short')],
        lama:['“'+L('Banjir besar hari ini!','Big flood today!')+'” '+L('Fotonya ternyata diambil sepuluh tahun yang lalu.','The photo turns out to be ten years old.'),L('Fotonya foto lama','It uses an old photo'),L('Ada fotonya','It has a photo'),L('Beritanya tentang hujan','The news is about rain')],
        ajaib:['“'+L('Minum ramuan ini, semua penyakit sembuh dalam satu menit!','Drink this potion and every illness is gone in one minute!')+'”',L('Janjinya tidak masuk akal','The promise makes no sense'),L('Bercerita tentang kesehatan','It is about health'),L('Memakai kata "minum"','It uses the word "drink"')],
        kata:['“'+L('Kata seseorang, ada buaya di kolam sekolah.','Somebody said there is a crocodile in the school pond.')+'”',L('Tidak jelas siapa sumbernya','Nobody knows who said it'),L('Bercerita tentang hewan','It is about an animal'),L('Kalimatnya tidak panjang','The sentence is not long')],
        gratis:['“'+L('Klik di sini! Seribu ponsel gratis untuk yang tercepat!','Click here! A thousand free phones for the fastest!')+'”',L('Memancing orang supaya mengeklik','It tries to make people click'),L('Menyebut sebuah angka','It has a number in it'),L('Bercerita tentang ponsel','It is about phones')]};
      const q2=quiz(U,G,card,{list:digital.hoaks().map(id=>({id,opsi:BR[id].slice(1)})),task:'hoaks',title:i=>L(`Tanda hoaks ${i+1} dari 4`,`Fake news ${i+1} of 4`),hint:()=>fakta()[1],body:q=>para(BR[q.id][0],'background:#fff3cf;border-radius:10px;padding:8px 10px')+para(L('Apa tandanya bahwa ini bisa jadi bohong?','What tells you that this may be fake?'),'margin:0;font-weight:900'),show:q=>{if(now)gone(U,now);now=panggung(U,0,0.6,1.1);const h=grp(now,0,0.08,0,-0.2);HX[q.id](h);h.scale.setScalar(1.1);U.hop(h,0.2);},pos:()=>V(0,2,0.6),next:()=>{gone(U,now);now=null;v.phi=tl?0.6:0.7;me.visible=guru.visible=false;q3.show();}});
      /* part 3: everybody passes it on */
      let ps=null;const baris=(q,b)=>{const j=q.k**b,w=tl?3.9:5.2,z=-0.9+b*(3.1/q.r),s=Math.min(0.2,w/j*0.36);for(let i=0;i<j;i++){const x=(i-(j-1)/2)*(w/Math.max(j,3)),o=grp(ps,x,0,z);part(cyl(s*0.55,s*1.5,s*0.9,16),b===q.r?m.red:b?m.orange:m.purple,o,[0,s*0.75,0]);part(ball(s*0.62,16,12),krem,o,[0,s*1.95,0]);
          if(b){const px=(Math.floor(i/q.k)-(j/q.k-1)/2)*(w/Math.max(j/q.k,3)),dz=-3.1/q.r,l=Math.hypot(px-x,dz);box(0.025,0.012,l,m.grey,ps,[(px+x)/2,0.012,z+dz/2],[0,Math.atan2(px-x,dz),0],false);}}};
      const q3=quiz(U,G,card,{list:digital.rantai(),task:'rantai',basis:28,title:i=>L(`Pesan berantai ${i+1} dari 3`,`Chain message ${i+1} of 3`),hint:()=>fakta()[2],
        body:q=>para(L(`Setiap penerima meneruskan pesan kepada ${q.k} orang baru.`,`Everybody who gets the message passes it on to ${q.k} new people.`))+para(L(`Berapa orang baru yang menerimanya pada putaran ke-${q.r}?`,`How many new people get it in round ${q.r}?`),'margin:0;font-weight:900'),
        show:q=>{if(ps)gone(U,ps);ps=put(U,new THREE.Group(),0,0,0.3);for(let b=0;b<q.r;b++)baris(q,b);},right:q=>{K.sfx('drop');baris(q,q.r);card.set(big(Array(q.r).fill(q.k).join(' × ')+' = '+q.n,22)+para(L('Hoaks menyebar sangat cepat. Berhentilah di kamu!','Fake news spreads very fast. Let it stop with you!'),'margin:0;text-align:center'));},pos:()=>V(0,1.6,0.6),gap:3200,next:()=>{gone(U,ps);v.phi=phi0;me.visible=true;me.position.set(0,0,0.4);wave(U,me);}});
      p1();
    }
  },
  /* ---- screen time ---- */
  {
    id:'dig3',unit:'u22',no:57,says:gawai,
    title:{id:'Bijak Memakai Gawai',en:'Wise with Screens'},color:CO,shade:SH,icon:'toggle',
    blurb:{id:'Di rumah: hitung waktu layar, cari kegiatan seru tanpa gawai, dan pilih kebiasaan yang sehat',en:'At home: add up your screen time, find fun without a screen and choose healthy habits'},time:200,max:390,
    goal:{id:'Gawai itu berguna kalau dipakai dengan bijak! Hitung waktu layarmu, temukan kegiatan seru tanpa layar, lalu pilih kebiasaan yang sehat dan sopan.',
          en:'Screens are useful if you use them wisely! Work out your screen time, find things to do without a screen, then choose healthy and polite habits.'},
    how:{id:'Hitung menitnya · ketuk kegiatan tanpa layar · pilih kebiasaan terbaik · salah mengurangi 15 poin',en:'Add up the minutes · tap what you can do without a screen · choose the best habit · a mistake costs 15 points'},
    build(G,R){
      const U=T.keluarga(R),tl=tall();U.bantal.visible=false;U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Bu Guru: "Layar bisa dimatikan, tetapi waktu tidak bisa diulang. Pakailah secukupnya!"','Teacher: "You can switch off a screen, but you cannot get your time back. Use just enough!"'));
      G.task('layar',L('Hitung 3 waktu layar','Work out 3 screen times'),3,28);
      G.task('seru',L('Cari 5 kegiatan tanpa layar','Find 5 things to do without a screen'),5,14);
      G.task('bijak',L('Pilih 5 kebiasaan baik','Choose 5 good habits'),5,20);
      const card=U.card('');let now=null;const me=player(U,tl?-1.8:-2.9,tl?-1.85:-1.5,0.5);kid(U,'guruP',tl?1.8:2.9,tl?-1.95:-1.6,-0.5);
      /* part 1: a tower of minutes with a red line */
      const NG=[L('Menonton video','Watching videos'),L('Bermain gim','Playing games'),L('Mengobrol','Chatting')],CG=[m.blue,m.orange,m.green],H=0.026;let tw=null;
      const q1=quiz(U,G,card,{list:digital.layar(),task:'layar',basis:28,title:i=>L(`Waktu layar ${i+1} dari 3`,`Screen time ${i+1} of 3`),hint:()=>gawai()[0],
        body:q=>`<ul>${q.a.map((a,i)=>`<li><b>${i+1}</b><span>${esc(L(`${NG[i]}: ${a} menit`,`${NG[i]}: ${a} minutes`))}</span></li>`).join('')}</ul>`+para(q.lewat?L(`Batasnya ${q.batas} menit sehari. Berapa menit kelebihannya?`,`The limit is ${q.batas} minutes a day. How many minutes too many is that?`):L(`Batasnya ${q.batas} menit sehari. Berapa menit lagi sisanya?`,`The limit is ${q.batas} minutes a day. How many minutes are left?`),'margin:8px 0 0;font-weight:900'),
        show:q=>{if(tw){tw.userData.g.remove();gone(U,tw);}tw=panggung(U,0,0.5,0.95);const t=grp(tw,0,0.08,0);for(const s of [-1,1])box(0.05,q.batas*H+0.5,0.05,steel,t,[s*0.62,(q.batas*H+0.5)/2,0]);box(1.45,0.05,0.09,m.red,t,[0,q.batas*H,0.02],null,false);tw.userData.g=U.tag(grp(t,0.75,q.batas*H,0),L(`Batas: ${q.batas} menit`,`Limit: ${q.batas} minutes`),{dy:0.08,color:'#d7262e'});let y=0;q.a.forEach((a,i)=>{const h=a*H,y0=y;y+=h;const b=box(1.0,h-0.015,0.6,CG[i],t,[0,y0+h/2,0]);b.scale.y=0.05;U.after(200+i*330,()=>{K.sfx('drop');K.tween(260,k=>{b.scale.y=0.05+0.95*k;});});});},
        right:q=>card.set(big(q.a.join(' + ')+' = '+q.a.reduce((x,y)=>x+y,0),22)+para(q.lewat?L(`Lebih ${q.n} menit. Waktunya mematikan layar!`,`${q.n} minutes too many. Time to switch off!`):L(`Masih ada ${q.n} menit.`,`There are ${q.n} minutes left.`),'margin:0;text-align:center')),pos:()=>V(0,2.2,0.5),gap:2400,next:()=>{tw.userData.g.remove();gone(U,tw);p2();}});
      /* part 2 */
      const NS={bola:L('Bermain bola','Playing ball'),buku:L('Membaca buku','Reading a book'),lukis:L('Melukis','Painting'),kebun:L('Berkebun','Gardening'),masak:L('Membantu memasak','Helping to cook'),balok:L('Menyusun balok','Building with blocks'),tablet:L('Tablet','Tablet'),tv:L('Televisi','Television'),konsol:L('Konsol gim','Game console')};
      function p2(){card.title(L('Seru tanpa layar','Fun without a screen'));card.set(para(L('Ketuk 5 kegiatan yang tidak memakai layar.','Tap the 5 things you can do without a screen.'),'margin:0'));card.fold(false);
        cari(U,G,{ids:digital.seru(),benar:id=>digital.SERU.includes(id),nama:NS,model:SR,task:'seru',color:CO,hint:()=>gawai()[1],next:()=>q3.show()});}
      /* part 3 */
      const QB={mata:[L('Kamu sudah 20 menit menatap layar. Apa yang baik untuk matamu?','You have been looking at a screen for 20 minutes. What is good for your eyes?'),L('Melihat benda yang jauh sebentar','Look at something far away for a moment'),L('Mendekatkan layar ke mata','Hold the screen closer to your eyes'),L('Mematikan lampu kamar','Switch off the light in the room')],
        malam:[L('Sebentar lagi waktunya tidur. Di mana sebaiknya ponsel disimpan?','It is almost bedtime. Where should the phone be?'),L('Di luar kamar tidur','Outside the bedroom'),L('Di bawah bantal','Under your pillow'),L('Di tangan sampai tertidur','In your hand until you fall asleep')],
        komentar:[L('Ada komentar kasar di bawah gambarmu. Apa yang kamu lakukan?','There is a rude comment under your drawing. What do you do?'),L('Tidak membalas dan memberi tahu orang tua','Do not answer and tell your parents'),L('Membalas dengan lebih kasar','Answer with something ruder'),L('Mengajak teman menyerangnya','Get your friends to attack back')],
        foto:[L('Kamu ingin mengunggah foto bersama temanmu. Apa yang harus dilakukan dulu?','You want to post a photo with your friend. What must you do first?'),L('Meminta izin temanmu dan orang tua','Ask your friend and your parents'),L('Langsung mengunggahnya','Post it at once'),L('Menulis alamat temanmu','Write down your friend\'s address')],
        makan:[L('Saat makan bersama keluarga, apa yang sebaiknya dilakukan dengan gawai?','What should you do with your screen while eating with your family?'),L('Menyimpannya dan mengobrol','Put it away and talk together'),L('Menonton sambil makan','Watch while you eat'),L('Bermain gim di bawah meja','Play a game under the table')],
        iklan:[L('Muncul iklan dengan tombol "Beli" di tengah gim. Apa yang kamu lakukan?','An advert with a "Buy" button pops up in your game. What do you do?'),L('Menutupnya atau bertanya kepada orang tua','Close it or ask your parents'),L('Menekan tombol itu','Press the button'),L('Mengisi nomor kartu Ayah','Type in your father\'s card number')]};
      const q3=quiz(U,G,card,{list:digital.bijak().map(id=>({id,opsi:QB[id].slice(1)})),task:'bijak',title:i=>L(`Kebiasaan baik ${i+1} dari 5`,`Good habit ${i+1} of 5`),hint:()=>gawai()[2],body:q=>para(QB[q.id][0],'margin:0'),show:q=>{if(now)gone(U,now);now=panggung(U,0,0.6,1.15);const h=grp(now,0,0.08,0,-0.2);BJ[q.id](h);h.scale.setScalar(1.05);U.hop(h,0.2);},pos:()=>V(0,2,0.6),next:()=>wave(U,me)});
      q1.show();
    }
  }]
});
})();
