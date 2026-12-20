/* Episode pack: Unit 9 "Bumi & Antariksa" (bum1-bum3): day and night, the planets, water and weather, a trip to the Moon.
   Needs tempat.js listed before it in index.json. Nothing in it belongs to one country: it is the same in every language.
   Everything is picked at random by K.bumi, plain data without 3D, checked by test/bumi.mjs. */
(function(){
const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};

const bumi={
  // quarter turns of the Earth: 0 faces the Sun, then evening, midnight, morning
  WAKTU:['siang','sore','malam','pagi'],
  // the order in which the four times are asked; never the time it already is
  putar(){for(;;){const a=shuffle([0,1,2,3]);if(a[0]!==0)return {mulai:0,tanya:a};}},
  PLANET:['merkurius','venus','bumi','mars','jupiter','saturnus','uranus','neptunus'], // from the Sun outwards
  ciri:()=>shuffle(bumi.PLANET).slice(0,4),
  AIR:['uap','awan','hujan','alir'], // in the order of the water cycle
  air:()=>bumi.AIR.map(id=>({id,opsi:[id,...shuffle(bumi.AIR.filter(x=>x!==id)).slice(0,2)]})),
  // weather: [what to do, what not to do, what not to do]
  CUACA:{cerah:['topi','jaket','bot'],hujan:['payung','jemur','layang'],petir:['masuk','pohon','layang'],salju:['jaket','tipis','laut'],angin:['layang','bot','laut']},
  cuaca:()=>shuffle(Object.keys(bumi.CUACA)).map(id=>({id,opsi:bumi.CUACA[id]})),
  suhu(){return shuffle([5,10,15,20,25,30,35]).slice(0,3).map(t=>({t,opsi:[t,...shuffle([t-10,t-5,t+5,t+10].filter(x=>x>=0&&x<=40)).slice(0,2)]}));},
  // where the Moon is: 0 between Sun and Earth, 1 in front, 2 behind the Earth, 3 at the back
  BULAN:{baru:[0],purnama:[2],separuh:[1,3],gmatahari:[0],gbulan:[2]},
  bulan:()=>[...shuffle(['baru','purnama','separuh']),...shuffle(['gmatahari','gbulan'])],
  BEKAL:['helm','oksigen','makanan','radio','baju'],BUKAN:['payung','layang','kipas'],
  bekal:()=>shuffle([...bumi.BEKAL,...bumi.BUKAN]),
  URUTAN:['baju','naik','sabuk','hitung','luncur'],
  urutan(){let a;do a=shuffle(bumi.URUTAN);while(a.every((x,i)=>x===bumi.URUTAN[i]));return a;}
};
K.bumi=bumi;
if(!K.kit||!K.tempat)return; // plain data only (tests)

const {m,PI,V}=K.kit,L=K.kit.L||((id)=>id),T=K.tempat,{box,part,ell,M}=K,esc=T.esc,X=T.mat;
const {put,grp,kid,me:player,wave,para,big,touch,cyl,ball,cone,quiz,gone}=T.alat;
const CO='#4a6fd8',SH='#2c4aa3',v3=(x,y,z)=>new THREE.Vector3(x,y,z);
const glow=(c,o=1)=>new THREE.MeshBasicMaterial({color:c,toneMapped:false,transparent:o<1,opacity:o,depthWrite:o===1});
const sunM=glow(0xffc83d),night=glow(0x060b24,0.62);

/* ---------- space: a dark sky with stars, no ground ---------- */
function antariksa(R){
  const U=T.begin(R,0x10173a),W=U.W,p=[];
  for(let i=0;i<420;i++){const a=Math.random()*PI*2,b=Math.random()*PI-PI/2,r=16+Math.random()*6;p.push(Math.cos(a)*Math.cos(b)*r,Math.sin(b)*r,Math.sin(a)*Math.cos(b)*r);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));const s=new THREE.Points(g,new THREE.PointsMaterial({color:0xffffff,size:0.09}));s.raycast=()=>{};W.add(s);U.tick((dt,t)=>{s.rotation.y=t*0.004;});
  return U;
}
function sun(U,x,y,z,r){const g=put(U,new THREE.Group(),x,y,z);part(ball(r,32,22),sunM,g,null,null,false);for(const [k,o] of [[1.14,0.22],[1.3,0.1]])part(ball(r*k,32,22),glow(0xffd76a,o),g,null,null,false);return g;}
// the side away from the Sun (which is at -x) lies in the dark
const shade=(g,r)=>part(new THREE.SphereGeometry(r*1.02,32,22,PI/2,PI),night,g,null,null,false);
const tex=draw=>{const t=K.canvasTex(512,256,x=>draw(x));return new THREE.MeshStandardMaterial({map:t,roughness:0.85,envMapIntensity:0.5});};
const blobs=(x,c,list)=>{x.fillStyle=c;for(const [a,b,w,h] of list){x.beginPath();x.ellipse(a,b,w,h,0.4,0,PI*2);x.fill();}};
const bands=list=>x=>{let y=0;for(const [c,h] of list){x.fillStyle=c;x.fillRect(0,y,512,h+1);y+=h;}};
const SKIN={
  merkurius:()=>tex(x=>{x.fillStyle='#a79c92';x.fillRect(0,0,512,256);blobs(x,'#8d8279',Array.from({length:26},(_,i)=>[(i*97)%512,30+(i*61)%200,8+i%9,7+i%7]));}),
  venus:()=>tex(bands([['#e9c98b',50],['#dcb26c',40],['#efd7a3',50],['#d9ab62',46],['#e9c98b',70]])),
  bumi:()=>tex(x=>{x.fillStyle='#2f7fd0';x.fillRect(0,0,512,256);blobs(x,'#4ea558',[[90,90,52,34],[120,165,26,44],[260,80,40,26],[275,150,32,46],[370,85,74,36],[430,175,30,20],[335,120,24,18]]);x.fillStyle='#f4f8fb';x.fillRect(0,0,512,16);x.fillRect(0,238,512,18);}),
  mars:()=>tex(x=>{x.fillStyle='#c9583a';x.fillRect(0,0,512,256);blobs(x,'#a8452d',[[90,120,60,20],[260,90,46,16],[400,150,70,24],[180,190,50,14]]);x.fillStyle='#f3e3da';x.fillRect(0,0,512,14);}),
  jupiter:()=>{const b=bands([['#d9b48a',34],['#b9805a',26],['#efdcc0',34],['#c48d62',30],['#f1e2ca',32],['#b9805a',28],['#dfbf97',80]]);return tex(x=>{b(x);blobs(x,'#b5452e',[[330,166,34,17]]);});},
  saturnus:()=>tex(bands([['#e8d3a0',60],['#d6ba7e',30],['#efe0b8',40],['#cfb070',30],['#e8d3a0',100]])),
  uranus:()=>tex(bands([['#9adfe4',90],['#86d2da',80],['#a9e7ea',90]])),
  neptunus:()=>tex(x=>{x.fillStyle='#3f63d8';x.fillRect(0,0,512,256);blobs(x,'#2f4db6',[[150,110,60,14],[360,150,50,12]]);blobs(x,'#8fa6f2',[[250,90,40,5],[80,170,36,5]]);})
};
const SIZE={merkurius:0.17,venus:0.25,bumi:0.26,mars:0.21,jupiter:0.4,saturnus:0.3,uranus:0.29,neptunus:0.28};
function planet(id,r=SIZE[id]){const g=grp(),b=part(ball(r,36,24),SKIN[id](),g);g.userData.b=b;
  if(id==='saturnus'){const q=new THREE.Mesh(new THREE.RingGeometry(r*1.25,r*1.75,56),new THREE.MeshStandardMaterial({color:0xd9c08a,side:THREE.DoubleSide,roughness:0.9}));q.rotation.x=-PI/2-0.4;q.rotation.y=0.12;g.add(q);}
  if(id==='uranus'){const q=new THREE.Mesh(new THREE.RingGeometry(r*1.35,r*1.42,56),new THREE.MeshBasicMaterial({color:0xd6f3f5,side:THREE.DoubleSide}));q.rotation.y=PI/2-0.35;g.add(q);}
  return g;}
