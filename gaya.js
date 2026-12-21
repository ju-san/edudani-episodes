/* Episode pack: Unit "Gaya, Cahaya & Bunyi" (gay1-gay3): magnets and friction, light and shadow, sound.
   Needs tempat.js listed before it in index.json. Nothing in it belongs to one country: it is the same in every language.
   Everything is picked at random by K.gaya, plain data without 3D, checked by test/gaya.mjs. */
(function(){
const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};

const gaya={
  // --- magnets: steel things are pulled, the others are not ---
  TARIK:['paku','klip','baut','gunting','kaleng'],TIDAK:['penghapus','kelereng','sendok','buku','daun'],
  benda:()=>shuffle([...shuffle(gaya.TARIK).slice(0,4),...shuffle(gaya.TIDAK).slice(0,4)]),
  // the two poles that face each other (u north, s south)
  kutub:()=>shuffle([['u','s'],['s','u'],['u','u'],['s','s']]),
  tarik:([a,b])=>a!==b,
  // --- friction: from slippery to rough, and how far the car rolls ---
  ALAS:['es','ubin','karpet','pasir'],JAUH:{es:6.1,ubin:4.3,karpet:2.6,pasir:1.1},
  lintasan(){const t=shuffle(['jauh','dekat',pick(['jauh','dekat'])]),tanpa=shuffle(gaya.ALAS).slice(0,3);return t.map((tanya,i)=>({tanya,alas:shuffle(gaya.ALAS.filter(a=>a!==tanpa[i]))}));},
  menang:q=>q.alas.slice().sort((a,b)=>(gaya.JAUH[b]-gaya.JAUH[a])*(q.tanya==='jauh'?1:-1))[0],
  // --- light: how much goes through ---
  TEMBUS:{kaca:'semua',air:'semua',minyak:'sebagian',kabut:'sebagian',buku:'tidak',kayu:'tidak',kaleng:'tidak'},CAHAYA:['semua','sebagian','tidak'],
  tembus(){const by=k=>shuffle(Object.keys(gaya.TEMBUS).filter(x=>gaya.TEMBUS[x]===k));return shuffle([...by('semua'),...by('sebagian').slice(0,1),...by('tidak').slice(0,2)]).map(id=>({id,opsi:[gaya.TEMBUS[id],...gaya.CAHAYA.filter(x=>x!==gaya.TEMBUS[id])]}));},
  // mirrors on a grid of 5 x 4; the light comes in from the left in row `baris`; a mirror is 0 "/" or 1 "\" seen from above
  KOLOM:5,BARIS:4,
  pantul:([x,y],o)=>o?[y,x]:[-y||0,-x||0],
  // follow the light: the cells it passes, and whether it reaches the star
  sinar(p,arah){let [x,y]=[0,p.baris],d=[1,0];const sel=[],ada=new Map(p.cermin.map((c,i)=>[c+'',i]));
    for(let n=0;n<60&&x>=0&&y>=0&&x<gaya.KOLOM&&y<gaya.BARIS;n++){sel.push([x,y]);if(p.bintang[0]===x&&p.bintang[1]===y)return {sel,kena:true};const i=ada.get(x+','+y);if(i!=null)d=gaya.pantul(d,arah[i]);x+=d[0];y+=d[1];}
    return {sel,kena:false,keluar:d};},
  cermin(n){for(;;){const baris=rnd(gaya.BARIS),c=[],o=[],lewat=new Set();let x=-1,y=baris,d=[1,0],ok=true;
    const maju=()=>{const s=1+rnd(4);for(let i=0;i<s;i++){x+=d[0];y+=d[1];if(x<0||y<0||x>=gaya.KOLOM||y>=gaya.BARIS||c.some(k=>k[0]===x&&k[1]===y))return false;if(i<s-1)lewat.add(x+','+y);}return !lewat.has(x+','+y);};
    for(let i=0;i<n&&ok;i++){ok=maju();if(ok){c.push([x,y]);o.push(rnd(2));d=gaya.pantul(d,o[i]);}}
    if(!ok||!maju())continue;
    const p={baris,cermin:c,benar:o,bintang:[x,y]},awal=o.map(v=>rnd(3)?1-v:v);if(!gaya.sinar(p,o).kena||gaya.sinar(p,awal).kena)continue;
    return {...p,awal};}},
  // --- shadows: five places between the torch (0) and the screen (4) ---
  TEMPAT:5,bayang(){let dulu=-1;return shuffle(['bintang','rumah','ikan']).map(b=>{let t;do t=rnd(gaya.TEMPAT);while(t===dulu);dulu=t;let s;do s=rnd(gaya.TEMPAT);while(Math.abs(s-t)<2);return {bentuk:b,awal:s,tuju:t};});},
  // --- sound: only everyday sounds, no music and no instruments ---
  GETAR:{penggaris:['ujung','meja','jepit'],lebah:['sayap','sengat','belang'],bel:['badan','tiang','balok'],suara:['pita','gigi','telinga']},
  getar:()=>shuffle(Object.keys(gaya.GETAR)).map(id=>({id,opsi:gaya.GETAR[id]})),
  // from very soft to very loud
  KERAS:['daun','bicara','debu','ambulans','pesawat'],
  acak(){let a;do a=shuffle(gaya.KERAS);while(a.every((v,i)=>v===gaya.KERAS[i]));return a;},
  // soft things soak up sound, hard ones throw it back
  EMPUK:['bantal','handuk','busa'],LICIN:['kaca','piring','ubin'],
  redam:()=>shuffle([...gaya.EMPUK,...gaya.LICIN]),
  RAMBAT:['jauh','gema','bulan','kilat','telinga'],
  rambat:()=>shuffle(gaya.RAMBAT).slice(0,4)
};
K.gaya=gaya;
if(!K.kit||!K.tempat)return; // plain data only (tests)

const {m,PI,V}=K.kit,L=K.kit.L||((id)=>id),T=K.tempat,{box,part,ell,M}=K,esc=T.esc;
const {put,grp,kid,me:player,wave,para,touch,cyl,ball,cone,quiz,gone}=T.alat;
const CO='#b86e00',SH='#854f00',v3=(x,y,z)=>new THREE.Vector3(x,y,z);
const glow=(c,o=1)=>new THREE.MeshBasicMaterial({color:c,toneMapped:false,transparent:o<1,opacity:o,depthWrite:o===1,side:THREE.DoubleSide});
const steel=M(0xaab3bc,{rough:0.35}),no=o=>{o.raycast=()=>{};return o;};
const strong=t=>`<p style="margin:0;font-weight:900;color:${SH}">${esc(t)}</p>`;
// one plain sound of our own, silent when the game is muted
let ac=null;
function note(f,t=0,d=0.5,v=0.22,type='sine'){if(K.muted)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();
  const o=ac.createOscillator(),g=ac.createGain(),s=ac.currentTime+t;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0.0001,s);g.gain.exponentialRampToValueAtTime(v,s+0.01);g.gain.exponentialRampToValueAtTime(0.0001,s+d);o.connect(g);g.connect(ac.destination);o.start(s);o.stop(s+d+0.05);}catch(e){}}

