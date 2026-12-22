/* Episode pack: Unit "Lingkungan & Alam" (alm1-alm3): rubbish and recycling, water and forests, staying safe in a disaster.
   Needs tempat.js listed before it in index.json. Nothing in it belongs to one country: it is the same in every language.
   Everything is picked at random by K.alam, plain data without 3D, checked by test/alam.mjs. */
(function(){
const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};

const alam={
  // --- three bins ---
  BAK:['busuk','ulang','bahaya'],
  SAMPAH:{pisang:'busuk',daun:'busuk',apel:'busuk',botol:'ulang',kaleng:'ulang',kardus:'ulang',baterai:'bahaya',lampu:'bahaya',semprot:'bahaya'},
  sampah:()=>shuffle(Object.keys(alam.SAMPAH)).slice(0,8),
  // from the quickest to the slowest to break down
  URAI:['kulit','kaus','kaleng2','kaca'],
  // --- reduce, reuse, recycle ---
  R3:{tolak:'kurangi',perlu:'kurangi',stoples:'pakai',baju:'pakai',kertas:'olah',benang:'olah'},CARA:['kurangi','pakai','olah'],
  r3(){for(;;){const a=shuffle(Object.keys(alam.R3)).slice(0,4);if(new Set(a.map(x=>alam.R3[x])).size===3)return a.map(id=>({id,opsi:[alam.R3[id],...alam.CARA.filter(c=>c!==alam.R3[id])]}));}},
  // --- a water filter, from the bottom up ---
  SARING:['kapas','arang','pasir','kerikil'],
  // --- trees that need room: one in every row and column, and no two touch, not even at the corners. p[row]=column ---
  tata(n){const out=[];(function go(p){if(p.length===n){out.push(p);return;}for(let c=0;c<n;c++)if(!p.includes(c)&&(!p.length||Math.abs(p[p.length-1]-c)>1))go([...p,c]);})([]);return out;},
  hutan:()=>[4,5,5].map(n=>{const semua=alam.tata(n);for(;;){const p=pick(semua),b=shuffle(p.map((_,i)=>i)).slice(0,n===4?1:2);const c=semua.filter(q=>b.every(r=>q[r]===p[r]));if(c.length===1&&(n===4||semua.filter(q=>q[b[0]]===p[b[0]]).length>1))return {n,p,beri:b};}}),
  SEBAB:['gundul','sungai','sikat','akar','asap'],
  sebab:()=>shuffle(alam.SEBAB).slice(0,4),
  // --- an emergency bag ---
  PERLU:['air','senter','obat','peluit','makanan','selimut'],TIDAK:['tv','robot','kursi','pot'],
  tas:()=>shuffle([...shuffle(alam.PERLU).slice(0,5),...shuffle(alam.TIDAK).slice(0,3)]),
  // --- the way to the meeting point: 5 columns, 4 rows; bahaya {cell: kind}; no more steps than `batas` ---
  KOL:5,BAR:4,ANC:['air','pohon','api'],
  tetangga(i){const x=i%5,y=Math.floor(i/5),o=[];if(x>0)o.push(i-1);if(x<4)o.push(i+1);if(y>0)o.push(i-5);if(y<3)o.push(i+5);return o;},
  // how many steps from every cell to `ke`; cells that cannot get there are missing
  jauh(p){const d={[p.ke]:0};let q=[p.ke];while(q.length){const nx=[];for(const i of q)for(const j of alam.tetangga(i))if(!(j in d)&&!p.bahaya[j]){d[j]=d[i]+1;nx.push(j);}q=nx;}return d;},
  jalur:()=>[[4,5],[6,7],[7,9]].map(([lo,hi],no)=>{for(;;){const s=shuffle(Array.from({length:20},(_,i)=>i)),p={dari:15+rnd(5),ke:rnd(5),bahaya:{}};s.filter(i=>i!==p.dari&&i!==p.ke).slice(0,5+no).forEach((i,k)=>{p.bahaya[i]=alam.ANC[k%3];});
    const d=alam.jauh(p)[p.dari];if(d>=lo&&d<=hi)return {...p,batas:d};}}),
  SIAGA:['asapapi','laut','arus','abu','telepon'],
  siaga:()=>shuffle(alam.SIAGA).slice(0,4)
};
K.alam=alam;
if(!K.kit||!K.tempat)return; // plain data only (tests)

const {P,m,PI,V}=K.kit,L=K.kit.L||((id)=>id),T=K.tempat,{box,part,ell,lathe,M}=K,esc=T.esc,X=T.mat;
const {put,grp,kid,me:player,wave,para,big,touch,cyl,ball,cone,quiz,gone,panggung,simpan,kisi,urut,cari}=T.alat;
const CO='#4b8b2b',SH='#315e1a',v3=(x,y,z)=>new THREE.Vector3(x,y,z),tall=()=>K.camera.aspect<0.9;
const glow=(c,o=1)=>new THREE.MeshBasicMaterial({color:c,toneMapped:false,transparent:o<1,opacity:o,depthWrite:o===1,side:THREE.DoubleSide});
const steel=M(0xaab3bc,{rough:0.35}),arangM=M(0x2f3236),pasirM=M(0xe3c78d),kotor=M(0x8a6a3f,{opacity:0.85}),jernih=M(0x7fd0ef,{opacity:0.75}),bening=M(0xe6f3f7,{opacity:0.3}),krem=M(0xf1dfbd),asap=glow(0x8d949c,0.55);

/* ---------- rubbish ---------- */
const besar=(f,s)=>g=>{const o=f();o.scale.setScalar(s);g.add(o);};
const SM={
  pisang(g){besar(T.items.peel,2.4)(g);},
  daun(g){for(const [x,z,r,c] of [[-0.25,0.05,0.4,m.orange],[0.22,0.15,2.1,X.leaf2],[0.02,-0.22,1.2,m.woodD]]){part(ell(0.24,0.02,0.13),c,g,[x,0.05,z],[0.1,r,0.1]);const s=grp(g,x,0.07,z,r);box(0.44,0.012,0.02,m.wood,s,null,null,false);}},
  apel(g){part(ell(0.13,0.22,0.13),krem,g,[0,0.28,0]);for(const y of [0.08,0.48])part(ell(0.24,0.1,0.24),m.red,g,[0,y,0]);part(cyl(0.018,0.14),m.woodD,g,[0,0.62,0]);},
  botol(g){besar(T.items.bottle,2.2)(g);},
  kaleng(g){part(cyl(0.22,0.6),m.red,g,[0,0.31,0]);part(cyl(0.225,0.14),m.white,g,[0,0.33,0],null,false);for(const y of [0.02,0.62])part(cyl(0.2,0.04),steel,g,[0,y,0]);part(new THREE.TorusGeometry(0.05,0.015,6,16),steel,g,[0.05,0.65,0],[PI/2,0,0]);},
  kardus(g){const c=P.carton(0.75,0.5,0.55);g.add(c);},
  baterai(g){for(const s of [-1,1]){const b=grp(g,s*0.2,0,s*0.08);part(cyl(0.14,0.5),m.dark,b,[0,0.25,0]);part(cyl(0.143,0.16),m.orange,b,[0,0.42,0]);part(cyl(0.05,0.06),steel,b,[0,0.53,0]);}},
  lampu(g){part(ball(0.24),M(0xf5f0dc),g,[0,0.52,0]);part(cyl(0.11,0.2,0.09),steel,g,[0,0.22,0]);part(cyl(0.05,0.07),m.dark,g,[0,0.09,0]);part(new THREE.TorusGeometry(0.115,0.012,6,20),m.dark,g,[0,0.22,0],[PI/2,0,0]);},
  semprot(g){part(cyl(0.18,0.6),m.purple,g,[0,0.3,0]);part(cyl(0.183,0.2),m.yellow,g,[0,0.32,0],null,false);part(cone(0.18,0.1,28),steel,g,[0,0.65,0]);part(cyl(0.05,0.1),m.white,g,[0,0.74,0]);}
};
const URM={
  kulit(g){SM.pisang(g);},
  kaus(g){const o=grp(g,0,0.5,0);for(const s of [-1,1]){const k=grp(o,s*0.18,0,s*0.05);part(cyl(0.12,0.55),m.white,k,[0,0.08,0]);part(cyl(0.123,0.1),m.red,k,[0,0.28,0],null,false);part(ell(0.12,0.11,0.23),m.white,k,[0,-0.24,0.1]);part(ell(0.1,0.09,0.09),m.red,k,[0,-0.24,0.25]);}},
  kaleng2(g){SM.kaleng(g);},
  kaca(g){part(lathe([[0,0],[0.2,0],[0.21,0.5],[0.08,0.72],[0.08,0.95],[0.1,0.96],[0,0.96]],28),M(0x4f9f78,{opacity:0.75}),g);part(cyl(0.213,0.22),m.white,g,[0,0.28,0],null,false);}
};
const R3M={
  tolak(g){part(cyl(0.24,0.6,0.18),m.glass,g,[0,0.32,0]);part(cyl(0.21,0.4,0.17),m.orange,g,[0,0.25,0],null,false);part(cyl(0.03,0.9),m.red,g,[0.05,0.62,0],[0,0,-0.2]);const n=grp(g,0.05,0.75,0.3);part(new THREE.TorusGeometry(0.34,0.05,10,36),m.red,n);box(0.62,0.07,0.05,m.red,n,null,[0,0,0.8]);},
  perlu(g){box(0.75,0.6,0.42,m.green,g,[0,0.32,0]);for(const s of [-1,1])part(new THREE.TorusGeometry(0.17,0.025,8,24,PI),m.green,g,[0,0.62,s*0.17]);part(ball(0.13),m.red,g,[-0.18,0.66,0]);part(ell(0.08,0.2,0.08),m.orange,g,[0.12,0.7,0]);},
  stoples(g){part(cyl(0.32,0.6),bening,g,[0,0.31,0]);part(cyl(0.29,0.1),m.red,g,[0,0.66,0]);for(let i=0;i<14;i++)part(cyl(0.07,0.03),[m.red,m.blue,m.yellow,m.green][i%4],g,[Math.cos(i*2.4)*0.17,0.06+i*0.025,Math.sin(i*2.4)*0.17],[0.5*(i%3),0,0.4]);},
  baju(g){const s=T.items.shirt();s.scale.setScalar(1.8);s.position.set(-0.25,0.05,0);g.add(s);const k=T.items.shirt();k.scale.setScalar(1.15);k.position.set(0.5,0.05,0.2);g.add(k);},
  kertas(g){for(let i=0;i<5;i++)box(0.55,0.03,0.75,i%2?krem:m.white,g,[-0.38,0.03+i*0.035,0],[0,i*0.15-0.3,0]);part(cone(0.12,0.25,3),m.green,g,[0.08,0.25,0],[0,0,-PI/2]);box(0.5,0.65,0.08,m.white,g,[0.52,0.35,0]);for(let i=0;i<4;i++)box(0.36,0.02,0.085,m.blue,g,[0.52,0.5-i*0.12,0],null,false);},
  benang(g){SM.botol(grp(g,-0.45,0,0));part(cone(0.12,0.25,3),m.green,g,[-0.02,0.3,0],[0,0,-PI/2]);for(const y of [0.05,0.62])part(cyl(0.25,0.06),m.wood,g,[0.48,y,0]);part(cyl(0.19,0.54),m.aqua,g,[0.48,0.33,0]);for(let i=0;i<6;i++)part(new THREE.TorusGeometry(0.19,0.012,6,28),m.teal,g,[0.48,0.12+i*0.085,0],[PI/2,0.06,0],false);}
};
const FLT={
  kapas(g,s=1){for(const [x,y,z,r] of [[-0.2,0.13,0,0.17],[0.18,0.13,0.05,0.18],[0,0.14,-0.17,0.16],[0,0.24,0.05,0.17],[0,0.12,0.2,0.15]])part(ball(r*s,16,12),m.white,g,[x*s,y*s,z*s]);},
  arang(g){for(const [x,y,z,r] of [[-0.18,0.12,0.05,0.16],[0.18,0.13,0,0.17],[0,0.12,0.2,0.14],[0,0.12,-0.18,0.15],[0.02,0.31,0.02,0.15]])part(new THREE.IcosahedronGeometry(r,0),arangM,g,[x,y,z],[x*4,z*6,0.5]);},
  pasir(g){part(cone(0.4,0.42,30),pasirM,g,[0,0.21,0]);},
  kerikil(g){const c=[X.stone,m.grey,krem];for(let i=0;i<11;i++)part(ell(0.13,0.09,0.11),c[i%3],g,[Math.cos(i*2.4)*(i<7?0.27:0.12),i<7?0.09:0.22,Math.sin(i*2.4)*(i<7?0.27:0.12)],[0,i,0.2]);}
};
const SB={
  gundul(g){part(lathe([[0,0],[0.95,0],[0.6,0.35],[0.2,0.62],[0,0.65]],36),m.woodD,g);for(const [x,y,z] of [[-0.4,0.42,0.3],[0.35,0.42,0.35],[0,0.63,0],[-0.3,0.45,-0.35]]){part(cyl(0.08,0.14,0.1),m.wood,g,[x,y+0.05,z]);part(cyl(0.075,0.01),krem,g,[x,y+0.125,z],null,false);}for(const [x,z] of [[-0.6,0],[0.1,0.2],[0.6,-0.1]])for(let i=0;i<2;i++)part(ell(0.02,0.1,0.02),glow(0x4aa3e0),g,[x+i*0.15,1.15-i*0.2,z],[0,0,0.2],false);part(ell(0.5,0.2,0.3),m.grey,g,[0,1.45,0]);part(ell(0.35,0.2,0.28),m.grey,g,[0.4,1.42,0]);},
  sungai(g){box(1.9,0.1,0.85,X.water,g,[0,0.06,0]);for(const z of [-0.5,0.5])box(1.9,0.18,0.16,m.leaf,g,[0,0.09,z]);const a=grp(g,-0.45,0.1,0.05);a.scale.setScalar(0.75);SM.botol(a);a.rotation.z=1.4;a.position.y=0.25;const b=grp(g,0.15,0.13,-0.1);b.scale.setScalar(0.7);SM.kardus(b);const c=grp(g,0.65,0.25,0.15);c.scale.setScalar(0.7);SM.kaleng(c);c.rotation.z=1.3;},
  sikat(g){part(cyl(0.22,0.5,0.18),m.aqua,g,[-0.3,0.26,0]);const s=grp(g,-0.3,0.65,0);s.rotation.z=-0.3;box(0.07,0.95,0.05,m.blue,s);box(0.08,0.22,0.1,m.white,s,[0,0.36,0.07]);box(0.12,0.6,0.12,m.metal,g,[0.5,0.3,-0.1]);box(0.1,0.1,0.42,m.metal,g,[0.5,0.62,0.05]);part(new THREE.TorusGeometry(0.09,0.03,8,18),m.red,g,[0.5,0.76,-0.02],[PI/2,0,0]);part(cyl(0.035,0.42),X.water,g,[0.5,0.36,0.22],null,false);part(ell(0.28,0.02,0.2),X.water,g,[0.5,0.03,0.25],null,false);},
  akar(g){box(1.7,0.5,0.75,m.woodD,g,[0,0.26,0]);box(1.72,0.07,0.77,m.leaf,g,[0,0.53,0],null,false);part(cyl(0.07,0.5,0.1),X.trunk,g,[0,0.78,0]);for(const [x,y,r] of [[0,1.25,0.35],[-0.25,1.08,0.24],[0.25,1.1,0.25]])part(ell(r,r*0.85,r),m.leaf,g,[x,y,0]);for(const [x,l,a] of [[0,0.4,0],[-0.17,0.42,-0.8],[0.17,0.42,0.8],[-0.33,0.4,-1.2],[0.33,0.4,1.2]])part(cyl(0.028,l,0.012,8),krem,g,[x,0.36-Math.abs(x)*0.15,0.385],[0,0,a],false);for(const [x,y] of [[-0.6,0.2],[-0.42,0.36],[0.55,0.25],[0.68,0.4],[0.1,0.1]])part(ball(0.045,12,8),glow(0x4aa3e0),g,[x,y,0.385],null,false);},
  asap(g){for(const [x,z,r] of [[-0.25,0,0.4],[0.25,0.05,2.6],[0,0.15,1.4]])part(cyl(0.07,0.75),m.woodD,g,[x*0.4,0.1,z],[PI/2,0,r]);for(const [x,h,r] of [[0,0.55,0.19],[-0.2,0.38,0.13],[0.2,0.4,0.14]]){part(cone(r,h,16),glow(0xff8a2a),g,[x,0.12+h/2,0.05],null,false);part(cone(r*0.55,h*0.55,14),glow(0xffdc4a),g,[x,0.14+h*0.28,0.12],null,false);}for(const [x,y,r] of [[0.05,0.95,0.2],[0.22,1.2,0.27],[0,1.45,0.3]])part(ball(r,16,12),asap,g,[x,y,0],null,false);}
};
const TS={
  air(g){SM.botol(g);},
  senter(g){const o=grp(g,0,0.16,0,0.5);part(cyl(0.12,0.6),m.dark,o,[-0.12,0,0],[0,0,PI/2]);part(cyl(0.2,0.22,0.13),m.red,o,[0.28,0,0],[0,0,-PI/2]);part(cyl(0.175,0.02),glow(0xffe680),o,[0.4,0,0],[0,0,PI/2],false);box(0.13,0.05,0.07,m.yellow,o,[-0.1,0.13,0]);},
  obat(g){box(0.8,0.5,0.42,m.white,g,[0,0.27,0]);box(0.26,0.08,0.02,m.red,g,[0,0.27,0.215],null,false);box(0.08,0.26,0.021,m.red,g,[0,0.27,0.215],null,false);part(new THREE.TorusGeometry(0.12,0.03,8,20,PI),m.red,g,[0,0.52,0]);},
  peluit(g){part(cyl(0.22,0.24),m.orange,g,[0.1,0.24,0],[PI/2,0,0]);box(0.5,0.17,0.24,m.orange,g,[-0.2,0.375,0]);box(0.12,0.03,0.17,m.dark,g,[-0.12,0.465,0],null,false);part(new THREE.TorusGeometry(0.24,0.018,8,30),m.blue,g,[0.42,0.1,0.15],[PI/2,0,0]);},
  makanan(g){for(const [x,z,c] of [[-0.22,0,m.green],[0.22,0.05,m.orange]]){part(cyl(0.19,0.36),steel,g,[x,0.19,z]);part(cyl(0.193,0.22),c,g,[x,0.19,z],null,false);}part(cyl(0.19,0.36),steel,g,[0,0.56,0]);part(cyl(0.193,0.22),m.yellow,g,[0,0.56,0],null,false);},
  selimut(g){for(let i=0;i<4;i++)box(0.8-i*0.02,0.11,0.55-i*0.02,i%2?X.quiltD:X.quilt,g,[0,0.06+i*0.115,0]);},
  tv(g){box(1.0,0.62,0.09,m.dark,g,[0,0.5,0]);box(0.9,0.52,0.02,X.sky,g,[0,0.5,0.05],null,false);box(0.1,0.15,0.08,m.dark,g,[0,0.13,0]);box(0.5,0.05,0.28,m.dark,g,[0,0.03,0]);},
  robot(g){besar(T.items.robot,1.8)(g);},
  kursi(g){box(0.55,0.06,0.5,m.wood,g,[0,0.45,0]);box(0.55,0.55,0.06,m.wood,g,[0,0.75,-0.22]);for(const a of [-1,1])for(const b of [-1,1])box(0.06,0.45,0.06,m.woodD,g,[a*0.23,0.22,b*0.2]);},
  pot(g){part(cyl(0.3,0.36,0.22),m.orange,g,[0,0.19,0]);part(cyl(0.27,0.03),m.woodD,g,[0,0.37,0],null,false);for(let i=0;i<5;i++)part(ell(0.07,0.28,0.03),m.leaf,g,[Math.sin(i*1.26)*0.11,0.6,Math.cos(i*1.26)*0.11],[Math.cos(i*1.26)*0.4,0,-Math.sin(i*1.26)*0.4]);}
};
const rumah=(g,x,z,s,mt)=>{const o=grp(g,x,0,z);o.scale.setScalar(s);box(0.8,0.6,0.6,mt,o,[0,0.3,0]);part(cone(0.68,0.42,4),X.roof,o,[0,0.8,0],[0,PI/4,0]);box(0.2,0.36,0.02,m.door,o,[0,0.18,0.31],null,false);return o;};
const SG={
  asapapi(g){box(1.5,1.35,0.06,X.cream,g,[0,0.68,-0.35]);box(0.55,1.05,0.05,m.door,g,[0.35,0.53,-0.31]);for(const [x,y,r] of [[-0.5,1.25,0.28],[-0.1,1.32,0.3],[0.35,1.25,0.3],[0.65,1.1,0.24]])part(ball(r,16,12),asap,g,[x,y,0],null,false);for(let i=0;i<4;i++)part(cone(0.08,0.18,14),m.green,g,[-0.6+i*0.3,0.07,0.3],[0,0,-PI/2]);},
  laut(g){part(lathe([[0,0],[0.7,0],[0.45,0.5],[0.15,0.95],[0,1.0]],30),m.leaf,g,[0.45,0,-0.1]);const w=grp(g,-0.55,0,0.1);for(let i=0;i<3;i++)part(new THREE.TorusGeometry(0.42-i*0.09,0.1,12,26,PI*0.95),i%2?m.white:m.aqua,w,[-0.12+i*0.05,0.1,-0.1+i*0.15],[0,0,-0.25]);part(cone(0.09,0.2,14),m.orange,g,[0.45,1.22,0]);part(cyl(0.035,0.25),m.orange,g,[0.45,1.02,0.02]);},
  arus(g){box(1.9,0.14,0.9,kotor,g,[0,0.1,0]);for(let i=0;i<5;i++)part(ell(0.22,0.02,0.04),m.white,g,[-0.7+i*0.36,0.18,-0.25+(i%3)*0.25],null,false);rumah(g,-0.5,-0.55,0.85,m.yellow);part(cyl(0.05,1.0),X.trunk,g,[0.45,0.24,0.05],[0,0.3,PI/2]);},
  abu(g){part(lathe([[0,0],[0.9,0],[0.4,0.6],[0.2,0.9],[0.13,0.85],[0,0.8]],36),m.woodD,g);part(cyl(0.16,0.05),glow(0xff6a2a),g,[0,0.87,0],null,false);for(const [x,y,r] of [[0,1.1,0.17],[0.15,1.35,0.24],[-0.1,1.55,0.28],[0.3,1.62,0.24]])part(ball(r,16,12),asap,g,[x,y,0],null,false);for(const [x,a] of [[-0.2,0.45],[0.22,-0.4]])part(ell(0.05,0.2,0.03),glow(0xff7a30),g,[x,0.7,0.22],[0.5,0,a],false);},
  telepon(g){box(0.6,1.1,0.09,m.dark,g,[0,0.62,0],[-0.12,0,0]);box(0.52,0.95,0.02,M(0xeaf6ff),g,[0,0.63,0.05],[-0.12,0,0],false);for(let i=0;i<9;i++)part(cyl(0.055,0.02),i===8?m.green:m.blue,g,[-0.15+(i%3)*0.15,0.82-Math.floor(i/3)*0.17,0.085-(0.2-Math.floor(i/3)*0.17)*0.12],[PI/2,0,0],false);}
};

const buang=()=>[L('Bukan ke situ. Bisakah benda ini membusuk, diolah lagi, atau berbahaya?','Not there. Can this rot away, be made into something new, or is it dangerous?'),L('Belum tepat. Bahan dari alam lebih cepat terurai daripada logam dan kaca.','Not quite. Natural materials break down faster than metal and glass.'),L('Belum tepat. Apakah sampahnya dicegah, bendanya dipakai lagi, atau diolah menjadi barang baru?','Not quite. Is rubbish avoided, is the thing used again, or is it made into something new?')];
const hijau=()=>[L('Belum tepat. Baca lagi susunannya, mulai dari yang paling bawah.','Not quite. Read the order again, starting at the bottom.'),L('Pohon di sana akan berebut tempat. Periksa baris, kolom, dan petak di sekelilingnya.','A tree there would not have enough room. Check the row, the column and the squares around it.'),L('Belum tepat. Pikirkan akibatnya bagi air, tanah, dan udara.','Not quite. Think of what it does to the water, the soil and the air.')];
const tanggap=()=>[L('Itu tidak terlalu berguna saat darurat. Pilih yang kecil dan penting.','That is not very useful in an emergency. Choose what is small and important.'),L('Jangan lewat situ, berbahaya! Cari jalan memutar.','Do not go there, it is dangerous! Find a way around.'),L('Jalan ini terlalu jauh. Coba lagi dari awal dan cari yang paling pendek.','This way is too long. Start again and find the shortest one.'),L('Itu masih berbahaya. Utamakan keselamatanmu dulu.','That is still dangerous. Your safety comes first.')];

K.addPack({
  units:[{id:'u21',premium:true,title:{id:'Lingkungan & Alam',en:'Caring for Nature'},color:CO,shade:SH}],
  episodes:[
  /* ---- rubbish ---- */
  {
    id:'alm1',unit:'u21',no:52,says:buang,
    title:{id:'Pahlawan Sampah',en:'Rubbish Heroes'},color:CO,shade:SH,icon:'trophy',
    blurb:{id:'Di halaman sekolah: pilah tiga jenis sampah, tebak mana yang cepat terurai, dan kenali 3R',en:'In the school yard: sort three kinds of rubbish, guess what breaks down fast and get to know the 3 Rs'},time:200,max:390,
    goal:{id:'Sampah bukan hanya untuk dibuang! Masukkan ke tempat yang tepat, urutkan dari yang paling cepat terurai, lalu kenali cara mengurangi sampah.',
          en:'Rubbish is not only for throwing away! Put it in the right bin, order it by how fast it breaks down, then learn how to make less of it.'},
    how:{id:'Ketuk tempat sampah yang tepat · ketuk benda sesuai urutan terurai · pilih jenis 3R · salah mengurangi 15 poin',en:'Tap the right bin · tap the things in the order they break down · choose the right R · a mistake costs 15 points'},
    build(G,R){
      const U=T.halaman(R),tl=tall();U.view(tl?2.4:3.4,0.6,2.0);
      G.say(L('Pak Guru: "Baterai dan lampu bekas mengandung bahan berbahaya. Jangan dicampur dengan sampah lain!"','Teacher: "Old batteries and light bulbs contain harmful things. Do not mix them with other rubbish!"'));
      G.task('pilah',L('Pilah 8 sampah','Sort 8 pieces of rubbish'),8,14);
      G.task('urai',L('Urutkan 4 benda yang terurai','Order 4 things by how fast they break down'),4,12);
      G.task('r3',L('Kenali 4 cara 3R','Recognise the 3 Rs 4 times'),4,22);
      const card=U.card('');let phase='',n=0,now=null;const kp=simpan(U),me=player(U,tl?-1.8:-2.9,-1.7,0.5);kid(U,'guruL',tl?1.8:2.9,-1.8,-0.5);
      const show=f=>{if(now)gone(U,now);now=panggung(U,0,1.75,0.72);const h=grp(now,0,0.08,0,-0.25);f(h);U.hop(h,0.2);};
      /* part 1 */
      const NB={busuk:L('Bisa membusuk','It rots away'),ulang:L('Bisa didaur ulang','Can be recycled'),bahaya:L('Berbahaya','Dangerous')},CB={busuk:m.green,ulang:m.yellow,bahaya:m.red},NS={pisang:L('Kulit pisang','Banana peel'),daun:L('Daun kering','Dry leaves'),apel:L('Sisa apel','Apple core'),botol:L('Botol plastik','Plastic bottle'),kaleng:L('Kaleng minuman','Drink can'),kardus:L('Kardus','Cardboard box'),baterai:L('Baterai bekas','Old batteries'),lampu:L('Lampu bekas','Old light bulb'),semprot:L('Kaleng semprot','Spray can')},ss=alam.sampah();
      alam.BAK.forEach((b,i)=>{const g=kp.keep(put(U,new THREE.Group(),(i-1)*(tl?1.55:1.85),0,-0.15));box(0.95,0.95,0.75,CB[b],g,[0,0.5,0]);box(1.02,0.12,0.82,m.dark,g,[0,1.0,0]);box(0.6,0.02,0.4,m.grey,g,[0,1.065,0],null,false);box(0.5,0.4,0.02,m.white,g,[0,0.5,0.385],null,false);
        const s=grp(g,0,0.5,0.4);if(b==='busuk')part(ell(0.13,0.07,0.012),m.leaf,s,null,[0,0,0.7],false);else if(b==='ulang'){part(new THREE.TorusGeometry(0.11,0.025,8,24,PI*1.5),m.leaf,s,null,null,false);part(cone(0.055,0.1,12),m.leaf,s,[0,-0.11,0],[0,0,PI/2],false);}else{part(cone(0.13,0.2,3),m.orange,s,[0,0.02,0],[0,0,0],false).scale.z=0.1;box(0.025,0.08,0.03,m.dark,s,[0,0.02,0.02],null,false);}
        touch(g,[1.4,1.5,1.2],[0,0.6,0]);kp.keep(U.tag(grp(g,0,0,0.45),NB[b],{dy:i===1?-0.4:0,below:true,color:CO}));g.userData.tap=()=>buangke(b,g);});
      function p1(){phase='pilah';const id=ss[n];card.title(L(`Pilah sampah ${n+1} dari 8`,`Sort the rubbish ${n+1} of 8`));card.set(big(NS[id],18)+para(L('Ketuk tempat sampah yang tepat.','Tap the right bin.'),'margin:0;text-align:center'));card.fold(false);show(SM[id]);}
      function buangke(b,g){if(!G.running||phase!=='pilah')return;const id=ss[n],w=V(g.position.x,1.9,g.position.z);if(alam.SAMPAH[id]!==b){U.wrong(G,15,w);G.say(buang()[0]);U.hop(g,0.08,240);return;}
        phase='';const h=now.children[now.children.length-1],a=now.position.clone().add(v3(0,0.08,0)),e=v3(g.position.x,1.05,g.position.z);now.remove(h);U.W.add(h);h.position.copy(a);K.sfx('pick');K.tween(480,k=>{h.position.lerpVectors(a,e,k);h.position.y+=Math.sin(k*PI)*0.9;h.scale.setScalar(1-k*0.6);}).then(()=>{gone(U,h);if(!U.alive())return;K.sfx('drop');U.hop(g,0.12,260);});
        G.done('pilah',w);n++;U.after(1000,()=>{if(n<8)p1();else{kp.clear();gone(U,now);now=null;p2();}});}
      /* part 2 */
      const NU={kulit:L('Kulit pisang','Banana peel'),kaus:L('Kaus kaki wol','Woollen socks'),kaleng2:L('Kaleng','Metal can'),kaca:L('Botol kaca','Glass bottle')};
      function p2(){card.title(L('Mana yang cepat terurai?','What breaks down fast?'));card.set(para(L('Ketuk dari yang paling cepat sampai yang paling lama terurai di tanah.','Tap the things from the fastest to the slowest to break down in the ground.'),'margin:0'));card.fold(false);
        urut(U,G,{ids:alam.URAI,nama:NU,model:URM,task:'urai',color:CO,hint:()=>buang()[1],next:()=>{card.set(para(L('Kulit pisang: beberapa minggu. Kaus kaki wol: beberapa tahun. Kaleng: puluhan sampai ratusan tahun. Botol kaca: ribuan tahun!','Banana peel: a few weeks. Woollen socks: a few years. Metal can: tens to hundreds of years. Glass bottle: thousands of years!'),'margin:0;font-weight:900'));U.after(4200,()=>q3.show());}});}
      /* part 3 */
      const NR={kurangi:L('Kurangi (reduce)','Reduce: make less rubbish'),pakai:L('Pakai lagi (reuse)','Reuse: use it again'),olah:L('Daur ulang (recycle)','Recycle: make something new')},QR={tolak:L('Minum tanpa sedotan plastik','Drinking without a plastic straw'),perlu:L('Berbelanja seperlunya saja','Buying only what you need'),stoples:L('Stoples bekas selai menjadi tempat kancing','An old jam jar becomes a button jar'),baju:L('Baju yang kekecilan dipakai oleh adik','A shirt that is too small goes to a younger child'),kertas:L('Kertas bekas dilebur menjadi kertas baru','Old paper is turned into new paper'),benang:L('Botol plastik diolah pabrik menjadi benang','A factory turns plastic bottles into thread')};
      const q3=quiz(U,G,card,{list:alam.r3().map(q=>({id:q.id,opsi:q.opsi.map(x=>NR[x])})),task:'r3',title:i=>L(`Kenali 3R ${i+1} dari 4`,`The 3 Rs ${i+1} of 4`),hint:()=>buang()[2],body:q=>big(QR[q.id],16)+para(L('Termasuk cara yang mana?','Which of the three is this?'),'margin:0;text-align:center'),show:q=>{if(now)gone(U,now);now=panggung(U,0,0.6,1.05);const h=grp(now,0,0.08,0,-0.2);R3M[q.id](h);h.scale.setScalar(1.15);U.hop(h,0.2);},pos:()=>V(0,2,0.6),next:()=>wave(U,me)});
      p1();
    }
  },
  /* ---- water and forest ---- */
  {
    id:'alm2',unit:'u21',no:53,says:hijau,
    title:{id:'Jaga Air dan Hutan',en:'Water and Forests'},color:CO,shade:SH,icon:'star-round',
    blurb:{id:'Di kebun: buat saringan air, tanam pohon dengan jarak yang tepat, lalu temukan sebab dan akibat',en:'In the garden: build a water filter, plant trees with enough room, then find cause and effect'},time:230,max:380,
    goal:{id:'Air bersih dan hutan hijau saling membutuhkan! Susun saringan air, tanam pohon tanpa berebut tempat, lalu pilih yang baik untuk alam.',
          en:'Clean water and green forests need each other! Build the water filter, plant trees that all have room, then choose what is good for nature.'},
    how:{id:'Ketuk bahan saringan dari yang paling bawah · ketuk petak untuk menanam pohon · pilih jawaban · salah mengurangi 15 poin',en:'Tap the filter materials from the bottom up · tap a square to plant a tree · choose an answer · a mistake costs 15 points'},
    build(G,R){
      const U=T.kebun(R),tl=tall();U.view(tl?2.6:3.4,0.6,2.1);const v=K.view,phi0=v.phi;
      G.say(L('Bu Guru: "Hutan menyimpan air hujan di dalam tanah. Karena itu mata air tetap mengalir!"','Teacher: "A forest keeps the rain in the ground. That is why the springs keep flowing!"'));
      G.task('saring',L('Susun 4 lapisan saringan','Stack 4 layers of the filter'),4,14);
      G.task('hutan',L('Tanami 3 lahan hutan','Plant 3 pieces of forest'),3,38);
      G.task('sebab',L('Temukan 4 sebab dan akibat','Find 4 causes and effects'),4,20);
      const card=U.card('');let phase='',n=0,now=null;const kp=simpan(U),me=player(U,tl?-1.9:-2.8,-1.6,0.5),guru=kid(U,'guruP',tl?1.9:2.8,-1.7,-0.5);
      /* part 1: a big bottle with layers */
      const NF={kapas:L('Kapas','Cotton wool'),arang:L('Arang','Charcoal'),pasir:L('Pasir','Sand'),kerikil:L('Kerikil','Gravel')},LM={kapas:m.white,arang:arangM,pasir:pasirM,kerikil:X.stone};
      const tb=kp.keep(put(U,new THREE.Group(),0,0,-0.9));part(cyl(0.62,1.75,0.62,40),bening,tb,[0,1.3,0]);part(lathe([[0.62,0.45],[0.12,0.25],[0.12,0.15]],36),bening,tb).material.side=THREE.DoubleSide;for(const y of [0.62,1.95])part(new THREE.TorusGeometry(0.64,0.035,8,40),m.teal,tb,[0,y,0],[PI/2,0,0]);for(const s of [-1,1])box(0.09,2.1,0.09,m.woodD,tb,[s*0.76,1.05,0]);part(cyl(0.35,0.28,0.3),m.glass,tb,[0,0.02+0.14,0]);
      const keruh=part(cyl(0.6,0.34),kotor,tb,[0,2.02,0],null,false),hasil=part(cyl(0.31,0.2,0.28),jernih,tb,[0,0.13,0],null,false),tetes=part(cyl(0.02,0.16),jernih,tb,[0,0.24,0],null,false);hasil.visible=tetes.visible=false;
      T.alat.shuffle(alam.SARING).forEach((id,i)=>{const [x,z]=tl?[(i%2?1:-1)*1.0,0.55+Math.floor(i/2)*1.5]:[(i-1.5)*1.55,1.15],g=kp.keep(panggung(U,x,z,0.6));const b=grp(g,0,0.08,0);part(lathe([[0,0],[0.4,0],[0.52,0.16],[0.49,0.16],[0.38,0.03],[0,0.03]],32),m.wood,b);FLT[id](grp(b,0,0.05,0));touch(g,[1.3,1.1,1.3],[0,0.45,0]);const tg=kp.keep(U.tag(grp(g,0,0,0.6),NF[id],{dy:0,below:true,color:CO}));g.userData.tap=()=>isi(id,g,tg);});
      function isi(id,g,tg){if(!G.running||phase!=='saring'||g.userData.set)return;const w=V(g.position.x,1.5,g.position.z);if(alam.SARING[n]!==id){U.wrong(G,15,w);G.say(hijau()[0]);U.hop(g,0.08,240);return;}
        g.userData.set=true;K.sfx('drop');const y=0.62+n*0.31,l=part(cyl(0.59,0.29,0.59,40),LM[id],tb,[0,y,0]);l.scale.y=0.05;K.tween(420,k=>{l.scale.y=0.05+0.95*k;});g.userData.alas.material.color.setHex(0x8fdca6);tg.el.style.setProperty('--c','#2f9e5b');G.done('saring',w);n++;
        if(n===4){phase='';card.set(para(L('Air keruh menetes melewati semua lapisan dan menjadi jernih. Sebelum diminum, air tetap harus dimasak!','The muddy water drips through all the layers and becomes clear. It still has to be boiled before you drink it!'),'margin:0;font-weight:900'));tetes.visible=true;K.sfx('rub');K.tween(2600,k=>{keruh.scale.y=Math.max(0.02,1-k);keruh.position.y=1.85+0.17*(1-k);hasil.visible=true;hasil.scale.y=Math.max(0.05,k);hasil.position.y=0.04+0.09*k;}).then(()=>{keruh.visible=tetes.visible=false;});U.after(4600,()=>{kp.clear();n=0;p2();});}}
      function p1(){phase='saring';card.title(L('Saringan air','A water filter'));card.set(`<ul>${[L('Kapas paling bawah.','Cotton wool at the very bottom.'),L('Kerikil paling atas.','Gravel at the very top.'),L('Arang tepat di atas kapas.','Charcoal right on top of the cotton wool.')].map((t,i)=>`<li><b>${i+1}</b><span>${esc(t)}</span></li>`).join('')}</ul>`+para(L('Ketuk bahannya dari yang paling bawah.','Tap the materials from the bottom up.'),'margin:8px 0 0'));card.fold(false);}
      /* part 2: trees that need room */
      const hs=alam.hutan();let q=null,ada=null;const TN=[M(0xb7d99a),M(0xcfe6b3)];
      const pohon=(g,tua)=>{const t=grp(g,0,0.08,0);part(cyl(0.06,0.4,0.09,12),X.trunk,t,[0,0.2,0]);for(const [x,y,z,r] of [[0,0.72,0,0.3],[-0.15,0.55,0.05,0.21],[0.16,0.57,0,0.22]])part(ell(r,r*0.9,r),tua?m.leaf:X.leaf2,t,[x,y,z]);return t;};
      function p2(){phase='hutan';kp.clear();me.visible=guru.visible=false;v.phi=tl?0.55:0.62;q=hs[n];ada=new Set(q.beri);const S=tl?0.98:0.95,bd=kp.keep(put(U,new THREE.Group(),0,0,0.35));box(q.n*S+0.2,0.06,q.n*S+0.2,m.woodD,bd,[0,0.03,0]);
        for(let r=0;r<q.n;r++)for(let c=0;c<q.n;c++){const g=kp.keep(put(U,new THREE.Group(),(c-(q.n-1)/2)*S,0.06,0.35+(r-(q.n-1)/2)*S));box(S-0.05,0.07,S-0.05,TN[(r+c)%2],g,[0,0.035,0],null,false);touch(g,[S*0.97,0.3,S*0.97],[0,0.1,0]);if(q.beri.includes(r)&&q.p[r]===c)pohon(g,true);g.userData.tap=()=>tanam(r,c,g);}
        card.title(L(`Lahan hutan ${n+1} dari 3`,`Piece of forest ${n+1} of 3`));gambar();card.fold(false);}
      const gambar=()=>card.set(`<ul>${[L('Satu pohon di setiap baris dan kolom.','One tree in every row and every column.'),L('Pohon tidak boleh bersentuhan, juga secara miring.','Trees must not touch, not even at the corners.')].map((t,i)=>`<li><b>${i+1}</b><span>${esc(t)}</span></li>`).join('')}</ul>`+big(L(`Pohon: ${ada.size} / ${q.n}`,`Trees: ${ada.size} / ${q.n}`),18));
      function tanam(r,c,g){if(!G.running||phase!=='hutan')return;const w=V(g.position.x,1.3,g.position.z);if(ada.has(r)&&q.p[r]===c)return;if(q.p[r]!==c){U.wrong(G,15,w);G.say(hijau()[1]);return;}
        ada.add(r);K.sfx('drop');const t=pohon(g,false);t.scale.setScalar(0.1);K.tween(420,k=>t.scale.setScalar(0.1+0.9*k));gambar();if(ada.size===q.n){phase='';G.done('hutan',V(0,1.8,0.3));n++;U.after(1900,()=>{if(n<3)p2();else{kp.clear();v.phi=phi0;me.visible=guru.visible=true;q3.show();}});}}
      /* part 3 */
      const SQ={gundul:[L('Semua pohon di bukit ditebang, lalu hujan turun sangat deras. Apa akibatnya?','All the trees on a hill are cut down, then it rains very hard. What happens?'),L('Tanah longsor dan banjir','A landslide and a flood'),L('Mata air menjadi lebih banyak','There are more springs'),L('Tanahnya menjadi lebih subur','The soil gets richer')],
        sungai:[L('Orang-orang membuang sampah ke sungai. Apa akibatnya?','People throw rubbish into the river. What happens?'),L('Aliran air tersumbat dan ikan mati','The water is blocked and fish die'),L('Air sungai menjadi jernih','The water becomes clear'),L('Ikannya menjadi lebih banyak','There are more fish')],
        sikat:[L('Bagaimana cara menghemat air saat menyikat gigi?','How do you save water while brushing your teeth?'),L('Memakai gelas dan menutup keran','Use a cup and turn off the tap'),L('Membiarkan keran mengalir pelan','Let the tap run slowly'),L('Membuka keran lebih besar supaya cepat','Open the tap wider to be quicker')],
        akar:[L('Apa manfaat akar pohon bagi tanah?','What do the roots of a tree do for the soil?'),L('Menyerap air dan menahan tanah','They take in water and hold the soil'),L('Membuat tanah mudah hanyut','They make the soil wash away'),L('Membuat tanah menjadi panas','They make the soil hot')],
        asap:[L('Mengapa sampah tidak boleh dibakar?','Why should you not burn rubbish?'),L('Asapnya mengotori udara dan mengganggu napas','The smoke makes the air dirty and hard to breathe'),L('Karena apinya terlalu kecil','Because the fire is too small'),L('Karena abunya terlalu ringan','Because the ash is too light')]};
      const q3=quiz(U,G,card,{list:alam.sebab().map(id=>({id,opsi:SQ[id].slice(1)})),task:'sebab',title:i=>L(`Sebab dan akibat ${i+1} dari 4`,`Cause and effect ${i+1} of 4`),hint:()=>hijau()[2],body:q=>para(SQ[q.id][0],'margin:0'),show:q=>{if(now)gone(U,now);now=panggung(U,0,0.6,1.1);const h=grp(now,0,0.08,0,-0.2);SB[q.id](h);h.scale.setScalar(1.1);U.hop(h,0.2);},pos:()=>V(0,2,0.6),next:()=>wave(U,me)});
      p1();
    }
  },
  /* ---- disasters ---- */
  {
    id:'alm3',unit:'u21',no:54,says:tanggap,
    title:{id:'Siap Siaga Bencana',en:'Ready for a Disaster'},color:CO,shade:SH,icon:'fire',
    blurb:{id:'Di taman: isi tas siaga, cari jalan ke titik kumpul, dan pilih tindakan yang selamat',en:'In the park: pack an emergency bag, find the way to the meeting point and choose what is safe'},time:220,max:390,
    goal:{id:'Orang yang siap tidak mudah panik! Isi tas siaga, temukan jalan tercepat ke titik kumpul, lalu pilih tindakan yang menyelamatkanmu.',
          en:'If you are ready, you do not panic! Pack the emergency bag, find the shortest way to the meeting point, then choose what keeps you safe.'},
    how:{id:'Ketuk isi tas siaga · ketuk petak di sebelahmu untuk berjalan · pilih tindakan yang aman · salah mengurangi 15 poin',en:'Tap what goes in the bag · tap a square next to you to walk · choose what is safe · a mistake costs 15 points'},
    build(G,R){
      const U=T.taman(R),tl=tall();U.view(tl?2.6:3.4,0.6,2.1);const v=K.view,phi0=v.phi;
      G.say(L('Pak Guru: "Bencana tidak bisa kita cegah semuanya, tetapi kita selalu bisa bersiap!"','Teacher: "We cannot stop every disaster, but we can always be ready!"'));
      G.task('tas',L('Isi tas siaga dengan 5 benda','Pack 5 things in the emergency bag'),5,14);
      G.task('jalur',L('Sampai di 3 titik kumpul','Reach 3 meeting points'),3,36);
      G.task('siaga',L('Pilih 4 tindakan yang aman','Choose 4 safe actions'),4,20);
      const card=U.card('');let phase='',n=0,now=null,busy=false;const kp=simpan(U),me=player(U,tl?-1.8:-2.9,tl?-1.9:-1.5,0.5),guru=kid(U,'guruL',tl?1.8:2.9,tl?-2:-1.6,-0.5),s0=me.scale.x;
      /* part 1 */
      const NT={air:L('Air minum','Drinking water'),senter:L('Senter','Torch'),obat:L('Kotak P3K','First aid kit'),peluit:L('Peluit','Whistle'),makanan:L('Makanan kaleng','Tinned food'),selimut:L('Selimut','Blanket'),tv:L('Televisi','Television'),robot:L('Robot mainan','Toy robot'),kursi:L('Kursi','Chair'),pot:L('Pot bunga','Flowerpot')};
      card.title(L('Tas siaga','The emergency bag'));card.set(para(L('Ketuk 5 benda yang paling penting saat keadaan darurat.','Tap the 5 things you need most in an emergency.'),'margin:0'));
      cari(U,G,{ids:alam.tas(),benar:id=>alam.PERLU.includes(id),nama:NT,model:TS,task:'tas',color:CO,hint:()=>tanggap()[0],next:()=>p2()});
      /* part 2: walk to the meeting point */
      const js=alam.jalur(),S=1.02,cx=i=>(i%5-2)*S,cz=i=>(Math.floor(i/5)-1.5)*S+0.4,LT=[M(0xeadfc6),M(0xdccfb2)];let p=null,d=null,di=0,langkah=0;const jejak=[];
      const halang={air(g){box(S-0.08,0.05,S-0.08,jernih,g,[0,0.1,0],null,false);for(let i=0;i<3;i++)part(ell(0.17,0.015,0.03),m.white,g,[-0.15+i*0.15,0.135,-0.25+i*0.24],null,false);},pohon(g){part(cyl(0.1,0.95),X.trunk,g,[0,0.18,0],[0,0.6,PI/2]);for(const [x,z,r] of [[0.3,-0.22,0.24],[0.42,-0.05,0.2],[0.2,-0.1,0.2]])part(ell(r,r*0.8,r),m.leaf,g,[x,0.28,z]);},api(g){for(const [x,z,h,r] of [[0,0,0.62,0.2],[-0.22,0.1,0.42,0.14],[0.22,0.08,0.45,0.15]]){part(cone(r,h,16),glow(0xff7a2a),g,[x,0.08+h/2,z],null,false);part(cone(r*0.55,h*0.55,14),glow(0xffdc4a),g,[x,0.1+h*0.28,z+0.08],null,false);}}};
      function p2(){phase='jalur';busy=false;kp.clear();jejak.length=0;guru.visible=false;v.phi=tl?0.55:0.62;p=js[n];d=alam.jauh(p);di=p.dari;langkah=0;const bd=kp.keep(put(U,new THREE.Group(),0,0,0.4));box(5*S+0.16,0.05,4*S+0.16,m.woodD,bd,[0,0.025,0]);
        for(let i=0;i<20;i++){const g=kp.keep(put(U,new THREE.Group(),cx(i),0.05,cz(i)));box(S-0.05,0.06,S-0.05,i===p.ke?m.green:LT[(i+Math.floor(i/5))%2],g,[0,0.03,0],null,false);const b=p.bahaya[i];if(b)halang[b](g);
          if(i===p.ke){part(cyl(0.03,1.0),m.metal,g,[-0.3,0.55,-0.3]);box(0.62,0.42,0.04,m.white,g,[0,0.9,-0.3]);for(const x of [-0.16,0,0.16]){part(ball(0.05,12,8),m.green,g,[x,0.98,-0.27],null,false);part(cyl(0.035,0.14,0.055,12),m.green,g,[x,0.86,-0.27],null,false);}}
          touch(g,[S*0.97,0.4,S*0.97],[0,0.15,0]);g.userData.tap=()=>jalan(i,g);}
        me.scale.setScalar(s0*0.62);me.position.set(cx(di),0.11,cz(di));me.rotation.y=PI;
        card.title(L(`Titik kumpul ${n+1} dari 3`,`Meeting point ${n+1} of 3`));tulis();card.fold(false);}
      const tulis=()=>card.set(para(L('Ketuk petak di sebelahmu sampai ke petak hijau. Hindari air, api, dan pohon tumbang.','Tap the square next to you until you reach the green one. Keep away from water, fire and fallen trees.'))+big(L(`Sisa langkah: ${p.batas-langkah}`,`Steps left: ${p.batas-langkah}`),18));
      function jalan(i,g){if(!G.running||phase!=='jalur'||busy||i===di)return;if(!alam.tetangga(di).includes(i))return;const w=V(cx(i),1.3,cz(i));if(p.bahaya[i]){U.wrong(G,15,w);G.say(tanggap()[1]);U.hop(g,0.06,220);return;}
        busy=true;const a=me.position.clone(),b=v3(cx(i),0.11,cz(i));me.rotation.y=Math.atan2(b.x-a.x,b.z-a.z);K.sfx('pick');di=i;langkah++;K.tween(260,k=>{me.position.lerpVectors(a,b,k);me.position.y+=Math.sin(k*PI)*0.14;}).then(()=>{busy=false;if(!U.alive()||phase!=='jalur')return;tulis();
          if(di===p.ke){phase='';me.rotation.y=0;G.done('jalur',w);wave(U,me,1500);n++;U.after(1900,()=>{if(n<3)p2();else{kp.clear();v.phi=phi0;guru.visible=true;me.scale.setScalar(s0);me.position.set(tl?-1.8:-2.8,0,-1.5);me.rotation.y=0.5;q3.show();}});return;}
          if(d[di]>p.batas-langkah){busy=true;U.wrong(G,15,w);G.say(tanggap()[2]);U.after(900,()=>{di=p.dari;langkah=0;me.position.set(cx(di),0.11,cz(di));me.rotation.y=PI;busy=false;tulis();});}});}
      /* part 3 */
      const QS={asapapi:[L('Terjadi kebakaran dan ruangan penuh asap. Bagaimana cara keluar?','There is a fire and the room is full of smoke. How do you get out?'),L('Merangkak di bawah asap','Crawl under the smoke'),L('Bersembunyi di dalam lemari','Hide in the wardrobe'),L('Kembali mengambil mainan','Go back for your toys')],
        laut:[L('Setelah gempa, air laut tiba-tiba surut jauh. Apa yang kamu lakukan?','After an earthquake the sea suddenly goes far back. What do you do?'),L('Segera lari ke tempat tinggi','Run to high ground at once'),L('Mencari ikan di pantai','Look for fish on the beach'),L('Menunggu dan melihat ombak','Wait and watch the waves')],
        arus:[L('Jalan di depanmu tergenang banjir yang mengalir deras. Apa yang kamu lakukan?','The road ahead is flooded and the water flows fast. What do you do?'),L('Tidak menyeberang dan mencari jalan lain','Do not cross and find another way'),L('Menyeberang cepat-cepat','Cross quickly'),L('Bermain air di pinggirnya','Play at the edge of the water')],
        abu:[L('Gunung meletus dan abu mulai turun. Apa yang kamu lakukan?','A volcano erupts and ash begins to fall. What do you do?'),L('Memakai masker dan ikut petugas mengungsi','Wear a mask and leave with the rescue workers'),L('Bermain dengan abunya','Play with the ash'),L('Naik gunung untuk melihatnya','Climb the volcano to have a look')],
        telepon:[L('Kamu menelepon nomor darurat. Apa yang harus kamu katakan?','You call the emergency number. What should you say?'),L('Apa yang terjadi dan di mana tempatnya','What happened and where it is'),L('Hanya menangis, lalu menutup telepon','Only cry, then hang up'),L('Bercerita tentang sekolahmu','Tell them about your school')]};
      const q3=quiz(U,G,card,{list:alam.siaga().map(id=>({id,opsi:QS[id].slice(1)})),task:'siaga',title:i=>L(`Tindakan aman ${i+1} dari 4`,`Safe action ${i+1} of 4`),hint:()=>tanggap()[3],body:q=>para(QS[q.id][0],'margin:0'),show:q=>{if(now)gone(U,now);now=panggung(U,0,0.6,1.1);const h=grp(now,0,0.08,0,-0.2);SG[q.id](h);h.scale.setScalar(1.1);U.hop(h,0.2);},pos:()=>V(0,2,0.6),next:()=>wave(U,me)});
    }
  }]
});
})();