const moon=r=>{const g=grp();part(ball(r,30,20),tex(x=>{x.fillStyle='#d7d7d2';x.fillRect(0,0,512,256);blobs(x,'#b3b3ad',Array.from({length:18},(_,i)=>[(i*83)%512,40+(i*47)%180,12+i%14,10+i%9]));}),g);return g;};

const langit=()=>[L('Belum pas. Rumah yang menghadap Matahari sedang siang, dan yang membelakangi sedang malam.','Not quite. The house that faces the Sun has day, the house that faces away has night.'),L('Belum tepat. Planet mana yang lebih dekat dengan Matahari?','Not quite. Which planet is closer to the Sun?'),L('Belum tepat. Baca lagi cirinya, lalu perhatikan ukuran, warna, dan letaknya.','Not quite. Read the clue again, then look at size, colour and place.')];
const cuaca=()=>[L('Belum tepat. Perhatikan ke mana airnya bergerak.','Not quite. Look where the water is going.'),L('Belum tepat. Pilih yang aman dan cocok dengan cuacanya.','Not quite. Choose what is safe and fits the weather.'),L('Belum tepat. Lihat garis yang sejajar dengan ujung cairan merah.','Not quite. Look at the line next to the top of the red liquid.')];
const misi=()=>[L('Belum tepat. Bayangkan garis lurus dari Matahari ke Bumi, lalu cari letak Bulan.','Not quite. Picture a straight line from the Sun to the Earth, then place the Moon.'),L('Di luar angkasa tidak ada udara, hujan, atau angin. Benda itu tidak berguna di sana.','There is no air, rain or wind in space. That thing is of no use there.'),L('Belum tepat. Apa yang harus dilakukan lebih dulu?','Not quite. What must be done first?')];

