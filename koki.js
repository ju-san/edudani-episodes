/* Episode pack: Unit "Koki Cilik" (kok1-kok3): kitchen tools, cups and recipes; healthy and safe food; dishes from around the world.
   Needs tempat.js, tempat2.js and tempat3.js (the restaurant kitchen) before it in index.json. All the food is halal.
   Everything is picked at random by K.koki, plain data without 3D, checked by test/koki.mjs. */
(function(){
const rnd=n=>Math.floor(Math.random()*n);
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};

const koki={
  // --- the tool for the job ---
  ALAT:['timbangan','kocok','gilas','saring','talenan','sarung'],
  alat:()=>shuffle(koki.ALAT).slice(0,4).map(id=>({id,ids:[id,...shuffle(koki.ALAT.filter(x=>x!==id)).slice(0,2)]})),
  // --- cups of flour, counted in quarters; the three measuring cups hold 4, 2 and 1 quarters ---
  CUP:[4,2,1],
  tulis:q=>(q>3?String(Math.floor(q/4)):'')+['','¼','½','¾'][q%4]||'0',
  takar:()=>[3,...shuffle([5,6,7]).slice(0,2),...shuffle([9,10,11]).slice(0,1)],
  // --- the same recipe for more or fewer people: b things for o people, now for p people ---
  resep(){const out=[],ada=new Set(),B=shuffle(['telur','tomat','wortel','jamur']);for(const j of shuffle(['kali','kali','bagi','satu']))for(;;){let o,p,b;
      if(j==='kali'){o=2;p=o*(2+rnd(3));b=2+rnd(3);}else if(j==='bagi'){o=6;p=[2,3][rnd(2)];b=6;}else{o=2;p=[3,5][rnd(2)];b=[2,4,6][rnd(3)];}
      const jw=b*p/o,key=[o,p,b].join();if(ada.has(key)||jw===b)continue;ada.add(key);const s=shuffle([...new Set([b+p-o,jw+1,jw-1,b*p,jw+2])].filter(x=>x>0&&x!==jw&&x<31)).slice(0,2);out.push({j,o,p,b,bahan:B[out.length],opsi:[jw,...s]});break;}
    return out;},
  // --- what does the body get from it? the first one is right, the others clearly are not ---
  GIZI:{tenaga:['nasi','brokoli','air','wortel'],otot:['telur','jeruk','air','wortel'],tulang:['susu','jeruk','nasi','wortel'],kebal:['jeruk','nasi','telur','air'],mata:['wortel','nasi','air'],serat:['brokoli','telur','susu','air'],cairan:['air','nasi','telur']},
  gizi:()=>shuffle(Object.keys(koki.GIZI)).slice(0,5).map(id=>({id,ids:[koki.GIZI[id][0],...shuffle(koki.GIZI[id].slice(1)).slice(0,2)]})),
  // --- labels on packages: least sugar, least salt, most fibre, still good to eat (month and year) ---
  label(){return shuffle(['gula','garam','serat','tanggal']).map((j,n)=>{let v,h=null;const beda=(lo,hi,step)=>{const a=[];while(a.length<3){const x=lo+rnd(hi-lo+1)*step;if(!a.includes(x))a.push(x);}return a;};
      if(j==='gula')v=beda(4,20,1).sort((a,b)=>a-b);else if(j==='garam')v=beda(100,109,50).sort((a,b)=>a-b);else if(j==='serat')v=beda(1,9,1).sort((a,b)=>b-a);
      else{const b=4+rnd(6),t=2027;h=[b,t];v=[[b+1+rnd(3),t],[b-1-rnd(3),t],[12,t-1]];}
      return {j,h,v,ids:[0,1,2].map(i=>n+'abc'[i])};});},
  AMAN:['talenan','sisa','cuci','matang','jamur','masuk'],
  aman:()=>shuffle(koki.AMAN).slice(0,4),
  // --- dishes and where they come from ---
  ASAL:{sate:'indonesia',sushi:'jepang',piza:'italia',tajin:'maroko',bibimbap:'korea',taco:'meksiko',kari:'india',bakpao:'cina'},
  asal:()=>shuffle(Object.keys(koki.ASAL)).slice(0,5).map(id=>({id,opsi:[koki.ASAL[id],...shuffle(Object.values(koki.ASAL).filter(x=>x!==koki.ASAL[id])).slice(0,2)]})),
  // --- steps in the right order ---
  LANGKAH:{roti:['campur','uleni','kembang','bentuk','panggang'],sup:['cuci','potong','rebus','bumbu','saji']},
  langkah:()=>['roti','sup'][rnd(2)],
  SAINS:['leleh','uap','beku','ragi','telur','larut'],
  sains:()=>shuffle(koki.SAINS).slice(0,4)
};
K.koki=koki;
if(!K.kit||!K.tempat||!K.tempat.dapurResto)return; // plain data only (tests)

const {m,PI,V}=K.kit,L=K.kit.L||((id)=>id),T=K.tempat,{box,part,ell,lathe,M}=K,X=T.mat;
const {put,grp,wave,para,big,cyl,ball,cone,quiz,gone,tunjuk,urut,touch,panggung}=T.alat,{tall,glow,ring,keliling,batang,tabung,tulis,orang,pentas}=T.alat2;
const CO='#b3392f',SH='#7f2620';
const steel=X.steel,tepung=M(0xfaf4e6),adonan=M(0xf0d9ab),kulitR=M(0xc98a45),kuning=M(0xf7a823),hijau=M(0x4f9e4a),hijauM=M(0x9ccb6a),wortelM=M(0xf0832a),nori=M(0x24332c),salmon=M(0xf58a5f),cokelat=M(0x7a4526),sausM=M(0xc23b22),kejuM=M(0xf8d568),tanahL=M(0xb4552f),bambu=M(0xd9b06a),api=glow(0xff8a2b),kacaM=M(0xd6eef8,{opacity:0.4}),susuM=M(0xfdfdf8),wajan=M(0x3a3f45);
const dua=THREE.DoubleSide;
// a stick with round ends, r thick, l long without the ends
const kap=(r,l)=>{const p=[];for(let i=0;i<=8;i++){const a=-PI/2+i/8*PI/2;p.push([Math.cos(a)*r,-l/2+Math.sin(a)*r]);}for(let i=0;i<=8;i++){const a=i/8*PI/2;p.push([Math.cos(a)*r,l/2+Math.sin(a)*r]);}p[0][0]=p[p.length-1][0]=0;return lathe(p,18);};
const mangkuk=(g,mt=m.white,r=0.55,p=[0,0,0])=>{const o=part(lathe([[0,0],[r*0.5,0],[r*0.86,r*0.32],[r,r*0.62],[r*0.94,r*0.62],[r*0.78,r*0.32],[r*0.46,0.05],[0,0.05]],34),mt,g,p);o.material.side=dua;return o;};
const piring=(g,r=0.66,mt=m.white)=>part(lathe([[0,0],[r*0.6,0],[r,0.09],[r*0.97,0.12],[r*0.58,0.035],[0,0.035]],40),mt,g);
const uapN=(g,p,n=3)=>{for(let i=0;i<n;i++)tabung(g,[[p[0]+(i-(n-1)/2)*0.2,p[1],p[2]],[p[0]+(i-(n-1)/2)*0.2+0.06,p[1]+0.15,p[2]],[p[0]+(i-(n-1)/2)*0.2-0.05,p[1]+0.3,p[2]],[p[0]+(i-(n-1)/2)*0.2+0.04,p[1]+0.45,p[2]]],0.028,m.white,false,16);};
const telurB=(g,p,r=0.17,mt=M(0xf6dcc0))=>part(ell(r*0.82,r*1.08,r*0.82),mt,g,p);
const tomat=(g,p,r=0.17)=>{part(ell(r,r*0.86,r),m.red,g,p);keliling(5,a=>part(ell(r*0.42,0.012,r*0.13,10,6),hijau,g,[p[0]+Math.sin(a)*r*0.35,p[1]+r*0.84,p[2]+Math.cos(a)*r*0.35],[0,a+PI/2,0],false));};
const wortel=(g,p,s=1,rz=0)=>{const o=grp(g,...p);o.scale.setScalar(s);o.rotation.z=rz;part(cone(0.13,0.62,20),wortelM,o,[0,-0.1,0],[PI,0,0]);for(const q of [-0.35,0,0.35])part(ell(0.035,0.16,0.035,10,8),hijau,o,[q*0.22,0.33,0],[0,0,-q],false);};
const jamurM=(g,p,s=1)=>{const o=grp(g,...p);o.scale.setScalar(s);part(cyl(0.065,0.2,0.085,16),susuM,o,[0,0.1,0]);part(new THREE.SphereGeometry(0.19,22,12,0,PI*2,0,PI/2).scale(1,0.8,1),M(0xc9966b),o,[0,0.17,0]);};
const daunB=(g,p,r=0.18)=>{part(cyl(r*0.4,r*1.1,r*0.5,14),hijauM,g,[p[0],p[1]-r*0.7,p[2]]);for(let i=0;i<7;i++){const a=i*0.9;part(ball(r*0.62,14,10),hijau,g,[p[0]+(i?Math.sin(a)*r*0.75:0),p[1]+(i?0.02:r*0.45),p[2]+(i?Math.cos(a)*r*0.75:0)]);}};
const tulisan=(g,t,w,h,p,rot,c='#17202b')=>{const o=tulis(t,w,h,c);o.position.set(...p);if(rot)o.rotation.set(...rot);g.add(o);return o;};

/* ---------- things ---------- */
const AL={
  timbangan(g){box(0.95,0.32,0.6,m.teal,g,[0,0.17,0]);part(cyl(0.05,0.12),steel,g,[0,0.38,0]);piring(grp(g,0,0.42,0),0.48,steel);part(cyl(0.2,0.02),m.white,g,[0,0.2,0.305],[PI/2,0,0],false);keliling(8,a=>box(0.014,0.05,0.01,m.dark,g,[Math.sin(a)*0.155,0.2+Math.cos(a)*0.155,0.322],[0,0,-a],false));box(0.018,0.14,0.01,m.red,g,[0.04,0.24,0.326],[0,0,-0.6],false);part(ell(0.28,0.17,0.24),tepung,g,[0,0.52,0]);},
  kocok(g){const o=grp(g,0,0.62,0);o.rotation.z=0.5;part(cyl(0.06,0.5,0.045),m.red,o,[0,0.35,0]);for(let i=0;i<5;i++){const h=grp(o,0,0,0,i/5*PI);tabung(h,[[0,0.12,0],[0.2,-0.15,0],[0.17,-0.45,0],[0,-0.56,0],[-0.17,-0.45,0],[-0.2,-0.15,0],[0,0.12,0]],0.014,m.metal,false,40);}},
  gilas(g){const o=grp(g,0,0.3,0,0.35);part(cyl(0.16,0.85),m.wood,o,null,[0,0,PI/2]);for(const s of [-1,1]){part(cyl(0.06,0.22),m.woodD,o,[s*0.53,0,0],[0,0,PI/2]);part(ball(0.075),m.woodD,o,[s*0.65,0,0]);}part(ell(0.55,0.035,0.4),adonan,g,[0,0.05,0.05]);},
  saring(g){const s=part(new THREE.SphereGeometry(0.42,28,14,0,PI*2,PI/2,PI/2),M(0xb7c0c8,{opacity:0.75}),g,[-0.1,0.68,0]);s.material.side=dua;ring(g,0.42,0.035,m.metal,[-0.1,0.68,0],[PI/2,0,0]);for(let i=0;i<3;i++){ring(g,0.42*Math.cos(i*0.42+0.25),0.008,m.metal,[-0.1,0.68-0.42*Math.sin(i*0.42+0.25),0],[PI/2,0,0]);ring(g,0.42,0.008,m.metal,[-0.1,0.68,0],[0,i*PI/3,0]);}batang(g,[0.3,0.7,0],[0.82,0.78,0],0.045,m.woodD);for(let i=0;i<14;i++)part(ball(0.02,8,6),tepung,g,[-0.1+Math.sin(i*2.4)*0.2*((i%4)/4+0.2),0.06+(i%5)*0.04,Math.cos(i*2.4)*0.2*((i%4)/4+0.2)],null,false);},
  talenan(g){const o=grp(g,0,0.08,0,0.15);box(1.05,0.07,0.68,m.wood,o);part(cyl(0.07,0.08),m.woodD,o,[0.43,0,-0.22]);const p=new THREE.Shape();p.moveTo(-0.32,0);p.lineTo(0.28,0);p.quadraticCurveTo(0.3,0.16,0.1,0.17);p.lineTo(-0.32,0.17);p.lineTo(-0.32,0);part(new THREE.ExtrudeGeometry(p,{depth:0.02,bevelEnabled:false}),steel,o,[0.03,0.06,0.27],[-1.1,0,0]);box(0.32,0.08,0.05,m.dark,o,[-0.43,0.12,0.22],[-1.1,0,0]);for(let i=0;i<3;i++)part(cyl(0.1-i*0.012,0.05),wortelM,o,[-0.3+i*0.2,0.07,-0.1],[0.3,0,0]);},
  sarung(g){const s=new THREE.Shape();s.moveTo(-0.26,0);s.lineTo(0.26,0);s.lineTo(0.28,0.5);s.quadraticCurveTo(0.26,0.95,0,0.95);s.quadraticCurveTo(-0.27,0.95,-0.28,0.5);s.lineTo(-0.26,0);part(new THREE.ExtrudeGeometry(s,{depth:0.16,bevelEnabled:true,bevelSize:0.04,bevelThickness:0.04,bevelSegments:4}),m.red,g,[0,0.14,-0.08]);part(ell(0.12,0.27,0.11),m.red,g,[0.36,0.55,0],[0,0,-0.6]);box(0.62,0.17,0.3,m.white,g,[0,0.13,0]);for(const [x,y] of [[-0.12,0.5],[0.1,0.72],[0.12,0.42]])part(ball(0.05,12,8),m.white,g,[x,y,0.12],null,false).scale.z=0.3;}
};
const GZ={
  nasi(g){mangkuk(g,m.blue,0.56);part(ell(0.48,0.32,0.48),susuM,g,[0,0.36,0]);for(let i=0;i<18;i++)part(ell(0.045,0.022,0.022,8,6),m.white,g,[Math.sin(i*2.4)*0.36*(0.3+(i%5)/6),0.52+0.12*(1-(i%5)/5),Math.cos(i*2.4)*0.36*(0.3+(i%5)/6)],[0,i,0.3],false);},
  brokoli(g){daunB(g,[0,0.62,0],0.36);},
  air(g){part(cyl(0.34,0.86,0.28,30),X.water,g,[0,0.46,0],null,false);const k=part(new THREE.CylinderGeometry(0.37,0.3,1.0,30,1,true),kacaM,g,[0,0.5,0],null,false);k.renderOrder=2;ring(g,0.37,0.018,steel,[0,1.0,0],[PI/2,0,0]);part(cyl(0.3,0.04),steel,g,[0,0.02,0],null,false);},
  wortel(g){const o=grp(g,0,0.42,0);o.rotation.z=0.85;wortel(o,[-0.16,0,0.04],1.25);wortel(o,[0.2,0.05,-0.05],1.15);},
  telur(g){piring(g,0.62);telurB(g,[-0.2,0.3,-0.08],0.25);telurB(g,[0.22,0.28,-0.12],0.24,m.white);part(ell(0.24,0.03,0.19),m.white,g,[0.05,0.08,0.3]);part(ball(0.09),kuning,g,[0.05,0.11,0.3]);},
  jeruk(g){part(ball(0.32),m.orange,g,[-0.18,0.32,-0.08]);part(ell(0.13,0.015,0.07,12,8),hijau,g,[-0.08,0.65,-0.08],[0,0,0.3]);const o=grp(g,0.34,0.28,0.2);o.rotation.x=-0.5;part(cyl(0.26,0.08),m.orange,o,null,[PI/2,0,0]);part(cyl(0.225,0.085),M(0xffd9a0),o,null,[PI/2,0,0],false);keliling(8,a=>part(ell(0.045,0.085,0.02,10,8),M(0xffa63d),o,[Math.sin(a)*0.12,Math.cos(a)*0.12,0.045],[0,0,-a],false));},
  susu(g){box(0.44,0.7,0.44,m.white,g,[-0.2,0.36,0]);const a=part(new THREE.CylinderGeometry(0.03,0.31,0.24,4),m.blue,g,[-0.2,0.83,0],[0,PI/4,0]);a.castShadow=true;box(0.4,0.07,0.05,m.blue,g,[-0.2,0.96,0]);box(0.45,0.24,0.45,m.blue,g,[-0.2,0.28,0],null,false);part(cyl(0.15,0.42,0.13),susuM,g,[0.34,0.23,0.2]);const k=part(new THREE.CylinderGeometry(0.17,0.15,0.55,26,1,true),kacaM,g,[0.34,0.29,0.2],null,false);k.renderOrder=2;}
};
/* a package with its number on the front; the picture shows what the number is about */
const KEMAS={gula:[m.pink,m.white],garam:[m.blue,m.white],serat:[M(0xd8a04a),m.white],tanggal:[m.teal,m.white]};
const kemas=(g,j,t)=>{const [a,b]=KEMAS[j],o=grp(g);o.rotation.x=-0.28;box(0.85,1.05,0.34,a,o,[0,0.53,0]);box(0.74,0.5,0.02,b,o,[0,0.35,0.175],null,false);tulisan(o,t,0.7,0.34,[0,0.35,0.19]);const q=grp(o,0,0.82,0.18);
  if(j==='gula')for(const x of [-0.17,0.03,0.2])box(0.13,0.13,0.06,m.white,q,[x,(x>0.1?-0.03:0.03),0],[0,0,x*2]);else if(j==='garam'){part(cyl(0.07,0.2,0.1),m.white,q,[0,-0.02,0]);part(ell(0.075,0.05,0.06),steel,q,[0,0.09,0]);for(const x of [-0.2,0.2])part(ball(0.025,8,6),m.white,q,[x,0,0],null,false);}
  else if(j==='serat'){for(let i=0;i<5;i++)for(const s of [-1,1])part(ell(0.03,0.06,0.02,10,8),m.yellow,q,[s*0.035,-0.06+i*0.045,0.01],[0,0,-s*0.5],false);}else {box(0.24,0.2,0.03,m.white,q);box(0.24,0.06,0.035,m.red,q,[0,0.09,0],null,false);for(let i=0;i<6;i++)box(0.035,0.03,0.01,m.dark,q,[-0.07+(i%3)*0.07,0.02-Math.floor(i/3)*0.06,0.02],null,false);}};
const AN={
  talenan(g){for(const [x,mt,f] of [[-0.42,m.red,o=>{part(ell(0.2,0.1,0.13),M(0xf3b7a6),o,[0,0.12,0]);batang(o,[0.14,0.13,0.02],[0.28,0.17,0.06],0.03,m.white);}],[0.42,m.green,o=>{for(let i=0;i<3;i++)part(cyl(0.085,0.05),wortelM,o,[-0.13+i*0.13,0.08,0.02],[0.35,0,0]);}]]){const o=grp(g,x,0.1,0);box(0.7,0.07,0.85,mt,o);part(cyl(0.055,0.08),m.white,o,[0,0,-0.33],null,false);f(o);}},
  sisa(g){box(0.95,1.25,0.6,steel,g,[0,0.63,-0.1]);box(0.78,0.72,0.02,m.white,g,[0,0.78,0.21],null,false);for(const y of [0.62,0.92])box(0.78,0.03,0.1,X.sky,g,[0,y,0.24],null,false);const o=grp(g,-0.12,0.65,0.27);box(0.36,0.17,0.12,M(0xbfe3f2),o,[0,0.09,0]);box(0.4,0.05,0.14,m.red,o,[0,0.19,0]);part(ball(0.09),m.orange,g,[0.22,0.73,0.28]);part(cyl(0.06,0.2),susuM,g,[-0.2,1.05,0.27]);part(cyl(0.06,0.16),m.green,g,[0.08,1.03,0.27]);box(0.95,0.02,0.61,m.grey,g,[0,0.33,-0.1],null,false);},
  cuci(g){box(1.2,0.28,0.75,steel,g,[0,0.15,0]);box(1.05,0.03,0.6,X.water,g,[0,0.3,0],null,false);tabung(g,[[0,0.25,-0.35],[0,0.95,-0.35],[0,1.12,-0.18],[0,0.98,-0.02]],0.05,m.metal,false,20);part(cyl(0.035,0.6),X.water,g,[0,0.65,-0.02],null,false);tomat(g,[-0.28,0.36,0.1],0.17);tomat(g,[0.05,0.36,0.15],0.16);part(ell(0.2,0.07,0.17),hijau,g,[0.34,0.35,0.05]);},
  matang(g){part(cyl(0.5,0.09,0.42),wajan,g,[-0.12,0.3,0]);batang(g,[0.35,0.33,0.1],[0.95,0.42,0.28],0.045,m.woodD);part(ell(0.25,0.12,0.17),kulitR,g,[-0.15,0.42,0]);batang(g,[0.05,0.43,0.05],[0.22,0.48,0.12],0.035,m.white);keliling(7,a=>part(cone(0.05,0.18,10),api,g,[-0.12+Math.sin(a)*0.24,0.12,Math.cos(a)*0.24],null,false));uapN(g,[-0.15,0.6,0]);},
  jamur(g){piring(g,0.62);const o=grp(g,0,0.2,0);o.rotation.x=-0.5;const s=new THREE.Shape();s.moveTo(-0.36,-0.32);s.lineTo(0.36,-0.32);s.lineTo(0.36,0.12);s.quadraticCurveTo(0.44,0.4,0,0.42);s.quadraticCurveTo(-0.44,0.4,-0.36,0.12);part(new THREE.ExtrudeGeometry(s,{depth:0.14,bevelEnabled:false}),kulitR,o,[0,0.18,-0.07]);part(new THREE.ExtrudeGeometry(s,{depth:0.02,bevelEnabled:false}),adonan,o,[0,0.19,0.07],null,false).scale.set(0.88,0.88,1);for(const [x,y,r] of [[-0.15,0.25,0.1],[0.14,0.1,0.12],[0.1,0.38,0.07],[-0.18,0.0,0.06]]){part(cyl(r,0.02),M(0x5d8a6e),o,[x,y,0.1],[PI/2,0,0],false);part(cyl(r*0.55,0.025),M(0xb9d2c0),o,[x,y,0.1],[PI/2,0,0],false);}},
  masuk(g){for(const [x,r] of [[-0.42,0.1],[0.42,-0.1]]){const o=grp(g,x,0.75,0);o.rotation.set(-0.35,0,r);part(ell(0.19,0.22,0.08),M(0xe8b48c),o);for(let i=0;i<4;i++)part(kap(0.042,0.2),M(0xe8b48c),o,[-0.13+i*0.087,0.28,0]);part(kap(0.045,0.13),M(0xe8b48c),o,[x<0?0.22:-0.22,0.06,0],[0,0,x<0?-0.8:0.8]);part(cyl(0.12,0.3),m.white,o,[0,-0.32,0]);}for(const [x,y,r] of [[0,0.95,0.1],[-0.1,0.7,0.07],[0.13,0.6,0.08],[0,0.35,0.06],[-0.45,1.05,0.08],[0.5,1.0,0.09]])part(ball(r,14,10),M(0xe9f7ff,{opacity:0.75}),g,[x,y,0.16],null,false);box(0.36,0.14,0.22,m.pink,g,[0,0.1,0.15]);}
};
const DU={
  sate(g){piring(g,0.68);for(let i=0;i<4;i++){const z=-0.27+i*0.18,o=grp(g,0.02,0.14,z,0.12);batang(o,[-0.62,0,0],[0.62,0,0],0.016,bambu);for(let k=0;k<4;k++)part(ell(0.105,0.07,0.07,14,10),k%2?kulitR:cokelat,o,[-0.32+k*0.18,0,0]);}part(ell(0.2,0.05,0.12),M(0xa8622e),g,[-0.2,0.2,0.02],null,false);for(const x of [0.42,0.55])part(ell(0.07,0.05,0.12),hijauM,g,[x,0.1,0.38],[0,x*4,0]);},
  sushi(g){box(1.35,0.07,0.75,m.woodD,g,[0,0.13,0]);for(const x of [-0.5,0.5])box(0.1,0.1,0.7,m.woodD,g,[x,0.05,0]);for(const [x,mt] of [[-0.42,salmon],[0,kuning],[0.42,m.red]]){part(ell(0.15,0.1,0.21),m.white,g,[x,0.25,-0.14]);part(ell(0.17,0.055,0.25),mt,g,[x,0.35,-0.14]);if(mt===kuning)box(0.38,0.14,0.07,nori,g,[x,0.29,-0.14]);}for(const x of [-0.42,0,0.42]){part(cyl(0.14,0.2),nori,g,[x,0.27,0.23]);part(cyl(0.115,0.21),m.white,g,[x,0.27,0.23],null,false);part(cyl(0.05,0.22),x?salmon:hijau,g,[x,0.27,0.23],null,false);}},
  piza(g){const o=grp(g,0,0.12,0);o.rotation.x=0.12;part(cyl(0.7,0.07),kulitR,o);ring(o,0.66,0.06,kulitR,[0,0.04,0],[PI/2,0,0]);part(cyl(0.62,0.02),kejuM,o,[0,0.045,0],null,false);for(let i=0;i<7;i++){const a=i*2.4,r=0.18+(i%3)*0.15;part(cyl(0.095,0.03),i%2?m.red:sausM,o,[Math.sin(a)*r,0.065,Math.cos(a)*r],null,false);}for(let i=0;i<6;i++){const a=i*1.9+0.8,r=0.25+(i%2)*0.2;part(ell(0.07,0.015,0.035,10,6),hijau,o,[Math.sin(a)*r,0.08,Math.cos(a)*r],[0,a,0],false);}for(let i=0;i<4;i++)box(1.24,0.01,0.018,cokelat,o,[0,0.062,0],[0,i*PI/4,0],false);},
  tajin(g){part(lathe([[0,0],[0.5,0],[0.68,0.14],[0.68,0.24],[0.6,0.24],[0,0.2]],40),tanahL,g);part(lathe([[0.6,0.22],[0.52,0.34],[0.26,0.75],[0.14,1.0],[0.17,1.1],[0.12,1.18],[0,1.2]],40),tanahL,g);for(const [y,r] of [[0.34,0.53],[0.55,0.4]])ring(g,r,0.022,m.gold,[0,y,0],[PI/2,0,0]);keliling(8,a=>part(ball(0.04,10,8),m.teal,g,[Math.sin(a)*0.46,0.45,Math.cos(a)*0.46],null,false));},
  bibimbap(g){mangkuk(g,m.dark,0.72);const w=[hijau,wortelM,m.white,sausM,hijauM,M(0xa8683c)];w.forEach((mt,i)=>{const a=i/6*PI*2;for(let k=0;k<4;k++)part(ell(0.13,0.045,0.05,12,8),mt,g,[Math.sin(a+(k%2)*0.35-0.17)*(0.34+(k>1?0.12:0)),0.42+(k%2)*0.03,Math.cos(a+(k%2)*0.35-0.17)*(0.34+(k>1?0.12:0))],[0,a+PI/2,0],false);});part(ell(0.2,0.04,0.2),m.white,g,[0,0.48,0]);part(ball(0.1),kuning,g,[0,0.5,0]);},
  taco(g){piring(g,0.68);for(const z of [-0.2,0.18]){const o=grp(g,0,0.12,z);const s=new THREE.Shape();s.absarc(0,0,0.48,0,PI,false);for(const q of [-1,1])part(new THREE.ExtrudeGeometry(s,{depth:0.03,bevelEnabled:false}),kejuM,o,[0,0,q*0.09-0.015],[q*0.16,0,0]);for(let i=0;i<8;i++){const a=0.35+i*0.34;part(ball(0.08,12,8),[hijau,m.red,cokelat,hijauM][i%4],o,[Math.cos(a)*0.4,Math.sin(a)*0.43+0.03,0],null,false);}}},
  kari(g){const o=grp(g,-0.3,0,0);mangkuk(o,m.gold,0.5);part(cyl(0.42,0.03),M(0xd9822b),o,[0,0.24,0],null,false);for(const [x,z] of [[-0.15,0.05],[0.1,-0.12],[0.12,0.15]])part(ball(0.09),x>0.11?wortelM:M(0xe8c06a),o,[x,0.27,z]);part(ell(0.07,0.015,0.04),hijau,o,[-0.02,0.29,0.1],null,false);const n=grp(g,0.45,0.1,0.12,0.5);part(ell(0.27,0.06,0.45),adonan,n);for(const [x,z] of [[0.05,0.15],[-0.08,-0.05],[0.08,-0.2],[-0.04,0.28]])part(ell(0.055,0.015,0.05),kulitR,n,[x,0.055,z],null,false);},
  bakpao(g){part(cyl(0.68,0.32),bambu,g,[0,0.18,0]);for(const y of [0.05,0.31])ring(g,0.68,0.025,m.woodD,[0,y,0],[PI/2,0,0]);part(cyl(0.6,0.02),adonan,g,[0,0.345,0],null,false);for(const [x,z] of [[-0.26,-0.16],[0.26,-0.16],[0,0.26]]){part(new THREE.SphereGeometry(0.24,24,12,0,PI*2,0,PI/2).scale(1,0.95,1),susuM,g,[x,0.35,z]);part(ball(0.045,12,8),susuM,g,[x,0.58,z]);keliling(7,a=>part(ell(0.012,0.06,0.012,8,6),adonan,g,[x+Math.sin(a)*0.09,0.53,z+Math.cos(a)*0.09],[Math.cos(a)*0.9,0,-Math.sin(a)*0.9],false));}uapN(g,[0,0.7,-0.05]);}
};
const LK={
  campur(g){mangkuk(g,steel,0.6);part(ell(0.42,0.17,0.42),tepung,g,[0,0.3,0]);telurB(g,[-0.14,0.45,0.08],0.12);part(cyl(0.04,0.6),m.woodD,g,[0.25,0.62,0],[0,0,-0.4]);},
  uleni(g){box(1.15,0.06,0.75,m.wood,g,[0,0.05,0]);part(ell(0.34,0.17,0.27),adonan,g,[-0.05,0.22,0.02]);part(ell(0.17,0.09,0.14),adonan,g,[0.24,0.17,0.12]);for(const s of [-1,1]){part(ell(0.11,0.07,0.14),M(0xe8b48c),g,[-0.05+s*0.16,0.4,-0.02],[0.3,0,0]);batang(g,[-0.05+s*0.18,0.45,-0.1],[-0.05+s*0.34,0.85,-0.3],0.075,m.white);}},
  kembang(g){mangkuk(g,m.blue,0.58);part(ell(0.5,0.42,0.5),adonan,g,[0,0.36,0]);for(const s of [-1,1]){batang(g,[s*0.68,0.35,0.1],[s*0.68,0.85,0.1],0.03,m.red);part(cone(0.085,0.17,14),m.red,g,[s*0.68,0.92,0.1]);}},
  bentuk(g){box(1.2,0.05,0.8,steel,g,[0,0.05,0]);for(const [x,z] of [[-0.36,-0.18],[0.04,-0.18],[0.42,-0.18],[-0.36,0.2],[0.04,0.2],[0.42,0.2]])part(ell(0.16,0.12,0.15),adonan,g,[x,0.15,z]);},
  panggang(g){box(1.15,0.9,0.6,m.dark,g,[0,0.46,-0.05]);box(0.92,0.52,0.02,glow(0xf2a04a),g,[0,0.4,0.255],null,false);box(0.92,0.03,0.04,steel,g,[0,0.27,0.28],null,false);for(const x of [-0.27,0,0.27])part(ell(0.13,0.1,0.08),kulitR,g,[x,0.38,0.29]);box(0.8,0.05,0.05,steel,g,[0,0.75,0.29]);for(const x of [-0.4,0.4])part(cyl(0.045,0.05),m.red,g,[x,0.85,0.26],[PI/2,0,0]);},
  cuci(g){AN.cuci(g);},
  potong(g){AL.talenan(g);},
  rebus(g){part(cyl(0.5,0.55),m.red,g,[0,0.45,0]);part(cyl(0.45,0.02),X.water,g,[0,0.73,0],null,false);for(const [x,z,mt] of [[-0.15,0.1,wortelM],[0.15,0.05,hijau],[0,-0.17,m.white],[0.05,0.22,wortelM]])part(ell(0.09,0.05,0.09),mt,g,[x,0.745,z],null,false);for(const s of [-1,1])ring(g,0.1,0.028,m.dark,[s*0.56,0.58,0],[PI/2,0,0]);keliling(8,a=>part(cone(0.05,0.17,10),api,g,[Math.sin(a)*0.3,0.1,Math.cos(a)*0.3],null,false));uapN(g,[0,0.85,0]);},
  bumbu(g){for(const [x,mt] of [[-0.32,m.white],[0.32,m.dark]]){const o=grp(g,x,0.75,0);o.rotation.z=x<0?-2.3:2.3;part(cyl(0.13,0.42,0.16),mt,o,[0,0,0]);part(ell(0.135,0.08,0.135),steel,o,[0,0.22,0]);}for(let i=0;i<14;i++)part(ball(0.018,6,5),i%2?m.dark:m.white,g,[Math.sin(i*2.4)*0.16,0.28+(i%7)*0.05,Math.cos(i*2.4)*0.1],null,false);mangkuk(g,m.red,0.45);part(cyl(0.37,0.02),kuning,g,[0,0.2,0],null,false);},
  saji(g){box(1.2,0.05,0.75,m.wood,g,[0,0.04,0]);const o=grp(g,-0.12,0.07,0);mangkuk(o,m.white,0.52);part(cyl(0.44,0.02),kuning,o,[0,0.24,0],null,false);for(const [x,z,mt] of [[-0.12,0.08,wortelM],[0.14,0.05,hijau],[0,-0.15,m.white]])part(ell(0.08,0.045,0.08),mt,o,[x,0.26,z],null,false);uapN(o,[0,0.4,0],2);const s=grp(g,0.5,0.09,0.05);part(ell(0.07,0.025,0.1),steel,s,[0,0,-0.2]);box(0.03,0.02,0.4,steel,s,[0,0,0.05]);}
};
const SN={
  leleh(g){part(cyl(0.58,0.1,0.48),wajan,g,[-0.1,0.26,0]);batang(g,[0.45,0.3,0.1],[0.98,0.4,0.25],0.045,m.woodD);part(cyl(0.36,0.02),kejuM,g,[-0.12,0.32,0.03],null,false);box(0.26,0.13,0.2,kejuM,g,[-0.15,0.39,0],[0,0.4,0]);keliling(7,a=>part(cone(0.05,0.17,10),api,g,[-0.1+Math.sin(a)*0.26,0.1,Math.cos(a)*0.26],null,false));},
  uap(g){part(lathe([[0,0],[0.42,0],[0.48,0.2],[0.4,0.48],[0.24,0.58],[0,0.6]],34),m.teal,g,[0,0.17,0]);part(ball(0.06),m.dark,g,[0,0.82,0]);batang(g,[0.38,0.38,0],[0.72,0.68,0],0.07,m.teal,0.045);tabung(g,[[-0.36,0.55,0],[-0.3,0.95,0],[0.3,0.95,0],[0.36,0.6,0]],0.035,m.dark,false,24);uapN(g,[0.85,0.75,0],2);keliling(7,a=>part(cone(0.05,0.15,10),api,g,[Math.sin(a)*0.25,0.08,Math.cos(a)*0.25],null,false));},
  beku(g){const e=M(0xa9e0f5,{opacity:0.85});for(const [x,mt] of [[-0.36,m.red],[0,m.orange],[0.36,hijauM]]){part(kap(0.13,0.36),mt,g,[x,0.72,0]);box(0.06,0.3,0.03,bambu,g,[x,0.3,0]);}for(const [x,z] of [[-0.45,0.3],[-0.1,0.38],[0.25,0.32],[0.55,0.25]])box(0.2,0.2,0.2,e,g,[x,0.11,z],[0,x*3,0],false);},
  ragi(g){for(const [x,h] of [[-0.36,0.18],[0.34,0.46]]){const o=grp(g,x,0,0);o.scale.setScalar(0.62);mangkuk(o,m.blue,0.56);part(ell(0.47,h,0.47),adonan,o,[0,0.34,0]);if(h>0.3)for(const [a,b] of [[0.15,0.2],[-0.2,0.1],[0,-0.15]])part(ball(0.05,12,8),susuM,o,[a,0.34+Math.sqrt(Math.max(0,1-(a*a+b*b)/0.22))*h,b],null,false);}batang(g,[-0.08,0.75,0.05],[0.1,0.75,0.05],0.03,m.red);part(cone(0.08,0.16,14),m.red,g,[0.16,0.75,0.05],[0,0,-PI/2]);},
  telur(g){part(cyl(0.6,0.09,0.5),wajan,g,[-0.08,0.2,0]);batang(g,[0.48,0.23,0.1],[0.98,0.33,0.25],0.045,m.woodD);const p=part(ell(0.4,0.035,0.34),m.white,g,[-0.1,0.27,0]);p.rotation.y=0.3;part(ball(0.13,20,12),kuning,g,[-0.08,0.29,0.02]).scale.y=0.7;for(const s of [-1,1])part(new THREE.SphereGeometry(0.17,20,12,0,PI*2,0,PI/2),M(0xf6dcc0),g,[s*0.24-0.05,0.72,-0.25],[0,0,-s*1.9]).material.side=dua;},
  larut(g){part(cyl(0.34,0.62,0.29),M(0xb5662c,{opacity:0.75}),g,[0,0.36,0],null,false);const k=part(new THREE.CylinderGeometry(0.38,0.31,0.9,30,1,true),kacaM,g,[0,0.47,0],null,false);k.renderOrder=2;ring(g,0.38,0.018,steel,[0,0.92,0],[PI/2,0,0]);batang(g,[0.05,0.2,0],[0.33,1.15,0],0.022,steel);for(const [x,y] of [[-0.55,0.1],[-0.68,0.1],[-0.6,0.27]])box(0.14,0.14,0.14,m.white,g,[x,y,0.2],[0,y*3,0]);}
};

const dapur1=()=>[L('Belum tepat. Bayangkan pekerjaannya, lalu pilih alat yang membantumu.','Not quite. Picture the job, then choose the tool that helps you.'),L('Kebanyakan! Hitung dulu berapa yang masih kurang.','That is too much! First work out how much is still missing.'),L('Belum tepat. Cari dulu bahan untuk satu orang, lalu kalikan.','Not quite. First find out what one person needs, then multiply.')];
const dapur2=()=>[L('Belum tepat. Setiap makanan punya tugas sendiri untuk tubuh.','Not quite. Every food does its own job for the body.'),L('Belum tepat. Baca lagi angka di setiap kemasan.','Not quite. Read the number on every package again.'),L('Belum tepat. Pikirkan kuman yang tidak terlihat.','Not quite. Think of the germs you cannot see.')];
const dapur3=()=>[L('Belum tepat. Lihat bentuk dan bahan makanannya.','Not quite. Look at the shape of the dish and what is in it.'),L('Belum waktunya. Pikirkan, apa yang harus selesai lebih dulu?','Not yet. What has to be finished first?'),L('Belum tepat. Perhatikan apa yang berubah karena panas atau dingin.','Not quite. Look at what heat or cold has changed.')];

K.addPack({
  units:[{id:'u35',premium:true,title:{id:'Koki Cilik',en:'Little Chef'},color:CO,shade:SH}],
  episodes:[
  /* ---- tools, cups and recipes ---- */
  {
    id:'kok1',unit:'u35',no:94,says:dapur1,
    title:{id:'Takaran Koki',en:'Measure Like a Chef'},color:CO,shade:SH,icon:'home',
    blurb:{id:'Di dapur restoran: pilih alat masak, takar tepung dengan pecahan, dan hitung resep',en:'In a restaurant kitchen: choose the tools, measure flour in fractions and work out recipes'},time:240,max:375,
    goal:{id:'Selamat datang di dapur, Koki! Pilih alat yang tepat, takar tepung sampai pas, lalu hitung bahan untuk semua tamu.',
          en:'Welcome to the kitchen, Chef! Choose the right tools, measure the flour exactly, then work out how much you need for all the guests.'},
    how:{id:'Ketuk alat yang tepat · ketuk cangkir sampai takarannya pas · pilih jumlah bahan · salah mengurangi 15 poin',en:'Tap the right tool · tap the cups until the amount is right · choose how much you need · a mistake costs 15 points'},
    build(G,R){
      const U=T.dapurResto(R),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Bu Guru: "Koki yang hebat selalu menakar dengan teliti."','Teacher: "A great chef always measures carefully."'));
      G.task('alat',L('Pilih 4 alat masak','Choose 4 kitchen tools'),4,18);
      G.task('takar',L('Takar 4 adonan','Measure 4 times'),4,22);
      G.task('resep',L('Hitung 4 resep','Work out 4 recipes'),4,20);
      const card=U.card(''),{me}=orang(U),ps=pentas(U);
      const NA={timbangan:L('Timbangan','Scales'),kocok:L('Pengocok','Whisk'),gilas:L('Penggilas','Rolling pin'),saring:L('Saringan','Sieve'),talenan:L('Talenan','Cutting board'),sarung:L('Sarung tangan','Oven glove')};
      const QA={timbangan:L('Resep meminta 250 gram tepung. Alat apa yang kamu pakai?','The recipe asks for 250 grams of flour. Which tool do you use?'),kocok:L('Telur harus dikocok sampai berbusa. Alat apa yang kamu pakai?','The eggs have to be beaten until they are frothy. Which tool do you use?'),gilas:L('Adonan piza harus dibuat pipih dan lebar. Alat apa yang kamu pakai?','The pizza dough has to become flat and wide. Which tool do you use?'),saring:L('Tepungnya bergumpal. Alat apa yang membuatnya halus?','The flour is full of lumps. Which tool makes it fine?'),talenan:L('Wortel harus dipotong bersama orang dewasa. Alat apa yang kamu siapkan?','The carrots have to be cut, together with a grown-up. What do you get ready?'),sarung:L('Loyang di dalam oven sangat panas. Alat apa yang melindungi tanganmu?','The tray in the oven is very hot. What protects your hands?')};
      const t1=tunjuk(U,G,card,{list:koki.alat(),model:AL,nama:NA,task:'alat',color:CO,title:i=>L(`Alat masak ${i+1} dari 4`,`Kitchen tools ${i+1} of 4`),body:q=>para(QA[q.id],'margin:0;font-weight:900'),hint:()=>dapur1()[0],next:()=>p2()});
      /* part 2: a bowl at the back, three cups in front; every tap pours one cup in */
      const TK=koki.takar();let n=0,isi=0,live=false,bk=null,gd=null,tb=null;const cup=[],pc=q=>koki.tulis(q);
      const isiKartu=()=>card.set(big(L(`Butuh ${pc(TK[n])} cangkir`,`You need ${pc(TK[n])} cups`),22)+para(L(`Di mangkuk: ${pc(isi)}. Ketuk cangkir sampai takarannya pas.`,`In the bowl: ${pc(isi)}. Tap the cups until the amount is right.`),'margin:0'));
      const gunung=()=>{const s=Math.min(1,isi/11);gd.visible=isi>0;gd.scale.set(0.45+s*0.55,0.3+s*0.9,0.45+s*0.55);tb.el.textContent=pc(isi);tb.w=0;};
      const p2=()=>{if(!bk){bk=panggung(U,0,-0.35,0.95);const o=grp(bk,0,0.08,0);mangkuk(o,steel,0.8);gd=part(ell(0.6,0.42,0.6),tepung,o,[0,0.3,0]);tb=U.tag(grp(bk,0,1.15,0),'0',{dy:0,cls:'big',color:CO});
          koki.CUP.forEach((q,i)=>{const s=[1,0.8,0.64][i],g=panggung(U,(i-1)*(tl?1.55:1.85),1.55,0.66),h=grp(g,0,0.08,0,-0.5);h.scale.setScalar(s);part(cyl(0.38,0.5,0.32),[m.red,m.yellow,m.teal][i],h,[0,0.25,0]);part(ell(0.35,0.13,0.35),tepung,h,[0,0.5,0]);box(0.55,0.06,0.13,[m.red,m.yellow,m.teal][i],h,[0.6,0.45,0]);touch(g,[1.35,1.2,1.35],[0,0.5,0]);const tg=U.tag(grp(g,0,0,0.6),pc(q),{dy:0.02,below:true,cls:'big',color:CO});cup.push([g,tg]);
            g.userData.tap=()=>{if(!G.running||!live)return;const w=V(g.position.x,1.5,g.position.z);if(isi+q>TK[n]){U.wrong(G,15,w);G.say(dapur1()[1]);U.hop(g,0.08,240);return;}isi+=q;K.sfx('pick');U.hop(g,0.3,300);gunung();isiKartu();
              if(isi===TK[n]){live=false;G.done('takar',V(0,2,-0.35));U.hop(bk,0.25);bk.userData.alas.material.color.setHex(0x8fdca6);U.after(1600,()=>{n++;isi=0;bk.userData.alas.material.color.setHex(0xffffff);if(n<4)p2();else{tb.remove();gone(U,bk);cup.forEach(([a,b])=>{b.remove();gone(U,a);});q3.show();}});}};});}
        live=true;card.title(L(`Takar tepung ${n+1} dari 4`,`Measure the flour ${n+1} of 4`));gunung();isiKartu();card.fold(false);};
      const NB={telur:L('telur','eggs'),tomat:L('tomat','tomatoes'),wortel:L('wortel','carrots'),jamur:L('jamur','mushrooms')},BH={telur:telurB,tomat,wortel:(g,p)=>wortel(g,[p[0],p[1]+0.05,p[2]],0.62),jamur:(g,p)=>jamurM(g,[p[0],p[1]-0.15,p[2]],1.05)};
      const baris=(q,k)=>ps.tampil(g=>{const kol=k>12?5:k>4?4:k,br=Math.ceil(k/kol);for(let i=0;i<k;i++){const b=Math.floor(i/kol),isiB=Math.min(kol,k-b*kol);BH[q.bahan](g,[(i%kol-(isiB-1)/2)*0.42,0.2,(b-(br-1)/2)*0.44]);}},{ry:0,s:k>12?0.95:1.1,r:1.25});
      const q3=quiz(U,G,card,{list:koki.resep(),task:'resep',basis:28,title:i=>L(`Resep untuk tamu ${i+1} dari 4`,`A recipe for guests ${i+1} of 4`),hint:()=>dapur1()[2],body:q=>para(L(`Untuk ${q.o} orang, resepnya butuh ${q.b} ${NB[q.bahan]}.`,`For ${q.o} people, the recipe needs ${q.b} ${NB[q.bahan]}.`))+para(L(`Berapa yang dibutuhkan untuk ${q.p} orang?`,`How many do you need for ${q.p} people?`),'margin:0;font-weight:900'),show:q=>baris(q,q.b),right:q=>baris(q,q.opsi[0]),pos:()=>V(0,2,0.6),gap:1900,next:()=>wave(U,me)});
      t1.show();
    }
  },
  /* ---- healthy and safe ---- */
  {
    id:'kok2',unit:'u35',no:95,says:dapur2,
    title:{id:'Dapur Sehat dan Aman',en:'Healthy and Safe'},color:CO,shade:SH,icon:'search',
    blurb:{id:'Di dapur restoran: cari tugas setiap makanan, baca label kemasan, dan cegah kuman',en:'In a restaurant kitchen: find out what food does for you, read labels and keep germs away'},time:235,max:370,
    goal:{id:'Makanan enak juga harus sehat dan aman! Cari tugas setiap makanan, baca label kemasan, lalu jaga dapur dari kuman.',
          en:'Good food must also be healthy and safe! Find out what each food does, read the labels, then keep germs out of the kitchen.'},
    how:{id:'Ketuk makanan yang tepat · ketuk kemasan yang benar · pilih tindakan yang aman · salah mengurangi 15 poin',en:'Tap the right food · tap the right package · choose what is safe · a mistake costs 15 points'},
    build(G,R){
      const U=T.dapurResto(R),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Pak Guru: "Sebelum memasak, kita kenali dulu bahan makanannya, ya."','Teacher: "Before we cook, let us get to know our food."'));
      G.task('gizi',L('Cari 5 makanan','Find 5 foods'),5,15);
      G.task('label',L('Baca 4 label','Read 4 labels'),4,20);
      G.task('aman',L('Pilih 4 tindakan aman','Choose 4 safe actions'),4,20);
      const card=U.card(''),{me}=orang(U,'guruL'),ps=pentas(U);
      const NG={nasi:L('Nasi','Rice'),brokoli:L('Brokoli','Broccoli'),air:L('Air putih','Water'),wortel:L('Wortel','Carrots'),telur:L('Telur','Eggs'),jeruk:L('Jeruk','Oranges'),susu:L('Susu','Milk')};
      const QG={tenaga:L('Mana makanan pokok yang memberi tenaga untuk belajar dan bermain?','Which staple food gives you energy to learn and play?'),otot:L('Mana yang kaya protein untuk membangun otot?','Which one is rich in protein to build your muscles?'),tulang:L('Mana yang kaya kalsium untuk tulang dan gigi?','Which one is rich in calcium for bones and teeth?'),kebal:L('Mana yang kaya vitamin C?','Which one is rich in vitamin C?'),mata:L('Mana yang kaya vitamin A untuk mata?','Which one is rich in vitamin A for your eyes?'),serat:L('Mana yang kaya serat supaya perut lancar?','Which one is rich in fibre to keep your tummy working well?'),cairan:L('Tubuhmu berkeringat banyak. Mana yang paling kamu butuhkan?','You have been sweating a lot. What does your body need most?')};
      const t1=tunjuk(U,G,card,{list:koki.gizi(),model:GZ,nama:NG,task:'gizi',color:CO,title:i=>L(`Tugas makanan ${i+1} dari 5`,`What food does ${i+1} of 5`),body:q=>para(QG[q.id],'margin:0;font-weight:900'),hint:()=>dapur2()[0],next:()=>t2.show()});
      const LB=koki.label(),ML={},NL={},tgl=([b,t])=>String(b).padStart(2,'0')+'/'+t,nilai=(q,x)=>q.j==='tanggal'?tgl(x):q.j==='garam'?x+' mg':x+' g';for(const q of LB)q.ids.forEach((id,i)=>{ML[id]=g=>kemas(g,q.j,nilai(q,q.v[i]));NL[id]='\u2066'+nilai(q,q.v[i])+'\u2069';});
      const QL={gula:L('Angka ini menunjukkan banyaknya gula. Mana yang gulanya paling sedikit?','These numbers show the sugar. Which one has the least sugar?'),garam:L('Angka ini menunjukkan banyaknya garam. Mana yang garamnya paling sedikit?','These numbers show the salt. Which one has the least salt?'),serat:L('Angka ini menunjukkan banyaknya serat. Mana yang seratnya paling banyak?','These numbers show the fibre. Which one has the most fibre?'),tanggal:L('Angka ini batas waktu makannya. Mana yang masih boleh dimakan?','These numbers show the use-by date. Which one can you still eat?')};
      const t2=tunjuk(U,G,card,{list:LB,model:ML,nama:NL,task:'label',color:CO,s:1,title:i=>L(`Label kemasan ${i+1} dari 4`,`Food labels ${i+1} of 4`),body:q=>(q.h?para(L(`Sekarang bulan ${tgl(q.h)}.`,`Today it is ${tgl(q.h)}.`)):'')+para(QL[q.j],'margin:0;font-weight:900'),hint:()=>dapur2()[1],next:()=>q3.show()});
      const QN={talenan:[L('Kamu baru memotong ayam mentah. Sekarang mau memotong sayur. Apa yang benar?','You have just cut raw chicken. Now you want to cut vegetables. What is right?'),L('Memakai talenan lain yang bersih','Use another, clean board'),L('Memakai talenan yang sama','Use the same board'),L('Membalik sayurnya saja','Just turn the vegetables over')],
        sisa:[L('Masih ada sup untuk besok. Di mana menyimpannya?','There is soup left for tomorrow. Where do you keep it?'),L('Di kulkas, dalam wadah tertutup','In the fridge, in a closed box'),L('Di meja semalaman','On the table all night'),L('Di bawah sinar matahari','In the sunshine')],
        cuci:[L('Kamu membeli tomat segar. Apa yang dilakukan sebelum memakannya?','You bought fresh tomatoes. What do you do before eating them?'),L('Mencucinya dengan air mengalir','Wash them under running water'),L('Mengelapnya ke baju','Wipe them on your shirt'),L('Langsung memakannya','Eat them at once')],
        matang:[L('Bagaimana ayam yang aman dimakan?','When is chicken safe to eat?'),L('Matang sampai ke bagian dalam','When it is cooked right through'),L('Masih merah di dalamnya','When it is still red inside'),L('Hanya hangat di luarnya','When only the outside is warm')],
        jamur:[L('Roti ini berjamur di satu sisi. Apa yang kamu lakukan?','This bread has mould on one side. What do you do?'),L('Membuang seluruh rotinya','Throw the whole slice away'),L('Memakan sisi yang lain','Eat the other side'),L('Menutupinya dengan selai','Cover it with jam')],
        masuk:[L('Apa yang dilakukan paling awal sebelum memasak?','What do you do first of all before you cook?'),L('Mencuci tangan dengan sabun','Wash your hands with soap'),L('Mencicipi semua bahan','Taste everything'),L('Menyalakan semua kompor','Switch on all the stoves')]};
      const q3=quiz(U,G,card,{list:koki.aman().map(id=>({id,opsi:QN[id].slice(1)})),task:'aman',title:i=>L(`Dapur bebas kuman ${i+1} dari 4`,`A kitchen without germs ${i+1} of 4`),hint:()=>dapur2()[2],body:q=>para(QN[q.id][0],'margin:0'),show:q=>ps.tampil(AN[q.id]),pos:()=>V(0,2,0.6),next:()=>wave(U,me)});
      t1.show();
    }
  },
  /* ---- around the world ---- */
  {
    id:'kok3',unit:'u35',no:96,says:dapur3,
    title:{id:'Masakan Keliling Dunia',en:'Food Around the World'},color:CO,shade:SH,icon:'trophy',
    blurb:{id:'Di dapur restoran: tebak asal masakan, urutkan cara memasak, dan bongkar sains di dapur',en:'In a restaurant kitchen: guess where dishes come from, put the cooking steps in order and discover kitchen science'},time:240,max:372,
    goal:{id:'Restoran kita kedatangan tamu dari seluruh dunia! Tebak asal masakannya, urutkan cara memasak, lalu temukan sains di dapur.',
          en:'Guests from all over the world have come to our restaurant! Guess where the dishes come from, put the cooking steps in order, then find the science in the kitchen.'},
    how:{id:'Pilih negara asalnya · ketuk langkah memasak secara berurutan · pilih jawaban yang benar · salah mengurangi 15 poin',en:'Choose the country it comes from · tap the cooking steps in order · choose the right answer · a mistake costs 15 points'},
    build(G,R){
      const U=T.dapurResto(R),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Bu Guru: "Setiap negara punya masakan khas. Semuanya istimewa!"','Teacher: "Every country has its own dishes. They are all special!"'));
      G.task('asal',L('Tebak asal 5 masakan','Guess where 5 dishes come from'),5,16);
      G.task('langkah',L('Urutkan 5 langkah memasak','Put 5 cooking steps in order'),5,16);
      G.task('sains',L('Jawab 4 rahasia dapur','Solve 4 kitchen secrets'),4,19);
      const card=U.card(''),{me}=orang(U),ps=pentas(U);let tg=null;const lepas=()=>{if(tg)tg.remove();tg=null;};
      const NN={indonesia:L('Indonesia','Indonesia'),jepang:L('Jepang','Japan'),italia:L('Italia','Italy'),maroko:L('Maroko','Morocco'),korea:L('Korea','Korea'),meksiko:L('Meksiko','Mexico'),india:L('India','India'),cina:L('Tiongkok','China')};
      const QD={sate:L('Sate: potongan daging yang ditusuk lalu dibakar, dengan bumbu kacang.','Satay: pieces of meat on a stick, grilled and served with peanut sauce.'),sushi:L('Sushi: nasi dengan ikan dan rumput laut.','Sushi: rice with fish and seaweed.'),piza:L('Piza: roti bundar pipih dengan saus tomat dan keju.','Pizza: flat, round bread with tomato sauce and cheese.'),tajin:L('Tajin: masakan yang dimasak pelan di panci tanah liat berbentuk kerucut.','Tagine: a stew cooked slowly in a clay pot shaped like a cone.'),bibimbap:L('Bibimbap: nasi campur dengan sayur warna-warni dan telur.','Bibimbap: rice mixed with colourful vegetables and an egg.'),taco:L('Taco: roti jagung pipih yang dilipat dan diisi.','Tacos: flat corn bread, folded and filled.'),kari:L('Kari yang penuh rempah, dimakan dengan roti nan.','Curry full of spices, eaten with naan bread.'),bakpao:L('Bakpao: roti isi yang lembut dan dikukus di keranjang bambu.','Bao: soft filled buns, steamed in a bamboo basket.')};
      const q1=quiz(U,G,card,{list:koki.asal().map(q=>({id:q.id,neg:koki.ASAL[q.id],opsi:q.opsi.map(x=>NN[x])})),task:'asal',basis:40,title:i=>L(`Masakan dunia ${i+1} dari 5`,`Dishes of the world ${i+1} of 5`),hint:()=>dapur3()[0],body:q=>para(QD[q.id])+para(L('Dari negara mana asalnya?','Which country does it come from?'),'margin:0;font-weight:900'),show:q=>{lepas();ps.tampil(DU[q.id]);},right:q=>{lepas();tg=U.tag(ps.get(),NN[q.neg],{dy:1.75,cls:'big',color:'#2f9e5b'});},pos:()=>V(0,2.2,0.6),next:()=>{lepas();ps.hapus();p2();}});
      const NK={campur:L('Campur bahan','Mix'),uleni:L('Uleni adonan','Knead'),kembang:L('Tunggu mengembang','Let it rise'),bentuk:L('Bentuk bulat','Shape it'),panggang:L('Panggang','Bake'),cuci:L('Cuci sayur','Wash'),potong:L('Potong sayur','Cut'),rebus:L('Rebus','Boil'),bumbu:L('Beri bumbu','Season'),saji:L('Sajikan','Serve')};
      const p2=()=>{const j=koki.langkah();card.title(j==='roti'?L('Membuat roti','Baking bread'):L('Membuat sup sayur','Cooking vegetable soup'));card.set(para(j==='roti'?L('Bagaimana cara membuat roti? Ketuk langkahnya dari yang pertama.','How do we bake bread? Tap the steps, starting with the first one.'):L('Bagaimana cara membuat sup sayur? Ketuk langkahnya dari yang pertama.','How do we cook vegetable soup? Tap the steps, starting with the first one.'),'margin:0;font-weight:900'));card.fold(false);urut(U,G,{ids:koki.LANGKAH[j],nama:NK,model:LK,task:'langkah',color:CO,s:0.85,hint:()=>dapur3()[1],next:()=>q3.show()});};
      const QS={leleh:[L('Mentega padat di wajan panas menjadi cair. Apa namanya?','Hard butter turns to liquid in a hot pan. What is this called?'),L('Mencair','Melting'),L('Membeku','Freezing'),L('Mengembun','Condensing')],
        uap:[L('Air di ceret mendidih lalu keluar uap. Air berubah menjadi apa?','The water in the kettle boils and steam comes out. What is the water turning into?'),L('Gas','A gas'),L('Benda padat','A solid'),L('Pasir','Sand')],
        beku:[L('Jus dimasukkan ke lemari es sampai menjadi es loli. Apa namanya?','Juice is put in the freezer until it is an ice lolly. What is this called?'),L('Membeku','Freezing'),L('Menguap','Evaporating'),L('Mencair','Melting')],
        ragi:[L('Mengapa adonan roti dengan ragi menjadi besar?','Why does bread dough with yeast get bigger?'),L('Ragi membuat gelembung gas','The yeast makes bubbles of gas'),L('Adonannya kedinginan','The dough is feeling cold'),L('Mangkuknya mengecil','The bowl is shrinking')],
        telur:[L('Telur yang sudah digoreng, bisakah menjadi mentah lagi?','Can a fried egg become raw again?'),L('Tidak, perubahannya tetap','No, it has changed for good'),L('Bisa, kalau didinginkan','Yes, if you cool it down'),L('Bisa, kalau diberi air','Yes, if you add water')],
        larut:[L('Gula diaduk di dalam teh hangat lalu tidak terlihat. Ke mana gulanya?','Sugar is stirred into warm tea and can no longer be seen. Where did it go?'),L('Larut di dalam teh','It dissolved in the tea'),L('Hilang selamanya','It is gone for ever'),L('Menempel di sendok','It is stuck to the spoon')]};
      const q3=quiz(U,G,card,{list:koki.sains().map(id=>({id,opsi:QS[id].slice(1)})),task:'sains',title:i=>L(`Sains di dapur ${i+1} dari 4`,`Kitchen science ${i+1} of 4`),hint:()=>dapur3()[2],body:q=>para(QS[q.id][0],'margin:0'),show:q=>ps.tampil(SN[q.id]),pos:()=>V(0,2,0.6),next:()=>wave(U,me)});
      q1.show();
    }
  }]
});
})();
