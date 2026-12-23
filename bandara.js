/* Episode pack: Unit "Bandara & Penerbangan" (ban1-ban3): tickets and seats; bags, flight times and safety on board; why aeroplanes fly.
   Needs tempat.js, tempat2.js and tempat3.js (the airport, the cabin, the runway and T.pesawat) before it in index.json.
   Everything is picked at random by K.terbang, plain data without 3D, checked by test/bandara.mjs. */
(function(){
const rnd=n=>Math.floor(Math.random()*n);
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};

const terbang={
  LANGKAH:['lapor','periksa','tunggu','naik','sabuk'],
  jam:t=>String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0'),
  // --- a boarding pass; every wrong answer is another number on the same pass, or the time from boarding to take-off with a mistake ---
  TANYA:['pintu','kursi','naik','nomor','menit'],
  tiket(){return shuffle(terbang.TANYA).map(j=>{const naik=6*60+rnd(150)*5,lama=[25,30,35,40][rnd(4)],pintu=2+rnd(18);let baris;do baris=5+rnd(25);while(baris===pintu);
      const t={nomor:'ES '+(100+rnd(900)),pintu:String(pintu),kursi:baris+'ABCD'[rnd(4)],naik:terbang.jam(naik),berangkat:terbang.jam(naik+lama)},balik=t.kursi.slice(-1)+baris;
      const s={pintu:[String(baris),t.nomor.slice(3)],kursi:[t.pintu+'ABCD'[rnd(4)],balik],naik:[t.berangkat,terbang.jam(naik-lama)],nomor:[t.kursi,t.naik],menit:shuffle([lama+10,lama-10,lama+5,lama-5]).slice(0,2)}[j];
      return {j,t,lama,opsi:[j==='menit'?lama:t[j],...s]};});},
  // --- find a seat: rows b0..b0+3, letters A to D ---
  BARIS:4,
  kursi(){const s=new Set();while(s.size<4)s.add(rnd(16));const b0=6+rnd(18);return {b0,list:[...s]};},
  nama:(b0,i)=>(b0+Math.floor(i/4))+'ABCD'[i%4],
  // --- the bag is too heavy: take out one thing (index 0 of the list) so that exactly 7 kilos are left; in half kilos ---
  BATAS:14,ISI:['laptop','buku','sepatu','baju','bola'], // the heaviest first, so a ball never weighs more than a laptop
  koper(){return [0,1,2,3].map(n=>{for(;;){const w=shuffle([1,2,3,4,5,6,7,8]).slice(0,4).map(x=>n<2?x*2:x),tot=w.reduce((a,b)=>a+b,0),i=w.indexOf(tot-14);if(i<0||w[i]<1||tot>26)continue;const c=shuffle(terbang.ISI).slice(0,4).sort((x,y)=>terbang.ISI.indexOf(x)-terbang.ISI.indexOf(y)),b=w.map(x=>c[w.filter(y=>y>x).length]);
      return {tot,list:[i,...[0,1,2,3].filter(x=>x!==i)].map(x=>({id:b[x],w:w[x]}))};}});},
  kg:h=>(h>1?String(Math.floor(h/2)):'')+(h%2?'½':''),
  // --- when do we land? lama: minutes in the air, beda: hours ahead (+) or behind (-) ---
  tiba(){return [0,0,1,1].map((z,n)=>{for(;;){const b=6*60+rnd(40)*15,lama=z?(1+rnd(5))*60+[0,30][rnd(2)]:(1+rnd(2))*60+[15,20,35,45,50][rnd(5)],beda=z?[1,2,-1,-2][rnd(4)]:0,t=b+lama+beda*60;if(t>=23*60)continue;
      const s=shuffle([...new Set(z?[b+lama,b+lama-beda*60,t+30]:[t+60,t-60,t+10,t-10])].filter(x=>x!==t&&x<1440)).slice(0,2);return {n,b,lama,beda,t,opsi:[t,...s]};}});},
  AMAN:['sabuk','telinga','ponsel','rak','lorong','jendela'],
  aman:()=>shuffle(terbang.AMAN).slice(0,4),
  // --- parts of the aeroplane, the four forces, the pilot ---
  BAGIAN:['sayap','mesin','ekor','roda','kokpit'],
  bagian:()=>shuffle(terbang.BAGIAN).map(id=>({id,opsi:[id,...shuffle(terbang.BAGIAN.filter(x=>x!==id)).slice(0,2)]})),
  GAYA:['angkat','berat','dorong','hambat'],
  gaya:()=>shuffle(terbang.GAYA).map(id=>({id,opsi:[id,...shuffle(terbang.GAYA.filter(x=>x!==id)).slice(0,2)]})),
  PILOT:['naik','turun','cepat','lambat','tetap'],
  pilot:()=>shuffle(terbang.PILOT).slice(0,4)
};
K.terbang=terbang;
if(!K.kit||!K.tempat||!K.tempat.kabin)return; // plain data only (tests)

const {m,PI,V}=K.kit,L=K.kit.L||((id)=>id),T=K.tempat,{box,part,ell,lathe,M}=K,X=T.mat;
const {put,grp,wave,para,big,cyl,ball,cone,quiz,gone,urut,touch,panggung,simpan,shuffle:acak}=T.alat,{v3,tall,glow,ring,keliling,batang,tabung,tulis,orang,pentas}=T.alat2,{pesawat}=T;
const CO='#24508c',SH='#173863';
const biru=M(0x2f6ea8),biruT=M(0x24508c),steelD=M(0x8f9aa4),kulit=M(0xe8b48c),kacaM=M(0xcfeaf7,{opacity:0.45}),layar=glow(0x9fe0ff),lampu=glow(0xffc93a),udara=M(0xe9f7ff,{opacity:0.8});
const kiri=t=>'\u2066'+t+'\u2069';
const teks=(g,t,w,h,p,rot,c='#17202b')=>{const o=tulis(t,w,h,c);o.position.set(...p);if(rot)o.rotation.set(...rot);g.add(o);return o;};
// words in the player's language on a flat plate
const kata=(g,t,w,h,p,c='#ffffff',px=0.72)=>{const o=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:K.canvasTex(Math.round(110*w/h),110,(x,cw,ch)=>{x.fillStyle=c;x.textAlign='center';x.textBaseline='middle';let s=Math.round(ch*px);do{x.font=`900 ${s}px Nunito, sans-serif`;s-=3;}while(s>12&&x.measureText(t).width>cw*0.96);x.fillText(t,cw/2,ch*0.54);}),transparent:true}));o.position.set(...p);g.add(o);return o;};
const tasK=(g,mt=m.orange,s=1)=>{const o=grp(g);o.scale.setScalar(s);box(0.62,0.72,0.3,mt,o,[0,0.45,0]);for(const x of [-0.17,0.17])box(0.05,0.73,0.31,m.dark,o,[x,0.45,0],null,false);tabung(o,[[-0.13,0.8,0],[-0.13,1.0,0],[0.13,1.0,0],[0.13,0.8,0]],0.022,m.dark,false,16);for(const x of [-0.22,0.22])part(cyl(0.05,0.32),m.dark,o,[x,0.05,0],[PI/2,0,0]);return o;};
const kursiS=(g,mt=biruT)=>{box(0.62,0.14,0.6,mt,g,[0,0.42,0]);box(0.1,0.36,0.5,steelD,g,[0,0.18,0]);const p=grp(g,-0.28,0.46,0);p.rotation.z=0.16;box(0.14,0.8,0.58,mt,p,[0,0.4,0]);box(0.15,0.22,0.42,m.white,p,[0.01,0.72,0],null,false);return g;};

