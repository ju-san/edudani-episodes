/* Episode pack: Unit "Olahraga & Sportivitas" (olr1-olr3): sports and their gear, scores with archery and swimming, fair play.
   Needs tempat.js listed before it in index.json. Everything is picked at random by K.olah, plain data without 3D, checked by test/olahraga.mjs. */
(function(){
const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};
const lain=(b,a,n=2)=>[b,...shuffle([...new Set(a)].filter(x=>x>0&&x!==b)).slice(0,n)];

const olah={
  // --- gear and its sport ---
  ALAT:['bulutangkis','panahan','renang','berkuda','futsal','tenismeja','basket','tenis'],
  // names that could also fit the same gear are never offered together
  MIRIP:[['bulutangkis','tenis'],['tenis','tenismeja']],
  alat:()=>shuffle(olah.ALAT).slice(0,6).map(id=>({id,opsi:[id,...shuffle(olah.ALAT.filter(x=>x!==id&&!olah.MIRIP.some(p=>p.includes(x)&&p.includes(id)))).slice(0,2)]})),
  // --- players of one team on the field ---
  TIM:{futsal:5,sepakbola:11,basket:5,voli:6,takraw:3,ganda:2},
  tim:()=>shuffle(Object.keys(olah.TIM)).slice(0,4).map(id=>{const n=olah.TIM[id];return {id,n,opsi:lain(n,[n+1,n-1,n+3,n+2])};}),
  NET:['bulutangkis','tenis','tenismeja','voli'],TANPA:['panahan','renang','berkuda','lari'],
  net:()=>shuffle([...olah.NET,...olah.TANPA]),
  // --- archery: hit exactly the total with 2 or 3 arrows; jawab is one way to do it ---
  CINCIN:[10,8,5,2],
  panah:()=>{const s=new Set();return [2,3,3,3].map(k=>{for(;;){const j=Array.from({length:k},()=>pick(olah.CINCIN)),n=j.reduce((a,b)=>a+b,0);if(new Set(j).size<2||s.has(n))continue;s.add(n);return {k,n,jawab:j};}});},
  // --- a league table: 3 points for a win, 1 for a draw; the last one asks for the difference ---
  klasemen:()=>[0,1,2].map(i=>{const t=()=>({w:1+rnd(4),d:rnd(4),l:rnd(3)}),p=x=>x.w*3+x.d;for(;;){const a=t(),b=t(),n=i<2?p(a):p(a)-p(b);if(n<(i<2?4:1)||i<2&&!a.d)continue;return i<2?{a,n,opsi:lain(n,[n+1,n-1,a.w+a.d,n+3])}:{a,b,n,opsi:lain(n,[n+1,n+2,n-1,n+3])};}}),
  // --- swimming times in hundredths of a second; juara: which place is asked for ---
  renang:()=>[[1,10],[1,1],[2,1]].map(([juara,l])=>{for(;;){const b=2800+rnd(8)*100,w=[0,1,2,3].map(()=>b+rnd(24)*l*(l===1?7:1)+(l===1?rnd(10):0)),u=w.slice().sort((x,y)=>x-y);if(new Set(w).size<4)continue;return {juara,w,i:w.indexOf(u[juara-1])};}}),
  // --- fair play ---
  SIKAP:['kalah','menang','jatuh','salah','cadangan','curang'],
  sikap:()=>shuffle(olah.SIKAP).slice(0,5),
  // --- passing: two attacks of three passes; every time two of the three team mates are blocked ---
  oper:()=>[0,1].map(()=>{let d=1;return [0,1,2].map(()=>{const bebas=rnd(3),q={dari:d,bebas};d=bebas;return q;});}),
  BAIK:['air','buah','tidur','handuk','sepatu'],BURUK:['permen','soda','gim','gorengan'],
  siap:()=>shuffle([...olah.BAIK,...shuffle(olah.BURUK).slice(0,3)])
};
K.olah=olah;
if(!K.kit||!K.tempat)return; // plain data only (tests)

const {P,m,PI,V}=K.kit,L=K.kit.L||((id)=>id),T=K.tempat,{box,part,ell,lathe,M}=K,esc=T.esc,X=T.mat;
const {put,grp,kid,me:player,wave,para,big,touch,cyl,ball,cone,quiz,gone,panggung,simpan,cari}=T.alat;
const CO='#2f9e5b',SH='#1d6e3d',v3=(x,y,z)=>new THREE.Vector3(x,y,z),tall=()=>K.camera.aspect<0.9;
const glow=(c,o=1)=>new THREE.MeshBasicMaterial({color:c,toneMapped:false,transparent:o<1,opacity:o,depthWrite:o===1});
const steel=M(0xaab3bc,{rough:0.35}),krem=M(0xf1dfbd),coklat=M(0x7a4e2c),jala=M(0xf7f7f7,{opacity:0.75}),kristal=M(0xcfeaf7,{opacity:0.55}),biruL=glow(0x9fdcff);
const ring=(g,r,t,mt,p,rot,arc=PI*2)=>part(new THREE.TorusGeometry(r,t,10,36,arc),mt,g,p,rot);
const angka=(v,d=2)=>v.toLocaleString(K.locale?K.locale():'id-ID',{minimumFractionDigits:d,maximumFractionDigits:d});

/* ---------- things ---------- */
const raket=(g,c,r=0.3,p=0.75)=>{const o=grp(g);const k=ring(o,r,0.03,c,[0,p+r,0]);k.scale.y=1.2;for(let i=-2;i<3;i++){box(0.008,r*2.1,0.008,m.white,o,[i*r*0.32,p+r,0],null,false);box(r*1.8,0.008,0.008,m.white,o,[0,p+r+i*r*0.38,0],null,false);}part(cyl(0.025,p*0.75),steel,o,[0,p*0.62-0.02,0]);part(cyl(0.045,p*0.42),m.dark,o,[0,p*0.2,0]);return o;};
const kok=(g,x,y,z,s=1)=>{const o=grp(g,x,y,z);o.scale.setScalar(s);part(cone(0.2,0.3,14),m.white,o,[0,0.2,0],[PI,0,0]);part(ball(0.085,16,12),m.red,o,[0,0.05,0]);return o;};
const jaring=(g,w,h,y=0,z=0)=>{const o=grp(g,0,y,z);for(const s of [-1,1])part(cyl(0.035,y+h),m.dark,o,[s*w/2,(h-y)/2,0]);box(w,0.05,0.03,m.white,o,[0,h,0],null,false);for(let i=0;i<=Math.round(w/0.13);i++)box(0.01,h*0.6,0.01,jala,o,[-w/2+i*0.13,h*0.7,0],null,false);for(let i=1;i<4;i++)box(w,0.01,0.01,jala,o,[0,h*(0.4+i*0.15),0],null,false);return o;};
const orang=(g,mt,x=0,z=0,s=1)=>{const o=grp(g,x,0,z);o.scale.setScalar(s);part(cone(0.2,0.55,24),mt,o,[0,0.3,0]);part(ball(0.13,20,14),krem,o,[0,0.68,0]);part(new THREE.SphereGeometry(0.14,20,10,0,PI*2,0,PI/2),m.dark,o,[0,0.69,0]);return o;};
const bolaBasket=(g,x,y,z,r=0.22)=>{const o=grp(g,x,y,z);part(ball(r),m.orange,o);for(const a of [[0,0,0],[PI/2,0,0],[0,PI/2,0]])ring(o,r*1.005,0.009,m.dark,null,a);return o;};
const bolaSepak=(g,x,y,z,r=0.24)=>{const o=grp(g,x,y,z);part(ball(r),m.white,o);for(const [a,b] of [[0,0.1],[1.26,0.5],[2.5,0.5],[3.77,0.5],[5.03,0.5],[0.63,-0.45],[1.9,-0.45],[3.1,-0.45],[4.4,-0.45],[5.65,-0.45],[0,1.45]]){const h=grp(o);h.rotation.order='YXZ';h.rotation.set(-b,a,0);part(new THREE.CylinderGeometry(r*0.3,r*0.3,0.012,5),m.dark,h,[0,0,r*0.975],[PI/2,0,0],false);}return o;};
const AT={
  bulutangkis(g){const r=raket(g,m.red,0.3,0.7);r.rotation.z=0.45;r.position.x=0.15;kok(g,0.42,0.03,0.25,1.2);},
  panahan(g){const b=grp(g,-0.2,0.72,0);ring(b,0.62,0.035,m.woodD,[-0.25,0,0],[0,0,-PI/2+0.35],PI-0.7);box(0.012,1.17,0.012,m.white,b,[-0.04,0,0],null,false);box(0.07,0.24,0.08,m.dark,b,[0.37,0,0]);const p=grp(b,0.25,0,0.05);part(cyl(0.02,1.1),m.wood,p,null,[0,0,PI/2]);part(cone(0.05,0.13,12),steel,p,[0.6,0,0],[0,0,-PI/2]);for(const s of [-1,1])box(0.2,0.09,0.012,m.red,p,[-0.46,s*0.05,0],[0,0,s*-0.3],false);},
  renang(g){for(const s of [-1,1]){part(ell(0.21,0.15,0.09),X.water,g,[s*0.24,0.62,0.1]);ring(g,0.19,0.035,m.dark,[s*0.24,0.62,0.12]).scale.set(1.1,0.8,1);}box(0.1,0.04,0.04,m.dark,g,[0,0.62,0.12]);ring(g,0.42,0.025,m.dark,[0,0.62,0.05],[PI/2,0,0],PI*1).rotation.set(-PI/2,0,0);box(0.85,0.09,0.55,m.blue,g,[0,0.1,0.15]);box(0.6,0.1,0.12,m.yellow,g,[0,0.1,0.15],null,false);},
  berkuda(g){part(cyl(0.3,0.95),m.wood,g,[0,0.42,0],[0,0,PI/2]);for(const x of [-0.36,0.36])for(const z of [-0.18,0.18])box(0.07,0.42,0.07,m.woodD,g,[x,0.2,z],[z*-0.8,0,0]);part(ell(0.4,0.12,0.33),coklat,g,[0,0.75,0]);part(ell(0.1,0.16,0.18),coklat,g,[0.33,0.86,0]);part(ell(0.08,0.14,0.25),coklat,g,[-0.36,0.86,0]);for(const z of [-0.34,0.34]){box(0.05,0.36,0.02,coklat,g,[0,0.55,z]);ring(g,0.09,0.02,steel,[0,0.3,z]);}},
  futsal(g){for(const s of [-1,1])part(cyl(0.035,0.8),m.red,g,[s*0.58,0.4,-0.25]);part(cyl(0.035,1.2),m.red,g,[0,0.8,-0.25],[0,0,PI/2]);for(let i=0;i<9;i++)box(0.01,0.8,0.01,jala,g,[-0.52+i*0.13,0.4,-0.45],[-0.2,0,0],false);for(let i=0;i<5;i++)box(1.1,0.01,0.01,jala,g,[0,0.1+i*0.16,-0.47+i*0.03],null,false);bolaSepak(g,0.1,0.24,0.25);},
  tenismeja(g){for(const [x,c,r] of [[-0.22,m.red,0.4],[0.28,m.dark,-0.4]]){const o=grp(g,x,0.55,0);o.rotation.z=r;part(cyl(0.29,0.06),c,o,[0,0.15,0],[PI/2,0,0]);box(0.1,0.4,0.07,m.wood,o,[0,-0.24,0]);}part(ball(0.09),m.white,g,[0.05,0.09,0.4]);},
  basket(g){part(cyl(0.045,1.1),steel,g,[0,0.55,-0.35]);box(0.85,0.55,0.05,m.white,g,[0,1.2,-0.3]);box(0.3,0.22,0.055,m.red,g,[0,1.14,-0.298],null,false);box(0.25,0.17,0.06,m.white,g,[0,1.14,-0.297],null,false);ring(g,0.19,0.022,m.orange,[0,1.02,-0.06],[PI/2,0,0]);for(let i=0;i<10;i++)box(0.008,0.25,0.008,jala,g,[Math.sin(i*0.628)*0.16,0.9,-0.06+Math.cos(i*0.628)*0.16],null,false);bolaBasket(g,0.3,0.22,0.3);},
  tenis(g){const r=raket(g,m.blue,0.33,0.62);r.rotation.z=-0.4;r.position.x=-0.15;part(ball(0.12),M(0xd6e84a),g,[0.42,0.12,0.25]);}
};
const TM={futsal(g){bolaSepak(g,0,0.3,0,0.3);},sepakbola(g){AT.futsal(g);},basket(g){bolaBasket(g,0,0.3,0,0.3);},
  voli(g){jaring(g,1.3,1.0,0,-0.2);part(ball(0.22),m.yellow,g,[0.1,0.22,0.25]);for(const a of [0.4,-0.4])ring(g,0.222,0.012,m.blue,[0.1,0.22,0.25],[a,a,0]);},
  takraw(g){const o=grp(g,0,0.33,0);part(ball(0.29),m.wood,o);for(let i=0;i<6;i++)ring(o,0.3,0.025,i%2?m.woodD:krem,null,[i*0.52,i*0.9,0]);},
  ganda(g){AT.bulutangkis(g);}};
const NE={
  bulutangkis(g){jaring(g,1.2,1.05,0,-0.1);kok(g,0.25,0.95,0.15,0.9).rotation.z=2.2;},
  tenis(g){jaring(g,1.3,0.55,0,0);part(ball(0.11),M(0xd6e84a),g,[0.2,0.8,0.1]);const r=raket(grp(g,-0.45,0.1,0.3),m.blue,0.2,0.4);r.rotation.z=0.4;},
  tenismeja(g){box(1.3,0.06,0.8,m.blue,g,[0,0.55,0]);box(1.3,0.062,0.03,m.white,g,[0,0.552,0],null,false);for(const x of [-0.5,0.5])for(const z of [-0.3,0.3])box(0.05,0.53,0.05,m.dark,g,[x,0.27,z]);box(0.02,0.15,0.86,m.white,g,[0,0.65,0]);part(ball(0.06),m.orange,g,[0.35,0.85,0.1]);},
  voli(g){TM.voli(g);},
  panahan(g){[[0.5,m.white],[0.38,m.blue],[0.26,m.red],[0.13,m.yellow]].forEach(([r,c],i)=>part(cyl(r,0.05),c,g,[0,0.8,i*0.012],[PI/2,0,0],i===0));for(const s of [-1,1])box(0.06,1.1,0.06,m.woodD,g,[s*0.25,0.5,-0.12],[0,0,s*-0.25]);},
  renang(g){box(1.3,0.12,1.0,X.stone,g,[0,0.06,0]);box(1.15,0.02,0.85,X.water,g,[0,0.125,0],null,false);for(const z of [-0.14,0.14])for(let i=0;i<8;i++)part(ball(0.035,10,8),i%2?m.red:m.white,g,[-0.5+i*0.143,0.15,z],null,false);part(ball(0.1),m.yellow,g,[0.1,0.18,0.28]);},
  berkuda(g){AT.berkuda(g);},
  lari(g){box(1.3,0.03,1.0,M(0xc9583f),g,[0,0.02,0]);for(const z of [-0.25,0.05,0.35])box(1.3,0.005,0.025,m.white,g,[0,0.038,z],null,false);for(const s of [-1,1])part(cyl(0.03,0.95),m.dark,g,[0.35,0.48,s*0.42]);box(0.04,0.22,0.9,m.white,g,[0.35,0.88,0]);for(let i=0;i<4;i++)box(0.045,0.11,0.11,m.dark,g,[0.35,0.82+(i%2)*0.11,-0.33+i*0.22],null,false);}
};
const piala=(g,s=2.2,x=0)=>{const t=P.trophy();t.scale.setScalar(s);t.position.x=x;g.add(t);return t;};
const SI={
  kalah(g){piala(g,1.9,0.4);for(const [x,s] of [[-0.55,1],[-0.12,-1]])box(0.38,0.13,0.15,x<-0.3?m.blue:m.red,g,[x,0.62,0.1],[0,0,s*0.12]);part(ell(0.13,0.12,0.11),krem,g,[-0.33,0.63,0.1]);},
  menang(g){piala(g,2.4);for(const s of [-1,1])part(new THREE.OctahedronGeometry(0.1),m.yellow,g,[s*0.5,0.95,0]);},
  jatuh(g){bolaSepak(g,-0.45,0.22,0.2,0.22);box(0.62,0.42,0.34,m.white,g,[0.28,0.22,0]);box(0.22,0.07,0.02,m.red,g,[0.28,0.22,0.175],null,false);box(0.07,0.22,0.021,m.red,g,[0.28,0.22,0.175],null,false);ring(g,0.1,0.025,m.red,[0.28,0.43,0],null,PI);},
  salah(g){orang(g,m.dark,-0.2,0,1.25);box(0.2,0.3,0.03,m.yellow,g,[0.25,1.05,0.1],[0,0,-0.15]);part(cyl(0.02,0.4),krem,g,[0.12,0.78,0.08],[0,0,-0.55]);},
  cadangan(g){T.bench(g,0,0,1.3);orang(grp(g,-0.35,0.36,0),m.green,0,0,0.8);bolaSepak(g,0.3,0.6,0,0.18);},
  curang(g){jaring(g,1.2,0.9,0,-0.15);box(1.3,0.02,0.05,m.white,g,[0,0.02,0.3],null,false);kok(g,-0.2,0.02,0.42,1);}
};
const SA={
  air(g){part(lathe([[0,0],[0.22,0],[0.23,0.62],[0.12,0.76],[0,0.76]],28),X.sky,g);part(cyl(0.12,0.16),m.blue,g,[0,0.83,0]);box(0.47,0.2,0.02,m.white,g,[0,0.35,0.225],null,false);},
  buah(g){for(const [x,z,c] of [[-0.25,0,m.red],[0.22,0.15,m.orange]])part(ball(0.23),c,g,[x,0.24,z]);for(let i=0;i<3;i++){const b=grp(g,0.05,0.12+i*0.08,-0.3,i*0.12);ring(b,0.42,0.075,m.yellow,[0,0.3,0],[0,0,PI*1.2],PI*0.6);}},
  tidur(g){box(1.2,0.22,0.75,m.wood,g,[0,0.16,0]);box(1.15,0.12,0.7,X.sheet,g,[0,0.31,0]);part(ell(0.16,0.07,0.25),m.white,g,[-0.42,0.41,0]);box(0.72,0.09,0.72,X.quilt,g,[0.2,0.38,0]);const s=new THREE.Shape();s.absarc(0,0,0.24,1.015,5.268,false);s.absarc(0.12,0,0.204,-1.538,1.538,true);part(new THREE.ExtrudeGeometry(s,{depth:0.05,bevelEnabled:false}),m.yellow,g,[0.25,1.05,0],[0,0,0.45]);},
  handuk(g){for(let i=0;i<3;i++)box(0.85,0.14,0.55,[m.teal,m.white,m.teal][i],g,[0,0.08+i*0.15,0],[0,i*0.05,0]);const r=grp(g,0,0.57,0);part(cyl(0.14,0.7),m.yellow,r,null,[0,0,PI/2]);},
  sepatu(g){for(const s of [-1,1]){const o=grp(g,s*0.22,0,0,s*0.12);box(0.27,0.07,0.72,m.white,o,[0,0.05,0]);part(ell(0.14,0.13,0.24),m.blue,o,[0,0.14,0.15]);box(0.25,0.24,0.3,m.blue,o,[0,0.2,-0.18]);box(0.17,0.02,0.18,m.white,o,[0,0.26,0.1],[0.35,0,0],false);}},
  permen(g){for(const [x,z,c] of [[-0.3,0,m.pink],[0.3,0.1,m.purple],[0,-0.25,m.yellow]]){const o=grp(g,x,0.17,z,x);part(ball(0.16),c,o);for(const s of [-1,1])part(cone(0.12,0.17,8),c,o,[s*0.22,0,0],[0,0,s*PI/2]);}},
  soda(g){part(cyl(0.22,0.72),m.red,g,[0,0.38,0]);part(cyl(0.2,0.04),steel,g,[0,0.76,0]);box(0.45,0.16,0.02,m.white,g,[0,0.4,0.215],[0,0,0.25],false);for(const [x,y] of [[-0.12,0.92],[0.08,1.02],[0,1.15]])part(ball(0.05,12,8),kristal,g,[x,y,0],null,false);},
  gim(g){box(1.05,0.65,0.09,m.dark,g,[0,0.65,-0.15]);box(0.94,0.54,0.02,biruL,g,[0,0.65,-0.1],null,false);box(0.5,0.05,0.3,m.dark,g,[0,0.03,-0.15]);box(0.1,0.3,0.08,m.dark,g,[0,0.18,-0.15]);const c=grp(g,0,0.12,0.3);box(0.45,0.1,0.22,m.white,c);for(const s of [-1,1])part(ell(0.13,0.07,0.17),m.white,c,[s*0.24,0,0.03]);part(cyl(0.03,0.03),m.red,c,[0.17,0.07,0],null,false);},
  gorengan(g){part(lathe([[0,0],[0.25,0],[0.45,0.08],[0.43,0.09],[0.24,0.03],[0,0.03]],36),m.white,g);for(let i=0;i<7;i++)part(ell(0.14,0.07,0.1),m.gold,g,[Math.cos(i*2.4)*0.2*(i%6?1:0),0.1+Math.floor(i/6)*0.1,Math.sin(i*2.4)*0.2*(i%6?1:0)],[0,i,0]);}
};

const kenal=()=>[L('Belum tepat. Perhatikan bentuk alatnya. Dipakai di mana, ya?','Not quite. Look at the shape. Where would you use it?'),L('Belum tepat. Bayangkan satu tim yang sedang bertanding.','Not quite. Picture one team during a match.'),L('Olahraga itu tidak memakai net. Cari yang lain.','That sport has no net. Look for another one.')];
const skor=()=>[L('Jumlahnya belum pas. Hitung sisa poin yang kamu butuhkan sebelum memanah.','The total is not right. Work out how many points you still need before you shoot.'),L('Belum tepat. Kalikan jumlah menang dengan 3, lalu tambah jumlah seri.','Not quite. Multiply the wins by 3, then add the draws.'),L('Belum tepat. Yang tercepat adalah yang waktunya paling sedikit.','Not quite. The fastest swimmer has the shortest time.')];
const juara=()=>[L('Belum tepat. Juara sejati menghormati lawan dan wasit.','Not quite. A true champion respects the other team and the referee.'),L('Bolanya terhalang lawan! Cari teman yang jalurnya kosong.','An opponent is in the way! Look for a team mate with a clear path.'),L('Itu tidak membuat badanmu kuat bertanding.','That does not make you strong for a match.')];

K.addPack({
  units:[{id:'u26',premium:true,title:{id:'Olahraga & Sportivitas',en:'Sports & Fair Play'},color:CO,shade:SH}],
  episodes:[
  /* ---- sports ---- */
  {
    id:'olr1',unit:'u26',no:67,says:kenal,
    title:{id:'Kenali Olahraganya',en:'Know Your Sports'},color:CO,shade:SH,icon:'search',
    blurb:{id:'Di lapangan: tebak olahraga dari alatnya, hitung pemain satu tim, dan cari yang memakai net',en:'On the sports field: guess the sport from its gear, count the players in a team and find the net sports'},time:210,max:345,
    goal:{id:'Dari panahan sampai berkuda, semuanya seru! Tebak olahraga dari alatnya, hitung jumlah pemainnya, lalu cari yang memakai net.',
          en:'From archery to horse riding, every sport is fun! Guess the sport from its gear, work out how many play, then find the ones with a net.'},
    how:{id:'Pilih nama olahraganya · pilih jumlah pemain satu tim · ketuk olahraga yang memakai net · salah mengurangi 15 poin',en:'Choose the name of the sport · choose the number of players in a team · tap the sports with a net · a mistake costs 15 points'},
    build(G,R){
      const U=T.lapangan(R),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Pak Guru: "Bergerak setiap hari membuat tubuh kuat dan hati gembira!"','Teacher: "Moving every day makes your body strong and your heart happy!"'));
      G.task('alat',L('Tebak 6 olahraga','Guess 6 sports'),6,14);
      G.task('tim',L('Hitung pemain 4 tim','Count the players of 4 teams'),4,20);
      G.task('net',L('Cari 4 olahraga dengan net','Find 4 sports with a net'),4,12);
      const card=U.card('');let now=null;const me=player(U,tl?-1.8:-2.9,-1.7,0.5);kid(U,'guruL',tl?1.8:2.9,-1.8,-0.5);
      const NO={bulutangkis:L('Bulu tangkis','Badminton'),panahan:L('Panahan','Archery'),renang:L('Renang','Swimming'),berkuda:L('Berkuda','Horse riding'),futsal:L('Futsal','Futsal'),tenismeja:L('Tenis meja','Table tennis'),basket:L('Bola basket','Basketball'),tenis:L('Tenis','Tennis'),voli:L('Bola voli','Volleyball'),lari:L('Lari','Running')};
      const tampil=(f,id)=>{if(now)gone(U,now);now=panggung(U,0,0.6,1.05);const h=grp(now,0,0.08,0,-0.25);f[id](h);h.scale.setScalar(1.2);U.hop(h,0.2);};
      const q1=quiz(U,G,card,{list:olah.alat().map(q=>({id:q.id,opsi:q.opsi.map(x=>NO[x])})),task:'alat',title:i=>L(`Olahraga apa ini? ${i+1} dari 6`,`Which sport is it? ${i+1} of 6`),hint:()=>kenal()[0],body:()=>para(L('Alat ini dipakai untuk olahraga apa?','Which sport uses this gear?'),'margin:0;font-weight:900'),show:q=>tampil(AT,q.id),pos:()=>V(0,2,0.6),next:()=>q2.show()});
      const QT={futsal:L('Berapa pemain satu tim futsal di lapangan, termasuk penjaga gawang?','How many players does a futsal team have on the court, with the goalkeeper?'),sepakbola:L('Berapa pemain satu tim sepak bola di lapangan, termasuk penjaga gawang?','How many players does a football team have on the field, with the goalkeeper?'),basket:L('Berapa pemain satu tim bola basket di lapangan?','How many players does a basketball team have on the court?'),voli:L('Berapa pemain satu tim bola voli di lapangan?','How many players does a volleyball team have on the court?'),takraw:L('Sepak takraw memakai bola rotan. Berapa pemain satu regu?','Sepak takraw is played with a rattan ball. How many players are in a team?'),ganda:L('Berapa pemain satu tim bulu tangkis ganda?','How many players are in a badminton doubles team?')};
      const q2=quiz(U,G,card,{list:olah.tim(),task:'tim',basis:28,title:i=>L(`Pemain satu tim ${i+1} dari 4`,`Players in a team ${i+1} of 4`),hint:()=>kenal()[1],body:q=>para(QT[q.id],'margin:0'),show:q=>tampil(TM,q.id),
        right:q=>{gone(U,now);now=put(U,new THREE.Group(),0,0,0.6);const k=tl?4:6;for(let i=0;i<q.n;i++){const b=Math.floor(i/k),isi=Math.min(k,q.n-b*k),o=orang(now,[m.red,m.blue,m.green,m.orange][q.n%4],(i%k-(isi-1)/2)*0.78,b*0.9-0.3,1.15);o.visible=false;U.after(i*90,()=>{o.visible=true;K.sfx('tick');U.hop(o,0.2,240);});}},pos:()=>V(0,1.8,0.6),gap:2500,next:()=>{gone(U,now);now=null;p3();}});
      function p3(){card.title(L('Olahraga dengan net','Sports with a net'));card.set(para(L('Ketuk 4 olahraga yang dimainkan melewati net di tengah lapangan.','Tap the 4 sports that are played over a net in the middle.'),'margin:0'));card.fold(false);cari(U,G,{ids:olah.net(),benar:id=>olah.NET.includes(id),nama:NO,model:NE,task:'net',color:CO,hint:()=>kenal()[2],next:()=>wave(U,me)});}
      q1.show();
    }
  },
  /* ---- scores ---- */
  {
    id:'olr2',unit:'u26',no:68,says:skor,
    title:{id:'Panahan dan Papan Skor',en:'Archery and Scores'},color:CO,shade:SH,icon:'star',
    blurb:{id:'Di lapangan: panah sampai jumlahnya pas, hitung poin klasemen, dan cari perenang tercepat',en:'On the sports field: shoot arrows to reach the exact total, work out league points and find the fastest swimmer'},time:240,max:375,
    goal:{id:'Atlet juga pintar berhitung! Panah sampai jumlah poinnya pas, hitung poin di klasemen, lalu bandingkan waktu para perenang.',
          en:'Athletes are good at sums too! Shoot until the total is exactly right, work out the points in the table, then compare the swimmers\' times.'},
    how:{id:'Pilih lingkaran sasaran sampai jumlahnya pas · pilih jumlah poin · ketuk lintasan perenang · salah mengurangi 15 poin',en:'Choose rings until the total is right · choose the number of points · tap the swimmer\'s lane · a mistake costs 15 points'},
    build(G,R){
      const U=T.lapangan(R),tl=tall();U.view(tl?2.4:3.4,0.4,1.9);
      G.say(L('Bu Guru: "Memanah butuh tenang dan sabar. Tarik napas, bidik, lalu lepaskan!"','Teacher: "Archery needs calm and patience. Breathe in, aim, then let go!"'));
      G.task('panah',L('Kenai 4 jumlah yang pas','Hit 4 exact totals'),4,24);
      G.task('klasemen',L('Hitung 3 poin tim','Work out 3 scores'),3,24);
      G.task('renang',L('Cari 3 perenang','Find 3 swimmers'),3,22);
      const card=U.card('');let phase='',n=0,tembak=[];const kp=simpan(U),me=player(U,tl?-1.75:-2.8,0.4,2.4);kid(U,'guruP',tl?1.8:2.8,-1.6,-0.5);
      /* part 1: a big target */
      const ps=olah.panah(),WC=[[1.55,m.white,2],[1.16,m.blue,5],[0.77,m.red,8],[0.38,m.yellow,10]],tg=kp.keep(put(U,new THREE.Group(),0,1.62,-0.9)),anak=simpan(U);tg.rotation.x=-0.12;
      for(const s of [-1,1])box(0.12,3.0,0.12,m.woodD,tg,[s*0.75,-0.35,-0.25],[0,0,s*-0.2]);
      WC.forEach(([r,c,v],i)=>{const g=grp(tg,0,0,i*0.03);part(cyl(r,0.07,r,56),c,g,null,[PI/2,0,0],i===0);ring(g,r,0.012,m.dark,[0,0,0.036]);g.userData.tap=()=>lepas(v);const l=K.canvasTex(64,64,x=>{x.fillStyle=v===8||v===5?'#fff':'#17202b';x.font='900 46px Nunito, sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(String(v),32,35);}),p=new THREE.Mesh(new THREE.PlaneGeometry(0.34,0.34),new THREE.MeshBasicMaterial({map:l,transparent:true}));p.position.set(0,i<3?-r+0.2:0,0.05);g.add(p);});
      const soal=()=>{const q=ps[n],s=tembak.reduce((a,b)=>a+b,0);card.set(big(L(`Target: ${q.n} poin`,`Target: ${q.n} points`),21)+para(L(`Pakai tepat ${q.k} anak panah.`,`Use exactly ${q.k} arrows.`),'text-align:center;margin:0 0 6px')+`<p dir="ltr" style="margin:0;text-align:center;font-size:20px;font-weight:900">${[...tembak,...Array(q.k-tembak.length).fill('?')].join(' + ')}${tembak.length?' = '+s:''}</p><div class="opts">${olah.CINCIN.map(v=>`<button type="button" data-p="${v}" style="flex-basis:20%">${v}</button>`).join('')}</div>`);};
      const p1=()=>{phase='panah';tembak=[];anak.clear();card.title(L(`Panahan ${n+1} dari 4`,`Archery ${n+1} of 4`));soal();card.fold(false);};
      card.on(b=>{if(b.dataset.p)lepas(+b.dataset.p);});
      function lepas(v){if(!G.running||phase!=='panah')return;const q=ps[n],i=WC.findIndex(w=>w[2]===v),r1=WC[i][0],r0=i<3?WC[i+1][0]:0,r=(r0+r1)/2,a=0.5+tembak.length*1.7+rnd(10)*0.05,e=v3(Math.cos(a)*r*(i===3?0.5:1),1.62+Math.sin(a)*r*(i===3?0.5:1),-0.78),s=v3(me.position.x+0.3,0.95,me.position.z);
        tembak.push(v);const p=anak.keep(put(U,new THREE.Group(),s.x,s.y,s.z));part(cyl(0.022,0.8),m.woodD,p,[0,0,0.4],[PI/2,0,0]);part(cone(0.045,0.12,12),steel,p,[0,0,-0.03],[-PI/2,0,0]);for(const k of [0,PI/2])box(0.15,0.012,0.2,m.orange,p,[0,0,0.72],[0,0,k],false);p.lookAt(p.position.clone().multiplyScalar(2).sub(e));K.sfx('pick');K.tween(330,k=>p.position.lerpVectors(s,e,k)).then(()=>{if(U.alive())K.sfx('drop');});soal();
        if(tembak.length<q.k)return;phase='';const w=V(0,2.6,-0.6),ok=tembak.reduce((x,y)=>x+y,0)===q.n;U.after(480,()=>{if(!ok){U.wrong(G,15,w);G.say(skor()[0]);U.after(900,p1);return;}G.done('panah',w);n++;U.after(1500,()=>{if(n<4)p1();else{anak.clear();kp.clear();me.position.set(tl?-1.8:-2.9,0,-1.7);me.rotation.y=0.5;q2.show();}});});}
      /* part 2: blocks for wins and draws */
      const baris=(nm,t,c)=>`<tr><th style="text-align:start;color:${c}">${esc(nm)}</th><td>${t.w}</td><td>${t.d}</td><td>${t.l}</td></tr>`,NM=[L('Tim Merah','Red team'),L('Tim Biru','Blue team')];let now=null;
      const q2=quiz(U,G,card,{list:olah.klasemen(),task:'klasemen',basis:28,title:i=>L(`Klasemen ${i+1} dari 3`,`League table ${i+1} of 3`),hint:()=>skor()[1],
        body:q=>para(L('Menang = 3 poin, seri = 1 poin, kalah = 0.','A win = 3 points, a draw = 1 point, a loss = 0.'),'margin:0 0 4px')+`<table style="width:100%;border-collapse:collapse;text-align:center;font-weight:900;margin:0 0 6px"><tr style="font-size:12px;color:#5d6670"><th></th><th>${esc(L('Menang','Won'))}</th><th>${esc(L('Seri','Drawn'))}</th><th>${esc(L('Kalah','Lost'))}</th></tr>${baris(NM[0],q.a,'#d7262e')}${q.b?baris(NM[1],q.b,'#2f6ea8'):''}</table>`+para(q.b?L('Berapa selisih poin kedua tim?','How many points are between the two teams?'):L('Berapa poin Tim Merah?','How many points does the red team have?'),'margin:0;font-weight:900'),
        show:q=>{if(now)gone(U,now);now=put(U,new THREE.Group(),0,0,0.5);[q.a,q.b].filter(Boolean).forEach((t,j,a)=>{const g=grp(now,a.length>1?(j?1.05:-1.05):0,0,0);box(1.9,0.06,1.5,m.wood,g,[0,0.03,0]);for(let i=0;i<t.w;i++)for(let k=0;k<3;k++)box(0.3,0.26,0.3,j?m.blue:m.red,g,[-0.6+i*0.38,0.2+k*0.28,-0.3]);for(let i=0;i<t.d;i++)box(0.3,0.26,0.3,m.yellow,g,[-0.6+i*0.38,0.2,0.35]);});},
        right:q=>card.set(big(q.b?`(${q.a.w} × 3 + ${q.a.d}) − (${q.b.w} × 3 + ${q.b.d}) = ${q.n}`:`${q.a.w} × 3 + ${q.a.d} = ${q.n}`,q.b?18:24)),pos:()=>V(0,1.9,0.5),gap:2400,next:()=>{gone(U,now);now=null;n=0;p3();}});
      /* part 3: a pool with four lanes */
      const rs=olah.renang(),WR=[m.red,m.blue,m.yellow,m.green],WH=['#d7262e','#2f6ea8','#b98a00','#2f9e5b'],NW=[L('Topi merah','Red cap'),L('Topi biru','Blue cap'),L('Topi kuning','Yellow cap'),L('Topi hijau','Green cap')],pj=tl?4.4:6.0;let kolam=null,rn=[];
      const daftar=ok=>`<ul>${rs[n].w.map((w,i)=>`<li class="${ok&&i===rs[n].i?'ok':''}"><b style="background:${WH[i]};color:#fff">${ok&&i===rs[n].i?'✓':''}</b><span>${esc(NW[i])}: <bdi>${angka(w/100)}</bdi></span></li>`).join('')}</ul>`;
      function p3(){phase='renang';rn.splice(0).forEach(g=>gone(U,g));if(!kolam){kolam=put(U,new THREE.Group(),0,0,0.6);box(pj+0.5,0.1,3.7,X.stone,kolam,[0,0.05,0]);box(pj+0.1,0.02,3.3,X.water,kolam,[0,0.105,0],null,false);for(let j=1;j<4;j++)for(let i=0;i<Math.round(pj/0.3);i++)part(ball(0.045,10,8),i%2?m.red:m.white,kolam,[-pj/2+0.15+i*0.3,0.13,-1.65+j*0.825],null,false);}
        card.title(L(`Lomba renang ${n+1} dari 3`,`Swimming race ${n+1} of 3`));card.set(para(rs[n].juara===1?L('Ini waktu mereka dalam detik. Siapa juara 1? Ketuk perenangnya!','These are their times in seconds. Who came first? Tap the swimmer!'):L('Ini waktu mereka dalam detik. Siapa juara 2? Ketuk perenangnya!','These are their times in seconds. Who came second? Tap the swimmer!'))+daftar(false));card.fold(false);
        rn=WR.map((c,i)=>{const g=put(U,new THREE.Group(),-pj/2+0.45,0.12,0.6-1.24+i*0.825);part(ell(0.3,0.09,0.13),m.dark,g,[-0.32,0.0,0]);part(ball(0.15),krem,g,[0.05,0.06,0]);part(new THREE.SphereGeometry(0.165,22,12,0,PI*2,0,PI*0.6),c,g,[0.04,0.07,0]);g.userData.kiri=part(cyl(0.045,0.34),krem,g,[0.18,0.08,-0.17],[0,0,PI/2]);touch(g,[1.5,0.6,0.8],[0.1,0.2,0]);g.userData.tap=()=>pilih(i,g);return g;});}
      function pilih(i,g){if(!G.running||phase!=='renang')return;const w=V(g.position.x+0.3,1.1,g.position.z);if(i!==rs[n].i){U.wrong(G,15,w);G.say(skor()[2]);U.hop(g,0.08,240);return;}
        phase='';G.done('renang',w);card.set(daftar(true));K.sfx('pick');const b=Math.min(...rs[n].w),a=Math.max(...rs[n].w)-b||1;rn.forEach((o,j)=>{const x0=o.position.x,x1=pj/2-0.35-(rs[n].w[j]-b)/a*1.3;K.tween(1900,k=>{o.position.x=x0+(x1-x0)*k;o.position.y=0.12+Math.sin(k*28+j)*0.025;o.userData.kiri.rotation.y=k*30;});});
        n++;U.after(3300,()=>{if(n<3)p3();else wave(U,me);});}
      p1();
    }
  },
  /* ---- fair play ---- */
  {
    id:'olr3',unit:'u26',no:69,says:juara,
    title:{id:'Juara Sejati',en:'A True Champion'},color:CO,shade:SH,icon:'trophy',
    blurb:{id:'Di lapangan: pilih sikap sportif, oper bola sampai gol, dan siapkan tubuh sebelum bertanding',en:'On the sports field: choose fair play, pass the ball until you score and get ready for the match'},time:230,max:360,
    goal:{id:'Juara sejati bukan hanya yang menang! Tunjukkan sikap sportif, bekerja sama mengoper bola, lalu siapkan tubuhmu untuk bertanding.',
          en:'A true champion is more than a winner! Show fair play, work together to pass the ball, then get your body ready for the match.'},
    how:{id:'Pilih sikap yang sportif · ketuk teman yang jalurnya kosong · ketuk bekal yang sehat · salah mengurangi 15 poin',en:'Choose fair play · tap the team mate with a clear path · tap what is healthy · a mistake costs 15 points'},
    build(G,R){
      const U=T.lapangan(R),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Pak Guru: "Menang tidak sombong, kalah tidak marah. Itulah sportivitas!"','Teacher: "Do not boast when you win, do not be angry when you lose. That is fair play!"'));
      G.task('sikap',L('Pilih 5 sikap sportif','Choose fair play 5 times'),5,18);
      G.task('oper',L('Oper bola 6 kali','Pass the ball 6 times'),6,14);
      G.task('siap',L('Pilih 5 bekal atlet','Choose 5 things an athlete needs'),5,10);
      const card=U.card('');let phase='',now=null;const kp=simpan(U),me=player(U,tl?-1.8:-2.9,-1.8,0.5);kid(U,'guruL',tl?1.8:2.9,-1.9,-0.5);
      const QS={kalah:[L('Timmu kalah di final. Apa yang kamu lakukan?','Your team loses the final. What do you do?'),L('Menjabat tangan lawan dan memberi selamat','Shake hands and congratulate them'),L('Membanting raket','Throw your racket down'),L('Mengatakan wasitnya curang','Say that the referee cheated')],
        menang:[L('Timmu menang besar. Apa yang kamu lakukan?','Your team wins by a lot. What do you do?'),L('Bersyukur dan tetap menghargai lawan','Be thankful and still respect the others'),L('Mengejek tim yang kalah','Make fun of the losing team'),L('Bilang kamu tidak terkalahkan','Say nobody can ever beat you')],
        jatuh:[L('Pemain lawan jatuh dan kesakitan. Apa yang kamu lakukan?','A player from the other team falls and is hurt. What do you do?'),L('Berhenti dan menolongnya','Stop and help'),L('Terus bermain supaya gol','Play on to score'),L('Menertawakannya','Laugh')],
        salah:[L('Menurutmu keputusan wasit keliru. Apa yang kamu lakukan?','You think the referee made a mistake. What do you do?'),L('Menerima dan bertanya dengan sopan','Accept it and ask politely'),L('Berteriak kepada wasit','Shout at the referee'),L('Keluar dari lapangan','Walk off the field')],
        cadangan:[L('Hari ini kamu menjadi pemain cadangan. Apa yang kamu lakukan?','Today you are a substitute. What do you do?'),L('Menyemangati teman satu tim','Cheer for your team'),L('Cemberut dan pulang','Sulk and go home'),L('Berharap temanmu cedera','Hope that a team mate gets hurt')],
        curang:[L('Kok jatuh di luar garis, tetapi hanya kamu yang melihatnya. Apa yang kamu lakukan?','The shuttlecock lands outside the line, but only you saw it. What do you do?'),L('Mengatakan yang sebenarnya','Tell the truth'),L('Diam supaya dapat poin','Keep quiet to win the point'),L('Bilang tidak melihat','Say you did not see it')]};
      const q1=quiz(U,G,card,{list:olah.sikap().map(id=>({id,opsi:QS[id].slice(1)})),task:'sikap',title:i=>L(`Sikap sportif ${i+1} dari 5`,`Fair play ${i+1} of 5`),hint:()=>juara()[0],body:q=>para(QS[q.id][0],'margin:0'),show:q=>{if(now)gone(U,now);now=panggung(U,0,0.6,1.05);const h=grp(now,0,0.08,0,-0.25);SI[q.id](h);h.scale.setScalar(1.25);U.hop(h,0.2);},pos:()=>V(0,2,0.6),next:()=>{gone(U,now);now=null;p2();}});
      /* part 2: seen from behind the ball; rows go away towards the goal */
      const os=olah.oper(),dx=tl?1.5:2.0,Z=[2.1,0.85,-0.4,-1.65],px=i=>(i-1)*dx;let a=0,k=0,bola=null;
      function p2(){phase='oper';kp.clear();me.visible=false;bola=kp.keep(put(U,new THREE.Group(),px(1),0,Z[0]-0.35));bolaSepak(bola,0,0.17,0,0.17);const o=kp.keep(put(U,new THREE.Group(),px(1),0,Z[0]));orang(o,m.green,0,0,1.15);
        const gw=kp.keep(put(U,new THREE.Group(),0,0,-2.55));for(const s of [-1,1])part(cyl(0.05,1.15),m.white,gw,[s*1.2,0.57,0]);part(cyl(0.05,2.5),m.white,gw,[0,1.15,0],[0,0,PI/2]);for(let i=0;i<15;i++)box(0.012,1.15,0.012,jala,gw,[-1.12+i*0.16,0.57,-0.35],null,false);for(let i=0;i<6;i++)box(2.4,0.012,0.012,jala,gw,[0,0.1+i*0.2,-0.35],null,false);
        k=0;baris();}
      const lepasin=simpan(U);
      function baris(){phase='oper';const q=os[a][k];card.title(L(`Serangan ${a+1} dari 2: operan ${k+1} dari 3`,`Attack ${a+1} of 2: pass ${k+1} of 3`));card.set(para(L('Kamu tim hijau. Ketuk teman yang jalurnya tidak dihalangi tim merah.','You are the green team. Tap the team mate whose path is not blocked by a red player.'),'margin:0'));card.fold(false);
        for(let j=0;j<3;j++){const g=kp.keep(put(U,new THREE.Group(),px(j),0,Z[k+1]));orang(g,m.green,0,0,1.15);touch(g,[1.2,1.2,0.9],[0,0.5,0]);g.userData.tap=()=>oper(j,g);U.hop(g,0.15,300);
          if(j!==q.bebas){const l=lepasin.keep(put(U,new THREE.Group(),px(q.dari)+(px(j)-px(q.dari))*0.72,0,Z[k]+(Z[k+1]-Z[k])*0.72));orang(l,m.red,0,0,0.95);}}}
      function oper(j,g){if(!G.running||phase!=='oper'||Math.abs(g.position.z-Z[k+1])>0.1)return;const q=os[a][k],w=V(g.position.x,1.5,g.position.z);if(j!==q.bebas){U.wrong(G,15,w);G.say(juara()[1]);U.hop(g,0.08,240);return;}
        phase='';K.sfx('pick');const s=bola.position.clone(),e=v3(g.position.x,0,g.position.z-0.35+(k===2?0.1:0));K.tween(420,t=>{bola.position.lerpVectors(s,e,t);bola.rotation.x=-t*7;}).then(()=>{if(!U.alive())return;K.sfx('drop');G.done('oper',w);});
        k++;U.after(950,()=>{lepasin.clear();if(k<3){baris();return;}const p=bola.position.clone(),f=v3(p.x>0?-0.6:0.6,0.35,-2.75);K.tween(480,t=>{bola.position.lerpVectors(p,f,t);bola.position.y+=Math.sin(t*PI)*0.5;}).then(()=>{if(U.alive())K.sfx('find');});a++;U.after(1700,()=>{if(a<2)p2();else{phase='';kp.clear();me.visible=true;p3();}});});}
      const NS={air:L('Air putih','Water'),buah:L('Buah','Fruit'),tidur:L('Tidur cukup','Enough sleep'),handuk:L('Handuk bersih','Clean towel'),sepatu:L('Sepatu olahraga','Sports shoes'),permen:L('Permen','Sweets'),soda:L('Minuman bersoda','Fizzy drink'),gim:L('Main gim sampai malam','Gaming late at night'),gorengan:L('Gorengan','Fried snacks')};
      function p3(){card.title(L('Siap bertanding','Ready for the match'));card.set(para(L('Besok ada pertandingan. Ketuk 5 hal yang membuatmu siap.','There is a match tomorrow. Tap the 5 things that get you ready.'),'margin:0'));card.fold(false);cari(U,G,{ids:olah.siap(),benar:id=>olah.BAIK.includes(id),nama:NS,model:SA,task:'siap',color:CO,hint:()=>juara()[2],next:()=>wave(U,me)});}
      q1.show();
    }
  }]
});
})();
