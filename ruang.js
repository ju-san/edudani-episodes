/* Episode pack: Unit 10 "Bangun Ruang & Sudut" (rua1-rua3): solids, nets and volume, angles.
   Needs tempat.js listed before it in index.json. Nothing in it belongs to one country: it is the same in every language.
   Everything is picked at random by K.ruang, plain data without 3D, checked by test/ruang.mjs. */
(function(){
const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};
const kotak=(x,y,z)=>({v:[[-x,0,-z],[x,0,-z],[x,0,z],[-x,0,z],[-x,y,-z],[x,y,-z],[x,y,z],[-x,y,z]],f:[[0,1,2,3],[7,6,5,4],[3,2,6,7],[1,0,4,5],[2,1,5,6],[0,3,7,4]]});

const ruang={
  BANGUN:['kubus','balok','tabung','kerucut','bola','limas','prisma'],
  kenal:()=>shuffle(ruang.BANGUN).slice(0,6),
  // solids with flat faces: corners and faces (seen from outside, anticlockwise); edges follow from the faces
  POLI:{kubus:kotak(0.75,1.5,0.75),balok:kotak(1.15,1.0,0.6),
    limas:{v:[[-0.9,0,-0.9],[0.9,0,-0.9],[0.9,0,0.9],[-0.9,0,0.9],[0,1.6,0]],f:[[0,1,2,3],[3,2,4],[2,1,4],[1,0,4],[0,3,4]]},
    prisma:{v:[[-1.1,0,0.75],[-1.1,0,-0.75],[-1.1,1.3,0],[1.1,0,0.75],[1.1,0,-0.75],[1.1,1.3,0]],f:[[0,2,1],[3,4,5],[0,1,4,3],[0,3,5,2],[1,2,5,4]]}},
  rusuk(p){const s=new Set();for(const f of p.f)f.forEach((a,i)=>{const b=f[(i+1)%f.length];s.add(a<b?a+'-'+b:b+'-'+a);});return [...s].map(x=>x.split('-').map(Number));},
  jumlah:(b,apa)=>{const p=ruang.POLI[b];return apa==='sisi'?p.f.length:apa==='titik'?p.v.length:ruang.rusuk(p).length;},
  hitung(){const b=shuffle(Object.keys(ruang.POLI)),apa=shuffle(['sisi','rusuk','titik',pick(['sisi','rusuk','titik'])]);
    return b.map((x,i)=>{const n=ruang.jumlah(x,apa[i]);return {b:x,apa:apa[i],opsi:[n,...shuffle([n-2,n-1,n+1,n+2,n+3].filter(k=>k>3)).slice(0,3)]};});},
  benda:()=>shuffle(ruang.BANGUN).slice(0,5).map(b=>({b,opsi:[b,...shuffle(ruang.BANGUN.filter(x=>x!==b)).slice(0,2)]})),
  // --- nets: six squares [column,row]; folding rolls a cube over them, every square must get its own side ---
  ARAH:[[1,0],[-1,0],[0,1],[0,-1]],
  lipat(sel){const key=c=>c+'',ada=new Set(sel.map(key)),seen=new Map([[key(sel[0]),[0,1,2,3,4,5]]]),q=[sel[0]]; // [down,up,right,left,front,back]
    const roll=([d,u,r,l,f,b],[x,y])=>x===1?[r,l,u,d,f,b]:x===-1?[l,r,d,u,f,b]:y===1?[f,b,r,l,u,d]:[b,f,r,l,d,u];
    while(q.length){const c=q.shift();for(const a of ruang.ARAH){const t=[c[0]+a[0],c[1]+a[1]],k=key(t);if(ada.has(k)&&!seen.has(k)){seen.set(k,roll(seen.get(key(c)),a));q.push(t);}}}
    return seen.size===6&&new Set([...seen.values()].map(s=>s[0])).size===6;},
  acak(){const s=[[rnd(4),rnd(3)]];while(s.length<6){const c=pick(s),a=pick(ruang.ARAH),t=[c[0]+a[0],c[1]+a[1]];if(t[0]>=0&&t[0]<4&&t[1]>=0&&t[1]<3&&!s.some(x=>x[0]===t[0]&&x[1]===t[1]))s.push(t);}return ruang.rapi(s);},
  // to the corner, and always in the same order
  rapi(s){const x=Math.min(...s.map(c=>c[0])),y=Math.min(...s.map(c=>c[1]));return s.map(c=>[c[0]-x,c[1]-y]).sort((a,b)=>a[1]-b[1]||a[0]-b[0]);},
  jaring(){const sudah=new Set();return [0,1,2].map(()=>{const ambil=ok=>{for(;;){const s=ruang.acak(),k=JSON.stringify(s);if(ruang.lipat(s)===ok&&!sudah.has(k)){sudah.add(k);return s;}}};return [ambil(true),ambil(false),ambil(false)];});},
  // --- small cubes: heights per row (from the back) and column; never lower at the back, so that every pile can be seen ---
  isi:h=>h.flat().reduce((a,b)=>a+b,0),
  dekat:n=>[n,...shuffle([n-4,n-3,n-2,n-1,n+1,n+2,n+3,n+4].filter(k=>k>1)).slice(0,3)],
  tumpuk(){const penuh=()=>{const p=2+rnd(3),l=2+rnd(2),t=2+rnd(2);return Array.from({length:l},()=>Array(p).fill(t));};
    const tangga=()=>{for(;;){const a=Array(3).fill(3),h=[0,1,2].map(r=>{for(let c=0;c<3;c++)a[c]=r?rnd(a[c]+1):1+rnd(3);return a.slice();}),n=ruang.isi(h);if(n>=8&&n<=17&&new Set(h.flat()).size>2&&h[2].some(Boolean))return h;}};
    const out=[];for(const f of [penuh,penuh,tangga,tangga]){let h;do h=f();while(out.some(o=>ruang.isi(o.h)===ruang.isi(h)));out.push({h,opsi:ruang.dekat(ruang.isi(h))});}return out;},
  // a box of p x l x t that is filled in part; how many are missing?
  sisa(){const out=[];while(out.length<2){const p=2+rnd(3),l=2,t=2+rnd(2),n=p*l*t,ada=p*l+1+rnd(n-p*l-2);if(n-ada<2||out.some(o=>o.p===p&&o.t===t))continue;out.push({p,l,t,ada,opsi:ruang.dekat(n-ada)});}return out;},
  // --- angles ---
  JENIS:['lancip','siku','tumpul'],
  besar:j=>j==='siku'?90:j==='lancip'?25+rnd(8)*5:110+rnd(9)*5,
  jenis(){const a=shuffle([...ruang.JENIS,...ruang.JENIS]);return a.map(t=>({tanya:t,sudut:shuffle(ruang.JENIS).map(j=>({j,besar:ruang.besar(j),putar:rnd(4)*15}))}));},
  putar:()=>shuffle([30,45,60,75,90,105,120,135,150]).slice(0,4),
  sudutJam:h=>Math.min(30*h,360-30*h),
  jam:()=>shuffle([1,2,3,4,5,6]).slice(0,3).map(h=>{const a=ruang.sudutJam(h);return {h,opsi:[a,...shuffle([30,45,60,90,120,150,180].filter(x=>x!==a)).slice(0,3)]};})
};
K.ruang=ruang;
if(!K.kit||!K.tempat)return; // plain data only (tests)

const {m,PI,V}=K.kit,L=K.kit.L||((id)=>id),T=K.tempat,{box,part,ell,M}=K,esc=T.esc;
const {put,grp,kid,me:player,wave,para,big,touch,cyl,ball,cone,quiz,gone}=T.alat;
const CO='#cf4f88',SH='#973161',v3=(x,y,z)=>new THREE.Vector3(x,y,z);
const pinkM=M(0xe58ab0),soft=M(0xf6dbe6),line=M(0x4a2a3a),mark=M(0xd7262e);

const NAMA=()=>({kubus:L('Kubus','Cube'),balok:L('Balok','Cuboid'),tabung:L('Tabung','Cylinder'),kerucut:L('Kerucut','Cone'),bola:L('Bola','Sphere'),limas:L('Limas segi empat','Square pyramid'),prisma:L('Prisma segitiga','Triangular prism')});
function poly(b,mt){const p=ruang.POLI[b],a=[];for(const f of p.f)for(let i=1;i<f.length-1;i++)for(const k of [f[0],f[i],f[i+1]])a.push(...p.v[k]);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(a,3));g.computeVertexNormals();mt=mt.clone();mt.side=THREE.DoubleSide;return new THREE.Mesh(g,mt);}
const rod=(g,a,b,r,mt)=>{const p=v3(...a),q=v3(...b),o=part(cyl(r,p.distanceTo(q),r,10),mt,g,null,null,false);o.position.copy(p).add(q).multiplyScalar(0.5);o.quaternion.setFromUnitVectors(v3(0,1,0),q.sub(p).normalize());return o;};
// a solid with its bottom at y=0, about 1.5 high
function solid(b,mt=pinkM){const g=grp();
  if(b==='tabung')part(cyl(0.65,1.5,0.65,48),mt,g,[0,0.75,0]);else if(b==='kerucut')part(cone(0.75,1.6,48),mt,g,[0,0.8,0]);else if(b==='bola')part(ball(0.8,40,28),mt,g,[0,0.8,0]);
  else{const o=poly(b,mt);o.castShadow=true;g.add(o);const p=ruang.POLI[b];for(const [i,j] of ruang.rusuk(p))rod(g,p.v[i],p.v[j],0.02,line);}
  return g;}
