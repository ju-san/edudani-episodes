/* More places outside the school, in the same way as tempat.js (list this file straight after it in index.json):
   pantai, bawahLaut, peternakan, sawah, kemah (also at night), gunungapi.   const U=K.tempat.pantai(R);
   K.tempat.alat2: small helpers shared by the units that play there (laut.js, desa.js, gunung.js). */
(function(){
if(!K.kit||!K.tempat)return;
const {m,PI}=K.kit,L=K.kit.L||((id)=>id),T=K.tempat,{box,part,ell,lathe,M}=K,X=T.mat,{begin,sign}=T,{put,grp,kid,me,gone,panggung,cyl,ball,cone}=T.alat;
// like T.ground, but brighter
const ground=(...a)=>{const f=T.ground(...a);f.material.color.setHex(0xf2f2f2);return f;};
const v3=(x,y,z)=>new THREE.Vector3(x,y,z),tall=()=>K.camera.aspect<0.9;
const glow=(c,o=1)=>new THREE.MeshBasicMaterial({color:c,toneMapped:false,transparent:o<1,opacity:o,depthWrite:o===1});
const ring=(g,r,t,mt,p,rot,arc=PI*2)=>part(new THREE.TorusGeometry(r,t,10,36,arc),mt,g,p,rot);
const keliling=(n,f)=>{for(let i=0;i<n;i++)f(i/n*PI*2,i);};
// a stick from a to b
const batang=(g,a,b,r,mt,r2=r)=>{const p=v3(...a),q=v3(...b),d=q.clone().sub(p),o=part(cyl(r2,d.length(),r,12),mt,g,p.clone().add(q).multiplyScalar(0.5).toArray());o.quaternion.setFromUnitVectors(v3(0,1,0),d.normalize());return o;};
// a rope or tube through the points
const tabung=(g,pts,r,mt,tutup=false,n=60)=>part(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p=>v3(...p)),tutup),n,r,10,tutup),mt,g);
const sabit=(g,r,mt,p)=>{const s=new THREE.Shape(),i=r*0.85,d=r*0.5,a=Math.acos((d*d+r*r-i*i)/(2*d*r)),b=Math.atan2(r*Math.sin(a),r*Math.cos(a)-d);s.absarc(0,0,r,a,PI*2-a,false);s.absarc(d,0,i,-b,b,true);return part(new THREE.ExtrudeGeometry(s,{depth:0.05,bevelEnabled:false}),mt,g,p,[0,0,0.45],false);};
// a flat text that is the same in every language (numbers, arrows)
const tulis=(t,w,h,warna='#17202b',dasar=null)=>{const s=K.canvasTex(256,Math.round(256*h/w),(x,cw,ch)=>{if(dasar){x.fillStyle=dasar;x.fillRect(0,0,cw,ch);}x.fillStyle=warna;x.textAlign='center';x.textBaseline='middle';let z=Math.round(ch*0.8);do{x.font=`900 ${z}px Nunito, sans-serif`;z-=4;}while(z>12&&x.measureText(t).width>cw*0.92);x.fillText(t,cw/2,ch*0.54);});
  return new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:s,transparent:!dasar}));};
// the player and the teacher in their usual places at the back
const orang=(U,guru='guruP')=>{const tl=tall(),a=me(U,tl?-1.8:-2.9,-1.7,0.5),b=kid(U,guru,tl?1.8:2.9,-1.8,-0.5);return {me:a,guru:b};};
// one stage in the middle that shows one thing at a time
const pentas=(U,z=0.6)=>{let now=null;const hapus=()=>{if(now)gone(U,now);now=null;};return {hapus,get(){return now;},tampil(f,{s=1.25,ry=-0.25,r=1.05,x=0}={}){hapus();now=panggung(U,x,z,r);const h=grp(now,0,0.08,0,ry);f(h);h.scale.setScalar(s);U.hop(h,0.2);return h;}};};
const alat2={v3,tall,glow,ring,keliling,batang,tabung,sabit,tulis,orang,pentas};

