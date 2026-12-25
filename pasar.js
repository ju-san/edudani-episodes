/* Episode pack: Unit "Pasar & Toko Cilik" (psr1-psr3): spending exactly the right amount, weights and prices, good manners at the market; bar codes, checking a receipt, offers; what has to be sold first, stock, a shelf puzzle.
   Needs tempat.js to tempat6.js (pasarPagi, toko) before it in index.json. uang.js already has needs and wants, the cheapest pack, profit and saving; unit4.js giving change with coins; kali.js discounts in percent: not repeated here.
   Everything is picked at random by K.belanja, plain data without 3D, checked by test/pasar.mjs. Prices are in "koin": nothing belongs to one country. */
(function(){
const rnd=n=>Math.floor(Math.random()*n);
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};
const lain=(b,s)=>shuffle([...new Set(s)].filter(x=>x!==b&&(typeof x!=='number'||x>0))).slice(0,2);

const belanja={
  BUAH:['apel','jeruk','pisang','tomat','wortel','terung','anggur','jagung'],
  BARANG:['susu','roti','telur','jus','keju','yogurt','selai','kaleng','sabun','beras'],
  // six prices; k of them make exactly t coins (there may be two ways, never more)
  cara(h,k,t){const o=[];const f=(i,p)=>{if(p.length===k){if(p.reduce((a,j)=>a+h[j],0)===t)o.push(p);return;}for(;i<h.length;i++)f(i+1,[...p,i]);};f(0,[]);return o;},
  pas(){return [2,3,3].map((k,r)=>{for(;;){const h=shuffle([3,4,5,6,7,8,9,10,11,12,13,14]).slice(0,6),t=shuffle(h).slice(0,k).reduce((a,b)=>a+b,0),c=belanja.cara(h,k,t);if(c.length>2||r&&t<18)continue;return {ids:shuffle(belanja.BUAH).slice(0,6),h,k,t,jawab:c[0]};}});},
  // weights: f in quarters of a kilogram
  berat(){return shuffle(['gram','harga','kantong','bersih']).map(j=>{const f=[1,2,3,6][rnd(4)],p=4*(2+rnd(5)),n=[4,5,6][rnd(3)],s=[200,250,300,500][rnd(4)],k=100*(2+rnd(4)),b=100*(5+rnd(9));
      const x={gram:f*250,harga:p*f/4,kantong:n*s,bersih:b}[j];return {j,f,p,n,s,k,t:b+k,opsi:[x,...lain(x,{gram:[250,500,750,1000,1500,1250].filter(v=>Math.abs(v-x)<=750),harga:[p,p*f/4+p/4,Math.abs(p*f/4-p/4),p/2],kantong:[n*s+s,n*s-s,n*s+100],bersih:[b+k,b+100,b-100,b+2*k]}[j])]};});},
  SOPAN:['antre','tawar','pegang','tas','jatuh','sampah'],sopan:()=>shuffle(belanja.SOPAN).slice(0,4), // the first answer is right
  // the bars under a product: all the digits together have to be a multiple of 10
  kode(){return [4,5,6,7].map(n=>{const d=Array.from({length:n},()=>rnd(10)),i=rnd(n),s=d.reduce((a,b,k)=>k===i?a:a+b,0),x=(10-s%10)%10;d[i]=x;return {d,i,s,opsi:[x,...shuffle([0,1,2,3,4,5,6,7,8,9].filter(v=>v!==x)).slice(0,2)]};});},
  // a receipt of four lines, number x price = amount; one amount is wrong
  nota(){return [0,1,2].map(r=>{const ids=shuffle(belanja.BARANG).slice(0,4),g=rnd(4);return {g,isi:ids.map((id,i)=>{const n=2+rnd(r?7:4),p=3+rnd(r?9:6),t=n*p,b=shuffle([t+p,t-p,t+n,t-n,t+10,t-1,t+1].filter(v=>v>0&&v!==t));return {id,n,p,t:i===g?b[0]:t};})};});},
  bayar(){return shuffle(['gratis','kupon','patungan','kembali']).map(j=>{const p=3+rnd(7),k=2+rnd(2),t=30+rnd(25),c=[5,10][rnd(2)],n=[3,4][rnd(2)],q=6+rnd(9),a=2+rnd(3),b=4+rnd(6),h=p+2,u=a*h+b<50?50:100;
      const x={gratis:2*k*p,kupon:t-c,patungan:q,kembali:u-a*h-b}[j];return {j,p,k,t,c,n,q,a,b,h,u,opsi:[x,...lain(x,{gratis:[3*k*p,k*p,2*k*p+p],kupon:[t,t-c-5,t-c+1,t-c-10],patungan:[q+1,q-1,q*2,q+3],kembali:[x+b,x+10,x-10,x+h]}[j])]};});},
  // which of the four has to be sold first? times in days, weeks and months
  HARI:{hari:1,minggu:7,bulan:30},
  dulu(){return [0,1,2].map(()=>{for(;;){const w=shuffle([...Array.from({length:3},()=>['hari',3+rnd(18)]),...Array.from({length:3},()=>['minggu',1+rnd(5)]),['bulan',1+rnd(2)]]).slice(0,4).map(([s,n])=>({s,n,d:n*belanja.HARI[s]})).sort((a,b)=>a.d-b.d);if(w.some((x,i)=>i&&x.d-w[i-1].d<2)||new Set(w.map(x=>x.s)).size<2||w.every((x,i)=>!i||x.n>w[i-1].n))continue;const ids=shuffle(belanja.BARANG.filter(x=>x!=='sabun')).slice(0,4);return w.map((x,i)=>({...x,id:ids[i]}));}});},
  stok(){return shuffle(['sisa','pesan','cukup','dus']).map(j=>{const a=20+rnd(20),b=5+rnd(14),c=10+rnd(15),k=[4,5,6,8][rnd(4)],n=3+rnd(6),s=4+rnd(12),r=1+rnd(k-1);
      const x={sisa:a-b+c,pesan:n,cukup:n,dus:n*k+r}[j];return {j,a,b,c,k,n,s,r,t:j==='pesan'?n*k+s:n*k,opsi:[x,...lain(x,{sisa:[a-b,a+b+c,a-b+c+10,a-b+c-2],pesan:[n+1,n-1,n+2],cukup:[n+1,n-1,n+3],dus:[n*k,n*k+r+k,n*k-r]}[j])]};});},
  /* a shelf of n x n: every kind once in every row and every column; 0 = empty. Only one way to fill it */
  hitung(p,n,maks=2){let c=0;const q=p.slice(),f=()=>{const i=q.indexOf(0);if(i<0){c++;return;}const y=Math.floor(i/n),x=i%n;for(let v=1;v<=n&&c<maks;v++){let ok=true;for(let k=0;k<n;k++)if(q[y*n+k]===v||q[k*n+x]===v)ok=false;if(!ok)continue;q[i]=v;f();q[i]=0;}};f();return c;},
  rak(){return [[3,4],[3,6],[4,8]].map(([n,kosong])=>{for(;;){const b=shuffle([...Array(n).keys()]),kk=shuffle([...Array(n).keys()]),v=shuffle([...Array(n).keys()].map(i=>i+1)),jawab=[];for(let y=0;y<n;y++)for(let x=0;x<n;x++)jawab.push(v[(b[y]+kk[x])%n]);const p=jawab.slice();shuffle([...p.keys()]).slice(0,kosong).forEach(i=>{p[i]=0;});if(belanja.hitung(p,n)!==1)continue;return {n,p,jawab,ids:shuffle(['jus','susu','roti','selai','kaleng','yogurt','keju']).slice(0,n)};}});}
};
K.belanja=belanja;
if(!K.kit||!K.tempat||!K.tempat.toko)return; // plain data only (tests)

const {m,PI,V}=K.kit,L=K.kit.L||((id)=>id),T=K.tempat,{box,part,ell,lathe,M}=K,X=T.mat;
const {put,grp,wave,para,big,cyl,ball,cone,quiz,touch,panggung,simpan,kisiL}=T.alat,{tall,ring,batang,tulis,orang,pentas}=T.alat2;
const CO='#c06a1e',SH='#8f4c10';
const besi=M(0x5f6871),steelD=M(0x8f9aa4,{rough:0.45}),krem=M(0xf7efe2),kardusM=M(0xc49a68),papanM=M(0x3f9a78),anyam=M(0xc99a5b),kantongM=M(0xe9dcc0),kuningM=M(0xfff0c4);
const kiri=t=>'\u2066'+t+'\u2069';
const teks=(g,t,w,h,p,rot,c='#17202b')=>{const o=tulis(t,w,h,c);o.position.set(...p);if(rot)o.rotation.set(...rot);g.add(o);return o;};
const tombol=(t,on=true)=>`<div class="opts"><button type="button" data-go="1"${on?'':' disabled'} style="flex-basis:100%;min-height:46px">${T.esc(t)}</button></div>`;
const koin=(g,p,r=0.16)=>{const o=grp(g,...p);part(cyl(r,0.05),m.gold,o,[0,0.025,0]);ring(o,r*0.72,0.012,X.banana,[0,0.052,0],[PI/2,0,0]);return o;};
const KN=n=>L(`${n} koin`,`${n} coins`);

/* ---------- the scales and other things for the questions ---------- */
const timbang=(g,isi,t)=>{box(0.95,0.32,0.62,m.teal,g,[0,0.18,0]);box(0.5,0.17,0.02,m.dark,g,[0,0.18,0.315],null,false);if(t)teks(g,t,0.46,0.15,[0,0.18,0.33],null,'#9ff0c0');part(cyl(0.06,0.1),besi,g,[0,0.38,0]);part(cyl(0.5,0.05,0.42),X.steel,g,[0,0.45,0]);const o=grp(g,0,0.47,0);isi.forEach(([id,x,z,r])=>{const h=grp(o,x,0,z,r||0);T.buah[id](h);});return o;};
const kantong=(g,p,s=1)=>{const o=grp(g,...p);o.scale.setScalar(s);part(lathe([[0,0],[0.2,0],[0.25,0.1],[0.22,0.3],[0.12,0.4],[0.17,0.5],[0,0.46]],24),kantongM,o);ring(o,0.125,0.018,m.red,[0,0.4,0],[PI/2,0,0]);return o;};
const keranjang=(g,p,s=1)=>{const o=grp(g,...p);o.scale.setScalar(s);part(new THREE.CylinderGeometry(0.36,0.27,0.3,28,1),anyam,o,[0,0.15,0]);ring(o,0.35,0.025,M(0xa97b42),[0,0.3,0],[PI/2,0,0]);ring(o,0.33,0.02,M(0xa97b42),[0,0.3,0],null,PI);return o;};
const BM={
  gram(g){timbang(g,[['tomat',-0.18,0.05],['tomat',0.16,0.1],['tomat',0,-0.17]],'? g');},
  harga(g){timbang(g,[['jeruk',-0.18,0.05],['jeruk',0.16,0.1],['jeruk',0,-0.17]],null);koin(g,[0.62,0,0.42]);koin(g,[0.66,0.05,0.4]);koin(g,[0.34,0,0.6]);},
  kantong(g){for(const [x,z] of [[-0.5,0.1],[0,-0.2],[0.5,0.1],[-0.22,0.42],[0.25,0.45]])kantong(g,[x,0,z],0.95);},
  bersih(g){const o=timbang(g,[],'? g');const k=keranjang(o,[0,0.02,0],1.05);for(const [x,z] of [[-0.14,0],[0.14,0.05],[0,-0.13]])T.buah.apel(grp(k,x,0.2,z));}
};
const SP={
  antre(g){for(let i=0;i<4;i++){const x=-0.75+i*0.5;box(0.34,0.012,0.4,i?m.blue:m.green,g,[x,0.01,0]);teks(g,String(4-i),0.24,0.28,[x,0.02,0],[-PI/2,0,0],'#ffffff');}batang(g,[0.98,0,-0.1],[0.98,0.8,-0.1],0.03,besi);box(0.5,0.3,0.04,m.yellow,g,[0.98,0.9,-0.1]);teks(g,'→',0.36,0.24,[0.98,0.9,-0.075]);},
  tawar(g){T.buah.anggur(grp(g,-0.45,0,0.05));T.buah.anggur(grp(g,-0.2,0,0.25,0.6));for(const [x,y,c,s,t] of [[0.05,0.95,m.white,-1,'10'],[0.62,0.62,kuningM,1,'8']]){const o=grp(g,x,y,0);part(ell(0.33,0.22,0.07),c,o);part(cone(0.08,0.2,14),c,o,[s*0.2,-0.22,0],[0,0,PI-s*0.5]);teks(o,t,0.36,0.26,[0,0,0.08]);}},
  pegang(g){box(1.1,0.1,0.7,m.wood,g,[0,0.05,0]);for(const [x,z] of [[-0.35,-0.12],[0,-0.15],[0.35,-0.1],[-0.18,0.17],[0.2,0.17]])T.buah.tomat(grp(g,x,0.1,z));T.buah.tomat(grp(g,0.05,0.45,0));},
  tas(g){const o=grp(g);box(0.72,0.62,0.36,m.green,o,[0,0.33,0]);for(const z of [-0.12,0.12])ring(o,0.2,0.025,M(0x2f7a3a),[0,0.64,z],null,PI);T.daur&&T.daur(grp(o,0,0.32,0.185),0.13,m.white);T.buah.wortel(grp(o,-0.12,0.6,0,1.2));T.buah.jagung(grp(o,0.15,0.6,0,-0.4));},
  jatuh(g){for(const [x,z,r] of [[-0.55,0.3,0.4],[-0.2,0.5,1.7],[0.3,0.4,2.4],[0.62,0.1,0.2]])T.buah.jeruk(grp(g,x,0,z,r));const o=grp(g,-0.05,0.18,-0.25);o.rotation.z=1.1;keranjang(o,[0,-0.15,0],1);},
  sampah(g){part(new THREE.CylinderGeometry(0.34,0.27,0.7,28),m.teal,g,[0.35,0.35,0]);part(cyl(0.36,0.05),m.dark,g,[0.35,0.72,0]);T.buah.pisang(grp(g,-0.45,0,0.25,0.5));box(0.24,0.02,0.18,m.white,g,[-0.2,0.02,0.5],[0,0.5,0],false);box(0.2,0.02,0.2,krem,g,[-0.62,0.02,-0.15],[0,1.1,0],false);}
};

const pasarH=()=>[L('Belum pas. Coba tukar satu barang dengan yang lebih murah atau lebih mahal.','Not the right amount. Try swapping one thing for a cheaper or a dearer one.'),L('Belum tepat. Ingat, 1 kilogram sama dengan 1.000 gram.','Not quite. Remember, 1 kilogram is 1,000 grams.'),L('Belum tepat. Pilih yang sopan dan jujur kepada semua orang.','Not quite. Choose what is polite and honest to everyone.')];
const kasirH=()=>[L('Belum tepat. Jumlahkan angka yang terlihat, lalu cari berapa lagi sampai kelipatan 10.','Not quite. Add up the digits you can see, then find how many more make a multiple of 10.'),L('Baris itu sudah benar. Kalikan jumlah barang dengan harganya di baris lain.','That line is correct. Multiply the number of things by the price in the other lines.'),L('Belum tepat. Baca lagi aturannya, lalu hitung selangkah demi selangkah.','Not quite. Read the rule again, then work it out step by step.')];
const rapiH=()=>[L('Ada yang lebih cepat habis waktunya. Ubah semuanya ke hari dulu.','Something else runs out sooner. Turn everything into days first.'),L('Belum tepat. Barang terjual dikurangi, barang datang ditambah.','Not quite. Take away what was sold and add what arrived.'),L('Raknya belum benar. Cari baris atau kolom yang berisi barang kembar.','The shelf is not right yet. Look for a row or a column with two of the same.')];

K.addPack({
  units:[{id:'u46',premium:true,title:{id:'Pasar & Toko Cilik',en:'Market & Little Shop'},color:CO,shade:SH}],
  episodes:[
  /* ---- at the market ---- */
  {
    id:'psr1',unit:'u46',no:127,says:pasarH,
    title:{id:'Belanja Tepat',en:'Exactly the Right Amount'},color:CO,shade:SH,icon:'bag',
    blurb:{id:'Di pasar pagi: habiskan koin dengan tepat, hitung berat dan harga, lalu berbelanja dengan sopan',en:'At the morning market: spend exactly the right number of coins, work with weights and prices, and shop politely'},time:240,max:370,
    goal:{id:'Pasar sudah buka! Pilih barang yang harganya tepat sejumlah koinmu, hitung berat belanjaan, lalu tunjukkan sikap yang sopan.',
          en:'The market is open! Choose things that cost exactly as many coins as you have, work out the weights, then show good manners.'},
    how:{id:'Ketuk barang untuk memilihnya · hitung berat dan harganya · pilih sikap yang sopan · salah mengurangi 15 poin',en:'Tap things to choose them · work out weights and prices · choose what is polite · a mistake costs 15 points'},
    build(G,R){
      const U=T.pasarPagi(R),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Bu Guru: "Sebelum membeli, hitung dulu uangmu. Penjual juga senang kalau pembelinya ramah."','Teacher: "Count your money before you buy. Sellers are happy when their customers are friendly."'));
      G.task('pas',L('Belanja tepat 3 kali','Spend the exact amount 3 times'),3,26);
      G.task('berat',L('Hitung 4 soal berat','Work out 4 weights'),4,20);
      G.task('sopan',L('Pilih 4 sikap di pasar','Choose 4 good manners'),4,18);
      const card=U.card(''),{me}=orang(U),ps=pentas(U),kp=simpan(U);let klik=null;
      const Q=belanja.pas();
      const p1=n=>{kp.clear();klik=null;if(n===3){q2.show();return;}const q=Q[n],pilih=new Set();let live=true;
        const gambar=()=>{card.set(para(L(`Kamu punya ${q.t} koin. Pilih ${q.k} barang yang harganya tepat ${q.t} koin.`,`You have ${q.t} coins. Choose ${q.k} things that cost exactly ${q.t} coins.`),'font-weight:900')+para(L(`Sudah dipilih: ${pilih.size} dari ${q.k}`,`Chosen: ${pilih.size} of ${q.k}`),'margin:0 0 6px')+tombol(L('Bayar','Pay'),live&&pilih.size===q.k));};
        q.ids.forEach((id,i)=>{const [x,z,dy]=kisiL(i,6,tl),g=kp.keep(panggung(U,x,z,0.6)),h=grp(g,0,0.08,0,-0.2);T.buah[id](h);h.scale.setScalar(1.75);kp.keep(U.tag(grp(g,0,0,0.6),KN(q.h[i]),{dy:dy/2,below:true,cls:'big',color:CO}));touch(g,[1.3,1.4,1.3],[0,0.55,0]);
          g.userData.tap=()=>{if(!live||!G.running)return;if(pilih.has(i))pilih.delete(i);else{if(pilih.size>=q.k){U.hop(g,0.05,200);return;}pilih.add(i);}K.sfx('pick');g.userData.alas.material.color.setHex(pilih.has(i)?0xffd768:0xffffff);U.hop(g,0.2);gambar();};});
        card.title(L(`Belanja tepat ${n+1} dari 3`,`The exact amount ${n+1} of 3`));gambar();card.fold(false);
        klik=()=>{if(!live)return;const w=V(0,1.7,0.6);if([...pilih].reduce((a,i)=>a+q.h[i],0)!==q.t){U.wrong(G,15,w);G.say(pasarH()[0]);return;}live=false;gambar();G.done('pas',w);U.after(1500,()=>p1(n+1));};};
      card.on(b=>{if(b.dataset.go&&klik&&G.running)klik();});
      const F={1:'¼',2:'½',3:'¾',6:'1½'},GR=x=>kiri(x+' g');
      const QB={gram:q=>[L(`Resepnya meminta ${F[q.f]} kg tomat.`,`The recipe asks for ${F[q.f]} kg of tomatoes.`),L('Berapa gram itu?','How many grams is that?')],harga:q=>[L(`Harga 1 kg jeruk ${q.p} koin. Kita membeli ${F[q.f]} kg.`,`1 kg of oranges costs ${q.p} coins. We buy ${F[q.f]} kg.`),L('Berapa koin yang harus dibayar?','How many coins do we have to pay?')],
        kantong:q=>[L(`Ada ${q.n} kantong beras. Setiap kantong beratnya ${q.s} gram.`,`There are ${q.n} bags of rice. Each bag weighs ${q.s} grams.`),L('Berapa gram semuanya?','How many grams is that altogether?')],bersih:q=>[L(`Apel di dalam keranjang beratnya ${q.t} gram. Keranjang kosong beratnya ${q.k} gram.`,`The apples in the basket weigh ${q.t} grams. The empty basket weighs ${q.k} grams.`),L('Berapa gram apelnya saja?','How many grams are the apples alone?')]};
      const q2=quiz(U,G,card,{list:belanja.berat().map(q=>({...q,opsi:q.opsi.map(x=>q.j==='harga'?KN(x):GR(x))})),task:'berat',basis:28,title:i=>L(`Berat dan harga ${i+1} dari 4`,`Weight and price ${i+1} of 4`),hint:q=>({gram:pasarH()[1],harga:L('Belum tepat. Cari dulu harga seperempat kilogram.','Not quite. First find the price of a quarter of a kilogram.'),kantong:L('Belum tepat. Kalikan jumlah kantong dengan berat satu kantong.','Not quite. Multiply the number of bags by the weight of one bag.'),bersih:L('Belum tepat. Kurangi dengan berat keranjangnya.','Not quite. Take away the weight of the basket.')}[q.j]),body:q=>para(QB[q.j](q)[0])+para(QB[q.j](q)[1],'margin:0;font-weight:900'),show:q=>ps.tampil(BM[q.j],{s:1.45,r:1.15}),pos:()=>V(0,2,0.6),next:()=>{ps.hapus();q3.show();}});
      const QS={antre:[L('Pembeli lain sudah berdiri lebih dulu. Apa yang kamu lakukan?','Other customers were there first. What do you do?'),L('Berdiri di belakang dan menunggu giliran','Stand at the back and wait for my turn'),L('Menyelip ke depan','Squeeze in at the front'),L('Berteriak supaya dilayani dulu','Shout so that I am served first')],
        tawar:[L('Kamu ingin menawar harga anggur. Bagaimana cara yang baik?','You would like a lower price for the grapes. What is a good way?'),L('Bertanya dengan ramah dan menerima jawabannya','Ask kindly and accept the answer'),L('Memaksa sampai penjualnya menyerah','Insist until the seller gives in'),L('Mengejek barang dagangannya','Make fun of the goods')],
        pegang:[L('Kamu ingin memilih tomat yang segar. Apa yang sebaiknya kamu lakukan?','You want to choose fresh tomatoes. What should you do?'),L('Melihat dan memegangnya pelan-pelan','Look at them and hold them gently'),L('Menekan semuanya kuat-kuat','Squeeze every one of them hard'),L('Menggigitnya sebelum membayar','Take a bite before paying')],
        tas:[L('Kita akan pergi ke pasar. Apa yang sebaiknya dibawa dari rumah?','We are going to the market. What is good to bring from home?'),L('Tas belanja yang bisa dipakai lagi','A shopping bag we can use again'),L('Bantal dan selimut','A pillow and a blanket'),L('Tidak perlu apa-apa, minta banyak kantong plastik','Nothing, we just ask for lots of plastic bags')],
        jatuh:[L('Kamu tidak sengaja menyenggol keranjang jeruk sampai tumpah. Apa yang kamu lakukan?','You bump into a basket of oranges by accident and it tips over. What do you do?'),L('Meminta maaf dan membantu memungutnya','Say sorry and help to pick them up'),L('Pergi diam-diam','Walk away quietly'),L('Menyalahkan orang lain','Blame somebody else')],
        sampah:[L('Kamu selesai makan pisang di pasar. Di mana kulitnya dibuang?','You have finished a banana at the market. Where does the peel go?'),L('Di tempat sampah','In the bin'),L('Di lantai pasar','On the market floor'),L('Di keranjang penjual','In the seller\'s basket')]};
      const q3=quiz(U,G,card,{list:belanja.sopan().map(id=>({id,opsi:QS[id].slice(1)})),task:'sopan',title:i=>L(`Sikap di pasar ${i+1} dari 4`,`Manners at the market ${i+1} of 4`),hint:()=>pasarH()[2],body:q=>para(QS[q.id][0],'margin:0'),show:q=>ps.tampil(SP[q.id],{s:1.35,r:1.2}),pos:()=>V(0,2,0.6),next:()=>wave(U,me)});
      p1(0);
    }
  },
  /* ---- at the till ---- */
  {
    id:'psr2',unit:'u46',no:128,says:kasirH,
    title:{id:'Kasir Teliti',en:'The Careful Cashier'},color:CO,shade:SH,icon:'search',
    blurb:{id:'Di toko cilik: lengkapi kode batang, temukan nota yang keliru, dan hitung yang harus dibayar',en:'In the little shop: complete the bar codes, find the mistake on the receipt and work out what to pay'},time:245,max:372,
    goal:{id:'Hari ini kamu kasirnya! Cari angka yang hilang di kode batang, periksa nota yang keliru, lalu hitung pembayaran dengan teliti.',
          en:'Today you are the cashier! Find the missing digit of each bar code, check the receipts, then work out the payments carefully.'},
    how:{id:'Jumlah semua angka kode harus kelipatan 10 · ketuk baris nota yang keliru · hitung pembayarannya · salah mengurangi 15 poin',en:'The digits of a code add up to a multiple of 10 · tap the wrong line on the receipt · work out the payment · a mistake costs 15 points'},
    build(G,R){
      const U=T.toko(R),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Pak Guru: "Kode batang membantu kasir mengenali barang. Angka-angkanya juga membantu menemukan kesalahan."','Teacher: "A bar code tells the till which product it is. Its digits also help to catch mistakes."'));
      G.task('kode',L('Lengkapi 4 kode batang','Complete 4 bar codes'),4,19);
      G.task('nota',L('Temukan 3 nota yang keliru','Find 3 mistakes on receipts'),3,25);
      G.task('bayar',L('Hitung 4 pembayaran','Work out 4 payments'),4,20);
      const card=U.card(''),{me}=orang(U,'guruL'),ps=pentas(U),kp=simpan(U),isiK=shuffle(belanja.BARANG);
      /* a big label with bars and digits next to the product */
      const label=(q,n,jw)=>{kp.clear();const g=kp.keep(put(U,new THREE.Group(),0,0,0.5)),W=tl?2.5:2.9,o=grp(g,0,0.12,0);o.rotation.x=tl?-0.4:-0.28;for(const s of [-1,1])box(0.1,0.2,0.6,besi,g,[s*W*0.4,0.1,0.1]);box(W+0.1,1.62,0.09,papanM,o,[0,0.81,-0.055]);box(W,1.52,0.03,m.white,o,[0,0.81,0],null,false);
        const w=(W-0.3)/q.d.length;q.d.forEach((d,i)=>{const x=-W/2+0.15+w*(i+0.5);for(let k=0;k<4;k++){const b=0.02+((d*7+k*3+i)%4)*0.017;box(w*b*1.9,0.86,0.012,m.dark,o,[x+(k-1.5)*w*0.24,1.05,0.02],null,false);}const kos=i===q.i&&!jw;if(i===q.i)box(w*0.86,0.44,0.01,jw?M(0xbfeccb):M(0xffe08a),o,[x,0.33,0.018],null,false);teks(o,kos?'?':String(d),w*0.95,0.42,[x,0.33,0.03],null,i===q.i?'#c2333a':'#17202b');});
        const b=grp(g,tl?0:W/2+0.55,0,tl?1.15:0.35,-0.3);b.scale.setScalar(1.25);if(!tl)T.barang[isiK[n]](b);if(!jw)U.hop(g,0.2);};
      const q1=quiz(U,G,card,{list:belanja.kode().map(q=>({...q,opsi:q.opsi.map(x=>kiri(x))})),task:'kode',basis:28,title:i=>L(`Kode batang ${i+1} dari 4`,`Bar code ${i+1} of 4`),hint:()=>kasirH()[0],body:q=>para(L('Kode ini benar kalau jumlah semua angkanya 10, 20, 30, dan seterusnya.','A code is correct when all its digits add up to 10, 20, 30 and so on.'))+para(L('Angka berapa yang hilang?','Which digit is missing?'),'margin:0;font-weight:900'),show:(q,n)=>label(q,n,false),right:(q,n)=>label(q,n,true),pos:()=>V(0,2.1,0.6),next:()=>{kp.clear();p2(0);}});
      /* part 2: a receipt on a board, tap the wrong line */
      const Q=belanja.nota();
      const p2=n=>{kp.clear();if(n===3){q3.show();return;}const q=Q[n],W=tl?2.6:3.1,H=2.1;let live=true;const g=kp.keep(put(U,new THREE.Group(),0,0,0.35)),o=grp(g,0,0.12,0);o.rotation.x=tl?-0.42:-0.3;for(const s of [-1,1])box(0.1,0.2,0.6,besi,g,[s*W*0.4,0.1,0.1]);box(W+0.12,H+0.12,0.09,papanM,o,[0,H/2,-0.055]);box(W,H,0.03,m.white,o,[0,H/2,0],null,false);
        q.isi.forEach((r,i)=>{const y=H-0.28-i*0.515,b=grp(o,0,y,0.02),al=box(W-0.12,0.46,0.02,M(0xeef4f1),b,[0,0,0],null,false);const h=grp(b,-W/2+0.36,-0.17,0.14,-0.2);h.scale.setScalar(0.8);T.barang[r.id](h);teks(b,`${r.n} × ${r.p}`,W*0.34,0.34,[-W*0.09,0,0.02]);teks(b,'=',0.2,0.3,[W*0.14,0,0.02]);const tk=teks(b,String(r.t),W*0.24,0.36,[W*0.32,0,0.02],null,'#1d4f91');touch(b,[W,0.5,0.5],[0,0,0.12]);
          b.userData.tap=()=>{if(!live||!G.running)return;const w=V(0,2-i*0.4,0.8);if(i!==q.g){U.wrong(G,15,w);G.say(kasirH()[1]);return;}live=false;al.material.color.setHex(0xbfeccb);b.remove(tk);teks(b,String(r.n*r.p),W*0.24,0.36,[W*0.32,0,0.02],null,'#1f7a3d');K.sfx('pick');G.done('nota',w);U.after(1700,()=>p2(n+1));};});U.hop(g,0.2);
        card.title(L(`Periksa nota ${n+1} dari 3`,`Check the receipt ${n+1} of 3`));card.set(para(L('Setiap baris: jumlah barang × harga satu barang = total.','Every line: number of things × price of one = total.'))+para(L('Satu baris salah hitung. Ketuk baris itu.','One line is worked out wrongly. Tap that line.'),'margin:0;font-weight:900'));card.fold(false);};
      const BY={gratis(g){for(let i=0;i<3;i++)T.barang.jus(grp(g,-0.5+i*0.5,0,0));const o=grp(g,0.5,0.72,0);part(cyl(0.2,0.04),m.red,o,null,[PI/2,0,0]);teks(o,'0',0.3,0.28,[0,0,0.03],null,'#ffffff');},kupon(g){T.barang.beras(grp(g,-0.45,0,0));T.barang.roti(grp(g,-0.05,0,0.35));const o=grp(g,0.4,0.5,0);o.rotation.z=0.15;box(0.75,0.4,0.03,m.yellow,o);for(let i=0;i<5;i++)box(0.02,0.05,0.035,krem,o,[0.18,-0.16+i*0.08,0],null,false);teks(o,'−',0.3,0.3,[-0.1,0,0.02],null,'#c2333a');},
        patungan(g){box(0.6,0.36,0.6,kardusM,g,[0,0.18,-0.15]);box(0.62,0.37,0.1,m.red,g,[0,0.18,-0.15],null,false);for(const [x,z] of [[-0.6,0.35],[-0.2,0.5],[0.2,0.5],[0.6,0.35]])for(let i=0;i<3;i++)koin(g,[x,i*0.05,z],0.13);},kembali(g){T.mesinKasir(grp(g,0,0,-0.15));for(const [x,z] of [[-0.35,0.45],[0,0.52],[0.35,0.45]])koin(g,[x,0,z],0.14);}};
      const QY={gratis:q=>[L(`Hari ini beli 2 gratis 1. Satu botol jus ${q.p} koin, dan kita mengambil ${3*q.k} botol.`,`Today: buy 2, get 1 free. One bottle of juice is ${q.p} coins, and we take ${3*q.k} bottles.`),L('Berapa koin yang dibayar?','How many coins do we pay?')],kupon:q=>[L(`Belanja ${q.t} koin. Kuponnya memotong ${q.c} koin untuk belanja paling sedikit 30 koin.`,`The shopping costs ${q.t} coins. The coupon takes off ${q.c} coins if you spend at least 30.`),L('Berapa koin yang dibayar?','How many coins do we pay?')],
        patungan:q=>[L(`${q.n} teman membeli bola seharga ${q.n*q.q} koin. Mereka membayar sama banyak.`,`${q.n} friends buy a ball for ${q.n*q.q} coins. They all pay the same.`),L('Berapa koin dari setiap orang?','How many coins from each of them?')],kembali:q=>[L(`Ada ${q.a} susu, masing-masing ${q.h} koin, dan 1 roti ${q.b} koin. Pembeli memberi ${q.u} koin.`,`There are ${q.a} cartons of milk at ${q.h} coins each and 1 loaf of bread for ${q.b} coins. The customer gives ${q.u} coins.`),L('Berapa koin kembaliannya?','How many coins do they get back?')]};
      const q3=quiz(U,G,card,{list:belanja.bayar().map(q=>({...q,opsi:q.opsi.map(KN)})),task:'bayar',basis:28,title:i=>L(`Di meja kasir ${i+1} dari 4`,`At the till ${i+1} of 4`),hint:()=>kasirH()[2],body:q=>para(QY[q.j](q)[0])+para(QY[q.j](q)[1],'margin:0;font-weight:900'),show:q=>ps.tampil(BY[q.j],{s:1.4,r:1.15}),pos:()=>V(0,2,0.6),next:()=>wave(U,me)});
      q1.show();
    }
  },
  /* ---- running the shop ---- */
  {
    id:'psr3',unit:'u46',no:129,says:rapiH,
    title:{id:'Toko yang Rapi',en:'A Tidy Shop'},color:CO,shade:SH,icon:'puzzle',
    blurb:{id:'Di toko cilik: jual yang lebih dulu habis waktunya, hitung stok, dan susun teka-teki rak',en:'In the little shop: sell first what runs out first, work out the stock and solve the shelf puzzle'},time:255,max:372,
    goal:{id:'Sekarang tokonya milikmu! Dahulukan barang yang waktunya hampir habis, hitung persediaan, lalu susun rak dengan rapi.',
          en:'Now the shop is yours! Put first what is nearly out of date, work out the stock, then arrange the shelves neatly.'},
    how:{id:'Ketuk barang dari yang paling cepat habis waktunya · hitung stoknya · ketuk petak rak untuk mengganti isinya · salah mengurangi 15 poin',en:'Tap the goods, starting with the one that runs out soonest · work out the stock · tap a square of the shelf to change it · a mistake costs 15 points'},
    build(G,R){
      const U=T.toko(R),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Bu Guru: "Penjual yang jujur selalu memeriksa tanggal barangnya. Yang sudah lewat tidak boleh dijual."','Teacher: "An honest shopkeeper always checks the dates. Anything out of date must not be sold."'));
      G.task('dulu',L('Urutkan 3 kelompok barang','Put 3 groups of goods in order'),3,24);
      G.task('stok',L('Hitung 4 soal stok','Work out 4 stock questions'),4,20);
      G.task('rak',L('Susun 3 rak','Arrange 3 shelves'),3,26);
      const card=U.card(''),{me}=orang(U),ps=pentas(U),kp=simpan(U);let klik=null;
      const Q=belanja.dulu(),WK={hari:n=>L(`${n} hari`,`${n} days`),minggu:n=>n===1?L('1 minggu','1 week'):L(`${n} minggu`,`${n} weeks`),bulan:n=>n===1?L('1 bulan','1 month'):L(`${n} bulan`,`${n} months`)};
      const p1=n=>{kp.clear();if(n===3){q2.show();return;}const q=Q[n];let k=0;
        shuffle([0,1,2,3]).forEach((id,i)=>{const [x,z,dy]=kisiL(i,4,tl),g=kp.keep(panggung(U,x,z,0.62)),h=grp(g,0,0.08,0,-0.25),b=q[id];T.barang[b.id](h);h.scale.setScalar(1.55);const tg=kp.keep(U.tag(grp(g,0,0,0.6),WK[b.s](b.n),{dy,below:true,cls:'big',color:CO}));touch(g,[1.35,1.4,1.3],[0,0.55,0]);
          g.userData.tap=()=>{if(!G.running||g.userData.set||k>3)return;const w=V(x,1.6,z);if(id!==k){U.wrong(G,15,w);G.say(rapiH()[0]);U.hop(g,0.08,240);return;}k++;g.userData.set=true;K.sfx('pick');g.userData.alas.material.color.setHex(0x8fdca6);tg.el.textContent=k+'. '+WK[b.s](b.n);tg.w=0;tg.el.style.setProperty('--c','#2f9e5b');U.hop(g,0.3);if(k===4){G.done('dulu',w);U.after(1600,()=>p1(n+1));}};});
        card.title(L(`Jual yang mana dulu? ${n+1} dari 3`,`Which goes first? ${n+1} of 3`));card.set(para(L('Label menunjukkan sisa waktu sampai barang tidak boleh dijual. 1 bulan sama dengan 30 hari.','The labels show how long the goods may still be sold. 1 month is 30 days.'))+para(L('Ketuk keempat barang dari yang paling cepat habis waktunya.','Tap all four, starting with the one that runs out soonest.'),'margin:0;font-weight:900'));card.fold(false);};
      const ST={sisa(g){box(1.3,0.05,0.5,m.wood,g,[0,0.03,0]);for(let i=0;i<5;i++)T.barang.kaleng(grp(g,-0.48+i*0.24,0.05,0));},pesan(g){for(const [x,y] of [[-0.35,0],[0.35,0],[0,0.42]]){box(0.62,0.4,0.5,kardusM,g,[x,y+0.2,0]);box(0.1,0.41,0.51,X.banana,g,[x,y+0.202,0],null,false);}},cukup(g){for(const [x,z] of [[-0.4,0],[0,-0.15],[0.4,0]])T.barang.telur(grp(g,x,0,z,0.2));T.barang.telur(grp(g,0,0,0.3));},dus(g){box(0.8,0.5,0.6,kardusM,g,[-0.25,0.25,0]);for(const s of [-1,1])box(0.4,0.02,0.6,M(0xa67c4c),g,[-0.25+s*0.52,0.56,0],[0,0,s*0.7]);for(let i=0;i<3;i++)T.barang.jus(grp(g,-0.47+i*0.22,0.26,0));T.barang.jus(grp(g,0.6,0,0.25));}};
      const QT={sisa:q=>[L(`Pagi ini ada ${q.a} kaleng. Terjual ${q.b}, lalu datang ${q.c} kaleng baru.`,`This morning there were ${q.a} tins. ${q.b} were sold, then ${q.c} new ones arrived.`),L('Berapa kaleng sekarang?','How many tins are there now?')],pesan:q=>[L(`Rak harus berisi ${q.t} sabun. Sekarang ada ${q.s}. Satu kardus berisi ${q.k} sabun.`,`The shelf should hold ${q.t} bars of soap. Now there are ${q.s}. One box holds ${q.k}.`),L('Berapa kardus yang harus dipesan?','How many boxes do we have to order?')],
        cukup:q=>[L(`Ada ${q.t} kotak telur. Setiap hari terjual ${q.k} kotak.`,`There are ${q.t} boxes of eggs. Every day ${q.k} boxes are sold.`),L('Cukup untuk berapa hari?','For how many days is that enough?')],dus:q=>[L(`Di gudang ada ${q.n} kardus jus, masing-masing berisi ${q.k} botol. Di rak ada ${q.r} botol lagi.`,`In the store room there are ${q.n} boxes of juice with ${q.k} bottles each. On the shelf there are ${q.r} more bottles.`),L('Berapa botol semuanya?','How many bottles are there altogether?')]};
      const q2=quiz(U,G,card,{list:belanja.stok().map(q=>({...q,opsi:q.opsi.map(x=>kiri(x))})),task:'stok',basis:28,title:i=>L(`Stok toko ${i+1} dari 4`,`The stock ${i+1} of 4`),hint:q=>({sisa:rapiH()[1],pesan:L('Belum tepat. Hitung dulu berapa sabun yang masih kurang.','Not quite. First work out how many bars are missing.'),cukup:L('Belum tepat. Bagi semua kotak dengan yang terjual setiap hari.','Not quite. Divide all the boxes by what is sold every day.'),dus:L('Belum tepat. Kalikan isi kardusnya dulu, lalu tambah yang di rak.','Not quite. Multiply for the boxes first, then add those on the shelf.')}[q.j]),body:q=>para(QT[q.j](q)[0])+para(QT[q.j](q)[1],'margin:0;font-weight:900'),show:q=>ps.tampil(ST[q.j],{s:1.4,r:1.2}),pos:()=>V(0,2,0.6),next:()=>{ps.hapus();p3(0);}});
      /* part 3: every kind once in every row and column */
      const RK=belanja.rak();
      const p3=n=>{kp.clear();klik=null;if(n===3){wave(U,me);return;}const q=RK[n],d=q.n===3?(tl?1.05:0.98):(tl?0.92:0.82),zc=tl?0.55:0.6,isi=q.p.slice();let live=true;
        const g=kp.keep(put(U,new THREE.Group(),0,0,zc));box(q.n*d+0.2,0.1,q.n*d+0.2,m.woodD,g,[0,0.05,0]);
        const penuh=()=>isi.every(x=>x);
        const gambar=()=>card.set(para(L(`Setiap baris dan setiap kolom harus berisi ${q.n} barang yang berbeda.`,`Every row and every column has to hold ${q.n} different things.`))+para(L('Ketuk petak kuning untuk mengganti barangnya.','Tap a yellow square to change what is on it.'),'margin:0 0 6px;font-weight:900')+tombol(L('Rak selesai','Shelf done'),live&&penuh()));
        q.p.forEach((v,i)=>{const x=(i%q.n-(q.n-1)/2)*d,z=zc+(Math.floor(i/q.n)-(q.n-1)/2)*d,o=kp.keep(put(U,new THREE.Group(),x,0.1,z)),s=d*1.5;box(d*0.93,0.04,d*0.93,v?m.white:M(0xffc53d),o,[0,0.02,0]);let h=null;const taruh=k=>{if(h)o.remove(h);h=grp(o,0,0.04,0,-0.25);h.scale.setScalar(s);T.barang[q.ids[k-1]](h);};if(v){taruh(v);return;}touch(o,[d*0.96,0.7,d*0.96],[0,0.3,0]);
          o.userData.tap=()=>{if(!live||!G.running)return;K.sfx('pick');isi[i]=isi[i]%q.n+1;taruh(isi[i]);U.hop(h,0.12,220);gambar();};});
        card.title(L(`Teka-teki rak ${n+1} dari 3`,`The shelf puzzle ${n+1} of 3`));gambar();card.fold(false);
        klik=()=>{if(!live||!penuh())return;const w=V(0,1.7,zc);if(isi.some((x,i)=>x!==q.jawab[i])){U.wrong(G,15,w);G.say(rapiH()[2]);return;}live=false;gambar();G.done('rak',w);U.after(1500,()=>p3(n+1));};};
      card.on(b=>{if(b.dataset.go&&klik&&G.running)klik();});
      p1(0);
    }
  }]
});
})();