// things from every day
const BENDA={
  kubus(){const g=grp();box(1.3,1.3,1.3,m.white,g,[0,0.65,0]);const d=(p)=>part(ball(0.1,14,10),m.dark,g,p,null,false);d([0,1.3,0]);for(const [a,b] of [[-0.35,-0.35],[0.35,0.35],[0,0]])d([a,0.65+b,0.65]);for(const a of [-0.33,0.33])for(const b of [-0.35,0,0.35])d([0.65,0.65+b,a]);for(const a of [-0.33,0.33])d([-0.65,0.65+a,a]);return g;},
  balok(){const g=grp();box(1.9,0.85,1.15,m.card,g,[0,0.42,0]);box(1.96,0.24,1.21,m.red,g,[0,0.85,0]);box(0.7,0.3,0.02,m.white,g,[0,0.42,0.59],null,false);return g;},
  tabung(){const g=grp();part(cyl(0.6,1.5,0.6,44),m.red,g,[0,0.75,0]);part(cyl(0.605,0.7,0.605,44),m.white,g,[0,0.75,0],null,false);for(const y of [0.02,1.5])part(cyl(0.63,0.06,0.63,44),m.grey,g,[0,y,0]);part(ball(0.2),m.orange,g,[0,0.75,0.5],null,false);return g;},
  kerucut(){const g=grp();part(cone(0.75,1.6,44),m.teal,g,[0,0.8,0]);[[0.2,0.5,0.52],[-0.3,0.35,0.52],[0.05,0.95,0.29],[0.42,0.25,0.46]].forEach((p,i)=>part(ball(0.09,14,10),[m.yellow,m.pink,m.white][i%3],g,p,null,false));part(ball(0.17),m.yellow,g,[0,1.62,0]);return g;},
  bola(){const g=grp();const t=K.canvasTex(512,256,x=>{['#d7262e','#ffffff','#2f6ea8','#ffffff','#f3c33c','#ffffff'].forEach((c,i)=>{x.fillStyle=c;x.fillRect(i*86,0,87,256);});x.fillStyle='#fff';x.fillRect(0,0,512,18);x.fillRect(0,238,512,18);});part(ball(0.8,40,28),new THREE.MeshStandardMaterial({map:t,roughness:0.6}),g,[0,0.8,0]);return g;},
  limas(){const g=grp();g.add(poly('limas',M(0xe3bd6e)));for(let i=1;i<6;i++){const w=1.82*(1-i/6);for(const s of [0,1,2,3]){const h=grp(g);h.rotation.y=s*PI/2;box(w,0.02,0.02,M(0xb98d44),h,[0,i*1.6/6,w/2],null,false);}}return g;},
  prisma(){const g=grp();g.add(poly('prisma',m.orange));const q=new THREE.Shape();q.moveTo(-0.3,0);q.lineTo(0.3,0);q.lineTo(0,0.95);q.closePath();const d=new THREE.Mesh(new THREE.ShapeGeometry(q),m.dark);d.position.set(1.105,0.01,0);d.rotation.y=PI/2;g.add(d);g.rotation.y=-0.9;const o=grp();o.add(g);return o;}
};

