/* Episode pack: Unit "Ukur & Peluang" (ukr1-ukr3): ruler, scales and measuring jug; units and how to change them; picture graphs and chance.
   Needs tempat.js listed before it in index.json. Chance is only shown with marbles in a bowl: no dice, no cards, no prizes to win.
   Everything is picked at random by K.ukur, plain data without 3D, checked by test/ukur.mjs. */
(function(){
const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};
const lain=(b,a,n=2)=>[b,...shuffle([...new Set(a)].filter(x=>x>0&&x!==b)).slice(0,n)];

const ukur={
  // --- a pencil on a ruler of 12 cm; from the third round on it does not start at 0. The end of the pencil is then one of the wrong answers ---
  garis:()=>{const s=new Set();return [0,0,1,1].map(g=>{for(;;){const a=g?1+rnd(4):0,n=3+rnd(7);if(a+n>12||s.has(n))continue;s.add(n);return {a,n,opsi:g?[n,a+n,...lain(n,[n+1,n-1].filter(x=>x!==a+n),1).slice(1)]:lain(n,[n+1,n-1,n+2])};}});},
  // --- scales: weights in grams that add up to the thing; it takes 2 to 5 weights ---
  ANAK:[1000,500,200,100],
  keping:w=>ukur.ANAK.reduce((s,a)=>{const n=Math.floor(w/a);w-=n*a;return s+n;},0),
  BENDA:['semangka','labu','karung','ikan'],
  timbang:()=>{const s=new Set(),b=['ikan',...shuffle(ukur.BENDA.filter(x=>x!=='ikan'))];return [0,1,2].map(i=>{for(;;){const w=(i?11+rnd(17):3+rnd(7))*100,k=ukur.keping(w);if(k<2||k>5||s.has(w))continue;s.add(w);return {id:b[i],w,k};}});},
  // --- measuring jug: ten lines, each `step` ml ---
  gelas:()=>shuffle([20,25,50,100]).slice(0,3).map(step=>{const k=pick([3,4,6,7,8,9]);return {step,k,n:step*k,opsi:lain(step*k,[step*(k+1),step*(k-1),k*10])};}),
  // --- which unit fits? the wrong ones are far off, never "also possible" ---
  SATUAN:{pensil:['cm','km','l'],koin:['mm','m','km'],kota:['km','cm','g'],gajah:['ton','g','ml'],stroberi:['g','ton','km'],obat:['ml','l','m'],kolam:['l','ml','g']},
  satuan:()=>shuffle(Object.keys(ukur.SATUAN)).slice(0,5).map(id=>({id,opsi:ukur.SATUAN[id]})),
  // --- the staircase of lengths: one step down is ten times as many ---
  TANGGA:['km','hm','dam','m','dm','cm','mm'],
  tangga:()=>[1,2,-1,pick([3,-2])].map(d=>{const i=d>0?rnd(7-d):-d+rnd(7+d),j=i+d,n=2+rnd(8),k=10**Math.abs(d),[a,b]=d>0?[n,n*k]:[n*k,n];return {i,j,a,b,opsi:[b,b*10,b>=10?b/10:b*100]};}),
  // --- four bags, four ribbons: the same kind of size written in different ways. v is in 100 g or in 5 cm ---
  cara:(jenis,v,c)=>jenis==='berat'?(c===0?[v*100,'g']:c===1?[v/10,'kg']:[Math.floor(v/10),'kg',v%10*100,'g']):(c===0?[v*5,'cm']:c===1?[v/20,'m']:[Math.floor(v/20),'m',v%20*5,'cm']),
  urut:()=>['berat','panjang'].map(jenis=>{const u=jenis==='berat'?10:20;for(;;){const v=new Set();while(v.size<4)v.add(u-3+rnd(u+6));const a=[...v].sort((x,y)=>x-y),c=shuffle([0,1,2,0]);if(a.some((x,i)=>c[i]===2&&(x<u||x%u===0)))continue;
    // the biggest number may not simply be the heaviest thing
    const t=a.map((x,i)=>ukur.cara(jenis,x,c[i]));if(t[3][0]===Math.max(...t.map(x=>x[0])))continue;return {jenis,v:a,t};}}),
  // --- picture graph: one picture stands for `kunci` pieces of fruit ---
  BUAH:['apel','jeruk','pisang'],
  gambar:()=>shuffle([2,5,10]).map((kunci,i)=>{for(;;){const g=ukur.BUAH.map(()=>1+rnd(6)),jenis=['berapa','selisih','total'][i],[a,b]=shuffle([0,1,2]);if(new Set(g).size<3||jenis==='selisih'&&g[a]<=g[b])continue;
    const p=jenis==='berapa'?g[a]:jenis==='selisih'?g[a]-g[b]:g[0]+g[1]+g[2],n=p*kunci;if(jenis==='berapa'&&p<2)continue;return {kunci,g,jenis,a,b,n,opsi:lain(n,[p,n+kunci,n-kunci])};}}),
  // --- sure, maybe, never: [red, blue] marbles in the bowl; `w` is the colour that is asked for ---
  mungkin:()=>shuffle(['pasti','mustahil','mungkin','mungkin']).map(j=>{const w=rnd(2),a=j==='mustahil'?0:j==='pasti'?4+rnd(4):1+rnd(5),b=j==='pasti'?0:j==='mustahil'?4+rnd(4):1+rnd(5),isi=w?[b,a]:[a,b];return {j,w,isi,opsi:[j,...['pasti','mungkin','mustahil'].filter(x=>x!==j)]};}),
  // --- the best chance for red: the first bowl; it is not simply the bowl with the most red marbles (rounds 2 and 3) ---
  mangkuk:()=>[0,1,2].map(i=>{for(;;){const b=[0,1,2].map(()=>{const n=4+rnd(6);return [1+rnd(n-1),n];}).sort((x,y)=>y[0]/y[1]-x[0]/x[1]),p=b.map(x=>x[0]/x[1]);
    if(p[0]-p[1]<0.15||p[1]-p[2]<0.05||(i>0&&b[0][0]>=Math.max(b[1][0],b[2][0])))continue;return b;}})
};
K.ukur=ukur;
if(!K.kit||!K.tempat)return; // plain data only (tests)

const {P,m,PI,V}=K.kit,L=K.kit.L||((id)=>id),T=K.tempat,{box,part,ell,lathe,M}=K,esc=T.esc,X=T.mat;
const {put,grp,kid,me:player,wave,para,big,cyl,ball,cone,quiz,gone,panggung,simpan,urut,tunjuk}=T.alat;
const CO='#3b6cc4',SH='#264a8c',v3=(x,y,z)=>new THREE.Vector3(x,y,z),tall=()=>K.camera.aspect<0.9;
const steel=M(0xaab3bc,{rough:0.35}),kaca=M(0xcfeaf7,{opacity:0.35}),cair=M(0x3aa0e0,{opacity:0.85}),krem=M(0xf1dfbd),labu=M(0xe8842a),kulit=M(0x3f8f4a),kulitT=M(0x276b35),goni=M(0xc9a36a);
const ring=(g,r,t,mt,p,rot,arc=PI*2)=>part(new THREE.TorusGeometry(r,t,10,36,arc),mt,g,p,rot);
const keliling=(n,f)=>{for(let i=0;i<n;i++)f(i/n*PI*2,i);};
const angka=v=>v.toLocaleString(K.locale?K.locale():'id-ID',{maximumFractionDigits:2});
// numbers with units are always written from left to right: 1,5 kg
const kiri=t=>'\u2066'+t+'\u2069';
const nilai=t=>{let s='';for(let i=0;i<t.length;i+=2)s+=(s?' ':'')+angka(t[i])+' '+t[i+1];return kiri(s);};
// a small plate with a text on it
const tulisan=(g,t,w,h,p,rot,c='#17202b',px=0.62)=>{const W=Math.round(128*Math.max(1,w/h)),x=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:K.canvasTex(W,Math.round(W*h/w),(x,cw,ch)=>{x.direction='ltr';x.fillStyle=c;let s=ch*px;do{x.font=`900 ${s}px Nunito, sans-serif`;s-=2;}while(s>8&&x.measureText(t).width>cw*0.96);x.textAlign='center';x.textBaseline='middle';x.fillText(t,cw/2,ch*0.54);}),transparent:true}));x.position.set(...p);if(rot)x.rotation.set(...rot);g.add(x);return x;};

