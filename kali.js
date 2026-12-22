/* Episode pack: Unit "Matematika Lanjutan" (mlj1-mlj3): fast multiplying and dividing, decimals and percent, multiples and factors.
   Needs tempat.js listed before it in index.json. Prices are in "koin", so nothing in it belongs to one country.
   Every sum is made up at random by K.lanjut, plain data without 3D, checked by test/kali.mjs. */
(function(){
const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};
// the right number first, then n others from the list that are different and above zero
const lain=(b,a,n=2)=>[b,...shuffle([...new Set(a)].filter(x=>x>0&&x!==b)).slice(0,n)];
const fpb=(a,b)=>b?fpb(b,a%b):a;

const lanjut={
  fpb,kpk:(a,b)=>a*b/fpb(a,b),
  // --- times tables 3-9, eight different sums ---
  kali(){const s=[];for(let a=3;a<10;a++)for(let b=a;b<10;b++)s.push([a,b]);return shuffle(s).slice(0,8).map(([x,y])=>{const [a,b]=shuffle([x,y]),n=a*b;return {a,b,n,opsi:lain(n,[n-a,n+a,n-b,n+b,n+1,n-2,n+10],3)};});},
  // --- sharing: how many baskets, how many are left over ---
  bagi:()=>[0,0,1,1].map(sisa=>{const isi=3+rnd(5),k=3+rnd(4),r=sisa?1+rnd(isi-1):0,n=isi*k+r;return {n,isi,k,r,sisa,opsi:sisa?lain(r,[r+1,r-1,k,isi-r,r+2]):lain(k,[k-1,k+1,k+2,isi])};}),
  // --- a times two digits, split into tens and ones ---
  pecah:()=>[0,1,2].map(()=>{const a=3+rnd(5),p=10*(1+rnd(3)),s=2+rnd(7),n=a*(p+s);return {a,p,s,n,opsi:lain(n,[n-10,n+10,n+a,a*p+s])};}),
  // --- colour a board of a hundred; bentuk: how the number is written ---
  PECAHAN:[[1,2],[1,4],[3,4],[1,5],[2,5],[3,5],[4,5],[3,10],[7,10],[9,10]],
  papan(){const [p]=shuffle(lanjut.PECAHAN),pakai=new Set([p[0]*100/p[1]]),baru=f=>{for(;;){const v=f();if(!pakai.has(v)){pakai.add(v);return v;}}};
    return [{bentuk:'persen',v:baru(()=>10*(2+rnd(7)))},{bentuk:'desimal',v:baru(()=>10*(1+rnd(8))+1+rnd(9))},{bentuk:'pecahan',v:p[0]*100/p[1],p},{bentuk:'persepuluh',v:baru(()=>10*(1+rnd(9)))}];},
  // --- pairs that are the same number: four values, each written in two ways ---
  pasang(){const f=shuffle(lanjut.PECAHAN).slice(0,4);return shuffle(f.flatMap((p,i)=>{const v=p[0]*100/p[1],a=i%2?['pecahan','desimal']:['pecahan','persen'];return a.map(bentuk=>({v,p,bentuk}));}));},
  diskon:()=>{const s=[];for(const h of [20,40,60,80,100])for(const d of [10,20,25,50])s.push([h,d]);return shuffle(s).slice(0,3).map(([harga,d])=>{const p=harga*d/100,n=harga-p;return {harga,d,p,n,opsi:lain(n,[p,n+5,n-5,harga-d,n+p/2].filter(x=>x===Math.floor(x)))};});},
  // --- stepping stones: in every column one multiple of k, in the right order ---
  batu:()=>shuffle([3,4,6,7,8,9]).slice(0,2).map(k=>{const s=2+rnd(4);return {k,kolom:[0,1,2,3,4].map(i=>{const b=k*(s+i);let x;do x=b+pick([-2,-1,1,2]);while(x%k===0);return {b,x,atas:!!rnd(2)};})};}),
  // --- two lamps that blink every a and every b seconds ---
  LAMPU:[[4,6],[3,4],[6,8],[4,10],[6,9],[3,5],[2,5],[2,7],[10,15],[8,12]],
  lampu:()=>shuffle(lanjut.LAMPU).slice(0,3).map(([a,b])=>{const n=lanjut.kpk(a,b);return {a,b,n,opsi:lain(n,[a+b,n+a,n-a,n+b,a*b])};}),
  // --- the same baskets for all the fruit: as many as possible ---
  BUAH:[[8,12],[12,18],[10,15],[16,24],[12,20],[18,24],[9,15],[6,15],[12,16],[14,21]],
  bagirata:()=>shuffle(lanjut.BUAH).slice(0,3).map(([a,b])=>{const n=fpb(a,b);return {a,b,n,opsi:lain(n,[n-1,n+1,n+2,n*2])};})
};
K.lanjut=lanjut;
if(!K.kit||!K.tempat)return; // plain data only (tests)

const {P,m,PI,V}=K.kit,L=K.kit.L||((id)=>id),T=K.tempat,{box,part,ell,lathe,M}=K,esc=T.esc,X=T.mat;
const {put,grp,kid,me:player,wave,para,big,touch,cyl,ball,cone,quiz,gone,panggung,simpan,kisi,strong}=T.alat;
const CO='#d15a1f',SH='#963c10',v3=(x,y,z)=>new THREE.Vector3(x,y,z),tall=()=>K.camera.aspect<0.9;
const glow=(c,o=1)=>new THREE.MeshBasicMaterial({color:c,toneMapped:false,transparent:o<1,opacity:o,depthWrite:o===1});
const steel=M(0xaab3bc,{rough:0.35}),kosongM=M(0xf4f1e8),isiM=M(0xf0803c),isiM2=M(0xe96a26);
const des=v=>(v/100).toLocaleString(K.locale?K.locale():'id-ID',{maximumFractionDigits:2});
const tulis=q=>q.bentuk==='persen'?`${q.v}%`:q.bentuk==='pecahan'?`${q.p[0]}/${q.p[1]}`:des(q.v);
// a fraction written the way it is in a book
const cantik=q=>q.bentuk==='pecahan'?`<p dir="ltr" style="margin:0 auto 8px;width:max-content;font-size:24px;font-weight:900;line-height:1.1;text-align:center"><span style="display:block;border-bottom:3px solid;padding:0 8px">${q.p[0]}</span><span style="display:block;padding:0 8px">${q.p[1]}</span></p>`:`<p dir="ltr" style="margin:0 0 8px;font-size:28px;font-weight:900;text-align:center">${tulis(q)}</p>`;
const jeruk=(g,x,y,z,r=0.1)=>{const o=grp(g,x,y,z);part(ball(r,14,10),m.orange,o,[0,r,0]);part(ell(r*0.3,r*0.09,r*0.18,8,6),m.leaf,o,[r*0.2,r*2,0],null,false);return o;};
const apel=(g,x,y,z,r=0.1)=>{const o=grp(g,x,y,z);part(ball(r,14,10),m.red,o,[0,r,0]);part(cyl(r*0.09,r*0.6,r*0.09,6),m.woodD,o,[0,r*2.1,0],null,false);return o;};
const keranjang=(g,x,z,r=0.36)=>{const o=grp(g,x,0,z);part(lathe([[0,0],[r*0.78,0],[r,r*0.7],[r*0.94,r*0.7],[r*0.74,0.03],[0,0.03]],28),m.wood,o);part(new THREE.TorusGeometry(r*0.97,0.02,8,30),m.woodD,o,[0,r*0.7,0],[PI/2,0,0]);return o;};
const tempatBuah=(i,r)=>[Math.cos(i*2.4)*(i%6?r*0.5:0),0.05+Math.floor(i/6)*r*0.36+r*0.1,Math.sin(i*2.4)*(i%6?r*0.5:0)];

const kilat=()=>[L('Belum tepat. Hitung dari perkalian yang kamu hafal, lalu tambah satu kali lagi.','Not quite. Start from a sum you know, then add one more group.'),L('Belum tepat. Kelompokkan bolanya, lalu lihat berapa yang tersisa.','Not quite. Make groups of balls, then see how many are left.'),L('Belum tepat. Hitung puluhannya dulu, lalu satuannya, kemudian jumlahkan.','Not quite. Do the tens first, then the ones, and add them up.')];
const persen=()=>[L('Belum pas. Seratus kotak adalah satu utuh, jadi satu baris adalah sepersepuluh.','Not right yet. A hundred squares make one whole, so one row is a tenth.'),L('Nilainya belum sama. Ubah keduanya menjadi persen, lalu bandingkan.','They are not the same. Turn both into percent, then compare.'),L('Belum tepat. Hitung dulu potongan harganya, lalu kurangkan.','Not quite. First find out how much comes off, then take it away.')];
const batuan=()=>[L('Batu itu bukan kelipatannya. Coba hitung meloncat-loncat.','That stone is not a multiple. Try counting in steps.'),L('Belum tepat. Tulis kelipatan kedua angka, lalu cari yang pertama sama.','Not quite. Write down the multiples of both numbers and find the first one they share.'),L('Belum tepat. Cari angka terbesar yang bisa membagi habis keduanya.','Not quite. Find the biggest number that divides both of them exactly.')];

K.addPack({
  units:[{id:'u23',premium:true,title:{id:'Matematika Lanjutan',en:'More Maths'},color:CO,shade:SH}],
  episodes:[
  /* ---- times and share ---- */
  {
    id:'mlj1',unit:'u23',no:58,says:kilat,
    title:{id:'Tendangan Perkalian',en:'Times Table Kicks'},color:CO,shade:SH,icon:'star',
    blurb:{id:'Di lapangan: tendang bola dengan jawaban yang benar, bagi bola ke keranjang, dan pecah angka besar',en:'On the sports field: kick the ball with the right answer, share balls between baskets and split big numbers'},time:200,max:390,
    goal:{id:'Siap mencetak gol dengan perkalian? Tendang bola yang jawabannya benar, bagi bola sampai rata, lalu taklukkan perkalian angka besar.',
          en:'Ready to score with times tables? Kick the ball with the right answer, share the balls equally, then master multiplying big numbers.'},
    how:{id:'Ketuk bola dengan jawaban yang benar · pilih hasil pembagian · pilih hasil perkalian besar · salah mengurangi 15 poin',en:'Tap the ball with the right answer · choose the answer to the division · choose the answer to the big sum · a mistake costs 15 points'},
    build(G,R){
      const U=T.lapangan(R),tl=tall();U.view(tl?2.4:3.4,0.6,2.0);
      G.say(L('Pak Guru: "Perkalian itu penjumlahan yang berulang. Kalau sudah hafal, berhitung jadi secepat kilat!"','Teacher: "Multiplying is adding the same number again and again. Once you know it by heart, you are as fast as lightning!"'));
      G.task('gol',L('Cetak 8 gol perkalian','Score 8 times table goals'),8,14);
      G.task('bagi',L('Bagi bola 4 kali','Share the balls 4 times'),4,18);
      G.task('pecah',L('Hitung 3 perkalian besar','Work out 3 big sums'),3,25);
      const card=U.card('');let phase='',n=0,now=null;const kp=simpan(U),me=player(U,tl?-1.9:-2.9,-0.2,0.6);kid(U,'guruL',tl?1.9:2.9,-0.4,-0.6);
      /* part 1: a goal and four balls */
      const gw=kp.keep(put(U,new THREE.Group(),0,0,-1.9));for(const s of [-1,1])part(cyl(0.06,1.5),m.white,gw,[s*1.5,0.75,0]);part(cyl(0.06,3.1),m.white,gw,[0,1.5,0],[0,0,PI/2]);for(let i=0;i<13;i++)box(0.015,1.5,0.015,m.grey,gw,[-1.5+i*0.25,0.75,-0.5],null,false);for(let i=0;i<6;i++)box(3.0,0.015,0.015,m.grey,gw,[0,0.12+i*0.27,-0.5],null,false);
      const ks=lanjut.kali(),bola=simpan(U);
      function p1(){phase='gol';const q=ks[n];card.title(L(`Tendangan ${n+1} dari 8`,`Kick ${n+1} of 8`));card.set(`<p dir="ltr" style="margin:0 0 6px;font-size:30px;font-weight:900;text-align:center">${q.a} × ${q.b} = ?</p>`+para(L('Ketuk bola dengan jawaban yang benar.','Tap the ball with the right answer.'),'margin:0;text-align:center'));card.fold(false);
        T.alat.shuffle(q.opsi).forEach((v,i)=>{const g=bola.keep(put(U,new THREE.Group(),(i-1.5)*(tl?1.12:1.45),0,1.35)),b=P.ball();b.scale.setScalar(2);g.add(b);touch(g,[1.05,1.1,1.2],[0,0.4,0]);const t=bola.keep(U.tag(g,String(v),{dy:0.78,cls:'q'}));U.hop(g,0.18,300);g.userData.tap=()=>tendang(v,g,t);});}
      function tendang(v,g,t){if(!G.running||phase!=='gol')return;const q=ks[n],w=V(g.position.x,1.3,g.position.z);if(v!==q.n){U.wrong(G,15,w);G.say(kilat()[0]);U.hop(g,0.1,240);return;}
        phase='';t.remove();K.sfx('pick');const a=g.position.clone(),e=v3((rnd(5)-2)*0.5,0.35+rnd(3)*0.25,-2.2);K.tween(520,k=>{g.position.lerpVectors(a,e,k);g.position.y+=Math.sin(k*PI)*0.7;g.rotation.x=-k*9;g.scale.setScalar(1-k*0.25);}).then(()=>{if(!U.alive())return;K.sfx('drop');G.done('gol',V(0,1.9,-1.8));card.set(`<p dir="ltr" style="margin:0;font-size:30px;font-weight:900;text-align:center">${q.a} × ${q.b} = ${q.n}</p>`);});
        n++;U.after(1350,()=>{bola.clear();if(n<8)p1();else{kp.clear();q2.show();}});}
      /* part 2: balls in baskets */
      const kecil=(g,x,y,z,c=m.orange,r=0.11)=>{const o=grp(g,x,y,z);part(ball(r,14,10),c,o,[0,r,0]);return o;};
      const q2=quiz(U,G,card,{list:lanjut.bagi(),task:'bagi',basis:28,title:i=>L(`Bagi rata ${i+1} dari 4`,`Share equally ${i+1} of 4`),hint:()=>kilat()[1],
        body:q=>para(L(`Ada ${q.n} bola. Setiap keranjang diisi ${q.isi} bola.`,`There are ${q.n} balls. Every basket gets ${q.isi} balls.`))+para(q.sisa?L('Berapa bola yang tersisa?','How many balls are left over?'):L('Berapa keranjang yang terisi?','How many baskets are filled?'),'margin:0;font-weight:900'),
        show:q=>{if(now)gone(U,now);now=put(U,new THREE.Group(),0,0,tl?1.1:0.7);box(3.9,0.05,2.5,m.wood,now,[0,0.025,0]);for(let i=0;i<q.n;i++)kecil(now,-1.66+(i%10)*0.37,0.05,-1.0+Math.floor(i/10)*0.4,m.orange,0.15);},
        right:q=>{gone(U,now);now=put(U,new THREE.Group(),0,0,0.6);const kol=tl?3:Math.min(q.k,6);for(let j=0;j<q.k;j++){const b=Math.floor(j/kol),isi=Math.min(kol,q.k-b*kol),k=keranjang(now,(j%kol-(isi-1)/2)*(tl?1.15:1.0),b*1.0-0.3,0.43);for(let i=0;i<q.isi;i++)kecil(k,...tempatBuah(i,0.43));U.after(j*110,()=>{K.sfx('drop');U.hop(k,0.15,260);});}
          for(let i=0;i<q.r;i++)kecil(now,(i-(q.r-1)/2)*0.3,0,tl?1.75:1.2,m.red,0.14);card.set(`<p dir="ltr" style="margin:0;font-size:24px;font-weight:900;text-align:center">${q.n} = ${q.k} × ${q.isi}${q.r?' + '+q.r:''}</p>`);},pos:()=>V(0,1.6,0.6),gap:2500,next:()=>{gone(U,now);now=null;q3.show();}});
      /* part 3: an area in two pieces */
      const q3=quiz(U,G,card,{list:lanjut.pecah(),task:'pecah',basis:28,title:i=>L(`Perkalian besar ${i+1} dari 3`,`Big sum ${i+1} of 3`),hint:()=>kilat()[2],
        body:q=>`<p dir="ltr" style="margin:0 0 4px;font-size:26px;font-weight:900;text-align:center">${q.a} × ${q.p+q.s} = ?</p>`+para(L('Pecah menjadi puluhan dan satuan:','Split it into tens and ones:'),'margin:0 0 4px;text-align:center')+`<p dir="ltr" style="margin:0;font-size:17px;font-weight:900;text-align:center"><span style="color:#1d4f91">${q.a} × ${q.p}</span> + <span style="color:#b3541b">${q.a} × ${q.s}</span></p>`,
        show:q=>{if(now)gone(U,now);now=put(U,new THREE.Group(),0,0,0.6);const S=(tl?4.2:5.0)/(q.p+q.s+1),w=(q.p+q.s+1)*S;for(let r=0;r<q.a;r++)for(let c=0;c<q.p+q.s;c++){const di=c<q.p;box(S*0.88,0.09,S*0.88,di?((Math.floor(c/10)%2)?X.quilt:m.blue):m.orange,now,[-w/2+(c+0.5+(di?0:1))*S,0.05,(r-(q.a-1)/2)*S],null,false);}
          const x1=-w/2+q.p*S/2,x2=w/2-q.s*S/2,z=-q.a*S/2-0.05;now.userData.t=[U.tag(grp(now,x1,0,z),`${q.a} × ${q.p}`,{dy:0.2,color:'#1d4f91'}),U.tag(grp(now,x2,0,q.a*S/2+0.05),`${q.a} × ${q.s}`,{dy:0,below:true,color:'#d15a1f'})];},
        right:q=>card.set(`<p dir="ltr" style="margin:0;font-size:22px;font-weight:900;text-align:center">${q.a*q.p} + ${q.a*q.s} = ${q.n}</p>`),pos:()=>V(0,1.4,0.6),gap:2300,next:()=>wave(U,me)});
      p1();
    }
  },
  /* ---- decimals and percent ---- */
  {
    id:'mlj2',unit:'u23',no:59,says:persen,
    title:{id:'Desimal dan Persen',en:'Decimals and Percent'},color:CO,shade:SH,icon:'gem',
    blurb:{id:'Di pasar: warnai papan seratus, cocokkan pecahan dengan persen, dan hitung diskon',en:'At the market: colour a board of a hundred, match fractions with percent and work out discounts'},time:230,max:390,
    goal:{id:'Setengah, 0,5, dan 50% ternyata sama! Warnai papan seratus, cari pasangan yang nilainya sama, lalu hitung harga setelah diskon.',
          en:'A half, 0.5 and 50% are all the same! Colour the board of a hundred, find the pairs that are equal, then work out the price after a discount.'},
    how:{id:'Tekan + dan − untuk mewarnai kotak · ketuk dua papan yang nilainya sama · pilih harga setelah diskon · salah mengurangi 15 poin',en:'Press + and − to colour squares · tap two boards that are equal · choose the price after the discount · a mistake costs 15 points'},
    build(G,R){
      const U=T.pasar(R),tl=tall();U.view(tl?2.4:3.5,1.3,2.4);const v=K.view,phi0=v.phi,geser=tl?0.75:0;v.tgt.z+=geser;
      G.say(L('Bu Guru: "Persen artinya per seratus. Jadi, 25% sama dengan 25 dari 100!"','Teacher: "Percent means out of a hundred. So 25% is 25 out of 100!"'));
      G.task('papan',L('Warnai 4 papan seratus','Colour 4 boards of a hundred'),4,25);
      G.task('pasang',L('Temukan 4 pasangan','Find 4 pairs'),4,20);
      G.task('diskon',L('Hitung 3 harga diskon','Work out 3 discounts'),3,24);
      const card=U.card('');let phase='',n=0,now=null;const kp=simpan(U),me=player(U,tl?-1.9:-3,1.0,0.5),guru=kid(U,'guruP',tl?1.9:3,0.9,-0.5);
      /* part 1: ten by ten */
      const pp=lanjut.papan(),S=tl?0.31:0.33,bd=put(U,new THREE.Group(),0,0,tl?1.65:2.0),sel=[];let isi=0;bd.rotation.x=0;box(S*10+0.24,0.08,S*10+0.24,m.woodD,bd,[0,0.55,0]);for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]])box(0.1,0.55,0.1,m.wood,bd,[a*S*4.8,0.27,b*S*4.8]);
      for(let r=0;r<10;r++)for(let c=0;c<10;c++)sel.push(box(S*0.9,0.05,S*0.9,kosongM,bd,[(c-4.5)*S,0.615,(r-4.5)*S],null,false));
      const warnai=()=>sel.forEach((o,i)=>{const on=i<isi;o.material=on?(Math.floor(i/10)%2?isiM2:isiM):kosongM;o.position.y=on?0.64:0.615;});
      const tb=(k,t,c)=>`<button type="button" data-g="${k}" style="flex:1 1 20%;min-height:46px;padding:0;background:${c};box-shadow:0 3px 0 #0003">${t}</button>`;
      const draw=()=>card.set(cantik(pp[n])+para(L(`Kotak berwarna: ${isi} dari 100`,`Coloured squares: ${isi} of 100`),'margin:0;text-align:center')+`<div class="opts" dir="ltr">${tb(-10,'−10','#5d6670')}${tb(-1,'−1','#5d6670')}${tb(1,'+1','#1d4f91')}${tb(10,'+10','#1d4f91')}</div><div class="opts"><button type="button" data-ok="1" style="flex-basis:100%;background:#2f9e5b;box-shadow:0 3px 0 #21703f">${esc(L('Sudah pas','That is it'))}</button></div>`);
      function p1(){phase='papan';v.phi=tl?0.55:0.68;isi=0;warnai();me.visible=guru.visible=false;card.title(L(`Papan seratus ${n+1} dari 4`,`Board of a hundred ${n+1} of 4`));draw();card.fold(false);}
      card.on(b=>{if(phase!=='papan'||!G.running)return;const d=b.dataset;if(d.g){isi=Math.max(0,Math.min(100,isi+ +d.g));K.sfx('pick');warnai();draw();return;}if(!d.ok)return;const w=V(0,1.5,1.7);if(isi!==pp[n].v){U.wrong(G,15,w);G.say(persen()[0]);return;}
        phase='';G.done('papan',w);U.hop(bd,0.15);const q=pp[n],sama=[...new Set([q.bentuk==='pecahan'?`${q.p[0]}/${q.p[1]}`:'',des(q.v),`${q.v}%`])].filter(Boolean);card.set(`<p dir="ltr" style="margin:0;font-size:24px;font-weight:900;text-align:center">${sama.join(' = ')}</p>`);n++;U.after(1900,()=>{if(n<4)p1();else{gone(U,bd);v.phi=phi0;v.tgt.z-=geser;me.visible=guru.visible=true;n=0;p2();}});});
      /* part 2: pairs */
      let satu=null,cocok=0;
      function p2(){phase='pasang';card.title(L('Pasangan yang sama nilainya','Pairs that are equal'));card.set(para(L('Ketuk dua papan yang nilainya sama. Ada 4 pasangan!','Tap two boards that have the same value. There are 4 pairs!'),'margin:0'));card.fold(false);me.position.z=guru.position.z=tl?0.35:0.6;me.position.x=tl?-2.0:-3.3;guru.position.x=tl?2.0:3.3;if(tl){me.visible=guru.visible=false;}
        lanjut.pasang().forEach((q,i)=>{const [x,z]=kisi(i,8,tl),g=kp.keep(put(U,new THREE.Group(),x,0,z+(tl?1.35:1.1))),W=[m.blue,m.teal,m.purple,m.green][i%4];part(cyl(0.45,0.07),m.wood,g,[0,0.035,0]);box(0.08,0.35,0.08,m.woodD,g,[0,0.2,0]);const p=box(1.05,0.66,0.09,M(0xffffff),g,[0,0.68,0],[-0.2,0,0]);box(1.13,0.74,0.06,W,g,[0,0.68,-0.03],[-0.2,0,0]);g.userData.p=p;
          const tx=T.sign(0.92,0.55,q.bentuk==='pecahan'?`${q.p[0]}/${q.p[1]}`:tulis(q),'#ffffff','#17202b');tx.position.set(0,0.69,0.05);tx.rotation.x=-0.2;g.add(tx);g.userData.tx=tx;touch(g,[1.35,1.3,1.2],[0,0.55,0]);g.userData.tap=()=>pilih(q,g);});}
      const tanda=(g,c)=>{g.userData.alas=g.userData.alas||part(new THREE.TorusGeometry(0.62,0.05,10,44),M(0xffc21f),g,[0,0.05,0],[PI/2,0,0],false);g.userData.alas.visible=!!c;if(c)g.userData.alas.material.color.setHex(c);};
      function pilih(q,g){if(!G.running||phase!=='pasang'||g.userData.set)return;if(satu&&satu.g===g){tanda(g,0);satu=null;return;}K.sfx('pick');tanda(g,0xffc21f);U.hop(g,0.12,240);if(!satu){satu={q,g};return;}
        const s=satu,w=V(g.position.x,1.6,g.position.z);satu=null;if(s.q.v!==q.v){U.wrong(G,15,w);G.say(persen()[1]);U.after(500,()=>{for(const o of [s.g,g])if(!o.userData.set&&!(satu&&satu.g===o))tanda(o,0);});return;}
        for(const o of [s.g,g]){o.userData.set=true;tanda(o,0x2f9e5b);U.hop(o,0.3);}G.done('pasang',w);if(++cocok===4){phase='';U.after(1800,()=>{kp.clear();me.visible=guru.visible=true;me.position.set(tl?-1.9:-2.8,0,0.5);guru.position.set(tl?1.9:2.8,0,0.4);q3.show();});}}
      /* part 3: discounts */
      const BB=[g=>{const s=T.items.shirt();s.scale.setScalar(2.2);s.position.y=0.05;g.add(s);},g=>{const b=P.ball();b.scale.setScalar(2.4);g.add(b);},g=>{const h=T.items.robot();h.scale.setScalar(1.9);g.add(h);}];
      const q3=quiz(U,G,card,{list:lanjut.diskon(),task:'diskon',basis:28,title:i=>L(`Diskon ${i+1} dari 3`,`Discount ${i+1} of 3`),hint:()=>persen()[2],body:q=>para(L(`Harganya ${q.harga} koin, diskon ${q.d}%.`,`It costs ${q.harga} coins, with ${q.d}% off.`))+para(L('Berapa koin yang harus dibayar?','How many coins do you pay?'),'margin:0;font-weight:900'),
        show:(q,i)=>{if(now){now.userData.t.remove();gone(U,now);}now=panggung(U,0,1.9,0.95);const h=grp(now,0,0.08,0,-0.25);BB[i%3](h);now.userData.t=U.tag(grp(now,0,0.08,0),`${q.harga}  −${q.d}%`,{dy:1.5,cls:'q'});now.userData.t.el.dir='ltr';U.hop(h,0.2);},
        right:q=>card.set(`<p dir="ltr" style="margin:0;font-size:24px;font-weight:900;text-align:center">${q.harga} − ${q.p} = ${q.n}</p>`),pos:()=>V(0,2,1.9),gap:2300,next:()=>wave(U,me)});
      p1();
    }
  },
  /* ---- multiples and factors ---- */
  {
    id:'mlj3',unit:'u23',no:60,says:batuan,
    title:{id:'Kelipatan dan Faktor',en:'Multiples and Factors'},color:CO,shade:SH,icon:'fire',
    blurb:{id:'Di taman: seberangi sungai lewat batu kelipatan, temukan KPK dari lampu, dan FPB dari buah',en:'In the park: cross the river on multiples, find when two lamps blink together and share fruit equally'},time:210,max:390,
    goal:{id:'Angka punya pola rahasia! Lompati batu kelipatan, cari kapan dua lampu menyala bersama, lalu bagi buah ke keranjang sebanyak mungkin.',
          en:'Numbers have secret patterns! Hop on the multiples, find when two lamps light up together, then share the fruit between as many baskets as you can.'},
    how:{id:'Ketuk batu kelipatan berurutan · pilih detik lampu menyala bersama · pilih jumlah keranjang terbanyak · salah mengurangi 15 poin',en:'Tap the multiples in order · choose the second when both lamps light up · choose the most baskets · a mistake costs 15 points'},
    build(G,R){
      const U=T.taman(R),tl=tall();U.view(tl?2.6:3.6,0.7,2.0);const v=K.view,phi0=v.phi;
      G.say(L('Pak Guru: "Kelipatan 3 adalah 3, 6, 9, dan seterusnya. Bayangkan kamu melompat dengan langkah yang sama!"','Teacher: "The multiples of 3 are 3, 6, 9 and so on. Imagine that every jump is the same size!"'));
      G.task('batu',L('Lompati 10 batu kelipatan','Hop on 10 multiples'),10,9);
      G.task('kpk',L('Cari 3 waktu menyala bersama','Find when the lamps light up together, 3 times'),3,28);
      G.task('fpb',L('Bagi buah sama rata 3 kali','Share the fruit equally 3 times'),3,28);
      const card=U.card('');let phase='',n=0,now=null,kol=0,busy=false;const kp=simpan(U),me=player(U,0,0,0),guru=kid(U,'guruL',tl?2.0:3.1,-1.6,-0.5),s0=me.scale.x;
      /* part 1: over the river */
      const bs=lanjut.batu(),dx=tl?0.92:1.12,bx=i=>(i-2)*dx,bz=a=>a?-0.15:1.45;let stone=[];
      function p1(){phase='batu';busy=false;kol=0;stone=[];kp.clear();v.phi=tl?0.62:phi0;const q=bs[n],sg=kp.keep(put(U,new THREE.Group(),0,0,0.65));box(dx*5+0.35,0.05,3.3,X.water,sg,[0,0.03,0],null,false);for(const s of [-1,1])box(0.5,0.12,3.3,m.leaf,sg,[s*(dx*2.5+0.42),0.06,0]);for(let i=0;i<7;i++)part(ell(0.25,0.01,0.03),m.white,sg,[-2.1+i*0.7,0.06,-1.3+(i*37%26)/10],null,false);
        q.kolom.forEach((k,i)=>{for(const a of [true,false]){const val=a===k.atas?k.b:k.x,g=kp.keep(put(U,new THREE.Group(),bx(i),0,bz(a)));const s=part(cyl(0.4,0.2,0.45,26),M(0xcfd3d6),g,[0,0.1,0]);g.userData.s=s;touch(g,[dx*0.96,0.7,1.4],[0,0.25,0]);kp.keep(U.tag(grp(g,0,0,0.42),String(val),{dy:0,below:true,cls:'big',color:CO}));g.userData.tap=()=>lompat(i,val===k.b,g);stone.push(g);}});
        me.visible=true;me.scale.setScalar(s0*0.75);me.position.set(-dx*2.5-0.42,0.12,0.65);me.rotation.y=PI/2;card.title(L(`Kelipatan ${q.k} · sungai ${n+1} dari 2`,`Multiples of ${q.k} · river ${n+1} of 2`));card.set(big(L(`Ketuk kelipatan ${q.k}`,`Tap the multiples of ${q.k}`),19)+para(L('Pilih satu batu di setiap kolom, dari kiri ke kanan.','Choose one stone in every column, from left to right.'),'margin:0;text-align:center'));card.fold(false);}
      const ke=(x,y,z,ms=330)=>{const a=me.position.clone(),b=v3(x,y,z);return K.tween(ms,k=>{me.position.lerpVectors(a,b,k);me.position.y+=Math.sin(k*PI)*0.45;});};
      function lompat(i,ok,g){if(!G.running||phase!=='batu'||busy||i!==kol)return;const w=V(g.position.x,1.6,g.position.z);if(!ok){U.wrong(G,15,w);G.say(batuan()[0]);const y=g.position.y;K.tween(420,k=>{g.position.y=y-Math.sin(k*PI)*0.12;});return;}
        busy=true;K.sfx('pick');g.userData.s.material.color.setHex(0x8fdca6);G.done('batu',w);kol++;ke(g.position.x,0.2,g.position.z).then(()=>{if(!U.alive())return;busy=false;if(kol<5)return;phase='';ke(dx*2.5+0.42,0.12,0.65).then(()=>{if(!U.alive())return;me.rotation.y=0;wave(U,me,1300);n++;U.after(1600,()=>{if(n<2)p1();else{kp.clear();v.phi=phi0;me.scale.setScalar(s0);me.position.set(tl?-2.0:-3.1,0,-1.5);me.rotation.y=0.5;q2.show();}});});});}
      /* part 2: two lamps and a time line */
      const lamp=(g,x,c)=>{const o=grp(g,x,0,0);part(cyl(0.2,0.1),m.dark,o,[0,0.05,0]);part(cyl(0.04,1.1),steel,o,[0,0.6,0]);const mt=glow(c,0.35),b=part(ball(0.2,20,14),mt,o,[0,1.25,0],null,false);part(cyl(0.12,0.08),m.dark,o,[0,1.05,0]);o.userData.on=k=>{mt.opacity=k?1:0.35;b.scale.setScalar(k?1.3:1);};return o;};
      const q2=quiz(U,G,card,{list:lanjut.lampu(),task:'kpk',basis:28,title:i=>L(`Menyala bersama ${i+1} dari 3`,`Together again ${i+1} of 3`),hint:()=>batuan()[1],
        body:q=>para(L(`Lampu merah menyala setiap ${q.a} detik, lampu biru setiap ${q.b} detik. Sekarang keduanya menyala bersama.`,`The red lamp lights up every ${q.a} seconds, the blue lamp every ${q.b} seconds. Right now they light up together.`))+para(L('Berapa detik lagi keduanya menyala bersama?','In how many seconds do they light up together again?'),'margin:0;font-weight:900'),
        show:q=>{if(now){(now.userData.t||[]).forEach(o=>o.remove());gone(U,now);}now=panggung(U,0,0.2,1.0);const a=lamp(now,-0.5,0xff3b30),b=lamp(now,0.5,0x2f7dff);now.userData.l=[a,b];now.userData.t=[U.tag(grp(a,0,0,0.3),`${q.a}`,{dy:0,below:true,cls:'big',color:'#d7262e'}),U.tag(grp(b,0,0,0.3),`${q.b}`,{dy:0,below:true,cls:'big',color:'#2f6ea8'})];a.userData.on(1);b.userData.on(1);const x=now;U.after(700,()=>{if(now===x){a.userData.on(0);b.userData.on(0);}});},
        // count along a line until both lamps light up together
        right:q=>{const ln=grp(now,0,0,1.75),w=tl?4.2:5.2,[a,b]=now.userData.l,step=Math.min(150,2600/q.n);box(w+0.1,0.04,0.7,m.white,ln,[0,0.02,0]);for(let t=1;t<=q.n;t++)U.after(t*step,()=>{const x=-w/2+t*w/q.n,ra=t%q.a===0,rb=t%q.b===0;box(0.015,0.02,0.2,m.dark,ln,[x,0.05,0],null,false);if(ra)part(cyl(0.1,0.05),m.red,ln,[x,0.06,-0.2]);if(rb)part(cyl(0.1,0.05),m.blue,ln,[x,0.06,0.2]);if(ra||rb)K.sfx('drop');a.userData.on(ra);b.userData.on(rb);});
          card.set(big(L(`Detik ke-${q.n}`,`Second ${q.n}`),22)+para(L('Itulah kelipatan persekutuan terkecil (KPK).','That is the least common multiple.'),'margin:0;text-align:center'));},pos:()=>V(0,2.1,0.3),gap:4200,next:()=>{now.userData.t.forEach(o=>o.remove());gone(U,now);now=null;q3.show();}});
      /* part 3: the same baskets */
      const q3=quiz(U,G,card,{list:lanjut.bagirata(),task:'fpb',basis:28,title:i=>L(`Keranjang terbanyak ${i+1} dari 3`,`The most baskets ${i+1} of 3`),hint:()=>batuan()[2],
        body:q=>para(L(`Ada ${q.a} apel dan ${q.b} jeruk. Isi semua keranjang harus sama dan tidak ada buah yang tersisa.`,`There are ${q.a} apples and ${q.b} oranges. All the baskets must be the same and no fruit may be left over.`))+para(L('Paling banyak berapa keranjang?','What is the largest number of baskets?'),'margin:0;font-weight:900'),
        show:q=>{if(now)gone(U,now);now=put(U,new THREE.Group(),0,0,0.6);for(const [k,f,c,x] of [[q.a,apel,m.green,-1],[q.b,jeruk,m.yellow,1]]){box(1.95,0.06,1.65,m.wood,now,[x*1.05,0.03,0]);for(let i=0;i<k;i++)f(now,x*1.05-0.74+(i%6)*0.296,0.06,-0.55+Math.floor(i/6)*0.37,0.135);}},
        right:q=>{gone(U,now);now=put(U,new THREE.Group(),0,0,0.55);const kl=q.n>4?(tl?3:4):Math.min(q.n,tl?2:4);for(let j=0;j<q.n;j++){const b=Math.floor(j/kl),isi=Math.min(kl,q.n-b*kl),k=keranjang(now,(j%kl-(isi-1)/2)*1.2,b*1.15-0.3,0.45);let i=0;for(let c=0;c<q.a/q.n;c++)apel(k,...tempatBuah(i++,0.45),0.1);for(let c=0;c<q.b/q.n;c++)jeruk(k,...tempatBuah(i++,0.45),0.1);U.after(j*130,()=>{K.sfx('drop');U.hop(k,0.15,260);});}
          card.set(big(L(`${q.n} keranjang`,`${q.n} baskets`),20)+para(L(`Setiap keranjang: ${q.a/q.n} apel dan ${q.b/q.n} jeruk. Itulah faktor persekutuan terbesar (FPB).`,`In each basket: ${q.a/q.n} apples and ${q.b/q.n} oranges. That is the greatest common factor.`),'margin:0;text-align:center'));},pos:()=>V(0,1.6,0.6),gap:3800,next:()=>wave(U,me)});
      p1();
    }
  }]
});
})();