/* ---------- things ---------- */
const LK={
  lapor(g){box(1.15,0.7,0.5,biruT,g,[0,0.35,-0.1]);box(1.22,0.05,0.58,m.white,g,[0,0.72,-0.1]);box(0.36,0.26,0.03,m.dark,g,[-0.3,0.94,-0.1],[-0.15,0,0]);box(0.05,0.1,0.05,m.dark,g,[-0.3,0.79,-0.1]);const t=grp(g,0.24,0.78,0.05);t.rotation.x=-0.5;box(0.46,0.02,0.24,m.white,t);box(0.46,0.022,0.07,m.red,t,[0,0.001,-0.085],null,false);for(let i=0;i<5;i++)box(0.018,0.024,0.1,m.dark,t,[0.08+i*0.03,0.002,0.04],null,false);},
  periksa(g){for(const s of [-1,1])box(0.16,1.25,0.4,M(0xdfe5ea),g,[s*0.5,0.63,0]);box(1.16,0.2,0.4,M(0xdfe5ea),g,[0,1.32,0]);for(const s of [-1,1])box(0.03,1.1,0.03,glow(0x57d68a),g,[s*0.42,0.6,0.2],null,false);part(ball(0.06),glow(0x57d68a),g,[0,1.32,0.21],null,false);box(0.8,0.03,0.7,m.dark,g,[0,0.02,0.1],null,false);tasK(grp(g,0,0.03,0.12),m.red,0.55);},
  tunggu(g){box(1.25,0.05,0.06,steelD,g,[0,0.3,-0.05]);for(const x of [-0.5,0.5])box(0.06,0.3,0.4,steelD,g,[x,0.15,0]);for(const x of [-0.42,0,0.42]){box(0.38,0.06,0.42,m.teal,g,[x,0.36,0.03]);box(0.38,0.42,0.06,m.teal,g,[x,0.62,-0.2],[-0.12,0,0]);}const c=grp(g,0,1.12,-0.15);part(cyl(0.21,0.05),m.white,c,null,[PI/2,0,0]);ring(c,0.21,0.025,m.dark,[0,0,0.02]);box(0.02,0.14,0.01,m.dark,c,[0,0.06,0.035],null,false);box(0.1,0.02,0.01,m.red,c,[0.04,0,0.035],null,false);},
  naik(g){const p=grp(g,0.2,0.62,-0.25);p.scale.setScalar(0.52);pesawat(p);for(let i=0;i<5;i++)box(0.24,0.1,0.34,steelD,g,[-0.62+i*0.11,0.05+i*0.1,0.22]);batang(g,[-0.72,0.42,0.38],[-0.2,0.9,0.38],0.02,m.red);},
  sabuk(g){kursiS(grp(g,0,0,-0.05,0.35));const b=grp(g,0.05,0.62,0.28);b.rotation.x=-0.35;for(const s of [-1,1])box(0.42,0.12,0.03,m.dark,b,[s*0.3,0,0],[0,0,s*0.16]);box(0.2,0.18,0.06,steelD,b,[0,-0.02,0.02]);box(0.09,0.09,0.03,m.red,b,[0,-0.02,0.06],null,false);}
};
const IS={
  buku(g){[[m.red,0],[m.yellow,0.13],[m.blue,0.26]].forEach(([c,y],i)=>{const o=grp(g,(i-1)*0.04,0.03+y,0,i*0.2);box(0.62,0.11,0.45,c,o,[0,0.06,0]);box(0.58,0.08,0.43,m.white,o,[0.03,0.06,0.02],null,false);});},
  sepatu(g){for(const z of [-0.18,0.2]){const o=grp(g,0,0,z);part(ell(0.34,0.13,0.14),m.red,o,[0.05,0.17,0]);part(ell(0.17,0.17,0.13),m.red,o,[-0.16,0.27,0]);part(ell(0.38,0.05,0.155),m.white,o,[0.02,0.06,0]);part(cyl(0.1,0.02),m.dark,o,[-0.17,0.43,0],null,false);for(let i=0;i<3;i++)box(0.03,0.02,0.15,m.white,o,[0.0+i*0.08,0.3-i*0.025,0],[0,0,-0.3],false);}},
  laptop(g){box(0.8,0.05,0.52,steelD,g,[0,0.08,0.05]);for(let i=0;i<4;i++)box(0.68,0.01,0.05,m.dark,g,[0,0.11,-0.08+i*0.08],null,false);const o=grp(g,0,0.1,-0.2);o.rotation.x=-0.28;box(0.8,0.52,0.04,m.dark,o,[0,0.27,0]);box(0.7,0.42,0.02,layar,o,[0,0.27,0.02],null,false);},
  baju(g){const o=grp(g,0,0.5,0);o.rotation.x=-0.35;box(0.5,0.62,0.14,m.teal,o);for(const s of [-1,1])box(0.24,0.2,0.13,m.teal,o,[s*0.33,0.2,0],[0,0,-s*0.5]);ring(o,0.1,0.03,m.white,[0,0.31,0.03]);box(0.5,0.09,0.145,m.white,o,[0,-0.05,0],null,false);},
  bola(g){part(ball(0.34),m.white,g,[0,0.36,0]);const c=v3(0,0.36,0);for(let i=0;i<12;i++){const y=1-2*(i+0.5)/12,r=Math.sqrt(1-y*y),a=i*2.4,d=v3(Math.cos(a)*r,y,Math.sin(a)*r),o=part(cyl(0.1,0.02,0.1,5),m.dark,g,c.clone().addScaledVector(d,0.332).toArray(),null,false);o.quaternion.setFromUnitVectors(v3(0,1,0),d);}}
};
const AM={
  sabuk(g){LK.sabuk(g);},
  telinga(g){const o=grp(g,-0.18,0.62,0);part(ell(0.34,0.46,0.12),kulit,o);const h=M(0xd79a72);tabung(o,[[-0.05,-0.3,0.1],[0.2,-0.12,0.12],[0.23,0.2,0.12],[0,0.34,0.12],[-0.2,0.18,0.12]],0.045,h,false,30);tabung(o,[[0.05,-0.12,0.13],[0.08,0.08,0.13],[-0.05,0.17,0.13]],0.035,h,false,20);for(let i=0;i<3;i++)ring(g,0.16+i*0.13,0.025,m.blue,[0.3,0.62,0.05],[0,0,-0.7],1.4);const a=grp(g,0.55,0,0.3);part(cyl(0.12,0.3,0.1),X.water,a,[0,0.16,0],null,false);part(cyl(0.13,0.34,0.11),kacaM,a,[0,0.18,0],null,false);},
  ponsel(g){const o=grp(g,0,0.72,0);o.rotation.x=-0.25;box(0.62,1.12,0.07,m.dark,o);box(0.54,0.94,0.02,biru,o,[0,0,0.035],null,false);const p=grp(o,0,0.08,0.08,0);p.scale.setScalar(0.28);p.rotation.set(PI/2,0,PI/2);pesawat(p,{garis:m.white,roda:false});box(0.3,0.11,0.02,m.green,o,[0,-0.32,0.05]);part(cyl(0.05,0.03),m.white,o,[0.09,-0.32,0.06],[PI/2,0,0],false);},
  rak(g){box(1.3,0.06,0.7,M(0xe3e9ed),g,[0,0.62,0]);box(1.3,0.06,0.7,M(0xe3e9ed),g,[0,1.3,0]);for(const s of [-1,1])box(0.05,0.7,0.7,M(0xe3e9ed),g,[s*0.63,0.96,0]);box(1.3,0.7,0.04,steelD,g,[0,0.96,-0.33]);box(1.3,0.05,0.5,M(0xd3dbe1),g,[0,1.48,0.42],[-0.7,0,0]);const a=grp(g,-0.28,0.65,0.05);a.scale.setScalar(0.56);tasK(a,m.orange);const b=grp(g,0.28,0.65,0.05);b.scale.setScalar(0.5);tasK(b,m.teal);for(const s of [-1,1])box(0.06,0.62,0.06,steelD,g,[s*0.5,0.31,-0.2]);},
  lorong(g){box(0.55,0.02,1.35,M(0x5a7bb0),g,[0,0.02,0.05],null,false);for(const s of [-1,1])for(const z of [-0.35,0.35]){const o=grp(g,s*0.55,0,z,PI/2);o.scale.setScalar(0.62);kursiS(o);}const k=grp(g,0,0.02,0.2);k.scale.setScalar(0.52);box(0.6,1.1,0.55,steelD,k,[0,0.62,0]);box(0.52,0.36,0.02,m.white,k,[0,0.8,0.28],null,false);for(const [x,mt] of [[-0.15,m.orange],[0.03,m.red],[0.2,m.green]])part(cyl(0.06,0.24),mt,k,[x,1.3,0]);},
  jendela(g){const o=grp(g,0,0.78,0);o.rotation.x=-0.15;const s=new THREE.Shape();s.moveTo(-0.6,-0.7);s.lineTo(0.6,-0.7);s.lineTo(0.6,0.7);s.lineTo(-0.6,0.7);s.lineTo(-0.6,-0.7);const h=new THREE.Path();h.absellipse(0,0,0.4,0.52,0,PI*2,true);s.holes.push(h);part(new THREE.ExtrudeGeometry(s,{depth:0.1,bevelEnabled:false,curveSegments:28}),M(0xf1f4f6),o);part(cyl(0.45,0.02).scale(1,1,1.25),X.sky,o,[0,0,0.01],[PI/2,0,0],false);for(const [x,y,r] of [[-0.15,-0.1,0.14],[0.03,-0.13,0.17],[0.2,-0.12,0.11]])part(ball(r,14,10),m.white,o,[x,y,0.03],null,false).scale.z=0.25;part(ball(0.09,14,10),lampu,o,[0.18,0.27,0.03],null,false).scale.z=0.3;}
};
// where each part of the plane is, for the plane of T.pesawat (3 long)
const POS={sayap:[-0.3,0.05,1.05],mesin:[0.12,-0.18,0.86],ekor:[-1.42,0.75,0],roda:[1.0,-0.46,0.06],kokpit:[1.24,0.2,0.1]};
const ARAH={angkat:[0,1],berat:[0,-1],dorong:[1,0],hambat:[-1,0]};
const panah=(g,p,[x,y],pj,mt)=>{const o=grp(g,...p);o.rotation.z=Math.atan2(y,x);box(pj,0.13,0.1,mt,o,[pj/2,0,0]);part(cone(0.2,0.32,4),mt,o,[pj+0.14,0,0],[0,0,-PI/2]).scale.z=0.55;return o;};

