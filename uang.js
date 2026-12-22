/* Episode pack: Unit "Pintar Mengelola Uang" (uan1-uan3): needs and wants, a small juice stall, saving and sharing.
   Needs tempat.js listed before it in index.json. Prices are in "koin", so nothing in it belongs to one country.
   Everything is picked at random by K.uang, plain data without 3D, checked by test/uang.mjs. */
(function(){
const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};
// the right number first, then two others that are close to it
const dekat=(n,d=[1,2,3])=>[n,...shuffle([...d.map(x=>n-x),...d.map(x=>n+x)].filter(x=>x>0)).slice(0,2)];

const uang={
  dekat,
  // --- needs and wants ---
  JENIS:{sepatu:'butuh',obat:'butuh',beras:'butuh',buku:'butuh',robot:'ingin',permen:'ingin',balon:'ingin',topi:'ingin'},
  pilah(){const by=k=>shuffle(Object.keys(uang.JENIS).filter(x=>uang.JENIS[x]===k)).slice(0,3);return shuffle([...by('butuh'),...by('ingin')]).map(id=>({id,opsi:[uang.JENIS[id],uang.JENIS[id]==='butuh'?'ingin':'butuh']}));},
  // two packs of the same thing: [how many, price]; the price for one is a whole number and differs
  BARANG:['pensil','apel','susu'],
  hemat:()=>shuffle(uang.BARANG).map(id=>{const a=2+rnd(4);let b;do b=a+(rnd(2)?1:-1);while(b<2);const n=2+rnd(3);let k;do k=2+rnd(4);while(k===n);return {id,paket:[[n,n*a],[k,k*b]],murah:a<b?0:1};}),
  // saving for something: price, what you have, what you add every week
  tabung:()=>[2,3,4].map(w=>{const s=2+rnd(4),punya=1+rnd(6);return {harga:punya+s*w,punya,s,w,opsi:dekat(w,[1,2])};}),
  // --- the juice stall: fruit for one glass, times the number of glasses ---
  BUAH:['jeruk','mangga','stroberi'],
  resep:()=>[2,3,4].map((g,i)=>{const [a,b]=shuffle(uang.BUAH),x=i===2?1:1+rnd(2),y=i===0?2:1;return {gelas:g,isi:[[a,x],[b,y]],perlu:{[a]:x*g,[b]:y*g}};}),
  // cost of the ingredients, number of glasses sold and the price of a glass: profit, loss or neither
  jual(){const buat=t=>{for(;;){const harga=2+rnd(4),n=3+rnd(5),masuk=harga*n,modal=t==='impas'?masuk:t==='untung'?masuk-(2+rnd(6)):masuk+(2+rnd(4));if(modal<4)continue;const beda=Math.abs(masuk-modal);
      return {modal,n,harga,opsi:t==='impas'?[['impas',0],['untung',2+rnd(3)],['rugi',2+rnd(3)]]:[[t,beda],[t==='untung'?'rugi':'untung',beda],pick([['impas',0],[t,beda+pick([-1,1])]])]};}};
    return shuffle(['untung','untung','rugi','impas']).map(buat);},
  // set the price of a glass so that the profit is right
  harga:()=>[4,5,6].map(n=>{const m=2+rnd(3),u=1+rnd(3);return {n,m,untung:n*u,benar:m+u};}),
  // --- three jars: save, share, spend ---
  WADAH:['tabung','berbagi','belanja'],
  bagi:()=>shuffle([[8,2,4],[12,2,4],[12,3,3],[10,2,5]]).slice(0,3).map(([n,a,b])=>({n,a,b,isi:{tabung:n/a,berbagi:n/b,belanja:n-n/a-n/b}})),
  // a money diary: [day, +in or -out]; the money never drops below zero
  catat(){return ['sisa','hilang','boros'].map(jenis=>{for(;;){const a=[10+rnd(9),-(2+rnd(4)),-(2+rnd(5)),3+rnd(5),-(2+rnd(6))];const keluar=[1,2,4].map(i=>-a[i]);if(new Set(keluar).size<3)continue;let s=0;if(!a.every(v=>(s+=v)>=0)||s<2)continue;
      if(jenis==='sisa')return {jenis,a,sisa:s,opsi:dekat(s)};
      if(jenis==='hilang'){const i=pick([1,2,4]);return {jenis,a,sisa:s,i,opsi:dekat(-a[i])};}
      const m=[1,2,4].sort((x,y)=>a[x]-a[y]);return {jenis,a,sisa:s,opsi:m};}});},
  SIKAP:['temu','pinjam','hadiah','iklan','rusak'],
  sikap:()=>shuffle(uang.SIKAP).slice(0,4)
};
K.uang=uang;
if(!K.kit||!K.tempat)return; // plain data only (tests)

const {P,m,PI,V}=K.kit,L=K.kit.L||((id)=>id),T=K.tempat,{box,part,ell,lathe,M}=K,esc=T.esc,X=T.mat;
const {put,grp,kid,me:player,wave,para,big,touch,cyl,ball,cone,quiz,gone}=T.alat;
const CO='#2f8a4c',SH='#1d6134',v3=(x,y,z)=>new THREE.Vector3(x,y,z);
const c2={krem:M(0xf1dfbd),karung:M(0xe2cda2),mangga:M(0xf2a531),daun:M(0x5a9e43),kaca:M(0xdff1f6,{opacity:0.38})};
const tall=()=>K.camera.aspect<0.9;
const coin=(g,x,y,z,r=0.13,rot=null)=>part(cyl(r,0.05,r,24),m.gold,g,[x,y,z],rot);
const panggung=(U,x=0,z=0.6,r=0.95)=>{const g=put(U,new THREE.Group(),x,0,z);part(cyl(r,0.08,r,44),m.white,g,[0,0.04,0]);return g;};

/* ---------- things ---------- */
const BD={
  sepatu(g){for(const s of [-1,1]){const h=grp(g,s*0.27,0,0,0.5);part(ell(0.19,0.15,0.4),m.dark,h,[0,0.17,0.04]);part(ell(0.17,0.2,0.2),m.dark,h,[0,0.27,-0.18]);box(0.34,0.07,0.8,m.white,h,[0,0.04,0.02]);for(let i=0;i<3;i++)box(0.17,0.025,0.03,m.white,h,[0,0.335-i*0.02,-0.02+i*0.1],null,false);}part(ell(0.1,0.05,0.09),m.red,g,[0.44,0.24,0.26],null,false);},
  obat(g){part(cyl(0.28,0.68),m.glass,g,[0,0.36,0]);part(cyl(0.25,0.5),m.orange,g,[0,0.28,0],null,false);part(cyl(0.285,0.26),m.white,g,[0,0.34,0],null,false);box(0.2,0.06,0.02,m.red,g,[0,0.34,0.285],null,false);box(0.06,0.2,0.02,m.red,g,[0,0.34,0.286],null,false);part(cyl(0.17,0.16),m.white,g,[0,0.78,0]);box(0.42,0.03,0.09,X.steel,g,[0.62,0.05,0.1]);part(ell(0.12,0.04,0.09),X.steel,g,[0.42,0.06,0.1]);},
  beras(g){part(ell(0.48,0.5,0.36),c2.karung,g,[0,0.46,0]);part(cyl(0.17,0.2,0.26),c2.karung,g,[0,0.98,0]);part(new THREE.TorusGeometry(0.18,0.035,10,26),m.red,g,[0,0.92,0],[PI/2,0,0]);part(ell(0.25,0.09,0.2),m.white,g,[0.52,0.06,0.4]);},
  buku(g){for(let i=0;i<3;i++){const h=grp(g,0,0.02+i*0.13,0,i*0.22-0.2);box(0.72,0.12,0.9,[m.blue,m.red,m.green][i],h,[0,0.06,0]);box(0.7,0.09,0.86,m.white,h,[0.03,0.06,0.01],null,false);}},
  robot(g){const r=T.items.robot();r.scale.setScalar(2);g.add(r);},
  permen(g){for(const [x,z,c,s] of [[-0.32,0.1,m.red,1],[0.3,0.2,m.yellow,1],[0,-0.25,m.pink,1.2]]){part(ball(0.2*s),c,g,[x,0.22*s,z]);for(const k of [-1,1])part(cone(0.13*s,0.24*s,12),c,g,[x+k*0.29*s,0.22*s,z],[0,0,k*PI/2]);}},
  balon(g){for(const [x,y,c] of [[-0.3,1.0,m.red],[0.3,1.1,m.blue],[0,1.3,m.yellow]]){part(ell(0.24,0.29,0.24),c,g,[x,y,0]);const l=Math.hypot(x,y-0.28);part(cyl(0.008,l,0.008,6),m.dark,g,[x/2,y/2,0],[0,0,-Math.atan2(x,y-0.28)],false);}box(0.16,0.1,0.16,m.grey,g,[0,0.05,0]);},
  topi(g){const h=T.items.hat();h.scale.setScalar(2.2);g.add(h);}
};
const PAK={
  pensil(g,i){const p=grp(g,0,0.06,0);part(cyl(0.055,0.62,0.055,6),m.yellow,p,[0,0,0],[PI/2,0,0]);part(cone(0.055,0.14,6),c2.krem,p,[0,0,0.38],[PI/2,0,0]);part(cyl(0.057,0.08,0.057,12),m.pink,p,[0,0,-0.34],[PI/2,0,0]);},
  apel(g){part(ell(0.17,0.16,0.17),m.red,g,[0,0.16,0]);part(cyl(0.012,0.1),m.woodD,g,[0,0.35,0]);part(ell(0.07,0.015,0.035),m.leaf,g,[0.06,0.36,0],[0,0,0.4]);},
  susu(g){box(0.22,0.36,0.22,m.white,g,[0,0.18,0]);box(0.225,0.13,0.225,m.blue,g,[0,0.16,0],null,false);part(new THREE.CylinderGeometry(0.001,0.158,0.13,4),m.white,g,[0,0.425,0],[0,PI/4,0]);}
};
const FR={
  jeruk(g){part(ball(0.13),m.orange,g,[0,0.13,0]);part(ell(0.04,0.012,0.022),m.leaf,g,[0.03,0.265,0]);},
  mangga(g){part(ell(0.17,0.12,0.12),c2.mangga,g,[0,0.12,0],[0,0,0.25]);part(cyl(0.012,0.06),m.woodD,g,[-0.15,0.18,0],[0,0,0.9]);},
  stroberi(g){part(cone(0.11,0.22,18),m.red,g,[0,0.12,0],[PI,0,0]);part(ball(0.108,18,12),m.red,g,[0,0.225,0]);for(let i=0;i<5;i++)part(ell(0.055,0.012,0.025),m.leaf,g,[Math.cos(i*1.257)*0.05,0.33,Math.sin(i*1.257)*0.05],[0,-i*1.257,0.2],false);}
};
const HX={jeruk:0xf09a32,mangga:0xf5c03e,stroberi:0xe2566a};
const glass=(g,x,z,mt,h=0.34)=>{const o=grp(g,x,0,z);part(cyl(0.13,h,0.1,24),m.glass,o,[0,h/2,0]);const j=part(cyl(0.115,h*0.78,0.09,24),mt,o,[0,h*0.42,0],null,false);box(0.02,h*1.25,0.02,m.red,o,[0.04,h*0.8,0],[0,0,-0.18],false);o.userData.j=j;return o;};
const jar=(g,c,h=0.95,r=0.42)=>{part(cyl(r,h,r*0.94,36),c2.kaca,g,[0,h/2,0]);part(new THREE.TorusGeometry(r,0.04,10,36),c,g,[0,h,0],[PI/2,0,0]);part(cyl(r*0.97,0.05,r*0.97,36),c,g,[0,0.03,0]);};
// where the n-th coin lies in a jar
const isiJar=(i,r=0.2)=>[Math.cos(i*2.4+0.4)*(i%4===3?0:r),0.09+Math.floor(i/4)*0.09+(i%4===3?0.04:0),Math.sin(i*2.4+0.4)*(i%4===3?0:r)];

const beli=()=>[L('Belum tepat. Pikirkan: apa jadinya kalau kamu tidak punya itu?','Not quite. Think: what happens if you do not have it?'),L('Belum tepat. Bagi harganya dengan jumlah barang untuk tahu harga satu buah.','Not quite. Divide the price by the number of things to find the price of one.'),L('Belum tepat. Hitung dulu uang yang masih kurang, lalu bagi dengan tabungan setiap minggu.','Not quite. First find out how much is still missing, then divide it by the savings per week.')];
const warung=()=>[L('Buah itu sudah cukup. Lihat lagi resepnya.','That fruit is enough already. Look at the recipe again.'),L('Belum tepat. Hitung uang yang masuk dulu, lalu bandingkan dengan modalnya.','Not quite. Work out the money that came in first, then compare it with the cost.'),L('Harganya belum pas. Untung setiap gelas ditambah modal setiap gelas adalah harga jualnya.','The price is not right yet. The profit on a glass plus the cost of a glass is the selling price.')];
const celeng=()=>[L('Stoples itu sudah cukup. Hitung lagi bagiannya.','That jar has enough already. Work out its share again.'),L('Belum tepat. Uang masuk ditambah, uang keluar dikurangi.','Not quite. Add the money that comes in, take away the money that goes out.'),L('Belum tepat. Pilih yang jujur, aman, dan tidak terburu-buru.','Not quite. Choose what is honest, safe and not in a hurry.')];

K.addPack({
  units:[{id:'u17',premium:true,title:{id:'Pintar Mengelola Uang',en:'Smart with Money'},color:CO,shade:SH}],
  episodes:[
  /* ---- needs and wants ---- */
  {
    id:'uan1',unit:'u17',no:40,says:beli,
    title:{id:'Butuh atau Ingin?',en:'Need or Want?'},color:CO,shade:SH,icon:'search',
    blurb:{id:'Di koperasi: bedakan kebutuhan dan keinginan, cari yang paling hemat, dan rencanakan tabungan',en:'In the school shop: tell needs from wants, find the best buy and plan your savings'},time:200,max:400,
    goal:{id:'Uang saku terbatas, jadi belanjalah dengan cerdas! Bedakan kebutuhan dan keinginan, pilih paket yang paling hemat, lalu hitung lama menabung.',
          en:'Pocket money runs out, so shop wisely! Tell needs from wants, choose the pack that saves the most, then work out how long you have to save.'},
    how:{id:'Pilih kebutuhan atau keinginan · ketuk paket yang lebih hemat · pilih lama menabung · salah mengurangi 15 poin',en:'Choose need or want · tap the pack that is cheaper per piece · choose how long to save · a mistake costs 15 points'},
    build(G,R){
      const U=T.koperasi(R),tl=tall();U.view(tl?2.0:3.2,0.6,1.9);
      G.say(L('Bu Guru: "Penuhi dulu kebutuhanmu. Kalau masih ada sisa uang, barulah pikirkan keinginanmu!"','Teacher: "Take care of what you need first. If there is money left, then think about what you want!"'));
      G.task('pilah',L('Bedakan 6 kebutuhan dan keinginan','Sort 6 needs and wants'),6,15);
      G.task('hemat',L('Cari 3 paket paling hemat','Find 3 best buys'),3,30);
      G.task('tabung',L('Hitung 3 rencana menabung','Work out 3 savings plans'),3,30);
      const card=U.card('');let phase='',n=0,now=null;const stuff=[],keep=o=>{stuff.push(o);return o;},clear=()=>stuff.splice(0).forEach(o=>{if(o.el)o.remove();else gone(U,o);});
      const me=player(U,tl?-1.9:-2.7,-0.9,0.5);kid(U,'guruP',tl?2:2.9,-1.0,-0.5);
      /* part 1 */
      const CR={sepatu:L('Sepatu sekolahmu sudah sobek. Kamu perlu sepatu baru.','Your school shoes are torn. You have to get new ones.'),obat:L('Adikmu demam. Dokter menuliskan resep obat.','Your little brother has a fever. The doctor wrote down a medicine.'),beras:L('Beras di rumah habis untuk makan malam.','There is no rice left at home for dinner.'),buku:L('Buku tulismu penuh, padahal besok ada pelajaran.','Your notebook is full and there are lessons tomorrow.'),
        robot:L('Kamu sudah punya robot mainan, tetapi yang ini warnanya lain.','You have a toy robot already, but this one has another colour.'),permen:L('Kamu baru saja makan siang, lalu melihat permen warna-warni.','You have just had lunch, then you see colourful sweets.'),balon:L('Kamu melihat balon lucu di jalan pulang.','You see funny balloons on the way home.'),topi:L('Temanmu punya topi merah. Topimu sendiri masih bagus.','Your friend has a red cap. Your own cap is still fine.')},CJ={butuh:L('Kebutuhan','A need'),ingin:L('Keinginan','A want')};
      const show=(id,s=1.15)=>{if(now)gone(U,now);now=panggung(U,0,0.5);const h=grp(now,0,0.08,0);BD[id](h);h.rotation.y=-0.3;h.scale.setScalar(s);U.hop(h,0.2);};
      const q1=quiz(U,G,card,{list:uang.pilah().map(q=>({id:q.id,opsi:q.opsi.map(x=>CJ[x])})),task:'pilah',basis:40,title:i=>L(`Belanja ${i+1} dari 6`,`Shopping ${i+1} of 6`),hint:()=>beli()[0],body:q=>para(CR[q.id])+para(L('Ini kebutuhan atau keinginan?','Is this a need or a want?'),'margin:0;font-weight:900'),show:q=>show(q.id),pos:()=>V(0,2,0.5),gap:1200,next:()=>{gone(U,now);now=null;p2();}});
      /* part 2: two trays */
      const NB={pensil:L('Pensil','Pencils'),apel:L('Apel','Apples'),susu:L('Susu kotak','Cartons of milk')},hs=uang.hemat();
      function p2(){clear();phase='hemat';const q=hs[n];card.title(L(`Paket hemat ${n+1} dari 3`,`Best buy ${n+1} of 3`));card.set(para(NB[q.id],'text-align:center;font-size:18px;font-weight:900')+para(L('Satu buahnya lebih murah di paket mana? Ketuk paketnya!','In which pack does one piece cost less? Tap the pack!'),'margin:0'));card.fold(false);
        q.paket.forEach(([k,h],i)=>{const g=keep(put(U,new THREE.Group(),(i?1:-1)*(tl?1.15:1.35),0,0.7));box(2.0,0.1,1.5,m.wood,g,[0,0.05,0]);for(const s of [-1,1]){box(0.07,0.2,1.5,m.woodD,g,[s*1.0,0.12,0]);box(2.0,0.2,0.07,m.woodD,g,[0,0.12,s*0.74]);}
          for(let j=0;j<k;j++){const kol=k>3?3:k,b=Math.floor(j/kol),baris=k>3?2:1,isi=b===0?kol:k-kol,o=grp(g,(j%kol-(isi-1)/2)*0.55,0.1,baris===1?0:(b-0.5)*0.7);PAK[q.id](o,j);o.scale.setScalar(baris===1?1.15:0.88);}
          keep(U.tag(g,L(`${k} buah = ${h} koin`,`${k} for ${h} coins`),{dy:tl&&i?1.45:0.95,cls:'q'}));touch(g,[2.1,0.9,1.6],[0,0.4,0]);g.userData.tap=()=>pilih(i,g);});}
      function pilih(i,g){if(!G.running||phase!=='hemat')return;const q=hs[n],v=V(g.position.x,1.7,g.position.z);if(i!==q.murah){U.wrong(G,15,v);G.say(beli()[1]);return;}
        phase='';G.done('hemat',v);U.hop(g,0.3);const [a,b]=q.paket.map(([k,h])=>h/k);card.set(para(L(`Harga satu buah: ${a} koin dan ${b} koin.`,`The price of one: ${a} coins and ${b} coins.`),'margin:0;font-weight:900'));n++;U.after(2400,()=>{if(n<3)p2();else{clear();n=0;q3.show();}});}
      /* part 3: a jar that fills up */
      const q3=quiz(U,G,card,{list:uang.tabung(),task:'tabung',basis:28,title:i=>L(`Rencana menabung ${i+1} dari 3`,`Savings plan ${i+1} of 3`),hint:()=>beli()[2],
        body:q=>para(L(`Harga bola: ${q.harga} koin. Uangmu sekarang: ${q.punya} koin. Kamu menabung ${q.s} koin setiap minggu.`,`The ball costs ${q.harga} coins. You have ${q.punya} coins now. You save ${q.s} coins every week.`))+para(L('Berapa minggu lagi uangmu cukup?','In how many weeks do you have enough?'),'margin:0;font-weight:900'),
        show:q=>{clear();const g=keep(put(U,new THREE.Group(),-0.75,0,0.6));jar(g,m.green,1.15,0.5);for(let i=0;i<q.punya;i++)coin(g,...isiJar(i,0.26));g.userData.n=q.punya;now=g;const b=keep(put(U,new THREE.Group(),0.95,0,0.6));part(cyl(0.55,0.35),m.white,b,[0,0.17,0]);const bl=P.ball();bl.scale.setScalar(2.7);bl.position.y=0.35;b.add(bl);keep(U.tag(b,L(`${q.harga} koin`,`${q.harga} coins`),{dy:1.35,cls:'q'}));},
        right:q=>{const g=now;for(let w=0;w<q.w;w++)U.after(150+w*420,()=>{K.sfx('drop');for(let j=0;j<q.s;j++){const [x,y,z]=isiJar(g.userData.n++,0.26),c=coin(g,x,y+1.2,z);K.tween(320,k=>{c.position.y=y+1.2*(1-k);});}});},pos:()=>V(0,2,0.6),gap:2800,next:()=>wave(U,me)});
      // the options are numbers of weeks
      q1.show();
    }
  },
  /* ---- the juice stall ---- */
  {
    id:'uan2',unit:'u17',no:41,says:warung,
    title:{id:'Warung Jus',en:'The Juice Stall'},color:CO,shade:SH,icon:'trophy',
    blurb:{id:'Di taman: siapkan buah sesuai pesanan, hitung untung dan rugi, lalu tentukan harga jual',en:'In the park: get the fruit for every order, work out profit and loss, then set the price'},time:220,max:420,
    goal:{id:'Selamat datang di warung jusmu! Siapkan buah sesuai resep, hitung untung atau rugi, lalu pasang harga supaya untungnya pas.',
          en:'Welcome to your own juice stall! Get the fruit for the recipe, work out profit or loss, then set a price that gives the right profit.'},
    how:{id:'Ketuk peti buah sesuai resep · pilih untung, rugi, atau impas · tekan + dan − untuk mengatur harga · salah mengurangi 15 poin',en:'Tap the fruit crates to follow the recipe · choose profit, loss or neither · press + and − to set the price · a mistake costs 15 points'},
    build(G,R){
      const U=T.taman(R),tl=tall();U.view(tl?2.5:3.3,0.6,2.0);
      G.say(L('Pak Guru: "Modal adalah uang untuk membeli bahan. Kalau hasil jualan lebih besar dari modal, kamu untung!"','Teacher: "The cost is the money you spend on ingredients. If you earn more than that, you make a profit!"'));
      G.task('resep',L('Siapkan buah untuk 3 pesanan','Get the fruit for 3 orders'),3,30);
      G.task('untung',L('Hitung 4 hasil jualan','Work out 4 days of selling'),4,25);
      G.task('harga',L('Tentukan 3 harga jual','Set 3 prices'),3,35);
      const card=U.card('');let phase='',n=0;const me=player(U,tl?-1.9:-2.7,-1.2,0.5);kid(U,'guruL',tl?2:2.8,-1.3,-0.5);
      // the stall: a counter with an awning
      const st=put(U,new THREE.Group(),0,0,-0.75);box(3.0,0.75,0.75,m.wood,st,[0,0.37,0]);box(3.2,0.07,0.9,m.white,st,[0,0.78,0]);for(const s of [-1,1])box(0.07,2.0,0.07,m.woodD,st,[s*1.5,1.0,-0.38]);for(let i=0;i<8;i++)box(0.4,0.05,0.85,i%2?m.white:m.green,st,[-1.4+i*0.4,2.02,-0.2],[0.22,0,0]);
      const sg=T.sign(1.5,0.3,L('WARUNG JUS','JUICE STALL'),'#2f8a4c');sg.position.set(0,0.4,0.39);st.add(sg);
      const top=grp(st,0,0.815,0.1);
      /* part 1 */
      const NF={jeruk:L('Jeruk','Oranges'),mangga:L('Mangga','Mangoes'),stroberi:L('Stroberi','Strawberries')},rs=uang.resep();let ada={},bowl=null,crates=[];
      const teks=q=>`<ul>${q.isi.map(([f,k])=>`<li class="${ada[f]===q.perlu[f]?'ok':''}"><b>${ada[f]||0}</b><span>${esc(L(`${NF[f]}: ${k} untuk 1 gelas`,`${NF[f]}: ${k} for 1 glass`))}</span></li>`).join('')}</ul>`;
      const draw1=()=>{const q=rs[n];card.set(big(L(`Pesanan: ${q.gelas} gelas jus`,`Order: ${q.gelas} glasses of juice`),18)+teks(q));};
      function p1(){phase='resep';ada={};if(bowl)st.remove(bowl);top.clear();bowl=grp(st,0,0.815,0.05);part(lathe([[0,0],[0.3,0],[0.52,0.26],[0.49,0.26],[0.28,0.04],[0,0.04]],36),X.steel,bowl);bowl.userData.n=0;
        card.title(L(`Pesanan ${n+1} dari 3`,`Order ${n+1} of 3`));draw1();card.fold(false);}
      uang.BUAH.forEach((f,i)=>{const g=put(U,new THREE.Group(),(i-1)*(tl?1.6:1.75),0,1.15);box(1.25,0.08,0.95,m.woodD,g,[0,0.04,0]);for(const s of [-1,1]){box(1.25,0.32,0.07,m.wood,g,[0,0.2,s*0.46]);box(0.07,0.32,0.95,m.wood,g,[s*0.6,0.2,0]);}
        for(let j=0;j<9;j++){const o=grp(g,-0.38+(j%3)*0.38,0.17,-0.27+Math.floor(j/3)*0.27);FR[f](o);}touch(g,[1.4,0.8,1.15],[0,0.35,0]);crates.push(g,U.tag(grp(g,0,0,0.5),NF[f],{dy:-0.02,below:true,color:CO}));g.userData.tap=()=>ambil(f,g);});
      function ambil(f,g){if(!G.running||phase!=='resep')return;const q=rs[n],v=V(g.position.x,1.3,g.position.z),mau=q.perlu[f]||0;if((ada[f]||0)>=mau){U.wrong(G,15,v);G.say(warung()[0]);return;}
        ada[f]=(ada[f]||0)+1;K.sfx('pick');const o=put(U,new THREE.Group(),g.position.x,0.4,g.position.z);FR[f](o);const a=o.position.clone(),i=bowl.userData.n++,b=v3(Math.cos(i*2.4)*0.24*(i%5?1:0),0.95+Math.floor(i/5)*0.13,-0.7+Math.sin(i*2.4)*0.2*(i%5?1:0)),bw=bowl;K.tween(420,k=>{o.position.lerpVectors(a,b,k);o.position.y+=Math.sin(k*PI)*0.7;}).then(()=>{gone(U,o);if(!U.alive()||bw!==bowl)return;o.position.set(b.x,b.y-0.815,b.z+0.7);o.visible=true;bowl.add(o);});draw1();
        if(q.isi.every(([k])=>ada[k]===q.perlu[k])){phase='';G.done('resep',V(0,2,-0.6));U.after(900,()=>{K.sfx('rub');st.remove(bowl);bowl=null;const mt=M(new THREE.Color(HX[q.isi[0][0]]).lerp(new THREE.Color(HX[q.isi[1][0]]),0.4).getHex());for(let i=0;i<q.gelas;i++){const o=glass(top,(i-(q.gelas-1)/2)*0.5,0,mt,0.42);U.hop(o,0.15,300);}});n++;
          U.after(2600,()=>{if(n<3)p1();else{crates.forEach(o=>{if(o.el)o.remove();else gone(U,o);});n=0;q2.show();}});}}
      /* part 2: a full till */
      const orange=M(HX.jeruk),JD={untung:k=>L(`Untung ${k} koin`,`A profit of ${k} coins`),rugi:k=>L(`Rugi ${k} koin`,`A loss of ${k} coins`),impas:()=>L('Impas: tidak untung, tidak rugi','Neither: no profit, no loss')};let pile=null;
      const q2=quiz(U,G,card,{list:uang.jual().map(q=>({...q,opsi:q.opsi.map(([t,k])=>JD[t](k))})),task:'untung',title:i=>L(`Hari ke-${i+1} dari 4`,`Day ${i+1} of 4`),hint:()=>warung()[1],
        body:q=>para(L(`Modal hari ini: ${q.modal} koin. Terjual ${q.n} gelas, harganya ${q.harga} koin per gelas.`,`Cost today: ${q.modal} coins. You sold ${q.n} glasses for ${q.harga} coins each.`),'margin:0'),
        show:q=>{top.clear();for(let i=0;i<q.n;i++)glass(top,(i-(q.n-1)/2)*0.4,0,orange,0.36);if(pile)gone(U,pile);pile=null;},
        right:q=>{pile=put(U,new THREE.Group(),0,0,0.9);part(cyl(1.0,0.06,1.0,40),m.white,pile,[0,0.03,0]);const k=q.n*q.harga;for(let i=0;i<k;i++)coin(pile,-0.6+(i%5)*0.3,0.09+Math.floor(i/10)*0.055,(Math.floor(i/5)%2)*0.35-0.17);K.sfx('drop');U.hop(pile,0.2);},pos:()=>V(0,2.1,-0.4),gap:1900,next:()=>{if(pile)gone(U,pile);n=0;p3();}});
      /* part 3: set the price */
      const hr=uang.harga();let harga=1;
      const draw3=()=>{const q=hr[n];card.set(para(L(`Modal satu gelas: ${q.m} koin. Kamu menjual ${q.n} gelas dan ingin untung ${q.untung} koin.`,`One glass costs you ${q.m} coins. You sell ${q.n} glasses and want a profit of ${q.untung} coins.`))+para(L('Berapa harga satu gelas?','What is the price of one glass?'),'margin:0;font-weight:900')+`<div class="wheels" dir="ltr"><div><button type="button" data-g="-1" aria-label="−"${harga<=1?' disabled':''}>−</button></div><div><output>${harga}</output></div><div><button type="button" data-g="1" aria-label="+"${harga>=12?' disabled':''}>+</button></div></div><div class="opts"><button type="button" data-ok="1" style="flex-basis:100%;background:#2f9e5b;box-shadow:0 3px 0 #21703f">${esc(L('Pasang harga','Set the price'))}</button></div>`);};
      function p3(){phase='harga';const q=hr[n];harga=q.m;top.clear();for(let i=0;i<q.n;i++)glass(top,(i-(q.n-1)/2)*0.45,0,orange,0.4);card.title(L(`Harga jual ${n+1} dari 3`,`Price ${n+1} of 3`));draw3();card.fold(false);}
      card.on(b=>{if(phase!=='harga'||!G.running)return;const d=b.dataset;if(d.g){harga=Math.max(1,Math.min(12,harga+ +d.g));K.sfx('pick');draw3();return;}if(!d.ok)return;const v=V(0,2.1,-0.4);if(harga!==hr[n].benar){U.wrong(G,15,v);G.say(warung()[2]);return;}
        phase='';G.done('harga',v);top.children.slice().forEach((o,i)=>U.after(250+i*160,()=>{const p=o.position.clone();K.tween(500,k=>{o.position.set(p.x*(1+k),p.y+Math.sin(k*PI)*0.5,p.z+1.6*k);o.scale.setScalar(1-k*0.9);}).then(()=>top.remove(o));}));n++;U.after(2200,()=>{if(n<3)p3();else wave(U,me);});});
      p1();
    }
  },
  /* ---- saving and sharing ---- */
  {
    id:'uan3',unit:'u17',no:42,says:celeng,
    title:{id:'Menabung dan Berbagi',en:'Saving and Sharing'},color:CO,shade:SH,icon:'star-badge',
    blurb:{id:'Di rumah: bagi uang ke tiga stoples, isi catatan uang saku, dan pilih sikap yang bijak',en:'At home: put money in three jars, keep a pocket money diary and make wise choices'},time:210,max:420,
    goal:{id:'Uangmu punya tiga tugas: ditabung, dibagikan, dan dibelanjakan! Isi tiga stoples, baca catatan uang saku, lalu pilih sikap yang bijak.',
          en:'Your money has three jobs: saving, sharing and spending! Fill the three jars, read the pocket money diary, then make the wise choice.'},
    how:{id:'Ketuk stoples untuk memasukkan koin · baca catatan, lalu pilih jawaban · salah mengurangi 15 poin',en:'Tap a jar to put a coin in it · read the diary, then choose an answer · a mistake costs 15 points'},
    build(G,R){
      const U=T.keluarga(R),tl=tall();U.view(tl?2.4:3.2,0.6,1.9);
      G.say(L('Bu Guru: "Menabung sedikit demi sedikit lama-lama menjadi bukit. Jangan lupa berbagi, ya!"','Teacher: "Little by little, your savings grow into a mountain. And do not forget to share!"'));
      G.task('bagi',L('Bagi uang 3 kali','Divide the money 3 times'),3,40);
      G.task('catat',L('Baca 3 catatan uang','Read 3 money diaries'),3,30);
      G.task('sikap',L('Pilih 4 sikap bijak','Make 4 wise choices'),4,20);
      const card=U.card('');let phase='',n=0,now=null;const me=player(U,tl?-1.8:-2.9,-1.3,0.5);kid(U,'guruP',tl?1.9:2.9,-1.4,-0.5);
      /* part 1 */
      const NW={tabung:L('Tabungan','Saving'),berbagi:L('Berbagi','Sharing'),belanja:L('Belanja','Spending')},WC={tabung:m.blue,berbagi:m.pink,belanja:m.orange},PC={2:'½',3:'⅓',4:'¼',5:'⅕'},bs=uang.bagi();let isi={},jars=[],tray=null;
      const sisa=()=>bs[n].n-Object.values(isi).reduce((a,b)=>a+b,0);
      const draw1=()=>{const q=bs[n];card.set(para(L(`Kamu menerima ${q.n} koin.`,`You get ${q.n} coins.`),'font-weight:900')+`<ul><li><b>${isi.tabung}</b><span>${esc(L(`Tabungan: ${PC[q.a]} bagian`,`Saving: ${PC[q.a]} of it`))}</span></li><li><b>${isi.berbagi}</b><span>${esc(L(`Berbagi: ${PC[q.b]} bagian`,`Sharing: ${PC[q.b]} of it`))}</span></li><li><b>${isi.belanja}</b><span>${esc(L('Belanja: semua sisanya','Spending: all the rest'))}</span></li></ul>`);};
      function p1(){jars.splice(0).forEach(o=>{if(o.el)o.remove();else gone(U,o);});if(tray)gone(U,tray);isi={tabung:0,berbagi:0,belanja:0};const q=bs[n];phase='bagi';
        tray=put(U,new THREE.Group(),0,0,1.75);box(2.6,0.06,0.75,m.wood,tray,[0,0.03,0]);tray.userData.c=Array.from({length:q.n},(_,i)=>coin(tray,-1.05+(i%6)*0.42,0.09,Math.floor(i/6)*0.32-0.16,0.14));
        uang.WADAH.forEach((w,i)=>{const g=put(U,new THREE.Group(),(i-1)*(tl?1.45:1.6),0,0.15);jar(g,WC[w],1.0,0.46);touch(g,[1.35,1.3,1.1],[0,0.55,0]);g.userData.tap=()=>masuk(w,g);jars.push(g,U.tag(g,NW[w],{dy:1.35,color:CO}));});
        card.title(L(`Tiga stoples ${n+1} dari 3`,`Three jars ${n+1} of 3`));draw1();card.fold(false);}
      function masuk(w,g){if(!G.running||phase!=='bagi')return;const q=bs[n],v=V(g.position.x,1.9,0.3);if(isi[w]>=q.isi[w]){U.wrong(G,15,v);G.say(celeng()[0]);return;}
        const c=tray.userData.c.pop(),i=isi[w]++;K.sfx('drop');const a=c.position.clone().add(tray.position),b=v3(...isiJar(i,0.23)).add(g.position);tray.remove(c);put(U,c,a.x,a.y,a.z);K.tween(420,k=>{c.position.lerpVectors(a,b,k);c.position.y+=Math.sin(k*PI)*1.2;}).then(()=>{gone(U,c);c.visible=true;c.position.sub(g.position);g.add(c);});draw1();
        if(sisa()===0){phase='';G.done('bagi',V(0,2,0.3));jars.forEach(o=>{if(!o.el)U.hop(o,0.2);});n++;U.after(1900,()=>{if(n<3)p1();else{jars.splice(0).forEach(o=>{if(o.el)o.remove();else gone(U,o);});gone(U,tray);q2.show();}});}}
      /* part 2: the diary */
      const HR=[L('Senin','Monday'),L('Selasa','Tuesday'),L('Rabu','Wednesday'),L('Kamis','Thursday'),L('Jumat','Friday')];
      const tabel=q=>`<table style="width:100%;border-collapse:collapse;margin:0 0 8px">${q.a.map((v,i)=>`<tr style="border-bottom:1px solid #d4d9de"><td style="padding:2px 0">${esc(HR[i])}</td><td dir="ltr" style="text-align:end;font-weight:900;color:${v>0?'#21703f':'#b3212c'}">${q.jenis==='hilang'&&i===q.i?'?':(v>0?'+':'−')+Math.abs(v)}</td></tr>`).join('')}${q.jenis==='hilang'?`<tr><td style="padding:2px 0;font-weight:900">${esc(L('Sisa','Left over'))}</td><td dir="ltr" style="text-align:end;font-weight:900">${q.sisa}</td></tr>`:''}</table>`;
      const QC={sisa:L('Berapa koin sisanya di akhir hari Jumat?','How many coins are left at the end of Friday?'),hilang:L('Berapa koin yang dikeluarkan pada hari bertanda tanya?','How many coins were spent on the day with the question mark?'),boros:L('Hari apa uang paling banyak dikeluarkan?','On which day was the most money spent?')};
      const buku=()=>{if(now)gone(U,now);now=put(U,new THREE.Group(),0,0,0.6);const h=grp(now,0,0.75,0);h.rotation.x=0.95;for(const s of [-1,1]){const p=grp(h,0,0,0);p.rotation.z=s*0.1;box(0.95,0.08,1.35,m.green,p,[s*0.49,0,0]);box(0.9,0.09,1.28,m.white,p,[s*0.48,0.02,0],null,false);for(let i=0;i<5;i++)box(0.7,0.01,0.03,i%2?m.red:m.blue,p,[s*0.48,0.07,-0.42+i*0.2],null,false);}part(cyl(0.6,0.3),m.wood,now,[0,0.15,0]);for(let i=0;i<4;i++)coin(now,-1.25+(i%2)*0.1,0.03+i*0.055,0.4,0.16);const pc=grp(now,1.2,0.1,0.35,0.6);PAK.pensil(pc);U.hop(now,0.15);};
      const q2=quiz(U,G,card,{list:uang.catat().map(q=>({...q,opsi:q.jenis==='boros'?q.opsi.map(i=>HR[i]):q.opsi})),task:'catat',basis:28,title:i=>L(`Catatan uang ${i+1} dari 3`,`Money diary ${i+1} of 3`),hint:()=>celeng()[1],body:q=>tabel(q)+para(QC[q.jenis],'margin:0;font-weight:900'),show:()=>{card.el.classList.add('tall');buku();},pos:()=>V(0,2,0.6),next:()=>{card.el.classList.remove('tall');q3.show();}});
      /* part 3 */
      const SK={temu:[L('Kamu menemukan dompet di halaman sekolah. Apa yang kamu lakukan?','You find a wallet in the school yard. What do you do?'),L('Menyerahkannya kepada guru','Hand it to a teacher'),L('Menyimpannya diam-diam','Keep it and tell nobody'),L('Membelanjakan isinya','Spend the money in it')],
        pinjam:[L('Kamu meminjam 3 koin dari teman. Apa yang harus kamu lakukan?','You borrowed 3 coins from a friend. What should you do?'),L('Mengembalikannya tepat waktu','Give them back on time'),L('Menunggu sampai temanmu lupa','Wait until your friend forgets'),L('Meminjam lagi dari teman lain','Borrow more from someone else')],
        hadiah:[L('Muncul tulisan "Kamu menang hadiah! Masukkan kata sandi Ibu." Apa yang kamu lakukan?','A message says "You won a prize! Type in your mother\'s password." What do you do?'),L('Menutupnya dan memberi tahu orang tua','Close it and tell your parents'),L('Mengisi kata sandinya','Type in the password'),L('Mengirimkannya ke teman','Send it to a friend')],
        iklan:[L('Iklan berkata "Beli sekarang, besok habis!" Apa yang sebaiknya kamu lakukan?','An advert says "Buy now, gone tomorrow!" What should you do?'),L('Berpikir dulu apakah kamu membutuhkannya','Think first about whether you need it'),L('Langsung membelinya','Buy it at once'),L('Meminjam uang untuk membelinya','Borrow money to buy it')],
        rusak:[L('Roda mobil mainanmu lepas. Apa yang paling hemat?','A wheel came off your toy car. What saves the most money?'),L('Memperbaikinya bersama Ayah','Mend it together with Dad'),L('Membuangnya','Throw it away'),L('Membeli tiga yang baru','Buy three new ones')]};
      const BS={temu(g){box(1.0,0.14,0.7,m.woodD,g,[0,0.09,0]);box(1.0,0.14,0.68,m.wood,g,[0,0.24,0]);box(0.22,0.32,0.72,m.woodD,g,[0.42,0.17,0]);part(cyl(0.05,0.03),m.gold,g,[0.42,0.34,0.15]);for(let i=0;i<3;i++)coin(g,-0.75-i*0.05,0.03+i*0.05,0.45,0.13);},
        pinjam(g){for(let i=0;i<3;i++)coin(g,-0.42+i*0.42,0.45,0,0.22,[PI/2,0,0]);part(ell(0.75,0.12,0.4),X.sheet,g,[0,0.12,0]);},
        hadiah(g){box(1.4,0.95,0.09,m.dark,g,[0,0.85,0]);box(1.28,0.83,0.02,new THREE.MeshBasicMaterial({color:0xffe9a8}),g,[0,0.85,0.05],null,false);box(0.42,0.32,0.04,m.red,g,[0,0.82,0.07]);box(0.09,0.34,0.045,m.yellow,g,[0,0.82,0.072],null,false);box(0.5,0.08,0.045,m.yellow,g,[0,1.0,0.072],null,false);box(0.5,0.06,0.4,m.grey,g,[0,0.04,0]);box(0.1,0.4,0.06,m.grey,g,[0,0.22,-0.03]);},
        iklan(g){box(1.35,0.85,0.08,m.red,g,[0,1.05,0]);box(1.22,0.72,0.02,m.yellow,g,[0,1.05,0.045],null,false);part(cyl(0.24,0.03),m.white,g,[0,1.05,0.06],[PI/2,0,0],false);box(0.035,0.17,0.02,m.dark,g,[0,1.12,0.085],null,false);box(0.13,0.035,0.02,m.dark,g,[0.05,1.05,0.085],null,false);for(const s of [-1,1])box(0.07,0.65,0.07,m.woodD,g,[s*0.5,0.32,0]);},
        rusak(g){box(1.05,0.26,0.55,m.red,g,[0,0.32,0]);box(0.55,0.26,0.5,m.white,g,[-0.06,0.56,0]);for(const [x,z] of [[-0.32,-0.27],[-0.32,0.27],[0.32,-0.27]])part(cyl(0.16,0.1),m.dark,g,[x,0.16,z],[PI/2,0,0]);const r=grp(g,0.75,0.06,0.55);part(cyl(0.16,0.1),m.dark,r);part(cyl(0.07,0.11),m.white,r,null,null,false);}};
      const q3=quiz(U,G,card,{list:uang.sikap().map(id=>({id,opsi:SK[id].slice(1)})),task:'sikap',title:i=>L(`Sikap bijak ${i+1} dari 4`,`Wise choice ${i+1} of 4`),hint:()=>celeng()[2],body:q=>para(SK[q.id][0],'margin:0'),
        show:q=>{if(now)gone(U,now);now=panggung(U,0,0.6);const h=grp(now,0,0.08,0);BS[q.id](h);h.rotation.y=-0.25;h.scale.setScalar(1.1);U.hop(h,0.2);},pos:()=>V(0,2.1,0.6),next:()=>wave(U,me)});
      p1();
    }
  }]
});
})();
