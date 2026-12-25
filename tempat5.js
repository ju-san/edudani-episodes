/* Still more places, in the same way as tempat.js to tempat4.js (list this file straight after tempat4.js in index.json):
   klinik (an animal clinic), pelabuhan (a harbour), dek (the deck of a ship at sea), pabrik (a recycling factory), rumahKaca (a greenhouse).
   const U=K.tempat.pelabuhan(R);
   K.tempat.kapal(g,{badan,isi}): a cargo ship about 2.4 long with its bow to the right, the waterline on y 0; isi: colours of the containers on deck
   K.tempat.petikemas(g,mt,p,s): one container, 0.72 x 0.34 x 0.34, standing on p. K.tempat.suar(g): a lighthouse about 2.3 high, gives back its lamp */
(function(){
if(!K.kit||!K.tempat||!K.tempat.kereta)return;
const {m,PI}=K.kit,L=K.kit.L||((id)=>id),T=K.tempat,{box,part,ell,lathe,M}=K,X=T.mat,{begin,sign,walls}=T;
const {grp,cyl,ball,cone}=T.alat,{glow,ring,keliling,batang,tabung,tulis}=T.alat2;
const ground=(...a)=>{const f=T.ground(...a);f.material.color.setHex(0xf2f2f2);return f;};
const kotak=(a,b,line)=>x=>{x.fillStyle=a;x.fillRect(0,0,256,256);x.fillStyle=b;x.fillRect(0,0,128,128);x.fillRect(128,128,128,128);x.strokeStyle=line;x.lineWidth=3;x.strokeRect(0,0,128,128);x.strokeRect(128,128,128,128);};
const papan=(a,b,line)=>x=>{for(let i=0;i<4;i++){x.fillStyle=i%2?a:b;x.fillRect(0,i*64,256,64);x.fillStyle=line;x.fillRect(0,i*64,256,3);x.fillRect((i*97+40)%256,i*64,3,64);}};
const polos=(a,b,n=120)=>x=>{x.fillStyle=a;x.fillRect(0,0,256,256);x.fillStyle=b;for(let i=0;i<n;i++)x.fillRect((i*53)%256,(i*97)%256,6,4);};
const besi=M(0x5f6871),steelD=M(0x8f9aa4,{rough:0.45}),kacaM=M(0xcfeaf7,{opacity:0.3}),kacaD=M(0x33424f),semen=M(0xc3c9cd),teal2=M(0x2f8f86),derek=M(0xf2b52a),lautM=M(0x3f9fcb),lambungM=M(0x2f4f7a),kertasM=M(0xe9dcc0),daunM=M(0x5fae4a),daunT=M(0x3f8a3a);
const awan=(p,x,y,z,s=1)=>{const g=grp(p,x,y,z);g.scale.setScalar(s);for(const [a,b,r] of [[0,0,0.42],[-0.42,-0.08,0.3],[0.44,-0.06,0.32]])part(ball(r,16,12),m.white,g,[a,b,0],null,false);return g;};
const bukit=(p,x,z,r,mt)=>part(ell(r,r*0.42,r*0.6,28,16),mt,p,[x,-0.1,z],null,false);
const ombak=(U,W,z0,n=16)=>{const o=[],mt=glow(0xe4f7ff,0.75);for(let i=0;i<n;i++)o.push(part(ell(0.55,0.012,0.05,14,6),mt,W,[-8+(i*3.7)%16,0.05,z0-(i%6)*1.25],null,false));U.tick((dt,t)=>o.forEach((k,i)=>{k.position.x+=dt*0.22;if(k.position.x>8.5)k.position.x-=17;k.scale.x=0.7+Math.sin(t+i)*0.25;}));};

function petikemas(g,mt,p=[0,0,0],s=1,ry=0){const o=grp(g,...p,ry);o.scale.setScalar(s);box(0.72,0.34,0.34,mt,o,[0,0.17,0]);for(const z of [-1,1])for(let i=0;i<7;i++)box(0.03,0.28,0.012,mt,o,[-0.3+i*0.1,0.17,z*0.176],null,false);for(const x of [-1,1])for(const z of [-1,1])box(0.035,0.35,0.035,besi,o,[x*0.348,0.175,z*0.158],null,false);for(const z of [-0.07,0.07])box(0.012,0.28,0.012,m.white,o,[0.364,0.17,z],null,false);return o;}
const WK=[m.red,m.blue,m.yellow,m.green,m.orange,m.teal,m.purple];

/* the hull: a deck plan pulled down, bow to the right */
function kapal(g,{badan=lambungM,isi=WK.slice(0,6)}={}){
  const lam=(w,d,h,y,mt)=>{const s=new THREE.Shape();s.moveTo(-w,-d);s.lineTo(w*0.55,-d);s.quadraticCurveTo(w*0.9,-d*0.75,w*1.05,0);s.quadraticCurveTo(w*0.9,d*0.75,w*0.55,d);s.lineTo(-w,d);s.quadraticCurveTo(-w*1.06,0,-w,-d);const b=part(new THREE.ExtrudeGeometry(s,{depth:h,bevelEnabled:false,curveSegments:18}),mt,g,[0,y,0],[-PI/2,0,0]);return b;};
  lam(1.14,0.29,0.16,-0.1,M(0xb5432e));lam(1.18,0.32,0.28,0.05,badan);lam(1.2,0.335,0.03,0.33,m.white);
  isi.forEach((mt,i)=>petikemas(g,mt,[-0.32+(Math.floor(i/2)%2)*0.62,0.36+Math.floor(i/4)*0.29,i%2?0.15:-0.15],0.84));
  const h=grp(g,-0.93,0.36,0);box(0.34,0.5,0.5,m.white,h,[0,0.25,0]);box(0.4,0.16,0.56,m.white,h,[0,0.58,0]);box(0.02,0.1,0.48,kacaD,h,[0.205,0.6,0],null,false);for(const s of [-1,1]){box(0.3,0.09,0.015,kacaD,h,[0.02,0.6,s*0.285],null,false);for(const y of [0.18,0.36])for(const x of [-0.08,0.08])part(cyl(0.035,0.012,0.035,14),kacaD,h,[x,y,s*0.255],[PI/2,0,0],false);}part(cyl(0.09,0.28,0.1,18),m.red,h,[-0.06,0.8,0]);part(cyl(0.093,0.06,0.095,18),m.white,h,[-0.06,0.83,0],null,false);batang(g,[0.95,0.34,0],[0.95,0.75,0],0.014,besi);return g;
}
function suar(g){for(let i=0;i<5;i++)part(cyl(0.27-i*0.025,0.34,0.295-i*0.025,28),i%2?m.white:m.red,g,[0,0.17+i*0.34,0]);part(cyl(0.29,0.05),besi,g,[0,1.73,0]);keliling(10,a=>batang(g,[Math.sin(a)*0.27,1.75,Math.cos(a)*0.27],[Math.sin(a)*0.27,1.88,Math.cos(a)*0.27],0.01,besi));ring(g,0.27,0.012,besi,[0,1.88,0],[PI/2,0,0]);part(cyl(0.16,0.3),kacaM,g,[0,1.9,0],null,false);part(cone(0.23,0.22,28),m.red,g,[0,2.16,0]);part(ball(0.03),m.gold,g,[0,2.29,0]);box(0.13,0.24,0.03,m.woodD,g,[0,0.12,0.285],null,false);const mt=new THREE.MeshBasicMaterial({color:0xffe9a0,toneMapped:false}),l=part(ball(0.1,18,12),mt,g,[0,1.9,0],null,false);l.userData.mt=mt;return l;}
const camar=(U,W,n=3)=>{const b=[];for(let i=0;i<n;i++){const g=grp(W,0,3.2+i*0.35,-7-i);const s=[-1,1].map(k=>{const a=grp(g);part(ell(0.26,0.02,0.08,12,6),m.white,a,[k*0.24,0,0],null,false);return a;});part(ell(0.06,0.05,0.17,10,8),m.white,g,null,null,false);b.push([g,s,i]);}U.tick((dt,t)=>b.forEach(([g,s,i])=>{const k=(t*0.55+i*4.6)%16-8;g.position.x=k;g.position.y=3.1+i*0.35+Math.sin(t*0.8+i)*0.15;g.rotation.y=PI/2;s.forEach((a,j)=>{a.rotation.z=(j?1:-1)*(0.25+Math.sin(t*4+i)*0.3);});}));};

/* an animal clinic: a table with a lamp, cages with soft light, shelves with food, an aquarium; the middle is free */
const tapak=(g,p,s,mt)=>{const o=grp(g,...p);o.scale.setScalar(s);part(ell(0.2,0.16,0.02),mt,o,[0,-0.08,0],null,false);for(const [x,y] of [[-0.22,0.1],[-0.08,0.2],[0.08,0.2],[0.22,0.1]])part(ell(0.07,0.09,0.02),mt,o,[x,y,0],null,false);return o;};
function klinik(R){
  const H=K.modelHewan||{}; // hewan.js comes later in the list
  const U=begin(R),W=U.W,B=U.walls.back,jingga=M(0xe58a4e),krem=M(0xf7efe2);ground(W,10,5,kotak('#f4eee4','#e9dfd0','#d3c6b3'));walls(U,0xfaf4ea,0x8fc7bd,[]);
  // the table with a cat on it, the lamp above
  const t=grp(W,-0.55,0,-3.15);box(1.9,0.09,0.85,X.steel,t,[0,0.86,0]);box(1.7,0.03,0.7,teal2,t,[0,0.92,0],null,false);part(cyl(0.12,0.8,0.12,20),steelD,t,[0,0.45,0]);box(1.0,0.07,0.6,besi,t,[0,0.04,0]);if(H.kucing){const k=grp(t,-0.1,0.94,0,-0.25);k.scale.setScalar(0.72);H.kucing(k);}
  tabung(t,[[1.15,0,-0.3],[1.15,1.6,-0.3],[1.05,2.05,-0.25],[0.55,2.12,-0.1]],0.035,steelD,false,24);part(cyl(0.2,0.05,0.24),besi,t,[1.15,0.03,-0.3]);const lp=grp(t,0.45,2.08,-0.08);part(cone(0.27,0.22,28),teal2,lp,[0,0.03,0]);part(cyl(0.2,0.02),glow(0xfff3c4),lp,[0,-0.08,0],null,false);
  // cages: six boxes with bars
  const c=grp(W,-3.55,0,-3.45);box(2.3,2.05,0.8,M(0x86beb4),c,[0,1.03,0]);for(let i=0;i<6;i++){const x=-0.74+(i%3)*0.74,y=0.55+Math.floor(i/3)*0.98,g=grp(c,x,y,0.41);box(0.64,0.82,0.02,M(0xfff6e2),g,null,null,false);box(0.6,0.07,0.1,jingga,g,[0,-0.38,0.03],null,false);const hw=['kelinci','','kucing','bebek','kelinci',''][i];if(hw&&H[hw]){const h=grp(g,-0.02,-0.34,0.06,-0.4);h.scale.set(0.5,0.5,0.16);H[hw](h);}for(let k=0;k<6;k++)box(0.018,0.8,0.018,steelD,g,[-0.27+k*0.108,0,0.16],null,false);for(const s of [-1,1])box(0.66,0.03,0.03,steelD,g,[0,s*0.4,0.16],null,false);box(0.06,0.1,0.03,m.gold,g,[0.27,0.02,0.175],null,false);}
  // shelves: bags of food, bottles, a first-aid box
  const r=grp(W,1.95,0,-3.6);for(const s of [-1,1])box(0.07,2.0,0.5,m.wood,r,[s*0.8,1.0,0]);for(const y of [0.12,0.72,1.32,1.98])box(1.66,0.06,0.5,m.wood,r,[0,y,0]);[m.orange,m.green,m.blue].forEach((mt,i)=>{const g=grp(r,-0.5+i*0.5,0.15,0.02);box(0.38,0.48,0.26,mt,g,[0,0.24,0]);tapak(g,[0,0.25,0.14],0.5,m.white);});[m.teal,m.pink,m.yellow,m.purple,m.red].forEach((mt,i)=>{part(cyl(0.09,0.26),mt,r,[-0.6+i*0.3,0.89,0.05]);part(cyl(0.05,0.07),m.white,r,[-0.6+i*0.3,1.05,0.05]);});box(0.56,0.36,0.3,m.white,r,[-0.35,1.53,0.03]);box(0.2,0.06,0.02,m.red,r,[-0.35,1.53,0.19],null,false);box(0.06,0.2,0.02,m.red,r,[-0.35,1.53,0.19],null,false);for(let i=0;i<3;i++)part(cyl(0.11,0.12),i%2?m.white:X.steel,r,[0.4,1.41+i*0.12,0.03]);
  // an aquarium: the fish swim to and fro
  const a=grp(W,3.95,0,-3.05,-0.35);box(1.3,0.7,0.6,m.woodD,a,[0,0.35,0]);box(1.2,0.62,0.5,M(0x7ecbea,{opacity:0.55}),a,[0,1.04,0],null,false);box(1.24,0.05,0.54,besi,a,[0,1.4,0]);box(1.2,0.06,0.5,M(0xe9cf97),a,[0,0.75,0],null,false);for(const x of [-0.45,-0.35,0.42])part(ell(0.05,0.22,0.03),daunM,a,[x,0.95,-0.08],null,false);
  const ik=[m.orange,m.yellow,m.pink].map((mt,i)=>{const g=grp(a,0,0.9+i*0.14,-0.05+i*0.06);part(ell(0.11,0.06,0.03,12,8),mt,g,null,null,false);part(cone(0.06,0.1,4),mt,g,[-0.13,0,0],[0,0,-PI/2],false).scale.z=0.3;return g;});U.tick((dt,t0)=>ik.forEach((g,i)=>{const k=t0*(0.5+i*0.17)+i*2;g.position.x=Math.sin(k)*0.42;g.rotation.y=Math.cos(k)>0?0:PI;}));
  // paw prints on the wall and the floor
  for(const [x,y,z,mt] of [[-0.95,2.0,0.2,jingga],[-0.45,2.28,-0.2,teal2],[0.35,2.05,0.15,jingga]]){const o=tapak(B,[x,y,-3.96],0.55,mt);o.rotation.z=z;}for(let i=0;i<4;i++){const o=tapak(W,[-3.9+i*0.5,0.012,1.7+(i%2)*0.3],0.5,M(0xe3d2b8));o.rotation.x=-PI/2;o.rotation.z=-1.2;}
  part(cyl(1.9,0.012,1.9,56).scale(1.35,1,0.62),M(0x8fc7bd),W,[0,0.007,0.6],null,false);part(cyl(1.7,0.014,1.7,56).scale(1.35,1,0.62),M(0xb7ded6),W,[0,0.008,0.6],null,false);
  const n=sign(2.3,0.42,L('KLINIK HEWAN','ANIMAL CLINIC'),'#1f7f74');n.position.set(1.4,2.72,-3.96);B.add(n);
  return U;
}

/* a harbour: the quay in front, a ship with containers, a big crane, a lighthouse on a rock; the middle is free */
function pelabuhan(R){
  const U=begin(R,0xb5e2f7),W=U.W;const p=ground(W,10,5,polos('#d5d9dc','#c9ced2'));p.position.set(0,0.008,0.9);p.scale.set(4,0.75,1);
  const air=box(70,0.05,40,lautM,W,[0,-0.02,-22.9],null,false);air.receiveShadow=false;box(40,0.34,0.3,semen,W,[0,-0.1,-2.85]);for(let i=0;i<20;i++)box(0.55,0.014,0.14,i%2?m.dark:m.yellow,W,[-5.3+i*0.56,0.075,-2.85],null,false);ombak(U,W,-3.7);
  for(const x of [-2.5,0.2,2.6]){part(cyl(0.1,0.2,0.12,18),besi,W,[x,0.16,-2.55]);part(cyl(0.15,0.06,0.15,18),besi,W,[x,0.28,-2.55]);}
  const k=U.kapal=grp(W,-0.6,0.02,-4.85);k.scale.setScalar(2.05);kapal(k);U.tick((dt,t)=>{k.position.y=0.02+Math.sin(t*0.9)*0.03;k.rotation.z=Math.sin(t*0.7)*0.008;});tabung(W,[[-2.5,0.26,-2.55],[-2.7,0.2,-3.2],[-2.9,0.6,-4.2]],0.018,m.woodD,false,14);
  // the crane: legs, a long arm over the ship and a trolley with a container that goes to and fro
  const c=grp(W,3.2,0,-3.55);for(const x of [-0.75,0.75])for(const z of [-0.55,0.55])box(0.13,3.1,0.13,m.red,c,[x,1.55,z]);for(const z of [-0.55,0.55]){box(1.6,0.12,0.12,m.red,c,[0,1.7,z]);batang(c,[-0.75,0.2,z],[0.75,1.7,z],0.03,m.red);}box(1.7,0.16,1.25,m.red,c,[0,3.1,0]);for(const z of [-0.16,0.16])box(5.6,0.14,0.08,m.red,c,[-1.7,3.25,z]);batang(c,[0,4.1,0],[-4.2,3.3,0],0.02,besi);batang(c,[0,4.1,0],[1.0,3.3,0],0.02,besi);batang(c,[0,3.2,0],[0,4.1,0],0.05,m.red);
  const tr=grp(c,-2.4,3.15,0);box(0.4,0.12,0.5,besi,tr);const tl=grp(tr);for(const x of [-0.2,0.2])batang(tl,[x,0,0],[x,-1,0],0.01,m.dark);const bk=grp(tr,0,-1.35,0);petikemas(bk,m.orange,[0,0,0],1.05);U.tick((dt,t)=>{const q=1.0+Math.sin(t*0.4)*0.25;tr.position.x=-2.2+Math.sin(t*0.25)*1.2;tl.scale.y=q;bk.position.y=-q-0.36;});
  // stacks of containers on both sides
  for(const [x,z,l] of [[-4.35,-1.75,[0,1,2]],[4.35,-1.55,[3,4]]]){const g=grp(W,x,0,z,x<0?0.35:-0.35);l.forEach((i,y)=>petikemas(g,WK[i],[y*0.04,y*0.52,0],1.5));petikemas(g,WK[(l[0]+5)%7],[0,0,-0.6],1.5);}
  // the lighthouse on its rock, hills far away, clouds and gulls
  const r=grp(W,-5.0,-0.05,-9.4);for(const [x,z,a] of [[0,0,0.95],[0.8,0.2,0.55],[-0.75,0.1,0.6]])part(new THREE.DodecahedronGeometry(a,1).scale(1.2,0.6,1),M(0x8b8f94),r,[x,0.15,z],[0.2,x,0]);const s=grp(r,0,0.55,0);s.scale.setScalar(1.35);suar(s);bukit(W,-9,-24,8,M(0x86bd72));bukit(W,6,-26,11,M(0x7db46d));awan(W,-2.4,4.7,-16,1.1);awan(W,1.4,5.3,-17,1.3);camar(U,W);
  const n=grp(W,0.95,0,-2.3,-0.05);for(const x of [-0.6,0.6])box(0.07,0.95,0.07,m.woodD,n,[x,0.47,0]);const q=sign(1.6,0.38,L('PELABUHAN','HARBOUR'),'#1d5b8f');q.position.set(0,0.98,0.06);n.add(q);
  return U;
}

/* the deck of a ship: planks and a rail, a steering wheel, lifebuoys, a mast with flags, the sea all round; the middle is free */
function dek(R){
  const U=begin(R,0xade0f8),W=U.W;const l=grp(W),a=box(90,0.05,90,lautM,l,[0,-0.75,-30],null,false);a.receiveShadow=false;const o=grp(l,0,-0.75,0);ombak(U,o,-5.4,20);
  const p=ground(W,10,4,papan('#cda573','#c39a68','#a37c4f'));p.position.set(0,0,0.6);p.scale.set(1.05,0.86,1);box(10.6,0.5,0.14,m.white,W,[0,-0.1,-3.0]);
  // far away: an island with a lighthouse and a sailing boat; the sea goes gently up and down
  const s=grp(l,3.6,-0.8,-15);part(ell(2.6,0.75,1.4,26,14),M(0x7db46d),s,[0,0,0],null,false);part(ell(3.0,0.25,1.7,26,14),M(0xe8d39c),s,[0,0,0.2],null,false);const m0=grp(s,0.4,0.65,0.2);m0.scale.setScalar(1.1);U.suar=suar(m0);const b=grp(l,-3.4,-0.7,-11);part(ell(0.8,0.24,0.28),m.wood,b,[0,0.05,0]);batang(b,[0,0.1,0],[0,1.6,0],0.03,m.woodD);const y=new THREE.Shape();y.moveTo(0,0);y.lineTo(0.75,0);y.lineTo(0,1.2);part(new THREE.ExtrudeGeometry(y,{depth:0.02,bevelEnabled:false}),m.white,b,[0.05,0.35,0],null,false);
  U.tick((dt,t)=>{l.position.y=Math.sin(t*0.7)*0.07;l.rotation.z=Math.sin(t*0.5)*0.008;b.position.x=-3.4+Math.sin(t*0.12)*1.4;b.rotation.z=Math.sin(t*1.1)*0.05;});
  // the rail with two lifebuoys
  const r=grp(W,0,0,-2.85);for(let i=0;i<12;i++)batang(r,[-5.2+i*0.945,0.1,0],[-5.2+i*0.945,1.0,0],0.028,m.white);for(const h of [0.42,0.72])batang(r,[-5.25,h,0],[5.25,h,0],0.016,X.steel);batang(r,[-5.25,1.02,0],[5.25,1.02,0],0.045,m.wood);for(const x of [-1.95,1.85]){const g=grp(r,x,0.6,0.1);keliling(8,(q,i)=>{const e=ring(g,0.25,0.075,i%2?m.white:m.red,null,[0,0,q],PI/4);e.castShadow=true;});}
  // the wheel on its stand at the left, a compass, a locker and coiled rope at the right
  const w=grp(W,-3.85,0,-1.9,0.45);box(0.5,0.95,0.4,m.woodD,w,[0,0.48,0]);box(0.6,0.08,0.5,m.wood,w,[0,0.98,0]);part(cyl(0.15,0.08),m.gold,w,[0,1.05,-0.03]);part(ball(0.13,18,10),kacaM,w,[0,1.1,-0.03],null,false);const v=grp(w,0,0.86,0.32);ring(v,0.36,0.04,m.wood);keliling(8,q=>batang(v,[0,0,0],[Math.sin(q)*0.52,Math.cos(q)*0.52,0],0.02,m.wood));part(cyl(0.08,0.08),m.gold,v,null,[PI/2,0,0]);U.tick((dt,t)=>{v.rotation.z=Math.sin(t*0.45)*0.5;});
  const k=grp(W,3.9,0,-1.95,-0.4);box(1.2,0.5,0.55,m.white,k,[0,0.25,0]);box(1.26,0.06,0.6,m.red,k,[0,0.53,0]);box(0.3,0.08,0.02,m.red,k,[0,0.28,0.285],null,false);box(0.08,0.3,0.02,m.red,k,[0,0.28,0.285],null,false);for(let i=0;i<4;i++)ring(k,0.24-i*0.012,0.035,kertasM,[0.1,0.045+i*0.062,0.85],[PI/2,0,0]);
  // the mast with plain colour flags
  const ms=grp(W,0,0,-3.6);part(cyl(0.05,4.4,0.08,18),m.white,ms,[0,1.6,0]);const fl=[];for(const d of [-1,1]){batang(ms,[0,3.75,0],[d*5.4,1.3,0.7],0.01,m.dark);for(let i=0;i<8;i++){const q=(i+1)/9.5,f=grp(ms,d*5.4*q,3.75-2.45*q,0.7*q);part(cone(0.17,0.3,3),WK[(i+(d>0?3:0))%7],f,[0,-0.16,0],[PI,0,0],false).scale.z=0.07;fl.push(f);}}U.tick((dt,t)=>fl.forEach((f,i)=>{f.rotation.x=Math.sin(t*2.2+i)*0.25;}));
  awan(W,-5.4,4.2,-17,1.3);awan(W,1.6,5.0,-18,1.1);awan(W,6.4,4.3,-17,1.2);camar(U,W,2);
  return U;
}

/* a recycling factory: a moving belt that feeds a press, big wheels, bales of paper and plastic; the middle is free */
function daur(g,r,mt){for(let i=0;i<3;i++){const o=grp(g);o.rotation.z=i*PI*2/3;ring(o,r,r*0.16,mt,null,[0,0,0.35],1.45);const a=0.35+1.45,h=part(cone(r*0.36,r*0.5,4),mt,o,[Math.cos(a+0.18)*r,Math.sin(a+0.18)*r,0],[0,0,a+0.18],false);h.scale.z=0.45;}}
function pabrik(R){
  const U=begin(R),W=U.W,B=U.walls.back,hijau=M(0x3f9a63);ground(W,10,5,polos('#d3d7d9','#c8cdd0'));walls(U,0xe9eff0,0x7ea99a,[]);
  for(const z of [-2.2,2.35])for(let i=0;i<18;i++)box(0.42,0.012,0.09,m.yellow,W,[-4.7+i*0.555,0.008,z],null,false);
  // the belt along the back wall: rollers, a dark band with stripes, and rubbish that rides into the press
  const b=grp(W,-1.35,0,-3.2);for(const x of [-2.9,-1.4,0.1,1.6])for(const z of [-0.34,0.34])box(0.09,0.72,0.09,besi,b,[x,0.36,z]);box(5.5,0.1,0.72,m.dark,b,[-0.6,0.78,0]);for(const z of [-0.4,0.4])box(5.6,0.17,0.06,hijau,b,[-0.6,0.79,z]);
  const st=[],br=[];for(let i=0;i<9;i++)st.push(box(0.05,0.012,0.7,steelD,b,[0,0.835,0],null,false));const J=[g=>{part(cyl(0.12,0.34),M(0x8ed0e6),g,[0,0.17,0]);part(cyl(0.045,0.12),m.blue,g,[0,0.4,0]);},g=>box(0.42,0.3,0.34,m.wood,g,[0,0.15,0]),g=>{part(cyl(0.12,0.3),m.red,g,[0,0.15,0]);part(cyl(0.115,0.02),X.steel,g,[0,0.31,0],null,false);},g=>{part(cyl(0.1,0.34,0.11),M(0x5aa37a),g,[0,0.17,0]);part(cyl(0.04,0.16),M(0x5aa37a),g,[0,0.4,0]);},g=>{for(let i=0;i<4;i++)box(0.36,0.035,0.28,i%2?m.white:kertasM,g,[0,0.02+i*0.036,0],[0,i*0.12,0]);}];
  for(let i=0;i<7;i++){const g=grp(b,0,0.84,((i*5)%3-1)*0.13);g.rotation.y=i;J[i%5](g);br.push(g);}U.tick((dt,t)=>{st.forEach((o,i)=>{o.position.x=-3.35+(t*0.45+i*0.61)%5.5;});br.forEach((o,i)=>{o.position.x=-3.25+(t*0.45+i*0.79)%5.5;});});
  // the press: a big box with a funnel, wheels that turn and little lamps
  const p=grp(W,2.35,0,-3.15);box(1.75,1.75,1.2,hijau,p,[0,0.88,0]);box(0.12,0.75,0.86,m.dark,p,[-0.87,1.15,0],null,false);part(new THREE.CylinderGeometry(0.62,0.34,0.5,4,1),steelD,p,[0,1.98,0],[0,PI/4,0]);const rd=(x,y,r,n,v,mt)=>{const g=grp(p,x,y,0.64);part(cyl(r,0.08),mt,g,null,[PI/2,0,0]);keliling(n,a=>box(r*0.28,r*0.3,0.08,mt,g,[Math.sin(a)*r*1.08,Math.cos(a)*r*1.08,0],[0,0,-a]));part(cyl(r*0.3,0.1),m.dark,g,null,[PI/2,0,0]);U.tick(dt=>{g.rotation.z+=dt*v;});};rd(-0.38,1.12,0.34,12,0.6,m.yellow);rd(0.25,1.3,0.21,8,-0.92,m.orange);box(0.62,0.4,0.03,kacaD,p,[0.38,0.55,0.61],null,false);[m.red,m.yellow,m.green].forEach((mt,i)=>part(ball(0.045),mt,p,[0.2+i*0.17,0.85,0.62],null,false));
  // bales tied with cord at the right, a drum of paper rolls at the left
  const bal=(g,x,y,z,a,c)=>{const o=grp(g,x,y,z);box(0.78,0.56,0.6,a,o,[0,0.28,0]);for(let i=0;i<9;i++)box(0.13,0.1,0.02,i%2?c:m.white,o,[-0.28+(i%4)*0.18,0.1+Math.floor(i/4)*0.18,0.305],[0,0,i],false);for(const q of [-0.2,0.2])box(0.03,0.58,0.62,m.dark,o,[q,0.285,0],null,false);};
  const q=grp(W,4.15,0,-2.05,-0.35);bal(q,0,0,0,M(0x8fc6dd),m.blue);bal(q,-0.05,0.57,0,kertasM,m.woodD);bal(q,0.1,1.14,0,M(0xe6a7a0),m.red);const g=grp(W,-4.25,0,-1.95,0.4);for(const [x,y] of [[-0.34,0.33],[0.34,0.33],[0,0.9]]){part(cyl(0.32,0.95),m.white,g,[x,y,0],[PI/2,0,0]);part(cyl(0.1,0.97),m.wood,g,[x,y,0],[PI/2,0,0]);ring(g,0.2,0.008,kertasM,[x,y,0.48]);}
  for(const x of [-3.2,0,3.2]){const o=grp(B,x,3.0,-2.6);batang(o,[0,0,0],[0,0.4,0],0.012,m.dark);part(cone(0.3,0.2,26),hijau,o);part(cyl(0.2,0.02),glow(0xfff0c2),o,[0,-0.1,0],null,false);}
  for(const y of [1.75,1.95])batang(B,[-5,y,-3.9],[0.9,y,-3.9],0.055,y>1.8?m.blue:steelD);const d=grp(B,1.0,2.55,-3.95);daur(d,0.27,hijau);
  const n=sign(2.7,0.42,L('PABRIK DAUR ULANG','RECYCLING FACTORY'),'#23714a');n.position.set(-1.35,2.55,-3.96);B.add(n);
  return U;
}

/* a greenhouse: a frame with glass and hills behind it, tubes with lettuce, tomatoes on strings, a fan, lamps and a tank; the middle is free */
const selada=(g,p,s=1,mt=daunM)=>{const o=grp(g,...p);o.scale.setScalar(s);keliling(7,a=>part(ell(0.1,0.03,0.07,12,8),mt,o,[Math.sin(a)*0.09,0.06,Math.cos(a)*0.09],[0.5*Math.cos(a),a,-0.5*Math.sin(a)]));keliling(5,a=>part(ell(0.07,0.025,0.05,12,8),M(0x9bd46a),o,[Math.sin(a+0.4)*0.04,0.1,Math.cos(a+0.4)*0.04],[0.8*Math.cos(a),a,-0.8*Math.sin(a)],false));return o;};
function rumahKaca(R){
  const U=begin(R,0xb9e4f7),W=U.W,B=U.walls.back,rangka=M(0xf3f6f5);const tn=ground(W,46,14,polos('#93c96f','#86bd62'));tn.position.y=-0.02;ground(W,10,5,kotak('#e7e3d6','#dcd7c7','#c2bca9'));
  bukit(W,-6,-17,7,M(0x7fb56b));bukit(W,6,-19,9,M(0x8fc27c));for(const [x,z,s] of [[-6.2,-8.6,1.2],[-1.6,-9.4,1.0],[2.6,-9.0,1.15],[6.4,-8.4,1.2]])T.tree(W,x,z,s);awan(W,-3,4.9,-15,1.1);awan(W,2.8,5.4,-16,1.3);
  // the back of glass in a white frame, and the roof beams
  box(10.2,0.45,0.16,rangka,B,[0,0.22,-4.0]);for(let i=0;i<=6;i++)box(0.09,2.9,0.09,rangka,B,[-5+i*1.667,1.45,-4.0]);for(const y of [1.55,2.88])box(10.2,0.08,0.08,rangka,B,[0,y,-4.0]);box(10,2.4,0.02,kacaM,B,[0,1.7,-4.02],null,false);for(const s of [-1,1]){batang(B,[s*5,2.88,-4],[0,4.4,-4],0.05,rangka);batang(B,[s*2.5,2.88,-4],[s*2.5,3.64,-4],0.03,rangka);}
  for(const [g,s] of [[U.walls.left,-1],[U.walls.right,1]]){box(0.16,0.45,8.2,rangka,g,[s*5.05,0.22,0]);for(let i=0;i<5;i++)box(0.09,2.9,0.09,rangka,g,[s*5.05,1.45,-4+i*2]);box(0.08,0.08,8.2,rangka,g,[s*5.05,2.88,0]);box(0.02,2.4,8.0,kacaM,g,[s*5.06,1.7,0],null,false);}
  // a rack with three tubes; water runs from one to the next
  const r=grp(W,-0.85,0,-3.25);for(const x of [-1.75,0,1.75]){batang(r,[x,0,-0.45],[x,1.75,-0.45],0.035,X.steel);batang(r,[x,0,0.4],[x,1.75,-0.45],0.03,X.steel);}[[0.55,0.26],[1.0,0.0],[1.45,-0.26]].forEach(([y,z],k)=>{part(cyl(0.11,3.9),m.white,r,[0,y,z],[0,0,PI/2]);for(let i=0;i<8;i++){part(cyl(0.07,0.05),m.dark,r,[-1.7+i*0.485,y+0.1,z],null,false);selada(r,[-1.7+i*0.485,y+0.11,z],1.25,k%2?daunM:M(0x6fbf4d));}});tabung(r,[[1.95,1.45,-0.26],[2.08,1.3,-0.2],[1.95,1.0,0]],0.03,m.blue,false,14);tabung(r,[[-1.95,1.0,0],[-2.08,0.8,0.1],[-1.95,0.55,0.26]],0.03,m.blue,false,14);
  // tomatoes on strings at the right
  const t=grp(W,2.7,0,-3.35);box(2.4,0.32,0.5,m.woodD,t,[0,0.16,0]);box(2.3,0.04,0.42,M(0x6b4a30),t,[0,0.33,0],null,false);batang(t,[-1.25,2.35,0],[1.25,2.35,0],0.025,X.steel);for(const s of [-1,1])batang(t,[s*1.2,0,0],[s*1.2,2.35,0],0.03,X.steel);for(let i=0;i<4;i++){const g=grp(t,-0.85+i*0.57,0.34,0);batang(g,[0,0,0],[0,2.0,0],0.012,m.white);batang(g,[0,0,0],[0,1.65,0],0.025,daunT);for(let k=0;k<6;k++){const s=k%2?1:-1;part(ell(0.17,0.03,0.09,12,8),k%3?daunM:daunT,g,[s*0.14,0.32+k*0.25,0.03],[0,0,s*0.35]);if(k<4)part(ball(0.075,16,12),[m.red,m.red,m.orange,M(0x9bbf4a)][k],g,[-s*0.09,0.38+k*0.27,0.1]);}}
  // a tank with a pump, a panel with sensors, a big fan and lamps
  const a=grp(W,-4.1,0,-2.5,0.4);part(cyl(0.48,1.05),M(0x3f86c2),a,[0,0.53,0]);for(const y of [0.2,0.55,0.9])ring(a,0.482,0.02,M(0x2f6ea8),[0,y,0],[PI/2,0,0]);part(cyl(0.4,0.04),m.dark,a,[0,1.07,0]);tabung(a,[[0,1.05,0],[0,1.35,0],[0.5,1.4,-0.2],[1.1,0.9,-0.4]],0.035,m.blue,false,24);
  const s=grp(W,4.3,0,-1.9,-0.5);batang(s,[0,0,0],[0,1.0,0],0.045,X.steel);box(0.85,0.6,0.09,m.white,s,[0,1.25,0]);box(0.75,0.5,0.02,kacaD,s,[0,1.25,0.05],null,false);[['26°','#ff9d5c',0.13],['65%','#7fd0ff',-0.12]].forEach(([x,c,y])=>{const q=tulis(x,0.5,0.22,c);q.position.set(0,1.25+y,0.065);s.add(q);});
  const f=grp(B,3.33,3.35,-3.9);ring(f,0.33,0.04,besi);const ki=grp(f);for(let i=0;i<4;i++){const o=grp(ki);o.rotation.z=i*PI/2;part(ell(0.09,0.15,0.015,14,8),steelD,o,[0,0.16,0],[0,0.5,0],false);}part(ball(0.06),m.dark,f,[0,0,0.03]);U.tick(dt=>{ki.rotation.z-=dt*4;});for(const x of [-2.0,0.4]){const o=grp(W,x,2.62,-3.2);for(const k of [-0.6,0.6])batang(o,[k,0,0],[k,0.9,0],0.008,m.dark);box(1.6,0.07,0.22,m.white,o);box(1.5,0.02,0.16,glow(0xffe9f7),o,[0,-0.045,0],null,false);}
  const n=sign(2.6,0.42,L('RUMAH KACA PINTAR','SMART GREENHOUSE'),'#2f7d3c');n.position.set(0,3.0,-3.05);B.add(n);
  return U;
}
Object.assign(T,{klinik,pelabuhan,dek,pabrik,rumahKaca,kapal,petikemas,suar,daur,selada});
})();
