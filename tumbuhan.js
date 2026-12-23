/* Episode pack: Unit "Dunia Tumbuhan" (tbh1-tbh3): parts and roots of plants, how a leaf makes food, from a flower to a seed to a new plant.
   Needs tempat.js listed before it in index.json. The first lesson about the parts of a plant is ipa1 in ipas.js; this unit goes on from there.
   Everything is picked at random by K.tumbuh, plain data without 3D, checked by test/tumbuhan.mjs. */
(function(){
const rnd=n=>Math.floor(Math.random()*n);
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};

const tumbuh={
  // --- which part of the plant do we eat? ---
  MAKAN:{wortel:'akar',lobak:'akar',kubis:'daun',tebu:'batang',brokoli:'bunga',tomat:'buah',polong:'biji'},
  // answers that could be argued about are never offered: peas sit in a pod, and a pod is a fruit
  RAGU:{polong:['buah'],tomat:['biji'],brokoli:['batang','daun'],kubis:['batang'],wortel:['batang'],lobak:['batang']},
  makan:()=>shuffle(Object.keys(tumbuh.MAKAN)).slice(0,5).map(id=>{const b=tumbuh.MAKAN[id];return {id,opsi:[b,...shuffle(['akar','batang','daun','bunga','buah','biji'].filter(x=>x!==b&&!(tumbuh.RAGU[id]||[]).includes(x))).slice(0,2)]};}),
  // --- roots: one big root that goes deep, or many thin ones ---
  TUNGGANG:['mangga','cabai','jeruk','kacang'],SERABUT:['padi','jagung','kelapa','bawang'],
  akar:()=>shuffle([...tumbuh.TUNGGANG,...tumbuh.SERABUT]),
  // --- clever plants ---
  HEBAT:['kaktus','teratai','kantong','putrimalu','bakau'],
  hebat:()=>shuffle(tumbuh.HEBAT).slice(0,4),
  // --- what a leaf needs to make food ---
  PERLU:['matahari','air','karbon','klorofil'],BUKAN:['susu','garam','minyak','permen'],
  bahan:()=>shuffle([...tumbuh.PERLU,...tumbuh.BUKAN]),
  // --- a fair test: the first plant has everything; the second one may differ in one thing only. [light, water, soil], 1 = good ---
  coba:()=>shuffle([0,1,2]).map(v=>{const f=(...x)=>[0,1,2].map(i=>x.includes(i)?0:1),[a,b]=shuffle([0,1,2].filter(x=>x!==v));return {v,opsi:[f(v),f(v,a),f(b)]};}),
  TAHU:['stomata','hijau','singkong','malam','hutan'],
  tahu:()=>shuffle(tumbuh.TAHU).slice(0,4),
  // --- pollen only works on a flower of the same kind: two rounds, four right ones out of eight ---
  BUNGA:['mawar','matahari','tulip','melati'],
  serbuk:()=>shuffle(tumbuh.BUNGA).slice(0,2).map(jenis=>{const l=shuffle(tumbuh.BUNGA.filter(x=>x!==jenis));return {jenis,ids:shuffle([...[0,1,2,3].map(i=>jenis+i),l[0]+0,l[0]+1,l[1]+0,l[2]+0])};}),
  // --- how seeds travel ---
  SEBAR:{randatapak:'angin',mahoni:'angin',kelapa:'air',pulutan:'hewan',jambu:'hewan',pacarair:'pecah'},
  sebar:()=>shuffle(Object.keys(tumbuh.SEBAR)).slice(0,5).map(id=>{const b=tumbuh.SEBAR[id];return {id,opsi:[b,...shuffle(['angin','air','hewan','pecah'].filter(x=>x!==b)).slice(0,2)]};}),
  DAUR:['biji','kecambah','muda','bunga','buah']
};
K.tumbuh=tumbuh;
if(!K.kit||!K.tempat)return; // plain data only (tests)

const {P,m,PI,V}=K.kit,L=K.kit.L||((id)=>id),T=K.tempat,{box,part,ell,lathe,M}=K,X=T.mat;
const {put,grp,kid,me:player,wave,para,big,cyl,ball,cone,quiz,gone,panggung,urut,cari}=T.alat;
const CO='#3f9142',SH='#256628',v3=(x,y,z)=>new THREE.Vector3(x,y,z),tall=()=>K.camera.aspect<0.9;
const glow=(c,o=1)=>new THREE.MeshBasicMaterial({color:c,toneMapped:false,transparent:o<1,opacity:o,depthWrite:o===1});
const krem=M(0xf1dfbd),tanah=M(0x6b4a30),pasir=M(0xe3cfa0),kaca=M(0xcfeaf7,{opacity:0.4}),surya=glow(0xffd34d),ungu=M(0x9a5fb8),hijauM=M(0x9ccf6a),hijauT=M(0x2f7038);
const ring=(g,r,t,mt,p,rot,arc=PI*2)=>part(new THREE.TorusGeometry(r,t,10,36,arc),mt,g,p,rot);
// n things around a circle: f(angle, i)
const keliling=(n,f)=>{for(let i=0;i<n;i++)f(i/n*PI*2,i);};
const daun=(g,x,y,z,ry,rz=0.5,s=1,mt=m.leaf)=>{const o=grp(g,x,y,z);o.rotation.set(0,ry,0);const d=part(ell(0.2*s,0.025*s,0.1*s,14,8),mt,o,[0.17*s*Math.cos(rz),0.17*s*Math.sin(rz),0],[0,0,rz]);return d;};
const pot=(g,mt=X.roof,isi=tanah)=>{part(cyl(0.34,0.36,0.25),mt,g,[0,0.18,0]);part(cyl(0.37,0.07),mt,g,[0,0.36,0]);part(cyl(0.32,0.03),isi,g,[0,0.385,0],null,false);};
// a leafy plant in a pot; layu: how it looks without light or water
const tanaman=(g,y=0.38,h=0.6,mt=m.leaf,layu=false)=>{const o=grp(g,0,y,0);if(layu)o.rotation.z=-0.35;part(cyl(0.025,h,0.035,12),layu?krem:mt,o,[0,h/2,0]);for(let i=0;i<5;i++)daun(o,0,h*(0.3+i*0.16),0,i*2.4,layu?-0.9:0.5,layu?0.8:1.15,mt);return o;};
const bungaM=(g,x,y,z,mt,n=6,r=0.13,c=m.yellow,lebar=0.09)=>{const o=grp(g,x,y,z);o.rotation.x=0.9;keliling(n,a=>part(ell(lebar,0.03,r,12,8),mt,o,[Math.sin(a)*r,0,Math.cos(a)*r],[0,a,0]));part(ell(r*0.62,0.06,r*0.62,14,10),c,o,[0,0.03,0]);return o;};

// a crescent moon with the radius r
const sabit=(g,r,mt,p)=>{const s=new THREE.Shape(),i=r*0.85,d=r*0.5,a=Math.acos((d*d+r*r-i*i)/(2*d*r)),b=Math.atan2(r*Math.sin(a),r*Math.cos(a)-d);s.absarc(0,0,r,a,PI*2-a,false);s.absarc(d,0,i,-b,b,true);const o=part(new THREE.ExtrudeGeometry(s,{depth:0.05,bevelEnabled:false}),mt,g,p,[0,0,0.45],false);return o;};
// n directions spread evenly over a ball
const arah=(n,f)=>{for(let i=0;i<n;i++){const y=1-2*(i+0.5)/n,r=Math.sqrt(1-y*y),a=i*2.4;f(v3(Math.cos(a)*r,y,Math.sin(a)*r));}},hadap=(o,v)=>{o.quaternion.setFromUnitVectors(v3(0,0,1),v);return o;};

/* ---------- things ---------- */
const MK={
  wortel(g){const o=grp(g,0,0.55,0);o.rotation.z=0.5;part(cone(0.17,0.85,22),m.orange,o,[0,-0.05,0],[PI,0,0]);for(const y of [0.12,-0.02,-0.18])ring(o,0.15+y*0.17-0.02,0.006,M(0xc96a14),[0,y,0],[PI/2,0,0],PI*1.2);keliling(5,a=>part(ell(0.035,0.2,0.035,10,8),m.leaf,o,[Math.sin(a)*0.07,0.52,Math.cos(a)*0.07],[Math.cos(a)*0.35,0,-Math.sin(a)*0.35]));},
  lobak(g){const o=grp(g,0,0.5,0);o.rotation.z=-0.45;part(lathe([[0,-0.5],[0.06,-0.42],[0.15,-0.2],[0.17,0.15],[0.12,0.28],[0,0.3]],26),m.white,o);keliling(5,a=>part(ell(0.07,0.22,0.03,10,8),m.leaf,o,[Math.sin(a)*0.1,0.47,Math.cos(a)*0.1],[Math.cos(a)*0.4,a,-Math.sin(a)*0.4]));},
  kubis(g){part(ball(0.36),hijauM,g,[0,0.42,0]);keliling(6,(a,i)=>{const d=part(new THREE.SphereGeometry(0.42,20,12,0,1.5,0.9,1.25),i%2?m.leaf:hijauM,g,[0,0.4,0],[0,a,0]);d.material.side=THREE.DoubleSide;});},
  tebu(g){for(const [x,z,r,h] of [[-0.18,0,0.08,1.0],[0.04,0.08,-0.05,1.15],[0.24,-0.04,-0.16,0.95]]){const o=grp(g,x,0.05,z);o.rotation.z=r;part(cyl(0.085,h,0.085,18),ungu,o,[0,h/2,0]);for(let y=0.18;y<h;y+=0.22)part(cyl(0.095,0.03,0.095,18),hijauM,o,[0,y,0]);part(cyl(0.075,0.01,0.075,18),krem,o,[0,h+0.005,0],null,false);}},
  brokoli(g){part(cyl(0.11,0.42,0.14),hijauM,g,[0,0.22,0]);keliling(5,a=>{part(cyl(0.05,0.22),hijauM,g,[Math.sin(a)*0.13,0.45,Math.cos(a)*0.13],[Math.cos(a)*0.6,0,-Math.sin(a)*0.6]);part(ball(0.19,14,10),hijauT,g,[Math.sin(a)*0.25,0.64,Math.cos(a)*0.25]);});part(ball(0.24,14,10),hijauT,g,[0,0.78,0]);keliling(9,(a,i)=>part(ball(0.075,10,8),m.leaf,g,[Math.sin(a)*0.3,0.74+(i%3)*0.08,Math.cos(a)*0.3]));},
  tomat(g){for(const [x,z,s] of [[-0.24,0,1],[0.27,0.12,0.88]]){part(ell(0.29*s,0.25*s,0.29*s),m.red,g,[x,0.26*s,z]);keliling(5,a=>part(ell(0.03,0.012,0.09,10,6),m.leaf,g,[x+Math.sin(a)*0.07,0.5*s+0.015,z+Math.cos(a)*0.07],[0.2,a,0]));part(cyl(0.02,0.09),hijauT,g,[x,0.55*s+0.02,z]);}},
  polong(g){for(const [y,z,r] of [[0.14,0.2,0.15],[0.42,-0.15,-0.2]]){const o=grp(g,0,y,z,r);o.rotation.x=0.5;part(ell(0.55,0.05,0.16),m.leaf,o,[0,-0.03,0]);for(let i=0;i<5;i++)part(ball(0.095-Math.abs(i-2)*0.012,18,12),hijauM,o,[-0.33+i*0.165,0.06,0]);}}
};
// a slice of soil: the plant stands on top, the roots can be seen in front of it
const irisan=g=>{box(1.15,0.55,0.12,tanah,g,[0,0.28,-0.12]);box(1.18,0.07,0.3,tanah,g,[0,0.55,-0.12]);};
const akarT=g=>{part(cone(0.13,0.52,18),krem,g,[0,0.27,0.05],[PI,0,0]);for(const [y,s] of [[0.42,1],[0.36,-1],[0.27,1],[0.2,-1]])part(cyl(0.02,0.24,0.028,8),krem,g,[s*0.14,y-0.05,0.05],[0,0,s*1.05],false);};
const akarS=g=>{for(let i=0;i<11;i++){const a=(i-5)*0.23;part(cyl(0.02,0.46,0.024,8),krem,g,[Math.sin(a)*0.25,0.54-Math.cos(a)*0.24,0.03+(i%2)*0.05],[0,0,a],false);}};
const pohon=(g,mt,c)=>{part(cyl(0.05,0.4,0.07,12),X.trunk,g,[0,0.74,0]);for(const [x,y,z,r] of [[0,1.15,0,0.3],[-0.22,1.0,0.05,0.2],[0.23,1.0,0.02,0.21]])part(ball(r,18,12),mt,g,[x,y,z]);for(const [x,y,z] of [[-0.2,0.95,0.24],[0.1,1.05,0.3],[0.28,0.93,0.21]])part(ell(0.065,0.075,0.06,12,10),c,g,[x,y,z]);};
const AK={
  mangga(g){irisan(g);akarT(g);pohon(g,m.leaf,M(0xf0b23c));},
  jeruk(g){irisan(g);akarT(g);pohon(g,hijauT,m.orange);},
  cabai(g){irisan(g);akarT(g);part(cyl(0.025,0.5,0.035,10),m.leaf,g,[0,0.78,0]);for(let i=0;i<7;i++)daun(g,0,0.72+i*0.06,0,i*2.2,0.45,0.95);keliling(4,a=>part(cone(0.035,0.2,10),m.red,g,[Math.sin(a+0.4)*0.2,0.76,Math.cos(a+0.4)*0.2],[PI,0,0]));},
  kacang(g){irisan(g);akarT(g);for(const s of [-1,0,1]){const o=grp(g,s*0.05,0.54,0);o.rotation.z=-s*0.45;part(cyl(0.02,0.4,0.025,8),m.leaf,o,[0,0.2,0]);for(let i=0;i<4;i++)daun(o,0,0.18+i*0.08,0,i*PI/2+s,0.35,0.8,X.leaf2);}bungaM(g,0.02,1.0,0.12,m.yellow,5,0.05,m.orange,0.035);},
  padi(g){irisan(g);akarS(g);for(let i=0;i<7;i++){const o=grp(g,(i-3)*0.045,0.54,0);o.rotation.z=(3-i)*0.13;part(cyl(0.012,0.62,0.016,8),X.leaf2,o,[0,0.31,0]);if(i%2)for(let j=0;j<5;j++)part(ell(0.022,0.04,0.022,8,6),m.gold,o,[(j%2?0.025:-0.025),0.55+j*0.045,0]);}},
  jagung(g){irisan(g);akarS(g);part(cyl(0.035,0.85,0.045,12),m.leaf,g,[0,0.96,0]);for(let i=0;i<4;i++){const o=grp(g,0,0.7+i*0.14,0,i*PI+0.3);part(ell(0.28,0.02,0.055,14,8),X.leaf2,o,[0.25,0.07,0],[0,0,0.3]);}part(ell(0.07,0.17,0.07),m.yellow,g,[0.09,0.95,0.09],[0,0,-0.25]);part(cone(0.075,0.16,14),X.leaf2,g,[0.07,0.83,0.08],[0,0,-0.25]);keliling(4,a=>part(cyl(0.008,0.18),m.gold,g,[Math.sin(a)*0.04,1.45,Math.cos(a)*0.04],[Math.cos(a)*0.4,0,-Math.sin(a)*0.4]));},
  kelapa(g){irisan(g);akarS(g);const o=grp(g,0,0.54,0);o.rotation.z=-0.08;part(cyl(0.045,0.75,0.07,12),X.trunk,o,[0,0.37,0]);keliling(7,a=>{const d=grp(o,0,0.75,0,a);part(ell(0.25,0.015,0.06,14,6),m.leaf,d,[0.2,0.03,0],[0,0,-0.35]);});for(const [x,z] of [[-0.07,0.07],[0.08,0.06]])part(ball(0.07,14,10),m.wood,o,[x,0.68,z]);},
  bawang(g){irisan(g);akarS(g);part(ell(0.15,0.14,0.15),M(0xb0456a),g,[0,0.62,0]);part(cone(0.07,0.14,14),M(0xb0456a),g,[0,0.78,0]);keliling(6,a=>part(cone(0.025,0.55,8),m.leaf,g,[Math.sin(a)*0.09,1.02,Math.cos(a)*0.09],[Math.cos(a)*0.3,0,-Math.sin(a)*0.3]));}
};
const HB={
  kaktus(g){pot(g,X.roof,pasir);for(const [x,y,r,h] of [[0,0.72,0.17,0.36],[-0.28,0.78,0.08,0.16],[0.28,0.9,0.08,0.16]]){part(ell(r,h,r,20,14),m.leaf,g,[x,y,0]);keliling(8,a=>{for(let j=-1;j<2;j++)part(cone(0.008,0.06,5),m.white,g,[x+Math.sin(a)*r*0.98,y+j*h*0.45,Math.cos(a)*r*0.98],[Math.cos(a)*1.57,0,-Math.sin(a)*1.57],false);});}for(const [x,y] of [[-0.17,0.72],[0.17,0.84]])part(cyl(0.055,0.2),m.leaf,g,[x,y,0],[0,0,PI/2]);bungaM(g,0,1.1,0.02,m.pink,6,0.07,m.yellow,0.04);},
  teratai(g){part(cyl(0.7,0.12,0.7,40),X.water,g,[0,0.08,0],null,false);for(const [x,z,r] of [[-0.3,0.12,0.29],[0.32,0.2,0.24],[0.1,-0.32,0.25]]){part(cyl(r,0.025,r,30),m.leaf,g,[x,0.16,z]);ring(g,r,0.018,X.leaf2,[x,0.17,z],[PI/2,0,0]);}for(const [n,r,y] of [[8,0.17,0.24],[6,0.1,0.3]])keliling(n,a=>part(ell(0.055,0.13,0.03,12,8),m.pink,g,[Math.sin(a)*r,y,Math.cos(a)*r-0.05],[Math.cos(a)*0.7,0,-Math.sin(a)*0.7]));part(ball(0.06,14,10),m.yellow,g,[0,0.3,-0.05]);},
  kantong(g){part(cyl(0.03,0.95,0.04,10),m.leaf,g,[0,0.5,-0.15]);for(const [x,y,s] of [[-0.32,0.5,1],[0.32,0.62,0.85]]){const o=grp(g,x,y,0.08);o.scale.setScalar(s);part(lathe([[0,-0.34],[0.12,-0.28],[0.16,-0.1],[0.11,0.08],[0.14,0.2]],24),X.leaf2,o).material.side=THREE.DoubleSide;ring(o,0.14,0.03,m.red,[0,0.2,0],[PI/2,0,0]);part(cyl(0.12,0.01,0.12,24),tanah,o,[0,0.12,0],null,false);part(ell(0.15,0.02,0.13,16,8),m.leaf,o,[0,0.4,-0.14],[0.7,0,0]);daun(o,0,0.36,-0.16,x<0?0:PI,0.4,1.3);}part(ell(0.045,0.035,0.035,12,8),m.dark,g,[-0.12,0.98,0.2]);for(const s of [-1,1])part(ell(0.04,0.01,0.025,10,6),m.white,g,[-0.12,1.02,0.2+s*0.04],[s*0.5,0,0],false);},
  putrimalu(g){pot(g);for(const [a,h] of [[0.2,0.5],[2.3,0.42],[4.3,0.46]]){const o=grp(g,0,0.38,0,a);const b=grp(o,0,0,0);b.rotation.z=-0.55;part(cyl(0.015,h,0.02,8),m.wood,b,[0,h/2,0]);const d=grp(b,0,h,0);d.rotation.z=-0.5;for(let i=0;i<7;i++)for(const s of [-1,1])part(ell(0.022,0.008,0.075,10,6),m.leaf,d,[0,0.03+i*0.055,s*0.08],[s*0.25,0,0],false);part(cyl(0.008,0.42),m.leaf,d,[0,0.2,0],null,false);}part(ball(0.09,16,12),m.pink,g,[0,1.0,0.05]);keliling(12,a=>part(cyl(0.004,0.1),m.pink,g,[Math.sin(a)*0.1,1.0+Math.cos(a)*0.1,0.05],[0,0,-a],false));part(cyl(0.015,0.6),m.leaf,g,[0,0.68,0.02]);},
  bakau(g){part(cyl(0.72,0.16,0.72,40),X.water,g,[0,0.1,0],null,false);keliling(8,(a,i)=>{const r=0.36;part(cyl(0.028,0.6,0.022,8),X.trunk,g,[Math.sin(a)*r*0.55,0.36,Math.cos(a)*r*0.55],[-Math.cos(a)*0.65,0,Math.sin(a)*0.65]);});part(cyl(0.05,0.4,0.07,12),X.trunk,g,[0,0.75,0]);for(const [x,y,z,r] of [[0,1.15,0,0.3],[-0.25,1.0,0.03,0.2],[0.25,1.0,0,0.21]])part(ell(r,r*0.8,r,18,12),m.leaf,g,[x,y,z]);}
};
const BA={
  matahari(g){const o=grp(g,0,0.62,0);part(ball(0.3),surya,o,null,null,false);keliling(10,a=>part(cone(0.055,0.17,8),surya,o,[Math.sin(a)*0.45,Math.cos(a)*0.45,0],[0,0,-a],false));},
  air(g){part(cyl(0.22,0.4,0.26),m.teal,g,[0,0.25,0]);part(cyl(0.035,0.5),m.teal,g,[0.38,0.4,0],[0,0,-0.85]);part(cone(0.1,0.12,18),m.teal,g,[0.58,0.57,0],[0,0,2.2]);ring(g,0.18,0.025,m.teal,[-0.24,0.35,0]);for(const [x,y] of [[0.68,0.4],[0.62,0.26],[0.74,0.2]])part(ell(0.03,0.05,0.03,10,8),X.water,g,[x,y,0],null,false);},
  karbon(g){const o=grp(g,0,0.55,0);part(ball(0.2),m.dark,o);for(const s of [-1,1])part(ball(0.16),m.red,o,[s*0.3,0,0]);const t=K.canvasTex(128,64,x=>{x.fillStyle='#fff';x.font='900 46px Nunito, sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('CO₂',64,34);});const p=new THREE.Mesh(new THREE.PlaneGeometry(0.34,0.17),new THREE.MeshBasicMaterial({map:t,transparent:true}));p.position.set(0,0,0.21);o.add(p);part(cyl(0.3,0.05),m.grey,g,[0,0.03,0]);part(cyl(0.02,0.4),m.grey,g,[0,0.2,0]);},
  klorofil(g){const o=grp(g,0,0.5,0);o.rotation.set(0.5,0,0.5);part(ell(0.5,0.035,0.27,24,12),m.leaf,o);box(0.9,0.02,0.025,X.leaf2,o,[0,0.03,0],null,false);for(const [x,z] of [[-0.25,0.09],[-0.08,-0.12],[0.08,0.13],[0.24,-0.08],[-0.3,-0.06],[0.3,0.06]])part(ell(0.055,0.03,0.04,12,8),glow(0x5fe06a),o,[x,0.045,z],null,false);},
  susu(g){box(0.42,0.6,0.42,m.white,g,[0,0.33,0]);const t=part(new THREE.CylinderGeometry(0.02,0.3,0.22,4),m.blue,g,[0,0.74,0],[0,PI/4,0]);t.castShadow=true;box(0.43,0.2,0.43,m.blue,g,[0,0.3,0],null,false);},
  garam(g){part(cyl(0.17,0.5,0.22),kaca,g,[0,0.28,0]);part(cyl(0.155,0.32,0.2),m.white,g,[0,0.2,0]);part(cyl(0.18,0.1),X.steel,g,[0,0.58,0]);part(cone(0.24,0.14,24),m.white,g,[0.42,0.08,0.15]);},
  minyak(g){part(lathe([[0,0],[0.2,0],[0.21,0.5],[0.08,0.68],[0.08,0.8],[0,0.8]],26),M(0xf0c040,{opacity:0.85}),g);part(cyl(0.085,0.1),m.red,g,[0,0.85,0]);box(0.3,0.22,0.02,m.white,g,[0,0.3,0.205],null,false);},
  permen(g){for(const [x,z,c] of [[-0.3,0,m.pink],[0.3,0.1,m.purple],[0,-0.25,m.yellow]]){const o=grp(g,x,0.17,z,x);part(ball(0.16),c,o);for(const s of [-1,1])part(cone(0.12,0.17,8),c,o,[s*0.22,0,0],[0,0,s*PI/2]);}}
};
const TF={
  stomata(g){const o=grp(g,-0.12,0.45,0);o.rotation.set(0.6,0,0.3);part(ell(0.55,0.035,0.3,24,12),m.leaf,o);const k=grp(g,0.28,0.72,0.3);ring(k,0.3,0.04,m.dark);part(cyl(0.28,0.02,0.28,30),hijauM,k,null,[PI/2,0,0],false);part(cyl(0.04,0.4),m.woodD,k,[0.33,-0.33,0],[0,0,0.78]);for(const [x,y] of [[-0.09,0.08],[0.11,-0.06]]){for(const s of [-1,1])part(ell(0.035,0.09,0.02,12,8),hijauT,k,[x+s*0.035,y,0.03],null,false);part(ell(0.014,0.055,0.022,10,8),m.dark,k,[x,y,0.04],null,false);}},
  hijau(g){BA.klorofil(g);},
  singkong(g){for(let i=0;i<5;i++){const o=grp(g,0,0.55,0,(i-2)*0.35);const a=(i-2)*0.55;const b=grp(o,0,0,0);b.rotation.z=a;part(ell(0.085,0.27,0.085,16,12),M(0x9a6b42),b,[0,-0.3,0.04]);part(ell(0.05,0.06,0.05,12,8),krem,b,[0,-0.53,0.04]);}part(cyl(0.04,0.55),X.trunk,g,[0,0.78,0]);keliling(6,a=>part(ell(0.17,0.012,0.045,12,6),m.leaf,g,[Math.sin(a)*0.18,1.05,Math.cos(a)*0.18],[0,a+PI/2,0.15]));},
  malam(g){pot(g);tanaman(g,0.38,0.5);sabit(g,0.2,glow(0xffe9a0),[0.42,1.1,0]);for(const [x,y] of [[-0.4,1.15],[0.02,1.3]])part(new THREE.OctahedronGeometry(0.045),glow(0xffe9a0),g,[x,y,0],null,false);},
  hutan(g){box(1.4,0.06,0.9,X.leaf2,g,[0,0.03,0]);for(const [x,z,s] of [[-0.4,0.1,0.4],[0.1,-0.2,0.52],[0.45,0.15,0.38]])T.tree(g,x,z,s);}
};
const BN={
  mawar(g){part(cyl(0.02,0.6),hijauT,g,[0,0.35,0]);daun(g,0,0.3,0,0.3,0.4,1);daun(g,0,0.4,0,3.3,0.4,1);const o=grp(g,0,0.74,0);part(ball(0.13,18,14),m.red,o);keliling(5,a=>part(ell(0.13,0.13,0.04,14,10),m.red,o,[Math.sin(a)*0.13,-0.01,Math.cos(a)*0.13],[-0.35,a,0]));ring(o,0.06,0.018,M(0xa81c22),[0,0.12,0],[PI/2,0,0],PI*1.6);},
  matahari(g){part(cyl(0.028,0.75),m.leaf,g,[0,0.4,0]);daun(g,0,0.35,0,0.3,0.4,1.4);daun(g,0,0.45,0,3.4,0.4,1.4);const o=grp(g,0,0.9,0.05);o.rotation.x=1.15;keliling(14,a=>part(ell(0.05,0.015,0.13,10,6),m.yellow,o,[Math.sin(a)*0.27,0,Math.cos(a)*0.27],[0,a,0]));part(cyl(0.19,0.05,0.19,28),m.woodD,o,[0,0.01,0]);},
  tulip(g){part(cyl(0.022,0.6),m.leaf,g,[0,0.35,0]);for(const s of [-1,1])part(ell(0.05,0.27,0.02,12,8),X.leaf2,g,[s*0.11,0.32,0],[0,0,-s*0.3]);keliling(6,a=>part(ell(0.085,0.17,0.04,12,10),m.purple,g,[Math.sin(a)*0.085,0.78,Math.cos(a)*0.085],[Math.cos(a)*-0.1,a,0]));},
  melati(g){part(ball(0.26,18,12),m.leaf,g,[0,0.32,0]);part(ball(0.2,18,12),hijauT,g,[-0.2,0.24,0.05]);part(ball(0.2,18,12),hijauT,g,[0.22,0.26,0]);for(const [x,y,z] of [[0,0.55,0.16],[-0.22,0.42,0.2],[0.22,0.45,0.18],[0.02,0.33,0.28]])bungaM(g,x,y,z,m.white,5,0.07,m.yellow,0.045);}
};
const BJ={};for(const k of tumbuh.BUNGA)for(let i=0;i<4;i++)BJ[k+i]=BN[k];
const lebah=()=>{const g=new THREE.Group();part(ell(0.21,0.15,0.15),m.yellow,g);for(const x of [-0.08,0.03,0.13])ring(g,0.147-Math.abs(x)*0.18,0.02,m.dark,[x,0,0],[0,PI/2,0]);part(ball(0.11,16,12),m.dark,g,[-0.23,0.02,0]);const w=[-1,1].map(s=>part(ell(0.1,0.012,0.15,14,8),kaca,g,[0.02,0.16,s*0.13],[s*-0.4,0,0],false));g.userData.sayap=w;for(const [x,z] of [[-0.05,0.08],[0.06,-0.08]])part(ball(0.04,10,8),M(0xffb52e),g,[x,-0.15,z]);g.scale.setScalar(1.25);return g;};
const SB={
  randatapak(g){part(cyl(0.015,0.65),m.leaf,g,[-0.15,0.35,0]);const o=grp(g,-0.15,0.8,0);part(ball(0.06,12,8),m.wood,o);arah(46,v=>{const q=hadap(grp(o),v);part(cyl(0.006,0.17),m.white,q,[0,0,0.14],[PI/2,0,0],false);part(ell(0.045,0.045,0.014,8,6),m.white,q,[0,0,0.24],null,false);});for(const [x,y] of [[0.35,1.0],[0.55,0.7],[0.3,0.55]]){part(cyl(0.008,0.15),m.white,g,[x,y,0],null,false);part(ell(0.09,0.016,0.09,10,6),m.white,g,[x,y+0.08,0],null,false);part(ell(0.012,0.03,0.012,8,6),m.wood,g,[x,y-0.08,0],null,false);}},
  mahoni(g){for(const [x,y,r] of [[-0.35,0.35,0.5],[0.3,0.75,-0.6],[0.2,0.25,2.4]]){const o=grp(g,x,y,0.05);o.rotation.z=r;part(ell(0.08,0.1,0.035,14,10),m.woodD,o,[0,-0.18,0]);part(ell(0.1,0.24,0.012,16,10),M(0xc98f55),o,[0.02,0.07,0]);}},
  kelapa(g){part(cyl(0.72,0.12,0.72,40),X.water,g,[0,0.08,0],null,false);part(ell(0.3,0.25,0.25,22,16),m.wood,g,[-0.05,0.27,0]);keliling(9,a=>part(ell(0.29,0.004,0.012,10,4),X.trunk,g,[-0.05,0.27+Math.sin(a)*0.245,Math.cos(a)*0.245],null,false));part(cyl(0.025,0.3),m.leaf,g,[0.22,0.5,0],[0,0,-0.4]);daun(g,0.27,0.6,0,0.2,0.8,1.1);daun(g,0.27,0.6,0,2.8,0.9,0.9);},
  pulutan(g){for(const [x,y,z,s] of [[-0.3,0.3,0,1],[0.3,0.26,0.15,0.85],[0.05,0.75,-0.1,0.8]]){const o=grp(g,x,y,z);o.scale.setScalar(s);part(ell(0.14,0.18,0.14),m.wood,o);arah(40,v=>part(cone(0.018,0.14,5),m.woodD,hadap(grp(o),v),[0,0,0.2],[PI/2,0,0],false));}},
  jambu(g){part(ball(0.3),M(0xa9cf5a),g,[-0.28,0.32,0]);part(new THREE.SphereGeometry(0.3,28,14,PI,PI),m.pink,g,[0.36,0.32,0],[-0.35,0,0]);part(cyl(0.29,0.012,0.29,30),M(0xf6a5a5),g,[0.36,0.32,0.01],[PI/2-0.35,0,0],false);keliling(9,a=>part(ell(0.022,0.022,0.022,8,6),krem,g,[0.36+Math.sin(a)*0.14,0.32+Math.cos(a)*0.14,0.02-Math.cos(a)*0.05],null,false));part(cyl(0.02,0.1),m.woodD,g,[-0.28,0.65,0]);daun(g,-0.28,0.63,0,0.4,0.3,0.9);},
  pacarair(g){part(cyl(0.03,0.85),X.leaf2,g,[-0.05,0.45,-0.1]);for(let i=0;i<6;i++)daun(g,-0.05,0.35+i*0.1,-0.1,i*2.1,0.4,1.1);bungaM(g,-0.25,0.72,0.1,m.pink,5,0.08,m.yellow,0.06);part(ell(0.09,0.17,0.09),X.leaf2,g,[0.2,0.62,0.12]);const o=grp(g,0.32,0.28,0.2);keliling(5,a=>part(ell(0.035,0.12,0.012,10,8),X.leaf2,o,[Math.sin(a)*0.1,0,Math.cos(a)*0.1],[Math.cos(a)*1.0,0,-Math.sin(a)*1.0]));for(const [x,y] of [[0.2,0.22],[-0.17,0.25],[0.3,0.05],[0.05,0.33]])part(ball(0.03,10,8),m.dark,o,[x,y,0.05]);}
};
const petak=g=>{part(cyl(0.56,0.12,0.5,30),tanah,g,[0,0.08,0]);};
const DR={
  biji(g){petak(g);for(const [x,z] of [[-0.17,0.1],[0.17,0.02],[0,-0.17]])part(ell(0.1,0.065,0.075,16,12),m.gold,g,[x,0.19,z],[0,x*4,0]);},
  kecambah(g){petak(g);part(cyl(0.025,0.25),X.leaf2,g,[0,0.25,0]);for(const s of [0,PI])daun(g,0,0.36,0,s,0.55,0.9,X.leaf2);part(ell(0.06,0.04,0.045,12,8),m.gold,g,[0.05,0.16,0.08]);},
  muda(g){petak(g);tanaman(g,0.12,0.6);},
  bunga(g){petak(g);tanaman(g,0.12,0.75);bungaM(g,0,0.95,0.05,m.yellow,6,0.11);bungaM(g,-0.28,0.62,0.1,m.yellow,6,0.08);bungaM(g,0.28,0.7,0.08,m.yellow,6,0.08);},
  buah(g){petak(g);tanaman(g,0.12,0.8);for(const [x,y,z] of [[-0.24,0.5,0.16],[0.26,0.6,0.14],[0.03,0.8,0.18],[0.02,0.42,0.24]])part(ball(0.1,18,14),m.red,g,[x,y,z]);}
};

const bagian=()=>[L('Belum tepat. Bayangkan tanamannya di kebun. Bagian ini ada di mana?','Not quite. Picture the plant in the garden. Where is this part?'),L('Bukan yang itu. Cari akar besar yang lurus ke bawah.','Not that one. Look for one big root going straight down.'),L('Belum tepat. Perhatikan bentuk tumbuhannya dan tempat hidupnya.','Not quite. Look at the shape of the plant and where it lives.')];
const dapur=()=>[L('Itu makanan manusia, bukan bahan yang dipakai daun.','That is food for people. A leaf does not use it.'),L('Belum adil. Hanya satu hal yang boleh berbeda.','That is not fair. Only one thing may be different.'),L('Belum tepat. Ingat, daun butuh cahaya, air, dan udara.','Not quite. Remember: a leaf needs light, water and air.')];
const jalanBiji=()=>[L('Itu bunga jenis lain. Cari bunga yang sama bentuknya.','That is a different kind of flower. Look for the same shape.'),L('Belum tepat. Perhatikan bentuk bijinya. Apa yang membuatnya bisa pergi jauh?','Not quite. Look at the seed. What helps it to travel far?'),L('Belum tepat. Apa yang terjadi lebih dulu pada tanaman?','Not quite. What happens to the plant first?')];

K.addPack({
  units:[{id:'u28',premium:true,title:{id:'Dunia Tumbuhan',en:'The World of Plants'},color:CO,shade:SH}],
  episodes:[
  /* ---- parts, roots, clever plants ---- */
  {
    id:'tbh1',unit:'u28',no:73,says:bagian,
    title:{id:'Rahasia Tumbuhan',en:'Secrets of Plants'},color:CO,shade:SH,icon:'search',
    blurb:{id:'Di kebun: tebak bagian yang kita makan, bandingkan akar, dan kenali tumbuhan yang cerdik',en:'In the garden: guess which part we eat, compare roots and meet some clever plants'},time:230,max:365,
    goal:{id:'Tumbuhan penuh kejutan! Tebak bagian mana yang kita makan, cari akar tunggang, lalu bongkar rahasia tumbuhan yang cerdik.',
          en:'Plants are full of surprises! Guess which part we eat, find the plants with one big root, then uncover the secrets of clever plants.'},
    how:{id:'Pilih bagian yang kita makan · ketuk tumbuhan berakar tunggang · pilih jawaban yang benar · salah mengurangi 15 poin',en:'Choose the part we eat · tap the plants with one big root · choose the right answer · a mistake costs 15 points'},
    build(G,R){
      const U=T.kebun(R),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Bu Guru: "Di balik daun yang diam, tumbuhan punya banyak rahasia!"','Teacher: "Plants stand still, but they have many secrets!"'));
      G.task('makan',L('Tebak 5 bagian yang dimakan','Guess 5 parts we eat'),5,16);
      G.task('akar',L('Cari 4 akar tunggang','Find 4 plants with a taproot'),4,15);
      G.task('hebat',L('Pecahkan 4 rahasia','Solve 4 secrets'),4,22);
      const card=U.card('');let now=null;const me=player(U,tl?-1.8:-2.9,-1.7,0.5);kid(U,'guruP',tl?1.8:2.9,-1.8,-0.5);
      const tampil=(f,id)=>{if(now)gone(U,now);now=panggung(U,0,0.6,1.05);const h=grp(now,0,0.08,0,-0.25);f[id](h);h.scale.setScalar(1.25);U.hop(h,0.2);};
      const NB={akar:L('Akar','Root'),batang:L('Batang','Stem'),daun:L('Daun','Leaf'),bunga:L('Bunga','Flower'),buah:L('Buah','Fruit'),biji:L('Biji','Seed')};
      const NM={wortel:L('Wortel','Carrot'),lobak:L('Lobak putih','White radish'),kubis:L('Kubis','Cabbage'),tebu:L('Tebu','Sugar cane'),brokoli:L('Brokoli','Broccoli'),tomat:L('Tomat','Tomato'),polong:L('Kacang polong','Peas')};
      const q1=quiz(U,G,card,{list:tumbuh.makan().map(q=>({id:q.id,opsi:q.opsi.map(x=>NB[x])})),task:'makan',title:i=>L(`Bagian yang dimakan ${i+1} dari 5`,`The part we eat ${i+1} of 5`),hint:()=>bagian()[0],body:q=>big(NM[q.id])+para(L('Bagian tumbuhan mana yang kita makan?','Which part of the plant do we eat?'),'margin:0'),show:q=>tampil(MK,q.id),pos:()=>V(0,2,0.6),next:()=>{gone(U,now);now=null;p2();}});
      const NA={mangga:L('Mangga','Mango'),jeruk:L('Jeruk','Orange'),cabai:L('Cabai','Chilli'),kacang:L('Kacang tanah','Peanut'),padi:L('Padi','Rice'),jagung:L('Jagung','Corn'),kelapa:L('Kelapa','Coconut'),bawang:L('Bawang merah','Shallot')};
      function p2(){card.title(L('Akar di bawah tanah','Roots under the ground'));card.set(para(L('Akar tunggang punya satu akar besar yang lurus ke bawah. Akar serabut tipis dan banyak.','A taproot is one big root going straight down. Fibrous roots are thin and many.'))+para(L('Ketuk 4 tumbuhan yang berakar tunggang.','Tap the 4 plants with a taproot.'),'margin:0;font-weight:900'));card.fold(false);
        cari(U,G,{ids:tumbuh.akar(),benar:id=>tumbuh.TUNGGANG.includes(id),nama:NA,model:Object.fromEntries(Object.entries(AK).map(([k,f])=>[k,g=>{const o=grp(g,0,0.06,0.15);o.rotation.x=tl?-0.75:-0.4;f(o);}])),task:'akar',color:CO,s:1.0,hint:()=>bagian()[1],next:()=>q3.show()});}
      const QH={kaktus:[L('Kaktus hidup di gurun yang kering. Di mana ia menyimpan air?','A cactus lives in the dry desert. Where does it keep its water?'),L('Di batangnya yang tebal','In its thick stem'),L('Di durinya yang tajam','In its sharp spines'),L('Di bunganya','In its flowers')],
        teratai:[L('Mengapa daun teratai bisa mengapung di air?','Why can the leaves of a water lily float?'),L('Daunnya lebar dan berisi rongga udara','They are wide and have air inside'),L('Daunnya sangat berat','They are very heavy'),L('Daunnya dipegang ikan','Fish hold them up')],
        kantong:[L('Untuk apa kantong pada tumbuhan kantong semar?','What is the pitcher of a pitcher plant for?'),L('Menangkap serangga','To catch insects'),L('Menyimpan bijinya','To keep its seeds'),L('Menjadi sarang burung','To be a nest for birds')],
        putrimalu:[L('Apa yang terjadi kalau daun putri malu disentuh?','What happens when you touch the leaves of a sensitive plant?'),L('Daunnya langsung menutup','The leaves fold up at once'),L('Daunnya berubah merah','The leaves turn red'),L('Daunnya bertambah besar','The leaves grow bigger')],
        bakau:[L('Pohon bakau tumbuh di tepi laut. Apa gunanya akar yang kokoh itu?','Mangrove trees grow by the sea. What are their strong roots good for?'),L('Menahan ombak supaya pantai tidak terkikis','They stop the waves from washing the beach away'),L('Membuat air laut menjadi manis','They make the sea water sweet'),L('Memanggil hujan','They call the rain')]};
      const q3=quiz(U,G,card,{list:tumbuh.hebat().map(id=>({id,opsi:QH[id].slice(1)})),task:'hebat',title:i=>L(`Tumbuhan cerdik ${i+1} dari 4`,`Clever plants ${i+1} of 4`),hint:()=>bagian()[2],body:q=>para(QH[q.id][0],'margin:0'),show:q=>tampil(HB,q.id),pos:()=>V(0,2,0.6),next:()=>wave(U,me)});
      q1.show();
    }
  },
  /* ---- photosynthesis ---- */
  {
    id:'tbh2',unit:'u28',no:74,says:dapur,
    title:{id:'Dapur di Dalam Daun',en:'The Kitchen Inside a Leaf'},color:CO,shade:SH,icon:'fire',
    blurb:{id:'Di lab: kumpulkan bahan makanan daun, buat percobaan yang adil, dan pahami fotosintesis',en:'In the lab: collect what a leaf needs, set up a fair test and understand photosynthesis'},time:220,max:365,
    goal:{id:'Daun bisa memasak tanpa kompor! Kumpulkan bahannya, buat percobaan yang adil, lalu jawab pertanyaan tentang fotosintesis.',
          en:'A leaf can cook without a stove! Collect what it needs, set up a fair test, then answer questions about photosynthesis.'},
    how:{id:'Ketuk 4 bahan yang dibutuhkan daun · pilih tanaman pembanding yang adil · pilih jawaban yang benar · salah mengurangi 15 poin',en:'Tap the 4 things a leaf needs · choose the fair second plant · choose the right answer · a mistake costs 15 points'},
    build(G,R){
      const U=T.lab(R),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Pak Guru: "Fotosintesis artinya memasak dengan bantuan cahaya!"','Teacher: "Photosynthesis means cooking with the help of light!"'));
      G.task('bahan',L('Kumpulkan 4 bahan','Collect 4 ingredients'),4,15);
      G.task('coba',L('Buat 3 percobaan yang adil','Set up 3 fair tests'),3,30);
      G.task('tahu',L('Jawab 4 pertanyaan','Answer 4 questions'),4,20);
      const card=U.card('');let now=null;const me=player(U,tl?-1.8:-2.9,-1.7,0.5);kid(U,'guruL',tl?1.8:2.9,-1.8,-0.5);
      const NB={matahari:L('Cahaya matahari','Sunlight'),air:L('Air','Water'),karbon:L('Karbon dioksida dari udara','Carbon dioxide from the air'),klorofil:L('Zat hijau daun','Green pigment'),susu:L('Susu','Milk'),garam:L('Garam','Salt'),minyak:L('Minyak goreng','Cooking oil'),permen:L('Permen','Sweets')};
      const p1=()=>{card.title(L('Bahan makanan daun','What a leaf cooks with'));card.set(para(L('Ketuk 4 hal yang dipakai daun untuk membuat makanannya.','Tap the 4 things a leaf uses to make its food.'),'margin:0'));card.fold(false);cari(U,G,{ids:tumbuh.bahan(),benar:id=>tumbuh.PERLU.includes(id),nama:NB,model:BA,task:'bahan',color:CO,hint:()=>dapur()[0],next:()=>q2.show()});};
      /* part 2: plant A has everything; plant B appears with the answer */
      const NV=[[L('gelap','dark'),L('terang','bright')],[L('tidak disiram','not watered'),L('disiram','watered')],[L('pasir','sand'),L('tanah subur','good soil')]],tulis=a=>a.map((x,i)=>NV[i][x]).join(' · ');
      const QV=[L('Apakah tumbuhan membutuhkan cahaya?','Do plants need light?'),L('Apakah tumbuhan membutuhkan air?','Do plants need water?'),L('Apakah tanah subur membuat tumbuhan lebih sehat?','Does good soil make plants healthier?')];
      const potM=(g,[c,a,t],hasil)=>{pot(g,X.roof,t?tanah:pasir);if(hasil&&!(c&&a&&t)){const w=!a||!c;tanaman(g,0.38,w?0.45:0.42,w?m.gold:hijauM,w);}else tanaman(g,0.38,hasil?0.85:0.45);
        if(c){const t=grp(g,-0.45,1.0,-0.1);t.scale.setScalar(0.45);BA.matahari(t);}else{const b=box(1.0,1.35,0.9,M(0x2b3440,{opacity:0.45}),g,[0,0.68,0],null,false);b.renderOrder=3;}
        if(a){const w=grp(g,0.55,0,0.25);w.scale.setScalar(0.5);BA.air(w);w.rotation.y=PI;}};
      const isi=[];const bersih=()=>isi.splice(0).forEach(o=>o.el?o.remove():gone(U,o)),dx=tl?0.95:1.3;
      const taruh=(x,d,hasil,nm)=>{const g=panggung(U,x,0.6,0.85),h=grp(g,0,0.08,0);isi.push(g);potM(h,d,hasil);U.hop(h,0.2);isi.push(U.tag(grp(g,0,0,0.8),nm,{dy:0,below:true,color:CO}));};
      const NT=[L('Tanaman 1','Plant 1'),L('Tanaman 2','Plant 2')];
      const q2=quiz(U,G,card,{list:tumbuh.coba().map(q=>({v:q.v,b:q.opsi[0],opsi:q.opsi.map(tulis)})),task:'coba',title:i=>L(`Percobaan adil ${i+1} dari 3`,`Fair test ${i+1} of 3`),hint:()=>dapur()[1],
        body:q=>para(QV[q.v],'margin:0 0 4px;font-weight:900')+para(NT[0]+': '+tulis([1,1,1]),'margin:0 0 4px')+para(L('Pilih tanaman 2. Hanya boleh beda satu hal.','Choose plant 2. Only one thing may be different.'),'margin:0'),
        show:()=>{if(now){gone(U,now);now=null;}bersih();taruh(-dx,[1,1,1],false,NT[0]);},right:q=>{bersih();taruh(-dx,[1,1,1],true,NT[0]);taruh(dx,q.b,true,NT[1]);},pos:()=>V(0,2,0.6),gap:3200,next:()=>{bersih();q3.show();}});
      const QT={stomata:[L('Lewat mana udara masuk ke dalam daun?','How does air get into a leaf?'),L('Lewat lubang sangat kecil bernama stomata','Through tiny holes called stomata'),L('Lewat bunganya','Through its flowers'),L('Lewat bijinya','Through its seeds')],
        hijau:[L('Mengapa kebanyakan daun berwarna hijau?','Why are most leaves green?'),L('Karena mengandung klorofil','Because they contain chlorophyll'),L('Karena terkena debu','Because they are dusty'),L('Karena terlalu banyak air','Because they get too much water')],
        singkong:[L('Di mana singkong menyimpan makanannya?','Where does a cassava plant store its food?'),L('Di akarnya yang membesar','In its thick roots'),L('Di ujung daunnya','In the tips of its leaves'),L('Di bunganya','In its flowers')],
        malam:[L('Mengapa daun berhenti memasak pada malam hari?','Why does a leaf stop cooking at night?'),L('Karena tidak ada cahaya matahari','Because there is no sunlight'),L('Karena udaranya habis','Because the air is used up'),L('Karena daunnya gugur','Because the leaves fall off')],
        hutan:[L('Mengapa hutan disebut paru-paru dunia?','Why do people call forests the lungs of the world?'),L('Karena pohonnya menghasilkan oksigen','Because the trees make oxygen'),L('Karena anginnya kencang','Because it is windy there'),L('Karena bentuknya seperti paru-paru','Because they look like lungs')]};
      const q3=quiz(U,G,card,{list:tumbuh.tahu().map(id=>({id,opsi:QT[id].slice(1)})),task:'tahu',title:i=>L(`Rahasia daun ${i+1} dari 4`,`Secrets of a leaf ${i+1} of 4`),hint:()=>dapur()[2],body:q=>para(QT[q.id][0],'margin:0'),show:q=>{if(now)gone(U,now);now=panggung(U,0,0.6,1.05);const h=grp(now,0,0.08,0,-0.25);TF[q.id](h);h.scale.setScalar(1.25);U.hop(h,0.2);},pos:()=>V(0,2,0.6),next:()=>wave(U,me)});
      p1();
    }
  },
  /* ---- flower, seed, plant ---- */
  {
    id:'tbh3',unit:'u28',no:75,says:jalanBiji,
    title:{id:'Perjalanan Sebutir Biji',en:'The Journey of a Seed'},color:CO,shade:SH,icon:'star-round',
    blurb:{id:'Di taman: bantu lebah menyerbuki bunga, tebak cara biji menyebar, dan urutkan pertumbuhannya',en:'In the park: help a bee pollinate flowers, guess how seeds travel and put the stages of growth in order'},time:220,max:365,
    goal:{id:'Dari bunga menjadi biji, dari biji menjadi tanaman! Antar lebah ke bunga yang sejenis, tebak cara biji berpindah, lalu urutkan pertumbuhannya.',
          en:'From flower to seed, from seed to plant! Take the bee to flowers of the same kind, guess how seeds travel, then put the stages in order.'},
    how:{id:'Ketuk bunga yang sejenis · pilih cara biji menyebar · ketuk tahap pertumbuhan dari awal · salah mengurangi 15 poin',en:'Tap the flowers of the same kind · choose how the seed travels · tap the stages from the start · a mistake costs 15 points'},
    build(G,R){
      const U=T.taman(R),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Bu Guru: "Lebah kecil itu petani yang rajin. Ayo bantu dia!"','Teacher: "That little bee is a hard-working gardener. Let us help it!"'));
      G.task('serbuk',L('Serbuki 8 bunga','Pollinate 8 flowers'),8,10);
      G.task('sebar',L('Tebak 5 perjalanan biji','Guess 5 seed journeys'),5,18);
      G.task('daur',L('Urutkan 5 tahap','Put 5 stages in order'),5,12);
      const card=U.card('');let now=null;const me=player(U,tl?-1.8:-2.9,-1.7,0.5);kid(U,'guruP',tl?1.8:2.9,-1.8,-0.5);
      const NF={mawar:L('mawar','rose'),matahari:L('bunga matahari','sunflower'),tulip:L('tulip','tulip'),melati:L('melati','jasmine')};
      const ss=tumbuh.serbuk(),b=put(U,lebah(),0,1.75,0.4);let ke=b.position.clone();
      U.tick((dt,t)=>{b.position.lerp(ke,Math.min(1,dt*4));b.position.y+=Math.sin(t*5)*0.004;b.userData.sayap.forEach((w,i)=>{w.rotation.x=(i?-1:1)*(0.4+Math.sin(t*45)*0.5);});});
      const p1=i=>{if(i===2){ke=v3(0,3.2,-3);U.after(900,()=>gone(U,b));q2.show();return;}const q=ss[i];card.title(L(`Tugas lebah ${i+1} dari 2`,`The bee's job ${i+1} of 2`));card.set(big(L(`Serbuk sari: ${NF[q.jenis]}`,`Pollen: ${NF[q.jenis]}`))+para(L('Serbuk sari hanya cocok untuk bunga yang sejenis. Ketuk 4 bunga yang tepat.','Pollen only works on the same kind of flower. Tap the 4 right flowers.'),'margin:0'));card.fold(false);
        cari(U,G,{ids:q.ids,benar:id=>id.startsWith(q.jenis),model:BJ,task:'serbuk',color:CO,hint:()=>jalanBiji()[0],on:h=>{const w=h.getWorldPosition(new THREE.Vector3());ke=v3(w.x+0.1,1.25,w.z+0.15);const s=part(new THREE.OctahedronGeometry(0.07),surya,h,[0,1.05,0.2],null,false);U.hop(s,0.3);},next:()=>{ke=v3(0,1.75,0.4);p1(i+1);}});};
      const NC={angin:L('Ditiup angin','Blown by the wind'),air:L('Hanyut di air','Floating on water'),hewan:L('Dibawa hewan','Carried by animals'),pecah:L('Terlempar saat buahnya pecah','Thrown out when the fruit bursts')};
      const QS={randatapak:L('Biji randa tapak sangat ringan dan berambut halus seperti payung.','The seeds of a dandelion are very light and have fine hairs like an umbrella.'),mahoni:L('Biji mahoni punya sayap tipis dan berputar saat jatuh.','The seeds of a mahogany tree have a thin wing and spin as they fall.'),kelapa:L('Buah kelapa berserabut dan bisa mengapung.','A coconut has a husk of fibres and can float.'),pulutan:L('Biji pulutan punya banyak kait kecil yang mudah menempel di bulu.','The seeds of a bur plant have many little hooks that stick to fur.'),jambu:L('Buah jambu biji manis, dan bijinya keras sehingga tidak hancur di perut.','A guava is sweet, and its seeds are so hard that they are not crushed in the belly.'),pacarair:L('Buah pacar air menggembung. Disentuh sedikit saja langsung meletus!','The fruit of a balsam plant swells up. One little touch and it pops!')};
      const q2=quiz(U,G,card,{list:tumbuh.sebar().map(q=>({id:q.id,opsi:q.opsi.map(x=>NC[x])})),task:'sebar',title:i=>L(`Biji berpetualang ${i+1} dari 5`,`Seeds on a journey ${i+1} of 5`),hint:()=>jalanBiji()[1],body:q=>para(QS[q.id])+para(L('Bagaimana bijinya menyebar?','How do its seeds spread?'),'margin:0;font-weight:900'),show:q=>{if(now)gone(U,now);now=panggung(U,0,0.6,1.05);const h=grp(now,0,0.08,0,-0.25);SB[q.id](h);h.scale.setScalar(1.25);U.hop(h,0.2);},pos:()=>V(0,2,0.6),next:()=>{gone(U,now);now=null;p3();}});
      const ND={biji:L('Biji','Seed'),kecambah:L('Kecambah','Sprout'),muda:L('Tanaman muda','Young plant'),bunga:L('Berbunga','In flower'),buah:L('Berbuah','With fruit')};
      function p3(){card.title(L('Dari biji sampai berbuah','From seed to fruit'));card.set(para(L('Ketuk kelima tahap pertumbuhan dari yang paling awal.','Tap the five stages of growth from the very first.'),'margin:0'));card.fold(false);urut(U,G,{ids:tumbuh.DAUR,nama:ND,model:DR,task:'daur',hint:()=>jalanBiji()[2],color:CO,next:()=>wave(U,me)});}
      p1(0);
    }
  }]
});
})();
