/* Episode pack: Unit "Penemu & Penemuan" (pnm1-pnm3): inventions through time, the people behind them, an inventor's workshop.
   Needs tempat.js listed before it in index.json. Years are rounded ("around"); a person's story only says what is well known.
   Everything is picked at random by K.penemu, plain data without 3D, checked by test/penemu.mjs. */
(function(){
const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};

const penemu={
  // --- the time line: year of each invention (minus: BC), three rounds of four ---
  TAHUN:{roda:-3500,kertas:100,cetak:1440,uap:1712,lampu:1879,pesawat:1903,komputer:1945,ponsel:1973},
  garis:()=>[0,1,2].map(()=>shuffle(Object.keys(penemu.TAHUN)).slice(0,4).sort((a,b)=>penemu.TAHUN[a]-penemu.TAHUN[b])),
  // --- what people used before: [then, now] ---
  DULU:[['lilin','lampu'],['surat','ponsel'],['gerobak','mobil'],['sempoa','kalkulator'],['kipas','kipasangin']],
  dulu:()=>shuffle(penemu.DULU).slice(0,4).map(([d,s])=>({d,ids:[s,...shuffle(penemu.DULU.map(x=>x[1]).filter(x=>x!==s)).slice(0,2)]})),
  // --- ideas from nature: [invention, where the idea came from] ---
  ALAM:[['perekat','biji'],['terbang','burung'],['keretacepat','paruh'],['sirip','katak'],['panel','lebah']],
  alam:()=>shuffle(penemu.ALAM).slice(0,4).map(([id,b])=>({id,opsi:[b,...shuffle(penemu.ALAM.map(x=>x[1]).filter(x=>x!==b)).slice(0,2)]})),
  // --- people and their work ---
  KARYA:{khawarizmi:'aljabar',haytham:'kamera',jazari:'jam',sina:'obat',wright:'pesawat',bell:'telepon',edison:'lampu',cailun:'kertas'},
  karya:()=>shuffle(Object.keys(penemu.KARYA)).slice(0,5).map(id=>{const k=penemu.KARYA[id];return {id,ids:[k,...shuffle(Object.values(penemu.KARYA).filter(x=>x!==k)).slice(0,3)]};}),
  TOKOH:['habibie','curie','fatimah','maryam','pasteur','gutenberg'],
  tokoh:()=>shuffle(penemu.TOKOH).slice(0,4).map(id=>({id,opsi:[id,...shuffle(penemu.TOKOH.filter(x=>x!==id)).slice(0,2)]})),
  SIKAP:['gagal','ide','tanya','aman'],
  sikap:()=>shuffle(penemu.SIKAP).slice(0,3),
  // --- the workshop: three parts that are needed, three that are not ---
  ALAT:{layang:['bambu','kertas','benang'],senter:['baterai','bohlam','kabel'],periskop:['cermin','kardus','selotip']},BUKAN:['batu','sendok','daun','esbatu'],
  bahan:()=>shuffle(Object.keys(penemu.ALAT)).map(id=>({id,perlu:penemu.ALAT[id],ada:shuffle([...penemu.ALAT[id],...shuffle(penemu.BUKAN).slice(0,3)])})),
  LANGKAH:['masalah','gambar','buat','uji','perbaiki'],
  // --- paper planes: the longest total wins, and it is not the plane with the longest single throw ---
  terbang:()=>[2,2,3].map(k=>{for(;;){const d=[0,1,2].map(()=>Array.from({length:k},()=>3+rnd(10))),t=d.map(a=>a.reduce((x,y)=>x+y,0)),m=Math.max(...t),i=t.indexOf(m),j=d.map(a=>Math.max(...a));
    if(t.filter(x=>x===m).length>1||j[i]>=Math.max(...j)||m>30)continue;return {d,t,i};}})
};
K.penemu=penemu;
if(!K.kit||!K.tempat)return; // plain data only (tests)

const {P,m,PI,V}=K.kit,L=K.kit.L||((id)=>id),T=K.tempat,{box,part,ell,lathe,M}=K,esc=T.esc,X=T.mat;
const {put,grp,kid,me:player,wave,para,big,touch,cyl,ball,cone,quiz,gone,panggung,simpan,urut,cari,tunjuk}=T.alat;
const CO='#b0662a',SH='#7d4417',v3=(x,y,z)=>new THREE.Vector3(x,y,z),tall=()=>K.camera.aspect<0.9;
const glow=(c,o=1)=>new THREE.MeshBasicMaterial({color:c,toneMapped:false,transparent:o<1,opacity:o,depthWrite:o===1});
const steel=M(0xaab3bc,{rough:0.35}),krem=M(0xf1dfbd),layarM=M(0xeaf6ff),biruL=glow(0x9fdcff),nyala=glow(0xffe28a),coklat=M(0x7a4e2c),kristal=M(0xcfeaf7,{opacity:0.55});
const ring=(g,r,t,mt,p,rot,arc=PI*2)=>part(new THREE.TorusGeometry(r,t,10,36,arc),mt,g,p,rot);

/* ---------- things ---------- */
const bohlam=(g,on=true)=>{part(ball(0.3,28,20),on?nyala:kristal,g,[0,0.85,0]);part(cyl(0.13,0.18,0.2),on?nyala:kristal,g,[0,0.55,0],null,false);part(cyl(0.13,0.2),steel,g,[0,0.4,0]);part(cyl(0.05,0.06),m.dark,g,[0,0.28,0]);part(cyl(0.26,0.24),m.woodD,g,[0,0.12,0]);};
const roda=(g,x,y,z,r,mt=m.woodD)=>{const o=grp(g,x,y,z);ring(o,r,r*0.13,mt);for(let i=0;i<4;i++)box(r*1.9,r*0.11,r*0.1,mt,o,null,[0,0,i*PI/4]);part(cyl(r*0.18,r*0.34),mt,o,null,[PI/2,0,0]);return o;};
const pesawat=(g,s=1)=>{const o=grp(g,0,0.62,0);o.scale.setScalar(s);part(ell(0.62,0.15,0.15),m.white,o);box(0.3,0.04,1.35,m.red,o,[0.05,0.02,0]);box(0.16,0.04,0.5,m.red,o,[-0.5,0.05,0]);box(0.18,0.28,0.04,m.red,o,[-0.52,0.17,0]);const p=grp(o,0.64,0,0);box(0.03,0.5,0.06,m.dark,p);for(let i=0;i<3;i++)box(0.09,0.07,0.31,X.sky,o,[0.2-i*0.17,0.05,0],null,false);part(cyl(0.03,0.5),m.grey,g,[0,0.25,0]);part(cyl(0.25,0.05),m.grey,g,[0,0.03,0]);return o;};
const hp=g=>{const b=grp(g,0,0.62,0);b.rotation.x=-0.12;box(0.6,1.1,0.09,m.dark,b);box(0.52,0.95,0.02,biruL,b,[0,0.01,0.05],null,false);box(0.6,0.06,0.4,m.grey,g,[0,0.03,-0.02]);};
const PN={
  roda(g){roda(g,0,0.55,0,0.48);box(0.7,0.1,0.4,m.wood,g,[0,0.05,0]);},
  kertas(g){for(let i=0;i<4;i++)box(0.75,0.035,0.95,i%2?m.white:krem,g,[0,0.04+i*0.04,0],[0,i*0.12-0.15,0]);const r=grp(g,0.05,0.27,0.1,0.3);part(cyl(0.09,0.85),m.white,r,null,[0,0,PI/2]);box(0.09,0.19,0.19,m.red,r,null,null,false);},
  cetak(g){box(1.0,0.14,0.7,m.woodD,g,[0,0.3,0]);for(const x of [-0.42,0.42]){box(0.1,1.2,0.14,m.wood,g,[x,0.6,-0.1]);box(0.12,0.3,0.6,m.woodD,g,[x,0.15,0]);}box(1.0,0.14,0.16,m.wood,g,[0,1.15,-0.1]);part(cyl(0.06,0.5),steel,g,[0,0.88,-0.1]);box(0.6,0.07,0.45,m.dark,g,[0,0.62,0]);box(0.5,0.02,0.4,m.white,g,[0,0.39,0.05],null,false);box(0.55,0.05,0.05,steel,g,[0.15,0.9,0.05]);},
  uap(g){part(cyl(0.3,0.95),m.dark,g,[0.1,0.5,0],[0,0,PI/2]);part(cyl(0.1,0.42,0.07),m.dark,g,[0.42,0.95,0]);box(0.42,0.62,0.6,m.red,g,[-0.45,0.62,0]);box(0.5,0.06,0.68,m.dark,g,[-0.45,0.96,0]);for(const z of [-0.28,0.28]){roda(g,-0.42,0.22,z,0.2,m.red);roda(g,0.05,0.18,z,0.16,m.red);roda(g,0.42,0.18,z,0.16,m.red);}for(const [x,y,r] of [[0.46,1.25,0.11],[0.32,1.42,0.15]])part(ball(r,16,12),m.white,g,[x,y,0],null,false);},
  lampu(g){bohlam(g);},pesawat(g){pesawat(g);},
  komputer(g){box(0.95,0.68,0.1,m.dark,g,[0,0.62,-0.15]);box(0.84,0.57,0.02,biruL,g,[0,0.62,-0.09],null,false);for(let i=0;i<3;i++)box(0.4-i*0.09,0.05,0.01,m.blue,g,[-0.15-i*0.045,0.76-i*0.13,-0.075],null,false);box(0.1,0.2,0.1,m.dark,g,[0,0.2,-0.15]);box(0.45,0.05,0.3,m.dark,g,[0,0.08,-0.12]);box(0.85,0.05,0.3,m.grey,g,[0,0.04,0.33]);for(let r=0;r<2;r++)for(let i=0;i<7;i++)box(0.08,0.02,0.08,m.white,g,[-0.33+i*0.11,0.075,0.27+r*0.11],null,false);},
  ponsel(g){hp(g);},
  mobil(g){box(1.15,0.28,0.58,m.blue,g,[0,0.3,0]);box(0.62,0.27,0.5,X.sky,g,[-0.05,0.56,0]);box(0.64,0.05,0.52,m.blue,g,[-0.05,0.7,0]);for(const x of [-0.35,0.35])for(const z of [-0.28,0.28]){part(cyl(0.15,0.1),m.dark,g,[x,0.16,z],[PI/2,0,0]);part(cyl(0.07,0.11),steel,g,[x,0.16,z],[PI/2,0,0],false);}for(const z of [-0.18,0.18])box(0.02,0.09,0.12,m.yellow,g,[0.58,0.34,z],null,false);},
  kalkulator(g){const b=grp(g,0,0.55,0);b.rotation.x=-0.3;box(0.72,0.98,0.1,m.dark,b);box(0.58,0.2,0.02,m.green,b,[0,0.32,0.055],null,false);for(let r=0;r<4;r++)for(let c=0;c<4;c++)box(0.11,0.1,0.04,c===3?m.orange:m.white,b,[-0.22+c*0.147,0.1-r*0.145,0.06],null,false);box(0.5,0.05,0.4,m.grey,g,[0,0.03,-0.1]);},
  kipasangin(g){part(cyl(0.26,0.06),m.grey,g,[0,0.03,0]);part(cyl(0.035,0.6),m.grey,g,[0,0.33,0]);const k=grp(g,0,0.82,0.08);ring(k,0.4,0.025,m.grey);for(let i=0;i<3;i++)part(ell(0.11,0.19,0.02),m.teal,k,[Math.sin(i*2.094)*0.19,Math.cos(i*2.094)*0.19,0],[0,0,-i*2.094]);part(cyl(0.07,0.2),m.white,k,[0,0,-0.03],[PI/2,0,0]);}
};
const DL={
  lilin(g){part(cyl(0.34,0.06),m.gold,g,[0,0.04,0]);part(cyl(0.13,0.65),m.white,g,[0,0.4,0]);part(cyl(0.012,0.1),m.dark,g,[0,0.77,0]);part(ell(0.075,0.15,0.075),nyala,g,[0,0.93,0],null,false);},
  surat(g){box(1.0,0.66,0.05,krem,g,[0,0.45,0],[-0.25,0,0]);const t=new THREE.Shape();t.moveTo(-0.48,0.31);t.lineTo(0.48,0.31);t.lineTo(0,-0.05);t.closePath();part(new THREE.ExtrudeGeometry(t,{depth:0.02,bevelEnabled:false}),m.white,g,[0,0.45,0.03],[-0.25,0,0]);part(cyl(0.07,0.03),m.red,g,[0,0.43,0.07],[PI/2-0.25,0,0]);},
  gerobak(g){box(0.95,0.1,0.65,m.wood,g,[0,0.5,0]);for(const z of [-0.3,0.3])box(0.95,0.25,0.05,m.woodD,g,[0,0.65,z]);for(const x of [-0.45,0.45])box(0.05,0.25,0.6,m.woodD,g,[x,0.65,0]);for(const z of [-0.4,0.4])roda(g,-0.05,0.34,z,0.3);for(const z of [-0.2,0.2])box(0.75,0.05,0.05,m.wood,g,[0.75,0.42,z],[0,0,-0.25]);},
  sempoa(g){for(const x of [-0.5,0.5])box(0.07,0.95,0.14,m.woodD,g,[x,0.5,0]);for(const y of [0.06,0.95])box(1.07,0.07,0.14,m.woodD,g,[0,y,0]);[m.red,m.yellow,m.blue,m.green].forEach((c,r)=>{part(cyl(0.012,1.0),steel,g,[0,0.24+r*0.18,0],[0,0,PI/2]);for(let i=0;i<5;i++)part(ell(0.055,0.075,0.075),c,g,[-0.38+i*0.115+(i>=3-r%3?0.24:0),0.24+r*0.18,0]);});},
  kipas(g){const o=grp(g,0,0.2,0);for(let i=0;i<9;i++){const a=-1.2+i*0.3,k=grp(o,0,0,0);k.rotation.z=a;box(0.2,0.75,0.02,i%2?m.pink:m.white,k,[0,0.5,i*0.004]);box(0.02,0.86,0.03,m.woodD,k,[0,0.43,i*0.004]);}part(ball(0.06,14,10),m.gold,o,[0,0,0.05]);part(cyl(0.3,0.06),m.woodD,g,[0,0.03,0]);}
};
const AL={
  perekat(g){box(1.05,0.05,0.42,m.dark,g,[0,0.05,0.12],[0,0.1,0]);for(let i=0;i<6;i++)for(let j=0;j<3;j++)ring(g,0.035,0.01,m.grey,[-0.4+i*0.15,0.09,0.02+j*0.11],null,PI);const u=grp(g,-0.1,0.42,-0.05);u.rotation.z=0.7;box(1.0,0.05,0.42,m.blue,u,[0.1,0.05,0]);for(let i=0;i<6;i++)for(let j=0;j<3;j++)part(cyl(0.008,0.07),m.white,u,[-0.25+i*0.15,0,-0.11+j*0.11],null,false);},
  terbang(g){pesawat(g);},
  keretacepat(g){const o=grp(g,0,0.3,0);box(0.9,0.42,0.5,m.white,o,[-0.3,0.1,0]);part(cone(0.27,0.75,30),m.white,o,[0.5,0.07,0],[0,0,-PI/2]).scale.set(0.78,1,0.95);box(0.92,0.08,0.51,m.blue,o,[-0.3,0.03,0],null,false);for(let i=0;i<4;i++)box(0.13,0.12,0.51,m.dark,o,[-0.62+i*0.2,0.18,0],null,false);for(const z of [-0.2,0.2])box(1.7,0.05,0.06,steel,g,[0,0.04,z]);},
  sirip(g){for(const s of [-1,1]){const o=grp(g,s*0.28,0.08,0,s*0.1);part(ell(0.13,0.11,0.2),m.dark,o,[0,0.08,-0.35]);const t=new THREE.Shape();t.moveTo(-0.1,-0.3);t.lineTo(0.1,-0.3);t.lineTo(0.24,0.5);t.lineTo(-0.24,0.5);t.closePath();part(new THREE.ExtrudeGeometry(t,{depth:0.04,bevelEnabled:false}),m.yellow,o,[0,0.06,0.05],[PI/2,0,0]);for(const x of [-0.1,0,0.1])box(0.025,0.03,0.6,m.orange,o,[x,0.075,0.22],[0,x*0.8,0],false);}},
  panel(g){const o=grp(g,0,0.55,0);o.rotation.x=-0.35;for(let r=-2;r<3;r++)for(let c=-2;c<3;c++){const x=c*0.21+(r%2?0.105:0),y=r*0.182;if(Math.abs(x)>0.5)continue;part(new THREE.CylinderGeometry(0.12,0.12,0.14,6,1,true),m.gold,o,[x,y,0],[PI/2,0,0]).material.side=THREE.DoubleSide;}box(1.1,1.0,0.03,steel,o,[0,0,-0.09]);box(0.5,0.05,0.4,m.grey,g,[0,0.03,-0.1]);}
};
const gajah=g=>{part(ell(0.42,0.3,0.27),m.grey,g,[0,0.5,0]);part(ball(0.2),m.grey,g,[0.46,0.6,0]);for(const x of [-0.24,0.2])for(const z of [-0.14,0.14])part(cyl(0.085,0.3),m.grey,g,[x,0.15,z]);for(const z of [-0.19,0.19])part(ell(0.05,0.17,0.13),m.grey,g,[0.4,0.6,z],[0,z*2,0]);part(cyl(0.055,0.34,0.035),m.grey,g,[0.64,0.42,0],[0,0,0.25]);box(0.42,0.05,0.56,m.red,g,[0,0.78,0]);for(const x of [-0.16,0.16])for(const z of [-0.16,0.16])part(cyl(0.02,0.4),m.gold,g,[x,1.0,z]);part(cone(0.3,0.24,20),m.gold,g,[0,1.31,0]);part(cyl(0.13,0.04),m.white,g,[0,1.02,0.15],[PI/2,0,0]);box(0.015,0.09,0.02,m.dark,g,[0,1.05,0.18],null,false);};
const KR={
  aljabar(g){box(1.15,0.75,0.06,m.woodD,g,[0,0.6,0],[-0.12,0,0]);const t=K.canvasTex(256,160,x=>{x.fillStyle='#23624a';x.fillRect(0,0,256,160);x.fillStyle='#fff';x.font='900 58px Nunito, sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('x + 2 = 5',128,84);});const p=new THREE.Mesh(new THREE.PlaneGeometry(1.05,0.66),new THREE.MeshBasicMaterial({map:t}));p.position.set(0,0.6,0.037);p.rotation.x=-0.12;g.add(p);box(0.6,0.05,0.4,m.wood,g,[0,0.03,-0.05]);},
  kamera(g){box(0.7,0.55,0.55,m.woodD,g,[-0.15,0.35,0]);part(cyl(0.05,0.02),m.dark,g,[0.21,0.35,0],[0,0,PI/2],false);const s=part(cone(0.24,0.62,24),glow(0xffe28a,0.45),g,[0.5,0.35,0],[0,0,PI/2],false);s.renderOrder=2;box(0.72,0.06,0.57,m.wood,g,[-0.15,0.65,0]);part(cyl(0.07,0.4),m.leaf,g,[0.82,0.2,0]);part(ball(0.17),m.leaf,g,[0.82,0.5,0]);},
  jam(g){gajah(g);},
  obat(g){const b=grp(g,-0.15,0.05,0,0.25);box(0.75,0.16,0.95,m.green,b,[0,0.08,0]);box(0.73,0.12,0.92,m.white,b,[0.03,0.08,0],null,false);box(0.28,0.02,0.09,m.white,b,[0,0.17,0],null,false);box(0.09,0.02,0.28,m.white,b,[0,0.17,0],null,false);part(lathe([[0,0],[0.17,0],[0.18,0.3],[0.08,0.42],[0.08,0.5],[0,0.5]],24),M(0xb46a2a,{opacity:0.8}),g,[0.48,0.02,0.2]);part(cyl(0.07,0.1),m.wood,g,[0.48,0.55,0.2]);},
  pesawat(g){pesawat(g);},
  telepon(g){box(0.5,0.08,0.42,m.woodD,g,[0,0.04,0]);part(cyl(0.05,0.75),m.dark,g,[0,0.44,0]);part(cone(0.16,0.24,24),m.gold,g,[0,0.86,0.13],[-PI/2,0,0]);const k=grp(g,-0.28,0.6,0.02);part(cyl(0.06,0.32,0.09),m.dark,k);ring(g,0.17,0.015,m.dark,[-0.15,0.4,0.02],[0,0,2.8],PI);},
  lampu(g){bohlam(g);},kertas(g){PN.kertas(g);}
};
const TK={
  habibie(g){const o=pesawat(g,1.05);for(const z of [-0.38,0.38]){part(ell(0.17,0.065,0.065),m.white,o,[0.12,-0.02,z]);box(0.02,0.32,0.04,m.dark,o,[0.3,-0.02,z]);}},
  curie(g){box(0.7,0.08,0.3,m.wood,g,[0,0.05,0]);[0x7dffb0,0x8fd0ff,0x7dffb0].forEach((c,i)=>{const x=-0.22+i*0.22;part(cyl(0.075,0.7),kristal,g,[x,0.45,0]);part(cyl(0.055,0.25+i*0.08),glow(c),g,[x,0.24+i*0.04,0],null,false);});box(0.7,0.05,0.2,m.wood,g,[0,0.62,0]);},
  fatimah(g){box(1.1,0.55,0.7,X.cream,g,[0,0.28,0]);box(0.3,1.15,0.3,X.cream,g,[-0.42,0.58,-0.1]);box(0.36,0.06,0.36,m.green,g,[-0.42,1.17,-0.1]);part(ball(0.07,14,10),m.gold,g,[-0.42,1.27,-0.1]);part(cone(0.36,0.24,4),m.green,g,[0.22,0.67,0],[0,PI/4,0]);for(const x of [-0.1,0.18,0.44]){box(0.17,0.26,0.02,m.dark,g,[x,0.15,0.355],null,false);part(cyl(0.085,0.02),m.dark,g,[x,0.28,0.355],[PI/2,0,0],false);}},
  maryam(g){const o=grp(g,0,0.6,0);part(cyl(0.45,0.06,0.45,44),m.gold,o,null,[PI/2,0,0]);ring(o,0.4,0.02,m.woodD,[0,0,0.035]);ring(o,0.23,0.015,m.woodD,[0.05,0.06,0.035]);for(let i=0;i<12;i++)box(0.02,0.06,0.01,m.woodD,o,[Math.sin(i*PI/6)*0.34,Math.cos(i*PI/6)*0.34,0.035],[0,0,-i*PI/6],false);box(0.72,0.05,0.02,m.woodD,o,[0,0,0.05],[0,0,0.6]);ring(o,0.07,0.02,m.gold,[0,0.52,0]);part(cyl(0.22,0.1),m.woodD,g,[0,0.05,0]);},
  pasteur(g){part(lathe([[0,0],[0.24,0],[0.25,0.55],[0.11,0.78],[0.11,0.95],[0,0.95]],28),kristal,g,[-0.15,0.03,0]);part(cyl(0.21,0.48),m.white,g,[-0.15,0.3,0]);part(cyl(0.12,0.1),m.red,g,[-0.15,1.02,0]);const t=grp(g,0.42,0.1,0.1);part(cyl(0.035,0.7),m.white,t,[0,0.4,0]);part(cyl(0.02,0.42),m.red,t,[0,0.26,0.025],null,false);part(ball(0.075),m.red,t,[0,0.06,0]);},
  gutenberg(g){PN.cetak(g);}
};
const SK={
  gagal(g){bohlam(grp(g,0.25,0,0));const p=grp(g,-0.5,0.3,0.25);p.scale.setScalar(0.62);part(ball(0.26),kristal,p,[0,0.1,0]);box(0.4,0.07,0.05,m.red,p,[0,0.15,0.3],[0,0,PI/4],false);box(0.4,0.07,0.05,m.red,p,[0,0.15,0.3],[0,0,-PI/4],false);},
  ide(g){box(0.85,0.04,0.65,m.white,g,[0,0.05,0.1],[0,0.15,0]);for(let i=0;i<3;i++)box(0.5,0.01,0.03,m.blue,g,[0,0.075,-0.05+i*0.14],[0,0.15,0],false);const b=grp(g,0,0.3,-0.25);b.scale.setScalar(0.75);bohlam(b);},
  tanya(g){part(new THREE.TorusGeometry(0.22,0.075,12,30,PI*1.35),m.purple,g,[0,1.0,0],[0,0,-PI*0.42]);part(cyl(0.075,0.22),m.purple,g,[0.02,0.66,0]);part(ball(0.1),m.purple,g,[0.02,0.36,0]);part(cyl(0.35,0.08),m.white,g,[0,0.05,0]);},
  aman(g){for(const s of [-1,1]){ring(g,0.22,0.045,m.blue,[s*0.27,0.6,0.1]);part(cyl(0.2,0.02),kristal,g,[s*0.27,0.6,0.1],[PI/2,0,0],false);box(0.05,0.05,0.5,m.blue,g,[s*0.5,0.62,-0.15]);}box(0.12,0.05,0.05,m.blue,g,[0,0.62,0.1]);box(0.9,0.3,0.5,m.wood,g,[0,0.15,-0.05]);}
};
const BH={
  bambu(g){for(const [y,r] of [[0.1,0.35],[0.24,-0.35]]){const o=grp(g,0,y,0,r);part(cyl(0.06,1.2),m.leaf,o,null,[0,0,PI/2]);for(const x of [-0.35,0,0.35])part(cyl(0.07,0.04),m.green,o,[x,0,0],[0,0,PI/2],false);}},
  kertas(g){box(0.9,0.03,0.9,m.yellow,g,[0,0.05,0],[0,0.2,0]);box(0.8,0.03,0.8,m.red,g,[0.05,0.09,0.03],[0,-0.1,0]);},
  benang(g){part(cyl(0.3,0.08),m.woodD,g,[0,0.05,0]);part(cyl(0.22,0.5),m.white,g,[0,0.34,0]);for(let i=0;i<5;i++)ring(g,0.22,0.014,m.grey,[0,0.16+i*0.09,0],[PI/2,0,0]);part(cyl(0.3,0.08),m.woodD,g,[0,0.63,0]);},
  baterai(g){for(const [x,z] of [[-0.22,0],[0.24,0.12]]){part(cyl(0.18,0.7),m.dark,g,[x,0.37,z]);part(cyl(0.183,0.24),m.gold,g,[x,0.61,z]);part(cyl(0.07,0.06),steel,g,[x,0.76,z]);}},
  bohlam(g){bohlam(g,false);},
  kabel(g){for(let i=0;i<3;i++)ring(g,0.32-i*0.03,0.035,[m.red,m.dark,m.red][i],[0,0.06+i*0.07,0],[PI/2,0,0]);part(cyl(0.035,0.35),m.red,g,[0.42,0.1,0.18],[0.3,0,PI/2-0.3]);part(cyl(0.02,0.1),m.gold,g,[0.62,0.16,0.24],[0.3,0,PI/2-0.3]);},
  cermin(g){for(const [x,r] of [[-0.25,0.3],[0.28,-0.3]]){const o=grp(g,x,0.45,0,r);o.rotation.x=-0.2;box(0.48,0.72,0.05,steel,o);box(0.4,0.64,0.02,biruL,o,[0,0,0.03],null,false);box(0.05,0.5,0.01,m.white,o,[-0.08,0,0.042],[0,0,-0.4],false);}},
  kardus(g){const b=P.carton(0.9,0.6,0.7);g.add(b);},
  selotip(g){ring(g,0.27,0.09,m.yellow,[0,0.38,0]);ring(g,0.2,0.05,m.card,[0,0.38,0]);box(0.35,0.02,0.16,m.yellow,g,[0.32,0.05,0]);},
  batu(g){part(ell(0.42,0.27,0.33),m.grey,g,[0,0.25,0]);part(ell(0.18,0.13,0.16),X.stone,g,[0.42,0.12,0.2]);},
  sendok(g){part(ell(0.2,0.05,0.28),steel,g,[0,0.12,0.35]);box(0.07,0.04,0.75,steel,g,[0,0.13,-0.25],[0.08,0,0]);},
  daun(g){for(const [x,z,r] of [[-0.2,0,0.5],[0.22,0.15,-0.6]])part(ell(0.2,0.025,0.4),m.leaf,g,[x,0.08,z],[0.1,r,0]);},
  esbatu(g){for(const [x,y,z] of [[-0.24,0.2,0],[0.24,0.2,0.1],[0.02,0.58,0.03]])box(0.38,0.38,0.38,kristal,g,[x,y,z],[0,x,0]);}
};
const JD={
  layang(g){const o=grp(g,0,0.85,0);o.rotation.set(-0.15,0,0.2);box(0.8,0.8,0.02,m.red,o,null,[0,0,PI/4]);box(0.4,0.4,0.024,m.yellow,o,null,[0,0,PI/4],false);box(1.1,0.03,0.03,m.leaf,o,[0,0,0.02]);box(0.03,1.1,0.03,m.leaf,o,[0,0,0.02]);for(let i=0;i<4;i++)box(0.16,0.07,0.02,i%2?m.yellow:m.blue,g,[0.14+Math.sin(i)*0.08,0.22-i*0.02,0.05+i*0.14]);},
  senter(g){const o=grp(g,-0.25,0.32,0);part(cyl(0.14,0.7),m.blue,o,null,[0,0,PI/2]);part(cyl(0.25,0.22,0.15),m.dark,o,[0.44,0,0],[0,0,-PI/2]);const s=part(new THREE.ConeGeometry(0.5,0.9,28,1,true),glow(0xffe28a,0.5),o,[1.0,0,0],[0,0,PI/2],false);s.renderOrder=2;box(0.13,0.05,0.09,m.red,o,[0,0.15,0]);},
  periskop(g){box(0.32,1.1,0.32,m.card,g,[0,0.55,0]);box(0.34,0.3,0.3,m.card,g,[0.2,0.98,0]);box(0.34,0.3,0.3,m.card,g,[-0.2,0.15,0]);box(0.01,0.22,0.22,biruL,g,[0.375,0.98,0],null,false);box(0.01,0.22,0.22,biruL,g,[-0.375,0.15,0],null,false);box(0.33,0.05,0.33,m.yellow,g,[0,0.55,0],null,false);}
};
const LK={
  masalah(g){SK.tanya(g);},
  gambar(g){box(0.95,0.04,0.75,m.blue,g,[0,0.05,0]);box(0.4,0.012,0.03,m.white,g,[-0.1,0.08,-0.15],null,false);box(0.4,0.012,0.03,m.white,g,[-0.1,0.08,0.15],null,false);for(const x of [-0.3,0.1])box(0.03,0.012,0.33,m.white,g,[x,0.08,0],null,false);const p=grp(g,0.32,0.16,0.1,0.5);part(cyl(0.05,0.7,0.05,6),m.yellow,p,null,[PI/2,0,0]);part(cone(0.05,0.13,6),krem,p,[0,0,0.41],[PI/2,0,0]);},
  buat(g){const h=grp(g,-0.15,0.4,0.1);h.rotation.z=0.5;box(0.08,0.75,0.08,m.wood,h);box(0.42,0.17,0.17,steel,h,[0,0.42,0]);for(const [x,y] of [[0.3,0.12],[0.55,0.12],[0.42,0.34]])box(0.22,0.2,0.3,[m.red,m.blue,m.yellow][Math.round(x*10)%3],g,[x,y,-0.1]);},
  uji(g){pesawat(g,0.8);for(let i=0;i<3;i++)box(0.25,0.03,0.03,X.sky,g,[-0.85,0.5+i*0.14,0],null,false);},
  perbaiki(g){const w=grp(g,0,0.5,0);w.rotation.z=-0.7;box(0.13,0.8,0.08,steel,w);ring(w,0.17,0.07,steel,[0,0.52,0],[0,0,PI*0.62+PI/2],PI*1.6);const s=part(cyl(0.18,0.12,0.18,6),m.gold,g,[0.45,0.15,0.2],[PI/2,0,0]);s.castShadow=true;}
};
const lipat=(mt,s=1)=>{const g=new THREE.Group(),f=(p,q,r)=>{const o=new THREE.BufferGeometry();o.setAttribute('position',new THREE.Float32BufferAttribute([...p,...q,...r,...p,...r,...q],3));o.computeVertexNormals();const k=new THREE.Mesh(o,mt);k.castShadow=true;g.add(k);};
  const a=[0.55,0,0];f(a,[-0.35,0.06,-0.4],[-0.35,0.02,-0.04]);f(a,[-0.35,0.06,0.4],[-0.35,0.02,0.04]);f(a,[-0.35,0.02,-0.04],[-0.35,-0.18,0]);f(a,[-0.35,0.02,0.04],[-0.35,-0.18,0]);g.scale.setScalar(s);return g;};

const waktu=()=>[L('Belum tepat. Mana yang paling sederhana dan sudah ada sejak dulu sekali?','Not quite. Which one is the simplest and has been around the longest?'),L('Belum tepat. Pikirkan kegunaannya. Benda mana yang melakukan tugas yang sama?','Not quite. Think about what it is for. Which one does the same job?'),L('Belum tepat. Perhatikan bentuk dan cara kerjanya, lalu ingat hewan atau tumbuhan yang mirip.','Not quite. Look at its shape and how it works, then think of an animal or plant like it.')];
const orang=()=>[L('Belum tepat. Baca lagi ceritanya dan cari kata kuncinya.','Not quite. Read the story again and look for the key words.'),L('Bukan tokoh itu. Coba ingat lagi siapa yang membuatnya.','Not that person. Try to remember who made it.'),L('Belum tepat. Penemu hebat tidak mudah menyerah dan selalu jujur.','Not quite. Great inventors do not give up easily and are always honest.')];
const bengkel=()=>[L('Bahan itu tidak dibutuhkan. Bayangkan cara membuat alatnya.','You do not need that. Imagine how the thing is made.'),L('Belum tepat. Penemu berpikir dulu, baru membuat, lalu mencoba.','Not quite. An inventor thinks first, then builds, then tests.'),L('Belum tepat. Jumlahkan semua lemparannya, jangan hanya melihat satu.','Not quite. Add up all the throws, do not look at just one.')];

K.addPack({
  units:[{id:'u24',premium:true,title:{id:'Penemu & Penemuan',en:'Inventors & Inventions'},color:CO,shade:SH}],
  episodes:[
  /* ---- time line ---- */
  {
    id:'pnm1',unit:'u24',no:61,says:waktu,
    title:{id:'Lorong Waktu Penemuan',en:'Inventions Through Time'},color:CO,shade:SH,icon:'search',
    blurb:{id:'Di lab: urutkan penemuan dari yang tertua, temukan penggantinya, dan cari ide dari alam',en:'In the lab: put inventions in order, find what replaced them and spot ideas from nature'},time:230,max:390,
    goal:{id:'Ayo menjelajahi waktu! Urutkan penemuan dari yang paling tua, cari benda modern penggantinya, lalu tebak ide yang datang dari alam.',
          en:'Let us travel through time! Put the inventions in order from the oldest, find what we use today instead, then guess which ideas came from nature.'},
    how:{id:'Ketuk penemuan dari yang tertua · ketuk benda penggantinya · pilih asal idenya · salah mengurangi 15 poin',en:'Tap the inventions from the oldest · tap what replaced it · choose where the idea came from · a mistake costs 15 points'},
    build(G,R){
      const U=T.lab(R),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Pak Guru: "Setiap benda di sekitarmu pernah menjadi ide di kepala seseorang!"','Teacher: "Everything around you was once an idea in somebody\'s head!"'));
      G.task('garis',L('Urutkan 3 garis waktu','Put 3 time lines in order'),12,8);
      G.task('dulu',L('Temukan 4 benda pengganti','Find 4 things that took over'),4,20);
      G.task('alam',L('Tebak 4 ide dari alam','Guess 4 ideas from nature'),4,20);
      const card=U.card('');let now=null;const me=player(U,tl?-1.8:-2.9,-1.7,0.5);kid(U,'guruL',tl?1.8:2.9,-1.8,-0.5);
      const NP={roda:L('Roda','Wheel'),kertas:L('Kertas','Paper'),cetak:L('Mesin cetak','Printing press'),uap:L('Mesin uap','Steam engine'),lampu:L('Lampu pijar','Light bulb'),pesawat:L('Pesawat terbang','Aeroplane'),komputer:L('Komputer','Computer'),ponsel:L('Telepon genggam','Mobile phone'),mobil:L('Mobil','Car'),kalkulator:L('Kalkulator','Calculator'),kipasangin:L('Kipas angin','Electric fan')};
      const th=y=>y<0?L(`sekitar ${-y} SM`,`around ${-y} BC`):L(`sekitar tahun ${y}`,`around the year ${y}`);
      const gs=penemu.garis();
      const p1=i=>{if(i===3){q2.show();return;}card.title(L(`Garis waktu ${i+1} dari 3`,`Time line ${i+1} of 3`));card.set(para(L('Ketuk keempat penemuan dari yang paling tua sampai yang paling baru.','Tap the four inventions from the oldest to the newest.'),'margin:0'));card.fold(false);
        urut(U,G,{ids:gs[i],nama:NP,model:PN,task:'garis',hint:()=>waktu()[0],color:CO,next:()=>{card.set(`<ul>${gs[i].map((id,j)=>`<li class="ok"><b>${j+1}</b><span>${esc(NP[id])}: ${esc(th(penemu.TAHUN[id]))}</span></li>`).join('')}</ul>`);U.after(3200,()=>p1(i+1));}});};
      /* part 2: the old thing stands at the back */
      const QD={lilin:L('Dulu orang memakai lilin supaya malam tidak gelap. Sekarang kita memakai apa?','People used candles so the night was not dark. What do we use now?'),surat:L('Dulu kabar dikirim lewat surat berhari-hari. Sekarang kita memakai apa?','News used to travel for days in a letter. What do we use now?'),gerobak:L('Dulu orang bepergian dengan gerobak yang ditarik hewan. Sekarang kita memakai apa?','People used to travel in carts pulled by animals. What do we use now?'),sempoa:L('Dulu pedagang berhitung dengan sempoa. Sekarang mereka memakai apa?','Shopkeepers used to count with an abacus. What do they use now?'),kipas:L('Dulu orang mengipasi diri dengan tangan saat panas. Sekarang kita memakai apa?','People used to fan themselves by hand when it was hot. What do we use now?')};
      const q2=tunjuk(U,G,card,{list:penemu.dulu(),model:PN,nama:NP,task:'dulu',color:CO,title:i=>L(`Dulu dan sekarang ${i+1} dari 4`,`Then and now ${i+1} of 4`),hint:()=>waktu()[1],body:q=>para(QD[q.d],'margin:0'),z:tl?0.7:0.6,
        show:(q,keep)=>{const g=keep(panggung(U,0,tl?-0.7:-0.75,0.75)),h=grp(g,0,0.08,0,-0.2);DL[q.d](h);h.scale.setScalar(1.05);U.hop(h,0.2);},next:()=>q3.show()});
      /* part 3 */
      const NA={biji:L('Biji berduri yang menempel di bulu hewan','Prickly seeds that stick to animal fur'),burung:L('Burung yang terbang dengan sayapnya','Birds that fly with their wings'),paruh:L('Paruh burung raja udang yang runcing','The pointed beak of a kingfisher'),katak:L('Kaki katak yang berselaput','The webbed feet of a frog'),lebah:L('Sarang lebah yang ringan dan kuat','A honeycomb: light and strong')};
      const QA={perekat:L('Perekat kain ini mudah ditempel dan dilepas. Idenya dari mana?','This fabric fastener sticks and comes off easily. Where did the idea come from?'),terbang:L('Pesawat bisa melayang di udara. Idenya dari mana?','An aeroplane can glide through the air. Where did the idea come from?'),keretacepat:L('Kereta cepat ini berhidung panjang supaya tidak berisik. Idenya dari mana?','This fast train has a long nose so that it is quiet. Where did the idea come from?'),sirip:L('Sirip selam membuat perenang melaju. Idenya dari mana?','Swim fins push a swimmer forward. Where did the idea come from?'),panel:L('Papan ini ringan, tetapi tidak mudah patah. Idenya dari mana?','This board is light but hard to break. Where did the idea come from?')};
      const q3=quiz(U,G,card,{list:penemu.alam().map(q=>({id:q.id,opsi:q.opsi.map(x=>NA[x])})),task:'alam',title:i=>L(`Ide dari alam ${i+1} dari 4`,`Ideas from nature ${i+1} of 4`),hint:()=>waktu()[2],body:q=>para(QA[q.id],'margin:0'),show:q=>{if(now)gone(U,now);now=panggung(U,0,0.6,1.05);const h=grp(now,0,0.08,0,-0.25);AL[q.id](h);h.scale.setScalar(1.25);U.hop(h,0.2);},pos:()=>V(0,2,0.6),next:()=>wave(U,me)});
      p1(0);
    }
  },
  /* ---- people ---- */
  {
    id:'pnm2',unit:'u24',no:62,says:orang,
    title:{id:'Tokoh di Balik Penemuan',en:'The People Behind Inventions'},color:CO,shade:SH,icon:'people',
    blurb:{id:'Di perpustakaan: cocokkan tokoh dengan karyanya, tebak siapa dia, dan tiru sikap penemu',en:'In the library: match people with their work, guess who it is and learn to think like an inventor'},time:230,max:390,
    goal:{id:'Penemu datang dari seluruh dunia! Baca ceritanya, cari karyanya, tebak tokohnya, lalu tiru sikap hebat mereka.',
          en:'Inventors come from all over the world! Read their stories, find their work, guess who they are, then learn from what they did.'},
    how:{id:'Baca cerita, lalu ketuk karyanya · pilih nama tokohnya · pilih sikap seorang penemu · salah mengurangi 15 poin',en:'Read the story, then tap the work · choose the person\'s name · choose what an inventor would do · a mistake costs 15 points'},
    build(G,R){
      const U=T.perpus(R),tl=tall();U.view(tl?2.4:3.4,0.6,1.9);
      G.say(L('Bu Guru: "Ilmuwan muslim, Asia, Eropa, dan Indonesia sama-sama membuat dunia lebih maju!"','Teacher: "Muslim, Asian, European and Indonesian scientists have all moved the world forward!"'));
      G.task('karya',L('Temukan karya 5 tokoh','Find the work of 5 people'),5,20);
      G.task('tokoh',L('Tebak 4 tokoh','Guess 4 people'),4,20);
      G.task('sikap',L('Pilih 3 sikap penemu','Think like an inventor 3 times'),3,24);
      const card=U.card('');let now=null;const me=player(U,tl?-1.8:-2.9,-1.7,0.5);kid(U,'guruP',tl?1.8:2.9,-1.8,-0.5);
      const NK={aljabar:L('Aljabar','Algebra'),kamera:L('Kotak kamera','Camera box'),jam:L('Jam gajah','Elephant clock'),obat:L('Buku kedokteran','Medical book'),pesawat:L('Pesawat terbang','Aeroplane'),telepon:L('Telepon','Telephone'),lampu:L('Lampu pijar','Light bulb'),kertas:L('Kertas','Paper')};
      const NT={khawarizmi:'Al-Khwarizmi',haytham:L('Ibnu al-Haytham','Ibn al-Haytham'),jazari:'Al-Jazari',sina:L('Ibnu Sina','Ibn Sina'),wright:L('Wright bersaudara','The Wright brothers'),bell:'Alexander Graham Bell',edison:'Thomas Edison',cailun:'Cai Lun',habibie:'B.J. Habibie',curie:'Marie Curie',fatimah:L('Fatimah al-Fihri','Fatima al-Fihri'),maryam:'Maryam al-Asturlabi',pasteur:'Louis Pasteur',gutenberg:'Johannes Gutenberg'};
      const CR={khawarizmi:L('Aku ahli matematika di Baghdad. Bukuku mengajarkan cara mencari angka yang belum diketahui.','I was a mathematician in Baghdad. My book teaches how to find a number you do not know yet.'),haytham:L('Aku meneliti cahaya. Lewat lubang kecil di kotak gelap, gambar benda muncul terbalik!','I studied light. Through a small hole in a dark box, things appear upside down!'),jazari:L('Aku insinyur yang membuat mesin air dan penunjuk waktu berbentuk hewan besar.','I was an engineer. I built water machines and a big animal that tells the time.'),sina:L('Aku dokter. Bukuku dipakai belajar para dokter selama ratusan tahun.','I was a doctor. Other doctors studied my book for hundreds of years.'),wright:L('Kami dua bersaudara pemilik bengkel sepeda. Kami ingin manusia bisa terbang.','We were two brothers with a bicycle shop. We wanted people to fly.'),bell:L('Aku mengajar anak-anak tuli. Aku ingin suara bisa dikirim lewat kabel.','I taught deaf children. I wanted to send a voice through a wire.'),edison:L('Timku mencoba ribuan bahan sampai kawat kecil di dalam kaca bisa menyala lama.','My team tried thousands of materials until a tiny wire inside glass kept glowing.'),cailun:L('Dulu orang menulis di bambu yang berat. Aku membuat lembaran ringan dari kulit kayu dan kain bekas.','People used to write on heavy bamboo. I made light sheets from bark and old cloth.')};
      const q1=tunjuk(U,G,card,{list:penemu.karya(),model:KR,nama:NK,task:'karya',color:CO,title:i=>L(`Cari karyanya ${i+1} dari 5`,`Find the work ${i+1} of 5`),hint:()=>orang()[0],body:q=>big(NT[q.id],18)+para(CR[q.id],'margin:0'),next:()=>q2.show()});
      const CT={habibie:L('Aku ahli pesawat dari Indonesia dan pernah menjadi presiden. Siapa aku?','I designed aircraft, I come from Indonesia and I was once its president. Who am I?'),curie:L('Aku meneliti zat yang memancarkan sinar dan meraih dua Hadiah Nobel. Siapa aku?','I studied materials that give off rays and won two Nobel Prizes. Who am I?'),fatimah:L('Aku mendirikan tempat belajar di Maroko yang masih ada sampai sekarang. Siapa aku?','I founded a place of learning in Morocco that still exists today. Who am I?'),maryam:L('Aku pembuat astrolab, alat untuk membaca letak bintang. Siapa aku?','I made astrolabes, tools for reading where the stars are. Who am I?'),pasteur:L('Aku menemukan bahwa kuman di minuman mati kalau dipanaskan. Siapa aku?','I found out that heating a drink kills the germs in it. Who am I?'),gutenberg:L('Mesin cetakku di Eropa membuat buku lebih cepat dibuat dan lebih murah. Siapa aku?','My printing press in Europe made books faster and cheaper to make. Who am I?')};
      const tampil=(f,id)=>{if(now)gone(U,now);now=panggung(U,0,0.6,1.05);const h=grp(now,0,0.08,0,-0.25);f[id](h);h.scale.setScalar(1.2);U.hop(h,0.2);};
      const q2=quiz(U,G,card,{list:penemu.tokoh().map(q=>({id:q.id,opsi:q.opsi.map(x=>NT[x])})),task:'tokoh',title:i=>L(`Siapa aku? ${i+1} dari 4`,`Who am I? ${i+1} of 4`),hint:()=>orang()[1],body:q=>para(CT[q.id],'margin:0'),show:q=>tampil(TK,q.id),pos:()=>V(0,2,0.6),next:()=>q3.show()});
      const QS={gagal:[L('Percobaanmu gagal tiga kali. Apa yang dilakukan seorang penemu?','Your experiment has failed three times. What would an inventor do?'),L('Mencari sebabnya, lalu mencoba lagi','Find out why, then try again'),L('Berhenti dan menyerah','Stop and give up'),L('Menyalahkan teman','Blame a friend')],
        ide:[L('Kamu memakai ide temanmu untuk membuat alat baru. Apa yang kamu lakukan?','You use your friend\'s idea to make something new. What do you do?'),L('Menyebut nama temanmu yang punya ide','Say that the idea was your friend\'s'),L('Mengaku itu idemu sendiri','Say it was your own idea'),L('Merahasiakannya','Keep it a secret')],
        tanya:[L('Kamu penasaran mengapa langit berwarna biru. Apa yang kamu lakukan?','You wonder why the sky is blue. What do you do?'),L('Bertanya dan mencari jawabannya di buku','Ask and look it up in a book'),L('Melupakannya saja','Just forget about it'),L('Mengarang jawabannya','Make up an answer')],
        aman:[L('Kamu akan membuat alat dengan gunting dan lem panas. Apa yang kamu lakukan dulu?','You are going to use scissors and hot glue. What do you do first?'),L('Meminta orang dewasa mendampingi','Ask a grown-up to help'),L('Mengerjakannya sendirian diam-diam','Do it alone in secret'),L('Bekerja secepat mungkin','Work as fast as you can')]};
      const q3=quiz(U,G,card,{list:penemu.sikap().map(id=>({id,opsi:QS[id].slice(1)})),task:'sikap',title:i=>L(`Sikap penemu ${i+1} dari 3`,`Like an inventor ${i+1} of 3`),hint:()=>orang()[2],body:q=>para(QS[q.id][0],'margin:0'),show:q=>tampil(SK,q.id),pos:()=>V(0,2,0.6),next:()=>wave(U,me)});
      q1.show();
    }
  },
  /* ---- the workshop ---- */
  {
    id:'pnm3',unit:'u24',no:63,says:bengkel,
    title:{id:'Bengkel Penemu Cilik',en:'Young Inventor\'s Workshop'},color:CO,shade:SH,icon:'trophy',
    blurb:{id:'Di lapangan: pilih bahan yang tepat, urutkan langkah penemu, dan uji pesawat kertas',en:'On the sports field: choose the right parts, put an inventor\'s steps in order and test paper planes'},time:220,max:340,
    goal:{id:'Sekarang giliranmu menjadi penemu! Pilih bahan yang tepat, susun langkah kerjanya, lalu uji pesawat kertas mana yang terbaik.',
          en:'Now it is your turn to be an inventor! Choose the right parts, put the steps in order, then test which paper plane is the best.'},
    how:{id:'Ketuk bahan yang dibutuhkan · ketuk langkah sesuai urutannya · ketuk pesawat dengan jumlah terjauh · salah mengurangi 15 poin',en:'Tap the parts you need · tap the steps in order · tap the plane with the longest total · a mistake costs 15 points'},
    build(G,R){
      const U=T.lapangan(R),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Pak Guru: "Tidak perlu alat mahal. Bahan sederhana pun bisa menjadi penemuan!"','Teacher: "You do not need expensive tools. Simple things can become an invention too!"'));
      G.task('bahan',L('Pilih 9 bahan yang tepat','Choose 9 right parts'),9,9);
      G.task('langkah',L('Urutkan 5 langkah penemu','Put 5 steps in order'),5,10);
      G.task('terbang',L('Temukan 3 pesawat terjauh','Find the 3 best planes'),3,26);
      const card=U.card('');let phase='',n=0;const kp=simpan(U),me=player(U,tl?-1.8:-2.9,-1.7,0.5);kid(U,'guruL',tl?1.8:2.9,-1.8,-0.5);
      const NB={bambu:L('Bilah bambu','Bamboo sticks'),kertas:L('Kertas','Paper'),benang:L('Benang','String'),baterai:L('Baterai','Batteries'),bohlam:L('Lampu kecil','Small bulb'),kabel:L('Kabel','Wire'),cermin:L('Dua cermin','Two mirrors'),kardus:L('Kardus','Cardboard'),selotip:L('Selotip','Sticky tape'),batu:L('Batu','Stones'),sendok:L('Sendok','Spoon'),daun:L('Daun','Leaves'),esbatu:L('Es batu','Ice cubes')};
      const NJ={layang:[L('Layang-layang','Kite'),L('Terbang ditiup angin.','It flies in the wind.')],senter:[L('Senter','Torch'),L('Menerangi jalan yang gelap.','It lights up a dark path.')],periskop:[L('Periskop','Periscope'),L('Melihat dari balik tembok yang tinggi.','It lets you look over a high wall.')]};
      const bs=penemu.bahan();
      const p1=i=>{if(i===3){p2();return;}const b=bs[i];card.title(L(`Pilih bahan ${i+1} dari 3`,`Choose the parts ${i+1} of 3`));card.set(big(NJ[b.id][0],20)+para(NJ[b.id][1],'text-align:center')+para(L('Ketuk 3 bahan yang dibutuhkan.','Tap the 3 parts you need.'),'margin:0'));card.fold(false);
        cari(U,G,{ids:b.ada,benar:id=>b.perlu.includes(id),nama:NB,model:BH,task:'bahan',color:CO,hint:()=>bengkel()[0],next:()=>{const g=panggung(U,0,0.6,1.05),h=grp(g,0,0.08,0,-0.25);JD[b.id](h);h.scale.setScalar(1.3);U.hop(h,0.4);K.sfx('find');U.after(2000,()=>{gone(U,g);p1(i+1);});}});};
      const NL={masalah:L('Temukan masalah','Find a problem'),gambar:L('Gambar idemu','Draw your idea'),buat:L('Buat contohnya','Build a model'),uji:L('Uji coba','Test it'),perbaiki:L('Perbaiki','Make it better')};
      function p2(){card.title(L('Langkah seorang penemu','An inventor\'s steps'));card.set(para(L('Apa yang dikerjakan lebih dulu? Ketuk kelima langkah sesuai urutannya.','What comes first? Tap the five steps in the right order.'),'margin:0'));card.fold(false);urut(U,G,{ids:penemu.LANGKAH,nama:NL,model:LK,task:'langkah',hint:()=>bengkel()[1],color:CO,next:p3});}
      /* part 3: three planes, a table of throws */
      const ts=penemu.terbang(),WP=[[m.red,'#d7262e',L('Merah','Red')],[m.blue,'#2f6ea8',L('Biru','Blue')],[m.yellow,'#b98a00',L('Kuning','Yellow')]],x0=tl?-1.7:-2.6,x1=tl?1.8:2.7;
      const tabel=ok=>`<ul>${ts[n].d.map((a,i)=>`<li class="${ok&&i===ts[n].i?'ok':''}"><b style="background:${WP[i][1]};color:#fff">${ok&&i===ts[n].i?'✓':''}</b><span>${esc(WP[i][2])}: <bdi>${a.join(' m + ')} m${ok?' = '+ts[n].t[i]+' m':''}</bdi></span></li>`).join('')}</ul>`;
      function p3(){phase='terbang';card.title(L(`Uji terbang ${n+1} dari 3`,`Test flight ${n+1} of 3`));card.set(tabel(false)+para(L('Ketuk pesawat yang jumlah jaraknya paling jauh.','Tap the plane whose throws add up to the most.'),'margin:8px 0 0'));card.fold(false);
        WP.forEach(([mt,c,t],i)=>{const g=kp.keep(put(U,new THREE.Group(),x0,0,-0.5+i*1.05)),p=lipat(mt,1.25);p.position.y=0.55;g.add(p);part(cyl(0.03,0.45),m.grey,g,[0,0.23,0]);part(cyl(0.3,0.05),m.white,g,[0,0.03,0]);touch(g,[1.7,1.2,1.0],[0,0.5,0]);g.userData.p=p;kp.keep(U.tag(g,t,{dy:0.95,color:c}));g.userData.tap=()=>coba(i,g);});}
      function coba(i,g){if(!G.running||phase!=='terbang')return;const w=V(g.position.x,1.6,g.position.z);if(i!==ts[n].i){U.wrong(G,15,w);G.say(bengkel()[2]);U.hop(g,0.08,240);return;}
        phase='';G.done('terbang',w);card.set(tabel(true));K.sfx('pick');const M0=Math.max(...ts[n].t);U.W.children.filter(o=>o.userData.p).forEach((o,j)=>{const p=o.userData.p,j0=(x1-x0)*ts[n].t[j]/M0;K.tween(1500,k=>{p.position.x=j0*k;p.position.y=0.55+Math.sin(k*PI)*0.9-k*0.4;p.rotation.z=Math.cos(k*PI)*0.35;}).then(()=>{if(U.alive())K.sfx('drop');});});
        n++;U.after(3000,()=>{kp.clear();if(n<3)p3();else wave(U,me);});}
      p1(0);
    }
  }]
});
})();
