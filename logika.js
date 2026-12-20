/* Episode pack: Unit 8 "Logika & Coding" (kod1-kod3): programming a robot, patterns and rules, logic puzzles.
   Needs tempat.js listed before it in index.json. Nothing in it belongs to one country: it is the same in every language.
   Everything is picked at random by K.logika, plain data without 3D, checked by test/logika.mjs. */
(function(){
const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};
const kali=(a,n)=>Array.from({length:n},()=>a).flat();

const logika={
  // --- robot on a grid: column 0-4, row 0 is far away; a direction is [dx,dz]; commands: f forward, l turn left, r turn right ---
  KOLOM:5,BARIS:4,MAKS:10,
  belok:([x,z],c)=>c==='l'?[z,-x]:c==='r'?[-z,x]:[x,z],
  boleh:(p,[c,r])=>c>=0&&c<logika.KOLOM&&r>=0&&r<logika.BARIS&&!p.batu.some(b=>b[0]===c&&b[1]===r),
  // runs a program; every step is {di,arah,tabrak}; it is right when the robot ends on the star without bumping
  jalan(p,prog){let di=p.awal,arah=p.arah;const langkah=[];
    for(const c of prog){let tabrak=false;
      if(c==='f'){const to=[di[0]+arah[0],di[1]+arah[1]];if(logika.boleh(p,to))di=to;else tabrak=true;}else arah=logika.belok(arah,c);
      langkah.push({di,arah,tabrak});if(tabrak)break;}
    const l=langkah[langkah.length-1];return {langkah,ok:!!l&&!l.tabrak&&l.di[0]===p.bintang[0]&&l.di[1]===p.bintang[1]};},
  // the shortest program that reaches the star, null when there is none
  cepat(p){const key=(a,d)=>a+'|'+d,seen=new Set([key(p.awal,p.arah)]);let q=[[p.awal,p.arah,[]]];
    while(q.length){const nx=[];
      for(const [di,ar,pr] of q){if(di[0]===p.bintang[0]&&di[1]===p.bintang[1])return pr;
        for(const c of ['f','l','r']){let d=di,a=ar;if(c==='f'){d=[di[0]+ar[0],di[1]+ar[1]];if(!logika.boleh(p,d))continue;}else a=logika.belok(ar,c);
          const k=key(d,a);if(!seen.has(k)){seen.add(k);nx.push([d,a,[...pr,c]]);}}}
      q=nx;}
    return null;},
  // a field whose shortest program has between lo and hi commands, with at least one turn
  peta(lo,hi){for(;;){const sel=shuffle(Array.from({length:20},(_,i)=>[i%5,Math.floor(i/5)]).filter(c=>c[1]<3)),p={awal:[rnd(5),3],arah:[0,-1],bintang:sel[0],batu:sel.slice(1,6)},c=logika.cepat(p);
    if(c&&c.length>=lo&&c.length<=hi&&c.some(x=>x!=='f'))return {...p,contoh:c};}},
  misi:()=>[logika.peta(4,5),logika.peta(5,6),logika.peta(7,8)],
  // repeat: the same few commands 2-4 times; the star is where the robot stops
  ULANG:[['f'],['f','r','f','l'],['r','f','l','f'],['f','l','f','r'],['l','f','r','f'],['f','f','r'],['f','f','l']],
  ulang(){const pola=shuffle(logika.ULANG),out=[];
    for(const isi of pola){if(out.length===3)break;const c=[];
      for(let x=0;x<5;x++)for(const k of [2,3,4]){const p={awal:[x,3],arah:[0,-1],bintang:[-1,-1],batu:[]},r=logika.jalan(p,kali(isi,k));if(r.langkah.some(l=>l.tabrak))continue;
        p.bintang=r.langkah[r.langkah.length-1].di;if([1,2,3,4].filter(n=>logika.jalan(p,kali(isi,n)).ok).length===1&&String(p.bintang)!==String(p.awal))c.push({...p,isi,kali:k});}
      if(c.length)out.push(pick(c));}
    return out;},
  // one command of the program is wrong; only at that place a change can make it right
  bug(){for(;;){const p=logika.peta(5,7),i=rnd(p.contoh.length),prog=p.contoh.slice();prog[i]=pick(['f','l','r'].filter(c=>c!==prog[i]));
    if(logika.jalan(p,prog).ok)continue;
    const bisa=prog.map((_,j)=>['f','l','r'].some(c=>logika.jalan(p,prog.map((x,k)=>k===j?c:x)).ok));
    if(bisa.filter(Boolean).length===1)return {...p,prog,salah:i};}},
  // --- things with a shape and a colour ---
  BENTUK:['bola','kubus','kerucut','cincin'],WARNA:['merah','kuning','biru','hijau'],
  semua:()=>logika.BENTUK.flatMap(b=>logika.WARNA.map(w=>[b,w])),
  POLA:[[0,1],[0,0,1],[0,1,1],[0,1,2],[0,0,1,1],[0,1,0,2]],
  // eight things in a row that repeat; one is missing. The first answer is the right one
  pola(){return shuffle(logika.POLA).slice(0,5).map(r=>{const t=shuffle(logika.semua()).slice(0,4),baris=Array.from({length:8},(_,i)=>t[r[i%r.length]]),hilang=r.length+rnd(8-r.length),benar=baris[hilang];
    return {baris,hilang,opsi:[benar,...shuffle(t.filter(x=>x!==benar)).slice(0,2)]};});},
  // IF ... : one property, two with AND, two with OR
  cocok:(a,[b,w])=>a.jenis==='satu'?(a.b?a.b===b:a.w===w):a.jenis==='dan'?a.b===b&&a.w===w:a.b===b||a.w===w,
  aturan(){return ['satu','dan','atau'].map(jenis=>{const b=pick(logika.BENTUK),w=pick(logika.WARNA),a={jenis,b,w};if(jenis==='satu')delete a[pick(['b','w'])];
    for(;;){const x=shuffle(logika.semua()).slice(0,3),ya=x.filter(i=>logika.cocok(a,i)).length;
      if(ya<1||ya>2)continue;
      if(jenis!=='satu'&&!x.some(i=>(i[0]===b)!==(i[1]===w)))continue; // one thing that fits only half of the rule
      return {aturan:a,benda:x};}});},
  // five numbers; only neighbours may change places
  balik:a=>a.reduce((s,x,i)=>s+a.slice(i+1).filter(y=>y<x).length,0),
  urut(){return [[4,5],[5,7]].map(([lo,hi])=>{for(;;){const a=shuffle(Array.from({length:89},(_,i)=>i+10)).slice(0,5),b=logika.balik(a);if(b>=lo&&b<=hi)return a;}});},
  // --- three boxes, one key; a note is [self,box,there?]: "the key is (not) in box" ---
  KOTAK:['merah','kuning','biru'],
  benarnya:([,k,ada],kunci)=>(k===kunci)===ada,
  // how many notes are true is told (1 or 2); that leaves exactly one place for the key
  kotak(benar){for(;;){const t=logika.KOTAK.map(s=>[s,pick(logika.KOTAK),rnd(2)===0]),bisa=logika.KOTAK.filter(k=>t.filter(x=>logika.benarnya(x,k)).length===benar);
    if(bisa.length===1&&new Set(t.map(x=>x[1]+x[2])).size===3)return {tulisan:t,benar,kunci:bisa[0]};}},
  tekateki:()=>[logika.kotak(1),logika.kotak(1),logika.kotak(2)],
  // five lamps in a row; a button switches its own lamp and the ones next to it
  tekan:(l,i)=>l.map((v,j)=>Math.abs(i-j)<=1?!v:v),
  // the fewest buttons that switch everything on
  jawabLampu(l){let best=null;for(let k=0;k<32;k++){const b=[0,1,2,3,4].filter(i=>k>>i&1);if((!best||b.length<best.length)&&b.reduce((x,i)=>logika.tekan(x,i),l).every(Boolean))best=b;}return best;},
  lampu(){return [2,3].map(n=>{for(;;){const l=shuffle([0,1,2,3,4]).slice(0,n).reduce((x,i)=>logika.tekan(x,i),[true,true,true,true,true]);if(logika.jawabLampu(l).length===n)return l;}});},
  // shapes stand for numbers: rows [[shape,...],sum]; asked is the value of the last shape
  nilai(){return [[['a','a'],['a','b'],['b','c']],[['a','a','a'],['a','b','b'],['b','c']],[['a','a'],['a','b','b'],['a','b','c']]].map(pola=>{const v=shuffle([1,2,3,4,5,6,7,8,9]).slice(0,3),bt=shuffle(logika.BENTUK).slice(0,3),n={a:0,b:1,c:2},c=v[2];
    const salah=shuffle([c-2,c-1,c+1,c+2,c+3].filter(x=>x>0)).slice(0,3);
    return {baris:pola.map(p=>[p.map(k=>bt[n[k]]),p.reduce((s,k)=>s+v[n[k]],0)]),tanya:bt[2],nilai:Object.fromEntries(bt.map((b,i)=>[b,v[i]])),opsi:[c,...salah]};});}
};
K.logika=logika;
if(!K.kit||!K.tempat)return; // plain data only (tests)

const {m,PI,V}=K.kit,L=K.kit.L||((id)=>id),T=K.tempat,{box,part,M}=K,esc=T.esc;
const {put,grp,kid,me:player,wave,para,big,touch,cyl,ball,cone,opts,quiz,gone}=T.alat;
const CO='#0f8fb0',SH='#0a6a84';
const glow=c=>new THREE.MeshBasicMaterial({color:c}),screen=glow(0x8ff0ff),lampOn=glow(0xffe27a),lampOff=M(0x7d858d);

// commands as pictures, so that they need no words
const ICO={f:'<path d="M12 20V5M5.5 11.5 12 5l6.5 6.5"/>',l:'<path d="M18 20v-6a5 5 0 0 0-5-5H5M9.5 4 4.5 9l5 5"/>',r:'<path d="M6 20v-6a5 5 0 0 1 5-5h8M14.500 4l5 5-5 5"/>'};
const ico=c=>`<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICO[c]}</svg>`;
const NAMA=()=>({f:L('Maju','Forward'),l:L('Belok kiri','Turn left'),r:L('Belok kanan','Turn right')});
const chips=(prog,at=-1,tap='')=>`<div dir="ltr" style="display:flex;flex-wrap:wrap;gap:5px;justify-content:center;margin:0 0 8px;min-height:38px">${prog.map((c,i)=>`<${tap?'button type="button"':'span'} ${tap?`data-${tap}="${i}" aria-label="${esc(NAMA()[c])}"`:''} style="display:grid;place-items:center;box-sizing:border-box;width:${tap?44:38}px;height:${tap?44:38}px;min-height:0;padding:0;border-radius:10px;box-shadow:none;background:${i===at?'#f3c33c':'#e1f3f8'};color:${SH}">${ico(c)}</${tap?'button':'span'}>`).join('')||'<span style="color:#8a93a0;font-size:14px;align-self:center">· · ·</span>'}</div>`;

/* ---------- shapes, also as small pictures on the card ---------- */
const HEX={merah:'#d7262e',kuning:'#f3c33c',biru:'#2f6ea8',hijau:'#3d9a62'},MAT={merah:m.red,kuning:m.yellow,biru:m.blue,hijau:m.green};
const shape=(b,mt)=>{const g=grp();if(b==='bola')part(ball(0.3),mt,g,[0,0.3,0]);else if(b==='kubus')box(0.5,0.5,0.5,mt,g,[0,0.25,0]);else if(b==='kerucut')part(cone(0.32,0.62),mt,g,[0,0.31,0]);else part(new THREE.TorusGeometry(0.22,0.085,16,36),mt,g,[0,0.305,0]);return g;};
const PIC={bola:'<circle cx="12" cy="12" r="9"/>',kubus:'<path d="M4 8l8-4 8 4v9l-8 4-8-4z"/>',kerucut:'<path d="M12 2 21 20H3z"/>',cincin:'<path fill-rule="evenodd" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 6a4 4 0 1 1 0 8 4 4 0 0 1 0-8z"/>'};
const pic=(b,c='#6b7480',s=26)=>`<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="${c}" style="vertical-align:middle" aria-hidden="true">${PIC[b]}</svg>`;
const BT=()=>({bola:L('bola','ball'),kubus:L('kubus','cube'),kerucut:L('kerucut','cone'),cincin:L('cincin','ring')});
// the space keeps these apart from the color words of other packs, which have another form in some languages
const WR=()=>{const o={merah:L('merah ','red '),kuning:L('kuning ','yellow '),biru:L('biru ','blue '),hijau:L('hijau ','green ')};for(const k in o)o[k]=o[k].trim();return o;};
const pill=h=>`<span style="display:inline-flex;align-items:center;gap:6px;background:#eef3f8;border-radius:99px;padding:5px 12px;font-weight:900">${h}</span>`;

function robot(){
  const g=grp(),b=g.userData.b=grp(g);
  box(0.56,0.42,0.5,m.teal,b,[0,0.42,0]);box(0.6,0.07,0.54,m.white,b,[0,0.66,0]);
  for(const s of [-1,1]){part(cyl(0.17,0.12),m.dark,b,[s*0.33,0.18,0.06],[0,0,PI/2]);part(cyl(0.08,0.14),m.yellow,b,[s*0.33,0.18,0.06],[0,0,PI/2],false);box(0.07,0.26,0.11,m.grey,b,[s*0.34,0.46,0.02]);}
  box(0.42,0.3,0.36,m.white,b,[0,0.86,0]);box(0.34,0.14,0.03,m.dark,b,[0,0.87,0.185],null,false);box(0.26,0.05,0.02,screen,b,[0,0.87,0.2],null,false);
  box(0.025,0.18,0.025,m.metal,b,[0,1.1,0]);part(ball(0.05),m.red,b,[0,1.2,0]);
  const a=part(cone(0.13,0.24,3),m.red,g,[0,0.04,0.5],[PI/2,0,0],false);a.scale.z=0.25; // shows the front on the floor
  return g;
}
const star3=()=>{const s=new THREE.Shape();for(let i=0;i<10;i++){const r=i%2?0.13:0.3,a=i/10*PI*2+PI/2;s[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r);}s.closePath();return new THREE.ExtrudeGeometry(s,{depth:0.09,bevelEnabled:false});};

const coba=()=>[L('Belum sampai. Bayangkan langkah robot satu per satu, lalu coba lagi.','Not there yet. Picture the steps of the robot one by one, then try again.'),L('Belum tepat. Hitung berapa kali langkah itu harus diulang sampai ke bintang.','Not quite. Count how often these steps must be repeated to reach the star.'),L('Perintah itu sudah benar. Ikuti programnya dari awal, lalu cari langkah yang salah.','That command is fine. Follow the program from the start and find the wrong step.')];
const lihat=()=>[L('Belum tepat. Cari bagian yang berulang, lalu lanjutkan.','Not quite. Find the part that repeats, then go on.'),L('Periksa lagi aturannya. DAN berarti keduanya harus cocok, ATAU berarti cukup salah satu.','Check the rule again. AND means both must fit, OR means one is enough.'),L('Dua angka itu sudah urut. Tukar hanya jika yang kiri lebih besar.','Those two are in order already. Only swap when the left one is bigger.')];
const pikir=()=>[L('Belum tepat. Andaikan kuncinya di situ, lalu hitung berapa tulisan yang benar.','Not quite. Suppose the key is there, then count how many notes are true.'),L('Coba tekan tombol yang berkedip.','Try the button that is flashing.'),L('Belum tepat. Mulai dari baris yang bentuknya sama semua.','Not quite. Start with the row where all the shapes are the same.')];

K.addPack({
  units:[{id:'u8',premium:true,title:{id:'Logika & Coding',en:'Logic & Coding'},color:CO,shade:SH}],
  episodes:[
  /* ---- robot ---- */
  {
    id:'kod1',unit:'u8',no:22,says:coba,
    title:{id:'Robot Penjelajah',en:'Robot Explorer'},color:CO,shade:SH,icon:'search',
    blurb:{id:'Di lab: susun perintah untuk robot, pakai pengulangan, dan perbaiki program yang salah',en:'In the lab: give commands to a robot, use repeats and fix programs that go wrong'},time:270,max:560,
    goal:{id:'Robot ini hanya menuruti perintahmu! Susun perintah supaya robot sampai ke bintang, lalu pakai pengulangan dan perbaiki program yang salah.',
          en:'This robot only does what you tell it! Put commands in order to reach the star, then use repeats and fix programs that go wrong.'},
    how:{id:'Ketuk perintah untuk menyusun program, lalu tekan Jalankan · robot tidak boleh menabrak kotak · salah mengurangi 15 poin',en:'Tap commands to build the program, then press Run · the robot must not bump into boxes · a mistake costs 15 points'},
    build(G,R){
      const U=T.lab(R);if(K.camera.aspect>=0.9)K.view.phi=0.72;else K.view.phi=0.8;U.view(3.5,0.6,2.3);
      G.say(L('Bu Guru: "Robot tidak bisa menebak. Beri perintah yang jelas dan berurutan, ya!"','Teacher: "A robot cannot guess. Give it clear commands in the right order!"'));
      G.task('prog',L('Susun 3 program','Build 3 programs'),3,60);
      G.task('ulang',L('Pakai 3 pengulangan','Use 3 repeats'),3,40);
      G.task('bug',L('Perbaiki 3 program','Fix 3 programs'),3,40);
      const S=1.2,at=([c,r])=>[-2.4+c*S,-1.75+r*S],W=U.W;
      const tileA=M(0xeaf6fa),tileB=M(0xcfe8f0);for(let c=0;c<5;c++)for(let r=0;r<4;r++){const [x,z]=at([c,r]);box(S-0.05,0.04,S-0.05,(c+r)%2?tileA:tileB,W,[x,0.02,z],null,false);}
      player(U,-4.1,0.6,1.1);kid(U,'guruP',4.1,-0.6,-1.0);
      const bot=put(U,robot(),0,0.04,0),st=put(U,new THREE.Group(),0,0,0),sp=part(star3(),m.gold,st,[0,0.5,-0.045]);part(cyl(0.4,0.03),m.yellow,st,[0,0.055,0],null,false);U.tick((dt,t)=>{st.rotation.y=t*1.4;sp.position.y=0.5+Math.sin(t*2.5)*0.05;});
      const rocks=[];let peta=null,busy=false;
      const face=d=>Math.atan2(d[0],d[1]),home=()=>{const [x,z]=at(peta.awal);bot.position.set(x,0.04,z);bot.rotation.set(0,face(peta.arah),0);};
      function lay(p){peta=p;rocks.splice(0).forEach(o=>gone(U,o));for(const b of p.batu){const [x,z]=at(b),o=put(U,new THREE.Group(),x,0.04,z);box(0.72,0.56,0.72,m.card,o,[0,0.28,0]);box(0.14,0.57,0.73,m.cardD,o,[0,0.28,0],null,false);rocks.push(o);}const [x,z]=at(p.bintang);st.position.set(x,0,z);st.visible=true;home();}
      // play the program; `mark(i)` shows which command is running
      async function run(prog,mark){busy=true;const r=logika.jalan(peta,prog);let i=0;
        for(const s of r.langkah){if(!U.alive())return false;mark(i++);const p0=bot.position.clone(),a0=bot.rotation.y,[x,z]=at(s.di);let da=face(s.arah)-a0;da=Math.atan2(Math.sin(da),Math.cos(da));K.sfx('pick');
          if(s.tabrak)await K.tween(420,k=>{const q=Math.sin(k*PI)*0.3;bot.position.x=p0.x+s.arah[0]*q;bot.position.z=p0.z+s.arah[1]*q;bot.userData.b.rotation.z=Math.sin(k*PI*4)*0.12;});
          else await K.tween(420,k=>{bot.position.x=p0.x+(x-p0.x)*k;bot.position.z=p0.z+(z-p0.z)*k;bot.rotation.y=a0+da*k;});}
        if(!U.alive())return false;mark(-1);busy=false;return r.ok;}
      const win=()=>{const p=bot.position;st.visible=false;U.hop(bot,0.35);return V(p.x,1.3,p.z);},miss=()=>{U.wrong(G,15,V(bot.position.x,1.3,bot.position.z));U.after(700,()=>{if(!busy)home();});};
      const card=U.card('');card.el.classList.add('tall');let phase='',n=0,prog=[],q=null;
      /* part 1 */
      const misi=logika.misi(),act=(d,t,dis,bg)=>`<button type="button" data-${d}${dis?' disabled':''} style="flex:1 1 ${d==='go'?45:22}%;min-height:44px;padding:0 6px${bg?`;background:${bg[0]};box-shadow:0 3px 0 ${bg[1]}`:''}">${t}</button>`;
      const draw1=(i=-1)=>{const N=NAMA();card.set(chips(prog,i)+`<div class="opts" dir="ltr" style="margin-top:0">${['l','f','r'].map(c=>`<button type="button" data-c="${c}" aria-label="${esc(N[c])}"${busy||prog.length>=logika.MAKS?' disabled':''} style="flex:1 1 28%;min-height:48px;padding:0;display:grid;place-items:center">${ico(c)}</button>`).join('')}</div><div class="opts">${act('del',esc(L('Hapus','Delete')),busy||!prog.length,['#8a93a0','#666f7a'])}${act('go',esc(L('Jalankan','Run')),busy||!prog.length,['#2f9e5b','#21703f'])}</div>`);};
      function one(){phase='prog';prog=[];lay(misi[n]);card.title(L(`Program ${n+1} dari 3`,`Program ${n+1} of 3`));draw1();card.fold(false);}
      async function go1(){const ok=await run(prog,draw1);if(!U.alive())return;draw1();if(!ok){miss();G.say(coba()[0]);return;}
        phase='';G.done('prog',win());n++;U.after(1500,()=>{if(n<3)one();else{n=0;two();}});}
      /* part 2 */
      const ul=logika.ulang();let out=null;
      const draw2=(i=-1)=>{card.set(para(L('Ulangi perintah ini berapa kali supaya robot berhenti di bintang?','How often must these commands be repeated so that the robot stops at the star?'))+chips(q.isi,i<0?-1:i%q.isi.length)+`<div class="opts" dir="ltr">${[1,2,3,4].map(k=>`<button type="button" data-k="${k}"${busy||out.has(k)?' disabled':''} style="flex:1 1 20%;min-height:46px">${k}×</button>`).join('')}</div>`);};
      function two(){phase='ulang';q=ul[n];out=new Set();lay(q);card.title(L(`Pengulangan ${n+1} dari 3`,`Repeat ${n+1} of 3`));draw2();card.fold(false);}
      async function go2(k){const ok=await run(kali(q.isi,k),draw2);if(!U.alive())return;if(!ok){out.add(k);draw2();miss();G.say(coba()[1]);return;}
        draw2();phase='';G.done('ulang',win());n++;U.after(1500,()=>{if(n<3)two();else{n=0;three();}});}
      /* part 3 */
      const bugs=[logika.bug(),logika.bug(),logika.bug()];
      const draw3=(i=-1)=>card.set(para(L('Satu perintah salah. Ketuk perintah yang harus diganti.','One command is wrong. Tap the command that must be changed.'))+chips(prog,i,'i'));
      function three(){phase='bug';q=bugs[n];prog=q.prog.slice();lay(q);card.title(L(`Perbaikan ${n+1} dari 3`,`Repair ${n+1} of 3`));draw3();card.fold(false);}
      async function go3(i){if(i!==q.salah){U.wrong(G,15,V(0,1.6,0));G.say(coba()[2]);return;}
        prog=q.contoh.slice();busy=true;draw3(i);await K.tween(500,()=>{});if(!U.alive())return;await run(prog,draw3);if(!U.alive())return;draw3();phase='';G.done('bug',win());n++;U.after(1500,()=>{if(n<3)three();else U.tick((dt,t)=>{bot.rotation.y+=dt*3;});});}
      card.on(b=>{if(!G.running||busy)return;const d=b.dataset;
        if(phase==='prog'){if(d.c){prog.push(d.c);K.sfx('pick');draw1();}else if(d.del!=null){prog.pop();draw1();}else if(d.go!=null)go1();}
        else if(phase==='ulang'&&d.k)go2(+d.k);else if(phase==='bug'&&d.i)go3(+d.i);});
      one();
    }
  },
  /* ---- patterns, rules, sorting ---- */
  {
    id:'kod2',unit:'u8',no:23,says:lihat,
    title:{id:'Detektif Pola',en:'Pattern Detective'},color:CO,shade:SH,icon:'star-badge',
    blurb:{id:'Di halaman: lanjutkan pola, ikuti aturan JIKA, dan urutkan angka seperti komputer',en:'In the yard: continue patterns, follow IF rules and sort numbers like a computer'},time:240,max:470,
    goal:{id:'Komputer suka pola dan aturan! Temukan benda yang hilang, pilah benda dengan aturan JIKA, lalu urutkan angka dengan cara menukar.',
          en:'Computers love patterns and rules! Find the missing thing, sort things with an IF rule, then put numbers in order by swapping.'},
    how:{id:'Ketuk benda yang cocok · ketuk Ya atau Tidak sesuai aturan · ketuk panah untuk menukar dua angka · salah mengurangi 15 poin',en:'Tap the thing that fits · tap Yes or No by the rule · tap the arrows to swap two numbers · a mistake costs 15 points'},
    build(G,R){
      const U=T.halaman(R);U.view(3.9,0.7,2.3);
      G.say(L('Pak Guru: "Perhatikan apa yang berulang. Dari situ kamu bisa menebak yang berikutnya!"','Teacher: "Look at what repeats. Then you can tell what comes next!"'));
      G.task('pola',L('Lengkapi 5 pola','Complete 5 patterns'),5,20);
      G.task('jika',L('Pilah 9 benda','Sort 9 things'),9,12);
      G.task('urut',L('Urutkan 2 baris angka','Sort 2 rows of numbers'),2,60);
      const card=U.card('');let n=0,phase='';const stuff=[];const clear=()=>stuff.splice(0).forEach(o=>{if(o.remove&&o.el)o.remove();else gone(U,o);});
      player(U,-2.5,-1.75,0.5);kid(U,'murJ',3.9,-1.9,-0.7);
      /* part 1: a long bench with eight things, one is missing */
      const bench=put(U,new THREE.Group(),0,0,-0.55);box(7.2,0.42,0.75,m.wood,bench,[0,0.21,0]);box(7.3,0.06,0.85,m.woodD,bench,[0,0.44,0]);
      const pola=logika.pola();
      function p1(){clear();phase='pola';const q=pola[n];card.title(L(`Pola ${n+1} dari 5`,`Pattern ${n+1} of 5`));card.set(para(L('Benda mana yang hilang? Ketuk yang cocok di depan.','Which thing is missing? Tap the one that fits, in front.')));card.fold(false);
        const X=i=>-3.15+i*0.9;q.baris.forEach(([b,w],i)=>{if(i===q.hilang){const o=put(U,new THREE.Group(),X(i),0.47,-0.55);box(0.62,0.03,0.62,m.white,o,[0,0.02,0],null,false);stuff.push(o,U.tag(o,'?',{dy:0.75,cls:'q'}));return;}const o=put(U,shape(b,MAT[w]),X(i),0.47,-0.55);stuff.push(o);});
        T.alat.shuffle(q.opsi.map((o,i)=>[o,i])).forEach(([[b,w],i],k)=>{const o=put(U,new THREE.Group(),-1.9+k*1.9,0,1.35),s=shape(b,MAT[w]);part(cyl(0.6,0.1),m.white,o,[0,0.05,0]);s.position.y=0.1;s.scale.setScalar(1.25);o.add(s);touch(o,[1.6,1.2,1.3],[0,0.5,0]);stuff.push(o);
          o.userData.tap=()=>{if(!G.running||phase!=='pola')return;if(i){U.wrong(G,15,V(o.position.x,1.2,1.35));G.say(lihat()[0]);U.hop(o,0.08,240);return;}
            phase='';const f=s.position.clone();o.remove(s);U.W.add(s);s.position.set(o.position.x,0.1,1.35);const a=s.position.clone();stuff.push(s);stuff.filter(x=>x.el).forEach(x=>x.remove());
            K.tween(600,h=>{s.position.lerpVectors(a,new THREE.Vector3(X(q.hilang),0.5,-0.55),h);s.position.y+=Math.sin(h*PI)*0.9;s.scale.setScalar(1.25-0.25*h);}).then(()=>{if(U.alive())G.done('pola',V(X(q.hilang),1.4,-0.55));});
            n++;U.after(1900,()=>{if(n<5)p1();else{n=0;p2();}});};});}
      /* part 2: does the thing fit the rule? */
      const at=logika.aturan(),list=at.flatMap(a=>a.benda.map(b=>({a:a.aturan,b})));let mesin=null,now=null;
      const rule=a=>{const B=BT(),Wn=WR(),pb=a.b?pill(pic(a.b)+esc(B[a.b])):'',pw=a.w?pill(`<i style="width:20px;height:20px;border-radius:50%;background:${HEX[a.w]}"></i>`+esc(Wn[a.w])):'';
        return `<p style="text-align:center;font-size:17px;line-height:2.3;margin:0"><b style="color:${SH}">${esc(L('JIKA','IF'))}</b> ${pb}${a.jenis==='satu'?'':` <b style="color:${SH}">${esc(a.jenis==='dan'?L('DAN','AND'):L('ATAU','OR'))}</b> `}${pw} → <b style="color:#2f9e5b">${esc(L('Ya','Yes'))}</b></p>`;};
      function p2(){if(!mesin){clear();bench.visible=false;mesin=put(U,new THREE.Group(),0,0,-0.9);box(2.3,1.5,0.7,m.teal,mesin,[0,0.75,-0.3]);box(1.5,0.8,0.05,m.dark,mesin,[0,0.95,0.07],null,false);box(2.5,0.1,0.9,m.white,mesin,[0,1.52,-0.3]);part(ball(0.11),m.red,mesin,[0,1.68,-0.3]);part(cyl(0.75,0.14),m.white,mesin,[0,0.07,1.15]);
          for(const [k,x,mt,t] of [[1,-2.2,m.green,L('Ya','Yes')],[0,2.2,m.red,L('Tidak','No')]]){const o=put(U,new THREE.Group(),x,0,1.5);box(1.1,0.08,0.85,mt,o,[0,0.04,0]);for(const s of [-1,1]){box(1.1,0.55,0.06,mt,o,[0,0.28,s*0.42]);box(0.06,0.55,0.85,mt,o,[s*0.55,0.28,0]);}touch(o,[1.6,1.1,1.4],[0,0.45,0]);U.tag(o,t,{dy:-0.08,below:true,cls:'big',color:k?'#2f9e5b':'#d7262e'});o.userData.tap=()=>put2(k,o);}}
        phase='jika';const q=list[n];card.title(L(`Aturan ${Math.floor(n/3)+1} dari 3`,`Rule ${Math.floor(n/3)+1} of 3`));card.set(rule(q.a)+para(L('Apakah benda ini cocok dengan aturan? Ketuk Ya atau Tidak.','Does this thing fit the rule? Tap Yes or No.'),'margin:4px 0 0;text-align:center'));card.fold(false);
        now=put(U,shape(q.b[0],MAT[q.b[1]]),0,0.14,0.25);now.scale.setScalar(0.01);const o=now;K.tween(380,k=>o.scale.setScalar(0.01+1.45*k));}
      function put2(k,o){if(!G.running||phase!=='jika')return;const q=list[n],ya=logika.cocok(q.a,q.b);if(!!k!==ya){U.wrong(G,15,V(o.position.x,1.2,1.5));G.say(lihat()[1]);return;}
        phase='';const s=now,a=s.position.clone();K.tween(500,h=>{s.position.lerpVectors(a,new THREE.Vector3(o.position.x,0.12,1.5),h);s.position.y+=Math.sin(h*PI)*1.0;s.scale.setScalar(1.45-0.75*h);}).then(()=>{if(U.alive())G.done('jika',V(o.position.x,1.2,1.5));});
        n++;U.after(950,()=>{gone(U,s);if(n<9)p2();else{U.after(500,()=>{U.W.children.filter(c=>c.userData.tap).forEach(c=>gone(U,c));gone(U,mesin);n=0;p3();});}});}
      /* part 3: bubble sort by hand */
      const rows=logika.urut(),cols=[m.red,m.orange,m.yellow,m.green,m.blue];
      function p3(){clear();phase='urut';card.title(L(`Urutan ${n+1} dari 2`,`Sorting ${n+1} of 2`));card.set(para(L('Urutkan dari angka terkecil di kiri. Ketuk panah untuk menukar dua angka yang bersebelahan.','Put the smallest number on the left. Tap the arrows to swap two numbers next to each other.')));card.fold(false);
        const a=rows[n].slice(),X=i=>-2.8+i*1.4,low=a.slice().sort((x,y)=>x-y);let move=false;
        const o=a.map((v,i)=>{const g=put(U,new THREE.Group(),X(i),0,-0.2),h=0.5+low.indexOf(v)*0.3;box(0.85,h,0.7,cols[low.indexOf(v)],g,[0,h/2,0]);stuff.push(g,U.tag(g,String(v),{dy:h+0.1,cls:'big'}));return g;});
        for(let i=0;i<4;i++){const b=put(U,new THREE.Group(),X(i)+0.7,0.03,1.15);part(cyl(0.44,0.06),m.white,b);for(const s of [-1,1]){const c=part(cone(0.13,0.2,3),m.teal,b,[s*0.24,0.06,s*0.1],[0,0,-s*PI/2],false);c.scale.z=0.4;box(0.3,0.04,0.07,m.teal,b,[-s*0.02,0.06,s*0.1],null,false);}touch(b,[1.3,0.9,1.4],[0,0.2,0]);stuff.push(b);
          b.userData.tap=()=>{if(!G.running||phase!=='urut'||move)return;if(a[i]<a[i+1]){U.wrong(G,15,V(b.position.x,1.2,0.6));G.say(lihat()[2]);return;}
            move=true;K.sfx('pick');const p=o[i],q=o[i+1];[a[i],a[i+1]]=[a[i+1],a[i]];[o[i],o[i+1]]=[q,p];K.tween(360,k=>{p.position.x=X(i)+1.4*k;q.position.x=X(i+1)-1.4*k;p.position.z=-0.2+Math.sin(k*PI)*0.75;q.position.z=-0.2-Math.sin(k*PI)*0.75;}).then(()=>{move=false;if(!U.alive()||a.some((v,j)=>j&&v<a[j-1]))return;
              phase='';G.done('urut',V(0,2,0));o.forEach((g,j)=>U.after(j*120,()=>U.hop(g,0.25)));n++;U.after(1900,()=>{if(n<2)p3();});});};}}
      p1();
    }
  },
  /* ---- logic puzzles ---- */
  {
    id:'kod3',unit:'u8',no:24,says:pikir,
    title:{id:'Teka-teki Logika',en:'Logic Puzzles'},color:CO,shade:SH,icon:'lock',
    blurb:{id:'Di ruang keluarga: cari kunci lewat petunjuk, nyalakan semua lampu, dan pecahkan kode bentuk',en:'In the living room: find the key with clues, switch on all the lamps and crack the shape code'},time:270,max:470,
    goal:{id:'Saatnya berpikir seperti detektif! Cari kunci dari tulisan di kotak, nyalakan semua lampu, lalu temukan angka di balik setiap bentuk.',
          en:'Time to think like a detective! Find the key with the notes on the boxes, switch on all the lamps, then find the number behind every shape.'},
    how:{id:'Ketuk kotak yang berisi kunci · ketuk tombol lampu · pilih angka yang benar · salah mengurangi 15 poin',en:'Tap the box with the key · tap the lamp buttons · choose the right number · a mistake costs 15 points'},
    build(G,R){
      const U=T.keluarga(R);U.view(3.6,0.7,2.2);
      G.say(L('Bu Guru: "Baca pelan-pelan dan jangan asal menebak. Pasti ada jawabannya!"','Teacher: "Read slowly and do not just guess. There is always an answer!"'));
      G.task('kunci',L('Temukan 3 kunci','Find 3 keys'),3,40);
      G.task('lampu',L('Nyalakan semua lampu 2 kali','Switch on all the lamps twice'),2,50);
      G.task('kode',L('Pecahkan 3 kode','Crack 3 codes'),3,40);
      const card=U.card('');card.el.classList.add('tall');let n=0,phase='';
      player(U,-3.4,-1.4,0.6);kid(U,'murJ',3.4,-1.4,-0.6);
      /* part 1 */
      const Wn=WR(),tell=([self,k,ada])=>{const W=WR();return self===k?(ada?L('Kuncinya ada di sini.','The key is in here.'):L('Kuncinya tidak ada di sini.','The key is not in here.')):ada?L(`Kuncinya ada di kotak ${W[k]}.`,`The key is in the ${W[k]} box.`):L(`Kuncinya tidak ada di kotak ${W[k]}.`,`The key is not in the ${W[k]} box.`);};
      const peti=logika.KOTAK.map((k,i)=>{const g=put(U,new THREE.Group(),-2.2+i*2.2,0,0.5),mt=MAT[k];box(1.3,0.7,0.95,mt,g,[0,0.35,0]);box(1.36,0.09,1.0,m.woodD,g,[0,0.06,0]);const lid=grp(g,0,0.7,-0.47);box(1.36,0.16,1.0,mt,lid,[0,0.08,0.47]);box(0.2,0.24,0.05,m.gold,lid,[0,0,0.98]);g.userData.lid=lid;touch(g,[1.8,1.3,1.5],[0,0.6,0]);U.tag(g,Wn[k],{dy:1.12,color:HEX[k],cls:'big'});g.userData.tap=()=>open(k,g);return g;});
      const key=grp(U.W);part(new THREE.TorusGeometry(0.14,0.045,12,26),m.gold,key,[0,0.28,0]);box(0.06,0.36,0.05,m.gold,key,[0,0,0]);box(0.15,0.05,0.05,m.gold,key,[0.08,-0.1,0]);box(0.11,0.05,0.05,m.gold,key,[0.06,-0.17,0]);key.visible=false;
      const tk=logika.tekateki();
      function k1(){phase='kunci';const q=tk[n];key.visible=false;peti.forEach(g=>{g.userData.lid.rotation.x=0;});card.title(L(`Kunci ${n+1} dari 3`,`Key ${n+1} of 3`));
        card.set(`<ul>${q.tulisan.map(t=>`<li><b style="background:${HEX[t[0]]};border-radius:6px"></b><span>${esc(tell(t))}</span></li>`).join('')}</ul>`+`<p style="margin:10px 0 0;font-weight:900;color:${SH}">${esc(q.benar===1?L('Hanya satu tulisan yang benar. Di kotak mana kuncinya?','Only one note is true. Which box has the key?'):L('Dua tulisan benar dan satu salah. Di kotak mana kuncinya?','Two notes are true and one is false. Which box has the key?'))}</p>`);card.fold(false);}
      function open(k,g){if(!G.running||phase!=='kunci')return;const q=tk[n],v=V(g.position.x,1.6,0.5);if(k!==q.kunci){U.wrong(G,15,v);G.say(pikir()[0]);U.hop(g,0.08,240);return;}
        phase='';key.position.set(g.position.x,0.7,0.5);key.visible=true;K.tween(600,h=>{g.userData.lid.rotation.x=-1.7*h;key.position.y=0.6+1.0*h;});G.done('kunci',v);n++;U.after(2000,()=>{if(n<3)k1();else{n=0;peti.forEach(p=>gone(U,p));key.visible=false;k2();}});}
      U.tick((dt,t)=>{key.rotation.y=t*2;});
      /* part 2 */
      let lamps=null,bar=null,on=null,btn=null,flash=-1;const ls=logika.lampu();
      function k2(){phase='lampu';on=ls[n].slice();flash=-1;
        if(!lamps){lamps=[];btn=[];bar=put(U,new THREE.Group(),0,0,-0.6);box(6.4,0.5,0.5,m.wood,bar,[0,0.25,0]);for(let i=0;i<5;i++){const x=-2.6+i*1.3,g=put(U,new THREE.Group(),x,0.5,-0.6);part(cyl(0.13,0.12),m.metal,g,[0,0.06,0]);lamps.push(part(ball(0.33),lampOff,g,[0,0.42,0]));
          const b=put(U,new THREE.Group(),x,0,0.95);part(cyl(0.46,0.14),m.white,b,[0,0.07,0]);const top=part(cyl(0.33,0.14),m.teal.clone(),b,[0,0.17,0]);btn.push(top);touch(b,[1.25,0.8,1.5],[0,0.3,0]);b.userData.tap=()=>press(i,b);}
          U.tick((dt,t)=>btn.forEach((o,i)=>o.material.emissive.setHex(i===flash&&Math.sin(t*8)>0?0xd8a000:0)));}
        lampDraw();card.title(L(`Lampu ${n+1} dari 2`,`Lamps ${n+1} of 2`));card.set(para(L('Setiap tombol mengubah lampunya sendiri dan lampu di sebelahnya. Nyalakan semua!','Every button changes its own lamp and the lamps next to it. Switch them all on!'))+`<div class="opts"><button type="button" data-h="1">${esc(L('Petunjuk (−15)','Hint (−15)'))}</button></div>`);card.fold(false);}
      const lampDraw=()=>lamps.forEach((o,i)=>{o.material=on[i]?lampOn:lampOff;});
      function press(i,b){if(!G.running||phase!=='lampu')return;flash=-1;K.sfx('pick');K.tween(200,k=>{btn[i].position.y=0.17-Math.sin(k*PI)*0.07;});on=logika.tekan(on,i);lampDraw();if(!on.every(Boolean))return;
        phase='';G.done('lampu',V(0,1.9,-0.6));n++;U.after(2000,()=>{if(n<2)k2();else{n=0;U.W.children.filter(c=>c.userData.tap).forEach(c=>gone(U,c));gone(U,bar);lamps.forEach(o=>gone(U,o.parent));k3();}});}
      card.on(b=>{if(!b.dataset.h||!G.running||phase!=='lampu'||flash>=0)return;U.wrong(G,15,V(0,1.9,-0.6));flash=logika.jawabLampu(on)[0];G.say(pikir()[1]);});
      /* part 3: the shapes stand on blocks; the rows are on the card */
      const ks=logika.nilai(),seen=[];
      const row=([s,j])=>`<p dir="ltr" style="text-align:center;font-size:20px;font-weight:900;margin:0 0 4px">${s.map(b=>pic(b,CO,28)).join(' + ')} = ${j}</p>`;
      const qz=quiz(U,G,card,{list:ks,task:'kode',basis:20,title:i=>L(`Kode ${i+1} dari 3`,`Code ${i+1} of 3`),hint:()=>pikir()[2],gap:2000,
        body:q=>q.baris.map(row).join('')+`<p dir="ltr" style="text-align:center;font-size:22px;font-weight:900;color:${SH};margin:6px 0 0">${pic(q.tanya,'#e0702a',32)} = ?</p>`,
        show:q=>{seen.splice(0).forEach(o=>o.el?o.remove():gone(U,o));Object.keys(q.nilai).forEach((b,i)=>{const o=put(U,new THREE.Group(),-1.9+i*1.9,0,0.6),s=shape(b,b===q.tanya?m.orange:m.teal);part(cyl(0.65,0.3),m.white,o,[0,0.15,0]);s.position.y=0.3;s.scale.setScalar(1.7);o.add(s);U.tick((dt,t)=>{s.rotation.y=t*0.8;});o.userData.b=b;seen.push(o);});},
        right:q=>seen.slice().forEach(o=>{seen.push(U.tag(o,String(q.nilai[o.userData.b]),{dy:1.5,cls:'big',color:CO}));U.hop(o,0.2);}),pos:()=>V(0,2,0.6),next:()=>{}});
      function k3(){phase='kode';qz.show();}
      k1();
    }
  }]
});
})();