/* ---------- things ---------- */
const BD={
  semangka(g){part(ell(0.36,0.29,0.29,30,20),kulit,g,[0,0.29,0]);for(let i=0;i<6;i++){const t=ring(g,0.291,0.014,kulitT,[0,0.29,0],[i/6*PI,0,0]);t.scale.set(1.25,1,1);}},
  labu(g){keliling(9,a=>part(ell(0.15,0.25,0.15,18,14),labu,g,[Math.sin(a)*0.17,0.26,Math.cos(a)*0.17]));part(cyl(0.035,0.16,0.055,10),kulitT,g,[0,0.55,0],[0,0,0.2]);},
  karung(g){part(lathe([[0,0],[0.28,0.02],[0.33,0.22],[0.24,0.48],[0.12,0.56],[0.18,0.68],[0,0.66]],28),goni,g);ring(g,0.125,0.025,m.red,[0,0.56,0],[PI/2,0,0]);},
  ikan(g){const f=M(0x6fa3c4);part(ell(0.38,0.15,0.17,26,16),f,g,[0,0.17,0]);part(cone(0.17,0.26,4),f,g,[0.46,0.17,0],[PI/2,0,PI/2]);part(cone(0.09,0.17,4),f,g,[0.02,0.34,0],[0,0,-0.4]);}
};
const ST={
  pensil(g){const o=grp(g,0,0.35,0);o.rotation.z=0.45;part(cyl(0.08,0.95,0.08,6),m.yellow,o,null,[0,0,PI/2]);part(cone(0.08,0.2,6),krem,o,[0.575,0,0],[0,0,-PI/2]);part(cone(0.03,0.07,6),m.dark,o,[0.645,0,0],[0,0,-PI/2]);part(cyl(0.082,0.1),m.pink,o,[-0.52,0,0],[0,0,PI/2]);},
  koin(g){for(const [x,y,z] of [[-0.3,0.05,0.1],[-0.28,0.12,0.12],[-0.31,0.19,0.09]])part(cyl(0.24,0.06,0.24,36),m.gold,g,[x,y,z]);const o=grp(g,0.3,0.3,0);part(cyl(0.28,0.06,0.28,40),m.gold,o,null,[PI/2,0,0.3]);ring(o,0.22,0.015,m.yellow,[0,0,0.032]);},
  kota(g){for(const s of [-1,1])[[0.16,0.5],[0.14,0.75],[0.16,0.38]].forEach(([w,h],i)=>{const x=s*(0.62-i*0.02)+(i-1)*0.17;box(w,h,0.2,[m.blue,m.teal,m.orange][i],g,[x,h/2,-0.05]);for(let y=0.12;y<h-0.05;y+=0.14)box(w*0.6,0.06,0.01,m.yellow,g,[x,y,0.055],null,false);});box(0.75,0.02,0.2,m.dark,g,[0,0.02,0.15]);for(let i=0;i<4;i++)box(0.1,0.005,0.02,m.white,g,[-0.27+i*0.18,0.033,0.15],null,false);},
  gajah(g){part(ell(0.45,0.33,0.3),m.grey,g,[-0.05,0.56,0]);part(ball(0.23),m.grey,g,[0.45,0.7,0]);for(const x of [-0.3,0.18])for(const z of [-0.15,0.15])part(cyl(0.09,0.34),m.grey,g,[x,0.17,z]);for(const z of [-0.22,0.22])part(ell(0.05,0.2,0.16),m.grey,g,[0.38,0.7,z],[0,z*2,0]);part(cyl(0.06,0.42,0.035),m.grey,g,[0.67,0.48,0],[0,0,0.25]);},
  stroberi(g){for(const [x,z,s] of [[-0.24,0,1],[0.27,0.12,0.85]]){const o=grp(g,x,0.3*s,z);o.scale.setScalar(s);part(lathe([[0,-0.3],[0.1,-0.22],[0.22,0.02],[0.2,0.16],[0,0.2]],24),m.red,o);keliling(6,a=>part(ell(0.035,0.012,0.09,10,6),m.leaf,o,[Math.sin(a)*0.08,0.2,Math.cos(a)*0.08],[0.3,a,0]));for(let i=0;i<14;i++){const a=i*2.4,y=-0.16+(i%5)*0.07,r=0.13+(y+0.16)*0.33;part(ell(0.012,0.018,0.012,6,5),m.yellow,o,[Math.sin(a)*r,y,Math.cos(a)*r],null,false);}}},
  obat(g){part(cyl(0.2,0.55),M(0xa8602a,{opacity:0.9}),g,[-0.25,0.3,0]);part(cyl(0.12,0.14),m.white,g,[-0.25,0.65,0]);box(0.32,0.25,0.02,m.white,g,[-0.25,0.3,0.195],null,false);const o=grp(g,0.35,0.35,0.15);part(ell(0.17,0.06,0.12),steel,o);part(ell(0.15,0.02,0.1),m.red,o,[0,0.045,0],null,false);box(0.5,0.03,0.05,steel,o,[0.35,0.06,0],[0,0,0.2]);},
  kolam(g){box(1.4,0.16,1.0,X.stone,g,[0,0.08,0]);box(1.2,0.02,0.8,X.water,g,[0,0.165,0],null,false);for(const z of [-0.12,0.12]){part(cyl(0.02,0.4),steel,g,[0.55,0.32,z]);ring(g,0.08,0.02,steel,[0.63,0.52,z],null,PI);}const r=grp(g,-0.2,0.21,0.1);ring(r,0.15,0.055,m.red,null,[PI/2,0,0]);}
};
const kantong=c=>g=>{part(lathe([[0,0],[0.3,0.02],[0.34,0.24],[0.24,0.5],[0.1,0.57],[0.16,0.7],[0,0.68]],28),c,g);ring(g,0.105,0.025,m.dark,[0,0.57,0],[PI/2,0,0]);};
const pita=c=>g=>{const o=grp(g,-0.1,0.36,0);part(cyl(0.3,0.16,0.3,36),c,o,null,[PI/2,0,0]);part(cyl(0.1,0.18,0.1,24),m.white,o,null,[PI/2,0,0],false);ring(o,0.2,0.008,m.white,[0,0,0.082]);box(0.55,0.02,0.16,c,g,[0.22,0.07,0]);box(0.12,0.02,0.16,c,g,[0.53,0.1,0],[0,0,0.45]);};
const KT={berat:{a:kantong(m.red),b:kantong(m.blue),c:kantong(m.green),d:kantong(m.orange)},panjang:{a:pita(m.pink),b:pita(m.teal),c:pita(m.purple),d:pita(m.yellow)}};
const BU={
  apel(g){part(ell(0.17,0.155,0.17),m.red,g);part(cyl(0.012,0.09),m.woodD,g,[0,0.18,0]);part(ell(0.06,0.012,0.03,10,6),m.leaf,g,[0.06,0.19,0],[0,0,0.4],false);},
  jeruk(g){part(ball(0.165),m.orange,g);part(ell(0.06,0.012,0.035,10,6),m.leaf,g,[0.04,0.168,0],null,false);},
  pisang(g){const c=new THREE.CatmullRomCurve3([[-0.2,0.1,0],[-0.1,-0.03,0],[0.03,-0.06,0],[0.15,0.01,0],[0.2,0.12,0]].map(p=>v3(...p)));part(new THREE.TubeGeometry(c,18,0.055,12),X.banana,g);part(ball(0.055,12,8),X.banana,g,[-0.2,0.1,0]);part(cyl(0.022,0.08),m.woodD,g,[0.21,0.16,0],[0,0,-0.3]);}
};
// a glass bowl with r red and b blue marbles, all of them visible
const mangkuk=(g,r,b)=>{const n=r+b,isi=shuffle([...Array(r).fill(m.red),...Array(b).fill(m.blue)]);part(lathe([[0,0.02],[0.3,0.03],[0.46,0.2],[0.5,0.42],[0.47,0.42],[0.43,0.2],[0.28,0.06],[0,0.05]],40),kaca,g).renderOrder=2;ring(g,0.485,0.02,steel,[0,0.42,0],[PI/2,0,0]);
  const luar=Math.min(n,7);isi.forEach((c,i)=>{const a=i/luar*PI*2,l=i<luar;part(ball(0.115,20,14),c,g,l?[Math.sin(a)*0.28,0.27,Math.cos(a)*0.28]:[(i-luar-(n-luar-1)/2)*0.2,0.42,0.03]);});};

