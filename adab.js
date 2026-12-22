/* Episode pack: Unit "Adab & Akhlak" (adb1-adb3): good manners at home, honesty and trust, helping and being a good friend.
   Needs tempat.js listed before it in index.json. The short Arabic phrases are only shown on the card (K.adab.ARAB); nothing sacred is
   put on the floor or on things that are tapped. Everything is picked at random by K.adab, plain data without 3D, checked by test/adab.mjs. */
(function(){
const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};

const adab={
  // --- the right order ---
  URUT:{makan:['cuci','bismillah','makan','hamdalah'],tamu:['ketuk','sepatu','duduk','pamit'],pinjam:['izin','jaga','bersih','kembali']},
  // --- what to say: the right words first, then two that do not fit ---
  UCAP:{mulai:['basmalah','salam','yarham'],selesai:['hamdalah','salam','insya'],bertemu:['salam','hamdalah','insya'],janji:['insya','yarham','salam'],kagum:['masya','insya','salam'],bersin:['yarham','insya','masya'],salah:['istigfar','salam','yarham']},
  ARAB:{basmalah:'بِسْمِ اللّٰهِ',hamdalah:'اَلْحَمْدُ لِلّٰهِ',salam:'اَلسَّلَامُ عَلَيْكُمْ',insya:'إِنْ شَاءَ اللّٰهُ',masya:'مَا شَاءَ اللّٰهُ',yarham:'يَرْحَمُكَ اللّٰهُ',istigfar:'أَسْتَغْفِرُ اللّٰهَ'},
  ucap:()=>shuffle(Object.keys(adab.UCAP)).slice(0,5).map(id=>({id,opsi:adab.UCAP[id]})),
  TUA:['panggil','lelah','belum','bicara'],
  tua:()=>shuffle(adab.TUA).slice(0,3),
  // --- lost property: things with a kind, a colour and perhaps a star; the clues fit exactly one of them ---
  JENIS:['tas','topi','botol','buku'],WARNA:['merah','biru','hijau','kuning'],
  barang(){const s=[];for(const j of adab.JENIS)for(const w of adab.WARNA)s.push({j,w});return shuffle(s).slice(0,8).map(b=>({...b,b:!!rnd(2)}));},
  cocok:(x,[k,v])=>k==='j'?x.j===v:k==='bj'?x.j!==v:k==='w'?x.w===v:k==='bw'?x.w!==v:x.b===v,
  petunjuk(sisa){for(let t=0;;t++){const x=pick(sisa),k=t>400?1:2+rnd(2);
    const c=shuffle([['j',x.j],['w',x.w],['b',x.b],['bj',pick(adab.JENIS.filter(v=>v!==x.j))],['bw',pick(adab.WARNA.filter(v=>v!==x.w))]]).slice(0,k),h=l=>sisa.filter(y=>l.every(q=>adab.cocok(y,q))).length;
    if(c.some(q=>q[0]==='j')&&c.some(q=>q[0]==='bj')||c.some(q=>q[0]==='w')&&c.some(q=>q[0]==='bw'))continue;
    if(h(c)===1&&c.every((_,i)=>k===1||h(c.filter((_,j)=>j!==i))>1))return {x,c};}},
  // --- a message to remember ---
  TITIP:['buku','bola','apel','botol','pensil','kunci','topi','payung'],
  titip:()=>[3,4,5].map(n=>({ada:shuffle(adab.TITIP),minta:shuffle(adab.TITIP).slice(0,n)})),
  AMANAH:['pecah','contek','kembali','janji','surat'],
  amanah:()=>shuffle(adab.AMANAH).slice(0,4),
  // --- helping ---
  BANTU:['payung','botol','obat','bekal','sapu','pensil'],
  bantu:()=>shuffle(adab.BANTU).slice(0,5),
  BAIK:['makasih','maaf','ayo','boleh','hebat','semangat'],BURUK:['payah','pergi','salahmu','jelek'],
  kata:()=>shuffle([...shuffle(adab.BAIK).slice(0,5),...shuffle(adab.BURUK).slice(0,3)]),
  TEMAN:['ejek','minta','baru','kalah','gosip'],
  teman:()=>shuffle(adab.TEMAN).slice(0,4)
};
K.adab=adab;
if(!K.kit||!K.tempat)return; // plain data only (tests)

const {P,m,PI,V}=K.kit,L=K.kit.L||((id)=>id),T=K.tempat,{box,part,ell,lathe,M}=K,esc=T.esc,X=T.mat;
const {put,grp,kid,me:player,wave,para,big,touch,cyl,ball,cone,quiz,gone,panggung,simpan,kisi,urut,cari,strong}=T.alat;
const CO='#2e7d6b',SH='#1c5448',tall=()=>K.camera.aspect<0.9;
const krem=M(0xf1dfbd),nasi=M(0xfbf8ee),putih=M(0xffffff);

/* ---------- things ---------- */
// a speech bubble: somebody says something
const kata=(g,x,y,z,mt=m.white,s=1)=>{const o=grp(g,x,y,z);o.scale.setScalar(s);part(ell(0.34,0.23,0.07),mt,o);part(cone(0.08,0.2,14),mt,o,[-0.17,-0.24,0],[0,0,2.7]);for(let i=0;i<3;i++)part(ball(0.035,12,8),m.dark,o,[-0.13+i*0.13,0,0.07],null,false);return o;};
const piring=(g,isi,x=0)=>{part(lathe([[0,0],[0.24,0],[0.42,0.07],[0.4,0.08],[0.23,0.025],[0,0.025]],36),m.white,g,[x,0,0]);if(isi){part(new THREE.SphereGeometry(0.2,24,12,0,PI*2,0,PI/2),nasi,g,[x-0.06,0.03,-0.05]);part(ell(0.13,0.05,0.09),m.orange,g,[x+0.17,0.07,0.08]);for(let i=0;i<3;i++)part(ell(0.06,0.03,0.05),m.leaf,g,[x-0.08+i*0.08,0.06,0.2]);}};
const buku=(g,mt=m.blue,s=1)=>{const o=grp(g);o.scale.setScalar(s);box(0.6,0.13,0.78,mt,o,[0,0.07,0]);box(0.58,0.09,0.74,m.white,o,[0.03,0.07,0.01],null,false);return o;};
const pintu=(g,buka)=>{box(0.95,1.35,0.06,m.frame,g,[0,0.68,-0.05]);box(0.8,1.25,0.03,m.dark,g,[0,0.64,-0.01],null,false);const d=grp(g,-0.4,0.02,0.02,buka?-1.0:0);box(0.8,1.23,0.05,m.door,d,[0.4,0.62,0]);part(ball(0.045,12,8),m.gold,d,[0.7,0.6,0.05]);};
const URT={
  cuci(g){part(lathe([[0,0],[0.32,0],[0.45,0.3],[0.42,0.3],[0.3,0.05],[0,0.05]],36),m.white,g);part(cyl(0.37,0.02),X.water,g,[0,0.2,0],null,false);box(0.07,0.75,0.07,m.metal,g,[0,0.37,-0.45]);box(0.07,0.07,0.35,m.metal,g,[0,0.75,-0.3]);part(cyl(0.03,0.45),X.water,g,[0,0.5,-0.14],null,false);box(0.2,0.08,0.13,m.pink,g,[0.5,0.04,0.15]);},
  bismillah(g){piring(g,true);kata(g,0.12,0.85,0);},
  makan(g){piring(g,true);const s=grp(g,0.32,0.28,0.1);s.rotation.set(0.3,0,-0.7);box(0.045,0.45,0.03,X.steel,s,[0,0.2,0]);part(ell(0.08,0.11,0.03),X.steel,s,[0,-0.08,0]);},
  hamdalah(g){piring(g,false);kata(g,0.12,0.7,0,m.green);},
  ketuk(g){pintu(g,false);kata(g,0.45,1.05,0.25,m.white,0.85);},
  sepatu(g){for(const s of [-1,1]){const h=grp(g,s*0.2,0,0,0.3);part(ell(0.15,0.12,0.32),m.blue,h,[0,0.14,0.03]);part(ell(0.13,0.16,0.16),m.blue,h,[0,0.22,-0.14]);box(0.27,0.06,0.62,m.white,h,[0,0.03,0.01]);}},
  duduk(g){part(ell(0.5,0.16,0.5),m.red,g,[0,0.16,0]);part(ball(0.05,14,10),m.gold,g,[0,0.33,0]);for(const [x,z] of [[-0.4,-0.4],[0.4,-0.4],[-0.4,0.4],[0.4,0.4]])part(ball(0.06,12,8),m.gold,g,[x*0.9,0.14,z*0.9]);},
  pamit(g){pintu(g,true);part(cone(0.15,0.26,20),m.green,g,[0.15,0.13,0.55],[PI/2,0,0]);box(0.12,0.08,0.3,m.green,g,[0.15,0.13,0.3]);},
  izin(g){buku(g);kata(g,0.1,0.75,0);},
  jaga(g){const o=buku(g);o.position.y=0.2;part(ell(0.55,0.1,0.55),X.sheet,g,[0,0.1,0]);const h=new THREE.Shape();h.moveTo(0,-0.16);h.bezierCurveTo(-0.32,0.06,-0.14,0.28,0,0.11);h.bezierCurveTo(0.14,0.28,0.32,0.06,0,-0.16);part(new THREE.ExtrudeGeometry(h,{depth:0.05,bevelEnabled:false}),m.red,g,[0,0.7,0]);},
  bersih(g){buku(g);const c=grp(g,0.12,0.17,0.1,0.4);box(0.42,0.05,0.34,m.yellow,c);box(0.3,0.05,0.24,m.yellow,c,[0.05,0.05,0.02],[0,0.3,0]);for(const [x,y,z] of [[-0.3,0.45,0.1],[0.35,0.55,0],[0,0.7,-0.1]])part(new THREE.OctahedronGeometry(0.07),putih,g,[x,y,z],null,false);},
  kembali(g){const o=buku(g);o.position.set(0.12,0,0.1);part(new THREE.TorusGeometry(0.36,0.05,10,30,PI*1.25),m.green,g,[0,0.55,0],[0,0,0.2]);part(cone(0.11,0.2,16),m.green,g,[-0.35,0.42,0],[0,0,PI*0.95]);}
};
const BU={ // what to say
  mulai(g){piring(g,true);},selesai(g){piring(g,false);box(0.04,0.03,0.42,X.steel,g,[0.08,0.06,0]);},
  bertemu(g){pintu(g,true);},
  janji(g){box(0.9,0.75,0.05,m.white,g,[0,0.5,0],[-0.15,0,0]);box(0.9,0.17,0.06,m.red,g,[0,0.82,-0.045],[-0.15,0,0]);for(let i=0;i<12;i++)box(0.1,0.09,0.03,i===6?m.green:m.grey,g,[-0.3+(i%4)*0.2,0.63-Math.floor(i/4)*0.17,0.02+Math.floor(i/4)*0.025],[-0.15,0,0],false);},
  kagum(g){part(cone(0.6,0.95,5),m.teal,g,[-0.25,0.47,-0.2]);part(cone(0.21,0.33,5),m.white,g,[-0.25,0.79,-0.2]);part(cone(0.45,0.65,5),m.green,g,[0.35,0.32,-0.05]);part(ball(0.17),m.yellow,g,[0.5,1.1,-0.4]);part(ell(0.75,0.03,0.35),X.water,g,[0,0.03,0.45],null,false);},
  bersin(g){box(0.6,0.32,0.4,m.aqua,g,[0,0.16,0]);box(0.35,0.02,0.16,m.dark,g,[0,0.325,0],null,false);part(cone(0.2,0.42,10),m.white,g,[0,0.48,0],[PI,0,0]);for(const [x,y] of [[-0.55,0.75],[0.55,0.85],[-0.35,1.05],[0.4,1.1]])part(ball(0.045,12,8),m.aqua,g,[x,y,0]);},
  salah(g){part(cyl(0.15,0.28,0.12),m.white,g,[-0.3,0.12,0.1],[0,0,PI/2]);part(new THREE.TorusGeometry(0.09,0.025,8,20),m.white,g,[-0.3,0.27,0.1]);part(ell(0.45,0.015,0.28),m.orange,g,[0.2,0.012,0.15],null,false);buku(g,m.red,0.7).position.set(0.35,0,-0.3);}
};
const BT={ // with father and mother
  panggil(g){part(ball(0.2),m.red,g,[-0.5,0.2,0.3]);const r=T.items.robot();r.scale.setScalar(1.5);g.add(r);kata(g,0.45,0.95,-0.1,m.yellow,1.1);},
  lelah(g){box(0.75,0.5,0.24,m.woodD,g,[-0.25,0.26,-0.1]);part(new THREE.TorusGeometry(0.12,0.03,8,20,PI),m.dark,g,[-0.25,0.51,-0.1]);part(cyl(0.13,0.36,0.1),m.glass,g,[0.5,0.2,0.2]);part(cyl(0.115,0.26,0.095),X.water,g,[0.5,0.16,0.2],null,false);box(0.55,0.04,0.45,m.wood,g,[0.5,0.02,0.2]);},
  belum(g){const s=T.items.shirt();s.scale.setScalar(2.2);s.position.set(0,0.25,0);g.add(s);box(0.05,1.1,0.05,m.woodD,g,[0,0.6,-0.14]);box(0.6,0.06,0.4,m.woodD,g,[0,0.03,-0.1]);},
  bicara(g){kata(g,-0.42,0.85,0,m.aqua,1.1);const k=kata(g,0.42,0.6,0.1,m.pink,1.1);k.scale.x*=-1;part(cyl(0.45,0.06),m.wood,g,[0,0.2,0]);part(cyl(0.05,0.2),m.woodD,g,[0,0.1,0]);}
};
/* lost property */
const WM={merah:m.red,biru:m.blue,hijau:m.green,kuning:m.yellow};
const bintangB=new THREE.Shape();for(let i=0;i<10;i++){const r=i%2?0.055:0.13,a=i*PI/5;bintangB[i?'lineTo':'moveTo'](Math.sin(a)*r,Math.cos(a)*r);}
const stiker=(g,x,y,z)=>{part(cyl(0.16,0.02,0.16,30),m.white,g,[x,y,z],[PI/2,0,0],false);part(new THREE.ExtrudeGeometry(bintangB,{depth:0.02,bevelEnabled:false}),m.dark,g,[x,y,z+0.01],null,false);};
const BH={
  tas(g,c,b){part(ell(0.38,0.42,0.24),c,g,[0,0.42,0]);box(0.66,0.38,0.42,c,g,[0,0.2,0]);box(0.46,0.26,0.12,m.dark,g,[0,0.2,0.2]);part(new THREE.TorusGeometry(0.1,0.03,8,20,PI),m.dark,g,[0,0.82,0]);if(b)stiker(g,0,0.6,0.23);},
  topi(g,c,b){part(new THREE.SphereGeometry(0.4,30,16,0,PI*2,0,PI/2).scale(1,0.95,1),c,g,[0,0.05,0]);part(ell(0.34,0.03,0.3),c,g,[0,0.06,0.4]);part(ball(0.04,12,8),m.white,g,[0,0.44,0]);if(b)stiker(grp(g,0,0.27,0.37),0,0,0);},
  botol(g,c,b){part(lathe([[0,0],[0.22,0],[0.23,0.62],[0.12,0.76],[0,0.76]],28),c,g);part(cyl(0.12,0.16),m.white,g,[0,0.83,0]);box(0.05,0.28,0.05,m.dark,g,[0.26,0.45,0]);if(b)stiker(g,0,0.35,0.235);},
  buku(g,c,b){const o=grp(g,0,0.42,0);o.rotation.x=-0.25;box(0.62,0.8,0.14,c,o);box(0.6,0.76,0.1,m.white,o,[0.03,0,0],null,false);box(0.06,0.8,0.145,m.dark,o,[-0.28,0,0],null,false);if(b)stiker(o,0.03,0.08,0.075);box(0.5,0.04,0.3,m.woodD,g,[0,0.02,-0.08]);}
};
const pensil=(g)=>{const p=grp(g,0,0.1,0,0.5);part(cyl(0.08,0.9,0.08,6),m.yellow,p,null,[PI/2,0,0]);part(cone(0.08,0.2,6),krem,p,[0,0,0.55],[PI/2,0,0]);part(cone(0.03,0.07,6),m.dark,p,[0,0,0.62],[PI/2,0,0],false);part(cyl(0.083,0.12,0.083,12),m.pink,p,[0,0,-0.5],[PI/2,0,0]);};
const besar=(f,s,y=0)=>g=>{const o=f();o.scale.setScalar(s);o.position.y=y;g.add(o);};
const BI={
  buku(g){buku(g,m.red);},bola(g){besar(P.ball,2.2)(g);},apel(g){part(ell(0.3,0.28,0.3),m.red,g,[0,0.28,0]);part(cyl(0.02,0.17),m.woodD,g,[0,0.6,0]);part(ell(0.12,0.025,0.06),m.leaf,g,[0.1,0.62,0],[0,0,0.4]);},
  botol(g){besar(T.items.bottle,2)(g);},pensil(g){pensil(g);},
  kunci(g){const p=grp(g,0,0.08,0,0.4);part(new THREE.TorusGeometry(0.18,0.055,10,26),m.gold,p,[-0.28,0,0],[PI/2,0,0]);box(0.6,0.07,0.09,m.gold,p,[0.2,0,0]);for(const x of [0.32,0.46])box(0.07,0.07,0.16,m.gold,p,[x,0,0.1]);},
  topi(g){besar(T.items.hat,2)(g);},payung(g){besar(T.items.umbrella,1.35)(g);}
};
const BN={
  payung(g){part(cone(0.62,0.32,10),m.purple,g,[0,0.95,0]);part(cyl(0.02,0.95),m.dark,g,[0,0.5,0]);part(new THREE.TorusGeometry(0.07,0.02,8,18,PI),m.dark,g,[0.07,0.05,0],[0,0,PI]);},
  botol(g){BI.botol(g);},obat(g){box(0.8,0.5,0.42,m.white,g,[0,0.27,0]);box(0.26,0.08,0.02,m.red,g,[0,0.27,0.215],null,false);box(0.08,0.26,0.021,m.red,g,[0,0.27,0.215],null,false);part(new THREE.TorusGeometry(0.12,0.03,8,20,PI),m.red,g,[0,0.52,0]);},
  bekal(g){box(0.8,0.16,0.55,m.green,g,[0,0.09,0]);box(0.72,0.05,0.47,m.white,g,[0,0.17,0],null,false);part(ell(0.18,0.09,0.17),nasi,g,[-0.17,0.21,0]);part(ell(0.12,0.05,0.09),m.orange,g,[0.17,0.21,-0.08]);for(let i=0;i<3;i++)part(ball(0.055,12,8),i%2?m.red:m.leaf,g,[0.08+i*0.09,0.22,0.12]);},
  sapu(g){part(cyl(0.03,1.05),m.woodD,g,[0.05,0.75,0],[0,0,-0.18]);const s=grp(g,-0.07,0.24,0);s.rotation.z=-0.18;part(cone(0.24,0.45,16),m.yellow,s);part(cyl(0.08,0.08),m.red,s,[0,0.2,0]);},
  pensil(g){pensil(g);}
};
const BA={ // honest?
  pecah(g){part(new THREE.CylinderGeometry(0.36,0.25,0.34,26,1,true,0,PI*1.4),m.pot||m.orange,g,[0,0.18,0]).material.side=THREE.DoubleSide;for(const [x,z,r] of [[0.55,0.3,0.6],[-0.5,0.4,1.8],[0.35,0.55,2.7]])box(0.22,0.035,0.17,m.pot||m.orange,g,[x,0.03,z],[0,r,0.1]);part(ell(0.42,0.1,0.32),m.soil||m.woodD,g,[0.1,0.06,0.05]);part(cyl(0.02,0.5),m.leaf,g,[0.35,0.18,0.05],[0,0,-1.1]);part(ball(0.12,16,12),m.pink,g,[0.6,0.3,0.05]);},
  contek(g){box(0.95,0.03,0.7,m.white,g,[0,0.03,0]);for(let i=0;i<4;i++)box(0.6,0.012,0.03,m.blue,g,[-0.08,0.05,-0.2+i*0.13],null,false);const p=grp(g,0.35,0.06,0.1);p.scale.setScalar(0.7);pensil(p);const k=grp(g,-0.5,0.09,0.48,0.4);box(0.26,0.02,0.2,m.yellow,k);kata(g,0.05,0.85,-0.2);},
  kembali(g){for(let i=0;i<5;i++)part(cyl(0.2,0.06,0.2,30),m.gold,g,[-0.3,0.04+i*0.065,0]);for(let i=0;i<2;i++)part(cyl(0.2,0.06,0.2,30),m.gold,g,[0.35,0.04+i*0.065,0.15]);part(new THREE.TorusGeometry(0.33,0.025,8,36),m.red,g,[0.35,0.04,0.15],[PI/2,0,0],false);},
  janji(g){BU.janji(g);part(ball(0.17),m.red,g,[0.6,0.17,0.3]);},
  surat(g){box(0.95,0.05,0.62,m.white,g,[0,0.45,0.05],[0.9,0,0]);const t=new THREE.Shape();t.moveTo(-0.46,0.3);t.lineTo(0.46,0.3);t.lineTo(0,-0.06);t.closePath();part(new THREE.ExtrudeGeometry(t,{depth:0.02,bevelEnabled:false}),krem,g,[0,0.46,0.08],[-0.67,0,0]);part(cyl(0.07,0.03),m.red,g,[0,0.46,0.13],[0.9,0,0]);box(0.7,0.3,0.2,m.blue,g,[0,0.15,-0.2]);}
};
const BF={ // friends
  ejek(g){kata(g,-0.3,0.9,0,m.red,1.2);const k=kata(g,0.45,0.5,0.1,m.red,0.8);k.scale.x*=-1;},
  minta(g){const r=T.items.robot();r.scale.setScalar(1.9);g.add(r);box(0.12,0.3,0.12,m.grey,g,[0.55,0.07,0.35],[0,0.5,PI/2]);kata(g,0.55,1.0,-0.1,m.green,0.9);},
  baru(g){for(const [x,mt] of [[-0.42,m.red],[0.42,m.blue]]){box(0.5,0.06,0.45,mt,g,[x,0.42,0]);box(0.5,0.5,0.06,mt,g,[x,0.68,-0.2]);for(const a of [-1,1])for(const b of [-1,1])box(0.05,0.42,0.05,m.metal,g,[x+a*0.2,0.21,b*0.17]);}},
  kalah(g){part(ball(0.22),m.white,g,[0.5,0.22,0.3]);const t=P.trophy();t.scale.setScalar(1.9);g.add(t);},
  gosip(g){for(const [x,y,s,c] of [[-0.45,0.45,0.8,m.grey],[0.05,0.8,0.95,m.grey],[0.5,1.2,1.1,m.orange]])kata(g,x,y,0,c,s);}
};

const harian=()=>[L('Belum tepat. Bayangkan kamu melakukannya. Apa yang harus lebih dulu?','Not quite. Imagine you are doing it. What has to come first?'),L('Belum tepat. Ucapan itu untuk keadaan yang lain.','Not quite. Those words are for another moment.'),L('Belum tepat. Pilih yang lembut dan membuat Ayah dan Ibu senang.','Not quite. Choose what is gentle and makes your parents happy.')];
const jujur=()=>[L('Bukan yang itu. Cocokkan semua petunjuknya, ya.','Not that one. Check all of the clues.'),L('Itu tidak ada di pesan Bu Guru. Kamu boleh membaca pesannya lagi.','That was not in the message. You may read the message again.'),L('Belum tepat. Pilih yang jujur dan bisa dipercaya.','Not quite. Choose what is honest and can be trusted.')];
const tolong=()=>[L('Itu belum menolong. Apa yang sedang mereka butuhkan?','That does not help yet. What do they need right now?'),L('Kata itu bisa menyakiti hati. Cari kata yang lembut.','Those words can hurt. Look for kind words.'),L('Belum tepat. Pilih yang membuat semua teman merasa senang.','Not quite. Choose what makes all your friends feel good.')];

K.addPack({
  units:[{id:'u20',premium:true,title:{id:'Adab & Akhlak',en:'Good Manners & Character'},color:CO,shade:SH}],
  episodes:[
  /* ---- every day ---- */
  {
    id:'adb1',unit:'u20',no:49,says:harian,
    title:{id:'Adab Sehari-hari',en:'Good Manners Every Day'},color:CO,shade:SH,icon:'home',
    blurb:{id:'Di rumah: urutkan adab makan dan bertamu, pilih ucapan yang baik, dan hormati orang tua',en:'At home: put good manners in order, choose good words and respect your parents'},time:220,max:400,
    goal:{id:'Anak hebat itu anak yang beradab! Urutkan adabnya, pilih ucapan yang tepat, lalu tunjukkan sikap terbaik kepada Ayah dan Ibu.',
          en:'Great children have good manners! Put the steps in order, choose the right words, then show how to be kind to your parents.'},
    how:{id:'Ketuk gambar sesuai urutannya · pilih ucapan yang tepat · pilih sikap terbaik · salah mengurangi 15 poin',en:'Tap the pictures in the right order · choose the right words · choose the best thing to do · a mistake costs 15 points'},
    build(G,R){
      const U=T.keluarga(R),tl=tall();U.bantal.visible=false;U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Bu Guru: "Adab itu lebih indah daripada pakaian baru. Mulailah dari rumah!"','Teacher: "Good manners are more beautiful than new clothes. Start at home!"'));
      G.task('urut',L('Urutkan 3 adab','Put 3 kinds of manners in order'),12,8);
      G.task('ucap',L('Pilih 5 ucapan baik','Choose 5 good words'),5,18);
      G.task('tua',L('Hormati Ayah dan Ibu 3 kali','Respect your parents 3 times'),3,24);
      const card=U.card('');let now=null;const me=player(U,tl?-1.8:-2.9,-1.6,0.5);kid(U,'guruP',tl?1.8:2.9,-1.7,-0.5);
      const NU={cuci:L('Cuci tangan','Wash your hands'),bismillah:L('Baca Bismillah','Say Bismillah'),makan:L('Makan pakai tangan kanan','Eat with your right hand'),hamdalah:L('Baca Alhamdulillah','Say Alhamdulillah'),ketuk:L('Ketuk pintu dan beri salam','Knock and greet'),sepatu:L('Lepas sepatu','Take off your shoes'),duduk:L('Duduk saat dipersilakan','Sit when invited'),pamit:L('Pamit pulang','Say goodbye'),izin:L('Minta izin','Ask first'),jaga:L('Pakai dengan hati-hati','Use it with care'),bersih:L('Bersihkan','Clean it'),kembali:L('Kembalikan','Give it back')};
      const TU={makan:L('Adab makan','Manners at the table'),tamu:L('Adab bertamu','Manners when visiting'),pinjam:L('Adab meminjam buku','Manners when borrowing a book')};
      const seri=Object.keys(adab.URUT);
      const p1=i=>{if(i===seri.length){q2.show();return;}const k=seri[i];card.title(L(`Urutkan ${i+1} dari 3`,`In order ${i+1} of 3`));card.set(big(TU[k],18)+para(L('Ketuk keempat gambar dari yang paling awal.','Tap the four pictures, starting with what comes first.'),'margin:0'));card.fold(false);
        urut(U,G,{ids:adab.URUT[k],nama:NU,model:URT,task:'urut',hint:()=>harian()[0],next:()=>p1(i+1),color:CO});};
      const show=(f,id)=>{if(now)gone(U,now);now=panggung(U,0,0.6,1.05);const h=grp(now,0,0.08,0,-0.2);f[id](h);h.scale.setScalar(1.15);U.hop(h,0.2);};
      /* part 2 */
      const NC={basmalah:'Bismillah',hamdalah:'Alhamdulillah',salam:'Assalamu’alaikum',insya:'Insya Allah',masya:'Masya Allah',yarham:'Yarhamukallah',istigfar:'Astaghfirullah'};
      const ART={basmalah:L('Dengan nama Allah','In the name of Allah'),hamdalah:L('Segala puji bagi Allah','All praise belongs to Allah'),salam:L('Semoga keselamatan untukmu','Peace be upon you'),insya:L('Jika Allah menghendaki','If Allah wills'),masya:L('Inilah yang Allah kehendaki','This is what Allah has willed'),yarham:L('Semoga Allah menyayangimu','May Allah have mercy on you'),istigfar:L('Aku memohon ampun kepada Allah','I ask Allah to forgive me')};
      const QU={mulai:L('Makanan sudah siap. Apa yang kamu ucapkan sebelum makan?','The food is ready. What do you say before you eat?'),selesai:L('Makananmu sudah habis dan kamu kenyang. Apa yang kamu ucapkan?','You have finished your food and you are full. What do you say?'),bertemu:L('Kamu masuk ke rumah dan bertemu keluargamu. Apa yang kamu ucapkan?','You come home and meet your family. What do you say?'),janji:L('Kamu berjanji datang besok pagi. Apa yang kamu ucapkan?','You promise to come tomorrow morning. What do you say?'),kagum:L('Kamu melihat gunung yang sangat indah. Apa yang kamu ucapkan?','You see a very beautiful mountain. What do you say?'),bersin:L('Temanmu bersin, lalu mengucapkan Alhamdulillah. Apa jawabanmu?','Your friend sneezes and says Alhamdulillah. What do you answer?'),salah:L('Kamu sadar baru saja berbuat salah. Apa yang kamu ucapkan?','You notice that you just did something wrong. What do you say?')};
      const ar=K.lang==='ar',tulis=k=>ar?adab.ARAB[k]:NC[k];
      const q2=quiz(U,G,card,{list:adab.ucap().map(q=>({id:q.id,k:q.opsi[0],opsi:q.opsi.map(tulis)})),task:'ucap',title:i=>L(`Ucapan baik ${i+1} dari 5`,`Good words ${i+1} of 5`),hint:()=>harian()[1],body:q=>para(QU[q.id],'margin:0'),show:q=>show(BU,q.id),pos:()=>V(0,2,0.6),gap:2600,
        right:q=>card.set(`<p lang="ar" dir="rtl" style="font-size:30px;line-height:1.7;text-align:center;margin:0;font-weight:700">${adab.ARAB[q.k]}</p>`+(ar?'':big(NC[q.k],18)+para(ART[q.k],'text-align:center;margin:0'))),next:()=>q3.show()});
      /* part 3 */
      const OT={panggil:[L('Ibu memanggilmu saat kamu sedang asyik bermain. Apa yang kamu lakukan?','Your mother calls you while you are busy playing. What do you do?'),L('Menjawab dan segera datang','Answer and come right away'),L('Pura-pura tidak mendengar','Pretend not to hear'),L('Berteriak "Nanti!"','Shout "Later!"')],
        lelah:[L('Ayah pulang kerja dan terlihat lelah. Apa yang kamu lakukan?','Your father comes home from work and looks tired. What do you do?'),L('Menyambutnya dan mengambilkan minum','Welcome him and bring him a drink'),L('Langsung meminta mainan','Ask for a toy at once'),L('Menyalakan televisi keras-keras','Turn the television up loud')],
        belum:[L('Kamu ingin baju baru, tetapi Ibu belum bisa membelinya. Apa sikapmu?','You want a new shirt, but your mother cannot buy it yet. What do you do?'),L('Bersabar dan tetap berterima kasih','Be patient and still say thank you'),L('Merengek sampai dibelikan','Whine until you get it'),L('Tidak mau bicara dengan Ibu','Stop talking to your mother')],
        bicara:[L('Ayah dan Ibu sedang berbicara, tetapi kamu ingin bertanya. Apa yang kamu lakukan?','Your parents are talking, but you want to ask something. What do you do?'),L('Menunggu, lalu meminta izin bicara','Wait, then ask if you may speak'),L('Langsung memotong pembicaraan','Interrupt them at once'),L('Menarik-narik baju Ibu','Pull at your mother\'s clothes')]};
      const q3=quiz(U,G,card,{list:adab.tua().map(id=>({id,opsi:OT[id].slice(1)})),task:'tua',title:i=>L(`Ayah dan Ibu ${i+1} dari 3`,`Father and mother ${i+1} of 3`),hint:()=>harian()[2],body:q=>para(OT[q.id][0],'margin:0'),show:q=>show(BT,q.id),pos:()=>V(0,2,0.6),next:()=>wave(U,me)});
      p1(0);
    }
  },
  /* ---- honest ---- */
  {
    id:'adb2',unit:'u20',no:50,says:jujur,
    title:{id:'Jujur dan Amanah',en:'Honest and Trusted'},color:CO,shade:SH,icon:'star-badge',
    blurb:{id:'Di halaman sekolah: kembalikan barang hilang, ingat pesan Bu Guru, dan pilih sikap yang jujur',en:'In the school yard: give back lost things, remember the teacher\'s message and choose what is honest'},time:230,max:410,
    goal:{id:'Orang yang jujur dipercaya semua orang! Kembalikan barang ke pemiliknya, sampaikan titipan dengan lengkap, lalu pilih sikap yang jujur.',
          en:'Everybody trusts an honest person! Give lost things back to their owners, bring exactly what was asked for, then choose what is honest.'},
    how:{id:'Baca petunjuk, lalu ketuk barangnya · ingat pesannya, lalu ketuk semua titipan · pilih sikap jujur · salah mengurangi 15 poin',en:'Read the clues, then tap the thing · remember the message, then tap everything in it · choose what is honest · a mistake costs 15 points'},
    build(G,R){
      const U=T.halaman(R),tl=tall();U.view(tl?2.45:3.6,0.6,2.0);
      G.say(L('Pak Guru: "Barang yang kita temukan bukan milik kita. Ayo cari pemiliknya!"','Teacher: "What we find does not belong to us. Let us look for the owner!"'));
      G.task('hilang',L('Kembalikan 4 barang hilang','Give back 4 lost things'),4,20);
      G.task('titip',L('Kumpulkan 12 barang titipan','Collect 12 things from the messages'),12,8);
      G.task('amanah',L('Pilih 4 sikap jujur','Make 4 honest choices'),4,20);
      const card=U.card('');let phase='',n=0,now=null;const kp=simpan(U),me=player(U,tl?-1.8:-2.9,tl?-1.95:-1.5,0.5);kid(U,'guruL',tl?1.8:2.9,tl?-2.05:-1.6,-0.5);
      /* part 1: lost property */
      const NJ={tas:L('tas','bag'),topi:L('topi','cap'),botol:L('botol minum','water bottle'),buku:L('buku','book')},NW={merah:L('merah','red'),biru:L('biru','blue'),hijau:L('hijau','green'),kuning:L('kuning','yellow')};
      const kal=([k,v])=>k==='j'?L(`Barangku: ${NJ[v]}.`,`My thing: a ${NJ[v]}.`):k==='bj'?L(`Barangku bukan ${NJ[v]}.`,`My thing is not a ${NJ[v]}.`):k==='w'?L(`Warnanya ${NW[v]}.`,`The colour is ${NW[v]}.`):k==='bw'?L(`Warnanya bukan ${NW[v]}.`,`The colour is not ${NW[v]}.`):v?L('Ada gambar bintangnya.','There is a star on it.'):L('Tidak ada gambar bintangnya.','There is no star on it.');
      let sisa=adab.barang(),q=null;const model=new Map();
      sisa.forEach((b,i)=>{const [x,z]=kisi(i,8,tl),g=kp.keep(panggung(U,x,z,0.58)),h=grp(g,0,0.08,0,-0.15);BH[b.j](h,WM[b.w],b.b);touch(g,[1.3,1.3,1.3],[0,0.55,0]);model.set(b,g);g.userData.tap=()=>pilih(b,g);});
      function p1(){phase='hilang';q=adab.petunjuk(sisa);card.title(L(`Barang hilang ${n+1} dari 4`,`Lost thing ${n+1} of 4`));card.set(para(L('Seorang anak mencari barangnya. Yang mana miliknya?','A child is looking for something. Which one is it?'))+`<ul>${q.c.map((c,i)=>`<li><b>${i+1}</b><span>${esc(kal(c))}</span></li>`).join('')}</ul>`);card.fold(false);}
      function pilih(b,g){if(!G.running||phase!=='hilang')return;const w=V(g.position.x,1.6,g.position.z);if(b!==q.x){U.wrong(G,15,w);G.say(jujur()[0]);U.hop(g,0.08,240);return;}
        phase='';sisa=sisa.filter(y=>y!==b);G.done('hilang',w);g.userData.alas.material.color.setHex(0x8fdca6);U.hop(g,0.35).then(()=>K.tween(500,k=>{g.position.y=k*2.4;g.scale.setScalar(1-k*0.8);})).then(()=>gone(U,g));n++;U.after(1700,()=>{if(n<4)p1();else{kp.clear();n=0;p2();}});}
      /* part 2: remember the message */
      const NI={buku:L('Buku','Book'),bola:L('Bola','Ball'),apel:L('Apel','Apple'),botol:L('Botol minum','Water bottle'),pensil:L('Pensil','Pencil'),kunci:L('Kunci','Key'),topi:L('Topi','Cap'),payung:L('Payung','Umbrella')},ts=adab.titip();let got=new Set();
      const tbl=(k,t)=>`<div class="opts"><button type="button" data-t="${k}" style="flex-basis:100%">${esc(t)}</button></div>`;
      const pesan=()=>`<ul>${ts[n].minta.map(id=>`<li class="${got.has(id)?'ok':''}"><b>${got.has(id)?'✓':'•'}</b><span>${esc(NI[id])}</span></li>`).join('')}</ul>`;
      const tutup=()=>card.set(para(L(`Ketuk ${ts[n].minta.length} barang titipan dari ingatanmu.`,`Tap the ${ts[n].minta.length} things from memory.`))+big(`${got.size} / ${ts[n].minta.length}`,22)+tbl('lagi',L('Baca pesan lagi (−15)','Read the message again (−15)')));
      function p2(){phase='baca';got=new Set();card.title(L(`Titipan ${n+1} dari 3`,`Message ${n+1} of 3`));card.set(para(L('Bu Guru menitipkan pesan: "Tolong ambilkan ini, ya." Ingat baik-baik!','The teacher asks: "Please bring me these." Remember them well!'))+pesan()+tbl('siap',L('Aku sudah ingat','I remember them')));card.fold(false);}
      card.on(b=>{const t=b.dataset.t;if(!t||!G.running)return;
        if(phase==='baca'&&t==='siap'){phase='ambil';tutup();const s=ts[n];cari(U,G,{ids:s.ada,benar:id=>s.minta.includes(id),nama:NI,model:BI,task:'titip',color:CO,hint:()=>jujur()[1],on:(_,id)=>{got.add(id);if(phase==='ambil')tutup();},next:()=>{n++;if(n<3)p2();else{phase='';q3.show();}}});}
        else if(phase==='ambil'&&t==='lagi'){U.wrong(G,15,V(0,1.8,0.6));phase='intip';card.set(pesan());U.after(3000,()=>{if(phase==='intip'){phase='ambil';tutup();}});}});
      /* part 3 */
      const AQ={pecah:[L('Kamu menyenggol pot sampai pecah dan tidak ada yang melihat. Apa yang kamu lakukan?','You bump into a flowerpot and it breaks. Nobody saw it. What do you do?'),L('Mengaku dan meminta maaf','Tell the truth and say sorry'),L('Pergi diam-diam','Walk away quietly'),L('Berkata kucing yang melakukannya','Say that the cat did it')],
        contek:[L('Saat ulangan, temanmu menawarkan jawabannya. Apa yang kamu lakukan?','During a test your friend offers you the answers. What do you do?'),L('Menolak dengan sopan dan berusaha sendiri','Say no politely and try it yourself'),L('Menyalin semuanya','Copy everything'),L('Menyalin satu soal saja','Copy just one answer')],
        kembali:[L('Penjual memberimu uang kembalian terlalu banyak. Apa yang kamu lakukan?','The shopkeeper gives you too much change. What do you do?'),L('Mengembalikan kelebihannya','Give back what is too much'),L('Menyimpannya karena beruntung','Keep it, because you are lucky'),L('Membeli jajan lagi','Buy more snacks')],
        janji:[L('Kamu sudah berjanji membantu Ibu, lalu teman mengajak bermain. Apa yang kamu lakukan?','You promised to help your mother, then a friend asks you to play. What do you do?'),L('Membantu Ibu dulu, baru bermain','Help your mother first, then play'),L('Bermain dan melupakan janji','Play and forget the promise'),L('Bilang ke Ibu bahwa kamu sakit','Tell your mother you are ill')],
        surat:[L('Kamu lupa memberikan surat dari sekolah kepada orang tuamu. Apa yang kamu lakukan?','You forgot to give your parents a letter from school. What do you do?'),L('Memberikannya sekarang dan berkata jujur','Give it to them now and tell the truth'),L('Membuang suratnya','Throw the letter away'),L('Berkata tidak ada surat','Say there was no letter')]};
      const q3=quiz(U,G,card,{list:adab.amanah().map(id=>({id,opsi:AQ[id].slice(1)})),task:'amanah',title:i=>L(`Sikap jujur ${i+1} dari 4`,`Being honest ${i+1} of 4`),hint:()=>jujur()[2],body:q=>para(AQ[q.id][0],'margin:0'),show:q=>{if(now)gone(U,now);now=panggung(U,0,0.6,1.05);const h=grp(now,0,0.08,0,-0.2);BA[q.id](h);h.scale.setScalar(1.15);U.hop(h,0.2);},pos:()=>V(0,2,0.6),next:()=>wave(U,me)});
      p1();
    }
  },
  /* ---- helping ---- */
  {
    id:'adb3',unit:'u20',no:51,says:tolong,
    title:{id:'Suka Menolong',en:'Happy to Help'},color:CO,shade:SH,icon:'people',
    blurb:{id:'Di taman: tolong orang di sekitarmu, mekarkan bunga dengan kata baik, dan jadilah teman yang menyenangkan',en:'In the park: help the people around you, make flowers bloom with kind words and be a good friend'},time:210,max:390,
    goal:{id:'Kebaikan kecil membuat dunia lebih indah! Pilih benda untuk menolong, mekarkan bunga dengan kata yang baik, lalu jadilah teman yang menyenangkan.',
          en:'Small kindnesses make the world more beautiful! Choose what helps, make the flowers bloom with kind words, then be a good friend.'},
    how:{id:'Ketuk benda yang bisa menolong · ketuk kata yang baik · pilih sikap terbaik · salah mengurangi 15 poin',en:'Tap the thing that helps · tap the kind words · choose the best thing to do · a mistake costs 15 points'},
    build(G,R){
      const U=T.taman(R),tl=tall();U.view(tl?2.45:3.5,0.6,2.0);
      G.say(L('Bu Guru: "Menolong itu tidak perlu menunggu diminta. Lihat sekelilingmu!"','Teacher: "You do not have to wait until somebody asks for help. Look around you!"'));
      G.task('bantu',L('Tolong 5 orang','Help 5 people'),5,18);
      G.task('kata',L('Mekarkan 5 bunga','Make 5 flowers bloom'),5,15);
      G.task('teman',L('Jadi teman baik 4 kali','Be a good friend 4 times'),4,22);
      const card=U.card('');let phase='',n=0,now=null;const kp=simpan(U),me=player(U,tl?-1.8:-2.9,tl?-1.9:-1.5,0.5);kid(U,'guruP',tl?1.8:2.9,tl?-2.0:-1.6,-0.5);
      /* part 1 */
      const QB={payung:L('Seorang nenek mau pulang, tetapi hujan mulai turun.','An old lady wants to go home, but it starts to rain.'),botol:L('Adik kelasmu kehausan setelah berlari.','A younger child is thirsty after running.'),obat:L('Lutut seorang anak lecet karena jatuh.','A child fell and scraped a knee.'),bekal:L('Temanmu lupa membawa bekal dan perutnya lapar.','Your friend forgot the lunch box and is hungry.'),sapu:L('Halaman rumah Kakek penuh daun kering.','Grandpa\'s yard is full of dry leaves.'),pensil:L('Pensil temanmu patah saat menggambar.','Your friend\'s pencil broke while drawing.')};
      const NB={payung:L('Payung','Umbrella'),botol:L('Air minum','Drinking water'),obat:L('Kotak P3K','First aid kit'),bekal:L('Bekal makanan','Lunch box'),sapu:L('Sapu','Broom'),pensil:L('Pensil','Pencil')},bs=adab.bantu();
      T.alat.shuffle(adab.BANTU).forEach((id,i)=>{const [x,z,dy]=kisi(i,6,tl),g=kp.keep(panggung(U,x,z,0.62)),h=grp(g,0,0.08,0,-0.2);BN[id](h);touch(g,[1.35,1.3,1.35],[0,0.55,0]);kp.keep(U.tag(grp(g,0,0,0.62),NB[id],{dy,below:true,color:CO}));g.userData.tap=()=>tolongi(id,g);});
      function p1(){phase='bantu';card.title(L(`Siapa butuh bantuan? ${n+1} dari 5`,`Who needs help? ${n+1} of 5`));card.set(para(QB[bs[n]],'font-size:16px;font-weight:900')+para(L('Ketuk benda yang bisa menolong.','Tap the thing that helps.'),'margin:0'));card.fold(false);}
      function tolongi(id,g){if(!G.running||phase!=='bantu')return;const w=V(g.position.x,1.7,g.position.z);if(id!==bs[n]){U.wrong(G,15,w);G.say(tolong()[0]);U.hop(g,0.08,240);return;}
        phase='';G.done('bantu',w);const c=g.userData.alas.material.color;c.setHex(0x8fdca6);U.hop(g,0.4);n++;U.after(1300,()=>{c.setHex(0xffffff);if(n<5)p1();else{kp.clear();n=0;p2();}});}
      /* part 2: flowers that bloom when you say something kind */
      const NK={makasih:L('Terima kasih!','Thank you!'),maaf:L('Maafkan aku, ya','I am sorry'),ayo:L('Ayo main bersama!','Let us play!'),boleh:L('Boleh kubantu?','May I help you?'),hebat:L('Kamu hebat!','Well done!'),semangat:L('Tetap semangat!','Do not give up!'),payah:L('Kamu payah!','You are useless!'),pergi:L('Pergi sana!','Go away!'),salahmu:L('Itu salahmu!','It is your fault!'),jelek:L('Gambarmu jelek','Your drawing is ugly')};
      const WB=[m.red,m.yellow,m.pink,m.purple,m.orange];let wb=0;const bunga={};for(const id of [...adab.BAIK,...adab.BURUK])bunga[id]=g=>{part(cyl(0.3,0.26,0.22),m.orange,g,[0,0.13,0]);part(cyl(0.27,0.03),m.woodD,g,[0,0.26,0],null,false);part(cyl(0.025,0.5),m.leaf,g,[0,0.5,0]);for(const s of [-1,1])part(ell(0.15,0.025,0.07),m.leaf,g,[s*0.14,0.42,0],[0,0,s*0.5]);const k=grp(g,0,0.78,0);part(ell(0.09,0.14,0.09),m.leaf,k);g.userData.k=k;};
      const mekar=h=>{const k=h.userData.k,c=WB[wb++%5];k.clear();const f=grp(k);for(let i=0;i<8;i++){const a=i*PI/4;part(ell(0.13,0.15,0.045),c,f,[Math.sin(a)*0.2,Math.cos(a)*0.2,0],[0,0,-a]);}part(ell(0.11,0.11,0.07),c===m.yellow?m.orange:m.yellow,f,[0,0,0.03]);f.scale.setScalar(0.1);K.tween(500,t=>f.scale.setScalar(0.1+0.95*t));};
      function p2(){card.title(L('Kebun kata baik','A garden of kind words'));card.set(para(L('Ketuk 5 kata yang membuat orang lain senang.','Tap the 5 things to say that make others happy.'),'margin:0'));card.fold(false);
        cari(U,G,{ids:adab.kata(),benar:id=>adab.BAIK.includes(id),nama:NK,model:bunga,task:'kata',color:CO,s:1,hint:()=>tolong()[1],on:mekar,next:()=>q3.show()});}
      /* part 3 */
      const TQ={ejek:[L('Beberapa anak mengejek temanmu. Apa yang kamu lakukan?','Some children are making fun of your friend. What do you do?'),L('Menemani temanmu dan memberi tahu guru','Stay with your friend and tell a teacher'),L('Ikut tertawa','Laugh along'),L('Pura-pura tidak tahu','Pretend not to notice')],
        minta:[L('Temanmu merusak mainanmu tanpa sengaja, lalu meminta maaf. Apa sikapmu?','Your friend breaks your toy by accident and says sorry. What do you do?'),L('Memaafkan dan memperbaikinya bersama','Forgive and mend it together'),L('Membalas merusak mainannya','Break your friend\'s toy too'),L('Tidak mau berteman lagi','Stop being friends')],
        baru:[L('Ada murid baru yang duduk sendirian. Apa yang kamu lakukan?','There is a new pupil who sits alone. What do you do?'),L('Menyapa dan mengajaknya bergabung','Say hello and invite the new pupil to join'),L('Menunggu sampai disapa','Wait until the new pupil says hello'),L('Membicarakannya dari jauh','Talk about the new pupil from a distance')],
        kalah:[L('Timmu kalah bertanding. Apa yang kamu lakukan?','Your team loses the match. What do you do?'),L('Memberi selamat kepada pemenang','Congratulate the winners'),L('Menyalahkan teman satu tim','Blame your team mates'),L('Menuduh lawan curang','Say that the others cheated')],
        gosip:[L('Kamu mendengar cerita buruk tentang seorang teman. Apa yang kamu lakukan?','You hear a bad story about a friend. What do you do?'),L('Tidak menyebarkannya','Do not pass it on'),L('Menceritakannya ke semua orang','Tell everybody'),L('Menambah ceritanya supaya seru','Make the story even bigger')]};
      const q3=quiz(U,G,card,{list:adab.teman().map(id=>({id,opsi:TQ[id].slice(1)})),task:'teman',title:i=>L(`Teman baik ${i+1} dari 4`,`Good friend ${i+1} of 4`),hint:()=>tolong()[2],body:q=>para(TQ[q.id][0],'margin:0'),show:q=>{if(now)gone(U,now);now=panggung(U,0,0.6,1.05);const h=grp(now,0,0.08,0,-0.2);BF[q.id](h);h.scale.setScalar(1.1);U.hop(h,0.2);},pos:()=>V(0,2,0.6),next:()=>wave(U,me)});
      p1();
    }
  }]
});
})();
