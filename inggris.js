/* Episode pack: Unit 7 "Petualangan Bahasa Inggris" (Episode 19-21), first English: a fruit market, the way through town, a day in the park.
   Needs tempat.js (places, labels, cards) listed before it in index.json.
   The English that is being learned is never translated: it is written and spoken in English in every language of the app (see `talk`);
   tools/voice.mjs records it from `saysEn`. Only the explanations and hints go through L().
   What is asked is picked at random by K.inggris, plain data without 3D, checked by test/inggris.mjs. */
(function(){
const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};

const inggris={
  // --- market: id of the model in mandiri.js -> [one, more than one] ---
  BARANG:{apel:['apple','apples'],pisang:['banana','bananas'],jeruk:['orange','oranges'],semangka:['watermelon','watermelons'],wortel:['carrot','carrots'],kentang:['potato','potatoes'],telur:['egg','eggs'],ikan:['fish','fish']},
  ANGKA:['','one','two','three','four'],
  kata:()=>shuffle(Object.keys(inggris.BARANG)).slice(0,6),
  PESAN:[[['apel',2],['pisang',1]],[['telur',4],['ikan',1]],[['jeruk',3],['apel',1]],[['wortel',3],['kentang',2]],[['semangka',1],['jeruk',2]],[['ikan',2],['wortel',4]],[['pisang',3],['telur',2]],[['kentang',4],['apel',2]],[['semangka',2],['pisang',2]],[['jeruk',4],['kentang',1]]],
  teksPesan:o=>{const f=([id,n])=>inggris.ANGKA[n]+' '+inggris.BARANG[id][n>1?1:0];return `Can I have ${f(o[0])} and ${f(o[1])}, please?`;},
  pesanan:()=>shuffle(inggris.PESAN).slice(0,3),
  // what the customer says and the answer that fits; the other answers are the wrong choices
  // the price is in the money of the country that belongs to the language of the app
  HARGA:{id:'ten thousand rupiah',en:'two dollars',ja:'two hundred yen',ko:'two thousand won',zh:'five yuan',ar:'five riyals'},
  teksHarga:l=>`They are ${inggris.HARGA[l]||inggris.HARGA.id}.`,
  get SOPAN(){return [['Good morning!','Good morning! Can I help you?'],['Thank you very much!',"You're welcome!"],['How much are the oranges?',inggris.teksHarga(K.lang)],['Do you have any carrots?','Yes, we do. Here they are.'],['Goodbye!','Goodbye! See you tomorrow!']];},
  // --- town: crossings in 4 columns and 3 rows, row 0 is far away; a direction is [dx,dz] ---
  ARAH:{straight:'Go straight.',left:'Turn left.',right:'Turn right.'},
  belok:([x,z],cmd)=>cmd==='left'?[z,-x]:cmd==='right'?[-z,x]:[x,z],
  bisa([c,r],d){const o={};for(const k of Object.keys(inggris.ARAH)){const v=inggris.belok(d,k),to=[c+v[0],r+v[1]];if(to[0]>=0&&to[0]<4&&to[1]>=0&&to[1]<3)o[k]={to,dir:v};}return o;},
  // trips of n steps, each going on where the last one ended; at every crossing there are at least two ways to go.
  // a random walk can get stuck at the edge of town: then it starts all over
  rute(n=4,trips=3){
    for(;;){let p=[1,2],d=[0,-1];const all=[];
      while(all.length<trips){const steps=[],seen=new Set([String(p)]);
        while(steps.length<n){const o=inggris.bisa(p,d),ways=Object.keys(o).filter(k=>!seen.has(String(o[k].to))&&Object.keys(inggris.bisa(o[k].to,o[k].dir)).length>1);if(!ways.length)break;
          const k=pick(ways);steps.push({cmd:k,to:o[k].to,dir:o[k].dir,ways:o});p=o[k].to;d=o[k].dir;seen.add(String(p));}
        if(steps.length<n||new Set(steps.map(s=>s.cmd)).size<2)break;all.push(steps);}
      if(all.length===trips)return all;}
  },
  // six buildings in two rows (places 0 1 2 / 3 4 5) with a road between them; two names are known, every clue gives exactly one more
  GEDUNG:{hospital:'I am sick. I need a doctor.',library:'I want to borrow a book.',market:'I want to buy some vegetables.',bank:'I want to save my money.',park:'I want to play outside with my friends.',school:'I want to learn with my teacher.'},
  seberang:i=>(i+3)%6,sebelah:i=>i%3===1?[i-1,i+1]:[i-i%3+1],
  teksLetak([jenis,a,b]){return jenis==='between'?`It is between the ${[a,b].sort().join(' and the ')}.`:`It is ${jenis} the ${a}.`;},
  peta(){
    for(;;){const di=shuffle(Object.keys(inggris.GEDUNG)),tahu=shuffle([0,1,2,3,4,5]).slice(0,2),awal=tahu.slice(),tanya=[];
      while(tanya.length<4){const c=[];
        for(let t=0;t<6;t++){if(tahu.includes(t))continue;
          if(t%3===1&&tahu.includes(t-1)&&tahu.includes(t+1))c.push([t,['between',di[t-1],di[t+1]]]);
          if(tahu.includes(inggris.seberang(t)))c.push([t,['across from',di[inggris.seberang(t)]]]);
          for(const x of inggris.sebelah(t))if(tahu.includes(x)&&inggris.sebelah(x).every(y=>y===t||tahu.includes(y)))c.push([t,['next to',di[x]]]);}
        if(!c.length)break;
        const baru=c.filter(x=>!tanya.some(q=>q[1][0]===x[1][0])),q=pick(baru.length?baru:c);tanya.push(q);tahu.push(q[0]);}
      if(tanya.length===4&&new Set(tanya.map(q=>q[1][0])).size===3)return {di,awal,tanya};}
  },
  perlu:()=>shuffle(Object.keys(inggris.GEDUNG)).slice(0,3),
  // --- park: who is doing what; two things are done by a boy and by a girl, so "he" and "she" matter ---
  AKSI:{baca:'reading a book',lari:'running',makan:'eating an apple',tidur:'sleeping',lukis:'painting a picture',bola:'playing football',siram:'watering the plants',layang:'flying a kite'},
  aksi(){const [a,b,c,d]=shuffle(Object.keys(inggris.AKSI));return shuffle([['He',a],['She',a],['He',b],['She',b],['He',c],['She',d]]);},
  teksAksi:([s,a])=>`${s} is ${inggris.AKSI[a]}.`,
  // only one order of the words makes a good sentence; the first word has a capital letter
  KALIMAT:['She is reading a book','I like to play football','We are planting a tree','My mother cooks fried rice','He drinks milk every morning','I brush my teeth at night','The cat is under the table','They can ride a bike'],
  kalimat:()=>shuffle(inggris.KALIMAT).slice(0,3).map(k=>{const w=k.split(' ');let order;do order=shuffle(w.map((_,i)=>i));while(order.every((v,i)=>v===i));return {w,order};}),
  KENALAN:[['Hi! What is your name?','My name is Nur.'],['How are you today?','I am fine, thank you.'],['Where are you from?','I am from Indonesia.'],['How old are you?','I am ten years old.'],['What is your hobby?','I like drawing.'],['Nice to meet you!','Nice to meet you, too!']],
  // n different questions, each with its own answer first and two answers of other questions
  tanya:(list,n)=>shuffle(list).slice(0,n).map(([q,a])=>({q,opsi:[a,...shuffle(list.filter(x=>x[1]!==a)).slice(0,2).map(x=>x[1])]}))
};
K.inggris=inggris;
if(!K.kit||!K.tempat)return; // plain data only (tests)

const {P,m,PI,V}=K.kit,L=K.kit.L||((id)=>id),T=K.tempat,{box,part,ell,lathe,M}=K,esc=T.esc,X=T.mat;
const CO='#5b5fd6',SH='#3f43a8';
const put=(U,o,x,y,z,ry=0)=>{o.position.set(x,y,z);o.rotation.y=ry;U.W.add(o);return o;};
const grp=(parent,x=0,y=0,z=0)=>{const g=new THREE.Group();g.position.set(x,y,z);if(parent)parent.add(g);return g;};
function kid(U,id,x,z,ry=0,s=1,nm=''){const c=K.makeChar(id,'diri');put(U,c,x,0,z,ry);c.scale.multiplyScalar(s);if(nm)c.userData.nm=nm;K.snapPose(c);return c;}
const wave=(U,c,ms=2200)=>{c.userData.pose='lambai';U.after(ms,()=>{if(c.userData.pose==='lambai')c.userData.pose='diri';});};
const para=t=>`<p>${esc(t)}</p>`;
const ghost=new THREE.MeshBasicMaterial({visible:false});
const touch=(g,geo,p)=>{const o=part(geo,ghost,g,p,null,false);K.noEdge.push(o);return o;};
const cyl=(r,h,r2=r,n=24)=>new THREE.CylinderGeometry(r,r2,h,n),ball=r=>new THREE.SphereGeometry(r,18,14);
// English text: always written from left to right
const EN=(t,px=20)=>`<p lang="en" dir="ltr" style="font-size:${px}px;font-weight:900;line-height:1.25;color:${SH};margin:0 0 8px;text-align:center">${esc(t)}</p>`;
const enTag=(U,o,t,opt)=>{const g=U.tag(o,t,Object.assign({color:CO},opt));g.el.lang='en';g.el.dir='ltr';return g;};
const small=(U,o,t)=>{const e=enTag(U,o,t,{dy:-0.03,below:true}).el;Object.assign(e.style,{fontSize:'11px',padding:'1px 6px',whiteSpace:'normal',width:'max-content',maxWidth:'86px',lineHeight:'1.15',textAlign:'center'});};
const opts=(list,out,basis=100)=>`<div class="opts">${list.map(([i,t])=>`<button type="button" lang="en" dir="ltr" data-a="${i}"${out.has(i)?' disabled':''} style="flex-basis:${basis}%;min-height:46px">${esc(t)}</button>`).join('')}</div>`;
const again=()=>`<div class="opts" style="margin-top:4px"><button type="button" data-d="1" style="min-height:40px;background:#e9ebff;color:${SH};box-shadow:0 3px 0 #c3c7f0">${esc(L('Dengar lagi','Listen again'))}</button></div>`;
// says the English lines of an episode with the English clips, whatever language the app is in
function talk(G,U){
  let now='',n=0;
  const eng=t=>{const o=K.lang;K.lang='en';try{return K.speak(t);}finally{K.lang=o;}};
  // how long the recording of a line is in the language of the app (suara.js), 0 when there is none
  const long=t=>typeof t==='string'?((K.PACK_MS||{})[K.lang||'id']||{})[K.clipKey(K.lang||'id',t)]||0:0;
  const when=(my,fn)=>{if(my!==n)return;if(G.running)fn();else U.after(300,()=>when(my,fn));};
  return {
    again(){if(now)eng(now);},
    hush(){now='';n++;},
    // first: wait for the opening line of the episode, which is read when play starts
    say(t,ms=1500,first=false){now=t;const my=++n;when(my,()=>U.after(first?Math.max(4600,long(G.opening)+600):ms,()=>when(my,()=>eng(t))));},
    hint(t){const s=now;G.say(t);if(s)this.say(s,Math.max(4200,long(t)+600));},
    // the same for a hint that somebody else says (quiz, tunjuk, urut): gives the hint back
    lagi(t){const s=now;if(s)this.say(s,Math.max(4200,long(t)+600));return t;}
  };
}
inggris.bicara={talk,EN,again}; // also used by inggris2.js
const ayo=()=>[L('Belum tepat. Dengarkan kata bahasa Inggrisnya sekali lagi.','Not quite. Listen to the English word once more.'),L('Belum pas. Dengarkan lagi: berapa banyak dan barang apa?','Not right yet. Listen again: how many, and of what?'),L('Belum tepat. Jawaban mana yang cocok dengan ucapan itu?','Not quite. Which answer fits what was said?')];
const jalan=()=>[L('Straight artinya lurus, left artinya kiri, dan right artinya kanan. Lihat arah hadapnya.','Straight on, left or right? Look which way the child is facing.'),L('Next to artinya di sebelah, between artinya di antara, dan across from artinya di seberang jalan.','Next to means beside, between means in the middle, and across from means on the other side of the road.'),L('Belum tepat. Tempat mana yang cocok untuk keperluan itu?','Not quite. Which place is the right one for that?')];
const hari=()=>[L('Belum tepat. He untuk anak laki-laki, she untuk anak perempuan. Lihat juga kegiatannya.','Not quite. He is a boy, she is a girl. Look at what they are doing, too.'),L('Belum tepat. Kata apa yang datang berikutnya?','Not quite. Which word comes next?'),L('Belum tepat. Jawaban mana yang cocok dengan pertanyaan itu?','Not quite. Which answer fits the question?')];

/* ---------- one piece of everything on the stall, so that it can be counted; about 0.45 wide ---------- */
const orange=m.orange,carrot=M(0xf0832a),potato=M(0xc59a5f),fishM=M(0x6fa3c4),shell=M(0xf1d3b0),rind=M(0x3f8f4a),rindD=M(0x276b35);
const ONE={
  apel(){const g=grp();part(ell(0.19,0.17,0.19),m.red,g,[0,0.17,0]);part(cyl(0.014,0.1),m.woodD,g,[0,0.36,0]);part(ell(0.07,0.015,0.035,10,6),m.leaf,g,[0.07,0.37,0],[0,0,0.4],false);return g;},
  pisang(){const g=grp();const c=new THREE.CatmullRomCurve3([[-0.26,0.16,0],[-0.14,0.07,0],[0.02,0.05,0],[0.17,0.11,0],[0.26,0.22,0]].map(p=>new THREE.Vector3(...p)));part(new THREE.TubeGeometry(c,20,0.062,12),X.banana,g);part(ball(0.062),X.banana,g,[-0.26,0.16,0]);part(cyl(0.025,0.1),m.woodD,g,[0.285,0.265,0],[0,0,-0.55]);return g;},
  jeruk(){const g=grp();part(ball(0.18),orange,g,[0,0.18,0]);part(ell(0.07,0.014,0.04,10,6),m.leaf,g,[0.05,0.365,0],null,false);return g;},
  semangka(){const g=grp();part(ell(0.3,0.23,0.23,28,18),rind,g,[0,0.23,0]);for(let i=0;i<6;i++){const a=i/6*PI;const t=part(new THREE.TorusGeometry(0.231,0.012,8,36),rindD,g,[0,0.23,0],[a,0,0],false);t.rotation.set(a,0,0);t.scale.set(1.3,1,1);}return g;},
  wortel(){const g=grp();part(new THREE.ConeGeometry(0.095,0.46,18),carrot,g,[0.05,0.1,0],[0,0,-PI/2]);for(const r of [-0.45,0,0.45])part(ell(0.11,0.022,0.03,10,6),m.leaf,g,[-0.25,0.12,0],[0,r,0.3],false);return g;},
  kentang(){const g=grp();part(ell(0.22,0.15,0.16,16,12),potato,g,[0,0.15,0]);for(const [x,y,z] of [[-0.08,0.26,0.06],[0.09,0.25,0.07],[0.02,0.2,0.145]])part(ball(0.014),m.woodD,g,[x,y,z],null,false);return g;},
  telur(){const g=grp();part(lathe([[0,0],[0.1,0.03],[0.145,0.11],[0.14,0.19],[0.09,0.3],[0.04,0.345],[0,0.35]],24),shell,g);return g;},
  ikan(){const g=grp();part(ell(0.27,0.1,0.14,22,14),fishM,g,[0,0.1,0]);part(new THREE.ConeGeometry(0.13,0.2,4),fishM,g,[0.33,0.1,0],[PI/2,0,PI/2]);part(ball(0.024),m.dark,g,[-0.18,0.17,0.04],null,false);return g;}
};

/* ---------- buildings of the town, about 1.5 wide and 1 deep ---------- */
const win=(g,x,y,z,w=0.22,h=0.24)=>box(w,h,0.02,X.sky,g,[x,y,z],null,false);
const HOUSE={
  hospital(){const g=grp();box(1.5,0.85,0.95,m.white,g,[0,0.42,0]);box(1.6,0.07,1.05,m.teal,g,[0,0.88,0]);box(0.12,0.34,0.06,m.red,g,[0,1.12,0.2]);box(0.34,0.12,0.06,m.red,g,[0,1.12,0.2]);box(0.34,0.45,0.03,m.blue,g,[0,0.23,0.48]);for(const x of [-0.5,0.5])win(g,x,0.5,0.48);return g;},
  library(){const g=grp();box(1.5,0.8,0.95,m.green,g,[0,0.4,0]);box(1.62,0.08,1.07,m.woodD,g,[0,0.84,0]);box(0.3,0.45,0.03,m.woodD,g,[0,0.23,0.48]);for(const x of [-0.5,0.5])win(g,x,0.46,0.48,0.3);const b=grp(g,0,1.0,0.1);for(const s of [-1,1]){const p=grp(b,s*0.19,0.04,0);box(0.4,0.04,0.46,m.red,p,[0,0,0],[0,0,s*0.22]);box(0.36,0.05,0.42,m.white,p,[0,0.035,0],[0,0,s*0.22],false);}b.rotation.x=0.45;return g;},
  market(){const g=grp();box(1.5,0.5,0.85,m.wood,g,[0,0.25,0]);for(const x of [-0.7,0.7])box(0.06,0.95,0.06,m.woodD,g,[x,0.48,0.42]);for(let i=0;i<6;i++)box(0.27,0.05,1.15,i%2?m.white:m.orange,g,[-0.675+i*0.27,0.95,0.08],[0.22,0,0]);[m.red,m.yellow,m.green,m.orange].forEach((c,i)=>{for(const k of [-0.07,0.07])part(ball(0.08),c,g,[-0.5+i*0.33+k,0.55,0.34]);});return g;},
  bank(){const g=grp();box(1.5,0.1,1.0,X.stone,g,[0,0.05,0]);box(1.3,0.7,0.75,m.yellow,g,[0,0.45,-0.08]);for(let i=0;i<4;i++)part(cyl(0.065,0.68,0.075,16),m.white,g,[-0.54+i*0.36,0.44,0.4]);box(1.5,0.1,1.0,m.white,g,[0,0.83,0]);part(cyl(0.2,0.06,0.2,28),m.gold,g,[0,1.06,0.2],[PI/2,0,0]);return g;},
  park(){const g=grp();box(1.6,0.04,1.1,X.leaf2,g,[0,0.02,0]);for(const [x,z,s] of [[-0.5,-0.2,0.5],[0.55,-0.25,0.42]])T.tree(g,x,z,s);part(cyl(0.3,0.03,0.3,28).scale(1.2,1,0.75),X.water,g,[0.1,0.05,0.28],null,false);for(const [x,z,c] of [[-0.6,0.35,m.red],[-0.45,0.42,m.yellow],[0.65,0.35,m.pink]])part(ball(0.06),c,g,[x,0.1,z]);return g;},
  school(){const g=grp();box(1.5,0.75,0.9,X.cream,g,[0,0.37,0]);box(1.65,0.09,1.15,X.roof,g,[0,0.82,0.02],[0.14,0,0]);box(0.3,0.45,0.03,m.door,g,[0,0.23,0.46]);for(const x of [-0.48,0.48])win(g,x,0.44,0.46,0.3);box(0.025,0.75,0.025,m.metal,g,[-0.62,1.15,0.1]);box(0.28,0.08,0.015,m.red,g,[-0.48,1.46,0.1]);box(0.28,0.08,0.015,m.white,g,[-0.48,1.38,0.1]);return g;}
};
const hidden=()=>{const g=grp();box(1.4,0.75,0.9,X.steel,g,[0,0.37,0]);box(1.5,0.07,1.0,m.grey,g,[0,0.78,0]);for(const x of [-0.4,0.4])box(0.24,0.26,0.02,m.grey,g,[x,0.42,0.46],null,false);return g;};

/* ---------- things children do in the park; each gets the character and returns what moves ---------- */
const arm=(J,s,x,y,z,e)=>{J[s+'S'].rotation.set(x,y,z);J[s+'E'].rotation.set(e,0,0);};
const DO={
  baca(U,c,g){T.bench(g,0,-0.12,1.1,m.woodD);c.userData.pose='duduk';K.snapPose(c);const b=grp(g,0,0.78,0.42);for(const s of [-1,1])box(0.2,0.02,0.26,m.blue,b,[s*0.1,0,0],[0,0,s*0.18]);for(const s of [-1,1])box(0.18,0.02,0.24,m.white,b,[s*0.1,0.018,0],[0,0,s*0.18],false);b.rotation.x=-0.6;},
  lari(U,c){c.userData.pose='jalan';const J=c.userData.J;U.tick((dt,t)=>{J.wp=(J.wp||0)+dt*11;J.spine.rotation.x=0.22;c.position.y=Math.abs(Math.sin(J.wp))*0.07;});},
  makan(U,c,g){const J=c.userData.J,a=grp(J.rH);part(ball(0.085),m.red,a,[0,-0.07,0.05]);box(0.015,0.06,0.015,m.woodD,a,[0,0.02,0.05]);U.tick((dt,t)=>{arm(J,'r',-1.0+Math.sin(t*3)*0.06,0,0.35,-1.75+Math.sin(t*3)*0.16);});},
  tidur(U,c,g){box(1.0,0.04,1.75,m.pink,g,[0,0.02,0]);box(0.6,0.12,0.32,m.white,g,[0,0.1,-0.66]);c.rotation.x=-PI/2;c.position.set(0,0.2,0.62);const J=c.userData.J;if(J.shadow)J.shadow.visible=false;const z=[0,1,2].map(i=>{const t=K.canvasTex(64,64,x=>{x.fillStyle='#3f43a8';x.font='900 56px Nunito, sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('z',32,32);});const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true}));s.raycast=()=>{};g.add(s);return s;});
    U.tick((dt,t)=>{if(J.shadow)J.shadow.visible=false;arm(J,'l',0.04,0,0.2,-0.1);arm(J,'r',0.04,0,-0.2,-0.1);J.head.rotation.set(0,0,0);z.forEach((s,i)=>{const k=(t*0.4+i/3)%1;s.position.set(0.35+k*0.3,0.5+k*0.8,-0.6);s.scale.setScalar(0.2+k*0.16);s.material.opacity=1-k;});});},
  lukis(U,c,g){const e=grp(g,0.1,0,0.75);e.rotation.y=PI-0.75;for(const s of [-1,1])box(0.05,1.2,0.05,m.woodD,e,[s*0.3,0.6,0],[0,0,s*0.08]);box(0.05,1.1,0.05,m.woodD,e,[0,0.55,-0.25],[0.25,0,0]);e.position.x=-0.55;box(0.85,0.62,0.04,m.white,e,[0,0.86,0.04]);for(const [x,y,r,mt] of [[-0.22,0.98,0.09,m.yellow],[0.05,0.75,0.13,m.green],[0.22,0.85,0.1,m.blue]])part(ball(r),mt,e,[x,y,0.065],null,false).scale.z=0.1;e.rotation.y=0.7;
    c.rotation.y=-0.75;c.position.set(0.25,0,0.05);const J=c.userData.J,b=grp(J.rH);box(0.025,0.3,0.025,m.wood,b,[0,-0.1,0.08],[1.1,0,0]);part(ball(0.035),m.red,b,[0,-0.16,0.21]);U.tick((dt,t)=>{arm(J,'r',-1.25+Math.sin(t*2.4)*0.14,0,-0.05+Math.cos(t*1.7)*0.16,-0.35);});},
  bola(U,c,g){const b=grp(g,0.1,0.14,0.5);part(ball(0.14),m.white,b);for(const [x,y,z] of [[0,1,0],[0,-1,0],[0.89,0.45,0],[0.28,0.45,0.85],[-0.72,0.45,0.53],[-0.72,0.45,-0.53],[0.28,0.45,-0.85],[0.72,-0.45,0.53],[-0.28,-0.45,0.85],[-0.89,-0.45,0],[-0.28,-0.45,-0.85],[0.72,-0.45,-0.53]])part(ball(0.045),m.dark,b,[x*0.105,y*0.105,z*0.105],null,false);const J=c.userData.J;U.tick((dt,t)=>{const k=(t*0.75)%1,s=Math.sin(Math.min(1,k*3)*PI);J.rT.rotation.x=-s*0.9;J.rK.rotation.x=0.1+Math.max(0,0.5-k*3)*0.8;arm(J,'l',-0.3*s,0,0.5,-0.3);arm(J,'r',0.3*s,0,-0.5,-0.3);const f=k<0.2?0:Math.sin((k-0.2)/0.8*PI);b.position.z=0.5+f*0.65;b.position.y=0.14+Math.abs(Math.sin(f*PI))*0.12;b.rotation.x=b.position.z*5;});},
  siram(U,c,g){for(const x of [-0.35,0.05,0.45]){box(0.02,0.24,0.02,m.leaf,g,[x,0.14,0.85]);part(ball(0.08),[m.red,m.yellow,m.pink][Math.round((x+0.35)/0.4)],g,[x,0.3,0.85]);part(ell(0.1,0.02,0.05),m.leaf,g,[x+0.06,0.12,0.85]);}box(1.2,0.06,0.34,m.woodD,g,[0.05,0.03,0.85]);
    const J=c.userData.J,w=grp(J.rH,0,-0.12,0.1);part(cyl(0.1,0.17,0.11),m.teal,w);box(0.04,0.04,0.26,m.teal,w,[0,0.05,0.2],[-0.5,0,0]);const dr=[0,1,2,3].map(i=>part(ball(0.022),X.water,g,[0,0,0],null,false));U.tick((dt,t)=>{arm(J,'r',-1.0,0,-0.1,-0.35);J.rH.rotation.x=0.9+Math.sin(t*2)*0.08;dr.forEach((d,i)=>{const k=(t*1.6+i/4)%1;d.position.set(-0.2+i*0.05,0.5-k*0.3,0.62+k*0.16);});});},
  layang(U,c,g){const k=grp(g,0.55,2.0,-0.5),q=new THREE.Shape();q.moveTo(0,0.34);q.lineTo(0.25,0.05);q.lineTo(0,-0.34);q.lineTo(-0.25,0.05);q.closePath();const b=new THREE.Mesh(new THREE.ShapeGeometry(q),new THREE.MeshStandardMaterial({color:0xe98a2c,side:THREE.DoubleSide,roughness:0.8}));k.add(b);box(0.02,0.66,0.02,m.woodD,k);box(0.48,0.02,0.02,m.woodD,k,[0,0.05,0]);for(let i=0;i<3;i++)box(0.12,0.05,0.02,i%2?m.yellow:m.red,k,[Math.sin(i)*0.05,-0.45-i*0.13,0]);
    const J=c.userData.J,ln=new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(),new THREE.Vector3(0,1,0)]),new THREE.LineBasicMaterial({color:0x444444}));ln.raycast=k.raycast=()=>{};k.traverse(o=>{o.raycast=()=>{};});g.add(ln);const h=new THREE.Vector3(),w=new THREE.Vector3();U.tick((dt,t)=>{arm(J,'r',-2.3,0,-0.25,-0.3);k.position.x=0.55+Math.sin(t*1.3)*0.12;k.position.y=2.0+Math.sin(t*1.9)*0.07;k.rotation.z=Math.sin(t*1.3)*0.16;J.rH.getWorldPosition(h);g.worldToLocal(h);const a=ln.geometry.attributes.position;a.setXYZ(0,h.x,h.y,h.z);w.copy(k.position);a.setXYZ(1,w.x,w.y,w.z);a.needsUpdate=true;});}
};

K.addPack({
  units:[{id:'u7',premium:true,title:{id:'Petualangan Bahasa Inggris',en:'English Adventure'},color:CO,shade:SH}],
  episodes:[
  /* ---- 19: market ---- */
  {
    id:'ing1',unit:'u7',no:19,says:ayo,saysEn:()=>[...Object.values(inggris.BARANG).map(w=>w[0]),...inggris.PESAN.map(inggris.teksPesan),...inggris.SOPAN.flat(),...Object.keys(inggris.HARGA).map(inggris.teksHarga)],
    title:{id:'Belanja di Pasar',en:'At the Market'},color:CO,shade:SH,icon:'bag',
    blurb:{id:'Di pasar: kenali nama barang dan layani pembeli dalam bahasa Inggris',en:'At the market: learn the names of things and serve customers in English'},time:240,max:580,
    goal:{id:'Selamat datang di pasar! Dengarkan kata bahasa Inggris dan ketuk barangnya, siapkan pesanan pembeli, lalu jawab dengan sopan.',
          en:'Welcome to the market! Listen to the English words and tap the right things, pack what the customers ask for, then give polite answers.'},
    how:{id:'Ketuk barang yang disebut · ketuk barang untuk memasukkannya ke keranjang · jawaban salah mengurangi 20 poin',en:'Tap the thing you hear · tap things to put them into the basket · a wrong answer costs 20 points'},
    build(G,R){
      const U=T.pasar(R);U.view(3.7,0.5,2.2);const S=talk(G,U);
      const girl=(K.player&&K.player()||{}).kind==='p',me=kid(U,girl?'murJ2':'murL',-0.75,-1.95),me2=kid(U,girl?'murJ':'murL',0.75,-1.95);me.userData.me=true; // two boys or two girls
      G.say(L('Bu Guru: "Hari ini kita berjualan memakai bahasa Inggris. Selamat mencoba!"','Teacher: "Today we run our stall in English. Have fun!"'));
      G.task('kata',L('Kenali 6 kata','Learn 6 words'),6,20);
      G.task('pesan',L('Siapkan 3 pesanan','Pack 3 orders'),3,60);
      G.task('sopan',L('Jawab dengan sopan','Give polite answers'),3,30);
      const card=U.card('');card.el.classList.add('tall');
      const ids=shuffle(Object.keys(inggris.BARANG)),spot={},F=ONE;let phase='kata',n=0;const words=inggris.kata();
      const NM={apel:L('Apel','Apple'),pisang:L('Pisang','Banana'),jeruk:L('Jeruk','Orange'),semangka:L('Semangka','Watermelon'),wortel:L('Wortel','Carrot'),kentang:L('Kentang','Potato'),telur:L('Telur','Egg'),ikan:L('Ikan','Fish')};
      ids.forEach((id,i)=>{const row=i<4?0:1,x=-2.55+(i%4)*1.7,g=put(U,new THREE.Group(),x,row?0.12:0.52,row?0.35:-0.85);spot[id]=g;
        box(1.35,0.1,0.95,m.woodD,g,[0,0.05,0]);for(const s of [-1,1]){box(1.35,0.2,0.06,m.wood,g,[0,0.14,s*0.46]);box(0.06,0.2,0.95,m.wood,g,[s*0.66,0.14,0]);}
        const big=id==='semangka'||id==='ikan';for(const [a,b,c] of big?[[-0.3,0.1,-0.12],[0.3,0.1,0.08]]:[[-0.36,0.1,-0.2],[0.04,0.1,-0.22],[0.4,0.1,-0.18],[-0.2,0.1,0.18],[0.24,0.1,0.2]]){const o=F[id]();o.position.set(a,b,c);o.rotation.y=a*2;o.scale.setScalar(big?1.0:0.72);g.add(o);}
        touch(g,new THREE.BoxGeometry(1.5,0.7,1.1),[0,0.3,0]);g.userData.tap=()=>tap(id);});
      const name=id=>{const g=spot[id];if(g.userData.named)return;g.userData.named=true;small(U,g,inggris.BARANG[id][0]);};
      const ask=first=>{const w=inggris.BARANG[words[n]][0];card.title(L(`Kata ${n+1} dari 6`,`Word ${n+1} of 6`));card.set(para(L('Yang mana? Ketuk barangnya.','Which one is it? Tap it.'))+EN(w,28)+again());card.fold(false);S.say(w,1500,first);};
      // the customer and the basket
      const who=[['Sari','murJ'],['Budi','murL'],['Bu Guru','guruP']].map(([nm,id])=>[id,nm]),ords=inggris.pesanan();let cust=null,bag=[],full=false;
      const bk=put(U,new THREE.Group(),0.35,0,2.0);part(lathe([[0,0.02],[0.62,0.02],[0.8,0.3],[0.84,0.3],[0.84,0.35],[0.76,0.35],[0.58,0.06],[0,0.06]],32),m.card,bk);bk.visible=false;
      const seat=i=>[[-0.34,-0.22],[0.04,-0.3],[0.4,-0.18],[-0.3,0.2],[0.08,0.14],[0.42,0.24],[-0.08,-0.04],[0.2,0.36]][i];
      const lay=()=>bag.forEach((b,i)=>{const [x,z]=seat(i);b.o.position.set(0.35+x,0.14+(i>5?0.2:0),2.0+z);});
      function add(id){if(full||bag.length>7)return;const o=put(U,F[id](),0,0,0);o.scale.setScalar(0.72);const b={id,o};bag.push(b);touch(o,new THREE.BoxGeometry(0.55,0.5,0.55),[0,0.2,0]);o.userData.tap=()=>{if(!G.running||full||!bag.includes(b))return;bag.splice(bag.indexOf(b),1);o.visible=false;U.W.remove(o);K.sfx('pick');lay();draw();};lay();U.hop(o,0.3,320);K.sfx('pick');draw();}
      const draw=()=>{const c={};bag.forEach(b=>{c[b.id]=(c[b.id]||0)+1;});const ls=Object.entries(c).map(([id,k])=>`${k} × ${NM[id]}`).join(', ');
        card.set(EN(inggris.teksPesan(ords[n]),19)+again()+`<p style="margin:8px 0 0;text-align:center">${esc(ls||L('Ketuk barang untuk mengisi keranjang.','Tap things to fill the basket.'))}</p>`+`<div class="opts"><button type="button" lang="en" dir="ltr" data-b="1"${bag.length?'':' disabled'} style="min-height:46px">Here you are!</button></div>`);};
      function order(){phase='tunggu';ids.forEach(name);full=false;bk.visible=true;const [id,nm]=who[n];cust=kid(U,id,-4.4,2.3,PI/2,1,nm);
        T.walk(cust,-1.75,2.1,{speed:2,face:0.9}).then(()=>{if(!U.alive())return;phase='pesan';card.title(L(`Pesanan ${n+1} dari 3`,`Order ${n+1} of 3`));draw();card.fold(false);wave(U,cust,1200);S.say(inggris.teksPesan(ords[n]),n?400:900);});}
      function give(){const want={},got={};ords[n].forEach(([id,k])=>{want[id]=k;});bag.forEach(b=>{got[b.id]=(got[b.id]||0)+1;});const v=V(0.35,1,2);
        if(Object.keys(got).length!==2||Object.keys(want).some(k=>want[k]!==got[k])){U.wrong(G,20,v);S.hint(ayo()[1]);return;}
        full=true;phase='';S.hush();G.done('pesan',v);const c=cust,load=bag;bag=[];wave(U,c,900);wave(U,me2,900);
        U.after(1300,()=>{load.forEach(b=>{b.o.visible=false;U.W.remove(b.o);});n++;if(n<3){T.walk(c,-4.9,2.4,{speed:2.2}).then(()=>{c.visible=false;});U.after(500,order);}else{n=0;bk.visible=false;reply();}});}
      function tap(id){if(!G.running)return;const g=spot[id],v=V(g.position.x,1.2,g.position.z);
        if(phase==='kata'){if(id!==words[n]){U.wrong(G,20,v);S.hint(ayo()[0]);return;}
          U.hop(g,0.2);name(id);S.hush();G.done('kata',v);n++;if(n<6)ask();else{phase='';n=0;U.after(1700,order);}return;}
        if(phase==='pesan')add(id);}
      const qs=inggris.tanya(inggris.SOPAN,3);let z=null;
      function reply(){const q=qs[n],order=shuffle([0,1,2]),out=new Set();z={out,draw(){card.set(EN(`“${q.q}”`,20)+again()+opts(order.map(i=>[i,q.opsi[i]]),out));}};phase='sopan';card.title(L(`Percakapan ${n+1} dari 3`,`Conversation ${n+1} of 3`));z.draw();card.fold(false);S.say(q.q,n?1300:700);}
      card.on(b=>{if(!G.running)return;if(b.dataset.d){S.again();return;}if(b.dataset.b&&phase==='pesan'){give();return;}if(b.dataset.a==null||phase!=='sopan')return;const i=+b.dataset.a,v=V(-1.75,1.6,2.1);
        if(i){z.out.add(i);U.wrong(G,20,v);S.hint(ayo()[2]);z.draw();return;}
        phase='';S.hush();G.done('sopan',v);wave(U,cust,1300);n++;if(n<3)U.after(1300,reply);else{wave(U,me,3000);wave(U,me2,3000);}});
      ask(true);
    }
  },
  /* ---- 20: town ---- */
  {
    id:'ing2',unit:'u7',no:20,says:jalan,saysEn:()=>{const g=Object.keys(inggris.GEDUNG),two=[];g.forEach((a,i)=>g.slice(i+1).forEach(b=>two.push(inggris.teksLetak(['between',a,b]))));return [...Object.values(inggris.ARAH),...g.map(x=>`Where is the ${x}?`),...g.flatMap(x=>[inggris.teksLetak(['next to',x]),inggris.teksLetak(['across from',x])]),...two,...Object.values(inggris.GEDUNG)];},
    title:{id:'Keliling Kota',en:'Around Town'},color:CO,shade:SH,icon:'search',
    blurb:{id:'Di kota: ikuti petunjuk arah dan temukan letak gedung dalam bahasa Inggris',en:'In town: follow directions and find the buildings in English'},time:270,max:640,
    goal:{id:'Ayo keliling kota! Ikuti petunjuk arah dalam bahasa Inggris, cari letak setiap gedung, lalu bantu orang menemukan tempat yang mereka perlukan.',
          en:'Let us go around town! Follow the directions in English, find out where every building is, then help people to find the place they need.'},
    how:{id:'Ketuk lingkaran kuning ke arah yang disebut · ketuk gedung yang sesuai petunjuk · jawaban salah mengurangi 20 poin',en:'Tap the yellow circle in the direction you hear · tap the building that fits the clue · a wrong answer costs 20 points'},
    build(G,R){
      // lying phone: look from higher up, over the houses
      const U=T.kota(R);if(K.camera.aspect>=0.9)K.view.phi=0.5;U.view(4.3,0.5,2.1);const S=talk(G,U);
      const at=([c,r])=>[-3.6+c*2.4,-2.6+r*2.6];
      const girl=(K.player&&K.player()||{}).kind==='p',me=kid(U,girl?'murJ2':'murL',-1.2,2.6,PI,0.85);me.userData.me=true;
      G.say(L('Pak Guru: "Dengarkan baik-baik, lalu ikuti arahnya. Jangan sampai tersesat!"','Teacher: "Listen carefully and follow the directions. Do not get lost!"'));
      G.task('arah',L('Ikuti 12 petunjuk arah','Follow 12 directions'),12,15);
      G.task('letak',L('Temukan 4 gedung','Find 4 buildings'),4,40);
      G.task('perlu',L('Bantu 3 orang','Help 3 people'),3,35);
      const card=U.card('');card.el.classList.add('tall');
      const map=inggris.peta(),POS=[0,1,2,3,4,5].map(i=>[-2.4+(i%3)*2.4,i<3?-1.3:1.3]),B=POS.map(([x,z],i)=>{const g=put(U,new THREE.Group(),x,0,z),real=HOUSE[map.di[i]](),veil=hidden();g.add(real);g.add(veil);const hit=touch(g,new THREE.BoxGeometry(1.7,1.0,1.3),[0,0.45,0]);hit.visible=false;return {g,hit,real,veil,tag:null};});
      const known=new Set(),show=i=>{known.add(i);const b=B[i];b.real.visible=true;b.veil.visible=false;if(b.tag)b.tag.remove();b.tag=enTag(U,b.g,map.di[i],{dy:1.12});};
      B.forEach(b=>{b.real.visible=false;});
      // part 1: follow the directions
      const trips=inggris.rute();let phase='arah',trip=0,step=0,pos=[1,2],dir=[0,-1],route=trips[0];const dots=[];
      const arrow=grp(U.W);part(new THREE.ConeGeometry(0.2,0.36,3),m.red,arrow,[0,0.05,1.2],[PI/2,0,0],false).scale.z=0.25;box(0.13,0.05,0.36,m.red,arrow,[0,0.03,0.88],null,false);
      const face=()=>Math.atan2(dir[0],dir[1]),mark=()=>{const [x,z]=at(pos);arrow.position.set(x,0.03,z);arrow.rotation.y=face();arrow.visible=true;};
      const list=()=>{card.title(L(`Perjalanan ${trip+1} dari 3`,`Trip ${trip+1} of 3`));card.set(route.map((s,i)=>`<p lang="en" dir="ltr" style="margin:0 0 3px;text-align:center;font-weight:900;${i===step?`font-size:22px;color:${SH}`:`font-size:15px;color:#8a93a0`}">${i<step?'✓ ':''}${esc(i<=step?inggris.ARAH[s.cmd]:'· · ·')}</p>`).join('')+again());card.fold(false);};
      function ways(first,ms){dots.splice(0).forEach(d=>{U.W.remove(d);d.visible=false;});mark();list();S.say(inggris.ARAH[route[step].cmd],ms==null?1200:ms,first);
        for(const [k,w] of Object.entries(route[step].ways)){const [x,z]=at(w.to),d=put(U,new THREE.Group(),x,0.02,z);part(cyl(0.34,0.04,0.34,32),m.yellow,d,[0,0.02,0]);part(cyl(0.22,0.05,0.22,32),m.white,d,[0,0.03,0],null,false);touch(d,new THREE.CylinderGeometry(0.62,0.62,0.7,12),[0,0.3,0]);U.tick((dt,t)=>{d.scale.setScalar(1+Math.sin(t*4)*0.07);});
          d.userData.tap=()=>go(k,w);dots.push(d);}}
      function go(k,w){if(!G.running||phase!=='arah')return;const [x,z]=at(w.to),s=route[step];if(k!==s.cmd){U.wrong(G,20,V(x,0.8,z));S.hint(jalan()[0]);return;}
        phase='jalan';S.hush();arrow.visible=false;dots.splice(0).forEach(d=>{U.W.remove(d);d.visible=false;});pos=w.to;dir=w.dir;
        T.walk(me,x,z,{speed:2.6,face:face()}).then(()=>{if(!U.alive())return;G.done('arah',V(x,1.2,z));step++;
          if(step<4){phase='arah';ways();return;}
          list();trip++;wave(U,me,1200);U.after(1600,()=>{if(trip<3){step=0;route=trips[trip];phase='arah';ways(false,500);}else places();});});}
      // part 2: where is it?
      let n=0;const need=inggris.perlu();
      function places(){B.forEach((b,i)=>{b.hit.visible=true;b.g.userData.tap=()=>tap(i);});arrow.visible=false;me.visible=false;map.awal.forEach(show);B.forEach((b,i)=>{if(!known.has(i))b.tag=U.tag(b.g,'?',{dy:1.0,cls:'q'});});n=0;where();}
      function where(){phase='letak';const [t,c]=map.tanya[n],q=`Where is the ${map.di[t]}?`,a=inggris.teksLetak(c);card.title(L(`Cari gedung ${n+1} dari 4`,`Find building ${n+1} of 4`));card.set(EN(q,18)+EN(a,19)+again());card.fold(false);const k=n;S.say(q,n?1300:700);U.after(n?3300:2700,()=>{if(phase==='letak'&&k===n)S.say(a,0);});}
      function who(){phase='perlu';const s=inggris.GEDUNG[need[n]];card.title(L(`Bantu orang ${n+1} dari 3`,`Help person ${n+1} of 3`));card.set(EN(`“${s}”`,20)+para(L('Ke mana orang ini harus pergi? Ketuk gedungnya.','Where should this person go? Tap the building.'))+again());card.fold(false);S.say(s,n?1300:700);}
      function tap(i){if(!G.running)return;const [x,z]=POS[i],v=V(x,1.5,z);
        if(phase==='letak'){if(known.has(i))return;if(i!==map.tanya[n][0]){U.wrong(G,20,v);S.hint(jalan()[1]);return;}
          phase='';S.hush();show(i);U.hop(B[i].g,0.25);G.done('letak',v);n++;U.after(n<4?1000:1900,()=>{if(n<4)where();else{n=0;who();}});return;}
        if(phase==='perlu'){if(map.di[i]!==need[n]){U.wrong(G,20,v);S.hint(jalan()[2]);return;}
          phase='';S.hush();U.hop(B[i].g,0.25);G.done('perlu',v);n++;if(n<3)U.after(1000,who);else{me.visible=true;wave(U,me,3000);}}}
      card.on(b=>{if(G.running&&b.dataset.d)S.again();});
      ways(true);
    }
  },
  /* ---- 21: park ---- */
  {
    id:'ing3',unit:'u7',no:21,says:hari,saysEn:()=>[...Object.keys(inggris.AKSI).flatMap(a=>[inggris.teksAksi(['He',a]),inggris.teksAksi(['She',a])]),...inggris.KALIMAT.map(k=>k+'.'),...inggris.KENALAN.flat()],
    title:{id:'Teman Baru di Taman',en:'A New Friend in the Park'},color:CO,shade:SH,icon:'chat',
    blurb:{id:'Di taman: siapa sedang apa, susun kalimat, lalu berkenalan dalam bahasa Inggris',en:'In the park: who is doing what, make sentences, then meet a new friend in English'},time:240,max:560,
    goal:{id:'Taman hari ini ramai! Cari anak yang disebut dalam bahasa Inggris, susun kata menjadi kalimat, lalu berkenalan dengan teman baru.',
          en:'The park is busy today! Find the child you hear about, put the words in order to make sentences, then get to know a new friend.'},
    how:{id:'Ketuk anak yang sesuai kalimat · ketuk kata satu per satu sesuai urutan · jawaban salah mengurangi 20 poin',en:'Tap the child that fits the sentence · tap the words one by one in the right order · a wrong answer costs 20 points'},
    build(G,R){
      const U=T.taman(R);if(K.camera.aspect>=0.9)K.view.phi=0.6;U.view(4.2,0.5,2.3);const S=talk(G,U);
      G.say(L('Bu Guru: "Lihat, semua anak punya kegiatan. Siapa sedang apa, ya?"','Teacher: "Look, every child is busy. Who is doing what?"'));
      G.task('siapa',L('Temukan 6 anak','Find 6 children'),6,20);
      G.task('susun',L('Susun 3 kalimat','Make 3 sentences'),3,50);
      const girl=(K.player&&K.player()||{}).kind==='p';
      G.task('kenal',girl?L('Berkenalan dengan Aisyah','Get to know Aisyah'):L('Berkenalan dengan Adam','Get to know Adam'),3,35); // a girl meets a girl, a boy meets a boy
      const card=U.card('');card.el.classList.add('tall');
      const me=kid(U,girl?'murJ2':'murL',1.1,0.6,-0.9,1.25);me.userData.me=true;me.visible=false; // the player's own child comes in part 3
      const list=inggris.aksi(),ask=shuffle(list);
      // the kite needs the sky: its child stands in the back row, where nobody is behind it
      for(let i=3;i<6;i++)if(list[i][1]==='layang'){const j=[0,1,2].find(k=>list[k][1]!=='layang');[list[i],list[j]]=[list[j],list[i]];}
      const found=new Set();let phase='siapa',n=0;const all=[];
      list.forEach(([s,a],i)=>{const g=put(U,new THREE.Group(),-2.9+(i%3)*2.9,0,i<3?-1.5:1.35),c=K.makeChar(s==='He'?'murL':'murJ','diri');g.add(c);c.userData.nm=s+a;const J=c.userData.J;if(J.book2){J.book2.parent.remove(J.book2);J.book2=null;}if(K.dress)K.dress(c,{baju:s==='He'?'kaos:'+i%4:'gamis:'+i%4});K.snapPose(c); // without the book she always holds: only one child is reading
        g.scale.setScalar(1.18);c.rotation.y=0.1;DO[a](U,c,g);all.push(g);
        touch(g,new THREE.BoxGeometry(1.8,1.2,1.3),[0,0.6,0.15]);g.userData.tap=()=>{if(!G.running||phase!=='siapa'||found.has(i))return;const v=V(g.position.x,1.7,g.position.z),q=ask[n];
          if(q[0]!==s||q[1]!==a){U.wrong(G,20,v);S.hint(hari()[0]);return;}
          found.add(i);S.hush();small(U,g,inggris.AKSI[a]);G.done('siapa',v);n++;if(n<6)who();else{phase='';n=0;U.after(1800,words);}};});
      function who(first){const t=inggris.teksAksi(ask[n]);card.title(L(`Siapa itu? ${n+1} dari 6`,`Who is it? ${n+1} of 6`));card.set(EN(t,22)+para(L('Ketuk anak yang sesuai dengan kalimat ini.','Tap the child that fits this sentence.'))+again());card.fold(false);S.say(t,1500,first);}
      // part 2: the words of a sentence are mixed up
      const ks=inggris.kalimat();let k=0,z=null;
      function words(){phase='susun';k=0;const q=ks[n];card.title(L(`Kalimat ${n+1} dari 3`,`Sentence ${n+1} of 3`));
        z=()=>card.set(EN(q.w.slice(0,k).join(' ')+(k<q.w.length?' …':'.'),20)+(k?'':para(L('Ketuk kata-katanya sesuai urutan. Kata pertama memakai huruf besar.','Tap the words in the right order. The first word has a capital letter.')))+`<div class="opts" dir="ltr">${q.order.map(i=>`<button type="button" lang="en" data-a="${i}"${i<k?' disabled':''} style="flex:0 1 auto;min-width:64px;padding:0 14px">${esc(q.w[i])}</button>`).join('')}</div>`);z();card.fold(false);}
      function word(i){const q=ks[n],v=V(0,1.6,0);if(q.w[i]!==q.w[k]){U.wrong(G,20,v);G.say(hari()[1]);return;}
        // the same word twice: take the one that belongs here
        k++;K.sfx('pick');z();if(k<q.w.length)return;phase='';const t=q.w.join(' ')+'.';G.done('susun',v);S.say(t,1300);n++;U.after(4200,()=>{if(n<3)words();else{n=0;friend();}});}
      // part 3: a new friend
      const qs=inggris.tanya(inggris.KENALAN,3);let adam=null;
      function friend(){S.hush();all.forEach(g=>{g.visible=false;});me.visible=true;const nm=girl?'Aisyah':'Adam';adam=kid(U,girl?'murJ':'murL',-4.4,0.6,PI/2,1.25,nm);if(K.dress)K.dress(adam,{baju:girl?'gamis:0':'kaos:0'});U.tag(adam,nm,{dy:1.55,color:CO});
        T.walk(adam,-1.1,0.6,{speed:2,face:0.9}).then(()=>{if(U.alive()){wave(U,adam,1500);talkTo();}});}
      function talkTo(){const q=qs[n],order=shuffle([0,1,2]),out=new Set();phase='kenal';z=()=>card.set(EN(`“${q.q}”`,20)+again()+opts(order.map(i=>[i,q.opsi[i]]),out));z.out=out;card.title(L(`Berkenalan ${n+1} dari 3`,`Getting to know ${n+1} of 3`));z();card.fold(false);S.say(q.q,n?1300:500);}
      card.on(b=>{if(!G.running)return;if(b.dataset.d){S.again();return;}if(b.dataset.a==null)return;const i=+b.dataset.a;if(phase==='susun'){word(i);return;}if(phase!=='kenal')return;
        if(i){z.out.add(i);U.wrong(G,20,V(0,1.9,0.6));S.hint(hari()[2]);z();return;}
        phase='';S.hush();G.done('kenal',V(0,1.9,0.6));wave(U,me,1300);n++;if(n<3)U.after(1300,talkTo);else{wave(U,adam,3000);wave(U,me,3000);}});
      who(true);
    }
  }]
});
})();
