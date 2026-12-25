/* Episode pack: Unit "Arsitek & Jembatan" (ars1-ars3): symmetry, plans to scale and views; strong shapes, building steps and bricks; bridges that carry a load.
   Needs tempat.js to tempat4.js (proyek, jembatan) before it in index.json.
   Everything is picked at random by K.arsitek, plain data without 3D, checked by test/arsitek.mjs. */
(function(){
const rnd=n=>Math.floor(Math.random()*n);
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};
const lain=(b,s)=>shuffle([...new Set(s)].filter(x=>x!==b&&(typeof x!=='number'||x>0))).slice(0,2);

const arsitek={
  /* floor tiles with a mirror line in the middle. 'tegak': 6 wide, 4 deep, the line runs away from you; 'datar': 4 wide, 6 deep, the line runs across.
     isi: the coloured tiles on the first half; cermin(c): the tile on the other side */
  cermin:(s,c)=>s==='tegak'?Math.floor(c/6)*6+5-c%6:(5-Math.floor(c/4))*4+c%4,
  lantai(){return [['tegak',4],['tegak',5],['datar',5]].map(([s,k])=>{for(;;){const h=[...Array(24).keys()].filter(c=>s==='tegak'?c%6<3:c<12),isi=shuffle(h).slice(0,k).sort((a,b)=>a-b),geser=isi.map(c=>s==='tegak'?c+3:c+12),t=isi.map(c=>arsitek.cermin(s,c));if(t.filter(c=>!geser.includes(c)).length>=2)return {s,isi,tuju:t};}});},
  // a plan: one cm on paper is n metres in real life; the room is p by l cm on paper
  skala(){return shuffle(['panjang','denah','luas','keliling']).map(j=>{const n=j==='luas'?2+rnd(2):[2,3,4,5][rnd(4)],l=2+rnd(3),p=l+1+rnd(j==='luas'?2:4),b={panjang:p*n,denah:p,luas:p*n*l*n,keliling:2*(p+l)*n}[j];return {j,n,p,l,opsi:[b,...lain(b,{panjang:[p+n,p*n+n,p*n-n],denah:[p*n-n,p+1,p-1],luas:[p*l,p*l*n,(p+l)*n],keliling:[(p+l)*n,2*(p+l),p*l*n,2*(p+l)*n+2*n]}[j])]};});},
  /* a building of cubes: three columns, [height at the back, height in front]. The one in front never hides the one at the back. */
  gedung(){let g;do g=[0,1,2].map(()=>{const f=rnd(3),b=f===1&&!rnd(3)?0:f+rnd(4-f);return [b,f];});while(g.every(([b,f])=>b+f===0)||g.filter(([b,f])=>b+f>0).length<2||new Set(g.map(([b,f])=>Math.max(b,f))).size<2);return g;},
  depan:g=>g.map(([b,f])=>Math.max(b,f)).join(''),atas:g=>g.map(x=>+(x[0]>0)).join('')+g.map(x=>+(x[1]>0)).join(''),
  tampak(){return ['depan','atas','depan','atas'].map(j=>{for(;;){const g=arsitek.gedung(),b=arsitek[j](g);if(j==='atas'&&!b.includes('0'))continue;const s=[[...b].reverse().join('')];if(j==='atas')s.splice(0,1,b.slice(3)+b.slice(0,3));for(let i=0;i<b.length;i++)for(const d of j==='depan'?[-1,1]:[1]){const x=j==='depan'?+b[i]+d:1-b[i];if(x>=0&&x<=3)s.push(b.slice(0,i)+x+b.slice(i+1));}const o=lain(b,s.filter(x=>/[1-9]/.test(x)));if(o.length===2)return {j,g,opsi:[b,...o]};}});},
  // strong shapes; the first answer is right
  KUAT:['segitiga','pondasi','alas','lengkung','tegak','miring'],kuat:()=>shuffle(arsitek.KUAT).slice(0,5),
  LANGKAH:['denah','pondasi','dinding','atap','cat'],
  // a wall of r rows with c blocks each, with a window of a by b blocks
  dinding(){return ['penuh','jendela','jendela','karung'].map(j=>{const r=4+rnd(3),c=6+rnd(4),a=j==='jendela'?2:0,b=j==='jendela'?2+rnd(2):0,k=[5,10,20][rnd(3)],n=r*c-a*b,x=j==='karung'?Math.ceil(n/k):n;return {j,r,c,a,b,k,n,opsi:[x,...lain(x,j==='penuh'?[r+c,n+r,n-c,2*(r+c)]:j==='jendela'?[r*c,n-a,n+a,r*c-a-b]:[x+1,x-1,x+2])]};});},
  JENIS:['balok','lengkung','gantung','rangka','angkat'],
  jenis:()=>shuffle(arsitek.JENIS).slice(0,4).map(id=>({id,ids:[id,...shuffle(arsitek.JENIS.filter(x=>x!==id)).slice(0,2)]})),
  // sticks: n triangles joined in a row need 2n+1, n squares 3n+1
  batang:(j,n)=>j==='kotak'?3*n+1:2*n+1,
  rangka(){return ['segitiga','balik','kotak','dua'].map(j=>{const n=(j==='kotak'?4:5)+rnd(4),s=arsitek.batang(j,n),b=j==='balik'?n:j==='dua'?2*s:s;return {j,n,s,opsi:[b,...lain(b,j==='balik'?[n+1,n-1,s-n,n+2]:j==='kotak'?[4*n,3*n,3*n+2]:j==='dua'?[s,2*s+2,6*n]:[3*n,2*n,2*n+2])]};});},
  // three trucks, each with its own weight and its load. 'boleh': one of them may cross; 'berat': the heaviest one that still may
  truk(){return ['boleh','boleh','berat','berat'].map(j=>{for(;;){const b=(j==='boleh'?8:14)+rnd(8),t=[0,1,2].map(()=>({s:3+rnd(6),m:2+rnd(12)})),x=t.map(q=>q.s+q.m),ok=t.filter((q,i)=>x[i]<=b).sort((p,q)=>q.s+q.m-p.s-p.m);if(new Set(x).size<3||x.some(v=>v>b+7||v<b-6))continue;if(j==='boleh'?ok.length!==1||t.filter(q=>q.m<=b).length<2:ok.length!==2)continue;return {j,b,list:[ok[0],...t.filter(q=>q!==ok[0])]};}});}
};
K.arsitek=arsitek;
if(!K.kit||!K.tempat||!K.tempat.proyek)return; // plain data only (tests)

const {m,PI,V}=K.kit,L=K.kit.L||((id)=>id),T=K.tempat,{box,part,ell,lathe,M}=K,X=T.mat;
const {put,grp,wave,para,cyl,ball,cone,quiz,urut,tunjuk,touch,panggung,simpan}=T.alat,{tall,glow,ring,keliling,batang,tabung,orang,pentas}=T.alat2;
const CO='#b5610c',SH='#7d4207';
const semen=M(0xc3c9cd),bataM=M(0xc9694b),bata2=M(0xb95c40),biruP=M(0x2f6ea8),airM=M(0x58b7de),jln=M(0x7b858e),besi=M(0x5f6871),kaca=M(0x33424f),rumput=M(0x8cc56a),oranye=M(0xf08a24),tanah=M(0xb08a5c);
const kiri=t=>'\u2066'+t+'\u2069';
const rumah=(g,mt,at=true)=>{box(0.86,0.6,0.66,mt,g,[0,0.42,0]);if(at){const s=new THREE.Shape();s.moveTo(-0.56,0);s.lineTo(0,0.42);s.lineTo(0.56,0);part(new THREE.ExtrudeGeometry(s,{depth:0.8,bevelEnabled:false}),X.roof,g,[0,0.72,-0.4]);}box(0.2,0.36,0.02,m.woodD,g,[-0.18,0.31,0.335],null,false);box(0.24,0.2,0.02,M(0x9fd6ee),g,[0.2,0.46,0.335],null,false);};
const bingkai=(g,l,mt,r=0.04)=>l.forEach(([a,b])=>{batang(g,[a[0],a[1],0],[b[0],b[1],0],r,mt);for(const p of [a,b])part(ball(r*1.7,14,10),X.steel,g,[p[0],p[1],0]);});
const panah=(g,p,rz,mt=m.red)=>{const o=grp(g,...p);o.rotation.z=rz;box(0.05,0.24,0.03,mt,o,[0,0.12,0],null,false);part(cone(0.09,0.14,16),mt,o,[0,-0.06,0],[PI,0,0],false);return o;};
const beban=(g,p,s=0.26)=>{const o=grp(g,...p);part(lathe([[0,0],[s*0.62,0],[s*0.5,s*0.9],[0,s*0.9]],24),m.dark,o);ring(o,s*0.22,s*0.07,m.dark,[0,s*1.05,0]);return o;};

/* ---------- strong shapes ---------- */
const KU={
  segitiga(g){const a=grp(g,-0.42,0.05,0),b=grp(g,0.42,0.05,0);bingkai(a,[[[-0.3,0],[0.3,0]],[[0.3,0],[0,0.66]],[[0,0.66],[-0.3,0]]],m.green);panah(a,[0,0.94,0],0);bingkai(b,[[[-0.28,0],[0.28,0]],[[0.28,0],[0.4,0.56]],[[0.4,0.56],[-0.16,0.56]],[[-0.16,0.56],[-0.28,0]]],m.orange);panah(b,[-0.36,0.62,0],1.2);},
  pondasi(g){box(1.25,0.34,0.8,tanah,g,[0,0.17,0]);box(1.27,0.05,0.82,rumput,g,[0,0.35,0],null,false);box(1.02,0.2,0.06,semen,g,[0,0.2,0.41]);for(const x of [-0.4,0,0.4])box(0.1,0.3,0.05,semen,g,[x,0.16,0.425],null,false);const h=grp(g,0,0.27,0);h.scale.setScalar(0.85);rumah(h,X.cream);},
  alas(g){const a=grp(g,-0.4,0,0),b=grp(g,0.42,0,0);for(let i=0;i<4;i++)box(0.62-i*0.14,0.24,0.5-i*0.1,[m.green,m.teal][i%2],a,[0,0.12+i*0.24,0]);for(let i=0;i<4;i++)box(0.2+i*0.14,0.24,0.2+i*0.1,[m.orange,m.yellow][i%2],b,[0,0.12+i*0.24,0]);b.rotation.z=-0.09;},
  lengkung(g){for(const s of [-1,1])box(0.24,0.4,0.42,semen,g,[s*0.52,0.2,0]);const n=9;for(let i=0;i<n;i++){const a=PI*(i+0.5)/n;const o=box(0.17,0.2,0.42,i%2?bataM:bata2,g,[Math.cos(a)*0.52,0.4+Math.sin(a)*0.5,0],[0,0,a-PI/2]);o.castShadow=true;}beban(g,[0,1.02,0]);for(const s of [-1,1])panah(g,[s*0.72,0.72,0.16],s*0.5);},
  tegak(g){for(const [x,t] of [[-0.42,1],[0.42,0]]){const o=grp(g,x,0,0);for(const s of [-1,1])box(0.1,0.42,0.34,bataM,o,[s*0.3,0.21,0]);if(t)box(0.78,0.24,0.07,m.wood,o,[0,0.54,0]);else tabung(o,[[-0.38,0.46,0],[-0.2,0.42,0],[0,0.34,0],[0.2,0.42,0],[0.38,0.46,0]],0.035,m.wood,false,24);beban(o,[0,t?0.66:0.36,0],0.22);}},
  miring(g){const o=grp(g);o.rotation.z=0;for(const s of [-1,1])box(0.06,1.1,0.4,m.wood,o,[s*0.46,0.55,0]);for(let i=0;i<4;i++)box(0.9,0.05,0.4,m.wood,o,[0,0.06+i*0.34,0]);[m.red,m.blue,m.yellow,m.green,m.purple].forEach((mt,i)=>box(0.09,0.22,0.26,mt,o,[-0.34+i*0.12,0.2+(i>2?0.34:0),0]));batang(o,[-0.46,0.05,0.23],[0.46,1.08,0.23],0.03,m.green);}
};
const LK={
  denah(g){const o=grp(g,0,0.14,0);o.rotation.x=0.5;box(1.0,0.03,0.72,biruP,o);for(const [a,b,c,d] of [[-0.36,-0.24,0.36,-0.24],[0.36,-0.24,0.36,0.24],[0.36,0.24,-0.36,0.24],[-0.36,0.24,-0.36,-0.24],[0.05,-0.24,0.05,0.24],[0.05,0.02,0.36,0.02]])batang(o,[a,0.025,b],[c,0.025,d],0.012,m.white);const p=grp(g,0.42,0.42,0.28);p.rotation.z=-0.7;part(cyl(0.035,0.5,0.035,6),m.yellow,p);part(cone(0.035,0.1,6),m.woodD,p,[0,-0.3,0],[PI,0,0]);},
  pondasi(g){box(1.15,0.16,0.85,tanah,g,[0,0.08,0]);for(const [x,z,w,d] of [[0,-0.32,1.0,0.14],[0,0.32,1.0,0.14],[-0.43,0,0.14,0.6],[0.43,0,0.14,0.6]])box(w,0.2,d,semen,g,[x,0.2,z]);for(const x of [-0.43,0.43])for(const z of [-0.32,0.32])batang(g,[x,0.28,z],[x,0.62,z],0.02,besi);},
  dinding(g){box(1.05,0.1,0.8,semen,g,[0,0.05,0]);for(let r=0;r<4;r++)for(let i=0;i<5-(r%2);i++)box(0.18,0.13,0.14,(i+r)%2?bataM:bata2,g,[-0.38+i*0.19+(r%2)*0.095,0.17+r*0.14,0.28]);for(const s of [-1,1])box(0.14,0.55,0.6,bataM,g,[s*0.4,0.37,-0.05]);box(0.9,0.55,0.12,bata2,g,[0,0.37,-0.3]);},
  atap(g){box(1.05,0.1,0.8,semen,g,[0,0.05,0]);box(0.86,0.55,0.62,bataM,g,[0,0.37,0]);for(const z of [-0.32,0,0.32]){batang(g,[-0.56,0.64,z],[0,1.06,z],0.035,m.wood);batang(g,[0.56,0.64,z],[0,1.06,z],0.035,m.wood);batang(g,[-0.5,0.66,z],[0.5,0.66,z],0.03,m.wood);}box(0.72,0.04,0.82,X.roof,g,[-0.3,0.88,0],[0,0,0.64]);},
  cat(g){const h=grp(g,-0.1,0.05,0);h.scale.setScalar(0.88);rumah(h,m.teal);const o=grp(g,0.55,0,0.32);part(cyl(0.13,0.22),X.steel,o,[0,0.11,0]);part(cyl(0.115,0.02),m.teal,o,[0,0.225,0],null,false);const r=grp(g,0.5,0.66,0.32);r.rotation.z=-0.35;part(cyl(0.07,0.32),m.teal,r,[0,0.22,0],[0,0,PI/2]);batang(r,[0,-0.3,0],[0,0.08,0],0.022,m.woodD);batang(r,[0,0.08,0],[0.18,0.1,0],0.014,X.steel);}
};
const sungai=g=>{box(1.24,0.05,0.62,airM,g,[0,0.025,0],null,false);for(const s of [-1,1])box(0.18,0.3,0.64,rumput,g,[s*0.56,0.15,0]);};
const JB={
  balok(g){sungai(g);box(1.26,0.09,0.4,semen,g,[0,0.38,0]);for(const x of [-0.18,0.18])box(0.1,0.34,0.34,semen,g,[x,0.17,0]);for(const z of [-0.2,0.2])box(1.26,0.05,0.03,m.white,g,[0,0.5,z],null,false);},
  lengkung(g){sungai(g);box(1.26,0.08,0.4,M(0xb9a68c),g,[0,0.66,0]);for(let i=0;i<9;i++){const a=PI*(i+0.5)/9;box(0.18,0.14,0.4,i%2?M(0xa8957b):M(0xc9b79c),g,[Math.cos(a)*0.46,0.1+Math.sin(a)*0.46,0],[0,0,a-PI/2]);}for(const s of [-1,1])box(0.22,0.52,0.39,M(0xb9a68c),g,[s*0.54,0.38,0]);},
  gantung(g){sungai(g);box(1.26,0.06,0.4,semen,g,[0,0.38,0]);for(const x of [-0.32,0.32])for(const z of [-0.21,0.21])box(0.07,1.1,0.06,m.red,g,[x,0.55,z]);for(const z of [-0.21,0.21]){const y=x=>0.52+0.54*Math.pow(x/0.32,2);tabung(g,[-0.32,-0.2,-0.08,0,0.08,0.2,0.32].map(x=>[x,y(x),z]),0.018,m.white,false,30);for(const s of [-1,1])tabung(g,[[s*0.32,1.06,z],[s*0.46,0.68,z],[s*0.62,0.42,z]],0.018,m.white,false,16);for(const x of [-0.2,-0.08,0.08,0.2])batang(g,[x,0.4,z],[x,y(x),z],0.009,m.white);}},
  rangka(g){sungai(g);box(1.26,0.06,0.4,semen,g,[0,0.36,0]);for(const z of [-0.2,0.2]){const P=[[-0.6,0.4],[-0.4,0.78],[-0.2,0.4],[0,0.78],[0.2,0.4],[0.4,0.78],[0.6,0.4]];for(let i=0;i<6;i++)batang(g,[...P[i],z],[...P[i+1],z],0.025,m.teal);batang(g,[-0.4,0.78,z],[0.4,0.78,z],0.028,m.teal);batang(g,[-0.6,0.4,z],[0.6,0.4,z],0.028,m.teal);}},
  angkat(g){sungai(g);for(const s of [-1,1]){box(0.2,0.75,0.46,M(0xcbb79a),g,[s*0.46,0.37,0]);part(cone(0.2,0.24,4),biruP,g,[s*0.46,0.88,0],[0,PI/4,0]);const o=grp(g,s*0.36,0.36,0);o.rotation.z=s*-0.75;box(0.42,0.05,0.36,semen,o,[-s*0.21,0,0]);batang(g,[s*0.4,0.72,0.16],[s*0.36-s*0.28,0.64,0.16],0.01,m.dark);}const b=grp(g,0,0.05,0.12);part(ell(0.16,0.05,0.07),m.red,b);batang(b,[0,0.03,0],[0,0.28,0],0.01,m.woodD);part(cone(0.09,0.18,3),m.white,b,[0.03,0.19,0],null,false).scale.z=0.1;}
};
const trukK=(g,mt,s,b)=>{const o=grp(g);for(const x of [-0.42,-0.12,0.36])for(const z of [-0.18,0.18])part(cyl(0.09,0.07),m.dark,o,[x,0.09,z],[PI/2,0,0]);box(1.1,0.06,0.34,besi,o,[0,0.17,0]);const k=0.24+s*0.02;box(0.28,k,0.38,mt,o,[0.38,0.2+k/2,0]);box(0.02,k*0.4,0.3,kaca,o,[0.525,0.2+k*0.65,0],null,false);box(0.16,k*0.38,0.39,kaca,o,[0.42,0.2+k*0.65,0],null,false);box(0.74,0.05,0.4,mt,o,[-0.17,0.22,0]);const h=0.14+b*0.034;box(0.6,h,0.34,m.wood,o,[-0.17,0.25+h/2,0]);for(const x of [-0.37,0.03])box(0.03,h+0.01,0.35,m.woodD,o,[x,0.25+h/2,0],null,false);return o;};

const gambarA=()=>[L('Belum tepat. Jaraknya ke garis cermin harus sama.','Not quite. It has to be just as far from the mirror line.'),L('Belum tepat. Kalikan ukuran di denah dengan skalanya.','Not quite. Multiply the size on the plan by the scale.'),L('Belum tepat. Bayangkan kamu berdiri tepat di depan atau di atas bangunan itu.','Not quite. Imagine you are right in front of the building, or right above it.')];
const kokoh=()=>[L('Belum tepat. Mana yang tidak mudah berubah bentuk atau roboh?','Not quite. Which one does not easily bend or fall over?'),L('Belum waktunya. Apa yang harus ada lebih dulu?','Not yet. What has to be there first?'),L('Belum tepat. Kalikan jumlah baris dengan isi satu baris.','Not quite. Multiply the number of rows by the blocks in one row.')];
const jemb=()=>[L('Belum tepat. Perhatikan apa yang menahan jalannya.','Not quite. Look at what holds the road up.'),L('Belum tepat. Hitung berapa batang yang bertambah setiap kali.','Not quite. Count how many sticks are added each time.'),L('Belum tepat. Jumlahkan berat truk dan muatannya.','Not quite. Add the weight of the truck and its load.')];

K.addPack({
  units:[{id:'u40',premium:true,title:{id:'Arsitek & Jembatan',en:'Architects & Bridges'},color:CO,shade:SH}],
  episodes:[
  /* ---- drawing ---- */
  {
    id:'ars1',unit:'u40',no:109,says:gambarA,
    title:{id:'Arsitek Cilik',en:'Young Architects'},color:CO,shade:SH,icon:'pencil',
    blurb:{id:'Di proyek bangunan: lengkapi lantai simetris, baca denah berskala, dan kenali tampak bangunan',en:'At the building site: complete a symmetrical floor, read a plan drawn to scale and recognise views of a building'},time:245,max:372,
    goal:{id:'Arsitek merancang bangunan sebelum dibangun. Lengkapi lantai yang simetris, baca denahnya, lalu tebak tampak bangunannya.',
          en:'An architect designs a building before it is built. Complete the symmetrical floor, read the plan, then recognise the views of the building.'},
    how:{id:'Ketuk ubin seperti bayangan di cermin · pakai skala denah · pilih gambar yang tepat · salah mengurangi 15 poin',en:'Tap the tiles like a mirror image · use the scale of the plan · choose the right picture · a mistake costs 15 points'},
    build(G,R){
      const U=T.proyek(R),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Pak Guru: "Kita berdiri di tempat yang aman, jauh dari alat berat."','Teacher: "We are standing in a safe place, far from the big machines."'));
      G.task('cermin',L('Lengkapi 3 lantai','Complete 3 floors'),3,26);
      G.task('skala',L('Baca denah 4 kali','Read the plan 4 times'),4,20);
      G.task('tampak',L('Tebak 4 tampak bangunan','Recognise 4 views'),4,18);
      const card=U.card(''),{me}=orang(U,'guruL'),ps=pentas(U),kp=simpan(U),tg=[];const lepas=()=>tg.splice(0).forEach(t=>t.remove());
      /* part 1: tiles */
      const Q=arsitek.lantai(),WU=[0x2f9e8f,0xe0672b,0x7a55c8];
      const p1=n=>{kp.clear();if(n===3){q2.show();return;}const q=Q[n],W=q.s==='tegak'?6:4,H=24/W,u=tl?0.44:W===6?0.58:0.46,zc=tl?0.75:W===6?0.75:0.7;let sisa=q.tuju.length;
        const dasar=kp.keep(put(U,new THREE.Group(),0,0,zc));box(W*u+0.16,0.06,H*u+0.16,besi,dasar,[0,0.03,0]);if(q.s==='tegak')box(0.035,0.012,H*u+0.3,m.red,dasar,[0,0.128,0],null,false);else box(W*u+0.3,0.012,0.035,m.red,dasar,[0,0.128,0],null,false);
        for(let c=0;c<24;c++){const x=(c%W-(W-1)/2)*u,z=(Math.floor(c/W)-(H-1)/2)*u+zc,o=kp.keep(put(U,new THREE.Group(),x,0.06,z)),isi=q.isi.includes(c),asal=q.s==='tegak'?c%6<3:c<12,b=box(u*0.92,0.06,u*0.92,M(isi?WU[n]:asal?0xf3f0e8:0xe2e6e9),o,[0,0.03,0]);if(asal)continue;touch(o,[u*0.98,0.3,u*0.98],[0,0.1,0]);
          o.userData.tap=()=>{if(!G.running||!sisa||o.userData.set)return;const w=V(x,1.0,z);if(!q.tuju.includes(c)){U.wrong(G,15,w);G.say(gambarA()[0]);U.hop(o,0.06,240);return;}o.userData.set=true;b.material.color.setHex(WU[n]);K.sfx('pick');U.hop(o,0.12);if(--sisa)return;G.done('cermin',V(0,1.6,zc));U.after(1500,()=>p1(n+1));};}
        card.title(L(`Lantai simetris ${n+1} dari 3`,`Symmetrical floor ${n+1} of 3`));card.set(para(L('Garis merah adalah cermin. Pola di kedua sisinya harus saling mencerminkan.','The red line is a mirror. The patterns on both sides must be mirror images.'))+para(L(`Ketuk ${q.tuju.length} ubin yang harus diwarnai.`,`Tap the ${q.tuju.length} tiles that need colour.`),'margin:0;font-weight:900'));card.fold(false);};
      /* part 2: the plan */
      const CM=x=>kiri(x+' cm'),MT=x=>kiri(x+' m');
      const plan=(q,jw)=>{lepas();ps.tampil(h=>{const o=grp(h,0,0.1,0);o.rotation.x=tl?0.15:0.3;const u=(tl?1.75:2.1)/7.5,w=q.p*u,d=q.l*u;box(w+0.5,0.05,d+0.55,biruP,o,[0,0,0]);const y=0.035;for(let i=0;i<=q.p;i++)box(0.008,0.005,d,M(0x6fa3d0),o,[-w/2+i*u,y,0],null,false);for(let i=0;i<=q.l;i++)box(w,0.005,0.008,M(0x6fa3d0),o,[0,y,-d/2+i*u],null,false);for(const s of [-1,1]){batang(o,[-w/2,y,s*d/2],[w/2,y,s*d/2],0.018,m.white);batang(o,[s*w/2,y,-d/2],[s*w/2,y,d/2],0.018,m.white);}
          const a=q.j==='denah'&&!jw;tg.push(U.tag(grp(o,0,0,d/2+0.12),a?'?':CM(q.p),{dy:0,below:true,cls:a?'big q':'big',color:jw&&q.j==='denah'?'#2f9e5b':CO}));if(q.j==='luas'||q.j==='keliling')tg.push(U.tag(grp(o,w/2+0.1,0,0),CM(q.l),{dy:0.02,cls:'big',color:CO}));},{ry:0,r:tl?1.4:1.65,s:1});};
      const QS={panjang:()=>L('Berapa panjang ruangan yang sebenarnya?','How long is the real room?'),denah:q=>L(`Panjang ruangan yang sebenarnya ${MT(q.p*q.n)}. Berapa panjangnya di denah?`,`The real room is ${MT(q.p*q.n)} long. How long is it on the plan?`),luas:()=>L('Berapa luas ruangan yang sebenarnya?','What is the area of the real room?'),keliling:()=>L('Berapa keliling ruangan yang sebenarnya?','What is the perimeter of the real room?')};
      const q2=quiz(U,G,card,{list:arsitek.skala().map(q=>({...q,opsi:q.opsi.map(x=>q.j==='denah'?CM(x):q.j==='luas'?kiri(x+' m²'):MT(x))})),task:'skala',basis:28,title:i=>L(`Denah berskala ${i+1} dari 4`,`Plan to scale ${i+1} of 4`),hint:()=>gambarA()[1],body:q=>para(L(`Skala: ${CM(1)} di denah sama dengan ${MT(q.n)} sebenarnya.`,`Scale: ${CM(1)} on the plan is ${MT(q.n)} in real life.`))+para(QS[q.j](q),'margin:0;font-weight:900'),show:q=>plan(q,false),right:q=>plan(q,true),pos:()=>V(0,1.8,0.6),gap:1700,next:()=>{lepas();ps.hapus();t3.show();}});
      /* part 3: views of a building of cubes */
      const MO={},WK=[m.orange,m.yellow,m.teal],pola=(j,k)=>g=>{const o=grp(g,0,j==='depan'?0.1:0.12,0);const u=0.3;if(j==='depan'){o.rotation.x=-0.25;box(1.12,1.02,0.05,m.white,o,[0,0.5,-0.05]);[...k].forEach((n,x)=>{for(let y=0;y<3;y++)box(u*0.93,u*0.93,0.04,y<+n?biruP:M(0xe9edf0),o,[(x-1)*u*1.04,0.19+y*u*1.04,0],null,false);});}
        else{o.rotation.x=0.42;box(1.12,0.05,0.8,m.white,o);[...k].forEach((n,i)=>box(u*0.93,0.03,u*0.93,+n?biruP:M(0xdfe4e8),o,[(i%3-1)*u*1.04,0.035,(i<3?-0.5:0.5)*u*1.04],null,false));}};
      const t3=tunjuk(U,G,card,{list:arsitek.tampak().map((q,i)=>({...q,ids:q.opsi.map((k,x)=>{const id='t'+i+x;MO[id]=pola(q.j,k);return id;})})),model:MO,task:'tampak',color:CO,s:1.05,z:tl?0.35:0.6,show:(q,keep)=>{const o=keep(panggung(U,0,tl?-1.4:-1.05,0.9)),h=grp(o,0,0.08,0,-0.32),u=0.37;q.g.forEach(([b,f],x)=>{for(const [n,z] of [[b,-0.5],[f,0.5]])for(let y=0;y<n;y++)box(u*0.97,u*0.97,u*0.97,WK[y],h,[(x-1)*u,u*(y+0.5),z*u]);});},
        title:i=>L(`Tampak bangunan ${i+1} dari 4`,`Views of a building ${i+1} of 4`),body:q=>para(q.j==='depan'?L('Ketuk gambar bangunan ini jika dilihat dari depan.','Tap the picture of this building seen from the front.'):L('Ketuk gambar bangunan ini jika dilihat dari atas.','Tap the picture of this building seen from above.'),'margin:0;font-weight:900'),hint:()=>gambarA()[2],next:()=>wave(U,me)});
      p1(0);
    }
  },
  /* ---- building ---- */
  {
    id:'ars2',unit:'u40',no:110,says:kokoh,
    title:{id:'Bangunan yang Kokoh',en:'Buildings That Stand Strong'},color:CO,shade:SH,icon:'bata',
    blurb:{id:'Di proyek bangunan: cari bentuk yang kuat, urutkan cara membangun rumah, dan hitung blok dindingnya',en:'At the building site: find strong shapes, put the steps of building a house in order and count the blocks in a wall'},time:240,max:370,
    goal:{id:'Mengapa bangunan bisa berdiri kokoh? Cari bentuk yang kuat, bangun rumah dengan urutan yang benar, lalu hitung bloknya.',
          en:'Why do buildings stand so firmly? Find the strong shapes, build a house in the right order, then count the blocks.'},
    how:{id:'Pilih jawaban yang benar · ketuk langkahnya secara berurutan · hitung bloknya · salah mengurangi 15 poin',en:'Choose the right answer · tap the steps in order · count the blocks · a mistake costs 15 points'},
    build(G,R){
      const U=T.proyek(R),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Bu Guru: "Helm melindungi kepala para pekerja. Keselamatan nomor satu!"','Teacher: "Helmets protect the workers\' heads. Safety comes first!"'));
      G.task('kuat',L('Jawab 5 soal bentuk','Answer 5 shape questions'),5,14);
      G.task('urut',L('Urutkan 5 langkah','Put 5 steps in order'),5,16);
      G.task('bata',L('Hitung 4 dinding','Work out 4 walls'),4,20);
      const card=U.card(''),{me}=orang(U),ps=pentas(U);
      const QA={segitiga:[L('Kedua rangka ini didorong. Bentuk mana yang tidak berubah?','Both frames are pushed. Which shape does not change?'),L('Segitiga','The triangle'),L('Segi empat','The square'),L('Keduanya berubah','Both of them change')],
        pondasi:[L('Mengapa rumah butuh pondasi di dalam tanah?','Why does a house need foundations in the ground?'),L('Untuk menopang berat rumah','To hold up the weight of the house'),L('Supaya rumah lebih indah','To make the house prettier'),L('Supaya rumah lebih ringan','To make the house lighter')],
        alas:[L('Menara mana yang lebih sulit roboh?','Which tower is harder to knock over?'),L('Yang lebar di bawah','The one that is wide at the bottom'),L('Yang lebar di atas','The one that is wide at the top'),L('Sama saja','It makes no difference')],
        lengkung:[L('Mengapa pintu lengkung dari batu kuat menahan beban?','Why is a stone arch so good at carrying a load?'),L('Beban disalurkan ke kedua sisi','The load is passed on to both sides'),L('Batunya sangat ringan','The stones are very light'),L('Bebannya hilang','The load disappears')],
        tegak:[L('Papan yang sama dipasang tegak dan rebah. Mana yang lebih sulit melengkung?','The same board stands on its edge or lies flat. Which way is it harder to bend?'),L('Dipasang tegak','On its edge'),L('Dipasang rebah','Lying flat'),L('Sama saja','It makes no difference')],
        miring:[L('Rak ini bergoyang ke samping. Apa yang membuatnya kokoh?','This shelf wobbles from side to side. What makes it firm?'),L('Batang miring dari sudut ke sudut','A bar from corner to corner'),L('Lebih banyak buku di atasnya','More books on top'),L('Cat yang baru','A new coat of paint')]};
      const q1=quiz(U,G,card,{list:arsitek.kuat().map(id=>({id,opsi:QA[id].slice(1)})),task:'kuat',title:i=>L(`Bentuk yang kuat ${i+1} dari 5`,`Strong shapes ${i+1} of 5`),hint:()=>kokoh()[0],body:q=>para(QA[q.id][0],'margin:0'),show:q=>ps.tampil(KU[q.id]),pos:()=>V(0,2,0.6),next:()=>{ps.hapus();p2();}});
      const NL={denah:L('Gambar denah','Draw the plan'),pondasi:L('Buat pondasi','Lay the foundations'),dinding:L('Susun dinding','Build the walls'),atap:L('Pasang atap','Put on the roof'),cat:L('Cat rumah','Paint the house')};
      const p2=()=>{card.title(L('Membangun rumah','Building a house'));card.set(para(L('Ketuk langkahnya dari yang pertama sampai yang terakhir.','Tap the steps from the first one to the last.'),'margin:0;font-weight:900'));card.fold(false);urut(U,G,{ids:arsitek.LANGKAH,nama:NL,model:LK,task:'urut',color:CO,s:0.9,hint:()=>kokoh()[1],next:()=>q3.show()});};
      const tembok=q=>ps.tampil(h=>{const u=0.25,v=0.19,w=q.c*u,o=grp(h,0,0,0),jr=Math.floor((q.r-q.a)/2),jc=Math.floor((q.c-q.b)/2);box(w+0.12,0.08,0.34,semen,o,[0,0.04,0]);for(let r=0;r<q.r;r++)for(let c=0;c<q.c;c++){if(q.a&&r>=jr&&r<jr+q.a&&c>=jc&&c<jc+q.b)continue;box(u*0.94,v*0.92,0.22,(r+c)%2?bataM:bata2,o,[(c-(q.c-1)/2)*u,0.08+(r+0.5)*v,0]);}if(q.j==='karung')for(const x of [-0.2,0.25])part(ell(0.2,0.11,0.15),semen,h,[x,0.12,0.5]);},{ry:-0.12,r:tl?1.35:1.5,s:tl?0.98:1.15});
      const QD={penuh:()=>L('Berapa blok di dinding ini?','How many blocks are in this wall?'),jendela:q=>L(`Ada lubang jendela seluas ${kiri(q.a+' × '+q.b)} blok. Berapa blok yang dipakai?`,`There is a window as big as ${kiri(q.a+' × '+q.b)} blocks. How many blocks were used?`),karung:q=>L(`Dinding ini memakai ${q.n} blok. Satu karung semen cukup untuk ${q.k} blok. Berapa karung yang harus dibeli?`,`This wall takes ${q.n} blocks. One bag of cement is enough for ${q.k} blocks. How many bags must we buy?`)};
      const q3=quiz(U,G,card,{list:arsitek.dinding().map(q=>({...q,opsi:q.opsi.map(x=>kiri(x))})),task:'bata',basis:28,title:i=>L(`Blok dinding ${i+1} dari 4`,`Blocks in the wall ${i+1} of 4`),hint:q=>q.j==='karung'?L('Belum tepat. Karung terakhir boleh tersisa sedikit.','Not quite. There may be a little left in the last bag.'):kokoh()[2],body:q=>(q.j==='karung'?'':para(L(`Ada ${q.r} baris. Satu baris penuh berisi ${q.c} blok.`,`There are ${q.r} rows. A full row has ${q.c} blocks.`)))+para(QD[q.j](q),'margin:0;font-weight:900'),show:tembok,pos:()=>V(0,2,0.6),next:()=>wave(U,me)});
      q1.show();
    }
  },
  /* ---- bridges ---- */
  {
    id:'ars3',unit:'u40',no:111,says:jemb,
    title:{id:'Insinyur Jembatan',en:'Bridge Engineers'},color:CO,shade:SH,icon:'puzzle',
    blurb:{id:'Di tepi sungai: kenali jenis jembatan, hitung batang rangkanya, dan jaga batas bebannya',en:'By the river: get to know kinds of bridges, count the sticks of a truss and keep to the load limit'},time:245,max:372,
    goal:{id:'Jembatan menghubungkan dua tepi sungai. Kenali jenisnya, hitung batang rangkanya, lalu pastikan bebannya aman.',
          en:'Bridges join the two sides of a river. Get to know the kinds, count the sticks of the truss, then make sure the load is safe.'},
    how:{id:'Ketuk jembatan yang tepat · cari pola jumlah batang · ketuk truk yang boleh lewat · salah mengurangi 15 poin',en:'Tap the right bridge · find the pattern in the sticks · tap the truck that may cross · a mistake costs 15 points'},
    build(G,R){
      const U=T.jembatan(R),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Pak Guru: "Kita tetap di belakang pagar. Indah sekali jembatannya!"','Teacher: "We stay behind the fence. What a beautiful bridge!"'));
      G.task('jenis',L('Kenali 4 jembatan','Recognise 4 bridges'),4,18);
      G.task('rangka',L('Hitung 4 rangka','Work out 4 trusses'),4,20);
      G.task('truk',L('Pilih truk 4 kali','Choose the truck 4 times'),4,20);
      const card=U.card(''),{me}=orang(U,'guruL'),ps=pentas(U);
      const NJ={balok:L('Jembatan balok','Beam bridge'),lengkung:L('Jembatan lengkung','Arch bridge'),gantung:L('Jembatan gantung','Suspension bridge'),rangka:L('Jembatan rangka','Truss bridge'),angkat:L('Jembatan angkat','Drawbridge')};
      const QJ={balok:L('Jalannya lurus dan ditopang tiang dari bawah. Jembatan mana ini?','The road is straight and rests on pillars. Which bridge is it?'),lengkung:L('Busur batu di bawah jalan menyalurkan beban ke kedua tepi. Jembatan mana ini?','A stone arch under the road passes the load to both banks. Which bridge is it?'),gantung:L('Jalannya digantung dengan kabel dari menara yang tinggi. Jembatan mana ini?','The road hangs from cables on tall towers. Which bridge is it?'),rangka:L('Kedua sisinya tersusun dari banyak segitiga. Jembatan mana ini?','Its sides are made of many triangles. Which bridge is it?'),angkat:L('Jalannya bisa dibuka supaya kapal bisa lewat. Jembatan mana ini?','The road can open to let boats through. Which bridge is it?')};
      const t1=tunjuk(U,G,card,{list:arsitek.jenis(),model:JB,nama:NJ,task:'jenis',color:CO,s:1,title:i=>L(`Jenis jembatan ${i+1} dari 4`,`Kinds of bridges ${i+1} of 4`),body:q=>para(QJ[q.id],'margin:0;font-weight:900'),hint:()=>jemb()[0],next:()=>q2.show()});
      /* part 2: sticks in a pattern; first three pieces, afterwards all of them */
      const susun=(q,jw)=>ps.tampil(h=>{const k=q.j==='kotak',n=jw?q.n:3,u=Math.min(k?0.66:0.92,(tl?2.3:2.9)/(k?n:(n+1)/2)),t=k?u:u*0.87,o=grp(h,0,0.08,0),mt=k?m.orange:m.teal,sisi=q.j==='dua'?[-0.22,0.22]:[0];for(const z of sisi){const b=(p,r)=>{batang(o,[p[0],p[1],z],[r[0],r[1],z],0.032,mt);for(const x of [p,r])part(ball(0.05,12,8),X.steel,o,[x[0],x[1],z]);};
          if(k)for(let i=0;i<=n;i++){const x=(i-n/2)*u;b([x,0],[x,t]);if(i<n){b([x,0],[x+u,0]);b([x,t],[x+u,t]);}}else{const P=i=>[(i-(n+1)/2)*u/2,i%2?t:0];for(let i=0;i<=n;i++)b(P(i),P(i+1));for(let i=0;i<n;i++)b(P(i),P(i+2));}}},{ry:sisiMiring(q),r:tl?1.4:1.65,s:1});
      function sisiMiring(q){return q.j==='dua'?-0.35:-0.1;}
      const QB={segitiga:q=>[L('Tiga segitiga yang berderet butuh 7 batang.','Three triangles joined in a row need 7 sticks.'),L(`Berapa batang untuk ${q.n} segitiga?`,`How many sticks do ${q.n} triangles need?`)],balik:q=>[L('Tiga segitiga yang berderet butuh 7 batang.','Three triangles joined in a row need 7 sticks.'),L(`Ada ${q.s} batang. Berapa segitiga yang bisa dibuat berderet?`,`We have ${q.s} sticks. How many triangles can we make in a row?`)],kotak:q=>[L('Tiga persegi yang berderet butuh 10 batang.','Three squares joined in a row need 10 sticks.'),L(`Berapa batang untuk ${q.n} persegi?`,`How many sticks do ${q.n} squares need?`)],dua:q=>[L('Jembatan punya dua sisi yang sama. Tiga segitiga yang berderet butuh 7 batang.','A bridge has two sides that are the same. Three triangles joined in a row need 7 sticks.'),L(`Setiap sisi punya ${q.n} segitiga. Berapa batang untuk kedua sisi?`,`Each side has ${q.n} triangles. How many sticks do both sides need?`)]};
      const q2=quiz(U,G,card,{list:arsitek.rangka().map(q=>({...q,opsi:q.opsi.map(x=>kiri(x))})),task:'rangka',basis:28,title:i=>L(`Rangka jembatan ${i+1} dari 4`,`Bridge truss ${i+1} of 4`),hint:()=>jemb()[1],body:q=>para(QB[q.j](q)[0])+para(QB[q.j](q)[1],'margin:0;font-weight:900'),show:q=>susun(q,false),right:q=>susun(q,true),pos:()=>V(0,1.9,0.6),gap:1900,next:()=>{ps.hapus();t3.show();}});
      /* part 3: trucks and a load limit */
      const MO={},NM={},TN=x=>L(`${x} ton`,`${x} t`),WT=[m.red,m.blue,m.green];
      const t3=tunjuk(U,G,card,{list:arsitek.truk().map((q,i)=>({...q,ids:q.list.map((t,x)=>{const id='k'+i+x,w=WT[(i+x)%3];MO[id]=g=>trukK(g,w,t.s,t.m);NM[id]=kiri(t.s+' + '+t.m);return id;})})),model:MO,nama:NM,task:'truk',color:CO,s:1.02,z:tl?0.35:0.5,
        show:(q,keep)=>{const o=keep(put(U,new THREE.Group(),0,0,tl?-1.2:-0.8));batang(o,[0,0,0],[0,0.75,0],0.04,X.steel);part(cyl(0.4,0.05),m.white,o,[0,0.95,0.05],[PI/2-0.25,0,0]);ring(o,0.38,0.05,m.red,[0,0.95,0.08],[-0.25,0,0]);const t=T.alat2.tulis(q.b+' t',0.56,0.3);t.position.set(0,0.955,0.09);t.rotation.x=-0.25;o.add(t);},
        title:i=>L(`Batas beban ${i+1} dari 4`,`Load limit ${i+1} of 4`),body:q=>para(L(`Jembatan ini paling kuat menahan ${TN(q.b)}. Tulisan di truk: berat truk + muatannya.`,`This bridge can carry ${TN(q.b)} at most. The label shows the truck + its load, in tonnes.`))+para(q.j==='boleh'?L('Ketuk truk yang boleh lewat.','Tap the truck that may cross.'):L('Ketuk truk terberat yang masih boleh lewat.','Tap the heaviest truck that may still cross.'),'margin:0;font-weight:900'),hint:()=>jemb()[2],next:()=>wave(U,me)});
      t1.show();
    }
  }]
});
})();
