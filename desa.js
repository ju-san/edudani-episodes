/* Episode pack: Unit "Peternakan & Desa" (des1-des3): caring for farm animals, from the rice field to the plate, harvest sums.
   Needs tempat.js, tempat2.js (the farmyard and the rice fields) and hewan.js (some of the animals) before it in index.json.
   Everything is picked at random by K.desa, plain data without 3D, checked by test/desa.mjs. */
(function(){
const rnd=n=>Math.floor(Math.random()*n);
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};

const desa={
  // --- who gives us this? Animals that could also be right are never offered with it ---
  HASIL:{susu:'sapi',telur:'ayam',wol:'domba',madu:'lebah',sutra:'ulatsutra',delman:'kuda'},
  RAGU:{susu:['domba','kuda'],telur:['bebek'],wol:['kelinci'],delman:['sapi']},
  HEWAN:['sapi','ayam','domba','lebah','ulatsutra','kuda','bebek','kelinci'],
  hasil:()=>shuffle(Object.keys(desa.HASIL)).slice(0,5).map(h=>{const id=desa.HASIL[h];return {h,ids:[id,...shuffle(desa.HEWAN.filter(x=>x!==id&&!(desa.RAGU[h]||[]).includes(x))).slice(0,3)]};}),
  // --- what a cow needs ---
  PERLU:['rumput','air','kandang','dokter'],BUKAN:['permen','cokelat','soda','eskrim'],
  butuh:()=>shuffle([...desa.PERLU,...desa.BUKAN]),
  SIKAP:['sakit','tangan','pagar','kotoran','induk'],
  sikap:()=>shuffle(desa.SIKAP).slice(0,4),
  // --- from the field to the plate ---
  PADI:['bajak','tanam','siangi','panen','giling'],
  /* --- the water channel: 4 x 4 squares; the water comes in at the top (square s) and has to get to t in the bottom row, round the stones.
     A way with as few squares as possible (pendek) is needed --- */
  tetangga:i=>[[0,-1],[0,1],[-1,0],[1,0]].map(([r,c])=>[Math.floor(i/4)+r,i%4+c]).filter(([r,c])=>r>=0&&r<4&&c>=0&&c<4).map(([r,c])=>r*4+c),
  // how many squares it still is to t from every square (stones and squares that are cut off: undefined)
  jauh({t,batu}){const d={[t]:0},q=[t];while(q.length){const i=q.shift();for(const j of desa.tetangga(i))if(d[j]==null&&!batu.includes(j)){d[j]=d[i]+1;q.push(j);}}return d;},
  saluran(){const out=[];while(out.length<3){const s=rnd(4),t=12+rnd(4),batu=shuffle([...Array(16).keys()].filter(i=>i!==s&&i!==t)).slice(0,5),p={s,t,batu},n=desa.jauh(p)[s],lurus=3+Math.abs(s-t%4);
      if(n==null||n<4||n>8||(out.length&&n===lurus))continue;out.push({...p,pendek:n});}return out;},
  OLAH:['kedelai','tebu','kelapa','gandum','jagung'],
  olah:()=>shuffle(desa.OLAH).slice(0,4).map(id=>({id,opsi:[id,...shuffle(desa.OLAH.filter(x=>x!==id)).slice(0,2)]})),
  // --- harvest sums ---
  lain:(k,l)=>shuffle([...new Set(l)].filter(x=>x>0&&x!==k)).slice(0,2),
  telur(){const out=[];while(out.length<4){const a=3+rnd(3),b=4+rnd(4),k=a*b;if(out.some(q=>q.k===k))continue;out.push({a,b,k,opsi:[k,...desa.lain(k,[k+a,k-b,a+b,k+b])]});}return out;},
  bagi(){const out=[];while(out.length<4){const n=3+rnd(3),k=3+rnd(4),r=1+rnd(n-1),w=n*k+r;if(k===r||out.some(q=>q.w===w))continue;const s=[[k+1,r],[k,r===1?2:r-1],[k-1,r]].filter(([a,b])=>a!==k||b!==r);out.push({n,w,opsi:[[k,r],...shuffle(s).slice(0,2)]});}return out;},
  hari(){const out=[];while(out.length<3){const n=2+rnd(3),m=2+rnd(2),d=2+rnd(4),w=n*m*d;if(out.some(q=>q.w===w)||d===n*m)continue;out.push({n,m,w,opsi:[d,...desa.lain(d,[d+1,w/n,w/m,d+2])]});}return out;}
};
K.desa=desa;
if(!K.kit||!K.tempat||!K.tempat.alat2)return; // plain data only (tests)

const {m,PI,V}=K.kit,L=K.kit.L||((id)=>id),T=K.tempat,{box,part,ell,lathe,M}=K,X=T.mat,H=K.modelHewan||{};
const {put,grp,wave,para,big,cyl,ball,cone,quiz,gone,cari,urut,tunjuk,touch}=T.alat,{v3,tall,glow,ring,keliling,batang,tabung,tulis,orang,pentas}=T.alat2;
const CO='#b0702a',SH='#7d4c17';
const kuda=M(0x9a6238),surai=M(0x4a2d1c),wolM=M(0xfaf5ea),krem=M(0xf1dfbd),tanah=M(0x7a5637),tanahG=M(0x5f4029),hijau=M(0x86bd58),hijauT=M(0x4c8740),emas=M(0xe2b13c),telurM=M(0xf0cfa8),batuM=M(0x9aa0a6),kaca=M(0xcfeaf7,{opacity:0.45}),cokelat=M(0x6b3f22),sutra=M(0xfff3d6);
const empat=(g,mt,x1,x2,z,h,r)=>{for(const x of [x1,x2])for(const s of [-1,1])part(cyl(r,h,r*0.9,14),mt,g,[x,h/2,s*z]);};

/* ---------- things (nothing here has a face) ---------- */
const HD={
  sapi(g){if(H.sapi)H.sapi(g);},ayam(g){if(H.ayam)H.ayam(g);},bebek(g){if(H.bebek)H.bebek(g);},kelinci(g){if(H.kelinci)H.kelinci(g);},
  domba(g){empat(g,m.dark,-0.22,0.22,0.13,0.36,0.05);part(ell(0.42,0.3,0.27),wolM,g,[0,0.58,0]);for(let i=0;i<22;i++){const y=1-2*(i+0.5)/22,r=Math.sqrt(1-y*y),a=i*2.4;part(ball(0.11,12,10),wolM,g,[Math.cos(a)*r*0.38,0.58+y*0.26,Math.sin(a)*r*0.24]);}part(ell(0.15,0.13,0.11),m.dark,g,[0.5,0.76,0],[0,0,-0.35]);part(ball(0.13,14,10),wolM,g,[0.4,0.9,0]);for(const s of [-1,1])part(ell(0.04,0.03,0.09),m.dark,g,[0.43,0.8,s*0.16],[s*0.4,0,0]);},
  kuda(g){part(ell(0.46,0.24,0.2),kuda,g,[-0.05,0.72,0]);for(const [x,s] of [[-0.35,-1],[-0.35,1],[0.24,-1],[0.24,1]]){part(cyl(0.065,0.55,0.045,14),kuda,g,[x,0.35,s*0.12]);part(cyl(0.055,0.09,0.06,14),surai,g,[x,0.045,s*0.12]);}batang(g,[0.28,0.8,0],[0.52,1.18,0],0.13,kuda,0.09);part(ell(0.22,0.095,0.09),kuda,g,[0.65,1.16,0],[0,0,-0.5]);for(const s of [-1,1])part(cone(0.04,0.12,8),kuda,g,[0.52,1.33,s*0.06]);for(let i=0;i<7;i++)part(ell(0.07,0.09,0.04),surai,g,[0.43-i*0.045,1.25-i*0.07,0]);tabung(g,[[-0.48,0.8,0],[-0.62,0.75,0],[-0.66,0.5,0],[-0.6,0.28,0]],0.055,surai,false,20);},
  lebah(g){const o=grp(g,0,0.6,0);part(ell(0.34,0.24,0.24),m.yellow,o);for(const x of [-0.13,0.04,0.2])ring(o,0.238-Math.abs(x)*0.2,0.032,m.dark,[x,0,0],[0,PI/2,0]);part(ball(0.17,18,12),m.dark,o,[-0.38,0.03,0]);for(const s of [-1,1]){part(ell(0.15,0.018,0.24),kaca,o,[0.02,0.26,s*0.2],[s*-0.4,0.3*s,0],false);batang(o,[-0.42,0.17,s*0.05],[-0.55,0.32,s*0.09],0.012,m.dark);}part(cone(0.035,0.1,10),m.dark,o,[0.37,0,0],[0,0,-PI/2]);part(cyl(0.03,0.4),m.leaf,g,[0,0.2,0]);keliling(6,a=>part(ell(0.09,0.03,0.16,12,8),m.pink,g,[Math.sin(a)*0.17,0.33,Math.cos(a)*0.17],[0,a,0]));},
  ulatsutra(g){part(ell(0.55,0.035,0.33),m.leaf,g,[0,0.08,0]);box(1.0,0.02,0.025,hijau,g,[0,0.12,0],null,false);for(let i=0;i<8;i++)part(ball(0.115,16,12),wolM,g,[-0.42+i*0.1,0.21+Math.abs(Math.sin(i*0.8))*0.08,0.08]);part(ell(0.14,0.22,0.14),sutra,g,[0.3,0.36,-0.15],[0,0,0.5]);for(let i=0;i<4;i++)ring(g,0.135-Math.abs(i-1.5)*0.02,0.012,m.white,[0.36-i*0.04,0.27+i*0.07,-0.15],[PI/2-0.1,0,0.5]);}
};
const BU={
  rumput(g){for(const [x,z,s] of [[-0.22,0.05,1],[0.22,-0.05,0.9]]){const o=grp(g,x,0,z);o.scale.setScalar(s);for(let i=0;i<16;i++){const a=i*2.4,r=0.04*Math.sqrt(i);batang(o,[Math.cos(a)*r*0.6,0.02,Math.sin(a)*r*0.6],[Math.cos(a)*r*1.9,0.75-(i%4)*0.07,Math.sin(a)*r*1.9],0.02,i%2?hijau:m.leaf,0.006);}ring(o,0.12,0.03,m.wood,[0,0.32,0],[PI/2,0,0]);}},
  air(g){part(cyl(0.36,0.5,0.28,28),X.steel,g,[0,0.27,0]);part(cyl(0.32,0.02),X.water,g,[0,0.48,0],null,false);ring(g,0.36,0.025,m.metal,[0,0.52,0],[PI/2,0,0]);ring(g,0.35,0.02,m.metal,[0,0.52,0],[0.35,0,0],PI);},
  kandang(g){box(1.0,0.05,0.75,X.banana,g,[0,0.03,0]);for(const x of [-0.45,0.45])for(const z of [-0.32,0.32])box(0.07,0.72,0.07,m.woodD,g,[x,0.36,z]);for(const s of [-1,1])box(0.66,0.06,0.95,M(0xb5432e),g,[s*0.28,0.86,0],[0,0,-s*0.5]);for(const y of [0.25,0.48])box(0.95,0.06,0.04,m.wood,g,[0,y,-0.33]);},
  dokter(g){box(0.72,0.46,0.34,m.white,g,[0,0.27,0]);box(0.26,0.08,0.02,m.red,g,[0,0.28,0.18],null,false);box(0.08,0.26,0.02,m.red,g,[0,0.28,0.18],null,false);ring(g,0.13,0.03,m.dark,[0,0.5,0],null,PI);tabung(g,[[-0.35,0.6,0.2],[-0.45,0.85,0.1],[-0.15,1.0,0.05],[0.2,0.85,0.1],[0.4,0.62,0.25]],0.028,m.teal,false,24);part(cyl(0.09,0.04),X.steel,g,[0.42,0.58,0.27],[0.5,0,0]);},
  permen(g){for(const [x,z,c] of [[-0.25,0.05,m.pink],[0.25,0.05,m.purple]]){part(cyl(0.02,0.6),m.white,g,[x,0.3,z]);const o=grp(g,x,0.75,z);part(cyl(0.21,0.07),c,o,null,[PI/2,0,0]);ring(o,0.12,0.02,m.white,[0,0,0.04]);}},
  cokelat(g){const o=grp(g,0,0.5,0);o.rotation.x=-0.3;for(let i=0;i<12;i++)box(0.17,0.17,0.08,cokelat,o,[(i%3-1)*0.19,(Math.floor(i/3)-1.5)*0.19,0]);box(0.62,0.36,0.11,m.purple,o,[0,-0.22,0]);},
  soda(g){part(cyl(0.23,0.68),m.red,g,[0,0.37,0]);for(const y of [0.04,0.71])part(cyl(0.2,0.05),X.steel,g,[0,y,0]);part(cyl(0.233,0.16),m.white,g,[0,0.38,0],null,false);batang(g,[0.05,0.72,0],[0.16,1.05,0],0.03,m.yellow);for(const [x,y] of [[-0.1,0.85],[-0.02,0.98],[-0.16,1.03]])part(ball(0.035,10,8),kaca,g,[x,y,0],null,false);},
  eskrim(g){part(cone(0.2,0.6,20),emas,g,[0,0.32,0],[PI,0,0]);part(ball(0.22),m.pink,g,[0,0.7,0]);part(ball(0.18),wolM,g,[0,0.94,0]);part(ball(0.05),m.red,g,[0,1.13,0]);}
};
const SK={
  sakit(g){const o=grp(g,-0.1,0,-0.1);if(H.sapi)H.sapi(o);o.rotation.z=-0.05;const b=grp(g,0.65,0,0.5);b.scale.setScalar(0.5);BU.dokter(b);},
  tangan(g){box(0.8,0.5,0.5,m.white,g,[0,0.25,0]);box(0.62,0.05,0.36,X.steel,g,[0,0.51,0.03]);tabung(g,[[0,0.5,-0.18],[0,0.85,-0.18],[0,0.9,-0.02],[0,0.78,0.06]],0.035,m.metal,false,20);part(cyl(0.03,0.24),X.water,g,[0,0.65,0.06],null,false);box(0.17,0.07,0.11,m.pink,g,[0.32,0.55,0.1]);for(const [x,y,r] of [[0.2,0.62,0.05],[0.28,0.7,0.035],[-0.18,0.6,0.045]])part(ball(r,10,8),kaca,g,[x,y,0.12],null,false);},
  pagar(g){for(const x of [-0.7,-0.2])box(0.08,0.75,0.08,m.white,g,[x,0.37,0]);box(0.08,0.85,0.08,m.white,g,[0.62,0.42,0]);for(const y of [0.28,0.55])box(0.55,0.08,0.05,m.white,g,[-0.45,y,0]);const p=grp(g,-0.18,0,0,-0.95);for(const y of [0.2,0.58])box(0.72,0.07,0.05,m.wood,p,[0.4,y,0]);batang(p,[0.08,0.2,0],[0.72,0.58,0],0.03,m.wood);for(const x of [0.07,0.74])box(0.07,0.55,0.06,m.wood,p,[x,0.38,0]);const a=grp(g,0.35,0,-0.45);a.scale.setScalar(0.55);HD.domba(a);},
  kotoran(g){part(cyl(0.34,0.6,0.3),m.green,g,[-0.35,0.31,0]);part(ell(0.33,0.14,0.33),tanahG,g,[-0.35,0.62,0]);part(cyl(0.05,0.4),m.leaf,g,[-0.35,0.88,0]);for(const s of [-1,1])part(ell(0.15,0.03,0.08),hijau,g,[-0.35+s*0.13,1.0,0],[0,0,s*0.5]);box(0.5,0.12,0.4,m.dark,g,[0.42,0.07,0]);const n=glow(0x3f9be8);keliling(7,a=>part(cone(0.04,0.18,8),n,g,[0.42+Math.sin(a)*0.13,0.22,Math.cos(a)*0.13],null,false));part(cyl(0.2,0.18,0.18),X.steel,g,[0.42,0.4,0]);},
  induk(g){const o=grp(g,-0.15,0,-0.1);if(H.ayam)H.ayam(o);for(const [x,z] of [[0.45,0.25],[0.2,0.42],[0.62,-0.05]]){const c=grp(g,x,0,z,x*2);part(ball(0.1,14,10),m.yellow,c,[0,0.13,0]);part(ball(0.07,14,10),m.yellow,c,[0.06,0.25,0]);part(cone(0.02,0.05,8),m.orange,c,[0.14,0.25,0],[0,0,-PI/2]);}}
};
const petak=(g,basah=true)=>{box(1.25,0.12,0.9,tanah,g,[0,0.06,0]);if(basah)box(1.12,0.02,0.78,X.water,g,[0,0.13,0],null,false);};
const rumpun=(g,x,z,h,mt=hijau,isi=false)=>{for(let i=0;i<5;i++){const s=i-2;batang(g,[x,0.1,z],[x+s*0.07,0.1+h-Math.abs(s)*0.04,z+(i%2)*0.05],0.014,mt,0.006);if(isi)for(let k=0;k<3;k++)part(ell(0.022,0.034,0.022,8,6),emas,g,[x+s*0.075+(k%2?0.015:-0.015),0.03+h+k*0.04-Math.abs(s)*0.04,z+(i%2)*0.05],null,false);}};
const PD={
  bajak(g){box(1.25,0.12,0.9,tanahG,g,[0,0.06,0]);for(let i=0;i<4;i++)part(cyl(0.05,1.2,0.05,10),tanah,g,[0,0.13,-0.33+i*0.22],[0,0,PI/2]);const o=grp(g,0,0.14,0);box(0.4,0.24,0.3,m.red,o,[-0.05,0.3,0]);box(0.25,0.2,0.28,m.red,o,[0.24,0.25,0]);box(0.03,0.32,0.03,m.dark,o,[-0.2,0.55,0]);part(cyl(0.02,0.24),m.metal,o,[0.28,0.45,0.08]);for(const s of [-1,1]){part(cyl(0.18,0.08),m.dark,o,[-0.15,0.18,s*0.2],[PI/2,0,0]);part(cyl(0.11,0.07),m.dark,o,[0.3,0.11,s*0.17],[PI/2,0,0]);part(cyl(0.07,0.09),m.yellow,o,[-0.15,0.18,s*0.2],[PI/2,0,0]);}for(const z of [-0.15,0,0.15])batang(o,[-0.35,0.2,z],[-0.52,0.0,z],0.025,m.metal);},
  tanam(g){petak(g);for(let i=0;i<8;i++)rumpun(g,-0.42+(i%4)*0.28,i<4?-0.2:0.18,0.26);},
  siangi(g){petak(g);for(let i=0;i<8;i++)rumpun(g,-0.42+(i%4)*0.28,i<4?-0.2:0.18,0.5,hijauT);const o=grp(g,0.3,0.15,0.45);o.rotation.set(0,0.4,0.5);part(cyl(0.025,0.8),m.wood,o,[0,0.45,0]);box(0.2,0.04,0.1,m.metal,o,[0.06,0.06,0]);},
  panen(g){petak(g,false);for(let i=0;i<6;i++)rumpun(g,-0.45+(i%3)*0.24,i<3?-0.22:0.15,0.62,emas,true);const o=grp(g,0.42,0.12,0.1);o.rotation.z=1.3;rumpun(o,0,0,0.6,emas,true);ring(g,0.24,0.03,X.steel,[0.35,0.55,0.3],[0,0,0.4],PI*1.1);batang(g,[0.13,0.46,0.3],[0.05,0.24,0.3],0.035,m.wood);},
  giling(g){box(0.6,0.62,0.5,m.teal,g,[-0.25,0.36,0]);part(cone(0.32,0.3,4),X.steel,g,[-0.25,0.8,0],[PI,PI/4,0]);batang(g,[0.02,0.35,0.05],[0.25,0.24,0.1],0.06,X.steel);part(lathe([[0,0],[0.26,0],[0.3,0.24],[0.2,0.38],[0.24,0.44]],22),krem,g,[0.42,0.02,0.12]);part(ell(0.21,0.11,0.21),m.white,g,[0.42,0.43,0.12]);}
};
const OL={
  kedelai(g){part(cyl(0.025,0.75,0.035),m.leaf,g,[-0.2,0.4,0]);for(let i=0;i<7;i++)part(ell(0.15,0.02,0.09,12,8),i%2?hijau:m.leaf,g,[-0.2+Math.cos(i*2.4)*0.2,0.4+i*0.07,Math.sin(i*2.4)*0.18],[0,-i*2.4,0.3]);const o=grp(g,0.35,0.2,0.25);part(ell(0.32,0.05,0.11),hijau,o,[0,-0.02,0]);for(let i=0;i<3;i++)part(ball(0.085,16,12),emas,o,[-0.17+i*0.17,0.05,0]);},
  tebu(g){for(const [x,r,h] of [[-0.2,0.1,1.05],[0.05,-0.04,1.2],[0.28,-0.16,1.0]]){const o=grp(g,x,0.03,0);o.rotation.z=r;part(cyl(0.085,h),M(0x9a7bb5),o,[0,h/2,0]);for(let y=0.2;y<h;y+=0.23)part(cyl(0.096,0.03),hijau,o,[0,y,0]);for(const s of [-1,1])part(ell(0.04,0.24,0.015),m.leaf,o,[s*0.1,h+0.1,0],[0,0,-s*0.5]);}},
  kelapa(g){part(ell(0.32,0.29,0.3),hijau,g,[-0.3,0.31,-0.05]);const o=grp(g,0.32,0.3,0.12);o.rotation.x=0.75;part(new THREE.SphereGeometry(0.31,28,14,0,PI*2,PI/2,PI/2),cokelat,o);part(cyl(0.3,0.03),m.white,o,[0,0,0]);part(cyl(0.21,0.035),X.water,o,[0,0.003,0],null,false);},
  gandum(g){for(let i=0;i<7;i++){const s=i-3,o=grp(g,s*0.06,0.02,(i%2)*0.1);o.rotation.z=-s*0.13;part(cyl(0.014,0.75),emas,o,[0,0.38,0]);for(let k=0;k<5;k++)for(const q of [-1,1])part(ell(0.03,0.055,0.03,10,8),emas,o,[q*0.03,0.72+k*0.07,0],[0,0,-q*0.4]);}ring(g,0.17,0.03,m.red,[0,0.32,0.04],[PI/2,0,0]);},
  jagung(g){const o=grp(g,0,0.55,0);o.rotation.z=-0.35;part(ell(0.19,0.48,0.19),m.yellow,o);for(let i=0;i<8;i++)keliling(10,a=>{const y=-0.32+i*0.095,r=0.19*Math.sqrt(1-(y/0.48)**2);part(ball(0.034,8,6),emas,o,[Math.sin(a+i*0.3)*r,y,Math.cos(a+i*0.3)*r],null,false);});for(const s of [-1,0,1])part(ell(0.12,0.36,0.04),m.leaf,o,[s*0.17,-0.24,s?0.03:-0.17],[0,0,-s*0.35]);}
};
const batu=(g,s)=>{part(new THREE.DodecahedronGeometry(0.3*s,1).scale(1.1,0.75,1),batuM,g,[-0.05*s,0.2,0]);part(new THREE.DodecahedronGeometry(0.18*s,1),batuM,g,[0.22*s,0.16,0.16*s]);};

const ternak=()=>[L('Belum tepat. Bayangkan hewannya di peternakan. Apa yang dihasilkannya?','Not quite. Picture the animal on the farm. What does it give us?'),L('Itu tidak baik untuk sapi. Cari yang membuatnya sehat.','That is not good for a cow. Look for what keeps it healthy.'),L('Belum tepat. Pilih yang baik untuk hewan dan juga untukmu.','Not quite. Choose what is good for the animals and for you.')];
const sawah=()=>[L('Belum tepat. Apa yang dikerjakan petani lebih dulu?','Not quite. What does the farmer do first?'),L('Air hanya mengalir ke petak di sebelahnya, dan tidak bisa menembus batu.','Water only flows to the square next to it, and never through stones.'),L('Jalannya terlalu jauh. Ayo ulangi dan cari jalan yang lebih pendek.','That way is too long. Start again and find a shorter one.'),L('Belum tepat. Pikirkan makanan yang rasanya mirip bahan itu.','Not quite. Think of a food that tastes like it.')];
const hitung=()=>[L('Belum tepat. Kalikan jumlah rak dengan isi setiap rak.','Not quite. Multiply the number of trays by the eggs in each tray.'),L('Belum tepat. Bagi sama banyak dulu, lalu lihat sisanya.','Not quite. Share equally first, then see what is left.'),L('Belum tepat. Hitung dulu kebutuhan semua sapi dalam satu hari.','Not quite. First work out what all the cows need in one day.')];

K.addPack({
  units:[{id:'u33',premium:true,title:{id:'Peternakan & Desa',en:'Farm & Village'},color:CO,shade:SH}],
  episodes:[
  /* ---- farm animals ---- */
  {
    id:'des1',unit:'u33',no:88,says:ternak,
    title:{id:'Sahabat Kandang',en:'Friends in the Barn'},color:CO,shade:SH,icon:'home',
    blurb:{id:'Di peternakan: cari asal susu, wol, dan madu, rawat sapi, dan pilih sikap yang baik',en:'On the farm: find out where milk, wool and honey come from, look after a cow and choose what is right'},time:230,max:365,
    goal:{id:'Kakek punya peternakan besar! Cari hewan yang memberi kita susu, wol, dan madu, lalu bantu merawat mereka.',
          en:'Grandpa has a big farm! Find the animals that give us milk, wool and honey, then help to look after them.'},
    how:{id:'Ketuk hewan yang tepat · ketuk 4 kebutuhan sapi · pilih sikap yang benar · salah mengurangi 15 poin',en:'Tap the right animal · tap the 4 things a cow needs · choose the right thing to do · a mistake costs 15 points'},
    build(G,R){
      const U=T.peternakan(R),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Bu Guru: "Hewan ternak bekerja untuk kita. Ayo kita sayangi mereka!"','Teacher: "Farm animals work for us. Let us be kind to them!"'));
      G.task('hasil',L('Cari 5 hewan ternak','Find 5 farm animals'),5,16);
      G.task('butuh',L('Pilih 4 kebutuhan sapi','Choose 4 things a cow needs'),4,15);
      G.task('sikap',L('Pilih 4 sikap yang benar','Choose 4 right actions'),4,22);
      const card=U.card(''),{me}=orang(U),ps=pentas(U);
      const NH={sapi:L('Sapi','Cow'),ayam:L('Ayam betina','Hen'),domba:L('Domba','Sheep'),lebah:L('Lebah','Bee'),ulatsutra:L('Ulat sutra','Silkworm'),kuda:L('Kuda','Horse'),bebek:L('Bebek','Duck'),kelinci:L('Kelinci','Rabbit')};
      const QH={susu:L('Segelas susu di meja makan berasal dari hewan mana?','Which animal gives us the glass of milk on the table?'),telur:L('Hewan mana yang bertelur hampir setiap hari di kandang?','Which animal lays an egg in the barn almost every day?'),wol:L('Baju hangat dari wol dibuat dari bulu hewan mana?','Whose coat is used to make a warm woollen jumper?'),madu:L('Hewan mana yang membuat madu dari sari bunga?','Which animal makes honey from the nectar of flowers?'),sutra:L('Kain sutra yang halus berasal dari benang hewan mana?','Whose thread is used to make smooth silk?'),delman:L('Hewan mana yang menarik delman di jalan desa?','Which animal pulls a carriage along the village road?')};
      const t1=tunjuk(U,G,card,{list:desa.hasil(),model:HD,nama:NH,task:'hasil',color:CO,title:i=>L(`Terima kasih, hewan! ${i+1} dari 5`,`Thank you, animals! ${i+1} of 5`),body:q=>para(QH[q.h],'margin:0;font-weight:900'),hint:()=>ternak()[0],next:()=>p2()});
      const NB={rumput:L('Rumput segar','Fresh grass'),air:L('Air bersih','Clean water'),kandang:L('Kandang bersih','A clean barn'),dokter:L('Dokter hewan','A vet'),permen:L('Permen','Sweets'),cokelat:L('Cokelat','Chocolate'),soda:L('Minuman bersoda','Fizzy drink'),eskrim:L('Es krim','Ice cream')};
      const p2=()=>{card.title(L('Merawat sapi','Looking after a cow'));card.set(para(L('Ketuk 4 hal yang dibutuhkan sapi supaya sehat.','Tap the 4 things a cow needs to stay healthy.'),'margin:0;font-weight:900'));card.fold(false);cari(U,G,{ids:desa.butuh(),benar:id=>desa.PERLU.includes(id),nama:NB,model:BU,task:'butuh',color:CO,hint:()=>ternak()[1],next:()=>q3.show()});};
      const QK={sakit:[L('Seekor sapi tampak lemas dan tidak mau makan. Apa yang kamu lakukan?','A cow looks weak and does not want to eat. What do you do?'),L('Memberi tahu peternak dan dokter hewan','Tell the farmer and the vet'),L('Memaksanya berlari','Make it run'),L('Menunggu sampai bulan depan','Wait until next month')],
        tangan:[L('Kamu selesai memberi makan ayam. Apa yang dilakukan sesudahnya?','You have finished feeding the hens. What do you do next?'),L('Mencuci tangan dengan sabun','Wash your hands with soap'),L('Langsung makan camilan','Eat a snack right away'),L('Mengelap tangan di baju','Wipe your hands on your shirt')],
        pagar:[L('Pintu pagar terbuka dan domba bisa keluar ke jalan. Kamu bagaimana?','The gate is open and the sheep could walk onto the road. What do you do?'),L('Menutup pintunya kembali','Close the gate again'),L('Membukanya lebih lebar','Open it wider'),L('Pulang saja','Just go home')],
        kotoran:[L('Kotoran sapi bisa diolah menjadi apa?','What can cow dung be turned into?'),L('Pupuk dan gas untuk memasak','Fertiliser and gas for cooking'),L('Air minum','Drinking water'),L('Permen karet','Chewing gum')],
        induk:[L('Induk ayam sedang menjaga anak-anaknya. Bagaimana cara melihatnya?','A hen is guarding her chicks. How do you look at them?'),L('Dari jauh dan dengan tenang','Quietly and from a distance'),L('Sambil mengejar anak ayamnya','By chasing the chicks'),L('Sambil berteriak keras','By shouting loudly')]};
      const q3=quiz(U,G,card,{list:desa.sikap().map(id=>({id,opsi:QK[id].slice(1)})),task:'sikap',title:i=>L(`Peternak yang baik ${i+1} dari 4`,`A good farmer ${i+1} of 4`),hint:()=>ternak()[2],body:q=>para(QK[q.id][0],'margin:0'),show:q=>ps.tampil(SK[q.id]),pos:()=>V(0,2,0.6),next:()=>wave(U,me)});
      t1.show();
    }
  },
  /* ---- rice ---- */
  {
    id:'des2',unit:'u33',no:89,says:sawah,
    title:{id:'Dari Sawah ke Piring',en:'From Field to Plate'},color:CO,shade:SH,icon:'ring',
    blurb:{id:'Di sawah: urutkan pekerjaan petani, alirkan air melewati batu, dan tebak hasil olahan tanaman',en:'In the rice fields: put the farmer\'s work in order, lead the water around the stones and guess what is made from plants'},time:250,max:380,
    goal:{id:'Sebutir nasi menempuh perjalanan panjang! Urutkan pekerjaan petani, alirkan air ke sawah, lalu tebak makanan dari hasil panen.',
          en:'A grain of rice makes a long journey! Put the farmer\'s work in order, lead water to the field, then guess the food made from the harvest.'},
    how:{id:'Ketuk pekerjaan petani dari awal · ketuk petak untuk mengalirkan air · pilih jawaban yang benar · salah mengurangi 15 poin',en:'Tap the farmer\'s work from the start · tap the squares to lead the water · choose the right answer · a mistake costs 15 points'},
    build(G,R){
      const U=T.sawah(R),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Pak Guru: "Habiskan nasimu, ya. Petani bekerja berbulan-bulan untuk menanamnya."','Teacher: "Finish your rice. A farmer worked for months to grow it."'));
      G.task('padi',L('Urutkan 5 pekerjaan','Put 5 jobs in order'),5,12);
      G.task('air',L('Alirkan air ke 3 sawah','Lead water to 3 fields'),3,30);
      G.task('olah',L('Tebak 4 hasil olahan','Guess 4 foods'),4,20);
      const card=U.card(''),{me}=orang(U,'guruL'),ps=pentas(U);
      const NP={bajak:L('Membajak tanah','Ploughing'),tanam:L('Menanam bibit','Planting seedlings'),siangi:L('Mencabut gulma','Weeding'),panen:L('Memanen padi','Harvesting'),giling:L('Menggiling beras','Milling the rice')};
      const p1=()=>{card.title(L('Pekerjaan petani','The farmer\'s work'));card.set(para(L('Ketuk kelima pekerjaan dari yang paling awal.','Tap the five jobs from the very first.'),'margin:0'));card.fold(false);urut(U,G,{ids:desa.PADI,nama:NP,model:PD,task:'padi',color:CO,s:0.95,hint:()=>sawah()[0],next:()=>p2(0)});};
      /* part 2: the water channel */
      const PT=desa.saluran(),S=tl?1.02:0.86;
      const p2=n=>{if(n===3){q3.show();return;}const p=PT[n],sel=[],isi=[],tg=[];let live=true,jalan=[p.s];
        const tulisK=()=>{card.title(L(`Saluran air ${n+1} dari 3`,`Water channel ${n+1} of 3`));card.set(para(L('Air mulai dari petak biru. Ketuk petak di sebelahnya satu per satu sampai ke sawah.','The water starts at the blue square. Tap the squares next to it one by one until it reaches the field.'))+para(L(`Sisa galian: ${p.pendek-(jalan.length-1)}`,`Squares left to dig: ${p.pendek-(jalan.length-1)}`),'margin:0;font-weight:900'));};
        const cat=()=>sel.forEach((g,i)=>{const b=g.userData.b,w=jalan.includes(i);if(b)b.visible=w;});
        for(let i=0;i<16;i++){const x=(i%4-1.5)*S,z=0.55+(Math.floor(i/4)-1.5)*S,g=put(U,new THREE.Group(),x,0,z);sel.push(g);isi.push(g);box(S*0.95,0.16,S*0.95,(i+Math.floor(i/4))%2?tanah:M(0x8a6443),g,[0,0.08,0]);
          if(p.batu.includes(i))batu(g,S*0.9);else {const b=box(S*0.78,0.05,S*0.78,M(0x4bb4e6),g,[0,0.165,0],null,false);g.userData.b=b;}
          if(i===p.t){for(let k=0;k<4;k++)rumpun(g,(k%2-0.5)*S*0.45,(k<2?-0.5:0.5)*S*0.42,0.42);tg.push(U.tag(g,L('Sawah','Field'),{dy:0.75,color:'#2f9e5b'}));}if(i===p.s)tg.push(U.tag(g,L('Air','Water'),{dy:0.4,color:'#2f8fd0'}));
          touch(g,[S*0.96,0.35,S*0.96],[0,0.17,0]);
          g.userData.tap=()=>{if(!live||!G.running||jalan.includes(i))return;const w=new THREE.Vector3(x,1.1,z);if(p.batu.includes(i)||!desa.tetangga(jalan[jalan.length-1]).includes(i)){U.wrong(G,15,w);G.say(sawah()[1]);U.hop(g,0.08,240);return;}
            jalan.push(i);cat();K.sfx('pick');U.hop(g,0.06,220);tulisK();if(i===p.t){live=false;G.done('air',w);U.hop(g,0.35);U.after(1900,()=>{tg.splice(0).forEach(t=>t.remove());isi.splice(0).forEach(o=>gone(U,o));p2(n+1);});return;}
            if(jalan.length-1>=p.pendek){live=false;U.wrong(G,15,w);G.say(sawah()[2]);U.after(1100,()=>{jalan=[p.s];cat();tulisK();live=true;});}};}
        cat();tulisK();card.fold(false);};
      const NO={kedelai:L('Tahu dan tempe','Tofu and tempeh'),tebu:L('Gula pasir','Sugar'),kelapa:L('Santan','Coconut milk'),gandum:L('Roti','Bread'),jagung:L('Berondong jagung','Popcorn')};
      const QO={kedelai:L('Ini kacang kedelai. Makanan apa yang dibuat darinya?','These are soya beans. What food is made from them?'),tebu:L('Ini batang tebu yang manis. Apa yang dibuat darinya?','These are sweet stalks of sugar cane. What is made from them?'),kelapa:L('Ini kelapa tua. Apa yang didapat dari parutannya?','This is a ripe coconut. What do we get when we grate and press it?'),gandum:L('Ini gandum. Tepungnya dipakai untuk membuat apa?','This is wheat. What is its flour used for?'),jagung:L('Ini jagung kering. Apa yang terjadi kalau bijinya dipanaskan?','This is dried corn. What do the kernels become when they are heated?')};
      const q3=quiz(U,G,card,{list:desa.olah().map(q=>({id:q.id,opsi:q.opsi.map(x=>NO[x])})),task:'olah',title:i=>L(`Hasil panen ${i+1} dari 4`,`Harvest ${i+1} of 4`),hint:()=>sawah()[3],body:q=>para(QO[q.id],'margin:0'),show:q=>ps.tampil(OL[q.id]),pos:()=>V(0,2,0.6),next:()=>wave(U,me)});
      p1();
    }
  },
  /* ---- harvest sums ---- */
  {
    id:'des3',unit:'u33',no:90,says:hitung,
    title:{id:'Panen Raya',en:'Harvest Time'},color:CO,shade:SH,icon:'trophy',
    blurb:{id:'Di peternakan: hitung telur, bagi wortel dengan adil, dan rencanakan pakan sapi',en:'On the farm: count eggs, share carrots fairly and plan the feed for the cows'},time:260,max:375,
    goal:{id:'Waktunya panen! Hitung telur di dalam rak, bagi wortel untuk kelinci, lalu hitung berapa hari pakan sapi akan cukup.',
          en:'It is harvest time! Count the eggs in the trays, share the carrots among the rabbits, then work out how many days the feed will last.'},
    how:{id:'Kalikan telur di setiap rak · bagi rata dan cari sisanya · hitung persediaan pakan · salah mengurangi 15 poin',en:'Multiply the eggs in each tray · share equally and find what is left · work out the feed · a mistake costs 15 points'},
    build(G,R){
      const U=T.peternakan(R),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Pak Guru: "Peternak yang hebat juga pandai berhitung. Siap membantu?"','Teacher: "A great farmer is good at sums too. Ready to help?"'));
      G.task('telur',L('Hitung 4 panen telur','Count 4 egg harvests'),4,18);
      G.task('bagi',L('Bagi wortel 4 kali','Share carrots 4 times'),4,20);
      G.task('hari',L('Hitung 3 persediaan pakan','Work out the feed 3 times'),3,26);
      const card=U.card(''),{me}=orang(U,'guruL'),ps=pentas(U);
      const rakM=q=>g=>{const d=0.34;for(let i=0;i<q.a;i++){const z=(i-(q.a-1)/2)*d;box(q.b*0.24+0.1,0.1,d*0.86,X.cream,g,[0,0.07,z]);for(let k=0;k<q.b;k++)part(ell(0.085,0.12,0.085,14,10),telurM,g,[(k-(q.b-1)/2)*0.24,0.2,z]);}};
      const wortel=(g,x,y,z,s=1)=>{const o=grp(g,x,y,z);o.scale.setScalar(s);part(cone(0.06,0.34,12),m.orange,o,null,[PI/2,0,0]);for(const a of [-0.3,0,0.3])part(ell(0.02,0.02,0.1,8,6),m.leaf,o,[a*0.12,0.02,-0.23],[0,a,0]);};
      const bagiM=q=>g=>{for(let i=0;i<q.n;i++){const o=grp(g,(i-(q.n-1)/2)*0.46,0,-0.32,-0.8);o.scale.setScalar(0.52);HD.kelinci(o);}for(let i=0;i<q.w;i++)wortel(g,(i%9-4)*0.22,0.05,0.08+Math.floor(i/9)*0.31,0.7);};
      const hariM=q=>g=>{for(let i=0;i<q.n;i++){const o=grp(g,(i-(q.n-1)/2)*0.62,0,-0.4,-0.7);o.scale.setScalar(0.52);HD.sapi(o);}for(let i=0;i<Math.min(q.w,18);i++){const o=grp(g,(i%6-2.5)*0.32,0,0.22+Math.floor(i/6)*0.24);part(cyl(0.05,0.26,0.09,10),X.banana,o,[0,0.13,0]);part(cyl(0.12,0.05,0.05,10),X.banana,o,[0,0.28,0]);ring(o,0.07,0.015,m.red,[0,0.16,0],[PI/2,0,0]);}};
      const q1=quiz(U,G,card,{list:desa.telur().map(q=>({...q,opsi:q.opsi.map(x=>L(`${x} telur`,`${x} eggs`))})),task:'telur',basis:28,title:i=>L(`Panen telur ${i+1} dari 4`,`Egg harvest ${i+1} of 4`),hint:()=>hitung()[0],body:q=>para(L(`Ada ${q.a} rak. Setiap rak berisi ${q.b} telur.`,`There are ${q.a} trays. Every tray holds ${q.b} eggs.`))+para(L('Berapa telur semuanya?','How many eggs are there altogether?'),'margin:0;font-weight:900'),show:q=>ps.tampil(rakM(q),{ry:0,r:1.2}),pos:()=>V(0,2,0.6),next:()=>q2.show()});
      const q2=quiz(U,G,card,{list:desa.bagi().map(q=>({...q,opsi:q.opsi.map(([k,r])=>L(`${k} wortel, sisa ${r}`,`${k} carrots, ${r} left`))})),task:'bagi',title:i=>L(`Bagi adil ${i+1} dari 4`,`Fair shares ${i+1} of 4`),hint:()=>hitung()[1],body:q=>para(L(`${q.w} wortel dibagi sama banyak untuk ${q.n} kelinci.`,`${q.w} carrots are shared equally among ${q.n} rabbits.`))+para(L('Berapa wortel untuk setiap kelinci, dan berapa sisanya?','How many carrots does each rabbit get, and how many are left?'),'margin:0;font-weight:900'),show:q=>ps.tampil(bagiM(q),{ry:0,r:1.25}),pos:()=>V(0,2,0.6),next:()=>q3.show()});
      const q3=quiz(U,G,card,{list:desa.hari().map(q=>({...q,opsi:q.opsi.map(x=>L(`${x} hari`,`${x} days`))})),task:'hari',basis:28,title:i=>L(`Persediaan pakan ${i+1} dari 3`,`Feed store ${i+1} of 3`),hint:()=>hitung()[2],body:q=>para(L(`Ada ${q.n} sapi. Setiap sapi makan ${q.m} ikat jerami sehari. Persediaan: ${q.w} ikat.`,`There are ${q.n} cows. Each cow eats ${q.m} bundles of hay a day. In store: ${q.w} bundles.`))+para(L('Cukup untuk berapa hari?','For how many days is that enough?'),'margin:0;font-weight:900'),show:q=>ps.tampil(hariM(q),{ry:0,r:1.25}),pos:()=>V(0,2,0.6),next:()=>wave(U,me)});
      q1.show();
    }
  }]
});
})();
