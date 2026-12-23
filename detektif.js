/* Episode pack: Unit "Kantor Detektif" (det1-det3): secret codes and a safe; fingerprints, footprints and clues; harder logic.
   Needs tempat.js, tempat2.js and tempat3.js (the office) before it in index.json. Nobody is ever suspected: the cases are about things.
   Everything is picked at random by K.detektif, plain data without 3D, checked by test/detektif.mjs. */
(function(){
const rnd=n=>Math.floor(Math.random()*n);
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};
const perms=a=>a.length<2?[a]:a.flatMap((x,i)=>perms([...a.slice(0,i),...a.slice(i+1)]).map(p=>[x,...p]));

const detektif={
  // --- write a number with symbols; q: how the number is asked, kunci: [symbol,digit] ---
  SIMBOL:['bola','kotak','segitiga','bintang','hati','intan'],
  simbol(){return ['angka','kali','tambah'].map(j=>{let a=0,b=0,n;if(j==='angka')n=1000+rnd(9000);else if(j==='kali'){do{a=12+rnd(18);b=6+rnd(4);n=a*b;}while(n<100);}else{a=125+rnd(500);b=125+rnd(370);n=a+b;}
      const d=[...new Set(String(n))],isi=shuffle([...d,...shuffle([...'0123456789'].filter(x=>!d.includes(x))).slice(0,6-d.length)]);return {j,a,b,n:String(n),kunci:shuffle(detektif.SIMBOL).map((s,i)=>[s,isi[i]]).sort((x,y)=>x[1]-y[1])};});},
  // --- the code wheel: every digit was moved k places on ---
  geser:(s,k)=>[...s].map(c=>(+c+k+10)%10).join(''),
  cakram(){return shuffle([2,3,4,6,7]).slice(0,4).map((k,i)=>{for(;;){const n=i<2?3:4,asli=Array.from({length:n},()=>rnd(10)).join('');if(new Set(asli).size<n)continue;const kode=detektif.geser(asli,k),p=rnd(n),salah=[detektif.geser(kode,k),asli.slice(0,p)+((+asli[p]+1)%10)+asli.slice(p+1)];if(new Set([asli,...salah]).size<3)continue;return {k,kode,opsi:[asli,...salah]};}});},
  // --- the safe: three clues, one of four codes fits them all; a clue is [kind,place,...] ---
  cocok([j,p,q],c){const d=[...c].map(Number);return j==='jumlah'?d[0]+d[1]+d[2]===p:j==='dua'?d[p]===2*d[q]:j==='genap'?d[p]%2===0:j==='ganjil'?d[p]%2===1:j==='besar'?d[p]===Math.max(...d):j==='kecil'?d[p]===Math.min(...d):d[p]-d[(p+1)%3]===q;},
  brankas(){const out=[];while(out.length<3){const c=shuffle([...'123456789']).slice(0,3).join(''),d=[...c].map(Number),l=[['jumlah',d[0]+d[1]+d[2]]];for(const p of [0,1,2]){l.push([d[p]%2?'ganjil':'genap',p]);if(d[p]===Math.max(...d))l.push(['besar',p]);if(d[p]===Math.min(...d))l.push(['kecil',p]);for(const q of [0,1,2])if(d[p]===2*d[q])l.push(['dua',p,q]);const s=d[p]-d[(p+1)%3];if(s>0)l.push(['lebih',p,s]);}
      const t=shuffle(l).filter((x,i,a)=>a.findIndex(y=>y[0]===x[0]||(y[0]==='genap'&&x[0]==='ganjil')||(y[0]==='ganjil'&&x[0]==='genap'))===i).slice(0,3);if(t.length<3)continue;
      const dekat=new Set();for(const p of perms([...c]))dekat.add(p.join(''));for(let i=0;i<3;i++)for(const x of '123456789')if(!c.includes(x))dekat.add(c.slice(0,i)+x+c.slice(i+1));
      const calon=[...dekat].filter(x=>x!==c&&t.filter(k=>!detektif.cocok(k,x)).length===1),pakai=t.map(k=>shuffle(calon.filter(x=>!detektif.cocok(k,x)))[0]);if(pakai.some(x=>!x))continue; // every clue rules out exactly one of the wrong codes
      out.push({petunjuk:t,opsi:[c,...pakai]});}return out;},
  // --- fingerprints: a pattern and the place of a little scar; footprints: sole, length in cm, left or right ---
  POLA:['lingkar','pusar','kanan','kiri','busur','tenda'],
  sidik(){const P=shuffle(detektif.POLA),b=shuffle([0,1,2,3]);return [[[P[0],b[0]],[P[1],b[0]],[P[2],b[0]]],[[P[3],b[1]],[P[4],b[1]],[P[5],b[1]]],[[P[1],b[0]],[P[1],b[1]],[P[4],b[0]]],[[P[2],b[2]],[P[2],b[3]],[P[2],b[0]],[P[5],b[2]]]];},
  SOL:['garis','titik','zigzag','kotak'],
  jejak(){const S=shuffle(detektif.SOL);return [0,1,2,3].map(i=>{const p=S[i],q=S[(i+1)%4],c=18+rnd(8),k=rnd(2);return i<2?[[p,c,k],[p,c+2,k],[q,c,k]]:[[p,c,k],[p,c,1-k],[q,c,k],[p,c+2,k]];});},
  BUKTI:['jendela','semut','lumpur','jam','teh','debu','catatan','wol'],
  bukti:()=>shuffle(detektif.BUKTI).slice(0,5),
  // --- lockers in a row: isi[i] is in locker i; clues until there is only one place left for the thing we look for ---
  WARNA:['merah','kuning','biru','hijau'],ISI:['buku','bola','payung','kunci','topi','senter'],
  benar([j,a,b],isi,warna){const i=isi.indexOf(a);return j==='bukan'?warna[i]!==b:j==='ujung'?i===0||i===isi.length-1:j==='kanan'?isi.indexOf(b)===i+1:Math.abs(i-warna.indexOf(b))===1;},
  loker(){return [3,4,4].map(n=>{for(;;){const warna=shuffle(detektif.WARNA).slice(0,n),isi=shuffle(detektif.ISI).slice(0,n),cari=isi[rnd(n)],semua=[];
      for(const a of isi){semua.push(['ujung',a]);for(const w of warna)semua.push(['bukan',a,w],['dekat',a,w]);for(const b of isi)if(a!==b)semua.push(['kanan',a,b]);}
      const P=perms(isi),sisa=t=>new Set(P.filter(p=>t.every(k=>detektif.benar(k,p,warna))).map(p=>p.indexOf(cari))),l=shuffle(semua.filter(k=>detektif.benar(k,isi,warna)));let t=[];for(const k of l){if(t.filter(x=>x[0]===k[0]).length>1)continue;t.push(k);if(sisa(t).size===1)break;}
      if(sisa(t).size!==1)continue;for(const k of t.slice())if(sisa(t.filter(x=>x!==k)).size===1)t=t.filter(x=>x!==k);if(t.length!==(n===3?2:3)||new Set(t.map(k=>k[0])).size<2||!t.some(k=>k[0]==='kanan'||k[0]==='dekat'))continue;
      return {warna,isi,cari,petunjuk:t};}});},
  // --- what happened first? a clue is ['dulu',a,b], ['tepat',a,b] (b straight after a), ['akhir',a] or ['awalbukan',a] ---
  KEJADIAN:['telepon','lampu','pintu','hujan','surat','lonceng'],
  cocokWaktu([j,a,b],p){const i=p.indexOf(a);return j==='dulu'?i<p.indexOf(b):j==='tepat'?p.indexOf(b)===i+1:j==='akhir'?i===p.length-1:i>0;},
  waktu(){return [0,1].map(()=>{for(;;){const p=shuffle(detektif.KEJADIAN).slice(0,4),semua=[];for(const a of p){semua.push(['akhir',a],['awalbukan',a]);for(const b of p)if(a!==b)semua.push(['dulu',a,b],['tepat',a,b]);}
      const P=perms(p),sisa=t=>P.filter(q=>t.every(k=>detektif.cocokWaktu(k,q))).length;let t=[];for(const k of shuffle(semua.filter(k=>detektif.cocokWaktu(k,p)))){t.push(k);if(sisa(t)===1)break;}
      for(const k of t.slice())if(sisa(t.filter(x=>x!==k))===1)t=t.filter(x=>x!==k);if(t.length!==3||t.filter(k=>k[0]==='tepat').length>1)continue;return {urut:p,petunjuk:t};}});},
  // --- true for sure (0), false for sure (1) or can we not know (2)? ---
  KASUS:{emas:0,emasbalik:2,kering:1,basah:2,kucing:0,hari:2,laci:1,surat:0,rak:2,berat:1},
  kasus(){for(;;){const l=shuffle(Object.keys(detektif.KASUS)).slice(0,4);if(new Set(l.map(id=>detektif.KASUS[id])).size===3&&!(l.includes('emas')&&l.includes('emasbalik'))&&!(l.includes('kering')&&l.includes('basah')))return l.map(id=>{const j=detektif.KASUS[id];return {id,opsi:[j,...[0,1,2].filter(x=>x!==j)]};});}}
};
K.detektif=detektif;
if(!K.kit||!K.tempat||!K.tempat.kantorDetektif)return; // plain data only (tests)

const {m,PI,V}=K.kit,L=K.kit.L||((id)=>id),T=K.tempat,{box,part,ell,lathe,M}=K,X=T.mat;
const {put,grp,wave,para,big,cyl,ball,cone,quiz,gone,urut,tunjuk,touch,panggung,simpan}=T.alat,{v3,tall,glow,ring,keliling,batang,tabung,tulis,orang,pentas}=T.alat2;
const CO='#7a4a2c',SH='#553219';
const steel=X.steel,steelD=M(0x8f9aa4),kacaM=M(0xcfeaf7,{opacity:0.4}),lumpur=M(0x7a5636),wol=M(0xd8527a),emasG=glow(0xffd45a);
const kiri=t=>'\u2066'+t+'\u2069';
const teks=(g,t,w,h,p,rot,c='#17202b')=>{const o=tulis(t,w,h,c);o.position.set(...p);if(rot)o.rotation.set(...rot);g.add(o);return o;};
const daftar=l=>`<ul style="margin-bottom:8px">${l.map((t,i)=>`<li><b>${i+1}</b><span>${T.esc(t)}</span></li>`).join('')}</ul>`;

/* ---------- drawings: fingerprints and footprints, for the card and for the tiles ---------- */
const simpanG={};
const gambar=(key,w,h,f)=>{if(simpanG[key])return simpanG[key];const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,w,h);f(x,w,h);return simpanG[key]=c;};
const LUKA=[[-0.42,0.45,0.5],[0.42,0.42,-0.6],[-0.4,-0.55,-0.5],[0.4,-0.6,0.5]];
const sidikG=(pola,luka)=>gambar('s'+pola+luka,150,190,(x,w,h)=>{const im=x.getImageData(0,0,w,h),d=im.data,lm=0.17,[lx,ly,la]=LUKA[luka];
  const f=(a,b)=>{if(pola==='lingkar')return Math.hypot(a,b*0.82);if(pola==='pusar')return Math.hypot(a,b*0.82)+Math.atan2(b,a)/(PI*2)*lm*2;if(pola==='busur')return b-0.4*Math.cos(Math.max(-PI,Math.min(PI,a*2.6)))*0.8;if(pola==='tenda')return b-1.25*Math.exp(-Math.abs(a)*3.2);
    const s=pola==='kanan'?1:-1,dx=s*0.6,dy=-0.8,px=a+s*0.12,py=b-0.22,t=Math.max(0,px*dx+py*dy);return Math.hypot(px-dx*t,py-dy*t);};
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const a=(i/w*2-1)*1.05,b=-(j/h*2-1)*1.3,r=Math.hypot(a,b/1.25);if(r>0.98)continue;const v=Math.sin(PI*2*(f(a,b)+0.012*Math.sin(a*7+b*4))/lm);let k=Math.max(0,Math.min(1,v*2.2+0.55))*Math.min(1,(0.98-r)*9);
    const ux=a-lx,uy=b-ly,p=ux*Math.cos(la)+uy*Math.sin(la),q=-ux*Math.sin(la)+uy*Math.cos(la);if(Math.abs(p)<0.3&&Math.abs(q)<0.075)k=0;const n=(j*w+i)*4;d[n]=255-k*225;d[n+1]=255-k*212;d[n+2]=255-k*188;}
  x.putImageData(im,0,0);});
