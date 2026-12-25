/* Still more places, in the same way as tempat.js to tempat5.js (list this file straight after tempat5.js in index.json):
   pasarPagi (a market with stalls), toko (a small shop), bengkelRobot (a robot workshop), posCuaca (a weather station on a hill).
   const U=K.tempat.toko(R);
   K.tempat.gir(g,n,mod,mt,tebal): a gear with n teeth that turns about z; its pitch radius is n*mod/2 (gears with the same mod fit together)
   K.tempat.girCocok(rotA,nA,nB,arah): the turn of a gear B that fits gear A, when B lies in the direction 'arah' (radians) from A
   K.tempat.robot(g,mt): a robot without a face, about 1 high. K.tempat.lengan(g,mt): a robot arm; gives {putar,bahu,siku,jepit}
   K.tempat.anemo(g) gives the part that turns, K.tempat.baling(g) gives the arrow (it points to -z at 0), K.tempat.sangkar(g): the white box, K.tempat.takar(g,isi): a rain gauge */
(function(){
if(!K.kit||!K.tempat||!K.tempat.selada)return;
const {m,PI}=K.kit,L=K.kit.L||((id)=>id),T=K.tempat,{box,part,ell,lathe,M}=K,X=T.mat,{begin,sign,walls}=T;
const {grp,cyl,ball,cone}=T.alat,{glow,ring,keliling,batang,tabung,tulis}=T.alat2;
const ground=(...a)=>{const f=T.ground(...a);f.material.color.setHex(0xf2f2f2);return f;};
const kotak=(a,b,line)=>x=>{x.fillStyle=a;x.fillRect(0,0,256,256);x.fillStyle=b;x.fillRect(0,0,128,128);x.fillRect(128,128,128,128);x.strokeStyle=line;x.lineWidth=3;x.strokeRect(0,0,128,128);x.strokeRect(128,128,128,128);};
const polos=(a,b,n=120)=>x=>{x.fillStyle=a;x.fillRect(0,0,256,256);x.fillStyle=b;for(let i=0;i<n;i++)x.fillRect((i*53)%256,(i*97)%256,6,4);};
const besi=M(0x5f6871),steelD=M(0x8f9aa4,{rough:0.45}),kacaM=M(0xcfeaf7,{opacity:0.35}),kacaD=M(0x33424f),krem=M(0xf7efe2),kardusM=M(0xc49a68),anyam=M(0xc99a5b),anyamD=M(0xa97b42),daunM=M(0x5fae4a),daunT=M(0x3f8a3a),toska=M(0x2f9c95);
const awan=(p,x,y,z,s=1,mt=m.white)=>{const g=grp(p,x,y,z);g.scale.setScalar(s);for(const [a,b,r] of [[0,0,0.42],[-0.42,-0.08,0.3],[0.44,-0.06,0.32]])part(ball(r,16,12),mt,g,[a,b,0],null,false);return g;};
const bukit=(p,x,z,r,mt)=>part(ell(r,r*0.42,r*0.6,28,16),mt,p,[x,-0.1,z],null,false);
const rumput=x=>{x.fillStyle='#93c96f';x.fillRect(0,0,256,256);for(let i=0;i<90;i++){x.fillStyle=i%2?'#86bd62':'#a0d37d';x.fillRect((i*53)%256,(i*97)%256,9,4);}};

/* fruit and vegetables, each about 0.3 wide */
const buah={
  apel(g){part(ball(0.15),m.red,g,[0,0.15,0]).scale.set(1,0.92,1);batang(g,[0,0.27,0],[0.03,0.36,0],0.012,m.woodD);part(ell(0.07,0.012,0.035),daunM,g,[0.08,0.34,0],[0,0,0.4],false);},
  jeruk(g){part(ball(0.15),m.orange,g,[0,0.15,0]);part(cyl(0.03,0.02),daunT,g,[0,0.3,0],null,false);},
  pisang(g){for(let i=0;i<3;i++){const o=grp(g,-0.06+i*0.06,0.16,0,0);o.rotation.set(0.2,0.35*(i-1),0.2);const t=part(new THREE.TorusGeometry(0.17,0.045,10,20,PI*0.85),X.banana,o,null,[0,0,PI*1.05]);t.scale.z=1;}box(0.09,0.06,0.09,m.woodD,g,[0.17,0.22,0]);},
  tomat(g){part(ball(0.15),M(0xe0452f),g,[0,0.13,0]).scale.set(1.08,0.84,1.08);keliling(5,a=>part(ell(0.055,0.01,0.02),daunT,g,[Math.sin(a)*0.045,0.26,Math.cos(a)*0.045],[0,a+PI/2,0],false));},
  wortel(g){const o=grp(g,0,0.08,0);o.rotation.z=PI/2-0.12;part(cone(0.085,0.5,18),m.orange,o,null,[0,0,0]);for(const a of [-0.35,0,0.35])part(ell(0.02,0.11,0.02),daunM,o,[a*0.12,-0.33,0],[0,0,a+PI],false);},
  terung(g){const o=grp(g,0,0.12,0);o.rotation.z=1.25;part(ell(0.115,0.23,0.115),m.purple,o);part(cone(0.09,0.09,6),daunT,o,[0,0.2,0],null,false);batang(o,[0,0.22,0],[0.02,0.31,0],0.018,daunT);},
  anggur(g){for(let y=0;y<4;y++)for(let i=0;i<4-y;i++)for(let k=0;k<(y<2?2:1);k++)part(ball(0.058,14,10),m.purple,g,[(i-(3-y)/2)*0.1,0.32-y*0.082,(k-0.5)*(y<2?0.09:0)]);batang(g,[0,0.33,0],[0.02,0.45,0],0.012,m.woodD);part(ell(0.08,0.012,0.05),daunM,g,[0.09,0.4,0],[0,0,0.3],false);},
  jagung(g){const o=grp(g,0,0.1,0);o.rotation.z=1.15;part(ell(0.085,0.24,0.085),m.yellow,o);for(const s of [-1,1])part(ell(0.045,0.2,0.075),daunM,o,[s*0.07,-0.1,0],[0,0,s*-0.18]);}
};
// a tray that leans forward, full of one kind of fruit
const peti=(g,id,p,s=1)=>{const o=grp(g,...p);o.scale.setScalar(s);box(0.86,0.06,0.62,m.wood,o,[0,0.03,0]);for(const z of [-0.31,0.31])box(0.86,0.17,0.04,m.woodD,o,[0,0.09,z]);for(const x of [-0.42,0.42])box(0.04,0.17,0.62,m.woodD,o,[x,0.09,0]);for(let i=0;i<6;i++){const h=grp(o,-0.26+(i%3)*0.26,0.06+(i%2)*0.02,i<3?-0.13:0.14,i*1.3);h.scale.setScalar(0.82);buah[id](h);}return o;};
const tenda=(g,w,a,b,y=2.25)=>{const n=8,o=grp(g,0,y,0.1);o.rotation.x=0.38;for(let i=0;i<n;i++)box(w/n,0.05,1.35,i%2?a:b,o,[-w/2+(i+0.5)*w/n,0,0]);for(let i=0;i<n;i++)part(cyl(w/n/2,0.045,w/n/2,18),i%2?a:b,o,[-w/2+(i+0.5)*w/n,0,0.68],null,false);};

/* a morning market: three stalls with awnings, crates in front, trees and houses behind; the middle is free */
function pasarPagi(R){
  const U=begin(R,0xbfe6f7),W=U.W;const lr=ground(W,46,14,polos('#dccfb4','#d2c4a6'));lr.position.y=-0.02;ground(W,10,5,kotak('#e8dfcc','#ddd2bb','#c8bb9f'));
  const kios=(x,z,ry,a,isi,papan)=>{const g=grp(W,x,0,z,ry);for(const s of [-1,1]){box(0.08,2.45,0.08,m.woodD,g,[s*1.35,1.22,-0.45]);box(0.08,2.0,0.08,m.woodD,g,[s*1.35,1.0,0.62]);}box(2.8,0.75,0.95,papan,g,[0,0.38,0.05]);box(2.9,0.06,1.05,m.wood,g,[0,0.78,0.05]);tenda(g,3.0,a,krem);isi.forEach((id,i)=>{const o=peti(g,id,[-0.93+i*0.93,0.83,0.12],1);o.rotation.x=0.22;});return g;};
  kios(-3.1,-3.15,0.16,m.green,['apel','jeruk','pisang'],m.wood);kios(0.2,-3.55,0,m.orange,['tomat','wortel','terung'],toska);kios(3.45,-3.1,-0.18,m.blue,['anggur','jagung','apel'],m.wood);
  // a hanging scale on the middle stall, baskets and sacks at the sides
  const t=grp(W,0.95,2.05,-2.75);batang(t,[0,0.2,0],[0,0,0],0.012,m.dark);part(cyl(0.17,0.06),m.red,t,[0,-0.14,0],[PI/2,0,0]);part(cyl(0.14,0.07),m.white,t,[0,-0.14,0.005],[PI/2,0,0],false);batang(t,[0,-0.14,0.045],[0.07,-0.06,0.045],0.01,m.red);for(const [x,z] of [[-0.2,0],[0.2,0],[0,0.2]])batang(t,[0,-0.32,0],[x,-0.6,z],0.006,m.dark);part(cyl(0.25,0.03,0.2),X.steel,t,[0,-0.61,0]);
  const kr=(x,z,s,id)=>{const g=grp(W,x,0,z);g.scale.setScalar(s);part(new THREE.CylinderGeometry(0.42,0.32,0.4,28,1),anyam,g,[0,0.2,0]);for(const y of [0.08,0.2,0.32])ring(g,0.34+y*0.24,0.018,anyamD,[0,y,0],[PI/2,0,0]);for(let i=0;i<6;i++){const h=grp(g,Math.sin(i*1.05)*0.22,0.36,Math.cos(i*1.05)*0.22,i);buah[id](h);}};kr(-4.55,-1.3,1,'jagung');kr(4.6,-1.25,1,'tomat');
  for(const [x,z,mt] of [[-4.75,-0.35,M(0xd9c39a)],[4.85,-0.3,M(0xcdb07f)]]){const g=grp(W,x,0,z);part(lathe([[0,0],[0.3,0],[0.36,0.15],[0.33,0.45],[0.24,0.6],[0.29,0.68],[0,0.62]],26),mt,g);part(ell(0.22,0.07,0.22),M(0xf3ead2),g,[0,0.63,0]);}
  // houses and trees far behind
  for(const [x,z,mt,a] of [[-6.2,-9.5,M(0xf1d9b5),X.roof],[-2.3,-10.2,M(0xe6ecd9),M(0x5a7d8c)],[2.0,-10.4,M(0xf4e3cc),X.roof],[6.0,-9.6,M(0xdfe9ee),M(0x7b6a58)]]){const g=grp(W,x,0,z);box(2.6,2.1,2.0,mt,g,[0,1.05,0],null,false);part(cone(2.1,1.1,4),a,g,[0,2.65,0],[0,PI/4,0],false).scale.set(1,1,0.8);for(const k of [-0.7,0.7])box(0.5,0.6,0.04,X.sky,g,[k,1.2,1.01],null,false);}
  for(const [x,z,s] of [[-7.6,-6,1.3],[-4.3,-8.0,1.15],[0,-8.4,1.1],[4.1,-8.0,1.15],[7.6,-5.8,1.3]])T.tree(W,x,z,s);awan(W,-3,5.0,-15,1.2);awan(W,3.4,5.5,-16,1.3);
  // a row of little flags between two poles
  for(const s of [-1,1])batang(W,[s*5.0,0,-1.9],[s*5.0,3.2,-1.9],0.04,m.woodD);const fl=[];tabung(W,[[-5,3.15,-1.9],[0,2.78,-1.9],[5,3.15,-1.9]],0.01,m.dark,false,40);for(let i=0;i<17;i++){const x=-4.7+i*0.587,o=grp(W,x,2.79+x*x*0.0148,-1.9);part(cone(0.13,0.22,3),[m.yellow,m.teal,m.orange,m.blue,m.pink][i%5],o,[0,-0.12,0],[PI,0,0],false).scale.z=0.08;fl.push(o);}U.tick((dt,q)=>fl.forEach((o,i)=>{o.rotation.x=Math.sin(q*2+i)*0.2;}));
  const n=sign(2.3,0.4,L('PASAR PAGI','MORNING MARKET'),'#b5611f');n.position.set(0.2,2.72,-3.05);W.add(n);
  return U;
}

/* things for the shelves, about 0.4 high */
const barang={
  susu(g){box(0.24,0.36,0.2,m.white,g,[0,0.18,0]);box(0.245,0.13,0.205,m.blue,g,[0,0.13,0],null,false);const s=new THREE.Shape();s.moveTo(-0.1,0);s.lineTo(0.1,0);s.lineTo(0,0.1);part(new THREE.ExtrudeGeometry(s,{depth:0.24,bevelEnabled:false}),m.white,g,[-0.12,0.36,0],[0,PI/2,0]);},
  roti(g){box(0.42,0.2,0.22,M(0xd9a25a),g,[0,0.11,0]);part(cyl(0.11,0.42),M(0xc98b43),g,[0,0.2,0],[0,0,PI/2]);for(const x of [-0.12,0,0.12])box(0.015,0.02,0.18,M(0xf0d3a0),g,[x,0.31,0],[0,0.4,0],false);},
  telur(g){box(0.5,0.1,0.3,M(0xb9b3a4),g,[0,0.05,0]);for(let i=0;i<6;i++)part(ell(0.065,0.085,0.065),M(0xf1d9bb),g,[-0.16+(i%3)*0.16,0.14,i<3?-0.075:0.075]);},
  jus(g){part(lathe([[0,0],[0.12,0],[0.13,0.04],[0.13,0.28],[0.06,0.38],[0.06,0.43],[0,0.43]],26),M(0xf2a33a,{opacity:0.9}),g);part(cyl(0.07,0.06),m.green,g,[0,0.45,0]);part(cyl(0.133,0.11),m.white,g,[0,0.17,0],null,false);},
  keju(g){const s=new THREE.Shape();s.moveTo(-0.24,0);s.lineTo(0.24,0);s.lineTo(0.24,0.24);part(new THREE.ExtrudeGeometry(s,{depth:0.24,bevelEnabled:false}),m.yellow,g,[0,0,-0.12]);for(const [x,y] of [[0.12,0.08],[0.02,0.04],[0.17,0.17]])part(cyl(0.028,0.012),M(0xd9a92c),g,[x,y,0.122],[PI/2,0,0],false);},
  yogurt(g){part(cyl(0.15,0.24,0.11),m.pink,g,[0,0.12,0]);part(cyl(0.16,0.02),m.white,g,[0,0.25,0]);part(ball(0.04),m.red,g,[0.05,0.28,0.04]);},
  selai(g){part(cyl(0.13,0.24),M(0xc23a55),g,[0,0.12,0]);part(cyl(0.14,0.08),m.gold,g,[0,0.28,0]);part(cyl(0.133,0.1),krem,g,[0,0.12,0],null,false);},
  kaleng(g){part(cyl(0.13,0.32),m.teal,g,[0,0.16,0]);part(cyl(0.133,0.14),m.white,g,[0,0.16,0],null,false);for(const y of [0.01,0.31])ring(g,0.128,0.012,X.steel,[0,y,0],[PI/2,0,0]);},
  sabun(g){box(0.36,0.16,0.2,m.purple,g,[0,0.08,0]);box(0.24,0.09,0.205,m.white,g,[0,0.08,0],null,false);},
  beras(g){part(ell(0.2,0.22,0.13),m.white,g,[0,0.2,0]);box(0.2,0.05,0.08,m.white,g,[0,0.42,0]);box(0.22,0.16,0.02,m.green,g,[0,0.2,0.122],null,false);}
};
/* a small shop: shelves full of goods, a fridge, a counter with a till; the middle is free */
const mesinKasir=g=>{box(0.62,0.2,0.5,besi,g,[0,0.1,0]);box(0.56,0.13,0.02,steelD,g,[0,0.1,0.255],null,false);const o=grp(g,0,0.28,-0.02);o.rotation.x=0.5;box(0.5,0.05,0.34,m.dark,o);for(let i=0;i<12;i++)box(0.07,0.03,0.055,i%4===3?m.orange:m.white,o,[-0.17+(i%4)*0.112,0.035,-0.09+Math.floor(i/4)*0.09],null,false);batang(g,[0,0.2,-0.16],[0,0.5,-0.18],0.03,besi);box(0.42,0.24,0.05,m.dark,g,[0,0.6,-0.18]);box(0.37,0.19,0.01,M(0x9fdcc0),g,[0,0.6,-0.152],null,false);};
function toko(R){
  const U=begin(R),W=U.W,B=U.walls.back,hijau=M(0x3f9a78);ground(W,10,5,kotak('#f2ece0','#e6ddca','#cfc4ad'));walls(U,0xfbf3e2,0xe7b96a,[]);
  const rak=(x,z,w,ry,isi)=>{const g=grp(W,x,0,z,ry);box(w,2.25,0.06,m.woodD,g,[0,1.13,-0.26]);for(const s of [-1,1])box(0.07,2.3,0.58,m.wood,g,[s*w/2,1.15,0]);for(let r=0;r<4;r++){const y=0.12+r*0.56;box(w,0.05,0.56,m.wood,g,[0,y,0]);if(r<4){box(w-0.04,0.07,0.02,hijau,g,[0,y-0.01,0.29],null,false);const n=Math.floor(w/0.42);for(let i=0;i<n;i++){const o=grp(g,-w/2+(i+0.5)*w/n,y+0.03,0.04);o.scale.setScalar(0.92);barang[isi[r][Math.floor(i*isi[r].length/n)]](o);}}}box(w+0.1,0.06,0.62,m.woodD,g,[0,2.32,0]);};
  rak(-1.35,-3.55,2.6,0,['beras sabun','kaleng selai','roti keju','jus susu'].map(x=>x.split(' ')));rak(1.4,-3.55,2.5,0,['beras kaleng','sabun jus','selai yogurt','telur roti'].map(x=>x.split(' ')));
  // the fridge at the left
  const f=grp(W,-3.95,0,-3.0,0.35);box(1.35,2.3,0.75,m.white,f,[0,1.15,0]);box(1.15,1.75,0.05,M(0xd8f0f9),f,[0,1.2,0.36],null,false);for(let r=0;r<3;r++){box(1.1,0.03,0.16,X.steel,f,[0,0.48+r*0.55,0.43],null,false);for(let i=0;i<4;i++){const o=grp(f,-0.4+i*0.27,0.5+r*0.55,0.43);o.scale.setScalar(0.72);barang[['susu','jus','yogurt'][r]](o);}}for(const s of [-1,1])box(0.05,1.85,0.2,X.steel,f,[s*0.6,1.2,0.43],null,false);box(1.35,0.24,0.8,m.blue,f,[0,2.18,0.01]);
  // the counter with the till at the right, baskets to carry
  const c=grp(W,3.85,0,-2.35,-0.5);box(1.9,0.85,0.7,hijau,c,[0,0.43,0]);box(2.0,0.07,0.8,m.wood,c,[0,0.88,0]);for(let i=0;i<4;i++)box(0.36,0.55,0.02,krem,c,[-0.69+i*0.46,0.42,0.36],null,false);const k=grp(c,0.35,0.92,-0.02);mesinKasir(k);const tm=grp(c,-0.5,0.92,0);part(cyl(0.18,0.03),X.steel,tm,[0,0.25,0]);box(0.34,0.2,0.28,m.red,tm,[0,0.1,0]);box(0.2,0.09,0.01,m.white,tm,[0,0.1,0.146],null,false);
  for(let i=0;i<4;i++){const o=grp(W,-4.2,0.02+i*0.1,-1.55,0.3);box(0.66,0.06,0.44,m.red,o,[0,0.03,0]);for(const z of [-0.22,0.22])box(0.7,0.2,0.03,m.red,o,[0,0.12,z]);for(const x of [-0.35,0.35])box(0.03,0.2,0.46,m.red,o,[x,0.12,0]);}
  for(const x of [-2.7,2.7]){const o=grp(B,x,3.0,-2.5);batang(o,[0,0,0],[0,0.45,0],0.012,m.dark);part(cone(0.28,0.2,26),m.orange,o);part(cyl(0.19,0.02),glow(0xfff0c2),o,[0,-0.1,0],null,false);}
  part(cyl(1.9,0.012,1.9,56).scale(1.35,1,0.62),M(0xe9cf97),W,[0,0.007,0.6],null,false);part(cyl(1.7,0.014,1.7,56).scale(1.35,1,0.62),M(0xf5e6c4),W,[0,0.008,0.6],null,false);
  const n=sign(2.3,0.4,L('TOKO CILIK','LITTLE SHOP'),'#2b7a5c');n.position.set(0,2.78,-3.96);B.add(n);
  return U;
}

/* gears: a flat wheel with teeth, some holes and a hub */
function gir(g,n,mod,mt,tebal=0.12){
  const o=grp(g),r=n*mod/2,ro=r+mod*0.42,ri=r-mod*0.52,s=new THREE.Shape(),q=PI*2/n;
  for(let i=0;i<n;i++){const a=i*q;for(const [k,b] of [[-0.29,ri],[-0.14,ro],[0.14,ro],[0.29,ri]]){const x=Math.cos(a+k*q)*b,y=Math.sin(a+k*q)*b;if(!i&&k===-0.29)s.moveTo(x,y);else s.lineTo(x,y);}}
  s.closePath();const lb=r>0.42?5:0;for(let i=0;i<lb;i++){const a=(i+0.5)/lb*PI*2,h=new THREE.Path();h.absarc(Math.cos(a)*r*0.55,Math.sin(a)*r*0.55,r*0.17,0,PI*2,true);s.holes.push(h);}
  part(new THREE.ExtrudeGeometry(s,{depth:tebal,bevelEnabled:false,curveSegments:14}),mt,o,[0,0,-tebal/2]);part(cyl(r*0.22,tebal*1.5),besi,o,null,[PI/2,0,0]);box(r*0.07,r*0.07,tebal*1.7,m.white,o,[r*0.72,0,0],null,false);return o;
}
const girCocok=(rotA,nA,nB,arah=0)=>arah+PI+PI/nB-(rotA-arah)*nA/nB;
/* a robot without a face: a dark screen instead */
function robot(g,mt=m.teal){
  for(const s of [-1,1]){part(cyl(0.15,0.12),m.dark,g,[s*0.27,0.15,0],[0,0,PI/2]);part(cyl(0.07,0.13),X.steel,g,[s*0.27,0.15,0],[0,0,PI/2],false);}box(0.42,0.12,0.36,besi,g,[0,0.17,0]);box(0.5,0.42,0.38,mt,g,[0,0.45,0]);box(0.3,0.2,0.02,m.white,g,[0,0.46,0.195],null,false);[m.red,m.yellow,m.green].forEach((c,i)=>part(ball(0.028,10,8),c,g,[-0.08+i*0.08,0.5,0.208],null,false));box(0.2,0.03,0.01,steelD,g,[0,0.42,0.208],null,false);
  part(cyl(0.06,0.08),besi,g,[0,0.7,0]);const kp=grp(g,0,0.87,0);box(0.42,0.27,0.3,m.white,kp);box(0.34,0.17,0.02,kacaD,kp,[0,0,0.155],null,false);box(0.2,0.018,0.01,M(0x7fe0d0),kp,[0,0,0.168],null,false);batang(kp,[0,0.13,0],[0,0.27,0],0.014,besi);part(ball(0.036),m.orange,kp,[0,0.29,0]);
  const tg=[-1,1].map(s=>{const a=grp(g,s*0.3,0.58,0);part(ball(0.07),besi,a);batang(a,[0,0,0],[s*0.09,-0.24,0.05],0.04,steelD);for(const k of [-1,1])box(0.03,0.09,0.05,besi,a,[s*0.09+k*0.035,-0.29,0.05]);return a;});g.userData.tangan=tg;g.userData.kepala=kp;return g;
}
/* a robot arm on a round foot: two long parts and a gripper that hangs straight down */
function lengan(g,mt=m.orange,a=0.85,b=0.8){
  part(cyl(0.34,0.12,0.4),besi,g,[0,0.06,0]);const putar=grp(g,0,0.12,0);part(cyl(0.22,0.22,0.27),mt,putar,[0,0.11,0]);const bahu=grp(putar,0,0.28,0);part(cyl(0.13,0.3),besi,bahu,null,[PI/2,0,0]);box(0.15,a,0.17,mt,bahu,[0,a/2,0]);const siku=grp(bahu,0,a,0);part(cyl(0.11,0.28),besi,siku,null,[PI/2,0,0]);box(0.12,b,0.14,mt,siku,[0,b/2,0]);const jepit=grp(siku,0,b,0);part(cyl(0.08,0.2),besi,jepit,null,[PI/2,0,0]);const j=grp(jepit);box(0.08,0.14,0.08,steelD,j,[0,-0.09,0]);box(0.3,0.04,0.1,besi,j,[0,-0.17,0]);for(const s of [-1,1])box(0.03,0.15,0.09,besi,j,[s*0.14,-0.24,0]);return {putar,bahu,siku,jepit,jari:j};
}
/* a robot workshop: tools on the wall, a bench with a robot arm that works, robots on a shelf, turning gears; the middle is free */
function bengkelRobot(R){
  const U=begin(R),W=U.W,B=U.walls.back,biru=M(0x3d74b8),papan=M(0xe3c795);ground(W,10,5,polos('#d8dde2','#cdd3d9'));walls(U,0xeef2f5,0x6f9bc4,[]);
  for(const x of [-4.6,4.6])for(let i=0;i<9;i++)box(0.09,0.012,0.4,i%2?m.dark:m.yellow,W,[x,0.008,-1.4+i*0.42],null,false);
  // the board with tools
  const p=grp(B,-2.75,1.85,-3.95);box(2.9,1.35,0.05,papan,p);for(let i=0;i<13;i++)for(let k=0;k<6;k++)part(cyl(0.012,0.01,0.012,8),m.woodD,p,[-1.32+i*0.22,-0.55+k*0.22,0.028],[PI/2,0,0],false);
  const kunci=(x,r)=>{const o=grp(p,x,0.1,0.06);o.rotation.z=r;box(0.09,0.6,0.03,X.steel,o);ring(o,0.09,0.035,X.steel,[0,0.36,0],[0,0,PI*0.72],PI*1.55);ring(o,0.06,0.025,X.steel,[0,-0.33,0]);};kunci(-1.1,0.1);kunci(-0.75,-0.08);
  for(const [x,c] of [[-0.35,m.red],[-0.08,m.yellow],[0.18,m.green]]){const o=grp(p,x,0.12,0.06);part(cyl(0.05,0.3),c,o,[0,0.22,0]);part(cyl(0.018,0.45),X.steel,o,[0,-0.15,0]);}const pl=grp(p,0.62,0.12,0.07);box(0.42,0.17,0.12,besi,pl,[0,0.24,0]);part(cyl(0.035,0.62),m.wood,pl,[0,-0.1,0]);const tg=grp(p,1.12,0.1,0.06);for(const s of [-1,1]){tabung(tg,[[s*0.02,0.05,0],[s*0.11,-0.15,0],[s*0.07,-0.42,0]],0.032,m.red,false,12);box(0.06,0.2,0.04,X.steel,tg,[s*0.035,0.17,0],[0,0,-s*0.12]);}
  // the bench: an arm lifts a box to and fro
  const t=grp(W,-2.6,0,-3.2);box(3.0,0.1,0.95,m.wood,t,[0,0.8,0]);for(const x of [-1.35,1.35])for(const z of [-0.36,0.36])box(0.1,0.78,0.1,besi,t,[x,0.39,z]);box(2.7,0.05,0.75,besi,t,[0,0.2,0]);for(let i=0;i<3;i++)box(0.5,0.32,0.45,[m.red,m.yellow,biru][i],t,[-0.85+i*0.85,0.39,0]);
  const la=grp(t,-0.1,0.85,0);la.scale.setScalar(0.72);const A=lengan(la);const kb=box(0.26,0.22,0.26,kardusM,A.jari,[0,-0.38,0]);kb.castShadow=true;U.tick((dt,q)=>{const s=Math.sin(q*0.7);A.putar.rotation.y=s*0.9-0.2;A.bahu.rotation.z=-0.5+Math.sin(q*1.4)*0.1;A.siku.rotation.z=-1.05-Math.sin(q*1.4)*0.12;A.jari.rotation.z=-(A.bahu.rotation.z+A.siku.rotation.z);});for(const x of [-1.15,1.1])box(0.36,0.26,0.36,kardusM,t,[x,0.98,0.05]);
  // big gears on the wall, they fit together
  const gg=grp(B,1.0,2.3,-3.9),g1=gir(gg,20,0.05,m.yellow,0.08),g2=gir(gg,12,0.05,m.teal,0.08),g3=gir(gg,16,0.05,m.orange,0.08);const d1=0.8,x3=0.8+0.7*Math.cos(0.7),y3=-0.7*Math.sin(0.7);g2.position.x=d1;g3.position.set(x3,y3,0);U.tick((dt,q)=>{const a=q*0.4;g1.rotation.z=a;g2.rotation.z=girCocok(a,20,12,0);g3.rotation.z=girCocok(g2.rotation.z,12,16,-0.7);});
  // a shelf with robots and boxes of parts
  const r=grp(W,3.35,0,-3.55);for(const s of [-1,1])box(0.08,1.75,0.6,besi,r,[s*1.2,0.88,0]);for(const y of [0.1,0.9])box(2.4,0.06,0.6,steelD,r,[0,y,0]);const rb=[m.teal,m.purple,m.red].map((mt,i)=>{const o=grp(r,-0.75+i*0.75,0.94,0.02);o.scale.setScalar(0.72);return robot(o,mt);});U.tick((dt,q)=>rb.forEach((o,i)=>{o.userData.kepala.rotation.y=Math.sin(q*0.8+i*2)*0.5;o.userData.tangan[1].rotation.x=-Math.max(0,Math.sin(q*0.9+i*2.1))*1.6;}));for(let i=0;i<3;i++){box(0.6,0.38,0.48,[biru,m.green,m.orange][i],r,[-0.75+i*0.75,0.33,0]);box(0.3,0.12,0.01,m.white,r,[-0.75+i*0.75,0.35,0.245],null,false);}
  // a charging post with a robot in front, a stack of wheels
  const c=grp(W,4.4,0,-1.75,-0.6);box(0.55,1.1,0.25,m.white,c,[0,0.55,0]);box(0.4,0.3,0.02,kacaD,c,[0,0.82,0.13],null,false);const bt=box(0.1,0.18,0.02,m.green,c,[0,0.82,0.145],null,false);U.tick((dt,q)=>{bt.scale.y=0.3+(q*0.3%1)*0.7;});tabung(c,[[0.2,0.4,0.13],[0.45,0.15,0.3],[0.3,0.12,0.55]],0.025,m.orange,false,16);
  const v=grp(W,-4.45,0,-1.6);for(let i=0;i<3;i++){part(cyl(0.34-i*0.04,0.17),m.dark,v,[0,0.09+i*0.175,0]);part(cyl(0.17-i*0.02,0.175),X.steel,v,[0,0.092+i*0.175,0],null,false);}
  for(const x of [-2.6,0,2.6]){const o=grp(B,x,3.05,-2.4);box(1.5,0.06,0.2,m.white,o);box(1.4,0.02,0.15,glow(0xf3fbff),o,[0,-0.04,0],null,false);}
  const n=sign(2.3,0.4,L('BENGKEL ROBOT','ROBOT WORKSHOP'),'#27548c');n.position.set(3.35,2.35,-3.96);B.add(n);
  return U;
}

/* weather instruments */
const anemo=g=>{const o=grp(g);part(cyl(0.05,0.12),besi,o);keliling(3,a=>{const h=grp(o,0,0.03,0,a);batang(h,[0,0,0],[0.32,0,0],0.014,steelD);const c=part(new THREE.SphereGeometry(0.1,20,12,0,PI*2,0,PI/2),m.red,h,[0.36,0,0],[PI/2,0,0]);c.material=c.material.clone();c.material.side=THREE.DoubleSide;});return o;};
const baling=g=>{const o=grp(g);batang(o,[0,0,0.42],[0,0,-0.42],0.02,besi);part(cone(0.09,0.2,4),m.red,o,[0,0,-0.5],[-PI/2,0,0]);for(const [z,h] of [[0.36,0.26],[0.46,0.3]])box(0.02,h,0.14,m.yellow,o,[0,0,z]);part(ball(0.05),m.gold,o);return o;};
const sangkar=g=>{for(const x of [-0.3,0.3])for(const z of [-0.24,0.24])box(0.05,0.8,0.05,m.white,g,[x,0.4,z]);box(0.72,0.06,0.58,m.white,g,[0,0.82,0]);box(0.6,0.56,0.46,M(0xe9edf0),g,[0,1.12,0]);for(let i=0;i<7;i++)for(const [w,d,x,z] of [[0.72,0.03,0,0.27],[0.03,0.56,0.35,0],[0.03,0.56,-0.35,0]])box(w,0.05,d,m.white,g,[x,0.89+i*0.078,z],[z?0.5:0,0,x?-Math.sign(x)*0.5:0]);const t=box(0.86,0.06,0.72,m.white,g,[0,1.47,0]);t.rotation.x=0.08;return g;};
const takar=(g,isi=0.4,h=0.8)=>{part(cyl(0.2,0.05,0.22),besi,g,[0,0.03,0]);part(cyl(0.13,h),M(0xdff1fa,{opacity:0.4}),g,[0,0.05+h/2,0],null,false);if(isi>0)part(cyl(0.118,h*isi),M(0x3f9fdb,{opacity:0.85}),g,[0,0.055+h*isi/2,0],null,false);part(new THREE.CylinderGeometry(0.24,0.12,0.16,28,1,true),X.steel,g,[0,h+0.12,0]).material.side=THREE.DoubleSide;for(let i=1;i<10;i++)box(i%5?0.05:0.09,0.008,0.01,m.dark,g,[i%5?0.03:0.01,0.05+h*i/10,0.132],null,false);return g;};
/* a weather station on a green hill: a white box, a mast with turning cups, a windsock, a hut with a round radar; the middle is free */
function posCuaca(R){
  const U=begin(R,0xa9dcf5),W=U.W;const tn=ground(W,60,18,rumput);tn.position.y=-0.02;part(cyl(3.6,0.02,3.7,64).scale(1.4,1,0.72),M(0xd9d2c0),W,[0,0.0,0.1],null,false);part(cyl(3.45,0.022,3.45,64).scale(1.4,1,0.72),M(0xe8e2d3),W,[0,0.001,0.1],null,false);
  for(const [x,z,r,c] of [[-9,-18,8,0x7fb56b],[7,-19,10,0x8fc27c],[0,-24,12,0x79af72]])bukit(W,x,z,r,M(c));for(const [x,h] of [[-6.5,4.4],[-3.4,5.4],[5.2,5.0],[8.4,4.0]])part(cone(h*0.75,h,6),M(0x8fa6b8),W,[x,h/2-0.4,-30],[0,x,0],false);for(const [x,z,s] of [[-6.6,-5.2,1.2],[-7.4,-2.0,1.0],[6.9,-4.6,1.25],[7.6,-1.6,1.05]])T.tree(W,x,z,s);
  // the hut with its radar and a panel for the sun
  const h=grp(W,3.3,0,-4.0,-0.25);box(2.4,1.6,1.7,krem,h,[0,0.8,0]);box(2.6,0.12,1.9,M(0x4a7fae),h,[0,1.66,0]);box(0.55,1.1,0.05,m.woodD,h,[-0.65,0.56,0.87]);box(0.95,0.6,0.05,m.white,h,[0.45,0.95,0.87]);box(0.85,0.5,0.03,X.sky,h,[0.45,0.95,0.89],null,false);part(cyl(0.34,0.3),steelD,h,[0.55,1.86,-0.2]);part(ball(0.55,30,20),m.white,h,[0.55,2.4,-0.2]);for(const y of [2.15,2.4,2.65])ring(h,Math.sqrt(Math.max(0.01,0.3025-(y-2.4)**2)),0.008,steelD,[0.55,y,-0.2],[PI/2,0,0]);const sp=grp(h,-0.65,1.95,0.1);sp.rotation.x=-0.9;box(0.95,0.04,0.6,M(0x24476f),sp,[0,0,0],[PI/2,0,0]);for(let i=1;i<4;i++)box(0.012,0.6,0.01,X.steel,sp,[-0.475+i*0.2375,0,0.025],null,false);
  // the white box with its slats, the mast, the rain gauge
  const s=grp(W,-3.85,0,-2.2,0.35);s.scale.setScalar(1.05);sangkar(s);const ms=grp(W,-1.55,0,-3.75);batang(ms,[0,0,0],[0,3.1,0],0.045,m.white);batang(ms,[-0.6,2.75,0],[0.6,2.75,0],0.025,m.white);for(const [x,z] of [[-1.1,-0.4],[1.1,-0.4],[0,0.9]])batang(ms,[0,2.3,0],[x,0,z],0.007,steelD);const an=anemo(grp(ms,-0.6,2.85,0)),bl=baling(grp(ms,0.6,2.92,0));U.tick((dt,t)=>{an.rotation.y+=dt*(3+Math.sin(t*0.5)*1.5);bl.rotation.y=PI/2+Math.sin(t*0.6)*0.25;});
  const tk=grp(W,-2.65,0,-2.9);takar(tk,0.35,0.75);
  // the windsock: rings that get smaller and swing in the wind
  const w=grp(W,1.15,0,-3.9);batang(w,[0,0,0],[0,2.7,0],0.035,m.white);const k=grp(w,0,2.6,0);const rk=[];for(let i=0;i<5;i++){const o=grp(i?rk[i-1]:k,i?0.27:0,0,0);part(cyl(0.19-i*0.028,0.27,0.162-i*0.028,24),i%2?m.white:m.orange,o,[0.135,0,0],[0,0,PI/2]);rk.push(o);}U.tick((dt,t)=>{k.rotation.y=-0.2+Math.sin(t*0.6)*0.25;rk.forEach((o,i)=>{o.rotation.z=-0.1+Math.sin(t*3+i*0.8)*0.07;});});
  // a low fence and clouds that drift
  for(let i=0;i<13;i++){const a=-1.25+i*0.208,x=Math.sin(a)*5.6,z=0.4-Math.cos(a)*5.2;batang(W,[x,0,z],[x,0.6,z],0.035,m.woodD);if(i){const b=a-0.208;for(const y of [0.28,0.5])batang(W,[x,y,z],[Math.sin(b)*5.6,y,0.4-Math.cos(b)*5.2],0.018,m.wood);}}
  const aw=[[-6,4.9,-13,1.4],[-1,5.6,-15,1.1],[3.4,4.8,-13,1.5],[8,5.5,-15,1.2]].map(a=>awan(W,...a));U.tick(dt=>aw.forEach((a,i)=>{a.position.x+=dt*(0.16+i*0.03);if(a.position.x>10)a.position.x=-10;}));
  const n=grp(W,4.55,0,-1.95,-0.35);for(const x of [-0.62,0.62])box(0.07,0.95,0.07,m.woodD,n,[x,0.47,0]);const q=sign(1.6,0.38,L('POS CUACA','WEATHER STATION'),'#2a6a9c');q.position.set(0,0.98,0.06);n.add(q);
  return U;
}
Object.assign(T,{pasarPagi,toko,bengkelRobot,posCuaca,gir,girCocok,robot,lengan,anemo,baling,sangkar,takar,buah,barang,mesinKasir});
})();
