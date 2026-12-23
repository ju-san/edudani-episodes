/* Episode pack: Unit "Profesi & Cita-cita" (prf1-prf3): who helps with what and with which tools, building a small town, dreams for later.
   Needs tempat.js listed before it in index.json. No job belongs to boys or to girls only: jobs are shown by their tools, never by a picture of a person.
   Everything is picked at random by K.profesi, plain data without 3D, checked by test/profesi.mjs. */
(function(){
const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};

const profesi={
  // --- a problem and who solves it ---
  BANTU:{keran:'ledeng',gigi:'doktergigi',kucing:'dokterhewan',api:'pemadam',mobil:'montir',listrik:'teknisi'},
  bantu:()=>shuffle(Object.keys(profesi.BANTU)).slice(0,5).map(id=>{const b=profesi.BANTU[id];return {id,opsi:[b,...shuffle(Object.values(profesi.BANTU).filter(x=>x!==b)).slice(0,2)]};}),
  // --- jobs and tools: every tool belongs to one job of the list ---
  ALAT:{petani:'cangkul',nelayan:'jala',koki:'wajan',penjahit:'mesinjahit',dokter:'stetoskop',arsitek:'denah',peneliti:'mikroskop',tukangkayu:'gergaji'},
  alat:()=>shuffle(Object.keys(profesi.ALAT)).slice(0,5).map(id=>{const b=profesi.ALAT[id];return {id,ids:[b,...shuffle(Object.values(profesi.ALAT).filter(x=>x!==b)).slice(0,3)]};}),
  NASI:['tanam','giling','antar','jual','masak'],
  // --- the town: 9 places, r 0 = back row, c 0 = left. Six buildings; every clue leaves exactly one empty place ---
  GEDUNG:['rumahsakit','sekolah','pasar','taman','pemadam','masjid','perpustakaan','bengkel'],
  // where a clue points to, or null; di: building on every place
  letak(k,di){const f=x=>di.indexOf(x);if(k[0]==='tempat')return k[1]*3+k[2];if(k[0]==='antara'){const a=f(k[1]),b=f(k[2]);return (a+b)/2;}
    const i=f(k[1]);return i+{kanan:1,kiri:-1,depan:3,belakang:-3}[k[0]];},
  kota(){for(;;){const g=shuffle(profesi.GEDUNG).slice(0,6),di=Array(9).fill(null),soal=[];
    for(let n=0;n<6;n++){const c=[];for(let i=0;i<9;i++){if(di[i])continue;const r=Math.floor(i/3),k=i%3;
        if(n<2){c.push([i,['tempat',r,k]]);continue;}
        if(k===1&&di[i-1]&&di[i+1])c.push([i,['antara',di[i-1],di[i+1]]]);if(r===1&&di[i-3]&&di[i+3])c.push([i,['antara',di[i-3],di[i+3]]]);
        if(k>0&&di[i-1])c.push([i,['kanan',di[i-1]]]);if(k<2&&di[i+1])c.push([i,['kiri',di[i+1]]]);if(r>0&&di[i-3])c.push([i,['depan',di[i-3]]]);if(r<2&&di[i+3])c.push([i,['belakang',di[i+3]]]);}
      if(!c.length)break;const baru=c.filter(x=>!soal.some(q=>q.k[0]===x[1][0])),[i,k]=pick(baru.length?baru:c);soal.push({id:g[n],i,k});di[i]=g[n];}
    if(soal.length===6&&new Set(soal.slice(2).map(q=>q.k[0])).size>2)return soal;}},
  RUMAH:['gambar','fondasi','dinding','atap','cat'],
  // --- the bridge: exactly k beams that are together as long as the gap; jawab is one way to do it ---
  BALOK:[7,5,3,2],
  jembatan:()=>{const s=new Set();return [2,3,4].map(k=>{for(;;){const j=Array.from({length:k},()=>pick(profesi.BALOK)),n=j.reduce((a,b)=>a+b,0);if(new Set(j).size<2||s.has(n)||n>18)continue;s.add(n);return {k,n,jawab:j};}});},
  // --- what somebody likes and a job that fits; the wrong ones are far from it ---
  COCOK:{hewan:'dokterhewan',bangunan:'arsitek',masak:'koki',bintang:'astronom',cerita:'penulis',komputer:'programmer'},
  cocok:()=>shuffle(Object.keys(profesi.COCOK)).slice(0,4).map(id=>{const b=profesi.COCOK[id];return {id,opsi:[b,...shuffle(Object.values(profesi.COCOK).filter(x=>x!==b)).slice(0,2)]};}),
  BAIK:['belajar','disiplin','tanya','latihan','menabung'],BURUK:['tunda','contek','begadang'],
  bekal:()=>shuffle([...profesi.BAIK,...profesi.BURUK]),
  SIKAP:['kebersihan','ejek','berubah','gagal'],
  sikap:()=>shuffle(profesi.SIKAP).slice(0,3)
};
K.profesi=profesi;
if(!K.kit||!K.tempat)return; // plain data only (tests)

const {P,m,PI,V}=K.kit,L=K.kit.L||((id)=>id),T=K.tempat,{box,part,ell,lathe,M}=K,esc=T.esc,X=T.mat;
const {put,grp,kid,me:player,wave,para,big,touch,cyl,ball,cone,quiz,gone,panggung,simpan,urut,cari,tunjuk}=T.alat;
const CO='#b0457f',SH='#7d2c58',v3=(x,y,z)=>new THREE.Vector3(x,y,z),tall=()=>K.camera.aspect<0.9;
const glow=(c,o=1)=>new THREE.MeshBasicMaterial({color:c,toneMapped:false,transparent:o<1,opacity:o,depthWrite:o===1});
const steel=M(0xaab3bc,{rough:0.35}),krem=M(0xf1dfbd),bata=M(0xc65f45),semen=M(0xb9bec4),biruL=glow(0x9fdcff),nyala=glow(0xffb52e),kaca=M(0xcfeaf7,{opacity:0.45}),bulu=M(0xd99a55);
const ring=(g,r,t,mt,p,rot,arc=PI*2)=>part(new THREE.TorusGeometry(r,t,10,36,arc),mt,g,p,rot);
const keliling=(n,f)=>{for(let i=0;i<n;i++)f(i/n*PI*2,i);};
const jendela=(g,x,y,z,w=0.14,h=0.15)=>box(w,h,0.015,X.sky,g,[x,y,z],null,false);
const bintangM=(g,x,y,z,r=0.09)=>part(new THREE.OctahedronGeometry(r),glow(0xffe28a),g,[x,y,z],null,false);
const bukuM=(g,x,y,z,mt=m.blue,s=1)=>{const b=grp(g,x,y,z);b.scale.setScalar(s);for(const a of [-1,1]){box(0.42,0.05,0.56,mt,b,[a*0.2,0.03,0],[0,0,a*0.14]);box(0.38,0.05,0.5,m.white,b,[a*0.195,0.065,0],[0,0,a*0.14],false);for(let i=0;i<3;i++)box(0.27,0.006,0.02,m.grey,b,[a*0.2,0.095,-0.13+i*0.12],[0,0,a*0.14],false);}return b;};
const pensil=(g,x,y,z,r=0.5)=>{const p=grp(g,x,y,z,r);part(cyl(0.04,0.6,0.04,6),m.yellow,p,null,[PI/2,0,0]);part(cone(0.04,0.11,6),krem,p,[0,0,0.35],[PI/2,0,0]);return p;};
const mobil=(g,c)=>{box(1.15,0.28,0.58,c,g,[0,0.3,0]);box(0.62,0.27,0.5,X.sky,g,[-0.05,0.56,0]);box(0.64,0.05,0.52,c,g,[-0.05,0.7,0]);for(const x of [-0.35,0.35])for(const z of [-0.28,0.28]){part(cyl(0.15,0.1),m.dark,g,[x,0.16,z],[PI/2,0,0]);part(cyl(0.07,0.11),steel,g,[x,0.16,z],[PI/2,0,0],false);}};
const laptop=g=>{box(0.95,0.05,0.6,m.grey,g,[0,0.05,0.15]);const l=grp(g,0,0.07,-0.15);l.rotation.x=-0.25;box(0.95,0.62,0.04,m.dark,l,[0,0.31,0]);box(0.86,0.53,0.01,biruL,l,[0,0.32,0.022],null,false);for(let i=0;i<4;i++)box(0.5-i%2*0.16,0.04,0.01,[m.blue,m.green,m.orange,m.purple][i],l,[-0.12-i%2*0.02,0.47-i*0.11,0.03],null,false);for(let r=0;r<3;r++)for(let i=0;i<8;i++)box(0.08,0.02,0.08,m.white,g,[-0.36+i*0.103,0.085,0+r*0.11],null,false);};
const wajan=g=>{part(lathe([[0,0.05],[0.3,0.06],[0.45,0.2],[0.47,0.2],[0.33,0.03],[0,0]],36),m.dark,g,[-0.12,0.1,0]);box(0.55,0.05,0.09,m.woodD,g,[0.55,0.3,0],[0,0,0.12]);keliling(7,(a,i)=>part(ell(0.07,0.05,0.07,12,8),[m.orange,m.green,m.yellow][i%3],g,[-0.12+Math.sin(a)*0.2,0.2,Math.cos(a)*0.2]));for(const x of [-0.25,0,-0.12])part(ell(0.03,0.08,0.02,10,8),m.white,g,[x,0.45+Math.abs(x)*0.8,0],null,false);};
const denahM=g=>{box(1.05,0.04,0.78,m.blue,g,[0,0.05,0]);const w=(a,b,x,z)=>box(a,0.012,b,m.white,g,[x,0.08,z],null,false);w(0.75,0.025,0,-0.27);w(0.75,0.025,0,0.27);w(0.025,0.56,-0.375,0);w(0.025,0.56,0.375,0);w(0.025,0.3,0.05,-0.12);w(0.33,0.025,0.2,0.04);const p=pensil(g,0.35,0.15,0.25,0.7);p.rotation.x=0.1;};
const kucing=(g,x=0)=>{const o=grp(g,x,0,0);part(ell(0.2,0.24,0.18),bulu,o,[0,0.25,0]);part(ball(0.17),bulu,o,[0,0.57,0.03]);for(const s of [-1,1]){part(cone(0.06,0.13,4),bulu,o,[s*0.1,0.74,0.02],[0,PI/4,-s*0.2]);part(ell(0.06,0.05,0.09),krem,o,[s*0.1,0.05,0.14]);}const c=new THREE.CatmullRomCurve3([[0.13,0.12,-0.1],[0.32,0.12,-0.05],[0.36,0.3,0],[0.3,0.42,0.02]].map(p=>v3(...p)));part(new THREE.TubeGeometry(c,16,0.035,8),bulu,o);return o;};

// a crescent moon with the radius r
const sabit=(g,r,mt,p)=>{const s=new THREE.Shape(),i=r*0.85,d=r*0.5,a=Math.acos((d*d+r*r-i*i)/(2*d*r)),b=Math.atan2(r*Math.sin(a),r*Math.cos(a)-d);s.absarc(0,0,r,a,PI*2-a,false);s.absarc(d,0,i,-b,b,true);const o=part(new THREE.ExtrudeGeometry(s,{depth:0.05,bevelEnabled:false}),mt,g,p,[0,0,0.45],false);return o;};

/* ---------- things ---------- */
const MS={
  keran(g){part(cyl(0.05,0.9),steel,g,[-0.4,0.5,-0.1]);part(cyl(0.05,0.6),steel,g,[-0.12,0.9,-0.1],[0,0,PI/2]);part(cyl(0.05,0.22),steel,g,[0.15,0.82,-0.1]);ring(g,0.11,0.03,m.red,[-0.05,1.06,-0.1],[PI/2,0,0]);part(cyl(0.02,0.12),steel,g,[-0.05,0.99,-0.1]);for(const y of [0.62,0.45,0.3])part(ell(0.04,0.07,0.04,12,8),X.water,g,[0.15,y,-0.1],null,false);part(cyl(0.45,0.03,0.4,32),X.water,g,[0.15,0.04,0],null,false);for(const [x,y] of [[-0.2,1.05],[0.25,1.0],[-0.3,0.75]])part(ell(0.05,0.025,0.025,10,8),X.water,g,[x,y,0.05],[0,0,x*2],false);},
  gigi(g){const o=grp(g,0,0.55,0);part(ell(0.33,0.28,0.24),m.white,o,[0,0.1,0]);for(const s of [-1,1]){part(ell(0.15,0.13,0.2),m.white,o,[s*0.15,0.3,0]);part(cone(0.13,0.45,18),m.white,o,[s*0.16,-0.25,0],[PI,0,s*0.1]);}part(ell(0.09,0.07,0.04),m.dark,o,[0.12,0.2,0.22]);for(const [x,y] of [[0.5,0.45],[0.58,0.2],[0.42,0.62]])box(0.16,0.035,0.03,m.red,o,[x,y,0],[0,0,y*1.5-0.4],false);},
  kucing(g){kucing(g,-0.15);box(0.12,0.09,0.12,m.white,g,[-0.05,0.09,0.17]);const b=grp(g,0.45,0,0.15);part(lathe([[0,0],[0.16,0],[0.2,0.12],[0.17,0.12],[0.14,0.04],[0,0.04]],26),m.blue,b);for(const [x,z] of [[0,0],[0.06,0.05],[-0.06,0.03]])part(ball(0.035,10,8),m.wood,b,[x,0.07,z]);},
  api(g){box(0.95,0.6,0.7,krem,g,[0,0.3,0]);part(cone(0.75,0.4,4),bata,g,[0,0.8,0],[0,PI/4,0]);box(0.2,0.34,0.02,m.woodD,g,[0,0.17,0.355],null,false);for(const [x,y,s] of [[-0.3,0.95,1],[0.05,1.15,1.25],[0.33,0.9,0.85]]){part(ell(0.1*s,0.2*s,0.08*s),m.orange,g,[x,y,0.2],null,false);part(ell(0.055*s,0.12*s,0.09*s),nyala,g,[x,y-0.04,0.23],null,false);}for(const x of [-0.29,0.29])box(0.18,0.18,0.02,nyala,g,[x,0.35,0.355],null,false);},
  mobil(g){mobil(g,m.red);for(const [x,y,r] of [[0.5,0.62,0.09],[0.58,0.8,0.12],[0.5,1.0,0.15]])part(ball(r,14,10),m.white,g,[x,y,0],null,false);},
  listrik(g){part(cyl(0.02,0.35),m.dark,g,[-0.3,1.05,0]);part(cone(0.24,0.2,28),m.green,g,[-0.3,0.82,0]);part(ball(0.12),X.lampOff,g,[-0.3,0.68,0]);box(0.5,0.6,0.08,m.white,g,[0.38,0.45,-0.05]);for(const x of [0.28,0.48])box(0.1,0.18,0.03,m.dark,g,[x,0.52,0.005]);const s=new THREE.Shape();[[0.02,0.2],[-0.1,-0.02],[-0.01,-0.02],[-0.05,-0.2],[0.1,0.04],[0.01,0.04]].forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));s.closePath();part(new THREE.ExtrudeGeometry(s,{depth:0.04,bevelEnabled:false}),m.yellow,g,[0.05,0.75,0.1]);}
};
const AL={
  cangkul(g){const o=grp(g,0,0.55,0);o.rotation.z=0.6;part(cyl(0.035,1.2),m.wood,o);box(0.32,0.26,0.03,steel,o,[0.14,0.55,0],[0,0,-0.25]);part(ell(0.4,0.07,0.3),M(0x6b4a30),g,[0.1,0.04,0.1]);},
  jala(g){const o=grp(g,-0.1,0.5,0);ring(o,0.33,0.03,m.woodD,[0,0.15,0],[1.1,0,0]);const n=part(new THREE.SphereGeometry(0.33,18,10,0,PI*2,PI/2,PI/2),new THREE.MeshBasicMaterial({color:0xf7f7f7,wireframe:true}),o,[0,0.15,0],[1.1-PI/2,0,0],false);n.castShadow=false;part(cyl(0.03,0.8),m.wood,o,[0.63,0.39,0],[0,0,-0.9]);const f=M(0x6fa3c4);part(ell(0.17,0.07,0.08),f,g,[0.3,0.12,0.25]);part(cone(0.07,0.12,4),f,g,[0.5,0.12,0.25],[PI/2,0,PI/2]);},
  wajan(g){wajan(g);},
  mesinjahit(g){box(1.0,0.08,0.42,m.woodD,g,[0,0.05,0]);box(0.16,0.55,0.2,m.dark,g,[0.32,0.35,0]);box(0.75,0.17,0.2,m.dark,g,[0.02,0.62,0]);box(0.13,0.26,0.16,m.dark,g,[-0.3,0.48,0]);part(cyl(0.012,0.25),steel,g,[-0.3,0.28,0]);part(cyl(0.15,0.05),steel,g,[0.45,0.6,0],[0,0,PI/2]);part(cyl(0.05,0.14),m.red,g,[0.15,0.78,0]);box(0.5,0.02,0.36,m.pink,g,[-0.25,0.11,0.1],[0,0.2,0]);},
  stetoskop(g){ring(g,0.28,0.028,m.dark,[0,0.75,0],[0,0,PI],PI);for(const s of [-1,1]){part(cyl(0.02,0.35),steel,g,[s*0.28,0.9,0]);part(ball(0.04,12,8),m.dark,g,[s*0.28,1.1,0]);}part(cyl(0.028,0.35),m.dark,g,[0,0.32,0]);const c=new THREE.CatmullRomCurve3([[0,0.18,0],[0.02,0.08,0.1],[0.2,0.07,0.2],[0.35,0.1,0.15]].map(p=>v3(...p)));part(new THREE.TubeGeometry(c,16,0.028,8),m.dark,g);part(cyl(0.14,0.06),steel,g,[0.42,0.1,0.12]);part(cyl(0.1,0.065),m.white,g,[0.42,0.1,0.12],null,false);},
  denah(g){denahM(g);},
  mikroskop(g){box(0.55,0.08,0.6,m.dark,g,[0,0.05,0]);box(0.13,0.75,0.14,m.dark,g,[0,0.42,-0.2]);box(0.42,0.04,0.36,steel,g,[0,0.38,0.03]);const t=grp(g,0,0.78,-0.02);t.rotation.x=0.35;part(cyl(0.09,0.5),m.white,t);part(cyl(0.065,0.14),m.dark,t,[0,0.31,0]);part(cyl(0.05,0.14),steel,t,[0,-0.31,0]);part(cyl(0.08,0.32),steel,g,[0,0.5,-0.2],[0,0,PI/2]);},
  gergaji(g){const o=grp(g,-0.05,0.45,0.1);o.rotation.z=0.3;const s=new THREE.Shape();s.moveTo(-0.3,-0.14);s.lineTo(0.6,-0.06);s.lineTo(0.6,0.03);s.lineTo(-0.3,0.14);s.closePath();part(new THREE.ExtrudeGeometry(s,{depth:0.02,bevelEnabled:false}),steel,o);for(let i=0;i<12;i++)part(cone(0.025,0.05,4),steel,o,[-0.24+i*0.072,-0.15+i*0.0064,0.01],[PI,0,0],false);ring(o,0.12,0.045,m.orange,[-0.42,0,0.01]);box(1.0,0.12,0.25,m.wood,g,[0,0.07,-0.15]);}
};
const NS={
  tanam(g){box(1.2,0.08,0.9,M(0x6b4a30),g,[0,0.05,0]);for(let r=0;r<3;r++)for(let i=0;i<4;i++)for(const a of [-0.25,0,0.25])part(cone(0.018,0.34,6),X.leaf2,g,[-0.42+i*0.28+a*0.12,0.26,-0.28+r*0.28],[0,0,-a],false);},
  giling(g){box(0.8,0.5,0.55,m.green,g,[0,0.32,0]);part(new THREE.CylinderGeometry(0.42,0.14,0.32,4),steel,g,[0,0.74,0],[0,PI/4,0]);box(0.25,0.06,0.3,steel,g,[0.45,0.25,0.05],[0,0,-0.5]);part(cone(0.24,0.2,22),m.white,g,[0.62,0.1,0.1]);part(cyl(0.12,0.06),m.dark,g,[-0.18,0.35,0.29],[PI/2,0,0]);for(const x of [-0.3,0.3])box(0.1,0.1,0.5,m.dark,g,[x,0.05,0]);},
  antar(g){box(0.75,0.5,0.55,m.white,g,[-0.2,0.5,0]);box(0.35,0.42,0.52,m.blue,g,[0.38,0.42,0]);box(0.02,0.2,0.4,X.sky,g,[0.56,0.5,0],null,false);for(const x of [-0.35,0.35])for(const z of [-0.25,0.25])part(cyl(0.15,0.1),m.dark,g,[x,0.16,z],[PI/2,0,0]);box(1.1,0.06,0.5,m.dark,g,[0,0.23,0]);},
  jual(g){box(1.1,0.4,0.55,m.wood,g,[0,0.2,0]);for(const x of [-0.5,0.5])box(0.05,1.0,0.05,m.woodD,g,[x,0.5,0.2]);for(let i=0;i<5;i++)box(0.22,0.04,0.8,i%2?m.white:m.red,g,[-0.44+i*0.22,1.05,0.05],[0.22,0,0]);for(const x of [-0.28,0.05,0.35]){part(cyl(0.13,0.16,0.11),m.woodD,g,[x,0.48,0]);part(ell(0.12,0.06,0.12),m.white,g,[x,0.56,0]);}},
  masak(g){part(cyl(0.3,0.32),steel,g,[0,0.3,0]);part(ell(0.3,0.1,0.3),m.white,g,[0,0.47,0]);for(const s of [-1,1])box(0.1,0.05,0.12,m.dark,g,[s*0.34,0.36,0]);box(0.75,0.12,0.6,m.dark,g,[0,0.07,0]);for(const [x,y] of [[-0.12,0.72],[0.08,0.82],[0.2,0.68]])part(ell(0.035,0.09,0.02,10,8),m.white,g,[x,y,0],null,false);}
};
/* the buildings of the town, about 1 wide */
const GD={
  rumahsakit(g){box(0.95,0.65,0.7,m.white,g,[0,0.33,0]);box(1.02,0.06,0.77,m.teal,g,[0,0.68,0]);box(0.09,0.27,0.06,m.red,g,[0,0.85,0.1]);box(0.27,0.09,0.06,m.red,g,[0,0.85,0.1]);box(0.24,0.32,0.02,m.blue,g,[0,0.17,0.355],null,false);for(const x of [-0.32,0.32]){jendela(g,x,0.46,0.355);jendela(g,x,0.2,0.355);}},
  sekolah(g){box(0.98,0.52,0.62,X.cream,g,[0,0.26,0]);box(1.08,0.07,0.8,X.roof,g,[0,0.57,0.02],[0.12,0,0]);box(0.2,0.3,0.02,m.woodD,g,[0,0.15,0.315],null,false);for(const x of [-0.32,0.32])jendela(g,x,0.3,0.315,0.2);part(cyl(0.012,0.7),steel,g,[-0.42,0.8,0.1]);box(0.22,0.07,0.012,m.red,g,[-0.31,1.1,0.1]);box(0.22,0.07,0.012,m.white,g,[-0.31,1.03,0.1]);},
  pasar(g){for(const s of [-1,1]){const o=grp(g,s*0.27,0,0);box(0.46,0.28,0.4,m.wood,o,[0,0.14,0]);for(let i=0;i<4;i++)box(0.12,0.03,0.6,i%2?m.white:s<0?m.orange:m.green,o,[-0.18+i*0.12,0.62,0.05],[0.25,0,0]);for(const x of [-0.2,0.2])box(0.03,0.6,0.03,m.woodD,o,[x,0.3,0.18]);for(let i=0;i<4;i++)part(ball(0.055,12,8),[m.red,m.yellow,m.orange,m.green][i],o,[-0.15+i*0.1,0.33,0.06]);}},
  taman(g){part(cyl(0.48,0.04,0.48,36),X.leaf2,g,[0,0.03,0]);T.tree(g,-0.22,-0.15,0.38);T.tree(g,0.27,-0.2,0.32);part(cyl(0.17,0.02,0.17,24),X.water,g,[0.12,0.06,0.2],null,false);for(const [x,z,c] of [[-0.3,0.2,m.red],[-0.18,0.3,m.yellow],[-0.33,0.05,m.pink]])part(ball(0.045,10,8),c,g,[x,0.09,z]);},
  pemadam(g){box(0.95,0.55,0.65,bata,g,[0,0.28,0]);box(1.0,0.06,0.7,m.white,g,[0,0.58,0]);for(const x of [-0.23,0.23]){box(0.36,0.36,0.02,m.white,g,[x,0.19,0.33],null,false);for(let i=0;i<3;i++)box(0.36,0.012,0.025,m.grey,g,[x,0.1+i*0.09,0.332],null,false);}box(0.24,0.55,0.24,bata,g,[0.32,0.85,-0.15]);part(ball(0.07,14,10),m.blue,g,[-0.25,0.66,0.1]);},
  masjid(g){box(0.8,0.42,0.7,m.white,g,[-0.06,0.21,0]);part(new THREE.SphereGeometry(0.28,28,14,0,PI*2,0,PI/2),m.green,g,[-0.06,0.42,0]);part(cyl(0.012,0.14),m.gold,g,[-0.06,0.76,0]);ring(g,0.045,0.012,m.gold,[-0.06,0.86,0],[0,0,-0.9],PI*1.5);part(cyl(0.065,1.0),m.white,g,[0.42,0.5,0.15]);part(cone(0.1,0.2,20),m.green,g,[0.42,1.1,0.15]);for(const x of [-0.3,-0.06,0.18]){box(0.13,0.2,0.02,m.dark,g,[x,0.12,0.355],null,false);part(cyl(0.065,0.02),m.dark,g,[x,0.22,0.355],[PI/2,0,0],false);}},
  perpustakaan(g){box(0.95,0.5,0.65,m.purple,g,[0,0.25,0]);box(1.02,0.06,0.72,m.white,g,[0,0.53,0]);box(0.2,0.3,0.02,m.woodD,g,[0,0.15,0.33],null,false);for(const x of [-0.3,0.3])jendela(g,x,0.28,0.33,0.2);const b=bukuM(g,0,0.62,0.05,m.red,0.62);b.rotation.x=0.45;},
  bengkel(g){box(0.95,0.5,0.6,m.orange,g,[0,0.25,-0.03]);box(1.02,0.05,0.68,m.dark,g,[0,0.53,-0.03]);box(0.5,0.36,0.02,m.dark,g,[-0.15,0.19,0.28],null,false);const w=grp(g,0.02,0.75,0.05);w.rotation.z=-0.8;box(0.07,0.4,0.05,steel,w);ring(w,0.09,0.035,steel,[0,0.26,0],[0,0,PI*1.12],PI*1.6);for(let i=0;i<3;i++)ring(g,0.09,0.04,m.dark,[0.34,0.06+i*0.075,0.32],[PI/2,0,0]);}
};
const RM={
  gambar(g){denahM(g);},
  fondasi(g){box(1.15,0.05,0.85,M(0x8a6a4a),g,[0,0.03,0]);for(const z of [-0.33,0.33])box(1.0,0.14,0.1,semen,g,[0,0.12,z]);for(const x of [-0.45,0.45])box(0.1,0.14,0.75,semen,g,[x,0.12,0]);for(const x of [-0.45,0.45])for(const z of [-0.33,0.33])part(cyl(0.015,0.35),steel,g,[x,0.35,z]);},
  dinding(g,cat=bata){box(1.15,0.05,0.85,semen,g,[0,0.03,0]);box(1.0,0.6,0.72,cat,g,[0,0.35,0]);if(cat===bata)for(let r=0;r<5;r++){box(1.01,0.01,0.73,krem,g,[0,0.14+r*0.11,0],null,false);for(let i=0;i<5;i++)box(0.01,0.1,0.73,krem,g,[-0.42+i*0.2+(r%2)*0.1,0.2+r*0.11,0],null,false);}box(0.2,0.36,0.02,m.dark,g,[0.2,0.24,0.366],null,false);box(0.24,0.2,0.02,m.dark,g,[-0.22,0.4,0.366],null,false);},
  atap(g,cat){RM.dinding(g,cat);part(cone(0.82,0.42,4),X.roof,g,[0,0.86,0],[0,PI/4,0]).scale.set(1,1,0.85);},
  cat(g){RM.atap(g,m.teal);box(0.2,0.36,0.025,m.wood,g,[0.2,0.24,0.367],null,false);box(0.24,0.2,0.025,X.sky,g,[-0.22,0.4,0.367],null,false);part(cyl(0.1,0.16),steel,g,[0.62,0.1,0.3]);part(cyl(0.085,0.01),m.teal,g,[0.62,0.185,0.3],null,false);}
};
const CK={
  hewan(g){kucing(g,-0.2);const b=grp(g,0.4,0,0.05);part(ell(0.12,0.14,0.15),m.white,b,[0,0.15,0]);part(ball(0.1),m.white,b,[0,0.36,0.08]);for(const s of [-1,1])part(ell(0.03,0.13,0.02,10,8),m.white,b,[s*0.045,0.53,0.05],[0,0,-s*0.15]);},
  bangunan(g){for(const [x,y,c] of [[-0.3,0.13,m.red],[0,0.13,m.blue],[0.3,0.13,m.yellow],[-0.15,0.39,m.green],[0.15,0.39,m.orange]])box(0.25,0.25,0.25,c,g,[x,y,0]);part(cone(0.19,0.25,4),m.purple,g,[0,0.65,0],[0,PI/4,0]);},
  masak(g){wajan(g);},
  bintang(g){const o=grp(g,0,0.75,0);o.rotation.z=0.5;part(cyl(0.1,0.55,0.13),m.white,o,null,[0,0,-PI/2]);part(cyl(0.135,0.06),m.blue,o,[0.28,0,0],[0,0,PI/2]);part(cyl(0.05,0.14),m.dark,o,[-0.33,0,0],[0,0,PI/2]);for(const a of [0,2.1,4.2])part(cyl(0.022,0.72),m.woodD,g,[Math.sin(a)*0.16,0.35,Math.cos(a)*0.16],[-Math.cos(a)*0.45,0,Math.sin(a)*0.45]);for(const [x,y] of [[0.55,1.2],[0.7,0.85],[0.25,1.3]])bintangM(g,x,y,-0.1,0.06);},
  cerita(g){bukuM(g,0,0.03,0,m.red,1.1);const p=pensil(g,0.3,0.25,0.15,-0.6);p.rotation.x=0.5;},
  komputer(g){laptop(g);}
};
const BK={
  belajar(g){for(const [i,c] of [[0,m.red],[1,m.blue],[2,m.green]]){box(0.75,0.12,0.5,c,g,[0,0.08+i*0.13,0],[0,i*0.15,0]);box(0.72,0.08,0.47,m.white,g,[0.03,0.08+i*0.13,0.01],[0,i*0.15,0],false);}bukuM(g,0,0.43,0,m.orange,0.8);},
  disiplin(g){part(cyl(0.38,0.12,0.38,40),m.blue,g,[0,0.55,0],[PI/2,0,0]);part(cyl(0.32,0.125,0.32,40),m.white,g,[0,0.55,0],[PI/2,0,0],false);keliling(12,a=>box(0.02,0.055,0.01,m.dark,g,[Math.sin(a)*0.27,0.55+Math.cos(a)*0.27,0.066],[0,0,-a],false));box(0.035,0.2,0.012,m.dark,g,[-0.06,0.62,0.07],[0,0,0.7],false);box(0.025,0.26,0.012,m.red,g,[0,0.68,0.072],null,false);for(const s of [-1,1]){part(cyl(0.035,0.2),m.blue,g,[s*0.2,0.14,0],[0,0,s*0.4]);part(new THREE.SphereGeometry(0.12,18,10,0,PI*2,0,PI/2),m.yellow,g,[s*0.24,0.9,0],[0,0,-s*0.5]);}},
  tanya(g){part(new THREE.TorusGeometry(0.22,0.075,12,30,PI*1.35),m.purple,g,[0,1.0,0],[0,0,-PI*0.42]);part(cyl(0.075,0.22),m.purple,g,[0.02,0.66,0]);part(ball(0.1),m.purple,g,[0.02,0.36,0]);part(cyl(0.35,0.08),m.white,g,[0,0.05,0]);},
  latihan(g){for(let i=0;i<4;i++)box(0.28,0.16*(i+1),0.5,[m.red,m.orange,m.yellow,m.green][i],g,[-0.42+i*0.28,0.08*(i+1),0]);part(cyl(0.015,0.5),steel,g,[0.42,0.88,0]);box(0.25,0.16,0.015,m.red,g,[0.55,1.04,0]);},
  menabung(g){part(cyl(0.3,0.6,0.3,34),kaca,g,[0,0.34,0]).renderOrder=2;part(cyl(0.32,0.08,0.32,34),m.blue,g,[0,0.68,0]);box(0.2,0.02,0.04,m.dark,g,[0,0.725,0],null,false);for(let i=0;i<9;i++)part(cyl(0.09,0.03),m.gold,g,[Math.cos(i*2.4)*0.15,0.08+i*0.035,Math.sin(i*2.4)*0.15],[0.2,0,0.15]);part(cyl(0.1,0.03),m.gold,g,[0,0.92,0],[PI/2,0,0]);},
  tunda(g){box(1.1,0.2,0.55,m.purple,g,[0,0.2,0]);box(1.1,0.45,0.15,m.purple,g,[0,0.45,-0.22]);for(const s of [-1,1])box(0.14,0.35,0.6,m.purple,g,[s*0.55,0.3,0]);box(0.3,0.2,0.1,m.yellow,g,[-0.3,0.4,-0.08],[-0.3,0,0]);const h=grp(g,0.2,0.35,0.1,0.4);box(0.24,0.03,0.4,m.dark,h);box(0.2,0.01,0.34,biruL,h,[0,0.02,0],null,false);},
  contek(g){for(const [x,c] of [[-0.35,m.blue],[0.35,m.red]]){box(0.52,0.02,0.7,m.white,g,[x,0.05,0]);for(let i=0;i<4;i++)box(0.36,0.008,0.03,c,g,[x,0.065,-0.22+i*0.14],null,false);}const c=new THREE.CatmullRomCurve3([[-0.35,0.3,0.1],[-0.15,0.6,0.1],[0.12,0.6,0.1],[0.3,0.35,0.1]].map(p=>v3(...p)));part(new THREE.TubeGeometry(c,20,0.035,8),m.orange,g);part(cone(0.1,0.18,14),m.orange,g,[-0.39,0.24,0.1],[PI,0,-0.4]);},
  begadang(g){box(0.95,0.6,0.08,m.dark,g,[0,0.5,-0.1]);box(0.85,0.5,0.02,biruL,g,[0,0.5,-0.05],null,false);box(0.4,0.05,0.3,m.dark,g,[0,0.03,-0.1]);box(0.1,0.2,0.08,m.dark,g,[0,0.13,-0.1]);sabit(g,0.18,glow(0xffe28a),[0.42,1.05,-0.1]);bintangM(g,-0.35,1.05,-0.1,0.05);}
};
const SK={
  kebersihan(g){part(cyl(0.03,1.05),m.wood,g,[-0.25,0.65,0],[0,0,-0.2]);for(let i=0;i<7;i++)part(cyl(0.012,0.32),m.yellow,g,[-0.45+i*0.045,0.16,0],[0,0,(i-3)*0.1-0.1],false);const b=P.bin();b.scale.setScalar(0.95);b.position.set(0.35,0,0);g.add(b);},
  ejek(g){for(const [x,c,s] of [[-0.3,m.red,1],[0.3,m.blue,0.8]]){part(ell(0.3*s,0.2*s,0.07),c,g,[x,0.85*s+0.05,0]);part(cone(0.07*s,0.2*s,4),c,g,[x*0.75,0.6*s+0.05,0],[PI,0,x*1.2]);for(const k of [-1,0,1])part(ball(0.03*s,10,8),m.white,g,[x+k*0.11*s,0.85*s+0.05,0.08],null,false);}part(cyl(0.45,0.05),m.white,g,[0,0.03,0]);},
  berubah(g){part(cyl(0.035,0.95),m.woodD,g,[0,0.48,0]);for(const [y,s,c] of [[0.9,1,m.blue],[0.65,-1,m.orange]]){box(0.55,0.18,0.05,c,g,[s*0.18,y,0.02]);part(cone(0.13,0.16,4),c,g,[s*0.52,y,0.02],[0,0,-s*PI/2]).scale.z=0.3;}part(ell(0.35,0.08,0.3),X.leaf2,g,[0,0.03,0]);},
  gagal(g){P.trophy&&(()=>{const t=P.trophy();t.scale.setScalar(1.9);t.position.set(0.3,0,-0.05);g.add(t);})();box(0.6,0.03,0.75,m.white,g,[-0.35,0.05,0.1],[0,0.15,0]);for(const s of [-1,1])box(0.36,0.012,0.05,m.red,g,[-0.35,0.075,0.1],[0,s*PI/4+0.15,0],false);}
};