const solG=(pola,kanan)=>gambar('k'+pola+kanan,110,240,(x,w,h)=>{x.save();if(kanan){x.translate(w,0);x.scale(-1,1);}x.beginPath();x.moveTo(30,140);x.bezierCurveTo(8,95,6,35,38,14);x.bezierCurveTo(72,-4,104,30,99,78);x.bezierCurveTo(96,108,84,120,80,142);x.closePath();x.ellipse(54,190,30,40,0,0,PI*2);x.save();x.clip();x.fillStyle='#d9c3a5';x.fillRect(0,0,w,h);x.fillStyle=x.strokeStyle='#4a3220';x.lineWidth=8;
  if(pola==='garis')for(let y=8;y<h;y+=19)x.fillRect(0,y,w,9);else if(pola==='titik')for(let r=0;r*20<h;r++)for(let c=0;c<7;c++){x.beginPath();x.arc(c*20+(r%2)*10,r*20+8,6.5,0,PI*2);x.fill();}
  else if(pola==='zigzag')for(let y=-10;y<h+20;y+=24){x.beginPath();for(let c=0;c<9;c++)x.lineTo(c*16-4,y+(c%2)*15);x.stroke();}else for(let r=0;r*17<h;r++)for(let c=0;c<8;c++)if((r+c)%2)x.fillRect(c*17-6,r*17,17,17);
  x.restore();x.lineWidth=4;x.strokeStyle='#4a3220';x.stroke();x.restore();});
const foto=(c,t)=>`<p style="margin:0 0 6px;text-align:center"><img alt="" src="${c.toDataURL()}" style="height:${t}px;border:2px solid #d4d9de;border-radius:10px;background:#fff"></p>`;
const ubin=(g,c,w,h,miring=-0.55)=>{const o=grp(g);o.rotation.x=miring;box(w+0.1,h+0.1,0.07,m.woodD,o,[0,h/2+0.06,-0.04]);const t=new THREE.CanvasTexture(c);t.anisotropy=4;const p=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t}));p.position.set(0,h/2+0.06,0.002);o.add(p);return o;};