const batuM=M(0x8b8f94),batuT=M(0x6a6e75),pinusM=M(0x2f7a4a),pinusT=M(0x25633c),salju=M(0xf4f8fb),kabin=M(0xb5432e),lumpur=M(0x8a6a48),buih=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.75});
const bintik=(a,b,c,n=110)=>x=>{x.fillStyle=a;x.fillRect(0,0,256,256);for(let i=0;i<n;i++){x.fillStyle=i%2?b:c;x.fillRect((i*53)%256,(i*97)%256,7,4);}};
const kelapa=(p,x,z,s=1,r=-0.12)=>{const g=grp(p,x,0,z);g.scale.setScalar(s);g.rotation.z=r;for(let i=0;i<6;i++)part(cyl(0.085-i*0.006,0.42,0.1-i*0.006,12),X.trunk,g,[0,0.2+i*0.38,0]);keliling(8,a=>{const d=grp(g,0,2.42,0,a);part(ell(0.62,0.03,0.14,16,6),m.leaf,d,[0.5,0.02,0],[0,0,-0.32]);});for(const [a,b] of [[-0.12,0.1],[0.12,0.08],[0,-0.14]])part(ball(0.12,14,10),m.wood,g,[a,2.3,b]);return g;};
const pinus=(p,x,z,s=1)=>{const g=grp(p,x,0,z);g.scale.setScalar(s);part(cyl(0.09,0.5,0.12,10),X.trunk,g,[0,0.25,0]);for(const [y,r,h] of [[0.85,0.62,0.95],[1.35,0.5,0.85],[1.8,0.36,0.75]])part(cone(r,h,14),y>1?pinusM:pinusT,g,[0,y,0]);return g;};
const batu=(p,x,z,r,mt=batuM)=>part(new THREE.DodecahedronGeometry(r,1).scale(1.2,0.75,1),mt,p,[x,r*0.45,z],[0.3,x,0.2]);
const gunungM=(p,x,z,r,h,mt=batuM,pucuk=true)=>{part(cone(r,h,7),mt,p,[x,h/2-0.05,z],[0,x,0],false);if(pucuk)part(cone(r*0.31,h*0.31,7),salju,p,[x,h*0.855-0.03,z],[0,x,0],false);};
const awan=(p,x,y,z,s=1)=>{const g=grp(p,x,y,z);g.scale.setScalar(s);for(const [a,b,r] of [[0,0,0.42],[-0.42,-0.08,0.3],[0.44,-0.06,0.32]])part(ball(r,16,12),m.white,g,[a,b,0],null,false);return g;};

