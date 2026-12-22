/* Episode pack: Unit "Energi & Mesin" (ene1-ene3): electric circuits, sources of energy, simple machines.
   Needs tempat.js listed before it in index.json. Nothing in it belongs to one country: it is the same in every language.
   Everything is picked at random by K.listrik, plain data without 3D, checked by test/listrik.mjs. */
(function(){
const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};
const tiga=(id,all)=>[id,...shuffle(all.filter(x=>x!==id)).slice(0,2)];

const listrik={
  // --- what lets electricity through ---
  HANTAR:['paku','koin','kunci','foil','sendok'],SEKAT:['karet','sedotan','stik','kelereng','kain'],
  benda:()=>shuffle([...shuffle(listrik.HANTAR).slice(0,4),...shuffle(listrik.SEKAT).slice(0,4)]),
  // --- wires on a grid; sides are 0 north, 1 east, 2 south, 3 west. A tile is 'I' (0-2) or 'L' (0-1), turned r quarter turns clockwise ---
  D:[[0,-1],[1,0],[0,1],[-1,0]],
  sisi:(t,r)=>(t==='I'?[0,2]:[0,1]).map(s=>(s+r)%4),
  // follow the current from the left of row `masuk`; solved when it leaves on the right in row `keluar`
  alir(p,rot){let x=0,y=p.masuk,dari=3;const lewat=[];
    for(let n=0;n<99;n++){const i=y*p.w+x,t=p.ubin[i];if(!t)return {lewat,nyala:false};const s=listrik.sisi(t,rot[i]);if(!s.includes(dari))return {lewat,nyala:false};lewat.push(i);const ke=s.find(k=>k!==dari);
      if(ke===1&&x===p.w-1)return {lewat,nyala:y===p.keluar};x+=listrik.D[ke][0];y+=listrik.D[ke][1];if(x<0||y<0||x>=p.w||y>=p.h)return {lewat,nyala:false};dari=(ke+2)%4;}
    return {lewat,nyala:false};},
  kabel(w,h,min){for(;;){const masuk=rnd(h),jalan=[[0,masuk]],ada=new Set([jalan[0]+'']);let ok=true;
    for(let n=0;n<40;n++){const [x,y]=jalan[jalan.length-1];if(x===w-1&&(jalan.length>=min||rnd(2)))break;const d=shuffle(listrik.D).map(([a,b])=>[x+a,y+b]).filter(([a,b])=>a>=0&&b>=0&&a<w&&b<h&&!ada.has(a+','+b));if(!d.length){ok=false;break;}jalan.push(d[0]);ada.add(d[0]+'');}
    const [ax,ay]=jalan[jalan.length-1];if(!ok||ax!==w-1||jalan.length<min||jalan.length>w*h-1)continue;
    const ubin=Array(w*h).fill(null),benar=Array(w*h).fill(0),awal=Array(w*h).fill(0);
    jalan.forEach(([x,y],i)=>{const a=i?listrik.D.findIndex(d=>x+d[0]===jalan[i-1][0]&&y+d[1]===jalan[i-1][1]):3,b=i<jalan.length-1?listrik.D.findIndex(d=>x+d[0]===jalan[i+1][0]&&y+d[1]===jalan[i+1][1]):1,k=y*w+x,t=(a+b)%2?'L':'I';ubin[k]=t;benar[k]=[0,1,2,3].find(r=>{const s=listrik.sisi(t,r);return s.includes(a)&&s.includes(b);});});
    for(let k=0;k<w*h;k++){if(!ubin[k]&&rnd(3))ubin[k]=pick(['I','L']);awal[k]=rnd(4);}
    const p={w,h,masuk,keluar:ay,ubin,benar,jalan:jalan.map(([x,y])=>y*w+x)};
    // most of the wires on the way must be turned first
    if(p.jalan.filter(k=>!listrik.sama(ubin[k],awal[k],benar[k])).length<Math.ceil(jalan.length*0.6)||listrik.alir(p,awal).nyala)continue;return {...p,awal};}},
  sama:(t,a,b)=>t==='I'?a%2===b%2:a===b,
  papan:()=>[listrik.kabel(4,3,5),listrik.kabel(5,3,7),listrik.kabel(5,4,9)],
  AMAN:['basah','kelupas','tumpuk','layang','petir'],
  aman:()=>shuffle(listrik.AMAN).slice(0,4),
  // --- energy changes: from, to ---
  BENTUK:['listrik','cahaya','gerak','panas','makanan'],
  UBAH:{lampu:['listrik','cahaya'],kipas:['listrik','gerak'],setrika:['listrik','panas'],panel:['cahaya','listrik'],kincir:['gerak','listrik'],sepeda:['makanan','gerak']},
  ubah:()=>shuffle(Object.keys(listrik.UBAH)).slice(0,5).map(id=>{const b=listrik.UBAH[id],semua=Object.values(listrik.UBAH).filter(x=>x+''!==b+'');return {id,opsi:[b,[b[1],b[0]],pick(semua.filter(x=>x+''!==b[1]+','+b[0]))]};}),
  BARU:['matahari','angin','air','bumi','biogas'],HABIS:['batubara','minyak','gas'],
  sumber:()=>shuffle([...shuffle(listrik.BARU).slice(0,4),...listrik.HABIS]),
  // --- the town needs exactly `butuh`; the sun gives nothing at night and the wind nothing when it is calm ---
  PLT:['surya','angin','air','bumi','biogas'],
  kota:()=>[['siang','kencang'],['malam','kencang'],['siang','tenang']].map(([hari,angin],no)=>{for(;;){const daya=shuffle([2,3,4,5,6,7,8,9]).slice(0,5),on=listrik.PLT.map((p,i)=>p==='surya'&&hari==='malam'||p==='angin'&&angin==='tenang'?0:daya[i]),n=2+(no>0&&rnd(2)?1:0),butuh=shuffle(on.filter(Boolean)).slice(0,n).reduce((a,b)=>a+b,0);
    const cara=listrik.pas(on,butuh);if(cara.length!==1||on.includes(butuh))continue;return {hari,angin,daya,on,butuh,jawab:cara[0]};}}),
  // every set of running plants that gives exactly `butuh`
  pas:(on,butuh)=>Array.from({length:32},(_,b)=>on.map((_,i)=>i).filter(i=>b>>i&1)).filter(s=>s.length&&s.every(i=>on[i])&&s.reduce((a,i)=>a+on[i],0)===butuh),
  // --- simple machines ---
  MESIN:['pengungkit','miring','katrol','roda'],
  JENIS:{gunting:'pengungkit',linggis:'pengungkit',papan:'miring',tangga:'miring',sumur:'katrol',bendera:'katrol',gerobak:'roda'},
  jenis:()=>shuffle(Object.keys(listrik.JENIS)).slice(0,5).map(id=>({id,opsi:tiga(listrik.JENIS[id],listrik.MESIN)})),
  // a seesaw: weight times distance is the same on both sides; [weight, place 1-4]
  JARAK:4,jungkat:()=>[1,1,2].map((n,no)=>{for(;;){const kiri=shuffle([1,2,3,4]).slice(0,n).map(d=>[1+rnd(no?6:4),d]),berat=1+rnd(6),t=kiri.reduce((s,[w,d])=>s+w*d,0),d=t/berat;if(d!==Math.floor(d)||d>4||kiri.some(([w,q])=>w===berat&&n===1&&q===d))continue;return {kiri,berat,tempat:d};}}),
  CARA:['landai','tuas','katrol','roda'],
  cara:()=>shuffle(listrik.CARA).slice(0,3)
};
K.listrik=listrik;
if(!K.kit||!K.tempat)return; // plain data only (tests)

const {P,m,PI,V}=K.kit,L=K.kit.L||((id)=>id),T=K.tempat,{box,part,ell,lathe,M}=K,esc=T.esc,X=T.mat;
const {put,grp,kid,me:player,wave,para,big,touch,cyl,ball,cone,quiz,gone}=T.alat;
const CO='#c07a00',SH='#8a5700',v3=(x,y,z)=>new THREE.Vector3(x,y,z),no=o=>{o.traverse(c=>{c.raycast=()=>{};});return o;};
const tall=()=>K.camera.aspect<0.9;
const glow=(c,o=1)=>new THREE.MeshBasicMaterial({color:c,toneMapped:false,transparent:o<1,opacity:o,depthWrite:o===1,side:THREE.DoubleSide});
const steel=M(0xaab3bc,{rough:0.35}),batuM=M(0x3a3d42),bening=M(0xe6f0f4,{opacity:0.5}),panelM=M(0x27477f,{rough:0.3}),krem=M(0xf1dfbd);
const strong=t=>`<p style="margin:0;font-weight:900;color:${SH}">${esc(t)}</p>`;

/* ---------- small things for the circuit ---------- */
const ITEM={
  paku(g){const p=grp(g,0,0.07,0);part(cyl(0.04,0.7),steel,p,null,[0,0,PI/2]);part(cyl(0.11,0.04),steel,p,[-0.36,0,0],[0,0,PI/2]);part(cone(0.04,0.14),steel,p,[0.42,0,0],[0,0,-PI/2]);},
  koin(g){part(cyl(0.3,0.07,0.3,36),m.gold,g,[0,0.05,0]);part(new THREE.TorusGeometry(0.24,0.015,6,30),m.yellow,g,[0,0.09,0],[PI/2,0,0],false);},
  kunci(g){const p=grp(g,0,0.06,0);part(new THREE.TorusGeometry(0.15,0.045,10,26),steel,p,[-0.25,0,0],[PI/2,0,0]);box(0.5,0.06,0.07,steel,p,[0.14,0,0]);for(const x of [0.24,0.36])box(0.06,0.06,0.13,steel,p,[x,0,0.09]);},
  foil(g){part(cyl(0.13,0.75),steel,g,[0,0.14,-0.05],[0,0,PI/2]);box(0.7,0.015,0.35,M(0xd9dfe4,{rough:0.3}),g,[0,0.02,0.2]);},
  sendok(g){box(0.5,0.03,0.07,steel,g,[0.15,0.06,0]);part(ell(0.17,0.045,0.12),steel,g,[-0.24,0.06,0]);},
  karet(g){box(0.3,0.17,0.26,m.pink,g,[-0.14,0.09,0]);box(0.3,0.19,0.28,m.blue,g,[0.14,0.095,0]);},
  sedotan(g){for(const [z,r,c] of [[-0.08,0.12,m.red],[0.1,-0.1,m.teal]])part(cyl(0.045,0.85),c,g,[0,0.06,z],[0,r,PI/2]);},
  stik(g){for(const [z,r] of [[-0.09,0.15],[0.1,-0.1]]){const p=grp(g,0,0.04,z,r);box(0.6,0.04,0.13,m.wood,p);for(const s of [-1,1])part(cyl(0.065,0.04),m.wood,p,[s*0.3,0,0]);}},
  kelereng(g){[[-0.18,0.06,m.blue],[0.18,0.08,m.green],[0,-0.17,m.red]].forEach(([x,z,c])=>{part(ball(0.14),m.glass,g,[x,0.14,z]);part(ell(0.04,0.1,0.06),c,g,[x,0.14,z],[0.5,0,0.4],false);});},
  kain(g){for(let i=0;i<3;i++)box(0.6-i*0.04,0.06,0.42-i*0.04,i%2?m.white:m.purple,g,[0,0.04+i*0.06,0],[0,i*0.12,0]);}
};
const bohlam=(g,s=1)=>{const o=grp(g),k=M(0xe9e4d2);o.scale.setScalar(s);part(cyl(0.12,0.2),m.metal,o,[0,0.1,0]);part(cyl(0.2,0.05),m.dark,o,[0,0.025,0]);part(ell(0.24,0.27,0.24),k,o,[0,0.42,0]);const h=part(ball(0.42,24,16),glow(0xffe36b,0.28),o,[0,0.42,0],null,false);h.visible=false;
  o.userData.on=v=>{k.color.setHex(v?0xffd93b:0xe9e4d2);k.emissive.setHex(v?0xc88a00:0);h.visible=v;};return o;};
const baterai=(g,s=1)=>{const o=grp(g);o.scale.setScalar(s);part(cyl(0.17,0.62),m.dark,o,[-0.06,0.18,0],[0,0,PI/2]);part(cyl(0.172,0.2),m.orange,o,[0.16,0.18,0],[0,0,PI/2]);part(cyl(0.06,0.06),steel,o,[0.29,0.18,0],[0,0,PI/2]);return o;};
const kawat=(g,pts,mt=m.red,r=0.03)=>{for(let i=1;i<pts.length;i++){const a=v3(...pts[i-1]),b=v3(...pts[i]),l=a.distanceTo(b),c=part(cyl(r,l,r,10),mt,g,a.clone().add(b).multiplyScalar(0.5).toArray());c.quaternion.setFromUnitVectors(v3(0,1,0),b.clone().sub(a).normalize());part(ball(r,10,8),mt,g,pts[i]);}};
const panggung=(U,x=0,z=0.6,r=0.95)=>{const g=put(U,new THREE.Group(),x,0,z);part(cyl(r,0.08,r,44),m.white,g,[0,0.04,0]);return g;};
const rumah=(g,x,z,w,h,mt,win)=>{const o=grp(g,x,0,z);box(w,h,0.6,mt,o,[0,h/2,0]);box(w+0.08,0.06,0.68,m.woodD,o,[0,h+0.03,0]);for(let r=0;r<Math.floor(h/0.34);r++)for(let c=0;c<Math.floor(w/0.28);c++)box(0.15,0.18,0.02,win,o,[-w/2+0.2+c*0.27,0.24+r*0.34,0.31],null,false);return o;};
/* power plants, about 1 high; `putar` turns */
const PLT={
  surya(g){for(const x of [-0.27,0.27]){const p=grp(g,x,0.42,0);p.rotation.x=0.7;box(0.5,0.05,0.75,panelM,p);for(let i=0;i<3;i++)box(0.5,0.055,0.015,m.white,p,[0,0,-0.19+i*0.19],null,false);box(0.015,0.055,0.75,m.white,p,[0,0,0],null,false);part(cyl(0.035,0.4),m.metal,g,[x,0.2,0]);}},
  angin(g){part(cyl(0.035,1.05,0.06),m.white,g,[0,0.52,0]);const r=grp(g,0,1.05,0.1);part(ball(0.07),m.grey,r);for(let i=0;i<3;i++){const b=grp(r);b.rotation.z=i*PI*2/3;part(ell(0.05,0.27,0.015),m.white,b,[0,0.3,0]);}g.userData.putar=r;},
  air(g){box(1.0,0.75,0.2,X.stone,g,[0,0.37,-0.1]);for(const x of [-0.25,0.25]){box(0.2,0.6,0.04,m.aqua,g,[x,0.35,0.03],null,false);part(ell(0.16,0.05,0.1),m.white,g,[x,0.05,0.14],null,false);}box(1.05,0.05,0.5,X.water,g,[0,0.03,0.3],null,false);},
  bumi(g){part(lathe([[0,0],[0.42,0],[0.27,0.35],[0.24,0.6],[0.29,0.8],[0.25,0.8],[0.2,0.6],[0,0.55]],32),m.white,g,[-0.1,0,0]);for(const [x,y,r] of [[-0.1,0.95,0.17],[0.03,1.1,0.14],[-0.18,1.15,0.12]])part(ball(r,14,10),glow(0xffffff,0.7),g,[x,y,0],null,false);part(cyl(0.05,0.8),m.red,g,[0.42,0.12,0.1],[PI/2,0,0]);},
  biogas(g){part(new THREE.SphereGeometry(0.42,28,14,0,PI*2,0,PI/2),m.green,g,[-0.05,0.25,0]);part(cyl(0.44,0.25),m.wood,g,[-0.05,0.12,0]);part(cyl(0.04,0.5),m.yellow,g,[0.5,0.25,0]);part(cone(0.07,0.16,12),glow(0x5aa9ff),g,[0.5,0.57,0],null,false);}
};

const arus=()=>[L('Belum menyala. Benda itu tidak menghantarkan listrik. Cari yang terbuat dari logam.','No light yet. That does not let electricity through. Look for something made of metal.'),L('Coba putar kabel yang bergerak-gerak.','Try turning the wire that is bouncing.'),L('Itu berbahaya! Pilih cara yang menjauhkanmu dari sengatan listrik.','That is dangerous! Choose what keeps you away from an electric shock.')];
const daya=()=>[L('Belum tepat. Energi apa yang masuk, dan energi apa yang keluar?','Not quite. Which energy goes in, and which energy comes out?'),L('Itu diambil dari dalam bumi dan bisa habis. Cari yang selalu tersedia lagi.','That is dug out of the ground and can run out. Look for what always comes back.'),L('Dayanya masih kurang. Tambah pembangkit lain.','That is not enough power yet. Add another power plant.'),L('Dayanya berlebih. Coba susunan yang lain.','That is too much power. Try another combination.'),L('Panel surya tidak menghasilkan listrik di malam hari.','Solar panels make no electricity at night.'),L('Tidak ada angin, jadi kincirnya tidak berputar.','There is no wind, so the turbine does not turn.')];
const mesin=()=>[L('Belum tepat. Perhatikan bagian yang bergerak: ada tumpuan, bidang miring, tali, atau roda?','Not quite. Look at the part that moves: is there a pivot, a slope, a rope or a wheel?'),L('Belum seimbang. Kalikan berat dengan jaraknya, lalu samakan kedua sisi.','Not balanced yet. Multiply the weight by its distance and make both sides equal.'),L('Belum tepat. Mesin sederhana membuat kerja terasa lebih mudah.','Not quite. A simple machine makes the work feel easier.')];

K.addPack({
  units:[{id:'u19',premium:true,title:{id:'Energi & Mesin',en:'Energy & Machines'},color:CO,shade:SH}],
  episodes:[
  /* ---- circuits ---- */
  {
    id:'ene1',unit:'u19',no:46,says:arus,
    title:{id:'Rangkaian Listrik',en:'Electric Circuits'},color:CO,shade:SH,icon:'toggle',
    blurb:{id:'Di lab: cari benda yang menghantarkan listrik, sambung kabel ke lampu, dan pakai listrik dengan aman',en:'In the lab: find what lets electricity through, wire up a lamp and use electricity safely'},time:230,max:380,
    goal:{id:'Ayo nyalakan lampunya! Cari benda yang menghantarkan listrik, putar kabel sampai arusnya tersambung, lalu pilih cara yang aman.',
          en:'Let us switch on the light! Find what lets electricity through, turn the wires until the current gets there, then choose what is safe.'},
    how:{id:'Ketuk benda yang menghantarkan listrik · ketuk kabel untuk memutarnya · pilih cara yang aman · salah mengurangi 15 poin',en:'Tap what lets electricity through · tap a wire to turn it · choose what is safe · a mistake costs 15 points'},
    build(G,R){
      const U=T.lab(R),tl=tall();U.view(3.7,0.7,2.2);const v=K.view,phi0=v.phi;
      G.say(L('Bu Guru: "Listrik hanya mengalir kalau rangkaiannya tersambung. Kita pakai baterai kecil supaya aman!"','Teacher: "Electricity only flows when the circuit is closed. We use a small battery to stay safe!"'));
      G.task('hantar',L('Cari 4 benda penghantar listrik','Find 4 things that conduct electricity'),4,15);
      G.task('kabel',L('Sambungkan 3 rangkaian','Connect 3 circuits'),3,40);
      G.task('aman',L('Pilih 4 cara yang aman','Choose 4 safe ways'),4,15);
      const card=U.card('');let phase='',n=0,now=null;const stuff=[],keep=o=>{stuff.push(o);return o;},clear=()=>stuff.splice(0).forEach(o=>{if(o.el)o.remove();else gone(U,o);});
      const me=player(U,-3.9,-1.6,0.6),guru=kid(U,'guruP',4,-1.7,-0.7);
      /* part 1: a circuit with a gap */
      const NB={paku:L('Paku besi','Iron nail'),koin:L('Uang logam','Coin'),kunci:L('Anak kunci','Key'),foil:L('Kertas aluminium','Aluminium foil'),sendok:L('Sendok logam','Metal spoon'),karet:L('Karet penghapus','Rubber'),sedotan:L('Sedotan plastik','Plastic straws'),stik:L('Stik es krim','Wooden sticks'),kelereng:L('Kelereng kaca','Glass marbles'),kain:L('Kain','Cloth')};
      let lamp=null,busy=false;
      function p1(){phase='hantar';const c=keep(put(U,new THREE.Group(),0,0,-1.45));box(3.4,0.5,1.35,m.wood,c,[0,0.25,0]);box(3.5,0.06,1.45,m.white,c,[0,0.53,0]);const b=grp(c,-1.0,0.56,-0.25);baterai(b,1.15);lamp=grp(c,1.0,0.56,-0.25);const bl=bohlam(lamp,1.35);lamp.userData.on=bl.userData.on;
        kawat(c,[[-0.66,0.72,-0.25],[0,0.62,-0.4],[0.72,0.6,-0.25]]);kawat(c,[[-1.42,0.72,-0.25],[-1.5,0.6,0.2],[-1.2,0.6,0.42],[-0.42,0.6,0.42]],m.blue);kawat(c,[[1.28,0.6,-0.25],[1.5,0.6,0.1],[1.2,0.6,0.42],[0.42,0.6,0.42]],m.blue);for(const s of [-1,1])part(ball(0.07),m.gold,c,[s*0.42,0.62,0.42]);
        listrik.benda().forEach((id,i)=>{const g=keep(tl?put(U,new THREE.Group(),-2.45+(i%3)*2.45+(i>5?1.22:0),0.02,0.15+Math.floor(i/3)*1.6):put(U,new THREE.Group(),-3.0+(i%4)*2.0,0.02,i<4?0.4:2.1));ITEM[id](g);g.scale.setScalar(1.2);g.rotation.y=0.25;touch(g,[1.3,0.8,1.0],[0,0.3,0]);
          const tg=keep(U.tag(g,NB[id],{dy:!tl&&i%2?-0.3:-0.05,below:true,color:CO}));g.userData.tap=()=>coba(id,g,tg);});
        card.title(L('Penghantar listrik','Electric conductors'));card.set(para(L('Ada celah di rangkaian ini. Ketuk 4 benda yang bisa membuat lampunya menyala.','There is a gap in this circuit. Tap the 4 things that can make the lamp light up.'),'margin:0'));card.fold(false);}
      function coba(id,g,tg){if(!G.running||phase!=='hantar'||busy||g.userData.set)return;const p=g.position,w=V(p.x,1.2,p.z);if(!listrik.HANTAR.includes(id)){U.wrong(G,15,w);G.say(arus()[0]);U.hop(g,0.08,240);return;}
        busy=true;g.userData.set=true;tg.remove();const a=p.clone(),b=v3(0,0.57,-1.03);K.sfx('pick');K.tween(550,k=>{p.lerpVectors(a,b,k);p.y+=Math.sin(k*PI)*0.8;g.scale.setScalar(1.2);g.rotation.y=0.25*(1-k);}).then(()=>{if(!U.alive())return;lamp.userData.on(true);G.done('hantar',V(1,2,-1.4));n++;});
        U.after(1500,()=>{lamp.userData.on(false);gone(U,g);busy=false;if(n===4){phase='';clear();n=0;p2();}});}
      /* part 2: turn the wires */
      const S=1.0,ps=listrik.papan();let p=null,rot=null,tiles=[],flash=-1,bd=null,lp=null;const LIT=[M(0xf2a900),M(0x8c98a6)];LIT[0].emissive.setHex(0x8a5a00);
      const cx=x=>(x-(p.w-1)/2)*S,cz=y=>(y-(p.h-1)/2)*S+0.35;
      function warna(){const r=listrik.alir(p,rot),s=new Set(r.lewat);tiles.forEach((g,i)=>{if(g)g.userData.w.forEach(o=>{o.material=s.has(i)?LIT[0]:LIT[1];});});lp.userData.on(r.nyala);return r.nyala;}
      function p2(){phase='kabel';clear();tiles=[];flash=-1;me.visible=guru.visible=false;v.phi=tl?0.5:0.62;p=ps[n];rot=p.awal.slice();
        bd=keep(put(U,new THREE.Group(),0,0,0));box(p.w*S+0.2,0.08,p.h*S+0.2,m.woodD,bd,[0,0.04,cz((p.h-1)/2)]);
        const b=grp(bd,cx(0)-S*0.98,0.02,cz(p.masuk));baterai(b,1.15);kawat(b,[[0.3,0.2,0],[0.5,0.2,0]],LIT[0],0.05);lp=grp(bd,cx(p.w-1)+S*0.95,0,cz(p.keluar));lp.userData.on=bohlam(lp,1.35).userData.on;kawat(lp,[[-0.42,0.2,0],[-0.15,0.2,0]],LIT[1],0.05);
        {const x0=cx(0)-S*0.98,x1=cx(p.w-1)+S*0.95,zf=cz(p.h-1)+S*0.5+0.32,z0=cz(p.masuk),z1=cz(p.keluar);kawat(bd,[[x0-0.36,0.2,z0],[x0-0.58,0.06,z0],[x0-0.58,0.06,zf],[x1+0.42,0.06,zf],[x1+0.42,0.06,z1],[x1+0.15,0.1,z1]],m.blue,0.04);} // the way back to the battery: only a closed loop lets the electricity flow
        for(let i=0;i<p.w*p.h;i++){const g=keep(put(U,new THREE.Group(),cx(i%p.w),0.08,cz(Math.floor(i/p.w))));box(S-0.06,0.07,S-0.06,p.ubin[i]?m.white:X.stone,g,[0,0.035,0],null,false);if(!p.ubin[i]){tiles.push(null);continue;}
          const q=grp(g,0,0.13,0),w=[];for(const s of p.ubin[i]==='I'?[0,2]:[0,1])w.push(part(cyl(0.075,S*0.5,0.075,14),LIT[1],q,[listrik.D[s][0]*S*0.25,0,listrik.D[s][1]*S*0.25],s%2?[0,0,PI/2]:[PI/2,0,0]));w.push(part(ball(0.078),LIT[1],q));q.rotation.y=-rot[i]*PI/2;g.userData.q=q;g.userData.w=w;touch(g,[S*0.96,0.4,S*0.96],[0,0.15,0]);g.userData.tap=()=>putar(i);tiles.push(g);}
        warna();card.title(L(`Rangkaian ${n+1} dari 3`,`Circuit ${n+1} of 3`));card.set(para(L('Ketuk kabel untuk memutarnya. Sambungkan baterai dengan lampu!','Tap a wire to turn it. Connect the battery to the lamp!'))+`<div class="opts"><button type="button" data-h="1">${esc(L('Petunjuk (−15)','Hint (−15)'))}</button></div>`);card.fold(false);}
      let turning=false;
      function putar(i){if(!G.running||phase!=='kabel'||turning)return;turning=true;flash=-1;K.sfx('pick');const q=tiles[i].userData.q,a=-rot[i]*PI/2;rot[i]=(rot[i]+1)%4;K.tween(170,k=>{q.rotation.y=a-PI/2*k;}).then(()=>{turning=false;if(!U.alive()||phase!=='kabel'||!warna())return;
        phase='';G.done('kabel',V(lp.position.x,1.6,lp.position.z));n++;U.after(1900,()=>{if(n<3)p2();else{clear();tiles=[];v.phi=phi0;me.visible=guru.visible=true;me.position.set(tl?-1.9:-2.8,0,-1.2);guru.position.set(tl?1.9:2.8,0,-1.3);q3.show();}});});}
      U.tick((dt,t)=>tiles.forEach((g,i)=>{if(g)g.userData.q.position.y=0.13+(i===flash?Math.abs(Math.sin(t*6))*0.3:0);}));
      card.on(b=>{if(phase!=='kabel'||!b.dataset.h||!G.running||flash>=0||turning)return;U.wrong(G,15,V(0,1.4,0.3));flash=p.jalan.find(k=>!listrik.sama(p.ubin[k],rot[k],p.benar[k]));if(flash==null)flash=-1;G.say(arus()[1]);});
      /* part 3 */
      const AM={basah:[L('Tanganmu basah setelah cuci tangan. Kamu ingin mencabut colokan. Apa yang kamu lakukan?','Your hands are wet from washing. You want to pull out a plug. What do you do?'),L('Mengeringkan tangan dulu','Dry your hands first'),L('Langsung mencabutnya','Pull it out at once'),L('Menarik kabelnya','Pull on the cable')],
        kelupas:[L('Kabel kipas angin terkelupas. Apa yang kamu lakukan?','The cable of the fan is damaged. What do you do?'),L('Menjauh dan memberi tahu orang dewasa','Stay away and tell a grown-up'),L('Memegang kabelnya','Hold the cable'),L('Tetap memakainya','Keep on using it')],
        tumpuk:[L('Satu stopkontak sudah penuh dengan banyak colokan. Apa yang sebaiknya dilakukan?','One socket is already full of plugs. What should you do?'),L('Mencabut yang tidak dipakai','Unplug what is not in use'),L('Menambah satu lagi','Add one more'),L('Menutupinya dengan kain','Cover it with a cloth')],
        layang:[L('Layang-layangmu tersangkut di kabel listrik. Apa yang kamu lakukan?','Your kite is caught in a power line. What do you do?'),L('Membiarkannya dan memberi tahu orang dewasa','Leave it and tell a grown-up'),L('Mengambilnya dengan galah','Get it down with a pole'),L('Memanjat tiangnya','Climb the pole')],
        petir:[L('Kamu bermain di lapangan, lalu petir menyambar-nyambar. Apa yang kamu lakukan?','You are playing in a field and there is lightning. What do you do?'),L('Masuk ke dalam rumah','Go inside a house'),L('Berteduh di bawah pohon','Shelter under a tree'),L('Tetap bermain','Keep on playing')]};
      const BA={basah(g){box(0.8,0.95,0.08,m.white,g,[0,0.7,-0.1]);box(0.95,0.06,0.3,m.woodD,g,[0,0.06,-0.05]);for(const x of [-0.12,0.12])part(cyl(0.05,0.03),m.dark,g,[x,0.75,-0.05],[PI/2,0,0],false);for(const [x,y] of [[-0.55,0.9],[0.55,0.7],[-0.5,0.45],[0.5,1.15]]){part(ball(0.08),m.aqua,g,[x,y,0.1]);part(cone(0.075,0.15,14),m.aqua,g,[x,y+0.09,0.1]);}},
        kelupas(g){kawat(g,[[-0.85,0.12,0.2],[-0.4,0.12,-0.15],[-0.15,0.12,0]],m.dark,0.07);kawat(g,[[0.15,0.12,0],[0.4,0.12,0.15],[0.85,0.12,-0.2]],m.dark,0.07);for(const z of [-0.045,0,0.045])part(cyl(0.02,0.34),m.orange,g,[0,0.12+z*0.5,z],[0,0,PI/2]);const s=grp(g,0,0.55,0);for(const [x,y,r] of [[0.05,0.2,-0.5],[0,0,0.7],[0.05,-0.18,-0.5]])box(0.09,0.28,0.04,glow(0xffcf2e),s,[x,y,0],[0,0,r],false);},
        tumpuk(g){box(1.2,0.16,0.42,m.white,g,[0,0.08,0]);[m.dark,m.red,m.blue,m.dark].forEach((c,i)=>{const x=-0.42+i*0.28;box(0.2,0.26,0.24,c,g,[x,0.29,0]);kawat(g,[[x,0.42,0],[x*1.4,0.75,-0.1-i%2*0.2],[x*2,0.4,-0.45],[x*2.1,0.05,-0.6]],c,0.03);});box(0.2,0.24,0.22,m.green,g,[-0.14,0.55,0]);},
        layang(g){for(const s of [-1,1]){part(cyl(0.05,1.6),m.woodD,g,[s*0.8,0.8,-0.1]);box(0.5,0.06,0.06,m.woodD,g,[s*0.8,1.45,-0.1],[0,PI/2,0]);}for(const z of [-0.28,0.08])kawat(g,[[-0.8,1.48,z],[0,1.36,z],[0.8,1.48,z]],m.dark,0.015);const k=grp(g,0.1,1.2,0.14);box(0.5,0.5,0.02,m.red,k,null,[0,0,PI/4]);box(0.36,0.36,0.025,m.yellow,k,null,[0,0,PI/4],false);kawat(g,[[0.1,0.85,0.14],[0.2,0.5,0.2],[0.05,0.2,0.25]],m.blue,0.015);},
        petir(g){for(const [x,y,r] of [[0,1.35,0.42],[-0.45,1.25,0.3],[0.45,1.28,0.32]])part(ell(r*1.1,r*0.8,r),M(0x6f7a88),g,[x,y,0]);for(const [x,y,r] of [[0.08,0.85,-0.45],[0,0.55,0.6],[0.06,0.22,-0.45]])box(0.13,0.45,0.05,glow(0xffe14d),g,[x,y,0.05],[0,0,r],false);}};
      const q3=quiz(U,G,card,{list:listrik.aman().map(id=>({id,opsi:AM[id].slice(1)})),task:'aman',title:i=>L(`Aman dari listrik ${i+1} dari 4`,`Electric safety ${i+1} of 4`),hint:()=>arus()[2],body:q=>para(AM[q.id][0],'margin:0'),
        show:q=>{if(now)gone(U,now);now=panggung(U,0,0.6,1.1);const h=grp(now,0,0.08,0);BA[q.id](h);h.scale.setScalar(1.1);U.hop(h,0.2);},pos:()=>V(0,2.1,0.6),next:()=>wave(U,me)});
      p1();
    }
  },
  /* ---- sources of energy ---- */
  {
    id:'ene2',unit:'u19',no:47,says:daya,
    title:{id:'Sumber Energi',en:'Where Energy Comes From'},color:CO,shade:SH,icon:'star',
    blurb:{id:'Di taman: ikuti perubahan energi, cari yang terbarukan, lalu terangi seluruh kota',en:'In the park: follow how energy changes, find what is renewable, then light up a whole town'},time:230,max:400,
    goal:{id:'Energi tidak hilang, hanya berubah bentuk! Tebak perubahannya, cari sumber energi yang tidak habis, lalu pilih pembangkit yang pas untuk kota.',
          en:'Energy never disappears, it only changes its form! Guess the change, find the sources that do not run out, then choose the right power plants for the town.'},
    how:{id:'Pilih perubahan energinya · ketuk sumber energi terbarukan · pilih pembangkit yang jumlah dayanya pas · salah mengurangi 15 poin',en:'Choose how the energy changes · tap the renewable sources · choose power plants that add up exactly · a mistake costs 15 points'},
    build(G,R){
      const U=T.taman(R),tl=tall();U.view(tl?2.7:3.6,0.6,2.1);const v=K.view;
      G.say(L('Pak Guru: "Matahari, angin, dan air selalu ada. Kalau kita memakainya, udara tetap bersih!"','Teacher: "The sun, the wind and water are always there. If we use them, the air stays clean!"'));
      G.task('ubah',L('Tebak 5 perubahan energi','Guess 5 energy changes'),5,16);
      G.task('baru',L('Cari 4 energi terbarukan','Find 4 renewable sources'),4,15);
      G.task('kota',L('Terangi kota 3 kali','Light up the town 3 times'),3,40);
      const card=U.card('');let phase='',n=0,now=null;const stuff=[],keep=o=>{stuff.push(o);return o;},clear=()=>stuff.splice(0).forEach(o=>{if(o.el)o.remove();else gone(U,o);});
      const me=player(U,tl?-1.9:-2.9,-1.1,0.5),guru=kid(U,'guruL',tl?1.9:2.9,-1.2,-0.5);
      /* part 1 */
      const NE={listrik:L('Energi listrik','Electrical energy'),cahaya:L('Energi cahaya','Light energy'),gerak:L('Energi gerak','Movement energy'),panas:L('Energi panas','Heat energy'),makanan:L('Energi dari makanan','Energy from food')},NQ={lampu:L('Lampu belajar yang menyala','A desk lamp that is on'),kipas:L('Kipas angin yang berputar','A fan that is turning'),setrika:L('Setrika yang sedang dipakai','An iron that is in use'),panel:L('Panel surya di atap','A solar panel on the roof'),kincir:L('Kincir angin pembangkit listrik','A wind turbine'),sepeda:L('Anak yang mengayuh sepeda','A child riding a bicycle')};
      const roda=(g,x,y,r)=>{const o=grp(g,x,y,0);part(new THREE.TorusGeometry(r,0.035,10,34),m.dark,o);for(let i=0;i<4;i++)box(0.012,r*2,0.012,m.grey,o,null,[0,0,i*PI/4],false);part(cyl(0.04,0.08),m.metal,o,null,[PI/2,0,0]);return o;};
      const spin=[];U.tick(dt=>{for(const [o,s] of spin)o.rotation.z-=dt*s;});
      const BE={lampu(g){part(cyl(0.32,0.07),m.red,g,[0,0.04,0]);box(0.06,0.75,0.06,m.metal,g,[-0.1,0.42,0],[0,0,0.25]);box(0.06,0.6,0.06,m.metal,g,[0.02,0.98,0],[0,0,-0.75]);const h=grp(g,0.32,1.12,0);h.rotation.z=0.5;part(cyl(0.1,0.32,0.27),m.red,h);part(cyl(0.22,0.02,0.24),glow(0xffe36b),h,[0,-0.16,0],null,false);part(new THREE.CylinderGeometry(0.24,0.5,0.75,30,1,true),glow(0xffe88a,0.25),h,[0,-0.55,0],null,false);},
        kipas(g){part(cyl(0.34,0.07),m.teal,g,[0,0.04,0]);part(cyl(0.045,0.75),m.metal,g,[0,0.4,0]);const r=grp(g,0,0.95,0.12);for(let i=0;i<4;i++){const b=grp(r);b.rotation.z=i*PI/2;part(ell(0.13,0.2,0.02),m.aqua,b,[0.04,0.24,0]);}part(ball(0.08),m.teal,r);part(new THREE.TorusGeometry(0.5,0.025,10,40),m.metal,g,[0,0.95,0.12]);box(0.2,0.2,0.25,m.teal,g,[0,0.95,-0.08]);spin.push([r,9]);},
        setrika(g){const s=new THREE.Shape();s.moveTo(-0.5,-0.3);s.lineTo(0.1,-0.3);s.quadraticCurveTo(0.45,-0.22,0.62,0);s.quadraticCurveTo(0.45,0.22,0.1,0.3);s.lineTo(-0.5,0.3);s.closePath();box(1.7,0.12,0.9,m.white,g,[0,0.3,0]);for(const x of [-0.6,0.6])box(0.07,0.26,0.6,m.metal,g,[x,0.13,0]);part(new THREE.ExtrudeGeometry(s,{depth:0.06,bevelEnabled:false}),steel,g,[0,0.37,0],[-PI/2,0,0]);const b=part(new THREE.ExtrudeGeometry(s,{depth:0.2,bevelEnabled:false}),m.blue,g,[-0.03,0.43,0],[-PI/2,0,0]);b.scale.set(0.9,0.9,1);box(0.6,0.07,0.12,m.dark,g,[-0.1,0.86,0]);for(const x of [-0.35,0.15])box(0.07,0.22,0.1,m.dark,g,[x,0.74,0]);for(let i=0;i<3;i++)part(ell(0.035,0.13,0.035),glow(0xff8a5a,0.65),g,[0.75+i*0.12,0.65+i%2*0.12,0],[0,0,0.3],false);},
        panel(g){box(1.5,0.6,1.0,X.cream,g,[0,0.3,0]);const s=grp(g,0,0.78,0.12);s.rotation.x=0.55;box(1.7,0.08,1.2,X.roof,s);box(1.2,0.06,0.8,panelM,s,[0,0.07,0]);for(let i=0;i<4;i++)box(0.015,0.065,0.8,m.white,s,[-0.36+i*0.24,0.072,0],null,false);for(const z of [-0.13,0.13])box(1.2,0.065,0.015,m.white,s,[0,0.072,z],null,false);part(ball(0.2),glow(0xffc93a),g,[0.75,1.6,-0.3],null,false);},
        kincir(g){PLT.angin(g);g.children.forEach(c=>{});spin.push([g.userData.putar,2.4]);},
        sepeda(g){spin.push([roda(g,-0.48,0.32,0.3),5],[roda(g,0.48,0.32,0.3),5]);for(const [x,y,l,r] of [[-0.24,0.32,0.5,PI/2],[-0.17,0.53,0.5,-0.35],[0.13,0.52,0.6,-0.75],[0.02,0.74,0.62,PI/2],[-0.33,0.52,0.5,-0.6],[0.4,0.6,0.62,0.28]])part(cyl(0.028,l),m.red,g,[x,y,0],[0,0,r]);part(ell(0.15,0.04,0.09),m.dark,g,[-0.27,0.83,0]);part(cyl(0.025,0.42),m.dark,g,[0.31,0.95,0],[PI/2,0,0]);}};
      const panah=([a,b])=>`${NE[a]} → ${NE[b].toLowerCase()}`;
      const q1=quiz(U,G,card,{list:listrik.ubah().map(q=>({id:q.id,opsi:q.opsi.map(panah)})),task:'ubah',title:i=>L(`Perubahan energi ${i+1} dari 5`,`Energy change ${i+1} of 5`),hint:()=>daya()[0],body:q=>big(NQ[q.id],17)+para(L('Energi apa berubah menjadi apa?','Which energy changes into which?'),'margin:0;text-align:center'),
        show:q=>{if(now)gone(U,now);spin.length=0;now=panggung(U,0,0.6,1.1);const h=grp(now,0,0.08,0),k=grp(h);BE[q.id](k);h.rotation.y=-0.25;h.scale.setScalar(1.15);U.hop(h,0.2);},pos:()=>V(0,2.1,0.6),next:()=>{gone(U,now);now=null;spin.length=0;p2();}});
      /* part 2 */
      const NS={matahari:L('Matahari','Sunlight'),angin:L('Angin','Wind'),air:L('Aliran air','Flowing water'),bumi:L('Panas bumi','Heat from the Earth'),biogas:L('Biogas','Biogas'),batubara:L('Batu bara','Coal'),minyak:L('Minyak bumi','Oil'),gas:L('Gas alam','Natural gas')};
      const BS={matahari(g){part(ball(0.3),glow(0xffc93a),g,[0,0.5,0],null,false);for(let i=0;i<10;i++){const a=i/10*PI*2;box(0.06,0.17,0.06,glow(0xffa61f),g,[Math.sin(a)*0.45,0.5+Math.cos(a)*0.45,0],[0,0,-a],false);}},
        angin(g){PLT.angin(g);g.scale.multiplyScalar(0.95);spin.push([g.userData.putar,3]);},air(g){PLT.air(g);},bumi(g){PLT.bumi(g);},biogas(g){PLT.biogas(g);},
        batubara(g){for(const [x,y,z,s] of [[-0.22,0.17,0,0.22],[0.2,0.19,0.05,0.24],[0,0.17,0.3,0.2],[0.02,0.46,0.06,0.21]])part(new THREE.IcosahedronGeometry(s,0),batuM,g,[x,y,z],[x*3,z*5,0.4]);},
        minyak(g){part(cyl(0.3,0.75),m.dark,g,[0,0.38,0]);for(const y of [0.03,0.27,0.5,0.74])part(new THREE.TorusGeometry(0.3,0.022,8,34),m.grey,g,[0,y,0],[PI/2,0,0],false);part(ball(0.09),m.orange,g,[0,0.36,0.27]);part(cone(0.085,0.18,14),m.orange,g,[0,0.46,0.27]);},
        gas(g){part(cyl(0.27,0.5),m.green,g,[0,0.35,0]);for(const y of [0.1,0.6])part(ell(0.27,0.12,0.27),m.green,g,[0,y,0]);part(new THREE.TorusGeometry(0.15,0.025,8,24),m.metal,g,[0,0.8,0],[PI/2,0,0]);part(cyl(0.05,0.16),m.metal,g,[0,0.76,0]);part(cyl(0.22,0.05),m.dark,g,[0,0.03,0]);}};
      function p2(){phase='baru';const mx=tl?0.93:1.8;me.position.set(-mx,0,-2);guru.position.set(mx,0,-2);listrik.sumber().forEach((id,i)=>{const g=keep(tl?put(U,new THREE.Group(),-1.85+(i%3)*1.85+(i>5?1.85:0),0,-0.55+Math.floor(i/3)*1.65):put(U,new THREE.Group(),i<4?-2.7+i*1.8:-1.8+(i-4)*1.8,0,i<4?-0.35:1.7)),h=grp(g);BS[id](h);g.userData.h=h;touch(g,[1.25,1.2,1.0],[0,0.5,0]);const tg=keep(U.tag(grp(g,0,0,0.4),NS[id],{dy:0,below:true,color:CO}));g.userData.tap=()=>cari(id,g,tg);});
        card.title(L('Energi terbarukan','Renewable energy'));card.set(para(L('Ketuk 4 sumber energi yang tidak akan habis.','Tap the 4 sources of energy that will not run out.'),'margin:0'));card.fold(false);}
      function cari(id,g,tg){if(!G.running||phase!=='baru'||g.userData.set)return;const w=V(g.position.x,1.6,g.position.z);if(!listrik.BARU.includes(id)){U.wrong(G,15,w);G.say(daya()[1]);U.hop(g,0.08,240);return;}
        g.userData.set=true;U.hop(g,0.35);tg.el.style.background='#dff5e6';tg.el.style.setProperty('--c','#2f9e5b');G.done('baru',w);n++;if(n===4){phase='';U.after(1700,()=>{clear();spin.length=0;n=0;p3();});}}
      /* part 3: choose the plants */
      const NP={surya:L('Surya','Solar'),angin:L('Angin','Wind'),air:L('Air','Hydro'),bumi:L('Panas bumi','Geothermal'),biogas:L('Biogas','Biogas')},ks=listrik.kota(),win=M(0x5b6470);let on=new Set(),kt=null;
      const HW={siang:L('siang','daytime'),malam:L('malam','night'),kencang:L('angin kencang','strong wind'),tenang:L('tidak ada angin','no wind')};
      function p3(){phase='kota';clear();spin.length=0;on=new Set();me.visible=guru.visible=false;const q=ks[n];K.scene.background=new THREE.Color(q.hari==='malam'?0x27305a:0xb5e2f6);win.color.setHex(0x5b6470);win.emissive.setHex(0);
        kt=keep(put(U,new THREE.Group(),0,0,-1.5));[[-1.9,1.0,m.teal],[-1.0,1.5,X.cream],[0,1.9,m.orange],[1.0,1.35,X.sky],[1.9,1.0,m.pink]].forEach(([x,h,mt],i)=>rumah(kt,x*(tl?0.95:1.15),i%2?-0.15:0,0.85,h,mt,win));
        listrik.PLT.forEach((p,i)=>{const pos=tl?[[-1.75,0.35],[0,0.35],[1.75,0.35],[-0.95,2.0],[0.95,2.0]][i]:[-3.0+i*1.5,0.95],g=keep(put(U,new THREE.Group(),pos[0],0,pos[1]));const dasar=part(cyl(0.68,0.06,0.68,40),M(0xffffff),g,[0,0.03,0]);const h=grp(g,0,0.06,0);PLT[p](h);if(p==='angin'&&q.angin==='kencang')spin.push([h.userData.putar,5]);touch(g,[1.35,1.2,1.2],[0,0.5,0]);keep(U.tag(grp(g,0,0,0.55),`${NP[p]} ${q.daya[i]}`,{dy:0,below:true,color:CO}));g.userData.tap=()=>pilih(i,p,g,dasar);});
        card.title(L(`Kota terang ${n+1} dari 3`,`Bright town ${n+1} of 3`));draw3();card.fold(false);}
      const draw3=()=>{const q=ks[n],s=listrik.PLT.filter((_,i)=>on.has(i)).map(p=>`${NP[p]} ${q.daya[listrik.PLT.indexOf(p)]}`).join(' + ')||'…';card.set(big(L(`Kota butuh daya ${q.butuh}`,`The town needs ${q.butuh} power`),18)+para(L(`Cuaca: ${HW[q.hari]}, ${HW[q.angin]}`,`Weather: ${HW[q.hari]}, ${HW[q.angin]}`),'text-align:center;margin:0 0 4px')+para(L('Ketuk pembangkit sampai jumlah dayanya pas.','Tap power plants until they add up exactly.'),'margin:0 0 4px')+strong(s)+`<div class="opts"><button type="button" data-ok="1"${on.size?'':' disabled'} style="flex-basis:100%;background:#2f9e5b;box-shadow:0 3px 0 #21703f">${esc(L('Alirkan ke kota','Send it to the town'))}</button></div>`);};
      function pilih(i,p,g,d){if(!G.running||phase!=='kota')return;const q=ks[n],w=V(g.position.x,1.6,g.position.z);if(!q.on[i]){U.wrong(G,15,w);G.say(daya()[p==='surya'?4:5]);U.hop(g,0.08,240);return;}
        if(on.has(i))on.delete(i);else on.add(i);d.material.color.setHex(on.has(i)?0xffd23a:0xffffff);K.sfx('pick');U.hop(g,0.15,260);draw3();}
      card.on(b=>{if(phase!=='kota'||!b.dataset.ok||!G.running)return;const q=ks[n],j=[...on].reduce((a,i)=>a+q.daya[i],0),w=V(0,2.4,-1.4);if(j!==q.butuh){U.wrong(G,15,w);G.say(daya()[j<q.butuh?2:3]);return;}
        phase='';win.color.setHex(0xffe27a);win.emissive.setHex(0xb58100);U.hop(kt,0.15);G.done('kota',w);n++;U.after(2300,()=>{if(n<3)p3();});});
      q1.show();
    }
  },
  /* ---- simple machines ---- */
  {
    id:'ene3',unit:'u19',no:48,says:mesin,
    title:{id:'Mesin Sederhana',en:'Simple Machines'},color:CO,shade:SH,icon:'trophy',
    blurb:{id:'Di lapangan: kenali pengungkit, katrol, bidang miring, dan roda, lalu seimbangkan jungkat-jungkit',en:'On the sports field: get to know levers, pulleys, slopes and wheels, then balance a seesaw'},time:200,max:390,
    goal:{id:'Mengangkat benda berat jadi mudah dengan mesin sederhana! Kenali jenisnya, seimbangkan jungkat-jungkit, lalu pilih cara yang paling ringan.',
          en:'Lifting heavy things is easy with a simple machine! Get to know the kinds, balance the seesaw, then choose the easiest way.'},
    how:{id:'Pilih jenis mesinnya · ketuk tempat kotak di jungkat-jungkit · pilih cara yang paling mudah · salah mengurangi 15 poin',en:'Choose the kind of machine · tap where the box goes on the seesaw · choose the easiest way · a mistake costs 15 points'},
    build(G,R){
      const U=T.lapangan(R),tl=tall();U.view(tl?2.6:3.3,0.6,2.0);
      G.say(L('Bu Guru: "Anak kecil pun bisa mengangkat beban berat kalau tahu tempat menekannya!"','Teacher: "Even a small child can lift a heavy load by pushing in the right place!"'));
      G.task('jenis',L('Kenali 5 mesin sederhana','Name 5 simple machines'),5,14);
      G.task('jungkat',L('Seimbangkan 3 jungkat-jungkit','Balance 3 seesaws'),3,40);
      G.task('cara',L('Pilih 3 cara paling mudah','Choose the easiest way 3 times'),3,20);
      const card=U.card('');let phase='',n=0,now=null;const me=player(U,tl?-1.9:-2.8,-1.2,0.5),guru=kid(U,'guruP',tl?1.9:2.8,-1.3,-0.5);
      /* part 1 */
      const NM={pengungkit:L('Pengungkit','Lever'),miring:L('Bidang miring','Slope'),katrol:L('Katrol','Pulley'),roda:L('Roda berporos','Wheel and axle')},NQ={gunting:L('Gunting','Scissors'),linggis:L('Linggis yang mengangkat batu','A crowbar lifting a rock'),papan:L('Papan untuk menaikkan kotak ke truk','A plank to push a box onto a truck'),tangga:L('Jalan berkelok di gunung','A winding mountain road'),sumur:L('Kerekan timba di sumur','The bucket on a well'),bendera:L('Tali di tiang bendera','The rope on a flagpole'),gerobak:L('Gerobak','A cart')};
      const batu=(g,x,y,z,s)=>part(new THREE.IcosahedronGeometry(s,1),X.stone,g,[x,y,z],[0.4,0.7,0]);
      const roda=(g,x,y,z,r)=>{part(cyl(r,0.09),m.dark,g,[x,y,z],[PI/2,0,0]);part(cyl(r*0.45,0.1),m.yellow,g,[x,y,z],[PI/2,0,0],false);};
      const truk=(g,x)=>{const t=grp(g,x,0,0);box(1.0,0.1,0.75,m.dark,t,[0,0.5,0]);for(const z of [-0.36,0.36])box(1.0,0.22,0.05,m.teal,t,[0,0.64,z]);box(0.4,0.65,0.7,m.red,t,[0.68,0.68,0]);box(0.02,0.25,0.55,m.glass,t,[0.885,0.82,0],null,false);for(const a of [-0.25,0.62])for(const z of [-0.33,0.33])roda(t,a,0.2,z,0.2);return t;};
      const tuas=(g)=>{part(cone(0.2,0.3,4),m.red,g,[0.25,0.15,0],[0,PI/4,0]);const b=grp(g,0.25,0.32,0);b.rotation.z=-0.22;box(2.0,0.06,0.16,m.metal,b,[-0.35,0,0]);batu(g,0.72,0.5,0,0.3);return b;};
      const sumur=(g)=>{part(new THREE.CylinderGeometry(0.5,0.55,0.5,30,1,true),X.brick,g,[0,0.25,0]).material.side=THREE.DoubleSide;part(new THREE.TorusGeometry(0.52,0.06,10,34),X.stone,g,[0,0.5,0],[PI/2,0,0]);part(cyl(0.48,0.02),X.water,g,[0,0.3,0],null,false);for(const s of [-1,1])box(0.08,1.3,0.08,m.woodD,g,[s*0.55,0.95,0]);box(1.25,0.08,0.08,m.woodD,g,[0,1.6,0]);const k=grp(g,0,1.4,0);part(cyl(0.16,0.09),m.yellow,k,null,[PI/2,0,0]);part(cyl(0.05,0.1),m.dark,k,null,[PI/2,0,0],false);part(cyl(0.012,0.5),m.white,g,[-0.16,1.15,0]);part(cyl(0.012,0.85),m.white,g,[0.16,0.98,0]);part(cyl(0.13,0.2,0.1),m.blue,g,[-0.16,0.82,0]);};
      const tiang=(g)=>{part(cyl(0.35,0.12),X.stone,g,[0,0.06,0]);part(cyl(0.03,1.8,0.045),m.metal,g,[0,0.95,0]);part(cyl(0.09,0.05),m.gold,g,[0.05,1.82,0],[PI/2,0,0]);part(cyl(0.008,1.6),m.white,g,[0.13,1.0,0]);part(cyl(0.008,1.6),m.white,g,[0.02,1.0,0.05]);box(0.62,0.4,0.02,m.teal,g,[0.45,1.35,0]);box(0.62,0.13,0.025,m.white,g,[0.45,1.35,0],null,false);};
      const bukit=(g)=>{part(lathe([[0,0],[1.0,0],[0.75,0.35],[0.45,0.8],[0.15,1.15],[0,1.2]],44),m.leaf,g);const jl=M(0x77808a);const r=y=>y<0.35?1-y/0.35*0.25:y<0.8?0.75-(y-0.35)/0.45*0.3:0.45-(y-0.8)/0.35*0.3;for(let i=0;i<74;i++){const k=i/74,a=k*PI*2*2.6+0.3,y=0.05+k*0.98,q=r(y)+0.01;const s=part(new THREE.BoxGeometry(0.15,0.045,0.13*(0.7+q*0.5)),jl,g,[Math.cos(a)*q,y,Math.sin(a)*q],[0,-a,0],false);s.receiveShadow=false;}};
      const BM={gunting(g){const p=grp(g,0,0.7,0,0);p.rotation.z=PI;for(const s of [-1,1]){const h=grp(p,0,0,s*0.02);h.rotation.z=s*0.24;box(0.12,0.75,0.035,steel,h,[0,-0.38,0]);box(0.07,0.3,0.035,steel,h,[0,0.14,0]);part(new THREE.TorusGeometry(0.16,0.05,10,26),m.red,h,[s*-0.02,0.42,0]);}part(cyl(0.055,0.12),m.dark,p,null,[PI/2,0,0]);},
        linggis(g){tuas(g);},papan(g){truk(g,0.55);const p=grp(g,-0.55,0.28,0);p.rotation.z=0.46;box(1.25,0.06,0.5,m.wood,p);const c=P.carton(0.36,0.3,0.34);c.position.set(0.05,0.03,0);p.add(c);},tangga(g){bukit(g);},sumur(g){sumur(g);},bendera(g){tiang(g);},
        gerobak(g){box(1.15,0.09,0.65,m.wood,g,[0,0.48,0]);for(const z of [-0.31,0.31])box(1.15,0.28,0.05,m.wood,g,[0,0.64,z]);for(const x of [-0.55,0.55])box(0.05,0.28,0.62,m.wood,g,[x,0.64,0]);for(const z of [-0.4,0.4])roda(g,0,0.3,z,0.3);part(cyl(0.035,0.8),m.metal,g,[0,0.3,0],[PI/2,0,0]);for(const z of [-0.25,0.25])box(0.7,0.05,0.05,m.woodD,g,[-0.9,0.5,z],[0,0,-0.12]);for(const [x,z] of [[-0.25,0],[0.2,0.1]])part(ball(0.18),m.green,g,[x,0.72,z]);}};
      const show=(f,id)=>{if(now)gone(U,now);now=panggung(U,0,0.6,1.25);const h=grp(now,0,0.08,0);f[id](h);h.rotation.y=-0.3;h.scale.setScalar(1.05);U.hop(h,0.2);};
      const q1=quiz(U,G,card,{list:listrik.jenis().map(q=>({id:q.id,opsi:q.opsi.map(x=>NM[x])})),task:'jenis',basis:40,title:i=>L(`Mesin sederhana ${i+1} dari 5`,`Simple machine ${i+1} of 5`),hint:()=>mesin()[0],body:q=>big(NQ[q.id],17)+para(L('Mesin sederhana jenis apa ini?','What kind of simple machine is this?'),'margin:0;text-align:center'),show:q=>show(BM,q.id),pos:()=>V(0,2.1,0.6),next:()=>{gone(U,now);now=null;p2();}});
      /* part 2: the seesaw */
      const js=listrik.jungkat(),D=0.55,YB=0.72;let jk=null,balok=null,spots=[],busy=false,extra=[];
      const kotak=(w)=>{const s=0.3+w*0.035,g=grp();box(s,s,s,[m.blue,m.green,m.purple,m.teal,m.orange,m.red][w-1],g,[0,s/2,0]);box(s*1.02,0.04,s*1.02,m.white,g,[0,s*0.85,0],null,false);return g;};
      function p2(){phase='jungkat';extra.splice(0).forEach(o=>{if(o.el)o.remove();else gone(U,o);});if(jk)gone(U,jk);const q=js[n];jk=put(U,new THREE.Group(),0,0,0.5);part(cone(0.42,YB,4),m.orange,jk,[0,YB/2,0],[0,PI/4,0]);balok=grp(jk,0,YB+0.02,0);box(D*8+0.5,0.09,0.55,m.wood,balok);spots=[];
        for(let i=1;i<=4;i++)for(const s of [-1,1]){part(cyl(0.12,0.02),s<0?m.grey:m.yellow,balok,[s*i*D,0.055,0.12],null,false);}
        for(const [w,d] of q.kiri){const k=kotak(w);k.position.set(-d*D,0.045,0);balok.add(k);extra.push(U.tag(k,`${w} kg`,{dy:0.62,color:CO}));}
        for(let i=1;i<=4;i++){const s=grp(balok,i*D,0.05,0);touch(s,[D*0.98,0.9,0.95],[0,0.2,0]);s.userData.tap=()=>taruh(i);extra.push(U.tag(s,String(i),{dy:0.02,below:true,color:'#8a5700'}));const kr=grp(balok,-i*D,0.05,0);extra.push(U.tag(kr,String(i),{dy:0.02,below:true}));}
        const b=kotak(q.berat);b.position.set(tl?1.9:2.5,0,1.75);U.W.add(b);extra.push(b,U.tag(b,`${q.berat} kg`,{dy:0.65,cls:'q'}));jk.userData.b=b;balok.rotation.z=0.2;busy=false;
        card.title(L(`Jungkat-jungkit ${n+1} dari 3`,`Seesaw ${n+1} of 3`));card.set(para(L('Seimbang kalau berat × jarak di kedua sisi sama.','It balances when weight × distance is the same on both sides.'))+strong(L(`Di angka berapa kotak ${q.berat} kg diletakkan? Ketuk papannya!`,`At which number does the ${q.berat} kg box go? Tap the plank!`)));card.fold(false);}
      function taruh(i){if(!G.running||busy||phase!=='jungkat')return;busy=true;const q=js[n],b=jk.userData.b,a=b.position.clone(),ok=i===q.tempat,kiri=q.kiri.reduce((s,[w,d])=>s+w*d,0),miring=ok?0:q.berat*i>kiri?-0.2:0.12,rz=balok.rotation.z,tuju=v3(i*D,0.05,0).applyEuler(new THREE.Euler(0,0,rz)).add(v3(0,YB+0.02,0.5));K.sfx('pick');
        K.tween(450,k=>{b.position.lerpVectors(a,tuju,k);b.position.y+=Math.sin(k*PI)*0.7;}).then(()=>{if(!U.alive())return;U.W.remove(b);b.position.set(i*D,0.045,0);balok.add(b);K.sfx('drop');return K.tween(650,k=>{balok.rotation.z=rz+(miring-rz)*k;});}).then(()=>{if(!U.alive())return;const w=V(i*D,2,0.5);
          if(ok){phase='';G.done('jungkat',w);n++;U.after(1900,()=>{if(n<3)p2();else{extra.splice(0).forEach(o=>{if(o.el)o.remove();else gone(U,o);});gone(U,jk);q3.show();}});return;}
          U.wrong(G,15,w);G.say(mesin()[1]);U.after(900,()=>{balok.remove(b);b.position.copy(a);U.W.add(b);K.tween(400,k=>{balok.rotation.z=miring+(0.2-miring)*k;}).then(()=>{busy=false;});});});}
      /* part 3 */
      const CR={landai:[L('Kotak berat harus naik ke truk. Papan mana yang membuatnya paling ringan didorong?','A heavy box has to go onto the truck. Which plank makes it easiest to push?'),L('Papan yang panjang dan landai','A long plank with a gentle slope'),L('Papan yang pendek dan curam','A short and steep plank'),L('Tanpa papan, langsung diangkat','No plank, just lift it')],
        tuas:[L('Batu ini mau diangkat dengan pengungkit. Di mana sebaiknya kamu menekan?','You want to lift this rock with a lever. Where should you press?'),L('Di ujung yang jauh dari tumpuan','At the end, far from the pivot'),L('Di dekat tumpuan','Close to the pivot'),L('Tepat di atas tumpuan','Right on top of the pivot')],
        katrol:[L('Apa gunanya katrol di puncak tiang bendera?','What is the pulley at the top of the flagpole for?'),L('Bendera naik saat talinya ditarik ke bawah','The flag goes up when you pull the rope down'),L('Bendera menjadi lebih besar','The flag gets bigger'),L('Tiangnya menjadi lebih pendek','The pole gets shorter')],
        roda:[L('Mengapa kotak di atas roda lebih mudah didorong?','Why is a box on wheels easier to push?'),L('Karena gesekannya lebih kecil','Because there is less friction'),L('Karena kotaknya menjadi kosong','Because the box becomes empty'),L('Karena jalannya menjadi pendek','Because the road becomes shorter')]};
      const BC={landai(g){BM.papan(g);},tuas(g){tuas(g);},katrol(g){tiang(g);},roda(g){BM.gerobak(g);}};
      const q3=quiz(U,G,card,{list:listrik.cara().map(id=>({id,opsi:CR[id].slice(1)})),task:'cara',title:i=>L(`Cara termudah ${i+1} dari 3`,`Easiest way ${i+1} of 3`),hint:()=>mesin()[2],body:q=>para(CR[q.id][0],'margin:0'),show:q=>show(BC,q.id),pos:()=>V(0,2.1,0.6),next:()=>wave(U,me)});
      q1.show();
    }
  }]
});
})();