/* ---------- things to try with a magnet ---------- */
const ITEM={
  paku(g){for(const [x,r] of [[-0.14,0.5],[0.14,-0.35]]){const p=grp(g,x,0.07,0,r);part(cyl(0.035,0.6),steel,p,null,[PI/2,0,0]);part(cyl(0.1,0.04),steel,p,[0,0,-0.3],[PI/2,0,0]);part(cone(0.035,0.12),steel,p,[0,0,0.35],[PI/2,0,0]);}},
  klip(g){const p=grp(g,0,0.05,0,0.5);for(const [w,h,z] of [[0.17,0.3,0],[0.11,0.2,0.04]]){for(const s of [-1,1])part(cyl(0.025,h*2,0.025,10),m.teal,p,[s*w,0,z],[PI/2,0,0]);for(const s of [-1,1])part(new THREE.TorusGeometry(w,0.025,8,18,PI),m.teal,p,[0,0,z+s*h],[s*PI/2,0,0]);}},
  baut(g){part(cyl(0.22,0.16,0.22,6),steel,g,[0,0.62,0]);part(cyl(0.1,0.56),steel,g,[0,0.28,0]);for(let i=0;i<5;i++)part(new THREE.TorusGeometry(0.1,0.018,6,20),m.metal,g,[0,0.08+i*0.08,0],[PI/2,0,0],false);},
  gunting(g){const p=grp(g,0,0.06,0,0.3);for(const s of [-1,1]){const h=grp(p,0,s*0.015,0,s*0.22);box(0.08,0.03,0.5,steel,h,[0,0,-0.24]);box(0.05,0.03,0.2,steel,h,[0,0,0.1]);part(new THREE.TorusGeometry(0.1,0.035,8,20),m.red,h,[0,0,0.28],[PI/2,0,0]);}part(cyl(0.035,0.08),m.dark,p);},
  kaleng(g){part(cyl(0.24,0.52),steel,g,[0,0.27,0]);part(cyl(0.245,0.3),m.green,g,[0,0.27,0],null,false);for(const y of [0.02,0.53])part(cyl(0.255,0.03),m.metal,g,[0,y,0]);},
  penghapus(g){const p=grp(g,0,0.09,0,0.3);box(0.3,0.17,0.26,m.pink,p,[-0.12,0,0]);box(0.28,0.19,0.28,m.blue,p,[0.14,0,0]);},
  kelereng(g){[[-0.16,0.05,m.blue],[0.17,0.08,m.green],[0,-0.18,m.red]].forEach(([x,z,c])=>{part(ball(0.14),m.glass,g,[x,0.14,z]);part(ell(0.04,0.1,0.06),c,g,[x,0.14,z],[0.5,0,0.4],false);});},
  sendok(g){const p=grp(g,0,0.06,0,0.5);box(0.07,0.03,0.5,m.yellow,p,[0,0,0.15]);part(ell(0.14,0.045,0.18),m.yellow,p,[0,0,-0.22]);},
  buku(g){box(0.5,0.1,0.62,m.purple,g,[0,0.05,0]);box(0.47,0.075,0.6,m.white,g,[0.025,0.05,0.015],null,false);},
  daun(g){const p=grp(g,0,0.04,0,0.5);part(ell(0.18,0.025,0.32),m.leaf,p);box(0.02,0.02,0.78,T.mat.leaf2,p,[0,0.02,0.06],null,false);}
};
function horseshoe(){const g=grp();part(new THREE.TorusGeometry(0.36,0.14,14,28,PI),m.red,g,[0,0.35,0]);for(const [s,c] of [[-1,m.red],[1,m.blue]]){part(cyl(0.14,0.36),c,g,[s*0.36,0.18,0]);part(cyl(0.142,0.16),steel,g,[s*0.36,-0.06,0]);}return g;}
const car=mt=>{const g=grp();box(0.82,0.2,0.46,mt,g,[0,0.22,0]);box(0.42,0.2,0.4,m.white,g,[-0.05,0.4,0]);box(0.3,0.12,0.41,m.dark,g,[-0.05,0.41,0],null,false);for(const x of [-0.25,0.25])for(const z of [-0.22,0.22])part(cyl(0.11,0.08),m.dark,g,[x,0.11,z],[PI/2,0,0]);return g;};
// flat shapes for the shadow play, about 1 high, middle at 0,0
const BENTUK={
  bintang:()=>Array.from({length:10},(_,i)=>{const r=i%2?0.23:0.54,a=i/10*PI*2+PI/2;return [Math.cos(a)*r,Math.sin(a)*r];}),
  rumah:()=>[[-0.36,-0.5],[0.36,-0.5],[0.36,0.06],[0.52,0.06],[0.3,0.28],[0.3,0.48],[0.16,0.48],[0.16,0.4],[0,0.55],[-0.52,0.06],[-0.36,0.06]],
  ikan:()=>[[-0.6,0],[-0.4,0.2],[-0.12,0.3],[0.15,0.22],[0.34,0.04],[0.6,0.3],[0.52,0],[0.6,-0.3],[0.34,-0.04],[0.15,-0.22],[-0.12,-0.3],[-0.4,-0.2]]
};
const outline=(b,k=1)=>{const s=new THREE.Shape();BENTUK[b]().forEach(([x,y],i)=>s[i?'lineTo':'moveTo'](x*k,y*k));s.closePath();return s;};

const magnet=()=>[L('Benda itu tidak ditarik magnet. Cari yang terbuat dari besi atau baja.','A magnet does not pull that. Look for things made of iron or steel.'),L('Belum tepat. Ingat: kutub yang sama saling menolak, kutub yang berbeda saling menarik.','Not quite. Remember: equal poles push apart, different poles pull together.'),L('Belum tepat. Semakin kasar alasnya, semakin besar gaya geseknya.','Not quite. The rougher the surface, the more friction there is.')];
const senter=()=>[L('Belum tepat. Bayangkan kamu melihat lewat benda itu. Jelas, samar, atau gelap?','Not quite. Imagine looking through it. Is it clear, blurry or dark?'),L('Coba putar cermin yang berkedip.','Try turning the mirror that is flashing.'),L('Belum pas. Semakin dekat dengan senter, semakin besar bayangannya.','Not quite. The closer to the torch, the bigger the shadow.')];
const bunyi=()=>[L('Belum tepat. Bunyi berasal dari bagian yang bergetar.','Not quite. Sound comes from the part that vibrates.'),L('Belum tepat. Cari bunyi yang lebih pelan dulu.','Not quite. Look for the softer sound first.'),L('Benda yang keras dan licin memantulkan bunyi. Pilih yang empuk.','Hard, smooth things throw the sound back. Choose something soft.'),L('Belum tepat. Bunyi perlu zat untuk merambat, dan melemah bila menempuh jarak jauh.','Not quite. Sound needs something to travel through, and gets weaker over a distance.')];