const bantuan=()=>[L('Belum tepat. Siapa yang paling ahli mengurus masalah ini?','Not quite. Who knows best what to do about this?'),L('Itu alat untuk pekerjaan lain. Bayangkan apa yang ia kerjakan.','That tool is for another job. Think of what this person does.'),L('Belum tepat. Apa yang harus selesai lebih dulu?','Not quite. What has to be done first?')];
const bangun=()=>[L('Bukan di petak itu. Baca lagi petunjuknya.','Not on that plot. Read the clue once more.'),L('Belum tepat. Rumah dibangun dari bawah ke atas.','Not quite. A house is built from the bottom to the top.'),L('Panjangnya belum pas. Hitung dulu jumlah baloknya.','The length is not right. Add up the beams first.')];
const cita=()=>[L('Belum tepat. Pekerjaan mana yang paling dekat dengan kesukaannya?','Not quite. Which job is closest to what this child likes?'),L('Itu justru menjauhkanmu dari cita-cita.','That takes you further away from your dream.'),L('Belum tepat. Semua pekerjaan yang baik pantas dihormati.','Not quite. Every honest job deserves respect.')];

K.addPack({
  units:[{id:'u30',premium:true,title:{id:'Profesi & Cita-cita',en:'Jobs & Dreams'},color:CO,shade:SH}],
  episodes:[
  /* ---- who helps ---- */
  {
    id:'prf1',unit:'u30',no:79,says:bantuan,
    title:{id:'Siapa yang Bisa Membantu?',en:'Who Can Help?'},color:CO,shade:SH,icon:'people',
    blurb:{id:'Di kota: panggil ahlinya, cari alat kerja, dan ikuti perjalanan sepiring nasi',en:'In town: call the right expert, find the tools and follow a plate of rice'},time:220,max:360,
    goal:{id:'Setiap orang punya keahlian! Panggil orang yang tepat, cari alat kerjanya, lalu urutkan perjalanan nasi sampai ke piringmu.',
          en:'Everybody is good at something! Call the right person, find the tools, then put the journey of rice to your plate in order.'},
    how:{id:'Pilih siapa yang bisa membantu · ketuk alat kerja yang tepat · ketuk pekerjaan sesuai urutannya · salah mengurangi 15 poin',en:'Choose who can help · tap the right tool · tap the jobs in order · a mistake costs 15 points'},
    build(G,R){
      const U=T.kota(R),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Bu Guru: "Kota ini ramai karena semua orang saling membantu!"','Teacher: "This town works because everybody helps each other!"'));
      G.task('bantu',L('Panggil 5 ahli','Call 5 experts'),5,16);
      G.task('alat',L('Cari 5 alat kerja','Find 5 tools'),5,17);
      G.task('nasi',L('Urutkan 5 pekerjaan','Put 5 jobs in order'),5,12);
      const card=U.card('');let now=null;const me=player(U,tl?-1.8:-2.9,-1.7,0.5);kid(U,'guruP',tl?1.8:2.9,-1.8,-0.5);
      const NP={ledeng:L('Tukang ledeng','Plumber'),doktergigi:L('Dokter gigi','Dentist'),dokterhewan:L('Dokter hewan','Vet'),pemadam:L('Petugas pemadam kebakaran','Firefighter'),montir:L('Montir','Mechanic'),teknisi:L('Tukang listrik','Electrician'),petani:L('Petani','Farmer'),nelayan:L('Nelayan','Fisher'),koki:L('Koki','Cook'),penjahit:L('Penjahit','Tailor'),dokter:L('Dokter','Doctor'),arsitek:L('Arsitek','Architect'),peneliti:L('Peneliti','Scientist'),tukangkayu:L('Tukang kayu','Carpenter')};
      const QB={keran:L('Keran di rumah bocor dan airnya tidak mau berhenti. Siapa yang bisa membantu?','The tap at home leaks and the water will not stop. Who can help?'),gigi:L('Gigimu berlubang dan terasa sakit. Siapa yang bisa membantu?','You have a hole in your tooth and it hurts. Who can help?'),kucing:L('Kucingmu lemas dan tidak mau makan. Siapa yang bisa membantu?','Your cat is weak and will not eat. Who can help?'),api:L('Ada rumah yang terbakar! Siapa yang harus segera ditelepon?','A house is on fire! Who should be called right away?'),mobil:L('Mobil Ayah mogok dan mesinnya berasap. Siapa yang bisa membantu?','Dad\'s car has broken down and the engine is smoking. Who can help?'),listrik:L('Stopkontak di dapur rusak dan lampunya mati. Siapa yang bisa membantu?','The socket in the kitchen is broken and the light is out. Who can help?')};
      const q1=quiz(U,G,card,{list:profesi.bantu().map(q=>({id:q.id,opsi:q.opsi.map(x=>NP[x])})),task:'bantu',title:i=>L(`Panggil ahlinya ${i+1} dari 5`,`Call the expert ${i+1} of 5`),hint:()=>bantuan()[0],body:q=>para(QB[q.id],'margin:0'),show:q=>{if(now)gone(U,now);now=panggung(U,0,0.6,1.05);const h=grp(now,0,0.08,0,-0.25);MS[q.id](h);h.scale.setScalar(1.25);U.hop(h,0.2);},pos:()=>V(0,2,0.6),next:()=>{gone(U,now);now=null;q2.show();}});
      const NA={cangkul:L('Cangkul','Hoe'),jala:L('Jaring ikan','Fishing net'),wajan:L('Wajan','Frying pan'),mesinjahit:L('Mesin jahit','Sewing machine'),stetoskop:L('Stetoskop','Stethoscope'),denah:L('Gambar denah','Building plan'),mikroskop:L('Mikroskop','Microscope'),gergaji:L('Gergaji','Saw')};
      const CP={petani:L('Aku menanam padi dan sayur.','I grow rice and vegetables.'),nelayan:L('Aku mencari ikan di laut.','I catch fish at sea.'),koki:L('Aku memasak makanan yang lezat.','I cook tasty food.'),penjahit:L('Aku membuat dan memperbaiki pakaian.','I make and mend clothes.'),dokter:L('Aku memeriksa orang yang sakit.','I examine people who are ill.'),arsitek:L('Aku merancang gedung dan rumah.','I design buildings and houses.'),peneliti:L('Aku mempelajari benda yang sangat kecil.','I study very tiny things.'),tukangkayu:L('Aku membuat meja dan lemari.','I make tables and cupboards.')};
      const q2=tunjuk(U,G,card,{list:profesi.alat(),model:AL,nama:NA,task:'alat',color:CO,title:i=>L(`Alat kerja ${i+1} dari 5`,`Tools ${i+1} of 5`),hint:()=>bantuan()[1],body:q=>big(NP[q.id],19)+para(CP[q.id])+para(L('Ketuk alat yang kupakai.','Tap the tool I use.'),'margin:0;font-weight:900'),next:p3});
      const NN={tanam:L('Menanam padi','Growing the rice'),giling:L('Menggiling padi','Milling the rice'),antar:L('Mengantar beras','Delivering the rice'),jual:L('Menjual beras','Selling the rice'),masak:L('Memasak nasi','Cooking the rice')};
      function p3(){card.title(L('Perjalanan sepiring nasi','The journey of a plate of rice'));card.set(para(L('Banyak orang bekerja supaya kita bisa makan. Ketuk pekerjaan dari yang paling awal.','Many people work so that we can eat. Tap the jobs from the very first.'),'margin:0'));card.fold(false);urut(U,G,{ids:profesi.NASI,nama:NN,model:NS,task:'nasi',hint:()=>bantuan()[2],color:CO,next:()=>wave(U,me)});}
      q1.show();
    }
  },
  /* ---- the town ---- */
  {
    id:'prf2',unit:'u30',no:80,says:bangun,
    title:{id:'Membangun Kota Kecil',en:'Building a Small Town'},color:CO,shade:SH,icon:'home',
    blurb:{id:'Di lapangan: letakkan gedung sesuai petunjuk, bangun rumah, dan pasang jembatan yang pas',en:'On the field: place buildings by following clues, build a house and fit a bridge'},time:240,max:385,
    goal:{id:'Hari ini kamu menjadi perencana kota! Letakkan gedung di petak yang tepat, bangun rumah, lalu buat jembatan yang panjangnya pas.',
          en:'Today you are the town planner! Put the buildings on the right plots, build a house, then make a bridge that is just the right length.'},
    how:{id:'Baca petunjuk lalu ketuk petaknya · ketuk tahap membangun rumah · pilih balok sampai panjangnya pas · salah mengurangi 15 poin',en:'Read the clue, then tap the plot · tap the stages of building a house · choose beams until the length is right · a mistake costs 15 points'},
    build(G,R){
      const U=T.lapangan(R),tl=tall();U.view(tl?2.4:3.4,0.6,1.9);
      G.say(L('Pak Guru: "Insinyur dan arsitek selalu merencanakan sebelum membangun!"','Teacher: "Engineers and architects always make a plan before they build!"'));
      G.task('kota',L('Letakkan 6 gedung','Place 6 buildings'),6,14);
      G.task('rumah',L('Bangun rumah: 5 tahap','Build a house: 5 stages'),5,12);
      G.task('jembatan',L('Buat 3 jembatan','Make 3 bridges'),3,32);
      const card=U.card('');let phase='',n=0;const kp=simpan(U),me=player(U,tl?-1.8:-2.9,-2.3,0.5);kid(U,'guruL',tl?1.8:2.9,-2.3,-0.5);
      const NG={rumahsakit:L('Rumah sakit','Hospital'),sekolah:L('Sekolah','School'),pasar:L('Pasar','Market'),taman:L('Taman','Park'),pemadam:L('Pos pemadam','Fire station'),masjid:L('Masjid','Mosque'),perpustakaan:L('Perpustakaan','Library'),bengkel:L('Bengkel','Garage')};
      const BR=[L('belakang','back'),L('tengah','middle'),L('depan','front')],KO=[L('kiri','left'),L('tengah','middle'),L('kanan','right')];
      const petunjuk=([j,a,b])=>j==='tempat'?L(`Baris ${BR[a]}, kolom ${KO[b]}.`,`The ${BR[a]} row, the ${KO[b]} column.`):j==='antara'?L(`Di antara ${NG[a]} dan ${NG[b]}.`,`Between: ${NG[a]} and ${NG[b]}.`):j==='kanan'?L(`Tepat di sebelah kanan ${NG[a]}.`,`Just to the right of: ${NG[a]}.`):j==='kiri'?L(`Tepat di sebelah kiri ${NG[a]}.`,`Just to the left of: ${NG[a]}.`):j==='depan'?L(`Tepat di depan ${NG[a]}, lebih dekat kepadamu.`,`Just in front of: ${NG[a]}, closer to you.`):L(`Tepat di belakang ${NG[a]}, lebih jauh darimu.`,`Just behind: ${NG[a]}, further from you.`);
      /* part 1: nine plots with roads between them */
      const ks=profesi.kota(),dx=tl?1.42:1.75,dz=tl?1.5:1.35,isi=[],px=i=>(i%3-1)*dx,pz=i=>0.55+(Math.floor(i/3)-1)*dz;
      const alas=kp.keep(put(U,new THREE.Group(),0,0,0.55));box(dx*3+0.15,0.04,dz*3+0.15,M(0x6f7780),alas,[0,0.02,0]);
      for(let i=0;i<9;i++){const g=kp.keep(put(U,new THREE.Group(),px(i),0.04,pz(i)));g.userData.alas=box(dx-0.24,0.05,dz-0.24,M(0xb9dba0),g,[0,0.025,0]);touch(g,[dx-0.1,0.5,dz-0.1],[0,0.2,0]);g.userData.tap=()=>pasang(i,g);isi.push(g);}
      const p1=()=>{phase='kota';const q=ks[n];card.title(L(`Gedung ${n+1} dari 6`,`Building ${n+1} of 6`));card.set(big(NG[q.id])+para(petunjuk(q.k),'margin:0;text-align:center;font-weight:900'));card.fold(false);};
      function pasang(i,g){if(!G.running||phase!=='kota'||g.userData.ada)return;const q=ks[n],w=V(px(i),1.3,pz(i));if(i!==q.i){U.wrong(G,15,w);G.say(bangun()[0]);U.hop(g,0.06,240);return;}
        phase='';g.userData.ada=true;g.userData.alas.material.color.setHex(0xe9e2cf);const h=grp(g,0,0.05,0);GD[q.id](h);h.scale.setScalar(0.01);K.sfx('drop');K.tween(420,k=>h.scale.setScalar(Math.max(0.01,(tl?1.0:1.12)*k)));kp.keep(U.tag(grp(g,0,0,dz/2-0.12),NG[q.id],{dy:0.12,color:CO})).el.style.fontSize='11px';G.done('kota',w);n++;
        U.after(n<6?1100:2600,()=>{if(n<6)p1();else{kp.clear();n=0;p2();}});}
      const NR={gambar:L('Menggambar denah','Drawing the plan'),fondasi:L('Membuat fondasi','Making the foundations'),dinding:L('Memasang dinding','Putting up walls'),atap:L('Memasang atap','Putting on the roof'),cat:L('Mengecat rumah','Painting the house')};
      function p2(){card.title(L('Membangun rumah','Building a house'));card.set(para(L('Apa yang dikerjakan lebih dulu? Ketuk kelima tahap sesuai urutannya.','What comes first? Tap the five stages in the right order.'),'margin:0'));card.fold(false);urut(U,G,{ids:profesi.RUMAH,nama:NR,model:RM,task:'rumah',hint:()=>bangun()[1],color:CO,next:p3});}
      /* part 3: a river with two banks; the beams are laid from the left */
      const js=profesi.jembatan(),WB={7:m.red,5:m.blue,3:m.yellow,2:m.green},HB={7:'#d7262e',5:'#2f6ea8',3:'#a87900',2:'#2f8a4c'},s=(tl?3.1:4.6)/18;let bl=[],lantai=null,truk=null;
      const soal=()=>{const q=js[n],j=bl.reduce((a,b)=>a+b,0);card.set(big(L(`Lebar sungai: ${q.n} meter`,`Width of the river: ${q.n} metres`),19)+para(L(`Pakai tepat ${q.k} balok.`,`Use exactly ${q.k} beams.`),'text-align:center;margin:0 0 6px')+`<p dir="ltr" style="margin:0;text-align:center;font-size:20px;font-weight:900">${[...bl,...Array(q.k-bl.length).fill('?')].join(' + ')}${bl.length?' = '+j:''}</p><div class="opts">${profesi.BALOK.map(v=>`<button type="button" dir="ltr" data-j="${v}" style="flex-basis:20%;background:${HB[v]};box-shadow:0 4px 0 rgba(0,0,0,.25);color:#fff">${v} m</button>`).join('')}</div>`);};
      function p3(){phase='jembatan';kp.clear();bl=[];const q=js[n],l=q.n*s,g=kp.keep(put(U,new THREE.Group(),0,0,0.6)),tp=tl?2.3:3.4;box(tp*2,0.1,3.0,X.water,g,[0,0.03,0],null,false);for(const a of [-1,1])box(tp-l/2,0.5,3.0,X.leaf2,g,[a*(tp+l/2)/2,0.25,0]);
        for(let i=0;i<=q.n;i++)box(0.02,0.02,i%5?0.12:0.26,m.white,g,[-l/2+i*s,0.1,1.2],null,false);lantai=grp(g,-l/2,0.55,0);truk=grp(g,-l/2-0.55,0.5,0);mobil(truk,m.orange);truk.scale.setScalar(tl?0.6:0.75);card.title(L(`Jembatan ${n+1} dari 3`,`Bridge ${n+1} of 3`));soal();card.fold(false);}
      card.on(b=>{if(!b.dataset.j||phase!=='jembatan'||!G.running)return;const v=+b.dataset.j,q=js[n],x=bl.reduce((a,c)=>a+c,0),w=V(0,1.9,0.6);bl.push(v);const o=grp(lantai,(x+v/2)*s,0,0);box(v*s-0.02,0.1,0.95,WB[v],o);for(const z of [-0.45,0.45])box(v*s-0.02,0.05,0.05,m.woodD,o,[0,0.28,z]);for(const z of [-0.45,0.45])for(const a of [-1,1])box(0.04,0.28,0.04,m.woodD,o,[a*(v*s/2-0.05),0.15,z]);U.hop(o,0.25,260);K.sfx('drop');soal();
        if(bl.length<q.k)return;phase='';U.after(520,()=>{if(x+v!==q.n){U.wrong(G,15,w);G.say(bangun()[2]);U.after(1000,p3);return;}G.done('jembatan',w);const a=truk.position.x,y=truk.position.y;K.tween(1500,k=>{truk.position.x=a-2*a*k;truk.position.y=y+0.08*Math.min(1,Math.min(k,1-k)*8);});n++;U.after(2200,()=>{if(n<3)p3();else wave(U,me);});});});
      p1();
    }
  },
  /* ---- dreams ---- */
  {
    id:'prf3',unit:'u30',no:81,says:cita,
    title:{id:'Tangga Cita-cita',en:'The Ladder to My Dream'},color:CO,shade:SH,icon:'star',
    blurb:{id:'Di perpustakaan: cocokkan kesukaan dengan pekerjaan, pilih bekal, dan hargai semua profesi',en:'In the library: match hobbies with jobs, choose good habits and respect every job'},time:210,max:345,
    goal:{id:'Apa cita-citamu? Cocokkan kesukaan dengan pekerjaan, pilih kebiasaan yang membawamu ke sana, lalu tunjukkan sikap yang baik.',
          en:'What do you want to be? Match what children like with a job, choose the habits that take you there, then show respect.'},
    how:{id:'Pilih pekerjaan yang cocok · ketuk 5 kebiasaan baik · pilih sikap yang benar · salah mengurangi 15 poin',en:'Choose the job that fits · tap 5 good habits · choose the right thing to do · a mistake costs 15 points'},
    build(G,R){
      const U=T.perpus(R),tl=tall();U.view(tl?2.4:3.4,0.6,1.9);
      G.say(L('Bu Guru: "Cita-cita yang tinggi dimulai dari kebiasaan kecil hari ini!"','Teacher: "Big dreams start with the small habits of today!"'));
      G.task('cocok',L('Cocokkan 4 pekerjaan','Match 4 jobs'),4,20);
      G.task('bekal',L('Pilih 5 kebiasaan baik','Choose 5 good habits'),5,13);
      G.task('sikap',L('Pilih 3 sikap yang benar','Do the right thing 3 times'),3,25);
      const card=U.card('');let now=null;const me=player(U,tl?-1.8:-2.9,-1.7,0.5);kid(U,'guruP',tl?1.8:2.9,-1.8,-0.5);
      const tampil=(f,id)=>{if(now)gone(U,now);now=panggung(U,0,0.6,1.05);const h=grp(now,0,0.08,0,-0.25);f[id](h);h.scale.setScalar(1.25);U.hop(h,0.2);};
      const NP={dokterhewan:L('Dokter hewan','Vet'),arsitek:L('Arsitek','Architect'),koki:L('Koki','Cook'),astronom:L('Astronom','Astronomer'),penulis:L('Penulis','Writer'),programmer:L('Pembuat program komputer','Computer programmer')};
      const QC={hewan:L('Aku suka merawat hewan dan sedih kalau mereka sakit.','I love looking after animals and I am sad when they are ill.'),bangunan:L('Aku suka menggambar rumah dan menyusun balok.','I like drawing houses and building with blocks.'),masak:L('Aku suka mencoba resep baru di dapur bersama Ibu.','I like trying new recipes in the kitchen with Mum.'),bintang:L('Aku suka mengamati bintang dan planet di malam hari.','I like watching the stars and planets at night.'),cerita:L('Aku suka mengarang cerita dan membaca banyak buku.','I like making up stories and reading lots of books.'),komputer:L('Aku suka memecahkan teka-teki dan membuat gim sederhana.','I like solving puzzles and making simple games.')};
      const q1=quiz(U,G,card,{list:profesi.cocok().map(q=>({id:q.id,opsi:q.opsi.map(x=>NP[x])})),task:'cocok',title:i=>L(`Pekerjaan yang cocok ${i+1} dari 4`,`The right job ${i+1} of 4`),hint:()=>cita()[0],body:q=>para(QC[q.id])+para(L('Pekerjaan apa yang cocok untukku?','Which job would suit me?'),'margin:0;font-weight:900'),show:q=>tampil(CK,q.id),pos:()=>V(0,2,0.6),next:()=>{gone(U,now);now=null;p2();}});
      const NK={belajar:L('Rajin belajar','Studying hard'),disiplin:L('Tepat waktu','Being on time'),tanya:L('Berani bertanya','Asking questions'),latihan:L('Terus berlatih','Practising every day'),menabung:L('Menabung','Saving money'),tunda:L('Menunda tugas','Putting off homework'),contek:L('Menyontek','Copying in a test'),begadang:L('Begadang','Staying up late')};
      function p2(){card.title(L('Bekal menuju cita-cita','What takes you to your dream'));card.set(para(L('Ketuk 5 kebiasaan yang mendekatkanmu pada cita-cita.','Tap the 5 habits that bring you closer to your dream.'),'margin:0'));card.fold(false);cari(U,G,{ids:profesi.bekal(),benar:id=>profesi.BAIK.includes(id),nama:NK,model:BK,task:'bekal',color:CO,hint:()=>cita()[1],next:()=>q3.show()});}
      const QS={kebersihan:[L('Petugas kebersihan sedang menyapu halaman sekolah. Apa yang kamu lakukan?','The cleaner is sweeping the school yard. What do you do?'),L('Menyapa dan tidak membuang sampah sembarangan','Say hello and never drop litter'),L('Pura-pura tidak melihat','Pretend not to see'),L('Membuang sampah karena nanti disapu','Drop litter, it will be swept up anyway')],
        ejek:[L('Ada yang mengejek pekerjaan ayah temanmu. Apa yang kamu lakukan?','Somebody makes fun of the job of your friend\'s father. What do you do?'),L('Mengatakan bahwa semua pekerjaan halal itu mulia','Say that every honest job is something to be proud of'),L('Ikut tertawa','Laugh as well'),L('Diam karena bukan urusanmu','Keep quiet, it is not your business')],
        berubah:[L('Dulu kamu ingin menjadi pilot, sekarang ingin menjadi guru. Bagaimana sikapmu?','You used to want to be a pilot, now you want to be a teacher. What do you think?'),L('Tidak apa-apa, yang penting tetap rajin belajar','That is fine, as long as I keep learning'),L('Malu dan tidak mau bercita-cita lagi','Be ashamed and stop dreaming'),L('Marah kepada diri sendiri','Be angry with myself')],
        gagal:[L('Kamu belum menang lomba yang kamu impikan. Apa yang kamu lakukan?','You did not win the contest you dreamed about. What do you do?'),L('Berlatih lagi dan mencoba tahun depan','Practise again and try next year'),L('Menyerah selamanya','Give up for ever'),L('Menyalahkan juri','Blame the judges')]};
      const q3=quiz(U,G,card,{list:profesi.sikap().map(id=>({id,opsi:QS[id].slice(1)})),task:'sikap',title:i=>L(`Sikap yang benar ${i+1} dari 3`,`The right thing to do ${i+1} of 3`),hint:()=>cita()[2],body:q=>para(QS[q.id][0],'margin:0'),show:q=>tampil(SK,q.id),pos:()=>V(0,2,0.6),next:()=>wave(U,me)});
      q1.show();
    }
  }]
});
})();
