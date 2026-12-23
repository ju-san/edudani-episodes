/* Episode pack: Unit "Aman di Jalan" (jln1-jln3): crossing and signs, riding safely, public transport.
   Needs tempat.js listed before it in index.json. Nothing in it depends on driving on the left or on the right.
   Everything is picked at random by K.jalan, plain data without 3D, checked by test/jalan.mjs. */
(function(){
const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};
const lain=(b,a,n=2)=>[b,...shuffle([...new Set(a)].filter(x=>x>0&&x!==b)).slice(0,n)];

const jalan={
  // --- the crossing: how long (ms) the red man stays, four times ---
  tunggu:()=>[0,1,2,3].map(()=>2600+rnd(5)*500),HIJAU:5200,
  RAMBU:['berhenti','masuk','zebra','sepeda','sekolah','kereta','halte','sakit'],
  rambu:()=>shuffle(jalan.RAMBU).slice(0,5).map(id=>({id,opsi:[id,...shuffle(jalan.RAMBU.filter(x=>x!==id)).slice(0,2)]})),
  URUT:['tepi','lampu','tengok','seberang'],
  // --- what to wear on a bicycle ---
  PAKAI:['helm','lutut','sepatu','rompi','lampu'],JANGAN:['sandal','ponsel','syal','payung'],
  pakai:()=>shuffle([...jalan.PAKAI,...shuffle(jalan.JANGAN).slice(0,3)]),
  AMAN:['mobil','motor','bus','kereta','perahu','sepeda'],
  aman:()=>shuffle(jalan.AMAN).slice(0,5),
  // --- three vehicles: metres before you brake + metres while braking; only one stops before the zebra crossing ---
  rem:()=>[0,1,2].map(()=>{for(;;){const k=shuffle(['mobil','motor','truk']).map(id=>({id,pikir:4+rnd(9),rem:6+rnd(17),jarak:12+rnd(20)})),s=k.map(x=>x.jarak-x.pikir-x.rem);if(s.filter(x=>x>0).length!==1||s.some(x=>Math.abs(x)<2||Math.abs(x)>9))continue;return {k,i:s.findIndex(x=>x>0)};}}),
  // --- which vehicle am I? ---
  ANGKUT:['bus','kereta','kapal','pesawat','sepeda','ambulans','pemadam'],
  angkut:()=>shuffle(jalan.ANGKUT).slice(0,5).map(id=>({ids:[id,...shuffle(jalan.ANGKUT.filter(x=>x!==id)).slice(0,3)]})),
  // --- a timetable in minutes since midnight: next bus, waiting time, arrival, the last bus you can take ---
  jadwal:()=>['berikut','tunggu','tiba','paling'].map(j=>{const s=pick([10,15,20,30]),a=60*(6+rnd(9))+5*rnd(6),b=[0,1,2,3].map(i=>a+i*s),k=1+rnd(2),kini=b[k]-(2+rnd(s-4)),lama=5*(3+rnd(7));
    if(j==='berikut')return {j,b,kini,n:b[k],opsi:[b[k],b[k-1],b[k+1]]};
    if(j==='tunggu')return {j,b,kini,n:b[k]-kini,opsi:lain(b[k]-kini,[b[k]-kini+5,b[k]-kini+s,b[k]-kini-2,b[k]-kini+3])};
    if(j==='tiba')return {j,b,naik:b[k],lama,n:b[k]+lama,opsi:[b[k]+lama,...shuffle([b[k]+lama+10,b[k]+lama-5,b[k]+lama+60]).slice(0,2)]};
    return {j,b,lama,batas:b[k]+lama+(1+rnd(s-2)),n:b[k],opsi:[b[k],b[k-1],b[k+1]]};}),
  SOPAN:['antre','kursi','sampah','suara','turun'],
  sopan:()=>shuffle(jalan.SOPAN).slice(0,4)
};
K.jalan=jalan;
if(!K.kit||!K.tempat)return; // plain data only (tests)

const {P,m,PI,V}=K.kit,L=K.kit.L||((id)=>id),T=K.tempat,{box,part,ell,lathe,M}=K,esc=T.esc,X=T.mat;
const {put,grp,kid,me:player,wave,para,big,touch,cyl,ball,cone,quiz,gone,panggung,simpan,urut,cari,tunjuk,opts}=T.alat;
const CO='#2f7fb8',SH='#1b5a88',v3=(x,y,z)=>new THREE.Vector3(x,y,z),tall=()=>K.camera.aspect<0.9;
const glow=(c,o=1)=>new THREE.MeshBasicMaterial({color:c,toneMapped:false,transparent:o<1,opacity:o,depthWrite:o===1});
const steel=M(0xaab3bc,{rough:0.35}),krem=M(0xf1dfbd),aspal=M(0x6a727c),garis=M(0xf4f1e6),biruL=glow(0x9fdcff);
const ring=(g,r,t,mt,p,rot,arc=PI*2)=>part(new THREE.TorusGeometry(r,t,10,36,arc),mt,g,p,rot);

/* ---------- the street: road along x (z -1.35..0.95), pavements in front and behind, zebra crossing at x 0 ---------- */
function jalanan(R,{zebra=0}={}){
  const U=T.begin(R,0xbfe6f7),W=U.W;T.ground(W,40,14,x=>{x.fillStyle='#8fc06a';x.fillRect(0,0,256,256);for(let i=0;i<60;i++){x.fillStyle=i%2?'#86b762':'#98c874';x.fillRect((i*61)%256,(i*83)%256,12,5);}});
  box(24,0.012,2.3,aspal,W,[0,0.008,-0.2],null,false);for(const z of [-1.95,1.75])box(24,0.05,z<0?1.2:1.6,X.stone,W,[0,0.025,z],null,false);for(const z of [-1.37,0.97])box(24,0.08,0.06,garis,W,[0,0.04,z],null,false);
  for(let i=-11;i<12;i++)if(zebra==null||Math.abs(i*1.0+0.5-zebra)>1.1)box(0.5,0.004,0.06,garis,W,[i+0.5,0.017,-0.2],null,false);
  if(zebra!=null)for(let i=0;i<7;i++)box(1.3,0.005,0.17,garis,W,[zebra,0.018,-1.2+i*0.333],null,false);
  for(const [x,w,h,c,a] of [[-5.6,2.6,2.6,X.cream,m.red],[-2.6,2.4,2.1,M(0xcfe3ee),m.teal],[2.7,2.5,2.4,M(0xf6d9c0),m.orange],[5.6,2.4,2.9,X.cream,m.blue]]){const g=grp(W,x,0,-4.4);box(w,h,1.4,c,g,[0,h/2,0]);box(w+0.2,0.12,1.6,X.roof,g,[0,h+0.05,0]);box(0.55,1.1,0.03,m.door,g,[-w*0.25,0.55,0.71],null,false);box(w*0.42,0.65,0.03,X.sky,g,[w*0.2,0.75,0.71],null,false);for(let i=0;i<5;i++)box(w/5,0.05,0.5,i%2?m.white:a,g,[-w/2+(i+0.5)*w/5,1.35,0.9],[0.3,0,0]);for(const s of [-1,1])if(h>2.3)box(0.5,0.5,0.03,X.sky,g,[s*w*0.22,h-0.5,0.71],null,false);}
  for(const [x,z,s] of [[0,-4.4,1.15],[-7.6,-3.2,1.1],[7.6,-3.4,1.2]])T.tree(W,x,z,s);
  return U;
}
/* ---------- vehicles, all driving towards +x ---------- */
const ban=(g,x,z,r=0.15,y=r)=>{part(cyl(r,0.1),m.dark,g,[x,y,z],[PI/2,0,0]);part(cyl(r*0.45,0.11),steel,g,[x,y,z],[PI/2,0,0],false);};
const roda=(g,x,r=0.28)=>{const o=grp(g,x,r,0);ring(o,r,0.035,m.dark);for(let i=0;i<4;i++)box(r*1.9,0.012,0.012,steel,o,null,[0,0,i*PI/4],false);part(cyl(0.04,0.08),steel,o,null,[PI/2,0,0]);return o;};
const KD={
  mobil(g,c=m.blue){box(1.15,0.28,0.58,c,g,[0,0.3,0]);box(0.62,0.27,0.5,X.sky,g,[-0.05,0.56,0]);box(0.64,0.05,0.52,c,g,[-0.05,0.7,0]);for(const x of [-0.35,0.35])for(const z of [-0.28,0.28])ban(g,x,z);for(const z of [-0.18,0.18])box(0.02,0.09,0.12,m.yellow,g,[0.58,0.34,z],null,false);},
  motor(g){ban(g,-0.36,0,0.19);ban(g,0.4,0,0.19);box(0.5,0.16,0.18,m.red,g,[-0.02,0.4,0]);box(0.42,0.09,0.2,m.dark,g,[-0.22,0.53,0]);box(0.06,0.5,0.06,steel,g,[0.36,0.42,0],[0,0,0.25]);box(0.05,0.05,0.44,m.dark,g,[0.29,0.68,0]);part(ball(0.07,14,10),m.yellow,g,[0.4,0.57,0],null,false);},
  truk(g){box(0.45,0.55,0.62,m.orange,g,[0.45,0.44,0]);box(0.02,0.24,0.52,X.sky,g,[0.68,0.52,0],null,false);box(0.92,0.62,0.66,m.white,g,[-0.26,0.52,0]);box(0.93,0.1,0.67,m.orange,g,[-0.26,0.4,0],null,false);for(const x of [-0.5,-0.15,0.45])for(const z of [-0.3,0.3])ban(g,x,z,0.16);},
  bus(g){box(1.5,0.68,0.6,m.yellow,g,[0,0.55,0]);box(1.52,0.1,0.61,m.white,g,[0,0.38,0],null,false);for(let i=0;i<4;i++)box(0.24,0.25,0.62,X.sky,g,[-0.5+i*0.31,0.67,0],null,false);box(0.02,0.35,0.5,X.sky,g,[0.755,0.62,0],null,false);for(const x of [-0.48,0.48])for(const z of [-0.29,0.29])ban(g,x,z,0.17);},
  kereta(g){for(const z of [-0.2,0.2])box(1.8,0.04,0.05,steel,g,[0,0.03,z]);for(let i=0;i<8;i++)box(0.09,0.03,0.62,m.woodD,g,[-0.8+i*0.23,0.015,0],null,false);box(0.82,0.52,0.5,m.red,g,[0.42,0.42,0]);part(ell(0.25,0.26,0.25),m.red,g,[0.82,0.42,0]);box(0.8,0.52,0.5,m.red,g,[-0.46,0.42,0]);for(let i=0;i<5;i++)box(0.19,0.18,0.51,X.sky,g,[-0.74+i*0.3+(i>2?0.03:0),0.52,0],null,false);box(1.68,0.06,0.51,m.white,g,[0,0.3,0],null,false);},
  kapal(g){part(ell(0.95,0.05,0.5),X.water,g,[0,0.04,0],null,false);const s=new THREE.Shape();s.moveTo(-0.7,0.42);s.lineTo(0.88,0.46);s.lineTo(0.6,0);s.lineTo(-0.6,0);s.closePath();part(new THREE.ExtrudeGeometry(s,{depth:0.5,bevelEnabled:false}),m.blue,g,[0,0.08,-0.25]);box(0.85,0.22,0.4,m.white,g,[-0.1,0.62,0]);box(0.55,0.18,0.34,m.white,g,[-0.15,0.82,0]);for(let i=0;i<4;i++)box(0.1,0.08,0.41,X.sky,g,[-0.38+i*0.19,0.64,0],null,false);part(cyl(0.09,0.3),m.red,g,[-0.25,1.03,0]);},
  pesawat(g){const o=grp(g,0,0.62,0);part(ell(0.75,0.16,0.16),m.white,o);box(0.32,0.04,1.4,m.blue,o,[0,-0.03,0]);box(0.18,0.04,0.55,m.blue,o,[-0.6,0.05,0]);box(0.2,0.32,0.04,m.blue,o,[-0.62,0.2,0]);for(const z of [-0.38,0.38])part(cyl(0.07,0.26),m.grey,o,[0.08,-0.1,z],[0,0,PI/2]);for(let i=0;i<5;i++)box(0.06,0.06,0.33,X.sky,o,[0.35-i*0.16,0.05,0],null,false);part(cyl(0.03,0.48),m.grey,g,[0,0.25,0]);part(cyl(0.25,0.05),m.grey,g,[0,0.03,0]);},
  sepeda(g){roda(g,-0.42);roda(g,0.42);const b=(x1,y1,x2,y2,mt=m.teal)=>part(cyl(0.03,Math.hypot(x2-x1,y2-y1)),mt,g,[(x1+x2)/2,(y1+y2)/2,0],[0,0,-Math.atan2(x2-x1,y2-y1)]);b(-0.42,0.28,-0.08,0.3);b(-0.08,0.3,0.3,0.66);b(-0.18,0.66,0.3,0.66);b(-0.42,0.28,-0.18,0.66);b(-0.08,0.3,-0.2,0.76);b(0.42,0.28,0.27,0.82);box(0.26,0.06,0.13,m.dark,g,[-0.21,0.79,0]);box(0.05,0.04,0.45,m.dark,g,[0.27,0.84,0]);part(cyl(0.09,0.03),steel,g,[-0.08,0.3,0.05],[PI/2,0,0]);},
  ambulans(g){box(1.0,0.55,0.6,m.white,g,[-0.18,0.52,0]);box(0.36,0.36,0.58,m.white,g,[0.48,0.4,0]);box(0.02,0.2,0.5,X.sky,g,[0.67,0.46,0],null,false);box(1.38,0.09,0.61,m.red,g,[-0.01,0.38,0],null,false);box(0.3,0.09,0.02,m.red,g,[-0.2,0.6,0.305],null,false);box(0.09,0.3,0.02,m.red,g,[-0.2,0.6,0.306],null,false);for(const z of [-0.12,0.12])box(0.16,0.09,0.13,z<0?m.blue:m.red,g,[0.1,0.84,z],null,false);for(const x of [-0.42,0.42])for(const z of [-0.29,0.29])ban(g,x,z,0.16);},
  pemadam(g){box(0.42,0.55,0.6,m.red,g,[0.55,0.45,0]);box(0.02,0.24,0.5,X.sky,g,[0.765,0.53,0],null,false);box(1.02,0.45,0.62,m.red,g,[-0.2,0.42,0]);box(1.03,0.07,0.63,m.white,g,[-0.2,0.33,0],null,false);const t=grp(g,-0.12,0.78,0);t.rotation.z=0.16;for(const z of [-0.13,0.13])box(1.15,0.05,0.05,steel,t,[0,0,z]);for(let i=0;i<7;i++)box(0.03,0.03,0.24,steel,t,[-0.48+i*0.16,0,0],null,false);box(0.13,0.09,0.3,m.blue,g,[0.55,0.77,0],null,false);for(const x of [-0.5,-0.12,0.52])for(const z of [-0.29,0.29])ban(g,x,z,0.17);}
};
/* ---------- road signs, drawn on a canvas so that they look like the real thing ---------- */
const orang=(x,cx,cy,s=1)=>{x.lineWidth=11*s;x.lineCap='round';x.lineJoin='round';x.beginPath();x.arc(cx+4*s,cy-46*s,11*s,0,7);x.fill();x.beginPath();x.moveTo(cx,cy-28*s);x.lineTo(cx,cy+8*s);x.moveTo(cx,cy+8*s);x.lineTo(cx-20*s,cy+44*s);x.moveTo(cx,cy+8*s);x.lineTo(cx+20*s,cy+44*s);x.moveTo(cx-22*s,cy-2*s);x.lineTo(cx,cy-24*s);x.lineTo(cx+24*s,cy-6*s);x.stroke();};
const bidang=(x,pts)=>{x.beginPath();pts.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.closePath();x.fill();};
const poligon=(n,r,a=0)=>Array.from({length:n},(_,i)=>[128+Math.sin(a+i*2*PI/n)*r,128-Math.cos(a+i*2*PI/n)*r]);
const kotakBulat=(x,c)=>{x.fillStyle='#fff';x.fillRect(14,14,228,228);x.fillStyle=c;x.fillRect(24,24,208,208);};
const GR={
  berhenti(x){x.fillStyle='#fff';bidang(x,poligon(8,126,PI/8));x.fillStyle='#d7262e';bidang(x,poligon(8,115,PI/8));x.fillStyle='#fff';x.font='900 72px Nunito, sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('STOP',128,133);},
  masuk(x){x.fillStyle='#fff';x.beginPath();x.arc(128,128,122,0,7);x.fill();x.fillStyle='#d7262e';x.beginPath();x.arc(128,128,112,0,7);x.fill();x.fillStyle='#fff';x.fillRect(52,106,152,44);},
  zebra(x){kotakBulat(x,'#1f62b5');x.fillStyle='#fff';bidang(x,poligon(3,104).map(([a,b])=>[a,b+22]));x.fillStyle=x.strokeStyle='#17202b';orang(x,126,146,0.95);for(let i=0;i<4;i++)x.fillRect(80+i*26,192,15,8);},
  sepeda(x){x.fillStyle='#fff';x.beginPath();x.arc(128,128,122,0,7);x.fill();x.fillStyle='#1f62b5';x.beginPath();x.arc(128,128,112,0,7);x.fill();x.strokeStyle='#fff';x.lineWidth=10;x.lineJoin='round';for(const a of [80,176]){x.beginPath();x.arc(a,152,32,0,7);x.stroke();}x.beginPath();x.moveTo(80,152);x.lineTo(104,104);x.lineTo(158,104);x.lineTo(120,152);x.closePath();x.moveTo(120,152);x.lineTo(100,90);x.moveTo(88,88);x.lineTo(114,88);x.moveTo(176,152);x.lineTo(154,86);x.lineTo(172,82);x.stroke();},
  sekolah(x){x.fillStyle='#17202b';bidang(x,poligon(4,127));x.fillStyle='#f6c51f';bidang(x,poligon(4,114));x.fillStyle=x.strokeStyle='#17202b';orang(x,102,136,0.85);orang(x,156,146,0.7);},
  kereta(x){x.fillStyle='#17202b';bidang(x,poligon(4,127));x.fillStyle='#f6c51f';bidang(x,poligon(4,114));x.fillStyle='#17202b';x.fillRect(80,96,62,54);x.fillRect(136,120,46,30);x.fillRect(154,92,13,30);x.fillStyle='#f6c51f';x.fillRect(94,106,28,20);x.fillStyle='#17202b';for(const a of [96,130,164]){x.beginPath();x.arc(a,158,13,0,7);x.fill();}x.fillRect(74,174,110,7);},
  halte(x){kotakBulat(x,'#1f62b5');x.fillStyle='#fff';x.fillRect(66,66,124,112);x.fillStyle='#1f62b5';x.fillRect(80,80,96,46);x.fillStyle='#f6c51f';for(const a of [86,170]){x.beginPath();x.arc(a,150,10,0,7);x.fill();}x.fillStyle='#fff';x.fillRect(78,176,24,20);x.fillRect(154,176,24,20);},
  sakit(x){kotakBulat(x,'#1f62b5');x.fillStyle='#fff';x.fillRect(58,58,140,140);x.fillStyle='#d7262e';x.fillRect(110,74,36,108);x.fillRect(74,110,108,36);}
};
const rambu=(g,id,s=1)=>{const o=grp(g);o.scale.setScalar(s);part(cyl(0.045,1.15),steel,o,[0,0.57,-0.04]);part(cyl(0.22,0.06),m.dark,o,[0,0.03,-0.04]);const t=K.canvasTex(256,256,x=>{x.direction='ltr';GR[id](x);}),p=new THREE.Mesh(new THREE.PlaneGeometry(1.0,1.0),new THREE.MeshBasicMaterial({map:t,transparent:true,alphaTest:0.4,side:THREE.DoubleSide}));p.position.set(0,1.2,0.03);o.add(p);return o;};
// lights for people: the red man on top, the green man below
const lampuJalan=(g,s=1)=>{const o=grp(g);o.scale.setScalar(s);part(cyl(0.05,1.25),m.dark,o,[0,0.62,0]);box(0.46,0.86,0.24,m.dark,o,[0,1.6,0]);const mt=[0,1].map(()=>new THREE.MeshBasicMaterial({color:0x3a4047,toneMapped:false}));
  const sosok=(y,k,jalan)=>{part(ball(0.055,14,10),k,o,[0,y+0.13,0.13],null,false);box(0.08,0.14,0.03,k,o,[0,y,0.13],null,false);for(const a of [-1,1])box(0.035,0.15,0.03,k,o,[a*(jalan?0.05:0.022),y-0.12,0.13],[0,0,a*(jalan?0.5:0)],false);};sosok(1.8,mt[0],false);sosok(1.4,mt[1],true);
  o.userData.set=h=>{mt[0].color.setHex(h?0x3a4047:0xff4a3d);mt[1].color.setHex(h?0x4dff88:0x3a4047);};o.userData.set(false);return o;};
const sosok=(g,mt,x=0,z=0,ry=0)=>{const o=grp(g,x,0,z,ry);part(cone(0.2,0.55,24),mt,o,[0,0.3,0]);part(ball(0.13,20,14),krem,o,[0,0.68,0]);part(new THREE.SphereGeometry(0.14,20,10,0,PI*2,0,PI/2),m.dark,o,[0,0.69,0]);return o;};
const UR={
  tepi(g){box(1.2,0.12,0.6,X.stone,g,[0,0.06,-0.2]);box(1.2,0.02,0.45,aspal,g,[0,0.01,0.33],null,false);sosok(grp(g,0,0.12,-0.15),m.blue);box(0.5,0.02,0.05,m.yellow,g,[0,0.125,0.05],null,false);},
  lampu(g){const o=lampuJalan(g,0.72);o.userData.set(true);},
  tengok(g){sosok(g,m.blue);for(const s of [-1,1]){const a=grp(g,s*0.45,0.72,0.1);box(0.26,0.08,0.05,m.orange,a);part(cone(0.1,0.17,14),m.orange,a,[s*0.2,0,0],[0,0,-s*PI/2]);}},
  seberang(g){box(1.2,0.02,1.0,aspal,g,[0,0.01,0]);for(let i=0;i<4;i++)box(0.16,0.012,0.9,garis,g,[-0.42+i*0.28,0.022,0],null,false);sosok(g,m.blue,0.05,0);box(0.3,0.06,0.05,m.green,g,[0.45,0.45,0.1]);part(cone(0.08,0.14,14),m.green,g,[0.66,0.45,0.1],[0,0,-PI/2]);}
};
const helm=(g,c=m.red)=>{part(new THREE.SphereGeometry(0.4,30,16,0,PI*2,0,PI/2).scale(1.15,0.9,1),c,g,[0,0.18,0]);ring(g,0.4,0.035,m.dark,[0,0.18,0],[PI/2,0,0]).scale.x=1.15;for(const z of [-0.14,0,0.14])box(0.55,0.03,0.06,m.white,g,[0,0.5-Math.abs(z)*0.25,z],null,false);for(const z of [-0.36,0.36])box(0.03,0.22,0.03,m.dark,g,[0,0.08,z]);};
const PK={
  helm(g){helm(g);},
  lutut(g){for(const s of [-1,1]){const o=grp(g,s*0.28,0.4,0);part(new THREE.SphereGeometry(0.23,24,14,0,PI),m.dark,o,null,null).scale.set(1,1.35,0.6);part(new THREE.SphereGeometry(0.16,20,12,0,PI),m.blue,o,[0,0,0.07],null,false).scale.set(1,1.2,0.6);for(const y of [-0.16,0.16])box(0.44,0.06,0.03,m.grey,o,[0,y,-0.01]);}},
  sepatu(g){for(const s of [-1,1]){const o=grp(g,s*0.22,0,0,s*0.12);box(0.27,0.07,0.72,m.white,o,[0,0.05,0]);part(ell(0.14,0.13,0.24),m.red,o,[0,0.14,0.15]);box(0.25,0.24,0.3,m.red,o,[0,0.2,-0.18]);box(0.17,0.02,0.18,m.white,o,[0,0.26,0.1],[0.35,0,0],false);}},
  rompi(g){box(0.72,0.8,0.22,m.yellow,g,[0,0.55,0]);box(0.05,0.8,0.23,m.dark,g,[0,0.55,0],null,false);for(const y of [0.38,0.62])box(0.74,0.08,0.24,steel,g,[0,y,0],null,false);for(const s of [-1,1])box(0.2,0.18,0.22,m.yellow,g,[s*0.24,1.0,0]);},
  lampu(g){const o=grp(g,-0.2,0.42,0);part(cyl(0.2,0.42,0.14),m.dark,o,null,[0,0,-PI/2]);const s=part(new THREE.ConeGeometry(0.42,0.8,28,1,true),glow(0xffe28a,0.5),o,[0.62,0,0],[0,0,PI/2],false);s.renderOrder=2;box(0.09,0.25,0.12,steel,o,[-0.05,-0.27,0]);},
  sandal(g){for(const s of [-1,1]){const o=grp(g,s*0.22,0,0,s*0.12);box(0.28,0.06,0.72,m.teal,o,[0,0.05,0]);for(const a of [-1,1])box(0.05,0.03,0.3,m.white,o,[a*0.07,0.11,0.1],[0,a*0.5,0]);}},
  ponsel(g){const b=grp(g,0,0.62,0);b.rotation.x=-0.12;box(0.6,1.1,0.09,m.dark,b);box(0.52,0.95,0.02,biruL,b,[0,0.01,0.05],null,false);box(0.6,0.06,0.4,m.grey,g,[0,0.03,-0.02]);},
  syal(g){ring(g,0.27,0.11,m.purple,[0,0.35,0],[PI/2,0,0]);for(const [x,h] of [[0.12,0.75],[-0.1,0.95]]){box(0.19,0.05,h,m.purple,g,[x+0.1,0.08,0.25+h/2],[0,x,0]);box(0.19,0.055,0.09,m.white,g,[x+0.1,0.08,0.2+h*0.8],[0,x,0],false);}},
  payung(g){part(cone(0.62,0.32,10),m.green,g,[0,0.95,0]);part(cyl(0.02,0.95),m.dark,g,[0,0.5,0]);ring(g,0.07,0.02,m.dark,[0.07,0.05,0],[0,0,PI],PI);}
};
const AM={
  mobil(g){KD.mobil(g);},motor(g){KD.motor(grp(g,-0.25,0,0));const h=grp(g,0.6,0,0.3);h.scale.setScalar(0.55);helm(h);},
  bus(g){for(const x of [-0.35,0.35]){box(0.5,0.12,0.5,m.blue,g,[x,0.4,0.05]);box(0.5,0.75,0.12,m.blue,g,[x,0.75,-0.22]);box(0.08,0.35,0.08,steel,g,[x,0.18,0]);}part(cyl(0.03,1.5),m.yellow,g,[0.72,0.75,0.2]);},
  kereta(g){box(1.4,0.16,0.55,X.stone,g,[0,0.08,0.35]);box(1.4,0.02,0.1,m.yellow,g,[0,0.17,0.2],null,false);const k=grp(g,0,0,-0.3);k.scale.setScalar(0.85);KD.kereta(k);},
  perahu(g){box(0.72,0.75,0.28,m.orange,g,[0,0.5,0]);box(0.06,0.75,0.29,m.white,g,[0,0.5,0],null,false);for(const y of [0.35,0.62])box(0.74,0.07,0.3,m.dark,g,[0,y,0],null,false);for(const s of [-1,1])box(0.2,0.22,0.28,m.orange,g,[s*0.25,0.95,0]);box(0.12,0.09,0.03,m.dark,g,[0,0.62,0.16],null,false);},
  sepeda(g){KD.sepeda(g);}
};
const SP={
  antre(g){for(let i=0;i<3;i++)sosok(g,[m.blue,m.green,m.orange][i],-0.55+i*0.42,0);box(0.09,0.95,0.09,m.yellow,g,[0.62,0.48,0]);box(0.4,0.3,0.05,m.blue,g,[0.62,1.05,0]);},
  kursi(g){box(0.6,0.14,0.55,m.purple,g,[-0.1,0.42,0]);box(0.6,0.75,0.13,m.purple,g,[-0.1,0.8,-0.25]);box(0.1,0.36,0.1,steel,g,[-0.1,0.18,0]);const t=grp(g,0.55,0,0.1);part(cyl(0.03,0.8),m.woodD,t,[0,0.4,0]);ring(t,0.09,0.028,m.woodD,[-0.09,0.8,0],null,PI);},
  sampah(g){const b=P.bin();b.scale.setScalar(1.5);g.add(b);part(ball(0.11,8,6),m.white,g,[0.5,0.1,0.25]);box(0.2,0.13,0.05,m.yellow,g,[-0.5,0.07,0.25],[0,0.5,0.2]);},
  suara(g){const f=(x,y,s,c)=>{const o=grp(g,x,y,0);o.scale.setScalar(s);part(ell(0.34,0.23,0.07),c,o);part(cone(0.08,0.2,14),c,o,[-0.17,-0.24,0],[0,0,2.7]);};f(-0.25,0.5,0.8,m.aqua);f(0.35,0.95,1.35,m.red);},
  turun(g){const b=grp(g,-0.25,0,-0.2);b.scale.setScalar(0.85);KD.bus(b);box(0.3,0.06,0.06,m.green,g,[0.5,0.35,0.42]);part(cone(0.1,0.17,14),m.green,g,[0.72,0.35,0.42],[0,0,-PI/2]);sosok(grp(g,0.2,0,0.42),m.blue).scale.setScalar(0.75);}
};

const lintas=()=>[L('Tunggu dulu! Menyeberanglah hanya saat orang di lampu berwarna hijau.','Wait! Only cross when the little man in the light is green.'),L('Belum tepat. Perhatikan gambar dan warna rambunya.','Not quite. Look at the picture and the colours of the sign.'),L('Belum tepat. Berhenti dan melihat dulu, baru menyeberang.','Not quite. Stop and look first, then cross.')];
const siap=()=>[L('Itu tidak melindungimu, malah bisa membuatmu jatuh.','That does not protect you. It could even make you fall.'),L('Belum tepat. Pilih yang menjagamu kalau kendaraan mengerem mendadak.','Not quite. Choose what keeps you safe if the driver brakes suddenly.'),L('Kendaraan itu tidak sempat berhenti. Jumlahkan kedua jaraknya, lalu bandingkan.','That one cannot stop in time. Add up both distances, then compare.')];
const umum=()=>[L('Bukan yang itu. Baca lagi petunjuknya.','Not that one. Read the clue again.'),L('Belum tepat. Lihat lagi jadwalnya dan hitung menitnya.','Not quite. Look at the timetable again and count the minutes.'),L('Belum tepat. Pilih yang membuat semua penumpang nyaman.','Not quite. Choose what makes every passenger comfortable.')];

K.addPack({
  units:[{id:'u25',premium:true,title:{id:'Aman di Jalan',en:'Safe on the Road'},color:CO,shade:SH}],
  episodes:[
  /* ---- crossing ---- */
  {
    id:'jln1',unit:'u25',no:64,says:lintas,
    title:{id:'Menyeberang dengan Selamat',en:'Crossing Safely'},color:CO,shade:SH,icon:'people',
    blurb:{id:'Di jalan raya: menyeberang saat lampu hijau, kenali rambu, dan urutkan cara menyeberang',en:'On the street: cross when the light is green, learn the signs and put the steps in order'},time:230,max:320,
    goal:{id:'Jalan raya bukan tempat bermain! Menyeberanglah saat lampunya hijau, kenali arti rambu, lalu urutkan cara menyeberang yang selamat.',
          en:'The road is no place to play! Cross when the light is green, learn what the signs mean, then put the steps for crossing in order.'},
    how:{id:'Perhatikan lampu, lalu tekan "Menyeberang" · pilih arti rambunya · ketuk gambar sesuai urutannya · salah mengurangi 15 poin',en:'Watch the light, then press "Cross" · choose what the sign means · tap the pictures in order · a mistake costs 15 points'},
    build(G,R){
      const U=jalanan(R),tl=tall();U.view(tl?2.4:3.6,0.2,1.7);
      G.say(L('Bu Guru: "Lebih baik terlambat sebentar daripada celaka. Selalu gandeng tangan orang dewasa, ya!"','Teacher: "Better a little late than hurt. Always hold a grown-up\'s hand!"'));
      G.task('lintas',L('Menyeberang 4 kali','Cross the road 4 times'),4,20);
      G.task('rambu',L('Kenali 5 rambu','Learn 5 signs'),5,16);
      G.task('urut',L('Urutkan cara menyeberang','Put the steps in order'),4,10);
      const card=U.card('');let phase='',n=0,hijau=false,now=null,henti=false;const kp=simpan(U),me=player(U,-0.25,1.55,PI),guru=kid(U,'guruP',0.4,1.65,PI);
      const lp=kp.keep(put(U,new THREE.Group(),tl?1.15:1.35,0,1.15,-0.35)),lamp=lampuJalan(lp,1.05);
      /* cars go round and round; they wait before the crossing while the people have a green light */
      const mobil=[[-0.75,1,'mobil'],[0.35,-1,'bus'],[-0.75,1,'truk'],[0.35,-1,'mobil']].map(([z,a,j],i)=>{const g=kp.keep(put(U,new THREE.Group(),a*(-7+(i>1?5.5:0)),0,z,a>0?0:PI));KD[j](g,i===3?m.green:undefined);g.scale.setScalar(1.05);return {g,a,v:0};});
      U.tick(dt=>{if(!lp.visible)return;for(const o of mobil){const x=o.g.position.x*o.a;let v=3.4;if(henti&&x<-1.6)v=Math.max(0,Math.min(3.4,(-1.75-x)*2.2));const d=mobil.find(q=>q!==o&&q.a===o.a);if(d){const s=d.g.position.x*d.a-x;if(s>0&&s<2.3)v=Math.min(v,Math.max(0,(s-1.75)*3));}o.g.position.x+=o.a*v*Math.min(dt,0.05);if(o.g.position.x*o.a>8.5)o.g.position.x=-8.5*o.a;}});
      const kosong=()=>mobil.every(o=>Math.abs(o.g.position.x)>1.35);
      const ts=jalan.tunggu();let putaran=0;
      const p1=()=>{phase='lintas';card.title(L(`Menyeberang ${n+1} dari 4`,`Crossing ${n+1} of 4`));card.set(para(L('Lihat lampu untuk pejalan kaki. Kapan kamu boleh menyeberang?','Watch the light for people. When may you cross?'),'margin:0')+opts([[0,L('Menyeberang','Cross')]]));card.fold(false);merah();};
      const merah=()=>{const k=++putaran;hijau=false;henti=false;lamp.userData.set(false);U.after(ts[n%4],()=>{if(k===putaran)siaga(k);});};
      const siaga=k=>{henti=true;const cek=()=>{if(k!==putaran)return;if(!kosong()){U.after(150,cek);return;}hijau=true;lamp.userData.set(true);K.sfx('tab');U.after(jalan.HIJAU,()=>{if(k===putaran&&phase==='lintas')merah();});};U.after(900,cek);};
      card.on(b=>{if(phase!=='lintas'||b.dataset.a!=='0'||!G.running)return;if(!hijau){U.wrong(G,15,V(me.position.x,1.6,me.position.z));G.say(lintas()[0]);return;}
        phase='jalan';putaran++;const ke=n%2?1.55:-1.9,f=n%2?0:PI;card.set(para(L('Tetap lihat kanan dan kiri sambil berjalan.','Keep looking both ways while you walk.'),'margin:0'));
        Promise.all([T.walk(me,-0.25,ke,{speed:1.5,face:f}),T.walk(guru,0.4,ke+0.1,{speed:1.5,face:f})]).then(()=>{if(!U.alive())return;G.done('lintas',V(0,1.6,ke));n++;U.after(1100,()=>{if(n<4)p1();else{henti=false;kp.clear();me.position.set(tl?-1.8:-2.9,0,-1.9);guru.position.set(tl?1.8:2.9,0,-2.0);me.rotation.y=0.4;guru.rotation.y=-0.4;q2.show();}});});});
      /* part 2 */
      const NR={berhenti:L('Berhenti dulu, lalu lihat keadaan','Stop first, then look around'),masuk:L('Kendaraan dilarang masuk','No entry for vehicles'),zebra:L('Tempat menyeberang','Place to cross the road'),sepeda:L('Jalur khusus sepeda','Lane for bicycles only'),sekolah:L('Hati-hati, banyak anak di sekitar sini','Careful, there are children here'),kereta:L('Hati-hati, ada kereta melintas','Careful, trains cross here'),halte:L('Tempat menunggu bus','Place to wait for the bus'),sakit:L('Ada rumah sakit di dekat sini','There is a hospital nearby')};
      const q2=quiz(U,G,card,{list:jalan.rambu().map(q=>({id:q.id,opsi:q.opsi.map(x=>NR[x])})),task:'rambu',title:i=>L(`Rambu ${i+1} dari 5`,`Sign ${i+1} of 5`),hint:()=>lintas()[1],body:()=>para(L('Apa arti rambu ini?','What does this sign mean?'),'margin:0;font-weight:900'),show:q=>{if(now)gone(U,now);now=put(U,new THREE.Group(),0,0,0.7);rambu(now,q.id,1.45);U.hop(now,0.2);},pos:()=>V(0,2.2,0.7),next:()=>{gone(U,now);p3();}});
      const NU={tepi:L('Berhenti di tepi','Stop at the kerb'),lampu:L('Tunggu lampu hijau','Wait for the green light'),tengok:L('Tengok kanan dan kiri','Look both ways'),seberang:L('Berjalan di zebra cross','Walk on the crossing')};
      function p3(){card.title(L('Cara menyeberang','How to cross'));card.set(para(L('Ketuk keempat gambar dari yang paling awal.','Tap the four pictures, starting with what comes first.'),'margin:0'));card.fold(false);urut(U,G,{ids:jalan.URUT,nama:NU,model:UR,task:'urut',hint:()=>lintas()[2],color:CO,next:()=>wave(U,me)});}
      p1();
    }
  },
  /* ---- riding ---- */
  {
    id:'jln2',unit:'u25',no:65,says:siap,
    title:{id:'Siap Berkendara',en:'Ready to Ride'},color:CO,shade:SH,icon:'lock',
    blurb:{id:'Di jalan: pakai pelindung bersepeda, duduk dengan aman, dan hitung jarak berhenti',en:'On the road: put on your bicycle gear, sit safely and work out who can stop in time'},time:220,max:360,
    goal:{id:'Pengendara hebat selalu siap! Pilih pelindung untuk bersepeda, duduk dengan aman, lalu cari kendaraan yang sempat berhenti.',
          en:'Good riders are always ready! Choose the right gear for your bicycle, sit safely, then find the vehicle that can stop in time.'},
    how:{id:'Ketuk perlengkapan yang aman · pilih cara yang aman · ketuk kendaraan yang sempat berhenti · salah mengurangi 15 poin',en:'Tap the safe gear · choose the safe way · tap the vehicle that can stop in time · a mistake costs 15 points'},
    build(G,R){
      const zx=tall()?1.55:2.6,U=jalanan(R,{zebra:zx}),tl=tall();U.view(tl?2.4:3.6,0.5,1.8);
      G.say(L('Pak Guru: "Helm menjaga kepalamu. Pakai setiap kali, walaupun hanya dekat!"','Teacher: "A helmet protects your head. Wear it every time, even for a short ride!"'));
      G.task('pakai',L('Pilih 5 perlengkapan sepeda','Choose 5 things for cycling'),5,12);
      G.task('aman',L('Pilih 5 cara yang aman','Choose 5 safe ways'),5,18);
      G.task('rem',L('Cari 3 kendaraan yang sempat berhenti','Find 3 vehicles that stop in time'),3,25);
      const card=U.card('');let phase='',n=0,now=null;const kp=simpan(U),me=player(U,tl?-1.8:-2.9,-1.95,0.5),guru=kid(U,'guruL',tl?1.8:2.9,-2.0,-0.5);
      const NK={helm:L('Helm','Helmet'),lutut:L('Pelindung lutut','Knee pads'),sepatu:L('Sepatu','Shoes'),rompi:L('Rompi terang','Bright vest'),lampu:L('Lampu sepeda','Bicycle light'),sandal:L('Sandal jepit','Flip-flops'),ponsel:L('Telepon genggam','Mobile phone'),syal:L('Syal panjang','Long scarf'),payung:L('Payung','Umbrella')};
      card.title(L('Siap bersepeda','Ready to cycle'));card.set(para(L('Kamu mau bersepeda sore hari. Ketuk 5 perlengkapan yang membuatmu aman.','You are going cycling late in the afternoon. Tap the 5 things that keep you safe.'),'margin:0'));
      cari(U,G,{ids:jalan.pakai(),benar:id=>jalan.PAKAI.includes(id),nama:NK,model:PK,task:'pakai',color:CO,hint:()=>siap()[0],next:()=>q2.show()});
      const QA={mobil:[L('Kamu naik mobil. Mana yang paling aman?','You are going by car. What is safest?'),L('Duduk di belakang dan memakai sabuk pengaman','Sit in the back with your seat belt on'),L('Berdiri di antara dua kursi','Stand between two seats'),L('Mengeluarkan tangan dari jendela','Put your arm out of the window')],
        motor:[L('Kamu dibonceng sepeda motor. Mana yang paling aman?','You are a passenger on a motorbike. What is safest?'),L('Memakai helm dan berpegangan erat','Wear a helmet and hold on tight'),L('Tidur sambil bersandar','Sleep leaning on the driver'),L('Bermain telepon genggam','Play on a phone')],
        bus:[L('Bus penuh dan kamu harus berdiri. Mana yang paling aman?','The bus is full and you have to stand. What is safest?'),L('Berpegangan pada tiang','Hold on to the pole'),L('Berdiri di depan pintu','Stand in front of the door'),L('Berlari di lorong','Run up and down')],
        kereta:[L('Kamu menunggu kereta di stasiun. Mana yang paling aman?','You are waiting for a train. What is safest?'),L('Berdiri di belakang garis kuning','Stand behind the yellow line'),L('Duduk di tepi peron','Sit on the edge of the platform'),L('Turun ke rel sebentar','Step down onto the rails')],
        perahu:[L('Kamu naik perahu kecil. Mana yang paling aman?','You are going in a small boat. What is safest?'),L('Memakai jaket pelampung dan duduk tenang','Wear a life jacket and sit still'),L('Berdiri di ujung perahu','Stand at the front of the boat'),L('Menggoyang-goyangkan perahu','Rock the boat')],
        sepeda:[L('Kamu bersepeda bersama teman-teman. Mana yang paling aman?','You are cycling with friends. What is safest?'),L('Berbaris satu per satu di tepi jalan','Ride one behind the other at the side'),L('Berjajar memenuhi jalan','Ride side by side across the road'),L('Saling menyalip','Race past each other')]};
      const q2=quiz(U,G,card,{list:jalan.aman().map(id=>({id,opsi:QA[id].slice(1)})),task:'aman',title:i=>L(`Naik dengan aman ${i+1} dari 5`,`Ride safely ${i+1} of 5`),hint:()=>siap()[1],body:q=>para(QA[q.id][0],'margin:0'),show:q=>{if(now)gone(U,now);now=panggung(U,0,0.6,1.05);const h=grp(now,0,0.08,0,-0.3);AM[q.id](h);h.scale.setScalar(1.25);U.hop(h,0.2);},pos:()=>V(0,2,0.6),next:()=>{gone(U,now);p3();}});
      /* part 3: three lanes, the crossing is on the right */
      const rs=jalan.rem(),NV={mobil:L('Mobil','Car'),motor:L('Motor','Motorbike'),truk:L('Truk','Lorry')},x0=tl?-1.65:-2.4;
      const tabel=ok=>`<ul>${rs[n].k.map((k,i)=>`<li class="${ok?(i===rs[n].i?'ok':'no'):''}"><b>${ok?(i===rs[n].i?'✓':'✗'):i+1}</b><span>${esc(NV[k.id])}: <bdi>${k.pikir} m + ${k.rem} m</bdi>${ok?` = <bdi>${k.pikir+k.rem} m</bdi>`:''}<br>${esc(L(`Zebra cross ${k.jarak} m lagi`,`Crossing in ${k.jarak} m`))}</span></li>`).join('')}</ul>`;
      function p3(){phase='rem';card.el.classList.add('tall');card.title(L(`Sempat berhenti? ${n+1} dari 3`,`Can it stop? ${n+1} of 3`));card.set(para(L('Jarak sebelum mengerem + jarak mengerem. Ketuk kendaraan yang sempat berhenti!','Distance before braking + braking distance. Tap the one that can stop in time!'))+tabel(false));card.fold(false);
        rs[n].k.forEach((k,i)=>{const z=-1.0+i*0.8,g=kp.keep(put(U,new THREE.Group(),x0,0,z));KD[k.id](g);g.scale.setScalar(0.92);touch(g,[1.6,1.0,0.85],[0,0.4,0]);g.userData.k=k;kp.keep(U.tag(grp(g,0.95,0,0),`${i+1}. ${NV[k.id]}`,{dy:0.2,color:CO}));g.userData.tap=()=>pilih(i,g);});}
      function pilih(i,g){if(!G.running||phase!=='rem')return;const w=V(g.position.x,1.3,g.position.z);if(i!==rs[n].i){U.wrong(G,15,w);G.say(siap()[2]);U.hop(g,0.08,240);return;}
        phase='';G.done('rem',w);card.set(tabel(true));K.sfx('pick');U.W.children.filter(o=>o.userData.k).forEach(o=>{const k=o.userData.k,s=k.jarak-k.pikir-k.rem,e=s>0?zx-1.5-s*0.06:zx+0.1+Math.min(0.6,-s*0.08);K.tween(1700,t=>{o.position.x=x0+(e-x0)*(1-(1-t)*(1-t));}).then(()=>{if(U.alive()&&s>0)U.hop(o,0.15,300);});});
        n++;U.after(4000,()=>{kp.clear();if(n<3)p3();else{card.el.classList.remove('tall');wave(U,me);}});}
    }
  },
  /* ---- public transport ---- */
  {
    id:'jln3',unit:'u25',no:66,says:umum,
    title:{id:'Naik Angkutan Umum',en:'Taking Public Transport'},color:CO,shade:SH,icon:'toggle',
    blurb:{id:'Di halte: tebak kendaraannya, baca jadwal bus, dan jadilah penumpang yang sopan',en:'At the bus stop: guess the vehicle, read the bus timetable and be a polite passenger'},time:240,max:380,
    goal:{id:'Ayo bepergian bersama! Tebak kendaraan dari petunjuknya, baca jadwal supaya tidak tertinggal, lalu tunjukkan sikap penumpang yang baik.',
          en:'Let us travel together! Guess the vehicle from the clues, read the timetable so you do not miss the bus, then show how a good passenger behaves.'},
    how:{id:'Baca petunjuk, lalu ketuk kendaraannya · pilih jawaban dari jadwal · pilih sikap yang sopan · salah mengurangi 15 poin',en:'Read the clue, then tap the vehicle · choose the answer from the timetable · choose what is polite · a mistake costs 15 points'},
    build(G,R){
      const U=jalanan(R,{zebra:null}),tl=tall();U.view(tl?2.4:3.6,0.5,1.8);
      G.say(L('Bu Guru: "Satu bus bisa menggantikan banyak mobil. Jalan lebih lengang, udara lebih bersih!"','Teacher: "One bus can take the place of many cars. Emptier roads and cleaner air!"'));
      G.task('angkut',L('Tebak 5 kendaraan','Guess 5 vehicles'),5,16);
      G.task('jadwal',L('Baca 4 jadwal','Read the timetable 4 times'),4,22);
      G.task('sopan',L('Pilih 4 sikap sopan','Be polite 4 times'),4,18);
      const card=U.card('');let now=null;const me=player(U,tl?-1.8:-2.9,-1.95,0.5);kid(U,'guruP',tl?1.8:2.9,-2.0,-0.5);
      const NA={bus:L('Bus kota','City bus'),kereta:L('Kereta api','Train'),kapal:L('Kapal feri','Ferry'),pesawat:L('Pesawat','Aeroplane'),sepeda:L('Sepeda','Bicycle'),ambulans:L('Ambulans','Ambulance'),pemadam:L('Mobil pemadam','Fire engine')};
      const QC={bus:L('Aku membawa banyak penumpang di dalam kota dan berhenti di setiap halte.','I carry many people around the city and stop at every bus stop.'),kereta:L('Aku punya banyak gerbong dan hanya bisa berjalan di atas rel.','I have many carriages and can only move on rails.'),kapal:L('Aku mengantar orang dan mobil menyeberangi laut ke pulau lain.','I take people and cars across the sea to another island.'),pesawat:L('Aku paling cepat untuk pergi ke negara yang jauh.','I am the fastest way to a country far away.'),sepeda:L('Aku tidak butuh bensin dan membuat tubuhmu sehat.','I need no petrol and I keep you healthy.'),ambulans:L('Aku membawa orang sakit. Kalau sirineku berbunyi, beri aku jalan!','I carry sick people. When you hear my siren, let me pass!'),pemadam:L('Aku membawa tangga dan air untuk memadamkan api.','I carry a ladder and water to put out fires.')};
      const q1=tunjuk(U,G,card,{list:jalan.angkut(),model:KD,nama:NA,task:'angkut',color:CO,s:0.85,title:i=>L(`Kendaraan apa aku? ${i+1} dari 5`,`Which vehicle am I? ${i+1} of 5`),hint:()=>umum()[0],body:q=>para(QC[q.ids[0]],'margin:0'),next:()=>q2.show()});
      /* part 2: a bus stop with a timetable */
      const jm=t=>{const h=Math.floor(t/60)%24,x=String(t%60).padStart(2,'0');return K.lang==='id'?`${String(h).padStart(2,'0')}.${x}`:`${h}:${x}`;};
      const halte=()=>{const g=put(U,new THREE.Group(),0,0,-1.5);box(2.4,0.08,0.9,m.blue,g,[0,1.85,0]);for(const x of [-1.1,1.1])box(0.07,1.85,0.07,steel,g,[x,0.92,-0.35]);box(2.2,1.0,0.03,X.sky.clone(),g,[0,1.15,-0.37],null,false);T.bench(g,-0.3,-0.1,1.3);const s=grp(g,1.55,0,0.35);rambu(s,'halte',1.1);return g;};
      const TJ={berikut:q=>L(`Sekarang pukul ${jm(q.kini)}. Pukul berapa bus berikutnya?`,`It is ${jm(q.kini)} now. When is the next bus?`),tunggu:q=>L(`Sekarang pukul ${jm(q.kini)}. Berapa menit kamu menunggu bus berikutnya?`,`It is ${jm(q.kini)} now. How many minutes until the next bus?`),tiba:q=>L(`Kamu naik bus pukul ${jm(q.naik)}. Perjalanannya ${q.lama} menit. Pukul berapa kamu tiba?`,`You take the ${jm(q.naik)} bus. The ride takes ${q.lama} minutes. When do you arrive?`),paling:q=>L(`Perjalanannya ${q.lama} menit. Kamu harus tiba sebelum pukul ${jm(q.batas)}. Bus terakhir yang bisa kamu naiki?`,`The ride takes ${q.lama} minutes. You must arrive before ${jm(q.batas)}. What is the last bus you can take?`)};
      const q2=quiz(U,G,card,{list:jalan.jadwal().map(q=>({...q,opsi:q.opsi.map(x=>q.j==='tunggu'?L(`${x} menit`,`${x} minutes`):jm(x))})),task:'jadwal',basis:28,title:i=>L(`Jadwal bus ${i+1} dari 4`,`Bus timetable ${i+1} of 4`),hint:()=>umum()[1],
        body:q=>`<p dir="ltr" style="margin:0 0 8px;display:flex;flex-wrap:wrap;gap:6px;justify-content:center">${q.b.map(x=>`<span style="background:#17202b;color:#ffd75e;border-radius:7px;padding:3px 8px;font-weight:900">${jm(x)}</span>`).join('')}</p>`+para(TJ[q.j](q),'margin:0'),
        show:()=>{if(now)return;now=halte();},right:()=>{const b=put(U,new THREE.Group(),-8,0,-0.1);KD.bus(b);b.scale.setScalar(1.5);K.tween(900,k=>{b.position.x=-8+7.9*(1-(1-k)*(1-k));}).then(()=>{U.after(500,()=>K.tween(700,k=>{b.position.x=-0.1+9*k*k;}).then(()=>gone(U,b)));});},pos:()=>V(0,2.2,-0.5),gap:2400,next:()=>{gone(U,now);now=null;q3.show();}});
      const QS={antre:[L('Bus datang dan banyak orang ingin naik. Apa yang kamu lakukan?','The bus arrives and many people want to get on. What do you do?'),L('Antre dan menunggu giliran','Queue and wait for my turn'),L('Menerobos ke depan','Push to the front'),L('Masuk lewat jendela','Climb in through the window')],
        kursi:[L('Seorang nenek tidak mendapat tempat duduk. Apa yang kamu lakukan?','An old lady has no seat. What do you do?'),L('Memberikan tempat dudukku','Give her my seat'),L('Pura-pura tidur','Pretend to be asleep'),L('Menaruh tas di kursi sebelah','Put my bag on the next seat')],
        sampah:[L('Kamu selesai makan camilan di kereta. Bungkusnya diapakan?','You finished a snack on the train. What about the wrapper?'),L('Disimpan sampai ada tempat sampah','Keep it until I find a bin'),L('Diselipkan di kursi','Stuff it into the seat'),L('Dibuang lewat jendela','Throw it out of the window')],
        suara:[L('Kamu bercerita kepada temanmu di dalam bus. Bagaimana sikapmu?','You are telling your friend a story on the bus. How do you talk?'),L('Berbicara dengan suara pelan','In a quiet voice'),L('Berteriak supaya semua mendengar','Shout so that everybody can hear'),L('Memutar video keras-keras','Play a loud video')],
        turun:[L('Kamu ingin masuk, tetapi ada penumpang yang mau turun. Apa yang kamu lakukan?','You want to get on, but others are getting off. What do you do?'),L('Mendahulukan yang turun','Let them get off first'),L('Langsung masuk','Get on at once'),L('Berdiri di tengah pintu','Stand in the middle of the door')]};
      const q3=quiz(U,G,card,{list:jalan.sopan().map(id=>({id,opsi:QS[id].slice(1)})),task:'sopan',title:i=>L(`Penumpang sopan ${i+1} dari 4`,`Polite passenger ${i+1} of 4`),hint:()=>umum()[2],body:q=>para(QS[q.id][0],'margin:0'),show:q=>{if(now)gone(U,now);now=panggung(U,0,0.6,1.05);const h=grp(now,0,0.08,0,-0.25);SP[q.id](h);h.scale.setScalar(1.25);U.hop(h,0.2);},pos:()=>V(0,2,0.6),next:()=>wave(U,me)});
      q1.show();
    }
  }]
});
})();
