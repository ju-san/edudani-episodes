/* Episode pack: Unit "Laboratorium Sains" (sai1-sai3): lab tools and what dissolves; taking mixtures apart; thermometers and reading results.
   Needs tempat.js to tempat4.js (the laboratory) before it in index.json. Only safe things: no fire that a child has to light, no poison.
   Everything is picked at random by K.sains, plain data without 3D, checked by test/sains.mjs. */
(function(){
const rnd=n=>Math.floor(Math.random()*n);
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};

const sains={
  // --- the tool for the job ---
  ALAT:['kacamata','gelasukur','termometer','corong','pipet','mikroskop'],
  alat:()=>shuffle(sains.ALAT).slice(0,4).map(id=>({id,ids:[id,...shuffle(sains.ALAT.filter(x=>x!==id)).slice(0,2)]})),
  // --- what dissolves in water? ---
  LARUT:['gula','garam','madu','sirup'],TIDAK:['pasir','minyak','kerikil','serbukkayu','kelereng'],
  larut:()=>shuffle([...shuffle(sains.LARUT).slice(0,3),...shuffle(sains.TIDAK).slice(0,3)]),
  // --- how to make sugar dissolve faster; the first answer is right ---
  CEPAT:['panas','aduk','halus','jenuh','rasa'],
  cepat:()=>shuffle(sains.CEPAT).slice(0,4),
  // --- mixtures and the way to take them apart ---
  PISAH:{pasirair:'saring',pakupasir:'magnet',garamair:'uap',kerikilpasir:'ayak',minyakair:'pipet'},
  // ways that could work too (they are never offered as a wrong answer)
  BISA:{pasirair:['uap'],pakupasir:['ayak'],garamair:[],kerikilpasir:[],minyakair:[]},
  pisah:()=>shuffle(Object.keys(sains.PISAH)).map(j=>{const id=sains.PISAH[j];return {j,ids:[id,...shuffle(Object.values(sains.PISAH).filter(x=>x!==id&&!sains.BISA[j].includes(x))).slice(0,2)]};}),
  LANGKAH:['tuang','aduk','saring','panas','kristal'], // salt mixed with sand: how do we get the salt back?
  // --- liquids on top of each other: grams for 100 ml, the heaviest goes to the bottom ---
  CAIRAN:['merah','biru','kuning'],
  lapis(){return shuffle(['bawah','atas','tengah','bawah']).map(t=>{const g=[];while(g.length<3){const x=80+rnd(31)*2;if(g.every(y=>Math.abs(x-y)>=6))g.push(x);}
      const isi=sains.CAIRAN.map((id,i)=>({id,g:g[i]})),urut=isi.slice().sort((a,b)=>b.g-a.g),b=urut[{bawah:0,tengah:1,atas:2}[t]].id;return {t,isi,urut:urut.map(x=>x.id),opsi:[b,...sains.CAIRAN.filter(x=>x!==b)]};});},
  // --- read a thermometer: ten degrees between the numbers, lines for every 1, 2 or 5 degrees ---
  baca(){return [5,2,1,2].map((s,i)=>{const k=1+rnd(8),j=1+rnd(10/s-1),t=k*10+j*s,w=[...new Set([k*10+j,t+10,t-10,t+s,t-s])].filter(x=>x!==t&&x>0&&x<100);return {s,t,bawah:k*10-10,opsi:[t,...(i%2?[t+s<100?t+s:t-s,...w.filter(x=>x!==t+s&&x!==t-s)]:w).slice(0,2)]};});},
  // --- warmer and colder: start a, d degrees every step of k minutes, after w minutes ---
  suhu(){return shuffle(['naik','turun','naik','capai']).map(j=>{for(;;){const k=[1,2,5][rnd(3)],n=2+rnd(5),d=2+rnd(4),a=j==='turun'?50+rnd(40):18+rnd(15),z=j==='turun'?a-d*n:a+d*n,w=k*n;if(z<12||z>95)continue;
      const b=j==='capai'?w:z,s=j==='capai'?[n,w+k,w-k,d*n]:[j==='turun'?a+d*n:a-d*n,j==='turun'?a-d*w:a+d*w,z+d,z-d,d*n],o=shuffle([...new Set(s)].filter(x=>x!==b&&x>0&&x<110)).slice(0,2);if(o.length<2)continue;return {j,a,d,k,w,z,opsi:[b,...o]};}});},
  // --- which cup keeps ice longest? minutes until the ice was gone ---
  WADAH:['wol','kertas','logam'],
  hasil(){let v;do v=[70+rnd(10)*5,40+rnd(6)*5,15+rnd(5)*5];while(new Set([v[0]-v[2],v[0]+v[2],v[0]-v[1],v[1]-v[2],v[0]]).size<5||v[0]-v[2]===v[1]);
    return {v,list:shuffle(['lama','selisih','antara','simpul']).map(j=>({j,opsi:j==='selisih'?[v[0]-v[2],v[0]+v[2],v[0]-v[1]]:[0,1,2]}))};}
};
K.sains=sains;
if(!K.kit||!K.tempat||!K.tempat.labSains)return; // plain data only (tests)

const {m,PI,V}=K.kit,L=K.kit.L||((id)=>id),T=K.tempat,{box,part,ell,lathe,M}=K,X=T.mat;
const {put,grp,wave,para,cyl,ball,cone,quiz,urut,tunjuk,cari}=T.alat,{tall,glow,ring,keliling,batang,tabung,tulis,orang,pentas}=T.alat2;
const CO='#14786f',SH='#0d544e',dua=THREE.DoubleSide;
const steelD=M(0x8f9aa4,{rough:0.45}),kacaM=M(0xd6eef8,{opacity:0.38}),airM=M(0x7cc9ea,{opacity:0.75}),pasirM=M(0xd9b476),garamM=M(0xf8f9fa),maduM=M(0xe39a1c),sirupM=M(0xc8283f),minyakM=M(0xf0cf3a,{opacity:0.9}),kayuS=M(0xc89a63),api=glow(0xff8a2b),merahC=M(0xd8434a),biruC=M(0x3b82d6),kuningC=M(0xf3c33c),kapas=M(0xe9dcc6);
const kiri=t=>'\u2066'+t+'\u2069';
const teks=(g,t,w,h,p,rot,c='#17202b')=>{const o=tulis(t,w,h,c);o.position.set(...p);if(rot)o.rotation.set(...rot);g.add(o);return o;};
// a glass beaker of radius r and height h, filled up to f with mt
const gelas=(g,r,h,f,mt,p=[0,0,0])=>{const o=grp(g,...p);if(f)part(cyl(r*0.93,f),mt,o,[0,0.02+f/2,0],null,false);const k=part(new THREE.CylinderGeometry(r,r,h,30,1,true),kacaM,o,[0,h/2,0],null,false);k.renderOrder=2;ring(o,r,0.018,X.steel,[0,h,0],[PI/2,0,0]);part(cyl(r,0.03),X.steel,o,[0,0.015,0],null,false);return o;};
const butir=(g,n,mt,r,h,s=0.03,y0=0.03)=>{for(let i=0;i<n;i++){const a=i*2.4,q=Math.sqrt((i+0.5)/n)*r;part(ball(s,8,6),mt,g,[Math.sin(a)*q,y0+h*(1-q/r),Math.cos(a)*q],null,false);}};
const tumpuk=(g,mt,r=0.48,h=0.34)=>part(cone(r,h,28),mt,g,[0,h/2+0.02,0]);
const cawan=(g,r=0.6)=>part(lathe([[0,0],[r*0.85,0],[r,0.12],[r*0.96,0.13],[r*0.82,0.03],[0,0.03]],38),m.white,g).material.side=dua;
const botol=(g,mt,s=1)=>{const o=grp(g);o.scale.setScalar(s);part(lathe([[0,0],[0.28,0],[0.3,0.05],[0.3,0.5],[0.12,0.72],[0.12,0.86],[0,0.86]],30),mt,o);part(cyl(0.14,0.13),m.dark,o,[0,0.92,0]);box(0.34,0.26,0.02,m.white,o,[0,0.32,0.295],null,false);return o;};
const magnetU=(g,p,s=1,rz=0)=>{const o=grp(g,...p);o.scale.setScalar(s);o.rotation.z=rz;part(new THREE.TorusGeometry(0.26,0.09,14,30,PI),m.red,o);for(const x of [-0.26,0.26]){part(cyl(0.09,0.26),m.red,o,[x,-0.13,0]);part(cyl(0.092,0.13),X.steel,o,[x,-0.31,0]);}return o;};
const paku=(g,p,r)=>{const o=grp(g,...p);o.rotation.set(...r);part(cyl(0.022,0.32,0.022,10),steelD,o);part(cyl(0.055,0.025,0.055,12),steelD,o,[0,0.17,0]);part(cone(0.022,0.06,10),steelD,o,[0,-0.19,0],[PI,0,0]);return o;};

/* ---------- things ---------- */
const AL={
  kacamata(g){const o=grp(g,0,0.55,0.05);o.rotation.x=-0.25;for(const s of [-1,1]){const r=ring(o,0.25,0.055,m.teal,[s*0.31,0,0]);r.scale.y=0.82;part(cyl(0.24,0.03).scale(1,1,0.82),kacaM,o,[s*0.31,0,0],[PI/2,0,0],false);tabung(o,[[s*0.55,0.02,0],[s*0.62,0.02,-0.3],[s*0.58,-0.05,-0.6]],0.035,m.teal,false,14);}box(0.14,0.07,0.07,m.teal,o,[0,0.05,0]);box(0.9,0.4,0.5,m.white,g,[0,0.2,-0.2]);},
  gelasukur(g){part(cyl(0.34,0.06,0.34,6),m.teal,g,[0,0.03,0]);const o=grp(g,0,0.06,0);part(cyl(0.155,0.55),biruC,o,[0,0.28,0],null,false);const k=part(new THREE.CylinderGeometry(0.18,0.18,1.1,26,1,true),kacaM,o,[0,0.55,0],null,false);k.renderOrder=2;ring(o,0.18,0.02,X.steel,[0,1.1,0],[PI/2,0,0]);for(let i=1;i<10;i++)box(i%5?0.09:0.16,0.014,0.01,m.dark,o,[0.02,i*0.105,0.182],null,false);},
  termometer(g){const o=grp(g,0,0.72,0);o.rotation.z=0.35;part(cyl(0.085,1.05),m.white,o,[0,0.1,0]);part(ball(0.085),m.white,o,[0,0.62,0]);part(ball(0.14),m.red,o,[0,-0.48,0]);box(0.035,0.72,0.02,m.red,o,[0,-0.1,0.08],null,false);for(let i=0;i<8;i++)box(0.07,0.012,0.01,m.dark,o,[0.05,-0.28+i*0.12,0.085],null,false);},
  corong(g){gelas(g,0.3,0.55,0.18,airM);const o=part(lathe([[0.05,0],[0.05,0.32],[0.42,0.66],[0.44,0.66],[0.075,0.3],[0.075,0]],34),m.orange,g,[0,0.4,0]);o.material.side=dua;},
  pipet(g){const o=grp(g,0.02,0.72,0);o.rotation.z=-0.45;part(ell(0.13,0.2,0.13),m.red,o,[0,0.48,0]);part(cyl(0.06,0.5),kacaM,o,[0,0.08,0],null,false);part(cyl(0.045,0.3),biruC,o,[0,-0.02,0],null,false);part(cyl(0.06,0.24,0.02,18),kacaM,o,[0,-0.29,0],null,false);part(ell(0.05,0.07,0.05),biruC,g,[-0.24,0.16,0],null,false);part(cyl(0.22,0.02),biruC,g,[-0.24,0.02,0],null,false);},
  mikroskop(g){const o=grp(g,0,0,0,-0.5);box(0.62,0.09,0.7,m.dark,o,[0,0.05,0]);tabung(o,[[0,0.08,-0.24],[0,0.55,-0.34],[0,0.85,-0.14]],0.075,m.white,false,18);part(cyl(0.1,0.56),m.white,o,[0,0.82,0.08],[0.42,0,0]);part(cyl(0.125,0.1),m.dark,o,[0,1.09,-0.04],[0.42,0,0]);part(cyl(0.05,0.14),X.steel,o,[0,0.53,0.21],[0.42,0,0]);box(0.46,0.05,0.4,m.dark,o,[0,0.36,0.14]);box(0.22,0.015,0.1,kacaM,o,[0,0.395,0.2],null,false);part(cyl(0.09,0.08),m.gold,o,[0.12,0.45,-0.28],[0,0,PI/2]);}
};
const BD={
  gula(g){cawan(g);for(const [x,y,z,r] of [[-0.2,0.12,0.08,0.2],[0.12,0.12,0.16,-0.3],[0.02,0.12,-0.16,0.5],[-0.05,0.31,0.02,0.1],[0.28,0.12,-0.1,0.1]])box(0.2,0.18,0.2,m.white,g,[x,y,z],[0,r,0]);},
  garam(g){part(cyl(0.27,0.62,0.3,26),kacaM,g,[0,0.35,0],null,false);part(cyl(0.25,0.42,0.28,26),garamM,g,[0,0.25,0],null,false);part(new THREE.SphereGeometry(0.28,24,12,0,PI*2,0,PI/2).scale(1,0.75,1),X.steel,g,[0,0.65,0]);keliling(6,a=>part(cyl(0.022,0.01),m.dark,g,[Math.sin(a)*0.1,0.845,Math.cos(a)*0.1],null,false));},
  madu(g){part(lathe([[0,0],[0.32,0],[0.42,0.14],[0.42,0.45],[0.3,0.6],[0,0.6]],32),maduM,g);part(cyl(0.32,0.1),m.woodD,g,[0,0.65,0]);const o=grp(g,0.2,0.9,0);o.rotation.z=-0.5;part(cyl(0.03,0.5),m.wood,o,[0,0.16,0]);for(let i=0;i<4;i++)part(cyl(0.1-Math.abs(i-1.5)*0.02,0.035),m.wood,o,[0,-0.14+i*0.055,0]);},
  sirup(g){botol(g,sirupM,1.05);},
  pasir(g){cawan(g);tumpuk(g,pasirM);butir(g,24,M(0xc79f5f),0.45,0.3,0.018);},
  minyak(g){botol(g,minyakM,1.05);part(ell(0.07,0.1,0.02),m.yellow,g,[0,0.33,0.325],null,false);},
  kerikil(g){cawan(g);for(const [x,y,z,r,c] of [[-0.2,0.14,0.1,0.15,m.grey],[0.15,0.13,0.18,0.13,steelD],[0.06,0.14,-0.15,0.16,m.grey],[-0.03,0.32,0.03,0.13,steelD],[0.33,0.11,-0.04,0.11,m.grey]])part(new THREE.DodecahedronGeometry(r,1).scale(1.15,0.8,1),c,g,[x,y,z],[x*5,z*7,0]);},
  serbukkayu(g){cawan(g);tumpuk(g,kayuS,0.46,0.3);for(let i=0;i<12;i++){const a=i*2.4;const o=part(new THREE.TorusGeometry(0.07,0.018,6,14,4),m.wood,g,[Math.sin(a)*0.3*((i%4+1)/4),0.12+0.2*(1-(i%4+1)/4),Math.cos(a)*0.3*((i%4+1)/4)],[a,a*2,0],false);o.scale.z=1.6;}},
  kelereng(g){cawan(g);[[-0.2,0.15,0.1,m.blue],[0.14,0.15,0.18,m.green],[0.04,0.15,-0.17,m.purple],[0.31,0.15,-0.07,m.red],[-0.02,0.36,0.03,m.yellow]].forEach(([x,y,z,c])=>{part(ball(0.14),c,g,[x,y,z]);part(ell(0.035,0.02,0.02,8,6),m.white,g,[x-0.04,y+0.105,z+0.07],null,false);});}
};
const pasang=(g,a,b)=>{for(const [s,f] of [[-1,a],[1,b]]){const o=grp(g,s*0.52,0,0);f(o);}};
const CP={
  panas(g){pasang(g,o=>{gelas(o,0.32,0.72,0.5,airM);for(let i=0;i<3;i++)tabung(o,[[-0.14+i*0.14,0.78,0],[-0.08+i*0.14,0.92,0],[-0.17+i*0.14,1.05,0],[-0.1+i*0.14,1.2,0]],0.022,m.white,false,14);},o=>{gelas(o,0.32,0.72,0.5,airM);for(const [x,z] of [[-0.1,0.05],[0.12,-0.06]])box(0.17,0.15,0.17,M(0xeaf7fd),o,[x,0.52,z],[0.2,0.4,0.1],false);});},
  aduk(g){pasang(g,o=>{gelas(o,0.32,0.72,0.5,airM);const s=grp(o,0.06,0.62,0.05);s.rotation.z=-0.35;part(cyl(0.025,0.95),X.steel,s,[0,0.15,0]);part(ell(0.09,0.13,0.035),X.steel,s,[0,-0.36,0]);ring(o,0.18,0.016,m.white,[0,0.54,0],[PI/2,0,0],4.6);},o=>{gelas(o,0.32,0.72,0.5,airM);for(const [x,z] of [[-0.08,0.05],[0.1,-0.04]])box(0.14,0.13,0.14,m.white,o,[x,0.1,z],null,false);});},
  halus(g){pasang(g,o=>{cawan(o,0.42);tumpuk(o,garamM,0.33,0.24);butir(o,16,m.white,0.33,0.2,0.016);},o=>{cawan(o,0.42);box(0.34,0.3,0.34,m.white,o,[0,0.2,0],[0,0.4,0]);});},
  jenuh(g){gelas(g,0.5,1.0,0.75,airM);const o=grp(g,0,0.03,0);tumpuk(o,garamM,0.4,0.22);const s=grp(g,0.35,1.15,0.1);s.rotation.z=0.9;part(cyl(0.025,0.6),X.steel,s,[0,-0.25,0]);part(ell(0.12,0.16,0.05),X.steel,s,[0,0.08,0]);part(ell(0.09,0.12,0.06),garamM,s,[-0.02,0.08,0.03],null,false);},
  rasa(g){box(1.0,0.06,0.6,m.wood,g,[0,0.03,0]);[[-0.3,m.red],[0,m.green],[0.3,m.blue]].forEach(([x,c])=>{gelas(g,0.12,0.4,0.24,c,[x,0.06,0]);});const o=grp(g,0,0.86,0.05);ring(o,0.24,0.055,m.red);box(0.42,0.06,0.05,m.red,o,null,[0,0,PI/4]);}
};
// the ways to take a mixture apart
const PS={
  saring(g){const o=part(lathe([[0.04,0],[0.04,0.26],[0.44,0.62],[0.46,0.62],[0.065,0.25],[0.065,0]],32),X.steel,g,[0,0.5,0]);o.material.side=dua;const k=part(cone(0.38,0.38,26),m.white,g,[0,0.93,0],[PI,0,0]);k.material.side=dua;gelas(g,0.3,0.46,0.16,airM);batang(g,[0.5,0,-0.1],[0.5,1.15,-0.1],0.03,m.dark);batang(g,[0.5,0.9,-0.1],[0.3,0.9,-0.05],0.025,m.dark);},
  magnet(g){magnetU(g,[0,0.82,0],1.35);for(let i=0;i<5;i++)paku(g,[-0.36+(i%2)*0.72+((i*3)%4-1.5)*0.05,0.26,(i-2)*0.06],[0.2*(i-2),0,0.12*(i%3-1)]);},
  uap(g){for(const x of [-0.42,0.42])for(const z of [-0.2,0.2])batang(g,[x,0,z],[x*0.85,0.42,z*0.85],0.025,m.dark);box(0.86,0.04,0.5,steelD,g,[0,0.43,0]);const p=part(cyl(0.11,0.13),m.red,g,[0,0.07,0]);p.castShadow=true;part(cone(0.08,0.22,14),api,g,[0,0.25,0],null,false);part(lathe([[0,0],[0.26,0.02],[0.42,0.2],[0.4,0.21],[0.24,0.05],[0,0.03]],32),m.white,g,[0,0.45,0]).material.side=dua;part(cyl(0.36,0.03),airM,g,[0,0.6,0],null,false);for(let i=0;i<3;i++)tabung(g,[[-0.2+i*0.2,0.7,0],[-0.13+i*0.2,0.84,0],[-0.24+i*0.2,0.98,0],[-0.16+i*0.2,1.14,0]],0.026,m.white,false,14);},
  ayak(g){const o=grp(g,0,0.72,0);o.rotation.z=0.12;const r=part(new THREE.CylinderGeometry(0.52,0.52,0.24,36,1,true),m.wood,o);r.material.side=dua;for(let i=-3;i<4;i++){const w=Math.sqrt(0.27-i*i*0.0225)*2*0.98;box(w,0.014,0.014,steelD,o,[0,-0.1,i*0.15],null,false);box(0.014,0.014,w,steelD,o,[i*0.15,-0.1,0],null,false);}for(const [x,z] of [[-0.2,0.1],[0.12,-0.14],[0.2,0.18]])part(new THREE.DodecahedronGeometry(0.11,1),m.grey,o,[x,0.0,z]);tumpuk(g,pasirM,0.36,0.24);for(let i=0;i<8;i++)part(ball(0.018,8,6),pasirM,g,[-0.16+(i*0.13)%0.36,0.34+(i%4)*0.07,((i*5)%7-3)*0.04],null,false);},
  pipet(g){const o=grp(g);o.position.set(0.08,0.02,0);AL.pipet(o);}
};
// the mixtures, shown in a glass at the back
const CM={
  pasirair(o){gelas(o,0.5,1.0,0.72,airM);const s=grp(o,0,0.02,0);part(cyl(0.45,0.2),pasirM,s,[0,0.1,0],null,false);},
  pakupasir(o){cawan(o,0.78);tumpuk(o,pasirM,0.6,0.32);paku(o,[-0.2,0.32,0.18],[0.4,0,1.1]);paku(o,[0.2,0.3,0.22],[0.5,0,-1.0]);paku(o,[0.05,0.42,-0.02],[0.2,0,0.5]);paku(o,[0.35,0.18,0.25],[1.2,0,0.4]);},
  garamair(o){gelas(o,0.5,1.0,0.75,airM);for(let i=0;i<14;i++)part(ball(0.022,8,6),m.white,o,[Math.sin(i*2.4)*0.36,0.12+(i*0.047),Math.cos(i*2.4)*0.36],null,false);},
  kerikilpasir(o){cawan(o,0.78);tumpuk(o,pasirM,0.6,0.32);for(const [x,y,z,r] of [[-0.25,0.27,0.16,0.13],[0.16,0.3,0.16,0.12],[0.02,0.38,-0.05,0.13],[0.36,0.17,0.14,0.11],[-0.4,0.15,0.0,0.11]])part(new THREE.DodecahedronGeometry(r,1),m.grey,o,[x,y,z]);},
  minyakair(o){gelas(o,0.5,1.0,0.48,airM);part(cyl(0.465,0.2),minyakM,o,[0,0.6,0],null,false);}
};
const LK={
  tuang(g){gelas(g,0.34,0.66,0.4,airM,[0.14,0,0]);const o=grp(g,-0.28,0.92,0);o.rotation.z=-0.9;part(lathe([[0,0],[0.2,0],[0.27,0.2],[0.25,0.2],[0.18,0.03],[0,0.03]],26),m.red,o).material.side=dua;for(let i=0;i<9;i++)part(ball(0.026,8,6),i%2?pasirM:garamM,g,[0.02+(i%3)*0.05,0.5+i*0.05,((i*3)%5-2)*0.03],null,false);},
  aduk(g){gelas(g,0.38,0.7,0.45,M(0xb9c4a8,{opacity:0.8}));const s=grp(g,0.08,0.66,0.05);s.rotation.z=-0.38;part(cyl(0.028,1.05),X.steel,s,[0,0.16,0]);part(ell(0.1,0.14,0.04),X.steel,s,[0,-0.38,0]);ring(g,0.24,0.02,m.white,[0,0.49,0],[PI/2,0,0],4.8);},
  saring(g){PS.saring(g);tumpuk(grp(g,0,0.92,0),pasirM,0.27,0.14);},
  panas(g){PS.uap(g);},
  kristal(g){cawan(g,0.66);for(let i=0;i<15;i++){const a=i*2.4,r=Math.sqrt(i/15)*0.42,s=0.1+((i*7)%5)*0.018;box(s,s,s,m.white,g,[Math.sin(a)*r,0.08+s/2+(i<5?0.1:0),Math.cos(a)*r],[0.2*(i%3),a,0]);}for(const [x,y] of [[-0.35,0.5],[0.3,0.62],[0.02,0.78]])part(new THREE.OctahedronGeometry(0.06).scale(0.6,1.4,0.6),glow(0xfff0a8),g,[x,y,0],null,false);}
};

const zat=()=>[L('Belum tepat. Apa tugas alat itu di laboratorium?','Not quite. What is that tool for in the lab?'),L('Benda itu tetap terlihat di dalam air. Cari yang seolah menghilang di dalam air.','You can still see that in the water. Look for something that seems to vanish in water.'),L('Belum tepat. Bayangkan kamu mengaduk teh manis.','Not quite. Think of stirring sugar into a cup of tea.')];
const pilah=()=>[L('Cara itu tidak bisa memisahkannya. Apa bedanya kedua zat itu?','That will not take them apart. How are the two things different?'),L('Belum waktunya. Pasir tidak larut, garam larut. Apa langkah sebelumnya?','Not yet. Sand does not dissolve and salt does. What comes before that?'),L('Belum tepat. Untuk volume yang sama, cairan yang lebih berat turun ke bawah.','Not quite. For the same amount, the heavier liquid sinks to the bottom.')];
const data=()=>[L('Belum tepat. Hitung dulu nilai satu garis kecil di antara dua angka.','Not quite. First work out what one small line between two numbers is worth.'),L('Belum tepat. Hitung berapa kali suhunya berubah.','Not quite. Count how many times the temperature changes.'),L('Belum tepat. Bandingkan tinggi batangnya dan baca angkanya.','Not quite. Compare the height of the bars and read the numbers.')];

K.addPack({
  units:[{id:'u38',premium:true,title:{id:'Laboratorium Sains',en:'Science Laboratory'},color:CO,shade:SH}],
  episodes:[
  /* ---- tools and dissolving ---- */
  {
    id:'sai1',unit:'u38',no:103,says:zat,
    title:{id:'Larut atau Tidak?',en:'Will It Dissolve?'},color:CO,shade:SH,icon:'tetes',
    blurb:{id:'Di laboratorium: kenali alatnya, cari zat yang larut dalam air, dan buat gula cepat larut',en:'In the laboratory: get to know the tools, find what dissolves in water and make sugar dissolve faster'},time:240,max:365,
    goal:{id:'Selamat datang di laboratorium, Ilmuwan! Pilih alat yang tepat, cari zat yang larut dalam air, lalu temukan cara membuatnya cepat larut.',
          en:'Welcome to the laboratory, Scientist! Choose the right tools, find what dissolves in water, then discover how to make it dissolve faster.'},
    how:{id:'Ketuk alat yang tepat · ketuk semua zat yang larut · pilih jawaban yang benar · salah mengurangi 15 poin',en:'Tap the right tool · tap everything that dissolves · choose the right answer · a mistake costs 15 points'},
    build(G,R){
      const U=T.labSains(R),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Bu Guru: "Di laboratorium kita bekerja dengan tenang dan hati-hati."','Teacher: "In the laboratory we work calmly and carefully."'));
      G.task('alat',L('Pilih 4 alat lab','Choose 4 lab tools'),4,18);
      G.task('larut',L('Cari 3 zat yang larut','Find 3 things that dissolve'),3,24);
      G.task('cepat',L('Jawab 4 rahasia larutan','Solve 4 dissolving secrets'),4,20);
      const card=U.card(''),{me}=orang(U),ps=pentas(U);
      const NA={kacamata:L('Kacamata lab','Safety glasses'),gelasukur:L('Gelas ukur','Measuring cylinder'),termometer:L('Termometer','Thermometer'),corong:L('Corong','Funnel'),pipet:L('Pipet','Dropper'),mikroskop:L('Mikroskop','Microscope')};
      const QA={kacamata:L('Kita akan mencampur cairan. Alat apa yang melindungi mata?','We are going to mix liquids. What protects your eyes?'),gelasukur:L('Kita butuh tepat 50 mililiter air. Alat apa yang kamu pakai?','We need exactly 50 millilitres of water. Which tool do you use?'),termometer:L('Seberapa hangat air ini? Alat apa yang bisa menjawabnya?','How warm is this water? Which tool can tell you?'),corong:L('Air harus masuk ke botol berleher sempit tanpa tumpah. Alat apa yang kamu pakai?','The water has to go into a bottle with a narrow neck without spilling. Which tool do you use?'),pipet:L('Kita hanya butuh tiga tetes cairan. Alat apa yang kamu pakai?','We only need three drops of the liquid. Which tool do you use?'),mikroskop:L('Kita ingin melihat benda yang sangat kecil di kulit bawang. Alat apa yang kamu pakai?','We want to see the very tiny parts of an onion skin. Which tool do you use?')};
      const t1=tunjuk(U,G,card,{list:sains.alat(),model:AL,nama:NA,task:'alat',color:CO,title:i=>L(`Alat lab ${i+1} dari 4`,`Lab tools ${i+1} of 4`),body:q=>para(QA[q.id],'margin:0;font-weight:900'),hint:()=>zat()[0],next:()=>p2()});
      const NB={gula:L('Gula','Sugar'),garam:L('Garam','Salt'),madu:L('Madu','Honey'),sirup:L('Sirup','Syrup'),pasir:L('Pasir','Sand'),minyak:L('Minyak','Cooking oil'),kerikil:L('Kerikil','Pebbles'),serbukkayu:L('Serbuk kayu','Sawdust'),kelereng:L('Kelereng','Marbles')};
      const p2=()=>{card.title(L('Mana yang larut dalam air?','What dissolves in water?'));card.set(para(L('Zat yang larut menyebar rata di air sampai tidak terlihat lagi butirannya.','Something that dissolves spreads evenly through the water until you can no longer see the grains.'))+para(L('Ketuk 3 zat yang larut.','Tap the 3 things that dissolve.'),'margin:0;font-weight:900'));card.fold(false);cari(U,G,{ids:sains.larut(),benar:id=>sains.LARUT.includes(id),nama:NB,model:BD,task:'larut',color:CO,s:0.85,hint:()=>zat()[1],next:()=>q3.show()});};
      const QC={panas:[L('Di gelas mana gula lebih cepat larut?','In which glass does sugar dissolve faster?'),L('Di air hangat','In warm water'),L('Di air dingin','In cold water'),L('Sama saja','It makes no difference')],
        aduk:[L('Gulanya masih ada di dasar gelas. Apa yang membuatnya cepat larut?','The sugar is still at the bottom of the glass. What makes it dissolve faster?'),L('Mengaduknya','Stirring it'),L('Menutup gelasnya','Covering the glass'),L('Memindahkan gelasnya','Moving the glass')],
        halus:[L('Mana yang lebih cepat larut: gula halus atau gula batu?','Which dissolves faster: fine sugar or a big lump of sugar?'),L('Gula halus','Fine sugar'),L('Gula batu','A lump of sugar'),L('Keduanya tidak larut','Neither of them dissolves')],
        jenuh:[L('Garam terus ditambahkan sampai ada yang mengendap di dasar. Apa artinya?','We keep adding salt until some stays at the bottom. What does this mean?'),L('Airnya tidak bisa melarutkan lebih banyak lagi','The water cannot dissolve any more'),L('Garamnya berubah menjadi pasir','The salt has turned into sand'),L('Airnya sudah habis','The water is used up')],
        rasa:[L('Ada cairan di lab yang tidak kamu kenal. Bolehkah dicicipi?','There is a liquid in the lab that you do not know. May you taste it?'),L('Tidak boleh, tanya guru dulu','No, ask the teacher first'),L('Boleh sedikit saja','Yes, just a little'),L('Boleh kalau warnanya bagus','Yes, if it has a nice colour')]};
      const q3=quiz(U,G,card,{list:sains.cepat().map(id=>({id,opsi:QC[id].slice(1)})),task:'cepat',title:i=>L(`Rahasia larutan ${i+1} dari 4`,`Dissolving secrets ${i+1} of 4`),hint:()=>zat()[2],body:q=>para(QC[q.id][0],'margin:0'),show:q=>ps.tampil(CP[q.id]),pos:()=>V(0,2,0.6),next:()=>wave(U,me)});
      t1.show();
    }
  },
  /* ---- taking mixtures apart ---- */
  {
    id:'sai2',unit:'u38',no:104,says:pilah,
    title:{id:'Memisahkan Campuran',en:'Taking Mixtures Apart'},color:CO,shade:SH,icon:'search',
    blurb:{id:'Di laboratorium: pisahkan campuran, ambil kembali garam dari pasir, dan tebak lapisan cairan',en:'In the laboratory: take mixtures apart, get salt back out of sand and guess the layers of liquid'},time:240,max:372,
    goal:{id:'Wah, semuanya tercampur! Pilih cara memisahkannya, ambil kembali garam yang bercampur pasir, lalu tebak urutan lapisan cairan.',
          en:'Oh dear, everything is mixed up! Choose how to take it apart, get the salt back out of the sand, then guess the order of the layers of liquid.'},
    how:{id:'Ketuk cara yang tepat · ketuk langkahnya secara berurutan · bandingkan beratnya · salah mengurangi 15 poin',en:'Tap the right way · tap the steps in order · compare the weights · a mistake costs 15 points'},
    build(G,R){
      const U=T.labSains(R),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Pak Guru: "Setiap zat punya sifat sendiri. Sifat itulah kuncinya!"','Teacher: "Everything has its own properties. They are the key!"'));
      G.task('pisah',L('Pisahkan 5 campuran','Take 5 mixtures apart'),5,16);
      G.task('garam',L('Urutkan 5 langkah','Put 5 steps in order'),5,16);
      G.task('lapis',L('Tebak 4 lapisan','Guess 4 layers'),4,20);
      const card=U.card(''),{me}=orang(U,'guruL'),ps=pentas(U);
      const NP={saring:L('Disaring','Filter it'),magnet:L('Pakai magnet','Use a magnet'),uap:L('Airnya diuapkan','Let the water evaporate'),ayak:L('Diayak','Sieve it'),pipet:L('Disedot dengan pipet','Use a dropper')};
      const QP={pasirair:L('Pasir bercampur air. Bagaimana mendapatkan air yang jernih?','Sand is mixed with water. How do we get clear water?'),pakupasir:L('Paku besi bercampur pasir. Bagaimana mengambil pakunya dengan cepat?','Iron nails are mixed with sand. How do we get the nails out quickly?'),garamair:L('Garam sudah larut di air. Bagaimana mendapatkan garamnya kembali?','The salt has dissolved in the water. How do we get the salt back?'),kerikilpasir:L('Kerikil bercampur pasir kering. Bagaimana memisahkannya?','Pebbles are mixed with dry sand. How do we take them apart?'),minyakair:L('Minyak mengapung di atas air. Bagaimana mengambil minyaknya sedikit demi sedikit?','Oil is floating on the water. How do we take the oil off bit by bit?')};
      const t1=tunjuk(U,G,card,{list:sains.pisah(),model:PS,nama:NP,task:'pisah',color:CO,s:0.85,z:tl?0.35:0.5,show:(q,keep)=>{const o=keep(T.alat.panggung(U,0,tl?-1.35:-0.95,0.72)),h=grp(o,0,0.08,0);CM[q.j](h);h.scale.setScalar(0.8);},title:i=>L(`Pisahkan campuran ${i+1} dari 5`,`Take the mixture apart ${i+1} of 5`),body:q=>para(QP[q.j],'margin:0;font-weight:900'),hint:()=>pilah()[0],next:()=>p2()});
      const NL={tuang:L('Masukkan ke air','Put it in water'),aduk:L('Aduk sampai larut','Stir well'),saring:L('Saring pasirnya','Filter the sand'),panas:L('Uapkan airnya','Evaporate the water'),kristal:L('Ambil garamnya','Collect the salt')};
      const p2=()=>{card.title(L('Garam bercampur pasir','Salt mixed with sand'));card.set(para(L('Garam larut dalam air, pasir tidak. Ketuk langkahnya dari yang pertama.','Salt dissolves in water and sand does not. Tap the steps, starting with the first one.'),'margin:0;font-weight:900'));card.fold(false);urut(U,G,{ids:sains.LANGKAH,nama:NL,model:LK,task:'garam',color:CO,s:0.85,hint:()=>pilah()[1],next:()=>q3.show()});};
      const WM={merah:merahC,biru:biruC,kuning:kuningC},NW={merah:L('Merah','Red'),biru:L('Biru','Blue'),kuning:L('Kuning','Yellow')},tg=[];const lepas=()=>tg.splice(0).forEach(t=>t.remove());
      const tiga=q=>{lepas();ps.tampil(h=>q.isi.forEach((c,i)=>{const o=grp(h,(i-1)*0.86,0,0.05);gelas(o,0.32,0.8,0.56,WM[c.id]);tg.push(U.tag(grp(o,0,0.8,0),kiri(c.g+' g'),{dy:0.12,color:CO}));}),{ry:0,r:1.45,s:1.15});};
      const susun=q=>{lepas();ps.tampil(h=>{gelas(h,0.55,1.35,0,null);q.urut.forEach((id,i)=>{part(cyl(0.51,0.34),WM[id],h,[0,0.21+i*0.35,0],null,false);tg.push(U.tag(grp(h,0.62,0.2+i*0.35,0.1),NW[id],{dy:0.05,color:'#2f9e5b'}));});},{ry:0,r:1.1,s:1.1});};
      const QT={bawah:L('Cairan mana yang berada paling bawah?','Which liquid goes to the bottom?'),tengah:L('Cairan mana yang berada di tengah?','Which liquid ends up in the middle?'),atas:L('Cairan mana yang berada paling atas?','Which liquid floats on top?')};
      const q3=quiz(U,G,card,{list:sains.lapis().map(q=>({...q,opsi:q.opsi.map(x=>NW[x])})),task:'lapis',basis:28,title:i=>L(`Lapisan cairan ${i+1} dari 4`,`Layers of liquid ${i+1} of 4`),hint:()=>pilah()[2],body:q=>para(L('Setiap gelas berisi 100 mililiter. Ketiganya tidak bisa bercampur dan dituang ke satu gelas.','Every glass holds 100 millilitres. The three do not mix and are poured into one glass.'))+para(QT[q.t],'margin:0;font-weight:900'),show:tiga,right:susun,pos:()=>V(0,2.2,0.6),gap:2100,next:()=>{lepas();wave(U,me);}});
      t1.show();
    }
  },
  /* ---- thermometers and results ---- */
  {
    id:'sai3',unit:'u38',no:105,says:data,
    title:{id:'Suhu dan Data',en:'Temperature and Data'},color:CO,shade:SH,icon:'stopwatch',
    blurb:{id:'Di laboratorium: baca termometer, hitung perubahan suhu, dan simpulkan hasil percobaan',en:'In the laboratory: read thermometers, work out changes in temperature and draw conclusions from an experiment'},time:245,max:375,
    goal:{id:'Ilmuwan suka mengukur! Baca termometernya, hitung perubahan suhunya, lalu cari wadah yang membuat es paling lama bertahan.',
          en:'Scientists love to measure! Read the thermometer, work out how the temperature changes, then find the cup that keeps ice the longest.'},
    how:{id:'Baca termometer · hitung suhunya · baca grafik batang · salah mengurangi 15 poin',en:'Read the thermometer · work out the temperature · read the bar chart · a mistake costs 15 points'},
    build(G,R){
      const U=T.labSains(R),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Bu Guru: "Catat angkanya dengan jujur, apa pun hasilnya."','Teacher: "Write the numbers down honestly, whatever the result."'));
      G.task('baca',L('Baca 4 termometer','Read 4 thermometers'),4,20);
      G.task('suhu',L('Hitung 4 suhu','Work out 4 temperatures'),4,20);
      G.task('hasil',L('Baca 4 hasil percobaan','Read 4 results'),4,18);
      const card=U.card(''),{me}=orang(U),ps=pentas(U),tg=[];const lepas=()=>tg.splice(0).forEach(t=>t.remove());
      const C=x=>kiri(x+' °C');
      // a big thermometer that lies back a little: 30 degrees of the scale with a line for every s degrees
      const panjang=(q,jw)=>{lepas();ps.tampil(h=>{const o=grp(h,0,0.12,-0.25);o.rotation.x=tl?-0.62:-0.42;box(1.5,2.0,0.08,m.white,o,[0.12,1.0,-0.06]);const y=t=>0.36+(t-q.bawah)/30*1.42;part(cyl(0.13,1.72),kacaM,o,[-0.22,1.0,0.02],null,false);part(ball(0.2),m.red,o,[-0.22,0.12,0.04]);const u=y(q.t)-0.1;box(0.11,u,0.05,m.red,o,[-0.22,0.1+u/2,0.13],null,false);
          for(let t=q.bawah;t<=q.bawah+30;t+=q.s){const b=t%10===0;box(b?0.26:0.15,b?0.022:0.014,0.01,m.dark,o,[-0.04+(b?0.13:0.075),y(t),0.0],null,false);if(b)teks(o,String(t),0.42,0.24,[0.5,y(t),0.0]);}
          if(jw){box(0.42,0.03,0.02,m.green,o,[0.06,y(q.t),0.16],null,false);tg.push(U.tag(grp(o,0.4,y(q.t),0.1),C(q.t),{dy:0.1,cls:'big',color:'#2f9e5b'}));}},{ry:0,r:1.2,s:tl?1.15:1.3});};
      const q1=quiz(U,G,card,{list:sains.baca().map(q=>({...q,opsi:q.opsi.map(C)})),task:'baca',basis:28,title:i=>L(`Baca termometer ${i+1} dari 4`,`Read the thermometer ${i+1} of 4`),hint:()=>data()[0],body:()=>para(L('Berapa suhu yang ditunjukkan ujung garis merah?','What temperature does the top of the red line show?'),'margin:0;font-weight:900'),show:q=>panjang(q,false),right:q=>panjang(q,true),pos:()=>V(0,2.3,0.6),gap:1700,next:()=>{lepas();q2.show();}});
      const ceret=(q,t)=>{lepas();ps.tampil(h=>{const o=grp(h,-0.1,q.j==='turun'?0.02:0.45,0);gelas(o,0.42,0.85,0.6,airM);if(q.j!=='turun')PS.uap(grp(h,-0.1,0,0));else{for(const [x,z] of [[-0.62,0.2],[0.5,0.32],[-0.4,-0.35],[0.42,-0.3]])box(0.24,0.2,0.24,M(0xdff3fb),h,[x,0.12,z],[0.1,x*4,0.1]);}
          const k=grp(o,0.1,0.75,0.05);k.rotation.z=-0.2;part(cyl(0.05,1.1),m.white,k,[0,0.05,0]);box(0.03,0.75,0.02,m.red,k,[0,-0.05,0.05],null,false);part(ball(0.075),m.red,k,[0,-0.5,0]);tg.push(U.tag(grp(k,0,0.6,0),t==null?'?':C(t),{dy:0.12,cls:t==null?'q':'big',color:t==null?CO:'#2f9e5b'}));},{ry:0,r:1.0,s:1.05});};
      const MN=x=>L(`${x} menit`,`${x} min`);
      const q2=quiz(U,G,card,{list:sains.suhu().map(q=>({...q,opsi:q.opsi.map(x=>q.j==='capai'?MN(x):C(x))})),task:'suhu',basis:28,title:i=>L(`Hitung suhu ${i+1} dari 4`,`Work out the temperature ${i+1} of 4`),hint:()=>data()[1],
        body:q=>para(q.j==='turun'?L(`Suhu air ${C(q.a)}. Setiap ${MN(q.k)}, suhunya turun ${C(q.d)}.`,`The water is ${C(q.a)}. Every ${MN(q.k)} it gets ${C(q.d)} colder.`):L(`Suhu air ${C(q.a)}. Setiap ${MN(q.k)}, suhunya naik ${C(q.d)}.`,`The water is ${C(q.a)}. Every ${MN(q.k)} it gets ${C(q.d)} warmer.`))+para(q.j==='capai'?L(`Berapa lama sampai suhunya ${C(q.z)}?`,`How long until it is ${C(q.z)}?`):L(`Berapa suhunya setelah ${MN(q.w)}?`,`What is the temperature after ${MN(q.w)}?`),'margin:0;font-weight:900'),
        show:q=>ceret(q,null),right:q=>ceret(q,q.z),pos:()=>V(0,2.2,0.6),gap:1700,next:()=>{lepas();q3.show();}});
      /* part 3: three cups with ice and a bar for the minutes */
      const H=sains.hasil(),NW={wol:L('Bungkus wol','Wool wrap'),kertas:L('Bungkus kertas','Paper wrap'),logam:L('Tanpa bungkus','No wrap')},BM=[M(0xd8527a),M(0xc99a5b),steelD],AK=acakPos();
      function acakPos(){return shuffle([0,1,2]);}
      const batangH=()=>{lepas();ps.tampil(h=>{AK.forEach((w,i)=>{const x=(i-1)*0.98,t=H.v[w]/120*1.25,o=grp(h,x,0,tl?-0.7:-0.25);box(0.42,t,0.3,BM[w],o,[0,t/2,0]);tg.push(U.tag(grp(o,0,t,0),kiri(String(H.v[w])),{dy:0.08,cls:'big',color:CO}));const c=grp(h,x,0,tl?-0.02:0.42);part(cyl(0.2,0.3,0.17),BM[w],c,[0,0.15,0]);for(const [a,b] of [[-0.06,0.03],[0.07,-0.03]])box(0.12,0.12,0.12,M(0xdff3fb),c,[a,0.33,b],[0.2,a*8,0.1],false);tg.push(U.tag(grp(c,0,0,0.24),NW[sains.WADAH[w]],{dy:i===1?(tl?-0.48:-0.42):0,below:true,color:CO}));});},{ry:0,r:1.65,s:1.12});};
      const QH={lama:L('Di wadah mana es bertahan paling lama?','Which cup kept the ice longest?'),selisih:L('Berapa menit selisih antara yang paling lama dan yang paling cepat habis?','How many minutes are there between the longest and the shortest time?'),antara:L(`Es di satu wadah habis setelah ${kiri(String(H.v[1]))} menit. Wadah yang mana?`,`In one cup the ice was gone after ${kiri(String(H.v[1]))} minutes. Which cup?`),simpul:L('Apa kesimpulan percobaan ini?','What does this experiment tell us?')};
      const OH={simpul:[L('Wol menahan panas dari luar paling baik','Wool keeps the heat out best'),L('Wol membuat es menjadi panas','Wool makes the ice hot'),L('Bungkus tidak ada pengaruhnya','Wrapping makes no difference')]};
      const q3=quiz(U,G,card,{list:H.list.map(q=>({j:q.j,opsi:q.j==='selisih'?q.opsi.map(MN):q.j==='simpul'?OH.simpul:(q.j==='antara'?[1,0,2]:[0,1,2]).map(i=>NW[sains.WADAH[i]])})),task:'hasil',title:i=>L(`Hasil percobaan ${i+1} dari 4`,`Results ${i+1} of 4`),hint:()=>data()[2],body:q=>para(L('Angka di atas batang: berapa menit sampai esnya habis.','The number on each bar: how many minutes until the ice was gone.'))+para(QH[q.j],'margin:0;font-weight:900'),show:(q,n)=>{if(!n)batangH();},pos:()=>V(0,2.2,0.6),next:()=>{lepas();wave(U,me);}});
      q1.show();
    }
  }]
});
})();
