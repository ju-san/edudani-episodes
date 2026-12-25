/* Episode pack: Unit "Pelabuhan & Kapal" (plb1-plb3): what floats and why, a ship in balance; containers: loading order, counting and coordinates; safe at sea, lighthouses and headings.
   Needs tempat.js to tempat5.js (pelabuhan, dek, kapal, petikemas, suar) before it in index.json. Not about one country: harbours have numbers, containers have colours.
   Everything is picked at random by K.pelabuhan, plain data without 3D, checked by test/pelabuhan.mjs. */
(function(){
const rnd=n=>Math.floor(Math.random()*n);
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};
const lain=(b,s)=>shuffle([...new Set(s)].filter(x=>x!==b&&(typeof x!=='number'||x>0))).slice(0,2);

const pelabuhan={
  APUNG:['kayu','bola','botol','daun','es','apel'],TENGGELAM:['batu','koin','paku','sendok','kelereng','kunci'],
  apung:()=>shuffle([...shuffle(pelabuhan.APUNG).slice(0,3),...shuffle(pelabuhan.TENGGELAM).slice(0,3)]),
  SEBAB:['bentuk','muatan','asin','bocor','pelampung','garis'],sebab:()=>shuffle(pelabuhan.SEBAB).slice(0,4), // the first answer is right
  /* crates on a barge: all of them start on the left; t: their weight in tonnes, kanan: one way to get the same weight on both sides */
  imbang(){return [4,5,5].map(k=>{for(;;){const t=[];while(t.length<k){const x=2+rnd(k===4?9:11);if(!t.includes(x))t.push(x);}const s=t.reduce((a,b)=>a+b,0);if(s%2)continue;const ok=[];for(let b=1;b<(1<<k)-1;b++){let q=0;for(let i=0;i<k;i++)if(b>>i&1)q+=t[i];if(q*2===s)ok.push(b);}if(ok.length!==2)continue;return {t,kanan:[...Array(k).keys()].filter(i=>ok[0]>>i&1)};}});},
  // loading: turun[i] is the colour that has to come off in harbour i+1, so the last one is loaded first; in the last round the list is mixed up
  WARNA:['merah','biru','kuning','hijau','ungu'],
  tumpuk(){return [3,4,4].map((k,no)=>{const turun=shuffle(pelabuhan.WARNA).slice(0,k),d=turun.map((_,i)=>i);let baca=d;while(no===2&&baca.every((x,i)=>x===i))baca=shuffle(d);let depan;do depan=shuffle(turun);while(depan.join()===turun.slice().reverse().join());return {turun,baca,muat:turun.slice().reverse(),depan};});},
  // a block of containers, p wide, l deep and t high
  peti(){return ['penuh','kurang','lapis','truk'].map(j=>{const p=3+rnd(2),l=2+rnd(2),t=2+rnd(2),n=p*l*t,h=1+rnd(p-1),k=2+rnd(2),x=j==='kurang'?n-h:n,b={penuh:n,kurang:n-h,lapis:t,truk:Math.ceil(n/k)}[j];
      return {j,p,l,t,h:j==='kurang'?h:0,k,n:x,opsi:[b,...lain(b,{penuh:[p*l,n+p,n-l,p*l+t],kurang:[n,n-h-1,n-p*l,n-h+1],lapis:[t+1,t-1,p,l+t],truk:[b+1,b-1,b+2,n-k]}[j])]};});},
  // a yard with columns A-E and rows 1-4 (row 1 is in front)
  sel:(c,r)=>'ABCDE'[c]+(r+1),
  halaman(){const o=[];return ['langsung','langsung','geser','geser'].map(j=>{for(;;){const c=rnd(5),r=rnd(4),a=rnd(5),b=rnd(4),dx=c-a,dz=r-b;if(o.includes(c*4+r)||(j==='geser'&&(!dx||!dz)))continue;o.push(c*4+r);return j==='langsung'?{j,c,r}:{j,c,r,a,b,dx,dz};}});},
  AMAN:['jaket','cuaca','sampah','pagar','penuh','alarm'],aman:()=>shuffle(pelabuhan.AMAN).slice(0,4),
  // lighthouses: every one has its own number of flashes; 'lihat': which one is this? 'hitung': k flashes every d seconds, how many in a minute?
  SUAR:['karang','tanjung','pulau'],
  suar(){let z=0;return ['lihat','hitung','lihat','hitung'].map(j=>{if(j==='hitung'){const d=[10,12,15,20,30][rnd(5)],k=2+rnd(3),b=k*60/d;return {j,k,d,opsi:[b,...lain(b,[b+k,b-k,k*d,60/d,b+2])]};}
      for(;;){const n=shuffle([1,2,3,4]).slice(0,3),x=rnd(3);if(n[x]===z)continue;z=n[x];return {j,n,x,k:n[x],opsi:[x,...shuffle([0,1,2].filter(i=>i!==x))]};}});},
  // headings: 0 north, then every 45 degrees clockwise
  ARAH:['utara','timurlaut','timur','tenggara','selatan','baratdaya','barat','baratlaut'],
  haluan(){return ['belok','derajat','balik','nama','dua'].map(j=>{for(;;){const a=j==='belok'||j==='dua'?2*rnd(4):rnd(8),s=rnd(2)?1:-1,d=j==='belok'?[90,45][rnd(2)]:90,s2=-s,d2=45,m=x=>((x%8)+8)%8;
      const b=j==='belok'?m(a+s*d/45):j==='balik'?m(a+4):j==='dua'?m(a+s*2+s2*1):a;if((j==='derajat'||j==='nama')&&!a)continue;
      const o=j==='belok'?[m(a-s*d/45),m(b+1),m(b-1)]:j==='balik'?[m(a+2),m(a-2),m(a+3)]:j==='dua'?[m(a+s*2),m(a+s2),m(a+s*3)]:[m(a+1),m(a-1),m(a+4),m(8-a)],w=shuffle([...new Set(o)].filter(x=>x!==b)).slice(0,2);if(w.length<2)continue;return {j,a,b,s,d,s2,d2,opsi:[b,...w]};}});}
};
K.pelabuhan=pelabuhan;
if(!K.kit||!K.tempat||!K.tempat.pelabuhan)return; // plain data only (tests)

const {m,PI,V}=K.kit,L=K.kit.L||((id)=>id),T=K.tempat,{box,part,ell,lathe,M}=K,X=T.mat;
const {put,grp,wave,para,cyl,ball,cone,quiz,cari,touch,panggung,simpan}=T.alat,{tall,glow,ring,keliling,batang,tabung,tulis,orang,pentas}=T.alat2;
const CO='#1f5f99',SH='#133f68',dua=THREE.DoubleSide;
const besi=M(0x5f6871),steelD=M(0x8f9aa4,{rough:0.45}),airM=M(0x5fbfe6,{opacity:0.6}),lautM=M(0x3f9fcb),lambung=M(0x2f4f7a),lunas=M(0xb5432e),kayuT=M(0x9c6b3f),tanahL=M(0xe58a4e),kacaM=M(0xd6eef8,{opacity:0.3}),semen=M(0xc3c9cd),batuM=M(0x8b8f94),WM={merah:m.red,biru:m.blue,kuning:m.yellow,hijau:m.green,ungu:m.purple};
const kiri=t=>'\u2066'+t+'\u2069';
const teks=(g,t,w,h,p,rot,c='#17202b')=>{const o=tulis(t,w,h,c);o.position.set(...p);if(rot)o.rotation.set(...rot);g.add(o);return o;};
const tombol=(t,on=true)=>`<div class="opts"><button type="button" data-go="1"${on?'':' disabled'} style="flex-basis:100%;min-height:46px">${T.esc(t)}</button></div>`;

/* ---------- things that float or sink ---------- */
const BD={
  kayu(g){for(const [z,y] of [[-0.17,0.16],[0.17,0.16],[0,0.44]]){const o=part(cyl(0.16,0.95),kayuT,g,[0,y,z],[0,0,PI/2]);o.castShadow=true;for(const s of [-1,1]){part(cyl(0.135,0.01),X.banana,g,[s*0.477,y,z],[0,0,PI/2],false);ring(g,0.07,0.008,kayuT,[s*0.483,y,z],[0,PI/2,0]);}}},
  bola(g){part(ball(0.38,30,22),m.red,g,[0,0.39,0]);ring(g,0.375,0.03,m.white,[0,0.39,0],[0.5,0.3,0]);ring(g,0.375,0.03,m.yellow,[0,0.39,0],[1.9,0.3,0]);},
  botol(g){const o=grp(g,0,0,0);part(lathe([[0,0],[0.2,0],[0.22,0.05],[0.22,0.55],[0.08,0.74],[0.08,0.84],[0,0.84]],28),M(0xaee0f0,{opacity:0.65}),o);part(cyl(0.1,0.1),m.blue,o,[0,0.88,0]);for(const y of [0.2,0.32])ring(o,0.222,0.012,m.white,[0,y,0],[PI/2,0,0]);},
  daun(g){const o=grp(g,0,0.15,0);o.rotation.set(0.35,0.5,0.1);part(ell(0.52,0.025,0.28),m.leaf,o);box(1.0,0.02,0.025,M(0x9bd078),o,[0,0.03,0],null,false);for(let i=0;i<4;i++)for(const s of [-1,1])batang(o,[-0.3+i*0.18,0.03,0],[-0.18+i*0.18,0.03,s*0.17],0.008,M(0x9bd078));},
  es(g){for(const [x,y,z,r] of [[-0.2,0.2,0.05,0.2],[0.24,0.19,-0.05,0.7],[0.02,0.54,0,0.4]]){box(0.36,0.36,0.36,M(0xdaf2fb,{opacity:0.8}),g,[x,y,z],[0,r,0]);box(0.12,0.02,0.05,m.white,g,[x-0.05,y+0.185,z+0.06],[0,r,0],false);}},
  apel(g){part(lathe([[0,0.06],[0.12,0.02],[0.3,0.14],[0.37,0.38],[0.3,0.6],[0.13,0.66],[0,0.58]],34),m.red,g);batang(g,[0,0.58,0],[0.05,0.8,0],0.02,m.woodD);part(ell(0.14,0.02,0.07),m.leaf,g,[0.16,0.76,0],[0,0,0.4]);},
  batu(g){for(const [x,z,r] of [[-0.12,0,0.38],[0.35,0.15,0.2]])part(new THREE.DodecahedronGeometry(r,1).scale(1.2,0.8,1),batuM,g,[x,r*0.7,z],[0.3,x,0.2]);},
  koin(g){for(const [x,y,z,a] of [[-0.22,0.05,0.1,0],[-0.2,0.13,0.08,0],[0.28,0.3,0,1.25]]){const o=grp(g,x,y,z);o.rotation.set(a,0.2,0);part(cyl(0.29,0.06,0.29,36),m.gold,o);ring(o,0.22,0.018,X.banana,[0,0.035,0],[PI/2,0,0]);}},
  paku(g){for(const [x,z,r] of [[-0.25,0.1,0.5],[0.05,-0.1,-0.3],[0.3,0.12,0.2]]){const o=grp(g,x,0.4,z);o.rotation.z=r;part(cyl(0.045,0.62,0.045,14),steelD,o);part(cyl(0.12,0.045,0.12,18),steelD,o,[0,0.32,0]);part(cone(0.045,0.13,14),steelD,o,[0,-0.37,0],[PI,0,0]);}},
  sendok(g){const o=grp(g,0,0.5,0);o.rotation.z=-0.55;part(ell(0.19,0.26,0.06),X.steel,o,[0,0.38,0]);part(ell(0.13,0.19,0.04),steelD,o,[0,0.39,0.035],null,false);batang(o,[0,0.14,0],[0,-0.55,0],0.04,X.steel,0.055);},
  kelereng(g){for(const [x,z,r,c] of [[-0.24,0.1,0.2,m.blue],[0.2,0.18,0.22,m.green],[0.05,-0.2,0.2,m.purple]]){part(ball(r),c,g,[x,r,z]);part(ball(r*0.3,12,10),m.white,g,[x-r*0.35,r*1.55,z+r*0.55],null,false);}},
  kunci(g){const o=grp(g,-0.05,0.5,0);o.rotation.z=-0.7;ring(o,0.2,0.06,m.gold,[0,0.35,0]);batang(o,[0,0.16,0],[0,-0.5,0],0.05,m.gold);for(const y of [-0.45,-0.3])box(0.2,0.08,0.07,m.gold,o,[0.11,y,0]);}
};
// a glass tank with water; the surface is at y 0.62
const bak=(g,w=1.4,p=[0,0,0])=>{const o=grp(g,...p);box(w,0.05,0.75,steelD,o,[0,0.025,0]);box(w*0.98,0.57,0.72,airM,o,[0,0.335,0],null,false);for(const x of [-1,1])for(const z of [-1,1])box(0.03,0.85,0.03,steelD,o,[x*w/2,0.42,z*0.375],null,false);for(const z of [-1,1])box(w,0.03,0.03,steelD,o,[0,0.85,z*0.375],null,false);for(const x of [-1,1])box(0.03,0.03,0.75,steelD,o,[x*w/2,0.85,0],null,false);return o;};
// a small open boat, the waterline on y 0
const perahu=(g,p,s,mt,rz=0)=>{const o=grp(g,...p);o.scale.setScalar(s);o.rotation.z=rz;const b=part(new THREE.SphereGeometry(0.5,30,14,0,PI*2,PI/2,PI/2).scale(1,0.55,0.5),mt,o,[0,0.14,0]);b.material.side=dua;const r=ring(o,0.5,0.035,mt,[0,0.14,0],[PI/2,0,0]);r.scale.y=0.5;return o;};
const SB={
  bentuk(g){const o=bak(g);part(ball(0.17),tanahL,o,[-0.38,0.22,0]);perahu(o,[0.28,0.62,0],0.85,tanahL);},
  muatan(g){const o=bak(g,1.5),a=perahu(o,[0,0.56,0],1.15,lambung);for(let i=0;i<4;i++)box(0.2,0.2,0.2,[m.red,m.yellow,m.green,m.orange][i],a,[-0.24+(i%3)*0.23,0.14+Math.floor(i/3)*0.21,0]);const p=grp(g,0.62,1.2,0.1);box(0.07,0.25,0.04,m.red,p,[0,0.1,0],null,false);part(cone(0.12,0.17,16),m.red,p,[0,-0.1,0],[PI,0,0],false);},
  asin(g){for(const [x,y,s] of [[-0.42,0.22,0],[0.42,0.66,1]]){const o=grp(g,x,0,0);part(cyl(0.29,0.62),s?M(0xa9d6e0,{opacity:0.7}):airM,o,[0,0.34,0],null,false);const k=part(new THREE.CylinderGeometry(0.31,0.31,0.92,30,1,true),kacaM,o,[0,0.46,0],null,false);k.renderOrder=2;ring(o,0.31,0.016,X.steel,[0,0.92,0],[PI/2,0,0]);part(ell(0.14,0.18,0.14),M(0xc9773f),o,[0,y,0.02],[0,0,1.2]);if(s)for(let i=0;i<8;i++)box(0.035,0.035,0.035,m.white,o,[Math.sin(i*2.4)*0.2,0.06,Math.cos(i*2.4)*0.2],[0,i,0],false);}},
  bocor(g){const o=bak(g,1.5),a=perahu(o,[0,0.56,0],1.2,m.wood,-0.3);part(cyl(0.38,0.02).scale(1,1,0.45),airM,a,[0,0.09,0],null,false);part(cyl(0.07,0.03),m.dark,a,[0.3,0.0,0.235],[1.2,0,0],false);for(let i=0;i<4;i++)part(ball(0.03,10,8),glow(0xe4f7ff),o,[0.42+i*0.03,0.2+i*0.12,0.2],null,false);},
  pelampung(g){const o=grp(g,0,0.62,0);o.rotation.x=-0.25;keliling(8,(q,i)=>ring(o,0.42,0.14,i%2?m.white:m.red,null,[0,0,q],PI/4));},
  garis(g){const o=grp(g,0,0.55,0);box(1.45,0.62,0.4,lambung,o,[0,0.2,0]);box(1.45,0.26,0.4,lunas,o,[0,-0.24,0]);box(1.5,0.05,0.44,m.white,o,[0,0.53,0]);ring(o,0.13,0.018,m.white,[-0.25,0.12,0.205]);box(0.42,0.022,0.012,m.white,o,[-0.25,0.12,0.206],null,false);batang(o,[0.15,-0.05,0.206],[0.15,0.3,0.206],0.01,m.white);for(let i=0;i<4;i++)box(0.2,0.02,0.012,m.white,o,[0.26,-0.04+i*0.11,0.206],null,false);box(1.6,0.03,0.9,airM,o,[0,-0.1,0.1],null,false);}
};
const AM={
  jaket(g){const o=grp(g,0,0.62,0);for(const s of [-1,1]){box(0.34,0.82,0.24,m.orange,o,[s*0.2,0,0]);box(0.34,0.07,0.26,m.yellow,o,[s*0.2,0.08,0],null,false);box(0.34,0.07,0.26,m.yellow,o,[s*0.2,-0.22,0],null,false);box(0.13,0.24,0.22,m.orange,o,[s*0.27,0.48,0]);}box(0.1,0.1,0.05,m.dark,o,[0,0.05,0.13]);box(0.1,0.1,0.05,m.dark,o,[0,-0.25,0.13]);},
  cuaca(g){part(cyl(0.72,0.03),lautM,g,[0,0.02,0],null,false);for(let i=0;i<4;i++)part(new THREE.TorusGeometry(0.17,0.045,10,20,PI),m.white,g,[-0.42+i*0.28,0.03,0.38-(i%2)*0.16],null,false);const b=perahu(g,[0,0.2,-0.05],0.85,m.red,0.25);batang(b,[0,0,0],[0,0.65,0],0.022,m.woodD);part(cone(0.2,0.42,3),m.white,b,[0.03,0.42,0],null,false).scale.z=0.08;const ab=M(0x5a636e);for(const [x,y,r] of [[-0.25,1.15,0.2],[0.02,1.24,0.27],[0.3,1.16,0.21]])part(ball(r),ab,g,[x,y,-0.1]);for(let i=0;i<6;i++)batang(g,[-0.3+i*0.12,0.95,-0.1],[-0.34+i*0.12,0.82,-0.1],0.01,m.blue);},
  sampah(g){part(cyl(0.27,0.62,0.22),m.green,g,[-0.3,0.32,0]);part(cyl(0.3,0.05),M(0x2c7a48),g,[-0.3,0.65,0]);for(const [x,y,z,r,c] of [[0.35,0.12,0.15,0.3,m.red],[0.55,0.1,-0.15,1.1,m.yellow],[0.28,0.1,-0.25,2,m.purple]]){const o=grp(g,x,y,z,r);box(0.28,0.13,0.05,c,o,null,[0.9,0,0]);for(const s of [-1,1])box(0.05,0.15,0.03,m.white,o,[s*0.16,0,0],[0.9,0,0],false);}},
  pagar(g){box(1.5,0.08,0.75,m.wood,g,[0,0.04,0.1]);for(let i=0;i<5;i++)batang(g,[-0.66+i*0.33,0.08,-0.22],[-0.66+i*0.33,0.85,-0.22],0.025,m.white);for(const y of [0.35,0.6])batang(g,[-0.7,y,-0.22],[0.7,y,-0.22],0.014,X.steel);batang(g,[-0.72,0.87,-0.22],[0.72,0.87,-0.22],0.04,kayuT);for(let i=0;i<2;i++)part(ell(0.07,0.012,0.13),m.blue,g,[-0.09+i*0.18,0.09,0.28],null,false);box(1.6,0.03,0.4,lautM,g,[0,0.02,-0.5],null,false);},
  penuh(g){part(cyl(0.75,0.03),lautM,g,[0,0.02,0],null,false);const b=perahu(g,[0,0.2,0],1.35,m.teal);[m.red,m.blue,m.yellow,m.orange,m.purple,m.green].forEach((mt,i)=>{const o=grp(b,-0.26+(i%3)*0.26,0.12,i<3?-0.09:0.1);part(cyl(0.05,0.2,0.08,16),mt,o,[0,0.1,0]);part(ball(0.065,14,10),M(0xe9c3a0),o,[0,0.26,0]);});},
  alarm(g){box(0.55,0.75,0.12,m.red,g,[0,0.62,-0.05]);part(cyl(0.2,0.1),m.white,g,[0,0.72,0.05],[PI/2,0,0]);part(ball(0.1),m.red,g,[0,0.72,0.1]);for(const s of [-1,1])for(const r of [0.42,0.56]){const o=ring(g,r,0.02,m.orange,[0,0.72,0],[0,0,s>0?-0.5:PI-0.5],1);o.castShadow=false;}box(0.3,0.06,0.02,m.white,g,[0,0.38,0.02],null,false);}
};

const apung=()=>[L('Benda itu tenggelam. Cari benda yang ringan untuk ukurannya.','That one sinks. Look for things that are light for their size.'),L('Belum tepat. Bayangkan benda itu mendorong air ke samping.','Not quite. Picture how it pushes the water aside.'),L('Kapalnya masih miring. Berat sisi kiri dan kanan harus sama.','The ship still leans. Both sides must have the same weight.')];
const peti=()=>[L('Belum tepat. Peti yang turun paling akhir harus ada di paling bawah.','Not quite. The container that comes off last must be at the very bottom.'),L('Belum tepat. Hitung dulu isi satu lapis, lalu lihat ada berapa lapis.','Not quite. First count one layer, then see how many layers there are.'),L('Belum tepat. Cari hurufnya dulu, baru angkanya.','Not quite. Find the letter first, then the number.')];
const layar=()=>[L('Belum tepat. Di laut, pilih yang paling aman untuk semua orang.','Not quite. At sea, choose what is safest for everyone.'),L('Belum tepat. Tunggu sampai gelap agak lama, lalu hitung kedipannya dari awal.','Not quite. Wait for the longer dark moment, then count the flashes from the start.'),L('Belum tepat. Kanan berarti searah jarum jam. Seperempat putaran sama dengan 90 derajat.','Not quite. Right means clockwise. A quarter turn is 90 degrees.')];

K.addPack({
  units:[{id:'u43',premium:true,title:{id:'Pelabuhan & Kapal',en:'Harbour & Ships'},color:CO,shade:SH}],
  episodes:[
  /* ---- floating ---- */
  {
    id:'plb1',unit:'u43',no:118,says:apung,
    title:{id:'Mengapung atau Tenggelam?',en:'Float or Sink?'},color:CO,shade:SH,icon:'tetes',
    blurb:{id:'Di pelabuhan: cari benda yang mengapung, pahami rahasia kapal, dan seimbangkan muatannya',en:'At the harbour: find what floats, discover the secret of ships and balance the cargo'},time:240,max:372,
    goal:{id:'Mengapa kapal besi yang berat bisa mengapung? Cari benda yang mengapung, jawab rahasianya, lalu buat kapalnya seimbang.',
          en:'Why does a heavy iron ship float? Find what floats, solve the secrets, then bring the ship into balance.'},
    how:{id:'Ketuk semua benda yang mengapung · pilih jawaban yang benar · ketuk peti untuk memindahkannya · salah mengurangi 15 poin',en:'Tap everything that floats · choose the right answer · tap a crate to move it · a mistake costs 15 points'},
    build(G,R){
      const U=T.pelabuhan(R),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Pak Guru: "Kita tetap di belakang garis kuning, jauh dari tepi dermaga."','Teacher: "We stay behind the yellow line, well away from the edge of the quay."'));
      G.task('apung',L('Cari 3 benda yang mengapung','Find 3 things that float'),3,22);
      G.task('sebab',L('Jawab 4 rahasia kapal','Solve 4 ship secrets'),4,18);
      G.task('imbang',L('Seimbangkan 3 kapal','Balance 3 ships'),3,30);
      const card=U.card(''),{me}=orang(U,'guruL'),ps=pentas(U),kp=simpan(U);
      const NB={kayu:L('Kayu','Wood'),bola:L('Bola plastik','Plastic ball'),botol:L('Botol kosong tertutup','Closed empty bottle'),daun:L('Daun','Leaf'),es:L('Es batu','Ice cubes'),apel:L('Apel','Apple'),batu:L('Batu','Stone'),koin:L('Koin','Coins'),paku:L('Paku besi','Iron nails'),sendok:L('Sendok logam','Metal spoon'),kelereng:L('Kelereng','Marbles'),kunci:L('Kunci','Key')};
      const p1=()=>{card.title(L('Mana yang mengapung?','Which ones float?'));card.set(para(L('Semua benda ini akan dimasukkan ke dalam air.','All of these things will go into the water.'))+para(L('Ketuk 3 benda yang mengapung.','Tap the 3 things that float.'),'margin:0;font-weight:900'));card.fold(false);cari(U,G,{ids:pelabuhan.apung(),benar:id=>pelabuhan.APUNG.includes(id),nama:NB,model:BD,task:'apung',color:CO,s:0.95,hint:()=>apung()[0],next:()=>q2.show()});};
      const QS={bentuk:[L('Plastisin yang sama tenggelam jika bulat, tetapi mengapung jika berbentuk perahu. Mengapa?','The same clay sinks as a ball but floats as a boat. Why?'),L('Bentuk perahu mendorong lebih banyak air','The boat shape pushes more water aside'),L('Plastisinnya menjadi lebih ringan','The clay becomes lighter'),L('Warnanya berubah','Its colour changes')],
        muatan:[L('Muatan kapal ditambah. Apa yang terjadi?','More cargo is loaded onto the ship. What happens?'),L('Kapal turun sedikit lebih dalam','The ship sits a little deeper'),L('Kapal naik lebih tinggi','The ship rises higher'),L('Tidak ada yang berubah','Nothing changes')],
        asin:[L('Telur tenggelam di air tawar, tetapi mengapung di air yang sangat asin. Mengapa?','An egg sinks in fresh water but floats in very salty water. Why?'),L('Air asin lebih padat','Salty water is denser'),L('Telurnya menjadi kosong','The egg becomes empty'),L('Garam menarik telur ke atas','Salt pulls the egg upwards')],
        bocor:[L('Mengapa kapal yang bocor bisa tenggelam?','Why can a leaking ship sink?'),L('Air masuk menggantikan udara di dalamnya','Water comes in and replaces the air inside'),L('Catnya luntur','Its paint washes off'),L('Kapalnya menjadi lebih kecil','The ship becomes smaller')],
        pelampung:[L('Mengapa pelampung membuat kita mengapung?','Why does a lifebuoy keep us afloat?'),L('Isinya udara atau busa yang ringan','It is filled with air or light foam'),L('Warnanya cerah','Its colour is bright'),L('Bentuknya bulat','Its shape is round')],
        garis:[L('Ada garis-garis di badan kapal barang. Untuk apa?','There are lines on the side of a cargo ship. What are they for?'),L('Menunjukkan batas muatan yang aman','They show how much cargo is safe'),L('Hanya hiasan','They are only decoration'),L('Mengukur panjang kapal','They measure how long the ship is')]};
      const q2=quiz(U,G,card,{list:pelabuhan.sebab().map(id=>({id,opsi:QS[id].slice(1)})),task:'sebab',title:i=>L(`Rahasia kapal ${i+1} dari 4`,`Secrets of ships ${i+1} of 4`),hint:()=>apung()[1],body:q=>para(QS[q.id][0],'margin:0'),show:q=>ps.tampil(SB[q.id]),pos:()=>V(0,2,0.6),next:()=>{ps.hapus();p3(0);}});
      /* part 3: a barge seen from the front; it leans to the heavy side */
      const Q=pelabuhan.imbang(),PM=[M(0xc58a4a),m.red,m.blue,m.green,m.yellow];let klik=null;
      const p3=n=>{kp.clear();klik=null;if(n===3){wave(U,me);return;}const q=Q[n],sisi=q.t.map(()=>-1),urut=q.t.map((_,i)=>i),zg=0.55,k=tl?1.25:1.8,kl=tl?2:3;let live=true,mir=0;
        const g=kp.keep(put(U,new THREE.Group(),0,0,zg));part(cyl(k*1.25,0.05,k*1.28,56).scale(1,1,tl?0.72:0.5),lautM,g,[0,0.03,0],null,false);ring(g,k*1.23,0.02,m.white,[0,0.055,0],[PI/2,0,0]).scale.y=tl?0.72:0.5;const b=grp(g,0,0.22,0);
        const s=new THREE.Shape();s.moveTo(-1.18,0.28);s.quadraticCurveTo(-1.1,-0.3,-0.6,-0.32);s.lineTo(0.6,-0.32);s.quadraticCurveTo(1.1,-0.3,1.18,0.28);s.lineTo(-1.18,0.28);const h=part(new THREE.ExtrudeGeometry(s,{depth:1.0,bevelEnabled:false,curveSegments:16}),lambung,b,[0,0,-0.5]);h.scale.x=k/1.18;box(2*k+0.06,0.06,1.08,m.white,b,[0,0.3,0]);box(0.05,0.36,1.0,m.yellow,b,[0,0.5,0]);
        const pt=q.t.map((t,i)=>{const o=kp.keep(put(U,new THREE.Group(),0,0,0)),u=0.42+t*0.01;box(u,u,u,PM[i],o,[0,u/2,0]);for(const a of [-1,1])box(u+0.015,0.035,u+0.015,m.dark,o,[0,u/2+a*u*0.32,0],null,false);touch(o,[0.56,0.56,0.7],[0,0.26,0.05]);box(u*0.8,u*0.5,0.012,m.white,o,[0,u/2,u/2+0.004],null,false);teks(o,String(t),u*0.76,u*0.46,[0,u/2,u/2+0.014]);o.userData.tap=()=>{if(!live||!G.running)return;K.sfx('pick');sisi[i]*=-1;urut.splice(urut.indexOf(i),1);urut.push(i);};return {o,p:[0,0]};});
        U.tick(dt=>{if(!g.parent||!g.visible)return;let d=0;q.t.forEach((t,i)=>{d+=sisi[i]*t;});const ke=-Math.max(-0.2,Math.min(0.2,d*0.018));mir+=(ke-mir)*Math.min(1,dt*4);b.rotation.z=mir;b.position.y=0.22;const c={'-1':0,'1':0};for(const i of urut){const s0=sisi[i],a=c[s0]++,x=s0*(0.34+(a%kl)*0.56),y=0.33+Math.floor(a/kl)*0.56,P=pt[i];P.p[0]+=(x-P.p[0])*Math.min(1,dt*8);P.p[1]+=(y-P.p[1])*Math.min(1,dt*8);P.o.position.set(P.p[0]*Math.cos(mir)-P.p[1]*Math.sin(mir),0.22+P.p[0]*Math.sin(mir)+P.p[1]*Math.cos(mir),zg);P.o.rotation.z=mir;}});
        const gambar=on=>card.set(para(L('Angka di peti adalah beratnya dalam ton. Kapal miring ke sisi yang lebih berat, jadi buat kedua sisinya sama berat.','The number on a crate is its weight in tonnes. The ship leans to the heavier side, so make both sides weigh the same.'))+para(L('Ketuk peti untuk memindahkannya ke sisi lain.','Tap a crate to move it to the other side.'),'font-weight:900')+tombol(L('Sudah seimbang!','It is balanced!'),on));
        card.title(L(`Kapal seimbang ${n+1} dari 3`,`A balanced ship ${n+1} of 3`));gambar(true);card.fold(false);
        klik=()=>{if(!live)return;const d=q.t.reduce((a,t,i)=>a+sisi[i]*t,0),w=V(0,1.8,zg);if(d){U.wrong(G,15,w);G.say(apung()[2]);return;}live=false;gambar(false);G.done('imbang',w);U.after(1600,()=>p3(n+1));};};
      card.on(b=>{if(b.dataset.go&&klik&&G.running)klik();});
      p1();
    }
  },
  /* ---- containers ---- */
  {
    id:'plb2',unit:'u43',no:119,says:peti,
    title:{id:'Terminal Peti Kemas',en:'The Container Terminal'},color:CO,shade:SH,icon:'puzzle',
    blurb:{id:'Di pelabuhan: muat peti kemas dengan urutan yang benar, hitung tumpukannya, dan cari letaknya',en:'At the harbour: load containers in the right order, count the stacks and find their places'},time:245,max:370,
    goal:{id:'Kapal barang segera berangkat! Tumpuk peti kemas dengan urutan yang benar, hitung jumlahnya, lalu temukan letaknya di lapangan.',
          en:'The cargo ship leaves soon! Stack the containers in the right order, count them, then find their places in the yard.'},
    how:{id:'Yang turun terakhir dimuat lebih dulu · hitung per lapis · cari huruf dan angkanya · salah mengurangi 15 poin',en:'Last off is loaded first · count layer by layer · find the letter and the number · a mistake costs 15 points'},
    build(G,R){
      const U=T.pelabuhan(R),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Bu Guru: "Derek bekerja di sebelah sana. Kita mengamati dari tempat yang aman."','Teacher: "The crane is working over there. We are watching from a safe place."'));
      G.task('tumpuk',L('Tumpuk 3 muatan','Stack 3 loads'),3,26);
      G.task('peti',L('Hitung 4 tumpukan','Work out 4 stacks'),4,20);
      G.task('letak',L('Temukan 4 peti kemas','Find 4 containers'),4,18);
      const card=U.card(''),{me}=orang(U),ps=pentas(U),kp=simpan(U);
      const NW={merah:L('peti merah','red container'),biru:L('peti biru','blue container'),kuning:L('peti kuning','yellow container'),hijau:L('peti hijau','green container'),ungu:L('peti ungu','purple container')};
      /* part 1: last off, first on */
      const Q=pelabuhan.tumpuk();
      const p1=n=>{kp.clear();if(n===3){q2.show();return;}const q=Q[n],k=q.turun.length;let sudah=0;const zb=-0.55,g=kp.keep(put(U,new THREE.Group(),0,0,zb));box(1.6,0.12,0.95,lambung,g,[0,0.1,0]);box(1.68,0.04,1.02,m.white,g,[0,0.18,0]);for(const x of [-0.72,0.72])for(const z of [-0.4,0.4])box(0.07,tl?1.5:1.7,0.07,m.yellow,g,[x,0.95,z]);
        q.depan.forEach((w,i)=>{const x=(i-(k-1)/2)*(tl?1.1:1.4),z=1.35,o=kp.keep(put(U,new THREE.Group(),x,0,z)),h=T.petikemas(o,WM[w],[0,0,0],1.15);touch(o,[1.05,0.9,0.9],[0,0.25,0]);
          o.userData.tap=()=>{if(!G.running||o.userData.set)return;const v=V(x,1.2,z);if(q.muat[sudah]!==w){U.wrong(G,15,v);G.say(peti()[0]);U.hop(o,0.08,240);return;}o.userData.set=true;const y=0.2+sudah*0.41,a=o.position.clone();sudah++;K.sfx('pick');K.tween(500,t=>{o.position.set(a.x*(1-t),y*t+Math.sin(t*PI)*(1.2+y*0.6),a.z+(zb-a.z)*t);});if(sudah===k){G.done('tumpuk',V(0,2.1,zb));U.after(1900,()=>p1(n+1));}};});
        card.title(L(`Urutan muat ${n+1} dari 3`,`Loading order ${n+1} of 3`));card.set(para(L('Kapal singgah di beberapa pelabuhan. Peti yang turun lebih dulu harus ada di atas.','The ship calls at several harbours. What comes off first has to be on top.'))+q.baca.map(i=>para(L(`Pelabuhan ${i+1}: ${NW[q.turun[i]]} turun`,`Harbour ${i+1}: the ${NW[q.turun[i]]} comes off`),'margin:0 0 3px;font-weight:900')).join('')+para(L('Ketuk peti yang harus dimuat lebih dulu.','Tap the container that has to be loaded first.'),'margin:5px 0 0'));card.fold(false);};
      /* part 2: how many? */
      const PW=[m.red,m.blue,m.green,m.orange];
      const susun=q=>ps.tampil(h=>{const s=tl?0.74:0.86,dx=0.74*s,dz=0.36*s,dy=0.345*s;for(let y=0;y<q.t;y++)for(let z=0;z<q.l;z++)for(let x=0;x<q.p;x++){if(q.h&&y===q.t-1&&z===q.l-1&&x>=q.p-q.h)continue;T.petikemas(h,PW[(x+y+z)%4],[(x-(q.p-1)/2)*dx,y*dy,(z-(q.l-1)/2)*dz],s);}},{ry:-0.42,r:tl?1.35:1.65,s:tl?1.0:1.12});
      const QT={penuh:()=>L('Tumpukan ini penuh, tanpa ruang kosong di belakang. Ada berapa peti kemas?','This stack is full, with no gaps at the back. How many containers are there?'),kurang:q=>L(`Tumpukan ini penuh, tetapi ${q.h} peti di lapis teratas sudah diambil. Berapa yang tersisa?`,`This stack was full, but ${q.h} of the top layer have been taken away. How many are left?`),lapis:q=>L(`Satu lapis berisi ${q.p*q.l} peti. Kita menumpuk ${q.n} peti. Ada berapa lapis?`,`One layer holds ${q.p*q.l} containers. We stack ${q.n} of them. How many layers is that?`),truk:q=>L(`Ada ${q.n} peti. Satu truk membawa ${q.k} peti sekali jalan. Berapa kali truk harus berjalan?`,`There are ${q.n} containers. A truck takes ${q.k} on each trip. How many trips does it need?`)};
      const q2=quiz(U,G,card,{list:pelabuhan.peti().map(q=>({...q,opsi:q.opsi.map(x=>kiri(x))})),task:'peti',basis:28,title:i=>L(`Tumpukan ${i+1} dari 4`,`Stacks ${i+1} of 4`),hint:q=>q.j==='truk'?L('Belum tepat. Peti yang tersisa juga harus diangkut.','Not quite. The containers that are left over have to be moved too.'):peti()[1],body:q=>para(L(`Satu lapis: ${kiri(q.p+' × '+q.l)}.`,`One layer: ${kiri(q.p+' × '+q.l)}.`))+para(QT[q.j](q),'margin:0;font-weight:900'),show:susun,pos:()=>V(0,2,0.6),next:()=>{ps.hapus();p3();}});
      /* part 3: columns A-E, rows 1-4 */
      const p3=()=>{const H=pelabuhan.halaman(),dx=tl?0.84:0.95,dz=tl?0.72:0.68,zc=0.75,X0=c=>(c-2)*dx+(tl?0.12:0),Z0=r=>zc+(1.5-r)*dz;let n=0,live=true;const al=kp.keep(put(U,new THREE.Group(),tl?0.12:0,0,zc));box(5*dx+0.1,0.03,4*dz+0.1,M(0x77818a),al,[0,0.02,0],null,false);for(let i=0;i<=5;i++)box(0.03,0.012,4*dz,m.white,al,[(i-2.5)*dx,0.04,0],null,false);for(let i=0;i<=4;i++)box(5*dx,0.012,0.03,m.white,al,[0,0.04,(i-2)*dz],null,false);
        for(let c=0;c<5;c++)kp.keep(U.tag(kp.keep(put(U,new THREE.Group(),X0(c),0,zc+2*dz+0.12)),'ABCDE'[c],{dy:0,below:true,cls:'big',color:CO}));for(let r=0;r<4;r++)kp.keep(U.tag(kp.keep(put(U,new THREE.Group(),X0(0)-dx*0.5-0.2,0,Z0(r))),String(r+1),{dy:0.1,color:CO}));
        const KW=[m.red,m.blue,m.yellow,m.green,m.orange,m.teal,m.purple];
        const isi=()=>{const q=H[n],s0=pelabuhan.sel(q.c,q.r);card.title(L(`Letak peti ${n+1} dari 4`,`Find the container ${n+1} of 4`));const kk=q.dx>0?L(`${q.dx} ke kanan`,`${q.dx} to the right`):L(`${-q.dx} ke kiri`,`${-q.dx} to the left`),bd=q.dz>0?L(`${q.dz} ke belakang`,`${q.dz} back`):L(`${-q.dz} ke depan`,`${-q.dz} forward`);card.set(q.j==='langsung'?para(L(`Ketuk peti kemas di ${kiri(s0)}.`,`Tap the container at ${kiri(s0)}.`),'margin:0;font-weight:900;font-size:18px'):para(L(`Mulai dari ${kiri(pelabuhan.sel(q.a,q.b))}. Bergeser ${kk}, lalu ${bd}.`,`Start at ${kiri(pelabuhan.sel(q.a,q.b))}. Move ${kk}, then ${bd}.`))+para(L('Ketuk peti kemas di sana.','Tap the container there.'),'margin:0;font-weight:900'));card.fold(false);};
        for(let r=0;r<4;r++)for(let c=0;c<5;c++){const o=kp.keep(put(U,new THREE.Group(),X0(c),0.04,Z0(r)));T.petikemas(o,KW[(c*3+r*2)%7],[0,0,0],tl?1.0:1.12);touch(o,[dx*0.96,0.5,dz*0.94],[0,0.2,0]);o.userData.tap=()=>{if(!live||!G.running)return;const q=H[n],w=V(X0(c),1.1,Z0(r));if(c!==q.c||r!==q.r){U.wrong(G,15,w);G.say(peti()[2]);U.hop(o,0.08,240);return;}live=false;U.hop(o,0.5);G.done('letak',w);U.after(1500,()=>{if(++n===4){kp.clear();wave(U,me);}else{live=true;isi();}});};}
        isi();};
      p1(0);
    }
  },
  /* ---- at sea ---- */
  {
    id:'plb3',unit:'u43',no:120,says:layar,
    title:{id:'Nakhoda Kapal',en:'Captain of the Ship'},color:CO,shade:SH,icon:'star-round',
    blurb:{id:'Di dek kapal: jaga keselamatan di laut, baca kedipan mercusuar, dan tentukan haluan',en:'On the deck of a ship: stay safe at sea, read the flashes of a lighthouse and set the heading'},time:245,max:372,
    goal:{id:'Selamat datang di kapal, Nakhoda! Jaga keselamatan semua orang, kenali mercusuar dari kedipannya, lalu tentukan arah kapal.',
          en:'Welcome aboard, Captain! Keep everyone safe, recognise the lighthouses by their flashes, then set the direction of the ship.'},
    how:{id:'Pilih yang paling aman · hitung kedipan cahayanya · tentukan arah dengan kompas · salah mengurangi 15 poin',en:'Choose what is safest · count the flashes of light · find the direction with the compass · a mistake costs 15 points'},
    build(G,R){
      const U=T.dek(R),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Pak Guru: "Nakhoda yang baik tenang, teliti, dan menjaga semua penumpangnya."','Teacher: "A good captain is calm and careful, and looks after everyone on board."'));
      G.task('aman',L('Jawab 4 soal aman di laut','Answer 4 sea safety questions'),4,17);
      G.task('suar',L('Baca 4 mercusuar','Read 4 lighthouses'),4,20);
      G.task('haluan',L('Tentukan 5 haluan','Set 5 headings'),5,17);
      const card=U.card(''),{me}=orang(U,'guruL'),ps=pentas(U);
      const QA={jaket:[L('Kita akan naik perahu kecil. Apa yang dipakai lebih dulu?','We are getting into a small boat. What do we put on first?'),L('Jaket pelampung','A life jacket'),L('Kacamata hitam','Sunglasses'),L('Tas yang berat','A heavy bag')],
        cuaca:[L('Awan gelap datang dan ombak meninggi. Apa keputusan nakhoda?','Dark clouds are coming and the waves are getting higher. What does the captain decide?'),L('Menunda berlayar','Wait before setting sail'),L('Berlayar lebih cepat','Sail faster'),L('Mematikan radio','Switch off the radio')],
        sampah:[L('Ada bungkus makanan di kapal. Ke mana kita membuangnya?','There are food wrappers on the ship. Where do they go?'),L('Ke tempat sampah, lalu dibawa ke darat','Into a bin, then back to land'),L('Ke laut','Into the sea'),L('Ke lantai dek','Onto the deck')],
        pagar:[L('Kita melihat laut dari dek kapal. Bagaimana cara yang aman?','We are looking at the sea from the deck. How do we do it safely?'),L('Berdiri di belakang pagar','Stand behind the rail'),L('Memanjat pagar','Climb onto the rail'),L('Duduk di atas pagar','Sit on top of the rail')],
        penuh:[L('Perahunya sudah penuh, tetapi kita belum naik. Apa yang kita lakukan?','The boat is already full and we are not on it yet. What do we do?'),L('Menunggu perahu berikutnya','Wait for the next boat'),L('Tetap naik bersama-sama','Get on all together anyway'),L('Duduk di atap perahu','Sit on the roof of the boat')],
        alarm:[L('Alarm kapal berbunyi panjang. Apa yang kita lakukan?','The ship\'s alarm sounds for a long time. What do we do?'),L('Pergi ke titik kumpul dengan tenang','Walk calmly to the meeting point'),L('Bersembunyi di kamar','Hide in the cabin'),L('Melompat ke laut','Jump into the sea')]};
      const q1=quiz(U,G,card,{list:pelabuhan.aman().map(id=>({id,opsi:QA[id].slice(1)})),task:'aman',title:i=>L(`Aman di laut ${i+1} dari 4`,`Safe at sea ${i+1} of 4`),hint:()=>layar()[0],body:q=>para(QA[q.id][0],'margin:0'),show:q=>ps.tampil(AM[q.id]),pos:()=>V(0,2,0.6),next:()=>q2.show()});
      /* part 2: flashes of half a second, then a longer dark moment */
      const NS=[L('Mercusuar Karang','Reef Lighthouse'),L('Mercusuar Tanjung','Cape Lighthouse'),L('Mercusuar Pulau','Island Lighthouse')];let lampu=null,kali=1,t0=null;
      U.tick((dt,t)=>{if(!lampu)return;if(t0==null)t0=t;const p=kali*0.95+2.2,q=(t-t0)%p,on=q<kali*0.95&&q%0.95<0.5;lampu.l.userData.mt.color.setHex(on?0xffe27a:0x6b7076);lampu.s.visible=on;});
      const suar=q=>{t0=null;kali=q.k;ps.tampil(h=>{for(const [x,z,r] of [[0,0,0.5],[0.42,0.15,0.3],[-0.42,0.1,0.32]])part(new THREE.DodecahedronGeometry(r,1).scale(1.2,0.5,1),batuM,h,[x,0.08,z],[0.2,x,0]);const o=grp(h,0,0.26,0);o.scale.setScalar(tl?0.66:0.72);const l=T.suar(o),s=grp(o,0,1.9,0);for(const a of [-1,1]){const c=part(new THREE.ConeGeometry(0.34,1.5,24,1,true),new THREE.MeshBasicMaterial({color:0xffe99a,transparent:true,opacity:0.45,depthWrite:false,side:dua,toneMapped:false}),s,[a*0.78,0,0.05],[0,0,a*PI/2],false);c.renderOrder=3;}part(ball(0.22),glow(0xfff3b8,0.6),s,null,null,false);lampu={l,s};},{ry:0,r:tl?1.1:1.2,s:1.05});};
      const q2=quiz(U,G,card,{list:pelabuhan.suar().map(q=>({...q,opsi:q.opsi.map(x=>q.j==='lihat'?NS[x]:kiri(x))})),task:'suar',title:i=>L(`Mercusuar ${i+1} dari 4`,`Lighthouses ${i+1} of 4`),hint:q=>q.j==='lihat'?layar()[1]:L('Belum tepat. Berapa kali waktunya berulang dalam 60 detik?','Not quite. How many times does that length of time fit into 60 seconds?'),
        body:q=>q.j==='lihat'?q.n.map((k,i)=>para(L(`${NS[i]}: ${k} kedip, lalu gelap`,`${NS[i]}: ${k} flashes, then dark`),'margin:0 0 3px')).join('')+para(L('Hitung kedipannya. Mercusuar mana ini?','Count the flashes. Which lighthouse is this?'),'margin:5px 0 0;font-weight:900'):para(L(`Sebuah mercusuar berkedip ${q.k} kali setiap ${q.d} detik.`,`A lighthouse flashes ${q.k} times every ${q.d} seconds.`))+para(L('Berapa kali ia berkedip dalam 1 menit?','How many times does it flash in 1 minute?'),'margin:0;font-weight:900'),show:suar,pos:()=>V(0,2.2,0.6),next:()=>{lampu=null;q3.show();}});
      /* part 3: a compass rose with a ship on it */
      const NA={utara:L('Utara','North'),timurlaut:L('Timur laut','North-east'),timur:L('Timur','East'),tenggara:L('Tenggara','South-east'),selatan:L('Selatan','South'),baratdaya:L('Barat daya','South-west'),barat:L('Barat','West'),baratlaut:L('Barat laut','North-west')},AR=pelabuhan.ARAH.map(id=>NA[id]),DG=x=>L(`${x} derajat`,`${x} degrees`),tg=[];const lepas=()=>tg.splice(0).forEach(t=>t.remove());
      const mawar=(q,jw)=>{lepas();ps.tampil(h=>{const r=tl?1.05:1.2;part(cyl(r,0.05,r,56),M(0xeaf4fa),h,[0,0.03,0]);ring(h,r,0.03,m.gold,[0,0.06,0],[PI/2,0,0]);keliling(8,(a,i)=>{const o=grp(h,0,0.065,0,-a),l=i%2?0.55:0.8;part(cone(0.11,l*r,4),i?(i%2?X.steel:lambung):m.red,o,[0,0,-l*r/2],[-PI/2,0,0],false).scale.z=0.12;});
          const s=grp(h,0,0.12,0),z=jw?q.b:q.j==='derajat'||q.j==='nama'?q.a:q.a;s.rotation.y=-(z*PI/4)+PI/2;s.scale.setScalar(tl?0.42:0.48);T.kapal(s,{isi:[m.red,m.yellow,m.green,m.orange]});
          if(q.j==='nama'&&!jw)s.visible=false;[0,2,4,6].forEach(i=>{const a=i*PI/4;tg.push(U.tag(grp(h,Math.sin(a)*(r+0.12),0,-Math.cos(a)*(r+0.12)),L('U T S B','N E S W').split(' ')[i/2],{dy:i===4?-0.05:0.02,below:i===4,cls:'big',color:i?CO:'#c2333a'}));});},{ry:0,r:tl?1.4:1.6,s:1});if(tl)ps.get().position.z=0.15;};
      const BL=(s,d)=>s>0?L(`belok kanan ${d} derajat`,`turns ${d} degrees to the right`):L(`belok kiri ${d} derajat`,`turns ${d} degrees to the left`);
      const QH={belok:q=>[L(`Kapal menuju ${AR[q.a].toLowerCase()}, lalu ${BL(q.s,q.d)}.`,`The ship is heading ${AR[q.a].toLowerCase()}, then it ${BL(q.s,q.d)}.`),L('Ke mana arahnya sekarang?','Which way is it heading now?')],derajat:q=>[L('Utara adalah 0 derajat. Hitung searah jarum jam.','North is 0 degrees. Count clockwise.'),L(`Kapal menuju ${AR[q.a].toLowerCase()}. Berapa derajat haluannya?`,`The ship is heading ${AR[q.a].toLowerCase()}. How many degrees is that?`)],
        balik:q=>[L(`Kapal menuju ${AR[q.a].toLowerCase()}. Nakhoda ingin kembali ke arah semula.`,`The ship is heading ${AR[q.a].toLowerCase()}. The captain wants to go back the way it came.`),L('Ke mana kapal harus menuju?','Which way must the ship go?')],nama:q=>[L('Utara adalah 0 derajat. Hitung searah jarum jam.','North is 0 degrees. Count clockwise.'),L(`Haluan kapal ${q.a*45} derajat. Arah mana itu?`,`The heading of the ship is ${q.a*45} degrees. Which direction is that?`)],dua:q=>[L(`Kapal menuju ${AR[q.a].toLowerCase()}, lalu ${BL(q.s,q.d)}, kemudian ${BL(q.s2,q.d2)}.`,`The ship is heading ${AR[q.a].toLowerCase()}, then it ${BL(q.s,q.d)}, and after that it ${BL(q.s2,q.d2)}.`),L('Ke mana arahnya sekarang?','Which way is it heading now?')]};
      const q3=quiz(U,G,card,{list:pelabuhan.haluan().map(q=>({...q,opsi:q.opsi.map(x=>q.j==='derajat'?DG(x*45):AR[x])})),task:'haluan',title:i=>L(`Haluan kapal ${i+1} dari 5`,`The heading ${i+1} of 5`),hint:()=>layar()[2],body:q=>para(QH[q.j](q)[0])+para(QH[q.j](q)[1],'margin:0;font-weight:900'),show:q=>mawar(q,false),right:q=>mawar(q,true),pos:()=>V(0,1.6,0.6),gap:1700,next:()=>{lepas();wave(U,me);}});
      q1.show();
    }
  }]
});
})();