const siap=()=>[L('Belum waktunya. Apa yang dilakukan penumpang sebelum itu?','Not yet. What do passengers do before that?'),L('Belum tepat. Baca lagi tulisan kecil di tiketnya.','Not quite. Read the small words on the ticket again.'),L('Bukan kursi itu. Angka menunjukkan baris, huruf menunjukkan tempat di baris itu.','Not that seat. The number is the row and the letter is the place in the row.')];
const awan=()=>[L('Belum tepat. Berapa kilogram kelebihannya? Cari barang dengan berat itu.','Not quite. How many kilos are too much? Find the thing that weighs exactly that.'),L('Belum tepat. Tambahkan lama terbangnya, lalu perhatikan beda waktunya.','Not quite. Add the flying time, then think of the time difference.'),L('Belum tepat. Pilih yang aman dan sopan untuk semua penumpang.','Not quite. Choose what is safe and polite for all the passengers.')];
const fisika=()=>[L('Belum tepat. Lihat bagian yang diberi tanda tanya.','Not quite. Look at the part with the question mark.'),L('Belum tepat. Perhatikan ke mana arah panahnya.','Not quite. Look at which way the arrow points.'),L('Belum tepat. Gaya yang lebih besar akan menang.','Not quite. The bigger force wins.')];

K.addPack({
  units:[{id:'u36',premium:true,title:{id:'Bandara & Penerbangan',en:'Airports & Flying'},color:CO,shade:SH}],
  episodes:[
  /* ---- the airport ---- */
  {
    id:'ban1',unit:'u36',no:97,says:siap,
    title:{id:'Siap Terbang',en:'Ready to Fly'},color:CO,shade:SH,icon:'bag',
    blurb:{id:'Di bandara: urutkan langkahnya, baca tiket pesawat, dan temukan kursimu',en:'At the airport: put the steps in order, read a boarding pass and find your seat'},time:245,max:375,
    goal:{id:'Hari ini kita terbang! Urutkan apa yang dilakukan di bandara, baca tiketnya, lalu cari kursi yang benar.',
          en:'We are flying today! Put the steps at the airport in order, read the boarding pass, then find the right seat.'},
    how:{id:'Ketuk langkahnya secara berurutan · baca tiket lalu pilih jawabannya · ketuk kursi yang benar · salah mengurangi 15 poin',en:'Tap the steps in order · read the ticket and choose the answer · tap the right seat · a mistake costs 15 points'},
    build(G,R){
      const U=T.bandara(R),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Bu Guru: "Datang lebih awal membuat perjalanan jadi tenang."','Teacher: "Arriving early makes for a calm trip."'));
      G.task('urut',L('Urutkan 5 langkah','Put 5 steps in order'),5,14);
      G.task('tiket',L('Baca 5 tiket','Read 5 tickets'),5,16);
      G.task('kursi',L('Temukan 4 kursi','Find 4 seats'),4,22);
      const card=U.card(''),{me}=orang(U),kp=simpan(U);
      const NL={lapor:L('Lapor di loket','Check in'),periksa:L('Pemeriksaan','Security check'),tunggu:L('Ruang tunggu','Waiting room'),naik:L('Naik pesawat','Get on board'),sabuk:L('Pasang sabuk','Fasten your belt')};
      card.title(L('Dari pintu masuk sampai duduk','From the entrance to your seat'));card.set(para(L('Apa saja yang dilakukan penumpang? Ketuk langkahnya dari yang pertama.','What do passengers do? Tap the steps, starting with the first one.'),'margin:0;font-weight:900'));
      urut(U,G,{ids:terbang.LANGKAH,nama:NL,model:LK,task:'urut',color:CO,s:0.85,hint:()=>siap()[0],next:()=>q2.show()});
      /* part 2: a big boarding pass that leans back */
      const NT={nomor:L('Penerbangan','Flight'),pintu:L('Pintu','Gate'),kursi:L('Kursi','Seat'),naik:L('Mulai naik','Boarding'),berangkat:L('Berangkat','Departure')};let kt=null;
      const karcis=q=>{if(kt)gone(U,kt);kt=put(U,new THREE.Group(),0,tl?0.45:0.3,tl?1.3:1.2);const w=tl?4.3:5.0,h=tl?2.9:2.3,o=grp(kt);o.rotation.x=tl?-1.0:-0.8;box(w,h,0.06,m.white,o,[0,h/2,0]);const hd=h*0.2;box(w,hd,0.065,biruT,o,[0,h-hd/2,0.001],null,false);const p=grp(o,w/2-0.55,h-hd/2,0.09);p.scale.setScalar(0.24);p.rotation.set(PI/2,0,0);pesawat(p,{garis:m.yellow,roda:false});
        kata(o,L('TIKET NAIK PESAWAT','BOARDING PASS'),w*0.62,hd*0.75,[-w*0.13,h-hd/2,0.045]);
        const sel=(k,x,y,sw)=>{kata(o,NT[k],sw,0.27,[x,y+0.36,0.04],'#4d5a66');teks(o,q.t[k],sw,0.46,[x,y,0.042],null,'#17202b');};const b1=h*0.8-0.76,b2=h*0.8-(tl?1.78:1.55),s=w/3;sel('nomor',-s,b1,s*0.86);sel('pintu',0,b1,s*0.86);sel('kursi',s,b1,s*0.86);sel('naik',-s*0.75,b2,s*1.15);sel('berangkat',s*0.75,b2,s*1.15);
        U.hop(kt,0.15);};
      const QT={pintu:L('Kamu harus menunggu di pintu berapa?','At which gate do you have to wait?'),kursi:L('Di kursi mana kamu duduk?','Which seat is yours?'),naik:L('Pukul berapa kamu boleh mulai naik ke pesawat?','What time can you start boarding?'),nomor:L('Berapa nomor penerbanganmu?','What is your flight number?'),menit:L('Berapa menit dari mulai naik sampai berangkat?','How many minutes are there between boarding and departure?')};
      const q2=quiz(U,G,card,{list:terbang.tiket().map(q=>({...q,opsi:q.opsi.map(x=>q.j==='menit'?L(`${x} menit`,`${x} minutes`):kiri(x))})),task:'tiket',basis:28,title:i=>L(`Baca tiket ${i+1} dari 5`,`Read the ticket ${i+1} of 5`),hint:()=>siap()[1],body:q=>para(QT[q.j],'margin:0;font-weight:900'),show:karcis,pos:()=>V(0,2.2,0.6),next:()=>{gone(U,kt);p3();}});
      /* part 3: the seats seen from above */
      const p3=()=>{const D=terbang.kursi(),dx=tl?0.95:1.12,dz=tl?0.98:0.86,z0=tl?-0.55:-0.35;let n=0,live=true;const al=kp.keep(put(U,new THREE.Group(),0,0,0));box(dx*5+0.35,0.05,dz*4+0.75,M(0xdfe6eb),al,[0,0.025,z0+dz*1.5+0.05]);box(dx*0.7,0.055,dz*4+0.75,M(0x5a7bb0),al,[0,0.027,z0+dz*1.5+0.05],null,false);
        const xs=i=>[-2,-1,1,2][i]*dx*0.98;[0,1,2,3].forEach(i=>kp.keep(U.tag(grp(al,xs(i),0.1,z0+dz*3+0.62),'ABCD'[i],{dy:0,below:true,color:CO})));for(let r=0;r<4;r++)kp.keep(U.tag(grp(al,0,0.1,z0+r*dz),String(D.b0+r),{dy:0.18,color:'#f3c33c'}));
        const tanya=()=>{const nm=terbang.nama(D.b0,D.list[n]);card.title(L(`Cari kursi ${n+1} dari 4`,`Find the seat ${n+1} of 4`));card.set(big(kiri(nm),30)+para(L('Ketuk kursi dengan nomor ini.','Tap the seat with this number.'),'margin:0;text-align:center'));card.fold(false);live=true;};
        for(let i=0;i<16;i++){const g=kp.keep(put(U,new THREE.Group(),xs(i%4),0.05,z0+Math.floor(i/4)*dz)),mt=M(0x2f6ea8);box(0.72,0.2,0.5,mt,g,[0,0.15,0.03]);box(0.72,0.52,0.13,mt,g,[0,0.4,0.27],[0.18,0,0]);for(const s of [-1,1])box(0.07,0.28,0.45,steelD,g,[s*0.38,0.24,0.02]);touch(g,[dx*0.95,0.6,dz*0.95],[0,0.3,0]);
          g.userData.tap=()=>{if(!G.running||!live||g.userData.set)return;const w=V(g.position.x,1.2,g.position.z);if(i!==D.list[n]){U.wrong(G,15,w);G.say(siap()[2]);U.hop(g,0.08,240);return;}live=false;g.userData.set=true;mt.color.setHex(0x57b36f);U.hop(g,0.3);G.done('kursi',w);n++;U.after(1100,()=>{if(n<4)tanya();else{kp.clear();wave(U,me);}});};}
        tanya();};
    }
  },
  /* ---- in the air ---- */
  {
    id:'ban2',unit:'u36',no:98,says:awan,
    title:{id:'Di Atas Awan',en:'Above the Clouds'},color:CO,shade:SH,icon:'ring',
    blurb:{id:'Di kabin pesawat: atur berat tas, hitung jam tiba, dan jaga keselamatan',en:'In the cabin: get the weight of your bag right, work out when you land and stay safe'},time:245,max:375,
    goal:{id:'Pesawat kita sebentar lagi terbang! Atur berat tasmu, hitung pukul berapa kita tiba, lalu pilih sikap yang aman di pesawat.',
          en:'Our plane is about to leave! Get the weight of your bag right, work out when we arrive, then choose how to stay safe on board.'},
    how:{id:'Ketuk satu barang yang harus dikeluarkan · hitung jam tiba · pilih sikap yang aman · salah mengurangi 15 poin',en:'Tap the one thing to take out · work out the arrival time · choose what is safe · a mistake costs 15 points'},
    build(G,R){
      const U=T.kabin(R),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Pak Guru: "Selamat datang di pesawat. Tas kabin paling berat 7 kilogram, ya."','Teacher: "Welcome on board. A cabin bag may weigh 7 kilos at most."'));
      G.task('koper',L('Atur berat 4 tas','Get 4 bags to the right weight'),4,20);
      G.task('tiba',L('Hitung 4 jam tiba','Work out 4 arrival times'),4,22);
      G.task('aman',L('Pilih 4 sikap aman','Choose 4 safe actions'),4,18);
      const card=U.card(''),{me}=orang(U,'guruL'),ps=pentas(U),kp=simpan(U);
      const NI={buku:L('Buku','Books'),sepatu:L('Sepatu','Shoes'),laptop:L('Laptop','Laptop'),baju:L('Baju','Clothes'),bola:L('Bola','Ball')},KG=h=>L(`${terbang.kg(h)} kg`,`${terbang.kg(h)} kg`),KP=terbang.koper();
      const p1=n=>{if(n===4){q2.show();return;}const q=KP[n];let live=true;card.title(L(`Berat tas ${n+1} dari 4`,`The weight of the bag ${n+1} of 4`));card.set(para(n<2?L(`Isi tasmu ${KG(q.tot)}. Batasnya ${KG(14)}.`,`The things in your bag weigh ${KG(q.tot)}. The limit is ${KG(14)}.`):L(`Jumlahkan dulu berat semua barangnya. Batasnya ${KG(14)}.`,`First add up the weight of all the things. The limit is ${KG(14)}.`))+para(L('Ketuk satu barang yang dikeluarkan supaya beratnya tepat di batas.','Tap the one thing to take out so that the bag is exactly at the limit.'),'margin:0;font-weight:900'));card.fold(false);
        const t=kp.keep(panggung(U,0,tl?-0.75:-0.7,0.6)),h=grp(t,0,0.08,0,-0.2);tasK(h,m.orange,1.05);const tt=kp.keep(U.tag(grp(t,0,1.35,0),n<2?KG(q.tot):'?',{dy:0,cls:n<2?'big':'big q',color:'#d7262e'}));
        acak(q.list).forEach((b,i)=>{const x=tl?(i%2?1.05:-1.05):(i-1.5)*1.65,z=tl?0.7+Math.floor(i/2)*1.8:1.45,g=kp.keep(panggung(U,x,z,0.62)),o=grp(g,0,0.08,0,-0.25);IS[b.id](o);o.scale.setScalar(1.05);touch(g,[1.3,1.2,1.3],[0,0.5,0]);const tg=kp.keep(U.tag(grp(g,0,0,0.6),NI[b.id]+' · '+KG(b.w),{dy:0,below:true,color:CO}));
          g.userData.tap=()=>{if(!G.running||!live)return;const w=V(x,1.7,z);if(b!==q.list[0]){U.wrong(G,15,w);G.say(awan()[0]);U.hop(g,0.08,240);return;}live=false;g.userData.alas.material.color.setHex(0x8fdca6);tg.el.style.setProperty('--c','#2f9e5b');tt.el.textContent=KG(14);tt.el.className='tg big';tt.w=0;tt.el.style.setProperty('--c','#2f9e5b');U.hop(g,0.45);U.hop(t,0.2);G.done('koper',w);U.after(1900,()=>{kp.clear();p1(n+1);});};});};
      /* part 2: two clocks with the plane between them */
      const J=terbang.jam,tg=[];const lepas=()=>tg.splice(0).forEach(t=>t.remove());
      const lintas=(q,jw)=>{lepas();ps.tampil(g=>{const o=grp(g);for(const s of [-1,1]){const c=grp(o,s*(tl?1.15:1.5),0.32,0.2);c.rotation.x=tl?-0.8:-0.5;box(1.1,0.6,0.14,m.dark,c);if(s<0||jw)teks(c,J(s<0?q.b:q.t),1.0,0.44,[0,0,0.08],null,s<0?'#ffd34d':'#8fe3a6');else teks(c,'?',1.0,0.5,[0,0,0.08],null,'#ffffff');}
          const p=grp(o,jw?0.55:-0.25,1.15,-0.1);p.scale.setScalar(0.52);p.rotation.set(0.25,0.15,jw?-0.12:0.12);pesawat(p,{roda:false});for(let i=0;i<9;i++){const k=i/8;part(ball(0.035,10,8),m.white,o,[(k-0.5)*(tl?2.2:2.8),0.62+Math.sin(k*PI)*0.35,0],null,false);}},{ry:0,s:1.1,r:tl?2.05:2.35});};
      const DUR=x=>x%60?L(`${Math.floor(x/60)} jam ${x%60} menit`,`${Math.floor(x/60)} h ${x%60} min`):L(`${x/60} jam`,`${x/60} h`);
      const q2=quiz(U,G,card,{list:terbang.tiba().map(q=>({...q,opsi:q.opsi.map(x=>kiri(J(x)))})),task:'tiba',basis:28,title:i=>L(`Jam tiba ${i+1} dari 4`,`Arrival time ${i+1} of 4`),hint:()=>awan()[1],
        body:q=>para(L(`Berangkat pukul ${kiri(J(q.b))}. Lama terbang ${DUR(q.lama)}.`,`We leave at ${kiri(J(q.b))}. The flight takes ${DUR(q.lama)}.`))+(q.beda?para(q.beda>0?L(`Waktu di kota tujuan lebih cepat ${q.beda} jam.`,`The time in the city we fly to is ahead by ${q.beda} h.`):L(`Waktu di kota tujuan lebih lambat ${-q.beda} jam.`,`The time in the city we fly to is behind by ${-q.beda} h.`)):'')+para(L('Pukul berapa kita tiba di sana?','What time is it there when we arrive?'),'margin:0;font-weight:900'),
        show:q=>lintas(q,false),right:q=>lintas(q,true),pos:()=>V(0,2.2,0.6),gap:2000,next:()=>q3.show()});
      const QA={sabuk:[L('Lampu sabuk pengaman menyala. Apa yang kamu lakukan?','The seat belt sign is on. What do you do?'),L('Duduk dan memasang sabuk','Sit down and fasten the belt'),L('Berdiri mengambil tas','Stand up to get a bag'),L('Berjalan-jalan di lorong','Walk up and down the aisle')],
        telinga:[L('Telingamu terasa tertutup saat pesawat naik. Apa yang membantu?','Your ears feel blocked while the plane climbs. What helps?'),L('Menelan atau minum sedikit air','Swallow, or drink a little water'),L('Menutup mata','Close your eyes'),L('Berteriak keras','Shout loudly')],
        ponsel:[L('Pramugari meminta mode pesawat. Mengapa?','The crew ask for flight mode. Why?'),L('Supaya sinyal ponsel tidak mengganggu alat pesawat','So phone signals do not disturb the instruments'),L('Supaya ponsel bisa terbang','So the phone can fly'),L('Supaya layarnya lebih terang','So the screen gets brighter')],
        rak:[L('Di mana tas disimpan selama terbang?','Where do bags go during the flight?'),L('Di rak atas atau di bawah kursi depan','In the locker or under the seat in front'),L('Di tengah lorong','In the middle of the aisle'),L('Di depan pintu darurat','In front of the emergency exit')],
        lorong:[L('Mengapa lorong pesawat harus tetap kosong?','Why must the aisle stay clear?'),L('Supaya semua bisa keluar dengan cepat','So that everyone can get out quickly'),L('Supaya bisa berlomba lari','So that we can run races'),L('Supaya pesawat lebih ringan','So that the plane is lighter')],
        jendela:[L('Di luar kabin yang tinggi, udaranya bagaimana?','What is the air like outside the cabin, high up?'),L('Sangat tipis dan dingin','Very thin and cold'),L('Hangat seperti di pantai','Warm, like at the beach'),L('Sama seperti di rumah','The same as at home')]};
      const q3=quiz(U,G,card,{list:terbang.aman().map(id=>({id,opsi:QA[id].slice(1)})),task:'aman',title:i=>L(`Aman di pesawat ${i+1} dari 4`,`Safe on board ${i+1} of 4`),hint:()=>awan()[2],body:q=>para(QA[q.id][0],'margin:0'),show:q=>ps.tampil(AM[q.id]),pos:()=>V(0,2,0.6),next:()=>wave(U,me)});
      p1(0);
    }
  },
  /* ---- why does it fly? ---- */
  {
    id:'ban3',unit:'u36',no:99,says:fisika,
    title:{id:'Mengapa Pesawat Terbang?',en:'Why Do Planes Fly?'},color:CO,shade:SH,icon:'star',
    blurb:{id:'Di landasan: kenali bagian pesawat, empat gaya saat terbang, dan jadilah pilot',en:'On the runway: learn the parts of a plane, the four forces of flight and be the pilot'},time:235,max:370,
    goal:{id:'Pesawat sangat berat, tetapi bisa terbang! Kenali bagiannya, pelajari empat gaya, lalu kendalikan pesawat seperti pilot.',
          en:'A plane is very heavy, and yet it can fly! Learn its parts, discover the four forces, then steer the plane like a pilot.'},
    how:{id:'Pilih nama bagian yang ditandai · pilih gaya sesuai panah · tentukan gaya yang lebih besar · salah mengurangi 15 poin',en:'Choose the name of the marked part · choose the force the arrow shows · decide which force is bigger · a mistake costs 15 points'},
    build(G,R){
      const U=T.landasan(R),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Bu Guru: "Kita berdiri di tempat aman. Lihat pesawat itu, berat sekali tetapi bisa terbang!"','Teacher: "We are standing in a safe place. Look at that plane: so heavy, and yet it flies!"'));
      G.task('bagian',L('Kenali 5 bagian pesawat','Name 5 parts of a plane'),5,15);
      G.task('gaya',L('Kenali 4 gaya','Name 4 forces'),4,20);
      G.task('pilot',L('Kendalikan pesawat 4 kali','Steer the plane 4 times'),4,20);
      const card=U.card(''),{me}=orang(U),ps=pentas(U),tg=[];const lepas=()=>tg.splice(0).forEach(t=>t.remove());
      const S=tl?1.3:1.45,Y=0.85;let pw=null;
      const tampil=(isi,ry=-0.35)=>{lepas();ps.tampil(h=>{const o=grp(h,0,Y,0);o.rotation.set(tl?0.5:0.28,ry,0);pesawat(o);h.userData.o=o;pw=o;if(isi)isi(o,h);batang(h,[0,0,0],[0,Y-0.25,0],0.05,steelD,0.12);},{ry:0,r:tl?1.6:1.8,s:S});};
      const NB={sayap:L('Sayap','Wings'),mesin:L('Mesin','Engine'),ekor:L('Ekor','Tail'),roda:L('Roda','Wheels'),kokpit:L('Kokpit','Cockpit')};
      const QB={sayap:L('Bagian yang lebar ini mengangkat pesawat saat udara mengalir di atas dan di bawahnya. Apa namanya?','This wide part lifts the plane when air flows over and under it. What is it called?'),mesin:L('Bagian ini mendorong pesawat maju dengan kuat. Apa namanya?','This part pushes the plane forward with great power. What is it called?'),ekor:L('Bagian ini menjaga pesawat tetap lurus dan membantunya berbelok. Apa namanya?','This part keeps the plane straight and helps it to turn. What is it called?'),roda:L('Bagian ini dipakai di landasan, lalu dilipat saat terbang. Apa namanya?','This part is used on the runway and folded away in the air. What is it called?'),kokpit:L('Pilot duduk dan mengendalikan pesawat dari sini. Apa namanya?','The pilots sit here and fly the plane. What is it called?')};
      const q1=quiz(U,G,card,{list:terbang.bagian().map(q=>({id:q.id,opsi:q.opsi.map(x=>NB[x])})),task:'bagian',basis:28,title:i=>L(`Bagian pesawat ${i+1} dari 5`,`Parts of a plane ${i+1} of 5`),hint:()=>fisika()[0],body:q=>para(QB[q.id],'margin:0'),show:q=>{tampil();const p=grp(pw,...POS[q.id]);part(ball(0.07,14,10),glow(0xffc93a),p,null,null,false);tg.push(U.tag(p,'?',{dy:0.12,cls:'q'}));},right:q=>{lepas();tg.push(U.tag(grp(pw,...POS[q.id]),NB[q.id],{dy:0.12,color:'#2f9e5b'}));},pos:()=>V(0,2.2,0.6),next:()=>q2.show()});
      const NG={angkat:L('Gaya angkat','Lift'),berat:L('Gaya berat','Weight'),dorong:L('Gaya dorong','Thrust'),hambat:L('Gaya hambat udara','Drag')};
      const QG={angkat:L('Sayap mengangkat pesawat ke atas. Gaya apa ini?','The wings lift the plane up. Which force is this?'),berat:L('Bumi menarik pesawat ke bawah. Gaya apa ini?','The Earth pulls the plane down. Which force is this?'),dorong:L('Mesin mendorong pesawat ke depan. Gaya apa ini?','The engines push the plane forward. Which force is this?'),hambat:L('Udara menahan pesawat dari depan. Gaya apa ini?','The air pushes back against the plane. Which force is this?')};
      // the arrows stand in a flat frame in front of the plane, so they point the right way for every camera
      const AW={angkat:[0,0.42],berat:[0,-0.2],dorong:[1.35,0.05],hambat:[-1.4,0.05]},PJ={angkat:0.5,berat:0.32,dorong:0.35,hambat:0.35};
      const sil=(h,l)=>{const f=grp(h,0,Y+0.1,0.45);f.rotation.x=tl?-0.55:-0.2;for(const [id,mt,k] of l)panah(f,[...AW[id],0],ARAH[id],PJ[id]*k,mt);h.userData.f=f;return f;};
      const samping=(l,ry=0)=>{let f=null;tampil((o,h)=>{o.scale.setScalar(0.82);f=sil(h,l);},ry);return f;};
      const q2=quiz(U,G,card,{list:terbang.gaya().map(q=>({id:q.id,opsi:q.opsi.map(x=>NG[x])})),task:'gaya',basis:40,title:i=>L(`Empat gaya ${i+1} dari 4`,`Four forces ${i+1} of 4`),hint:()=>fisika()[1],body:q=>para(QG[q.id],'margin:0;font-weight:900'),show:q=>{samping([[q.id,m.red,1]]);},right:q=>{const f=ps.get().children.find(c=>c.userData.f).userData.f;tg.push(U.tag(grp(f,...AW[q.id],0),NG[q.id],{dy:q.id==='angkat'?0.95:q.id==='berat'?-0.55:0.3,below:q.id==='berat',color:'#2f9e5b'}));},pos:()=>V(0,2.2,0.6),next:()=>{lepas();q3.show();}});
      const QP={naik:[L('Pesawat mulai naik. Bagaimana gayanya?','The plane starts to climb. What about the forces?'),L('Gaya angkat lebih besar dari gaya berat','Lift is bigger than weight'),L('Gaya berat lebih besar dari gaya angkat','Weight is bigger than lift'),L('Semua gayanya hilang','All the forces are gone'),[['angkat',m.green,1.5],['berat',m.red,0.6]]],
        turun:[L('Pesawat mulai turun untuk mendarat. Bagaimana gayanya?','The plane starts to go down for landing. What about the forces?'),L('Gaya berat lebih besar dari gaya angkat','Weight is bigger than lift'),L('Gaya angkat lebih besar dari gaya berat','Lift is bigger than weight'),L('Semua gayanya hilang','All the forces are gone'),[['angkat',m.green,0.5],['berat',m.red,1.35]]],
        cepat:[L('Pesawat melaju makin cepat di landasan. Bagaimana gayanya?','The plane goes faster and faster on the runway. What about the forces?'),L('Gaya dorong lebih besar dari gaya hambat','Thrust is bigger than drag'),L('Gaya hambat lebih besar dari gaya dorong','Drag is bigger than thrust'),L('Gaya dorong dan gaya hambat sama besar','Thrust and drag are equal'),[['dorong',m.green,1.6],['hambat',m.red,0.6]]],
        lambat:[L('Pesawat mengerem dan makin lambat. Bagaimana gayanya?','The plane brakes and slows down. What about the forces?'),L('Gaya hambat lebih besar dari gaya dorong','Drag is bigger than thrust'),L('Gaya dorong lebih besar dari gaya hambat','Thrust is bigger than drag'),L('Gaya dorong dan gaya hambat sama besar','Thrust and drag are equal'),[['dorong',m.green,0.5],['hambat',m.red,1.6]]],
        tetap:[L('Pesawat terbang lurus, tidak naik dan tidak turun. Bagaimana gayanya?','The plane flies level: not up and not down. What about the forces?'),L('Gaya angkat dan gaya berat sama besar','Lift and weight are equal'),L('Gaya angkat lebih besar dari gaya berat','Lift is bigger than weight'),L('Gaya berat lebih besar dari gaya angkat','Weight is bigger than lift'),[['angkat',m.green,1],['berat',m.red,1.55]]]};
      const GR={naik:[0,0.45,0.22],turun:[0,-0.28,-0.18],cepat:[0.55,0,0],lambat:[-0.4,0,0],tetap:[0.3,0,0]};
      const q3=quiz(U,G,card,{list:terbang.pilot().map(id=>({id,opsi:QP[id].slice(1,4)})),task:'pilot',title:i=>L(`Kapten pesawat ${i+1} dari 4`,`Captain of the plane ${i+1} of 4`),hint:()=>fisika()[2],body:q=>para(QP[q.id][0],'margin:0'),show:()=>samping([]),right:q=>{samping(QP[q.id][4]);const o=pw,[x,y,r]=GR[q.id],y0=o.position.y,x0=o.position.x;K.tween(1500,k=>{const e=k*k*(3-2*k);o.position.set(x0+x*e,y0+y*e,0);o.rotation.z=r*e;});},pos:()=>V(0,2.2,0.6),gap:2600,next:()=>{lepas();wave(U,me);}});
      q1.show();
    }
  }]
});
})();