/* the beach: sand in front, the sea at the back. U.air(z): the water comes up to that z (it starts at -2.7) */
function pantai(R){
  const U=begin(R,0xaee3f7),W=U.W;ground(W,40,12,bintik('#f6e0a8','#ecd091','#fcecc0'));
  const sea=grp(W,0,0,-2.7),air=box(70,0.05,44,M(0x3fb2d8),sea,[0,0.03,-22],null,false);air.receiveShadow=false;box(44,0.045,1.1,M(0x7fd3e8),sea,[0,0.036,-0.5],null,false);
  const w=[0,1,2].map(i=>{const g=grp(sea,0,0.075,-i*1.9);for(let k=0;k<13;k++)part(ell(0.85,0.02,0.12-i*0.02,14,6),buih,g,[-9.6+k*1.6,0,Math.sin(k*1.7+i)*0.1],null,false);return g;});
  let ke=-2.7;U.air=(z,cepat)=>{ke=z;if(cepat)sea.position.z=z;};U.laut=sea;
  U.tick((dt,t)=>{sea.position.z+=(ke+Math.sin(t*0.9)*0.07-sea.position.z)*Math.min(1,dt*1.6);w.forEach((g,i)=>{if(i)g.position.z=-((t*0.35+i*1.9)%3.8)-0.3;});});
  kelapa(W,-5.2,-1.0,1.1);kelapa(W,-6.5,-2.4,1.25,0.1);kelapa(W,5.7,-0.6,1.15,0.16);
  const u=grp(W,4.5,0,-1.7);part(cyl(0.035,1.7),m.white,u,[0,0.85,0]);for(let i=0;i<8;i++)part(new THREE.ConeGeometry(0.95,0.42,4,1,false,i*PI/4,PI/4),i%2?m.white:m.red,u,[0,1.72,0]);box(1.3,0.03,0.62,m.teal,u,[-0.2,0.02,0.55],[0,0.2,0]);
  const mr=grp(W,3.7,0,-6.0);mr.scale.setScalar(0.5);batu(mr,0,0,1.1,batuT);batu(mr,0.9,0.2,0.7);for(let i=0;i<4;i++)part(cyl(0.42-i*0.05,0.6,0.47-i*0.05,24),i%2?m.red:m.white,mr,[0,1.0+i*0.6,0]);part(cyl(0.24,0.35),X.lampOn,mr,[0,3.25,0]);part(cone(0.36,0.32,20),m.red,mr,[0,3.58,0]);
  const kp=grp(W,-3.4,0.05,-6.2);part(ell(1.0,0.28,0.34),m.wood,kp,[0,0.1,0]);box(0.05,1.5,0.05,m.woodD,kp,[0,0.95,0]);const ly=new THREE.Shape();ly.moveTo(0,0);ly.lineTo(0.85,0);ly.lineTo(0,1.2);part(new THREE.ExtrudeGeometry(ly,{depth:0.03,bevelEnabled:false}),m.white,kp,[0.06,0.4,0]);U.tick((dt,t)=>{kp.rotation.z=Math.sin(t)*0.06;kp.position.x=-3.4+Math.sin(t*0.2)*0.8;});
  part(ell(1.9,0.6,0.8),m.leaf,W,[0.4,0.05,-10.5],null,false);awan(W,-2,4.4,-12);awan(W,3.6,5,-13,1.2);
  for(const [x,z] of [[-3.9,0.2],[3.9,0.9],[-4.4,1.6]])part(ell(0.1,0.05,0.12,12,8),m.pink,W,[x,0.03,z],[0,x,0]);
  const s=grp(W,-3.95,0,-2.0,0.25);box(0.08,0.95,0.08,m.woodD,s,[0,0.47,0]);const p=sign(1.15,0.34,L('PANTAI','BEACH'),'#0f7f9c');p.position.set(0,0.98,0.06);s.add(p);
  return U;
}
const karangM=[M(0xff7f6e),M(0xf2a33a),M(0xc86fd6),M(0xf26d9f),M(0x5fc7a8)];
// one coral, about 0.9 high; mt: its colour
const karang=(g,jenis,mt)=>{
  if(jenis===0){for(const [x,r,h] of [[0,0,0.85],[-0.2,0.35,0.62],[0.2,-0.35,0.66],[-0.05,0.75,0.45],[0.08,-0.8,0.42]]){const o=grp(g,x,0.05,0);o.rotation.set(x,0,r);part(cyl(0.06,h,0.085,10),mt,o,[0,h/2,0]);part(ball(0.085,12,8),mt,o,[0,h,0]);for(const s of [-1,1]){part(cyl(0.035,0.24,0.045,8),mt,o,[s*0.09,h*0.62,0],[0,0,-s*0.8]);part(ball(0.05,10,8),mt,o,[s*0.18,h*0.7,0]);}}}
  else if(jenis===1){part(ell(0.46,0.36,0.42,24,16),mt,g,[0,0.26,0]);for(let i=0;i<5;i++)ring(g,0.2+Math.sin((i+0.5)/5*PI)*0.2,0.028,mt,[-0.32+i*0.16,0.27,0],[0,PI/2,0],PI);}
  else if(jenis===2){const o=grp(g,0,0.08,0);part(cyl(0.06,0.25,0.08),mt,o,[0,0.1,0]);for(let i=0;i<9;i++){const a=(i-4)*0.27;part(cyl(0.02,0.78,0.035,8),mt,o,[Math.sin(a)*0.4,0.2+Math.cos(a)*0.4,0],[0,0,-a]);}for(const r of [0.38,0.6])ring(o,r,0.018,mt,[0,0.2,0],[0,0,0.45],PI-0.9);}
  else if(jenis===3){for(const [x,z,h,r] of [[0,0,0.85,0.13],[-0.26,0.08,0.6,0.11],[0.25,0.05,0.68,0.11],[0.08,0.24,0.42,0.1]]){part(cyl(r,h,r*0.8,18),mt,g,[x,h/2,z]);ring(g,r*0.85,0.03,mt,[x,h,z],[PI/2,0,0]);part(cyl(r*0.72,0.02),m.dark,g,[x,h+0.01,z],null,false);}}
  else {part(cyl(0.09,0.4,0.13),mt,g,[0,0.2,0]);part(cyl(0.55,0.09,0.2,28),mt,g,[0,0.44,0]);part(cyl(0.36,0.08,0.14,28),mt,g,[0.12,0.66,0.02]);}
};
/* the sea floor. U.selam(char): a diving helmet and an air tank, so nobody is under water without air */
function bawahLaut(R){
  const U=begin(R,0x1f86b8),W=U.W;ground(W,40,12,bintik('#6fb7c9','#62aabf','#86c9d6'));
  for(const [x,z,s,j,c] of [[-4.6,-2.6,1.5,0,0],[-3.4,-3.6,1.3,2,2],[-5.6,-0.6,1.3,1,1],[4.7,-2.4,1.4,3,3],[3.4,-3.7,1.4,4,4],[5.7,-0.4,1.3,0,1],[-1.2,-4.2,1.2,1,3],[1.2,-4.4,1.3,2,0],[-6.9,-3.2,1.8,4,2],[6.8,-3.4,1.8,1,4]]){const g=grp(W,x,0,z,x);g.scale.setScalar(s);karang(g,j,karangM[c]);}
  for(const [x,z,r] of [[-2.4,-4.0,0.6],[2.5,-4.6,0.7],[5.2,-3.6,0.8],[-5.4,-4.4,0.9]])batu(W,x,z,r,batuT);
  for(const [z,o] of [[-3.95,0.22],[-5.4,0.3],[-7.4,0.45]]){const k=new THREE.Mesh(new THREE.PlaneGeometry(60,14),new THREE.MeshBasicMaterial({color:0x1f86b8,transparent:true,opacity:o,depthWrite:false}));k.position.set(0,5,z);W.add(k);}
  const rumput=[];for(const [x,z] of [[-4.1,-1.4],[-4.5,-1.1],[4.2,-1.2],[4.6,-1.5],[0.1,-4.6],[-0.4,-4.9],[6.2,-1.8]]){const g=grp(W,x,0,z);const o=[];let p=g;for(let i=0;i<6;i++){const s=grp(p,0,i?0.32:0,0);part(ell(0.09-i*0.008,0.2,0.03,10,8),m.leaf,s,[0,0.17,0],null,false);o.push(s);p=s;}rumput.push(o);}
  const ikan=[];for(let i=0;i<9;i++){const g=grp(W,0,0,0),mt=[m.yellow,m.orange,m.pink][i%3];part(ell(0.17,0.1,0.05,14,10),mt,g,null,null,false);part(cone(0.09,0.14,4),mt,g,[-0.2,0,0],[0,0,-PI/2],false).scale.z=0.35;ikan.push([g,i*2.3,0.5+(i%4)*0.12,1.2+(i%5)*0.42,-3.1-(i%3)*0.8]);}
  const gel=[];for(let i=0;i<14;i++)gel.push([part(ball(0.03+(i%3)*0.02,10,8),M(0xe6f7ff,{opacity:0.6}),W,[[-3.6,3.7,1.4][i%3]+(i%5)*0.08,i*0.3,-2.9],null,false),i*0.3]);
  for(const [x,r] of [[-2.6,0.3],[0.6,0.18],[3.4,0.05]])part(new THREE.ConeGeometry(1.1,8,20,1,true),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.07,depthWrite:false,side:THREE.DoubleSide}),W,[x,3.6,-4.2],[0,0,r],false);
  U.tick((dt,t)=>{rumput.forEach((o,k)=>o.forEach((s,i)=>{s.rotation.z=Math.sin(t*1.1+k+i*0.5)*0.12;}));ikan.forEach(([g,p,v,y,z],i)=>{const k=(t*v+p*3)%18-9;g.position.set(i%2?k:-k,y+Math.sin(t*1.4+p)*0.12,z);g.rotation.y=i%2?0:PI;});gel.forEach(([o,p])=>{o.position.y=(t*0.55+p)%4.6;});});
  const helm=M(0xdff4ff,{opacity:0.36});helm.depthWrite=false;
  U.selam=c=>{const J=c.userData.J;if(!J)return c;c.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(J.head),s=b.getSize(v3(0,0,0)),k=c.getWorldScale(v3(0,0,0)).x,p=J.head.worldToLocal(b.getCenter(v3(0,0,0))),r=Math.min(0.42,Math.max(s.x,s.y,s.z)/k*0.56);
    const o=part(ball(r,28,20),helm,J.head,[p.x,p.y+0.01,p.z],null,false);o.renderOrder=4;ring(J.head,r*0.62,0.022,m.gold,[p.x,p.y-r*0.78,p.z],[PI/2,0,0]);for(const a of [-1,1])part(cyl(0.055,0.3),m.yellow,J.spine,[a*0.07,0.2,-0.23]);return c;};
  U.karang=karang;return U;
}