const bentuk=()=>[L('Belum tepat. Baca lagi cirinya, lalu lihat bentuk setiap sisinya.','Not quite. Read the clue again, then look at the shape of every face.'),L('Hitung lagi. Rusuk adalah garis tempat dua sisi bertemu, dan titik sudut adalah ujung rusuk.','Count again. An edge is the line where two faces meet, and a corner is where edges end.'),L('Belum tepat. Perhatikan sisi-sisinya: datar, lengkung, atau runcing?','Not quite. Look at its faces: are they flat, curved or pointed?')];
const bengkel=()=>[L('Jaring-jaring itu tidak bisa menjadi kubus, karena ada dua sisi yang bertumpuk.','That net does not make a cube, because two faces land on the same place.'),L('Hitung per lapisan. Ingat, ada kubus yang tertutup di bawah dan di belakang.','Count layer by layer. Remember that some cubes are hidden below and behind.'),L('Hitung isi kotak penuh: panjang × lebar × tinggi. Lalu kurangi yang sudah ada.','Work out the full box: length × width × height. Then take away what is already there.')];
const sudut=()=>[L('Belum tepat. Bandingkan dengan sudut siku-siku, seperti pojok buku.','Not quite. Compare it with a right angle, like the corner of a book.'),L('Belum pas. Satu garis kecil sama dengan 15 derajat.','Not quite. One small line is 15 degrees.'),L('Belum tepat. Jarak dari satu angka jam ke angka berikutnya adalah 30 derajat.','Not quite. From one number on the clock to the next is 30 degrees.')];