/* ---------- things ---------- */
const bentukB=(()=>{const s=new THREE.Shape();for(let i=0;i<10;i++){const r=i%2?0.2:0.44,a=i/10*PI*2;s[i?'lineTo':'moveTo'](Math.sin(a)*r,Math.cos(a)*r);}s.closePath();return s;})();
const bentukH=(()=>{const s=new THREE.Shape();s.moveTo(0,-0.42);s.bezierCurveTo(-0.62,0.0,-0.42,0.42,-0.18,0.42);s.bezierCurveTo(-0.06,0.42,0,0.34,0,0.24);s.bezierCurveTo(0,0.34,0.06,0.42,0.18,0.42);s.bezierCurveTo(0.42,0.42,0.62,0.0,0,-0.42);return s;})();
const tebal=(s,mt,g)=>{const o=grp(g,0,0.5,0);o.rotation.x=-0.6;part(new THREE.ExtrudeGeometry(s,{depth:0.2,bevelEnabled:true,bevelSize:0.03,bevelThickness:0.03,bevelSegments:3,curveSegments:18}),mt,o,[0,0,-0.1]);};
const SY={
  bola(g){part(ball(0.4),m.red,g,[0,0.42,0]);},
  kotak(g){box(0.66,0.66,0.66,m.blue,g,[0,0.34,0]);},
  segitiga(g){part(cone(0.52,0.85,4),m.green,g,[0,0.43,0],[0,PI/4,0]);},
  bintang(g){tebal(bentukB,m.gold,g);},
  hati(g){tebal(bentukH,m.pink,g);},
  intan(g){part(new THREE.OctahedronGeometry(0.46),m.purple,g,[0,0.48,0]).scale.set(0.85,1.05,0.85);}
};
const TS={bola:['●','#d7262e'],kotak:['■','#2f6ea8'],segitiga:['▲','#3d9a62'],bintang:['★','#c98f00'],hati:['♥','#e2557c'],intan:['◆','#7a55a8']};
const BK={
  jendela(g){const o=grp(g,-0.1,0.72,-0.2);box(1.0,1.1,0.06,X.sky,o,null,null,false);for(const [w,h,x,y] of [[1.12,0.08,0,0.55],[1.12,0.08,0,-0.55],[0.08,1.1,-0.52,0],[0.08,1.1,0.52,0]])box(w,h,0.12,m.white,o,[x,y,0]);const d=grp(o,0.52,0,0.05,-1.0);box(0.05,1.0,0.05,m.white,d,[-0.95,0,0]);box(0.95,0.05,0.05,m.white,d,[-0.48,0.48,0]);box(0.95,0.05,0.05,m.white,d,[-0.48,-0.48,0]);box(0.9,0.92,0.015,kacaM,d,[-0.48,0,0],null,false);for(let i=0;i<9;i++)batang(o,[-0.38+(i%5)*0.18,0.4-Math.floor(i/5)*0.45,0.05],[-0.43+(i%5)*0.18,0.24-Math.floor(i/5)*0.45,0.05],0.012,m.blue);part(cyl(0.5,0.02).scale(1.1,1,0.55),X.water,g,[0,0.03,0.42],null,false);for(const [x,z] of [[-0.62,0.35],[0.65,0.5],[0.6,0.2]])part(cyl(0.08,0.02),X.water,g,[x,0.03,z],null,false);},
  semut(g){box(0.72,0.7,0.5,m.wood,g,[0.42,0.36,-0.15]);box(0.6,0.24,0.04,m.woodD,g,[0.42,0.5,0.11]);box(0.6,0.2,0.4,m.woodD,g,[0.42,0.18,0.28]);box(0.5,0.02,0.32,m.dark,g,[0.42,0.285,0.28],null,false);for(const y of [0.5,0.18])part(ball(0.035),m.gold,g,[0.42,y,y>0.3?0.15:0.5]);for(let i=0;i<6;i++){const o=grp(g,-0.78+i*0.19,0.06,0.5-Math.sin(i*0.8)*0.12,0.15);for(const [x,r] of [[-0.055,0.04],[0,0.028],[0.05,0.033]])part(ball(r,10,8),m.dark,o,[x,0.02,0]);for(const x of [-0.03,0,0.03])for(const s of [-1,1])batang(o,[x,0.02,0],[x,-0.02,s*0.07],0.006,m.dark);}},
  lumpur(g){box(1.35,0.03,0.85,m.wood,g,[0,0.03,0.05]);for(let i=0;i<4;i++){const o=grp(g,-0.48+i*0.32,0.055,0.05+(i%2?0.17:-0.15));part(cyl(0.09,0.02).scale(1.5,1,0.85),lumpur,o,[0.05,0,0],null,false);part(cyl(0.065,0.02),lumpur,o,[-0.13,0,0],null,false);}const s=grp(g,-0.35,0.05,-0.5);part(ell(0.13,0.4,0.13),m.green,s,[0,0.38,0]);part(ell(0.24,0.12,0.14),m.green,s,[0.1,0.1,0]);part(cyl(0.27,0.05).scale(1,1,0.6),lumpur,s,[0.06,0.03,0]);},
  jam(g){const o=grp(g,0,0.75,0);o.rotation.x=-0.2;part(cyl(0.58,0.12,0.58,40),m.woodD,o,null,[PI/2,0,0]);part(cyl(0.5,0.13,0.5,40),m.white,o,null,[PI/2,0,0],false);keliling(12,(a,i)=>box(i%3?0.02:0.04,0.09,0.01,m.dark,o,[Math.sin(a)*0.42,Math.cos(a)*0.42,0.07],[0,0,-a],false));box(0.045,0.36,0.02,m.dark,o,[0,0.17,0.08],null,false);box(0.26,0.055,0.02,m.dark,o,[0.12,0,0.08],null,false);part(ball(0.04),m.red,o,[0,0,0.09],null,false);const b=grp(g,0.62,0.1,0.4,0.4);part(cyl(0.09,0.34),m.dark,b,null,[0,0,PI/2]);part(cyl(0.092,0.1),m.gold,b,[0.12,0,0],[0,0,PI/2],false);part(cyl(0.035,0.06),steel,b,[0.2,0,0],[0,0,PI/2],false);},
  teh(g){part(cyl(0.55,0.05,0.45),m.white,g,[0,0.05,0]);part(cyl(0.33,0.5,0.25),m.teal,g,[0,0.32,0]);part(cyl(0.29,0.02),M(0xa8622e),g,[0,0.56,0],null,false);ring(g,0.15,0.04,m.teal,[0.36,0.33,0],null);for(const x of [-0.14,0.02,0.18])tabung(g,[[x,0.65,0],[x+0.07,0.85,0],[x-0.06,1.05,0],[x+0.05,1.28,0]],0.03,m.white,false,18);},
  debu(g){box(1.45,0.07,0.6,m.woodD,g,[0,0.35,0]);for(const s of [-1,1])box(0.08,0.35,0.55,m.woodD,g,[s*0.62,0.17,0]);box(1.4,0.015,0.55,M(0xcfc6b8),g,[0,0.395,0],null,false);box(0.2,0.02,0.44,m.woodD,g,[0.12,0.4,0],null,false);[[m.red,-0.55],[m.blue,-0.36],[m.green,-0.17],[m.yellow,0.4],[m.purple,0.58]].forEach(([c,x])=>{box(0.16,0.7,0.44,c,g,[x,0.75,0]);box(0.162,0.07,0.445,m.white,g,[x,0.92,0],null,false);});for(let i=0;i<12;i++)part(ball(0.02,6,5),M(0xe5dccf),g,[-0.6+(i*0.37)%1.2,1.2+(i%3)*0.07,0.2],null,false);},
  catatan(g){const o=grp(g,-0.05,0.1,0);o.rotation.x=0.45;box(0.9,0.05,1.0,m.blue,o,[0,0,0]);box(0.84,0.05,0.95,m.white,o,[0,0.03,0],null,false);for(let i=0;i<7;i++)ring(o,0.045,0.012,m.dark,[-0.36+i*0.12,0.06,-0.48],[0,PI/2,0]);box(0.6,0.012,0.36,M(0xb9bec4),o,[0,0.057,0.05],null,false);for(let i=0;i<3;i++)tabung(o,[[-0.24,0.068,-0.05+i*0.1],[-0.12,0.068,-0.08+i*0.1],[0,0.068,-0.03+i*0.1],[0.12,0.068,-0.08+i*0.1],[0.22,0.068,-0.05+i*0.1]],0.013,m.white,false,20);const p=grp(g,0.5,0.32,0.25);p.rotation.set(0.5,0.3,0.7);part(cyl(0.045,0.55,0.045,8),m.yellow,p,[0,0.2,0]);part(cone(0.045,0.13,8),m.dark,p,[0,-0.14,0],[PI,0,0]);},
  wol(g){part(ball(0.33),wol,g,[-0.32,0.34,0]);for(let i=0;i<6;i++)ring(g,0.335,0.016,M(0xb83a60),[-0.32,0.34,0],[i*0.5,i*0.8,0]);tabung(g,[[-0.1,0.08,0.2],[0.15,0.05,0.42],[0.4,0.05,0.2],[0.25,0.05,-0.05],[0.55,0.05,-0.2],[0.8,0.05,0.1]],0.028,wol,false,50);for(let i=0;i<7;i++)tabung(g,[[0.25+(i%4)*0.13,0.05,-0.35+(i%3)*0.35],[0.3+(i%4)*0.13,0.09,-0.32+(i%3)*0.35],[0.36+(i%4)*0.13,0.05,-0.36+(i%3)*0.35]],0.012,m.cat,false,8);}
};
const IS={
  buku(g){const o=grp(g,0,0.08,0);o.rotation.x=0.5;box(0.6,0.12,0.75,m.red,o,[0,0.2,0]);box(0.56,0.09,0.74,m.white,o,[0.03,0.2,0.01],null,false);},
  bola(g){part(ball(0.32),m.orange,g,[0,0.34,0]);for(const r of [[0,0,0],[0,PI/2,0],[PI/2,0,0]])ring(g,0.322,0.014,m.dark,[0,0.34,0],r);},
  payung(g){const o=grp(g,0,0.1,0);o.rotation.z=0.12;part(cone(0.16,0.85,12),m.purple,o,[0,0.5,0],[PI,0,0]);batang(o,[0,0.9,0],[0,1.1,0],0.02,m.dark);tabung(o,[[0,1.08,0],[0.02,1.22,0],[0.12,1.22,0],[0.14,1.12,0]],0.028,m.woodD,false,14);},
  kunci(g){const o=grp(g,0,0.5,0.05);o.rotation.set(-0.5,0,0.6);ring(o,0.18,0.055,m.gold,[-0.28,0,0]);box(0.6,0.09,0.07,m.gold,o,[0.18,0,0]);for(const x of [0.3,0.44])box(0.08,0.17,0.07,m.gold,o,[x,-0.11,0]);},
  topi(g){part(cyl(0.46,0.05),m.teal,g,[0,0.25,0]);part(cyl(0.25,0.32,0.29),m.teal,g,[0,0.42,0]);part(cyl(0.295,0.08),m.dark,g,[0,0.31,0],null,false);},
  senter(g){const o=grp(g,0,0.36,0);o.rotation.z=0.45;part(cyl(0.1,0.55),m.dark,o,null,[0,0,PI/2]);part(cyl(0.18,0.18,0.1),m.yellow,o,[0.34,0,0],[0,0,-PI/2]);part(cyl(0.15,0.02),emasG,o,[0.44,0,0],[0,0,PI/2],false);}
};
const KJ={
  telepon(g){box(0.8,0.2,0.62,m.red,g,[0,0.12,0]);box(0.55,0.2,0.42,m.red,g,[0,0.3,-0.04]);part(cyl(0.2,0.04),m.white,g,[0,0.42,0.02],[0.2,0,0]);keliling(9,a=>part(ball(0.025,8,6),m.dark,g,[Math.sin(a)*0.13,0.445,0.02+Math.cos(a)*0.13],null,false));tabung(g,[[-0.48,0.55,-0.05],[-0.4,0.68,-0.05],[0.4,0.68,-0.05],[0.48,0.55,-0.05]],0.07,m.dark,false,24);for(const s of [-1,1]){part(ball(0.12),m.dark,g,[s*0.48,0.52,-0.05]);for(const k of [0,1])ring(g,0.14+k*0.13,0.022,m.gold,[s*0.55,0.9,0],[0,0,s>0?-0.5:PI-1.0],1.5);}},
  lampu(g){part(cyl(0.05,0.35),m.dark,g,[0,1.3,0]);part(cyl(0.16,0.32,0.42),m.green,g,[0,1.02,0]);part(ball(0.19),M(0x59626c),g,[0,0.8,0]);const s=M(0x8d959e);for(let i=0;i<5;i++){const a=-1.0+i*0.5;batang(g,[Math.sin(a)*0.32,0.72-Math.cos(a)*0.3,0.05],[Math.sin(a)*0.5,0.72-Math.cos(a)*0.5,0.05],0.018,s);}for(const r of [-0.8,0.8])box(1.0,0.07,0.05,m.red,g,[0,0.8,0.3],[0,0,r],false);},
  pintu(g){box(0.8,1.35,0.08,m.door,g,[-0.08,0.69,-0.1]);for(const y of [0.36,1.0])box(0.55,0.45,0.02,m.woodD,g,[-0.08,y,-0.05],null,false);part(ball(0.05),m.gold,g,[0.22,0.68,0.0]);part(ell(0.13,0.12,0.12),M(0xe8b48c),g,[0.38,1.0,0.12]);batang(g,[0.44,0.98,0.16],[0.68,0.75,0.35],0.08,m.blue);for(let i=0;i<3;i++)batang(g,[0.2-i*0.13,1.2,0.1],[0.16-i*0.17,1.32,0.12],0.018,m.gold);},
  hujan(g){for(const [x,y,r] of [[-0.25,1.0,0.22],[0.05,1.1,0.28],[0.35,1.0,0.2]])part(ball(r),M(0x9fb0bf),g,[x,y,0]);for(let i=0;i<10;i++)batang(g,[-0.38+(i%5)*0.2,0.75-Math.floor(i/5)*0.32,0.05],[-0.44+(i%5)*0.2,0.58-Math.floor(i/5)*0.32,0.05],0.022,m.blue);part(cyl(0.45,0.02).scale(1.2,1,0.7),X.water,g,[0,0.03,0],null,false);},
  surat(g){const o=grp(g,0,0.5,0);o.rotation.x=-0.5;box(1.0,0.68,0.05,X.cream,o);for(const s of [-1,1])batang(o,[s*0.5,0.34,0.03],[0,-0.03,0.035],0.014,m.woodD);part(cyl(0.1,0.04),m.red,o,[0,-0.03,0.04],[PI/2,0,0]);box(0.16,0.2,0.01,m.teal,o,[0.35,-0.18,0.03],null,false);},
  lonceng(g){part(lathe([[0.42,0],[0.36,0.08],[0.27,0.32],[0.24,0.55],[0.14,0.68],[0,0.72]],30),m.gold,g,[0,0.3,0]).material.side=THREE.DoubleSide;part(ball(0.09),m.dark,g,[0,0.28,0]);ring(g,0.08,0.03,m.gold,[0,1.07,0]);for(const s of [-1,1])for(const k of [0,1])ring(g,0.16+k*0.13,0.022,m.dark,[s*0.38,0.62,0],[0,0,s>0?-0.7:PI-0.8],1.4);}
};
const KS={
  emas(g){box(0.8,0.42,0.55,m.woodD,g,[-0.1,0.22,-0.1]);const t=grp(g,-0.1,0.43,-0.37);t.rotation.x=-1.0;box(0.82,0.06,0.55,m.wood,t,[0,0,0.27]);for(let i=0;i<5;i++)ring(g,0.07,0.025,m.gold,[-0.38+i*0.14,0.47,-0.05+(i%2)*0.1],[0.6,0,0]);const k=grp(g,0.38,0.02,0.4);k.scale.setScalar(0.75);IS.kunci(k);},
  hujan(g){box(1.4,0.05,0.7,M(0x7b8289),g,[0,0.04,0.1]);for(const x of [-0.4,0,0.4])box(0.2,0.055,0.05,m.white,g,[x,0.045,0.1],null,false);const o=grp(g,0,0.25,-0.15);for(const [x,y,r] of [[-0.25,0.8,0.2],[0.03,0.9,0.25],[0.3,0.8,0.18]])part(ball(r),M(0x9fb0bf),o,[x,y,0]);const t=tulis('?',0.5,0.5,'#d7262e');t.position.set(0,0.42,0.15);o.add(t);},
  kucing(g){if(K.modelHewan)K.modelHewan.kucing(g);},
  hari(g){const o=grp(g,0,0.06,0);o.rotation.x=-0.3;box(1.1,1.1,0.06,m.white,o,[0,0.56,0]);box(1.1,0.26,0.07,m.red,o,[0,1.0,0],null,false);for(let i=0;i<14;i++)box(0.1,0.12,0.01,i%7>4?m.pink:X.sky,o,[-0.42+(i%7)*0.14,0.62-Math.floor(i/7)*0.24,0.035],null,false);for(const x of [-0.3,0.3])ring(o,0.06,0.02,m.dark,[x,1.14,0],[0,PI/2,0]);},
  laci(g){box(0.95,1.2,0.6,m.wood,g,[0,0.61,0]);[m.red,m.blue,m.green].forEach((c,i)=>{const y=1.0-i*0.38;box(0.82,0.32,0.05,c,g,[0,y,0.31]);const k=grp(g,0,y-0.02,0.36);box(0.16,0.13,0.05,m.gold,k,[0,-0.02,0]);ring(k,0.055,0.018,steelD,[0,0.05,0],null,PI);});},
  surat(g){KJ.surat(g);},
  rak(g){box(1.3,1.25,0.06,m.woodD,g,[0,0.63,-0.2]);for(const y of [0.03,0.62,1.22])box(1.35,0.06,0.45,m.wood,g,[0,y,0]);for(const s of [-1,1])box(0.06,1.25,0.45,m.wood,g,[s*0.65,0.62,0]);const c=[m.red,m.teal,m.red,m.yellow,m.dark];for(let i=0;i<10;i++){const b=Math.floor(i/5);const mt=c[(i+b*2)%5];box(0.17,0.44-(i%3)*0.04,0.32,mt===m.dark?m.blue:mt,g,[-0.45+(i%5)*0.21,0.27+b*0.59-(i%3)*0.02,0.03]);}},
  berat(g){box(0.4,0.4,0.4,m.card,g,[-0.5,0.22,0]);box(0.41,0.05,0.41,m.cardD,g,[-0.5,0.24,0],null,false);const t=grp(g,0.02,0,0.05);box(0.4,0.42,0.2,m.teal,t,[0,0.22,0]);tabung(t,[[-0.1,0.42,0],[-0.08,0.56,0],[0.08,0.56,0],[0.1,0.42,0]],0.025,m.dark,false,14);const b=grp(g,0.52,0,0.05);b.scale.setScalar(0.62);IS.buku(b);}
};

