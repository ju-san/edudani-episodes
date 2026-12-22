/* Episode pack: Unit "Jelajah Dunia" (dun1-dun3): compass and map squares, continents and oceans, landmarks, time and map scale.
   Needs tempat.js listed before it in index.json. The same in every language: no borders are drawn, only continents.
   Everything is picked at random by K.dunia, plain data without 3D, checked by test/dunia.mjs. */
(function(){
const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};
const tiga=(id,all)=>[id,...shuffle(all.filter(x=>x!==id)).slice(0,2)];

const dunia={
  // --- compass: clockwise from north ---
  MATA:['utara','timurlaut','timur','tenggara','selatan','baratdaya','barat','baratlaut'],
  LANGKAH:{utara:[0,-1],timur:[1,0],selatan:[0,1],barat:[-1,0]},
  kompas(){const U4=['utara','timur','selatan','barat'],d=()=>rnd(4);
    const belok=n=>{const a=d(),b=Array.from({length:n},()=>rnd(2)?1:-1);if(n===2)b[1]=b[0]; // two turns the same way: half a circle
      const to=U4[(a+b.reduce((x,y)=>x+y,0)+8)%4];return {jenis:'belok',dari:U4[a],belok:b,opsi:tiga(to,U4)};};
    const k=rnd(4),t=dunia.MATA[k*2+1],o=d();
    return [belok(1),{jenis:'antara',a:dunia.MATA[k*2],b:dunia.MATA[(k*2+2)%8],dari:dunia.MATA[k*2],opsi:tiga(t,dunia.MATA.filter((_,i)=>i%2))},belok(2),{jenis:'lawan',dari:U4[o],opsi:tiga(U4[(o+2)%4],U4)}];},
  // --- squares: column A-F, row 1-5 from the top ---
  KOLOM:6,BARIS:5,HURUF:'ABCDEF',
  nama:([x,y])=>dunia.HURUF[x]+(y+1),
  kotak(){const s=new Set();while(s.size<4)s.add(rnd(dunia.KOLOM)+','+rnd(dunia.BARIS));return [...s].map(k=>k.split(',').map(Number));},
  // a treasure trip: 1, 2 and 3 legs; a leg never goes back over the last one or off the map
  harta:()=>[1,2,3].map(n=>{for(;;){const awal=[rnd(dunia.KOLOM),rnd(dunia.BARIS)],kaki=[];let [x,y]=awal,ok=true,dulu=null;
    for(let i=0;i<n&&ok;i++){const a=pick(Object.keys(dunia.LANGKAH).filter(k=>!dulu||(dunia.LANGKAH[k][0]!==0)!==(dunia.LANGKAH[dulu][0]!==0))),s=1+rnd(4),[dx,dy]=dunia.LANGKAH[a];x+=dx*s;y+=dy*s;ok=x>=0&&y>=0&&x<dunia.KOLOM&&y<dunia.BARIS;kaki.push([a,s]);dulu=a;}
    if(!ok||(x===awal[0]&&y===awal[1])||(n===1&&kaki[0][1]<2))continue;return {awal,kaki,tuju:[x,y]};}}),
  // --- continents and oceans; outlines as longitude, latitude ---
  BENUA:['asia','afrika','amerikautara','amerikaselatan','antarktika','eropa','australia'],
  SAMUDRA:{pasifik:[-138,2],atlantik:[-38,27],hindia:[77,-24],arktik:[4,82]},
  TANAH:{
    amerikautara:[[[-168,66],[-156,71],[-130,70],[-110,73],[-95,74],[-82,73],[-84,67],[-94,62],[-93,58],[-82,55],[-79,52],[-77,62],[-64,60],[-56,52],[-66,45],[-75,38],[-81,31],[-80,25],[-84,30],[-97,28],[-97,20],[-90,21],[-87,16],[-83,10],[-78,8],[-85,9],[-95,15],[-105,20],[-113,30],[-122,36],[-124,47],[-135,58],[-152,59],[-165,55],[-160,60]],[[-55,60],[-44,60],[-22,70],[-20,80],[-40,83],[-65,80],[-55,70]]],
    amerikaselatan:[[[-78,8],[-72,12],[-60,9],[-50,1],[-35,-6],[-39,-17],[-48,-27],[-57,-37],[-65,-45],[-69,-54],[-75,-50],[-72,-32],[-71,-18],[-81,-6],[-79,2]]],
    afrika:[[[-17,15],[-16,22],[-9,32],[-5,35.5],[10,37],[12,33],[25,32],[33,31],[37,22],[43,12],[51,11],[42,-2],[40,-12],[35,-24],[27,-34],[18,-34],[12,-17],[13,-5],[9,4],[-5,5],[-12,8]],[[44,-16],[50,-14],[47,-25],[44,-24]]],
    eropa:[[[-9,37],[-9,43],[-1,44],[-4,48.5],[3,51],[8,54],[9,57],[11,54.5],[20,55],[23,59],[29,60],[22,60.5],[25,65],[21,65],[17,61],[18,58.5],[13,55.5],[10,59],[5,60],[12,67],[25,71],[40,67],[45,68],[60,69],[60,52],[50,47],[47,42],[40,43.5],[37,46],[31,46],[28,41.5],[23,37],[19,42],[13,45],[18,40],[16,38],[10,44],[3,43],[0,39],[-5,36.5]],[[-5,50],[1,51],[0,53],[-3,58],[-6,57],[-3,54]],[[-24,65],[-18,63.5],[-14,65],[-17,66.5]]],
    asia:[[[60,69],[70,73],[100,77],[113,74],[140,73],[160,70],[179,69],[177,63],[163,60],[157,51],[155,58],[142,59],[135,54],[140,50],[131,43],[127,39],[129,35],[126,35],[125,39.5],[119,38.5],[122,37],[121,29],[117,23],[108,21],[109,12],[105,9],[101,13],[103,2],[100,7],[98,16],[94,17],[90,22],[80,15],[78,8],[73,18],[67,25],[57,26],[50,30],[56,25],[59,22],[52,16],[43,13],[35,28],[35,36],[27,37],[28,41],[41,41.5],[47,42],[50,47],[60,52]],
      [[130,32],[136,34],[141,36],[142,42],[145,44],[141,45],[139,38],[131,34]],[[95,5],[98,1],[103,-5],[106,-5],[101,2]],[[109,1],[110,-2],[115,-4],[118,1],[117,7]],[[105,-6],[106,-7.8],[114,-8.8],[114,-7]],[[119,-2],[120,-5],[123,-5],[121,0],[125,1.5],[120,1.5]],[[120,18],[121,14],[122,8],[126,7],[122,18]]],
    australia:[[[114,-22],[115,-35],[130,-32],[138,-34],[144,-38],[150,-37],[153,-27],[146,-19],[142,-11],[140,-17],[136,-12],[130,-12],[122,-18]],[[131,-1],[138,-7],[141,-9],[150,-10],[141,-3]],[[173,-35],[172,-41],[167,-46],[171,-46],[178,-38]]],
    antarktika:[[[-178,-78],[-178,-88],[178,-88],[178,-78],[170,-73],[150,-69],[100,-66],[50,-67],[0,-70],[-30,-77],[-60,-74],[-60,-64],[-75,-72],[-120,-73],[-150,-76]]]
  },
  benua:()=>shuffle(dunia.BENUA).slice(0,6),
  samudra:()=>shuffle(Object.keys(dunia.SAMUDRA)).slice(0,3),
  CIRI:{terluas:'asia',terkecil:'australia',dingin:'antarktika',gurun:'afrika',hutan:'amerikaselatan',menara:'eropa'},
  ciri:()=>shuffle(Object.keys(dunia.CIRI)).slice(0,4).map(id=>({id,opsi:tiga(dunia.CIRI[id],dunia.BENUA)})),
  // --- landmarks and their country ---
  NEGARA:{piramida:'mesir',eiffel:'prancis',tembok:'cina',borobudur:'indonesia',fuji:'jepang',kakbah:'arab',jam:'inggris'},
  bangunan:()=>shuffle(Object.keys(dunia.NEGARA)).slice(0,5).map(id=>({id,opsi:tiga(dunia.NEGARA[id],Object.values(dunia.NEGARA))})),
  // hours ahead of UTC; only cities that keep the same time all year
  KOTA:{jakarta:7,tokyo:9,makkah:3,beijing:8,dubai:4},
  waktu(){const k=Object.keys(dunia.KOTA),ada=new Set();return Array.from({length:3},()=>{for(;;){const [a,b]=shuffle(k).slice(0,2),key=[a,b].sort()+'',beda=dunia.KOTA[b]-dunia.KOTA[a],j=6+rnd(13),t=j+beda;if(ada.has(key)||t<1||t>22||j-beda<1||j-beda>23)continue;ada.add(key);return {a,b,beda,jam:j,opsi:[t,j-beda,t+(rnd(2)?1:-1)]};}});},
  // map scale: 1 cm is s km
  skala:()=>shuffle([2,5,10,20,50,100]).slice(0,3).map(s=>{const c=3+rnd(6),b=s*(c+(rnd(2)?1:-1));return {s,c,opsi:[s*c,s+c===b?s+c+1:s+c,b]};})
};
K.dunia=dunia;
if(!K.kit||!K.tempat)return; // plain data only (tests)

const {m,PI,V}=K.kit,L=K.kit.L||((id)=>id),T=K.tempat,{box,part,ell,lathe,M}=K,esc=T.esc,X=T.mat;
const {put,grp,kid,me:player,wave,para,big,touch,cyl,ball,cone,quiz,gone}=T.alat;
const CO='#1b7fb5',SH='#125a82',v3=(x,y,z)=>new THREE.Vector3(x,y,z),no=o=>{o.traverse(c=>{c.raycast=()=>{};});return o;};
const tall=()=>K.camera.aspect<0.9;
const c2={laut:M(0x7cc3e6),lautD:M(0x68b4db),pasir:M(0xecd9a8),pasirD:M(0xe0ca92),batu:M(0xc9b48c),batuD:M(0xa8956f),abu:M(0x9b9d9a),abuD:M(0x7f827f),salju:M(0xf7fafc),biru:M(0x5b7fa8),besi:M(0x8a6b52)};
const glow=(c,o=1)=>new THREE.MeshBasicMaterial({color:c,toneMapped:false,transparent:o<1,opacity:o,depthWrite:o===1});
const NM=()=>({utara:L('Utara','North'),timurlaut:L('Timur laut','North-east'),timur:L('Timur','East'),tenggara:L('Tenggara','South-east'),selatan:L('Selatan','South'),baratdaya:L('Barat daya','South-west'),barat:L('Barat','West'),baratlaut:L('Barat laut','North-west')});
const NBN=()=>({asia:L('Asia','Asia'),afrika:L('Afrika','Africa'),amerikautara:L('Amerika Utara','North America'),amerikaselatan:L('Amerika Selatan','South America'),antarktika:L('Antarktika','Antarctica'),eropa:L('Eropa','Europe'),australia:L('Australia','Australia')});

const arah=()=>[L('Belum tepat. Bayangkan kamu berdiri di tengah kompas, lalu ikut berputar.','Not quite. Imagine standing in the middle of the compass and turn with it.'),L('Belum tepat. Cari hurufnya dulu, lalu turun sampai ke angkanya.','Not quite. Find the letter first, then go down to the number.'),L('Belum tepat. Mulai dari bendera, lalu hitung kotaknya satu per satu. Utara ada di atas.','Not quite. Start at the flag and count the squares one by one. North is at the top.')];
const benua=()=>[L('Itu bukan benua yang dicari. Perhatikan bentuk dan letaknya.','That is not the continent we are looking for. Look at its shape and place.'),L('Itu bukan samudra yang dicari. Benua apa saja yang ada di sekelilingnya?','That is not the ocean we are looking for. Which continents are around it?'),L('Belum tepat. Lihat lagi peta dan ingat ciri khas setiap benua.','Not quite. Look at the map again and think of what is special about each continent.')];
const keliling=()=>[L('Belum tepat. Perhatikan bentuk bangunannya dan ingat ceritanya.','Not quite. Look at the shape of the building and remember its story.'),L('Belum tepat. Lebih cepat berarti ditambah, lebih lambat berarti dikurangi.','Not quite. Ahead means you add, behind means you take away.'),L('Belum tepat. Kalikan jarak di peta dengan jarak untuk 1 cm.','Not quite. Multiply the distance on the map by what 1 cm stands for.')];

/* ---------- landmarks, about 1.6 high ---------- */
const BG={
  piramida(g){for(const [x,z,s] of [[-0.35,0.05,1],[0.62,-0.2,0.7],[0.5,0.5,0.38]]){const p=part(new THREE.ConeGeometry(0.85*s,1.05*s,4),c2.batu,g,[x,0.52*s,z],[0,PI/4,0]);for(let i=1;i<6;i++){const k=1-i/6;box(1.205*s*k,0.015,1.205*s*k,c2.batuD,g,[x,1.05*s*i/6,z],null,false);}p.castShadow=true;}},
  eiffel(g){const kaki=(y0,y1,a,b)=>{const h=y1-y0,l=Math.hypot(h,(a-b)*Math.SQRT2);for(const sx of [-1,1])for(const sz of [-1,1]){const o=box(0.09,l,0.09,c2.besi,g,[sx*(a+b)/2,(y0+y1)/2,sz*(a+b)/2]);o.quaternion.setFromUnitVectors(v3(0,1,0),v3(sx*(b-a),h,sz*(b-a)).normalize());}};kaki(0,0.5,0.45,0.27);kaki(0.5,0.95,0.25,0.13);box(0.72,0.07,0.72,c2.besi,g,[0,0.5,0]);box(0.4,0.06,0.4,c2.besi,g,[0,0.95,0]);part(new THREE.CylinderGeometry(0.035,0.17,0.75,4),c2.besi,g,[0,1.35,0],[0,PI/4,0]);box(0.12,0.05,0.12,c2.besi,g,[0,1.72,0]);part(cyl(0.012,0.16),c2.besi,g,[0,1.82,0]);for(const [x,z,r] of [[0,0.44,0],[0,-0.44,0],[0.44,0,PI/2],[-0.44,0,PI/2]])part(new THREE.TorusGeometry(0.33,0.03,8,24,PI),c2.besi,g,[x,0.13,z],[0,r,0]);},
  tembok(g){for(const [x,z,r] of [[-0.65,0.1,0.35],[0.65,0.1,-0.35]]){const w=grp(g,x,0,z,r);box(1.0,0.5,0.34,c2.abu,w,[0,0.25,0]);for(const s of [-1,1])for(let i=0;i<5;i++)box(0.12,0.12,0.06,c2.abuD,w,[-0.4+i*0.2,0.56,s*0.14],null,false);for(let r2=0;r2<3;r2++)box(1.005,0.012,0.345,c2.abuD,w,[0,0.12+r2*0.13,0],null,false);}
    box(0.62,1.0,0.6,c2.abu,g,[0,0.5,0]);box(0.72,0.07,0.7,c2.abuD,g,[0,1.0,0]);for(const a of [-1,1])for(let i=0;i<4;i++){box(0.12,0.13,0.08,c2.abuD,g,[-0.29+i*0.193,1.1,a*0.3],null,false);box(0.08,0.13,0.12,c2.abuD,g,[a*0.31,1.1,-0.29+i*0.193],null,false);}box(0.2,0.34,0.02,m.dark,g,[0,0.17,0.305],null,false);for(const s of [-1,1])box(0.11,0.17,0.02,m.dark,g,[s*0.16,0.72,0.305],null,false);},
  borobudur(g){for(let i=0;i<4;i++){const w=1.9-i*0.3;box(w,0.16,w,i%2?c2.abu:c2.abuD,g,[0,0.08+i*0.16,0]);}const st=(x,y,z,s)=>{part(lathe([[0,0],[0.1,0],[0.105,0.05],[0.085,0.12],[0.03,0.16],[0.02,0.26],[0,0.27]].map(([a,b])=>[a*s,b*s]),18),c2.abuD,g,[x,y,z]);};
    for(const [r,k,y] of [[0.42,12,0.64],[0.24,7,0.72]]){part(cyl(r+0.12,0.08,r+0.12,36),c2.abu,g,[0,y+0.04,0]);for(let i=0;i<k;i++)st(Math.cos(i/k*PI*2)*r,y+0.08,Math.sin(i/k*PI*2)*r,0.8);}st(0,0.8,0,2.2);for(let i=0;i<5;i++)for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]])st(a?a*0.86:-0.7+i*0.35,0.16,b?b*0.86:-0.7+i*0.35,0.6);},
  fuji(g){part(lathe([[0,0],[1.05,0],[0.78,0.22],[0.52,0.56],[0.3,1.0],[0.17,1.32],[0,1.28]],48),c2.biru,g);part(lathe([[0,0.93],[0.33,0.93],[0.305,1.0],[0.178,1.33],[0.16,1.35],[0,1.29]],48),c2.salju,g);for(let i=0;i<9;i++){const a=i/9*PI*2;part(ell(0.07,0.13,0.04,12,8),c2.salju,g,[Math.cos(a)*0.335,0.9,Math.sin(a)*0.335],[0,-a+PI/2,0],false);}for(let i=0;i<8;i++){const a=i/8*PI*2+0.2;part(cone(0.09,0.24,10),m.leaf,g,[Math.cos(a)*0.95,0.14,Math.sin(a)*0.95]);}},
  kakbah(g){box(1.9,0.05,1.9,c2.salju,g,[0,0.025,0]);box(0.86,0.95,0.94,m.dark,g,[0,0.53,0]);box(0.88,0.1,0.96,m.gold,g,[0,0.74,0],null,false);box(0.2,0.36,0.02,m.gold,g,[0.18,0.42,0.48],null,false);box(0.96,0.09,1.04,c2.abu,g,[0,0.09,0],null,false);part(new THREE.CylinderGeometry(0.3,0.3,0.14,24,1,false,-PI/2,PI),c2.salju,g,[0.62,0.12,0]);},
  jam(g){box(0.5,1.15,0.5,c2.batu,g,[0,0.57,0]);for(const s of [-1,1]){box(0.04,1.15,0.52,c2.batuD,g,[s*0.2,0.57,0],null,false);box(0.52,1.15,0.04,c2.batuD,g,[0,0.57,s*0.2],null,false);}box(0.6,0.42,0.6,c2.batu,g,[0,1.34,0]);for(const [x,z,r] of [[0,0.31,0],[0.31,0,PI/2],[-0.31,0,-PI/2]]){const f=grp(g,x,1.34,z,r);part(cyl(0.18,0.02),m.white,f,null,[PI/2,0,0],false);box(0.02,0.14,0.01,m.dark,f,[0,0.06,0.015],null,false);box(0.1,0.02,0.01,m.dark,f,[0.045,0,0.015],null,false);}part(new THREE.ConeGeometry(0.42,0.5,4),c2.abuD,g,[0,1.8,0],[0,PI/4,0]);part(cyl(0.02,0.2),m.gold,g,[0,2.12,0]);}
};
const peti=(g)=>{box(0.6,0.26,0.4,m.wood,g,[0,0.15,0]);const t=grp(g,0,0.28,-0.2);t.rotation.x=-0.9;part(new THREE.CylinderGeometry(0.2,0.2,0.6,20,1,false,0,PI),m.wood,t,[0,0,0.2],[0,0,PI/2]);for(const x of [-0.2,0.2])box(0.05,0.27,0.42,m.gold,g,[x,0.15,0],null,false);for(let i=0;i<9;i++)part(cyl(0.06,0.02),m.gold,g,[-0.2+(i%5)*0.1,0.29+(i%3)*0.02,-0.08+(i%2)*0.14],[0.3,0,i*0.7],false);};