K.addPack({
  units:[{id:'u14',premium:true,title:{id:'Gaya, Cahaya & Bunyi',en:'Force, Light & Sound'},color:CO,shade:SH}],
  episodes:[
  /* ---- magnets and friction ---- */
  {
    id:'gay1',unit:'u14',no:31,says:magnet,
    title:{id:'Magnet dan Gesekan',en:'Magnets and Friction'},color:CO,shade:SH,icon:'search',
    blurb:{id:'Di lab: cari benda yang ditarik magnet, dekatkan dua kutub, dan adu mobil di empat alas',en:'In the lab: find what a magnet pulls, bring two poles together and race cars on four surfaces'},time:180,max:400,
    goal:{id:'Gaya bisa menarik, mendorong, dan menghentikan benda! Cari benda yang ditarik magnet, tebak gerak dua kutub, lalu adu mobil di alas yang licin dan kasar.',
          en:'Forces can pull, push and stop things! Find what a magnet pulls, guess how two poles move, then race cars on smooth and rough surfaces.'},
    how:{id:'Ketuk benda yang ditarik magnet · pilih gerak kedua magnet · ketuk lintasan yang tepat · salah mengurangi 15 poin',en:'Tap what the magnet pulls · choose how the magnets move · tap the right track · a mistake costs 15 points'},
    build(G,R){
      const U=T.lab(R);U.view(3.9,0.7,2.2);
      G.say(L('Bu Guru: "Gaya tidak terlihat, tetapi kita bisa melihat akibatnya. Ayo kita coba!"','Teacher: "You cannot see a force, but you can see what it does. Let us try it!"'));
      G.task('magnet',L('Cari 4 benda yang ditarik magnet','Find 4 things a magnet pulls'),4,20);
      G.task('kutub',L('Tebak 4 pasang kutub','Guess 4 pairs of poles'),4,20);
      G.task('gesek',L('Pecahkan 3 adu mobil','Solve 3 car races'),3,30);
      const card=U.card('');let phase='',n=0;const stuff=[],keep=o=>{stuff.push(o);return o;},clear=()=>stuff.splice(0).forEach(o=>{if(o.el)o.remove();else gone(U,o);});
      const me=player(U,-4.1,-1.5,0.6);kid(U,'guruP',4.2,-1.7,-0.7);
      /* part 1 */
      const NB={paku:L('Paku','Nails'),klip:L('Klip kertas','Paper clip'),baut:L('Baut baja','Steel bolt'),gunting:L('Gunting','Scissors'),kaleng:L('Kaleng baja','Steel can'),penghapus:L('Karet penghapus','Rubber'),kelereng:L('Kelereng kaca','Glass marbles'),sendok:L('Sendok plastik','Plastic spoon'),buku:L('Buku tulis','Notebook'),daun:L('Daun','Leaf')};
      const mg=put(U,horseshoe(),0,1.5,-1.6);let fly=false;U.tick((dt,t)=>{if(!fly&&mg.visible)mg.position.y=1.5+Math.sin(t*2)*0.06;});
      function p1(){phase='magnet';const tall=K.camera.aspect<0.9; // an upright phone: three in a row, so that the names fit
        gaya.benda().forEach((id,i)=>{const g=keep(tall?put(U,new THREE.Group(),-2.45+(i%3)*2.45+(i>5?1.22:0),0.02,-0.1+Math.floor(i/3)*1.75):put(U,new THREE.Group(),-3.1+(i%4)*2.07,0.02,i<4?0.1:1.95));ITEM[id](g);g.scale.setScalar(1.2);touch(g,[1.3,0.9,1.05],[0,0.35,0]);
          const tg=keep(U.tag(g,NB[id],{dy:!tall&&i%2?-0.3:-0.05,below:true,color:CO}));g.userData.tap=()=>tapM(id,g,tg);});
        card.title(L('Percobaan magnet','Magnet test'));card.set(para(L('Ketuk 4 benda yang bisa ditarik magnet.','Tap the 4 things that a magnet can pull.')));card.fold(false);}
      function tapM(id,g,tg){if(!G.running||phase!=='magnet'||fly||g.userData.set)return;const p=g.position,v=V(p.x,1.3,p.z);if(!gaya.TARIK.includes(id)){U.wrong(G,15,v);G.say(magnet()[0]);U.hop(g,0.08,240);return;}
        fly=true;g.userData.set=true;tg.remove();const home=v3(0,1.5,-1.6),a=mg.position.clone(),b=v3(p.x,1.35,p.z),y0=p.y,d=v3(-1.5+n*1.0,0.82,-3.2);n++;
        K.tween(450,k=>mg.position.lerpVectors(a,b,k)).then(()=>K.tween(260,k=>{p.y=y0+(0.78-y0)*k;})).then(()=>{K.sfx('drop');if(U.alive())G.done('magnet',v);const c=p.clone(),e=v3(d.x,1.4,d.z);return K.tween(550,k=>{mg.position.lerpVectors(b,e,k);p.lerpVectors(c,d,k);g.scale.setScalar(1.2-0.35*k);});})
          .then(()=>{const e=mg.position.clone();return K.tween(350,k=>mg.position.lerpVectors(e,home,k));}).then(()=>{fly=false;if(U.alive()&&n===4&&phase==='magnet'){phase='';U.after(700,()=>{clear();mg.visible=false;n=0;q2.show();});}});}
      /* part 2: two bar magnets on little wheels; red is north, blue is south */
      const bar=(luar,dalam,s)=>{const g=put(U,new THREE.Group(),s*1.9,0,0.4);for(const [k,x] of [[dalam,-s*0.42],[luar,s*0.42]])box(0.84,0.42,0.55,k==='u'?m.red:m.blue,g,[x,0.42,0]);box(1.5,0.08,0.45,m.dark,g,[0,0.18,0]);for(const x of [-0.5,0.5])for(const z of [-0.24,0.24])part(cyl(0.13,0.08),m.grey,g,[x,0.13,z],[PI/2,0,0]);return [g,grp(g,-s*0.42,0.6,0)];};
      const NK={u:L('Kutub utara','North pole'),s:L('Kutub selatan','South pole')},HX={u:'#d7262e',s:'#2f6ea8'},TM=[L('Saling menarik','They pull together'),L('Saling menolak','They push apart')];let pair=null;
      const q2=quiz(U,G,card,{list:gaya.kutub().map(k=>({k,opsi:gaya.tarik(k)?TM:[TM[1],TM[0]]})),task:'kutub',basis:40,title:i=>L(`Kutub ${i+1} dari 4`,`Poles ${i+1} of 4`),hint:()=>magnet()[1],
        body:()=>para(L('Dua magnet ini didekatkan. Apa yang terjadi?','These two magnets come close. What happens?'),'margin:0'),
        show:({k:[a,b]})=>{clear();const o={u:'s',s:'u'},[g1,e1]=bar(o[a],a,-1),[g2,e2]=bar(o[b],b,1);keep(g1);keep(g2);keep(U.tag(e1,NK[a],{dy:0.62,color:HX[a]}));keep(U.tag(e2,NK[b],{dy:0.3,color:HX[b]}));pair=[g1,g2];K.tween(500,k=>{g1.position.x=-1.9+0.45*k;g2.position.x=1.9-0.45*k;});},
        right:({k})=>{const [g1,g2]=pair,ya=gaya.tarik(k),to=ya?0.86:2.6,x=1.45;K.tween(ya?380:700,h=>{g1.position.x=-x-(to-x)*h;g2.position.x=x+(to-x)*h;}).then(()=>{if(ya)K.sfx('drop');});},pos:()=>V(0,1.6,0.4),gap:1800,next:()=>{n=0;p3();}});
      /* part 3: three tracks side by side */
      const NA={es:L('Es licin','Slippery ice'),ubin:L('Ubin halus','Smooth tiles'),karpet:L('Karpet tebal','Thick carpet'),pasir:L('Pasir kasar','Rough sand')};
      const tex=(draw,r=0.95)=>new THREE.MeshStandardMaterial({map:K.canvasTex(512,96,draw),roughness:r,envMapIntensity:0.4}),speck=(a,b,c,k)=>tex(x=>{x.fillStyle=a;x.fillRect(0,0,512,96);for(let i=0;i<k;i++){x.fillStyle=i%2?b:c;x.fillRect((i*71)%512,(i*37)%96,i%3+3,i%2+3);}});
      const MA={es:M(0xc9edfb,{rough:0.1}),ubin:tex(x=>{for(let i=0;i<11;i++)for(let j=0;j<2;j++){x.fillStyle=(i+j)%2?'#f2ede2':'#d9cfbb';x.fillRect(i*48,j*48,48,48);}},0.5),karpet:speck('#b04a5a','#9a3c4c','#c4606f',900),pasir:speck('#dcb878','#c49b5a','#ecd09a',1100)};
      const ls=gaya.lintasan(),Z=[-1.15,0.3,1.75];let cars=[];
      function p3(){clear();phase='gesek';const q=ls[n];card.title(L(`Adu mobil ${n+1} dari 3`,`Car race ${n+1} of 3`));card.set(para(L('Semua mobil didorong sama kuat.','All the cars get the same push.'))+strong(q.tanya==='jauh'?L('Di alas mana mobil meluncur paling jauh? Ketuk!','On which surface does the car roll the farthest? Tap it!'):L('Di alas mana mobil paling cepat berhenti? Ketuk!','On which surface does the car stop first? Tap it!')));card.fold(false);
        cars=q.alas.map((a,i)=>{const g=keep(put(U,new THREE.Group(),0,0,Z[i]));box(7.6,0.07,1.12,MA[a],g,[0,0.035,0]);box(0.08,0.02,1.12,m.red,g,[-2.65,0.075,0],null,false);const c=grp(g,-3.15,0.07,0);c.add(car([m.red,m.blue,m.green][i]));keep(U.tag(grp(g,2.6,0,0.2),NA[a],{dy:0.35,color:CO}));touch(g,[7.6,0.7,1.3],[0,0.3,0]);g.userData.tap=()=>race(a,i);return [a,c];});}
      function race(a,i){if(!G.running||phase!=='gesek')return;const v=V(0,1.1,Z[i]);if(a!==gaya.menang(ls[n])){U.wrong(G,15,v);G.say(magnet()[2]);return;}
        phase='';K.sfx('pick');cars.forEach(([b,c])=>K.tween(900+gaya.JAUH[b]*180,k=>{c.position.x=-3.15+gaya.JAUH[b]*k;}));U.after(1300,()=>G.done('gesek',v));n++;U.after(3200,()=>{if(n<3)p3();else wave(U,me);});}
      p1();
    }
  },
  /* ---- light and shadow ---- */
  {
    id:'gay2',unit:'u14',no:32,says:senter,
    title:{id:'Cahaya dan Bayangan',en:'Light and Shadow'},color:CO,shade:SH,icon:'star',
    blurb:{id:'Di ruang gelap: sinari benda dengan senter, putar cermin, dan atur besar bayangan',en:'In a dark room: shine a torch on things, turn mirrors and change the size of shadows'},time:240,max:520,
    goal:{id:'Nyalakan sentermu! Cari tahu benda apa yang bisa ditembus cahaya, pantulkan sinar dengan cermin sampai ke bintang, lalu atur besar bayangan.',
          en:'Switch on your torch! Find out what light can pass through, bounce a ray off mirrors to reach the star, then change the size of a shadow.'},
    how:{id:'Pilih seberapa banyak cahaya yang lewat · ketuk cermin untuk memutarnya · geser benda sampai bayangannya pas · salah mengurangi 15 poin',en:'Choose how much light gets through · tap a mirror to turn it · move the shape until the shadow fits · a mistake costs 15 points'},
    build(G,R){
      const U=T.begin(R,0x232a4a),W=U.W,lying=K.camera.aspect>=0.9;K.view.phi=1.1;U.view(3.7,0.4,2.2);
      G.say(L('Pak Guru: "Cahaya merambat lurus. Kalau terhalang, terbentuklah bayangan!"','Teacher: "Light travels in straight lines. When something is in the way, there is a shadow!"'));
      G.task('tembus',L('Sinari 5 benda','Shine on 5 things'),5,20);
      G.task('cermin',L('Arahkan 3 sinar','Guide 3 rays'),3,50);
      G.task('bayang',L('Buat 3 bayangan yang pas','Make 3 shadows that fit'),3,30);
      T.ground(W,40,14,x=>{x.fillStyle='#4a5480';x.fillRect(0,0,256,256);x.fillStyle='#424b74';x.fillRect(0,0,128,128);x.fillRect(128,128,128,128);});
      const card=U.card('');let phase='',n=0;
      // seen a little from the side the light on its way is easier to follow; on an upright phone also closer
      const R0=K.view.r,X0=K.view.tgt.x,kam=gelap=>{const v=K.view;v.theta=gelap?0.34:0;v.phi=gelap?1.1:lying?0.68:0.5;v.r=R0*(lying?1:gelap?0.78:0.94);v.tgt.x=X0+(lying?0:gelap?0.3:-0.3);v.tgt.y=gelap&&!lying?0.2:0.5;};kam(true);
      // the torch stands in front, the screen at the back
      const LZ=2.35,SZ=-2.6,dark=put(U,new THREE.Group(),0,0,0);box(4.9,2.9,0.1,M(0xf2f0e6),dark,[0,1.5,SZ-0.06]);box(5.1,0.12,0.16,m.woodD,dark,[0,2.98,SZ-0.06]);for(const s of [-1,1])box(0.12,3.0,0.16,m.woodD,dark,[s*2.5,1.5,SZ-0.06]);
      const tc=grp(dark,0,0.3,LZ+0.15);part(cyl(0.11,0.5),m.dark,tc,[0,0,0.3],[PI/2,0,0]);part(cyl(0.2,0.12),m.red,tc,[0,0,-0.02],[PI/2,0,0]);part(cyl(0.18,0.02),glow(0xfff3b0),tc,[0,0,-0.1],[PI/2,0,0],false);box(0.5,0.1,0.5,m.woodD,tc,[0,-0.24,0.2]);
      const ray=(z0,r0,z1,r1,y0,y1,o)=>{const l=Math.hypot(z1-z0,y1-y0),c=no(part(new THREE.CylinderGeometry(r1,r0,l,32,1,true),glow(0xfff0a0,o),dark,[0,(y0+y1)/2,(z0+z1)/2],null,false));c.quaternion.setFromUnitVectors(v3(0,1,0),v3(0,y1-y0,z1-z0).normalize());return c;};
      const OZ=0.4,OY=0.75,YL=0.3,big=z=>(LZ-SZ)/(LZ-z),f=big(OZ),SY=YL+(OY-YL)*f;
      const r1=ray(LZ,0.16,OZ-0.1,0.42,YL,OY,0.2),r2=ray(OZ,0.42,SZ+0.02,0.42*f,OY,SY,0.2),spot=no(part(new THREE.CircleGeometry(0.42*f,40),glow(0xfff0a0,0.9),dark,[0,SY,SZ+0.01],null,false));
      const pole=grp(dark,0,0,OZ);part(cyl(0.4,0.08),m.woodD,pole,[0,0.04,0]);part(cyl(0.05,0.3),m.woodD,pole,[0,0.2,0]);
      const beam=k=>{r2.visible=spot.visible=k!=='tidak'&&k!=='?';r2.material.opacity=k==='semua'?0.24:0.1;spot.material.opacity=k==='semua'?0.95:0.4;};
      /* part 1 */
      const NB={kaca:L('Kaca bening','Clear glass'),air:L('Segelas air jernih','A glass of clear water'),minyak:L('Kertas minyak','Greaseproof paper'),kabut:L('Plastik buram','Frosted plastic'),buku:L('Buku tebal','Thick book'),kayu:L('Papan kayu','Wooden board'),kaleng:L('Kaleng susu','Milk tin')};
      const BD={kaca:g=>{box(0.95,0.95,0.04,m.glass,g);for(const s of [-1,1]){box(0.05,1.0,0.07,m.frame,g,[s*0.48,0,0]);box(1.0,0.05,0.07,m.frame,g,[0,s*0.48,0]);}},air:g=>{part(cyl(0.34,0.85,0.28,30),m.glass,g);part(cyl(0.31,0.62,0.27,30),m.aqua,g,[0,-0.1,0],null,false);},
        minyak:g=>{box(0.95,0.95,0.03,M(0xf0dfb0,{opacity:0.8}),g);for(const s of [-1,1])box(1.0,0.05,0.07,m.wood,g,[0,s*0.48,0]);},kabut:g=>box(0.95,0.95,0.06,M(0xd5dde6,{opacity:0.82}),g),
        buku:g=>{box(0.7,0.95,0.2,m.blue,g);box(0.66,0.9,0.15,m.white,g,[0.03,0,0],null,false);},kayu:g=>{box(0.95,0.95,0.08,m.wood,g);for(const y of [-0.24,0,0.24])box(0.95,0.015,0.085,m.woodD,g,[0,y,0],null,false);},kaleng:g=>{part(cyl(0.36,0.85),steel,g);part(cyl(0.365,0.5),m.orange,g,null,null,false);}};
      const CH={semua:L('Hampir semua cahaya lewat','Almost all the light gets through'),sebagian:L('Hanya sebagian cahaya lewat','Only some of the light gets through'),tidak:L('Cahaya tidak bisa lewat','No light gets through')};
      let now=null,nt=null;
      const q1=quiz(U,G,card,{list:gaya.tembus().map(q=>({id:q.id,opsi:q.opsi.map(x=>CH[x])})),task:'tembus',title:i=>L(`Percobaan ${i+1} dari 5`,`Test ${i+1} of 5`),hint:()=>senter()[0],body:()=>para(L('Benda ini disinari senter. Apa yang akan terlihat di layar?','The torch shines on this. What will you see on the screen?'),'margin:0'),
        show:q=>{if(now){gone(U,now);nt.remove();}beam('?');now=put(U,new THREE.Group(),0,OY,OZ);BD[q.id](now);nt=U.tag(now,NB[q.id],{dy:-0.5,below:true,color:CO});const o=now;K.tween(350,k=>o.scale.setScalar(0.05+0.95*k));},
        right:q=>beam(gaya.TEMBUS[q.id]),pos:()=>V(0,2,OZ),gap:2100,next:()=>{gone(U,now);nt.remove();dark.visible=false;n=0;p2();}});
      /* part 2: mirrors on a board; tap one to turn it */
      const S=1.14,X=c=>-2.28+c*S,Zr=r=>-1.75+r*S,bd=put(U,new THREE.Group(),0,0,0);bd.visible=false;
      const A=M(0xdfe5f2),B=M(0xc9d2e6);for(let c=0;c<5;c++)for(let r=0;r<4;r++)box(S-0.05,0.05,S-0.05,(c+r)%2?A:B,bd,[X(c),0.025,Zr(r)],null,false);
      const src=grp(bd,X(-1),0.42,0);part(cyl(0.11,0.5),m.dark,src,[-0.3,0,0],[0,0,PI/2]);part(cyl(0.2,0.12),m.red,src,[0.02,0,0],[0,0,PI/2]);box(0.6,0.24,0.35,m.woodD,src,[-0.15,-0.28,0]);
      const st=grp(bd,0,0.45,0),sm=M(0x9aa3ab);part(new THREE.ExtrudeGeometry(outline('bintang',0.66),{depth:0.1,bevelEnabled:false}),sm,st,[0,0,-0.05]);st.rotation.x=-0.75;U.tick((dt,t)=>{st.rotation.y=Math.sin(t*2)*0.5;});
      const ps=[2,3,4].map(gaya.cermin),beamM=glow(0xffdf4a),hot=[];let p=null,arah=null,mir=[],flash=-1,turning=false;
      function trace(){hot.splice(0).forEach(o=>bd.remove(o));const r=gaya.sinar(p,arah),pt=[[X(-1)+0.08,Zr(p.baris)],...r.sel.map(([c,q])=>[X(c),Zr(q)])];if(!r.kena){const [c,q]=r.sel[r.sel.length-1];pt.push([X(c)+r.keluar[0]*S*0.5,Zr(q)+r.keluar[1]*S*0.5]);}
        for(let i=1;i<pt.length;i++){const [a,b]=pt[i-1],[c,d]=pt[i];hot.push(no(box(Math.abs(c-a)+0.07,0.07,Math.abs(d-b)+0.07,beamM,bd,[(a+c)/2,0.42,(b+d)/2],null,false)));}sm.color.setHex(r.kena?0xffd23a:0x9aa3ab);return r.kena;}
      function p2(){phase='cermin';bd.visible=true;kam(false);mir.forEach(o=>gone(U,o));p=ps[n];arah=p.awal.slice();flash=-1;src.position.z=Zr(p.baris);st.position.x=X(p.bintang[0]);st.position.z=Zr(p.bintang[1]);
        mir=p.cermin.map(([c,r],i)=>{const g=put(U,new THREE.Group(),X(c),0.05,Zr(r)),q=grp(g),mt=M(0xbfe6f7,{rough:0.1});part(cyl(0.3,0.08),m.dark,g,[0,0.04,0]);box(0.95,0.6,0.07,m.woodD,q,[0,0.38,0]);box(0.86,0.5,0.09,mt,q,[0,0.38,0],null,false);q.rotation.y=(arah[i]?-1:1)*PI/4;touch(g,[1.12,0.55,1.12],[0,0.25,0]);g.userData.q=q;g.userData.mt=mt;g.userData.tap=()=>turn(i);return g;});
        trace();card.title(L(`Sinar ${n+1} dari 3`,`Ray ${n+1} of 3`));card.set(para(L('Ketuk cermin untuk memutarnya. Pantulkan sinar sampai mengenai bintang!','Tap a mirror to turn it. Bounce the ray until it hits the star!'))+`<div class="opts"><button type="button" data-h="1">${esc(L('Petunjuk (−15)','Hint (−15)'))}</button></div>`);card.fold(false);}
      U.tick((dt,t)=>mir.forEach((g,i)=>g.userData.mt.emissive.setHex(i===flash&&Math.sin(t*8)>0?0xd8a000:0)));
      function turn(i){if(!G.running||phase!=='cermin'||turning)return;turning=true;flash=-1;K.sfx('pick');const q=mir[i].userData.q,a=q.rotation.y;arah[i]=1-arah[i];const b=(arah[i]?-1:1)*PI/4;K.tween(220,k=>{q.rotation.y=a+(b-a)*k;}).then(()=>{turning=false;if(!U.alive()||!trace())return;
        phase='';G.done('cermin',V(st.position.x,1.2,st.position.z));n++;U.after(1900,()=>{if(n<3)p2();else{n=0;mir.forEach(o=>gone(U,o));mir=[];bd.visible=false;p3();}});});}
      /* part 3: move the shape between the torch and the screen */
      const H=0.5,YO=0.5,PZ=i=>1.3-i*0.6,sizeY=k=>YL+(YO-YL)*k,by=gaya.bayang();let at=0,shp=null,shd=null,out=null,moving=false;
      const line=(b,s)=>{const a=BENTUK[b](),g=grp();a.forEach((q,i)=>{const w=a[(i+1)%a.length],dx=(w[0]-q[0])*s,dy=(w[1]-q[1])*s;no(box(Math.hypot(dx,dy)+0.04,0.05,0.02,m.red,g,[(q[0]+w[0])*s/2,(q[1]+w[1])*s/2,0],[0,0,Math.atan2(dy,dx)],false));});return g;};
      const cast=z=>{const k=big(z);shp.position.z=z;shd.scale.setScalar(H*k);shd.position.y=sizeY(k);};
      function p3(){phase='bayang';dark.visible=true;kam(true);pole.visible=r1.visible=r2.visible=false;spot.visible=true;spot.material.opacity=0.75;spot.position.y=1.5;spot.scale.set(2.35/(0.42*f),1.38/(0.42*f),1);
        const q=by[n];[shp,shd,out].forEach(o=>o&&gone(U,o));at=q.awal;shp=put(U,new THREE.Group(),0,YO,PZ(at));const o=new THREE.Mesh(new THREE.ShapeGeometry(outline(q.bentuk)),new THREE.MeshStandardMaterial({color:0x9b6fd0,side:THREE.DoubleSide,roughness:0.9}));o.scale.setScalar(H);shp.add(o);box(0.035,0.25,0.035,m.woodD,shp,[0,-0.35,0]);part(cyl(0.2,0.05),m.woodD,shp,[0,-0.475,0]);
        shd=put(U,new THREE.Mesh(new THREE.ShapeGeometry(outline(q.bentuk)),glow(0x20243a)),0,1,SZ+0.03);cast(PZ(at));const k=big(PZ(q.tuju));out=put(U,line(q.bentuk,H*k),0,sizeY(k),SZ+0.06);
        card.title(L(`Bayangan ${n+1} dari 3`,`Shadow ${n+1} of 3`));draw3();card.fold(false);}
      const draw3=()=>card.set(para(L('Buat bayangannya sebesar garis merah.','Make the shadow as big as the red outline.'))+`<div class="opts"><button type="button" data-g="-1"${at===0?' disabled':''}>${esc(L('Dekatkan ke senter','Closer to the torch'))}</button><button type="button" data-g="1"${at===gaya.TEMPAT-1?' disabled':''}>${esc(L('Jauhkan dari senter','Away from the torch'))}</button><button type="button" data-ok="1" style="flex-basis:100%;background:#2f9e5b;box-shadow:0 3px 0 #21703f">${esc(L('Sudah pas','That is right'))}</button></div>`);
      card.on(b=>{const d=b.dataset;if(!G.running)return;
        if(phase==='cermin'&&d.h&&flash<0&&!turning){U.wrong(G,15,V(0,1.6,0));flash=Math.max(0,arah.findIndex((v,i)=>v!==p.benar[i]));G.say(senter()[1]);return;}
        if(phase!=='bayang'||moving)return;
        if(d.g){const a=PZ(at);at+=+d.g;draw3();moving=true;K.sfx('pick');K.tween(300,k=>cast(a+(PZ(at)-a)*k)).then(()=>{moving=false;});return;}
        if(d.ok){const v=V(0,2.2,SZ);if(at!==by[n].tuju){U.wrong(G,15,v);G.say(senter()[2]);return;}phase='';G.done('bayang',v);n++;U.after(1700,()=>{if(n<3)p3();});}});
      q1.show();
    }
  },
  /* ---- sound ---- */
  {
    id:'gay3',unit:'u14',no:33,says:bunyi,
    title:{id:'Detektif Bunyi',en:'Sound Detective'},color:CO,shade:SH,icon:'sound',
    blurb:{id:'Di ruang keluarga: cari yang bergetar, urutkan bunyi pelan sampai keras, dan redam bunyi alarm',en:'In the living room: find what vibrates, sort sounds from soft to loud and quieten an alarm clock'},time:210,max:465,
    goal:{id:'Pasang telingamu! Cari bagian yang bergetar, urutkan bunyi dari yang pelan ke yang keras, redam bunyi alarm, lalu selidiki cara bunyi merambat.',
          en:'Open your ears! Find the part that vibrates, sort sounds from soft to loud, quieten the alarm clock, then find out how sound travels.'},
    how:{id:'Pilih bagian yang bergetar · ketuk sumber bunyi sesuai urutan · ketuk benda yang meredam bunyi · salah mengurangi 15 poin',en:'Choose the part that vibrates · tap what makes the sounds in order · tap what soaks up sound · a mistake costs 15 points'},
    build(G,R){
      const U=T.keluarga(R);U.view(3.6,0.7,2.2);
      G.say(L('Bu Guru: "Semua bunyi berasal dari benda yang bergetar. Coba pegang lehermu saat berbicara!"','Teacher: "All sound comes from something that vibrates. Touch your throat while you talk!"'));
      G.task('getar',L('Cari 4 bagian yang bergetar','Find 4 parts that vibrate'),4,20);
      G.task('keras',L('Urutkan 5 bunyi','Sort 5 sounds'),5,16);
      G.task('redam',L('Redam alarm dengan 3 benda','Quieten the alarm with 3 things'),3,20);
      G.task('rambat',L('Jawab 4 teka-teki bunyi','Solve 4 sound puzzles'),4,20);
      const card=U.card('');let phase='',n=0;player(U,-3.3,-1.2,0.5);kid(U,'guruP',3.5,-1.4,-0.6);
      /* part 1 */
      const NB={ujung:L('Ujung penggarisnya','The end of the ruler'),meja:L('Kaki mejanya','The legs of the table'),jepit:L('Penjepitnya','The clamp'),sayap:L('Sayapnya','The wings'),sengat:L('Sengatnya','The sting'),belang:L('Belangnya','The stripes'),badan:L('Badan belnya','The body of the bell'),tiang:L('Tiangnya','The posts'),balok:L('Balok di atasnya','The beam above it'),pita:L('Pita suara di tenggorokan','The vocal cords in the throat'),gigi:L('Gigi','The teeth'),telinga:L('Telinga','The ears')};
      const NQ={penggaris:L('Penggaris dijepit di meja lalu dijentik. Bagian mana yang bergetar dan berbunyi?','A ruler is clamped to a table and flicked. Which part vibrates and makes the sound?'),lebah:L('Lebah terbang sambil berdengung. Bagian mana yang bergetar dan berbunyi?','A bee buzzes while it flies. Which part vibrates and makes the sound?'),bel:L('Bel sekolah dipukul. Bagian mana yang bergetar dan berbunyi?','The school bell is struck. Which part vibrates and makes the sound?'),suara:L('Kita sedang berbicara. Bagian tubuh mana yang bergetar?','We are talking. Which part of the body vibrates?')};
      const lonceng=(g,p=g)=>{part(K.lathe([[0,1.25],[0.12,1.22],[0.28,0.95],[0.36,0.55],[0.5,0.35],[0.5,0.3],[0,0.3]],36),m.gold,p);part(ball(0.1),m.dark,p,[0,0.27,0]);box(1.5,0.1,0.12,m.woodD,g,[0,1.35,0]);for(const s of [-1,1])box(0.1,1.4,0.12,m.woodD,g,[s*0.7,0.7,0]);};
      const ombak=(g,x,y,z)=>{const s=grp(g,x,y,z);for(let i=0;i<3;i++)part(new THREE.TorusGeometry(0.16+i*0.14,0.018,8,26,PI*0.6),glow(0xffc04d,0.85),s,[i*0.06,0,0],[0,0,-PI*0.3],false);return s;};
      const SUMBER={
        penggaris(g){box(1.0,0.1,0.8,m.wood,g,[-0.45,0.75,0]);for(const x of [-0.85,-0.05])for(const z of [-0.3,0.3])box(0.08,0.72,0.08,m.woodD,g,[x,0.36,z]);const r=grp(g);box(1.35,0.035,0.2,m.yellow,r,[0.2,0.82,0]);for(let i=0;i<9;i++)box(0.015,0.01,i%2?0.07:0.11,m.dark,r,[-0.35+i*0.14,0.842,0.04],null,false);box(0.2,0.13,0.34,m.red,g,[-0.2,0.88,0]);g.userData.v=r;g.userData.ax='y';g.userData.bunyi=()=>note(95,0,0.6,0.3,'triangle');},
        lebah(g){const b=grp(g,0,0.85,0);part(ell(0.42,0.28,0.28),m.yellow,b);for(const x of [-0.18,0.02,0.2])part(new THREE.TorusGeometry(0.262-Math.abs(x)*0.14,0.035,10,30),m.dark,b,[x,0,0],[0,PI/2,0],false);part(ball(0.2),m.dark,b,[0.46,0.05,0]);part(cone(0.05,0.16,12),m.dark,b,[-0.48,0,0],[0,0,PI/2]);for(const s of [-1,1])box(0.015,0.2,0.015,m.dark,b,[0.55,0.28,s*0.07],[s*0.3,0,-0.4],false);const w=grp(b);for(const s of [-1,1])part(ell(0.17,0.02,0.34),M(0xe4f4fb,{opacity:0.75}),w,[-0.02,0.34,s*0.28],[s*-0.45,0,0]);part(cyl(0.02,0.5),m.metal,g,[0,0.32,0]);g.rotation.y=-0.5;g.userData.v=w;g.userData.ax='y';g.userData.bunyi=()=>note(210,0,0.7,0.07,'sawtooth');},
        bel(g){const s=grp(g);lonceng(g,s);g.userData.v=s;g.userData.ax='x';g.userData.bunyi=()=>note(620,0,1.1,0.25);},
        suara(g){const c=K.makeChar('murJ2','diri');g.add(c);c.scale.multiplyScalar(1.15);K.snapPose(c);g.userData.v=ombak(g,0.42,0.95,0.25);g.userData.ax='x';g.userData.bunyi=()=>note(240,0,0.35,0.16,'triangle');}
      };
      let now=null,shake=0;U.tick((dt,t)=>{shake=Math.max(0,shake-dt);const u=now&&now.userData;if(u&&u.v)u.v.position[u.ax]=shake>0?Math.sin(t*70)*0.02:0;});
      const q1=quiz(U,G,card,{list:gaya.getar().map(q=>({id:q.id,opsi:q.opsi.map(x=>NB[x])})),task:'getar',title:i=>L(`Bunyi ${i+1} dari 4`,`Sound ${i+1} of 4`),hint:()=>bunyi()[0],body:q=>para(NQ[q.id],'margin:0'),
        show:q=>{if(now)gone(U,now);now=put(U,new THREE.Group(),0,0.05,0.7);part(cyl(0.95,0.06,0.95,40),m.white,now,[0,-0.02,0]);SUMBER[q.id](now);now.scale.setScalar(1.35);now.userData.bunyi();shake=0.7;touch(now,[2.2,2,1.4],[0,0.9,0]);now.userData.tap=()=>{shake=0.8;now.userData.bunyi();};},
        right:()=>{shake=1.2;now.userData.bunyi();},pos:()=>V(0,2.1,0.7),gap:1700,next:()=>{gone(U,now);now=null;p2();}});
      /* part 2: from soft to loud */
      const NK={daun:L('Daun berdesir','Rustling leaves'),bicara:L('Orang berbicara','People talking'),debu:L('Penyedot debu','Vacuum cleaner'),ambulans:L('Sirene ambulans','Ambulance siren'),pesawat:L('Pesawat lepas landas','Plane taking off')};
      const BK={daun(g){for(const [x,z,r,s] of [[-0.25,0.1,0.4,1],[0.22,0.2,-0.7,0.9],[0,-0.22,1.6,1.05]]){const p=grp(g,x,0.06,z,r);part(ell(0.15*s,0.03,0.28*s),m.leaf,p);box(0.02,0.02,0.6*s,T.mat.leaf2,p,[0,0.03,0.03],null,false);}},
        bicara(g){for(const [id,x,r] of [['murJ2',-0.34,0.9],['murJ',0.34,-0.9]]){const c=K.makeChar(id,'diri');c.position.x=x;c.rotation.y=r;g.add(c);c.scale.multiplyScalar(0.75);K.snapPose(c);}},
        debu(g){part(ell(0.34,0.24,0.25),m.red,g,[-0.2,0.28,0]);for(const s of [-1,1])part(cyl(0.14,0.06),m.dark,g,[-0.32,0.14,s*0.24],[PI/2,0,0]);part(new THREE.TorusGeometry(0.3,0.04,10,24,PI),m.dark,g,[0.25,0.42,0]);box(0.05,0.55,0.05,m.grey,g,[0.55,0.2,0]);box(0.3,0.08,0.4,m.dark,g,[0.6,0.04,0]);},
        ambulans(g){box(1.0,0.5,0.5,m.white,g,[-0.06,0.42,0]);box(0.28,0.32,0.5,m.white,g,[0.54,0.32,0]);box(0.02,0.16,0.4,m.glass,g,[0.685,0.38,0],null,false);box(1.02,0.08,0.51,m.red,g,[-0.06,0.34,0],null,false);box(0.2,0.07,0.515,m.red,g,[-0.2,0.52,0],null,false);box(0.07,0.2,0.515,m.red,g,[-0.2,0.52,0],null,false);box(0.22,0.1,0.3,m.blue,g,[0.2,0.72,0]);for(const x of [-0.35,0.42])for(const z of [-0.24,0.24])part(cyl(0.13,0.08),m.dark,g,[x,0.13,z],[PI/2,0,0]);},
        pesawat(g){const p=grp(g,0,0.5,0);p.rotation.z=0.25;part(ell(0.72,0.14,0.14),m.white,p);part(ell(0.2,0.025,0.62),m.blue,p,[-0.05,-0.02,0]);part(ell(0.1,0.02,0.25),m.blue,p,[-0.6,0.04,0]);box(0.18,0.28,0.03,m.blue,p,[-0.6,0.18,0],[0,0,0.3]);for(const s of [-1,1])part(ell(0.13,0.06,0.06),m.grey,p,[0.04,-0.09,s*0.28]);}};
      const tall=K.camera.aspect<0.9,bars=[];let k=0;
      function p2(){phase='keras';k=0;card.title(L('Dari bunyi pelan ke bunyi keras','From soft sounds to loud sounds'));card.set(para(L('Ketuk kelimanya berurutan, mulai dari yang paling pelan.','Tap all five in order, starting with the softest one.')));card.fold(false);
        gaya.acak().forEach((id,i)=>{const g=put(U,new THREE.Group(),...(tall?[i<3?-2.35+i*2.35:-1.35+(i-3)*2.7,0.03,[0.45,-0.35,0.45,2.65,2.65][i]]:[-3.1+i*1.55,0.03,0.1+(i%2)*1.35]));BK[id](g);g.rotation.y=-0.25;g.scale.setScalar(tall?1.3:1.05);touch(g,[tall?1.6:1.35,1.1,1.3],[0,0.45,0]);const tg=U.tag(grp(g,0,0,0.45),NK[id],{dy:0,below:true,color:CO});bars.push([g,tg]);
          g.userData.tap=()=>{if(!G.running||phase!=='keras'||g.userData.set)return;const p=g.position,v=V(p.x,1.5,p.z);if(gaya.KERAS[k]!==id){U.wrong(G,15,v);G.say(bunyi()[1]);U.hop(g,0.08,240);return;}
            g.userData.set=true;k++;G.done('keras',v);U.hop(g,0.35);meter(g,k);if(k===5){phase='';U.after(2600,()=>{bars.splice(0).forEach(([o,t])=>{gone(U,o);t.remove();});p3();});}};});}
      // bars that show how loud it is
      const MC=[0x3d9a62,0x8bbf3a,0xf3c33c,0xe98a2c,0xd7262e];
      function meter(g,n){const b=grp(g,0.05,1.2,0);b.scale.setScalar(1.25);b.rotation.y=-g.rotation.y;for(let i=0;i<n;i++)part(new THREE.BoxGeometry(0.13,0.12+i*0.09,0.08),glow(MC[i]),b,[-0.34+i*0.17,0.06+i*0.045,0],null,false);return b;}
      /* the alarm clock: cover it with soft things */
      const NR={bantal:L('Bantal','Pillow'),handuk:L('Handuk tebal','Thick towel'),busa:L('Busa','Foam'),kaca:L('Papan kaca','Glass board'),piring:L('Piring logam','Metal plate'),ubin:L('Ubin keramik','Ceramic tile')};
      const BR={bantal(g){part(ell(0.42,0.17,0.32),m.white,g,[0,0.18,0]);part(ell(0.43,0.05,0.33),m.blue,g,[0,0.18,0],null,false);},handuk(g){for(let i=0;i<3;i++)box(0.7,0.1,0.5,i%2?m.white:m.teal,g,[0,0.06+i*0.1,0]);part(cyl(0.15,0.5),m.teal,g,[0,0.43,0],[PI/2,0,0]);},busa(g){box(0.72,0.14,0.55,m.grey,g,[0,0.07,0]);for(let i=0;i<4;i++)for(let j=0;j<3;j++)part(cone(0.1,0.16,4),m.grey,g,[-0.27+i*0.18,0.2,-0.18+j*0.18],[0,PI/4,0]);},
        kaca(g){box(0.8,0.6,0.04,m.glass,g,[0,0.36,0]);for(const s of [-1,1])box(0.05,0.66,0.08,m.frame,g,[s*0.41,0.34,0]);box(0.86,0.05,0.08,m.frame,g,[0,0.03,0]);},piring(g){part(K.lathe([[0,0.03],[0.24,0.03],[0.42,0.13],[0.4,0.15],[0.23,0.06],[0,0.06]],40),steel,g);},ubin(g){box(0.68,0.07,0.68,m.white,g,[0,0.035,0]);box(0.3,0.072,0.3,m.teal,g,[0,0.036,0],[0,PI/4,0],false);}};
      let jam=null,ukur=null,kencang=0;U.tick((dt,t)=>{if(jam&&kencang)jam.userData.b.rotation.z=Math.sin(t*38)*0.035*kencang;});
      function level(){if(ukur)jam.remove(ukur);ukur=meter(jam,5-k);ukur.position.set(0,1.75,0);ukur.scale.setScalar(1.5);kencang=k===3?0:1-k*0.28;if(kencang)note(880,0,0.5,0.16*kencang);}
      function p3(){phase='redam';k=0;card.title(L('Alarm yang terlalu keras','The alarm is too loud'));card.set(para(L('Tutupi jam alarm dengan 3 benda yang bisa meredam bunyi.','Cover the alarm clock with 3 things that can soak up sound.')));card.fold(false);
        jam=put(U,new THREE.Group(),0,0,-1.5);box(1.7,0.12,1.0,m.wood,jam,[0,0.4,0]);for(const x of [-0.7,0.7])box(0.1,0.4,0.8,m.woodD,jam,[x,0.2,0]);const b=jam.userData.b=grp(jam,0,0.46,0);part(cyl(0.4,0.24),m.red,b,[0,0.5,0],[PI/2,0,0]);part(cyl(0.33,0.02),m.white,b,[0,0.5,0.125],[PI/2,0,0],false);box(0.04,0.22,0.02,m.dark,b,[0,0.59,0.145],null,false);box(0.17,0.04,0.02,m.dark,b,[0.07,0.5,0.145],null,false);for(const s of [-1,1]){part(ball(0.15),m.gold,b,[s*0.25,0.9,0]);box(0.07,0.2,0.07,m.dark,b,[s*0.25,0.08,0],[0,0,s*0.3]);}level();
        gaya.redam().forEach((id,i)=>{const g=put(U,new THREE.Group(),...(tall?[-2.3+(i%3)*2.3,0.03,i<3?0.5:2.4]:[-3.3+i*1.32,0.03,0.6+(i%2)*1.2]));BR[id](g);g.rotation.y=-0.2;g.scale.setScalar(tall?1.5:1.2);touch(g,[tall?1.4:1.05,0.9,1.1],[0,0.3,0]);const tg=U.tag(grp(g,0,0,0.45),NR[id],{dy:0,below:true,color:CO});bars.push([g,tg]);
          g.userData.tap=()=>{if(!G.running||phase!=='redam'||g.userData.set)return;const p=g.position,v=V(p.x,1.3,p.z);if(!gaya.EMPUK.includes(id)){U.wrong(G,15,v);G.say(bunyi()[2]);U.hop(g,0.08,240);return;}
            g.userData.set=true;tg.remove();const a=p.clone(),q=k++,e=v3([-0.62,0.62,0][q],q===2?1.5:0.5,[-1.2,-1.2,-1.5][q]);K.sfx('pick');K.tween(600,h=>{p.lerpVectors(a,e,h);p.y+=Math.sin(h*PI)*0.8;g.scale.setScalar((tall?1.5:1.2)*(1-0.15*h));}).then(()=>{if(U.alive())level();});G.done('redam',v);
            if(k===3){phase='';U.after(2600,()=>{bars.splice(0).forEach(([o,t])=>{gone(U,o);t.remove();});gone(U,jam);jam=null;q3.show();});}};});}
      /* part 4 */
      const RA={jauh:[L('Lonceng sekolah berbunyi. Apa yang terjadi kalau kamu berjalan menjauh?','The school bell is ringing. What happens when you walk away from it?'),L('Bunyinya makin pelan','It gets softer'),L('Bunyinya makin keras','It gets louder'),L('Bunyinya tetap sama','It stays the same')],
        gema:[L('Ruang kosong ini bergema. Apa yang paling baik untuk meredam bunyi?','This empty room echoes. What is best for soaking up the sound?'),L('Karpet dan gorden tebal','A carpet and thick curtains'),L('Cermin besar','A big mirror'),L('Lantai keramik','A tiled floor')],
        bulan:[L('Di Bulan tidak ada udara. Apa yang terdengar kalau astronaut bertepuk tangan di sana?','There is no air on the Moon. What can be heard when an astronaut claps there?'),L('Tidak terdengar apa-apa','Nothing at all'),L('Bunyi yang sangat keras','A very loud sound'),L('Gema yang panjang','A long echo')],
        kilat:[L('Kilat terlihat dulu, baru guntur terdengar. Mengapa?','We see the lightning first and hear the thunder later. Why?'),L('Cahaya lebih cepat daripada bunyi','Light is faster than sound'),L('Bunyi lebih cepat daripada cahaya','Sound is faster than light'),L('Guntur terjadi lebih lambat','The thunder happens later')],
        telinga:[L('Suara di earphone terlalu keras. Apa yang harus dilakukan?','The sound in your earphones is too loud. What should you do?'),L('Mengecilkan volumenya','Turn down the volume'),L('Menambah volumenya','Turn up the volume'),L('Membiarkannya seharian','Leave it like that all day')]};
      const BD={jauh(g){lonceng(g);},
        gema(g){box(1.9,0.05,1.5,m.white,g,[0,0.03,0]);box(1.9,1.2,0.06,m.grey,g,[0,0.6,-0.75]);for(const s of [-1,1])box(0.06,1.2,1.5,m.grey,g,[s*0.95,0.6,0]);},
        bulan(g){part(ball(0.75,30,20),M(0xcfcfca),g,[0,0.75,0]);for(const [x,y,z,r] of [[-0.5,0.75,0.5,0.2],[0.35,0.5,0.85,0.15],[0.1,1,0.25,0.24],[0.7,0.75,0.2,0.16],[-0.15,0.35,1,0.11],[-0.8,0.3,0.45,0.13],[0.75,0.1,0.7,0.1],[-0.3,1,-0.3,0.14]]){const d=v3(x,y,z).normalize(),o=part(cyl(r,0.03,r*1.15,26),M(0xb3b3ac),g,[d.x*0.742,0.75+d.y*0.742,d.z*0.742],null,false);o.quaternion.setFromUnitVectors(v3(0,1,0),d);}},
        kilat(g){for(const [x,y,r] of [[0,1.35,0.42],[-0.45,1.25,0.3],[0.45,1.28,0.32]])part(ell(r*1.1,r*0.8,r),M(0x78828f),g,[x,y,0]);for(const [x,y,r] of [[0.08,0.85,-0.45],[0,0.55,0.6],[0.06,0.22,-0.45]])box(0.13,0.45,0.05,glow(0xffe14d),g,[x,y,0.05],[0,0,r],false);},
        telinga(g){part(new THREE.TorusGeometry(0.5,0.06,12,36,PI),m.dark,g,[0,0.7,0]);for(const s of [-1,1]){part(cyl(0.24,0.2),m.red,g,[s*0.48,0.6,0],[0,0,PI/2]);part(cyl(0.2,0.1),m.dark,g,[s*0.36,0.6,0],[0,0,PI/2]);}}};
      const q3=quiz(U,G,card,{list:gaya.rambat().map(id=>({id,opsi:RA[id].slice(1)})),task:'rambat',title:i=>L(`Teka-teki ${i+1} dari 4`,`Puzzle ${i+1} of 4`),hint:()=>bunyi()[3],body:q=>para(RA[q.id][0],'margin:0'),
        show:q=>{if(now)gone(U,now);now=put(U,new THREE.Group(),0,0.04,0.6);BD[q.id](now);now.scale.setScalar(1.25);U.hop(now,0.15);},pos:()=>V(0,2.1,0.6),next:()=>{}});
      q1.show();
    }
  }]
});
})();
