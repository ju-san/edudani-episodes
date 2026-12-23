/* Still more places, in the same way as tempat.js and tempat2.js (list this file straight after tempat2.js in index.json):
   dapurResto, bandara, kabin (inside an aeroplane), landasan (the runway), kantorDetektif.   const U=K.tempat.bandara(R);
   K.tempat.pesawat(g): an aeroplane of about 3 units long with its nose to the right, also used by bandara.js. */
(function(){
if(!K.kit||!K.tempat||!K.tempat.alat2)return;
const {m,PI}=K.kit,L=K.kit.L||((id)=>id),T=K.tempat,{box,part,ell,lathe,M}=K,X=T.mat,{begin,sign,walls}=T;
const {grp,cyl,ball,cone}=T.alat,{glow,ring,keliling,batang,tabung,tulis}=T.alat2;
const ground=(...a)=>{const f=T.ground(...a);f.material.color.setHex(0xf2f2f2);return f;};
const kotak=(a,b,line)=>x=>{x.fillStyle=a;x.fillRect(0,0,256,256);x.fillStyle=b;x.fillRect(0,0,128,128);x.fillRect(128,128,128,128);x.strokeStyle=line;x.lineWidth=3;x.strokeRect(0,0,128,128);x.strokeRect(128,128,128,128);};
const papan=(a,b,line)=>x=>{for(let i=0;i<4;i++){x.fillStyle=i%2?a:b;x.fillRect(0,i*64,256,64);x.fillStyle=line;x.fillRect(0,i*64,256,3);x.fillRect((i*97+40)%256,i*64,3,64);}};
const polos=(a,b,n=120)=>x=>{x.fillStyle=a;x.fillRect(0,0,256,256);x.fillStyle=b;for(let i=0;i<n;i++)x.fillRect((i*53)%256,(i*97)%256,6,4);};
const tembaga=M(0xc8743c,{rough:0.45}),steelD=M(0x8f9aa4,{rough:0.45}),langit=M(0x9fd6f2),biruT=M(0x24508c),aspal=M(0x6a7078),kulit=M(0x8c4a2f),hijauT=M(0x2f5d4c),kacaM=M(0xcfeaf7,{opacity:0.35});
const awan=(p,x,y,z,s=1)=>{const g=grp(p,x,y,z);g.scale.setScalar(s);for(const [a,b,r] of [[0,0,0.42],[-0.42,-0.08,0.3],[0.44,-0.06,0.32]])part(ball(r,16,12),m.white,g,[a,b,0],null,false);return g;};

/* the kitchen of a restaurant: stoves under a hood, an oven, copper pans and a shelf with plates; the middle is free */
function dapurResto(R){
  const U=begin(R),W=U.W,B=U.walls.back;ground(W,10,5,kotak('#eef1f2','#d5dde1','#bcc7cd'));walls(U,0xfdf6ea,0xc8d7d9,[0.6]);
  box(10,0.95,0.02,M(0xf3fafb),B,[0,1.35,-3.985],null,false);for(let i=0;i<21;i++)box(0.012,0.95,0.01,X.stone,B,[-5+i*0.5,1.35,-3.97],null,false);for(const y of [1.12,1.36,1.6])box(10,0.012,0.01,X.stone,B,[0,y,-3.97],null,false);
  const c=grp(W,0,0,-3.4);box(8.9,0.8,0.95,X.steel,c,[0,0.4,0]);box(9,0.05,1.02,steelD,c,[0,0.83,0]);for(let i=0;i<9;i++)box(0.02,0.66,0.02,steelD,c,[-3.95+i*1.0,0.4,0.48],null,false);
  // the stove with two pots, flames and an oven door under it
  const k=grp(c,-1.6,0.86,0);box(2.5,0.04,0.86,m.dark,k,[0,0.01,0]);box(1.5,0.5,0.03,m.dark,c,[-1.6,0.42,0.49]);box(1.25,0.3,0.02,M(0xe88a3a),c,[-1.6,0.42,0.51],null,false);box(1.4,0.04,0.05,m.white,c,[-1.6,0.7,0.53]);
  for(const [x,mt,r] of [[-0.7,X.steel,0.32],[0.65,m.red,0.29]]){ring(k,0.2,0.025,glow(0x4aa3ff),[x,0.06,0],[PI/2,0,0]);part(cyl(r,0.36),mt,k,[x,0.27,0]);part(cyl(r+0.02,0.04),mt,k,[x,0.47,0]);part(ball(0.05),m.dark,k,[x,0.53,0]);for(const s of [-1,1])ring(k,0.08,0.02,m.dark,[x+s*(r+0.04),0.32,0],[PI/2,0,0]);}
  const uap=[];for(let i=0;i<6;i++)uap.push(part(ball(0.1,12,8),M(0xffffff,{opacity:0.5}),k,[i%2?0.65:-0.7,0.6,0.05],null,false));U.tick((dt,t)=>uap.forEach((o,i)=>{const q=(t*0.35+i/6)%1;o.position.y=0.6+q*0.6;o.scale.setScalar(0.6+q*1.1);o.material.opacity=0.45*(1-q);}));
  const h=grp(B,-1.6,2.0,-3.6);part(new THREE.CylinderGeometry(0.62,1.55,0.5,4),X.steel,h,[0,0.25,0],[0,PI/4,0]).scale.z=0.5;box(2.25,0.1,0.85,steelD,h,[0,-0.02,0.05]);
  // a rail with copper pans, a shelf with plates
  box(2.5,0.035,0.035,m.dark,B,[1.25,2.12,-3.8]);for(let i=0;i<4;i++){const x=0.3+i*0.62,r=0.21-i*0.02;box(0.03,0.26,0.02,m.dark,B,[x,1.98,-3.8],null,false);part(cyl(r,0.07),tembaga,B,[x,1.68,-3.8],[PI/2,0,0]);part(cyl(r*0.84,0.02),M(0xe29a5c),B,[x,1.68,-3.755],[PI/2,0,0],false);}
  const r=grp(B,3.75,1.15,-3.8);for(const y of [0.1,0.66]){box(1.7,0.05,0.4,m.wood,r,[0,y,0]);for(let i=0;i<5;i++){const o=part(cyl(0.2,0.03),i%2?m.white:X.sky,r,[-0.62+i*0.31,y+0.23,0.02],[PI/2,0,0]);o.rotation.x=PI/2-0.12;}}
  // on the counter: a board with vegetables, a bowl, a sink with a tap
  const t=grp(c,1.4,0.86,0.05);box(0.8,0.04,0.5,m.wood,t,[0,0.02,0]);for(const [x,mt] of [[-0.2,m.red],[0.02,m.red],[0.22,m.green]])part(ball(0.1),mt,t,[x,0.13,0]);const b=grp(c,3.1,0.86,0);box(1.0,0.03,0.62,m.metal,b,[0,0.01,0],null,false);tabung(b,[[0,0,-0.3],[0,0.38,-0.3],[0,0.48,-0.12],[0,0.36,0.02]],0.03,m.metal,false,18);
  // a fridge at the left
  const f=grp(W,-4.35,0,-2.45,0.5);box(1.0,2.0,0.85,X.steel,f,[0,1.0,0]);box(1.01,0.02,0.86,m.grey,f,[0,1.25,0],null,false);for(const y of [0.95,1.55])box(0.04,0.34,0.05,m.dark,f,[0.38,y,0.45]);
  // a pile of flour bags at the right
  const s=grp(W,4.35,0,-2.3,-0.4);for(const [x,y,z] of [[-0.25,0.2,0],[0.32,0.2,0.05],[0.02,0.55,0]]){part(ell(0.33,0.22,0.24),X.cream,s,[x,y,z]);box(0.2,0.1,0.02,X.banana,s,[x,y,z+0.235],[-0.1,0,0],false);}
  const p=sign(2.6,0.42,L('DAPUR RESTORAN','RESTAURANT KITCHEN'),'#b3392f');p.position.set(0.95,2.62,-3.95);B.add(p);
  return U;
}

/* an aeroplane, nose to the right, about 3 long; the middle of the body is at 0. o.roda: with its wheels down */
function pesawat(g,{badan=m.white,garis=m.red,roda=true}={}){
  const b=part(lathe([[0,-1.55],[0.07,-1.5],[0.15,-1.25],[0.25,-0.8],[0.3,-0.4],[0.3,0.85],[0.27,1.15],[0.19,1.38],[0.08,1.5],[0,1.53]],32),badan,g,null,[0,0,-PI/2]);b.castShadow=true;
  box(2.1,0.05,0.02,garis,g,[0.05,-0.02,0.3],null,false);box(2.1,0.05,0.02,garis,g,[0.05,-0.02,-0.3],null,false);
  for(const s of [-1,1]){for(let i=0;i<9;i++)part(ell(0.045,0.055,0.012,12,8),m.dark,g,[-0.62+i*0.17,0.1,s*0.281],[s*-0.35,0,0],false);
    const w=new THREE.Shape();w.moveTo(0.38,0);w.lineTo(-0.28,0);w.lineTo(-0.72,1.55);w.lineTo(-0.47,1.55);w.lineTo(0.38,0);const o=part(new THREE.ExtrudeGeometry(w,{depth:0.05,bevelEnabled:false}),X.steel,g,[0.15,-0.1,s*0.2],[s*PI/2,0,0]);o.castShadow=true;
    const n=grp(g,0.08,-0.24,s*0.72);part(cyl(0.12,0.42,0.1,22),garis,n,null,[0,0,-PI/2]);part(cyl(0.095,0.02),m.dark,n,[0.215,0,0],[0,0,-PI/2],false);
    const e=new THREE.Shape();e.moveTo(0.18,0);e.lineTo(-0.14,0);e.lineTo(-0.34,0.6);e.lineTo(-0.2,0.6);e.lineTo(0.18,0);part(new THREE.ExtrudeGeometry(e,{depth:0.035,bevelEnabled:false}),X.steel,g,[-1.2,0.06,s*0.1],[s*PI/2,0,0]);}
  const t=new THREE.Shape();t.moveTo(0.3,0);t.lineTo(-0.2,0);t.lineTo(-0.42,0.75);t.lineTo(-0.16,0.75);t.lineTo(0.3,0);part(new THREE.ExtrudeGeometry(t,{depth:0.05,bevelEnabled:false}),garis,g,[-1.15,0.12,-0.025]);
  for(const s of [-1,1])part(ell(0.13,0.055,0.05,14,10),m.dark,g,[1.24,0.12,s*0.13],[0,-s*0.55,0.35],false);
  if(roda)for(const [x,z] of [[1.0,0],[-0.15,0.22],[-0.15,-0.22]]){batang(g,[x,-0.2,z],[x,-0.45,z],0.025,m.metal);part(cyl(0.09,0.08),m.dark,g,[x,-0.48,z],[PI/2,0,0]);part(cyl(0.04,0.085),X.steel,g,[x,-0.48,z],[PI/2,0,0],false);}
  return g;
}
const menara=(p,x,z,s=1)=>{const g=grp(p,x,0,z);g.scale.setScalar(s);part(cyl(0.32,2.2,0.42,20),X.cream,g,[0,1.1,0]);part(cyl(0.75,0.5,0.55,8),langit,g,[0,2.45,0]);part(cyl(0.8,0.1,0.8,8),m.white,g,[0,2.73,0]);part(cyl(0.02,0.5),m.red,g,[0,3.0,0]);for(const y of [2.2])part(cyl(0.58,0.08,0.5,8),m.white,g,[0,y,0]);return g;};

/* the hall of an airport: a glass wall with an aeroplane behind it, check-in desks, a board and seats; the middle is free */
function bandara(R){
  const U=begin(R,0xbfe6f8),W=U.W,B=U.walls.back;ground(W,10,5,kotak('#e6ebef','#dbe2e7','#c3ccd3'));
  const lu=ground(W,40,10,polos('#8b9299','#838a91'));lu.position.set(0,-0.02,-24.3);box(40,0.02,0.18,m.white,W,[0,0.0,-9.4],null,false);box(40,0.4,6,M(0x86c06a),W,[0,0.05,-19],null,false);
  const pw=grp(W,-1.3,1.05,-6.6);pw.scale.setScalar(1.45);pesawat(pw);menara(W,4.3,-10.5,1.1);awan(W,-4,4.2,-13);awan(W,1.8,4.6,-14,1.3);
  box(10.4,0.42,0.2,M(0xdfe7ec),B,[0,0.21,-4.1]);box(10.4,0.5,0.2,M(0xdfe7ec),B,[0,2.95,-4.1]);for(let i=0;i<6;i++)box(0.1,2.4,0.14,m.white,B,[-5.05+i*2.02,1.6,-4.1]);box(10.2,2.3,0.03,kacaM,B,[0,1.55,-4.1],null,false);
  for(const [g,s] of [[U.walls.left,-1],[U.walls.right,1]]){box(0.2,3.2,9.2,M(0xe9eef2),g,[s*5.1,1.6,0.5]);box(0.02,0.35,9.2,biruT,g,[s*4.995,0.5,0.5],null,false);}
  // the check-in desk with a scale for the suitcases
  const c=grp(W,-3.7,0,-2.75,0.28);box(1.7,0.85,0.55,biruT,c,[0,0.42,0]);box(1.8,0.05,0.65,m.white,c,[0,0.87,0]);box(0.42,0.3,0.03,m.dark,c,[-0.3,1.1,0.02],[-0.15,0,0]);box(0.06,0.12,0.06,m.dark,c,[-0.3,0.94,0]);box(0.7,0.16,0.6,steelD,c,[1.35,0.08,0.05]);box(0.62,0.02,0.52,m.dark,c,[1.35,0.17,0.05],null,false);
  const ko=grp(c,1.35,0.18,0.05);box(0.45,0.55,0.24,m.orange,ko,[0,0.3,0]);for(const x of [-0.12,0.12])box(0.03,0.56,0.25,m.dark,ko,[x,0.3,0],null,false);ring(ko,0.08,0.02,m.dark,[0,0.6,0],null,PI);
  // seats at the right
  const k=grp(W,3.75,0,-2.7,-0.3);box(2.1,0.05,0.06,m.metal,k,[0,0.3,-0.05]);for(const x of [-0.85,0.85])box(0.06,0.3,0.4,m.metal,k,[x,0.15,0]);for(let i=0;i<3;i++){box(0.6,0.07,0.5,m.teal,k,[-0.68+i*0.68,0.36,0.05]);box(0.6,0.5,0.07,m.teal,k,[-0.68+i*0.68,0.66,-0.22],[-0.12,0,0]);}
  // the board with flights: only numbers, so it is the same in every language
  const p=grp(B,2.0,1.95,-3.9);p.scale.setScalar(0.85);box(2.9,0.95,0.08,m.dark,p,[0,0,0]);[['08:15','A1'],['09:40','B3'],['11:05','C2']].forEach(([a,b],i)=>{const y=0.29-i*0.29;for(const [t,x,w,c] of [[a,-0.75,0.9,'#ffd34d'],[b,0.95,0.42,'#8fe3a6']]){const q=tulis(t,w,0.25,c);q.position.set(x,y,0.05);p.add(q);}box(0.55,0.05,0.01,M(0x5d6670),p,[0.2,y,0.045],null,false);});
  const s=sign(2.3,0.42,L('BANDARA','AIRPORT'),'#24508c');s.position.set(-2.4,2.95,-3.98);B.add(s);
  return U;
}

/* inside an aeroplane: windows with clouds going by, lockers above and a row of seats; the middle is free */
function kabin(R){
  const U=begin(R,0x8fcdf0),W=U.W,B=U.walls.back,putih=M(0xf1f4f6);ground(W,10,4,polos('#3f5f8f','#476899',160));box(10,0.012,1.4,M(0x5a7bb0),W,[0,0.006,-1.5],null,false);
  const N=5,dx=2.0;box(10.4,1.0,0.25,putih,B,[0,0.5,-4.1]);box(10.4,0.75,0.25,putih,B,[0,2.32,-4.1]);for(let i=0;i<=N;i++)box(dx-0.95,1.0,0.25,putih,B,[-5+i*dx,1.47,-4.1]);
  // rounded window frames in the openings
  for(let i=0;i<N;i++){const s=new THREE.Shape();s.moveTo(-0.5,-0.52);s.lineTo(0.5,-0.52);s.lineTo(0.5,0.52);s.lineTo(-0.5,0.52);s.lineTo(-0.5,-0.52);const h=new THREE.Path();h.absellipse(0,0,0.36,0.43,0,PI*2,true);s.holes.push(h);const g=grp(B,-4+i*dx,1.47,-4.0);part(new THREE.ExtrudeGeometry(s,{depth:0.06,bevelEnabled:false,curveSegments:28}),putih,g);const r=ring(g,0.39,0.045,M(0xd3dbe1),[0,0,0.07]);r.scale.y=1.19;}
  const aw=[];for(let i=0;i<7;i++)aw.push(awan(W,-7+i*2.3,0.05+(i%3)*0.35,-6.2-(i%2)*1.2,0.8+(i%3)*0.25));U.tick(dt=>aw.forEach(o=>{o.position.x-=dt*0.9;if(o.position.x<-8.5)o.position.x+=16.5;}));
  for(let i=0;i<N;i++){const g=grp(B,-4+i*dx,2.55,-3.75);box(1.9,0.62,0.75,M(0xe3e9ed),g,[0,0,0]);box(1.7,0.03,0.02,m.metal,g,[0,-0.2,0.385],null,false);box(0.3,0.06,0.03,m.dark,g,[0,-0.12,0.39],null,false);}box(9.8,0.05,0.2,glow(0xfff3cf),B,[0,2.2,-3.55],null,false);
  for(const [g,s] of [[U.walls.left,-1],[U.walls.right,1]]){box(0.2,3.2,9.2,putih,g,[s*5.1,1.6,0.5]);box(0.02,0.4,9.2,biruT,g,[s*4.995,0.5,0.5],null,false);}
  // seats seen from the side, all looking to the right (that is the way we fly)
  for(let i=0;i<N;i++){const g=grp(W,-4.15+i*dx,0,-3.15);box(0.62,0.14,0.72,biruT,g,[0,0.42,0]);box(0.08,0.36,0.6,m.metal,g,[0,0.18,0]);const p=grp(g,-0.3,0.46,0);p.rotation.z=0.16;box(0.14,0.85,0.7,biruT,p,[0,0.42,0]);box(0.15,0.24,0.5,m.white,p,[0.01,0.78,0],null,false);box(0.5,0.06,0.08,m.grey,g,[0.02,0.66,0.37]);}
  // the sign for the seat belts
  const p=grp(B,0,2.0,-3.72);box(0.62,0.26,0.04,m.dark,p);part(cyl(0.06,0.01),glow(0xffb52e),p,[-0.14,0,0.026],[PI/2,0,0],false);box(0.26,0.06,0.01,glow(0xffb52e),p,[0.1,0,0.026],null,false);
  return U;
}

/* the runway: grass, a tower, a hangar, a wind sock and an aeroplane that waits; the middle is free */
function landasan(R){
  const U=begin(R,0xa9ddf7),W=U.W;ground(W,44,14,polos('#8cc56a','#7eb95c'));const l=ground(W,44,14,polos('#7b8289','#747b82'));l.position.set(0,0.008,-4.9);l.scale.y=0.075;for(let i=0;i<9;i++)box(1.1,0.012,0.14,m.white,W,[-9+i*2.25,0.016,-4.9],null,false);for(const z of [-3.45,-6.35])box(44,0.012,0.08,m.white,W,[0,0.016,z],null,false);
  const pv=ground(W,10,5,polos('#c4cad0','#bcc3ca'));pv.position.set(0,0.006,0.4);pv.scale.y=0.7;
  const a=U.pesawat=grp(W,-0.4,0.72,-4.9);a.scale.setScalar(1.25);pesawat(a,{garis:m.blue});
  const h=grp(W,-5.2,0,-8.6);const s=new THREE.Shape();s.absarc(0,0,1.7,0,PI,false);part(new THREE.ExtrudeGeometry(s,{depth:2.6,bevelEnabled:false,curveSegments:28}),X.steel,h,[0,0,-1.3]);const d=new THREE.Shape();d.absarc(0,0,1.35,0,PI,false);part(new THREE.ExtrudeGeometry(d,{depth:0.04,bevelEnabled:false,curveSegments:28}),steelD,h,[0,0,1.31],null,false);
  menara(W,4.4,-8.4,0.9);for(const [x,z,q] of [[-7.6,-7.6,1.1],[7.4,-7.8,1.3],[1.3,-9.4,1.2],[-2.2,-9.8,1.1]])T.tree(W,x,z,q);awan(W,-2.5,4.4,-14);awan(W,3,5.0,-15,1.3);
  const k=grp(W,4.4,0,-2.7);batang(k,[0,0,0],[0,1.7,0],0.035,m.white);const q=grp(k,0,1.6,0);for(let i=0;i<4;i++){const o=part(new THREE.CylinderGeometry(0.13-i*0.02,0.15-i*0.02,0.24,18),i%2?m.white:m.orange,q,[0.14+i*0.23,-i*0.02,0],[0,0,-PI/2-0.08]);o.castShadow=false;}U.tick((dt,t)=>{q.rotation.y=Math.sin(t*0.8)*0.3;q.rotation.z=-0.1+Math.sin(t*2.3)*0.06;});
  for(let i=0;i<6;i++)for(const z of [-3.3])part(ball(0.07,12,8),glow(i%2?0xffe28a:0x7fc4ff),W,[-6+i*2.4,0.07,z],null,false);
  const n=grp(W,-3.9,0,-2.5,0.25);for(const x of [-0.6,0.6])box(0.07,0.95,0.07,m.woodD,n,[x,0.47,0]);const p=sign(1.6,0.38,L('LANDASAN','RUNWAY'),'#24508c');p.position.set(0,0.98,0.06);n.add(p);
  return U;
}

/* the office of a detective: a clue board with threads, a desk with a lamp, cabinets, a safe and a hat stand; the middle is free */
function kantorDetektif(R){
  const U=begin(R),W=U.W,B=U.walls.back;ground(W,10,4,papan('#b98a5c','#ad7f52','#8f6640'));walls(U,0x7fa595,0x6b4a34,[-0.4]);
  part(cyl(2.9,0.012,2.9,56).scale(1.25,1,0.62),M(0x9c3f3a),W,[0,0.007,0.5],null,false);part(cyl(2.65,0.014,2.65,56).scale(1.25,1,0.62),M(0xb85a4c),W,[0,0.008,0.5],null,false);
  // the board: pictures (without people) joined by red threads
  const p=grp(B,-0.5,1.72,-3.95);box(3.3,1.5,0.06,m.woodD,p);box(3.12,1.32,0.02,M(0xd9ae78),p,[0,0,0.035],null,false);
  const F=[[-1.15,0.3,'kaki'],[-0.35,-0.25,'kunci'],[0.35,0.35,'rumah'],[1.15,-0.1,'tanya'],[-1.05,-0.4,'peta']];for(const [x,y,j] of F){const f=grp(p,x,y,0.05);f.rotation.z=x*0.07;box(0.52,0.44,0.012,m.white,f,null,null,false);const z=0.012;
    if(j==='kaki'){part(ell(0.07,0.11,0.006),m.dark,f,[-0.08,0.02,z],[0,0,0.1],false);part(ell(0.05,0.045,0.006),m.dark,f,[-0.07,-0.13,z],null,false);part(ell(0.07,0.11,0.006),m.dark,f,[0.1,0.05,z],[0,0,-0.1],false);part(ell(0.05,0.045,0.006),m.dark,f,[0.1,-0.1,z],null,false);}
    else if(j==='kunci'){ring(f,0.07,0.02,m.gold,[-0.12,0,z]);box(0.24,0.03,0.01,m.gold,f,[0.07,0,z],null,false);for(const k of [0.12,0.18])box(0.025,0.07,0.01,m.gold,f,[k,-0.04,z],null,false);}
    else if(j==='rumah'){box(0.24,0.17,0.01,m.teal,f,[0,-0.07,z],null,false);part(cone(0.2,0.14,4),m.red,f,[0,0.09,z],null,false).scale.z=0.05;}
    else if(j==='tanya'){const t=tulis('?',0.4,0.4,'#d7262e');t.position.set(0,0,0.02);f.add(t);}
    else {box(0.42,0.32,0.006,X.leaf2,f,[0,0,0.004],null,false);tabung(f,[[-0.15,-0.1,z],[-0.02,0.05,z],[0.05,-0.03,z],[0.15,0.1,z]],0.01,m.red,false,16);}
    part(ball(0.035,12,8),m.red,f,[0,0.18,0.03],null,false);}
  const pin=([x,y])=>[x,y+0.18,0.09];for(const [a,b] of [[0,1],[1,2],[2,3],[4,1]])batang(p,pin(F[a]),pin(F[b]),0.009,m.red);
  // a window with blinds is on the left wall already; books, cabinets with drawers, a safe with a big dial
  T.bookcase(W,-3.85,-3.55,1.9,2.2);const a=grp(W,3.1,0,-3.5);box(1.15,1.65,0.75,hijauT,a,[0,0.82,0]);for(let i=0;i<4;i++){box(1.02,0.35,0.03,M(0x3f7560),a,[0,0.23+i*0.4,0.385]);box(0.25,0.05,0.04,m.gold,a,[0,0.27+i*0.4,0.41],null,false);}
  const b=U.brankas=grp(W,4.35,0,-2.75,-0.45);box(0.95,0.95,0.75,steelD,b,[0,0.5,0]);box(0.8,0.8,0.05,X.steel,b,[0,0.5,0.39]);part(cyl(0.17,0.06),m.dark,b,[-0.08,0.5,0.43],[PI/2,0,0]);keliling(8,r=>box(0.02,0.05,0.01,m.white,b,[-0.08+Math.sin(r)*0.13,0.5+Math.cos(r)*0.13,0.465],[0,0,-r],false));for(const r of [0,PI/2])box(0.3,0.035,0.035,m.gold,b,[0.23,0.5,0.44],[0,0,r]);
  // the desk with a lamp, papers and a magnifying glass
  const d=grp(W,-3.75,0,-2.35,0.45);box(1.7,0.07,0.8,m.woodD,d,[0,0.72,0]);for(const x of [-0.62,0.62])box(0.4,0.7,0.7,m.wood,d,[x,0.35,0]);const l=grp(d,-0.55,0.76,-0.1);part(cyl(0.13,0.04),m.dark,l,[0,0.02,0]);batang(l,[0,0.02,0],[0,0.42,0],0.02,m.gold);const kp=part(cyl(0.15,0.18,0.24,24),m.green,l,[0,0.46,0.02]);kp.castShadow=false;part(ball(0.07),glow(0xffe28a),l,[0,0.38,0.02],null,false);
  box(0.4,0.015,0.3,m.white,d,[0.1,0.765,0.1],[0,0.2,0],false);const k=grp(d,0.5,0.8,0.12);ring(k,0.13,0.022,m.gold,[0,0,0],[PI/2,0,0]);part(cyl(0.12,0.01),kacaM,k,null,null,false);batang(k,[0.12,0,0.08],[0.3,0,0.22],0.025,m.dark);
  // a hat and a coat on a stand
  const h=grp(W,2.05,0,-3.35);part(cyl(0.22,0.05),m.woodD,h,[0,0.03,0]);batang(h,[0,0,0],[0,1.75,0],0.035,m.woodD);part(cyl(0.3,0.03),kulit,h,[0,1.76,0]);part(cyl(0.16,0.2,0.18),kulit,h,[0,1.87,0]);part(cyl(0.185,0.05),m.dark,h,[0,1.8,0],null,false);part(cyl(0.12,0.95,0.27,22),M(0xc9a26b),h,[0,1.12,0.05]).scale.z=0.6;for(let i=0;i<3;i++)part(ball(0.03,10,8),m.woodD,h,[0,1.35-i*0.22,0.2+i*0.03],null,false);
  const s=sign(2.9,0.42,L('KANTOR DETEKTIF','DETECTIVE OFFICE'),'#6b4a34','#ffe9b8');s.position.set(-0.5,2.78,-3.97);B.add(s);
  return U;
}
Object.assign(T,{dapurResto,bandara,kabin,landasan,kantorDetektif,pesawat});
})();