/* the farmyard: a red barn, a silo, a windmill, hay and a pond; the middle is free */
function peternakan(R){
  const U=begin(R,0xb5e2f6),W=U.W;ground(W,40,14,bintik('#8cc56a','#7eb95c','#9bd078'));const pv=ground(W,9.6,5,bintik('#d9bd8f','#cdaf7f','#e4cba2'));pv.position.set(0,0.006,0.5);pv.scale.y=0.72;
  const b=grp(W,-0.6,0,-5.0);box(4.2,1.9,2.0,kabin,b,[0,0.95,0]);const at=new THREE.Shape();at.moveTo(-2.1,0);at.lineTo(-1.45,0.75);at.lineTo(0,1.25);at.lineTo(1.45,0.75);at.lineTo(2.1,0);part(new THREE.ExtrudeGeometry(at,{depth:2.0,bevelEnabled:false}),kabin,b,[0,1.9,-1.0]);
  for(const s of [-1,1]){box(1.05,0.09,2.4,X.roof,b,[s*1.85,2.28,0],[0,0,-s*0.86]);box(1.62,0.09,2.4,X.roof,b,[s*0.76,2.93,0],[0,0,-s*0.33]);}
  box(1.6,1.5,0.06,m.white,b,[0,0.75,1.0]);box(1.44,1.36,0.05,kabin,b,[0,0.75,1.02],null,false);for(const s of [-1,1])box(0.09,1.95,0.03,m.white,b,[0,0.75,1.06],[0,0,s*0.8],false);box(0.6,0.5,0.05,m.white,b,[0,2.35,1.0]);box(0.48,0.38,0.05,m.dark,b,[0,2.35,1.02],null,false);
  const si=grp(W,2.7,0,-5.2);part(cyl(0.62,2.8,0.62,28),X.steel,si,[0,1.4,0]);part(new THREE.SphereGeometry(0.62,24,10,0,PI*2,0,PI/2),X.roof,si,[0,2.8,0]);for(const y of [0.7,1.4,2.1])ring(si,0.625,0.02,m.grey,[0,y,0],[PI/2,0,0]);
  const kc=grp(W,5.2,0,-4.6);for(const [a,c] of [[-0.4,-0.4],[0.4,-0.4],[-0.4,0.4],[0.4,0.4]])batang(kc,[a,0,c],[a*0.2,2.7,c*0.2],0.04,m.woodD);const kb=grp(kc,0,2.75,0.3);part(ball(0.12,14,10),m.red,kb);keliling(6,a=>part(ell(0.13,0.42,0.02,12,8),m.white,kb,[Math.sin(a)*0.48,Math.cos(a)*0.48,0],[0,0,-a]));U.tick(dt=>{kb.rotation.z-=dt*0.9;});
  for(let x=-8;x<=8;x+=1)if(Math.abs(x+0.6)>1.7)box(0.08,0.75,0.08,m.white,W,[x,0.37,-3.5]);for(const y of [0.32,0.6]){box(5.8,0.07,0.05,m.white,W,[-5.1,y,-3.5]);box(6.9,0.07,0.05,m.white,W,[4.55,y,-3.5]);}
  for(const [x,z,r] of [[-3.7,-2.7,0],[-4.6,-2.6,0.5],[-4.1,-2.65,0]]){const y=x===-4.1?0.93:0.31,h=part(cyl(0.31,0.75,0.31,26),X.banana,W,[x,y,z],[PI/2,0,r]);h.castShadow=true;}
  part(cyl(1,0.02,1,40).scale(1.3,1,0.6),m.wood,W,[4.3,0.012,-2.6],null,false);part(cyl(1,0.02,1,40).scale(1.18,1,0.5),X.water,W,[4.3,0.024,-2.6],null,false);if(K.modelHewan){const d=grp(W,4.2,0.02,-2.6,2.6);d.scale.setScalar(0.42);K.modelHewan.bebek(d);U.tick((dt,t)=>{d.position.x=4.2+Math.sin(t*0.5)*0.5;d.rotation.y=Math.cos(t*0.5)>0?0:PI;});}
  T.tree(W,-6.8,-4.6,1.4);T.tree(W,7.2,-3.0,1.3);awan(W,-3,4.6,-12);
  const s=sign(1.6,0.36,L('PETERNAKAN','THE FARM'),'#fff7d6','#8c2f1f');s.position.set(0,1.72,1.06);b.add(s);
  return U;
}
/* the village rice fields: terraces with water, a hut, a stream and mountains; the middle is free */
function sawah(R){
  const U=begin(R,0xbfe9f7),W=U.W;ground(W,40,14,bintik('#8cc56a','#7eb95c','#9bd078'));
  for(let i=0;i<4;i++){const g=grp(W,0,0,-4.2-i*1.35);box(17+i,0.45+i*0.42,1.35,lumpur,g,[0,(0.45+i*0.42)/2,0]);box(17+i,0.06,0.2,m.leaf,g,[0,0.47+i*0.42,0.58],null,false);box(17+i,0.02,1.05,i%2?X.water:M(0x86c98f),g,[0,0.46+i*0.42,-0.05],null,false);const n=22,q=new THREE.InstancedMesh(cone(0.09,0.34,6),X.leaf2,n*2),d=new THREE.Object3D();for(let k=0;k<n*2;k++){d.position.set(-7.7+(k%n)*0.73+(k>=n?0.35:0),0.62+i*0.42,k>=n?0.18:-0.25);d.updateMatrix();q.setMatrixAt(k,d.matrix);}g.add(q);}
  gunungM(W,-5,-12,5.5,3.6,M(0x7ea6b8),false);gunungM(W,3,-13,6.5,4.4,M(0x6f9aae),false);awan(W,1,5.6,-14,1.2);
  const h=grp(W,4.3,0,-2.7,-0.25);for(const x of [-0.6,0.6])for(const z of [-0.45,0.45])box(0.07,1.5,0.07,m.woodD,h,[x,0.75,z]);box(1.45,0.07,1.15,m.wood,h,[0,0.5,0]);for(const s of [-1,1])box(1.75,0.09,0.95,X.banana,h,[0,1.68,s*0.36],[s*0.6,0,0]);
  const al=box(18,0.02,0.6,X.water,W,[0,0.02,-3.15],null,false);al.receiveShadow=false;for(const z of [-3.5,-2.8])box(18,0.09,0.1,lumpur,W,[0,0.045,z]);
  kelapa(W,-5.0,-2.4,1.1,0.1);kelapa(W,-6.2,-3.2,1.2,-0.1);kelapa(W,6.4,-2.2,1.15,0.14);
  const s=grp(W,-3.6,0,-2.35,0.2);box(0.08,0.95,0.08,m.woodD,s,[0,0.47,0]);const p=sign(1.25,0.36,L('SAWAH DESA','RICE FIELDS'),'#3d7a3a');p.position.set(0,0.98,0.06);s.add(p);
  return U;
}

