/* Episode pack: Unit "Tubuh Sehat" (tub1-tub3): organs and senses, keeping fit and clean, simple first aid.
   Needs tempat.js listed before it in index.json. Nothing in it belongs to one country (no emergency number is named: it differs per country).
   Everything is picked at random by K.tubuh, plain data without 3D, checked by test/tubuh.mjs. */
(function(){
const rnd=n=>Math.floor(Math.random()*n);
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};
const acak=a=>{let b;do b=shuffle(a);while(b.every((x,i)=>x===a[i]));return b;};
const tiga=(id,all)=>[id,...shuffle(all.filter(x=>x!==id)).slice(0,2)];

const tubuh={
  // --- organs: where they are (x,y on the figure, seen from the front) and what they do ---
  ORGAN:['otak','paru','jantung','lambung','usus'],
  TITIK:{otak:[0,2.62],paru:[-0.3,1.98],jantung:[0.2,1.78],lambung:[0.22,1.28],usus:[-0.05,0.86]},
  letak:()=>shuffle(tubuh.ORGAN),
  fungsi:()=>shuffle(tubuh.ORGAN).slice(0,4).map(id=>({id,opsi:tiga(id,tubuh.ORGAN)})),
  INDRA:['mata','telinga','hidung','lidah','kulit'],
  indra:()=>shuffle(tubuh.INDRA).map(id=>({id,opsi:tiga(id,tubuh.INDRA)})),
  // --- exercise: moves to copy, never the same one twice in a row ---
  GERAK:['tangan','lompat','jongkok','jalan'],
  senam:()=>[3,4,5].map(n=>{const a=[];while(a.length<n){const g=tubuh.GERAK[rnd(4)];if(g!==a[a.length-1])a.push(g);}return a;}),
  CUCI:['basah','sabun','gosok','bilas','kering'],
  BIASA:['gigi','tidur','minum','mata','kuku','gerak'],
  biasa:()=>shuffle(tubuh.BIASA).slice(0,4),
  // --- first aid ---
  KOTAK:['plester','perban','sarung','gunting','kompres'],BUKAN:['permen','bola','pensil'],
  kotak:()=>shuffle([...tubuh.KOTAK,...tubuh.BUKAN]),
  LUKA:['lecet','mimisan','bakar','terkilir','sengat'],
  luka:()=>shuffle(tubuh.LUKA).slice(0,4),
  DARURAT:['aman','panggil','telepon','jelaskan','temani'],
  acak
};
K.tubuh=tubuh;
if(!K.kit||!K.tempat)return; // plain data only (tests)

const {m,PI,V}=K.kit,L=K.kit.L||((id)=>id),T=K.tempat,{box,part,ell,M}=K,esc=T.esc,X=T.mat;
const {put,grp,kid,me:player,wave,para,big,touch,cyl,ball,cone,quiz,gone}=T.alat;
const CO='#d4483f',SH='#9c2f28',v3=(x,y,z)=>new THREE.Vector3(x,y,z);
const glow=(c,o=1)=>new THREE.MeshBasicMaterial({color:c,toneMapped:false,transparent:o<1,opacity:o,depthWrite:o===1});
const kulit=M(0xeabf98),skin=M(0xbfd3e6),otakM=M(0xf0a6b4),paruM=M(0xe98b96),jantM=M(0xc8242f),lamM=M(0xe8a05a),ususM=M(0xf0b59a);

/* ---------- organs, about 0.5 high, middle at 0,0 ---------- */
const OR={
  otak(g){for(const s of [-1,1])for(let i=0;i<4;i++)part(ell(0.11,0.115,0.1),otakM,g,[s*(0.08+0.06*Math.sin(i*1.1)),0.1-i*0.065+(i===0?-0.02:0),0.02+(i%2)*0.02]);part(ell(0.2,0.17,0.11),otakM,g,[0,0.02,-0.02]);part(cyl(0.035,0.16),otakM,g,[0,-0.19,0]);},
  paru(g){for(const s of [-1,1]){part(ell(0.15,0.29,0.11),paruM,g,[s*0.19,-0.04,0],[0,0,s*0.16]);part(cyl(0.025,0.2),m.white,g,[s*0.07,0.15,0.02],[0,0,s*0.9]);}part(cyl(0.035,0.26),m.white,g,[0,0.28,0]);},
  jantung(g){part(ell(0.15,0.17,0.12),jantM,g,[-0.05,0.03,0],[0,0,0.4]);part(ell(0.13,0.15,0.11),jantM,g,[0.08,0.05,0],[0,0,-0.5]);part(ell(0.1,0.14,0.09),jantM,g,[0.02,-0.1,0]);part(cyl(0.04,0.18),m.red,g,[0.03,0.22,0],[0,0,-0.3]);part(cyl(0.035,0.15),m.blue,g,[-0.07,0.21,0],[0,0,0.25]);},
  lambung(g){for(let i=0;i<9;i++){const a=-0.9+i*0.36;part(ball(0.135-Math.abs(i-3)*0.013,16,12),lamM,g,[0.12*Math.cos(a)-0.02,-Math.sin(a)*0.17,0]);}part(cyl(0.035,0.2),lamM,g,[0.02,0.26,0]);},
  usus(g){for(let r=0;r<4;r++)for(let i=0;i<7;i++)part(ball(0.058,12,10),ususM,g,[(r%2?1:-1)*(-0.21+i*0.07),0.13-r*0.085,0.03*Math.sin(i*1.5)+0.02]);for(const [x,y,w,h] of [[-0.31,-0.02,0.07,0.42],[0.31,-0.02,0.07,0.42],[0,0.23,0.62,0.08]])part(ell(w/2,h/2,0.06),paruM,g,[x,y,0]);}
};
const organ=(id,s=1)=>{const g=grp(),h=grp(g);OR[id](h);h.scale.setScalar(s);return g;};
// a smooth figure without a face, like a dummy in a lab
function boneka(){const g=grp();part(cyl(0.95,0.1,0.95,44),m.woodD,g,[0,0.05,0]);
  part(ell(0.4,0.46,0.3),skin,g,[0,2.6,0]);part(cyl(0.14,0.3),skin,g,[0,2.2,0]);part(ell(0.62,0.62,0.3),skin,g,[0,1.65,0]);part(ell(0.5,0.6,0.29),skin,g,[0,1.1,0]);
  for(const s of [-1,1]){part(ell(0.16,0.62,0.16),skin,g,[s*0.68,1.45,0],[0,0,s*0.16]);part(ball(0.13),skin,g,[s*0.8,0.82,0]);part(ell(0.2,0.45,0.2),skin,g,[s*0.23,0.5,0]);}return g;}
// answer list to tap in the right order
function langkah(U,G,card,{ids,nama,task,judul,tanya,hint,pos,done,next}){
  const us=tubuh.acak(ids);let n=0,live=false;
  const draw=()=>{card.title(judul(Math.min(ids.length,n+1)));card.set(para(tanya)+`<div class="opts">${us.map(id=>{const k=ids.indexOf(id);return `<button type="button" data-u="${id}"${k<n?' disabled':''} style="flex-basis:100%;min-height:${K.camera.aspect>1?34:40}px;padding-top:3px;padding-bottom:3px;margin:0">${k<n?(k+1)+'. ':''}${esc(nama[id])}</button>`;}).join('')}</div>`);};
  card.on(b=>{const id=b.dataset.u;if(!id||!live||!G.running)return;if(ids[n]!==id){U.wrong(G,15,pos());G.say(hint());return;}n++;G.done(task,pos());if(done)done(id,n);draw();if(n===ids.length){live=false;U.after(1800,()=>{card.el.classList.remove('tall');next();});}});
  return {show(){live=true;card.el.classList.add('tall');draw();card.fold(false);}};
}

const badan=()=>[L('Belum tepat. Coba rasakan di tubuhmu sendiri: di kepala, dada, atau perut?','Not quite. Feel it in your own body: is it in the head, the chest or the belly?'),L('Belum tepat. Pikirkan tugas setiap organ.','Not quite. Think about the job of each organ.'),L('Belum tepat. Bagian tubuh mana yang merasakannya?','Not quite. Which part of the body notices it?')];
const bugar=()=>[L('Belum sama. Perhatikan gerakannya sekali lagi.','Not the same yet. Watch the moves once more.'),L('Belum tepat. Apa yang dilakukan sebelum itu?','Not quite. What do you do before that?'),L('Belum tepat. Pilih kebiasaan yang baik untuk tubuhmu.','Not quite. Choose the habit that is good for your body.')];
const tolong=()=>[L('Benda itu tidak dipakai untuk pertolongan pertama.','That is not used for first aid.'),L('Belum tepat. Pilih cara yang bersih, lembut, dan tidak menambah sakit.','Not quite. Choose the way that is clean, gentle and does not make it worse.'),L('Belum tepat. Pastikan dulu semuanya aman, lalu cari bantuan.','Not quite. First make sure it is safe, then get help.')];

K.addPack({
  units:[{id:'u16',premium:true,title:{id:'Tubuh Sehat',en:'Healthy Body'},color:CO,shade:SH}],
  episodes:[
  /* ---- organs and senses ---- */
  {
    id:'tub1',unit:'u16',no:37,says:badan,
    title:{id:'Di Dalam Tubuhku',en:'Inside My Body'},color:CO,shade:SH,icon:'people',
    blurb:{id:'Di lab: pasang organ di tempatnya, kenali tugasnya, dan pakai pancaindra',en:'In the lab: put organs in their place, learn what they do and use the five senses'},time:200,max:415,
    goal:{id:'Apa saja yang bekerja di dalam tubuhmu? Pasang organ di tempat yang tepat, tebak tugasnya, lalu cari indra yang dipakai setiap hari.',
          en:'What is at work inside your body? Put the organs in the right place, guess what they do, then find the sense you use for everyday things.'},
    how:{id:'Ketuk lingkaran tempat organ berada · pilih organ dan indra yang tepat · salah mengurangi 15 poin',en:'Tap the circle where the organ belongs · choose the right organ and sense · a mistake costs 15 points'},
    build(G,R){
      const U=T.lab(R),tall=K.camera.aspect<0.9,DX=tall?0.72:0.55;K.view.phi=1.24;U.view(tall?2.0:2.9,0.2,1.2);if(tall)K.view.tgt.y=0.1;
      G.say(L('Bu Guru: "Organ tubuhmu bekerja siang dan malam, bahkan saat kamu tidur!"','Teacher: "Your organs work day and night, even when you are asleep!"'));
      G.task('letak',L('Pasang 5 organ','Put 5 organs in place'),5,20);
      G.task('fungsi',L('Tebak tugas 4 organ','Guess the job of 4 organs'),4,20);
      G.task('indra',L('Pilih 5 indra','Choose 5 senses'),5,16);
      const card=U.card(''),bn=put(U,boneka(),DX,0,-0.6),me=player(U,tall?-1.75:-2.6,tall?-2.3:-1.6,0.5);
      const NO={otak:L('Otak','Brain'),paru:L('Paru-paru','Lungs'),jantung:L('Jantung','Heart'),lambung:L('Lambung','Stomach'),usus:L('Usus','Intestines')},NI={mata:L('Mata','Eyes'),telinga:L('Telinga','Ears'),hidung:L('Hidung','Nose'),lidah:L('Lidah','Tongue'),kulit:L('Kulit','Skin')};
      /* part 1 */
      const ls=tubuh.letak(),pas={},rings={};let n=0,busy=true,now=null,nt=null;
      for(const id of tubuh.ORGAN){const [x,y]=tubuh.TITIK[id],g=put(U,new THREE.Group(),DX+x,y,-0.24),r=part(new THREE.TorusGeometry(0.15,0.03,10,30),glow(0xf3b91c),g,null,null,false);part(new THREE.CircleGeometry(0.13,28),glow(0xffffff,0.75),g,null,null,false);touch(g,[0.5,0.44,0.3],[0,0,0.1]);U.tick((dt,t)=>r.scale.setScalar(1+Math.sin(t*4+y*3)*0.07));g.userData.tap=()=>pasang(id);rings[id]=g;}
      function p1(){const id=ls[n];now=put(U,organ(id,1.5),tall?-1.05:-1.45,1.25,0.5);nt=U.tag(now,NO[id],{dy:-0.5,below:true,color:CO,cls:'big'});const o=now;U.tick((dt,t)=>{if(o===now)o.children[0].rotation.y=Math.sin(t*1.5)*0.5;});card.title(L(`Organ ${n+1} dari 5`,`Organ ${n+1} of 5`));card.set(para(L('Di mana letak organ ini? Ketuk lingkarannya di tubuh.','Where does this organ belong? Tap the circle on the body.'),'margin:0'));card.fold(false);busy=false;}
      function pasang(k){if(busy||!G.running)return;const id=ls[n],g=rings[k],v=V(g.position.x,g.position.y+0.3,0);if(k!==id){U.wrong(G,15,v);G.say(badan()[0]);return;}
        busy=true;nt.remove();const o=now,a=o.position.clone(),b=g.position.clone().add(v3(id==='paru'?0.3:id==='usus'?0.05:0,0,id==='jantung'?0.1:0));now=null;K.sfx('pick');K.tween(600,h=>{o.position.lerpVectors(a,b,h);o.scale.setScalar(1-0.25*h);o.children[0].rotation.y*=1-h;});g.visible=false;gone(U,g);pas[id]=o;G.done('letak',v);n++;U.after(1150,()=>{if(n<5)p1();else q2.show();});}
      U.tick((dt,t)=>{if(pas.jantung)pas.jantung.scale.setScalar(0.75*(1+Math.max(0,Math.sin(t*7))*0.07));});
      /* part 2 */
      const FQ={otak:L('Organ mana yang mengatur gerak dan pikiran?','Which organ controls how we move and think?'),paru:L('Organ mana yang mengambil oksigen dari udara?','Which organ takes oxygen from the air?'),jantung:L('Organ mana yang memompa darah ke seluruh tubuh?','Which organ pumps blood around the whole body?'),lambung:L('Organ mana yang mengaduk makanan yang baru ditelan?','Which organ churns the food we have just swallowed?'),usus:L('Organ mana yang menyerap sari makanan?','Which organ takes the goodness out of our food?')};
      const q2=quiz(U,G,card,{list:tubuh.fungsi().map(q=>({id:q.id,opsi:q.opsi.map(x=>NO[x])})),task:'fungsi',basis:28,title:i=>L(`Tugas organ ${i+1} dari 4`,`Organ job ${i+1} of 4`),hint:()=>badan()[1],body:q=>big(FQ[q.id],18),right:q=>U.hop(pas[q.id],0.25),pos:()=>V(DX,2.2,0.2),next:()=>{Object.values(pas).forEach(o=>gone(U,o));delete pas.jantung;gone(U,bn);K.view.phi=1.15;q3.show();}});
      /* part 3 */
      const IQ={mata:L('Kamu tahu lampu lalu lintas sedang merah.','You know that the traffic light is red.'),telinga:L('Kamu tahu bel sekolah sudah berbunyi.','You know that the school bell has rung.'),hidung:L('Kamu tahu bunga itu harum.','You know that the flower smells nice.'),lidah:L('Kamu tahu supnya terlalu asin.','You know that the soup is too salty.'),kulit:L('Kamu tahu es itu dingin.','You know that the ice is cold.')};
      const BD={mata(g){box(0.42,1.1,0.3,m.dark,g,[0,1.25,0]);part(cyl(0.06,0.8),m.grey,g,[0,0.4,0]);[[1.6,glow(0xff3b30)],[1.25,M(0x6b5a22)],[0.9,M(0x24502f)]].forEach(([y,c])=>part(cyl(0.14,0.04),c,g,[0,y,0.16],[PI/2,0,0],false));},
        telinga(g){part(K.lathe([[0,1.25],[0.12,1.22],[0.28,0.95],[0.36,0.55],[0.5,0.35],[0.5,0.3],[0,0.3]],36),m.gold,g);part(ball(0.1),m.dark,g,[0,0.27,0]);box(1.5,0.1,0.12,m.woodD,g,[0,1.35,0]);for(const s of [-1,1])box(0.1,1.4,0.12,m.woodD,g,[s*0.7,0.7,0]);},
        hidung(g){part(K.lathe([[0,0],[0.26,0],[0.34,0.42],[0.3,0.42],[0,0.38]],28),m.pot,g);part(cyl(0.035,0.8),m.leaf,g,[0,0.8,0]);const f=grp(g,0,1.28,0.05);f.rotation.x=0.35;for(let i=0;i<7;i++){const a=i/7*PI*2;part(ell(0.16,0.15,0.05),m.pink,f,[Math.cos(a)*0.22,Math.sin(a)*0.22,0]);}part(ell(0.14,0.14,0.08),m.yellow,f);for(const s of [-1,1])part(ell(0.2,0.04,0.1),X.leaf2,g,[s*0.18,0.75,0],[0,0,s*0.5]);},
        lidah(g){part(K.lathe([[0,0.1],[0.35,0.1],[0.62,0.5],[0.58,0.5],[0.34,0.16],[0,0.16]],40),m.white,g);part(cyl(0.54,0.02,0.5,40),m.orange,g,[0,0.43,0],null,false);for(const [x,z,c] of [[0.2,0.1,m.green],[-0.2,0.15,m.red],[0.02,-0.2,m.yellow],[-0.28,-0.12,m.green],[0.3,-0.15,m.red]])part(ball(0.07,12,8),c,g,[x,0.45,z]);for(let i=0;i<3;i++)part(ell(0.04,0.16,0.04),glow(0xffffff,0.6),g,[-0.2+i*0.2,0.85+(i%2)*0.1,0],[0,0,0.3],false);},
        kulit(g){for(const [x,y,z,r] of [[-0.32,0.28,0.1,0.2],[0.34,0.28,0.05,-0.3],[0.02,0.8,0,0.5]])box(0.54,0.54,0.54,M(0xbfe6f7,{opacity:0.85,rough:0.15}),g,[x,y,z],[0,r,0]);}};
      const q3=quiz(U,G,card,{list:tubuh.indra().map(q=>({id:q.id,opsi:q.opsi.map(x=>NI[x])})),task:'indra',basis:28,title:i=>L(`Pancaindra ${i+1} dari 5`,`Senses ${i+1} of 5`),hint:()=>badan()[2],body:q=>big(IQ[q.id],18)+para(L('Indra apa yang kamu pakai?','Which sense do you use?'),'margin:0;text-align:center'),
        show:q=>{if(now)gone(U,now);now=put(U,new THREE.Group(),0.1,0,0.4);part(cyl(0.95,0.08,0.95,44),m.white,now,[0,0.04,0]);const h=grp(now,0,0.08,0);BD[q.id](h);h.scale.setScalar(1.15);U.hop(h,0.2);},pos:()=>V(0.1,2.1,0.4),next:()=>wave(U,me)});
      U.after(50,p1);
    }
  },
  /* ---- fit and clean ---- */
  {
    id:'tub2',unit:'u16',no:38,says:bugar,
    title:{id:'Bugar dan Bersih',en:'Fit and Clean'},color:CO,shade:SH,icon:'trophy',
    blurb:{id:'Di lapangan: tirukan pemanasan, cuci tangan dengan benar, dan pilih kebiasaan sehat',en:'On the sports field: copy the warm-up, wash your hands properly and choose healthy habits'},time:210,max:420,
    goal:{id:'Ayo bergerak! Ingat dan tirukan gerakan pemanasan, susun langkah mencuci tangan, lalu pilih kebiasaan yang membuat tubuh sehat.',
          en:'Let us get moving! Remember and copy the warm-up moves, put the steps of washing hands in order, then choose the habits that keep you healthy.'},
    how:{id:'Lihat gerakannya, lalu ketuk tombol sesuai urutan · susun langkahnya · pilih kebiasaan sehat · salah mengurangi 15 poin',en:'Watch the moves, then tap the buttons in order · put the steps in order · choose the healthy habit · a mistake costs 15 points'},
    build(G,R){
      const U=T.lapangan(R),tall=K.camera.aspect<0.9;U.view(tall?2.2:3.0,0.6,2.0);if(tall)K.view.tgt.y=-0.3;
      G.say(L('Pak Guru: "Pemanasan membuat otot siap bergerak dan mencegah cedera. Ikuti aku!"','Teacher: "A warm-up gets your muscles ready and helps to prevent injuries. Follow me!"'));
      G.task('senam',L('Tirukan 3 rangkaian gerak','Copy 3 sets of moves'),3,40);
      G.task('cuci',L('Susun 5 langkah cuci tangan','Put 5 hand washing steps in order'),5,12);
      G.task('biasa',L('Pilih 4 kebiasaan sehat','Choose 4 healthy habits'),4,20);
      const card=U.card(''),guru=kid(U,'guruL',-0.95,0.4,0.15),me=player(U,0.95,0.4,-0.15);let phase='',n=0,k=0,busy=false;
      /* part 1 */
      const NG={tangan:L('Lambaikan tangan','Wave a hand'),lompat:L('Lompat','Jump'),jongkok:L('Jongkok','Squat'),jalan:L('Jalan di tempat','Walk on the spot')},WG={tangan:'#2f6ea8',lompat:'#b86e00',jongkok:'#7a55a8',jalan:'#2f7a55'},ss=tubuh.senam();let tg=null;
      function gerak(c,g,ms=620){const J=c.userData.J;if(g==='lompat'){c.userData.pose='diri';U.hop(c,0.45,ms);return;}c.userData.pose={tangan:'lambai',jongkok:'gempa',jalan:'jalan'}[g];const id=c.userData.gid=(c.userData.gid||0)+1;if(g==='jalan'){const t0=J.wp||0;K.tween(ms,h=>{if(c.userData.gid===id)J.wp=t0+h*PI*2;});}U.after(ms,()=>{if(c.userData.gid===id)c.userData.pose='diri';});}
      const dots=()=>ss[n].map((_,i)=>i<k?'●':'○').join(' ');
      const draw1=()=>card.set(para(L('Ingat gerakan Pak Guru, lalu tirukan dengan urutan yang sama.','Remember the moves of the teacher, then copy them in the same order.'))+`<p dir="ltr" style="text-align:center;font-size:20px;margin:0">${dots()}</p><div class="opts">${tubuh.GERAK.map(g=>`<button type="button" data-g="${g}"${busy?' disabled':''} style="background:${WG[g]};box-shadow:0 3px 0 #0003">${esc(NG[g])}</button>`).join('')}<button type="button" data-l="1"${busy?' disabled':''} style="flex-basis:100%;background:#8a93a0;box-shadow:0 3px 0 #666f7a">${esc(L('Lihat lagi','Watch again'))}</button></div>`);
      function demo(){busy=true;k=0;draw1();ss[n].forEach((g,i)=>U.after(700+i*1050,()=>{gerak(guru,g,800);if(tg)tg.remove();tg=U.tag(guru,NG[g],{dy:1.75,cls:'q'});}));U.after(800+ss[n].length*1050,()=>{if(tg){tg.remove();tg=null;}busy=false;draw1();});}
      function p1(){phase='senam';card.title(L(`Pemanasan ${n+1} dari 3`,`Warm-up ${n+1} of 3`));card.fold(false);demo();}
      card.on(b=>{if(phase!=='senam'||busy||!G.running)return;if(b.dataset.l){demo();return;}const g=b.dataset.g;if(!g)return;gerak(me,g);const v=V(1.05,2.1,0.7);if(g!==ss[n][k]){U.wrong(G,15,v);G.say(bugar()[0]);busy=true;k=0;draw1();U.after(2200,demo);return;}
        K.sfx('pick');k++;draw1();if(k<ss[n].length)return;phase='';G.done('senam',v);n++;U.after(1500,()=>{if(n<3)p1();else{gone(U,guru);me.position.set(tall?-1.25:-1.7,0,0.4);me.rotation.y=0.5;bak();cuci.show();}});});
      /* part 2: a wash basin */
      let basin=null,busa=null,air=null;
      function bak(){basin=put(U,new THREE.Group(),0.55,0,0.5);box(1.9,0.95,0.95,m.white,basin,[0,0.47,0]);box(1.5,0.06,0.65,X.steel,basin,[0,0.96,0.03],null,false);box(1.9,1.3,0.08,X.sky,basin,[0,1.55,-0.5]);box(0.08,0.4,0.08,m.metal,basin,[0,1.18,-0.34]);box(0.08,0.07,0.36,m.metal,basin,[0,1.38,-0.2]);air=part(cyl(0.045,0.38),m.aqua,basin,[0,1.16,-0.05],null,false);air.visible=false;
        part(cyl(0.12,0.32),m.teal,basin,[0.6,1.13,-0.15]);box(0.05,0.12,0.05,m.white,basin,[0.6,1.34,-0.15]);const h=grp(basin,-0.72,1.35,-0.4);box(0.5,0.62,0.05,m.yellow,h);busa=grp(basin,0,1.05,0.1);for(let i=0;i<14;i++){const a=i*2.4,r=0.09*Math.sqrt(i);part(ball(0.05+i%3*0.025,12,10),m.white,busa,[Math.cos(a)*r*1.5,0.03+i%4*0.03,Math.sin(a)*r]);}busa.visible=false;
        for(const s of [-1,1]){const t=grp(basin,s*0.16,1.08,0.14);part(ell(0.11,0.055,0.15),kulit,t);for(let i=0;i<4;i++)part(ell(0.022,0.022,0.08),kulit,t,[-0.07+i*0.046,0,-0.18]);t.userData.s=s;U.tick((dt,q)=>{t.position.x=s*(gosok?0.07+Math.sin(q*9)*0.04*s:0.16);});}}
      let gosok=false;const cuci=langkah(U,G,card,{ids:tubuh.CUCI,nama:{basah:L('Basahi tangan dengan air mengalir','Wet your hands under running water'),sabun:L('Pakai sabun','Use soap'),gosok:L('Gosok sela jari dan kuku 20 detik','Rub between the fingers and nails for 20 seconds'),bilas:L('Bilas sampai bersih','Rinse until clean'),kering:L('Keringkan dengan handuk bersih','Dry with a clean towel')},task:'cuci',judul:i=>L(`Cuci tangan: langkah ${i} dari 5`,`Washing hands: step ${i} of 5`),tanya:L('Apa yang dilakukan berikutnya? Ketuk sesuai urutan.','What comes next? Tap in the right order.'),hint:()=>bugar()[1],pos:()=>V(0.55,2.1,0.6),
        done:id=>{air.visible=id==='basah'||id==='bilas';busa.visible=id==='sabun'||id==='gosok';gosok=id==='gosok';K.sfx('rub');},next:()=>{gone(U,basin);K.view.phi=1.15;q3.show();}});
      /* part 3 */
      const HB={gigi:[L('Kapan waktu terbaik menyikat gigi?','When is the best time to brush your teeth?'),L('Pagi dan sebelum tidur','In the morning and before bed'),L('Seminggu sekali','Once a week'),L('Hanya saat sakit gigi','Only when a tooth hurts')],
        tidur:[L('Berapa lama anak seusiamu perlu tidur setiap malam?','How long do children of your age need to sleep every night?'),L('Sekitar 9 sampai 11 jam','About 9 to 11 hours'),L('Sekitar 4 jam','About 4 hours'),L('Cukup 1 jam','1 hour is enough')],
        minum:[L('Kamu haus setelah berolahraga. Apa minuman terbaik?','You are thirsty after sports. What is the best drink?'),L('Air putih','Water'),L('Minuman bersoda','Fizzy drinks'),L('Sirup yang sangat manis','Very sweet syrup')],
        mata:[L('Matamu lelah karena lama melihat layar. Apa yang sebaiknya dilakukan?','Your eyes are tired from looking at a screen. What should you do?'),L('Berhenti dan melihat yang jauh','Stop and look at something far away'),L('Mendekatkan layar ke mata','Hold the screen closer'),L('Menonton di tempat gelap','Watch in the dark')],
        kuku:[L('Mengapa kuku perlu dipotong pendek dan bersih?','Why should nails be short and clean?'),L('Supaya kuman tidak bersarang','So that germs cannot hide there'),L('Supaya jari lebih panjang','So that the fingers get longer'),L('Supaya tidak perlu cuci tangan','So that you need not wash your hands')],
        gerak:[L('Berapa lama anak sebaiknya aktif bergerak setiap hari?','How long should children be active every day?'),L('Paling sedikit 1 jam','At least 1 hour'),L('Tidak perlu bergerak','There is no need to move'),L('Cukup 1 menit','1 minute is enough')]};
      const BD={gigi(g){box(0.1,1.15,0.08,m.teal,g,[-0.25,0.62,0],[0,0,0.15]);box(0.16,0.36,0.14,m.white,g,[-0.36,1.2,0.07],[0,0,0.15]);const t=grp(g,0.4,0.3,0.1);box(0.3,0.7,0.16,m.red,t,[0,0.22,0]);box(0.31,0.2,0.165,m.white,t,[0,0.25,0],null,false);part(cyl(0.07,0.1),m.white,t,[0,-0.2,0]);},
        tidur(g){box(1.7,0.25,0.9,m.wood,g,[0,0.2,0]);box(1.65,0.16,0.85,m.white,g,[0,0.4,0]);part(ell(0.25,0.1,0.3),m.white,g,[-0.6,0.54,0]);box(1.1,0.14,0.88,X.quilt,g,[0.28,0.48,0]);box(0.08,0.7,0.9,m.woodD,g,[-0.87,0.4,0]);part(new THREE.TorusGeometry(0.2,0.06,12,30,PI*1.2),glow(0xffd76a),g,[0.5,1.35,-0.2],[0,0,1.9],false);},
        minum(g){part(cyl(0.3,1.0,0.24,32),m.glass,g,[0,0.55,0]);part(cyl(0.27,0.75,0.225,32),m.aqua,g,[0,0.45,0],null,false);},
        mata(g){box(1.3,0.85,0.08,m.dark,g,[0,0.85,0]);box(1.18,0.73,0.02,glow(0x9fd8ff),g,[0,0.85,0.045],null,false);box(0.5,0.06,0.35,m.grey,g,[0,0.05,0]);box(0.1,0.4,0.06,m.grey,g,[0,0.25,-0.03]);},
        kuku(g){part(ell(0.42,0.46,0.16),kulit,g,[0,0.55,0]);for(let i=0;i<4;i++){part(ell(0.085,0.34,0.085),kulit,g,[-0.3+i*0.2,1.1+(i===1||i===2?0.08:0),0]);part(ell(0.055,0.08,0.03),m.pink,g,[-0.3+i*0.2,1.33+(i===1||i===2?0.08:0),0.07],null,false);}part(ell(0.09,0.28,0.09),kulit,g,[0.48,0.62,0],[0,0,-0.7]);},
        gerak(g){const b=K.kit.P.ball();b.scale.setScalar(2.6);g.add(b);const r=part(new THREE.TorusGeometry(0.55,0.035,10,40,PI*1.5),m.orange,g,[0,0.75,-0.35],[0,0,-PI*0.25]);for(const s of [-1,1])box(0.09,0.3,0.09,m.red,r,[s*0.4,-0.42,0]);}};
      let now=null;const q3=quiz(U,G,card,{list:tubuh.biasa().map(id=>({id,opsi:HB[id].slice(1)})),task:'biasa',title:i=>L(`Kebiasaan sehat ${i+1} dari 4`,`Healthy habit ${i+1} of 4`),hint:()=>bugar()[2],body:q=>para(HB[q.id][0],'margin:0'),
        show:q=>{if(now)gone(U,now);now=put(U,new THREE.Group(),0.55,0,0.6);part(cyl(1.05,0.08,1.05,44),m.white,now,[0,0.04,0]);const h=grp(now,0,0.08,0);BD[q.id](h);h.scale.setScalar(1.15);U.hop(h,0.2);},right:()=>gerak(me,'lompat'),pos:()=>V(0.55,2.2,0.6),next:()=>wave(U,me)});
      p1();
    }
  },
  /* ---- first aid ---- */
  {
    id:'tub3',unit:'u16',no:39,says:tolong,
    title:{id:'Pahlawan P3K',en:'First Aid Heroes'},color:CO,shade:SH,icon:'star-badge',
    blurb:{id:'Di halaman sekolah: isi kotak P3K, bantu teman yang terluka, dan cari bantuan',en:'In the school yard: fill the first aid box, help friends who are hurt and get help'},time:200,max:400,
    goal:{id:'Ada teman yang terluka! Isi kotak P3K, pilih pertolongan pertama yang tepat, lalu susun langkah mencari bantuan. Ingat, selalu beri tahu orang dewasa!',
          en:'A friend is hurt! Fill the first aid box, choose the right first aid, then put the steps for getting help in order. Remember: always tell a grown-up!'},
    how:{id:'Ketuk isi kotak P3K · pilih pertolongan yang tepat · ketuk langkah sesuai urutan · salah mengurangi 15 poin',en:'Tap what belongs in the first aid box · choose the right help · tap the steps in order · a mistake costs 15 points'},
    build(G,R){
      const U=T.halaman(R);U.view(3.9,0.7,2.3);
      G.say(L('Pak Guru: "Tetap tenang, tolong sebisamu, dan segera panggil orang dewasa!"','Teacher: "Stay calm, help as well as you can and call a grown-up right away!"'));
      G.task('kotak',L('Isi kotak P3K dengan 5 benda','Put 5 things in the first aid box'),5,15);
      G.task('tolong',L('Tolong 4 teman','Help 4 friends'),4,25);
      G.task('darurat',L('Susun 5 langkah mencari bantuan','Put 5 steps for getting help in order'),5,15);
      const card=U.card('');let phase='',n=0;const me=player(U,-3.4,-1.5,0.6),guru=kid(U,'guruL',3.2,-1.7,-0.6);
      /* part 1 */
      const NB={plester:L('Plester','Plasters'),perban:L('Perban','Bandage'),sarung:L('Sarung tangan bersih','Clean gloves'),gunting:L('Gunting','Scissors'),kompres:L('Kompres dingin','Cold pack'),permen:L('Permen','Sweets'),bola:L('Bola karet','Rubber ball'),pensil:L('Pensil warna','Coloured pencils')};
      const ITEM={
        plester(g){for(const [x,z,r] of [[-0.06,-0.1,0.5],[0.06,0.14,0.2]]){const p=grp(g,x,0.04,z,r);part(ell(0.33,0.03,0.1),M(0xe9b98f),p);box(0.18,0.05,0.15,m.white,p,[0,0.01,0],null,false);}},
        perban(g){part(cyl(0.22,0.34,0.22,32),m.white,g,[0,0.22,0],[PI/2,0,0.4]);for(const r of [0.07,0.14])part(new THREE.TorusGeometry(r,0.012,6,24),m.grey,g,[0.005,0.22,0.175],null,false);box(0.32,0.02,0.3,m.white,g,[0.25,0.02,0]);},
        sarung(g){for(const s of [-1,1]){const h=grp(g,s*0.17,0.05,0,s*-0.15);part(ell(0.13,0.04,0.17),X.sky,h);for(let i=0;i<4;i++)part(ell(0.03,0.03,0.1),X.sky,h,[-0.085+i*0.057,0,-0.2]);part(ell(0.03,0.03,0.09),X.sky,h,[-s*0.15,0,-0.02],[0,s*0.7,0]);}},
        gunting(g){const p=grp(g,0,0.06,0,0.3);for(const s of [-1,1]){const h=grp(p,0,s*0.015,0,s*0.22);box(0.08,0.03,0.5,X.steel,h,[0,0,-0.24]);box(0.05,0.03,0.2,X.steel,h,[0,0,0.1]);part(new THREE.TorusGeometry(0.1,0.035,8,20),m.red,h,[0,0,0.28],[PI/2,0,0]);}part(cyl(0.035,0.08),m.dark,p);},
        kompres(g){part(ell(0.34,0.1,0.25),m.blue,g,[0,0.1,0]);for(let i=0;i<3;i++)box(0.3,0.015,0.035,m.white,g,[0,0.2,0],[0,i*PI/3,0],false);},
        permen(g){for(const [x,z,c] of [[-0.15,0.06,m.red],[0.16,-0.04,m.yellow]]){part(ball(0.11),c,g,[x,0.11,z]);for(const s of [-1,1])part(cone(0.07,0.13,10),c,g,[x+s*0.15,0.11,z],[0,0,s*PI/2]);}},
        bola(g){const b=K.kit.P.ball();b.scale.setScalar(1.5);g.add(b);},
        pensil(g){const c=T.items.crayons();c.scale.setScalar(1.3);g.add(c);}
      };
      const stuff=[];let kotak=null;
      function p1(){phase='kotak';kotak=put(U,new THREE.Group(),-0.2,0,-1.6);box(1.6,0.1,1.0,m.white,kotak,[0,0.05,0]);for(const s of [-1,1]){box(1.6,0.55,0.07,m.white,kotak,[0,0.3,s*0.47]);box(0.07,0.55,1.0,m.white,kotak,[s*0.78,0.3,0]);}const lid=grp(kotak,0,0.58,-0.5);lid.rotation.x=-0.25;box(1.6,0.95,0.08,m.white,lid,[0,0.48,0]);box(0.5,0.15,0.02,m.red,lid,[0,0.48,0.05],null,false);box(0.15,0.5,0.02,m.red,lid,[0,0.48,0.052],null,false);
        const tall=K.camera.aspect<0.9;tubuh.kotak().forEach((id,i)=>{const g=tall?put(U,new THREE.Group(),-2.45+(i%3)*2.45+(i>5?1.22:0),0.02,-0.1+Math.floor(i/3)*1.75+(i%3===1&&i<6?0.62:i>5?0.35:0)):put(U,new THREE.Group(),-3.1+(i%4)*2.07,0.02,(i<4?0:1.95)+(i%2)*0.6);ITEM[id](g);g.scale.setScalar(1.25);touch(g,[1.3,0.9,1.0],[0,0.3,0]);const tg=U.tag(g,NB[id],{dy:-0.05,below:true,color:CO});stuff.push(g);g.userData.tg=tg;g.userData.tap=()=>isi(id,g);});
        card.title(L('Isi kotak P3K','Fill the first aid box'));card.set(para(L('Ketuk 5 benda yang perlu ada di kotak P3K.','Tap the 5 things that belong in a first aid box.')));card.fold(false);}
      function isi(id,g){if(!G.running||phase!=='kotak'||g.userData.set)return;const p=g.position,v=V(p.x,1.2,p.z);if(!tubuh.KOTAK.includes(id)){U.wrong(G,15,v);G.say(tolong()[0]);U.hop(g,0.08,240);return;}
        g.userData.set=true;g.userData.tg.remove();const a=p.clone(),b=v3(-0.7+n*0.25,0.2,-1.6+(n%2?0.15:-0.1));K.sfx('pick');K.tween(600,k=>{p.lerpVectors(a,b,k);p.y+=Math.sin(k*PI)*1.1;g.scale.setScalar(1.25-0.5*k);});G.done('kotak',v);n++;if(n===5){phase='';U.after(1500,()=>{stuff.forEach(o=>{o.userData.tg.remove();gone(U,o);});q2.show();});}}
      /* part 2: the friend sits on a bench; a red spot shows where it hurts */
      const KS={lecet:[L('Lutut temanmu lecet karena jatuh. Apa yang kamu lakukan?','Your friend fell and has a graze on the knee. What do you do?'),L('Cuci dengan air bersih, lalu tutup dengan plester','Wash it with clean water, then cover it with a plaster'),L('Taburi dengan tanah','Sprinkle soil on it'),L('Biarkan kotor','Leave it dirty')],
        mimisan:[L('Hidung temanmu berdarah. Apa yang kamu lakukan?','Your friend has a nosebleed. What do you do?'),L('Duduk, menunduk sedikit, dan jepit hidungnya','Sit down, lean forward a little and pinch the nose'),L('Dongakkan kepalanya ke belakang','Tilt the head back'),L('Ajak dia berlari','Go for a run')],
        bakar:[L('Jari temanmu menyentuh panci panas. Apa yang kamu lakukan?','Your friend touched a hot pan with a finger. What do you do?'),L('Aliri dengan air sejuk selama 20 menit','Cool it under running water for 20 minutes'),L('Olesi dengan pasta gigi','Put toothpaste on it'),L('Tempelkan es batu langsung','Press an ice cube on it')],
        terkilir:[L('Kaki temanmu terkilir saat bermain. Apa yang kamu lakukan?','Your friend twisted an ankle while playing. What do you do?'),L('Istirahatkan kakinya dan beri kompres dingin','Rest the foot and use a cold pack'),L('Pijat kakinya keras-keras','Rub the foot very hard'),L('Suruh dia terus bermain','Tell your friend to keep playing')],
        sengat:[L('Tangan temanmu disengat lebah. Apa yang kamu lakukan?','A bee stung your friend on the hand. What do you do?'),L('Panggil orang dewasa dan beri kompres dingin','Call a grown-up and use a cold pack'),L('Garuk sampai berdarah','Scratch it until it bleeds'),L('Tutupi dengan lumpur','Cover it with mud')]};
      const SAKIT={lecet:L('Lutut','Knee'),mimisan:L('Hidung','Nose'),bakar:L('Jari','Finger'),terkilir:L('Pergelangan kaki','Ankle'),sengat:L('Tangan','Hand')},TS={lecet:[0.14,0.42,0.42],mimisan:[0,1.02,0.3],bakar:[0.26,0.5,0.42],terkilir:[0.12,0.12,0.5],sengat:[-0.24,0.5,0.38]};
      let sick=null,spot=null,st=null;
      // close to the friend who needs help
      const tall=K.camera.aspect<0.9,r0=K.view.r;
      function dekat(){const v=K.view;v.phi=1.16;v.r=r0*(tall?0.6:0.74);v.tgt.y=tall?-0.75:0.7;v.tgt.z=0.6;kotak.position.set(tall?1.3:1.8,0,-0.35);kotak.scale.setScalar(0.62);me.position.set(tall?-1.15:-1.4,0,0.4);me.rotation.y=0.8;guru.position.set(tall?1.65:2.6,0,-1.6);guru.rotation.y=-0.5;}
      const bangku=(id)=>{const g=put(U,new THREE.Group(),0.15,0,0.6);box(1.1,0.06,0.5,m.wood,g,[0,K.SEAT,-0.02]);for(const s of [-1,1])box(0.08,K.SEAT,0.4,m.woodD,g,[s*0.42,K.SEAT/2,-0.02]);const c=K.makeChar(id,'duduk');g.add(c);K.snapPose(c);return g;};
      U.tick((dt,t)=>{if(spot)spot.scale.setScalar(1+Math.sin(t*6)*0.18);});
      const q2=quiz(U,G,card,{list:tubuh.luka().map(id=>({id,opsi:KS[id].slice(1)})),task:'tolong',title:i=>L(`Pertolongan ${i+1} dari 4`,`First aid ${i+1} of 4`),hint:()=>tolong()[1],body:q=>para(KS[q.id][0],'margin:0'),
        show:(q,i)=>{if(sick)gone(U,sick);if(st)st.remove();dekat();sick=bangku(['murL','murJ','murL','murJ2'][i]);
          spot=grp(sick,...TS[q.id]);part(new THREE.TorusGeometry(0.11,0.022,10,28),glow(0xff3b30),spot,null,null,false);st=U.tag(spot,SAKIT[q.id],{dy:0.24,color:CO});},
        right:()=>{part(spot.children[0].geometry,glow(0x2fb36d),spot,[0,0,0.01],null,false);U.hop(me,0.25);},pos:()=>V(0.15,2,0.8),gap:1900,next:()=>{gone(U,sick);st.remove();spot=null;sick=bangku('murL');langk.show();}});
      /* part 3 */
      const langk=langkah(U,G,card,{ids:tubuh.DARURAT,nama:{aman:L('Pastikan tempatnya aman','Make sure the place is safe'),panggil:L('Panggil orang dewasa terdekat','Call the nearest grown-up'),telepon:L('Telepon nomor darurat','Phone the emergency number'),jelaskan:L('Sebutkan lokasi dan apa yang terjadi','Say where you are and what happened'),temani:L('Temani korban sampai bantuan datang','Stay with the person until help comes')},task:'darurat',judul:i=>L(`Mencari bantuan: langkah ${i} dari 5`,`Getting help: step ${i} of 5`),tanya:L('Temanmu jatuh dan tidak bisa berdiri. Ketuk langkahnya sesuai urutan.','Your friend fell and cannot stand up. Tap the steps in order.'),hint:()=>tolong()[2],pos:()=>V(0,2.1,0.6),
        done:id=>{if(id==='panggil'){wave(U,me,1500);T.walk(guru,0.95,0.5,{speed:2.6,face:-0.6});}else if(id==='telepon'){const h=grp(me,0,0,0);h.add(at3(box(0.1,0.2,0.04,m.dark,h),0.3,0.95,0.2));}},next:()=>{wave(U,me);wave(U,guru);}});
      p1();
    }
  }]
});
function at3(o,x,y,z){o.position.set(x,y,z);return o;}
})();