K.addPack({
  units:[{id:'u10',premium:true,title:{id:'Bangun Ruang & Sudut',en:'Solids & Angles'},color:CO,shade:SH}],
  episodes:[
  /* ---- solids ---- */
  {
    id:'rua1',unit:'u10',no:28,says:bentuk,
    title:{id:'Pameran Bangun Ruang',en:'Exhibition of Solids'},color:CO,shade:SH,icon:'trophy',
    blurb:{id:'Di lab: kenali bangun ruang, hitung sisi dan rusuknya, lalu cari di benda sehari-hari',en:'In the lab: get to know solids, count faces and edges, then find them in everyday things'},time:210,max:380,
    goal:{id:'Selamat datang di pameran bangun ruang! Cari bangun dari cirinya, hitung sisi, rusuk, dan titik sudutnya, lalu cocokkan dengan benda sehari-hari.',
          en:'Welcome to the exhibition of solids! Find them by their clues, count faces, edges and corners, then match them with everyday things.'},
    how:{id:'Ketuk bangun yang sesuai cirinya · pilih jumlah dan nama yang benar · salah mengurangi 15 poin',en:'Tap the solid that fits the clue · choose the right number and name · a mistake costs 15 points'},
    build(G,R){
      const U=T.lab(R);U.view(3.9,0.5,2.3);
      G.say(L('Bu Guru: "Benda di sekitar kita punya bentuk. Ayo lihat dari semua sisi!"','Teacher: "Everything around us has a shape. Let us look at it from every side!"'));
      G.task('kenal',L('Temukan 6 bangun','Find 6 solids'),6,15);
      G.task('hitung',L('Hitung 4 bangun','Count 4 solids'),4,25);
      G.task('benda',L('Cocokkan 5 benda','Match 5 things'),5,15);
      const card=U.card('');card.el.classList.add('tall');const N=NAMA();let n=0,phase='kenal';const show=[],cols=[m.red,m.blue,m.green,m.orange,m.purple,m.teal,m.yellow];
      const ask=ruang.kenal(),C={kubus:L('Punya 6 sisi persegi yang sama besar.','It has 6 square faces of the same size.'),balok:L('Punya 6 sisi dan bentuknya memanjang, seperti kotak sepatu.','It has 6 faces and is longer than it is high, like a shoe box.'),tabung:L('Punya 2 sisi lingkaran dan 1 sisi lengkung.','It has 2 round flat faces and 1 curved side.'),kerucut:L('Alasnya lingkaran dan punya satu titik puncak.','Its base is a circle and it has one point at the top.'),bola:L('Tidak punya rusuk dan tidak punya titik sudut.','It has no edges and no corners.'),limas:L('Alasnya persegi, dan 4 sisi segitiganya bertemu di puncak.','Its base is a square, and 4 triangles meet at the top.'),prisma:L('Punya 2 sisi segitiga dan 3 sisi persegi panjang.','It has 2 triangles and 3 rectangles.')};
      T.alat.shuffle(ruang.BANGUN).forEach((b,i)=>{const g=put(U,new THREE.Group(),i<4?-2.85+i*1.9:-1.9+(i-4)*1.9,0,i<4?-1.35:0.85),s=solid(b,cols[i]);part(cyl(0.72,0.22),m.white,g,[0,0.11,0]);s.position.y=0.22;s.scale.setScalar(0.62);g.add(s);touch(g,[1.6,1.5,1.4],[0,0.75,0]);U.tick((dt,t)=>{s.rotation.y=t*0.5+i;});show.push(g);
        g.userData.tap=()=>{if(!G.running||phase!=='kenal'||g.userData.set)return;const v=V(g.position.x,1.7,g.position.z);if(b!==ask[n]){U.wrong(G,15,v);G.say(bentuk()[0]);return;}
          g.userData.set=true;phase='';U.hop(g,0.25);show.push(U.tag(g,N[b],{dy:1.45,color:CO}));G.done('kenal',v);n++;U.after(1300,()=>{if(n<6)p1();else{show.splice(0).forEach(o=>o.el?o.remove():gone(U,o));kids();q2.show();}});};});
      function p1(){phase='kenal';card.title(L(`Bangun ${n+1} dari 6`,`Solid ${n+1} of 6`));card.set(big(C[ask[n]],17)+para(L('Bangun mana itu? Ketuk di pameran.','Which solid is it? Tap it in the exhibition.'),'margin:0;text-align:center'));card.fold(false);}
      const kids=()=>{const a=player(U,-3.1,-0.3,0.7,1.1);kid(U,'murJ',3.1,-0.3,-0.7,1.1);wave(U,a,1500);part(cyl(1.5,0.3,1.6,48),m.white,U.W,[0,0.15,0.4]);};
      let cur=null;const stage=s=>{if(cur)gone(U,cur);cur=put(U,s,0,0.3,0.4);const o=cur;o.scale.setScalar(0.01);K.tween(400,k=>o.scale.setScalar(0.01+0.99*k));};U.tick((dt)=>{if(cur)cur.rotation.y+=dt*0.55;});
      /* part 2: the edges or corners that must be counted are red */
      const Q={sisi:L('Berapa banyak sisinya?','How many faces does it have?'),rusuk:L('Berapa banyak rusuknya?','How many edges does it have?'),titik:L('Berapa banyak titik sudutnya?','How many corners does it have?')};
      const q2=quiz(U,G,card,{list:ruang.hitung(),task:'hitung',basis:20,title:i=>L(`Hitung ${i+1} dari 4`,`Count ${i+1} of 4`),hint:()=>bentuk()[1],body:q=>big(N[q.b],20)+`<p style="margin:0;text-align:center;font-weight:900;color:${SH}">${esc(Q[q.apa])}</p>`,
        show:q=>{const s=solid(q.b),p=ruang.POLI[q.b];s.traverse(o=>{if(o.isMesh&&o.material.side===THREE.DoubleSide){o.material.transparent=true;o.material.opacity=0.72;}});if(q.apa==='rusuk')for(const [i,j] of ruang.rusuk(p))rod(s,p.v[i],p.v[j],0.035,mark);if(q.apa==='titik')p.v.forEach(a=>part(ball(0.1,16,12),mark,s,a,null,false));stage(s);},pos:()=>V(0,2.3,0.4),next:()=>q3.show()});
      /* part 3 */
      const q3=quiz(U,G,card,{list:ruang.benda().map(q=>({b:q.b,opsi:q.opsi.map(x=>N[x])})),task:'benda',title:i=>L(`Benda ${i+1} dari 5`,`Thing ${i+1} of 5`),hint:()=>bentuk()[2],body:()=>big(L('Benda ini berbentuk apa?','What shape is this thing?'),18),show:q=>stage(BENDA[q.b]()),pos:()=>V(0,2.3,0.4),next:()=>{}});
      p1();
    }
  },
  /* ---- nets and volume ---- */
  {
    id:'rua2',unit:'u10',no:29,says:bengkel,
    title:{id:'Bengkel Kubus',en:'Cube Workshop'},color:CO,shade:SH,icon:'pencil',
    blurb:{id:'Di bengkel: lipat jaring-jaring kubus, hitung kubus satuan, dan isi kotak sampai penuh',en:'In the workshop: fold cube nets, count unit cubes and fill boxes to the top'},time:240,max:380,
    goal:{id:'Ayo bekerja di bengkel kubus! Pilih jaring-jaring yang bisa dilipat menjadi kubus, hitung tumpukan kubus kecil, lalu cari berapa kubus yang masih kurang.',
          en:'Let us work in the cube workshop! Choose the net that folds into a cube, count piles of small cubes, then find out how many are still missing.'},
    how:{id:'Ketuk jaring-jaring yang benar · pilih jumlah kubus · salah mengurangi 15 poin',en:'Tap the right net · choose the number of cubes · a mistake costs 15 points'},
    build(G,R){
      const U=T.lab(R);if(K.camera.aspect>=0.9)K.view.phi=0.75;else K.view.phi=0.85;U.view(3.7,0.6,2.2);
      G.say(L('Pak Guru: "Bayangkan dulu lipatannya di kepala. Baru kemudian pilih!"','Teacher: "Fold it in your head first. Only then choose!"'));
      G.task('jaring',L('Pilih 3 jaring-jaring','Choose 3 nets'),3,35);
      G.task('isi',L('Hitung 4 tumpukan','Count 4 piles'),4,25);
      G.task('sisa',L('Penuhi 2 kotak','Fill 2 boxes'),2,30);
      const card=U.card('');let n=0,phase='',live=[];player(U,-4.0,-1.6,0.8);kid(U,'murJ',4.0,-1.6,-0.8);
      /* part 1: every square hangs on its neighbour, so the net can really be folded */
      const S=0.5,face=[m.red,m.blue,m.green,m.orange,m.purple,m.teal];
      function net(sel,col){const g=grp(),hs=[],k=c=>c+'',w=Math.max(...sel.map(c=>c[0]))+1,h=Math.max(...sel.map(c=>c[1]))+1;
        const root=sel.slice().sort((a,b)=>Math.hypot(a[0]-(w-1)/2,a[1]-(h-1)/2)-Math.hypot(b[0]-(w-1)/2,b[1]-(h-1)/2))[0],seen=new Set([k(root)]),q=[[root,grp(g,(root[0]-(w-1)/2)*S,0.03,(root[1]-(h-1)/2)*S)]];
        const tile=o=>{box(S*0.96,0.035,S*0.96,col,o,[0,0,0]);box(S*0.7,0.037,S*0.7,soft,o,[0,0,0],null,false);};tile(q[0][1]);
        while(q.length){const [c,o]=q.shift();for(const [x,z] of ruang.ARAH){const t=[c[0]+x,c[1]+z];if(seen.has(k(t))||!sel.some(s=>k(s)===k(t)))continue;seen.add(k(t));const hinge=grp(o,x*S/2,0,z*S/2),mid=grp(hinge,x*S/2,0,z*S/2);tile(mid);hs.push([hinge,x,z]);q.push([t,mid]);}}
        g.userData.fold=a=>hs.forEach(([o,x,z])=>{o.rotation.z=x*a;o.rotation.x=-z*a;});return g;}
      const js=ruang.jaring();
      function p1(){phase='jaring';live.splice(0).forEach(o=>gone(U,o));card.title(L(`Jaring-jaring ${n+1} dari 3`,`Net ${n+1} of 3`));card.set(para(L('Jaring-jaring mana yang bisa dilipat menjadi kubus? Ketuk!','Which net can be folded into a cube? Tap it!'),'margin:0;text-align:center'));card.fold(false);
        T.alat.shuffle(js[n].map((s,i)=>[s,i])).forEach(([s,i],j)=>{const g=put(U,new THREE.Group(),-2.45+j*2.45,0,0.2),o=net(s,face[(n*3+j)%6]);box(2.25,0.03,1.8,m.white,g,[0,0.012,0],null,false);o.scale.setScalar(1.02);g.add(o);touch(g,[2.3,0.8,2.0],[0,0.3,0]);live.push(g);
          let busy=false;g.userData.tap=()=>{if(!G.running||phase!=='jaring'||busy)return;busy=true;const v=V(g.position.x,1.6,0.2);
            if(i){U.wrong(G,15,v);G.say(bengkel()[0]);K.tween(1100,k=>o.userData.fold(k*PI/2)).then(()=>K.tween(700,k=>o.userData.fold((1-k)*PI/2))).then(()=>{busy=false;});return;}
            phase='';K.tween(1400,k=>o.userData.fold(k*PI/2)).then(()=>{if(U.alive())U.hop(g,0.35);});G.done('jaring',v);n++;U.after(2900,()=>{if(n<3)p1();else{live.splice(0).forEach(x=>gone(U,x));q2.show();}});};});}
      /* part 2 and 3: piles of small cubes */
      const A=0.56,tone=[m.teal,m.yellow,m.pink,m.orange];let pile=null;
      const clear=()=>{if(pile)gone(U,pile);pile=put(U,new THREE.Group(),0,0.02,0.5);const p=pile;p.rotation.y=-0.42;p.scale.setScalar(1.25);return p;};
      const cube=(g,x,y,z,mt)=>{box(A*0.94,A*0.94,A*0.94,mt,g,[x,y,z]);};
      const q2=quiz(U,G,card,{list:ruang.tumpuk(),task:'isi',basis:20,title:i=>L(`Tumpukan ${i+1} dari 4`,`Pile ${i+1} of 4`),hint:()=>bengkel()[1],body:()=>big(L('Berapa kubus kecil di tumpukan ini?','How many small cubes are in this pile?'),18)+para(L('Geser layar untuk melihat dari sisi lain.','Drag the screen to see it from another side.'),'margin:0;text-align:center;font-size:13px'),
        show:q=>{const g=clear(),l=q.h.length,p=q.h[0].length;q.h.forEach((r,z)=>r.forEach((t,x)=>{for(let y=0;y<t;y++)cube(g,(x-(p-1)/2)*A,(y+0.5)*A,(z-(l-1)/2)*A,tone[y]);}));},pos:()=>V(0,2.2,0.5),next:()=>q3.show()});
      const q3=quiz(U,G,card,{list:ruang.sisa(),task:'sisa',basis:20,title:i=>L(`Kotak ${i+1} dari 2`,`Box ${i+1} of 2`),hint:()=>bengkel()[2],body:q=>para(L('Berapa kubus lagi supaya kotak ini penuh?','How many more cubes fill this box to the top?'),'text-align:center;margin:0 0 4px')+`<p dir="ltr" style="text-align:center;font-weight:900;font-size:20px;color:${SH};margin:0">${q.p} × ${q.l} × ${q.t}</p>`,
        show:q=>{const g=clear(),w=q.p*A,d=q.l*A,h=q.t*A,c=[[-w/2,-d/2],[w/2,-d/2],[w/2,d/2],[-w/2,d/2]];c.forEach(([x,z],i)=>{const [a,b]=c[(i+1)%4];rod(g,[x,0,z],[x,h,z],0.025,line);for(const y of [0,h])rod(g,[x,y,z],[a,y,b],0.025,line);});
          const pos=i=>[((i%q.p)-(q.p-1)/2)*A,(Math.floor(i/(q.p*q.l))+0.5)*A,(Math.floor(i/q.p)%q.l-(q.l-1)/2)*A];for(let i=0;i<q.ada;i++)cube(g,...pos(i),tone[Math.floor(i/(q.p*q.l))]);g.userData.rest=()=>{for(let i=q.ada;i<q.p*q.l*q.t;i++)U.after((i-q.ada)*90,()=>{if(g.visible){cube(g,...pos(i),m.purple);K.sfx('pick');}});};},
        right:()=>pile.userData.rest(),gap:2300,pos:()=>V(0,2.4,0.5),next:()=>{}});
      p1();
    }
  },
  /* ---- angles ---- */
  {
    id:'rua3',unit:'u10',no:30,says:sudut,
    title:{id:'Detektif Sudut',en:'Angle Detective'},color:CO,shade:SH,icon:'search',
    blurb:{id:'Di halaman: bedakan sudut lancip, siku-siku, dan tumpul, putar jarum, dan baca sudut jam',en:'In the yard: tell acute, right and obtuse angles apart, turn the pointer and read clock angles'},time:210,max:380,
    goal:{id:'Sudut ada di mana-mana! Cari sudut lancip, siku-siku, dan tumpul, putar jarum ke sudut yang diminta, lalu hitung sudut pada jam.',
          en:'Angles are everywhere! Find acute, right and obtuse angles, turn the pointer to the angle you are asked for, then work out the angles on a clock.'},
    how:{id:'Ketuk sudut yang diminta · tekan + dan − untuk memutar jarum · salah mengurangi 15 poin',en:'Tap the angle you are asked for · press + and − to turn the pointer · a mistake costs 15 points'},
    build(G,R){
      const U=T.halaman(R),PHI=1.2,LEAN=PHI-PI/2;K.view.phi=PHI;U.view(3.6,0.4,2.6); // the boards lean back so that they face the camera: an angle must look as big as it is
      G.say(L('Bu Guru: "Sudut siku-siku besarnya 90 derajat. Pakai itu untuk membandingkan, ya!"','Teacher: "A right angle is 90 degrees. Use it to compare!"'));
      G.task('jenis',L('Kenali 6 sudut','Recognise 6 angles'),6,15);
      G.task('putar',L('Putar jarum 4 kali','Turn the pointer 4 times'),4,25);
      G.task('jam',L('Baca 3 sudut jam','Read 3 clock angles'),3,25);
      const card=U.card('');let n=0,phase='';const live=[];
      const NJ={lancip:[L('Sudut lancip','Acute angle'),L('Lebih kecil dari 90 derajat.','Smaller than 90 degrees.')],siku:[L('Sudut siku-siku','Right angle'),L('Tepat 90 derajat.','Exactly 90 degrees.')],tumpul:[L('Sudut tumpul','Obtuse angle'),L('Lebih besar dari 90 derajat.','Bigger than 90 degrees.')]},rad=d=>d*PI/180;
      const arm=(g,d,len,w,mt,z)=>{const a=grp(g);a.rotation.z=rad(d);box(len,w,0.07,mt,a,[len/2,0,z]);part(cone(w*0.95,w*1.8,4),mt,a,[len+w*0.7,0,z],[0,0,-PI/2],false).scale.z=0.4;return a;};
      const board=(x,w,h,z=-0.6)=>{const g=put(U,new THREE.Group(),x,0.45,z);g.rotation.x=LEAN;box(w+0.12,h+0.12,0.08,m.woodD,g,[0,h/2+0.28,-0.06]);box(w,h,0.06,m.white,g,[0,h/2+0.28,-0.02],null,false);for(const s of [-1,1]){box(0.09,0.9,0.09,m.woodD,g,[s*(w/2-0.2),0,-0.1]);box(0.09,1.9,0.09,m.woodD,g,[s*(w/2-0.2),0.55,-0.5],[0.45,0,0]);}return g;};
      player(U,-3.2,1.5,0.5);kid(U,'murJ',3.2,1.5,-0.5);
      /* part 1 */
      const list=ruang.jenis();
      function p1(){phase='jenis';live.splice(0).forEach(o=>gone(U,o));const q=list[n],[a,b]=NJ[q.tanya];card.title(L(`Sudut ${n+1} dari 6`,`Angle ${n+1} of 6`));card.set(big(a,21)+para(b+' '+L('Ketuk papan yang cocok.','Tap the board that fits.'),'margin:0;text-align:center'));card.fold(false);
        q.sudut.forEach((s,i)=>{const g=board(-2.25+i*2.25,2.05,2.1),c=grp(g),from=s.putar,to=from+s.besar,pts=[0,1,2].map(k=>k===0?[0,0]:[Math.cos(rad(k===1?from:to)),Math.sin(rad(k===1?from:to))]);
          const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);c.position.set(-(Math.min(...xs)+Math.max(...xs))/2,1.33-(Math.min(...ys)+Math.max(...ys))/2,0.03);c.scale.setScalar(0.85);arm(c,from,0.85,0.1,m.blue,0.02);arm(c,to,0.85,0.1,m.blue,0.02);part(ball(0.08,16,12),m.red,c,[0,0,0.05],null,false);
          part(new THREE.TorusGeometry(0.34,0.025,8,30,rad(s.besar)),m.orange,c,[0,0,0.04],[0,0,rad(from)],false);touch(g,[2.2,2.5,0.5],[0,1.35,0]);live.push(g);
          g.userData.tap=()=>{if(!G.running||phase!=='jenis')return;const v=V(g.position.x,2.7,-0.5);if(s.j!==q.tanya){U.wrong(G,15,v);G.say(sudut()[0]);return;}phase='';G.done('jenis',v);const t=U.tag(g,s.besar+'°',{dy:2.6,cls:'big',color:CO});U.hop(g,0.18);n++;U.after(1500,()=>{t.remove();if(n<6)p1();else{live.splice(0).forEach(o=>gone(U,o));n=0;dial();p2();}});};});}
      /* part 2: a protractor with a line every 15 degrees */
      let g2=null,hand=null,deg=0,sweep=null;const want=ruang.putar();
      function dial(){g2=board(0,4.5,2.6);const c=grp(g2,0,0.55,0.04);part(new THREE.CircleGeometry(1.85,64,0,PI),soft,c,[0,0,-0.012],null,false);
        for(let d=0;d<=180;d+=15){const a=grp(c);a.rotation.z=rad(d);box(d%45?0.2:0.34,0.035,0.04,line,a,[1.85-(d%45?0.1:0.17),0,0.02],null,false);if(d%45===0){const o=grp(c,Math.cos(rad(d))*1.28,Math.sin(rad(d))*1.28+(d%180?0:0.14),0.05),t=K.canvasTex(160,96,x=>{x.direction='ltr';x.fillStyle='#4a2a3a';x.font='900 62px Nunito, sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(d+'°',80,52);}),p=new THREE.Mesh(new THREE.PlaneGeometry(0.5,0.3),new THREE.MeshBasicMaterial({map:t,transparent:true}));o.add(p);}}
        arm(c,0,1.5,0.06,m.grey,0.05);hand=arm(c,0,1.45,0.1,m.red,0.1);part(ball(0.1,18,14),m.dark,c,[0,0,0.1],null,false);sweep=c;}
      let turn=false;const draw=()=>card.set(`<p style="font-size:15px;text-align:center;margin:0">${esc(L('Putar jarum merah ke:','Turn the red pointer to:'))} <b dir="ltr" style="font-size:24px;color:${SH}">${want[n]}°</b></p><div class="opts" dir="ltr"><button type="button" data-p="-15" style="flex:1 1 25%;font-size:22px">−</button><button type="button" data-p="15" style="flex:1 1 25%;font-size:22px">+</button><button type="button" data-ok="1" style="flex:1 1 35%;background:#2f9e5b;box-shadow:0 3px 0 #21703f">${esc(L('Sudah pas','That is right'))}</button></div>`);
      function p2(){phase='putar';card.title(L(`Jarum ${n+1} dari 4`,`Pointer ${n+1} of 4`));draw();card.fold(false);}
      card.on(b=>{if(!G.running||phase!=='putar')return;const d=b.dataset;
        if(d.p){if(turn)return;const a=deg,t=Math.max(0,Math.min(180,deg+ +d.p));if(a===t)return;deg=t;turn=true;K.sfx('pick');K.tween(160,k=>{hand.rotation.z=rad(a+(t-a)*k);}).then(()=>{turn=false;});return;}
        if(!d.ok)return;const v=V(0,3.1,-0.5);if(deg!==want[n]){U.wrong(G,15,v);G.say(sudut()[1]);return;}
        phase='';G.done('putar',v);U.hop(g2,0.12);n++;U.after(1300,()=>{if(n<4)p2();else{gone(U,g2);clock();q3.show();}});});
      /* part 3 */
      let hh=null;function clock(){const g=put(U,new THREE.Group(),0,0,-0.6);box(0.16,0.9,0.16,m.woodD,g,[0,0.45,-0.1]);part(cyl(0.7,0.1),m.woodD,g,[0,0.05,-0.1]);const c=grp(g,0,1.85,0);c.rotation.x=LEAN;part(cyl(1.35,0.16,1.35,56),m.teal,c,[0,0,-0.06],[PI/2,0,0]);part(cyl(1.22,0.04,1.22,56),m.white,c,[0,0,0.03],[PI/2,0,0],false);
        for(let i=1;i<=12;i++){const a=rad(90-i*30),t=K.canvasTex(96,96,x=>{x.fillStyle='#17202b';x.font='900 66px Nunito, sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(String(i),48,52);}),p=new THREE.Mesh(new THREE.PlaneGeometry(0.34,0.34),new THREE.MeshBasicMaterial({map:t,transparent:true}));p.position.set(Math.cos(a)*0.99,Math.sin(a)*0.99,0.07);c.add(p);}
        arm(c,90,0.66,0.07,m.blue,0.1);hh=arm(c,90,0.4,0.11,m.red,0.14);part(ball(0.09,18,14),m.dark,c,[0,0,0.14],null,false);c.userData.arc=null;g2=c;}
      const q3=quiz(U,G,card,{list:ruang.jam().map(q=>({h:q.h,opsi:q.opsi.map(x=>x+'°')})),task:'jam',basis:20,title:i=>L(`Jam ${i+1} dari 3`,`Clock ${i+1} of 3`),hint:()=>sudut()[2],body:q=>`<p dir="ltr" style="text-align:center;font-size:24px;font-weight:900;color:${SH};margin:0 0 4px">${q.h}:00</p>`+para(L('Berapa besar sudut di antara kedua jarum?','How big is the angle between the two hands?'),'margin:0;text-align:center'),
        show:q=>{const c=g2;if(c.userData.arc){c.remove(c.userData.arc);c.userData.arc=null;}const a=hh.rotation.z,b=rad(90-q.h*30);K.tween(600,k=>{hh.rotation.z=a+(b-a)*k;}).then(()=>{if(!U.alive())return;c.userData.arc=part(new THREE.TorusGeometry(0.3,0.03,8,36,rad(q.h*30)),m.orange,c,[0,0,0.1],[0,0,b],false);});},pos:()=>V(0,3.2,-0.5),next:()=>{}});
      p1();
    }
  }]
});
})();
