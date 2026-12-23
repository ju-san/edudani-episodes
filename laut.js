/* Episode pack: Unit "Pantai & Bawah Laut" (lau1-lau3): life on a coral reef, tides and waves, keeping the sea clean.
   Needs tempat.js, tempat2.js (the beach and the sea floor) and hewan.js (some of the animals) before it in index.json.
   Everything is picked at random by K.laut, plain data without 3D, checked by test/laut.mjs. */
(function(){
const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};

const laut={
  // --- who am I? One clue, four animals ---
  HEWAN:['kudalaut','bintanglaut','gurita','uburubur','kepiting','pari','penyu','lumba'],
  siapa:()=>shuffle(laut.HEWAN).slice(0,5).map(id=>({id,ids:[id,...shuffle(laut.HEWAN.filter(x=>x!==id)).slice(0,3)]})),
  // --- bleached coral: p = pale, s = healthy; the number is the shape ---
  karang:()=>{const b=shuffle([0,1,2,3,4]);return shuffle([...b.slice(0,4).map(i=>'p'+i),...shuffle(b).slice(0,4).map(i=>'s'+i)]);},
  TAHU:['polip','badut','napas','sentuh','rumah'],
  tahu:()=>shuffle(laut.TAHU).slice(0,4),
  // --- tides: high at h, low six hours later, high again after another six (hours only, a child's version of the real table) ---
  pasang(){return shuffle(['surut','naiklagi','turun','naik']).map(j=>{const h=4+rnd(4);
    if(j==='surut')return {j,h,opsi:[h+6,...shuffle([h+3,h+12,h+7]).slice(0,2)]};
    if(j==='naiklagi')return {j,h,opsi:[h+12,...shuffle([h+9,h+6,h+13]).slice(0,2)]};
    return {j,h,kini:j==='turun'?h+2+rnd(3):h+8+rnd(3),opsi:j==='turun'?[0,1,2]:[1,0,2]};});},
  jam:n=>String(n).padStart(2,'0'),
  // --- the sand castle: the water is at line a and comes up n lines an hour; the castle stands on line c ---
  istana(){const out=[];while(out.length<4){const n=1+(out.length>1?1:0)+rnd(2),k=2+rnd(3),a=rnd(2),c=a+n*k;if(c>9||out.some(q=>q.n===n&&q.k===k))continue;
      const s=[...new Set([k+1,k-1,c-a,c,k+2])].filter(x=>x!==k&&x>0);out.push({a,n,k,c,opsi:[k,...s.slice(0,2)]});}return out;},
  OMBAK:['bulan','angin','asin','bendera','panas'],
  ombak:()=>shuffle(laut.OMBAK).slice(0,4),
  // --- rubbish on the beach ---
  SAMPAH:['botol','kaleng','kantong','jaring','sedotan','sandal'],ALAM:['kerang','bintanglaut','kepiting','rumputlaut'],
  pantai:()=>shuffle([...shuffle(laut.SAMPAH).slice(0,5),...shuffle(laut.ALAM).slice(0,3)]),
  // how long it takes to fall apart, about: [number, unit: 0 weeks, 1 years]
  URAI:{kertas:[6,0],kantong:[20,1],gelas:[50,1],kaleng:[200,1],botol:[450,1]},
  urai:()=>Object.keys(laut.URAI).sort((a,b)=>laut.hari(a)-laut.hari(b)),
  hari:id=>laut.URAI[id][0]*(laut.URAI[id][1]?365:7),
  SIKAP:['mirip','terjerat','kecil','oleholeh','bekal'],
  sikap:()=>shuffle(laut.SIKAP).slice(0,4)
};
K.laut=laut;
if(!K.kit||!K.tempat||!K.tempat.alat2)return; // plain data only (tests)

const {m,PI,V}=K.kit,L=K.kit.L||((id)=>id),T=K.tempat,{box,part,ell,lathe,M}=K,X=T.mat,H=K.modelHewan||{};
const {put,grp,wave,para,big,cyl,ball,cone,quiz,gone,cari,urut,tunjuk}=T.alat,{v3,tall,glow,ring,keliling,batang,tabung,sabit,tulis,orang,pentas}=T.alat2;
const CO='#1787b8',SH='#0d5f86';
const jingga=M(0xf58a4b),merahK=M(0xe2553f),biruL=M(0x6d8fb3),perut=M(0xe9f0f5),bening=M(0xf3b6e0,{opacity:0.55}),ungu=M(0x9a6fd0),pasir=M(0xf0d9a0),pasirB=M(0xdcbf80),pucat=M(0xf7f5ef),kaca=M(0xcfeaf7,{opacity:0.45}),kuda=M(0xf2b134),hijauL=M(0x4f9b52);
const WK=[M(0xff7f6e),M(0xf2a33a),M(0xc86fd6),M(0xf26d9f),M(0x5fc7a8)];

/* ---------- things (nothing here has a face) ---------- */
const HL={
  kudalaut(g){const o=grp(g,0,0.12,0);const pt=[[0.12,0.08,0],[-0.02,0.0,0],[-0.13,0.1,0],[-0.04,0.27,0],[0.08,0.45,0],[0.04,0.68,0],[-0.06,0.86,0]];pt.forEach((p,i)=>{if(i>1){const q=pt[i-1];for(let k=0;k<3;k++){const t=k/3;part(ell(0.055+i*0.022,0.07,0.05+i*0.018,14,10),i%2?kuda:jingga,o,[q[0]+(p[0]-q[0])*t,q[1]+(p[1]-q[1])*t,0]);}}});
    tabung(o,[[-0.09,0.12,0],[-0.02,0.0,0],[0.1,0.02,0],[0.12,0.13,0],[0.03,0.14,0]],0.035,kuda);part(ell(0.12,0.1,0.09),kuda,o,[0.02,0.96,0]);part(cyl(0.03,0.2),kuda,o,[0.19,0.92,0],[0,0,PI/2+0.2]);for(let i=0;i<4;i++)part(cone(0.035,0.12,8),jingga,o,[-0.09+i*0.05,1.06+Math.sin(i)*0.02,0]);part(ell(0.12,0.13,0.015),bening,o,[-0.13,0.55,0],[0,0,0.4],false);},
  bintanglaut(g){const o=grp(g,0,0.5,0);o.rotation.x=-0.5;keliling(5,a=>{const l=grp(o);l.rotation.z=-a;for(let i=0;i<5;i++)part(ell(0.15-i*0.022,0.13,0.075-i*0.008,14,10),jingga,l,[0,0.1+i*0.1,0]);for(let i=0;i<4;i++)part(ball(0.022,8,6),m.yellow,l,[0,0.12+i*0.1,0.075-i*0.008],null,false);});},
  gurita(g){if(H.gurita)H.gurita(g);},penyu(g){if(H.penyu)H.penyu(g);},
  uburubur(g){part(new THREE.SphereGeometry(0.38,28,14,0,PI*2,0,PI/2),bening,g,[0,0.72,0]);part(ell(0.36,0.06,0.36),bening,g,[0,0.72,0]);part(ell(0.18,0.12,0.18),ungu,g,[0,0.82,0]);keliling(8,(a,i)=>tabung(g,[[Math.sin(a)*0.28,0.7,Math.cos(a)*0.28],[Math.sin(a)*0.3+0.04,0.5,Math.cos(a)*0.28],[Math.sin(a)*0.25-0.04,0.3,Math.cos(a)*0.25],[Math.sin(a)*0.28,0.08+(i%3)*0.06,Math.cos(a)*0.26]],0.018,m.pink,false,18));},
  kepiting(g){part(ell(0.36,0.17,0.26),merahK,g,[0,0.3,0]);for(const s of [-1,1]){for(let i=0;i<3;i++){batang(g,[s*0.26,0.27,-0.1+i*0.1],[s*0.5,0.36,-0.16+i*0.16],0.03,merahK);batang(g,[s*0.5,0.36,-0.16+i*0.16],[s*0.6,0.03,-0.2+i*0.2],0.028,merahK,0.012);}batang(g,[s*0.24,0.32,0.16],[s*0.42,0.5,0.28],0.045,merahK);part(ell(0.1,0.14,0.07),merahK,g,[s*0.44,0.62,0.29],[0,0,-s*0.2]);for(const a of [-1,1])part(cone(0.045,0.2,8),jingga,g,[s*0.44+a*0.06,0.8,0.29],[0,0,-a*0.15]);}},
  pari(g){const o=grp(g,0,0.5,0);o.rotation.x=0.35;for(const s of [-1,1])part(ell(0.36,0.05,0.24),biruL,o,[0.05,0.02,s*0.27],[s*0.25,s*0.35,0]);part(ell(0.42,0.1,0.22),biruL,o);part(ell(0.33,0.05,0.2),perut,o,[0.03,-0.07,0],null,false);tabung(o,[[-0.38,0,0],[-0.6,0.03,0.03],[-0.85,0.0,-0.03],[-1.0,0.07,0]],0.022,biruL,false,20);for(const [x,z] of [[0.1,0.2],[-0.1,-0.18],[0.15,-0.22],[-0.08,0.25]])part(ell(0.035,0.012,0.035,10,6),m.white,o,[x,0.085,z],null,false);},
  lumba(g){const o=grp(g,0,0.55,0);o.rotation.z=0.35;part(ell(0.62,0.23,0.22),biruL,o);part(ell(0.5,0.15,0.18),perut,o,[0.04,-0.09,0]);part(ell(0.17,0.055,0.07),biruL,o,[0.66,-0.05,0]);const f=part(cone(0.12,0.3,10),biruL,o,[-0.08,0.29,0],[0,0,0.5]);f.scale.z=0.3;for(const s of [-1,1]){part(ell(0.15,0.035,0.07),biruL,o,[0.2,-0.17,s*0.2],[s*0.5,s*0.4,-0.5]);part(ell(0.09,0.03,0.17),biruL,o,[-0.68,0.04,s*0.12],[0,s*0.5,0.2]);}for(const [x,z] of [[-0.35,0.2],[0.4,0.1],[0.05,-0.25]])part(ell(0.13,0.03,0.09,12,6),X.water,g,[x,0.05,z],null,false);}
};
const KR={};for(let i=0;i<5;i++){KR['p'+i]=g=>T.karang(g,i,pucat);KR['s'+i]=g=>T.karang(g,i,WK[i]);}
const anemon=g=>{part(cyl(0.3,0.25,0.36),ungu,g,[0,0.13,0]);for(let i=0;i<22;i++){const a=i*2.4,r=0.06*Math.sqrt(i);batang(g,[Math.cos(a)*r,0.25,Math.sin(a)*r],[Math.cos(a)*r*1.7,0.62-r*0.3,Math.sin(a)*r*1.7],0.032,m.pink,0.026);}};
const TK={
  polip(g){T.karang(g,0,WK[0]);const o=grp(g,0.35,0.12,0.4);for(const [x,s] of [[-0.12,1],[0.16,0.8]]){const p=grp(o,x,0,0);p.scale.setScalar(s);part(cyl(0.07,0.2,0.09),WK[3],p,[0,0.1,0]);keliling(8,a=>batang(p,[Math.sin(a)*0.06,0.2,Math.cos(a)*0.06],[Math.sin(a)*0.13,0.32,Math.cos(a)*0.13],0.018,m.white));}},
  badut(g){const o=grp(g,-0.1,0,0);anemon(o);if(H.ikan){const f=grp(g,0.28,0.35,0.35);f.scale.setScalar(0.75);H.ikan(f);}},
  napas(g){HL.lumba(g);},
  sentuh(g){const o=grp(g,0,0.55,0.1);part(ell(0.42,0.27,0.13),m.dark,o);part(ell(0.35,0.2,0.1),kaca,o,[0,0,0.07],null,false);box(0.03,0.36,0.1,m.dark,o,[0,0,0.13]);ring(o,0.42,0.03,m.dark,[0,0,-0.12],[0.4,0,0]);tabung(o,[[0.46,-0.2,0.05],[0.6,-0.1,0],[0.62,0.3,-0.03],[0.6,0.6,-0.05]],0.05,m.orange,false,24);},
  rumah(g){T.karang(g,2,WK[2]);const q=grp(g,0.4,0,0.2);q.scale.setScalar(0.6);T.karang(q,3,WK[3]);for(const [x,y,z,mt] of [[-0.35,0.75,0.35,m.yellow],[0.1,0.42,0.5,m.orange],[0.5,0.85,0.2,m.blue]]){part(ell(0.13,0.08,0.04),mt,g,[x,y,z]);part(cone(0.07,0.11,4),mt,g,[x-0.15,y,z],[0,0,-PI/2]).scale.z=0.35;}}
};
const istana=(g,s=1)=>{const o=grp(g);o.scale.setScalar(s);box(0.62,0.3,0.5,pasir,o,[0,0.15,0]);for(const x of [-0.3,0.3])for(const z of [-0.23,0.23]){part(cyl(0.11,0.44,0.13,18),pasir,o,[x,0.22,z]);part(cone(0.14,0.2,18),pasirB,o,[x,0.54,z]);}part(cyl(0.14,0.62,0.16,18),pasir,o,[0,0.3,0]);part(cone(0.17,0.24,18),pasirB,o,[0,0.73,0]);box(0.02,0.24,0.02,m.woodD,o,[0,0.93,0]);box(0.18,0.11,0.015,m.red,o,[0.1,1.0,0]);box(0.15,0.17,0.02,m.woodD,o,[0,0.09,0.255],null,false);return o;};
const OM={
  bulan(g){const b=grp(g,-0.25,0.5,0);part(ball(0.34),m.blue,b);part(ell(0.18,0.13,0.05),m.green,b,[0.05,0.1,0.29],null,false);part(ell(0.5,0.27,0.3),X.water,b,[0.02,0,0],null,false);part(ball(0.15),m.grey,g,[0.72,0.85,0]);for(let i=0;i<3;i++)part(cone(0.04,0.09,8),m.yellow,g,[0.3+i*0.1,0.67+i*0.045,0],[0,0,-1.15],false);},
  angin(g){for(let i=0;i<3;i++)tabung(g,[[-0.75,0.7+i*0.2,0],[-0.2,0.78+i*0.2,0],[0.25,0.7+i*0.2,0],[0.45,0.82+i*0.2,0],[0.3,0.92+i*0.2,0]],0.03,m.white,false,24);for(let i=0;i<4;i++){part(ell(0.24,0.2-i*0.02,0.36),X.water,g,[-0.6+i*0.4,0.16,0],null,false);part(ell(0.13,0.04,0.33),m.white,g,[-0.55+i*0.4,0.35-i*0.02,0],null,false);}},
  asin(g){for(const [x,y,z,r] of [[-0.55,0.35,-0.2,0.4],[-0.2,0.28,-0.3,0.3]])part(new THREE.DodecahedronGeometry(r,1),m.grey,g,[x,y,z]);tabung(g,[[-0.35,0.72,0.02],[-0.1,0.45,0.18],[0.15,0.15,0.2],[0.55,0.07,0.2]],0.09,X.water,false,24);part(ell(0.45,0.05,0.4),X.water,g,[0.5,0.06,0.2],null,false);part(cone(0.2,0.24,20),m.white,g,[0.5,0.62,0]);for(const [x,y] of [[0.3,0.95],[0.55,1.02],[0.7,0.86]])box(0.08,0.08,0.08,m.white,g,[x,y,0],[0.4,x,0.3]);},
  bendera(g){part(cyl(0.03,1.35,0.04),m.white,g,[-0.25,0.68,0]);box(0.65,0.42,0.03,m.red,g,[0.1,1.1,0]);for(let i=0;i<3;i++)part(ell(0.26,0.15,0.3),X.water,g,[-0.45+i*0.45,0.1,0.1],null,false);},
  panas(g){part(ell(0.5,0.09,0.4),pasir,g,[-0.32,0.06,0.05]);part(ell(0.45,0.07,0.4),X.water,g,[0.45,0.05,0.05],null,false);const s=grp(g,0.1,1.05,-0.1);part(ball(0.2),glow(0xffd34d),s,null,null,false);keliling(9,a=>part(cone(0.04,0.13,8),glow(0xffd34d),s,[Math.sin(a)*0.32,Math.cos(a)*0.32,0],[0,0,-a],false));for(const [x,h,mt] of [[-0.35,0.4,m.red],[0.42,0.14,m.blue]]){part(cyl(0.055,0.6),m.white,g,[x,0.42,0.1]);part(ball(0.09),mt,g,[x,0.14,0.13]);part(cyl(0.03,h),mt,g,[x,0.17+h/2,0.15],null,false);}}
};
const SP={
  botol(g){const o=grp(g,0,0.22,0);o.rotation.set(0.2,0,1.25);part(lathe([[0,-0.4],[0.17,-0.4],[0.18,0.05],[0.13,0.16],[0.07,0.3],[0.07,0.38],[0,0.38]],24),kaca,o);part(cyl(0.18,0.2),m.blue,o,[0,-0.12,0],null,false);part(cyl(0.08,0.09),m.red,o,[0,0.42,0]);},
  kaleng(g){const o=grp(g,0,0.24,0);o.rotation.set(0.3,0.3,1.1);part(cyl(0.2,0.5),m.red,o);for(const y of [-0.25,0.25])part(cyl(0.185,0.04),X.steel,o,[0,y,0]);part(cyl(0.203,0.12),m.white,o,[0,0,0],null,false);},
  kantong(g){part(lathe([[0,0],[0.3,0.03],[0.38,0.3],[0.27,0.55],[0.1,0.62]],24),M(0xe8f2f8,{opacity:0.8}),g,[0,0.02,0]).scale.z=0.7;for(const s of [-1,1])ring(g,0.13,0.025,m.white,[s*0.13,0.66,0],[0,0.3,0],PI);},
  jaring(g){for(let i=0;i<6;i++){batang(g,[-0.5+i*0.2,0.05,-0.35],[-0.5+i*0.2,0.18+Math.sin(i*1.3)*0.1,0.35],0.018,m.teal);batang(g,[-0.5,0.06+Math.sin(i)*0.03,-0.35+i*0.14],[0.5,0.16+Math.sin(i*1.7)*0.06,-0.35+i*0.14],0.018,m.teal);}for(const x of [-0.45,0,0.45])part(ball(0.08,14,10),m.orange,g,[x,0.2,0.36]);tabung(g,[[-0.4,0.15,0],[-0.1,0.5,0.05],[0.2,0.35,0],[0.45,0.45,0.1]],0.025,m.teal,false,20);},
  sedotan(g){for(const [x,z,r,mt] of [[-0.2,0,0.4,m.red],[0.05,0.15,-0.5,m.blue],[0.2,-0.1,0.9,m.yellow]]){const o=grp(g,x,0.12,z,r);batang(o,[-0.35,0,0],[0.2,0,0],0.035,mt);batang(o,[0.2,0,0],[0.4,0.16,0],0.035,mt);}},
  sandal(g){const o=grp(g,0,0.12,0,0.4);part(ell(0.42,0.055,0.17),m.blue,o,[0,0.03,0]);part(ell(0.38,0.03,0.145),m.teal,o,[0,0.08,0],null,false);for(const s of [-1,1])tabung(o,[[0.26,0.1,0],[0.1,0.24,s*0.08],[-0.08,0.1,s*0.15]],0.028,m.yellow,false,16);},
  kerang(g){const o=grp(g,0,0.06,0);o.rotation.x=-0.5;for(let i=0;i<9;i++){const a=(i-4)*0.27;part(ell(0.065,0.29,0.05,12,10),i%2?m.pink:m.white,o,[Math.sin(a)*0.28,0.08+Math.cos(a)*0.28,0.02],[0,0,-a]);}box(0.22,0.09,0.07,m.pink,o,[0,0.04,0.02]);},
  bintanglaut(g){HL.bintanglaut(g);},kepiting(g){HL.kepiting(g);},
  rumputlaut(g){for(let i=0;i<5;i++)tabung(g,[[(i-2)*0.12,0.04,0],[(i-2)*0.16+0.05,0.25,0.05],[(i-2)*0.2-0.04,0.45,0],[(i-2)*0.24,0.62+(i%2)*0.14,0.05]],0.045,hijauL,false,18);part(ell(0.35,0.05,0.25),pasirB,g,[0,0.03,0]);},
  kertas(g){for(const [x,z,r,y] of [[0,0,0.2,0.05],[0.06,0.05,-0.3,0.09]]){const o=grp(g,x,y,z,r);box(0.75,0.025,0.55,m.white,o);for(let i=0;i<4;i++)box(0.55,0.006,0.035,m.grey,o,[0,0.016,-0.17+i*0.11],null,false);}const b=part(new THREE.IcosahedronGeometry(0.2,1),m.white,g,[0.25,0.28,-0.1]);b.scale.set(1,0.9,1);},
  gelas(g){part(cyl(0.24,0.6,0.17,26),m.white,g,[0,0.32,0]);ring(g,0.24,0.025,m.white,[0,0.62,0],[PI/2,0,0]);part(cyl(0.215,0.12,0.2,26),m.green,g,[0,0.35,0],null,false).scale.set(1.04,1,1.04);}
};
const SK={
  mirip(g){const a=grp(g,-0.42,0,0);a.scale.setScalar(0.85);HL.uburubur(a);const b=grp(g,0.45,0.15,0.05);SP.kantong(b);},
  terjerat(g){const a=grp(g,0,0,0);HL.penyu(a);for(let i=0;i<5;i++)ring(g,0.42-Math.abs(i-2)*0.05,0.016,m.teal,[-0.3+i*0.15,0.18,0],[0,PI/2,0],PI);for(const z of [-0.2,0,0.2])tabung(g,[[-0.5,0.2,z],[-0.2,0.5-Math.abs(z)*0.4,z],[0.2,0.5-Math.abs(z)*0.4,z],[0.5,0.2,z]],0.016,m.teal,false,18);},
  kecil(g){batang(g,[-0.6,0.05,0],[0.25,1.25,0],0.035,m.wood,0.018);tabung(g,[[0.25,1.25,0],[0.42,1.0,0],[0.42,0.62,0]],0.01,m.white,false,12);if(H.ikan){const f=grp(g,0.42,0.33,0);f.scale.setScalar(0.5);f.rotation.z=1.2;f.position.set(0.62,0.35,0);H.ikan(f);}part(cyl(0.2,0.34,0.16),m.blue,g,[-0.25,0.2,0.3]);},
  oleholeh(g){box(1.0,0.5,0.5,m.wood,g,[0,0.25,0]);for(const [x,i] of [[-0.3,0],[0.05,3],[0.35,4]]){const o=grp(g,x,0.5,0);o.scale.setScalar(0.5);T.karang(o,i,WK[i]);}const t=tulis('Rp',0.34,0.2,'#8c2f1f','#fff7d6');t.position.set(0,0.27,0.26);g.add(t);},
  bekal(g){part(cyl(0.3,0.75,0.25),m.green,g,[0.25,0.39,-0.05]);ring(g,0.3,0.03,m.green,[0.25,0.77,-0.05],[PI/2,0,0]);for(const [x,z,k] of [[0.15,0,0.6],[0.38,-0.1,0.6]]){const o=grp(g,x,0.75,z);o.scale.setScalar(k);SP.kaleng(o);}const b=grp(g,-0.5,0,0.15);b.scale.setScalar(0.85);SP.botol(b);}
};

const karang=()=>[L('Belum tepat. Baca petunjuknya lagi, lalu perhatikan bentuk tubuhnya.','Not quite. Read the clue again and look at the shape of the body.'),L('Karang ini masih sehat dan berwarna. Cari yang memutih.','This coral is still healthy and colourful. Look for the white ones.'),L('Belum tepat. Ingat, terumbu karang itu hidup dan mudah rusak.','Not quite. Remember: a coral reef is alive and easily damaged.')];
const ombak=()=>[L('Belum tepat. Dari pasang ke surut kira-kira enam jam.','Not quite. From high tide to low tide takes about six hours.'),L('Belum tepat. Hitung selisih garisnya, lalu bagi dengan kecepatan airnya.','Not quite. Count the lines in between, then divide by the speed of the water.'),L('Belum tepat. Pikirkan apa yang menggerakkan air laut.','Not quite. Think about what makes the sea move.')];
const jaga=()=>[L('Itu bagian dari alam. Biarkan tetap di pantai.','That is part of nature. Leave it on the beach.'),L('Belum tepat. Bandingkan waktunya. Minggu lebih singkat daripada tahun.','Not quite. Compare the times. Weeks are shorter than years.'),L('Belum tepat. Pilih yang paling aman untuk laut dan untukmu.','Not quite. Choose what is safest for the sea and for you.')];

K.addPack({
  units:[{id:'u32',premium:true,title:{id:'Pantai & Bawah Laut',en:'Beach & Under the Sea'},color:CO,shade:SH}],
  episodes:[
  /* ---- the reef ---- */
  {
    id:'lau1',unit:'u32',no:85,says:karang,
    title:{id:'Penghuni Terumbu Karang',en:'Life on the Reef'},color:CO,shade:SH,icon:'search',
    blurb:{id:'Di dasar laut: tebak hewan laut, tandai karang yang memutih, dan pahami terumbu karang',en:'On the sea floor: guess the sea animals, mark the bleached coral and learn how a reef works'},time:230,max:365,
    goal:{id:'Pakai helm selammu! Tebak hewan laut dari petunjuknya, tandai karang yang memutih, lalu jawab pertanyaan tentang terumbu karang.',
          en:'Put on your diving helmet! Guess the sea animals from the clues, mark the bleached coral, then answer questions about the reef.'},
    how:{id:'Baca petunjuk lalu ketuk hewannya · ketuk karang yang memutih · pilih jawaban yang benar · salah mengurangi 15 poin',en:'Read the clue and tap the animal · tap the coral that has turned white · choose the right answer · a mistake costs 15 points'},
    build(G,R){
      const U=T.bawahLaut(R),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Bu Guru: "Selamat datang di dasar laut! Lihat baik-baik, jangan disentuh."','Teacher: "Welcome to the sea floor! Look closely, but do not touch."'));
      G.task('siapa',L('Tebak 5 hewan laut','Guess 5 sea animals'),5,16);
      G.task('karang',L('Tandai 4 karang yang memutih','Mark 4 bleached corals'),4,15);
      G.task('tahu',L('Jawab 4 pertanyaan','Answer 4 questions'),4,22);
      const card=U.card(''),{me,guru}=orang(U),ps=pentas(U);U.selam(me);U.selam(guru);
      const NH={kudalaut:L('Kuda laut','Seahorse'),bintanglaut:L('Bintang laut','Starfish'),gurita:L('Gurita','Octopus'),uburubur:L('Ubur-ubur','Jellyfish'),kepiting:L('Kepiting','Crab'),pari:L('Ikan pari','Ray'),penyu:L('Penyu','Sea turtle'),lumba:L('Lumba-lumba','Dolphin')};
      const QS={kudalaut:L('Aku ikan yang berenang tegak. Ekorku melilit rumput laut.','I am a fish that swims upright. My tail holds on to seaweed.'),bintanglaut:L('Lenganku lima. Kalau ada yang putus, bisa tumbuh lagi.','I have five arms. If one breaks off, it can grow back.'),gurita:L('Lenganku delapan. Aku menyemburkan tinta saat ada bahaya.','I have eight arms. I squirt ink when I am in danger.'),uburubur:L('Tubuhku lunak seperti agar-agar. Tentakelku bisa menyengat.','My body is soft like jelly. My tentacles can sting.'),
        kepiting:L('Aku berjalan miring dan punya dua capit yang kuat.','I walk sideways and have two strong claws.'),pari:L('Tubuhku pipih. Siripku lebar seperti sayap.','My body is flat. My fins are wide like wings.'),penyu:L('Aku reptil bertempurung. Aku bertelur di pasir pantai.','I am a reptile with a shell. I lay my eggs in the sand.'),lumba:L('Aku mamalia, bukan ikan. Aku suka melompat dari air.','I am a mammal, not a fish. I love to leap out of the water.')};
      const t1=tunjuk(U,G,card,{list:laut.siapa(),model:HL,nama:NH,task:'siapa',color:CO,title:i=>L(`Siapa aku? ${i+1} dari 5`,`Who am I? ${i+1} of 5`),body:q=>para(QS[q.id],'margin:0;font-weight:900'),hint:()=>karang()[0],next:()=>p2()});
      const p2=()=>{card.title(L('Karang yang memutih','Bleached coral'));card.set(para(L('Kalau air laut terlalu hangat, karang menjadi putih. Karang itu sakit.','When the sea gets too warm, coral turns white. It is ill.'))+para(L('Pasang bendera pada 4 karang yang memutih.','Put a flag on the 4 corals that have turned white.'),'margin:0;font-weight:900'));card.fold(false);
        cari(U,G,{ids:laut.karang(),benar:id=>id[0]==='p',model:KR,task:'karang',s:1.05,hint:()=>karang()[1],on:h=>{const f=grp(h,0.35,0,0.4);batang(f,[0,0,0],[0,0.8,0],0.02,m.woodD);box(0.3,0.2,0.02,m.red,f,[0.16,0.7,0]);U.hop(f,0.3);},next:()=>q3.show()});};
      const QT={polip:[L('Siapa yang membangun terumbu karang?','Who builds a coral reef?'),L('Hewan-hewan kecil bernama polip','Tiny animals called polyps'),L('Nelayan yang menumpuk batu','Fishermen who pile up stones'),L('Akar pohon kelapa','The roots of palm trees')],
        badut:[L('Mengapa ikan badut aman tinggal di anemon yang menyengat?','Why is a clownfish safe inside a stinging anemone?'),L('Kulitnya dilapisi lendir pelindung','Its skin has a layer of slime that protects it'),L('Ia memakai baju besi','It wears armour'),L('Anemon takut kepadanya','The anemone is afraid of it')],
        napas:[L('Mengapa lumba-lumba sering naik ke permukaan?','Why does a dolphin often come up to the surface?'),L('Untuk bernapas dengan paru-parunya','To breathe with its lungs'),L('Untuk mengeringkan siripnya','To dry its fins'),L('Untuk mencari pasir','To look for sand')],
        sentuh:[L('Apa yang dilakukan penyelam yang baik di terumbu karang?','What does a good diver do at a coral reef?'),L('Melihat saja, tidak menyentuh atau menginjak','Only look, never touch or step on it'),L('Mengambil karang yang paling indah','Take the most beautiful coral'),L('Berdiri di atas karang untuk istirahat','Stand on the coral to have a rest')],
        rumah:[L('Mengapa terumbu karang harus dijaga?','Why must we protect coral reefs?'),L('Karena menjadi rumah ikan dan menahan ombak','They are home to fish and hold back the waves'),L('Karena bisa diubah menjadi permen','They can be turned into sweets'),L('Karena membuat air laut tawar','They take the salt out of the sea')]};
      const q3=quiz(U,G,card,{list:laut.tahu().map(id=>({id,opsi:QT[id].slice(1)})),task:'tahu',title:i=>L(`Rahasia terumbu ${i+1} dari 4`,`Secrets of the reef ${i+1} of 4`),hint:()=>karang()[2],body:q=>para(QT[q.id][0],'margin:0'),show:q=>ps.tampil(TK[q.id]),pos:()=>V(0,2,0.6),next:()=>wave(U,me)});
      t1.show();
    }
  },
  /* ---- tides and waves ---- */
  {
    id:'lau2',unit:'u32',no:86,says:ombak,
    title:{id:'Ombak dan Pasang Surut',en:'Waves and Tides'},color:CO,shade:SH,icon:'ring',
    blurb:{id:'Di pantai: baca jadwal pasang surut, selamatkan istana pasir, dan cari tahu asal ombak',en:'On the beach: read the tide table, save the sand castle and find out where waves come from'},time:230,max:365,
    goal:{id:'Air laut naik dan turun setiap hari! Baca jadwal pasang surut, hitung kapan air sampai ke istana pasir, lalu jawab pertanyaan tentang laut.',
          en:'The sea rises and falls every day! Read the tide table, work out when the water reaches the sand castle, then answer questions about the sea.'},
    how:{id:'Baca jamnya lalu pilih jawaban · hitung garis di pasir · pilih jawaban yang benar · salah mengurangi 15 poin',en:'Read the time and choose the answer · count the lines in the sand · choose the right answer · a mistake costs 15 points'},
    build(G,R){
      const U=T.pantai(R),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Pak Guru: "Pasang artinya air laut naik. Surut artinya air laut turun."','Teacher: "At high tide the sea comes up. At low tide it goes down."'));
      G.task('pasang',L('Baca 4 jadwal pasang surut','Read 4 tide tables'),4,18);
      G.task('istana',L('Selamatkan 4 istana pasir','Save 4 sand castles'),4,20);
      G.task('ombak',L('Jawab 4 pertanyaan','Answer 4 questions'),4,18);
      const card=U.card(''),{me}=orang(U,'guruL'),ps=pentas(U),J=n=>L(`${laut.jam(n)}.00`,`${laut.jam(n)}:00`);
      const NA=[L('Turun menuju surut','Going down to low tide'),L('Naik menuju pasang','Coming up to high tide'),L('Tidak bergerak sama sekali','Not moving at all')];
      const papanJam=q=>g=>{ // a clock board: the times of high and low water next to each other
        box(2.3,1.25,0.08,m.woodD,g,[0,0.75,0]);box(2.18,1.13,0.02,m.white,g,[0,0.75,0.045],null,false);const l=q.j==='surut'?[[q.h,1]]:q.j==='naiklagi'?[[q.h+6,0]]:q.j==='turun'?[[q.h,1],[q.h+6,0]]:[[q.h+6,0],[q.h+12,1]];
        l.forEach(([h,naik],i)=>{const x=l.length>1?-0.52+i*1.04:0,t=tulis(J(h),0.85,0.34);t.position.set(x,1.08,0.065);g.add(t);box(0.8,0.5,0.02,pasir,g,[x,0.57,0.06],null,false);box(0.8,naik?0.4:0.13,0.03,m.blue,g,[x,0.32+(naik?0.2:0.065),0.065],null,false);const a=part(cone(0.1,0.17,3),naik?m.red:m.teal,g,[x,naik?0.62:0.68,0.09],[0,0,naik?0:PI],false);a.scale.z=0.3;});};
      const QP=q=>q.j==='surut'?L(`Air laut pasang pukul ${J(q.h)}. Enam jam kemudian air surut dan kita bisa mencari kerang.`,`High tide is at ${J(q.h)}. Six hours later it is low tide and we can look for shells.`):q.j==='naiklagi'?L(`Air laut surut pukul ${J(q.h+6)}. Enam jam kemudian air pasang lagi.`,`Low tide is at ${J(q.h+6)}. Six hours later it is high tide again.`):q.j==='turun'?L(`Pasang pukul ${J(q.h)}, surut pukul ${J(q.h+6)}. Sekarang pukul ${J(q.kini)}.`,`High tide at ${J(q.h)}, low tide at ${J(q.h+6)}. Now it is ${J(q.kini)}.`):L(`Surut pukul ${J(q.h+6)}, pasang pukul ${J(q.h+12)}. Sekarang pukul ${J(q.kini)}.`,`Low tide at ${J(q.h+6)}, high tide at ${J(q.h+12)}. Now it is ${J(q.kini)}.`);
      const q1=quiz(U,G,card,{list:laut.pasang().map(q=>({...q,jw:q.opsi[0],opsi:q.opsi.map(x=>q.kini?NA[x]:J(x))})),task:'pasang',basis:100,title:i=>L(`Jadwal laut ${i+1} dari 4`,`Tide table ${i+1} of 4`),hint:()=>ombak()[0],
        body:q=>para(QP(q))+para(q.j==='surut'?L('Pukul berapa kita bisa mencari kerang?','What time can we look for shells?'):q.j==='naiklagi'?L('Pukul berapa air pasang lagi?','What time is the next high tide?'):L('Air laut sedang apa?','What is the sea doing?'),'margin:0;font-weight:900'),
        show:q=>{U.air(q.j==='surut'||q.j==='turun'?-2.3:-4.4);const h=ps.tampil(papanJam(q),{ry:0,r:1.2,s:tl?1.15:1.1});h.rotation.x=tl?-0.6:-0.3;},right:q=>U.air(q.j==='surut'?-4.4:q.j==='naiklagi'?-2.3:-3.3),pos:()=>V(0,2,0.6),gap:2000,next:()=>{ps.hapus();U.air(-2.7);q2.show();}});
      /* part 2: a tray of sand with ten numbered lines; the water comes from the left */
      const LB=tl?4.5:6.2,bak=put(U,new THREE.Group(),0,0,tl?0.5:0.7),px=i=>-LB/2+(i+0.7)*LB/10.2;bak.visible=false;box(LB+0.2,0.22,1.7,m.woodD,bak,[0,0.11,0]);box(LB,0.08,1.5,pasir,bak,[0,0.23,0]);
      for(let i=0;i<10;i++){box(0.035,0.02,1.5,pasirB,bak,[px(i),0.28,0],null,false);const p=tulis(String(i),0.4,0.4,'#fff','#8a4b26');p.position.set(px(i),tl?0.42:0.4,0.98);p.rotation.x=tl?-0.7:-0.45;p.scale.setScalar(tl?0.85:1);bak.add(p);}
      const air=box(1,0.1,1.5,X.water,bak,[0,0.29,0],null,false),buih=box(0.07,0.12,1.5,m.white,bak,[0,0.29,0],null,false),is=grp(bak,0,0.27,-0.1);istana(is,tl?0.8:0.95);let kini=0,tuju=0;
      const basah=i=>{const x=px(i),w=x+LB/2;air.scale.x=w;air.position.x=-LB/2+w/2;buih.position.x=x;};U.tick((dt,t)=>{kini+=(tuju-kini)*Math.min(1,dt*1.8);basah(kini+Math.sin(t*2)*0.05);});
      const q2=quiz(U,G,card,{list:laut.istana().map(q=>({...q,opsi:q.opsi.map(k=>L(`${k} jam`,k===1?'1 hour':`${k} hours`))})),task:'istana',basis:28,title:i=>L(`Istana pasir ${i+1} dari 4`,`Sand castle ${i+1} of 4`),hint:()=>ombak()[1],
        body:q=>para(L(`Air ada di garis ${q.a}. Istana ada di garis ${q.c}. Air naik ${q.n} garis setiap jam.`,`The water is at line ${q.a}. The castle is at line ${q.c}. The water comes up ${q.n===1?'1 line':q.n+' lines'} every hour.`))+para(L('Berapa jam lagi air sampai ke istana?','In how many hours will the water reach the castle?'),'margin:0;font-weight:900'),
        show:q=>{bak.visible=true;kini=tuju=q.a;is.position.x=px(q.c)+0.28;U.hop(is,0.15);},right:q=>{tuju=q.c-0.15;U.after(900,()=>U.hop(is,0.4));},pos:()=>V(0,1.6,0.6),gap:2300,next:()=>{gone(U,bak);q3.show();}});
      const QO={bulan:[L('Apa penyebab utama air laut pasang dan surut?','What is the main cause of the tides?'),L('Gaya tarik bulan','The pull of the moon'),L('Ikan besar yang berenang','Big fish swimming'),L('Hujan di tengah laut','Rain far out at sea')],
        angin:[L('Apa yang biasanya membuat ombak?','What usually makes the waves?'),L('Angin yang bertiup di atas laut','Wind blowing over the sea'),L('Perahu nelayan','Fishing boats'),L('Bintang di malam hari','The stars at night')],
        asin:[L('Mengapa air laut asin?','Why is the sea salty?'),L('Sungai membawa garam dari batuan ke laut','Rivers carry salt from the rocks to the sea'),L('Nelayan menaburkan garam','Fishermen sprinkle salt in it'),L('Ikan berkeringat','The fish sweat')],
        bendera:[L('Ada bendera merah di pantai. Apa artinya?','There is a red flag on the beach. What does it mean?'),L('Bahaya, jangan berenang','Danger, do not swim'),L('Ada lomba lari','There is a race'),L('Airnya hangat, ayo berenang','The water is warm, go for a swim')],
        panas:[L('Siang hari pasir terasa panas, tetapi air laut sejuk. Mengapa?','At noon the sand is hot but the sea is cool. Why?'),L('Pasir lebih cepat panas daripada air','Sand heats up faster than water'),L('Matahari tidak menyinari laut','The sun does not shine on the sea'),L('Ada es di dasar laut','There is ice on the sea floor')]};
      const q3=quiz(U,G,card,{list:laut.ombak().map(id=>({id,opsi:QO[id].slice(1)})),task:'ombak',title:i=>L(`Rahasia laut ${i+1} dari 4`,`Secrets of the sea ${i+1} of 4`),hint:()=>ombak()[2],body:q=>para(QO[q.id][0],'margin:0'),show:q=>ps.tampil(OM[q.id]),pos:()=>V(0,2,0.6),next:()=>wave(U,me)});
      q1.show();
    }
  },
  /* ---- a clean sea ---- */
  {
    id:'lau3',unit:'u32',no:87,says:jaga,
    title:{id:'Penjaga Laut',en:'Guardians of the Sea'},color:CO,shade:SH,icon:'star-badge',
    blurb:{id:'Di pantai: pungut sampah, urutkan lama sampah hancur, dan pilih sikap yang baik untuk laut',en:'On the beach: pick up rubbish, sort it by how long it lasts and choose what is good for the sea'},time:210,max:355,
    goal:{id:'Laut butuh penjaga seperti kamu! Pungut sampahnya, urutkan dari yang paling cepat hancur, lalu pilih sikap yang benar.',
          en:'The sea needs guardians like you! Pick up the rubbish, put it in order from the fastest to fall apart, then choose the right thing to do.'},
    how:{id:'Ketuk sampah, biarkan benda alam · ketuk dari yang paling cepat hancur · pilih sikap yang benar · salah mengurangi 15 poin',en:'Tap the rubbish, leave nature alone · tap from the fastest to fall apart · choose the right thing to do · a mistake costs 15 points'},
    build(G,R){
      const U=T.pantai(R),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Bu Guru: "Satu sampah yang kamu pungut bisa menyelamatkan seekor penyu!"','Teacher: "One piece of rubbish that you pick up can save a turtle!"'));
      G.task('pungut',L('Pungut 5 sampah','Pick up 5 pieces of rubbish'),5,12);
      G.task('urai',L('Urutkan 5 sampah','Put 5 pieces of rubbish in order'),5,14);
      G.task('sikap',L('Pilih 4 sikap yang benar','Choose 4 right actions'),4,22);
      const card=U.card(''),{me}=orang(U),ps=pentas(U);
      const NS={botol:L('Botol plastik','Plastic bottle'),kaleng:L('Kaleng minuman','Drinks can'),kantong:L('Kantong plastik','Plastic bag'),jaring:L('Jaring bekas','Old net'),sedotan:L('Sedotan','Straws'),sandal:L('Sandal jepit','Flip-flop'),kerang:L('Kerang','Shell'),bintanglaut:L('Bintang laut','Starfish'),kepiting:L('Kepiting','Crab'),rumputlaut:L('Rumput laut','Seaweed'),kertas:L('Kertas','Paper'),gelas:L('Gelas busa','Foam cup')};
      const p1=()=>{card.title(L('Bersihkan pantai','Clean up the beach'));card.set(para(L('Ketuk 5 sampah yang harus dipungut. Benda dari alam biarkan di tempatnya.','Tap the 5 pieces of rubbish to pick up. Leave the things from nature where they are.'),'margin:0'));card.fold(false);
        cari(U,G,{ids:laut.pantai(),benar:id=>laut.SAMPAH.includes(id),nama:NS,model:SP,task:'pungut',color:CO,hint:()=>jaga()[0],on:h=>{K.tween(700,k=>{h.position.y=0.08+k*1.1;h.scale.setScalar(0.9*(1-k*0.95));}).then(()=>{h.visible=false;});},next:p2});};
      const lama=id=>{const [n,u]=laut.URAI[id];return u?L(`${n} tahun`,`${n} years`):L(`${n} minggu`,`${n} weeks`);};
      const p2=()=>{card.title(L('Berapa lama sampah hancur?','How long until it is gone?'));card.set(para(L('Ketuk dari yang paling cepat hancur.','Tap from the fastest to fall apart.'),'margin:0 0 6px;font-weight:900')+K.tempat.alat.shuffle(laut.urai()).map(id=>para(`${NS[id]}: ${lama(id)}`,'margin:0 0 2px')).join(''));card.fold(false);
        urut(U,G,{ids:laut.urai(),nama:NS,model:SP,task:'urai',hint:()=>jaga()[1],color:CO,next:()=>q3.show()});};
      const QK={mirip:[L('Penyu sering memakan kantong plastik. Mengapa?','Turtles often eat plastic bags. Why?'),L('Karena mirip ubur-ubur, makanannya','Because they look like jellyfish, its food'),L('Karena rasanya manis','Because they taste sweet'),L('Karena penyu suka warna putih','Because turtles like white things')],
        terjerat:[L('Ada penyu yang terjerat jaring di pantai. Apa yang kamu lakukan?','A turtle is caught in a net on the beach. What do you do?'),L('Memanggil orang dewasa dan petugas','Call a grown-up and a ranger'),L('Menarik jaringnya kuat-kuat','Pull hard at the net'),L('Pura-pura tidak melihat','Pretend not to see it')],
        kecil:[L('Ayah memancing dan mendapat ikan yang masih sangat kecil. Sebaiknya bagaimana?','Dad catches a fish that is still very small. What is best?'),L('Dilepas agar bisa tumbuh besar','Let it go so that it can grow'),L('Ditinggalkan di pasir','Leave it on the sand'),L('Dimasukkan ke saku','Put it in a pocket')],
        oleholeh:[L('Penjual menawarkan karang asli untuk oleh-oleh. Apa jawabanmu?','A seller offers you real coral as a souvenir. What do you say?'),L('Tidak, terima kasih. Karang itu rumah ikan','No, thank you. Coral is a home for fish'),L('Aku mau yang paling besar','I want the biggest one'),L('Aku beli semuanya','I will buy them all')],
        bekal:[L('Piknik selesai, tetapi tempat sampah sudah penuh. Kamu bagaimana?','The picnic is over, but the bin is full. What do you do?'),L('Membawa sampahnya pulang','Take the rubbish home'),L('Mengubur sampahnya di pasir','Bury the rubbish in the sand'),L('Meletakkannya di samping tempat sampah','Leave it next to the bin')]};
      const q3=quiz(U,G,card,{list:laut.sikap().map(id=>({id,opsi:QK[id].slice(1)})),task:'sikap',title:i=>L(`Sahabat laut ${i+1} dari 4`,`Friend of the sea ${i+1} of 4`),hint:()=>jaga()[2],body:q=>para(QK[q.id][0],'margin:0'),show:q=>ps.tampil(SK[q.id]),pos:()=>V(0,2,0.6),next:()=>wave(U,me)});
      p1();
    }
  }]
});
})();
