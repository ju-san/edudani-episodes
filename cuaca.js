/* Episode pack: Unit "Pos Cuaca" (cua1-cua3): instruments, kinds of clouds, where the wind comes from; a weather map, temperatures below zero, rain gauges; how far a storm is, how strong the wind is, choosing a day from the forecast.
   Needs tempat.js to tempat6.js (posCuaca, anemo, baling, takar) before it in index.json. bumi.js already has the water cycle and clothes for the weather, alam.js what to do in a disaster, gaya.js why we see lightning first: not repeated here.
   Everything is picked at random by K.cuaca, plain data without 3D, checked by test/cuaca.mjs. */
(function(){
const rnd=n=>Math.floor(Math.random()*n);
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};
const lain=(b,s)=>shuffle([...new Set(s)].filter(x=>x!==b)).slice(0,2);

const cuaca={
  // instrument: what it measures (right), then two others
  ALAT:{penakar:['hujan','angin','suhu'],anemometer:['angin','hujan','lembap'],baling:['arah','suhu','tekanan'],barometer:['tekanan','arah','hujan'],higrometer:['lembap','angin','tekanan'],termometer:['suhu','lembap','arah']},
  alat:()=>shuffle(Object.keys(cuaca.ALAT)).slice(0,4).map(id=>({id,opsi:cuaca.ALAT[id]})),
  AWAN:['kumulus','stratus','sirus','badai'],
  awan:()=>shuffle(cuaca.AWAN).map(id=>({id,ids:[id,...shuffle(cuaca.AWAN.filter(x=>x!==id)).slice(0,2)]})),
  // where the wind comes from: 0 north, then clockwise in steps of 45 degrees; the first two rounds have four directions
  ARAH:['utara','timurlaut','timur','tenggara','selatan','baratdaya','barat','baratlaut'],
  angin(){const a=shuffle([0,2,4,6]).slice(0,2),b=shuffle([1,3,5,7]).slice(0,1),c=shuffle([0,2,4,6].filter(x=>!a.includes(x))).slice(0,1);return [...a.map(d=>({d,n:4})),...shuffle([...b,...c]).map(d=>({d,n:8}))];},
  // six towns with a sign and a temperature; every clue fits exactly one of them
  IKON:['cerah','berawan','hujan','badai','kabut'],JP:['panas','dingin','ikon','dua','beda'],
  cocok:(p,q,i)=>{const k=p[i];return {panas:()=>p.every((x,j)=>j===i||x.t<k.t),dingin:()=>p.every((x,j)=>j===i||x.t>k.t),ikon:()=>k.k===q.k,dua:()=>k.k===q.k&&k.t>q.v,beda:()=>k.t===p[q.dari].t+q.v}[q.j]();},
  peta(){for(;;){const sisa=shuffle(cuaca.IKON),kk=shuffle([...sisa,sisa[0]]),tt=shuffle([12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33]).slice(0,6),p=kk.map((k,i)=>({k,t:tt[i]})),d=[0,1].map(()=>rnd(6)),satu=shuffle(sisa.slice(1))[0],kembar=p.filter(x=>x.k===sisa[0]).map(x=>x.t).sort((a,b)=>a-b);
      const dari=d[0],ke=d[1];if(dari===ke||Math.abs(p[ke].t-p[dari].t)<3||Math.abs(p[ke].t-p[dari].t)>9||kembar[1]-kembar[0]<3)continue;
      const q=shuffle([{j:'panas'},{j:'dingin'},{j:'ikon',k:satu},{j:'dua',k:sisa[0],v:kembar[0]+1+rnd(kembar[1]-kembar[0]-1)},{j:'beda',dari,v:p[ke].t-p[dari].t}]).map(x=>({...x,jawab:p.findIndex((_,i)=>cuaca.cocok(p,x,i))}));
      if(new Set(q.map(x=>x.jawab)).size<4)continue;return {p,q};}},
  // below zero: rises, falls, the coldest, the difference
  suhu(){return shuffle(['naik','turun','terdingin','selisih']).map(j=>{const a=-(2+rnd(7)),b=4+rnd(6),c=1+rnd(5),d=c+2+rnd(6),e=1+rnd(8);
      if(j==='naik'){const x=a+b;return {j,a,b,x,opsi:[x,...lain(x,[a-b,b-a,x+1,x-2].filter(v=>Math.abs(v)<=20))]};}
      if(j==='turun'){const x=c-d;return {j,a:c,b:d,x,opsi:[x,...lain(x,[-x,x-1,c+d,x+2])]};}
      if(j==='terdingin'){const k=shuffle([1,2,3,4,5,6,7,8,9]).slice(0,2).sort((p,q)=>q-p);return {j,a:-k[0],b:0,x:-k[0],opsi:[-k[0],...shuffle([-k[1],rnd(3)])]};}
      const x=e-a;return {j,a,b:e,x,opsi:[x,...lain(x,[Math.abs(e+a)||x+3,x+1,x-1,x+2])]};});},
  HARI:['senin','selasa','rabu','kamis','jumat'],
  hujan(){return shuffle(['basah','total','kering','rata']).map(j=>{for(;;){const h=Array.from({length:5},()=>rnd(5)<2?0:5*(1+rnd(9))),s=h.reduce((a,b)=>a+b,0),mx=Math.max(...h),nol=h.filter(x=>!x).length;if(h.filter(x=>x===mx).length>1||nol<1||nol>3||s<50)continue;
      const x={basah:h.indexOf(mx),total:s,kering:nol,rata:s/5}[j];return {j,h,opsi:[x,...lain(x,{basah:[0,1,2,3,4],total:[s+5,s-5,s+10,s-10],kering:[nol+1,nol-1,5-nol].filter(v=>v>=0),rata:[s/5+1,s/5-1,mx,s/5+3]}[j])]};}});},
  // thunder: about 3 seconds for every kilometre
  petir(){return shuffle(['jarak','waktu','gerak','tunggu']).map(j=>{const k=2+rnd(6),d=3+rnd(5),a=3*(3+rnd(5)),dekat=rnd(2),b=dekat?a-6:a+6,m=5*rnd(6),jam=1+rnd(4),T=x=>`${12+jam+Math.floor(x/60)}:${String(x%60).padStart(2,'0')}`;
      const x={jarak:k,waktu:d*3,gerak:dekat?'dekat':'jauh',tunggu:T(m+30)}[j];return {j,k,d,a,b,mulai:T(m),opsi:[x,...lain(x,{jarak:[k+1,k*3,k+2,k-1],waktu:[d+3,d*3+3,d*3-3,d],gerak:['dekat','jauh','tetap'],tunggu:[T(m+10),T(m+5),T(m+60)]}[j])]};});},
  KENCANG:['asap','daun','bendera','pohon','dahan'], // from calm to a storm
  // four days: exactly one of them fits both wishes, one breaks only the first, one only the second
  RENCANA:{piknik:[x=>x.h<=20,x=>x.a<=15],layang:[x=>x.a>=20&&x.a<=30,x=>x.h<=20],jemur:[x=>x.t>=30,x=>x.h<=20],tanam:[x=>x.h>=60,x=>x.a<=15],lari:[x=>x.t<=25,x=>x.h<=20]},
  hari:()=>({t:20+rnd(15),h:10*rnd(10),a:5*(1+rnd(9))}),
  rencana(){return shuffle(Object.keys(cuaca.RENCANA)).slice(0,4).map(id=>{const [f,g]=cuaca.RENCANA[id],cari=(p,q)=>{for(;;){const x=cuaca.hari();if(f(x)===p&&g(x)===q)return x;}},h=shuffle([[true,true],[false,true],[true,false],[false,false]]).map(([p,q])=>({...cari(p,q),ok:p&&q}));return {id,h,jawab:h.findIndex(x=>x.ok)};});},
  tanda:h=>h<=20?'cerah':h<60?'berawan':'hujan'
};
K.cuaca=cuaca;
if(!K.kit||!K.tempat||!K.tempat.posCuaca)return; // plain data only (tests)

const {m,PI,V}=K.kit,L=K.kit.L||((id)=>id),T=K.tempat,{box,part,ell,lathe,M}=K,X=T.mat;
const {put,grp,wave,para,big,cyl,ball,cone,quiz,urut,tunjuk,touch,panggung,simpan,gone,kisiL}=T.alat,{tall,glow,ring,keliling,batang,tabung,tulis,orang,pentas}=T.alat2;
const CO='#2a7599',SH='#1b5470';
const besi=M(0x5f6871),steelD=M(0x8f9aa4,{rough:0.45}),krem=M(0xf7efe2),kelabu=M(0xa9b3bc),gelap=M(0x66717d),airM=M(0x3f9fdb),lautM=M(0x8cc9e8),daratM=M(0xa9d08e),papanM=M(0x2f6f93);
const kiri=t=>'\u2066'+t+'\u2069',MN=x=>(x<0?'−':'')+Math.abs(x),DR=x=>kiri(MN(x)+' °C');
const teks=(g,t,w,h,p,rot,c='#17202b')=>{const o=tulis(t,w,h,c);o.position.set(...p);if(rot)o.rotation.set(...rot);g.add(o);return o;};

/* ---------- weather signs, instruments and clouds ---------- */
const gumpal=(g,mt,l)=>l.forEach(([x,y,r,z])=>part(ball(r,20,14),mt,g,[x,y,z||0],null,false));
const kilat=(g,p,s=1)=>{const o=grp(g,...p);o.scale.setScalar(s);const f=new THREE.Shape();[[0.05,0.3],[-0.12,-0.03],[0,-0.03],[-0.07,-0.32],[0.14,0.05],[0.02,0.05],[0.13,0.3]].forEach(([x,y],i)=>i?f.lineTo(x,y):f.moveTo(x,y));part(new THREE.ExtrudeGeometry(f,{depth:0.05,bevelEnabled:false}),m.yellow,o);return o;};
const TD={
  cerah(g){part(ball(0.2),m.yellow,g,[0,0.4,0],null,false);keliling(8,a=>batang(g,[Math.sin(a)*0.26,0.4+Math.cos(a)*0.26,0],[Math.sin(a)*0.36,0.4+Math.cos(a)*0.36,0],0.02,m.orange));},
  berawan(g){gumpal(g,m.white,[[0,0.45,0.22],[-0.22,0.38,0.15],[0.22,0.39,0.16]]);},
  hujan(g){gumpal(g,kelabu,[[0,0.52,0.2],[-0.21,0.46,0.14],[0.21,0.47,0.15]]);for(const [x,y] of [[-0.18,0.22],[0,0.15],[0.18,0.22]])part(ell(0.03,0.075,0.03),airM,g,[x,y,0.03],null,false);},
  badai(g){gumpal(g,gelap,[[0,0.56,0.21],[-0.22,0.49,0.15],[0.22,0.5,0.16]]);kilat(g,[0,0.22,0.06],0.75);},
  kabut(g){for(const [x,y,w] of [[0,0.5,0.42],[-0.07,0.36,0.52],[0.05,0.22,0.46]])part(cyl(0.045,w),kelabu,g,[x,y,0],[0,0,PI/2],false);}
};
const jarum=(g,mt,tanda)=>{box(0.7,0.08,0.4,besi,g,[0,0.05,0]);box(0.12,0.3,0.1,besi,g,[0,0.2,-0.05]);const o=grp(g,0,0.72,0);part(cyl(0.44,0.13),mt,o,null,[PI/2,0,0]);part(cyl(0.37,0.02),m.white,o,[0,0,0.07],[PI/2,0,0],false);for(let i=-4;i<5;i++){const a=i*0.5;box(0.022,i%2?0.05:0.08,0.01,m.dark,o,[Math.sin(a)*0.31,Math.cos(a)*0.31,0.085],[0,0,-a],false);}tanda(o);const j=grp(o,0,0,0.1);box(0.028,0.3,0.012,m.red,j,[0,0.12,0],null,false);part(cyl(0.04,0.03),m.dark,o,[0,0,0.1],[PI/2,0,0],false);return j;};
const AL={
  penakar(g){T.takar(g,0.45,1.0);for(const [x,y] of [[-0.12,1.5],[0.1,1.62],[0,1.38]])part(ell(0.03,0.08,0.03),airM,g,[x,y,0],null,false);},
  anemometer(g,U){part(cyl(0.24,0.06),besi,g,[0,0.03,0]);batang(g,[0,0,0],[0,0.95,0],0.035,m.white);const o=T.anemo(grp(g,0,0.95,0));o.scale.setScalar(1.35);return dt=>{o.rotation.y+=dt*4.5;};},
  baling(g){part(cyl(0.24,0.06),besi,g,[0,0.03,0]);batang(g,[0,0,0],[0,0.95,0],0.035,m.white);const o=T.baling(grp(g,0,1.0,0));o.scale.setScalar(1.15);return (dt,t)=>{o.rotation.y=-0.9+Math.sin(t*0.8)*0.4;};},
  barometer(g){const j=jarum(g,m.wood,o=>{for(const [x,k] of [[-0.17,'cerah'],[0.17,'hujan']]){const h=grp(o,x,-0.27,0.1);h.scale.setScalar(0.32);TD[k](h);}});return (dt,t)=>{j.rotation.z=0.4+Math.sin(t*0.5)*0.25;};},
  higrometer(g){const j=jarum(g,m.teal,o=>{part(ell(0.055,0.08,0.02),airM,o,[0,-0.18,0.09],null,false);part(cone(0.045,0.09,16),airM,o,[0,-0.09,0.09],null,false);});return (dt,t)=>{j.rotation.z=-0.5+Math.sin(t*0.6)*0.2;};},
  termometer(g){box(0.42,1.3,0.06,m.white,g,[0,0.68,-0.05]);box(0.5,0.08,0.34,besi,g,[0,0.04,0]);part(cyl(0.05,0.9),M(0xe4edf2),g,[0,0.78,0.02]);part(cyl(0.035,0.55),m.red,g,[0,0.58,0.035],null,false);part(ball(0.1),m.red,g,[0,0.28,0.03]);for(let i=0;i<9;i++)box(i%2?0.05:0.09,0.012,0.01,m.dark,g,[0.13,0.42+i*0.095,-0.015],null,false);}
};
const AW={
  kumulus(g){gumpal(g,m.white,[[0,0.55,0.34],[-0.34,0.42,0.24],[0.34,0.43,0.25],[-0.16,0.74,0.23],[0.18,0.72,0.22],[0,0.38,0.27,0.12]]);},
  stratus(g){for(const [x,y,w] of [[0,0.42,0.72],[-0.08,0.56,0.66],[0.07,0.7,0.6]])part(ell(w,0.1,0.34),kelabu,g,[x,y,0],null,false);},
  sirus(g){[[-0.1,0.55],[0.06,0.75],[-0.02,0.95],[0.1,0.38]].forEach(([x,y],i)=>tabung(g,[[x-0.6,y-0.05,0],[x-0.2,y+0.04,i*0.05],[x+0.25,y,0],[x+0.5,y+0.13,0],[x+0.42,y+0.22,0]],0.022,m.white,false,26));},
  badai(g){gumpal(g,gelap,[[0,0.4,0.3],[-0.33,0.38,0.22],[0.33,0.38,0.23],[0,0.42,0.28,0.12]]);gumpal(g,kelabu,[[0,0.75,0.3],[-0.16,0.95,0.24],[0.17,0.98,0.24]]);part(ell(0.62,0.1,0.34),m.white,g,[0,1.22,0],null,false);kilat(g,[0.05,0.02,0.18],0.8);}
};
/* signs of the wind, from calm to a storm */
const rumah=(g,p)=>{const o=grp(g,...p);box(0.44,0.34,0.4,krem,o,[0,0.17,0]);part(cone(0.4,0.26,4),m.red,o,[0,0.47,0],[0,PI/4,0]);box(0.09,0.24,0.09,m.woodD,o,[0.13,0.56,0]);return o;};
const KC={
  asap(g){rumah(g,[0,0,0]);for(let i=0;i<4;i++)part(ball(0.05+i*0.018),kelabu,g,[0.13+(i%2)*0.02,0.75+i*0.13,0],null,false);},
  daun(g){batang(g,[-0.1,0,0],[0,0.62,0],0.03,m.woodD);[[0.15,0.6,-0.5],[-0.16,0.55,0.5],[0.2,0.82,-0.3],[-0.12,0.85,0.4],[0.05,1.0,0]].forEach(([x,y,r])=>{batang(g,[0,y-0.12,0],[x,y,0],0.014,m.woodD);part(ell(0.13,0.07,0.03),m.leaf,g,[x*1.35,y+0.02,0],[0,0,r]);});for(const y of [0.3,0.45])tabung(g,[[-0.62,y,0.1],[-0.45,y+0.04,0.1],[-0.3,y,0.1]],0.014,airM,false,14);},
  bendera(g){part(cyl(0.16,0.06),besi,g,[-0.3,0.03,0]);batang(g,[-0.3,0,0],[-0.3,1.15,0],0.025,m.white);for(let i=0;i<6;i++)box(0.13,0.34,0.02,i%2?m.yellow:m.orange,g,[-0.22+i*0.115,0.94+Math.sin(i*1.2)*0.03,Math.sin(i*1.3)*0.06],[0,Math.cos(i*1.3)*0.5,0]);},
  pohon(g){tabung(g,[[-0.18,0,0],[-0.14,0.3,0],[0,0.6,0],[0.14,0.75,0]],0.06,m.woodD,false,20);for(const [x,y,r] of [[0.18,0.85,0.26],[0.42,0.88,0.2],[0.05,1.02,0.2],[0.32,1.06,0.2]])part(ball(r),m.leaf,g,[x,y,0]);for(const y of [0.35,0.55,0.75])tabung(g,[[-0.7,y,0.15],[-0.5,y+0.05,0.15],[-0.3,y,0.15],[-0.15,y+0.03,0.15]],0.016,airM,false,16);},
  dahan(g){tabung(g,[[-0.2,0,0],[-0.13,0.35,0],[0.02,0.65,0]],0.07,m.woodD,false,18);for(const [x,y,r] of [[0.1,0.82,0.22],[0.3,0.95,0.17]])part(ball(r),m.leaf,g,[x,y,0]);const o=grp(g,0.38,0.08,0.28);batang(o,[-0.35,0,0],[0.25,0.05,0],0.045,m.woodD);part(ball(0.13),m.leaf,o,[0.3,0.08,0]);part(ball(0.1),m.leaf,o,[0.12,0.1,0.06]);const b=grp(g,-0.3,0.9,-0.05);gumpal(b,gelap,[[0,0.2,0.18],[-0.2,0.15,0.13],[0.18,0.16,0.13]]);}
};
/* a thermometer from -10 to 10 that lies back a little */
const termo=(g,v)=>{const H=1.9,Y=x=>0.42+(x+10)/20*H,o=grp(g);o.rotation.x=-0.18;box(1.15,H+0.62,0.07,m.white,o,[0.12,(H+0.62)/2+0.05,-0.08]);box(1.15,Y(0)-0.09,0.012,M(0xd5ebf7),o,[0.12,(Y(0)+0.05)/2,-0.04],null,false);part(cyl(0.07,H+0.12),M(0xe4edf2),o,[-0.12,0.42+H/2,0]);part(ball(0.14),m.red,o,[-0.12,0.3,0.02]);
  const k=part(cyl(0.05,1),m.red,o,[0,0,0.035],null,false);const atur=x=>{const h=Y(x)-0.3;k.scale.y=h;k.position.set(-0.12,0.3+h/2,0.035);};atur(v);for(let i=-10;i<=10;i++){box(i%5?0.08:0.16,0.012,0.012,i?m.dark:m.red,o,[i%5?0.04:0.08,Y(i),-0.03],null,false);if(i%5===0)teks(o,MN(i),0.4,0.2,[0.42,Y(i),-0.03],null,i?'#17202b':'#c2333a');}return atur;};

const alatH=()=>[L('Belum tepat. Perhatikan bagian mana dari alat itu yang bergerak atau terisi.','Not quite. Look at which part of the instrument moves or fills up.'),L('Bukan awan itu. Baca lagi bentuk dan warnanya.','Not that cloud. Read its shape and colour again.'),L('Belum tepat. Nama angin diambil dari arah asalnya, bukan arah tujuannya.','Not quite. A wind is named after where it comes from, not where it goes.')];
const petaH=()=>[L('Bukan kota itu. Bandingkan lagi tanda cuaca dan suhunya.','Not that town. Compare the weather signs and temperatures again.'),L('Belum tepat. Hitung langkahnya pada termometer dan jangan lupa melewati nol.','Not quite. Count the steps on the thermometer and do not forget to pass zero.'),L('Belum tepat. Baca lagi angka di setiap penakar hujan.','Not quite. Read the number at every rain gauge again.')];
const badaiH=()=>[L('Belum tepat. Bunyi guntur menempuh 1 kilometer dalam kira-kira 3 detik.','Not quite. Thunder travels 1 kilometre in about 3 seconds.'),L('Belum urutannya. Angin yang lemah hanya menggerakkan benda yang ringan.','Not in that order. A weak wind only moves light things.'),L('Hari itu belum cocok. Periksa kedua syaratnya satu per satu.','That day does not fit. Check both conditions one by one.')];

K.addPack({
  units:[{id:'u48',premium:true,title:{id:'Pos Cuaca',en:'Weather Station'},color:CO,shade:SH}],
  episodes:[
  /* ---- instruments, clouds, wind ---- */
  {
    id:'cua1',unit:'u48',no:133,says:alatH,
    title:{id:'Pengamat Cuaca',en:'The Weather Watcher'},color:CO,shade:SH,icon:'search',
    blurb:{id:'Di pos cuaca: kenali alat pengukur, bedakan jenis awan, dan cari dari mana angin bertiup',en:'At the weather station: get to know the instruments, tell clouds apart and find where the wind comes from'},time:240,max:370,
    goal:{id:'Hari ini kamu menjadi pengamat cuaca! Cari tahu kegunaan alatnya, kenali awan di langit, lalu tentukan arah angin.',
          en:'Today you are a weather watcher! Find out what the instruments are for, get to know the clouds, then work out the wind direction.'},
    how:{id:'Pilih kegunaan alatnya · ketuk awan yang cocok · ketuk arah asal angin · salah mengurangi 15 poin',en:'Choose what the instrument is for · tap the right cloud · tap where the wind comes from · a mistake costs 15 points'},
    build(G,R){
      const U=T.posCuaca(R),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Bu Guru: "Pengamat cuaca mencatat keadaan langit setiap hari. Dari catatan itu lahir prakiraan cuaca."','Teacher: "Weather watchers write down what the sky is like every day. That is how a forecast is made."'));
      G.task('alat',L('Kenali 4 alat cuaca','Get to know 4 instruments'),4,18);
      G.task('awan',L('Temukan 4 jenis awan','Find 4 kinds of clouds'),4,18);
      G.task('angin',L('Tentukan 4 arah angin','Work out 4 wind directions'),4,21);
      const card=U.card(''),{me}=orang(U),ps=pentas(U),kp=simpan(U);let gerak=null;U.tick((dt,t)=>{if(gerak)gerak(dt,t);});
      const NU={hujan:L('Banyaknya air hujan','How much rain has fallen'),angin:L('Kecepatan angin','How fast the wind is'),suhu:L('Suhu udara','How warm the air is'),lembap:L('Kelembapan udara','How damp the air is'),arah:L('Arah angin','The direction of the wind'),tekanan:L('Tekanan udara','The pressure of the air')};
      const QA={penakar:L('Ini penakar hujan. Air masuk lewat corong dan terkumpul di dalam tabung.','This is a rain gauge. Water runs through the funnel and collects in the tube.'),anemometer:L('Ini anemometer. Mangkuknya berputar makin cepat saat tiupannya makin kuat.','This is an anemometer. The stronger it blows, the faster the cups turn.'),baling:L('Ini baling-baling angin. Panahnya selalu menunjuk ke tempat asal tiupan.','This is a wind vane. The arrow always points to where the blowing comes from.'),
        barometer:L('Ini barometer. Jarumnya bergerak saat udara menekan lebih kuat atau lebih lemah.','This is a barometer. The needle moves when the air presses harder or less hard.'),higrometer:L('Ini higrometer. Jarumnya naik saat ada banyak uap air di udara.','This is a hygrometer. The needle goes up when there is a lot of water vapour in the air.'),termometer:L('Ini termometer. Cairan merahnya naik saat udara makin panas.','This is a thermometer. The red liquid rises when it gets hotter.')};
      const q1=quiz(U,G,card,{list:cuaca.alat().map(q=>({...q,opsi:q.opsi.map(x=>NU[x])})),task:'alat',title:i=>L(`Alat cuaca ${i+1} dari 4`,`Instruments ${i+1} of 4`),hint:()=>alatH()[0],body:q=>para(QA[q.id])+para(L('Apa yang diukur dengan alat ini?','What do we measure with it?'),'margin:0;font-weight:900'),show:q=>{gerak=null;ps.tampil(h=>{gerak=AL[q.id](h)||null;},{s:tl?1.35:1.45,r:1.1,ry:-0.15});},pos:()=>V(0,2.2,0.6),next:()=>{gerak=null;ps.hapus();q2.show();}});
      const NW={kumulus:L('Kumulus','Cumulus'),stratus:L('Stratus','Stratus'),sirus:L('Sirus','Cirrus'),badai:L('Kumulonimbus','Cumulonimbus')};
      const QW={kumulus:L('Awan ini putih dan bergumpal seperti kapas. Biasanya terlihat saat cuaca cerah.','This cloud is white and fluffy like cotton wool. We usually see it in fine weather.'),stratus:L('Awan ini kelabu dan berlapis rata seperti selimut. Langit jadi mendung.','This cloud is grey and lies in flat layers like a blanket. The sky looks dull.'),sirus:L('Awan ini tipis seperti bulu dan letaknya sangat tinggi. Isinya butiran es.','This cloud is thin like a feather and very high up. It is made of tiny bits of ice.'),badai:L('Awan ini gelap dan menjulang tinggi. Ia membawa hujan lebat dan petir.','This cloud is dark and towers up high. It brings heavy rain and lightning.')};
      const q2=tunjuk(U,G,card,{list:cuaca.awan(),model:AW,nama:NW,task:'awan',color:CO,s:0.95,title:i=>L(`Jenis awan ${i+1} dari 4`,`Kinds of clouds ${i+1} of 4`),body:q=>para(QW[q.id])+para(L('Awan yang mana? Ketuk!','Which cloud is it? Tap it!'),'margin:0;font-weight:900'),hint:()=>alatH()[1],next:()=>p3(0)});
      /* part 3: streaks of wind cross a compass; tap the side they come from */
      const Q=cuaca.angin(),NA={utara:L('Utara','North'),timurlaut:L('Timur laut','North-east'),timur:L('Timur','East'),tenggara:L('Tenggara','South-east'),selatan:L('Selatan','South'),baratdaya:L('Barat daya','South-west'),barat:L('Barat','West'),baratlaut:L('Barat laut','North-west')},HU=L('U T S B','N E S W').split(' ');
      const p3=n=>{kp.clear();gerak=null;if(n===4){wave(U,me);return;}const q=Q[n],r=tl?1.12:1.25,zc=tl?0.5:0.55;let live=true;const g=kp.keep(put(U,new THREE.Group(),0,0,zc)),vek=i=>[Math.sin(i*PI/4),-Math.cos(i*PI/4)];part(cyl(r,0.05,r,56),M(0xeaf4fa),g,[0,0.03,0]);ring(g,r,0.03,papanM,[0,0.06,0],[PI/2,0,0]);
        const [fx,fz]=vek(q.d),al=[];for(let i=0;i<9;i++){const o=grp(g,0,0.22,0,-q.d*PI/4);box(0.05,0.02,0.34,airM,o,[0,0,0],null,false);part(cone(0.09,0.18,4),airM,o,[0,0,0.24],[PI/2,0,0],false).scale.z=0.35;al.push([o,(i%3-1)*0.42+(i%2)*0.08,i/9]);}
        gerak=dt=>al.forEach(a=>{a[2]=(a[2]+dt*0.33)%1;const s=0.86-a[2]*1.72,w=a[1]*r;a[0].position.set((fx*s*r)+fz*w,0.22,(fz*s*r)-fx*w);a[0].visible=Math.hypot(s*r,w)<r*0.86;});
        const jr=r+(tl?0.32:0.4),bt=[];for(let i=0;i<8;i+=q.n===4?2:1){const [x,z]=vek(i),b=grp(g,x*jr,0,z*jr),c=part(cyl(i%2?0.22:0.32,0.12),new THREE.MeshStandardMaterial({color:i%2?0x9fcbe0:0xffffff,roughness:0.6}),b,[0,0.07,0]);if(i%2===0)teks(b,HU[i/2],0.46,0.46,[0,0.14,0],[-PI/2,0,0],i?'#1b5470':'#c2333a');touch(b,[0.72,0.7,0.72],[0,0.25,0]);bt.push(b);
          b.userData.tap=()=>{if(!live||!G.running)return;const w=V(x*jr,1.2,zc+z*jr);if(i!==q.d){U.wrong(G,15,w);G.say(alatH()[2]);U.hop(b,0.08,240);return;}live=false;K.sfx('pick');c.material.color.setHex(0x8fdca6);const v=grp(g,0,0.06,0);batang(v,[0,0,0],[0,0.62,0],0.03,m.white);const p=T.baling(grp(v,0,0.66,0));p.scale.setScalar(1.05);p.rotation.y=-i*PI/4;U.hop(v,0.2);
            card.set(big(L(`Angin dari ${NA[cuaca.ARAH[i]].toLowerCase()}`,`Wind from the ${NA[cuaca.ARAH[i]].toLowerCase()}`),21)+para(L('Panah baling-baling menunjuk ke arah asal angin.','The arrow of the wind vane points to where the wind comes from.'),'margin:0'));G.done('angin',w);U.after(2300,()=>p3(n+1));};}
        U.hop(g,0.12);card.title(L(`Arah angin ${n+1} dari 4`,`Wind direction ${n+1} of 4`));card.set(para(L('Perhatikan ke mana angin bertiup di atas kompas ini. U berarti utara.','Watch which way the wind blows across this compass. N means north.'))+para(L('Dari arah mana angin datang? Ketuk lingkarannya.','Where does the wind come from? Tap the circle.'),'margin:0;font-weight:900'));card.fold(false);};
      q1.show();
    }
  },
  /* ---- maps and numbers ---- */
  {
    id:'cua2',unit:'u48',no:134,says:petaH,
    title:{id:'Peta Cuaca',en:'The Weather Map'},color:CO,shade:SH,icon:'chat',
    blurb:{id:'Di pos cuaca: baca peta cuaca, hitung suhu di bawah nol, dan bandingkan curah hujan',en:'At the weather station: read a weather map, work with temperatures below zero and compare the rainfall'},time:245,max:372,
    goal:{id:'Data dari banyak kota sudah masuk! Baca petanya, hitung suhu di negeri yang dingin, lalu olah catatan hujan selama lima hari.',
          en:'The reports from many towns are in! Read the map, work out temperatures in cold places, then study five days of rain.'},
    how:{id:'Ketuk kota yang cocok dengan petunjuk · hitung suhunya, juga di bawah nol · baca penakar hujan · salah mengurangi 15 poin',en:'Tap the town that fits the clue · work out temperatures, also below zero · read the rain gauges · a mistake costs 15 points'},
    build(G,R){
      const U=T.posCuaca(R),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Pak Guru: "Air membeku pada suhu 0 derajat. Di tempat yang lebih dingin lagi, suhunya ditulis dengan tanda kurang."','Teacher: "Water freezes at 0 degrees. Where it is even colder, we write the temperature with a minus sign."'));
      G.task('peta',L('Temukan 5 kota di peta','Find 5 towns on the map'),5,15);
      G.task('suhu',L('Hitung 4 suhu','Work out 4 temperatures'),4,20);
      G.task('hujan',L('Baca 4 catatan hujan','Read 4 rain records'),4,19);
      const card=U.card(''),{me}=orang(U,'guruL'),ps=pentas(U),kp=simpan(U);
      const {p:P,q:Q}=cuaca.peta(),HF='ABCDEF';let n=0,live=false;
      const NI={cerah:L('cerah','sunshine'),berawan:L('berawan','clouds'),hujan:L('hujan','rain'),badai:L('badai petir','a thunderstorm'),kabut:L('kabut','fog')};
      const QP=q=>({panas:()=>L('Kota mana yang paling panas?','Which town is the hottest?'),dingin:()=>L('Kota mana yang paling dingin?','Which town is the coldest?'),ikon:()=>L(`Tanda cuacanya ${NI[q.k]}. Kota mana itu?`,`The weather sign shows ${NI[q.k]}. Which town is it?`),dua:()=>L(`Tandanya ${NI[q.k]} dan suhunya lebih dari ${q.v} derajat. Kota mana?`,`The sign shows ${NI[q.k]} and it is warmer than ${q.v} degrees. Which town?`),beda:()=>q.v>0?L(`Kota mana yang ${q.v} derajat lebih panas daripada kota ${HF[q.dari]}?`,`Which town is ${q.v} degrees warmer than town ${HF[q.dari]}?`):L(`Kota mana yang ${-q.v} derajat lebih dingin daripada kota ${HF[q.dari]}?`,`Which town is ${-q.v} degrees colder than town ${HF[q.dari]}?`)}[q.j]());
      const soal=()=>{const q=Q[n];card.title(L(`Peta cuaca ${n+1} dari 5`,`The weather map ${n+1} of 5`));card.set(para(L('Setiap kota punya tanda cuaca dan suhu.','Every town has a weather sign and a temperature.'))+para(QP(q),'margin:0;font-weight:900'));card.fold(false);live=true;};
      const p1=()=>{const W=tl?3.0:4.5,D=tl?3.3:2.9,zc=tl?0.45:0.5,g=kp.keep(put(U,new THREE.Group(),0,0,zc));box(W+0.16,0.1,D+0.16,papanM,g,[0,0.05,0]);box(W,0.02,D,lautM,g,[0,0.11,0],null,false);
        (tl?[[-0.62,-0.75,0.8,0.62],[0.68,-0.35,0.72,0.85],[-0.55,0.75,0.85,0.62],[0.6,0.95,0.7,0.5]]:[[-1.25,-0.3,0.88,0.75],[-0.2,0.2,0.95,0.8],[1.2,-0.15,0.92,0.9],[-1.2,0.6,0.75,0.45]]).forEach(([x,z,a,b])=>part(cyl(1,0.03,1.02,40).scale(a,1,b),daratM,g,[x,0.13,z],null,false));
        P.forEach((c,i)=>{const [x,z]=tl?[(i%2?0.72:-0.72),-1.12+Math.floor(i/2)*1.05]:[(i%3-1)*1.45,(i<3?-0.78:0.62)],o=grp(g,x,0.14,z);part(cyl(0.11,0.04),m.red,o,[-0.08,0.02,0.42]);teks(o,HF[i],0.36,0.38,[-0.42,0.03,0.42],[-PI/2,0,0]);teks(o,kiri(c.t+'°'),0.56,0.38,[0.38,0.03,0.42],[-PI/2,0,0],'#1b5470');const h=grp(o,0,0.05,0.24);h.scale.setScalar(tl?0.8:0.9);h.rotation.x=-1.25;TD[c.k](h);touch(o,[tl?1.35:1.4,0.9,tl?0.95:1.15],[0,0.35,0.08]);
          o.userData.tap=()=>{if(!live||!G.running)return;const q=Q[n],w=V(x,1.4,zc+z);if(i!==q.jawab){U.wrong(G,15,w);G.say(petaH()[0]);U.hop(o,0.06,240);return;}live=false;K.sfx('pick');U.hop(o,0.25);G.done('peta',w);U.after(1100,()=>{n++;if(n<5)soal();else{kp.clear();q2.show();}});};});soal();};
      const QS={naik:q=>[L(`Pagi ini suhunya ${DR(q.a)}. Siang harinya naik ${q.b} derajat.`,`This morning it was ${DR(q.a)}. By noon it is ${q.b} degrees warmer.`),L('Berapa suhunya sekarang?','What is the temperature now?')],turun:q=>[L(`Sore ini suhunya ${DR(q.a)}. Malam harinya turun ${q.b} derajat.`,`This afternoon it was ${DR(q.a)}. At night it is ${q.b} degrees colder.`),L('Berapa suhunya sekarang?','What is the temperature now?')],
        terdingin:()=>[L('Tiga kota di gunung melaporkan suhunya.','Three mountain towns report their temperatures.'),L('Suhu mana yang paling dingin?','Which temperature is the coldest?')],selisih:q=>[L(`Di puncak gunung ${DR(q.a)}. Di lembah ${DR(q.b)}.`,`On the mountain top it is ${DR(q.a)}. In the valley it is ${DR(q.b)}.`),L('Berapa derajat bedanya?','How many degrees apart are they?')]};
      let atur=null;const q2=quiz(U,G,card,{list:cuaca.suhu().map(q=>({...q,opsi:q.opsi.map(x=>q.j==='selisih'?L(`${x} derajat`,`${x} degrees`):DR(x))})),task:'suhu',basis:28,title:i=>L(`Suhu di bawah nol ${i+1} dari 4`,`Below zero ${i+1} of 4`),hint:q=>q.j==='terdingin'?L('Belum tepat. Di bawah nol, angka yang lebih besar berarti lebih dingin.','Not quite. Below zero, a bigger number means it is colder.'):petaH()[1],body:q=>para(QS[q.j](q)[0])+para(QS[q.j](q)[1],'margin:0;font-weight:900'),show:q=>ps.tampil(h=>{atur=termo(h,q.j==='terdingin'?0:q.a);},{ry:0,s:tl?0.92:0.9,r:1.0}),
        right:q=>{const a=q.j==='terdingin'?0:q.a,b=q.j==='selisih'?q.b:q.x,f=atur;K.tween(900,t=>f(a+(b-a)*t));},pos:()=>V(0,2.2,0.6),next:()=>{ps.hapus();q3.show();}});
      const NH={senin:L('Senin','Monday'),selasa:L('Selasa','Tuesday'),rabu:L('Rabu','Wednesday'),kamis:L('Kamis','Thursday'),jumat:L('Jumat','Friday')},HR=cuaca.HARI.map(x=>NH[x]);
      const MM=x=>kiri(x+' mm'),QJ={basah:L('Hari apa hujannya paling banyak?','Which day had the most rain?'),total:L('Berapa milimeter hujan selama lima hari itu?','How many millimetres of rain fell in the five days?'),kering:L('Berapa hari tidak turun hujan?','On how many days was there no rain?'),rata:L('Berapa rata-rata hujan setiap hari? Jumlahkan, lalu bagi 5.','What is the average for a day? Add them up, then divide by 5.')};
      const q3=quiz(U,G,card,{list:cuaca.hujan().map(q=>({...q,opsi:q.opsi.map(x=>q.j==='basah'?HR[x]:q.j==='kering'?L(`${x} hari`,`${x} days`):MM(x))})),task:'hujan',basis:28,title:i=>L(`Catatan hujan ${i+1} dari 4`,`Rain records ${i+1} of 4`),hint:()=>petaH()[2],body:q=>para(L('Setiap penakar menunjukkan hujan satu hari dalam milimeter.','Every gauge shows the rain of one day in millimetres.'))+para(QJ[q.j],'margin:0;font-weight:900'),show:q=>ps.tampil(h=>{const d=tl?0.6:0.8;box(5*d+0.1,0.06,0.6,krem,h,[0,0.05,-0.15]);const pl=grp(h,0,0.05,0.62);pl.rotation.x=-0.75;box(5*d+0.1,0.62,0.05,krem,pl,[0,0.3,-0.03]);q.h.forEach((v,i)=>{const o=grp(h,(i-2)*d,0.08,-0.15);T.takar(o,v/50,1.0);teks(pl,HR[i],d*0.96,tl?0.18:0.24,[(i-2)*d,0.46,0]);teks(pl,String(v),d*0.9,0.34,[(i-2)*d,0.18,0],null,'#1b5470');});},{ry:0,s:1,r:tl?1.5:1.9}),pos:()=>V(0,2,0.6),next:()=>wave(U,me)});
      p1();
    }
  },
  /* ---- storms and forecasts ---- */
  {
    id:'cua3',unit:'u48',no:135,says:badaiH,
    title:{id:'Siap Hadapi Cuaca',en:'Ready for Any Weather'},color:CO,shade:SH,icon:'stopwatch',
    blurb:{id:'Di pos cuaca: hitung jarak petir, urutkan kekuatan angin, dan pilih hari dari prakiraan cuaca',en:'At the weather station: work out how far away lightning is, put the winds in order and choose a day from the forecast'},time:245,max:372,
    goal:{id:'Langit mulai gelap! Hitung jarak badainya, kenali kekuatan angin, lalu pakai prakiraan cuaca untuk merencanakan kegiatan.',
          en:'The sky is getting dark! Work out how far away the storm is, judge the strength of the wind, then plan with the forecast.'},
    how:{id:'Bunyi guntur: 3 detik untuk 1 km · ketuk angin dari yang paling lemah · pilih hari yang memenuhi kedua syarat · salah mengurangi 15 poin',en:'Thunder: 3 seconds for every km · tap the winds from the weakest · choose the day that fits both conditions · a mistake costs 15 points'},
    build(G,R){
      const U=T.posCuaca(R),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Bu Guru: "Begitu mendengar guntur, kita masuk ke dalam rumah. Jangan berteduh di bawah pohon, ya."','Teacher: "As soon as we hear thunder, we go indoors. Never shelter under a tree."'));
      G.task('petir',L('Hitung 4 soal petir','Work out 4 lightning questions'),4,20);
      G.task('kencang',L('Urutkan 5 kekuatan angin','Put 5 winds in order'),5,14);
      G.task('rencana',L('Pilih hari untuk 4 rencana','Choose a day for 4 plans'),4,20);
      const card=U.card(''),{me}=orang(U),ps=pentas(U),kp=simpan(U);
      const KM=x=>kiri(x+' km'),DT=x=>L(`${x} detik`,`${x} seconds`),NG={dekat:L('Mendekat','Coming closer'),jauh:L('Menjauh','Moving away'),tetap:L('Diam di tempat','Staying still')};
      const QG={jarak:q=>[L(`Kita melihat kilat, lalu mendengar guntur ${q.k*3} detik kemudian.`,`We see a flash and hear the thunder ${q.k*3} seconds later.`),L('Kira-kira berapa jauh petirnya?','About how far away is the lightning?')],waktu:q=>[L(`Petir menyambar ${q.d} km dari pos cuaca.`,`Lightning strikes ${q.d} km from the weather station.`),L('Kira-kira berapa detik kemudian gunturnya terdengar?','About how many seconds later do we hear the thunder?')],
        gerak:q=>[L(`Tadi guntur terdengar ${q.a} detik setelah kilat. Sekarang ${q.b} detik setelah kilat.`,`Earlier the thunder came ${q.a} seconds after the flash. Now it comes ${q.b} seconds after it.`),L('Bagaimana gerak badainya?','How is the storm moving?')],tunggu:q=>[L(`Guntur terakhir terdengar pukul ${kiri(q.mulai)}. Aturannya: tunggu 30 menit di dalam rumah.`,`The last thunder was at ${kiri(q.mulai)}. The rule: wait indoors for 30 minutes.`),L('Pukul berapa boleh bermain di luar lagi?','When may we play outside again?')]};
      let kl=null;U.tick((dt,t)=>{if(kl){const k=t%2.6;kl.visible=k<0.75;}});
      const q1=quiz(U,G,card,{list:cuaca.petir().map(q=>({...q,opsi:q.opsi.map(x=>({jarak:KM,waktu:DT,gerak:y=>NG[y],tunggu:kiri}[q.j](x)))})),task:'petir',basis:28,title:i=>L(`Kilat dan guntur ${i+1} dari 4`,`Flash and thunder ${i+1} of 4`),hint:q=>q.j==='gerak'?L('Belum tepat. Makin sebentar jaraknya, makin dekat petirnya.','Not quite. The shorter the time between them, the closer the lightning.'):q.j==='tunggu'?L('Belum tepat. Tambahkan 30 menit pada jam guntur terakhir.','Not quite. Add 30 minutes to the time of the last thunder.'):badaiH()[0],body:q=>para(QG[q.j](q)[0])+para(QG[q.j](q)[1],'margin:0;font-weight:900'),
        show:()=>{kl=null;ps.tampil(h=>{rumah(h,[-0.62,0,0.25]);const o=grp(h,0.45,0.72,-0.1);gumpal(o,gelap,[[0,0.3,0.27],[-0.3,0.24,0.2],[0.3,0.25,0.2]]);gumpal(o,kelabu,[[0.05,0.52,0.2],[-0.18,0.46,0.16]]);kl=kilat(o,[0,-0.18,0.1],1.15);T.tree&&part(ell(0.24,0.05,0.16),m.leaf,h,[0.5,0.03,0]);},{s:1.35,r:1.25,ry:0});},pos:()=>V(0,2.1,0.6),next:()=>{kl=null;ps.hapus();p2();}});
      const NK={asap:L('Asap naik lurus','Smoke rises straight up'),daun:L('Daun bergoyang','Small leaves rustle'),bendera:L('Bendera berkibar','A flag flaps'),pohon:L('Pohon bergoyang','Big trees sway'),dahan:L('Dahan patah','Branches break')};
      const p2=()=>{card.title(L('Seberapa kuat anginnya?','How strong is the wind?'));card.set(para(L('Kita bisa mengenali kekuatan angin dari benda di sekitar.','We can tell how strong the wind is from the things around us.'))+para(L('Ketuk dari angin yang paling lemah sampai yang paling kuat.','Tap them from the weakest wind to the strongest.'),'margin:0;font-weight:900'));card.fold(false);urut(U,G,{ids:cuaca.KENCANG,nama:NK,model:KC,task:'kencang',color:CO,s:0.95,hint:()=>badaiH()[1],next:()=>p3(0)});};
      /* part 3: four boards, one for each day */
      const Q=cuaca.rencana(),NH=[L('Senin','Monday'),L('Selasa','Tuesday'),L('Rabu','Wednesday'),L('Kamis','Thursday')];
      const QR={piknik:L('Piknik: peluang hujan paling besar 20% dan angin paling kencang 15.','A picnic: the chance of rain is at most 20% and the wind at most 15.'),layang:L('Bermain layang-layang: angin 20 sampai 30 dan peluang hujan paling besar 20%.','Flying a kite: a wind of 20 to 30 and a chance of rain of at most 20%.'),jemur:L('Menjemur selimut: suhu paling sedikit 30 derajat dan peluang hujan paling besar 20%.','Drying blankets: at least 30 degrees and a chance of rain of at most 20%.'),tanam:L('Menanam pohon: peluang hujan paling sedikit 60% dan angin paling kencang 15.','Planting trees: a chance of rain of at least 60% and a wind of at most 15.'),lari:L('Lomba lari: suhu paling panas 25 derajat dan peluang hujan paling besar 20%.','A running race: at most 25 degrees and a chance of rain of at most 20%.')};
      const p3=n=>{kp.clear();if(n===4){wave(U,me);return;}const q=Q[n];let live=true;
        q.h.forEach((c,i)=>{const [x,z0,dy]=kisiL(i,4,tl),z=tl?z0+0.1:z0,g=kp.keep(put(U,new THREE.Group(),x,0,z)),W=tl?1.32:1.28,H=1.42,o=grp(g,0,0.06,0.1);o.rotation.x=tl?-0.75:-0.4;const al=box(W+0.1,H+0.08,0.06,new THREE.MeshStandardMaterial({color:0x2f6f93,roughness:0.6}),o,[0,H/2,-0.045]);box(W,H,0.02,m.white,o,[0,H/2,0],null,false);box(W,0.3,0.012,M(0xd8ecf6),o,[0,H-0.15,0.012],null,false);teks(o,NH[i],W*0.9,0.24,[0,H-0.15,0.025]);
          const s=grp(o,-W*0.27,0.32,0.06);s.scale.setScalar(0.85);TD[cuaca.tanda(c.h)](s);const xt=W*0.27,xi=W*0.03;[[c.t+'°',0.92],[c.h+'%',0.57],[String(c.a),0.22]].forEach(([t,y])=>teks(o,kiri(t),W*0.4,0.29,[xt,y,0.02]));
          part(cyl(0.022,0.17),m.red,o,[xi,0.95,0.02],null,false);part(ball(0.042),m.red,o,[xi,0.85,0.02],null,false);part(ell(0.045,0.065,0.02),airM,o,[xi,0.55,0.02],null,false);part(cone(0.036,0.07,14),airM,o,[xi,0.62,0.02],null,false);for(const [k,w] of [[0.05,0.13],[0,0.17],[-0.05,0.11]])box(w,0.02,0.01,papanM,o,[xi,0.22+k,0.02],null,false);touch(g,[W+0.1,1.4,1.15],[0,0.6,tl?-0.35:-0.1]);
          g.userData.tap=()=>{if(!live||!G.running)return;const w=V(x,1.7,z);if(i!==q.jawab){U.wrong(G,15,w);G.say(badaiH()[2]);U.hop(g,0.08,240);return;}live=false;K.sfx('pick');al.material.color.setHex(0x2f9e5b);U.hop(g,0.25);G.done('rencana',w);U.after(1600,()=>p3(n+1));};});
        card.title(L(`Pilih harinya ${n+1} dari 4`,`Choose the day ${n+1} of 4`));card.set(para(QR[q.id],'font-weight:900')+para(L('Termometer: suhu. Tetes: peluang hujan. Garis: kecepatan angin dalam km per jam.','Thermometer: temperature. Drop: chance of rain. Stripes: wind speed in km per hour.'))+para(L('Ketuk hari yang memenuhi kedua syarat.','Tap the day that fits both conditions.'),'margin:0'));card.fold(false);};
      q1.show();
    }
  }]
});
})();
