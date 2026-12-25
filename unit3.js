/* Episode pack: Unit 3 "Mandiri & Disiplin" (Episode 7-9) and Unit 12 of part 2, made in bagian2.js (Episode 33-34); their ids stay ep5-ep9 so that saved scores are kept: logic puzzles in five places, each about one good habit.
   Needs tempat.js (places, labels, cards) listed before it in index.json.
   Puzzles are made at random by K.teka, which only returns puzzles with exactly one answer (checked by test/teka.mjs). */
(function(){
/* ---------- puzzle makers: plain logic, no 3D, so they can be tested in Node ---------- */
const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};
const perms=n=>n?perms(n-1).flatMap(p=>Array.from({length:n},(_,i)=>[...p.slice(0,i),n-1,...p.slice(i)])):[[]];

const teka={
  // three rows of colours (0..2) with gaps: two in turn, two-and-one, and groups that grow 1,2,3,4
  pola(){
    const [[a,b],[c,d],[e,f]]=shuffle([[0,1],[1,2],[0,2]]).map(shuffle); // every row has its own pair of colours
    return [{seq:[a,b,a,b,a,b,a,b],gaps:[6,7]},{seq:[c,c,d,c,c,d,c,c,d],gaps:[4,7,8]},{seq:[e,f,f,e,e,e,f,f,f,f],gaps:[5,8,9]}];
  },
  // a queue of n children; p[k] = place of child k (0 = front). A clue is [type, child, other child, number]
  clueOk(c,p){const [t,a,b,k]=c;
    return t==='first'?p[a]===0:t==='last'?p[a]===p.length-1:t==='notfirst'?p[a]!==0:t==='notlast'?p[a]!==p.length-1:
      t==='right'?p[a]===p[b]+1:t==='after'?p[a]>p[b]:t==='gap'?Math.abs(p[a]-p[b])===k+1:t==='place'?p[a]===k:false;},
  clueKids(c){return c[2]==null?[c[1]]:[c[1],c[2]];},
  antre(n=5){
    const all=perms(n),ids=[...Array(n).keys()];
    for(;;){
      const sol=pick(all),pool=[];
      for(const a of ids){pool.push(['first',a],['last',a],['notfirst',a],['notlast',a],['place',a,null,2]);
        for(const b of ids)if(a!==b){pool.push(['right',a,b],['after',a,b]);if(a<b)pool.push(['gap',a,b,1],['gap',a,b,2]);}}
      let left=all,cl=[];
      for(const c of shuffle(pool.filter(c=>teka.clueOk(c,sol)))){
        const n2=left.filter(p=>teka.clueOk(c,p));if(n2.length<left.length){left=n2;cl.push(c);}if(left.length===1)break;}
      for(const c of cl.slice()){const rest=cl.filter(x=>x!==c);if(all.filter(p=>rest.every(x=>teka.clueOk(x,p))).length===1)cl=rest;}
      const kids=new Set(cl.flatMap(teka.clueKids)),plain=cl.filter(c=>c[2]==null).length;
      if(cl.length>=4&&cl.length<=5&&plain<=2&&kids.size>=n-1)return {sol,clues:cl};
    }
  },
  // n children in a row (tree on the left, bench on the right). The player sees who did it. That child says "not me" (says[i] = null),
  // the others give true clues that together fit only this child. CIRI: [clue, whom it fits, child in the sentence (does not say it)]
  CIRI:{
    3:[['dasi',[0,2]],['ujung',[0,2]],['sSari',[0,2],1],['xpohon',[1,2]],['bBudi',[1,2],0],['xbangku',[0,1]],['pUmar',[0,1],2]],
    4:[['dasi',[0,2]],['kerudung',[1,3]],['ujung',[0,3]],['antara',[1,2]],['sSari',[0,2],1],['sUmar',[1,3],2],['xpohon',[1,2,3]],['bBudi',[1,2,3],0],['xbangku',[0,1,2]],['pUmar',[0,1],2],['bSari',[2,3],1]]},
  saksi(n){
    const who=rnd(n),all=[...Array(n).keys()];
    for(;;){
      const c=shuffle(teka.CIRI[n].filter(x=>x[1].includes(who))),says=all.map(i=>i===who?null:c.pop());
      if(says.some((x,i)=>x&&x[2]===i)||all.filter(i=>says.every(x=>!x||x[1].includes(i))).length!==1)continue;
      return {says,who};
    }
  },
  // school bag: which things are needed on a day
  perlu(d){const s=new Set(['botol']);
    d.plan.forEach(x=>{if(['mtk','ind','ipa'].includes(x))s.add(x);if(x==='or')s.add('kaos');if(x==='seni')s.add('krayon');});
    if(d.rain)s.add('payung');if(d.hatRule&&d.plan.includes('or')&&!d.rain)s.add('topi');return s;},
  jadwal(){
    const b=shuffle(['mtk','ind','ipa']),c=shuffle(['mtk','ind','ipa']),rain=Math.random()<0.4;
    return [{day:0,plan:[b[0],b[1]],rain:false,rules:2},{day:2,plan:[b[2],pick(['or','seni'])],rain:true,rules:4},{day:4,plan:[c[0],c[1],'or'],rain,rules:5,hatRule:true}];
  },
  // a number pattern whose next number is one digit
  urut(){return pick([[[0,2,4,6],8],[[1,3,5,7],9],[[9,7,5,3],1],[[8,6,4,2],0],[[0,3,6],9],[[9,8,6],3],[[1,2,1,3,1],4],[[8,8,6,6,4],4],[[1,1,2,3],5]]);},
  // four children with a number each; the conditions fit only one of them
  condOk(c,nums,i){const v=nums[i];return c==='odd'?v%2===1:c==='even'?v%2===0:c==='gt5'?v>5:c==='lt5'?v<5:c==='notleft'?i>0:c==='notright'?i<nums.length-1:false;},
  nomor(){
    for(;;){
      const nums=shuffle([1,2,3,4,6,7,8,9]).slice(0,4),i=rnd(4);
      const cs=shuffle(['odd','even','gt5','lt5','notleft','notright'].filter(c=>teka.condOk(c,nums,i)));
      const fit=l=>nums.filter((_,k)=>l.every(c=>teka.condOk(c,nums,k))).length;
      for(const l of [cs.slice(0,3),cs.slice(0,2)])if(l.length>=2&&fit(l)===1&&l.every(c=>fit(l.filter(x=>x!==c))>1))return {nums,i,conds:l,answer:nums[i]};
    }
  }
};
K.teka=teka;
if(!K.kit||!K.tempat)return; // Node test: only the puzzles

/* ---------- episodes ---------- */
const {P,m,PI,V}=K.kit,L=K.kit.L||((id)=>id),T=K.tempat,I=T.items,esc=T.esc;
const li=(mark,text,cls='')=>`<li class="${cls}"><b>${mark}</b><span>${esc(text)}</span></li>`;
const para=t=>`<p>${esc(t)}</p>`;
const put=(U,o,x,y,z,ry=0)=>{o.position.set(x,y,z);o.rotation.y=ry;U.W.add(o);return o;};
function kid(U,id,name,color,x,z,ry=0,pose='diri'){
  const c=K.makeChar(id,pose);put(U,c,x,0,z,ry);K.snapPose(c);if(name){c.userData.nm=name;c.userData.tag=U.tag(c,name,{dy:1.22,color});}return c;
}
const wave=(U,c,ms=2200)=>{c.userData.pose='lambai';U.after(ms,()=>{if(c.userData.pose==='lambai')c.userData.pose='diri';});};
const KIDS=[['murL','Budi','#2f6ea8'],['murJ','Sari','#d7262e'],['murL','Umar','#3d9a62'],['murJ2','Aisyah','#7a55a8'],['murJ','Dina','#e98a2c']];
const CO='#ef6a2e',SH='#c44f1a';
// what the children of Episode 9 say. Boys and girls have their own voice; the sound is found by the text, so a girl's sentence
// gets an invisible sign at the end and becomes another recording than the same sentence said by a boy
const putri=i=>i%2===1,ucap=(i,s)=>putri(i)?s+'\u200b':s;
const CIRI=()=>({
  dasi:L('Dia memakai dasi.','That child wears a tie.'),kerudung:L('Dia memakai kerudung.','That child wears a headscarf.'),
  ujung:L('Dia berdiri di ujung barisan.','That child stands at one end of the row.'),antara:L('Dia berdiri di antara dua teman.','That child stands between two friends.'),
  sSari:L('Dia berdiri tepat di sebelah Sari.','That child stands right next to Sari.'),sUmar:L('Dia berdiri tepat di sebelah Umar.','That child stands right next to Umar.'),
  xpohon:L('Bukan yang paling dekat dengan pohon.','Not the child closest to the tree.'),xbangku:L('Bukan yang paling dekat dengan bangku.','Not the child closest to the bench.'),
  bBudi:L('Dia lebih dekat ke bangku daripada Budi.','That child is closer to the bench than Budi.'),bSari:L('Dia lebih dekat ke bangku daripada Sari.','That child is closer to the bench than Sari.'),
  pUmar:L('Dia lebih dekat ke pohon daripada Umar.','That child is closer to the tree than Umar.')});
const nBola=n=>L(`Ada ${n} bola di halaman.`,`There are ${n} balls in the yard.`),nPot=n=>L(`Ada ${n} pot tanaman di depan kelas.`,`There are ${n} potted plants in front of the classroom.`);
const WTAS=[['merah','red'],['kuning','yellow'],['biru','blue']],nTas=(c,b)=>b?L(`Tas ${c[0]} ada di bangku.`,`The ${c[1]} bag is on the bench.`):L(`Tas ${c[0]} ada di bawah pohon.`,`The ${c[1]} bag is under the tree.`);
const nPintu=o=>o?L('Pintu kelas terbuka.','The classroom door is open.'):L('Pintu kelas tertutup.','The classroom door is closed.');
const aku=i=>L('Iya, itu aku. Maaf, ya. Aku akan membereskannya.','Yes, it was me. I am sorry. I will put it right.',putri(i)?{ar:'نعم، أنا فعلت ذلك. آسفة. سأصلح الأمر.'}:null);
const bukan=()=>L('Bukan aku yang melakukannya.','It was not me.');
const TONTON=()=>[L('Perhatikan baik-baik! Siapa yang menjatuhkan pot?','Watch closely! Who knocks over the pot?'),L('Perhatikan baik-baik! Siapa yang lupa menutup keran?','Watch closely! Who forgets to turn off the tap?')];
const ulang=()=>L('Belum tepat. Ketuk Lihat lagi dan perhatikan siapa yang melakukannya.','Not quite. Tap Watch again and look closely at who did it.');
// every sentence with its speaker, for tools/voice.mjs
const saksiKata=()=>[...[2,3,4,5].flatMap(n=>[nBola(n),nPot(n)]).map(s=>[ucap(0,s),'anakL']),
  ...[...WTAS.flatMap(c=>[nTas(c,true),nTas(c,false)]),nPintu(true),nPintu(false)].map(s=>[ucap(1,s),'anakP']),
  ...[0,1].flatMap(i=>[...Object.values(CIRI()),aku(i),bukan()].map(s=>[ucap(i,s),i?'anakP':'anakL'])),...[...TONTON(),ulang()].map(s=>[s,'narrator'])];

K.addPack({
  units:[{id:'u3',premium:true,title:{id:'Mandiri & Disiplin',en:'On My Own'},color:CO,shade:SH}],
  episodes:[
  /* ---- 9: library, patterns ---- */
  {
    id:'ep5',unit:'u3',no:7,title:{id:'Rak Buku Berpola',en:'Pattern Shelves'},color:CO,shade:SH,icon:'abc',
    blurb:{id:'Di perpustakaan: lengkapi pola buku di rak',en:'In the library: complete the book patterns'},time:150,max:620,
    goal:{id:'Selesai membaca, buku harus dikembalikan ke tempatnya. Setiap rak di perpustakaan punya pola. Amati polanya, lalu isi tempat yang kosong dengan buku yang tepat!',
          en:'When you finish reading, put the books back where they belong. Every shelf in the library has a pattern. Look closely, then fill the gaps with the right books!'},
    how:{id:'Seret buku ke tempat kosong di rak · salah taruh mengurangi 20 poin',en:'Drag books to the gaps on the shelves · a wrong book costs 20 points'},
    build(G,R){
      const U=T.perpus(R);U.view(3.6,0.35,0.6);
      kid(U,'guruL','',0,-1.0,-2.6,0.2);const kids=[kid(U,'murJ2','',0,1.15,-2.5,-0.2),kid(U,'murL','',0,-4.1,-1.6,0.7)];
      G.say(L('Pak Guru: "Buku yang sudah dibaca, kita kembalikan sendiri, ya. Perhatikan polanya!"','Teacher: "We put back the books we have read ourselves. Watch the pattern!"'));
      const mats=[m.red,m.yellow,m.blue],sym=['●','▲','★'],book=c=>I.bookUp(mats[c],sym[c]);
      const rows=teka.pola(),Z=[-1.35,0.0,1.35],need=[];
      rows.forEach((r,i)=>{
        const id='rak'+i,n=r.seq.length,x0=-(n-1)*0.33,row=new THREE.Group();put(U,row,0,0,Z[i]);
        K.box(n*0.66+0.2,0.26,0.4,m.wood,row,[0,0.13,0]);K.box(n*0.66+0.2,0.5,0.05,m.woodD,row,[0,0.25,-0.2]);
        const mark=new THREE.Group();mark.position.set(x0-0.55,0,0);row.add(mark);U.tag(mark,String(i+1),{dy:0.1,cls:'big',color:CO});
        G.task(id,L(`Lengkapi pola rak ${i+1}`,`Complete the pattern on shelf ${i+1}`),r.gaps.length,60);
        const all=[];let left=r.gaps.length;
        r.seq.forEach((c,k)=>{
          const x=x0+k*0.66;
          if(!r.gaps.includes(k)){const b=book(c);b.position.set(x,0.26,0.02);row.add(b);all.push(b);return;}
          need.push(c);
          const hole=K.box(0.4,0.02,0.3,m.white,row,[x,0.275,0.02],null,false);
          const z={kinds:['buku'],pos:V(x,0,Z[i]),r:0.5,label:'',wrong:{buku:L('Belum cocok. Baca urutannya dari kiri: buku apa yang seharusnya muncul?','Not quite. Read the row from the left: which book should come here?')},
            accept(b){
              if(b.userData.c!==c){U.wrong(G,20,V(x,0.8,Z[i]));return false;}
              G.zones.splice(G.zones.indexOf(z),1);z.ring.visible=false;hole.visible=false;all.push(b);
              G.settle(b,V(x,0.26,Z[i]+0.02),0);G.done(id,V(x,0.9,Z[i]));
              if(!--left){U.after(500,()=>all.slice().sort((p,q)=>p.position.x-q.position.x).forEach((o,j)=>U.after(j*60,()=>U.hop(o,0.2,320))));kids.forEach(s=>wave(U,s));}
              return true;}};
          G.zone(z);
        });
      });
      // the books still lying around: what is needed plus two extra
      const pool=shuffle([...need,rnd(3),rnd(3)]),x0=-(pool.length-1)*0.35;
      pool.forEach((c,i)=>{const b=put(U,book(c),x0+i*0.7,0,2.55+(i%2)*0.18);b.userData.c=c;G.draggable(b,'buku');});
    }
  },
  /* ---- 10: canteen, order from clues ---- */
  {
    id:'ep6',unit:'u3',no:8,title:{id:'Antre di Kantin',en:'Line Up at the Canteen'},color:CO,shade:SH,icon:'people',
    blurb:{id:'Di kantin: cuci tangan, antre, dan pilah sampah',en:'At the canteen: wash hands, line up, sort the rubbish'},time:240,max:780,
    goal:{id:'Waktunya istirahat! Ajak 5 anak mencuci tangan bergantian di wastafel, satu per satu. Lalu bantu mereka antre dengan urutan yang benar memakai petunjuk. Setelah makan, pilah sampahnya.',
          en:'Break time! Take the 5 children to the sink to wash their hands, one at a time. Then use the clues to line them up in the right order. After eating, sort the rubbish.'},
    how:{id:'Seret anak ke wastafel satu per satu · seret anak ke nomor antrean · petunjuk yang cocok berubah menjadi hijau',en:'Drag the children to the sink one at a time · drag them to the numbers in the queue · clues that fit turn green'},
    build(G,R){
      const U=T.kantin(R);U.view(4.4,0.3,2.2);
      const ibu=kid(U,'guruP','',0,4.2,0.85,-PI/2);
      G.say(L('Ibu Kantin: "Cuci tangan dulu, lalu antre, ya. Semua pasti dapat giliran!"','Canteen lady: "Wash your hands first, then line up. Everybody gets a turn!"'));
      G.task('cuci',L('Cuci tangan satu per satu','Wash hands one at a time'),5,10);
      G.task('antre',L('Antre sesuai petunjuk','Line up by the clues'),5,80);
      G.task('pilah',L('Pilah sampah setelah makan','Sort the rubbish after eating'),3,50);

      let locked=false,warned='',busy=null;const clean=new Set();
      U.tag(U.sink,L('Wastafel','Sink'),{dy:1.0,color:'#2f9e5b'});
      // one child at a time at the sink; the others wait for their turn
      const sinkZ={kinds:['anak'],pos:V(-4.0,0,0.35),r:0.85,label:'',wrong:{anak:''},
        accept(c){
          if(clean.has(c)){sinkZ.wrong.anak=L(`${c.userData.nm} sudah cuci tangan. Sekarang ajak antre!`,`${c.userData.nm} has washed already. Now take them to the line!`);return false;}
          if(busy){sinkZ.wrong.anak=L(`Tunggu giliran, ya. ${busy.userData.nm} masih mencuci tangan.`,`Wait for your turn. ${busy.userData.nm} is still washing.`);return false;}
          busy=c;G.drag=G.drag.filter(o=>o!==c);c.position.set(-3.7,0,0.35);c.rotation.y=-PI/2;c.userData.pose='tunjuk';
          U.water.visible=true;K.sfx('rub');U.after(600,()=>K.sfx('rub'));U.after(1200,()=>K.sfx('rub'));
          U.after(1700,()=>{
            U.water.visible=false;busy=null;clean.add(c);const t=c.userData.tag;t.el.textContent=c.userData.nm+' ✓';t.w=0;
            G.done('cuci',V(-3.7,1.5,0.35));const d=c.userData.drag;if(!d||locked)return;
            if(!G.drag.includes(c))G.drag.push(c); // can be picked up again while walking back
            T.walk(c,d.home.x,d.home.z,{face:0,pose:'diri',speed:1.7});
          });
          return true;}};
      G.zone(sinkZ);

      const {clues}=teka.antre(5),name=k=>KIDS[k][1];
      const say=([t,a,b,k])=>({
        first:()=>L(`${name(a)} paling depan.`,`${name(a)} is first in line.`),last:()=>L(`${name(a)} paling belakang.`,`${name(a)} is last in line.`),
        notfirst:()=>L(`${name(a)} tidak paling depan.`,`${name(a)} is not first.`),notlast:()=>L(`${name(a)} tidak paling belakang.`,`${name(a)} is not last.`),
        place:()=>L(`${name(a)} di urutan nomor ${k+1}.`,`${name(a)} is number ${k+1} in line.`),
        right:()=>L(`${name(a)} tepat di belakang ${name(b)}.`,`${name(a)} is right behind ${name(b)}.`),
        after:()=>L(`${name(a)} di belakang ${name(b)}, boleh tidak langsung.`,`${name(a)} is somewhere behind ${name(b)}.`),
        gap:()=>L(`Ada ${k} anak di antara ${name(a)} dan ${name(b)}.`,k===1?`There is 1 child between ${name(a)} and ${name(b)}.`:`There are ${k} children between ${name(a)} and ${name(b)}.`)}[t]());
      const card=U.card(L('Petunjuk antrean','Queue clues'));

      // five places in line, number 1 at the counter
      const slots=[0,1,2,3,4].map(i=>{const x=2.45-i*1.2,z=0.75,mk=put(U,new THREE.Group(),x,0,z),g=new THREE.Group();
        K.part(new THREE.CylinderGeometry(0.36,0.36,0.02,32),m.yellow,mk,[0,0.012,0],null,false);g.position.z=0.4;mk.add(g);U.tag(g,String(i+1),{dy:0,below:true,color:'#f3c33c'});return {x,z,kid:null,i};});
      const kids=[];
      shuffle([0,1,2,3,4]).forEach((k,i)=>{const c=kid(U,...KIDS[k],-2.9+i*1.3,-1.75);c.userData.slot=null;kids[k]=c;G.draggable(c,'anak');});
      const places=()=>kids.map(c=>c.userData.slot?c.userData.slot.i:null);
      const leave=c=>{const s=c.userData.slot;if(s&&s.kid===c)s.kid=null;c.userData.slot=null;c.rotation.y=0;};
      function update(){
        const p=places();let good=0;
        card.set('<ul>'+clues.map((c,i)=>{const known=teka.clueKids(c).every(k=>p[k]!=null),ok=known&&teka.clueOk(c,p);if(ok)good++;return li(known?(ok?'✓':'✗'):i+1,say(c),known?(ok?'ok':'no'):'');}).join('')+'</ul>');
        if(p.some(v=>v==null)){warned='';return;}
        if(good===clues.length){solved();return;}
        if(warned!==p.join()){warned=p.join();K.sfx('bad');G.say(L('Masih ada petunjuk yang belum cocok. Lihat tanda merah, lalu ubah urutannya.','Some clues do not fit yet. Look at the red marks and change the order.'));}
      }
      function solved(){
        locked=true;G.drag=G.drag.filter(o=>!kids.includes(o));kids.forEach(c=>{delete c.userData.drag;});G.zones.forEach(z=>{z.ring.visible=false;});G.zones.length=0;
        wave(U,ibu,2600);
        slots.forEach((s,i)=>U.after(250+i*380,()=>{U.hop(s.kid);G.done('antre',V(s.x,1.5,s.z));}));
        const seat=[[-3.2,-2.4],[-2.4,-2.4],[-1.6,-2.4],[-0.45,-2.4],[0.45,-2.4]];
        slots.forEach((s,i)=>U.after(2600+i*1100,async()=>{const c=s.kid;await T.walk(c,2.85,0.3,{face:PI/2});await new Promise(r=>U.after(500,r));await T.walk(c,2.6,-1.7);await T.walk(c,seat[i][0],seat[i][1],{face:PI});}));
        U.after(2900,cleanup);
      }
      slots.forEach(s=>G.zone({kinds:['anak'],pos:V(s.x,0,s.z),r:0.6,label:'',wrong:{anak:L('Cuci tangan dulu di wastafel, baru antre.','Wash hands at the sink first, then line up.')},
        accept(c){
          if(!clean.has(c))return false;
          leave(c);const o=s.kid;if(o){leave(o);const d=o.userData.drag;if(d){const f=o.position.clone(),h=d.home;K.tween(350,k=>o.position.lerpVectors(f,h,k));}} // the one standing there goes back
          s.kid=c;c.userData.slot=s;c.position.set(s.x,0,s.z);c.rotation.y=PI/2;K.sfx('drop');update();return true;}}));
      U.tick(()=>{if(locked)return;for(const c of kids){if(c.position.y>0.05&&K.stopWalk)K.stopWalk(c);if(c.userData.slot&&c.position.y>0.1){leave(c);update();}}}); // lifted: stop walking, leave the line
      update();

      // after eating: organic or not?
      const org=T.binOf(U.W,-3.3,2.45,m.green),ano=T.binOf(U.W,-1.8,2.45,m.yellow);
      U.tag(org,L('Organik','Organic'),{dy:0,below:true,color:'#3d9a62'});U.tag(ano,L('Anorganik','Non-organic'),{dy:0,below:true,color:'#f3c33c'});
      function cleanup(){
        G.say(L('Ibu Kantin: "Selesai makan, jangan lupa buang dan pilah sampahnya sendiri!"','Canteen lady: "Finished eating? Throw away and sort your own rubbish!"'));
        card.title(L('Pilah sampah','Sort the rubbish'));
        card.set(para(L('Organik: sisa makhluk hidup yang bisa membusuk.','Organic: from living things, it rots away.'))+para(L('Anorganik: plastik, kaca, kaleng. Sulit membusuk.','Non-organic: plastic, glass, cans. It does not rot away.')));
        [[I.peel(),'organik',L('Kulit pisang','Banana peel'),1.0,2.75],[I.bottle(),'anorganik',L('Botol plastik','Plastic bottle'),-0.5,2.1],[I.leafWrap(),'organik',L('Daun pembungkus','Leaf wrapper'),2.6,2.1]].forEach(([o,kd,nm,x,z])=>{
          put(U,o,x,0,z);o.scale.setScalar(1.3);o.userData.label=U.tag(o,nm,{dy:0.05,below:true});G.draggable(o,kd);});
        const bin=(b,kd,bad,msg)=>G.zone({kinds:['organik','anorganik'],pos:b.position.clone(),r:0.6,label:'',wrong:{[bad]:msg},
          accept(o){if(o.userData.drag.kind!==kd){U.wrong(G,20,b.position.clone().setY(1));return false;}
            o.userData.label.remove();G.settle(o,b.position.clone().setY(0.35),0,0.6,()=>{o.visible=false;});G.done('pilah',b.position.clone().setY(1));return true;}});
        bin(org,'organik','anorganik',L('Plastik sulit membusuk. Masukkan ke tempat sampah anorganik.','Plastic does not rot away. It goes in the non-organic bin.'));
        bin(ano,'anorganik','organik',L('Ini berasal dari tumbuhan dan bisa membusuk. Masukkan ke organik.','This comes from a plant and rots away. It goes in the organic bin.'));
      }
    }
  },
  /* ---- 11: school yard, who is not honest? ---- */
  {
    id:'ep7',unit:'u3',no:9,saysKid:saksiKata,title:{id:'Berani Jujur',en:'Brave and Honest'},color:CO,shade:SH,icon:'chat',
    blurb:{id:'Di halaman sekolah: satu saksi tidak jujur',en:'In the school yard: one witness is not honest'},time:240,max:760,
    goal:{id:'Ada 3 kejadian di halaman sekolah. Dengarkan semua anak, tetapi hati-hati: di setiap kejadian, tepat satu anak tidak jujur. Temukan jawabannya dengan berpikir!',
          en:'Three things happened in the school yard. Listen to every child, but be careful: each time, exactly one child is not honest. Think it through to find the answer!'},
    how:{id:'Perhatikan kejadiannya · ketuk setiap anak untuk mendengarkan · pilih jawaban di kartu · salah pilih mengurangi 50 poin',en:'Watch what happens · tap each child to listen · choose the answer on the card · a wrong choice costs 50 points'},
    build(G,R){
      const U=T.halaman(R);U.view(4.2,0.2,2.9);
      const guru=kid(U,'guruP','',0,-2.2,-2.3,0.4);
      G.say(L('Bu Guru: "Jujur itu berani. Ayo dengarkan teman-temanmu dulu!"','Teacher: "Being honest is brave. Let\'s listen to your friends first!"'));
      G.task('k1',L('Kejadian 1: cocokkan dengan yang terlihat','Case 1: check it with your eyes'),1,120);
      G.task('k2',L('Kejadian 2: pot yang jatuh','Case 2: the fallen pot'),1,200);
      G.task('k3',L('Kejadian 3: keran yang terbuka','Case 3: the running tap'),1,280);
      const card=U.card(''),cast=KIDS.slice(0,4).map(([id,n,c])=>kid(U,id,n,c,0,0.5)),nm=i=>KIDS[i][1];
      card.el.classList.add('tall');let choose=()=>{};let lagi=()=>{};card.on(b=>{if(b.dataset.i)choose(+b.dataset.i);if(b.dataset.r)lagi();});
      cast.forEach(c=>G.tappable(c,()=>{}));

      // things in the yard the children talk about
      const balls=2+rnd(3),pots=3+rnd(3),onBench=Math.random()<0.5,open=Math.random()<0.5,iw=rnd(3),bagC=WTAS[iw],bagM=[m.red,m.yellow,m.blue][iw];
      [[-3.2,1.9],[3.4,1.5],[2.1,2.6],[-1.6,2.5]].slice(0,balls).forEach(([x,z])=>put(U,P.ball(),x,0,z).scale.setScalar(1.25));
      const potObj=[];for(let i=0;i<pots;i++)potObj.push(put(U,P.plant(false),0.95+i*0.48,0,-2.65));
      if(onBench)put(U,P.bag(bagM),3.95,0.39,-0.6,-0.3);else put(U,P.bag(bagM),-3.65,0,0.75,0.4);
      if(open)U.door.rotation.y=-1.5;
      // the boys count, the girl looks at the bag or the door
      const hitung=shuffle([t=>nBola(t?balls:balls+1),t=>nPot(t?pots:pots-1)]),lihat=pick([t=>nTas(bagC,t===onBench),t=>nPintu(t===open)]),facts=[hitung[0],lihat,hitung[1]];

      function round(no,n,title,ask,lines,answer,explain,after,film){
        const heard=new Set(),out=new Set();let over=false,putar=false; // film: what the player watches first, again with "Watch again"
        cast.forEach((c,i)=>{if(K.stopWalk)K.stopWalk(c);c.rotation.y=0;c.visible=i<n;c.position.set(0.5+(i-(n-1)/2)*(n===4?1.4:1.7),0,0.5);c.userData.pose='diri';});
        const tbl=()=>film&&!over?` <span class="opts" style="display:inline-flex;margin:0;vertical-align:middle"><button type="button" data-r="1" style="flex:none;min-height:34px;padding:0 12px;font-size:14px;background:#e8f0fb;color:#1c4f91;box-shadow:none">↻ ${esc(L('Lihat lagi','Watch again'))}</button></span>`:'';
        const show=()=>card.set(putar?`<p style="margin:0">${esc(film.teks)}</p>`:`<ul>${cast.slice(0,n).map((c,i)=>li(heard.has(i)?'✓':'?',nm(i)+': '+(heard.has(i)?lines[i]:'…'))).join('')}</ul>`+
          (heard.size<n?`<p style="margin-top:8px">${esc(L('Ketuk semua anak untuk mendengarkan.','Tap every child to listen.'))}${tbl()}</p>`
            :`<p style="margin-top:8px">${esc(ask)}${tbl()}</p><div class="opts" style="margin-top:6px">${cast.slice(0,n).map((c,i)=>`<button type="button" data-i="${i}"${over||out.has(i)?' disabled':''}>${esc(nm(i))}</button>`).join('')}</div>`));
        lagi=async()=>{if(!film||putar||over||!G.running)return;putar=true;show();cast.forEach(o=>{o.userData.pose='diri';});G.say(film.teks);await film.main(cast[answer]);putar=false;cast.forEach(o=>{o.userData.turnTo=0;});show();};
        card.title(title);card.fold(false);show();lagi();
        cast.forEach((c,i)=>{if(i<n)c.userData.tap=()=>{if(over||putar)return;K.sfx('pick');heard.add(i);cast.forEach(o=>{o.userData.pose='diri';});c.userData.pose='tanya';G.say(`${nm(i)}: "${ucap(i,lines[i])}"`);show();};});
        choose=i=>{
          if(over||putar||!G.running||heard.size<n)return;
          if(i!==answer){out.add(i);U.wrong(G,50,cast[i].position.clone().setY(1.5));G.say(explain(i));show();return;}
          over=true;show();cast.forEach(o=>{o.userData.pose='diri';});wave(U,guru);
          U.hop(cast[i],0.2);G.done('k'+no,cast[i].position.clone().setY(1.6));after&&after();
        };
      }
      function case1(){
        const liar=rnd(3);
        round(1,3,L('Kejadian 1 dari 3','Case 1 of 3'),L('Tepat satu anak tidak jujur. Siapa?','Exactly one child is not honest. Who is it?'),facts.map((f,i)=>f(i!==liar)),liar,
          i=>L(`Ucapan ${nm(i)} benar. Cocokkan setiap ucapan dengan yang kamu lihat.`,`What ${nm(i)} said is true. Check each sentence with what you see.`),()=>U.after(2600,case2));
      }
      // the camera goes along to the place where it happens and comes back to where it was
      const sorot=(ms,x)=>{const v=K.view,a={r:v.r,t:v.tgt.clone()},tl=K.camera.aspect<0.9,f=tl?0.54:0.72,dz=tl?-1.9:-0.9;K.tween(ms,k=>{v.r=a.r*(1+(f-1)*k);v.tgt.x=a.t.x+(a.t.x*f+x-a.t.x)*k;v.tgt.z=a.t.z+dz*k;});
        return ()=>{const b={r:v.r,t:v.tgt.clone()};return K.tween(ms,k=>{v.r=b.r+(a.r-b.r)*k;v.tgt.lerpVectors(b.t,a.t,k);});};};
      const jeda=ms=>new Promise(r=>U.after(ms,r)),lirik=(c,x,z)=>cast.forEach(o=>{if(o!==c&&o.visible)o.userData.turnTo=Math.atan2(x-o.position.x,z-o.position.z)*0.45;});
      function filmCase(no,n,title,ask,film,after){
        const q=teka.saksi(n),ciri=CIRI(),lines=q.says.map(c=>c?ciri[c[0]]:bukan());
        round(no,n,title,ask,lines,q.who,ulang,()=>{U.after(900,()=>G.say(`${nm(q.who)}: "${ucap(q.who,aku(q.who))}"`));after(cast[q.who]);},film);
      }
      function case2(){
        const p=potObj[0],home=p.position.clone(),down=V(1.2,0.16,-1.85),jatuh=k=>{p.rotation.z=-1.5*k;p.position.lerpVectors(home,down,k);};
        filmCase(2,3,L('Kejadian 2 dari 3','Case 2 of 3'),L('Tepat satu anak tidak jujur. Siapa yang menjatuhkan pot?','Exactly one child is not honest. Who knocked over the pot?'),{teks:TONTON()[0],main:async c=>{
          const back=c.position.clone();jatuh(0);await jeda(900);lirik(c,0.9,-2.4);const balik=sorot(1300,0.8);await T.walk(c,0.45,-2.35,{speed:1.7,face:1.6,pose:'tunjuk'});await jeda(350);
          K.sfx('drop');await K.tween(420,jatuh);await jeda(1100);c.userData.pose='diri';await Promise.all([balik(),T.walk(c,back.x,back.z,{speed:1.7,face:0,pose:'diri'})]);await jeda(300);}},async c=>{
          U.after(5200,case3);const back=c.position.clone();await jeda(1300);await T.walk(c,0.55,-1.5,{face:1.9});
          await K.tween(600,k=>jatuh(1-k));T.walk(c,back.x,back.z,{face:0});});
      }
      function case3(){
        const air=v=>{U.drip.visible=v;};
        filmCase(3,4,L('Kejadian 3 dari 3','Case 3 of 3'),L('Tepat satu anak tidak jujur. Siapa yang lupa menutup keran?','Exactly one child is not honest. Who forgot to turn off the tap?'),{teks:TONTON()[1],main:async c=>{
          const back=c.position.clone();air(false);U.puddle.visible=false;await jeda(900);lirik(c,3.3,-2.4);const balik=sorot(1500,2.5);await T.walk(c,2.7,-2.1,{speed:1.9,face:1.85,pose:'tunjuk'});await jeda(250);
          air(true);K.sfx('rub');await jeda(1300);c.userData.pose='diri';U.puddle.visible=true;const pergi=T.walk(c,back.x,back.z,{speed:1.9,face:0,pose:'diri'});await jeda(900);await Promise.all([balik(),pergi]);await jeda(300);}},async c=>{await jeda(1100);await T.walk(c,2.7,-2.1,{face:1.85});air(false);K.sfx('drop');});
      }
      case1();
    }
  },
  /* ---- 12: home, if-then rules ---- */
  {
    id:'ep8',unit:'u12',no:138,title:{id:'Siapkan Tas Sendiri',en:'Pack Your Own Bag'},color:CO,shade:SH,icon:'home',
    blurb:{id:'Di rumah: isi tas sesuai jadwal dan cuaca',en:'At home: pack by the timetable and the weather'},time:210,max:760,
    goal:{id:'Anak mandiri menyiapkan keperluannya sendiri! Rapikan tempat tidur, isi tas untuk 3 hari sesuai jadwal dan aturannya, lalu matikan lampu sebelum berangkat.',
          en:'Independent children get their own things ready! Make the bed, pack the bag for 3 days by the timetable and the rules, then turn off the lamp before you leave.'},
    how:{id:'Ketuk tempat tidur · seret barang yang diperlukan ke tas · barang yang tidak perlu mengurangi 20 poin',en:'Tap the bed · drag the things you need into the bag · things you do not need cost 20 points'},
    build(G,R){
      const U=T.rumah(R);U.view(4.0,0.35,2.6);
      const me=kid(U,'murL','',0,0.1,-1.5,0);
      const DAY=[['Senin','Monday'],['Selasa','Tuesday'],['Rabu','Wednesday'],['Kamis','Thursday'],['Jumat','Friday']].map(d=>L(...d));
      const SUB={mtk:L('Matematika','Maths'),ind:L('Bahasa Indonesia','English'),ipa:L('IPAS','Science'),or:L('Olahraga','Sport'),seni:L('Seni','Art')};
      const RULE=[L('Bawa buku sesuai jadwal.','Take the books on the timetable.'),L('Botol minum selalu dibawa.','Always take the water bottle.'),L('Kalau ada Olahraga, bawa kaos. Kalau ada Seni, bawa krayon.','If there is Sport, take the T-shirt. If there is Art, take the crayons.'),
        L('Kalau hujan, bawa payung.','If it rains, take the umbrella.'),L('Kalau ada Olahraga DAN tidak hujan, bawa topi.','If there is Sport AND it does not rain, take the cap.')];
      const days=teka.jadwal(),need=days.map(teka.perlu);
      G.task('kasur',L('Rapikan tempat tidur','Make the bed'),1,50);
      days.forEach((d,i)=>G.task('h'+i,L(`Isi tas hari ${DAY[d.day]}`,`Pack the bag for ${DAY[d.day]}`),need[i].size,40));
      G.task('lampu',L('Matikan lampu sebelum berangkat','Turn off the lamp before leaving'),1,50);
      G.say(L('Budi: "Selamat pagi! Aku mau bersiap sendiri. Pertama, rapikan tempat tidur!"','Budi: "Good morning! I will get ready on my own. First, make the bed!"'));
      const card=U.card(L('Pagi ini','This morning'));card.set(para(L('Ketuk tempat tidur untuk merapikannya.','Tap the bed to make it.')));
      let day=-1,left=0;

      const bedTag=U.tag(U.bed,L('Rapikan','Make the bed'),{dy:1.15,color:'#2f9e5b'});
      G.tappable(U.bed,()=>{G.untap(U.bed);bedTag.remove();K.sfx('rub');
        const q=U.quilt,p=U.pillow,a=[q.position.clone(),q.rotation.y,p.position.clone(),p.rotation.y];
        K.tween(700,k=>{q.position.lerpVectors(a[0],V(0.35,0.5,0),k);q.rotation.y=a[1]*(1-k);U.lump.scale.setScalar(Math.max(0.01,1-k));p.position.lerpVectors(a[2],V(-0.95,0.52,0),k);p.rotation.y=a[3]*(1-k);}).then(()=>{U.lump.visible=false;});
        G.done('kasur',V(-3.2,1.3,-2.6));U.after(900,()=>start(0));});

      // the school bag and everything that could go in it
      const bag=put(U,P.bag(m.blue),0,0,0.55);bag.scale.setScalar(1.9);U.tag(bag,L('Tas sekolah','School bag'),{dy:1.12,color:'#2f6ea8'});
      const list=shuffle([['mtk',I.bookUp(m.blue,'+'),L('Buku Matematika','Maths book')],['ind',I.bookUp(m.red,'A'),L('Buku Bahasa','Language book')],['ipa',I.bookUp(m.green,'?'),L('Buku IPAS','Science book')],
        ['botol',I.bottle(),L('Botol minum','Water bottle')],['kaos',I.shirt(),L('Kaos olahraga','T-shirt')],['krayon',I.crayons(),L('Krayon','Crayons')],['payung',I.umbrella(),L('Payung','Umbrella')],['topi',I.hat(),L('Topi','Cap')],['robot',I.robot(),L('Robot mainan','Toy robot')]]);
      const spots=[[-2.8,0],[-1.8,0.85],[-2.9,2.0],[-1.35,2.7],[0,1.95],[1.35,2.7],[2.9,2.0],[1.8,0.85],[2.8,0]];
      const items=list.map(([id,o,nm],i)=>{put(U,o,spots[i][0],0,spots[i][1]);o.scale.setScalar(1.3);U.tag(o,nm,{dy:0,below:true});G.draggable(o,'barang');Object.assign(o.userData,{id,h:o.position.clone(),d0:o.userData.drag});return o;});
      const why=(id,d)=>({mtk:L('Hari ini tidak ada Matematika di jadwal.','There is no Maths on the timetable today.'),ind:L('Hari ini tidak ada Bahasa Indonesia di jadwal.','There is no English on the timetable today.'),ipa:L('Hari ini tidak ada IPAS di jadwal.','There is no Science on the timetable today.'),
        kaos:L('Kaos hanya dibawa kalau ada Olahraga.','Take the T-shirt only when there is Sport.'),krayon:L('Krayon hanya dibawa kalau ada Seni.','Take the crayons only when there is Art.'),payung:L('Hari ini tidak hujan, payung tidak perlu.','It is not raining today, no umbrella needed.'),
        topi:d.hatRule?L('Topi dibawa kalau ada Olahraga DAN tidak hujan. Dua-duanya harus terpenuhi.','Take the cap if there is Sport AND it does not rain. Both must be true.'):L('Tidak ada aturan yang meminta topi hari ini.','No rule asks for the cap today.'),robot:L('Mainan ditinggal di rumah, ya.','Toys stay at home.')}[id]||'');
      function start(i){
        day=i;const d=days[i];left=need[i].size;
        items.forEach(o=>{if(G.drag.includes(o))return;o.visible=true;o.scale.setScalar(1.3);o.position.copy(o.userData.h);o.rotation.set(0,0,0);o.userData.drag=o.userData.d0;G.drag.push(o);}); // unpack yesterday's things
        card.title(`${DAY[d.day]} ${d.rain?'🌧️':'☀️'}`);card.fold(false);
        card.set(`<p>${esc(L('Jadwal: ','Timetable: ')+d.plan.map(s=>SUB[s]).join(', '))}<br>${esc(L('Cuaca: ','Weather: ')+(d.rain?L('hujan','rain'):L('cerah, tidak hujan','sunny, no rain')))}</p><ul>${RULE.slice(0,d.rules).map((r,k)=>li(k+1,r)).join('')}</ul>`);
        if(i)G.say(L(`Sekarang hari ${DAY[d.day]}. Ada aturan baru, baca kartunya!`,`Now it is ${DAY[d.day]}. There is a new rule, read the card!`));
      }
      const zone={kinds:['barang'],pos:V(0,0,0.55),r:0.85,label:'',wrong:{barang:''},
        accept(o){
          const id=o.userData.id;
          if(day<0){zone.wrong.barang=L('Rapikan tempat tidur dulu, ya.','Make the bed first.');return false;}
          if(!left){zone.wrong.barang=L('Tas hari ini sudah lengkap.','The bag is complete.');return false;}
          if(!need[day].has(id)){U.wrong(G,20,V(0,1.3,0.55));zone.wrong.barang=why(id,days[day]);return false;}
          left--;G.settle(o,V(0,0.75,0.55),0,0.25,()=>{o.visible=false;U.hop(bag,0.12,260);});G.done('h'+day,V(0,1.5,0.55));
          if(!left){wave(U,me,1300);if(day+1<days.length){const n=day+1;U.after(1500,()=>start(n));}else U.after(1200,last);}
          return true;}};
      G.zone(zone);
      function last(){
        items.forEach(x=>{x.visible=false;});G.drag.length=0;
        card.title(L('Siap berangkat!','Ready to go!'));card.set(para(L('Tas sudah siap. Matikan lampu supaya hemat listrik.','The bag is ready. Turn off the lamp to save electricity.')));
        const t=U.tag(U.lamp,L('Matikan','Turn off'),{dy:0.95,color:'#2f9e5b'});
        G.tappable(U.lamp,()=>{G.untap(U.lamp);t.remove();U.lampOff();K.sfx('drop');me.userData.pose='lambai';G.done('lampu',V(1.75,1.6,-3.4));});
      }
    }
  },
  /* ---- 13: sports field, boss ---- */
  {
    id:'ep9',unit:'u12',no:139,title:{id:'Kode Gudang Olahraga',en:'The Sports Shed Code'},color:CO,shade:SH,icon:'lock',
    blurb:{id:'Di lapangan: pecahkan kode, lalu simpan alatnya',en:'On the field: crack the code and put things away'},time:270,max:880,
    goal:{id:'Olahraga selesai, tetapi gudangnya terkunci! Cari 3 kartu petunjuk di lapangan, pecahkan kodenya, lalu simpan kembali kerucut ke gudang.',
          en:'Sports class is over, but the shed is locked! Find 3 clue cards on the field, crack the code, then put the cones back in the shed.'},
    how:{id:'Ketuk tanda “?” untuk mencari kartu · atur 3 angka di gembok · kode salah mengurangi 50 poin',en:'Tap the “?” signs to look for cards · set the 3 numbers on the lock · a wrong code costs 50 points'},
    build(G,R){
      const U=T.lapangan(R);U.view(4.4,0.3,3.6);
      const guru=kid(U,'guruL','',0,-3.3,-2.2,0.3);
      G.say(L('Pak Guru: "Alat olahraga harus kita simpan kembali. Tapi berapa kode gemboknya, ya?"','Teacher: "We have to put the sports things back. But what is the code of the lock?"'));
      G.task('kartu',L('Temukan 3 kartu petunjuk','Find 3 clue cards'),3,60);
      G.task('gembok',L('Buka gembok gudang','Open the lock of the shed'),1,300);
      G.task('simpan',L('Simpan kerucut ke gudang','Put the cones back in the shed'),3,50);
      const card=U.card(L('Petunjuk','Clues'));

      // clue 1: count the red balls
      const red=3+rnd(5),other=3+rnd(3),spot=shuffle([[2.9,-0.2],[-1.9,0.9],[-0.7,0.2],[0.5,0.8],[1.7,0.2],[-2.4,1.6],[-1.2,1.7],[0.1,1.9],[1.4,1.6],[2.5,1.0],[-0.4,2.7],[1.0,2.6]]);
      for(let i=0;i<red+other;i++){const b=put(U,P.ball(),spot[i][0],0,spot[i][1]);b.children[0].material=i<red?m.red:pick([m.blue,m.yellow]);b.scale.setScalar(1.15);}
      // clue 2: a number pattern; clue 3: which child's number?
      const [seq,next]=teka.urut(),no=teka.nomor();
      ['murL','murJ','murL','murJ2'].forEach((id,i)=>{const c=kid(U,id,'',0,-1.55+i*0.9,-1.7);U.tag(c,String(no.nums[i]),{dy:1.22,cls:'big',color:'#1d4f91'});});
      const COND={odd:L('ganjil','odd'),even:L('genap','even'),gt5:L('lebih besar dari 5','greater than 5'),lt5:L('lebih kecil dari 5','less than 5'),notleft:L('bukan anak paling kiri','not the child on the far left'),notright:L('bukan anak paling kanan','not the child on the far right')};
      const sym=[['●','#d7262e'],['★','#e5a400'],['■','#2f6ea8']];
      const text=[L('Hitung semua bola merah di lapangan.','Count all the red balls on the field.'),L(`Angka berikutnya: ${seq.join(', ')}, …`,`The next number: ${seq.join(', ')}, …`),L(`Nomor anak yang ${no.conds.slice().sort((a,b)=>a.startsWith('not')-b.startsWith('not')).map(c=>COND[c]).join(', ')}.`,`The child's number is: ${no.conds.map(c=>COND[c]).join(', ')}.`)];
      const value=[red,next,no.answer],order=shuffle([0,1,2]),found=[],wheel=[0,0,0];let unlocked=false;
      function show(){
        if(unlocked){card.set(para(L('Gudang terbuka! Seret 3 kerucut ke dalam gudang.','The shed is open! Drag the 3 cones into the shed.')));return;}
        card.set((found.length?`<ul>${found.map(i=>`<li><b style="background:none;color:${sym[i][1]};font-size:20px">${sym[i][0]}</b><span>${esc(text[i])}</span></li>`).join('')}</ul>`:'')+
          (found.length<3?`<p style="margin-top:6px">${esc(L(`Kartu: ${found.length} dari 3. Ketuk tanda “?” di lapangan.`,`Cards: ${found.length} of 3. Tap the “?” signs on the field.`))}</p>`
          :`<div class="wheels">${order.map((s,i)=>`<div><span style="color:${sym[s][1]}">${sym[s][0]}</span><button type="button" data-w="${i}" data-d="1" aria-label="${esc(L('Tambah','Up'))} ${sym[s][0]}">▲</button><output>${wheel[i]}</output><button type="button" data-w="${i}" data-d="-1" aria-label="${esc(L('Kurang','Down'))} ${sym[s][0]}">▼</button></div>`).join('')}<button type="button" class="go" data-open="1">${esc(L('BUKA','OPEN'))}</button></div>`));
      }
      const cones=[[-3.3,2.3],[3.1,2.7],[-1.9,2.9]].map(([x,z])=>{const c=put(U,I.cone(),x,0,z);c.scale.setScalar(1.2);return c;});
      card.on(b=>{
        if(!G.running||unlocked)return;
        if(b.dataset.w){const i=+b.dataset.w;wheel[i]=(wheel[i]+ +b.dataset.d+10)%10;card.el.querySelectorAll('output')[i].textContent=wheel[i];return;}
        if(!b.dataset.open)return;
        const right=order.filter((s,i)=>wheel[i]===value[s]).length;
        if(right<3){U.wrong(G,50,V(2.9,1.6,-2.4));G.say(L(`Belum terbuka. ${right} angka sudah benar. Periksa lagi petunjuknya.`,`Still locked. Correct numbers: ${right}. Check the clues again.`));return;}
        unlocked=true;K.sfx('unlock');show();U.openShed();T.walk(guru,1.35,-2.0,{face:0.4});U.after(350,()=>K.sfx('chest'));G.done('gembok',V(2.9,1.9,-2.4));
        cones.forEach(c=>G.draggable(c,'simpan'));
        const spare=[[-0.65,0],[0,0.05],[0.65,0]];
        G.zone({kinds:['simpan'],pos:V(2.9,0,-2.4),r:1.15,label:'',wrong:{},accept(c){const p=spare.shift();G.settle(c,V(2.9+p[0],0.03,-3.1+p[1]),0);return true;}});
      });
      U.lock.userData.tap=()=>{if(unlocked)return;K.sfx(found.length<3?'bad':'pick');card.fold(false);
        G.say(found.length<3?L('Terkunci. Cari dulu ketiga kartu petunjuk.','Locked. Find all three clue cards first.'):L('Atur angkanya di kartu petunjuk.','Set the numbers on the clue card.'));};

      // five hiding places, three of them hide a card
      const hide=shuffle([0,1,2,null,null]);
      [[P.bag(m.teal),-3.75,1.3],[P.carton(0.55,0.4,0.45),4.2,0.4],[P.plant(false),-4.35,-1.0],[I.bottle(),1.9,-1.1],[P.bag(m.purple),3.6,1.5]].forEach(([o,x,z],i)=>{
        put(U,o,x,0,z,0.3);const t=U.tag(o,'?',{dy:0.58,cls:'q'});
        G.tappable(o,()=>{
          G.untap(o);t.remove();U.hop(o);const k=hide[i];
          if(k==null){K.sfx('drop');G.say(L('Tidak ada kartu di sini. Cari di tempat lain!','No card here. Look somewhere else!'));return;}
          found.push(k);show();card.fold(false);G.done('kartu',V(x,0.9,z));
          if(found.length===3)G.say(L('Semua kartu ditemukan! Cocokkan simbolnya, lalu atur kode gembok.','All cards found! Match the symbols, then set the code.'));
        });
      });
      show();
    }
  }]
});
})();