/* camping in the mountains; malam: at night with stars, the moon and a camp fire. The middle is free */
function kemah(R,malam=false){
  const U=begin(R,malam?0x101d3d:0xbfe3f5),W=U.W;ground(W,40,14,malam?bintik('#476b5c','#3f6153','#527866'):bintik('#86bd68','#79af5c','#96ca78'));
  for(const [x,z,r,h] of [[-7.5,-10.5,3.4,2.9],[-1.6,-11.5,3.8,3.2],[4.6,-11,3.4,2.8],[10,-10.5,3.4,2.9]])gunungM(W,x,z,r,h,malam?M(0x4a5c80):M(0x8d9db0));
  for(const [x,z,s] of [[-5.2,-3.0,1.3],[-6.6,-1.6,1.4],[-3.7,-5.0,1.5],[-1.4,-5.8,1.4],[1.2,-5.6,1.6],[3.6,-5.0,1.4],[5.6,-3.2,1.4],[6.9,-1.5,1.3],[-7.4,-4.6,1.7],[7.6,-4.6,1.8]])pinus(W,x,z,s);
  for(const [x,z,ry,mt] of [[-3.6,-2.9,0.45,m.orange],[3.5,-3.1,-0.45,m.teal]]){const g=grp(W,x,0,z,ry),s=new THREE.Shape();s.moveTo(-0.95,0);s.lineTo(0,1.35);s.lineTo(0.95,0);part(new THREE.ExtrudeGeometry(s,{depth:1.6,bevelEnabled:false}),mt,g,[0,0.01,-0.8]);const d=new THREE.Shape();d.moveTo(-0.42,0);d.lineTo(0,0.95);d.lineTo(0.42,0);part(new THREE.ExtrudeGeometry(d,{depth:0.02,bevelEnabled:false}),malam?glow(0xffd98a):m.dark,g,[0,0.02,0.81],null,false);for(const a of [-1,1])batang(g,[0,1.33,a*0.82],[a*0.05,0,a*1.5],0.012,m.white);}
  const f=U.api=grp(W,0,0,-3.3);keliling(9,a=>part(new THREE.DodecahedronGeometry(0.12),batuM,f,[Math.sin(a)*0.42,0.08,Math.cos(a)*0.42]));for(const a of [0,1.05,2.1])part(cyl(0.05,0.7),m.woodD,f,[0,0.1,0],[PI/2,0,a]);
  const n=[[0,0.34,0.17,0.55,0xff8a2b],[0.1,0.26,0.1,0.4,0xffb52e],[-0.1,0.25,0.1,0.38,0xffd34d]].map(([x,y,r,h,c])=>part(cone(r,h,14),glow(c),f,[x,y+0.05,0.03],null,false));U.tick((dt,t)=>n.forEach((o,i)=>{o.scale.y=1+Math.sin(t*9+i*2)*0.16;o.rotation.z=Math.sin(t*6+i)*0.08;}));
  for(const [x,ry] of [[-1.35,0.5],[1.35,-0.5]]){const g=grp(W,x,0,-3.2,ry);part(cyl(0.17,1.1,0.17,18),X.trunk,g,[0,0.17,0],[PI/2,0,0]);for(const s of [-1,1])part(cyl(0.145,0.02),X.cream,g,[0,0.17,s*0.555],[PI/2,0,0],false);}
  if(malam){K.scene.traverse(o=>{if(o.isDirectionalLight||o.isHemisphereLight)o.intensity*=0.62;});
    const p=[];for(let i=0;i<170;i++){const a=(i*0.618)%1,b=(i*0.381)%1;p.push(-22+a*44,2.5+b*15,-21.5);}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));W.add(new THREE.Points(g,new THREE.PointsMaterial({color:0xffffff,size:0.13,toneMapped:false})));sabit(W,0.7,glow(0xfff0b8),[5.4,5.2,-13]);part(cyl(1.5,0.01,1.5,40),glow(0xffb04a,0.16),W,[0,0.014,-3.3],null,false);}
  else {awan(W,-4,6,-15,1.3);awan(W,5,6.6,-16,1.5);}
  const s=grp(W,-1.9,0,-3.9);for(const a of [-0.55,0.55])box(0.07,1.0,0.07,m.woodD,s,[a,0.5,0]);const q=sign(1.4,0.36,L('AREA KEMAH','CAMPSITE'),'#2f6b43');q.position.set(0,0.98,0.06);s.add(q);
  return U;
}
/* the foot of a volcano with a smoking top and a lava stream; the middle is free */
function gunungapi(R){
  const U=begin(R,0xf3d3b8),W=U.W;ground(W,40,12,bintik('#9c8b78','#8f7e6c','#aa9a86'));
  const g=grp(W,0.2,0,-7.6);g.scale.setScalar(0.42);part(new THREE.CylinderGeometry(1.1,6.6,6.4,9),M(0x7a5a4a),g,[0,3.1,0],null,false);part(new THREE.CylinderGeometry(1.12,2.2,1.4,9),M(0x5d4338),g,[0,5.65,0],null,false);part(cyl(0.95,0.1,0.95,24),glow(0xff7a2b),g,[0,6.33,0],null,false);
  const lv=glow(0xff6a24);for(const [x,h,r] of [[0.15,3.2,0.1],[-0.55,2.0,0.22]]){const o=grp(g,x,6.3,1.05);o.rotation.x=-0.7;part(ell(0.17,h/2,0.08),lv,o,[0,-h/2,0],[0,0,-r],false);}
  const as=[];for(let i=0;i<7;i++)as.push(part(ball(0.6,14,10),M(0x8f8a8a,{opacity:0.75}),g,[0,6.6,0],null,false));U.tick((dt,t)=>as.forEach((o,i)=>{const k=((t*0.13+i/7)%1);o.position.set(Math.sin(i*3+t*0.2)*0.3+k*1.6,6.5+k*3.2,0);o.scale.setScalar(0.5+k*1.7);}));
  for(const [x,z,r] of [[-5.2,-2.8,0.6],[-6.4,-0.8,0.7],[5.1,-3.0,0.7],[6.3,-1.0,0.6],[-3.6,-4.4,0.5],[3.4,-4.6,0.6],[-1.6,-5.2,0.4]])batu(W,x,z,r,batuT);for(const [x,z,s] of [[-7.6,-3.6,1.2],[7.6,-3.2,1.3],[-6.0,-5.4,1.1]])pinus(W,x,z,s);
  const p=grp(W,3.9,0,-2.9,-0.3);box(1.5,1.05,1.0,X.cream,p,[0,0.52,0]);box(1.75,0.1,1.3,X.roof,p,[0,1.12,0],[0.12,0,0]);box(0.4,0.7,0.04,m.door,p,[-0.4,0.35,0.51]);box(0.5,0.38,0.04,X.sky,p,[0.35,0.6,0.51],null,false);part(cyl(0.02,0.9),m.metal,p,[0.5,1.55,0]);part(new THREE.SphereGeometry(0.2,18,8,0,PI*2,0,1.1),m.white,p,[0.5,1.9,0],[PI*0.72,0,0]);
  const s=grp(W,-3.7,0,-2.7,0.25);for(const a of [-0.65,0.65])box(0.07,1.0,0.07,m.woodD,s,[a,0.5,0]);const q=sign(1.6,0.4,L('GUNUNG API','VOLCANO'),'#8c2f1f');q.position.set(0,0.95,0.06);s.add(q);
  return U;
}
Object.assign(T,{alat2,pantai,bawahLaut,peternakan,sawah,kemah,gunungapi,karang,pinus,kelapa});
})();