const kode=()=>[L('Simbol itu bukan angka berikutnya. Lihat lagi kuncinya.','That symbol is not the next digit. Look at the key again.'),L('Belum tepat. Cari angka kode di lingkaran luar, lalu baca angka di dalamnya.','Not quite. Find the code digit on the outer ring, then read the one inside.'),L('Belum tepat. Periksa setiap petunjuk satu per satu.','Not quite. Check the clues one by one.')];
const jejak=()=>[L('Belum tepat. Perhatikan pola garisnya dan letak bekas lukanya.','Not quite. Look at the pattern of the lines and where the little scar is.'),L('Belum tepat. Cocokkan pola sol, panjang, dan bentuk kakinya.','Not quite. Compare the sole, the length and the shape of the foot.'),L('Belum tepat. Pilih penjelasan yang paling masuk akal.','Not quite. Choose the explanation that makes the most sense.')];
const logis=()=>[L('Belum tepat. Coret dulu loker yang tidak mungkin.','Not quite. First cross out the lockers that are impossible.'),L('Belum tepat. Baca lagi petunjuknya, mana yang terjadi lebih dulu?','Not quite. Read the clues again. What happened first?'),L('Belum tepat. Pikirkan, adakah kemungkinan lain?','Not quite. Think: could it be any other way?')];

