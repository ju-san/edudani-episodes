/* Still more places, in the same way as tempat.js to tempat3.js (list this file straight after tempat3.js in index.json):
   labSains, stasiun, gerbong (inside a train), proyek (a building site), jembatan (a river valley with a bridge), penerbit (where books are made).
   const U=K.tempat.stasiun(R);
   K.tempat.kereta(g,{badan,garis,jenis}): one train car of about 2 units long with its nose to the right; jenis 'loko', 'gerbong' or 'bak' (open, for cargo). */
(function(){
if(!K.kit||!K.tempat||!K.tempat.alat2)return;
const {m,PI}=K.kit,L=K.kit.L||((id)=>id),T=K.tempat,{box,part,ell,lathe,M}=K,X=T.mat,{begin,sign,walls}=T;
const {grp,cyl,ball,cone}=T.alat,{glow,ring,keliling,batang,tabung,tulis}=T.alat2;
const ground=(...a)=>{const f=T.ground(...a);f.material.color.setHex(0xf2f2f2);return f;};
const kotak=(a,b,line)=>x=>{x.fillStyle=a;x.fillRect(0,0,256,256);x.fillStyle=b;x.fillRect(0,0,128,128);x.fillRect(128,128,128,128);x.strokeStyle=line;x.lineWidth=3;x.strokeRect(0,0,128,128);x.strokeRect(128,128,128,128);};
const papan=(a,b,line)=>x=>{for(let i=0;i<4;i++){x.fillStyle=i%2?a:b;x.fillRect(0,i*64,256,64);x.fillStyle=line;x.fillRect(0,i*64,256,3);x.fillRect((i*97+40)%256,i*64,3,64);}};
const polos=(a,b,n=120)=>x=>{x.fillStyle=a;x.fillRect(0,0,256,256);x.fillStyle=b;for(let i=0;i<n;i++)x.fillRect((i*53)%256,(i*97)%256,6,4);};
const steelD=M(0x8f9aa4,{rough:0.45}),kacaM=M(0xcfeaf7,{opacity:0.35}),besi=M(0x5f6871),krikil=M(0x9a958c),bataM=M(0xc9694b),semen=M(0xb9bec2),pasirM=M(0xe3c58c),derek=M(0xf2b52a),teal2=M(0x2f8f86),kertas=M(0xfaf6ea);
const awan=(p,x,y,z,s=1)=>{const g=grp(p,x,y,z);g.scale.setScalar(s);for(const [a,b,r] of [[0,0,0.42],[-0.42,-0.08,0.3],[0.44,-0.06,0.32]])part(ball(r,16,12),m.white,g,[a,b,0],null,false);return g;};
const bukit=(p,x,z,r,mt)=>part(ell(r,r*0.42,r*0.6,28,16),mt,p,[x,-0.1,z],null,false);

/* a laboratory: a long bench with a sink and a glass cupboard, shelves with bottles, a model of a molecule; the middle is free */
function labSains(R){
  const U=begin(R),W=U.W,B=U.walls.back;ground(W,10,5,kotak('#e6f1ee','#d6e6e2','#b9cfca'));walls(U,0xf3f8f7,0x7fb8b0,[0.6]);
  const c=grp(W,0,0,-3.42);box(8.9,0.78,0.85,m.white,c,[0,0.39,0]);box(9.05,0.06,0.95,m.dark,c,[0,0.81,0]);for(let i=0;i<9;i++){box(0.02,0.62,0.02,m.grey,c,[-3.95+i*0.99,0.4,0.43],null,false);if(i<8)box(0.22,0.035,0.03,steelD,c,[-3.45+i*0.99,0.66,0.44],null,false);}
  // the cupboard with a glass front, light inside and a flask that bubbles
  const k=grp(c,-2.75,0.84,-0.02);for(const s of [-1,1])box(0.09,1.3,0.8,X.steel,k,[s*0.95,0.65,0]);box(2.0,0.35,0.82,X.steel,k,[0,1.45,0]);box(1.85,0.03,0.05,glow(0xfff6d6),k,[0,1.26,0.3],null,false);box(1.82,0.66,0.02,kacaM,k,[0,0.93,0.38],null,false);box(1.86,0.05,0.05,steelD,k,[0,0.6,0.39]);
  const labu=(g,x,z,mt,s=1)=>{const o=grp(g,x,0,z);o.scale.setScalar(s);part(lathe([[0,0.01],[0.155,0.01],[0.1,0.17],[0,0.17]],24),mt,o);part(lathe([[0,0],[0.17,0],[0.18,0.03],[0.06,0.27],[0.06,0.4],[0.08,0.41]],24),m.glass,o);return o;};
  labu(k,-0.5,0,m.green,1.15);labu(k,0.05,-0.1,m.purple,1.3);labu(k,0.5,0.05,m.orange,1.05);
  const g0=[];for(let i=0;i<6;i++)g0.push(part(ball(0.035,10,8),glow(0xe9d6ff,0.8),k,[0.05,0.2,-0.1],null,false));U.tick((dt,t)=>g0.forEach((o,i)=>{const q=(t*0.4+i/6)%1;o.position.set(0.05+Math.sin(i*2+t)*0.04*q,0.22+q*0.75,-0.1);o.scale.setScalar(0.5+q);}));
  // a sink with a tall tap, a rack with tubes, a microscope
  const w=grp(c,0.1,0.84,0);box(0.85,0.03,0.55,steelD,w,[0,0.01,0.05],null,false);box(0.72,0.02,0.42,M(0x6d7780),w,[0,0.025,0.05],null,false);tabung(w,[[0,0,-0.28],[0,0.45,-0.28],[0,0.58,-0.12],[0,0.46,0.03]],0.032,X.steel,false,20);for(const s of [-1,1])box(0.14,0.04,0.05,s<0?m.blue:m.red,w,[s*0.17,0.1,-0.28]);
  const r=grp(c,1.45,0.84,0.05);for(const y of [0.03,0.26])box(0.95,0.045,0.2,m.wood,r,[0,y,0]);for(const s of [-1,1])box(0.045,0.28,0.2,m.wood,r,[s*0.46,0.15,0]);[m.red,m.yellow,m.teal,m.purple,m.blue].forEach((mt,i)=>{part(cyl(0.045,0.17),mt,r,[-0.34+i*0.17,0.14,0],null,false);part(cyl(0.055,0.4,0.05,16),m.glass,r,[-0.34+i*0.17,0.24,0]);});
  const s=grp(c,2.75,0.84,0,-0.3);box(0.36,0.05,0.42,m.dark,s,[0,0.03,0]);tabung(s,[[0,0.05,-0.15],[0,0.35,-0.2],[0,0.55,-0.08]],0.045,m.dark,false,16);part(cyl(0.06,0.38),X.steel,s,[0,0.52,0.06],[0.4,0,0]);part(cyl(0.075,0.07),m.dark,s,[0,0.71,-0.02],[0.4,0,0]);box(0.26,0.03,0.22,X.steel,s,[0,0.23,0.08]);part(cyl(0.05,0.05),m.gold,s,[0.09,0.26,-0.17],[0,0,PI/2]);
  // shelves with bottles on the wall, a big model of a molecule, a clock
  for(const y of [1.62,2.22]){box(2.3,0.05,0.3,m.wood,B,[1.55,y,-3.83]);for(let i=0;i<7;i++){const mt=[m.red,m.yellow,m.blue,m.green,m.purple,m.orange,m.teal][(i+(y>2?3:0))%7],h=0.22+((i*7)%3)*0.05;part(cyl(0.085,h),mt,B,[0.65+i*0.3,y+0.03+h/2,-3.83]);part(cyl(0.045,0.07),m.dark,B,[0.65+i*0.3,y+0.06+h,-3.83]);box(0.12,0.09,0.01,m.white,B,[0.65+i*0.3,y+0.03+h*0.5,-3.74],null,false);}}
  const q=grp(W,4.1,1.35,-2.75);batang(q,[0,-1.35,0],[0,-0.3,0],0.04,X.steel);part(cyl(0.3,0.05),m.dark,q,[0,-1.32,0]);const P=[[0,0,0,0.24,m.red],[0.42,0.26,0.05,0.16,m.white],[-0.42,0.26,0.05,0.16,m.white],[0,-0.05,0.45,0.16,m.blue],[0.05,0.5,-0.2,0.16,m.yellow]];for(const [x,y,z,a,mt] of P){part(ball(a),mt,q,[x,y,z]);if(x||y||z)batang(q,[0,0,0],[x,y,z],0.045,m.grey);}U.tick(dt=>{q.rotation.y+=dt*0.35;});
  const j=grp(B,3.6,2.35,-3.94);part(cyl(0.3,0.05),m.white,j,null,[PI/2,0,0]);ring(j,0.3,0.03,teal2,[0,0,0.03]);keliling(12,a=>box(0.015,0.05,0.01,m.dark,j,[Math.sin(a)*0.24,Math.cos(a)*0.24,0.03],[0,0,-a],false));box(0.02,0.16,0.01,m.dark,j,[0.05,0.05,0.04],[0,0,-0.8],false);box(0.015,0.22,0.01,m.red,j,[-0.03,0.1,0.045],[0,0,0.3],false);
  const n=sign(2.6,0.42,L('LABORATORIUM SAINS','SCIENCE LABORATORY'),'#14786f');n.position.set(-1.55,2.78,-3.97);B.add(n);
  return U;
}

/* one train car, nose to the right, about 2 long, wheels on y 0 */
function kereta(g,{badan=m.teal,garis=m.white,jenis='loko'}={}){
  for(const x of [-0.65,-0.3,0.3,0.65])for(const s of [-1,1]){part(cyl(0.13,0.06),m.dark,g,[x,0.13,s*0.27],[PI/2,0,0]);part(cyl(0.05,0.07),X.steel,g,[x,0.13,s*0.27],[PI/2,0,0],false);}
  box(1.9,0.1,0.56,besi,g,[0,0.24,0]);for(const s of [-1,1])box(0.14,0.06,0.1,m.dark,g,[s*1.0,0.24,0]);
  if(jenis==='bak'){for(const s of [-1,1]){box(1.84,0.3,0.05,badan,g,[0,0.43,s*0.3]);box(0.05,0.3,0.62,badan,g,[s*0.9,0.43,0]);}for(const x of [-0.45,0,0.45])for(const s of [-1,1])box(0.05,0.32,0.02,garis,g,[x,0.43,s*0.332],null,false);return g;}
  if(jenis==='gerbong'){box(1.86,0.78,0.64,badan,g,[0,0.68,0]);box(1.88,0.08,0.66,garis,g,[0,0.46,0],null,false);part(cyl(0.36,1.86,0.36,28).scale(1,1,0.42),X.steel,g,[0,1.06,0],[PI/2,0,PI/2]);for(const s of [-1,1])for(const x of [-0.62,-0.21,0.21,0.62])box(0.29,0.27,0.02,M(0x33424f),g,[x,0.8,s*0.325],null,false);return g;}
  // a locomotive with a rounded nose
  const s=new THREE.Shape();s.moveTo(-0.93,0.28);s.lineTo(0.98,0.28);s.quadraticCurveTo(1.05,0.5,0.86,0.68);s.quadraticCurveTo(0.7,1.06,0.4,1.1);s.lineTo(-0.93,1.1);s.lineTo(-0.93,0.28);const b=part(new THREE.ExtrudeGeometry(s,{depth:0.62,bevelEnabled:true,bevelSize:0.02,bevelThickness:0.02,bevelSegments:2,curveSegments:16}),badan,g,[0,0,-0.31]);b.castShadow=true;
  for(const z of [-1,1]){box(1.84,0.08,0.02,garis,g,[-0.02,0.46,z*0.335],null,false);box(0.34,0.27,0.02,M(0x33424f),g,[0.37,0.86,z*0.335],null,false);for(const x of [-0.62,-0.22])box(0.27,0.27,0.02,M(0x33424f),g,[x,0.84,z*0.335],null,false);part(ball(0.055,14,10),glow(0xfff2b0),g,[0.98,0.46,z*0.2],null,false);}
  box(0.4,0.02,0.5,M(0x33424f),g,[0.745,0.9,0],[0,0,-0.98],false);
  return g;
}
const rel=(W,z,n=24)=>{const b=grp(W,0,0,z);box(48,0.05,1.35,krikil,b,[0,0.02,0],null,false);for(let i=0;i<n;i++)box(0.16,0.05,1.1,m.woodD,b,[-9.2+i*0.8,0.065,0],null,false);for(const s of [-1,1])box(48,0.07,0.06,besi,b,[0,0.12,s*0.28],null,false);return b;};

/* a railway station: the platform in front with its yellow line, a train that waits, a roof, a clock and seats; the middle is free */
function stasiun(R){
  const U=begin(R,0xbfe4f5),W=U.W;ground(W,48,14,polos('#93c572','#86b965'));
  const p=ground(W,10,5,kotak('#dfe3e6','#d4d9dd','#bcc4ca'));p.position.set(0,0.012,0.9);p.scale.set(4,0.72,1);
  box(40,0.02,0.24,m.yellow,W,[0,0.024,-2.28],null,false);for(let i=0;i<48;i++)part(cyl(0.035,0.012,0.035,10),M(0xe0a81f),W,[-9.4+i*0.4,0.036,-2.28],null,false);
  rel(W,-3.55);rel(W,-5.9);
  const t=U.kereta=grp(W,-0.7,0.15,-3.55);for(let i=0;i<4;i++){const g=grp(t,2.9-i*2.72,0,0);g.scale.setScalar(1.35);kereta(g,{badan:teal2,garis:m.yellow,jenis:i?'gerbong':'loko'});}
  bukit(W,-7,-16,7,M(0x7fb56b));bukit(W,5,-18,9,M(0x8fc27c));for(const [x,z,s] of [[-6.4,-8.2,1.2],[-2.6,-8.8,1.0],[2.4,-8.6,1.15],[6.6,-8.0,1.3]])T.tree(W,x,z,s);awan(W,-3.4,5.2,-15);awan(W,2.8,5.7,-16,1.3);
  // posts with a roof along the back of the platform
  const a=grp(W);for(const x of [-4.55,4.55]){batang(a,[x,0,-1.95],[x,2.75,-1.95],0.07,teal2);batang(a,[x,2.2,-1.95],[x+(x<0?0.55:-0.55),2.72,-1.95],0.04,teal2);}box(10.4,0.1,0.8,teal2,a,[0,2.86,-2.1],[0.06,0,0]);box(10.4,0.14,0.05,m.white,a,[0,2.84,-1.69]);U.walls.back.add(a);
  const n=sign(2.2,0.42,L('STASIUN','STATION'),'#1f6e4c');n.position.set(-1.35,2.45,-1.6);a.add(n);for(const x of [-2.2,-0.5])batang(a,[x,2.64,-1.66],[x,2.84,-1.66],0.015,m.dark);
  const j=grp(a,1.6,2.4,-1.6);batang(j,[0,0.3,0],[0,0.45,0],0.02,m.dark);part(cyl(0.3,0.12),m.white,j,null,[PI/2,0,0]);ring(j,0.3,0.03,m.dark,[0,0,0.06]);keliling(12,r=>box(0.015,0.05,0.01,m.dark,j,[Math.sin(r)*0.24,Math.cos(r)*0.24,0.065],[0,0,-r],false));box(0.022,0.15,0.01,m.dark,j,[0.06,-0.03,0.07],[0,0,-2.0],false);const jr=grp(j,0,0,0.075);box(0.016,0.22,0.01,m.red,jr,[0,0.09,0],null,false);U.tick((dt,t0)=>{jr.rotation.z=-Math.floor(t0)*PI/30;});
  // a ticket machine at the left, a bench at the right
  const k=grp(W,-4.1,0,-0.95,0.5);box(0.75,1.45,0.5,m.blue,k,[0,0.73,0]);box(0.55,0.4,0.02,glow(0x9fe0ff),k,[0,1.12,0.26],null,false);box(0.4,0.06,0.03,m.dark,k,[0,0.75,0.26],null,false);box(0.3,0.16,0.02,m.white,k,[0,0.66,0.3],[0.4,0,0],false);for(let i=0;i<3;i++)part(cyl(0.035,0.02),m.yellow,k,[-0.12+i*0.12,0.88,0.26],[PI/2,0,0],false);
  const b=grp(W,4.1,0,-0.95,-0.5);for(const x of [-0.6,0.6])box(0.07,0.4,0.4,besi,b,[x,0.2,0]);for(let i=0;i<3;i++)box(1.5,0.05,0.12,m.wood,b,[0,0.42,-0.13+i*0.14]);for(let i=0;i<2;i++)box(1.5,0.12,0.05,m.wood,b,[0,0.62+i*0.17,-0.2],[-0.12,0,0]);
  return U;
}

/* inside a train: wide windows with the land going by, racks with bags and seats that face each other; the middle is free */
function gerbong(R){
  const U=begin(R,0xbfe4f5),W=U.W,B=U.walls.back,krem=M(0xf4ecd9),hijau=M(0x2f7a5a);ground(W,10,4,papan('#c39a6b','#b98f60','#9d7549'));box(10,0.012,1.3,M(0xa8433a),W,[0,0.006,-1.35],null,false);
  box(10.4,0.95,0.2,krem,B,[0,0.47,-4.1]);box(10.4,0.1,0.26,m.wood,B,[0,0.97,-4.05]);box(10.4,0.75,0.2,krem,B,[0,2.78,-4.1]);for(let i=0;i<=4;i++)box(0.34,1.5,0.2,krem,B,[-5+i*2.5,1.68,-4.1]);for(let i=0;i<4;i++){box(2.2,0.05,0.12,m.wood,B,[-3.75+i*2.5,2.4,-4.0]);box(0.04,1.38,0.05,m.white,B,[-3.75+i*2.5,1.7,-4.08],null,false);}
  // the land goes by to the left: hills, trees, houses and poles, each at its own speed
  const g0=box(60,0.05,26,M(0x8cc56a),W,[0,0.2,-18],null,false);g0.receiveShadow=false;const lari=[];const jalan=(o,x,v,l)=>{o.position.x=x;lari.push([o,v,l]);};
  for(let i=0;i<5;i++){const o=grp(W,0,0.1,-19);part(ell(4.2,1.7+(i%2)*0.6,2.2,26,14),i%2?M(0x74ad62):M(0x86bd72),o,null,null,false);jalan(o,-14+i*6.5,0.7,16);}
  for(let i=0;i<7;i++){const o=grp(W,0,0.2,-8.5-(i%3)*1.4);T.tree(o,0,0,0.85+(i%3)*0.2);jalan(o,-11+i*3.4,2.0,12);}
  for(let i=0;i<2;i++){const o=grp(W,0,0.22,-10.6);box(1.3,0.8,0.9,X.cream,o,[0,0.4,0]);part(cone(1.05,0.6,4),X.roof,o,[0,1.1,0],[0,PI/4,0]);box(0.25,0.45,0.02,m.woodD,o,[0,0.23,0.46],null,false);jalan(o,-4+i*11,1.7,12);}
  for(let i=0;i<4;i++){const o=grp(W,0,0,-5.6);batang(o,[0,0,0],[0,3.2,0],0.05,besi);box(0.8,0.05,0.05,besi,o,[0,2.9,0]);jalan(o,-9+i*5,4.2,10);}for(let i=0;i<3;i++){const o=awan(W,0,4.0+(i%2)*0.5,-17,1.2);jalan(o,-8+i*7,0.25,12);}
  U.tick(dt=>{for(const [o,v,l] of lari){o.position.x-=v*dt;if(o.position.x<-l)o.position.x+=2*l;}});
  for(const [g,s] of [[U.walls.left,-1],[U.walls.right,1]]){box(0.2,3.2,9.2,krem,g,[s*5.1,1.6,0.5]);box(0.02,0.95,9.2,hijau,g,[s*4.995,0.47,0.5],null,false);}
  // racks with bags
  for(const x of [-2.5,2.5]){for(let i=0;i<4;i++)box(3.4,0.03,0.03,m.gold,B,[x,2.42,-3.9+i*0.13],null,false);[[m.red,-0.9,0.5],[m.blue,-0.1,0.7],[m.orange,0.85,0.45]].forEach(([mt,dx,w])=>{box(w,0.3,0.32,mt,B,[x+dx,2.6,-3.72]);box(w*0.4,0.03,0.03,m.dark,B,[x+dx,2.77,-3.6],null,false);});}
  // seats in pairs with a little table under the window
  const kursi=(x,s)=>{const g=grp(W,x,0,-3.3,0);box(0.62,0.16,0.95,hijau,g,[0,0.42,0]);box(0.5,0.34,0.8,m.woodD,g,[0,0.17,0]);const p=grp(g,-s*0.3,0.46,0);p.rotation.z=s*0.12;box(0.14,0.88,0.95,hijau,p,[0,0.42,0]);box(0.16,0.18,0.86,m.white,p,[s*0.01,0.78,0],null,false);};
  for(const c of [-3.75,-1.25,1.25,3.75]){kursi(c-0.72,1);kursi(c+0.72,-1);box(0.5,0.04,0.45,m.wood,W,[c,0.78,-3.72]);batang(W,[c,0,-3.75],[c,0.76,-3.75],0.03,besi);}
  part(cyl(0.05,0.2,0.04,16),m.white,W,[-1.25,0.9,-3.68]);
  const n=grp(B,0,2.86,-3.95);box(1.5,0.3,0.05,m.dark,n);const q=tulis('3 · 12A',1.2,0.24,'#8fe3a6');q.position.set(0,0,0.03);n.add(q);
  return U;
}

/* a building site: a house that is being built with scaffolding, a crane with a load, a cement mixer, bricks and cones; the middle is free */
function proyek(R){
  const U=begin(R,0xb9e1f6),W=U.W;ground(W,44,13,polos('#dcc295','#d1b585'));const p=ground(W,10,5,polos('#d3d6d8','#c8ccd0'));p.position.set(0,0.008,0.5);p.scale.set(1.0,0.66,1);
  // the house: brick walls with openings, floors of concrete, poles and boards in front
  const h=grp(W,-1.9,0,-4.6);box(4.6,0.16,2.2,semen,h,[0,0.08,0]);for(const [y,top] of [[0.16,1.4],[1.56,1.1]]){for(const [x,w] of [[-1.85,0.7],[-0.35,0.9],[1.5,1.4]])box(w,top,0.18,bataM,h,[x,y+top/2,0.95]);box(4.4,0.35,0.18,bataM,h,[0,y+0.18,0.95]);box(0.18,top,2.0,bataM,h,[-2.15,y+top/2,0]);box(0.18,top*0.8,2.0,bataM,h,[2.15,y+top*0.4,0]);box(4.4,top,0.12,M(0xb35a40),h,[0,y+top/2,-0.95]);}box(4.7,0.16,2.3,semen,h,[0,1.5,0]);
  for(let i=0;i<5;i++)batang(h,[-1.9+i*0.95,2.6,0.6],[-1.9+i*0.95,3.05,0.6],0.02,besi);
  for(const x of [-2.4,-0.8,0.8,2.4])for(const z of [1.25,1.75])batang(h,[x,0,z],[x,3.0,z],0.03,X.steel);for(const y of [1.05,2.15]){box(5.0,0.05,0.5,m.wood,h,[0,y,1.5]);for(const z of [1.25,1.75])batang(h,[-2.4,y+0.42,z],[2.4,y+0.42,z],0.02,X.steel);}for(const i of [0,1]){batang(h,[-2.4+i*3.2,0.05,1.77],[-0.8+i*3.2,1.0,1.77],0.018,X.steel);batang(h,[-0.8+i*3.2,1.1,1.77],[-2.4+i*3.2,2.1,1.77],0.018,X.steel);}
  // the tower crane; its arm turns slowly with a load on a rope
  const c=grp(W,3.1,0,-7.6);for(const x of [-0.22,0.22])for(const z of [-0.22,0.22])batang(c,[x,0,z],[x,5.0,z],0.035,derek);for(let i=0;i<8;i++){batang(c,[-0.22,i*0.62,0.22],[0.22,(i+1)*0.62,0.22],0.018,derek);box(0.48,0.03,0.48,derek,c,[0,i*0.62+0.6,0],null,false);}
  const l=grp(c,0,5.0,0);box(0.6,0.5,0.55,m.white,l,[0,0.25,0]);box(0.45,0.25,0.02,M(0x33424f),l,[-0.02,0.3,0.285],null,false);for(const z of [-0.14,0.14])batang(l,[-4.6,0.62,z],[1.7,0.62,z],0.03,derek);batang(l,[-4.6,0.95,0],[0,0.95,0],0.03,derek);for(let i=0;i<9;i++)batang(l,[-4.5+i*0.5,0.62,0.14],[-4.25+i*0.5,0.95,0],0.016,derek);batang(l,[0,1.5,0],[-3.4,0.95,0],0.014,m.dark);batang(l,[0,1.5,0],[1.6,0.66,0],0.014,m.dark);batang(l,[0,0.5,0],[0,1.5,0],0.04,derek);box(0.6,0.5,0.5,semen,l,[1.45,0.4,0]);
  const tl=grp(l,-3.2,0.6,0);batang(tl,[0,0,0],[0,-1.7,0],0.012,m.dark);const bb=grp(tl,0,-1.85,0);batang(bb,[-0.4,0,0],[0,0.2,0],0.01,m.dark);batang(bb,[0.4,0,0],[0,0.2,0],0.01,m.dark);box(1.1,0.1,0.12,m.red,bb);U.tick((dt,t)=>{l.rotation.y=0.15+Math.sin(t*0.22)*0.35;tl.rotation.z=Math.sin(t*0.9)*0.05;});
  // a mixer, bricks, sand, cones
  const x=grp(W,4.05,0,-2.35,-0.5);for(const s of [-1,1])batang(x,[s*0.36,0,0.15],[s*0.3,0.62,0],0.04,m.blue);for(const s of [-1,1])part(cyl(0.16,0.07),m.dark,x,[s*0.42,0.16,-0.25],[0,0,PI/2]);const d=grp(x,0,0.78,0);d.rotation.x=0.55;const dr=grp(d);part(lathe([[0,-0.42],[0.2,-0.42],[0.38,-0.12],[0.38,0.1],[0.2,0.42],[0.17,0.42]],24),derek,dr).material.side=THREE.DoubleSide;for(let i=0;i<3;i++)box(0.05,0.3,0.03,m.dark,dr,[Math.sin(i*2.1)*0.375,-0.02,Math.cos(i*2.1)*0.375],[0,i*2.1,0],false);U.tick(dt=>{dr.rotation.y+=dt*1.2;});
  const b=grp(W,-4.1,0,-2.35,0.4);for(let r=0;r<4;r++)for(let i=0;i<4-(r>2?1:0);i++)box(0.3,0.13,0.4,i%2?bataM:M(0xbb5d41),b,[-0.5+i*0.32+(r%2)*0.08,0.07+r*0.135,0]);
  part(cone(0.75,0.6,26),pasirM,W,[2.75,0.28,-3.6],null,false);batang(W,[3.0,0.25,-3.3],[3.3,1.15,-3.4],0.025,m.woodD);
  for(const [a,z] of [[-3.1,-1.9],[3.05,-1.95]]){const g=T.items.cone();g.position.set(a,0,z);W.add(g);}
  for(const [a,z,s] of [[-7.2,-8.5,1.2],[6.9,-7.6,1.1],[0.9,-9.6,1.1]])T.tree(W,a,z,s);awan(W,-4,5.4,-15,1.2);awan(W,1,5.9,-16);
  const n=grp(W,1.62,0,-2.75,-0.08);for(const s of [-0.7,0.7])box(0.07,1.0,0.07,m.woodD,n,[s,0.5,0]);const q=sign(1.75,0.42,L('PROYEK RUMAH','BUILDING SITE'),'#c26a12');q.position.set(0,1.02,0.06);n.add(q);
  return U;
}

/* a river valley: water between two banks, a bridge with cables from tall towers and little cars; the grass in front is free */
function jembatan(R){
  const U=begin(R,0xb4e0f7),W=U.W;ground(W,46,13,polos('#93c96f','#86bd62'));const air=M(0x49b3dd);
  const w=box(60,0.05,30,air,W,[0,0.02,-18.1],null,false);w.receiveShadow=false;box(60,0.06,0.5,M(0xe8d39c),W,[0,0.025,-2.95],null,false);const om=[];for(let i=0;i<14;i++)om.push(part(ell(0.5,0.012,0.05,14,6),glow(0xe4f7ff,0.8),W,[-7+(i*3.1)%14,0.055,-3.9-(i%5)*1.1],null,false));U.tick((dt,t)=>om.forEach((o,i)=>{o.position.x+=dt*0.25;if(o.position.x>7.5)o.position.x-=15;o.scale.x=0.7+Math.sin(t+i)*0.25;}));
  for(const s of [-1,1]){part(ell(4.6,1.25,3.0,28,16),M(0x7cb562),W,[s*8.6,0,-7.3],null,false);T.tree(W,s*7.0,-5.2,1.05);T.tree(W,s*6.1,-9.3,1.2);}bukit(W,-6,-24,9,M(0x7db46d));bukit(W,7,-26,11,M(0x8cc07b));awan(W,-3,5.2,-19,1.3);awan(W,3.4,5.8,-20,1.1);
  const b=U.jembatan=grp(W,0,0,-6.6),me=M(0xc8452f);box(17,0.14,1.1,semen,b,[0,1.25,0]);box(17,0.02,0.05,m.white,b,[0,1.33,0],null,false);for(const z of [-0.52,0.52]){box(17,0.05,0.05,me,b,[0,1.52,z]);for(let i=0;i<22;i++)box(0.03,0.2,0.03,me,b,[-8+i*0.76,1.42,z],null,false);}
  for(const x of [-2.7,2.7]){for(const z of [-0.6,0.6])box(0.24,4.0,0.2,me,b,[x,2.0,z]);for(const y of [2.4,3.7])box(0.2,0.2,1.2,me,b,[x,y,0]);box(0.8,0.35,1.8,semen,b,[x,0.17,0]);}
  for(const z of [-0.6,0.6]){const y=x=>1.65+2.3*Math.pow(Math.abs(x)/2.7,2),l=[];for(let i=0;i<=12;i++){const x=-2.7+i*0.45;l.push([x,y(x),z]);if(i%2===0&&i&&i<12)batang(b,[x,1.3,z],[x,y(x),z],0.014,m.white);}tabung(b,l,0.035,m.white,false,40);for(const s of [-1,1]){tabung(b,[[s*2.7,3.95,z],[s*4.6,2.35,z],[s*6.8,1.3,z]],0.035,m.white,false,24);for(const x of [3.5,4.3,5.1])batang(b,[s*x,1.3,z],[s*x,3.95-(x-2.7)*0.84+0.02*(x-2.7)*(x-2.7),z],0.014,m.white);}}
  const mob=[[m.yellow,0.55],[m.blue,-0.42],[m.white,0.7]].map(([mt,v],i)=>{const g=grp(b,-6+i*5,1.33,v>0?0.24:-0.24);box(0.55,0.16,0.26,mt,g,[0,0.14,0]);box(0.3,0.13,0.23,M(0x33424f),g,[-0.02,0.28,0]);for(const x of [-0.17,0.17])part(cyl(0.06,0.28,0.06,14),m.dark,g,[x,0.06,0],[PI/2,0,0],false);return [g,v];});U.tick(dt=>mob.forEach(([g,v])=>{g.position.x+=v*dt;if(Math.abs(g.position.x)>8)g.position.x=-Math.sign(v)*8;}));
  // a fence along the water, a drawing table of the engineer, rocks and flowers
  const f=grp(W,0,0,-2.6);for(let i=0;i<13;i++)box(0.08,0.55,0.08,m.white,f,[-6+i,0.27,0]);for(const y of [0.25,0.46])box(12.4,0.06,0.05,m.white,f,[0,y,0]);
  const d=grp(W,3.9,0,-1.6,-0.45);for(const s of [-0.5,0.5]){batang(d,[s,0,0.22],[s,0.72,0],0.03,m.woodD);batang(d,[s,0,-0.22],[s,0.72,0],0.03,m.woodD);}const k=grp(d,0,0.8,0);k.rotation.x=0.45;box(1.35,0.05,0.85,m.wood,k);box(1.15,0.012,0.68,M(0x2f6ea8),k,[0,0.035,0],null,false);for(const [x0,z0,x1,z1] of [[-0.45,0.1,0.45,0.1],[-0.2,0.1,-0.2,-0.2],[0.2,0.1,0.2,-0.2],[-0.45,0.1,-0.2,-0.2],[0.45,0.1,0.2,-0.2]])batang(k,[x0,0.045,z0],[x1,0.045,z1],0.009,m.white);
  for(const [x,z,r] of [[-4.2,-1.9,0.3],[-3.75,-2.05,0.2],[4.7,-2.1,0.24]])part(new THREE.DodecahedronGeometry(r,1).scale(1.2,0.75,1),krikil,W,[x,r*0.45,z],[0.3,x,0.2]);
  return U;
}

/* a publisher: shelves with books, a printing press with a turning drum, a desk with a typewriter and stacks of new books; the middle is free */
function penerbit(R){
  const U=begin(R),W=U.W,B=U.walls.back,ungu=M(0x7a55a8),mt3=[m.red,m.blue,m.yellow,m.green,ungu,m.orange];ground(W,10,4,papan('#c9a273','#bf9767','#a37a4d'));walls(U,0xf6efe2,0xb7a0cf,[-0.5]);
  part(cyl(2.8,0.012,2.8,56).scale(1.3,1,0.6),M(0x8a6bb5),W,[0,0.007,0.5],null,false);part(cyl(2.55,0.014,2.55,56).scale(1.3,1,0.6),M(0xa78bcc),W,[0,0.008,0.5],null,false);
  T.bookcase(W,-3.85,-3.55,2.1,2.35);T.bookcase(W,-1.65,-3.55,2.1,2.35);
  // the press: a frame, two drums with paper between them, sheets that come out on a pile
  const p=U.mesin=grp(W,1.75,0,-3.2);box(2.5,0.5,0.95,besi,p,[0,0.25,0]);for(const s of [-1,1])box(0.16,1.25,1.0,M(0x3f7f78),p,[s*0.75,0.95,0]);const r1=grp(p,0,1.28,0),r2=grp(p,0,0.78,0);for(const [r,mt] of [[r1,X.steel],[r2,m.dark]]){part(cyl(0.24,1.32,0.24,32),mt,r,null,[0,0,PI/2]);keliling(6,a=>box(1.3,0.02,0.03,mt===m.dark?besi:m.grey,r,[0,Math.sin(a)*0.24,Math.cos(a)*0.24],[-a,0,0],false));}
  box(1.2,0.015,1.0,kertas,p,[0,1.03,0.3],[0.12,0,0],false);part(cyl(0.2,0.08),m.red,p,[0.92,1.28,0],[0,0,PI/2]);batang(p,[0.95,1.28,0],[0.95,1.62,0.1],0.03,m.dark);part(ball(0.06),m.red,p,[0.95,1.64,0.1]);U.tick(dt=>{r1.rotation.x+=dt*1.3;r2.rotation.x-=dt*1.3;});
  const l=[0,1,2].map(()=>box(1.05,0.012,0.6,m.white,p,[0,0.9,0.5],null,false));U.tick((dt,t)=>l.forEach((o,i)=>{const q=(t*0.3+i/3)%1;o.position.set(0,0.96-q*q*0.42,0.45+q*0.4);o.rotation.x=0.12+q*0.1;}));box(1.12,0.26,0.62,kertas,p,[0,0.42,0.85]);box(1.3,0.28,0.75,m.wood,p,[0,0.15,0.85]);
  // new books at the right, a desk with a typewriter at the left
  const s=grp(W,4.2,0,-2.45,-0.4);box(1.2,0.12,0.9,m.woodD,s,[0,0.06,0]);for(let i=0;i<7;i++)for(const x of [-0.3,0.3]){box(0.5,0.1,0.68,mt3[(i+(x>0?2:0))%6],s,[x,0.17+i*0.105,0],[0,((i*7)%5-2)*0.03,0]);box(0.47,0.07,0.02,kertas,s,[x,0.17+i*0.105,0.335],null,false);}
  const d=grp(W,-3.75,0,-2.05,0.45);box(1.6,0.07,0.8,m.wood,d,[0,0.72,0]);for(const x of [-0.6,0.6])box(0.38,0.7,0.7,m.woodD,d,[x,0.35,0]);const k=grp(d,0.05,0.76,0);box(0.62,0.14,0.42,teal2,k,[0,0.07,0.02]);box(0.5,0.16,0.18,teal2,k,[0,0.2,-0.1]);part(cyl(0.05,0.68),m.dark,k,[0,0.31,-0.1],[0,0,PI/2]);box(0.42,0.42,0.012,m.white,k,[0,0.5,-0.13],[-0.1,0,0],false);for(let i=0;i<4;i++)box(0.3-(i===3?0.12:0),0.014,0.005,m.grey,k,[i===3?-0.06:0,0.62-i*0.06,-0.112+i*0.006],[-0.1,0,0],false);for(let r=0;r<3;r++)for(let i=0;i<7;i++)part(cyl(0.024,0.03,0.024,10),m.white,k,[-0.21+i*0.07,0.15+r*0.004,0.08+r*0.06],null,false);
  part(cyl(0.07,0.16,0.06,16),m.red,d,[0.6,0.83,-0.12]);[m.yellow,m.blue,m.green].forEach((mt,i)=>batang(d,[0.58+i*0.02,0.85,-0.12],[0.55+i*0.05,1.1,-0.14],0.014,mt));
  // covers on the wall: pictures only
  [[0.55,m.blue],[1.45,m.green],[2.35,m.orange]].forEach(([x,mt],i)=>{const g=grp(B,x,2.15,-3.96);box(0.62,0.8,0.04,m.woodD,g);box(0.54,0.72,0.01,mt,g,[0,0,0.025],null,false);if(!i){part(ell(0.17,0.07,0.01),m.white,g,[0,-0.12,0.035],null,false);part(cone(0.13,0.24,3),m.yellow,g,[0,0.07,0.035],null,false).scale.z=0.06;}else if(i===1){part(ball(0.15),m.leaf,g,[0,0.08,0.035],null,false).scale.z=0.06;box(0.05,0.2,0.01,m.woodD,g,[0,-0.14,0.035],null,false);}else{part(ball(0.12),m.yellow,g,[0.06,0.12,0.035],null,false).scale.z=0.06;part(cone(0.2,0.26,3),m.white,g,[-0.05,-0.12,0.036],null,false).scale.z=0.06;}});
  for(const x of [-0.62,2.9]){const g=grp(B,x,2.75,-3.3);batang(g,[0,0,0],[0,0.45,0],0.012,m.dark);part(cone(0.24,0.2,26),ungu,g,[0,0,0]);part(ball(0.07),glow(0xffe9b0),g,[0,-0.1,0],null,false);}
  const n=sign(2.6,0.42,L('PENERBIT BUKU','BOOK PUBLISHER'),'#6a3d8f');n.position.set(-2.7,2.72,-3.96);B.add(n);
  return U;
}
Object.assign(T,{labSains,stasiun,gerbong,proyek,jembatan,penerbit,kereta});
})();