K.addPack({
  units:[{id:'u9',premium:true,title:{id:'Bumi & Antariksa',en:'Earth & Space'},color:CO,shade:SH}],
  episodes:[
  /* ---- the solar system ---- */
  {
    id:'bum1',unit:'u9',no:25,says:langit,
    title:{id:'Tata Surya',en:'The Solar System'},color:CO,shade:SH,icon:'star-round',
    blurb:{id:'Di luar angkasa: putar Bumi, susun delapan planet, dan tebak cirinya',en:'In space: turn the Earth, put eight planets in order and guess them by their clues'},time:210,max:400,
    goal:{id:'Selamat datang di luar angkasa! Putar Bumi supaya terjadi siang dan malam, susun planet dari yang terdekat dengan Matahari, lalu tebak planetnya.',
          en:'Welcome to space! Turn the Earth to make day and night, put the planets in order from the Sun, then guess which planet it is.'},
    how:{id:'Tekan Putar Bumi sampai waktunya pas · ketuk planet sesuai urutan · salah mengurangi 15 poin',en:'Press Turn the Earth until the time is right · tap the planets in order · a mistake costs 15 points'},
    build(G,R){
      const U=antariksa(R);K.view.phi=K.camera.aspect>=0.9?0.78:0.82;U.view(3.9,0.6,2.0);
      G.say(L('Pak Guru: "Bumi berputar pada porosnya. Karena itulah ada siang dan malam!"','Teacher: "The Earth turns around its axis. That is why we have day and night!"'));
      G.task('putar',L('Putar Bumi 4 kali','Turn the Earth 4 times'),4,20);
      G.task('urut',L('Urutkan 8 planet','Put 8 planets in order'),8,15);
      G.task('ciri',L('Tebak 4 planet','Guess 4 planets'),4,20);
      const card=U.card('');let phase='',n=0;
      const NP={merkurius:L('Merkurius','Mercury'),venus:L('Venus','Venus'),bumi:L('Bumi','Earth'),mars:L('Mars','Mars'),jupiter:L('Jupiter','Jupiter'),saturnus:L('Saturnus','Saturn'),uranus:L('Uranus','Uranus'),neptunus:L('Neptunus','Neptune')};
      /* part 1 */
      const sn=sun(U,-3.1,0.8,-0.3,0.7),er=put(U,new THREE.Group(),0.9,0.8,0),spin=grp(er),R0=1.25,lat=0.95;spin.add(planet('bumi',R0));shade(er,R0);
      const h=grp(spin,-Math.cos(lat)*R0,Math.sin(lat)*R0,0);h.quaternion.setFromUnitVectors(v3(0,1,0),v3(-Math.cos(lat),Math.sin(lat),0));box(0.34,0.26,0.3,m.white,h,[0,0.12,0]);part(cone(0.31,0.22,4),m.red,h,[0,0.35,0],[0,PI/4,0]);box(0.02,0.14,0.09,m.woodD,h,[-0.175,0.08,0],null,false);
      const tg=U.tag(h,L('Rumahmu','Your home'),{dy:0.55,color:CO});
      for(let i=0;i<5;i++){const r=part(cone(0.06,0.3,10),sunM,sn,null,null,false);U.tick((dt,t)=>{const k=(t*0.35+i*0.38)%1;r.position.set(0.8+k*1.4,(i-2)*0.16,0.1);r.rotation.z=-PI/2;r.scale.setScalar(0.6+0.4*Math.sin(k*PI));});}
      const W4=()=>({siang:L('Tengah hari','Midday'),sore:L('Matahari terbenam','Sunset'),malam:L('Tengah malam','Midnight'),pagi:L('Matahari terbit','Sunrise')}),pt=bumi.putar();let now=pt.mulai,turning=false;
      function p1(){phase='putar';card.title(L(`Waktu ${n+1} dari 4`,`Time ${n+1} of 4`));card.set(para(L('Putar Bumi sampai di rumahmu menjadi:','Turn the Earth until it is this time at your home:'),'margin:0 0 4px;text-align:center')+`<p style="font-size:22px;font-weight:900;text-align:center;color:${SH};margin:0">${esc(W4()[bumi.WAKTU[pt.tanya[n]]])}</p><div class="opts"><button type="button" data-t="1">${esc(L('Putar Bumi','Turn the Earth'))}</button><button type="button" data-ok="1" style="background:#2f9e5b;box-shadow:0 3px 0 #21703f">${esc(L('Sudah pas','That is right'))}</button></div>`);card.fold(false);}
      card.on(b=>{if(!G.running||phase!=='putar'||turning)return;
        if(b.dataset.t){turning=true;K.sfx('pick');const a=spin.rotation.y;now=(now+1)%4;K.tween(650,k=>{spin.rotation.y=a+PI/2*k;}).then(()=>{turning=false;});return;}
        if(!b.dataset.ok)return;const v=V(0.9,2.3,0);if(now!==pt.tanya[n]){U.wrong(G,15,v);G.say(langit()[0]);return;}
        phase='';G.done('putar',v);n++;U.after(1300,()=>{if(n<4)p1();else{n=0;tg.remove();K.tween(500,k=>er.scale.setScalar(1-0.99*k)).then(()=>{if(!U.alive())return;gone(U,er);gone(U,sn);p2();});}});});
      /* part 2: the planets float in front and go to their place beside the Sun */
      const all={},slot=i=>v3(-2.95+i*0.93,0.75,-1.5);
      function p2(){phase='urut';sun(U,-4.75,0.75,-1.5,1.15);const ord=T.alat.shuffle(bumi.PLANET);
        bumi.PLANET.forEach((id,i)=>{const s=slot(i),c=new THREE.Mesh(new THREE.RingGeometry(0.36,0.4,36),glow(0x6f86d6));c.rotation.x=-PI/2;c.position.set(s.x,0.35,s.z);U.W.add(c);});
        ord.forEach((id,i)=>{const g=put(U,planet(id),-2.7+(i%4)*1.8,0.7,i<4?0.35:1.95);g.userData.id=id;touch(g,[1.3,1.1,1.2],[0,0,0]);all[id]=g;let tg=U.tag(g,NP[id],{dy:-0.42,below:true,color:CO});g.userData.up=i=>{tg.remove();tg=U.tag(g,NP[id],i%2?{dy:0.62,color:CO}:{dy:-0.42,below:true,color:CO});};U.tick((dt,t)=>{g.userData.b.rotation.y+=dt*0.5;});g.userData.tap=()=>tap(id);});
        ask2();card.fold(false);}
      const ask2=()=>{card.title(L(`Planet ke-${n+1} dari Matahari`,`Planet number ${n+1} from the Sun`));card.set(para(L('Ketuk planet berikutnya, mulai dari yang paling dekat dengan Matahari.','Tap the next planet, starting with the one closest to the Sun.')));};
      function tap(id){if(!G.running)return;const g=all[id],p=g.position,v=V(p.x,p.y+0.8,p.z);
        if(phase==='urut'){if(g.userData.set)return;if(bumi.PLANET[n]!==id){U.wrong(G,15,v);G.say(langit()[1]);return;}
          g.userData.set=true;const a=p.clone(),b=slot(n);K.tween(700,k=>{p.lerpVectors(a,b,k);p.y+=Math.sin(k*PI)*0.7;});G.done('urut',v);g.userData.up(n);n++;if(n<8)ask2();else{phase='';n=0;U.after(1500,p3);}return;}
        if(phase==='ciri'){if(cr[n]!==id){U.wrong(G,15,v);G.say(langit()[2]);return;}phase='';U.hop(g,0.35);G.done('ciri',v);n++;U.after(1300,()=>{if(n<4)p3();else Object.values(all).forEach((o,i)=>U.after(i*110,()=>U.hop(o,0.3)));});}}
      /* part 3 */
      const cr=bumi.ciri(),C={merkurius:L('Planet terkecil dan paling dekat dengan Matahari.','The smallest planet, and the closest to the Sun.'),venus:L('Planet terpanas, terletak di antara Merkurius dan Bumi.','The hottest planet, between Mercury and the Earth.'),bumi:L('Planet tempat kita hidup, punya banyak air.','The planet where we live, with plenty of water.'),mars:L('Dijuluki planet merah.','It is called the red planet.'),jupiter:L('Planet terbesar, dengan bintik merah raksasa.','The biggest planet, with a giant red spot.'),saturnus:L('Terkenal karena cincinnya yang lebar.','Famous for its wide rings.'),uranus:L('Berputar sambil rebah, letaknya setelah Saturnus.','It spins lying on its side and comes after Saturn.'),neptunus:L('Planet yang paling jauh dari Matahari.','The planet farthest from the Sun.')};
      function p3(){phase='ciri';card.title(L(`Planet apa? ${n+1} dari 4`,`Which planet? ${n+1} of 4`));card.set(big(C[cr[n]],18)+para(L('Ketuk planetnya.','Tap the planet.'),'margin:0;text-align:center'));card.fold(false);}
      p1();
    }
  },
  /* ---- water and weather ---- */
  {
    id:'bum2',unit:'u9',no:26,says:cuaca,
    title:{id:'Air dan Cuaca',en:'Water and Weather'},color:CO,shade:SH,icon:'search',
    blurb:{id:'Di alam: ikuti perjalanan air, hadapi berbagai cuaca, dan baca termometer',en:'In nature: follow the journey of water, deal with the weather and read a thermometer'},time:200,max:370,
    goal:{id:'Dari mana datangnya hujan? Ikuti perjalanan air dari laut ke awan, pilih kegiatan yang cocok dengan cuaca, lalu baca suhunya.',
          en:'Where does rain come from? Follow the water from the sea to the clouds, choose what fits the weather, then read the temperature.'},
    how:{id:'Perhatikan gambarnya, lalu pilih jawaban yang cocok · salah mengurangi 15 poin',en:'Look at the scene, then choose the answer that fits · a mistake costs 15 points'},
    build(G,R){
      const U=T.begin(R,0xbfe6f7),W=U.W;K.view.phi=1.22;U.view(4.2,0.4,2.6);
      G.say(L('Bu Guru: "Air di Bumi selalu berkeliling. Air yang kita minum hari ini dulu pernah jadi awan!"','Teacher: "Water on Earth is always travelling. The water we drink today was once a cloud!"'));
      G.task('air',L('Ikuti 4 perjalanan air','Follow 4 steps of the water'),4,25);
      G.task('cuaca',L('Hadapi 5 cuaca','Deal with 5 kinds of weather'),5,20);
      G.task('suhu',L('Baca 3 termometer','Read 3 thermometers'),3,20);
      const card=U.card('');card.el.classList.add('tall');
      // the land: grass, sea on the left, mountain on the right, a river between them
      T.ground(W,40,14,x=>{x.fillStyle='#8cc56a';x.fillRect(0,0,256,256);for(let i=0;i<90;i++){x.fillStyle=i%2?'#7eb95c':'#9bd078';x.fillRect((i*53)%256,(i*97)%256,9,4);}});
      const sea=part(cyl(1,0.03,1,48).scale(3.3,1,3.0),M(0x3f9ed6),W,[-4.0,0.015,1.2],null,false);part(cyl(1,0.02,1,48).scale(3.6,1,3.25),M(0xe9d9ae),W,[-4.0,0.008,1.2],null,false);
      const mt=grp(W,2.7,0,-1.9);for(const [x,z,r,h] of [[0,0,1.6,2.7],[1.35,0.3,1.1,1.8],[-1.2,-0.3,1.0,1.6]]){part(cone(r,h,7),M(0x8b9a86),mt,[x,h/2,z]);part(cone(r*0.36,h*0.36,7),m.white,mt,[x,h*0.825,z],null,false);}
      const river=[[2.2,-0.45],[1.5,0.35],[0.5,0.75],[-0.5,1.0],[-1.3,1.15]];for(let i=1;i<river.length;i++){const [a,b]=river[i-1],[c,d]=river[i],l=Math.hypot(c-a,d-b);box(l+0.3,0.02,0.46,M(0x4fb0e2),W,[(a+c)/2,0.022,(b+d)/2],[0,-Math.atan2(d-b,c-a),0],false);}
      const trees=[T.tree(W,-0.4,-2.4,0.9),T.tree(W,0.5,-3.0,1.0),T.tree(W,4.3,0.7,0.85)],sn=sun(U,-2.9,3.0,-3.2,0.5),cloudM=M(0xffffff),cloud=put(U,new THREE.Group(),1.3,2.6,-0.7);
      for(const [x,y,r] of [[0,0,0.5],[-0.55,-0.08,0.38],[0.55,-0.06,0.4],[0.2,0.22,0.38],[-0.95,-0.14,0.24],[0.98,-0.14,0.25]])part(ell(r*1.15,r*0.8,r),cloudM,cloud,[x,y,0]);
      // little drops, used by all the scenes
      const dropM=M(0x5fb8ee),snowM=M(0xffffff),leafM=M(0x6bb35a),D=Array.from({length:26},(_,i)=>{const o=part(ell(0.05,0.07,0.05,10,8),dropM,W,null,null,false);o.visible=false;o.userData.s=(i*0.618)%1;return o;});
      const bolt=put(U,new THREE.Group(),1.3,1.45,0.2);for(const [x,y,r] of [[0.1,0.45,-0.45],[0,0.05,0.6],[0.08,-0.4,-0.45]])box(0.15,0.6,0.05,glow(0xffe14d),bolt,[x,y,0],[0,0,r],false);bolt.visible=false;
      let mode='';const sky=c=>{K.scene.background=new THREE.Color(c);},at=k=>{const f=k*(river.length-1),i=Math.min(river.length-2,Math.floor(f)),g=f-i;return [river[i][0]+(river[i+1][0]-river[i][0])*g,river[i][1]+(river[i+1][1]-river[i][1])*g];};
      function scene(k){mode=k;const rain=k==='hujan'||k==='petir';cloudM.color.setHex(k==='petir'?0x6d7784:k==='hujan'||k==='hujan2'?0xaeb9c4:0xffffff);cloud.visible=k!=='cerah';sn.visible=!['petir','hujan2','salju'].includes(k);sky({petir:0x8e9aab,hujan2:0xb3c5d1,salju:0xd9e6ef}[k]||0xbfe6f7);bolt.visible=k==='petir';cloud.scale.setScalar(k==='uap'?0.45:1);
        D.forEach(o=>{o.visible=k!=='cerah'&&k!=='';o.material=k==='salju'?snowM:k==='angin'?leafM:dropM;});return rain;}
      U.tick((dt,t)=>{D.forEach((o,i)=>{const s=o.userData.s;let k;if(mode!=='angin')o.rotation.z=0;
          if(mode==='uap'){k=(t*0.22+s)%1;o.position.set(-3.4+(i%7)*0.36+Math.sin(t*2+i)*0.06,0.1+k*2.4,0.3+(i%4)*0.4);o.scale.setScalar(1-k*0.5);}
          else if(mode==='awan'){k=(t*0.22+s)%1;o.position.set(-2.4+(3.6+(i%5)*0.12)*k,2.3+Math.sin(k*PI)*0.3+(i%4)*0.08,0.2-k*0.9);o.scale.setScalar(0.7+k*0.4);}
          else if(mode==='hujan'||mode==='hujan2'||mode==='petir'||mode==='salju'){const w=mode==='hujan'?2.0:7.5;k=(t*(mode==='salju'?0.22:0.9)+s)%1;o.position.set((mode==='hujan'?1.3:0)-w/2+((i*0.7549)%1)*w+(mode==='salju'?Math.sin(t+i)*0.15:0),2.5-k*2.4,-1.4+(i%6)*0.55);o.scale.set(1,mode==='salju'?0.72:1.8,1);}
          else if(mode==='alir'){k=(t*0.16+s)%1;const [x,z]=at(k);o.position.set(x,0.07,z+Math.sin(i*2.4)*0.14);o.scale.set(1.3,0.7,1.3);}
          else if(mode==='angin'){k=(t*0.3+s)%1;o.position.set(-4.6+k*9.2,0.5+(i%7)*0.3+Math.sin(t*3+i)*0.12,-1.6+(i%6)*0.6);o.scale.set(1.5,0.4,1);o.rotation.z=t*3+i;}});
        const w=mode==='angin'?0.11:mode==='petir'?0.07:0.015;trees.forEach((o,i)=>{o.rotation.z=-w*0.7+Math.sin(t*2.6+i)*w;});if(cloud.visible)cloud.position.x=1.3+Math.sin(t*0.5)*0.12;
        if(mode==='awan')cloud.scale.setScalar(0.85+Math.sin(t*1.2)*0.15);bolt.scale.setScalar(0.9+Math.sin(t*1.5)*0.1);sn.rotation.y=t*0.2;});
      /* part 1 */
      const NA={uap:L('Penguapan','Evaporation'),awan:L('Pengembunan','Condensation'),hujan:L('Turun hujan','Rain'),alir:L('Mengalir ke laut','Flowing to the sea')};
      const DA={uap:L('Panas Matahari mengubah air laut menjadi uap yang naik ke udara.','The heat of the Sun turns sea water into vapour that rises into the air.'),awan:L('Di atas udaranya dingin. Uap air berkumpul menjadi titik-titik air di awan.','High up the air is cold. The vapour gathers into tiny drops in a cloud.'),hujan:L('Awan menjadi berat, lalu airnya jatuh ke gunung.','The cloud gets heavy, and its water falls on the mountain.'),alir:L('Air turun lewat sungai, lalu perjalanan dimulai lagi.','The water runs down the river, and the journey starts again.')};
      const q1=quiz(U,G,card,{list:bumi.air().map(q=>({id:q.id,opsi:q.opsi.map(x=>NA[x])})),task:'air',title:i=>L(`Perjalanan air ${i+1} dari 4`,`Journey of water ${i+1} of 4`),hint:()=>cuaca()[0],body:q=>para(DA[q.id])+`<p style="margin:0;font-weight:900;color:${SH}">${esc(L('Apa nama peristiwa ini?','What is this called?'))}</p>`,show:q=>scene(q.id),pos:()=>V(0,2.2,0),next:()=>{players();q2.show();}});
      /* part 2 */
      let me=null;const players=()=>{me=player(U,-0.5,1.6,0.1,1.2);wave(U,me,1500);};
      const DO={topi:L('Memakai topi dan minum air','Wear a cap and drink water'),payung:L('Memakai payung','Use an umbrella'),masuk:L('Masuk ke dalam gedung','Go inside a building'),jaket:L('Memakai jaket tebal dan sarung tangan','Wear a thick coat and gloves'),layang:L('Bermain layang-layang di lapangan','Fly a kite in the field'),bot:L('Memakai sepatu bot salju','Wear snow boots'),jemur:L('Menjemur pakaian di luar','Hang the laundry outside'),pohon:L('Berteduh di bawah pohon','Shelter under a tree'),tipis:L('Memakai baju tipis','Wear thin clothes'),laut:L('Berenang di laut','Swim in the sea')};
      const KC={cerah:L('Cuaca cerah dan panas.','It is sunny and hot.'),hujan:L('Hujan sedang turun.','It is raining.'),petir:L('Ada petir dan guntur!','There is thunder and lightning!'),salju:L('Salju sedang turun.','It is snowing.'),angin:L('Langit cerah dan angin bertiup cukup kencang.','The sky is clear and there is a good breeze.')};
      const q2=quiz(U,G,card,{list:bumi.cuaca().map(q=>({id:q.id,opsi:q.opsi.map(x=>DO[x])})),task:'cuaca',title:i=>L(`Cuaca ${i+1} dari 5`,`Weather ${i+1} of 5`),hint:()=>cuaca()[1],body:q=>big(KC[q.id],18)+para(L('Apa yang paling cocok dilakukan?','What is the best thing to do?'),'margin:0;text-align:center'),show:q=>scene(q.id==='hujan'?'hujan2':q.id),right:()=>wave(U,me,1100),pos:()=>V(-0.5,2,1.6),next:()=>{thermo();q3.show();}});
      /* part 3 */
      let liq=null;const Y=t=>0.62+t*0.044;
      function thermo(){scene('cerah');gone(U,me);const g=put(U,new THREE.Group(),0,0,1.9);g.scale.setScalar(1.12);box(1.35,2.75,0.12,m.wood,g,[0,1.37,-0.1]);box(1.2,2.6,0.03,m.white,g,[0,1.37,-0.03],null,false);
        part(ball(0.2),m.red,g,[-0.12,0.36,0.05]);part(cyl(0.1,2.1),m.glass,g,[-0.12,1.48,0.05]);liq=part(cyl(0.065,1),m.red,g,[-0.12,0.6,0.05]);
        const t=K.canvasTex(256,1024,x=>{x.fillStyle='#17202b';x.direction='ltr';x.font='900 74px Nunito, sans-serif';x.textAlign='left';x.textBaseline='middle';for(let d=0;d<=40;d+=5){const y=1024-((Y(d)-0.5)/2.05)*1024;x.fillRect(0,y-5,d%10?44:76,10);if(d%10===0)x.fillText(String(d),92,y+3);}});
        const p=new THREE.Mesh(new THREE.PlaneGeometry(0.5,2.05),new THREE.MeshBasicMaterial({map:t,transparent:true}));p.position.set(0.28,1.525,0.06);g.add(p);U.tag(g,'°C',{dy:2.85,color:CO});}
      const q3=quiz(U,G,card,{list:bumi.suhu().map(q=>({t:q.t,opsi:q.opsi.map(x=>x+' °C')})),task:'suhu',basis:28,title:i=>L(`Termometer ${i+1} dari 3`,`Thermometer ${i+1} of 3`),hint:()=>cuaca()[2],body:()=>big(L('Berapa suhunya?','What is the temperature?'),18),show:q=>{const a=liq.scale.y,b=Y(q.t)-0.42;K.tween(700,k=>{const s=a+(b-a)*k;liq.scale.y=s;liq.position.y=0.42+s/2;});},pos:()=>V(0,2.9,1.1),next:()=>{}});
      q1.show();
    }
  },
  /* ---- a trip to the Moon ---- */
  {
    id:'bum3',unit:'u9',no:27,says:misi,
    title:{id:'Misi ke Bulan',en:'Mission to the Moon'},color:CO,shade:SH,icon:'star',
    blurb:{id:'Di luar angkasa: letak Bulan dan gerhana, bekal astronaut, lalu meluncur dengan roket',en:'In space: where the Moon is, eclipses, what astronauts take along and a rocket launch'},time:220,max:390,
    goal:{id:'Siap menjadi astronaut? Cari letak Bulan saat purnama dan gerhana, kemas barang yang berguna, lalu luncurkan roketmu!',
          en:'Ready to be an astronaut? Find the Moon at full moon and at an eclipse, pack what is useful, then launch your rocket!'},
    how:{id:'Ketuk lingkaran tempat Bulan berada · ketuk barang yang dibawa · ketuk langkah sesuai urutan · salah mengurangi 15 poin',en:'Tap the circle where the Moon is · tap the things to take · tap the steps in order · a mistake costs 15 points'},
    build(G,R){
      const U=antariksa(R);K.view.phi=K.camera.aspect>=0.9?0.72:0.76;U.view(3.9,0.6,2.0);
      G.say(L('Bu Guru: "Bulan tidak punya cahaya sendiri. Bulan terang karena memantulkan cahaya Matahari!"','Teacher: "The Moon has no light of its own. It shines because it reflects the light of the Sun!"'));
      G.task('bulan',L('Cari letak Bulan 5 kali','Find the place of the Moon 5 times'),5,25);
      G.task('bekal',L('Kemas 5 barang','Pack 5 things'),5,15);
      G.task('luncur',L('Susun 5 langkah peluncuran','Put 5 launch steps in order'),5,15);
      const card=U.card('');card.el.classList.add('tall');let phase='',n=0;
      /* part 1 */
      const first=[],sn=sun(U,-3.5,0.6,0,0.75),er=put(U,planet('bumi',0.62),0.9,0.6,0),C=[0.9,0.6,0],RO=1.95;shade(er,0.62);first.push(sn,er);U.tick((dt)=>{er.userData.b.rotation.y+=dt*0.4;});
      U.tag(sn,L('Matahari kita','Our Sun'),{dy:0.95,color:'#e9a400'});U.tag(er,L('Bumi','Earth'),{dy:-0.66,below:true,color:CO});
      const orb=new THREE.Mesh(new THREE.RingGeometry(RO-0.02,RO+0.02,72),glow(0x7f92d8));orb.rotation.x=-PI/2;orb.position.set(...C);U.W.add(orb);first.push(orb);
      const PL=[[-1,0],[0,1],[1,0],[0,-1]].map(([x,z])=>v3(C[0]+x*RO,C[1],C[2]+z*RO));
      const mn=put(U,moon(0.27),C[0],2.1,-2.2);shade(mn,0.27);const mt=U.tag(mn,L('Bulan','Moon'),{dy:0.4,color:'#8a93a0'});first.push(mn);
      const dark=glow(0x05070f,0.5),s1=part(cyl(0.27,RO-0.5,0.08,24),dark,U.W,[C[0]-RO/2-0.25,C[1],0],[0,0,PI/2],false),s2=part(cyl(0.62,RO,0.45,28),dark,U.W,[C[0]+RO/2+0.3,C[1],0],[0,0,-PI/2],false);s1.rotation.z=PI/2;s1.visible=s2.visible=false;s1.raycast=s2.raycast=()=>{};
      const rings=PL.map((p,i)=>{const g=put(U,new THREE.Group(),p.x,p.y,p.z),r=new THREE.Mesh(new THREE.TorusGeometry(0.36,0.045,10,36),glow(0xffd34d));r.rotation.x=-PI/2;g.add(r);touch(g,[1.15,0.9,1.15],[0,0,0]);U.tick((dt,t)=>g.scale.setScalar(1+Math.sin(t*4+i)*0.06));g.userData.tap=()=>tapM(i);first.push(g);return g;});
      const bl=bumi.bulan(),TB={baru:L('Bulan baru: sisi Bulan yang terang membelakangi kita, jadi Bulan tidak terlihat.','New moon: the bright side of the Moon faces away from us, so we cannot see it.'),purnama:L('Bulan purnama: dari Bumi terlihat seluruh sisi Bulan yang terang.','Full moon: from the Earth we see the whole bright side of the Moon.'),separuh:L('Bulan separuh: dari Bumi hanya terlihat setengah sisi Bulan yang terang.','Half moon: from the Earth we see only half of the bright side of the Moon.'),gmatahari:L('Gerhana Matahari: Bulan menutupi Matahari, dan bayangannya jatuh ke Bumi.','Solar eclipse: the Moon covers the Sun, and its shadow falls on the Earth.'),gbulan:L('Gerhana Bulan: bayangan Bumi jatuh ke Bulan.','Lunar eclipse: the shadow of the Earth falls on the Moon.')};
      function p1(){phase='bulan';s1.visible=s2.visible=false;rings.forEach(r=>{r.visible=true;});card.title(L(`Letak Bulan ${n+1} dari 5`,`Place of the Moon ${n+1} of 5`));card.set(`<p style="font-size:17px;font-weight:900;color:${SH}">${esc(TB[bl[n]])}</p>`+para(L('Di mana Bulan berada? Ketuk lingkarannya.','Where is the Moon? Tap the circle.'),'margin:0'));card.fold(false);
        const a=mn.position.clone(),b=v3(C[0],2.1,-2.2);K.tween(400,k=>mn.position.lerpVectors(a,b,k));}
      function tapM(i){if(!G.running||phase!=='bulan')return;const p=PL[i],v=V(p.x,p.y+0.9,p.z),q=bl[n];if(!bumi.BULAN[q].includes(i)){U.wrong(G,15,v);G.say(misi()[0]);return;}
        phase='';rings[i].visible=false;const a=mn.position.clone();K.tween(650,k=>mn.position.lerpVectors(a,p,k)).then(()=>{if(!U.alive())return;if(q==='gmatahari')s1.visible=true;if(q==='gbulan')s2.visible=true;});G.done('bulan',v);n++;U.after(2300,()=>{if(n<5)p1();else{n=0;first.forEach(o=>gone(U,o));s1.visible=s2.visible=false;mt.remove();p2();}});}
      /* part 2: the launch pad */
      const NB={helm:L('Helm','Helmet'),oksigen:L('Tabung oksigen','Oxygen tank'),makanan:L('Makanan kemasan','Packed food'),radio:L('Radio','Radio'),baju:L('Baju antariksa','Space suit'),payung:L('Payung','Umbrella'),layang:L('Layang-layang','Kite'),kipas:L('Kipas angin','Fan')};
      const ITEM={
        helm(g){part(ball(0.3),m.white,g,[0,0.3,0]);part(ell(0.22,0.17,0.12),m.gold,g,[0,0.3,0.2],null,false);},
        oksigen(g){for(const s of [-1,1]){part(cyl(0.14,0.5),m.teal,g,[s*0.15,0.28,0]);part(ball(0.14),m.teal,g,[s*0.15,0.53,0]);part(cyl(0.04,0.1),m.metal,g,[s*0.15,0.7,0]);}box(0.5,0.06,0.2,m.dark,g,[0,0.35,0.03]);},
        makanan(g){box(0.46,0.55,0.16,m.orange,g,[0,0.28,0]);box(0.34,0.2,0.17,m.white,g,[0,0.3,0.003],null,false);part(ball(0.07),m.red,g,[0,0.3,0.08],null,false);},
        radio(g){box(0.5,0.4,0.2,m.dark,g,[0,0.2,0]);part(cyl(0.11,0.03),m.grey,g,[-0.1,0.2,0.11],[PI/2,0,0],false);box(0.12,0.06,0.02,m.red,g,[0.14,0.28,0.11],null,false);box(0.025,0.4,0.025,m.metal,g,[0.18,0.58,0]);},
        baju(g){box(0.42,0.46,0.24,m.white,g,[0,0.48,0]);for(const s of [-1,1]){box(0.16,0.3,0.2,m.white,g,[s*0.12,0.14,0]);box(0.13,0.42,0.17,m.white,g,[s*0.3,0.48,0],[0,0,s*0.3]);}box(0.2,0.12,0.02,m.blue,g,[0,0.54,0.13],null,false);part(new THREE.TorusGeometry(0.12,0.04,8,20),m.orange,g,[0,0.73,0],[PI/2,0,0]);},
        payung(g){part(new THREE.SphereGeometry(0.4,20,10,0,PI*2,0,PI/2).scale(1,0.6,1),new THREE.MeshStandardMaterial({color:0x7a55a8,side:THREE.DoubleSide,roughness:0.8}),g,[0,0.5,0]);box(0.03,0.6,0.03,m.dark,g,[0,0.33,0]);},
        layang(g){const q=box(0.48,0.48,0.03,m.red,g,[0,0.42,0],[0,0,PI/4]);q.scale.y=1.1;box(0.03,0.66,0.04,m.woodD,g,[0,0.42,0.005],null,false);for(let i=0;i<2;i++)box(0.1,0.05,0.03,m.yellow,g,[0.05*(i?1:-1),0.04+i*0.07,0.02],null,false);},
        kipas(g){part(cyl(0.18,0.05),m.white,g,[0,0.03,0]);box(0.04,0.3,0.04,m.white,g,[0,0.18,0]);part(new THREE.TorusGeometry(0.24,0.025,8,30),m.white,g,[0,0.48,0.03]);const b=grp(g,0,0.48,0.03);for(let i=0;i<3;i++)box(0.09,0.2,0.02,m.blue,b,[Math.sin(i*2.1)*0.1,Math.cos(i*2.1)*0.1,0],[0,0,-i*2.1],false);U.tick((dt)=>{b.rotation.z+=dt*7;});}
      };
      let roc=null,fire=null,astro=null;const flying=[];
      function rocket(){const g=put(U,new THREE.Group(),2.5,0.25,-1.9);part(K.lathe([[0,0.2],[0.42,0.25],[0.55,0.9],[0.52,1.7],[0.3,2.4],[0,2.85]],36),m.white,g);part(K.lathe([[0.36,2.25],[0.3,2.42],[0,2.88]],36),m.red,g,[0,0.01,0]);for(let i=0;i<3;i++){const f=grp(g);f.rotation.y=i*PI*2/3+0.5;box(0.07,0.75,0.5,m.red,f,[0,0.42,0.6],[0.35,0,0]);}part(cyl(0.2,0.05),m.blue,g,[0,1.65,0.52],[PI/2,0,0],false);part(new THREE.TorusGeometry(0.21,0.04,8,28),m.grey,g,[0,1.65,0.54],null,false);
        fire=grp(g,0,0.15,0);part(cone(0.3,1.1),glow(0xff9a2e),fire,[0,-0.5,0],[PI,0,0],false);part(cone(0.16,0.7),glow(0xffe27a),fire,[0,-0.32,0.06],[PI,0,0],false);fire.visible=false;return g;}
      function p2(){phase='bekal';K.scene.background=new THREE.Color(0x1b2452);K.view.phi=1.0;part(cyl(5.4,0.2,5.6,60),M(0x8f99a8),U.W,[0,-0.1,0]);part(cyl(5.2,0.02,5.2,60),M(0xa7b0bd),U.W,[0,0.01,0],null,false);part(cyl(1.3,0.24,1.5,36),m.dark,U.W,[2.5,0.12,-1.9]);roc=rocket();
        astro=player(U,-3.3,-1.6,0.5,1.15);const bx=put(U,new THREE.Group(),-0.6,0,-1.6);box(1.5,0.1,0.95,m.blue,bx,[0,0.05,0]);for(const s of [-1,1]){box(1.5,0.6,0.07,m.blue,bx,[0,0.3,s*0.46]);box(0.07,0.6,0.95,m.blue,bx,[s*0.74,0.3,0]);}flying.push(bx);
        const tall=K.camera.aspect<0.9; // an upright phone: three in a row, so that the names fit next to each other
        bumi.bekal().forEach((id,i)=>{const g=tall?put(U,new THREE.Group(),-2.45+(i%3)*2.45+(i>5?1.22:0),0.02,0.1+Math.floor(i/3)*1.9):put(U,new THREE.Group(),-3.2+(i%4)*2.13,0.02,i<4?0.05:2.15);g.userData.id=id;ITEM[id](g);touch(g,[1.35,1.0,1.2],[0,0.4,0]);const tg=U.tag(g,NB[id],{dy:!tall&&i%2?-0.32:-0.05,below:true,color:CO});flying.push(g);g.userData.tag=tg;g.userData.tap=()=>pack(id,g);});
        card.title(L('Bekal astronaut','Things for an astronaut'));card.set(para(L('Ketuk 5 barang yang berguna di luar angkasa.','Tap the 5 things that are useful in space.')));card.fold(false);}
      function pack(id,g){if(!G.running||phase!=='bekal'||g.userData.set)return;const p=g.position,v=V(p.x,1.2,p.z);if(!bumi.BEKAL.includes(id)){U.wrong(G,15,v);G.say(misi()[1]);return;}
        g.userData.set=true;g.userData.tag.remove();const a=p.clone(),b=v3(-1.05+n*0.22,0.15,-1.75+(n%2)*0.25);K.tween(600,k=>{p.lerpVectors(a,b,k);p.y+=Math.sin(k*PI)*1.1;g.scale.setScalar(1-0.3*k);});G.done('bekal',v);n++;if(n===5){phase='';n=0;U.after(1500,p3);}}
      /* part 3 */
      const NU={baju:L('Memakai baju antariksa','Put on the space suit'),naik:L('Naik ke dalam roket','Climb into the rocket'),sabuk:L('Memasang sabuk pengaman','Fasten the seat belt'),hitung:L('Menghitung mundur','Count down'),luncur:L('Meluncur ke langit','Fly into the sky')},us=bumi.urutan();
      const draw=()=>{card.title(L(`Langkah ${Math.min(5,n+1)} dari 5`,`Step ${Math.min(5,n+1)} of 5`));card.set(para(L('Apa yang dilakukan berikutnya? Ketuk sesuai urutan.','What comes next? Tap in the right order.'))+`<div class="opts">${us.map(id=>{const k=bumi.URUTAN.indexOf(id);return `<button type="button" data-u="${id}"${k<n?' disabled':''} style="flex-basis:100%;min-height:${K.camera.aspect>1?34:42}px;padding-top:4px;padding-bottom:4px">${k<n?(k+1)+'. ':''}${esc(NU[id])}</button>`;}).join('')}</div>`);};
      function p3(){flying.splice(0).forEach(o=>gone(U,o));phase='luncur';draw();card.fold(false);}
      card.on(b=>{const id=b.dataset.u;if(!id||!G.running||phase!=='luncur')return;const v=V(2.5,3.0,-1.9);if(bumi.URUTAN[n]!==id){U.wrong(G,15,v);G.say(misi()[2]);return;}
        n++;G.done('luncur',v);draw();
        if(id==='baju'){if(K.dress)try{const h=part(ball(0.34),new THREE.MeshStandardMaterial({color:0xdff3ff,transparent:true,opacity:0.35}),astro,[0,1.06,0],null,false);h.raycast=()=>{};}catch(e){}U.hop(astro,0.2);}
        else if(id==='naik')T.walk(astro,1.5,-1.2,{speed:3,face:1.2}).then(()=>{if(U.alive())astro.visible=false;});
        else if(id==='hitung')K.tween(900,k=>{roc.rotation.z=Math.sin(k*40)*0.012;});
        else if(id==='luncur'){phase='';astro.visible=false;fire.visible=true;card.fold(true);const y=roc.position.y;let t0=null;U.tick((dt,t)=>{if(t0==null)t0=t;const s=t-t0;roc.position.y=y+Math.max(0,s-0.5)**2*0.9;fire.scale.set(1,0.85+Math.sin(t*38)*0.15,1);});}});
      p1();
    }
  }]
});
})();