K.addPack({
  units:[{id:'u37',premium:true,title:{id:'Kantor Detektif',en:'Detective Office'},color:CO,shade:SH}],
  episodes:[
  /* ---- codes ---- */
  {
    id:'det1',unit:'u37',no:100,says:kode,
    title:{id:'Kode Rahasia',en:'Secret Codes'},color:CO,shade:SH,icon:'lock',
    blurb:{id:'Di kantor detektif: tulis angka dengan simbol, putar cakram kode, dan buka brankas',en:'In the detective office: write numbers in symbols, use the code wheel and open the safe'},time:255,max:380,
    goal:{id:'Selamat bergabung, Detektif! Tulis pesan dengan simbol, baca kode dengan cakram, lalu buka brankas dengan petunjuk.',
          en:'Welcome to the team, Detective! Write messages in symbols, read codes with the wheel, then open the safe with the clues.'},
    how:{id:'Ketuk simbol secara berurutan · pilih angka aslinya · pilih kode yang cocok dengan semua petunjuk · salah mengurangi 15 poin',en:'Tap the symbols in order · choose the real number · choose the code that fits every clue · a mistake costs 15 points'},
    build(G,R){
      const U=T.kantorDetektif(R),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Pak Guru: "Detektif yang baik sabar dan teliti. Siap memecahkan kode?"','Teacher: "A good detective is patient and careful. Ready to crack some codes?"'));
      G.task('simbol',L('Tulis 3 angka rahasia','Write 3 secret numbers'),3,25);
      G.task('cakram',L('Baca 4 kode cakram','Read 4 wheel codes'),4,20);
      G.task('brankas',L('Buka 3 brankas','Open 3 safes'),3,28);
      const card=U.card(''),{me}=orang(U,'guruL'),ps=pentas(U),kp=simpan(U);
      /* part 1: six symbols on the floor; the key is on the card */
      const SB=detektif.simbol();
      const p1=n=>{if(n===3){q2.show();return;}const q=SB[n],arti=Object.fromEntries(q.kunci);let k=0,live=true;const sp=s=>`<span style="color:${TS[s][1]}">${TS[s][0]}</span>`;
        const kartu=()=>{card.set(`<p dir="ltr" style="display:flex;flex-wrap:wrap;gap:4px 12px;justify-content:center;font-size:18px;font-weight:900;margin:0 0 6px">${q.kunci.map(([s,d])=>`<span style="white-space:nowrap">${sp(s)} = ${d}</span>`).join('')}</p>`+para(q.j==='angka'?L(`Tulis angka ${q.n} dengan simbol.`,`Write the number ${q.n} in symbols.`):q.j==='kali'?L(`Tulis hasil dari ${kiri(q.a+' × '+q.b)} dengan simbol.`,`Write the answer to ${kiri(q.a+' × '+q.b)} in symbols.`):L(`Tulis hasil dari ${kiri(q.a+' + '+q.b)} dengan simbol.`,`Write the answer to ${kiri(q.a+' + '+q.b)} in symbols.`),'font-weight:900')+`<p dir="ltr" style="margin:0;text-align:center;font-size:24px;font-weight:900;letter-spacing:6px">${[...q.n].map((d,i)=>i<k?sp(q.kunci.find(x=>x[1]===d)[0]):'<span style="color:#b6bfc8">_</span>').join('')}</p>`);};
        card.title(L(`Pesan simbol ${n+1} dari 3`,`Symbol message ${n+1} of 3`));kartu();card.fold(false);
        detektif.SIMBOL.forEach((s,i)=>{const [x,z]=T.alat.kisi(i,6,tl),g=kp.keep(panggung(U,x,z+(tl?0.35:0),0.6)),h=grp(g,0,0.08,0,-0.2);SY[s](h);h.scale.setScalar(0.95);touch(g,[1.3,1.2,1.3],[0,0.5,0]);
          g.userData.tap=()=>{if(!G.running||!live)return;const w=V(x,1.6,z);if(arti[s]!==q.n[k]){U.wrong(G,15,w);G.say(kode()[0]);U.hop(g,0.08,240);return;}k++;K.sfx('pick');U.hop(g,0.35,300);kartu();if(k===q.n.length){live=false;G.done('simbol',V(0,1.9,0.6));U.after(1500,()=>{kp.clear();p1(n+1);});}};});};
      /* part 2: two rings of digits; the inner one is turned */
      const roda=(q,jw)=>ps.tampil(h=>{const y=tl?0.36:0.64;batang(h,[0,0,0],[0,y,0],0.16,m.woodD);const o=grp(h,0,y,0);o.rotation.x=tl?0.18:0.42;part(cyl(1.32,0.08,1.32,56),m.woodD,o,[0,0.04,0]);part(cyl(1.26,0.02,1.26,56),X.cream,o,[0,0.09,0],null,false);const d=grp(o,0,0.11,0);part(cyl(0.84,0.05,0.84,50),M(0x9cc7e6),d);ring(d,0.84,0.02,m.dark,[0,0.03,0],[PI/2,0,0]);part(cyl(0.3,0.09,0.3,30),m.gold,d);
        const taruh=(g,n,r,a,s,c)=>{const t=tulis(String(n),s,s,c);t.position.set(Math.sin(a)*r,g===d?0.032:0.105,-Math.cos(a)*r);t.rotation.set(-PI/2,0,0);g.add(t);};
        for(let i=0;i<10;i++){const a=i/10*PI*2,on=jw&&q.kode.includes(String(i));if(on){part(cyl(0.21,0.012),glow(0xffd45a),o,[Math.sin(a)*1.05,0.1,-Math.cos(a)*1.05],null,false);part(cyl(0.19,0.012),glow(0xffd45a),d,[Math.sin(a)*0.61,0.028,-Math.cos(a)*0.61],null,false);}taruh(o,i,1.05,a,0.42,'#17202b');taruh(d,(i-q.k+10)%10,0.61,a,0.36,'#17324f');batang(o,[Math.sin(a+PI/10)*0.86,0.105,-Math.cos(a+PI/10)*0.86],[Math.sin(a+PI/10)*1.25,0.105,-Math.cos(a+PI/10)*1.25],0.008,m.woodD);}},{ry:0,r:1.55,s:tl?1.25:1.15});
      const q2=quiz(U,G,card,{list:detektif.cakram().map(q=>({...q,opsi:q.opsi.map(x=>kiri([...x].join(' ')))})),task:'cakram',basis:28,title:i=>L(`Cakram kode ${i+1} dari 4`,`Code wheel ${i+1} of 4`),hint:()=>kode()[1],body:q=>big(kiri([...q.kode].join(' ')),26)+para(L('Lingkaran luar: angka kode. Lingkaran dalam: angka aslinya.','Outer ring: the code. Inner ring: the real digits.'))+para(L('Apa angka aslinya?','What is the real number?'),'margin:0;font-weight:900'),show:q=>roda(q,false),right:q=>roda(q,true),pos:()=>V(0,1.9,0.6),gap:1900,next:()=>q3.show()});
      /* part 3: a safe that opens */
      let pintu=null;const kotak=t=>ps.tampil(h=>{const W=1.5;box(W,1.35,0.08,steelD,h,[0,0.7,-0.5]);for(const s of [-1,1]){box(0.1,1.35,1.0,steelD,h,[s*(W/2-0.05),0.7,-0.02]);box(W,0.1,1.0,steelD,h,[0,0.7+s*0.63,-0.02]);}box(W-0.2,1.15,0.02,m.dark,h,[0,0.7,-0.44],null,false);
        const b=grp(h,0,0.18,0);b.scale.setScalar(0.85);SY.bintang(b);const l=part(cyl(0.45,0.02),glow(0xffe9a0),h,[0,0.14,0],null,false);l.scale.z=0.7;pintu=grp(h,-W/2+0.06,0.7,0.5);const p=grp(pintu,W/2-0.06,0,0);box(W-0.06,1.28,0.1,steel,p);box(0.98,0.36,0.04,m.dark,p,[0,0.32,0.06]);teks(p,t,0.92,0.32,[0,0.32,0.085],null,'#8fe3a6');part(cyl(0.2,0.08),m.dark,p,[0,-0.2,0.08],[PI/2,0,0]);keliling(8,a=>box(0.02,0.06,0.01,m.white,p,[Math.sin(a)*0.15,-0.2+Math.cos(a)*0.15,0.125],[0,0,-a],false));for(const r of [0,PI/2])box(0.42,0.05,0.05,m.gold,p,[0.44,-0.2,0.09],[0,0,r]);},{ry:-0.2,s:1.2,r:1.25});
      const KE=[L('pertama','first'),L('kedua','second'),L('ketiga','third')];
      const PT=([j,p,q])=>j==='jumlah'?L(`Jumlah ketiga angkanya ${p}.`,`The three digits add up to ${p}.`):j==='dua'?L(`Angka ${KE[p]} dua kali angka ${KE[q]}.`,`The ${KE[p]} digit is twice the ${KE[q]} one.`):j==='genap'?L(`Angka ${KE[p]} genap.`,`The ${KE[p]} digit is even.`):j==='ganjil'?L(`Angka ${KE[p]} ganjil.`,`The ${KE[p]} digit is odd.`):j==='besar'?L(`Angka ${KE[p]} paling besar.`,`The ${KE[p]} digit is the biggest.`):j==='kecil'?L(`Angka ${KE[p]} paling kecil.`,`The ${KE[p]} digit is the smallest.`):L(`Angka ${KE[p]} lebih besar ${q} dari angka ${KE[(p+1)%3]}.`,`The ${KE[p]} digit is ${q} more than the ${KE[(p+1)%3]} one.`);
      const q3=quiz(U,G,card,{list:detektif.brankas().map(q=>({...q,asli:q.opsi[0],opsi:q.opsi.map(x=>kiri([...x].join(' ')))})),task:'brankas',basis:40,title:i=>L(`Brankas ${i+1} dari 3`,`Safe ${i+1} of 3`),hint:()=>kode()[2],body:q=>daftar(q.petunjuk.map(PT)).replace('margin-bottom:8px','margin-bottom:0'),show:()=>kotak('? ? ?'),right:q=>{kotak([...q.asli].join(' '));const p=pintu;K.tween(1100,k=>{p.rotation.y=-1.9*k*k*(3-2*k);});},pos:()=>V(0,2.3,0.6),gap:2300,next:()=>wave(U,me)});
      p1(0);
    }
  },
  /* ---- clues ---- */
  {
    id:'det2',unit:'u37',no:101,says:jejak,
    title:{id:'Sidik Jari dan Jejak',en:'Fingerprints and Footprints'},color:CO,shade:SH,icon:'search',
    blurb:{id:'Di kantor detektif: cocokkan sidik jari dan jejak sepatu, lalu tarik kesimpulan dari bukti',en:'In the detective office: match fingerprints and shoe prints, then work out what the evidence tells you'},time:240,max:370,
    goal:{id:'Setiap sidik jari berbeda! Cocokkan sidik jari dan jejak sepatu, lalu tarik kesimpulan dari bukti yang ada.',
          en:'No two fingerprints are the same! Match the fingerprints and the shoe prints, then work out what the evidence tells you.'},
    how:{id:'Ketuk sidik jari yang sama · ketuk jejak yang cocok · pilih kesimpulan yang masuk akal · salah mengurangi 15 poin',en:'Tap the matching fingerprint · tap the matching footprint · choose the explanation that makes sense · a mistake costs 15 points'},
    build(G,R){
      const U=T.kantorDetektif(R),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Bu Guru: "Lihat ujung jarimu. Garis-garisnya hanya milikmu sendiri!"','Teacher: "Look at your fingertips. The lines on them belong only to you!"'));
      G.task('sidik',L('Cocokkan 4 sidik jari','Match 4 fingerprints'),4,20);
      G.task('jejak',L('Cocokkan 4 jejak sepatu','Match 4 shoe prints'),4,18);
      G.task('bukti',L('Baca 5 bukti','Read 5 pieces of evidence'),5,17);
      const card=U.card(''),{me}=orang(U),ps=pentas(U);
      const MS={},LS=detektif.sidik().map((q,n)=>{const ids=q.map((_,i)=>n+'abcd'[i]);q.forEach(([p,l],i)=>{MS[ids[i]]=g=>ubin(g,sidikG(p,l),0.92,1.16);});return {ids,c:sidikG(...q[0])};});
      const t1=tunjuk(U,G,card,{list:LS,model:MS,task:'sidik',color:CO,s:1.05,title:i=>L(`Sidik jari ${i+1} dari 4`,`Fingerprint ${i+1} of 4`),body:q=>foto(q.c,tl?96:92)+para(L('Mana yang sama persis dengan sidik jari ini?','Which one is exactly the same as this fingerprint?'),'margin:0;font-weight:900'),hint:()=>jejak()[0],next:()=>t2.show()});
      const cm=c=>kiri(c+' cm'),MJ={},NJ={},LJ=detektif.jejak().map((q,n)=>{const ids=q.map((_,i)=>n+'abcd'[i]);q.forEach(([p,c,k],i)=>{MJ[ids[i]]=g=>ubin(g,solG(p,k),0.6,1.3);NJ[ids[i]]=cm(c);});return {ids,c:solG(q[0][0],q[0][2]),cm:q[0][1]};});
      const t2=tunjuk(U,G,card,{list:LJ,model:MJ,nama:NJ,task:'jejak',color:CO,s:1.05,title:i=>L(`Jejak sepatu ${i+1} dari 4`,`Shoe print ${i+1} of 4`),body:q=>foto(q.c,tl?96:88)+para(L(`Panjang jejak ini ${cm(q.cm)}. Mana yang cocok?`,`This print is ${cm(q.cm)} long. Which one matches?`),'margin:0;font-weight:900'),hint:()=>jejak()[1],next:()=>q3.show()});
      const QB={jendela:[L('Lantai di bawah jendela basah dan jendelanya terbuka. Apa yang paling mungkin terjadi?','The floor under the window is wet and the window is open. What most likely happened?'),L('Air hujan masuk','Rain came in'),L('Lantainya berkeringat','The floor was sweating'),L('Lampunya terlalu terang','The lamp was too bright')],
        semut:[L('Semut berbaris menuju laci. Apa yang paling mungkin ada di dalamnya?','Ants are walking in a line to the drawer. What is most likely inside?'),L('Makanan manis','Something sweet to eat'),L('Kertas kosong','Empty paper'),L('Kunci besi','An iron key')],
        lumpur:[L('Ada jejak lumpur dari pintu masuk. Apa artinya?','There are muddy prints coming from the front door. What does this mean?'),L('Ada yang baru datang dari tanah basah','Someone has come in from wet ground'),L('Ada yang baru bangun tidur','Someone has just woken up'),L('Ada yang memakai sandal bersih','Someone is wearing clean sandals')],
        jam:[L('Jam ini menunjukkan pukul 3 sejak kemarin. Apa penyebab yang paling mungkin?','This clock has shown 3 o\'clock since yesterday. What is the most likely reason?'),L('Baterainya habis','The battery is empty'),L('Waktu sedang berhenti','Time is standing still'),L('Angkanya hilang','The numbers are missing')],
        teh:[L('Teh di meja masih mengepul. Apa artinya?','The tea on the table is still steaming. What does this mean?'),L('Tehnya baru saja dibuat','It has only just been made'),L('Tehnya dibuat kemarin','It was made yesterday'),L('Tehnya sudah beku','It is frozen')],
        debu:[L('Rak ini berdebu, tetapi ada satu tempat yang bersih. Apa artinya?','This shelf is dusty, but one spot is clean. What does this mean?'),L('Sebuah buku baru diambil dari sana','A book has just been taken from there'),L('Debunya takut pada buku','The dust is afraid of books'),L('Raknya masih baru','The shelf is new')],
        catatan:[L('Tulisan di kertas atas sudah disobek. Bagaimana membaca bekasnya di kertas bawah?','The page with the writing was torn off. How can you read the marks on the page below?'),L('Menggosoknya pelan dengan pensil','Rub it gently with a pencil'),L('Mencucinya dengan air','Wash it with water'),L('Menyobeknya kecil-kecil','Tear it into little pieces')],
        wol:[L('Benang wol terurai dan ada bulu halus di lantai. Apa yang paling mungkin terjadi?','The wool has come undone and there is soft fur on the floor. What most likely happened?'),L('Kucing bermain dengan benang','A cat played with the wool'),L('Benangnya berjalan sendiri','The wool walked by itself'),L('Angin merajut baju','The wind was knitting')]};
      const q3=quiz(U,G,card,{list:detektif.bukti().map(id=>({id,opsi:QB[id].slice(1)})),task:'bukti',title:i=>L(`Bukti ${i+1} dari 5`,`Evidence ${i+1} of 5`),hint:()=>jejak()[2],body:q=>para(QB[q.id][0],'margin:0'),show:q=>ps.tampil(BK[q.id]),pos:()=>V(0,2,0.6),next:()=>wave(U,me)});
      t1.show();
    }
  },
  /* ---- logic ---- */
  {
    id:'det3',unit:'u37',no:102,says:logis,
    title:{id:'Kasus Penuh Teka-teki',en:'The Case of Many Riddles'},color:CO,shade:SH,icon:'star',
    blurb:{id:'Di kantor detektif: temukan isi loker, susun urutan kejadian, dan uji kesimpulan',en:'In the detective office: find out what is in the lockers, put events in order and test conclusions'},time:270,max:385,
    goal:{id:'Ini kasus yang paling sulit! Temukan benda di loker, susun urutan kejadian, lalu uji apakah kesimpulannya pasti benar.',
          en:'This is the hardest case of all! Find things in the lockers, put the events in order, then test whether a conclusion must be true.'},
    how:{id:'Baca petunjuk lalu ketuk lokernya · ketuk kejadian secara berurutan · nilai kesimpulannya · salah mengurangi 15 poin',en:'Read the clues and tap the locker · tap the events in order · judge the conclusion · a mistake costs 15 points'},
    build(G,R){
      const U=T.kantorDetektif(R),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Pak Guru: "Jangan menebak. Pakai petunjuk, coret yang tidak mungkin!"','Teacher: "Do not guess. Use the clues and cross out what is impossible!"'));
      G.task('loker',L('Temukan isi 3 loker','Find 3 things in the lockers'),3,28);
      G.task('waktu',L('Susun 8 kejadian','Put 8 events in order'),8,9);
      G.task('kasus',L('Uji 4 kesimpulan','Test 4 conclusions'),4,20);
      const card=U.card(''),{me}=orang(U,'guruL'),ps=pentas(U),kp=simpan(U);
      const NW={merah:L('loker merah','red locker'),kuning:L('loker kuning','yellow locker'),biru:L('loker biru','blue locker'),hijau:L('loker hijau','green locker')},WM={merah:m.red,kuning:m.yellow,biru:m.blue,hijau:m.green};
      const NI={buku:L('buku','book'),bola:L('bola','ball'),payung:L('payung','umbrella'),kunci:L('kunci','key'),topi:L('topi','hat'),senter:L('senter','torch')};
      const PL=([j,a,b])=>j==='bukan'?L(`Di ${NW[b]} tidak ada ${NI[a]}.`,`The ${NW[b]} does not hold the ${NI[a]}.`):j==='ujung'?L(`Loker di salah satu ujung berisi ${NI[a]}.`,`One of the lockers at the ends holds the ${NI[a]}.`):j==='kanan'?L(`Tepat di sebelah kanan ${NI[a]} ada ${NI[b]}.`,`Just to the right of the ${NI[a]} is the ${NI[b]}.`):L(`Tepat di sebelah ${NW[b]} ada ${NI[a]}.`,`Right next to the ${NW[b]} is the ${NI[a]}.`);
      const LK=detektif.loker();
      const p1=n=>{if(n===3){p2(0);return;}const q=LK[n],N=q.warna.length,dx=tl?(N>3?1.12:1.35):1.55;let live=true;card.title(L(`Loker rahasia ${n+1} dari 3`,`Secret lockers ${n+1} of 3`));card.set(daftar(q.petunjuk.map(PL))+para(L(`Di loker mana ada ${NI[q.cari]}?`,`Which locker holds the ${NI[q.cari]}?`),'margin:0;font-weight:900'));card.fold(false);
        q.warna.forEach((w,i)=>{const x=(i-(N-1)/2)*dx,z=tl?0.9:0.7,g=kp.keep(put(U,new THREE.Group(),x,0,z)),mt=WM[w],W=tl?1.0:1.2,H=1.5;const o=grp(g);box(W,H,0.05,mt,o,[0,H/2+0.05,-0.38]);for(const s of [-1,1]){box(0.05,H,0.8,mt,o,[s*(W/2-0.025),H/2+0.05,0]);box(W,0.05,0.8,mt,o,[0,s>0?H+0.05:0.05,0]);}box(W-0.1,H-0.08,0.02,m.dark,o,[0,H/2+0.05,-0.34],null,false);
          const p=grp(o,-W/2+0.03,H/2+0.05,0.4);const f=grp(p,W/2-0.03,0,0);box(W-0.04,H-0.04,0.06,mt,f);for(let k=0;k<3;k++)box(W*0.5,0.03,0.02,m.dark,f,[0,0.5-k*0.1,0.035],null,false);part(ball(0.055),m.white,f,[W/2-0.16,-0.05,0.05]);teks(f,String(i+1),0.5,0.5,[0,-0.32,0.036],null,w==='kuning'?'#17202b':'#ffffff');
          touch(g,[W,H,1.0],[0,H/2,0]);const tg=kp.keep(U.tag(grp(g,0,0,0.75),NW[w],{dy:0.0,below:true,color:CO}));
          g.userData.tap=()=>{if(!G.running||!live)return;const v=V(x,2.1,z);if(q.isi[i]!==q.cari){U.wrong(G,15,v);G.say(logis()[0]);U.hop(g,0.08,240);return;}live=false;const h=grp(o,0,0.12,0.05);IS[q.cari](h);h.scale.setScalar(tl?0.85:1);tg.el.style.setProperty('--c','#2f9e5b');K.tween(800,k=>{p.rotation.y=-2.0*k*k*(3-2*k);});K.sfx('pick');G.done('loker',v);U.after(2300,()=>{kp.clear();p1(n+1);});};});};
      const NK={telepon:L('Telepon berdering','Phone call'),lampu:L('Lampu padam','Lights out'),pintu:L('Pintu diketuk','Knock on the door'),hujan:L('Hujan turun','Rain'),surat:L('Surat datang','Letter'),lonceng:L('Lonceng berbunyi','Bell')};
      const kt=t=>'“'+t+'”',PW=([j,a,b])=>j==='dulu'?L(`${kt(NK[a])} lebih dulu dari ${kt(NK[b])}.`,`${kt(NK[a])} came before ${kt(NK[b])}.`):j==='tepat'?L(`Tepat setelah ${kt(NK[a])} adalah ${kt(NK[b])}.`,`Straight after ${kt(NK[a])} came ${kt(NK[b])}.`):j==='akhir'?L(`${kt(NK[a])} terjadi paling akhir.`,`${kt(NK[a])} came last.`):L(`${kt(NK[a])} bukan yang pertama.`,`${kt(NK[a])} was not the first.`);
      const WT=detektif.waktu(),p2=n=>{if(n===2){q3.show();return;}const q=WT[n];card.title(L(`Urutan kejadian ${n+1} dari 2`,`What happened when? ${n+1} of 2`));card.set(daftar(q.petunjuk.map(PW))+para(L('Ketuk kejadian dari yang paling awal.','Tap the events, starting with the earliest.'),'margin:0;font-weight:900'));card.fold(false);urut(U,G,{ids:q.urut,nama:NK,model:KJ,task:'waktu',color:CO,s:0.9,hint:()=>logis()[1],next:()=>p2(n+1)});};
      const JW=[L('Pasti benar','True for sure'),L('Pasti salah','False for sure'),L('Belum tentu','We cannot know')];
      const QK={emas:['emas',L('Semua kunci di peti ini emas. Kunci ini diambil dari peti.','All the keys in this chest are gold. This key was taken from the chest.'),L('Jadi, kunci ini emas.','So this key is gold.')],emasbalik:['emas',L('Semua kunci di peti ini emas. Aku menemukan kunci emas di jalan.','All the keys in this chest are gold. I found a gold key in the street.'),L('Jadi, kunci itu dari peti ini.','So that key comes from this chest.')],
        kering:['hujan',L('Kalau hujan turun, jalan ini selalu basah. Hari ini jalannya kering.','When it rains, this road always gets wet. Today the road is dry.'),L('Jadi, tadi hujan turun.','So it has been raining.')],basah:['hujan',L('Kalau hujan turun, jalan ini selalu basah. Hari ini jalannya basah.','When it rains, this road always gets wet. Today the road is wet.'),L('Jadi, tadi hujan turun.','So it has been raining.')],
        kucing:['kucing',L('Kucing itu hanya bisa berada di dapur atau di kebun. Ia tidak ada di dapur.','The cat can only be in the kitchen or in the garden. It is not in the kitchen.'),L('Jadi, kucing itu ada di kebun.','So the cat is in the garden.')],hari:['hari',L('Hari ini bukan hari Sabtu dan bukan hari Minggu.','Today is not Saturday and not Sunday.'),L('Jadi, hari ini hari Senin.','So today is Monday.')],
        laci:['laci',L('Semua laci di lemari ini terkunci. Laci biru ada di lemari ini.','All the drawers in this cabinet are locked. The blue drawer is in this cabinet.'),L('Jadi, laci biru tidak terkunci.','So the blue drawer is not locked.')],surat:['surat',L('Surat datang sebelum telepon berdering. Telepon berdering sebelum lampu padam.','The letter came before the phone rang. The phone rang before the lights went out.'),L('Jadi, surat datang sebelum lampu padam.','So the letter came before the lights went out.')],
        rak:['rak',L('Beberapa buku di rak ini merah. Aku mengambil satu buku tanpa melihat.','Some of the books on this shelf are red. I take one book without looking.'),L('Jadi, bukuku merah.','So my book is red.')],berat:['berat',L('Kotak lebih berat dari tas. Tas lebih berat dari buku.','The box is heavier than the bag. The bag is heavier than the book.'),L('Jadi, buku lebih berat dari kotak.','So the book is heavier than the box.')]};
      const q3=quiz(U,G,card,{list:detektif.kasus().map(q=>({id:q.id,opsi:q.opsi.map(x=>JW[x])})),task:'kasus',basis:28,title:i=>L(`Uji kesimpulan ${i+1} dari 4`,`Test the conclusion ${i+1} of 4`),hint:()=>logis()[2],body:q=>para(QK[q.id][1])+para(QK[q.id][2],'margin:0;font-weight:900'),show:q=>ps.tampil(KS[QK[q.id][0]]),pos:()=>V(0,2,0.6),next:()=>wave(U,me)});
      p1(0);
    }
  }]
});
})();
