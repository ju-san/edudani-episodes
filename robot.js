/* Episode pack: Unit "Bengkel Robot" (rbt1-rbt3): robot parts, which way gears turn, the steps of building; gear ratios and distances, a crane puzzle, safe work; lamps that count in twos, following a program, sorting with JIKA - KALAU TIDAK.
   Needs tempat.js to tempat6.js (bengkelRobot, gir, robot, lengan) before it in index.json. logika.js already has walking a robot, loops and patterns; listrik.js circuits; rumahkaca.js sensors and simple rules: not repeated here.
   Everything is picked at random by K.robotik, plain data without 3D, checked by test/robot.mjs. Robots have no faces. */
(function(){
const rnd=n=>Math.floor(Math.random()*n);
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};
const lain=(b,s)=>shuffle([...new Set(s)].filter(x=>x!==b&&(typeof x!=='number'||x>0))).slice(0,2);

const robotik={
  BAGIAN:['penjepit','roda','sensor','baterai','speaker','lampu','otak'],
  bagian:()=>shuffle(robotik.BAGIAN).slice(0,4).map(id=>({id,ids:[id,...shuffle(robotik.BAGIAN.filter(x=>x!==id)).slice(0,2)]})),
  // gears in a row, or three that all touch each other: those are stuck. s: 1 = clockwise
  ARAH:['searah','lawan','macet'],
  gir(){return shuffle([2,3,4,'macet']).map(j=>{const s=rnd(2)?1:-1,k=j==='macet'?'macet':(j%2?s:-s)>0?'searah':'lawan';return {j,s,n:j==='macet'?[15,15,15]:Array.from({length:j},()=>[10,12,14,18][rnd(4)]),opsi:[k,...robotik.ARAH.filter(x=>x!==k)]};});},
  RAKIT:['rancang','kumpul','rakit','program','uji'],
  hitung(){return shuffle(['gir','roda','baterai','waktu']).map(j=>{const k=2+rnd(3),b=[8,10,12][rnd(3)],t=2+rnd(4),d=[15,20,25,30][rnd(4)],n=4+rnd(6),c=[4,5,8,10][rnd(4)],w=[4,5,6,10,12][rnd(5)];
      const x={gir:k*t,roda:n,baterai:80/c,waktu:60/w}[j];return {j,k,a:b*k,b,t,d,n,c,w,opsi:[x,...lain(x,{gir:[t,k+t,k*t+k,k*t-1],roda:[n+1,n-1,n+2,n*2],baterai:[Math.floor(100/c),80/c+1,80/c-2,20],waktu:[60/w+1,60/w-1,60/w+2,60-w]}[j])]};});},
  /* the crane: three places with boxes on top of each other (the last one is on top); a move takes the top box to another place */
  gerak(s){const o=[];for(let a=0;a<3;a++)if(s[a].length)for(let b=0;b<3;b++)if(a!==b){const n=s.map(x=>x.slice());n[b].push(n[a].pop());if(n[b].length<=4)o.push([n,a,b]);}return o;},
  // the shortest way from one picture to the other: list of [from,to]
  jalan(dari,ke){const K=s=>s.map(x=>x.join('')).join('|'),T=K(ke),seen=new Map([[K(dari),null]]);let q=[dari];while(q.length){const r=[];for(const s of q){if(K(s)===T){const o=[];let k=T;while(seen.get(k)){const [p,a,b]=seen.get(k);o.unshift([a,b]);k=p;}return o;}for(const [n,a,b] of robotik.gerak(s))if(!seen.has(K(n))){seen.set(K(n),[K(s),a,b]);r.push(n);}}q=r;}return null;},
  susun(){return [[3,3,3],[4,4,4],[4,5,6]].map(([k,min,maks])=>{const acak=()=>{const s=[[],[],[]];for(const w of shuffle([0,1,2,3].slice(0,k)))s[rnd(3)].push(w);return s;};for(;;){const a=acak(),b=acak(),j=robotik.jalan(a,b);if(j.length>=min&&j.length<=maks)return {k,a,b,jawab:j};}});},
  AMAN:['kacamata','cabut','gigi','kabel','kecil','baterai'],aman:()=>shuffle(robotik.AMAN).slice(0,4), // the first answer is right
  // lamps worth 1, 2, 4, 8 (and 16)
  biner(){const a=shuffle([5,6,7,9,10,11,12,13,14]);return [{n:4,t:a[0]},{n:4,t:a[1]},{n:5,t:17+rnd(14)}];},
  program(){return shuffle(['tambah','kurang','jika','dua']).map(j=>{const a=2+rnd(7),b=2+rnd(5),n=3+rnd(3),e=n*b+3+rnd(12),x=4+rnd(9),c=8,p=j==='dua'?a+b:0;
      const y={tambah:a+n*b,kurang:e-n*b,jika:x>c?x*2:x+10,dua:p*2}[j];return {j,a,b,n,e,x,c,opsi:[y,...lain(y,{tambah:[a+b,a+(n-1)*b,a+(n+1)*b,(a+b)*n],kurang:[e-b,e-(n-1)*b,e-(n+1)*b,e],jika:[x>c?x+10:x*2,x,x+2],dua:[p,a*2,p+2,a+b*2]}[j])]};});},
  // boxes with a colour and a size; gate 1: that colour AND that size, gate 2: the second colour, gate 3: all the rest
  WARNA:['merah','biru','kuning','hijau'],UKURAN:'besar kecil'.split(' '),
  gerbang:(r,b)=>b.w===r.w1&&b.u===r.u1?0:b.w===r.w2?1:2,
  pilah(){const [w1,w2,w3,w4]=shuffle(robotik.WARNA),u1=robotik.UKURAN[rnd(2)],u0=u1==='besar'?'kecil':'besar',r={w1,u1,w2},u=()=>robotik.UKURAN[rnd(2)];return {r,isi:shuffle([{w:w1,u:u1},{w:w1,u:u1},{w:w1,u:u0},{w:w2,u:u1},{w:w2,u:u0},{w:rnd(2)?w3:w4,u:u()}])};}
};
K.robotik=robotik;
if(!K.kit||!K.tempat||!K.tempat.bengkelRobot)return; // plain data only (tests)

const {m,PI,V}=K.kit,L=K.kit.L||((id)=>id),T=K.tempat,{box,part,ell,lathe,M}=K,X=T.mat;
const {put,grp,wave,para,big,cyl,ball,cone,quiz,urut,tunjuk,touch,panggung,simpan,gone}=T.alat,{tall,glow,ring,keliling,batang,tabung,tulis,orang,pentas}=T.alat2;
const CO='#2f62a3',SH='#1f4576';
const besi=M(0x5f6871),steelD=M(0x8f9aa4,{rough:0.45}),kacaD=M(0x33424f),kardusM=M(0xc49a68),krem=M(0xf7efe2),papanM=M(0x3d74b8),mati=M(0xb9c1c8),kertasB=M(0x3f7fc4);
const WM={merah:m.red,biru:m.blue,kuning:m.yellow,hijau:m.green},WG=[m.yellow,m.teal,m.orange,m.purple];
const kiri=t=>'\u2066'+t+'\u2069';
const teks=(g,t,w,h,p,rot,c='#17202b')=>{const o=tulis(t,w,h,c);o.position.set(...p);if(rot)o.rotation.set(...rot);g.add(o);return o;};
const tombol=(t,on=true)=>`<div class="opts"><button type="button" data-go="1"${on?'':' disabled'} style="flex-basis:100%;min-height:46px">${T.esc(t)}</button></div>`;
const laptop=(g,p,s=1,ry=0)=>{const o=grp(g,...p,ry);o.scale.setScalar(s);box(0.8,0.05,0.55,steelD,o,[0,0.03,0]);box(0.66,0.01,0.28,m.dark,o,[0,0.06,-0.05],null,false);const l=grp(o,0,0.05,-0.27);l.rotation.x=-0.25;box(0.8,0.52,0.04,besi,l,[0,0.27,0]);box(0.72,0.44,0.01,M(0xf4f8fb),l,[0,0.27,0.024],null,false);[[m.orange,0.4,-0.12,0.4],[m.blue,0.34,-0.08,0.3],[m.blue,0.34,-0.08,0.2],[m.green,0.4,-0.12,0.1]].forEach(([c,w,x,y])=>box(w,0.07,0.01,c,l,[x,y+0.02,0.032],null,false));return o;};
const obeng=(g,p,rz=0,c=m.red)=>{const o=grp(g,...p);o.rotation.z=rz;part(cyl(0.055,0.26),c,o,[0,0.2,0]);part(cyl(0.02,0.36),X.steel,o,[0,-0.1,0]);return o;};

/* ---------- the parts ---------- */
const BG={
  penjepit(g){box(0.24,0.36,0.22,m.orange,g,[0,0.2,0]);part(cyl(0.13,0.12),besi,g,[0,0.43,0]);box(0.52,0.08,0.16,besi,g,[0,0.52,0]);for(const s of [-1,1]){box(0.07,0.32,0.14,steelD,g,[s*0.23,0.7,0]);box(0.16,0.07,0.14,steelD,g,[s*0.17,0.87,0]);}},
  roda(g){for(const z of [-0.26,0.26]){part(cyl(0.34,0.17),m.dark,g,[0,0.35,z],[PI/2,0,0]);part(cyl(0.18,0.18),X.steel,g,[0,0.35,z],[PI/2,0,0],false);keliling(5,a=>box(0.05,0.12,0.19,m.yellow,g,[Math.sin(a)*0.1,0.35+Math.cos(a)*0.1,z],[0,0,-a],false));}batang(g,[0,0.35,-0.3],[0,0.35,0.3],0.05,besi);},
  sensor(g){box(0.66,0.42,0.14,m.teal,g,[0,0.35,0]);box(0.4,0.12,0.3,besi,g,[0,0.07,0]);part(cyl(0.15,0.16),besi,g,[0,0.37,0.1],[PI/2,0,0]);part(cyl(0.11,0.17),kacaD,g,[0,0.37,0.105],[PI/2,0,0],false);for(let i=1;i<4;i++)ring(g,0.13+i*0.1,0.014,m.blue,[0,0.37,0.25+i*0.13],[0,0,PI/4],PI/2);},
  baterai(g){part(cyl(0.24,0.7),m.green,g,[0,0.36,0]);part(cyl(0.243,0.2),m.dark,g,[0,0.62,0],null,false);part(cyl(0.09,0.09),m.gold,g,[0,0.76,0]);teks(g,'+',0.24,0.24,[0,0.36,0.25],null,'#ffffff');},
  speaker(g){box(0.6,0.76,0.4,m.purple,g,[0,0.39,0]);for(const [y,r] of [[0.27,0.2],[0.6,0.11]]){part(cyl(r,0.05),m.dark,g,[0,y,0.2],[PI/2,0,0]);part(cyl(r*0.45,0.07),steelD,g,[0,y,0.21],[PI/2,0,0],false);}},
  lampu(g){part(cyl(0.2,0.12,0.24),besi,g,[0,0.07,0]);part(cyl(0.11,0.22),steelD,g,[0,0.22,0]);part(ball(0.23),glow(0xffe38a),g,[0,0.5,0],null,false);keliling(8,a=>batang(g,[Math.sin(a)*0.31,0.5+Math.cos(a)*0.31,0],[Math.sin(a)*0.42,0.5+Math.cos(a)*0.42,0],0.018,m.yellow));},
  otak(g){box(0.8,0.06,0.6,m.green,g,[0,0.06,0]);box(0.32,0.09,0.32,m.dark,g,[0,0.13,0]);teks(g,'01',0.26,0.18,[0,0.18,0],[-PI/2,0,0],'#ffffff');for(let i=0;i<5;i++)for(const s of [-1,1])box(0.025,0.02,0.08,m.gold,g,[-0.12+i*0.06,0.1,s*0.2],null,false);for(const [x,z,c] of [[-0.3,-0.2,m.red],[-0.3,0.2,m.yellow],[0.3,0.18,m.blue],[0.3,-0.18,X.steel]])part(cyl(0.05,0.1),c,g,[x,0.13,z]);}
};
const RK={
  rancang(g){const o=grp(g,0,0.42,0);o.rotation.x=-0.5;box(1.0,0.76,0.03,kertasB,o);for(const [w,h,x,y] of [[0.3,0.02,0,0.2],[0.3,0.02,0,0.02],[0.02,0.2,-0.15,0.11],[0.02,0.2,0.15,0.11],[0.42,0.02,0,-0.03],[0.42,0.02,0,-0.25],[0.02,0.24,-0.21,-0.14],[0.02,0.24,0.21,-0.14],[0.2,0.012,0.36,0.1],[0.2,0.012,-0.36,-0.14]])box(w,h,0.01,m.white,o,[x,y,0.02],null,false);batang(g,[0.42,0.06,0.42],[0.62,0.5,0.3],0.03,m.yellow);},
  kumpul(g){box(0.9,0.34,0.66,papanM,g,[0,0.18,0]);box(0.8,0.02,0.56,m.dark,g,[0,0.355,0],null,false);for(const [id,x,z,k,r] of [['roda',-0.24,-0.08,0.5,0.6],['baterai',0.08,-0.1,0.5,0],['penjepit',0.3,0.06,0.45,-0.5]]){const o=grp(g,x,0.33,z,r);o.scale.setScalar(k);BG[id](o);}},
  rakit(g){part(cyl(0.15,0.12),m.dark,g,[-0.27,0.15,0],[0,0,PI/2]);part(cyl(0.15,0.12),m.dark,g,[0.27,0.15,0],[0,0,PI/2]);box(0.42,0.12,0.36,besi,g,[0,0.17,0]);box(0.5,0.42,0.38,m.teal,g,[0,0.45,0]);box(0.42,0.27,0.3,m.white,g,[-0.62,0.14,0.25],[0,0.4,0]);box(0.34,0.17,0.02,kacaD,g,[-0.56,0.14,0.4],[0,0.4,0],false);obeng(g,[0.45,0.85,0.1],-0.7);},
  program(g){laptop(g,[-0.05,0,0.05],1.25,0.1);},
  uji(g){box(1.3,0.03,0.7,M(0xd9dfe4),g,[0,0.015,0]);for(let i=0;i<5;i++)box(0.12,0.01,0.05,m.dark,g,[-0.5+i*0.25,0.035,0.24],null,false);const o=grp(g,-0.15,0.03,-0.03,0.35);o.scale.setScalar(0.8);T.robot(o,m.teal);batang(g,[0.5,0,-0.15],[0.5,0.85,-0.15],0.02,besi);box(0.3,0.2,0.02,m.green,g,[0.66,0.74,-0.15]);}
};
const AM={
  kacamata(g){for(const s of [-1,1]){ring(g,0.24,0.045,m.yellow,[s*0.3,0.45,0]);part(cyl(0.23,0.02),M(0xcfeaf7,{opacity:0.5}),g,[s*0.3,0.45,0],[PI/2,0,0],false);batang(g,[s*0.54,0.45,0],[s*0.6,0.45,-0.45],0.025,m.yellow);}box(0.12,0.05,0.05,m.yellow,g,[0,0.47,0]);},
  cabut(g){const o=grp(g,-0.25,0,0);o.scale.setScalar(0.85);T.robot(o,m.purple);box(0.34,0.5,0.1,m.white,g,[0.75,0.45,-0.3]);for(const x of [-0.06,0.06])part(cyl(0.025,0.02),m.dark,g,[0.75+x,0.48,-0.24],[PI/2,0,0],false);box(0.18,0.16,0.14,m.dark,g,[0.55,0.1,0.35]);for(const x of [-0.04,0.04])box(0.02,0.02,0.1,m.gold,g,[0.55+x,0.1,0.46]);tabung(g,[[0.55,0.08,0.28],[0.4,0.03,0.0],[0.1,0.1,-0.1],[-0.05,0.2,-0.1]],0.025,m.dark,false,20);},
  gigi(g){const o=grp(g,0,0.62,0);T.gir(o,16,0.055,m.orange);const b=T.gir(o,10,0.055,m.teal);b.position.x=0.715;b.rotation.z=T.girCocok(0,16,10,0);o.position.x=-0.25;box(1.4,0.08,0.4,besi,g,[0.05,0.05,0]);batang(g,[-0.25,0.05,-0.1],[-0.25,0.62,-0.1],0.04,besi);batang(g,[0.465,0.05,-0.1],[0.465,0.62,-0.1],0.04,besi);},
  kabel(g){[[m.red,-0.2],[m.blue,0.05],[m.yellow,0.3]].forEach(([c,z],i)=>tabung(g,[[-0.8,0.03,z],[-0.4,0.03,z-0.35+i*0.3],[0,0.05,0.25-i*0.25],[0.4,0.03,z+0.2-i*0.2],[0.8,0.03,-0.1+i*0.12]],0.03,c,false,34));box(0.3,0.16,0.2,m.white,g,[0.85,0.08,0.05]);},
  kecil(g){for(let i=0;i<9;i++){const a=i*2.4,r=0.16+i*0.055;part(cyl(0.06,0.05,0.06,6),i%2?X.steel:m.gold,g,[Math.sin(a)*r,0.03,Math.cos(a)*r+0.15]);}box(0.6,0.24,0.4,m.red,g,[0.25,0.13,-0.4]);for(const x of [0.05,0.25,0.45])box(0.16,0.02,0.32,m.dark,g,[x,0.255,-0.4],null,false);},
  baterai(g){part(ell(0.33,0.37,0.33),m.green,g,[0,0.38,0]);part(cyl(0.1,0.1),m.gold,g,[0,0.77,0]);teks(g,'!',0.3,0.36,[0,0.4,0.34],null,'#ffffff');for(const x of [-0.5,0.5])tabung(g,[[x,0.35,0],[x*1.15,0.55,0],[x*0.95,0.75,0],[x*1.1,0.95,0]],0.022,m.orange,false,16);}
};
/* gears on a board: a row that goes up and down a little, or three that touch each other */
const papanGir=(g,q,W)=>{const mod=0.06,p=[[0,0]],o=grp(g),a=[];if(q.j==='macet'){const d=15*mod;p.push([d,0],[d/2,d*0.866]);a.push(0,PI/3);}else for(let i=1;i<q.n.length;i++){const t=i%2?0.42:-0.42,d=(q.n[i-1]+q.n[i])*mod/2;a.push(t);p.push([p[i-1][0]+Math.cos(t)*d,p[i-1][1]+Math.sin(t)*d]);}
  const r=i=>q.n[i]*mod/2+0.06,x0=Math.min(...p.map((v,i)=>v[0]-r(i))),x1=Math.max(...p.map((v,i)=>v[0]+r(i))),y0=Math.min(...p.map((v,i)=>v[1]-r(i))),y1=Math.max(...p.map((v,i)=>v[1]+r(i))),s=Math.min(W/(x1-x0),1.75/(y1-y0),1.35);
  const h=grp(o,-(x0+x1)/2*s,0.3-y0*s,0.1);h.scale.setScalar(s);const w=(x1-x0)*s+0.35,t=(y1-y0)*s+0.4;box(w,t,0.07,krem,o,[0,0.1+t/2,-0.02]);box(w+0.1,0.1,0.5,besi,o,[0,0.05,0]);
  const gr=p.map(([x,y],i)=>{const k=T.gir(h,q.n[i],mod,WG[i%4]);k.position.set(x,y,0);return k;});const atur=v=>{gr[0].rotation.z=v;for(let i=1;i<gr.length;i++){const j=q.j==='macet'?0:i-1;gr[i].rotation.z=T.girCocok(gr[j].rotation.z,q.n[j],q.n[i],a[i-1]);}};atur(0.1);return {o,h,p,s,atur,gr};};

const rakitH=()=>[L('Belum tepat. Apa yang harus bisa dilakukan robot itu?','Not quite. What does that robot have to be able to do?'),L('Belum tepat. Dua gir yang bersentuhan selalu berputar berlawanan arah.','Not quite. Two gears that touch always turn in opposite directions.'),L('Belum urutannya. Kita merencanakan dulu dan mencoba paling akhir.','Not in that order. We plan first and try it out at the very end.')];
const angkutH=()=>[L('Belum tepat. Hitung dulu untuk satu kali, lalu kalikan atau bagi.','Not quite. Work it out for one first, then multiply or divide.'),L('Belum tepat. Pilih cara yang menjaga jari, mata, dan orang lain tetap aman.','Not quite. Choose what keeps fingers, eyes and other people safe.')];
const otakH=()=>[L('Belum tepat. Ikuti programnya baris demi baris sambil mencatat angkanya.','Not quite. Follow the program line by line and write the number down.'),L('Bukan gerbang itu. Baca aturannya dari atas dan berhenti di yang pertama cocok.','Not that gate. Read the rules from the top and stop at the first one that fits.')];

K.addPack({
  units:[{id:'u47',premium:true,title:{id:'Bengkel Robot',en:'Robot Workshop'},color:CO,shade:SH}],
  episodes:[
  /* ---- parts and gears ---- */
  {
    id:'rbt1',unit:'u47',no:130,says:rakitH,
    title:{id:'Merakit Robot',en:'Building a Robot'},color:CO,shade:SH,icon:'toggle',
    blurb:{id:'Di bengkel robot: pilih bagian yang tepat, tebak arah putaran gir, dan urutkan langkah merakit',en:'In the robot workshop: choose the right part, work out which way gears turn and put the building steps in order'},time:240,max:370,
    goal:{id:'Selamat datang di bengkel robot! Pilih bagian yang dibutuhkan, pelajari cara gir berputar, lalu susun langkah membuat robot.',
          en:'Welcome to the robot workshop! Choose the parts we need, learn how gears turn, then put the steps of building a robot in order.'},
    how:{id:'Ketuk bagian yang tepat · tebak arah putaran gir terakhir · ketuk langkah sesuai urutan · salah mengurangi 15 poin',en:'Tap the right part · work out which way the last gear turns · tap the steps in order · a mistake costs 15 points'},
    build(G,R){
      const U=T.bengkelRobot(R),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Pak Guru: "Setiap bagian robot punya tugas sendiri. Kalau satu hilang, robotnya tidak bisa bekerja."','Teacher: "Every part of a robot has its own job. If one is missing, the robot cannot work."'));
      G.task('bagian',L('Pilih 4 bagian robot','Choose 4 robot parts'),4,18);
      G.task('gir',L('Tebak 4 putaran gir','Work out 4 gear turns'),4,21);
      G.task('rakit',L('Urutkan 5 langkah merakit','Put 5 building steps in order'),5,15);
      const card=U.card(''),{me}=orang(U,'guruL'),ps=pentas(U),tg=[];const lepas=()=>tg.splice(0).forEach(t=>t.remove());
      const NB={penjepit:L('Tangan penjepit','Gripper'),roda:L('Roda','Wheels'),sensor:L('Sensor jarak','Distance sensor'),baterai:L('Baterai','Battery'),speaker:L('Pengeras suara','Loudspeaker'),lampu:L('Lampu depan','Headlamp'),otak:L('Papan pengendali','Control board')};
      const QB={penjepit:L('Robot ini harus mengambil kotak dan memindahkannya.','This robot has to pick up boxes and move them.'),roda:L('Robot ini harus bisa berjalan dari meja ke pintu.','This robot has to travel from the table to the door.'),sensor:L('Robot ini harus tahu kalau ada dinding di depannya.','This robot has to know when there is a wall in front of it.'),baterai:L('Robot ini harus bekerja tanpa kabel listrik.','This robot has to work without a power cable.'),speaker:L('Robot ini harus bisa mengucapkan salam.','This robot has to be able to say a greeting.'),lampu:L('Robot ini harus menerangi lorong yang gelap.','This robot has to light up a dark corridor.'),otak:L('Robot ini harus menyimpan dan menjalankan program.','This robot has to store a program and run it.')};
      const q1=tunjuk(U,G,card,{list:robotik.bagian(),model:BG,nama:NB,task:'bagian',color:CO,s:1.1,title:i=>L(`Bagian robot ${i+1} dari 4`,`Robot parts ${i+1} of 4`),body:q=>para(QB[q.id])+para(L('Bagian mana yang paling dibutuhkan? Ketuk!','Which part does it need most? Tap it!'),'margin:0;font-weight:900'),hint:()=>rakitH()[0],next:()=>q2.show()});
      const NA={searah:L('Searah jarum jam','Clockwise'),lawan:L('Berlawanan arah jarum jam','Anticlockwise'),macet:L('Macet, tidak bisa berputar','Stuck, it cannot turn')};
      let jalan=null;U.tick((dt,t)=>{if(jalan)jalan(dt,t);});
      const gambar=q=>{lepas();jalan=null;ps.tampil(h=>{const g=papanGir(h,q,tl?3.0:3.5);h.rotation.x=tl?-0.25:-0.15;const w=q.n.length-1,tt=i=>{const z=grp(g.h,g.p[i][0],g.p[i][1],0.15);return z;};tg.push(U.tag(tt(0),q.s>0?'↻':'↺',{dy:0.13,cls:'big',color:CO}),U.tag(tt(q.j==='macet'?2:w),'?',{dy:0.13,cls:'big',color:'#c2333a'}));q.g=g;q.v=0.1;},{ry:0,r:tl?1.5:1.7,s:1});};
      const q2=quiz(U,G,card,{list:robotik.gir().map(q=>({...q,kunci:q.opsi[0],opsi:q.opsi.map(x=>NA[x])})),task:'gir',gap:2300,title:i=>L(`Putaran gir ${i+1} dari 4`,`Turning gears ${i+1} of 4`),hint:q=>q.j==='macet'?L('Belum tepat. Ketiga gir saling bersentuhan. Coba bayangkan arah masing-masing.','Not quite. All three gears touch each other. Try to picture which way each one turns.'):rakitH()[1],body:q=>para(q.s>0?L('Gir pertama diputar searah jarum jam.','The first gear is turned clockwise.'):L('Gir pertama diputar berlawanan arah jarum jam.','The first gear is turned anticlockwise.'))+para(L('Bagaimana gir yang bertanda tanya berputar?','How does the gear with the question mark turn?'),'margin:0;font-weight:900'),show:gambar,
        right:q=>{const a=tg[1];if(a){a.el.textContent=q.kunci==='searah'?'↻':q.kunci==='lawan'?'↺':'✕';a.w=0;}let t0=0;jalan=dt=>{t0+=dt;q.v=q.j==='macet'?0.1+Math.sin(t0*22)*0.025:q.v-q.s*dt*1.1;q.g.atur(q.v);};},pos:()=>V(0,2.1,0.6),next:()=>{lepas();jalan=null;ps.hapus();p3();}});
      const NK={rancang:L('Buat rancangan','Draw a plan'),kumpul:L('Kumpulkan bagian','Collect the parts'),rakit:L('Pasang bagian','Put the parts together'),program:L('Tulis program','Write the program'),uji:L('Uji robot','Test the robot')};
      const p3=()=>{card.title(L('Dari ide menjadi robot','From an idea to a robot'));card.set(para(L('Ketuk kelima langkahnya dari yang pertama.','Tap the five steps, starting with the first.'),'margin:0;font-weight:900'));card.fold(false);urut(U,G,{ids:robotik.RAKIT,nama:NK,model:RK,task:'rakit',color:CO,s:0.95,hint:()=>rakitH()[2],next:()=>wave(U,me)});};
      q1.show();
    }
  },
  /* ---- a robot that carries ---- */
  {
    id:'rbt2',unit:'u47',no:131,says:()=>[...angkutH(),L('Tempat itu kosong. Ketuk tumpukan yang ada kotaknya.','That place is empty. Tap a stack that has boxes on it.')],
    title:{id:'Robot Pengangkut',en:'The Carrying Robot'},color:CO,shade:SH,icon:'puzzle',
    blurb:{id:'Di bengkel robot: hitung putaran dan baterai, pindahkan kotak seperti contoh, dan bekerja dengan aman',en:'In the robot workshop: work out turns and battery, move boxes to match the picture and work safely'},time:250,max:372,
    goal:{id:'Robot pengangkut siap bekerja! Hitung gerakannya, tata kotak persis seperti gambar, lalu jaga keselamatan di bengkel.',
          en:'The carrying robot is ready! Work out how it moves, stack the boxes exactly like the picture, then keep the workshop safe.'},
    how:{id:'Hitung putaran, jarak, dan tenaga · ketuk tumpukan, lalu ketuk tempat tujuannya · pilih yang aman · salah mengurangi 15 poin',en:'Work out turns, distance and power · tap a stack, then tap where the box should go · choose what is safe · a mistake costs 15 points'},
    build(G,R){
      const U=T.bengkelRobot(R),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Bu Guru: "Robot hanya mengambil kotak yang paling atas. Pikirkan dulu langkahnya sebelum mulai."','Teacher: "The robot can only take the box on top. Think about the steps before you start."'));
      G.task('hitung',L('Hitung 4 gerakan robot','Work out 4 robot moves'),4,20);
      G.task('susun',L('Tata kotak 3 kali','Stack the boxes 3 times'),3,26);
      G.task('aman',L('Pilih 4 cara aman','Choose 4 safe ways'),4,18);
      const card=U.card(''),{me}=orang(U),ps=pentas(U),kp=simpan(U);let ulang=null;
      const HT={gir(g,q){const o=papanGir(g,{j:2,n:[q.a,q.b]},2.4);return o;},roda(g){box(2.0,0.02,0.7,M(0xe3e8ea),g,[0,0.01,0]);for(let i=0;i<9;i++)box(0.02,0.012,i%4?0.16:0.3,m.dark,g,[-0.9+i*0.225,0.026,0.25],null,false);const o=grp(g,-0.35,0.02,-0.05,0.5);o.scale.setScalar(0.95);T.robot(o,m.orange);},baterai(g){const o=grp(g,-0.45,0,0,0.2);T.robot(o,m.green);BG.baterai(grp(g,0.5,0,0.1));},waktu(g){const o=grp(g,-0.4,0,-0.05,0.4);T.robot(o,m.purple);for(const [x,y] of [[0.35,0],[0.75,0],[0.55,0.3]])box(0.34,0.29,0.34,kardusM,g,[x,y+0.15,0.15]);}};
      const QH={gir:q=>[L(`Gir besar punya ${q.a} gigi dan gir kecil punya ${q.b} gigi. Gir besar berputar ${q.t} kali.`,`The big gear has ${q.a} teeth and the small one has ${q.b}. The big gear turns ${q.t} times.`),L('Berapa kali gir kecil berputar?','How many times does the small gear turn?')],roda:q=>[L(`Satu putaran roda membuat robot maju ${q.d} cm. Robot harus maju ${q.d*q.n} cm.`,`One turn of the wheels moves the robot ${q.d} cm. It has to go ${q.d*q.n} cm.`),L('Berapa putaran yang dibutuhkan?','How many turns does it need?')],
        baterai:q=>[L(`Baterai robot berisi 100%. Setiap tugas memakai ${q.c}%. Robot mengisi daya saat tersisa 20%.`,`The robot\'s battery is at 100%. Every job uses ${q.c}%. The robot recharges when 20% is left.`),L('Berapa tugas yang selesai sebelum mengisi daya?','How many jobs does it finish before recharging?')],waktu:q=>[L(`Robot butuh ${q.w} detik untuk memindahkan satu kotak.`,`The robot needs ${q.w} seconds to move one box.`),L('Berapa kotak yang dipindahkan dalam 1 menit?','How many boxes does it move in 1 minute?')]};
      const q1=quiz(U,G,card,{list:robotik.hitung().map(q=>({...q,opsi:q.opsi.map(x=>kiri(x))})),task:'hitung',basis:28,title:i=>L(`Hitungan robot ${i+1} dari 4`,`Robot sums ${i+1} of 4`),hint:q=>q.j==='gir'?L('Belum tepat. Berapa kali gigi gir kecil masuk ke gigi gir besar?','Not quite. How many times do the teeth of the small gear go into the big one?'):q.j==='baterai'?L('Belum tepat. Dari 100% sampai 20%, yang terpakai hanya 80%.','Not quite. From 100% down to 20%, only 80% is used.'):angkutH()[0],body:q=>para(QH[q.j](q)[0])+para(QH[q.j](q)[1],'margin:0;font-weight:900'),show:q=>ps.tampil(h=>HT[q.j](h,q),{ry:q.j==='gir'?0:-0.25,s:q.j==='gir'?1:1.25,r:q.j==='gir'?1.45:1.25}),pos:()=>V(0,2,0.6),next:()=>{ps.hapus();p2(0);}});
      /* part 2: three places; tap one to lift its top box, tap another to put it down. The picture at the back shows what it should look like */
      const Q=robotik.susun(),WK=[m.red,m.yellow,m.blue,m.green];
      const p2=n=>{kp.clear();ulang=null;if(n===3){q3.show();return;}const q=Q[n],dx=tl?1.35:1.6,zc=tl?1.0:0.95,s=0.56,t=0.44;let live=true,ang=-1,st=q.a.map(x=>x.slice());
        // the picture
        const pg=kp.keep(put(U,new THREE.Group(),0,0,-1.35)),W=tl?2.3:2.7;for(const a of [-1,1])box(0.08,0.8,0.08,besi,pg,[a*W*0.42,0.4,0]);const b=grp(pg,0,0.72,0.06);b.rotation.x=-0.3;box(W+0.12,1.5,0.06,papanM,b,[0,0.75,-0.04]);box(W,1.38,0.02,m.white,b,[0,0.75,0],null,false);q.b.forEach((c,i)=>{const x=(i-1)*W*0.31;box(W*0.24,0.05,0.03,besi,b,[x,0.13,0.02],null,false);c.forEach((w,j)=>box(0.4,0.27,0.05,WK[w],b,[x,0.3+j*0.29,0.03],null,false));});
        const tm=[0,1,2].map(i=>{const g=kp.keep(panggung(U,(i-1)*dx,zc,0.6));touch(g,[dx*0.96,2.2,1.4],[0,1.0,0]);return g;});
        const kt=[0,1,2,3].slice(0,q.k).map(w=>{const o=kp.keep(put(U,new THREE.Group(),0,0,0));box(s,t-0.02,s,WK[w],o,[0,t/2,0]);for(const y of [0.05,t-0.07])box(s+0.012,0.03,s+0.012,m.white,o,[0,y,0],null,false);return o;});
        const tempat=(cepat)=>st.forEach((c,i)=>c.forEach((w,j)=>{const o=kt[w],p=[(i-1)*dx,0.08+j*t+(ang===i&&j===c.length-1?0.45:0),zc];if(cepat){o.position.set(...p);return;}const a=o.position.clone();if(a.distanceTo(V(...p))<0.01)return;const jauh=Math.abs(a.x-p[0])>0.1;K.tween(jauh?420:180,k=>{o.position.set(a.x+(p[0]-a.x)*k,a.y+(p[1]-a.y)*k+(jauh?Math.sin(k*PI)*0.7:0),zc);if(k===1)o.position.set(...p);});}));tempat(true);
        const warna=()=>tm.forEach((g,i)=>g.userData.alas.material.color.setHex(ang===i?0xffd768:0xffffff));
        tm.forEach((g,i)=>{g.userData.tap=()=>{if(!live||!G.running)return;if(ang<0){if(!st[i].length){U.hop(g,0.05,200);G.say(L('Tempat itu kosong. Ketuk tumpukan yang ada kotaknya.','That place is empty. Tap a stack that has boxes on it.'));return;}ang=i;}else{if(ang!==i&&st[i].length<4)st[i].push(st[ang].pop());ang=-1;}K.sfx('pick');warna();tempat();
          if(ang<0&&st.every((c,k)=>c.join()===q.b[k].join())){live=false;isi();tm.forEach(x=>x.userData.alas.material.color.setHex(0x8fdca6));G.done('susun',V(0,2,zc));U.after(1700,()=>p2(n+1));}};});
        const isi=()=>card.set(para(L('Tata kotaknya sampai sama persis dengan gambar di papan.','Stack the boxes until they look exactly like the picture on the board.'))+para(L('Ketuk tumpukan untuk mengangkat kotak teratas, lalu ketuk tempat tujuannya.','Tap a stack to lift the top box, then tap where it should go.'),'margin:0 0 6px;font-weight:900')+tombol(L('Ulangi dari awal','Start again'),live));
        ulang=()=>{if(!live)return;ang=-1;st=q.a.map(x=>x.slice());warna();tempat();K.sfx('pick');};
        card.title(L(`Tata kotak ${n+1} dari 3`,`Stack the boxes ${n+1} of 3`));isi();card.fold(false);};
      card.on(b=>{if(b.dataset.go&&ulang&&G.running)ulang();});
      const QA={kacamata:[L('Kita akan memotong dan mengebor bersama orang dewasa. Apa yang dipakai lebih dulu?','We are going to cut and drill together with a grown-up. What do we put on first?'),L('Kacamata pelindung','Safety glasses'),L('Sandal','Slippers'),L('Syal panjang','A long scarf')],cabut:[L('Robotnya harus diperbaiki. Apa yang dilakukan paling dulu?','The robot has to be repaired. What comes first?'),L('Mematikannya dan mencabut kabelnya','Switch it off and unplug it'),L('Langsung membuka tutupnya','Open the cover straight away'),L('Menyiramnya dengan air','Pour water on it')],
        gigi:[L('Gir sedang berputar cepat. Apa yang harus kamu ingat?','The gears are turning fast. What must you remember?'),L('Menjauhkan jari, rambut, dan lengan baju','Keep fingers, hair and sleeves away'),L('Menghentikannya dengan jari','Stop them with a finger'),L('Menyentuhnya sebentar saja','Touch them just for a moment')],kabel:[L('Banyak kabel berserakan di lantai. Apa yang sebaiknya dilakukan?','There are cables all over the floor. What should we do?'),L('Merapikannya supaya tidak ada yang tersandung','Tidy them up so that nobody trips'),L('Melompatinya terus','Keep jumping over them'),L('Menutupinya dengan karpet','Hide them under a rug')],
        kecil:[L('Ada baut kecil di meja, dan adik kecil sedang datang. Apa yang kamu lakukan?','There are small nuts on the table, and a little child is coming. What do you do?'),L('Menyimpannya di kotak yang tertutup','Put them away in a closed box'),L('Membiarkannya di meja','Leave them on the table'),L('Memberikannya sebagai mainan','Give them to the child to play with')],baterai:[L('Baterai robot terasa panas dan menggembung. Apa yang kamu lakukan?','The robot\'s battery feels hot and is swollen. What do you do?'),L('Menjauh dan memberi tahu orang dewasa','Move away and tell a grown-up'),L('Menusuknya supaya kempis','Prick it to make it flat'),L('Tetap memakainya','Carry on using it')]};
      const q3=quiz(U,G,card,{list:robotik.aman().map(id=>({id,opsi:QA[id].slice(1)})),task:'aman',title:i=>L(`Aman di bengkel ${i+1} dari 4`,`Safe in the workshop ${i+1} of 4`),hint:()=>angkutH()[1],body:q=>para(QA[q.id][0],'margin:0'),show:q=>ps.tampil(AM[q.id],{s:1.3,r:1.25}),pos:()=>V(0,2,0.6),next:()=>wave(U,me)});
      q1.show();
    }
  },
  /* ---- how a robot thinks ---- */
  {
    id:'rbt3',unit:'u47',no:132,says:otakH,
    title:{id:'Otak Robot',en:'The Robot Brain'},color:CO,shade:SH,icon:'lock',
    blurb:{id:'Di bengkel robot: menulis angka dengan lampu, mengikuti program, dan memilah kotak dengan aturan',en:'In the robot workshop: write numbers with lamps, follow a program and sort boxes with rules'},time:240,max:370,
    goal:{id:'Komputer hanya mengenal nyala dan mati! Buat angka dengan lampu, ikuti isi programnya, lalu arahkan kotak ke gerbang yang benar.',
          en:'A computer only knows on and off! Make numbers with lamps, follow the program, then send every box to the right gate.'},
    how:{id:'Ketuk lampu sampai jumlahnya tepat · ikuti program baris demi baris · pilih gerbang menurut aturan · salah mengurangi 15 poin',en:'Tap the lamps until the sum is right · follow the program line by line · choose the gate that fits the rules · a mistake costs 15 points'},
    build(G,R){
      const U=T.bengkelRobot(R),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Pak Guru: "Di dalam komputer semua angka ditulis dengan dua tanda saja: 1 untuk nyala dan 0 untuk mati."','Teacher: "Inside a computer all numbers are written with just two signs: 1 for on and 0 for off."'));
      G.task('biner',L('Buat 3 angka dengan lampu','Make 3 numbers with lamps'),3,24);
      G.task('program',L('Ikuti 4 program','Follow 4 programs'),4,21);
      G.task('pilah',L('Arahkan 6 kotak','Send 6 boxes to a gate'),6,12);
      const card=U.card(''),{me}=orang(U,'guruL'),ps=pentas(U),kp=simpan(U);
      const Q=robotik.biner();
      const p1=n=>{kp.clear();if(n===3){q2.show();return;}const q=Q[n],d=tl?(q.n===5?0.86:1.02):(q.n===5?1.15:1.35),zc=0.7,on=Array(q.n).fill(false),nl=i=>2**(q.n-1-i);let live=true;const jumlah=()=>on.reduce((a,x,i)=>a+(x?nl(i):0),0);
        const al=kp.keep(put(U,new THREE.Group(),0,0,zc));box(q.n*d+0.15,0.14,1.35,papanM,al,[0,0.07,0.1]);
        const isi=()=>card.set(big(L(`Buat angka ${q.t}`,`Make the number ${q.t}`),22)+para(L('Setiap lampu punya nilai. Nyalakan lampu yang nilainya berjumlah tepat.','Every lamp has a value. Switch on lamps that add up to exactly that number.'))+para(L(`Jumlah sekarang: ${jumlah()}. Kodenya: ${on.map(x=>+x).join('')}`,`The sum is now: ${jumlah()}. The code: ${on.map(x=>+x).join('')}`),'margin:0;font-weight:900'));
        on.forEach((_,i)=>{const x=(i-(q.n-1)/2)*d,o=kp.keep(put(U,new THREE.Group(),x,0.14,zc));part(cyl(0.2,0.12,0.25),besi,o,[0,0.06,-0.12]);const bl=part(ball(0.3),new THREE.MeshStandardMaterial({color:0xc9d1d7,roughness:0.5}),o,[0,0.42,-0.12]);box(d*0.8,0.03,0.42,m.white,o,[0,0.02,0.5],null,false);teks(o,String(nl(i)),d*0.7,0.36,[0,0.045,0.5],[-PI/2,0,0]);const tk=grp(o,0,0.605,0.15);tk.rotation.x=-0.6;let k=teks(tk,'0',0.3,0.36,[0,0,0]);touch(o,[d*0.96,1.0,1.4],[0,0.4,0.1]);
          o.userData.tap=()=>{if(!live||!G.running)return;on[i]=!on[i];K.sfx('pick');bl.material.color.setHex(on[i]?0xffd84a:0xc9d1d7);bl.material.emissive.setHex(on[i]?0x8a6400:0);tk.remove(k);k=teks(tk,on[i]?'1':'0',0.3,0.36,[0,0,0]);U.hop(o,0.1,220);isi();if(jumlah()===q.t){live=false;G.done('biner',V(0,1.7,zc));U.after(1800,()=>p1(n+1));}};});
        card.title(L(`Angka lampu ${n+1} dari 3`,`Lamp numbers ${n+1} of 3`));isi();card.fold(false);};
      const PR={tambah:q=>[L(`skor = ${q.a}`,`score = ${q.a}`),L(`Ulangi ${q.n} kali: skor + ${q.b}`,`Repeat ${q.n} times: score + ${q.b}`),L('Berapa skor di akhir program?','What is the score at the end?')],kurang:q=>[L(`tenaga = ${q.e}`,`power = ${q.e}`),L(`Ulangi ${q.n} kali: tenaga − ${q.b}`,`Repeat ${q.n} times: power − ${q.b}`),L('Berapa tenaga di akhir program?','How much power is left at the end?')],
        jika:q=>[L(`angka = ${q.x}`,`number = ${q.x}`),L(`JIKA angka lebih dari ${q.c}: angka × 2. KALAU TIDAK: angka + 10`,`IF number is more than ${q.c}: number × 2. ELSE: number + 10`),L('Berapa angka di akhir program?','What is the number at the end?')],dua:q=>[L(`merah = ${q.a}, lalu biru = merah + ${q.b}`,`red = ${q.a}, then blue = red + ${q.b}`),L('Setelah itu: merah = biru × 2','After that: red = blue × 2'),L('Berapa nilai merah di akhir program?','What is red worth at the end?')]};
      const q2=quiz(U,G,card,{list:robotik.program().map(q=>({...q,opsi:q.opsi.map(x=>kiri(x))})),task:'program',basis:28,title:i=>L(`Ikuti program ${i+1} dari 4`,`Follow the program ${i+1} of 4`),hint:()=>otakH()[0],body:q=>{const [a,b,c]=PR[q.j](q);return para('1. '+a,'font-weight:900;margin:0 0 4px')+para('2. '+b,'font-weight:900')+para(c,'margin:0');},show:q=>ps.tampil(h=>{const o=grp(h,-0.5,0,-0.1,0.35);T.robot(o,{tambah:m.teal,kurang:m.orange,jika:m.purple,dua:m.red}[q.j]);laptop(h,[0.5,0,0.2],0.95,-0.35);},{s:1.3,r:1.3,ry:0}),pos:()=>V(0,2,0.6),next:()=>{ps.hapus();p3();}});
      /* part 3: three gates, one box at a time */
      const P=robotik.pilah(),NW={merah:L('warnanya merah','it is red'),biru:L('warnanya biru','it is blue'),kuning:L('warnanya kuning','it is yellow'),hijau:L('warnanya hijau','it is green')},NU={besar:L('ukurannya besar','it is big'),kecil:L('ukurannya kecil','it is small')},gb=[];let n=0,live=false,kot=null,al=null;
      const p3=()=>{if(!al){al=panggung(U,0,-0.3,0.72);[m.red,m.blue,m.yellow].forEach((_,i)=>{const x=(i-1)*(tl?1.45:1.95),z=1.5,o=put(U,new THREE.Group(),x,0,z);for(const s of [-1,1])box(0.12,1.0,0.12,papanM,o,[s*0.5,0.5,0]);box(1.12,0.32,0.14,papanM,o,[0,1.08,0]);teks(o,String(i+1),0.4,0.28,[0,1.08,0.08],null,'#ffffff');box(0.85,0.02,1.2,M(0xe3e8ea),o,[0,0.012,0.1],null,false);for(let k=0;k<3;k++)part(cone(0.13,0.2,3),m.yellow,o,[0,0.025,-0.25+k*0.33],[PI/2,0,0],false).scale.z=0.05;touch(o,[1.35,1.5,1.4],[0,0.6,0]);gb.push(o);
            o.userData.tap=()=>{if(!live||!G.running)return;const w=V(x,1.6,z);if(robotik.gerbang(P.r,P.isi[n])!==i){U.wrong(G,15,w);G.say(otakH()[1]);U.hop(o,0.06,240);return;}live=false;K.sfx('pick');const b=kot,a=b.position.clone();K.tween(620,t=>{const k=Math.min(1,t*1.5),j=Math.max(0,t*3-2);b.position.set(a.x+(x-a.x)*k,a.y+(0.03-a.y)*k+Math.sin(k*PI)*0.9,a.z+(z-0.55-a.z)*k+j*1.1);});G.done('pilah',w);U.after(1000,()=>{gone(U,b);if(++n<6)p3();else{gone(U,al);gb.forEach(g=>gone(U,g));wave(U,me);}});};});}
        const b=P.isi[n],s=b.u==='besar'?0.82:0.42;kot=put(U,new THREE.Group(),0,0.08,-0.3,0.3);box(s,s,s,WM[b.w],kot,[0,s/2,0]);for(const y of [0.06,s-0.06])box(s+0.015,0.04,s+0.015,m.white,kot,[0,y,0],null,false);U.hop(kot,0.25);live=true;
        card.title(L(`Pilah kotak ${n+1} dari 6`,`Sort the boxes ${n+1} of 6`));card.set(para(L(`JIKA ${NW[P.r.w1]} DAN ${NU[P.r.u1]}: gerbang 1`,`IF ${NW[P.r.w1]} AND ${NU[P.r.u1]}: gate 1`),'margin:0 0 3px;font-weight:900')+para(L(`KALAU TIDAK, JIKA ${NW[P.r.w2]}: gerbang 2`,`ELSE IF ${NW[P.r.w2]}: gate 2`),'margin:0 0 3px;font-weight:900')+para(L('KALAU TIDAK: gerbang 3','ELSE: gate 3'),'font-weight:900')+para(L('Ke gerbang mana kotak ini? Ketuk gerbangnya.','Which gate does this box go to? Tap the gate.'),'margin:0'));card.fold(false);};
      p1(0);
    }
  }]
});
})();