const ukir=()=>[L('Belum tepat. Lihat angka di kedua ujung pensil, lalu kurangkan.','Not quite. Look at the number at each end of the pencil, then subtract.'),L('Terlalu berat! Ingat, 1 kilogram sama dengan 1.000 gram.','Too heavy! Remember: 1 kilogram is 1,000 grams.'),L('Belum tepat. Hitung garisnya dari bawah, lalu kalikan.','Not quite. Count the lines from the bottom, then multiply.')];
const ubah=()=>[L('Belum tepat. Bayangkan ukuran benda itu yang sebenarnya.','Not quite. Picture how big it really is.'),L('Belum tepat. Turun satu anak tangga dikali 10, naik satu anak tangga dibagi 10.','Not quite. One step down: times 10. One step up: divided by 10.'),L('Belum tepat. Ubah dulu semuanya ke satuan yang sama.','Not quite. Change them all to the same unit first.')];
const peluang=()=>[L('Belum tepat. Satu gambar mewakili beberapa buah. Lihat kuncinya.','Not quite. One picture stands for several pieces of fruit. Look at the key.'),L('Belum tepat. Lihat warna kelereng yang ada di mangkuk.','Not quite. Look at the colours of the marbles in the bowl.'),L('Belum tepat. Bandingkan kelereng merah dengan jumlah semuanya.','Not quite. Compare the red marbles with all the marbles in the bowl.')];

