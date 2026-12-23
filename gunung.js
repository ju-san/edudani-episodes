/* Episode pack: Unit "Berkemah di Gunung" (kem1-kem3): packing, directions and knots; volcanoes; torch signals and stars at night.
   Needs tempat.js and tempat2.js (the campsite by day and by night, the volcano) before it in index.json.
   Everything is picked at random by K.gunung, plain data without 3D, checked by test/gunung.mjs. */
(function(){
const rnd=n=>Math.floor(Math.random()*n);
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};

const gunung={
  // --- what goes into the backpack ---
  BAWA:['jaket','senter','minum','p3k','peta','jashujan'],TIDAK:['tv','setrika','vas','akuarium'],
  tas:()=>shuffle([...shuffle(gunung.BAWA).slice(0,5),...shuffle(gunung.TIDAK).slice(0,3)]),
  // --- directions by the sun: 0 north, 1 east, 2 south, 3 west; sisi: 0 in front, 1 right, 2 behind, 3 left ---
  arah(){const l=shuffle([0,1].flatMap(pagi=>[0,1].flatMap(depan=>[1,3,depan?2:0].map(sisi=>({pagi,depan,sisi}))))),out=[];
    for(const q of l){if(out.length===4)break;if(out.filter(x=>x.pagi===q.pagi).length>1||out.filter(x=>x.depan===q.depan).length>1)continue;
      const mata=q.pagi?1:3,hadap=q.depan?mata:(mata+2)%4,jw=(hadap+q.sisi)%4;out.push({...q,hadap,opsi:[jw,...shuffle([0,1,2,3].filter(x=>x!==jw)).slice(0,2)]});}
    return out.length===4?out:gunung.arah();},
  // --- which knot? ---
  SIMPUL:['mati','anyam','pangkal','tiang'],
  simpul:()=>shuffle(gunung.SIMPUL).map(id=>({id,ids:[id,...shuffle(gunung.SIMPUL.filter(x=>x!==id)).slice(0,2)]})),
  // --- the parts of a volcano ---
  BAGIAN:['dapur','pipa','kawah','lava','abu'],
  bagian:()=>shuffle(gunung.BAGIAN).map(id=>({id,opsi:[id,...shuffle(gunung.BAGIAN.filter(x=>x!==id)).slice(0,2)]})),
  // --- 6 degrees colder for every 1,000 metres; atas: the temperature up there; tinggi: how high did we climb? ---
  suhu(){const out=[];while(out.length<4){const j=out.length<3?'atas':'tinggi',t=26+rnd(7),k=1+rnd(4);if(out.some(q=>q.j===j&&q.k===k))continue;
      out.push(j==='atas'?{j,t,k,opsi:[t-6*k,...shuffle([...new Set([t-6*k+6,t+6*k,t-k,t-6*k-2])].filter(x=>x!==t-6*k)).slice(0,2)]}:{j,t,k,opsi:[k,...shuffle([k+1,k-1,k+2].filter(x=>x>0)).slice(0,2)]});}return shuffle(out);},
  TAHU:['apung','subur','panas','listrik','cincin'],
  tahu:()=>shuffle(gunung.TAHU).slice(0,4),
  // --- torch signals: 0 short, 1 long ---
  sandi:()=>[3,3,4,4,5].map(n=>{let p;do p=Array.from({length:n},()=>rnd(2));while(new Set(p).size<2);const f=i=>p.map((x,j)=>j===i?1-x:x),s=new Map([p].map(x=>[x.join(''),x]));
      for(const x of shuffle([p.slice().reverse(),...shuffle([...Array(n).keys()]).slice(0,3).map(f)]))if(s.size<3&&!s.has(x.join('')))s.set(x.join(''),x);return {p,opsi:[...s.values()]};}),
  /* --- constellations: the stars in the order in which they are joined, x and y from -1 to 1; tutup: join the last one to the first.
     The numbers of the right stars are the multiples of k: 1k, 2k, 3k ... --- */
  RASI:{biduk:{b:[[-0.95,0.4],[-0.58,0.62],[-0.2,0.45],[0.12,0.15],[0.18,-0.45],[0.85,-0.55],[0.95,0.1]]},layang:{b:[[0,0.92],[-0.62,0.2],[0,-0.92],[0.6,0.28]],tutup:1},
    kala:{b:[[0.8,0.9],[0.38,0.68],[0.05,0.3],[-0.12,-0.2],[-0.1,-0.7],[0.38,-0.92],[0.88,-0.6]]},orion:{b:[[-0.65,0.85],[0.6,0.8],[0.26,0.02],[0.68,-0.85],[-0.6,-0.8],[-0.28,-0.05]],tutup:1}},
  rasi(){const ks=shuffle([3,4,6,7,8,9]);return shuffle(Object.keys(gunung.RASI)).slice(0,3).map((id,i)=>{const k=ks[i],b=gunung.RASI[id].b.map(([x,y],j)=>({x,y,n:k*(j+1)})),n=b.length,lain=[];
      for(let c=0;lain.length<3&&c<4000;c++){const x=Math.random()*1.9-0.95,y=Math.random()*1.84-0.92;if([...b,...lain].some(s=>Math.hypot(s.x-x,s.y-y)<0.42))continue;let v;do v=k+1+rnd(k*n-k);while(v%k===0||lain.some(s=>s.n===v));lain.push({x,y,n:v});}
      return {id,k,b,lain};});},
  MALAM:['siang','selatan','kelip','api','makanan','tenang'],
  malam:()=>shuffle(gunung.MALAM).slice(0,4)
};
K.gunung=gunung;
if(!K.kit||!K.tempat||!K.tempat.alat2)return; // plain data only (tests)

const {m,PI,V}=K.kit,L=K.kit.L||((id)=>id),T=K.tempat,{box,part,ell,lathe,M}=K,X=T.mat;
const {put,grp,wave,para,big,cyl,ball,cone,quiz,gone,cari,tunjuk,touch}=T.alat,{v3,tall,glow,ring,keliling,batang,tabung,tulis,orang,pentas}=T.alat2;
const CO='#3f7d54',SH='#27573a';
const batuM=M(0x8b8f94),batuT=M(0x5b5350),tanah=M(0x8a6a4f),tanahG=M(0x5d4338),magma=glow(0xff6a24),magmaT=glow(0xffb52e),kaca=M(0xcfeaf7,{opacity:0.4}),talM=M(0xd9483b),talB=M(0x2f74c0),talK=M(0xe9c98a),salju=M(0xf4f8fb),malamM=M(0x16264f),bintangM=glow(0xffe9a0),surya=glow(0xffc93a);

/* ---------- things ---------- */
const TS={
  jaket(g){box(0.55,0.62,0.22,m.orange,g,[0,0.42,0]);for(const s of [-1,1])box(0.18,0.55,0.18,m.orange,g,[s*0.36,0.44,0],[0,0,s*0.22]);box(0.03,0.6,0.02,m.white,g,[0,0.42,0.115],null,false);ring(g,0.13,0.06,m.orange,[0,0.76,-0.02],[PI/2,0,0]);for(const s of [-1,1])box(0.15,0.12,0.02,m.dark,g,[s*0.15,0.28,0.115],null,false);},
  senter(g){const o=grp(g,0,0.35,0);o.rotation.z=0.5;part(cyl(0.1,0.6),m.dark,o,[0,0,0],[0,0,PI/2]);part(cyl(0.17,0.18,0.1),m.yellow,o,[0.36,0,0],[0,0,-PI/2]);part(cyl(0.15,0.02),magmaT,o,[0.46,0,0],[0,0,PI/2],false);box(0.1,0.04,0.06,m.red,o,[0,0.1,0]);},
  minum(g){part(lathe([[0,0],[0.18,0],[0.19,0.5],[0.1,0.62],[0.1,0.68],[0,0.68]],24),m.teal,g);part(cyl(0.11,0.13),m.white,g,[0,0.74,0]);ring(g,0.1,0.02,m.dark,[0.0,0.88,0]);box(0.2,0.2,0.02,m.white,g,[0,0.3,0.185],null,false);},
  p3k(g){box(0.72,0.48,0.32,m.red,g,[0,0.27,0]);box(0.26,0.08,0.02,m.white,g,[0,0.27,0.17],null,false);box(0.08,0.26,0.02,m.white,g,[0,0.27,0.17],null,false);ring(g,0.12,0.03,m.dark,[0,0.51,0],null,PI);},
  peta(g){const o=grp(g,0,0.42,-0.05);o.rotation.x=-0.45;for(let i=0;i<3;i++)box(0.33,0.62,0.02,X.cream,o,[(i-1)*0.31,0,(i%2)*0.05],[0,(i-1)*0.18,0]);tabung(o,[[-0.35,-0.18,0.05],[-0.1,0.05,0.09],[0.15,-0.05,0.09],[0.35,0.2,0.06]],0.018,m.red,false,18);part(cone(0.07,0.12,4),m.green,o,[-0.22,0.17,0.06]);const c=grp(g,0.36,0.08,0.36);part(cyl(0.17,0.07),m.gold,c);part(cyl(0.14,0.02),m.white,c,[0,0.04,0]);const j=part(cone(0.035,0.2,4),m.red,c,[0.02,0.06,-0.03],[-PI/2,0,0.4]);j.scale.z=0.4;},
  jashujan(g){const o=grp(g,0,0.05,0);o.rotation.x=-0.3;part(new THREE.CylinderGeometry(0.2,0.42,0.72,24),m.yellow,o,[0,0.4,0]).scale.z=0.5;for(const s of [-1,1])part(cyl(0.09,0.5,0.13),m.yellow,o,[s*0.36,0.5,0],[0,0,s*0.7]);part(new THREE.SphereGeometry(0.2,22,16,0,PI*2,0,PI*0.6),m.yellow,o,[0,0.82,-0.05],[-0.35,0,0]).material.side=THREE.DoubleSide;for(let i=0;i<3;i++)part(ball(0.035,10,8),m.white,o,[0,0.62-i*0.17,0.13+i*0.035]);tabung(o,[[0,1.0,-0.05],[0,1.12,-0.05],[0.08,1.18,-0.05],[0.12,1.1,-0.05]],0.018,X.steel,false,14);for(const [x,y] of [[-0.62,0.85],[0.62,0.85],[-0.6,0.3],[0.6,0.3]])part(ell(0.035,0.06,0.03,10,8),X.water,o,[x,y,0.1],null,false);},
  tv(g){box(0.95,0.6,0.09,m.dark,g,[0,0.52,0]);box(0.85,0.5,0.02,X.sky,g,[0,0.52,0.05],null,false);part(ell(0.2,0.1,0.01),m.green,g,[0.1,0.38,0.06],null,false);box(0.1,0.2,0.07,m.dark,g,[0,0.13,0]);box(0.45,0.04,0.25,m.dark,g,[0,0.03,0]);},
  setrika(g){const s=new THREE.Shape();s.moveTo(-0.35,-0.2);s.lineTo(0.05,-0.2);s.quadraticCurveTo(0.35,-0.12,0.48,0);s.quadraticCurveTo(0.35,0.12,0.05,0.2);s.lineTo(-0.35,0.2);part(new THREE.ExtrudeGeometry(s,{depth:0.05,bevelEnabled:false}),X.steel,g,[0,0.05,0],[-PI/2,0,0]);part(new THREE.ExtrudeGeometry(s,{depth:0.17,bevelEnabled:false}),m.blue,g,[0,0.1,0],[-PI/2,0,0]).scale.set(0.92,0.9,1);tabung(g,[[0.2,0.27,0],[0.15,0.45,0],[-0.2,0.45,0],[-0.27,0.27,0]],0.045,m.dark,false,18);tabung(g,[[-0.27,0.3,0],[-0.5,0.4,0.05],[-0.6,0.12,0.1]],0.02,m.dark,false,14);},
  vas(g){part(lathe([[0,0],[0.17,0],[0.29,0.25],[0.17,0.48],[0.13,0.55],[0.19,0.62]],28),m.purple,g);for(const [x,r,c] of [[-0.14,0.25,m.red],[0,0,m.yellow],[0.14,-0.25,m.pink]]){part(cyl(0.015,0.4),m.leaf,g,[x*0.8,0.75,0],[0,0,r]);keliling(5,a=>part(ball(0.055,10,8),c,g,[x*1.4+Math.sin(a)*0.07,0.98+Math.cos(a)*0.07,0]));part(ball(0.045,10,8),m.gold,g,[x*1.4,0.98,0.04]);}},
  akuarium(g){box(0.95,0.6,0.5,kaca,g,[0,0.34,0],null,false);box(0.9,0.42,0.45,X.water,g,[0,0.27,0],null,false);box(0.92,0.07,0.47,M(0xf0d9a0),g,[0,0.06,0]);for(const [x,y,c] of [[-0.2,0.32,m.orange],[0.2,0.24,m.yellow]]){part(ell(0.1,0.06,0.03),c,g,[x,y,0.26]);part(cone(0.05,0.08,4),c,g,[x-0.12,y,0.26],[0,0,-PI/2]).scale.z=0.4;}for(const y of [0.03,0.65])box(1.0,0.05,0.55,m.dark,g,[0,y,0]);}
};
const SI={
  mati(g){const o=grp(g,0,0.5,0);o.rotation.x=-0.45;o.scale.setScalar(1.05);const s=(k,mt)=>tabung(o,[[-0.75*k,0.13,0.02],[-0.45*k,0.1,0.05],[-0.2*k,0.12,0.09],[0,0.17,0],[0.2*k,0.2,-0.07],[0.31*k,0,-0.09],[0.2*k,-0.2,-0.07],[0,-0.17,0],[-0.2*k,-0.12,0.09],[-0.45*k,-0.1,0.05],[-0.75*k,-0.13,0.02]],0.062,mt,false,80);s(1,talM);s(-1,talB);},
  anyam(g){const o=grp(g,0,0.5,0);o.rotation.x=-0.45;o.scale.setScalar(1.05);tabung(o,[[-0.75,0.17,0],[-0.3,0.17,0],[0.08,0.19,0],[0.24,0,0],[0.08,-0.19,0],[-0.3,-0.17,0],[-0.75,-0.17,0]],0.1,talM,false,70);tabung(o,[[0.78,-0.05,0.02],[0.4,-0.04,-0.08],[0.12,0.02,-0.04],[-0.02,0.08,0.14],[-0.08,0.24,0.12],[-0.1,0.33,0],[-0.12,0.2,-0.14],[-0.12,-0.2,-0.14],[-0.1,-0.33,0],[-0.02,-0.2,0.14],[0.08,-0.02,0.17],[0.1,0.2,0.14],[0.22,0.42,0.06]],0.035,talB,false,110);},
  pangkal(g){part(cyl(0.13,1.15),m.wood,g,[0,0.58,0]);const p=[],r=0.185;p.push([-0.75,0.42,0.12],[-0.4,0.45,0.17]);for(let i=0;i<=8;i++){const a=-PI/2+i/8*PI*2+0.35;p.push([Math.sin(a+PI/2+0.0)*r,0.46+i*0.012,Math.cos(a+PI/2)*r]);}for(let i=1;i<=8;i++){const a=-PI/2+i/8*PI*2+0.35;p.push([Math.sin(a+PI/2)*r*1.12,0.56+i*0.017,Math.cos(a+PI/2)*r*1.12]);}p.push([0.4,0.6,0.17],[0.75,0.57,0.12]);tabung(g,p,0.05,talM,false,160);batang(g,[-0.1,0.47,0.215],[0.12,0.66,0.215],0.05,talM);},
  tiang(g){const o=grp(g,0,0.08,0);o.rotation.x=-0.25;const p=[];for(let i=0;i<=20;i++){const a=i/20*PI*2;p.push([Math.sin(a)*0.33,0.36-Math.cos(a)*0.36+(i>18?0.02:0),0]);}tabung(o,p,0.055,talM,true,80);ring(o,0.1,0.05,talM,[0,0.75,0.03],[0,0.4,0]);ring(o,0.1,0.05,talM,[0,0.84,0],[1.2,0,0.3]);batang(o,[0,0.85,0],[0.04,1.3,0],0.055,talM);batang(o,[0.02,0.78,0.05],[0.17,0.6,0.1],0.05,talM);}
};
/* a volcano cut in half; POS: where each part is */
const POS={dapur:[0,0.2,0.32],pipa:[0,0.72,0.32],kawah:[0,1.27,0.32],lava:[0.5,0.82,0.36],abu:[-0.1,1.72,0.1]};
const belah=g=>{const s=new THREE.Shape();s.moveTo(-1.15,0.3);s.lineTo(-0.25,1.25);s.lineTo(-0.12,1.15);s.lineTo(0.12,1.15);s.lineTo(0.25,1.25);s.lineTo(1.15,0.3);s.lineTo(-1.15,0.3);part(new THREE.ExtrudeGeometry(s,{depth:0.5,bevelEnabled:false}),tanah,g,[0,0,-0.25]);box(2.3,0.32,0.5,tanahG,g,[0,0.15,0]);
  for(const k of [0.3,0.62])for(const q of [-1,1])batang(g,[q*(0.95-k*0.6),0.35,0.255],[q*0.13,1.12-k*0.45,0.255],0.022,tanahG);
  part(ell(0.5,0.13,0.07),magma,g,[0,0.17,0.24],null,false);box(0.13,0.95,0.05,magma,g,[0,0.65,0.25],null,false);part(ell(0.17,0.05,0.12),magmaT,g,[0,1.17,0.15],null,false);tabung(g,[[0.17,1.24,0.1],[0.36,1.07,0.24],[0.62,0.8,0.27],[0.85,0.55,0.28]],0.06,magma,false,24);
  for(const [x,y,r] of [[0,1.45,0.14],[-0.15,1.65,0.18],[0.12,1.72,0.17],[-0.05,1.93,0.2]])part(ball(r,16,12),batuM,g,[x,y,0]);};
const GT={
  apung(g){part(ell(0.75,0.09,0.55),X.water,g,[0,0.07,0],null,false);const o=grp(g,0,0.38,0);part(new THREE.DodecahedronGeometry(0.38,2).scale(1.15,0.8,1),M(0xb9b3aa),o);for(let i=0;i<26;i++){const y=1-2*(i+0.5)/26,r=Math.sqrt(1-y*y),a=i*2.4;part(ball(0.045+(i%3)*0.012,10,8),batuT,o,[Math.cos(a)*r*0.4,y*0.28,Math.sin(a)*r*0.35],null,false);}},
  subur(g){const o=grp(g,-0.35,0,-0.3);part(cone(0.5,0.85,9),tanah,o,[0,0.45,0]);part(ball(0.12),batuM,o,[0.02,1.0,0]);part(ball(0.09),batuM,o,[0.1,1.15,0]);box(1.1,0.13,0.5,tanahG,g,[0.12,0.07,0.32]);for(let i=0;i<5;i++){const x=-0.32+i*0.22;part(cyl(0.02,0.24),m.leaf,g,[x,0.24,0.32]);for(const s of [-1,1])part(ell(0.09,0.02,0.045,10,6),X.leaf2,g,[x+s*0.07,0.34,0.32],[0,0,s*0.5]);part(ball(0.055,12,8),[m.red,m.orange][i%2],g,[x,0.21,0.4]);}},
  panas(g){keliling(10,a=>part(new THREE.DodecahedronGeometry(0.15,1),batuM,g,[Math.sin(a)*0.62,0.1,Math.cos(a)*0.48]));part(ell(0.55,0.05,0.42),X.water,g,[0,0.1,0],null,false);for(const x of [-0.25,0,0.25])tabung(g,[[x,0.25,0],[x+0.07,0.45,0],[x-0.06,0.65,0],[x+0.05,0.88,0]],0.03,m.white,false,20);},
  listrik(g){part(lathe([[0.36,0],[0.25,0.35],[0.24,0.55],[0.29,0.72]],26),X.cream,g,[-0.3,0,0]).material.side=THREE.DoubleSide;for(const [y,r] of [[0.85,0.17],[1.02,0.2]])part(ball(r,16,12),m.white,g,[-0.3+(y-0.85)*0.5,y,0]);batang(g,[0.5,0,0],[0.5,1.05,0],0.035,X.steel);box(0.5,0.05,0.05,X.steel,g,[0.5,0.9,0]);const l=grp(g,0.5,0.35,0.25);part(ball(0.14,18,12),surya,l,null,null,false);part(cyl(0.07,0.12),X.steel,l,[0,-0.17,0]);},
  cincin(g){part(ball(0.52,30,20),m.blue,g,[0,0.6,0]);for(const [a,b,r] of [[0.1,0.3,0.17],[-0.5,-0.1,0.13],[0.65,-0.25,0.14]])part(ell(r,r*0.8,0.05,14,10),m.green,g,[Math.sin(a)*0.49*Math.cos(b),0.6+Math.sin(b)*0.5,Math.cos(a)*0.49*Math.cos(b)],[-b,a,0],false);for(let i=0;i<11;i++){const a=i/10*PI*1.5-0.4,x=Math.cos(a)*0.37,y=Math.sin(a)*0.37,z=Math.sqrt(0.54*0.54-x*x-y*y);const c=part(cone(0.055,0.11,8),m.red,g,[x,0.6+y,z]);c.quaternion.setFromUnitVectors(v3(0,1,0),v3(x,y,z).normalize());}part(cyl(0.25,0.06),m.woodD,g,[0,0.05,0]);}
};
const ML={
  siang(g){part(cyl(0.62,0.05),X.leaf2,g,[0,0.03,0]);const o=grp(g,0,0.8,0);part(ball(0.27),surya,o,null,null,false);keliling(10,a=>part(cone(0.05,0.17,8),surya,o,[Math.sin(a)*0.42,Math.cos(a)*0.42,0],[0,0,-a],false));for(const [x,y] of [[-0.6,1.1],[0.62,0.95],[-0.55,0.5]])part(new THREE.OctahedronGeometry(0.06),kaca,g,[x,y,0],null,false);},
  selatan(g){papanM(g,1.35,1.25);const p=[[0,1.2],[-0.33,0.8],[0,0.3],[0.32,0.85]];p.forEach(([x,y],i)=>{part(new THREE.OctahedronGeometry(0.07),bintangM,g,[x,y+0.03,0.12],null,false);const q=p[(i+1)%4];batang(g,[x,y+0.03,0.1],[q[0],q[1]+0.03,0.1],0.01,m.white);});},
  kelip(g){papanM(g,1.35,1.25);for(const [x,y,s] of [[-0.35,1.0,1.3],[0.3,0.75,1.7],[-0.2,0.45,1]]){part(new THREE.OctahedronGeometry(0.09*s),bintangM,g,[x,y,0.12],null,false);for(let i=0;i<4;i++)batang(g,[x+Math.cos(i*PI/2+0.78)*0.13*s,y+Math.sin(i*PI/2+0.78)*0.13*s,0.12],[x+Math.cos(i*PI/2+0.78)*0.2*s,y+Math.sin(i*PI/2+0.78)*0.2*s,0.12],0.012,m.white);}},
  api(g){keliling(8,a=>part(new THREE.DodecahedronGeometry(0.12),batuM,g,[-0.2+Math.sin(a)*0.4,0.08,Math.cos(a)*0.4]));for(const a of [0.3,1.4])part(cyl(0.05,0.6),m.woodD,g,[-0.2,0.1,0],[PI/2,0,a]);for(const [x,r,h] of [[-0.2,0.15,0.45],[-0.1,0.09,0.3]])part(cone(r,h,14),magma,g,[x,0.15+h/2,0.03],null,false);const o=grp(g,0.5,0.85,0);o.rotation.z=1.0;part(cyl(0.2,0.32,0.16),m.blue,o);ring(o,0.2,0.02,m.metal,[0,0.16,0],[PI/2,0,0]);tabung(g,[[0.33,0.93,0],[0.12,0.85,0],[0.0,0.55,0]],0.05,X.water,false,14);},
  makanan(g){box(0.62,0.34,0.45,m.teal,g,[-0.2,0.18,0]);box(0.68,0.1,0.5,m.white,g,[-0.2,0.4,0]);box(0.1,0.12,0.03,m.red,g,[-0.2,0.35,0.26]);for(const [x,z,c] of [[0.42,0.1,m.red],[0.62,-0.05,m.orange]])part(ball(0.13),c,g,[x,0.14,z]);part(ell(0.17,0.09,0.11),m.wood,g,[0.4,0.1,0.38]);},
  tenang(g){const s=new THREE.Shape();s.moveTo(-0.7,0);s.lineTo(0,1.0);s.lineTo(0.7,0);part(new THREE.ExtrudeGeometry(s,{depth:0.8,bevelEnabled:false}),m.orange,g,[0,0.03,-0.4]);const d=new THREE.Shape();d.moveTo(-0.3,0);d.lineTo(0,0.66);d.lineTo(0.3,0);part(new THREE.ExtrudeGeometry(d,{depth:0.02,bevelEnabled:false}),m.dark,g,[0,0.03,0.41],null,false);[0.17,0.23,0.29].forEach((h,i)=>{const t=tulis('Z',h,h,'#ffffff');t.position.set(0.42+i*0.17,1.0+i*0.2,0.2);g.add(t);});}
};
function papanM(g,w,h){box(w,h,0.06,malamM,g,[0,h/2+0.12,0]);for(const s of [-1,1])box(0.06,h+0.2,0.06,m.woodD,g,[s*w/2,(h+0.2)/2,0]);}

const siap=()=>[L('Benda itu tidak dibutuhkan di gunung dan hanya membuat tasmu berat.','You do not need that in the mountains. It only makes your bag heavy.'),L('Belum tepat. Matahari terbit di timur dan terbenam di barat.','Not quite. The sun rises in the east and sets in the west.'),L('Belum tepat. Perhatikan bentuk talinya. Untuk apa simpul itu?','Not quite. Look at the shape of the rope. What is that knot for?')];
const api=()=>[L('Belum tepat. Lihat bagian yang diberi tanda tanya.','Not quite. Look at the part with the question mark.'),L('Belum tepat. Setiap naik seribu meter, suhunya turun enam derajat.','Not quite. For every thousand metres up, it gets six degrees colder.'),L('Belum tepat. Pikirkan panas dan batuan di dalam bumi.','Not quite. Think of the heat and the rocks inside the earth.')];
const malam=()=>[L('Belum tepat. Lihat lagi nyala senternya, mana yang singkat dan mana yang lama.','Not quite. Watch the torch again: which flashes are short and which are long?'),L('Bintang itu bukan yang berikutnya. Hitung lagi kelipatannya.','That is not the next star. Count on in the same steps.'),L('Belum tepat. Pilih yang aman dan masuk akal.','Not quite. Choose what is safe and makes sense.')];

K.addPack({
  units:[{id:'u34',premium:true,title:{id:'Berkemah di Gunung',en:'Mountain Camp'},color:CO,shade:SH}],
  episodes:[
  /* ---- getting ready ---- */
  {
    id:'kem1',unit:'u34',no:91,says:siap,
    title:{id:'Siap Berkemah',en:'Ready to Camp'},color:CO,shade:SH,icon:'bag',
    blurb:{id:'Di perkemahan: isi ransel, cari arah dengan matahari, dan pilih simpul yang tepat',en:'At the campsite: pack your bag, find your way by the sun and choose the right knot'},time:235,max:370,
    goal:{id:'Besok kita mendaki! Pilih isi ransel, baca arah dari matahari, lalu pilih simpul tali yang tepat.',
          en:'Tomorrow we go hiking! Choose what to pack, read directions from the sun, then choose the right knots.'},
    how:{id:'Ketuk 5 barang yang penting · tentukan arah dari matahari · ketuk simpul yang tepat · salah mengurangi 15 poin',en:'Tap the 5 things you need · find the direction from the sun · tap the right knot · a mistake costs 15 points'},
    build(G,R){
      const U=T.kemah(R),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Pak Guru: "Pendaki yang baik selalu bersiap sebelum berangkat."','Teacher: "A good hiker always gets ready before setting off."'));
      G.task('tas',L('Kemas 5 barang','Pack 5 things'),5,13);
      G.task('arah',L('Tentukan 4 arah','Find 4 directions'),4,22);
      G.task('simpul',L('Pilih 4 simpul','Choose 4 knots'),4,20);
      const card=U.card(''),{me}=orang(U,'guruL'),asal=me.position.clone(),ry=me.rotation.y;
      const NT={jaket:L('Jaket','Jacket'),senter:L('Senter','Torch'),minum:L('Air minum','Water'),p3k:L('Kotak P3K','First-aid kit'),peta:L('Peta dan kompas','Map and compass'),jashujan:L('Jas hujan','Raincoat'),tv:L('Televisi','Television'),setrika:L('Setrika','Iron'),vas:L('Vas bunga','Flower vase'),akuarium:L('Akuarium','Fish tank')};
      const p1=()=>{card.title(L('Isi ransel','Pack your bag'));card.set(para(L('Di gunung dingin, gelap, dan jauh dari toko. Ketuk 5 barang yang perlu dibawa.','In the mountains it is cold, dark and far from any shop. Tap the 5 things to take.'),'margin:0'));card.fold(false);cari(U,G,{ids:gunung.tas(),benar:id=>gunung.BAWA.includes(id),nama:NT,model:TS,task:'tas',color:CO,hint:()=>siap()[0],next:()=>q2.show()});};
      /* part 2: the player stands in the middle, seen from behind; the sun is in front of or behind them */
      const NA=[L('Utara','North'),L('Timur','East'),L('Selatan','South'),L('Barat','West')],isi=[];const bersih=()=>isi.splice(0).forEach(o=>o.el?o.remove():gone(U,o));
      const SX=[[0,-1.05],[1.25,0],[0,1.05],[-1.25,0]],lingkar=(q,semua)=>{bersih();const g=put(U,new THREE.Group(),0,0,0.55);isi.push(g);part(cyl(1.5,0.06,1.5,48),m.white,g,[0,0.03,0]);me.position.set(0,0.06,0.55);me.rotation.y=PI;
        const s=grp(g,0,0.45,q.depan?-1.75:1.75);part(ball(0.24),surya,s,null,null,false);keliling(9,a=>part(cone(0.045,0.15,8),surya,s,[Math.sin(a)*0.37,Math.cos(a)*0.37,0],[0,0,-a],false));
        SX.forEach(([x,z],i)=>{const p=part(cone(0.13,0.3,3),i===q.sisi?m.red:m.grey,g,[x,0.09,z],[-PI/2,0,[0,-PI/2,PI,PI/2][i]],false);p.scale.z=0.35;if(semua)isi.push(U.tag(grp(g,x,0,z),NA[(q.hadap+i)%4],{dy:0.45,color:i===q.sisi?'#2f9e5b':CO}));else if(i===q.sisi)isi.push(U.tag(grp(g,x,0,z),'?',{dy:0.4,cls:'q'}));});};
      const NS=[L('di depanmu','in front of you'),L('di sebelah kananmu','on your right'),L('di belakangmu','behind you'),L('di sebelah kirimu','on your left')];
      const q2=quiz(U,G,card,{list:gunung.arah().map(q=>({...q,opsi:q.opsi.map(x=>NA[x])})),task:'arah',basis:28,title:i=>L(`Arah matahari ${i+1} dari 4`,`Follow the sun ${i+1} of 4`),hint:()=>siap()[1],
        body:q=>para(q.pagi?(q.depan?L('Pagi hari, kamu menghadap matahari.','It is morning and you are facing the sun.'):L('Pagi hari, matahari ada di belakangmu.','It is morning and the sun is behind you.')):(q.depan?L('Sore hari, kamu menghadap matahari.','It is late afternoon and you are facing the sun.'):L('Sore hari, matahari ada di belakangmu.','It is late afternoon and the sun is behind you.')))+para(L(`Arah mana yang ada ${NS[q.sisi]}?`,`Which direction is ${NS[q.sisi]}?`),'margin:0;font-weight:900'),
        show:q=>lingkar(q,false),right:q=>lingkar(q,true),pos:()=>V(0,2,0.6),gap:2300,next:()=>{bersih();me.position.copy(asal);me.rotation.y=ry;t3.show();}});
      const NI={mati:L('Simpul mati','Reef knot'),anyam:L('Simpul anyam','Sheet bend'),pangkal:L('Simpul pangkal','Clove hitch'),tiang:L('Simpul tiang','Bowline')};
      const QI={mati:L('Kamu ingin menyambung dua tali yang sama besar. Simpul mana?','You want to join two ropes of the same size. Which knot?'),anyam:L('Tali besar disambung dengan tali kecil. Simpul mana?','A thick rope is joined to a thin one. Which knot?'),pangkal:L('Tali harus diikat pada tiang kayu. Simpul mana?','A rope has to be tied to a wooden pole. Which knot?'),tiang:L('Kamu perlu lingkaran tali yang tidak mengecil saat ditarik. Simpul mana?','You need a loop that does not get smaller when you pull. Which knot?')};
      const t3=tunjuk(U,G,card,{list:gunung.simpul(),model:SI,nama:NI,task:'simpul',color:CO,s:1.05,title:i=>L(`Simpul tali ${i+1} dari 4`,`Knots ${i+1} of 4`),body:q=>para(QI[q.id],'margin:0;font-weight:900'),hint:()=>siap()[2],next:()=>wave(U,me)});
      p1();
    }
  },
  /* ---- the volcano ---- */
  {
    id:'kem2',unit:'u34',no:92,says:api,
    title:{id:'Rahasia Gunung Api',en:'Secrets of a Volcano'},color:CO,shade:SH,icon:'fire',
    blurb:{id:'Di kaki gunung api: kenali bagiannya, hitung suhu di puncak, dan cari manfaatnya',en:'At the foot of a volcano: learn its parts, work out how cold it is at the top and find out what volcanoes give us'},time:230,max:365,
    goal:{id:'Apa yang ada di dalam gunung api? Kenali bagiannya, hitung suhu udara di ketinggian, lalu cari tahu manfaat gunung api.',
          en:'What is inside a volcano? Learn its parts, work out the temperature high up, then find out what volcanoes give us.'},
    how:{id:'Pilih nama bagian yang ditandai · hitung suhunya · pilih jawaban yang benar · salah mengurangi 15 poin',en:'Choose the name of the marked part · work out the temperature · choose the right answer · a mistake costs 15 points'},
    build(G,R){
      const U=T.gunungapi(R),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Bu Guru: "Kita melihat dari jarak aman, ya. Gunung ini masih aktif."','Teacher: "We are watching from a safe distance. This volcano is still active."'));
      G.task('bagian',L('Kenali 5 bagian','Name 5 parts'),5,14);
      G.task('suhu',L('Hitung 4 suhu','Work out 4 temperatures'),4,20);
      G.task('tahu',L('Jawab 4 pertanyaan','Answer 4 questions'),4,20);
      const card=U.card(''),{me}=orang(U),ps=pentas(U),tg=[];const lepas=()=>tg.splice(0).forEach(t=>t.remove());
      const NB={dapur:L('Dapur magma','Magma chamber'),pipa:L('Pipa magma','Magma pipe'),kawah:L('Kawah','Crater'),lava:L('Lava','Lava'),abu:L('Abu vulkanik','Volcanic ash')};
      const QB={dapur:L('Tempat batuan cair berkumpul jauh di bawah tanah. Apa namanya?','Melted rock gathers here, deep under the ground. What is it called?'),pipa:L('Lewat sini batuan cair naik ke puncak. Apa namanya?','Melted rock rises to the top through this. What is it called?'),kawah:L('Lubang besar di puncak gunung api. Apa namanya?','The big hole at the top of a volcano. What is it called?'),lava:L('Batuan cair yang sudah keluar dan mengalir di lereng. Apa namanya?','Melted rock that has come out and flows down the slope. What is it called?'),abu:L('Butiran halus yang menyembur ke langit. Apa namanya?','Fine grains that shoot up into the sky. What are they called?')};
      let gb=null;const irisan=q=>{lepas();gb=ps.tampil(h=>{const o=grp(h);o.rotation.x=tl?-0.6:-0.3;belah(o);h.userData.o=o;},{ry:0,r:1.3,s:tl?1.25:1.2});const p=grp(gb.userData.o,...POS[q.id]);ring(p,0.15,0.03,m.white,null,null);tg.push(U.tag(p,'?',{dy:0.12,cls:'q'}));};
      const q1=quiz(U,G,card,{list:gunung.bagian().map(q=>({id:q.id,opsi:q.opsi.map(x=>NB[x])})),task:'bagian',title:i=>L(`Isi gunung api ${i+1} dari 5`,`Inside a volcano ${i+1} of 5`),hint:()=>api()[0],body:q=>para(QB[q.id],'margin:0'),show:irisan,right:q=>{lepas();tg.push(U.tag(grp(gb.userData.o,...POS[q.id]),NB[q.id],{dy:0.12,color:'#2f9e5b'}));},pos:()=>V(0,2,0.6),next:()=>{lepas();q2.show();}});
      const D=x=>L(`${x} derajat`,`${x} degrees`),Mt=k=>L(`${k}.000 meter`,`${k},000 metres`);
      const lereng=(q,jw)=>{lepas();const h=ps.tampil(g=>{const o=grp(g);o.rotation.x=tl?-0.5:-0.2;part(cone(1.05,1.7,9),tanah,o,[0,0.85,0]);part(cone(0.33,0.53,9),salju,o,[0,1.44,0]);for(let i=0;i<=4;i++){const y=0.1+i*0.32,r=1.05*(1-y/1.7);if(i)ring(o,r+0.01,0.013,i===q.k?m.red:m.white,[0,y,0],[PI/2,0,0]);}g.userData.o=o;},{ry:0,r:1.2,s:1.1}),o=h.userData.o,di=i=>{const y=0.1+i*0.32;return grp(o,(1.05*(1-y/1.7)+0.12)*(i%2?1:-1)*0.95,y,0.15);};
        const b=di(0),a=di(q.k);for(const p of [b,a]){batang(p,[0,0,0],[0,0.3,0],0.018,m.woodD);box(0.19,0.12,0.015,m.red,p,[0.1,0.25,0]);}tg.push(U.tag(b,D(q.t),{dy:0.42,color:CO}));tg.push(U.tag(a,q.j==='atas'?(jw?D(q.t-6*q.k):'?'):D(q.t-6*q.k),{dy:0.42,cls:q.j==='atas'&&!jw?'q':'',color:jw?'#2f9e5b':CO}));};
      const q2=quiz(U,G,card,{list:gunung.suhu().map(q=>({...q,opsi:q.opsi.map(q.j==='atas'?D:Mt)})),task:'suhu',basis:28,title:i=>L(`Makin tinggi, makin dingin ${i+1} dari 4`,`Higher is colder ${i+1} of 4`),hint:()=>api()[1],
        body:q=>para(L('Setiap naik 1.000 meter, suhu turun kira-kira 6 derajat.','For every 1,000 metres up, it gets about 6 degrees colder.'))+para(q.j==='atas'?L(`Di bawah suhunya ${q.t} derajat. Berapa suhunya setelah naik ${q.k}.000 meter?`,`At the bottom it is ${q.t} degrees. How warm is it after climbing ${q.k},000 metres?`):L(`Suhu turun dari ${q.t} ke ${q.t-6*q.k} derajat. Berapa meter kita sudah naik?`,`It went from ${q.t} down to ${q.t-6*q.k} degrees. How many metres have we climbed?`),'margin:0;font-weight:900'),
        show:q=>lereng(q,false),right:q=>lereng(q,true),pos:()=>V(0,2,0.6),gap:1900,next:()=>{lepas();q3.show();}});
      const QG={apung:[L('Batu ini penuh lubang kecil dan sangat ringan. Apa namanya?','This rock is full of little holes and very light. What is it called?'),L('Batu apung','Pumice'),L('Batu bata','Brick'),L('Batu es','Ice cube')],
        subur:[L('Mengapa banyak petani menanam sayur di dekat gunung api?','Why do many farmers grow vegetables near volcanoes?'),L('Abu gunung membuat tanah subur','Volcanic ash makes the soil rich'),L('Sayurnya matang sendiri','The vegetables cook themselves'),L('Di sana tidak pernah hujan','It never rains there')],
        panas:[L('Dari mana panas pada mata air panas di gunung?','Where does the heat of a hot spring come from?'),L('Dari magma di dalam bumi','From magma inside the earth'),L('Dari kompor raksasa','From a giant stove'),L('Dari cahaya bulan','From moonlight')],
        listrik:[L('Uap panas dari dalam bumi bisa dipakai untuk apa?','What can hot steam from inside the earth be used for?'),L('Menghasilkan listrik','Making electricity'),L('Membuat salju','Making snow'),L('Mewarnai pelangi','Colouring the rainbow')],
        cincin:[L('Mengapa Indonesia dan Jepang punya banyak gunung api?','Why do Indonesia and Japan have many volcanoes?'),L('Karena berada di Cincin Api Pasifik','Because they are on the Pacific Ring of Fire'),L('Karena jumlah penduduknya banyak','Because many people live there'),L('Karena dekat dengan matahari','Because they are close to the sun')]};
      const q3=quiz(U,G,card,{list:gunung.tahu().map(id=>({id,opsi:QG[id].slice(1)})),task:'tahu',title:i=>L(`Hadiah gunung api ${i+1} dari 4`,`Gifts of the volcano ${i+1} of 4`),hint:()=>api()[2],body:q=>para(QG[q.id][0],'margin:0'),show:q=>ps.tampil(GT[q.id]),pos:()=>V(0,2,0.6),next:()=>wave(U,me)});
      q1.show();
    }
  },
  /* ---- the night ---- */
  {
    id:'kem3',unit:'u34',no:93,says:malam,
    title:{id:'Malam Berbintang',en:'A Starry Night'},color:CO,shade:SH,icon:'star',
    blurb:{id:'Malam di perkemahan: baca sandi senter, gambar rasi bintang, dan jaga perkemahan',en:'Night at the campsite: read torch signals, draw constellations and look after the camp'},time:250,max:385,
    goal:{id:'Malam ini langitnya cerah! Baca sandi senter, hubungkan bintang menjadi rasi, lalu jawab pertanyaan di dekat api unggun.',
          en:'The sky is clear tonight! Read the torch signals, join the stars into constellations, then answer questions by the camp fire.'},
    how:{id:'Lihat nyala senter lalu pilih sandinya · ketuk bintang sesuai kelipatan · pilih jawaban yang benar · salah mengurangi 15 poin',en:'Watch the torch and choose the signal · tap the stars that are multiples · choose the right answer · a mistake costs 15 points'},
    build(G,R){
      const U=T.kemah(R,true),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Bu Guru: "Sst, dengarkan suara malam. Lihat, bintangnya banyak sekali!"','Teacher: "Shh, listen to the night. Look how many stars there are!"'));
      G.task('sandi',L('Baca 5 sandi senter','Read 5 torch signals'),5,14);
      G.task('rasi',L('Gambar 3 rasi bintang','Draw 3 constellations'),3,30);
      G.task('malam',L('Jawab 4 pertanyaan','Answer 4 questions'),4,20);
      const card=U.card(''),{me}=orang(U),ps=pentas(U);
      /* part 1: the torch flashes; a child can watch it again as often as needed */
      const lampu=grp(U.W,0,0,0.6);part(cyl(0.95,0.08,0.95,44),m.white,lampu,[0,0.04,0]);const sn=grp(lampu,0,0.75,0);sn.rotation.set(tl?-0.75:-0.35,0,0);part(cyl(0.2,0.7,0.2),m.dark,sn,[0,0,-0.35],[PI/2,0,0]);part(cyl(0.42,0.3,0.24),m.yellow,sn,[0,0,0.1],[PI/2,0,0]);const mati=M(0x8d95a5),muka=part(cyl(0.37,0.03),mati,sn,[0,0,0.26],[PI/2,0,0],false),sinar=part(ball(0.62,28,18),glow(0xfff0a0,0.4),sn,[0,0,0.3],null,false);sinar.visible=false;const nyala=glow(0xfff3b0);
      let ke=0;const putar=p=>{const k=++ke,set=on=>{muka.material=on?nyala:mati;sinar.visible=on;};set(false);let t=500;for(const x of p){const d=x?950:260;U.after(t,()=>{if(k===ke)set(true);});U.after(t+d,()=>{if(k===ke)set(false);});t+=d+420;}};
      const gb=p=>'\u2066'+p.map(x=>x?'━━':'●').join('\u2002')+'\u2069';let kini=null;card.on(b=>{if(b.dataset.r&&kini)putar(kini);});
      const q1=quiz(U,G,card,{list:gunung.sandi().map(q=>({p:q.p,opsi:q.opsi.map(gb)})),task:'sandi',title:i=>L(`Sandi senter ${i+1} dari 5`,`Torch signal ${i+1} of 5`),hint:()=>{putar(kini);return malam()[0];},body:()=>para(L('Lihat nyala senternya. Titik berarti singkat, garis berarti lama.','Watch the torch. A dot means short, a line means long.'))+`<button type="button" data-r="1" style="min-height:44px;width:100%;background:#3f7d54;box-shadow:0 3px 0 #27573a;font-size:15px">${T.esc(L('Ulangi nyala','Show it again'))}</button>`,
        show:q=>{kini=q.p;putar(kini);},right:()=>{ke++;muka.material=nyala;sinar.visible=true;},pos:()=>V(0,2,0.6),next:()=>{ke++;kini=null;gone(U,lampu);U.W.remove(lampu);p2(0);}});
      /* part 2: a board of sky; tap the multiples in order */
      const RS=gunung.rasi(),NR={biduk:L('Rasi Biduk','The Big Dipper'),layang:L('Rasi Layang-layang','The Southern Cross'),kala:L('Rasi Kalajengking','The Scorpion'),orion:L('Rasi Orion','Orion')},BW=tl?4.7:5.2,BH=tl?4.3:3.3;
      const p2=n=>{if(n===3){q3.show();return;}const q=RS[n],g=put(U,new THREE.Group(),0,tl?0.3:0.25,tl?2.1:1.9),o=grp(g),tg=[];o.rotation.x=tl?-1.0:-0.85;box(BW,BH,0.08,malamM,o,[0,BH/2,0]);for(const [w,h,x,y] of [[BW+0.12,0.08,0,0],[BW+0.12,0.08,0,BH],[0.08,BH,-BW/2,BH/2],[0.08,BH,BW/2,BH/2]])box(w,h,0.14,m.woodD,o,[x,y,0]);
        for(let i=0;i<40;i++)part(ball(0.015+(i%3)*0.006,6,5),m.white,o,[((i*0.7549)%1-0.5)*BW*0.95,0.1+((i*0.5698)%1)*(BH-0.2),0.05],null,false);
        const di=s=>[s.x*BW*0.42,BH*0.47+s.y*BH*0.395,0.12];let k=0;const pakai=[];
        card.title(L(`Rasi bintang ${n+1} dari 3`,`Constellation ${n+1} of 3`));card.set(para(L(`Ketuk bintang kelipatan ${q.k} dari yang terkecil: ${q.k}, ${2*q.k}, ${3*q.k}, dan seterusnya.`,`Tap the multiples of ${q.k} from the smallest: ${q.k}, ${2*q.k}, ${3*q.k} and so on.`),'margin:0;font-weight:900'));card.fold(false);
        for(const s of [...q.b,...q.lain]){const h=grp(o,...di(s)),b=part(new THREE.OctahedronGeometry(0.13),bintangM,h,null,null,false);b.scale.z=0.5;touch(h,[0.72,0.62,0.4],[0,0.05,0.1]);const t=U.tag(h,String(s.n),{dy:0.13});tg.push(t);
          h.userData.tap=()=>{if(!G.running||k>=q.b.length||h.userData.set)return;const w=h.getWorldPosition(new THREE.Vector3());if(q.b[k]!==s){U.wrong(G,15,w);G.say(malam()[1]);return;}
            h.userData.set=true;b.scale.set(1.5,1.5,0.7);t.el.style.setProperty('--c','#f3c33c');K.sfx('pick');if(k)pakai.push(batang(o,di(q.b[k-1]),di(s),0.022,bintangM));k++;
            if(k===q.b.length){if(gunung.RASI[q.id].tutup)batang(o,di(s),di(q.b[0]),0.022,bintangM);tg.forEach(x=>x.remove());tg.push(U.tag(grp(o,0,BH-0.42,0.2),NR[q.id],{dy:0,cls:'big',color:'#f3c33c'}));G.done('rasi',w);U.after(2600,()=>{tg.forEach(x=>x.remove());gone(U,g);p2(n+1);});}};}};
      const QM={siang:[L('Mengapa bintang tidak terlihat pada siang hari?','Why can we not see the stars during the day?'),L('Cahaya matahari terlalu terang','The light of the sun is too bright'),L('Bintangnya sedang tidur','The stars are asleep'),L('Bintangnya jatuh ke laut','The stars fell into the sea')],
        selatan:[L('Rasi Layang-layang membantu pelaut menemukan arah mana?','Which direction do sailors find with the Southern Cross?'),L('Selatan','South'),L('Timur','East'),L('Barat','West')],
        kelip:[L('Mengapa bintang tampak berkelip?','Why do stars twinkle?'),L('Cahayanya melewati udara yang bergerak','Their light passes through moving air'),L('Ada yang menekan sakelarnya','Someone is flicking a switch'),L('Bintangnya kedinginan','The stars are cold')],
        api:[L('Kita mau tidur. Apa yang dilakukan pada api unggun?','It is time to sleep. What do we do with the camp fire?'),L('Menyiramnya sampai benar-benar padam','Pour water on it until it is really out'),L('Menambah kayu yang banyak','Put a lot of wood on it'),L('Membiarkannya menyala','Leave it burning')],
        makanan:[L('Di mana kita menyimpan makanan saat berkemah?','Where do we keep food when we camp?'),L('Di wadah yang tertutup rapat','In a tightly closed box'),L('Di tanah dekat tenda','On the ground next to the tent'),L('Di atas api unggun','On top of the camp fire')],
        tenang:[L('Malam sudah larut dan banyak yang tidur. Bagaimana sikapmu?','It is late and many people are asleep. What do you do?'),L('Berbicara pelan dan tidak berisik','Speak softly and make no noise'),L('Berlari mengelilingi tenda','Run around the tents'),L('Menyorotkan senter ke tenda orang','Shine your torch into the tents')]};
      const q3=quiz(U,G,card,{list:gunung.malam().map(id=>({id,opsi:QM[id].slice(1)})),task:'malam',title:i=>L(`Di dekat api unggun ${i+1} dari 4`,`By the camp fire ${i+1} of 4`),hint:()=>malam()[2],body:q=>para(QM[q.id][0],'margin:0'),show:q=>ps.tampil(ML[q.id]),pos:()=>V(0,2,0.6),next:()=>wave(U,me)});
      q1.show();
    }
  }]
});
})();
