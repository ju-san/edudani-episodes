/* Episode pack: Unit "Dunia Hewan" (hew1-hew3): food chains, how animals grow up, where they live.
   Needs tempat.js listed before it in index.json. Nothing in it belongs to one country: it is the same in every language.
   The animals have no faces, like the characters of the game.
   Everything is picked at random by K.hewan, plain data without 3D, checked by test/hewan.mjs. */
(function(){
const rnd=n=>Math.floor(Math.random()*n);
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};
const acak=a=>{let b;do b=shuffle(a);while(b.every((x,i)=>x===a[i]));return b;};

const hewan={
  // --- what they eat: plants, meat, both ---
  MAKAN:{sapi:'herbi',kelinci:'herbi',belalang:'herbi',elang:'karni',ular:'karni',singa:'karni',ayam:'omni',beruang:'omni'},JENIS:['herbi','karni','omni'],
  makan(){const by=k=>shuffle(Object.keys(hewan.MAKAN).filter(x=>hewan.MAKAN[x]===k)).slice(0,2);return shuffle(hewan.JENIS.flatMap(by)).map(id=>({id,opsi:[hewan.MAKAN[id],...hewan.JENIS.filter(x=>x!==hewan.MAKAN[id])]}));},
  // food chains, from what is eaten first to the last hunter
  RANTAI:{sawah:['padi','belalang','katak','ular','elang'],laut:['ganggang','udang','ikan','hiu']},
  AKIBAT:['katak','padi','matahari','pengurai'],
  akibat:()=>shuffle(hewan.AKIBAT).slice(0,3),
  acak,
  // --- growing up ---
  TUMBUH:{kupu:['telurkupu','ulat','kepompong','kupu'],katak:['telurkatak','berudu','berudukaki','katak']},
  LAHIR:{ayam:'telur',penyu:'telur',katak:'telur',elang:'telur',kucing:'lahir',sapi:'lahir',kelinci:'lahir',paus:'lahir'},
  lahir(){const by=k=>shuffle(Object.keys(hewan.LAHIR).filter(x=>hewan.LAHIR[x]===k)).slice(0,3);return shuffle([...by('telur'),...by('lahir')]).map(id=>({id,opsi:[hewan.LAHIR[id],hewan.LAHIR[id]==='telur'?'lahir':'telur']}));},
  // days as an egg, a caterpillar and a pupa; the caterpillar takes longest
  dekat:n=>[n,...shuffle([n-3,n-2,n-1,n+1,n+2,n+3].filter(k=>k>0)).slice(0,2)],
  hari(){const t=3+rnd(4),k=8+rnd(5),u=k+2+rnd(5);return {telurkupu:t,ulat:u,kepompong:k,soal:shuffle([['semua',t+u+k],['sejakmenetas',u+k],['beda',u-k]]).map(([id,n])=>({id,opsi:hewan.dekat(n)}))};},
  // --- where they live ---
  RUMAH:{unta:'gurun',kadal:'gurun',pinguin:'kutub',beruangkutub:'kutub',paus:'laut',gurita:'laut',monyet:'hutan',harimau:'hutan'},TEMPAT:['gurun','kutub','laut','hutan'],
  rumah:()=>shuffle(Object.keys(hewan.RUMAH)),
  SEMBUNYI:['kelinci','katak','ular','belalang','kadal'],
  CIRI:['unta','bebek','beruangkutub','belalang','elang','gurita'],
  ciri:()=>shuffle(hewan.CIRI).slice(0,4)
};
K.hewan=hewan;
if(!K.kit||!K.tempat)return; // plain data only (tests)

const {m,PI,V}=K.kit,L=K.kit.L||((id)=>id),T=K.tempat,{box,part,ell,M}=K,esc=T.esc,X=T.mat;
const {put,grp,kid,me:player,wave,para,big,touch,cyl,ball,cone,quiz,gone}=T.alat;
const CO='#5b8c1f',SH='#3f6413',v3=(x,y,z)=>new THREE.Vector3(x,y,z),no=o=>{o.traverse(c=>{c.raycast=()=>{};});return o;};
const c2={krem:M(0xf1dfbd),coklat:M(0x8f5f38),tua:M(0x5e3d26),emas:M(0xe0a94a),oranye:M(0xe88a3a),abu:M(0x9aa6b2),abuT:M(0x6d7986),biru:M(0x4c86b8),hijau:M(0x74b04a),hijauT:M(0x4b8434),ungu:M(0x9a6bc0),merahm:M(0xef8f7a),bening:M(0xdff1ee,{opacity:0.55}),pasir:M(0xe9cf97)};

/* ---------- animals: about 1 high, standing at y=0, looking to the right (+x) ---------- */
// body on four legs; o: len, r (body), kaki (leg length), leher (neck), kep (head)
function badan(g,mt,{len=1,r=0.26,kaki=0.34,leher=0.12,kep=0.2,tebal=0.065,mk=mt}={}){const y=kaki+r*0.85;part(ell(len/2,r,r*0.82),mt,g,[0,y,0]);for(const x of [-1,1])for(const z of [-1,1])part(cyl(tebal,kaki+0.1,tebal*0.95,14),mk,g,[x*len*0.3,(kaki+0.1)/2,z*r*0.5]);
  const hx=len/2+kep*0.35,hy=y+r*0.3+leher;if(leher>0.1){const n=part(cyl(r*0.42,leher+r*0.9,r*0.55,16),mt,g,[len*0.42,y+(hy-y)*0.5,0]);n.rotation.z=-0.35;}part(ell(kep*1.1,kep*0.95,kep*0.9),mt,g,[hx,hy,0]);return {hx,hy,y};}
const telinga=(g,mt,x,y,z,a,b,r=0)=>{for(const s of [-1,1])part(ell(a*0.5,b,a),mt,g,[x,y,s*z],[s*r,0,0]);};
const ekor=(g,mt,x,y,l,a,r=0.035)=>{const t=grp(g,x,y,0);t.rotation.z=a;part(cyl(r*0.7,l,r,10),mt,t,[0,l/2,0]);return t;};
const HW={
  sapi(g){const {hx,hy,y}=badan(g,m.white,{len:1.15,r:0.31,kaki:0.36,leher:0.14,kep:0.2});for(const [x,yy,z] of [[-0.25,0.12,0.2],[0.2,0.05,0.23],[-0.05,0.2,-0.18]])part(ell(0.17,0.13,0.06),m.dark,g,[x,y+yy,z],null,false);part(ell(0.1,0.1,0.13),m.pink,g,[hx+0.17,hy-0.06,0]);telinga(g,m.dark,hx-0.05,hy+0.1,0.2,0.1,0.05);for(const s of [-1,1])part(cone(0.035,0.16,10),c2.krem,g,[hx-0.03,hy+0.24,s*0.1],[s*0.3,0,0]);const t=ekor(g,m.white,-0.56,y+0.05,0.5,2.8,0.025);part(ball(0.05),m.dark,t,[0,0.5,0]);},
  kelinci(g){part(ell(0.3,0.26,0.23),c2.krem,g,[0,0.28,0]);part(ball(0.19),c2.krem,g,[0.28,0.52,0]);for(const s of [-1,1]){part(ell(0.045,0.23,0.07),c2.krem,g,[0.2,0.82,s*0.08],[0,0,0.25]);part(ell(0.02,0.16,0.04),m.pink,g,[0.245,0.83,s*0.08],[0,0,0.25],false);part(ell(0.16,0.06,0.07),c2.krem,g,[0.1,0.06,s*0.16]);}part(ball(0.09),m.white,g,[-0.31,0.3,0]);},
  belalang(g){part(ell(0.42,0.1,0.1),c2.hijau,g,[-0.05,0.34,0],[0,0,0.12]);part(ell(0.12,0.13,0.11),c2.hijau,g,[0.36,0.42,0]);part(ell(0.34,0.05,0.12),c2.hijauT,g,[-0.16,0.42,0],[0,0,0.14]);for(const s of [-1,1]){box(0.045,0.5,0.045,c2.hijauT,g,[-0.12,0.45,s*0.15],[0,0,0.75]);box(0.035,0.55,0.035,c2.hijauT,g,[-0.42,0.36,s*0.16],[0,0,-0.35]);for(const x of [0.1,0.26])box(0.03,0.34,0.03,c2.hijauT,g,[x,0.17,s*0.12],[s*-0.3,0,0]);box(0.015,0.34,0.015,c2.hijauT,g,[0.5,0.62,s*0.05],[0,0,-0.6]);}},
  elang(g){part(ell(0.24,0.36,0.22),c2.coklat,g,[0,0.55,0],[0,0,0.25]);part(ball(0.18),m.white,g,[0.14,0.95,0]);const b=part(cone(0.07,0.2,14),m.yellow,g,[0.35,0.92,0],[0,0,-PI/2-0.35]);b.scale.z=0.8;for(const s of [-1,1]){part(ell(0.17,0.4,0.06),c2.tua,g,[-0.06,0.56,s*0.23],[s*0.12,0,0.35]);part(cyl(0.03,0.2),m.yellow,g,[0.05,0.1,s*0.09]);part(ell(0.1,0.025,0.06),m.yellow,g,[0.09,0.02,s*0.09]);}part(ell(0.2,0.05,0.14),m.white,g,[-0.27,0.25,0],[0,0,0.7]);},
  ular(g){for(let i=0;i<15;i++){const k=i/14;part(ball(0.1*(0.45+Math.min(1,i/5)*0.6),16,12),i%3?c2.hijau:c2.hijauT,g,[-0.62+k*0.95,0.1,Math.sin(k*9)*0.2]);}for(let i=0;i<5;i++)part(ball(0.105,16,12),i%3?c2.hijau:c2.hijauT,g,[0.36+i*0.03,0.16+i*0.11,0.1-i*0.02]);part(ell(0.17,0.1,0.12),c2.hijau,g,[0.56,0.68,0.02]);box(0.14,0.012,0.02,m.red,g,[0.78,0.66,0.02],null,false);},
  singa(g){const {hx,hy,y}=badan(g,c2.emas,{len:1.05,r:0.26,kaki:0.36,leher:0.12,kep:0.19});part(ell(0.17,0.36,0.34),c2.coklat,g,[hx-0.12,hy,0]);part(ell(0.1,0.08,0.11),c2.krem,g,[hx+0.16,hy-0.05,0]);telinga(g,c2.emas,hx,hy+0.2,0.15,0.07,0.07);const t=ekor(g,c2.emas,-0.5,y+0.08,0.55,1.0,0.03);part(ball(0.08),c2.coklat,t,[0,0.56,0]);},
  harimau(g){const {hx,hy,y}=badan(g,c2.oranye,{len:1.15,r:0.26,kaki:0.36,leher:0.12,kep:0.21});for(let i=0;i<5;i++)part(new THREE.TorusGeometry(0.245-Math.abs(i-2)*0.018,0.022,8,22,PI),m.dark,g,[-0.36+i*0.18,y,0],[0,PI/2,0],false).scale.set(0.88,1.06,1);part(ell(0.11,0.09,0.12),m.white,g,[hx+0.16,hy-0.06,0]);telinga(g,c2.oranye,hx-0.02,hy+0.2,0.13,0.07,0.07);for(const a of [-0.07,0.07])box(0.02,0.1,0.14,m.dark,g,[hx+a,hy+0.185-Math.abs(a)*0.2,0],[0,0,0],false);ekor(g,c2.oranye,-0.54,y+0.06,0.6,1.1,0.045);},
  ayam(g){part(ell(0.32,0.26,0.23),m.white,g,[0,0.46,0]);part(ell(0.13,0.24,0.12),m.white,g,[0.24,0.68,0],[0,0,-0.3]);part(ball(0.125),m.white,g,[0.31,0.87,0]);for(let i=0;i<3;i++)part(ball(0.05),m.red,g,[0.24+i*0.06,1.01-Math.abs(i-1)*0.02,0]);part(cone(0.045,0.14,12),m.orange,g,[0.47,0.86,0],[0,0,-PI/2]);part(ell(0.03,0.06,0.03),m.red,g,[0.4,0.75,0]);for(const s of [-1,1]){part(ell(0.2,0.14,0.05),c2.krem,g,[-0.03,0.48,s*0.22]);part(cyl(0.02,0.24),m.orange,g,[0.03,0.12,s*0.09]);part(ell(0.09,0.015,0.06),m.orange,g,[0.07,0.015,s*0.09]);}for(let i=0;i<3;i++)part(ell(0.05,0.22,0.05),m.white,g,[-0.33-i*0.03,0.66-i*0.07,0],[0,0,0.5+i*0.3]);},
  beruang(g,mt=c2.coklat,mk=c2.krem){const {hx,hy}=badan(g,mt,{len:1.1,r:0.34,kaki:0.28,leher:0.06,kep:0.24,tebal:0.1});part(ell(0.13,0.1,0.12),mk,g,[hx+0.2,hy-0.06,0]);part(ball(0.045),m.dark,g,[hx+0.32,hy-0.03,0]);telinga(g,mt,hx-0.05,hy+0.21,0.15,0.08,0.08);part(ball(0.08),mt,g,[-0.56,0.6,0]);},
  beruangkutub(g){HW.beruang(g,m.white,m.white);},
  katak(g){part(ell(0.33,0.2,0.26),c2.hijau,g,[0,0.24,0],[0,0,0.3]);part(ell(0.2,0.13,0.22),c2.hijau,g,[0.28,0.4,0]);part(ell(0.24,0.12,0.2),c2.krem,g,[0.1,0.17,0],[0,0,0.3],false);for(const s of [-1,1]){part(ball(0.075),c2.hijau,g,[0.27,0.53,s*0.13]);part(ell(0.2,0.09,0.08),c2.hijauT,g,[-0.14,0.14,s*0.27],[0,s*0.4,0.35]);part(ell(0.16,0.025,0.07),c2.hijauT,g,[-0.02,0.03,s*0.33]);part(cyl(0.035,0.26),c2.hijauT,g,[0.27,0.14,s*0.17],[s*-0.2,0,0]);part(ell(0.08,0.02,0.06),c2.hijauT,g,[0.31,0.02,s*0.2]);}},
  kucing(g){const {hx,hy,y}=badan(g,m.cat,{len:0.85,r:0.2,kaki:0.28,leher:0.12,kep:0.18,tebal:0.05});for(const s of [-1,1])part(cone(0.07,0.16,4),m.cat,g,[hx-0.02,hy+0.2,s*0.1]);part(ell(0.07,0.06,0.09),m.catW,g,[hx+0.15,hy-0.05,0]);part(ell(0.2,0.1,0.14),m.catW,g,[0.1,y-0.11,0],null,false);ekor(g,m.cat,-0.4,y+0.05,0.5,0.35,0.04);},
  penyu(g){part(ell(0.46,0.26,0.38),c2.hijauT,g,[0,0.2,0]);for(const [x,z] of [[0,0],[0.22,0.12],[-0.22,0.12],[0,0.22],[0.2,-0.14],[-0.2,-0.14]])part(ell(0.1,0.03,0.1),c2.hijau,g,[x,0.45-(x*x+z*z)*0.9,z],[z*1.1,0,-x*0.9],false);part(ell(0.17,0.12,0.12),X.banana,g,[0.56,0.26,0]);for(const s of [-1,1]){part(ell(0.1,0.035,0.28),X.banana,g,[0.26,0.1,s*0.42],[0,s*0.6,0]);part(ell(0.09,0.03,0.16),X.banana,g,[-0.34,0.08,s*0.32],[0,s*-0.5,0]);}},
  paus(g){part(ell(0.72,0.36,0.36),c2.biru,g,[0,0.48,0]);part(ell(0.6,0.2,0.3),m.white,g,[0.08,0.3,0]);const e=grp(g,-0.66,0.58,0);e.rotation.z=0.5;part(ell(0.24,0.1,0.09),c2.biru,e,[-0.08,0,0]);for(const s of [-1,1])part(ell(0.11,0.035,0.2),c2.biru,e,[-0.28,0.03,s*0.15],[0,s*0.5,0]);for(const s of [-1,1])part(ell(0.15,0.035,0.2),c2.biru,g,[0.2,0.28,s*0.36],[s*0.4,0.3,0]);for(const s of [-1,0,1])part(ell(0.03,0.13,0.03),m.aqua,g,[0.2+s*0.08,0.98-Math.abs(s)*0.05,0],[0,0,-s*0.6],false);},
  unta(g){const {hx,hy,y}=badan(g,c2.pasir,{len:1.05,r:0.25,kaki:0.48,leher:0.42,kep:0.15,tebal:0.05});part(ell(0.2,0.28,0.17),c2.pasir,g,[-0.06,y+0.25,0]);part(ell(0.13,0.08,0.09),c2.pasir,g,[hx+0.13,hy-0.03,0]);telinga(g,c2.pasir,hx-0.08,hy+0.14,0.07,0.04,0.06);ekor(g,c2.pasir,-0.5,y+0.05,0.32,2.8,0.02);},
  kadal(g){part(ell(0.4,0.1,0.14),c2.emas,g,[0,0.16,0]);part(ell(0.17,0.09,0.12),c2.emas,g,[0.46,0.22,0]);for(let i=0;i<7;i++)part(ball(0.085-i*0.009,14,10),i%2?c2.coklat:c2.emas,g,[-0.42-i*0.09,0.13-i*0.008,Math.sin(i*0.6)*0.1]);for(let i=0;i<4;i++)part(ell(0.04,0.02,0.12),c2.coklat,g,[-0.22+i*0.14,0.255-Math.abs(i-1.5)*0.008,0],null,false);for(const x of [-0.24,0.24])for(const s of [-1,1])part(ell(0.05,0.03,0.17),c2.emas,g,[x,0.07,s*0.2],[s*0.35,s*(x>0?0.5:-0.5),0]);},
  pinguin(g){part(ell(0.28,0.42,0.26),m.dark,g,[0,0.46,0]);part(ell(0.21,0.35,0.2),m.white,g,[0.1,0.43,0]);part(ball(0.18),m.dark,g,[0.04,0.94,0]);part(cone(0.05,0.16,12),m.orange,g,[0.28,0.92,0],[0,0,-PI/2]);for(const s of [-1,1]){part(ell(0.1,0.28,0.04),m.dark,g,[-0.02,0.5,s*0.28],[s*-0.35,0,0]);part(ell(0.13,0.035,0.08),m.orange,g,[0.1,0.035,s*0.11]);}},
  gurita(g){part(ell(0.3,0.36,0.3),c2.ungu,g,[0,0.72,0]);for(let i=0;i<8;i++){const a=i/8*PI*2+0.2,t=grp(g);t.rotation.y=a;for(let k=0;k<6;k++)part(ball(0.095-k*0.011,14,10),c2.ungu,t,[0.17+k*0.09,[0.42,0.28,0.17,0.1,0.07,0.12][k],0]);}},
  monyet(g){part(ell(0.21,0.28,0.2),c2.coklat,g,[0,0.46,0]);part(ell(0.13,0.2,0.13),c2.krem,g,[0.1,0.44,0],null,false);part(ball(0.2),c2.coklat,g,[0.05,0.9,0]);part(ell(0.1,0.14,0.15),c2.krem,g,[0.16,0.88,0]);for(const s of [-1,1]){part(ell(0.04,0.075,0.06),c2.krem,g,[0.02,0.92,s*0.22]);part(cyl(0.05,0.42),c2.coklat,g,[0.12,0.42,s*0.23],[s*0.15,0,0.45]);part(ell(0.17,0.07,0.07),c2.coklat,g,[0.13,0.1,s*0.14]);}for(let i=0;i<10;i++)part(ball(0.035,10,8),c2.coklat,g,[-0.2-Math.sin(i*0.32)*0.26,0.25+i*0.075,0]);},
  bebek(g){part(ell(0.34,0.23,0.24),m.yellow,g,[0,0.34,0]);part(ball(0.17),m.yellow,g,[0.27,0.66,0]);part(ell(0.12,0.03,0.09),m.orange,g,[0.46,0.63,0]);part(ell(0.1,0.12,0.08),m.yellow,g,[-0.34,0.46,0],[0,0,0.7]);for(const s of [-1,1]){part(ell(0.2,0.13,0.05),X.banana,g,[-0.04,0.37,s*0.23]);part(cyl(0.02,0.14),m.orange,g,[0.02,0.08,s*0.1]);part(ell(0.14,0.018,0.11),m.orange,g,[0.07,0.02,s*0.11]);}},
  /* the food chains */
  padi(g){for(let i=0;i<9;i++){const a=i*2.4,r=0.05+i*0.02,t=grp(g,Math.cos(a)*r,0,Math.sin(a)*r);t.rotation.set(Math.sin(a)*0.28,0,-Math.cos(a)*0.28);part(cyl(0.012,0.85),i%3?c2.hijau:c2.hijauT,t,[0,0.42,0]);if(i%3)for(let k=0;k<5;k++)part(ell(0.028,0.045,0.028,8,6),m.gold,t,[(k%2-0.5)*0.05,0.72+k*0.05,0]);else part(ell(0.03,0.34,0.01),c2.hijau,t,[0.05,0.55,0],[0,0,-0.2]);}},
  ganggang(g){for(let i=0;i<6;i++){const t=grp(g,Math.cos(i*1.05)*0.2,0,Math.sin(i*1.05)*0.14);for(let k=0;k<6;k++)part(ell(0.07,0.1,0.025),i%2?c2.hijau:c2.hijauT,t,[Math.sin(k*1.2+i)*0.06,0.08+k*0.14,0]);}part(ell(0.35,0.06,0.25),X.stone,g,[0,0.03,0]);},
  udang(g){for(let i=0;i<7;i++){const a=-0.5+i*0.42;part(ell(0.11-i*0.009,0.13-i*0.011,0.1-i*0.008),i%2?c2.merahm:m.pink,g,[0.28-i*0.1+Math.cos(a)*0.02,0.42+Math.sin(a)*0.22-(i>4?(i-4)*0.06:0),0],[0,0,0.2-i*0.2]);}part(ell(0.15,0.12,0.1),c2.merahm,g,[0.38,0.34,0]);for(const s of [-1,1]){box(0.5,0.012,0.012,m.red,g,[0.62,0.5,s*0.06],[0,s*0.2,0.5],false);part(ell(0.09,0.03,0.09),m.red,g,[-0.42,0.36,s*0.07],[0,s*0.5,0.4]);}for(let i=0;i<4;i++)box(0.018,0.2,0.1,m.red,g,[0.24-i*0.11,0.22,0],[0,0,-0.2],false);},
  ikan(g){part(ell(0.36,0.2,0.1),m.orange,g,[0.05,0.45,0]);for(const s of [-1,1])part(ell(0.13,0.05,0.02),m.orange,g,[-0.4,0.45+s*0.09,0],[0,0,-s*0.7]);for(const x of [0.16,-0.08])part(new THREE.TorusGeometry(0.17,0.026,8,24),m.white,g,[x,0.45,0],[0,PI/2,0],false).scale.set(0.56,1.1,1);part(ell(0.13,0.07,0.02),m.orange,g,[0,0.65,0]);},
  hiu(g){part(ell(0.72,0.24,0.22),c2.abu,g,[0,0.5,0]);part(ell(0.6,0.15,0.18),m.white,g,[0.08,0.41,0]);const f=part(cone(0.15,0.36,4),c2.abuT,g,[-0.02,0.82,0],[0,0,0.35]);f.scale.z=0.3;for(const s of [-1,1]){part(ell(0.24,0.07,0.03),c2.abuT,g,[-0.78,0.5+s*0.13,0],[0,0,-s*0.95]);part(ell(0.12,0.03,0.24),c2.abuT,g,[0.18,0.36,s*0.26],[s*0.3,s*0.5,0]);}},
  /* growing up */
  telurkupu(g){const l=grp(g,0,0.14,0);part(ell(0.5,0.03,0.3),c2.hijau,l);box(0.95,0.02,0.02,c2.hijauT,l,[0,0.03,0],null,false);for(let i=0;i<6;i++)part(ball(0.055,14,10),m.white,l,[-0.1+(i%3)*0.12,0.07,-0.07+Math.floor(i/3)*0.13]);},
  ulat(g){const l=grp(g,0,0.14,0);part(ell(0.5,0.03,0.3),c2.hijau,l);for(let i=0;i<7;i++)part(ball(0.095,16,12),i%2?m.yellow:c2.hijauT,l,[-0.33+i*0.105,0.1+Math.abs(Math.sin(i*0.9))*0.07,0]);part(ball(0.11),m.orange,l,[0.42,0.16,0]);for(const s of [-1,1])box(0.012,0.13,0.012,m.dark,l,[0.46,0.3,s*0.04],[s*0.25,0,-0.2],false);},
  kepompong(g){box(1.0,0.07,0.09,m.woodD,g,[0,1.0,0]);part(cyl(0.02,0.14),m.white,g,[0,0.92,0]);part(ell(0.15,0.3,0.15),c2.hijau,g,[0,0.6,0]);for(let i=0;i<4;i++)part(new THREE.TorusGeometry(0.135-Math.abs(i-1.3)*0.018,0.018,8,20),c2.hijauT,g,[0,0.46+i*0.1,0],[PI/2,0,0],false);for(const x of [-0.45,0.45])box(0.07,1.0,0.07,m.woodD,g,[x,0.5,0]);},
  kupu(g){const b=grp(g,0,0.5,0);b.rotation.set(-0.75,0.3,0);b.scale.setScalar(1.25);part(ell(0.05,0.3,0.05),m.dark,b);for(const s of [-1,1]){part(ell(0.26,0.22,0.02),m.orange,b,[s*0.28,0.16,0],[0,0,s*0.5]);part(ell(0.18,0.17,0.02),m.yellow,b,[s*0.2,-0.17,0],[0,0,-s*0.4]);part(ell(0.08,0.07,0.025),m.white,b,[s*0.36,0.2,0],null,false);part(ell(0.06,0.055,0.025),m.red,b,[s*0.22,-0.18,0],null,false);box(0.012,0.2,0.012,m.dark,b,[s*0.06,0.36,0],[0,0,-s*0.35],false);}},
  telurkatak(g){part(cyl(0.55,0.04,0.55,36),m.aqua,g,[0,0.03,0],null,false);for(let i=0;i<12;i++){const a=i*2.4,r=0.1*Math.sqrt(i);part(ball(0.1,14,10),c2.bening,g,[Math.cos(a)*r,0.12,Math.sin(a)*r],null,false);part(ball(0.04,10,8),m.dark,g,[Math.cos(a)*r,0.12,Math.sin(a)*r],null,false);}},
  berudu(g,kaki){part(cyl(0.55,0.04,0.55,36),m.aqua,g,[0,0.03,0],null,false);const mt=kaki?c2.hijauT:m.dark;part(ell(0.21,0.15,0.16),mt,g,[0.16,0.24,0]);for(let i=0;i<6;i++)part(ell(0.07,0.1-i*0.012,0.025),mt,g,[-0.08-i*0.08,0.25,Math.sin(i*1.1)*0.05]);if(kaki)for(const s of [-1,1]){part(ell(0.13,0.04,0.04),mt,g,[0.02,0.15,s*0.18],[0,s*0.7,0]);part(ell(0.07,0.02,0.06),mt,g,[-0.08,0.11,s*0.26]);}},
  berudukaki(g){HW.berudu(g,true);}
};
K.modelHewan=HW; // also used by desa.js and laut.js
const buat=(id,s=1,ry=-0.45)=>{const g=grp(),h=grp(g);HW[id](h);h.rotation.y=ry;h.scale.setScalar(s);g.userData.h=h;return g;};
const N=()=>({sapi:L('Sapi','Cow'),kelinci:L('Kelinci','Rabbit'),belalang:L('Belalang','Grasshopper'),elang:L('Elang','Eagle'),ular:L('Ular','Snake'),singa:L('Singa','Lion'),ayam:L('Ayam betina','Hen'),beruang:L('Beruang','Bear'),katak:L('Katak','Frog'),kucing:L('Kucing','Cat'),penyu:L('Penyu','Sea turtle'),paus:L('Paus','Whale'),
  unta:L('Unta','Camel'),kadal:L('Kadal','Lizard'),pinguin:L('Pinguin','Penguin'),beruangkutub:L('Beruang kutub','Polar bear'),gurita:L('Gurita','Octopus'),monyet:L('Monyet','Monkey'),harimau:L('Harimau','Tiger'),bebek:L('Bebek','Duck'),
  padi:L('Padi','Rice plant'),ganggang:L('Ganggang','Seaweed'),udang:L('Udang','Shrimp'),ikan:L('Ikan kecil','Small fish'),hiu:L('Hiu','Shark'),
  telurkupu:L('Telur kupu-kupu','Butterfly eggs'),ulat:L('Ulat','Caterpillar'),kepompong:L('Kepompong','Pupa'),kupu:L('Kupu-kupu','Butterfly'),telurkatak:L('Telur katak','Frog eggs'),berudu:L('Berudu','Tadpole'),berudukaki:L('Berudu berkaki','Tadpole with legs')});
const panggung=(U,x=0,z=0.7,r=0.95)=>{const g=put(U,new THREE.Group(),x,0,z);part(cyl(r,0.08,r,44),m.white,g,[0,0.04,0]);g.userData.kaki=grp(g,0,0,r);return g;};
// the camera: close and low for one animal on its stage, further away and higher for a whole row; the two people come along
function kamera(me,guru){const v=K.view,tall=K.camera.aspect<0.9,h={phi:v.phi,r:v.r,y:v.tgt.y,z:v.tgt.z},a=me.position.clone(),b=guru.position.clone();
  return {dekat(){v.phi=1.2;v.r=h.r*(tall?0.6:0.72);v.tgt.y=tall?-0.75:0.75;v.tgt.z=0.6;me.position.set(tall?-1.75:-2.4,0,-0.8);guru.position.set(tall?1.75:2.4,0,-0.8);},
    rendah(){v.phi=1.17;v.r=h.r*(tall?0.95:0.9);v.tgt.y=tall?-1.5:0.6;v.tgt.z=0.4;},
    jauh(){v.phi=h.phi;v.r=h.r;v.tgt.y=h.y;v.tgt.z=h.z;me.position.copy(a);guru.position.copy(b);}};}

/* ---------- put things in order: tap them one after the other, they go to their place in a row at the back ---------- */
function urutan(U,G,{ids,nama,task,pts=15,hint,panah=true,next}){
  const tall=K.camera.aspect<0.9,n=ids.length,S=tall?1.5:1.7,x0=-(n-1)*S/2,tags=[],all=[],ring=[];let k=0,live=true;
  ids.forEach((_,i)=>{const r=put(U,new THREE.Group(),x0+i*S,0,-1.15);part(cyl(0.62,0.05,0.62,40),m.white,r,[0,0.03,0],null,false);ring.push(r);tags.push(U.tag(r,String(i+1),{dy:0.3,cls:'q'}));
    if(panah&&i){const a=put(U,new THREE.Group(),x0+(i-0.5)*S,0.1,-1.15);box(0.2,0.05,0.09,m.red,a,[-0.06,0,0]);part(cone(0.11,0.18,3),m.red,a,[0.11,0,0],[0,0,-PI/2]).scale.z=0.35;ring.push(a);}});
  hewan.acak(ids).forEach((id,i)=>{const g=put(U,buat(id,tall?1.45:1.15),...(tall?[i<3?-2.45+i*2.45:(n===4?0:-1.25+(i-3)*2.5),0.02,i<3?1.05:3.35]:[-(n-1)*0.95+i*1.9,0.02,1.25]));touch(g,[tall?2.0:1.6,1.3,1.5],[0,0.55,0]);let tg=U.tag(grp(g,0,0,0.6),nama[id],{dy:0,below:true,color:CO});all.push(g);
    g.userData.tap=()=>{if(!live||!G.running||g.userData.set)return;const p=g.position,v=V(p.x,1.5,p.z);if(ids[k]!==id){U.wrong(G,pts,v);G.say(hint());U.hop(g,0.08,240);return;}
      g.userData.set=true;tg.remove();const a=p.clone(),b=v3(x0+k*S,0.06,-1.15),q=k++;tags[q].remove();K.sfx('pick');K.tween(600,h=>{p.lerpVectors(a,b,h);p.y+=Math.sin(h*PI)*0.9;g.scale.setScalar(1-(tall?0.4:0.2)*h);}).then(()=>{if(U.alive())tags.push(U.tag(g,nama[id],tall&&q%2?{dy:1.35,color:CO}:{dy:-0.35,below:true,color:CO}));});
      G.done(task,v);if(k===n){live=false;U.after(1000,()=>all.slice().sort((x,y)=>x.position.x-y.position.x).forEach((o,i)=>U.after(i*130,()=>U.hop(o,0.3))));U.after(2900,()=>{[...all,...ring].forEach(o=>gone(U,o));tags.forEach(t=>t.remove());next();});}};});
}

const makan=()=>[L('Belum tepat. Pikirkan: apakah hewan ini makan tumbuhan, daging, atau keduanya?','Not quite. Think: does this animal eat plants, meat or both?'),L('Belum tepat. Siapa yang dimakan lebih dulu? Mulai dari tumbuhan.','Not quite. Who is eaten first? Start with the plant.'),L('Belum tepat. Lihat lagi siapa memakan siapa di dalam rantai makanan.','Not quite. Look again at who eats whom in the food chain.')];
const tumbuh=()=>[L('Belum tepat. Semuanya dimulai dari telur, lalu tubuhnya berubah sedikit demi sedikit.','Not quite. It all starts with an egg, then the body changes little by little.'),L('Belum tepat. Hewan yang menyusui anaknya biasanya melahirkan.','Not quite. Animals that feed their babies with milk usually give birth.'),L('Hitung lagi dengan teliti. Baca jumlah harinya satu per satu.','Count again carefully. Read the number of days one by one.')];
const rumah=()=>[L('Belum tepat. Bayangkan tubuhnya: cocok untuk tempat panas, dingin, berair, atau berpohon?','Not quite. Picture its body: is it made for heat, cold, water or trees?'),L('Coba ketuk semak yang bergoyang.','Try tapping where the leaves are shaking.'),L('Belum tepat. Bagian tubuh itu membantu hewan hidup di tempatnya.','Not quite. That body part helps the animal live in its own place.')];

// open country: grass, sky, a few trees at the back
function alam(R,sky=0xbfe6f7){const U=T.begin(R,sky);U.gr=T.ground(U.W,40,14,x=>{x.fillStyle='#8cc56a';x.fillRect(0,0,256,256);for(let i=0;i<90;i++){x.fillStyle=i%2?'#7eb95c':'#9bd078';x.fillRect((i*53)%256,(i*97)%256,9,4);}});
  for(const [x,z,s] of [[-5.2,-3.2,1.2],[5.3,-3.4,1.3],[-2.6,-5.2,1.3],[2.4,-5.4,1.4],[-6.6,-0.6,1.1],[6.8,-0.8,1.15]])T.tree(U.W,x,z,s);return U;}

K.addPack({
  units:[{id:'u15',premium:true,title:{id:'Dunia Hewan',en:'Animal World'},color:CO,shade:SH}],
  episodes:[
  /* ---- food chains ---- */
  {
    id:'hew1',unit:'u15',no:34,says:makan,
    title:{id:'Rantai Makanan',en:'Food Chains'},color:CO,shade:SH,icon:'ring',
    blurb:{id:'Di alam: kenali makanan hewan, susun rantai makanan di sawah dan laut, lalu jaga keseimbangannya',en:'In nature: find out what animals eat, build food chains in a rice field and the sea, and keep them in balance'},time:200,max:410,
    goal:{id:'Siapa makan siapa? Kenali hewan pemakan tumbuhan dan daging, susun rantai makanan di sawah dan di laut, lalu pikirkan apa yang terjadi kalau satu hewan hilang.',
          en:'Who eats whom? Meet plant eaters and meat eaters, build the food chains of a rice field and the sea, then work out what happens when one animal disappears.'},
    how:{id:'Pilih makanan hewan · ketuk makhluk hidup sesuai urutan dimakan · salah mengurangi 15 poin',en:'Choose what the animal eats · tap the living things in the order they are eaten · a mistake costs 15 points'},
    build(G,R){
      const U=alam(R);U.view(3.9,0.5,2.3);const nm=N();
      G.say(L('Pak Guru: "Semua makhluk hidup saling membutuhkan. Kalau satu hilang, yang lain ikut merasakan!"','Teacher: "All living things need each other. When one is missing, the others feel it too!"'));
      G.task('makan',L('Kenali makanan 6 hewan','Find out what 6 animals eat'),6,15);
      G.task('rantai',L('Susun 2 rantai makanan','Build 2 food chains'),9,10);
      G.task('akibat',L('Jawab 3 teka-teki alam','Solve 3 nature puzzles'),3,25);
      const card=U.card(''),me=player(U,-4.0,-2.0,0.6),kam=kamera(me,kid(U,'guruL',4.1,-2.2,-0.6));kam.dekat();
      const JN={herbi:L('Tumbuhan (herbivor)','Plants (herbivore)'),karni:L('Hewan lain (karnivor)','Other animals (carnivore)'),omni:L('Tumbuhan dan hewan (omnivor)','Plants and animals (omnivore)')};
      let now=null,nt=null;const ganti=(id,label)=>{if(now){gone(U,now);if(nt)nt.remove();nt=null;}now=panggung(U);const h=buat(id,1.35);h.position.y=0.08;now.add(h);if(label)nt=U.tag(now.userData.kaki,nm[id],{dy:0,below:true,color:CO,cls:'big'});U.hop(h,0.25);};
      const q1=quiz(U,G,card,{list:hewan.makan().map(q=>({id:q.id,opsi:q.opsi.map(x=>JN[x])})),task:'makan',title:i=>L(`Hewan ${i+1} dari 6`,`Animal ${i+1} of 6`),hint:()=>makan()[0],body:()=>para(L('Apa makanan hewan ini?','What does this animal eat?'),'margin:0'),show:q=>ganti(q.id,true),right:()=>U.hop(now.children[1],0.35),pos:()=>V(0,2,0.7),next:()=>{gone(U,now);nt.remove();now=nt=null;kam.jauh();sawah();}});
      const ket=t=>{card.title(t);card.set(para(L('Ketuk dari yang pertama dimakan. Panah menunjuk ke pemakannya.','Start with what is eaten first. The arrow points to the one that eats it.')));card.fold(false);};
      let air=null;
      function sawah(){ket(L('Rantai makanan di sawah','Food chain in the rice field'));urutan(U,G,{ids:hewan.RANTAI.sawah,nama:nm,task:'rantai',pts:15,hint:()=>makan()[1],next:laut});}
      function laut(){air=put(U,new THREE.Group(),0,0,0);no(part(cyl(5.4,0.02,5.4,64),M(0x4fa6d6),air,[0,0.012,0.4],null,false));no(part(cyl(5.7,0.015,5.7,64),c2.pasir,air,[0,0.006,0.4],null,false));ket(L('Rantai makanan di laut','Food chain in the sea'));urutan(U,G,{ids:hewan.RANTAI.laut,nama:nm,task:'rantai',pts:15,hint:()=>makan()[1],next:()=>{gone(U,air);kam.dekat();q3.show();}});}
      const AK={katak:[L('Semua katak di sawah hilang. Apa yang terjadi pada belalang?','All the frogs in the rice field are gone. What happens to the grasshoppers?'),L('Jumlahnya bertambah banyak','There are more and more of them'),L('Semuanya ikut hilang','They all disappear too'),L('Mereka berubah menjadi katak','They turn into frogs')],
        padi:[L('Semua padi mati karena kekeringan. Siapa yang paling dulu kehabisan makanan?','All the rice dies because it is too dry. Who runs out of food first?'),nm.belalang,nm.elang,nm.ular],
        matahari:[L('Dari mana padi mendapat energi untuk membuat makanannya?','Where does the rice plant get the energy to make its food?'),L('Dari cahaya Matahari','From sunlight'),L('Dari belalang','From grasshoppers'),L('Dari elang','From eagles')],
        pengurai:[L('Siapa yang mengubah daun gugur menjadi tanah yang subur?','Who turns fallen leaves into rich soil?'),L('Jamur dan cacing','Fungi and worms'),L('Ular dan elang','Snakes and eagles'),L('Belalang dan udang','Grasshoppers and shrimps')]};
      const ART={katak:g=>{const h=buat('belalang',1.2);g.add(h);for(const [x,z] of [[-0.7,0.35],[0.65,-0.35]]){const k=buat('belalang',0.7,-0.2);k.position.set(x,0,z);g.add(k);}},padi:g=>{for(const [x,z] of [[0,0.2],[-0.5,-0.2],[0.5,-0.2]]){const k=buat('padi',1.15);k.position.set(x,0,z);k.rotation.z=x*-0.5;g.add(k);}},
        matahari:g=>{g.add(buat('padi',1.2));const s=grp(g,0.75,1.75,-0.3);part(ball(0.26),m.yellow,s);for(let i=0;i<10;i++){const a=i/10*PI*2;part(cone(0.05,0.17,8),m.gold,s,[Math.cos(a)*0.4,Math.sin(a)*0.4,0],[0,0,a-PI/2]);}},
        pengurai:g=>{part(ell(0.8,0.16,0.55),m.soil,g,[0,0.05,0]);for(const [x,z,r] of [[-0.35,0.1,0.8],[0.1,0.25,2.2],[0.35,-0.1,0.3]])part(ell(0.2,0.015,0.1),m.orange,g,[x,0.23,z],[0,r,0]);for(const [x,s] of [[-0.1,1],[0.5,0.75]]){part(cyl(0.06*s,0.36*s),m.white,g,[x,0.3*s,-0.1]);part(ell(0.2*s,0.12*s,0.2*s),m.red,g,[x,0.5*s,-0.1]);}for(let i=0;i<6;i++)part(ball(0.05,12,8),m.pink,g,[-0.7+i*0.075,0.2+Math.sin(i)*0.04,0.3]);}};
      const q3=quiz(U,G,card,{list:hewan.akibat().map(id=>({id,opsi:AK[id].slice(1)})),task:'akibat',title:i=>L(`Teka-teki alam ${i+1} dari 3`,`Nature puzzle ${i+1} of 3`),hint:()=>makan()[2],body:q=>para(AK[q.id][0],'margin:0'),show:q=>{if(now)gone(U,now);now=panggung(U,0,0.7,1.1);const g=grp(now,0,0.08,0);ART[q.id](g);},pos:()=>V(0,2,0.7),next:()=>wave(U,me)});
      q1.show();
    }
  },
  /* ---- growing up ---- */
  {
    id:'hew2',unit:'u15',no:35,says:tumbuh,
    title:{id:'Metamorfosis',en:'Metamorphosis'},color:CO,shade:SH,icon:'star-round',
    blurb:{id:'Di alam: ikuti pertumbuhan kupu-kupu dan katak, lalu hitung harinya',en:'In nature: follow a butterfly and a frog as they grow, then count the days'},time:210,max:470,
    goal:{id:'Ulat bisa berubah menjadi kupu-kupu! Susun tahap hidup kupu-kupu dan katak, tebak hewan yang bertelur dan melahirkan, lalu hitung lama perubahannya.',
          en:'A caterpillar can turn into a butterfly! Put the life stages of a butterfly and a frog in order, guess who lays eggs and who gives birth, then count how long the change takes.'},
    how:{id:'Ketuk tahap hidup sesuai urutan · pilih bertelur atau melahirkan · hitung harinya · salah mengurangi 15 poin',en:'Tap the life stages in order · choose eggs or birth · count the days · a mistake costs 15 points'},
    build(G,R){
      const U=alam(R);U.view(3.9,0.5,2.3);const nm=N();
      G.say(L('Bu Guru: "Metamorfosis adalah perubahan bentuk tubuh hewan sampai menjadi dewasa."','Teacher: "Metamorphosis means that the body of an animal changes its shape until it is grown up."'));
      G.task('tumbuh',L('Susun 2 daur hidup','Put 2 life cycles in order'),8,15);
      G.task('lahir',L('Kenali cara lahir 6 hewan','Find out how 6 animals are born'),6,15);
      G.task('hari',L('Hitung 3 soal hari','Solve 3 day sums'),3,30);
      const card=U.card(''),me=player(U,-4.0,-2.0,0.6),kam=kamera(me,kid(U,'guruP',4.1,-2.2,-0.6));
      const ket=t=>{card.title(t);card.set(para(L('Ketuk dari tahap yang paling awal.','Start with the earliest stage.')));card.fold(false);};
      function daur(k,t,next){ket(t);urutan(U,G,{ids:hewan.TUMBUH[k],nama:nm,task:'tumbuh',pts:15,hint:()=>tumbuh()[0],next});}
      const CL={telur:L('Bertelur','It lays eggs'),lahir:L('Melahirkan','It gives birth')};
      let now=null,nt=null;
      const q2=quiz(U,G,card,{list:hewan.lahir().map(q=>({id:q.id,opsi:q.opsi.map(x=>CL[x])})),task:'lahir',basis:40,title:i=>L(`Hewan ${i+1} dari 6`,`Animal ${i+1} of 6`),hint:()=>tumbuh()[1],body:()=>para(L('Bagaimana hewan ini berkembang biak?','How does this animal have its young?'),'margin:0'),
        show:q=>{if(now){gone(U,now);nt.remove();}now=panggung(U);const h=buat(q.id,1.35);h.position.y=0.08;now.add(h);nt=U.tag(now.userData.kaki,nm[q.id],{dy:0,below:true,color:CO,cls:'big'});U.hop(h,0.25);},
        right:q=>{const g=grp(now,0.85,0.08,0.55);if(hewan.LAHIR[q.id]==='telur')for(const [x,z] of [[0,0],[0.17,0.1],[-0.12,0.16]])part(ell(0.09,0.12,0.09),m.white,g,[x,0.11,z]);else g.add(buat(q.id,0.5));K.tween(350,k=>g.scale.setScalar(0.05+0.95*k));},pos:()=>V(0,2,0.7),next:()=>{gone(U,now);nt.remove();kam.jauh();waktu();}});
      const hr=hewan.hari(),HQ={semua:L('Berapa hari dari telur sampai menjadi kupu-kupu?','How many days from egg to butterfly?'),sejakmenetas:L('Berapa hari dari telur menetas sampai menjadi kupu-kupu?','How many days from the hatching of the egg to the butterfly?'),beda:L('Berapa hari lebih lama masa ulat daripada masa kepompong?','How many days longer is the caterpillar stage than the pupa stage?')},hari=n=>L(`${n} hari`,`${n} days`);
      function waktu(){const tall=K.camera.aspect<0.9;['telurkupu','ulat','kepompong','kupu'].forEach((id,i)=>{const x=-2.7+i*1.8,g=put(U,new THREE.Group(),x,0,0.5);part(cyl(0.72,0.1,0.72,40),i<3?m.white:m.yellow,g,[0,0.05,0]);const h=buat(id,1.05);h.position.y=0.1;g.add(h);U.tag(g,nm[id],{dy:tall&&i%2?1.55:-0.05,below:!(tall&&i%2),color:CO});if(i<3)U.tag(g,hari(hr[id]),{dy:tall&&i%2?2.3:1.5,cls:'q'});if(i){const a=put(U,new THREE.Group(),x-0.9,0.12,0.5);part(cone(0.12,0.22,3),m.red,a,null,[0,0,-PI/2]).scale.z=0.35;}});q3.show();}
      const q3=quiz(U,G,card,{list:hr.soal.map(q=>({id:q.id,opsi:q.opsi.map(hari)})),task:'hari',basis:28,title:i=>L(`Soal hari ${i+1} dari 3`,`Day sum ${i+1} of 3`),hint:()=>tumbuh()[2],body:q=>big(HQ[q.id],17),pos:()=>V(0,2,0.5),next:()=>wave(U,me)});
      daur('kupu',L('Daur hidup kupu-kupu','Life cycle of a butterfly'),()=>daur('katak',L('Daur hidup katak','Life cycle of a frog'),()=>{kam.dekat();q2.show();}));
    }
  },
  /* ---- where animals live ---- */
  {
    id:'hew3',unit:'u15',no:36,says:rumah,
    title:{id:'Rumah Para Hewan',en:'Animal Homes'},color:CO,shade:SH,icon:'home',
    blurb:{id:'Di alam: antar hewan ke habitatnya, cari yang bersembunyi, dan pelajari keistimewaan tubuhnya',en:'In nature: take animals to their habitat, find the hidden ones and learn what makes their bodies special'},time:210,max:440,
    goal:{id:'Setiap hewan punya rumah yang cocok! Antar mereka ke gurun, kutub, laut, atau hutan, cari hewan yang bersembunyi, lalu tebak keistimewaan tubuhnya.',
          en:'Every animal has a home that suits it! Take them to the desert, the ice, the sea or the forest, find the animals that are hiding, then guess what their bodies can do.'},
    how:{id:'Ketuk tempat hidup yang cocok · ketuk hewan yang bersembunyi · pilih jawaban · salah mengurangi 15 poin',en:'Tap the place where it lives · tap the hidden animals · choose the answer · a mistake costs 15 points'},
    build(G,R){
      const U=alam(R);U.view(4.0,0.5,2.3);const nm=N();
      G.say(L('Pak Guru: "Tubuh setiap hewan cocok dengan tempat hidupnya. Itu namanya adaptasi!"','Teacher: "The body of every animal fits the place where it lives. That is called adaptation!"'));
      G.task('rumah',L('Antar 8 hewan ke rumahnya','Take 8 animals home'),8,12);
      G.task('cari',L('Temukan 5 hewan tersembunyi','Find 5 hidden animals'),5,20);
      G.task('ciri',L('Jawab 4 soal keistimewaan','Answer 4 questions about special bodies'),4,20);
      const card=U.card(''),kam=kamera(grp(),grp()),stuff=[],keep=o=>{stuff.push(o);return o;},clear=()=>stuff.splice(0).forEach(o=>{if(o.el)o.remove();else gone(U,o);});let phase='',n=0,flash=null;
      /* part 1: four little worlds */
      const TN={gurun:L('Gurun','Desert'),kutub:L('Kutub','Polar ice'),laut:L('Lautan','Ocean'),hutan:L('Hutan','Forest')},TC={gurun:'#c48a2c',kutub:'#5d8fb0',laut:'#2f6ea8',hutan:'#3d7a3a'};
      const DIO={gurun(g){part(cyl(0.95,0.16,0.95,44),c2.pasir,g,[0,0.08,0]);part(ell(0.5,0.18,0.3),c2.pasir,g,[-0.3,0.16,-0.4]);part(cyl(0.09,0.75),m.green,g,[0.45,0.5,-0.45]);part(ball(0.09),m.green,g,[0.45,0.88,-0.45]);for(const s of [-1,1]){box(0.22,0.09,0.09,m.green,g,[0.45+s*0.16,0.5+s*0.08,-0.45]);part(cyl(0.05,0.24),m.green,g,[0.45+s*0.25,0.62+s*0.08,-0.45]);}},
        kutub(g){part(cyl(0.95,0.16,0.95,44),m.white,g,[0,0.08,0]);part(cone(0.34,0.7,6),M(0xd5eefa),g,[-0.4,0.45,-0.45]);part(cone(0.22,0.45,6),M(0xbfe3f5),g,[0.1,0.34,-0.55]);part(new THREE.SphereGeometry(0.3,20,10,0,PI*2,0,PI/2),m.white,g,[0.5,0.16,-0.35]);part(ell(0.1,0.12,0.05),m.dark,g,[0.5,0.2,-0.07],null,false);},
        laut(g){part(cyl(0.95,0.16,0.95,44),M(0x3f93cc),g,[0,0.08,0]);for(const [x,z,s] of [[-0.45,-0.4,1],[0.4,-0.5,0.8],[0.15,-0.6,0.6]])part(new THREE.TorusGeometry(0.2*s,0.06*s,10,20,PI),M(0x8fd0ee),g,[x,0.15,z]);part(cyl(0.05,0.3),m.red,g,[0.62,0.3,-0.2]);part(ball(0.1),m.red,g,[0.62,0.2,-0.2]);},
        hutan(g){part(cyl(0.95,0.16,0.95,44),c2.hijauT,g,[0,0.08,0]);T.tree(g,-0.4,-0.45,0.48);T.tree(g,0.42,-0.5,0.55);T.tree(g,0.03,-0.65,0.42);}};
      const antre=hewan.rumah();let now=null,nt=null,busy=false;const tall=K.camera.aspect<0.9,BS=tall?1.65:1,isi={gurun:0,kutub:0,laut:0,hutan:0};
      function p1(){phase='rumah';hewan.TEMPAT.forEach((k,i)=>{const g=keep(tall?put(U,new THREE.Group(),i%2?1.8:-1.8,0,i<2?-2.75:1.2):put(U,new THREE.Group(),-3.05+i*2.03,0,-0.75));g.scale.setScalar(BS);DIO[k](g);touch(g,[2.0,tall?0.9:1.5,tall?1.8:2.1],[0,tall?0.4:0.6,0]);keep(U.tag(g,TN[k],{dy:1.45*BS,color:TC[k],cls:'big'}));g.userData.tap=()=>antar(k,g);});baru();}
      function baru(){busy=false;const id=antre[n];now=keep(tall?put(U,buat(id,1.75),0,0.04,4.35):put(U,buat(id,1.25),0,0.04,1.75));nt=keep(U.tag(grp(now,0,0,0.6),nm[id],{dy:0,below:true,color:CO,cls:'big'}));U.hop(now,0.25);card.title(L(`Antar hewan ${n+1} dari 8`,`Take home ${n+1} of 8`));card.set(para(L('Di mana hewan ini hidup? Ketuk tempatnya.','Where does this animal live? Tap the place.'),'margin:0'));card.fold(false);}
      function antar(k,g){if(!G.running||phase!=='rumah'||busy)return;const id=antre[n],v=V(g.position.x,1.7,g.position.z);if(hewan.RUMAH[id]!==k){U.wrong(G,15,v);G.say(rumah()[0]);return;}
        busy=true;nt.remove();const o=now,p=o.position,a=p.clone(),b=v3(g.position.x+(isi[k]?0.42:-0.4)*BS,0.16*BS,g.position.z+(0.36+isi[k]*0.2)*BS);isi[k]++;K.sfx('pick');K.tween(600,h=>{p.lerpVectors(a,b,h);p.y+=Math.sin(h*PI)*0.9;o.scale.setScalar(1-0.45*h);});G.done('rumah',v);n++;U.after(1050,()=>{if(n<8)baru();else{phase='';U.after(900,()=>{clear();n=0;kam.rendah();p2();});}});}
      /* part 2: peeping out from behind bushes, a trunk, a rock and tall grass */
      const semak=(x,z,s=1)=>{const g=keep(put(U,new THREE.Group(),x,0,z));for(const [a,b,c,r] of [[0,0.32,0,0.42],[-0.4,0.24,0.05,0.32],[0.42,0.25,0.04,0.33]])part(ell(r,r*0.8,r*0.8),a?X.leaf2:m.leaf,g,[a,b,c]);g.scale.setScalar(s);no(g);return g;};
      function p2(){phase='cari';card.title(L('Hewan yang bersembunyi','Hidden animals'));card.set(para(L('Warna tubuh membantu hewan bersembunyi. Temukan 5 hewan!','Their colours help animals to hide. Find 5 animals!'))+`<div class="opts"><button type="button" data-h="1">${esc(L('Petunjuk (−15)','Hint (−15)'))}</button></div>`);card.fold(false);
        // place: the animal (x,y,z, turn, size) and what hides it
        const tp=hewan.acak([[-2.9,0.1,-0.5,0.5],[0.1,0.1,-1.3,-0.5],[2.9,0.1,-0.4,-2.4],[-1.5,0.1,1.2,-0.4],[1.7,0.1,1.45,-2.6]]),hide=[];
        hewan.SEMBUNYI.forEach((id,i)=>{const [x,y,z,ry]=tp[i],g=keep(put(U,buat(id,id==='kelinci'?0.95:1.0,ry),x,y,z));touch(g,[1.15,1.15,0.9],[0,0.45,0]);hide[i]=semak(x+(i%2?0.28:-0.28),z+0.5,{kelinci:1.15,katak:0.9,ular:1.1,belalang:1.0,kadal:0.75}[id]);g.userData.b=hide[i];g.userData.tap=()=>ketemu(id,g);g.userData.id=id;});
        for(const [x,z,s] of [[-4.0,0.9,0.9],[4.1,0.9,0.95],[-1.4,-2.2,1.0],[1.6,-2.3,1.05],[3.6,-2.2,0.9],[0.2,0.3,0.7],[-3.7,-2.0,0.85],[3.2,2.4,0.65],[-3.1,2.3,0.6],[0.1,2.5,0.55]])semak(x,z,s);
        for(const [x,z] of [[-2.2,0.4],[2.2,0.2],[0.9,-0.9]]){const g=keep(put(U,new THREE.Group(),x,0,z));for(let i=0;i<7;i++)part(ell(0.025,0.28,0.015),i%2?c2.hijau:c2.hijauT,g,[Math.cos(i*2.4)*0.16,0.24,Math.sin(i*2.4)*0.12],[0,0,Math.cos(i*2.4)*-0.3]);no(g);}}
      const belum=()=>stuff.filter(o=>o.userData&&o.userData.id&&o.userData.b&&!o.userData.set);
      U.tick((dt,t)=>{if(flash)flash.rotation.z=Math.sin(t*14)*0.13;});
      function ketemu(id,g){if(!G.running||phase!=='cari'||g.userData.set)return;g.userData.set=true;if(flash===g.userData.b){flash.rotation.z=0;flash=null;}const p=g.position,a=p.clone();K.tween(450,k=>{p.y=a.y+Math.sin(k*PI)*0.5;p.z=a.z+0.85*k;});keep(U.tag(g,nm[id],{dy:1.1,color:CO}));G.done('cari',V(a.x,1.6,a.z));n++;if(n===5){phase='';U.after(2200,()=>{clear();n=0;kam.dekat();q3.show();});}}
      card.on(b=>{if(!b.dataset.h||!G.running||phase!=='cari'||flash)return;const o=belum()[0];if(!o)return;U.wrong(G,15,V(0,1.8,0));flash=o.userData.b;G.say(rumah()[1]);});
      /* part 3 */
      const CQ={unta:[L('Apa yang disimpan unta di punuknya?','What does a camel keep in its hump?'),L('Lemak sebagai cadangan makanan','Fat, as a store of food'),L('Pasir gurun','Desert sand'),L('Anak unta','A baby camel')],
        bebek:[L('Untuk apa selaput di kaki bebek?','What is the skin between the toes of a duck for?'),L('Mendayung saat berenang','To paddle when it swims'),L('Memanjat pohon','To climb trees'),L('Menggali lubang','To dig holes')],
        beruangkutub:[L('Mengapa beruang kutub punya bulu tebal dan lapisan lemak?','Why does a polar bear have thick fur and a layer of fat?'),L('Supaya tubuhnya tetap hangat','To keep its body warm'),L('Supaya bisa terbang','So that it can fly'),L('Supaya tidak perlu makan','So that it does not need to eat')],
        belalang:[L('Mengapa banyak belalang berwarna hijau seperti daun?','Why are many grasshoppers as green as leaves?'),L('Supaya sulit terlihat pemangsa','So that hunters do not see them easily'),L('Supaya bisa berbunga','So that they can grow flowers'),L('Supaya tahan api','So that fire cannot hurt them')],
        elang:[L('Untuk apa paruh elang melengkung dan tajam?','Why is the beak of an eagle hooked and sharp?'),L('Merobek daging mangsanya','To tear the meat of its prey'),L('Mengisap madu bunga','To suck nectar from flowers'),L('Menyaring lumpur','To sift mud')],
        gurita:[L('Apa yang dilakukan gurita saat terancam?','What does an octopus do when it is in danger?'),L('Menyemburkan tinta lalu kabur','It squirts ink and gets away'),L('Menggonggong keras','It barks loudly'),L('Tidur di atas pasir','It sleeps on the sand')]};
      const q3=quiz(U,G,card,{list:hewan.ciri().map(id=>({id,opsi:CQ[id].slice(1)})),task:'ciri',title:i=>L(`Keistimewaan ${i+1} dari 4`,`Special body ${i+1} of 4`),hint:()=>rumah()[2],body:q=>para(CQ[q.id][0],'margin:0'),
        show:q=>{clear();now=keep(panggung(U));const h=buat(q.id,1.35);h.position.y=0.08;now.add(h);keep(U.tag(now.userData.kaki,nm[q.id],{dy:0,below:true,color:CO,cls:'big'}));U.hop(h,0.25);},pos:()=>V(0,2,0.7),next:()=>{}});
      p1();
    }
  }]
});
})();