K.addPack({
  units:[{id:'u29',premium:true,title:{id:'Ukur & Peluang',en:'Measuring & Chance'},color:CO,shade:SH}],
  episodes:[
  /* ---- measuring ---- */
  {
    id:'ukr1',unit:'u29',no:76,says:ukir,
    title:{id:'Ahli Ukur Cilik',en:'Young Measuring Expert'},color:CO,shade:SH,icon:'pencil',
    blurb:{id:'Di lab: ukur panjang pensil, seimbangkan timbangan, dan baca gelas ukur',en:'In the lab: measure pencils, balance the scales and read a measuring jug'},time:240,max:385,
    goal:{id:'Ilmuwan selalu mengukur dengan teliti! Ukur panjang pensil, buat timbangan seimbang, lalu baca isi gelas ukur.',
          en:'Scientists always measure with care! Find the length of the pencils, balance the scales, then read the measuring jug.'},
    how:{id:'Pilih panjang pensil · tekan anak timbangan sampai seimbang · pilih isi gelas ukur · salah mengurangi 15 poin',en:'Choose the length of the pencil · press weights until the scales balance · choose how much is in the jug · a mistake costs 15 points'},
    build(G,R){
      const U=T.lab(R),tl=tall();U.view(tl?2.4:3.4,0.5,1.9);
      G.say(L('Pak Guru: "Lihat angkanya baik-baik. Mengukur itu harus teliti!"','Teacher: "Look closely at the numbers. Measuring needs care!"'));
      G.task('garis',L('Ukur 4 pensil','Measure 4 pencils'),4,20);
      G.task('timbang',L('Timbang 3 benda','Weigh 3 things'),3,30);
      G.task('gelas',L('Baca 3 gelas ukur','Read 3 measuring jugs'),3,24);
      const card=U.card('');let phase='',now=null;const me=player(U,tl?-1.8:-2.9,-1.9,0.5);kid(U,'guruL',tl?1.8:2.9,-2.0,-0.5);
      const ganti=()=>{if(now)gone(U,now);return now=put(U,new THREE.Group(),0,0,0.6);};
      /* part 1: a ruler that leans towards the camera; s is one centimetre */
      const s=tl?0.33:0.44,cm=x=>(x-6)*s,WP=[m.yellow,m.red,m.green,m.blue];
      const mistar=(q,i)=>{const g=ganti(),o=grp(g,0,0.75,0);o.rotation.x=-0.75;box(12*s+0.4,0.85,0.06,krem,o);for(let c=0;c<=12;c++){box(0.022,0.24,0.01,m.dark,o,[cm(c),0.3,0.035],null,false);if(c<12)box(0.014,0.14,0.01,m.dark,o,[cm(c+0.5),0.35,0.035],null,false);tulisan(o,angka(c),0.34,0.34,[cm(c),-0.02,0.036],null,'#17202b',c>9&&tl?0.62:0.86);}
        const p=grp(o,0,0.62,0.09),l=q.n*s,x0=cm(q.a);part(cyl(0.1,l-0.3,0.1,6),WP[i],p,[x0+(l-0.3)/2,0,0],[0,0,PI/2]);part(cone(0.1,0.22,6),krem,p,[x0+l-0.19,0,0],[0,0,-PI/2]);part(cone(0.036,0.08,6),m.dark,p,[x0+l-0.04,0,0],[0,0,-PI/2]);
        for(const x of [x0,x0+l])box(0.012,0.4,0.012,m.red,o,[x,0.52,0.045],null,false);for(const a of [-1,1])box(0.1,0.6,0.1,m.woodD,g,[a*4.5*s,0.3,-0.25]);U.hop(g,0.12);};
      const q1=quiz(U,G,card,{list:ukur.garis().map(q=>({...q,opsi:q.opsi.map(x=>kiri(angka(x)+' cm'))})),task:'garis',basis:28,title:i=>L(`Panjang pensil ${i+1} dari 4`,`Length of the pencil ${i+1} of 4`),hint:()=>ukir()[0],body:()=>para(L('Berapa panjang pensil ini? Perhatikan dari mana pensil dimulai.','How long is this pencil? Look where the pencil starts.'),'margin:0'),show:mistar,pos:()=>V(0,1.9,0.6),next:()=>timbang()});
      /* part 2: scales; the beam tips to the heavier side */
      const ts=ukur.timbang();let n=0,isi=[],sum=0,lengan=null,piring=[],miring=0,beban=null;
      const NB={semangka:L('Semangka','Watermelon'),labu:L('Labu','Pumpkin'),karung:L('Sekarung beras','A bag of rice'),ikan:L('Ikan','Fish')},dx=tl?1.05:1.3;
      U.tick(dt=>{if(!lengan||phase!=='timbang'&&phase!=='pas')return;const w=ts[Math.min(n,2)].w,k=Math.max(-1,Math.min(1,(w-sum)/w*1.4))*0.2;miring+=(k-miring)*Math.min(1,dt*5);lengan.rotation.z=miring;piring.forEach((p,i)=>{const a=i?dx:-dx;p.position.set(Math.cos(miring)*a,1.35+Math.sin(miring)*a,0);});});
      const soal=()=>{const q=ts[n];card.set(big(NB[q.id]+': '+nilai([Math.floor(q.w/1000),'kg',q.w%1000,'g'].slice(q.w<1000?2:0,q.w%1000?4:2)),19)+para(L('Taruh anak timbangan sampai seimbang.','Put on weights until the scales balance.'),'margin:0 0 6px;text-align:center')+`<p dir="ltr" style="margin:0;text-align:center;font-weight:900;font-size:17px;min-height:22px">${isi.length?isi.map(x=>angka(x)+' g').join(' + '):'0 g'}</p><div class="opts">${ukur.ANAK.map(v=>`<button type="button" dir="ltr" data-w="${v}" style="flex-basis:42%;min-height:46px">+ ${v===1000?'1 kg':v+' g'}</button>`).join('')}</div>`);};
      function timbang(){phase='timbang';isi=[];sum=0;const g=ganti(),q=ts[n];box(0.9,0.1,0.6,m.woodD,g,[0,0.05,0]);part(cyl(0.06,1.35),steel,g,[0,0.72,0]);part(ball(0.09),m.gold,g,[0,1.42,0]);lengan=grp(g,0,1.35,0);box(dx*2+0.1,0.07,0.07,steel,lengan);miring=0.2;
        piring=[0,1].map(()=>{const p=grp(g);for(const a of [0.5,2.6,4.7])part(cyl(0.008,0.72),m.dark,p,[Math.sin(a)*0.22,-0.35,Math.cos(a)*0.22],[-Math.cos(a)*0.62,0,Math.sin(a)*0.62],false);part(cyl(0.55,0.05,0.42,36),m.gold,p,[0,-0.72,0]);return p;});
        const b=grp(piring[0],0,-0.69,0);BD[q.id](b);beban=grp(piring[1],0,-0.69,0);card.title(L(`Timbangan ${n+1} dari 3`,`The scales ${n+1} of 3`));soal();card.fold(false);}
      card.on(b=>{if(!b.dataset.w||phase!=='timbang'||!G.running)return;const v=+b.dataset.w,q=ts[n],w=V(0,2.3,0.6);isi.push(v);sum+=v;const i=isi.length-1,r={1000:0.17,500:0.14,200:0.11,100:0.085}[v],o=grp(beban,[-0.2,0.2,0,-0.2,0.2,0][i%6],0,[0.12,0.12,-0.18][i%3]*(i%6>2?-1:1)+(i>5?0.1:0));part(cyl(r,r*1.9),steel,o,[0,r*0.95,0]);part(cyl(r*0.4,r*0.5),steel,o,[0,r*2.1,0]);K.sfx('drop');soal();
        if(sum>q.w){phase='salah';U.wrong(G,15,w);G.say(ukir()[1]);U.after(1100,timbang);return;}if(sum<q.w)return;phase='pas';G.done('timbang',w);U.after(1900,()=>{n++;if(n<3)timbang();else{phase='';lengan=null;q3.show();}});});
      /* part 3: a jug with ten lines */
      const kendi=q=>{const g=ganti(),h=1.7,y=k=>0.12+k*h/11;part(cyl(0.62,0.06),m.white,g,[0,0.03,0]);part(cyl(0.5,y(q.k)-0.08,0.5,44),cair,g,[0,0.08+(y(q.k)-0.08)/2,0],null,false);const l=part(new THREE.CylinderGeometry(0.54,0.54,h+0.1,44,1,true),kaca,g,[0,h/2+0.1,0],null,false);l.renderOrder=2;ring(g,0.54,0.02,steel,[0,h+0.15,0],[PI/2,0,0]);ring(g,0.3,0.045,steel,[-0.62,h*0.55,0],[0,0,PI/2],PI);
        for(let k=1;k<=10;k++){const b=k%5?0.3:0.46;for(let j=0;j<5;j++){const a=(j-2)*b/2.6;box(b/4.4,0.02,0.012,m.dark,g,[Math.sin(a)*0.555,y(k),Math.cos(a)*0.555],[0,a,0],false);}if(k%5===0){box(0.8,0.28,0.02,m.white,g,[0.98,y(k),0.28],null,false);tulisan(g,angka(q.step*k)+' ml',0.75,0.25,[0.98,y(k),0.3],null,'#17202b',0.8);}}g.scale.setScalar(tl?1.05:1.15);U.hop(g,0.12);};
      const q3=quiz(U,G,card,{list:ukur.gelas().map(q=>({...q,opsi:q.opsi.map(x=>kiri(angka(x)+' ml'))})),task:'gelas',basis:28,title:i=>L(`Gelas ukur ${i+1} dari 3`,`Measuring jug ${i+1} of 3`),hint:()=>ukir()[2],body:q=>para(L(`Setiap garis berarti ${kiri(q.step+' ml')}.`,`Every line stands for ${kiri(q.step+' ml')}.`),'margin:0 0 4px;font-weight:900')+para(L('Berapa banyak air di dalam gelas ini?','How much water is in this jug?'),'margin:0'),show:kendi,pos:()=>V(0,2.2,0.6),next:()=>wave(U,me)});
      q1.show();
    }
  },
  /* ---- units ---- */
  {
    id:'ukr2',unit:'u29',no:77,says:ubah,
    title:{id:'Tangga Satuan',en:'The Staircase of Units'},color:CO,shade:SH,icon:'star-badge',
    blurb:{id:'Di halaman: pilih satuan yang cocok, naik turun tangga satuan, dan urutkan ukuran',en:'In the playground: choose the right unit, go up and down the staircase of units and put sizes in order'},time:230,max:375,
    goal:{id:'Pensil diukur dengan sentimeter, lalu jarak antarkota? Pilih satuan yang cocok, naik turun tangga satuan, lalu urutkan ukurannya.',
          en:'A pencil is measured in centimetres, so what about the way to another city? Choose the right unit, climb the staircase, then put sizes in order.'},
    how:{id:'Pilih satuan yang cocok · pilih hasil mengubah satuan · ketuk dari yang paling kecil · salah mengurangi 15 poin',en:'Choose the unit that fits · choose the changed number · tap from the smallest · a mistake costs 15 points'},
    build(G,R){
      const U=T.halaman(R),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Bu Guru: "Satu meter dan seratus sentimeter itu sama panjang!"','Teacher: "One metre and one hundred centimetres are exactly the same length!"'));
      G.task('satuan',L('Pilih 5 satuan','Choose 5 units'),5,14);
      G.task('tangga',L('Ubah 4 ukuran','Change 4 sizes'),4,22);
      G.task('urut',L('Urutkan 2 kelompok','Put 2 groups in order'),8,9);
      const card=U.card('');let now=null;const me=player(U,tl?-1.8:-2.9,-1.9,0.5);kid(U,'guruP',tl?1.8:2.9,-2.0,-0.5);
      const NS={mm:L('Milimeter (mm)','Millimetres (mm)'),cm:L('Sentimeter (cm)','Centimetres (cm)'),m:L('Meter (m)','Metres (m)'),km:L('Kilometer (km)','Kilometres (km)'),g:L('Gram (g)','Grams (g)'),ton:L('Ton (t)','Tonnes (t)'),ml:L('Mililiter (ml)','Millilitres (ml)'),l:L('Liter (l)','Litres (l)')};
      const QS={pensil:L('Panjang sebatang pensil','The length of a pencil'),koin:L('Tebal sekeping koin','The thickness of a coin'),kota:L('Jarak dari kota ke kota','The way from city to city'),gajah:L('Berat seekor gajah','The weight of an elephant'),stroberi:L('Berat sebutir stroberi','The weight of a strawberry'),obat:L('Obat dalam satu sendok','The medicine in a spoon'),kolam:L('Air di kolam renang','The water in a swimming pool')};
      const q1=quiz(U,G,card,{list:ukur.satuan().map(q=>({id:q.id,opsi:q.opsi.map(x=>NS[x])})),task:'satuan',title:i=>L(`Satuan yang cocok ${i+1} dari 5`,`The right unit ${i+1} of 5`),hint:()=>ubah()[0],body:q=>big(QS[q.id],19)+para(L('Satuan mana yang paling cocok?','Which unit fits best?'),'margin:0'),show:q=>{if(now)gone(U,now);now=panggung(U,0,0.6,1.05);const h=grp(now,0,0.08,0,-0.25);ST[q.id](h);h.scale.setScalar(1.25);U.hop(h,0.2);},pos:()=>V(0,2,0.6),next:()=>{gone(U,now);now=null;bangun();q2.show();}});
      /* part 2: seven steps, km at the top; a ball goes from one unit to the other */
      const kp=simpan(U),w=tl?0.63:0.86,sx=i=>(i-3)*w,sy=i=>0.24*(7-i);let bola=null,tangga=[];
      function bangun(){const g=kp.keep(put(U,new THREE.Group(),0,0,0.5));tangga=ukur.TANGGA.map((u,i)=>{const mt=M([0xd7262e,0xe98a2c,0xf3c33c,0x3d9a62,0x2f8f8a,0x2f6ea8,0x7a55a8][i]);box(w-0.02,sy(i),0.95,mt,g,[sx(i),sy(i)/2,0]);const p=box(w*0.8,0.3,0.03,m.white,g,[sx(i),0.3,0.62],[-0.45,0,0]);tulisan(p,u,w*0.74,0.25,[0,0,0.02],null,'#17202b',0.8);return p;});bola=kp.keep(put(U,new THREE.Group(),sx(0),sy(0)+0.17,0.5));part(ball(0.17),m.red,bola);ring(bola,0.171,0.012,m.white,null,[0.4,0,0]);}
      const teks=q=>kiri(`${angka(q.a)} ${ukur.TANGGA[q.i]} = … ${ukur.TANGGA[q.j]}`);
      const q2=quiz(U,G,card,{list:ukur.tangga().map(q=>({...q,opsi:q.opsi.map(angka)})),task:'tangga',basis:28,title:i=>L(`Tangga satuan ${i+1} dari 4`,`The staircase ${i+1} of 4`),hint:()=>ubah()[1],body:q=>big(teks(q),23)+para(L('Turun satu anak tangga: × 10. Naik satu anak tangga: : 10.','One step down: × 10. One step up: ÷ 10.'),'margin:0;text-align:center'),
        show:q=>{tangga.forEach((p,i)=>{p.scale.setScalar(i===q.i||i===q.j?1.22:1);p.position.y=i===q.i||i===q.j?0.36:0.3;});bola.position.set(sx(q.i),sy(q.i)+0.17,0.5);U.hop(bola,0.3);},
        right:q=>{const d=Math.sign(q.j-q.i);let i=q.i;const maju=()=>{if(i===q.j||!U.alive())return;const a=bola.position.clone(),b=v3(sx(i+d),sy(i+d)+0.17,0.5);i+=d;K.sfx('tick');K.tween(330,k=>{bola.position.lerpVectors(a,b,k);bola.position.y+=Math.sin(k*PI)*0.35;}).then(maju);};maju();card.set(big(kiri(`${angka(q.a)} ${ukur.TANGGA[q.i]} = ${angka(q.b)} ${ukur.TANGGA[q.j]}`),23));},
        pos:()=>V(0,2.2,0.5),gap:2300,next:()=>{kp.clear();p3(0);}});
      const us=ukur.urut();
      function p3(i){if(i===2){wave(U,me);return;}const q=us[i];card.title(L(`Urutkan ukuran ${i+1} dari 2`,`Put the sizes in order ${i+1} of 2`));card.set(para(q.jenis==='berat'?L('Ketuk kantong dari yang paling ringan sampai yang paling berat.','Tap the bags from the lightest to the heaviest.'):L('Ketuk pita dari yang paling pendek sampai yang paling panjang.','Tap the ribbons from the shortest to the longest.'))+para(L('Ingat: 1 kg = 1.000 g dan 1 m = 100 cm.','Remember: 1 kg = 1,000 g and 1 m = 100 cm.'),'margin:0;font-weight:900'));card.fold(false);
        // the colours are mixed, so that they do not give the order away
        const w=shuffle(['a','b','c','d']),nama={};w.forEach((id,j)=>{nama[id]=nilai(q.t[j]);});urut(U,G,{ids:w,nama,model:KT[q.jenis],task:'urut',hint:()=>ubah()[2],color:CO,next:()=>p3(i+1)});}
      q1.show();
    }
  },
  /* ---- graphs and chance ---- */
  {
    id:'ukr3',unit:'u29',no:78,says:peluang,
    title:{id:'Grafik dan Peluang',en:'Graphs and Chance'},color:CO,shade:SH,icon:'gem',
    blurb:{id:'Di pasar: baca grafik gambar, tebak pasti atau mungkin, dan cari peluang terbesar',en:'At the market: read picture graphs, decide what is sure or possible and find the best chance'},time:220,max:360,
    goal:{id:'Gambar bisa bercerita tentang angka! Baca grafiknya, tentukan mana yang pasti dan mana yang mungkin, lalu cari peluang terbesar.',
          en:'Pictures can tell a story about numbers! Read the graph, decide what is sure and what is possible, then find the best chance.'},
    how:{id:'Pilih jawaban dari grafik · pilih pasti, mungkin, atau tidak mungkin · ketuk mangkuk dengan peluang terbesar · salah mengurangi 15 poin',en:'Choose the answer from the graph · choose sure, possible or impossible · tap the bowl with the best chance · a mistake costs 15 points'},
    build(G,R){
      const U=T.pasar(R),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Pak Guru: "Peluang itu bisa dihitung, bukan cuma ditebak!"','Teacher: "You can work out a chance, you do not have to guess!"'));
      G.task('gambar',L('Baca 3 grafik','Read 3 graphs'),3,28);
      G.task('mungkin',L('Jawab 4 kemungkinan','Decide 4 times what can happen'),4,17);
      G.task('mangkuk',L('Cari 3 peluang terbesar','Find the best chance 3 times'),3,25);
      const card=U.card('');let now=null;const me=player(U,tl?-1.8:-2.9,-1.9,0.5);kid(U,'guruL',tl?1.8:2.9,-2.0,-0.5);
      const NB=[L('Apel','Apples'),L('Jeruk','Oranges'),L('Pisang','Bananas')],NK=[L('apel','apples'),L('jeruk','oranges'),L('pisang','bananas')],kp=simpan(U),d=tl?0.5:0.66;
      /* part 1: three shelves, one row for each fruit */
      const grafik=q=>{kp.clear();const g=kp.keep(put(U,new THREE.Group(),0,0,0.2)),x0=tl?-1.05:-1.5,lb=tl?3.9:5.2;box(lb,2.2,0.08,m.white,g,[0.1,1.27,-0.22]);box(lb+0.12,0.08,0.14,m.woodD,g,[0.1,2.39,-0.2]);for(const s of [-1,1])box(0.08,2.42,0.14,m.woodD,g,[0.1+s*lb/2,1.21,-0.2]);
        q.g.forEach((n,r)=>{const y=1.82-r*0.6;box(lb,0.04,0.4,m.wood,g,[0.1,y-0.2,0]);kp.keep(U.tag(grp(g,x0-(tl?0.45:0.6),y+0.12,0.1),NB[r],{dy:0,color:CO}));for(let i=0;i<n;i++){const o=grp(g,x0+0.15+i*d,y,0.05);BU[ukur.BUAH[r]](o);o.visible=false;U.after(60*(i+r*3),()=>{o.visible=true;U.hop(o,0.08,200);});}});};
      const QG={berapa:q=>L(`Berapa jumlah ${NK[q.a]}?`,`How many ${NK[q.a]} are there?`),selisih:q=>L(`Berapa selisih ${NK[q.a]} dan ${NK[q.b]}?`,`What is the difference between ${NK[q.a]} and ${NK[q.b]}?`),total:()=>L('Berapa jumlah semua buah?','How many pieces of fruit are there altogether?')};
      const q1=quiz(U,G,card,{list:ukur.gambar().map(q=>({...q,opsi:q.opsi.map(angka)})),task:'gambar',basis:28,title:i=>L(`Grafik gambar ${i+1} dari 3`,`Picture graph ${i+1} of 3`),hint:()=>peluang()[0],body:q=>big(L(`Kunci: 1 gambar = ${q.kunci} buah`,`Key: 1 picture = ${q.kunci} pieces`),17)+para(QG[q.jenis](q),'margin:0;text-align:center'),show:grafik,pos:()=>V(0,2.3,0.6),next:()=>{kp.clear();q2.show();}});
      const NJ={pasti:L('Pasti terjadi','It is sure to happen'),mungkin:L('Mungkin terjadi','It might happen'),mustahil:L('Tidak mungkin terjadi','It cannot happen')};
      const q2=quiz(U,G,card,{list:ukur.mungkin().map(q=>({...q,opsi:q.opsi.map(x=>NJ[x])})),task:'mungkin',title:i=>L(`Apa yang bisa terjadi? ${i+1} dari 4`,`What can happen? ${i+1} of 4`),hint:()=>peluang()[1],body:q=>para(q.w?L('Kamu mengambil satu kelereng dengan mata tertutup. Apakah warnanya biru?','You take one marble with your eyes closed. Will it be blue?'):L('Kamu mengambil satu kelereng dengan mata tertutup. Apakah warnanya merah?','You take one marble with your eyes closed. Will it be red?'),'margin:0'),show:q=>{if(now)gone(U,now);now=panggung(U,0,0.6,1.05);const h=grp(now,0,0.08,0);mangkuk(h,...q.isi);h.scale.setScalar(1.75);U.hop(h,0.15);},pos:()=>V(0,2,0.6),next:()=>{gone(U,now);now=null;q3.show();}});
      const bs=ukur.mangkuk(),MM={},NM={};bs.forEach((b,i)=>b.forEach(([r,n],j)=>{const id=`m${i}${j}`;MM[id]=g=>mangkuk(g,r,n-r);NM[id]=L(`${r} merah dari ${n}`,`${r} red out of ${n}`);}));
      const q3=tunjuk(U,G,card,{list:bs.map((b,i)=>({ids:[0,1,2].map(j=>`m${i}${j}`)})),model:MM,nama:NM,task:'mangkuk',color:CO,s:1.1,title:i=>L(`Peluang terbesar ${i+1} dari 3`,`The best chance ${i+1} of 3`),hint:()=>peluang()[2],body:()=>para(L('Kamu ingin mengambil kelereng merah dengan mata tertutup. Ketuk mangkuk dengan peluang terbesar.','You want to take a red marble with your eyes closed. Tap the bowl with the best chance.'),'margin:0'),next:()=>wave(U,me)});
      q1.show();
    }
  }]
});
})();