K.addPack({
  units:[{id:'u18',premium:true,title:{id:'Jelajah Dunia',en:'Around the World'},color:CO,shade:SH}],
  episodes:[
  /* ---- compass and treasure map ---- */
  {
    id:'dun1',unit:'u18',no:43,says:arah,
    title:{id:'Kompas dan Peta Harta',en:'Compass and Treasure Map'},color:CO,shade:SH,icon:'search',
    blurb:{id:'Di alam: baca arah kompas, cari kotak di peta, dan ikuti petunjuk sampai ke harta',en:'Outdoors: read the compass, find squares on a map and follow the clues to the treasure'},time:200,max:400,
    goal:{id:'Penjelajah hebat tidak pernah tersesat! Baca arah mata angin, cari kotak di peta, lalu ikuti petunjuk sampai ke peti harta.',
          en:'A great explorer never gets lost! Read the compass, find squares on the map, then follow the clues to the treasure chest.'},
    how:{id:'Pilih arah yang benar · ketuk kotak di peta · ikuti langkah dari bendera · salah mengurangi 15 poin',en:'Choose the right direction · tap a square on the map · follow the steps from the flag · a mistake costs 15 points'},
    build(G,R){
      const U=T.begin(R,0xbfe6f7),W=U.W,lying=!tall();U.view(3.5,0.4,2.2);
      T.ground(W,40,14,x=>{x.fillStyle='#8cc56a';x.fillRect(0,0,256,256);for(let i=0;i<90;i++){x.fillStyle=i%2?'#7eb95c':'#9bd078';x.fillRect((i*53)%256,(i*97)%256,9,4);}});
      for(const [x,z,s] of [[-5.4,-4.4,1.2],[5.4,-4.2,1.3],[-6.6,-0.5,1.1],[6.6,-0.3,1.2]])T.tree(W,x,z,s);
      G.say(L('Pak Guru: "Jarum kompas selalu menunjuk ke utara. Dari situ kita tahu semua arah!"','Teacher: "A compass needle always points north. From there we can find every other direction!"'));
      G.task('kompas',L('Tebak 4 arah','Find 4 directions'),4,20);
      G.task('kotak',L('Temukan 4 kotak di peta','Find 4 squares on the map'),4,20);
      G.task('harta',L('Temukan 3 peti harta','Find 3 treasure chests'),3,30);
      const card=U.card(''),N=NM();let phase='',n=0;
      const v=K.view;v.phi=lying?0.72:0.55;v.tgt.y=0.4;
      /* part 1: a big compass on the ground, seen from above */
      const kp=put(U,new THREE.Group(),0,0,-0.2);part(cyl(2.0,0.14,2.05,60),m.woodD,kp,[0,0.07,0]);part(cyl(1.82,0.05,1.82,60),m.white,kp,[0,0.15,0]);
      for(let i=0;i<8;i++){const a=i/8*PI*2,s=i%2?0.75:1.35,h=grp(kp,0,0.185,0,-a);const sh=new THREE.Shape();sh.moveTo(-0.17,0);sh.lineTo(0,s);sh.lineTo(0.17,0);sh.closePath();const o=part(new THREE.ExtrudeGeometry(sh,{depth:0.02+(i%2?0:0.02),bevelEnabled:false}),i===0?m.red:i%2?c2.lautD:m.blue,h,null,[-PI/2,0,0]);o.castShadow=false;}
      const jr=grp(kp,0,0.3,0);{const sh=new THREE.Shape();sh.moveTo(-0.13,-0.5);sh.lineTo(-0.13,0.55);sh.lineTo(-0.36,0.55);sh.lineTo(0,1.15);sh.lineTo(0.36,0.55);sh.lineTo(0.13,0.55);sh.lineTo(0.13,-0.5);sh.closePath();part(new THREE.ExtrudeGeometry(sh,{depth:0.09,bevelEnabled:false}),m.yellow,jr,null,[-PI/2,0,0]);}part(cyl(0.2,0.14),m.dark,jr,[0,0.05,0]);
      const tagU=U.tag(grp(kp,0,0.2,-2.0),N.utara,{dy:0.1,color:'#d7262e',cls:'big'}),putar=d=>-dunia.MATA.indexOf(d)*PI/4;
      const BL={1:L('kanan','right'),[-1]:L('kiri','left')};
      const q1=quiz(U,G,card,{list:dunia.kompas().map(q=>({...q,to:q.opsi[0],opsi:q.opsi.map(x=>N[x])})),task:'kompas',basis:28,title:i=>L(`Arah ${i+1} dari 4`,`Direction ${i+1} of 4`),hint:()=>arah()[0],
        body:q=>q.jenis==='belok'?para(q.belok.length===1?L(`Kamu menghadap ke ${N[q.dari].toLowerCase()}, lalu belok ${BL[q.belok[0]]}. Ke mana kamu menghadap sekarang?`,`You face ${N[q.dari].toLowerCase()}, then turn ${BL[q.belok[0]]}. Which way do you face now?`):L(`Kamu menghadap ke ${N[q.dari].toLowerCase()}, lalu belok ${BL[q.belok[0]]} dua kali. Ke mana kamu menghadap sekarang?`,`You face ${N[q.dari].toLowerCase()}, then turn ${BL[q.belok[0]]} twice. Which way do you face now?`),'margin:0')
          :q.jenis==='antara'?para(L(`Arah apa yang tepat di antara ${N[q.a].toLowerCase()} dan ${N[q.b].toLowerCase()}?`,`Which direction is halfway between ${N[q.a].toLowerCase()} and ${N[q.b].toLowerCase()}?`),'margin:0')
          :para(L(`Arah apa yang berlawanan dengan ${N[q.dari].toLowerCase()}?`,`Which direction is opposite ${N[q.dari].toLowerCase()}?`),'margin:0'),
        show:q=>{const a=jr.rotation.y,b=putar(q.dari);K.tween(350,k=>{jr.rotation.y=a+(b-a)*k;});},
        right:q=>{const a=jr.rotation.y;if(q.jenis==='belok'){const d=-q.belok.reduce((x,y)=>x+y,0)*PI/2;K.tween(900,k=>{jr.rotation.y=a+d*k;}).then(()=>{jr.rotation.y=putar(q.to);});}else{let b=putar(q.to);if(b>a)b-=PI*2;if(a-b>PI)b+=PI*2;K.tween(700,k=>{jr.rotation.y=a+(b-a)*k;}).then(()=>{jr.rotation.y=putar(q.to);});}},pos:()=>V(0,1.6,0),gap:1700,next:()=>{gone(U,kp);tagU.remove();peta();p2();}});
      /* the map */
      const S=lying?0.98:1.04,px=x=>(x-2.5)*S+0.15,pz=y=>(y-2)*S+0.05,cells=[],mp=put(U,new THREE.Group(),0,0,0),things=[];let busy=false,flag=null,trail=[];
      function peta(){box(6*S+0.5,0.08,5*S+0.5,m.woodD,mp,[0.15,0.04,0.05]);
        const A=c2.pasir,B=c2.pasirD;for(let y=0;y<dunia.BARIS;y++)for(let x=0;x<dunia.KOLOM;x++){const g=put(U,new THREE.Group(),px(x),0.08,pz(y));box(S-0.05,0.05,S-0.05,(x+y)%2?A:B,g,[0,0.025,0],null,false);g.userData.tap=()=>tap(x,y,g);cells.push(g);}
        for(let x=0;x<dunia.KOLOM;x++)U.tag(grp(mp,px(x),0.1,pz(0)-S*0.62),dunia.HURUF[x],{dy:0.05,color:CO,cls:'big'});for(let y=0;y<dunia.BARIS;y++)U.tag(grp(mp,px(0)-S*0.72,0.1,pz(y)),String(y+1),{dy:-0.12,color:CO,cls:'big'});
        const us=dunia.kotak().concat(dunia.kotak()).filter((c,i,a)=>a.findIndex(d=>d+''===c+'')===i);us.forEach(([x,y],i)=>{const g=no(grp(mp,px(x)+0.22,0.13,pz(y)-0.22));if(i%3===0){part(cyl(0.03,0.22),X.trunk,g,[0,0.11,0]);part(ball(0.15),m.leaf,g,[0,0.3,0]);}else if(i%3===1){part(ell(0.17,0.12,0.13),X.stone,g,[0,0.08,0]);}else part(cone(0.18,0.3,20),c2.batuD,g,[0,0.15,0]);});}
      const ks=dunia.kotak(),hr=dunia.harta();
      function p2(){phase='kotak';card.title(L(`Kotak peta ${n+1} dari 4`,`Map square ${n+1} of 4`));card.set(para(L('Setiap kotak punya huruf dan angka. Ketuk kotak ini:','Every square has a letter and a number. Tap this square:'),'margin:0 0 4px')+big(dunia.nama(ks[n]),30));card.fold(false);busy=false;}
      const NL=(a,s)=>L(`${s} kotak ke ${N[a].toLowerCase()}`,`${s} squares ${N[a].toLowerCase()}`);
      function p3(){phase='harta';trail.splice(0).forEach(o=>gone(U,o));if(flag)gone(U,flag);const q=hr[n];flag=put(U,new THREE.Group(),px(q.awal[0]),0.13,pz(q.awal[1]));part(cyl(0.34,0.02),m.red,flag,[0,0.012,0],null,false);part(cyl(0.03,0.75),m.dark,flag,[0,0.37,0]);box(0.36,0.24,0.02,m.red,flag,[0.19,0.62,0]);no(flag);U.hop(flag,0.3);
        card.title(L(`Peta harta ${n+1} dari 3`,`Treasure map ${n+1} of 3`));card.set(para(L('Mulai dari bendera merah. Di kotak mana hartanya? Ketuk!','Start at the red flag. In which square is the treasure? Tap it!'))+`<ul>${q.kaki.map(([a,s],i)=>`<li><b>${i+1}</b><span>${esc(NL(a,s))}</span></li>`).join('')}</ul>`);card.fold(false);busy=false;}
      function tap(x,y,g){if(!G.running||busy||!phase)return;const t=phase==='kotak'?ks[n]:hr[n].tuju,v=V(px(x),0.9,pz(y));if(t[0]!==x||t[1]!==y){U.wrong(G,15,v);G.say(arah()[phase==='kotak'?1:2]);U.hop(g,0.06,220);return;}
        busy=true;G.done(phase,v);
        if(phase==='kotak'){const o=no(put(U,new THREE.Group(),px(x),0.13,pz(y)));part(cyl(0.36,0.03),m.green,o);U.hop(o,0.15);things.push(o);n++;U.after(1100,()=>{if(n<4)p2();else{things.splice(0).forEach(q=>gone(U,q));n=0;p3();}});return;}
        const q=hr[n];let [a,b]=q.awal,w=0;for(const [d,s] of q.kaki)for(let i=0;i<s;i++){a+=dunia.LANGKAH[d][0];b+=dunia.LANGKAH[d][1];const c=[a,b];U.after(100+w++*150,()=>{const o=no(put(U,new THREE.Group(),px(c[0]),0.15,pz(c[1])));part(cyl(0.1,0.04),m.red,o);trail.push(o);K.sfx('pick');});}
        U.after(250+w*150,()=>{const o=no(put(U,new THREE.Group(),px(x),0.13,pz(y),0.2));peti(o);o.scale.setScalar(1.15);trail.push(o);U.hop(o,0.35);K.sfx('chest');});n++;U.after(2300+w*150,()=>{if(n<3)p3();});}
      q1.show();
    }
  },
  /* ---- continents and oceans ---- */
  {
    id:'dun2',unit:'u18',no:44,says:benua,
    title:{id:'Benua dan Samudra',en:'Continents and Oceans'},color:CO,shade:SH,icon:'star-round',
    blurb:{id:'Di atas peta dunia raksasa: temukan benua, samudra, dan ciri khasnya',en:'On a giant world map: find the continents, the oceans and what is special about them'},time:180,max:370,
    goal:{id:'Bumi punya tujuh benua dan beberapa samudra yang luas. Temukan semuanya di peta raksasa, lalu tebak benua dari ciri khasnya!',
          en:'The Earth has seven continents and several huge oceans. Find them on the giant map, then guess the continent from what is special about it!'},
    how:{id:'Ketuk benua yang diminta · ketuk pelampung di samudra · pilih benua yang cocok · salah mengurangi 15 poin',en:'Tap the continent you are asked for · tap the buoy in the ocean · choose the right continent · a mistake costs 15 points'},
    build(G,R){
      const U=T.begin(R,0xd9eef8),lying=!tall();U.view(4.05,0.3,2.0);
      G.say(L('Bu Guru: "Sebagian besar permukaan Bumi tertutup air. Makanya Bumi tampak biru dari angkasa!"','Teacher: "Most of the surface of the Earth is covered by water. That is why it looks blue from space!"'));
      G.task('benua',L('Temukan 6 benua','Find 6 continents'),6,15);
      G.task('samudra',L('Temukan 3 samudra','Find 3 oceans'),3,20);
      G.task('ciri',L('Tebak 4 benua','Guess 4 continents'),4,20);
      const card=U.card(''),v=K.view;v.phi=lying?0.6:0.42;v.tgt.y=0.2;
      const KX=0.0222,KY=0.0285,N=NBN();let phase='',n=0,busy=false;
      T.ground(U.W,40,10,x=>{x.fillStyle='#e9e2d2';x.fillRect(0,0,256,256);x.fillStyle='#e2d9c6';x.fillRect(0,0,128,128);x.fillRect(128,128,128,128);});
      box(360*KX+0.4,0.1,180*KY+0.4,m.woodD,U.W,[0,0.03,0]);box(360*KX+0.15,0.06,180*KY+0.15,c2.laut,U.W,[0,0.07,0],null,false);
      for(let i=1;i<12;i++)box(0.012,0.004,180*KY,c2.lautD,U.W,[(-180+i*30)*KX,0.102,0],null,false);for(let i=1;i<6;i++)box(360*KX,0.004,0.012,c2.lautD,U.W,[0,0.102,(-90+i*30)*KY],null,false);
      const WR={asia:0xf0b43c,afrika:0xe5824a,amerikautara:0x6db35a,amerikaselatan:0xa9c94a,antarktika:0xf4f8fb,eropa:0xb486d0,australia:0xe2719a},gb={};
      // where the name goes: middle of the mainland, by hand
      const TG={asia:[92,45],afrika:[20,5],amerikautara:[-102,45],amerikaselatan:[-60,-14],antarktika:[20,-80],eropa:[28,50],australia:[134,-25]};
      for(const id of dunia.BENUA){const g=put(U,new THREE.Group(),0,0.1,0),mt=M(WR[id]);dunia.TANAH[id].forEach(p=>{const s=new THREE.Shape();p.forEach(([a,b],i)=>s[i?'lineTo':'moveTo'](a*KX,b*KY));s.closePath();part(new THREE.ExtrudeGeometry(s,{depth:0.09,bevelEnabled:false}),mt,g,null,[-PI/2,0,0]);});g.userData.tap=()=>tap(id);g.userData.mt=mt;gb[id]=g;}
      const at=([a,b],y=0.2)=>v3(a*KX,y,-b*KY),bs=dunia.benua(),ss=dunia.samudra(),NS={pasifik:L('Samudra Pasifik','Pacific Ocean'),atlantik:L('Samudra Atlantik','Atlantic Ocean'),hindia:L('Samudra Hindia','Indian Ocean'),arktik:L('Samudra Arktik','Arctic Ocean')};
      const tb=[],ts=[],lepas=a=>a.splice(0).forEach(t=>t.remove()); // the names on the map: continents, then oceans (together they would cover each other)
      const nama=id=>{const o=put(U,new THREE.Group(),0,0,0);o.position.copy(at(TG[id]));tb.push(U.tag(o,N[id],{dy:0.08,color:CO}));};
      function p1(){phase='benua';card.title(L(`Benua ${n+1} dari 6`,`Continent ${n+1} of 6`));card.set(para(L('Ketuk benua ini di peta:','Tap this continent on the map:'),'margin:0 0 4px')+big(N[bs[n]],22));card.fold(false);busy=false;}
      function tap(id){if(!G.running||busy||phase!=='benua')return;const g=gb[id],p=at(TG[id],0.9);if(id!==bs[n]){U.wrong(G,15,p);if(!g.userData.nm)G.say(benua()[0]);return;}
        busy=true;g.userData.nm=true;U.hop(g,0.35);nama(id);G.done('benua',p);n++;U.after(1200,()=>{if(n<6)p1();else{for(const k of dunia.BENUA)if(!gb[k].userData.nm)nama(k);n=0;p2();}});}
      /* oceans: buoys */
      const pl={};
      function p2(){lepas(tb);if(!pl.pasifik)for(const id in dunia.SAMUDRA){const g=put(U,new THREE.Group(),0,0,0),h=grp(g);g.position.copy(at(dunia.SAMUDRA[id],0.1));part(cyl(0.2,0.08,0.24),m.red,h,[0,0.05,0]);part(cone(0.13,0.28,20),m.white,h,[0,0.23,0]);part(ball(0.06),m.red,h,[0,0.4,0]);part(new THREE.TorusGeometry(0.33,0.025,8,30),glow(0xffffff,0.85),h,[0,0.02,0],[PI/2,0,0],false);touch(g,[0.8,0.6,0.62],[0,0.22,0]);U.tick((dt,t)=>{h.position.y=Math.sin(t*2.4+g.position.x)*0.03;});g.userData.tap=()=>tapS(id);pl[id]=g;}
        phase='samudra';card.title(L(`Samudra ${n+1} dari 3`,`Ocean ${n+1} of 3`));card.set(para(L('Ketuk pelampung di samudra ini:','Tap the buoy in this ocean:'),'margin:0 0 4px')+big(NS[ss[n]],20));card.fold(false);busy=false;}
      function tapS(id){if(!G.running||busy||phase!=='samudra'||pl[id].userData.nm)return;const p=at(dunia.SAMUDRA[id],1);if(id!==ss[n]){U.wrong(G,15,p);G.say(benua()[1]);return;}
        busy=true;pl[id].userData.nm=true;U.hop(pl[id],0.4);ts.push(U.tag(pl[id],NS[id],{dy:-0.05,below:true,color:'#125a82'}));G.done('samudra',p);n++;U.after(1300,()=>{if(n<3)p2();else{phase='';lepas(ts);for(const k in pl)gone(U,pl[k]);dunia.BENUA.forEach(nama);q3.show();}});}
      /* facts */
      const FQ={terluas:L('Benua mana yang paling luas dan paling banyak penduduknya?','Which continent is the largest and has the most people?'),terkecil:L('Benua mana yang paling kecil dan menjadi rumah kanguru?','Which continent is the smallest and the home of the kangaroo?'),dingin:L('Benua mana yang hampir seluruhnya tertutup es?','Which continent is almost completely covered by ice?'),gurun:L('Di benua mana Gurun Sahara dan Sungai Nil berada?','On which continent are the Sahara Desert and the river Nile?'),hutan:L('Di benua mana sebagian besar hutan hujan Amazon berada?','On which continent is most of the Amazon rainforest?'),menara:L('Di benua mana Prancis, Italia, dan Jerman berada?','On which continent are France, Italy and Germany?')};
      let sorot=null;U.tick((dt,t)=>{for(const k of dunia.BENUA)gb[k].userData.mt.emissive.setHex(k===sorot&&Math.sin(t*9)>0?0x554400:0);});
      const q3=quiz(U,G,card,{list:dunia.ciri().map(q=>({...q,to:q.opsi[0],opsi:q.opsi.map(x=>N[x])})),task:'ciri',basis:28,title:i=>L(`Teka-teki benua ${i+1} dari 4`,`Continent puzzle ${i+1} of 4`),hint:()=>benua()[2],body:q=>para(FQ[q.id],'margin:0'),show:()=>{sorot=null;},right:q=>{sorot=q.to;U.hop(gb[q.to],0.3);},pos:q=>at(TG[q.to],1),gap:1700,next:()=>{sorot=null;}});
      p1();
    }
  },
  /* ---- landmarks, time, scale ---- */
  {
    id:'dun3',unit:'u18',no:45,says:keliling,
    title:{id:'Keliling Dunia',en:'A Trip Around the World'},color:CO,shade:SH,icon:'people',
    blurb:{id:'Kenali bangunan dan gunung terkenal, hitung beda waktu, dan baca skala peta',en:'Get to know famous places, work out time differences and read the scale of a map'},time:210,max:400,
    goal:{id:'Siapkan kopermu! Tebak negara dari tempat terkenalnya, hitung pukul berapa di kota lain, lalu ukur jarak sebenarnya dari peta.',
          en:'Pack your bags! Guess the country from its famous place, work out what time it is in another city, then find the real distance on a map.'},
    how:{id:'Pilih negara yang tepat · hitung beda waktunya · kalikan jarak di peta dengan skalanya · salah mengurangi 15 poin',en:'Choose the right country · work out the time difference · multiply the distance on the map by the scale · a mistake costs 15 points'},
    build(G,R){
      const U=T.taman(R),tl=tall();U.view(tl?2.3:3.1,0.6,1.9);K.view.phi=1.15;
      G.say(L('Pak Guru: "Bumi berputar, jadi waktu di setiap tempat berbeda. Saat kita bangun, ada anak lain yang baru tidur!"','Teacher: "The Earth turns, so the time is different in every place. When we wake up, other children are just going to bed!"'));
      G.task('negara',L('Tebak 5 negara','Guess 5 countries'),5,16);
      G.task('waktu',L('Hitung 3 beda waktu','Work out 3 time differences'),3,30);
      G.task('skala',L('Hitung 3 jarak di peta','Work out 3 distances on a map'),3,30);
      const card=U.card('');let now=[];const keep=o=>{now.push(o);return o;},clear=()=>now.splice(0).forEach(o=>{if(o.el)o.remove();else gone(U,o);});const me=player(U,tl?-1.8:-2.7,-0.8,0.5);kid(U,'guruL',tl?1.9:2.8,-0.9,-0.5);
      const NN={mesir:L('Mesir','Egypt'),prancis:L('Prancis','France'),cina:L('Cina','China'),indonesia:L('Indonesia','Indonesia'),jepang:L('Jepang','Japan'),arab:L('Arab Saudi','Saudi Arabia'),inggris:L('Inggris','England')};
      const NT={piramida:L('Piramida Giza','Pyramids of Giza'),eiffel:L('Menara Eiffel','Eiffel Tower'),tembok:L('Tembok Besar','Great Wall'),borobudur:L('Candi Borobudur','Borobudur Temple'),fuji:L('Gunung Fuji','Mount Fuji'),kakbah:L('Kakbah','The Kaaba'),jam:L('Menara jam Big Ben','Big Ben clock tower')};
      const alas=(r=1.25,x=0)=>{const g=keep(put(U,new THREE.Group(),x,0,0.7));part(cyl(r,0.08,r,48),m.white,g,[0,0.04,0]);return g;};
      const q1=quiz(U,G,card,{list:dunia.bangunan().map(q=>({...q,opsi:q.opsi.map(x=>NN[x])})),task:'negara',basis:28,title:i=>L(`Tempat terkenal ${i+1} dari 5`,`Famous place ${i+1} of 5`),hint:()=>keliling()[0],body:()=>para(L('Di negara mana tempat ini berada?','In which country is this place?'),'margin:0'),
        show:q=>{clear();const g=alas(),h=grp(g,0,0.08,0);BG[q.id](h);h.rotation.y=-0.4;h.scale.setScalar(1.08);U.hop(h,0.2);keep(U.tag(grp(g,0,0,1.3),NT[q.id],{dy:0,below:true,color:CO}));U.tick(dt=>{if(h.parent&&g.parent)h.rotation.y+=dt*0.25;});},pos:()=>V(0,2.2,0.7),next:()=>q2.show()});
      /* part 2: two clocks under the sky of each city */
      const KT={jakarta:L('Jakarta','Jakarta'),tokyo:L('Tokyo','Tokyo'),makkah:L('Makkah','Makkah'),beijing:L('Beijing','Beijing'),dubai:L('Dubai','Dubai')},pukul=j=>j+':00';
      const siang=M(0x9adcf7),malam=M(0x26305c);
      const jamKota=(x,j,nm)=>{const g=keep(put(U,new THREE.Group(),x,0,0.5)),sky=box(1.75,1.65,0.08,j==null?m.grey:(j>=6&&j<18)?siang:malam,g,[0,1.2,-0.1]);box(1.85,0.1,0.14,m.woodD,g,[0,0.33,-0.1]);for(const s of [-1,1])box(0.1,0.35,0.3,m.woodD,g,[s*0.6,0.17,-0.1]);const benda=grp(g,0.55,1.72,0);
        const sinar=k=>{benda.clear();part(cyl(0.17,0.03),glow(k?0xffd23a:0xf2f0d8),benda,null,[PI/2,0,0],false);if(!k){part(cyl(0.15,0.035),malam,benda,[-0.07,0.05,0.004],[PI/2,0,0],false);}};if(j!=null)sinar(j>=6&&j<18);
        part(cyl(0.56,0.07,0.56,44),m.white,g,[-0.1,1.12,0.02],[PI/2,0,0]);part(new THREE.TorusGeometry(0.56,0.045,10,44),m.red,g,[-0.1,1.12,0.05]);for(let i=0;i<12;i++){const a=i/12*PI*2;box(i%3?0.025:0.045,i%3?0.07:0.11,0.01,m.dark,g,[-0.1+Math.sin(a)*0.46,1.12+Math.cos(a)*0.46,0.06],[0,0,-a],false);}
        const mn=grp(g,-0.1,1.12,0.075),jm=grp(g,-0.1,1.12,0.085);box(0.03,0.42,0.012,m.dark,mn,[0,0.19,0],null,false);box(0.05,0.28,0.012,m.red,jm,[0,0.12,0],null,false);part(cyl(0.04,0.04),m.dark,g,[-0.1,1.12,0.08],[PI/2,0,0],false);const set=h=>{jm.rotation.z=-h/12*PI*2;mn.rotation.z=-(h%1)*PI*2;};jm.visible=mn.visible=j!=null;if(j!=null)set(j);
        keep(U.tag(grp(g,0,0,0.1),nm,{dy:0.3,below:true,color:CO}));return {g,set,buka(j2,dari){jm.visible=mn.visible=true;sky.material=(j2>=6&&j2<18)?siang:malam;sinar(j2>=6&&j2<18);K.tween(900,k=>set(dari+(j2-dari)*k));}};};
      let jk=null;
      const q2=quiz(U,G,card,{list:dunia.waktu().map(q=>({...q,t:q.opsi[0],opsi:q.opsi.map(pukul)})),task:'waktu',basis:28,title:i=>L(`Beda waktu ${i+1} dari 3`,`Time difference ${i+1} of 3`),hint:()=>keliling()[1],
        body:q=>para(q.beda>0?L(`Di ${KT[q.a]} sekarang pukul ${pukul(q.jam)}. Waktu di ${KT[q.b]} lebih cepat ${q.beda} jam.`,`It is ${pukul(q.jam)} in ${KT[q.a]}. The time in ${KT[q.b]} is ahead by ${q.beda} h.`):L(`Di ${KT[q.a]} sekarang pukul ${pukul(q.jam)}. Waktu di ${KT[q.b]} lebih lambat ${-q.beda} jam.`,`It is ${pukul(q.jam)} in ${KT[q.a]}. The time in ${KT[q.b]} is behind by ${-q.beda} h.`))+para(L(`Pukul berapa di ${KT[q.b]}?`,`What time is it in ${KT[q.b]}?`),'margin:0;font-weight:900'),
        show:q=>{clear();const d=tl?1.02:1.15;jamKota(-d,q.jam,KT[q.a]);jk=jamKota(d,null,KT[q.b]);},right:q=>{jk.buka(q.t,q.jam);K.sfx('tick');},pos:()=>V(1,2.2,0.5),gap:2200,next:()=>q3.show()});
      /* part 3: a ruler on a map */
      const q3=quiz(U,G,card,{list:dunia.skala().map(q=>({...q,opsi:q.opsi.map(x=>L(`${x} km`,`${x} km`))})),task:'skala',basis:28,title:i=>L(`Skala peta ${i+1} dari 3`,`Map scale ${i+1} of 3`),hint:()=>keliling()[2],
        body:q=>para(L(`1 cm di peta sama dengan ${q.s} km sebenarnya.`,`1 cm on the map is ${q.s} km in real life.`))+para(L(`Jarak kedua bendera di peta ${q.c} cm. Berapa jarak sebenarnya?`,`The two flags are ${q.c} cm apart on the map. How far is it really?`),'margin:0;font-weight:900'),
        show:q=>{clear();const g=keep(put(U,new THREE.Group(),0,0.8,0.7)),h=grp(g);h.rotation.x=0.75;for(const x of [-1.5,1.5])box(0.1,1.15,0.1,m.wood,g,[x,-0.24,-0.45]);const u=0.36,x0=-1.8;box(4.2,0.06,2.0,c2.pasir,h);for(const [x,z,a,b] of [[-1.2,-0.55,0.55,0.25],[0.9,-0.5,0.7,0.28],[0.1,-0.75,0.4,0.15]])part(ell(a,0.02,b),m.leaf,h,[x,0.03,z],null,false);part(ell(0.8,0.02,0.16),c2.laut,h,[-0.2,0.035,-0.42],null,false);
          box(3.9,0.05,0.42,m.yellow,h,[0,0.07,0.62]);for(let i=0;i<=10;i++)box(0.022,0.01,i%5?0.12:0.2,m.dark,h,[x0+i*u,0.1,0.5],null,false);
          for(const i of [0,q.c]){const f=grp(h,x0+i*u,0.05,0.25);f.rotation.x=-0.75;part(cyl(0.022,0.62),m.white,f,[0,0.31,0]);box(0.3,0.2,0.02,i?m.blue:m.red,f,[0.16,0.52,0]);keep(U.tag(grp(h,x0+i*u,0.1,0.78),String(i),{dy:-0.05,below:true,color:CO,cls:'big'}));}
          box(q.c*u,0.02,0.04,m.red,h,[x0+q.c*u/2,0.045,0.25],null,false);U.hop(g,0.12);},pos:()=>V(0,2,0.7),next:()=>wave(U,me)});
      q1.show();
    }
  }]
});
})();
