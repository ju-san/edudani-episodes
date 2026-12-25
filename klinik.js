/* Episode pack: Unit "Klinik Hewan" (kli1-kli3): being kind to animals, tools and the scale; temperature, food and heartbeats; appointments, cages and kinds of animals.
   Needs tempat.js to tempat5.js (klinik) and hewan.js (the animals, they have no faces) before it in index.json. No child gives medicine here: that is what the vet does.
   Everything is picked at random by K.klinik, plain data without 3D, checked by test/klinik.mjs. */
(function(){
const rnd=n=>Math.floor(Math.random()*n);
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};
const lain=(b,s)=>shuffle([...new Set(s)].filter(x=>x!==b&&(typeof x!=='number'||x>0))).slice(0,2);

const klinik={
  AMAN:['mogok','kenal','tangan','makan','burung','panas','vaksin'],aman:()=>shuffle(klinik.AMAN).slice(0,4), // the first answer is right
  ALAT:['stetoskop','termometer','timbangan','perban','sisir','corong'],
  alat:()=>shuffle(klinik.ALAT).slice(0,4).map(id=>({id,ids:[id,...shuffle(klinik.ALAT.filter(x=>x!==id)).slice(0,2)]})),
  // weights in tenths of a kilogram. gendong: with and without the basket; naik: last month and now; total: n kittens; banding: three weights in hundredths
  timbang(){return shuffle(['gendong','naik','total','banding']).map(j=>{
    if(j==='banding'){const k=2+rnd(4),d=3+rnd(5),p=[k*100+d*10,k*100+d,k*100+(d-1)*10+5+rnd(5)];return {j,opsi:p};}
    const b=j==='gendong'?11+rnd(18):j==='naik'?18+rnd(25):6+rnd(9),d=j==='gendong'?21+rnd(30):3+rnd(9),n=3+rnd(3),x=j==='total'?n*b:d;
    return {j,a:b+d,b,n,opsi:[x,...lain(x,j==='total'?[x+b,x-b,x+10,n*10+b]:j==='gendong'?[d+10,d-10,b+b+d,d+1]:[d+10,d+1,d-1,b+b+d])]};});},
  // normal temperatures in tenths of a degree
  SUHU:{kucing:[381,392],kelinci:[386,401],ayam:[406,417],sapi:[380,393],domba:[383,399]},
  suhu(){const h=shuffle(Object.keys(klinik.SUHU)).slice(0,4),s=shuffle(['tinggi','rendah','normal',['tinggi','rendah','normal'][rnd(3)]]);
    return h.map((id,i)=>{const [a,b]=klinik.SUHU[id],k=s[i],t=k==='normal'?a+1+rnd(b-a-1):k==='tinggi'?b+2+rnd(9):a-2-rnd(9);return {id,a,b,t,opsi:[k,...shuffle(['normal','tinggi','rendah'].filter(x=>x!==k))]};});},
  // food: w kilograms of animal, g grams for each of them a day; dua: the food of the day in two equal meals
  SENDOK:[100,50,10],
  takar(){const w=shuffle([3,4,5,6]);return [{w:w[0],g:50},{w:w[1],g:40+10*rnd(4)},{w:w[2],g:[40,60][rnd(2)],dua:1}].map(q=>({...q,t:q.w*q.g/(q.dua?2:1)}));},
  // heartbeats in 15 seconds
  DETAK:{kuda:[8,11],sapi:[13,19],kucing:[38,52],kelinci:[52,66]},
  detak(){const n=id=>{const [a,b]=klinik.DETAK[id];return a+rnd(b-a+1);},h=shuffle(['kuda','sapi','kucing','kelinci']);
    return shuffle(['menit','setengah','sepuluh','banding']).map((j,i)=>{const id=h[i];
      if(j==='banding'){const [x,y]=shuffle(['kucing','kelinci']),a=n(x);let b;do b=2*n(y)+rnd(2);while(Math.abs(b-2*a)<8||b<=a);return {j,id:x,id2:y,a,b,opsi:2*a>b?[x,y,'sama']:[y,x,'sama']};}
      const [d,k]={menit:[15,4],setengah:[30,2],sepuluh:[10,6]}[j],a=j==='menit'?n(id):j==='setengah'?2*n(id):Math.round(n(id)*2/3),x=a*k;return {j,id,a,d,k,opsi:[x,...lain(x,[a*(k===2?4:2),a+d,x+10,x-10,a*(k===4?6:4)])]};});},
  // the appointments of one morning: start and length in minutes, with a break somewhere
  jam:x=>String(Math.floor(x/60)).padStart(2,'0')+':'+String(x%60).padStart(2,'0'),
  jadwal(){const h=shuffle(['kucing','kelinci','ayam','sapi','domba']).slice(0,4),l=shuffle([15,20,25,30,35,40]).slice(0,4),z=rnd(3),j0=[];let t=8*60+5*rnd(5);const baris=h.map((id,i)=>{const b={id,b:t,l:l[i]};t+=l[i]+(i===z?10+5*rnd(4):0);if(i===z)j0.push(t-b.b-l[i]);return b;});
    const p=rnd(4),q=(p+1+rnd(3))%4,s=baris.slice().sort((a,b)=>b.l-a.l),telat=5+5*rnd(2),tg=3+rnd(10),mg=1+rnd(2),x=baris[p].b+baris[p].l,y=baris[q].b+baris[q].l+telat;
    return {baris,z,list:[{j:'selesai',id:h[p],opsi:[x,...lain(x,[x+10,x-5,x+5,baris[p].b])]},{j:'lama',opsi:[s[0].id,s[1].id,s[3].id]},{j:'jeda',id:h[z],id2:h[z+1],opsi:[j0[0],...lain(j0[0],[j0[0]+5,j0[0]+10,j0[0]-5,baris[z].l])]},{j:'telat',id:h[q],telat,opsi:[y,...lain(y,[y-telat,y+telat,y+10,y-10])]},{j:'kontrol',tg,mg,opsi:[tg+7*mg,...lain(tg+7*mg,[tg+mg,tg+7*mg+1,tg+7*mg-1,tg+5*mg])]}]};},
  /* four cages in a row, one animal in each: p[cage]=animal. Clues: kiri/kanan (at that end), sebelah (a just to the right of b), jauh (not next to each other), bukan (not in cage n) */
  PENGHUNI:['kucing','kelinci','ayam','bebek','penyu'],
  cocok(p,c){const i=p.indexOf(c.a),k=p.indexOf(c.b);return c.j==='kiri'?i===0:c.j==='kanan'?i===3:c.j==='sebelah'?i===k+1:c.j==='jauh'?Math.abs(i-k)>1:i!==c.n-1;},
  susunan(h){const o=[];(function go(p){if(p.length===4){o.push(p);return;}for(const x of h)if(!p.includes(x))go([...p,x]);})([]);return o;},
  kandang(){return [3,3,4].map((mx,no)=>{for(;;){const h=shuffle(klinik.PENGHUNI).slice(0,4),p=shuffle(h),semua=klinik.susunan(h),c=[];let sisa=semua;
      const buat=()=>{const [a,b]=shuffle(h),j=shuffle(no?['sebelah','jauh','bukan','jauh']:['kiri','kanan','sebelah','jauh'])[0];return j==='bukan'?{j,a,n:1+rnd(4)}:j==='kiri'||j==='kanan'?{j,a}:{j,a,b};};
      for(let i=0;i<60&&sisa.length>1&&c.length<mx;i++){const x=buat();if(!klinik.cocok(p,x))continue;const s=sisa.filter(q=>klinik.cocok(q,x));if(s.length===sisa.length)continue;sisa=s;c.push(x);}
      if(sisa.length===1&&c.length===mx)return {h:shuffle(h),p,c};}});},
  // --- kinds of animals ---
  GOL:{kucing:'mamalia',sapi:'mamalia',paus:'mamalia',ayam:'burung',pinguin:'burung',bebek:'burung',penyu:'reptil',ular:'reptil',kadal:'reptil',katak:'amfibi',ikan:'ikan',hiu:'ikan'},JENIS:['mamalia','burung','reptil','amfibi','ikan'],
  // a wrong answer that looks right comes first
  MIRIP:{paus:'ikan',pinguin:'mamalia',penyu:'amfibi',katak:'reptil',kadal:'amfibi'},
  golongan(){const by=g=>shuffle(Object.keys(klinik.GOL).filter(x=>klinik.GOL[x]===g))[0];return shuffle([...klinik.JENIS.map(by)]).map(id=>{const g=klinik.GOL[id],m=klinik.MIRIP[id],s=shuffle(klinik.JENIS.filter(x=>x!==g&&x!==m));return {id,opsi:[g,...(m?[m,s[0]]:s.slice(0,2))]};});}
};
K.klinik=klinik;
if(!K.kit||!K.tempat||!K.tempat.klinik)return; // plain data only (tests)

const {m,PI,V}=K.kit,L=K.kit.L||((id)=>id),T=K.tempat,{box,part,ell,lathe,M}=K,X=T.mat,H=K.modelHewan||{};
const {put,grp,wave,para,big,cyl,ball,cone,quiz,tunjuk,touch,panggung,simpan,gone}=T.alat,{tall,glow,ring,keliling,batang,tabung,tulis,orang,pentas}=T.alat2;
const CO='#14776c',SH='#0c5049',dua=THREE.DoubleSide;
const steelD=M(0x8f9aa4,{rough:0.45}),besi=M(0x5f6871),teal2=M(0x2f8f86),krem=M(0xf4e6cc),wolM=M(0xfaf5ea),kudaM=M(0x9a6238),surai=M(0x4a2d1c),pakanM=M(0xb5793f),kacaD=M(0x33424f),airM=M(0x6cc4ea,{opacity:0.75});
const kiri=t=>'\u2066'+t+'\u2069',jam=x=>kiri(klinik.jam(x)),dec=(x,n=1)=>(x/10**n).toFixed(n).replace('.',K.lang==='id'?',':'.');
const teks=(g,t,w,h,p,rot,c='#17202b')=>{const o=tulis(t,w,h,c);o.position.set(...p);if(rot)o.rotation.set(...rot);g.add(o);return o;};

/* ---------- animals (hewan.js has most of them; the sheep and the horse are the ones of desa.js) ---------- */
const kaki4=(g,mt,x1,x2,z,h,r)=>{for(const x of [x1,x2])for(const s of [-1,1])part(cyl(r,h,r*0.9,14),mt,g,[x,h/2,s*z]);};
const HK={
  domba(g){kaki4(g,m.dark,-0.22,0.22,0.13,0.36,0.05);part(ell(0.42,0.3,0.27),wolM,g,[0,0.58,0]);for(let i=0;i<22;i++){const y=1-2*(i+0.5)/22,r=Math.sqrt(1-y*y),a=i*2.4;part(ball(0.11,12,10),wolM,g,[Math.cos(a)*r*0.38,0.58+y*0.26,Math.sin(a)*r*0.24]);}part(ell(0.15,0.13,0.11),m.dark,g,[0.5,0.76,0],[0,0,-0.35]);part(ball(0.13,14,10),wolM,g,[0.4,0.9,0]);for(const s of [-1,1])part(ell(0.04,0.03,0.09),m.dark,g,[0.43,0.8,s*0.16],[s*0.4,0,0]);},
  kuda(g){part(ell(0.46,0.24,0.2),kudaM,g,[-0.05,0.72,0]);for(const [x,s] of [[-0.35,-1],[-0.35,1],[0.24,-1],[0.24,1]]){part(cyl(0.065,0.55,0.045,14),kudaM,g,[x,0.35,s*0.12]);part(cyl(0.055,0.09,0.06,14),surai,g,[x,0.045,s*0.12]);}batang(g,[0.28,0.8,0],[0.52,1.18,0],0.13,kudaM,0.09);part(ell(0.22,0.095,0.09),kudaM,g,[0.65,1.16,0],[0,0,-0.5]);for(const s of [-1,1])part(cone(0.04,0.12,8),kudaM,g,[0.52,1.33,s*0.06]);for(let i=0;i<7;i++)part(ell(0.07,0.09,0.04),surai,g,[0.43-i*0.045,1.25-i*0.07,0]);tabung(g,[[-0.48,0.8,0],[-0.62,0.75,0],[-0.66,0.5,0],[-0.6,0.28,0]],0.055,surai,false,20);}
};
const hw=(g,id,p=[0,0,0],s=1,ry=0)=>{const o=grp(g,...p,ry);(HK[id]||H[id]||(()=>{}))(o);o.scale.setScalar(s);return o;};
const NH=()=>({kucing:L('Kucing','Cat'),kelinci:L('Kelinci','Rabbit'),ayam:L('Ayam betina','Hen'),bebek:L('Bebek','Duck'),penyu:L('Penyu','Sea turtle'),sapi:L('Sapi','Cow'),domba:L('Domba','Sheep'),kuda:L('Kuda','Horse')});
const keranjang=(g,p=[0,0,0],s=1)=>{const o=grp(g,...p);o.scale.setScalar(s);part(lathe([[0,0],[0.42,0],[0.54,0.32],[0.5,0.32],[0.39,0.04],[0,0.04]],34),m.wood,o).material.side=dua;for(const y of [0.1,0.2,0.3])ring(o,0.43+y*0.33,0.018,m.woodD,[0,y,0],[PI/2,0,0]);ring(o,0.5,0.025,m.woodD,[0,0.3,0],null,PI);return o;};
const timbangan=(g,t,p=[0,0,0],s=1)=>{const o=grp(g,...p);o.scale.setScalar(s);box(1.25,0.14,0.8,teal2,o,[0,0.1,0]);box(1.12,0.05,0.7,X.steel,o,[0,0.2,0]);for(const x of [-0.5,0.5])for(const z of [-0.3,0.3])part(cyl(0.05,0.05),m.dark,o,[x,0.03,z]);const d=grp(o,0,0.06,0.5);d.rotation.x=-0.75;box(0.95,0.32,0.06,m.white,d,[0,0.06,0]);box(0.86,0.24,0.02,kacaD,d,[0,0.06,0.035],null,false);teks(d,t,0.8,0.22,[0,0.06,0.05],null,'#8fe3a6');return o;};
const hati=(g,s=1,mt=m.red)=>{const h=new THREE.Shape();h.moveTo(0,-0.42);h.bezierCurveTo(-0.55,-0.02,-0.5,0.42,-0.2,0.42);h.bezierCurveTo(-0.06,0.42,0,0.3,0,0.22);h.bezierCurveTo(0,0.3,0.06,0.42,0.2,0.42);h.bezierCurveTo(0.5,0.42,0.55,-0.02,0,-0.42);const o=part(new THREE.ExtrudeGeometry(h,{depth:0.12,bevelEnabled:true,bevelSize:0.04,bevelThickness:0.04,bevelSegments:3,curveSegments:20}),mt,g,[0,0,-0.06]);o.scale.setScalar(s);return o;};

/* ---------- being kind ---------- */
const mangkuk=(g,p,mt,isi)=>{const o=grp(g,...p);part(lathe([[0,0],[0.2,0],[0.26,0.13],[0.23,0.13],[0.17,0.03],[0,0.03]],28),mt,o).material.side=dua;if(isi)part(cyl(0.21,0.02),isi,o,[0,0.1,0],null,false);return o;};
const AM={
  mogok(g){hw(g,'kucing',[-0.12,0,-0.05],0.95,0.2);const o=mangkuk(g,[0.62,0,0.3],m.blue);for(let i=0;i<9;i++)part(ball(0.045,10,8),pakanM,o,[Math.sin(i*2.4)*0.03*i**0.5*1.6,0.12+(i<4?0.04:0),Math.cos(i*2.4)*0.03*i**0.5*1.6],null,false);},
  kenal(g){hw(g,'kucing',[0.15,0,0],0.95,0.1);for(const [x,z] of [[-0.75,0.25],[-0.5,0.42]]){const a=grp(g,x,0.05,z,-0.2);box(0.2,0.02,0.08,m.green,a,null,null,false);part(cone(0.09,0.13,3),m.green,a,[0.15,0,0],[0,0,-PI/2],false).scale.z=0.3;}},
  tangan(g){box(0.8,0.5,0.5,m.white,g,[0,0.25,0]);box(0.62,0.05,0.36,X.steel,g,[0,0.51,0.03]);tabung(g,[[0,0.5,-0.18],[0,0.85,-0.18],[0,0.9,-0.02],[0,0.78,0.06]],0.035,m.metal,false,20);part(cyl(0.03,0.24),X.water,g,[0,0.65,0.06],null,false);box(0.17,0.07,0.11,m.pink,g,[0.32,0.55,0.1]);for(const [x,y,r] of [[0.2,0.62,0.05],[0.28,0.7,0.035],[-0.18,0.6,0.045]])part(ball(r,10,8),airM,g,[x,y,0.12],null,false);hw(g,'kelinci',[-0.72,0,0.35],0.6,0.4);},
  makan(g){hw(g,'kucing',[-0.25,0,0],0.95,0);const o=mangkuk(g,[0.56,0,0],m.red);for(let i=0;i<8;i++)part(ball(0.05,10,8),pakanM,o,[Math.sin(i*2.4)*0.12,0.12,Math.cos(i*2.4)*0.12],null,false);},
  burung(g){part(cyl(0.6,0.03),M(0x9bcf73),g,[0,0.02,0]);const b=grp(g,-0.05,0.02,0.1,0.3);part(ell(0.24,0.18,0.17),m.blue,b,[0,0.2,0]);part(ball(0.13),m.blue,b,[0.2,0.38,0]);part(cone(0.035,0.1,10),m.orange,b,[0.35,0.37,0],[0,0,-PI/2]);part(ell(0.2,0.1,0.03),M(0x2c62ab),b,[-0.05,0.17,0.19],[0.5,0,-0.45]);part(ell(0.13,0.04,0.07),M(0x2c62ab),b,[-0.3,0.2,0]);for(const [x,z] of [[-0.45,0.3],[0.42,-0.25],[0.4,0.32]])part(ell(0.1,0.02,0.05),m.leaf,g,[x,0.04,z],[0,x*4,0],false);},
  panas(g){part(ball(0.2),glow(0xffd24a),g,[0.62,1.2,-0.3],null,false);keliling(8,a=>batang(g,[0.62+Math.sin(a)*0.26,1.2+Math.cos(a)*0.26,-0.3],[0.62+Math.sin(a)*0.36,1.2+Math.cos(a)*0.36,-0.3],0.016,glow(0xffd24a)));box(1.0,0.05,0.7,X.banana,g,[-0.1,0.03,0]);for(let i=0;i<7;i++)box(0.02,0.62,0.02,steelD,g,[-0.58+i*0.16,0.34,0.34],null,false);for(const y of [0.04,0.66])box(1.0,0.03,0.03,steelD,g,[-0.1,y,0.34],null,false);for(let i=0;i<7;i++)box(0.02,0.62,0.02,steelD,g,[-0.58+i*0.16,0.34,-0.34],null,false);box(1.0,0.03,0.7,steelD,g,[-0.1,0.68,0]);hw(g,'kelinci',[-0.12,0.05,0],0.62,0.2);},
  vaksin(g){hw(g,'kelinci',[-0.42,0,0.05],0.85,0.3);const o=new THREE.Shape();o.moveTo(0,-0.45);o.quadraticCurveTo(-0.4,-0.2,-0.36,0.28);o.quadraticCurveTo(-0.15,0.3,0,0.42);o.quadraticCurveTo(0.15,0.3,0.36,0.28);o.quadraticCurveTo(0.4,-0.2,0,-0.45);const p=part(new THREE.ExtrudeGeometry(o,{depth:0.08,bevelEnabled:true,bevelSize:0.02,bevelThickness:0.02,bevelSegments:2}),teal2,g,[0.42,0.62,0]);p.rotation.y=-0.15;box(0.3,0.09,0.02,m.white,g,[0.42,0.64,0.12],[0,-0.15,0],false);box(0.09,0.3,0.02,m.white,g,[0.42,0.64,0.12],[0,-0.15,0],false);}
};
const AL={
  stetoskop(g){tabung(g,[[-0.24,1.05,0],[-0.3,0.75,0.02],[-0.1,0.5,0.06],[0,0.42,0.08]],0.032,teal2,false,24);tabung(g,[[0.24,1.05,0],[0.3,0.75,0.02],[0.1,0.5,0.06],[0,0.42,0.08]],0.032,teal2,false,24);tabung(g,[[0,0.42,0.08],[0.05,0.2,0.16],[0.3,0.1,0.25],[0.42,0.12,0.2]],0.035,teal2,false,24);for(const s of [-1,1])part(ball(0.05),m.dark,g,[s*0.24,1.08,0]);part(cyl(0.16,0.07),X.steel,g,[0.45,0.13,0.2],[0.3,0,0]);part(cyl(0.12,0.02),m.white,g,[0.45,0.17,0.21],[0.3,0,0],false);},
  termometer(g){const o=grp(g,0,0.62,0);o.rotation.z=0.5;box(0.2,0.78,0.09,m.white,o,[0,0.1,0]);box(0.13,0.26,0.02,kacaD,o,[0,0.26,0.05],null,false);teks(o,'38',0.13,0.1,[0,0.26,0.063],null,'#8fe3a6');part(cyl(0.035,0.12),m.blue,o,[0,-0.02,0.05],[PI/2,0,0]);part(cyl(0.05,0.32,0.03,16),teal2,o,[0,-0.42,0]);part(ball(0.035),X.steel,o,[0,-0.6,0]);},
  timbangan(g){timbangan(g,'0.0',[0,0,-0.05],0.92);},
  perban(g){part(cyl(0.26,0.36),m.white,g,[-0.15,0.27,0],[0,0,PI/2]);part(cyl(0.09,0.37),krem,g,[-0.15,0.27,0],[0,0,PI/2]);box(0.35,0.015,0.62,m.white,g,[-0.15,0.02,0.32]);for(const s of [-0.6,0.6]){const o=grp(g,0.38,0.35,0.05);o.rotation.z=s;box(0.6,0.15,0.03,M(0xe8b98a),o);box(0.17,0.12,0.035,krem,o,null,null,false);}},
  sisir(g){const o=grp(g,0,0.5,0);o.rotation.z=0.45;box(0.72,0.14,0.1,m.purple,o,[0,0.1,0]);for(let i=0;i<10;i++)box(0.025,0.28,0.05,m.purple,o,[-0.32+i*0.071,-0.1,0],null,false);batang(o,[0.36,0.1,0],[0.72,0.1,0],0.055,m.purple);for(const [x,z] of [[-0.3,0.2],[0.05,0.32],[0.3,0.12]])part(ell(0.13,0.02,0.05),m.cat,g,[x,0.03,z],[0,x*4,0],false);},
  corong(g){const o=part(new THREE.CylinderGeometry(0.44,0.2,0.42,34,1,true),M(0xe5f3f8,{opacity:0.8}),g,[0,0.62,0],null,false);o.material.side=dua;ring(g,0.44,0.022,m.blue,[0,0.83,0],[PI/2,0,0]);ring(g,0.2,0.03,m.blue,[0,0.41,0],[PI/2,0,0]);part(cyl(0.2,0.36,0.24),m.wood,g,[0,0.2,0]);}
};

const rawat=()=>[L('Belum tepat. Bayangkan kamu menjadi hewan itu. Apa yang membuatmu merasa aman?','Not quite. Imagine you are that animal. What would make you feel safe?'),L('Belum tepat. Apa yang ingin diketahui atau dikerjakan dokter?','Not quite. What does the vet want to find out or do?'),L('Belum tepat. Luruskan komanya, lalu hitung sekali lagi.','Not quite. Line up the decimal points and work it out again.')];
const periksa=()=>[L('Belum tepat. Bandingkan angkanya dengan suhu normal hewan itu.','Not quite. Compare the number with the normal temperature of that animal.'),L('Makanannya akan terlalu banyak. Pakai takaran yang lebih kecil.','That would be too much food. Use a smaller scoop.'),L('Belum tepat. Ada berapa bagian waktu itu dalam 60 detik?','Not quite. How many times does that length of time fit into 60 seconds?')];
const atur=()=>[L('Belum tepat. Baca lagi jam mulai dan lamanya di papan.','Not quite. Read the starting time and the length on the board again.'),L('Hewan itu belum cocok di sana. Baca lagi semua petunjuknya.','That animal does not fit there. Read all the clues again.'),L('Belum tepat. Perhatikan kulitnya dan caranya bernapas.','Not quite. Look at its skin and at how it breathes.')];

K.addPack({
  units:[{id:'u42',premium:true,title:{id:'Klinik Hewan',en:'Animal Clinic'},color:CO,shade:SH}],
  episodes:[
  /* ---- the first day ---- */
  {
    id:'kli1',unit:'u42',no:115,says:rawat,
    title:{id:'Sahabat Hewan',en:'A Friend to Animals'},color:CO,shade:SH,icon:'star',
    blurb:{id:'Di klinik hewan: sayangi hewan dengan benar, kenali alat dokter, dan baca timbangan',en:'At the animal clinic: be kind to animals in the right way, get to know the vet\'s tools and read the scale'},time:240,max:365,
    goal:{id:'Selamat datang di klinik hewan! Pilih cara yang baik memperlakukan hewan, siapkan alat dokter, lalu hitung berat pasiennya.',
          en:'Welcome to the animal clinic! Choose the kind way to treat animals, get the vet\'s tools ready, then work out how much the patients weigh.'},
    how:{id:'Pilih yang paling baik untuk hewannya · ketuk alat yang tepat · hitung beratnya · salah mengurangi 15 poin',en:'Choose what is best for the animal · tap the right tool · work out the weight · a mistake costs 15 points'},
    build(G,R){
      const U=T.klinik(R),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Bu Guru: "Hewan tidak bisa bicara, jadi kita perhatikan tingkahnya dengan sabar."','Teacher: "Animals cannot talk, so we watch patiently how they behave."'));
      G.task('aman',L('Jawab 4 soal merawat hewan','Answer 4 animal care questions'),4,18);
      G.task('alat',L('Pilih 4 alat dokter','Choose 4 vet tools'),4,18);
      G.task('timbang',L('Timbang 4 kali','Weigh 4 times'),4,20);
      const card=U.card(''),{me}=orang(U),ps=pentas(U);
      const QA={mogok:[L('Seharian ini kucingmu tidak mau makan dan tampak lemas. Apa yang kamu lakukan?','Your cat has not eaten all day and looks weak. What do you do?'),L('Mengajak orang tua ke dokter hewan','Ask your parents to go to the vet'),L('Memaksanya makan','Force it to eat'),L('Memberinya obatmu','Give it your own medicine')],
        kenal:[L('Kamu bertemu kucing milik tetangga. Bagaimana cara menyapanya?','You meet the neighbours\' cat. How do you greet it?'),L('Minta izin, lalu dekati pelan-pelan','Ask first, then come closer slowly'),L('Langsung memeluknya','Hug it right away'),L('Menarik ekornya','Pull its tail')],
        tangan:[L('Kamu selesai bermain dengan kelinci. Apa yang kamu lakukan?','You have finished playing with the rabbit. What do you do?'),L('Mencuci tangan dengan sabun','Wash your hands with soap'),L('Langsung makan kue','Eat a cake right away'),L('Mengusap wajah','Rub your face')],
        makan:[L('Kucing sedang makan. Apa yang sebaiknya kamu lakukan?','The cat is eating. What should you do?'),L('Membiarkannya makan dengan tenang','Let it eat in peace'),L('Mengambil mangkuknya','Take its bowl away'),L('Menggendongnya','Pick it up')],
        burung:[L('Ada burung terluka di halaman. Apa yang kamu lakukan?','There is an injured bird in the yard. What do you do?'),L('Memberi tahu orang dewasa','Tell a grown-up'),L('Melemparnya supaya terbang','Throw it so that it flies'),L('Membiarkannya saja','Just leave it there')],
        panas:[L('Siang ini panas sekali. Apa yang paling dibutuhkan kelinci di kandang?','It is very hot today. What does the rabbit in its hutch need most?'),L('Tempat teduh dan air minum','Shade and drinking water'),L('Selimut tebal','A thick blanket'),L('Lampu yang terang','A bright lamp')],
        vaksin:[L('Mengapa dokter memberi vaksin kepada hewan yang sehat?','Why does the vet vaccinate a healthy animal?'),L('Untuk melindunginya dari penyakit','To protect it from diseases'),L('Supaya ia cepat besar','To make it grow faster'),L('Supaya ia tidak lapar','So that it is not hungry')]};
      const q1=quiz(U,G,card,{list:klinik.aman().map(id=>({id,opsi:QA[id].slice(1)})),task:'aman',title:i=>L(`Merawat hewan ${i+1} dari 4`,`Caring for animals ${i+1} of 4`),hint:()=>rawat()[0],body:q=>para(QA[q.id][0],'margin:0'),show:q=>ps.tampil(AM[q.id]),pos:()=>V(0,2,0.6),next:()=>{ps.hapus();t2.show();}});
      const NA={stetoskop:L('Stetoskop','Stethoscope'),termometer:L('Termometer','Thermometer'),timbangan:L('Timbangan','Scale'),perban:L('Perban','Bandage'),sisir:L('Sisir bulu','Grooming comb'),corong:L('Corong leher','Cone collar')};
      const QT={stetoskop:L('Dokter ingin mendengar detak jantung kucing. Alat apa yang dipakai?','The vet wants to hear the cat\'s heartbeat. Which tool is it?'),termometer:L('Badan kelinci terasa hangat. Alat apa yang mengukur suhunya?','The rabbit feels warm. Which tool measures its temperature?'),timbangan:L('Dokter ingin tahu apakah anak kucing bertambah berat. Alat apa yang dipakai?','The vet wants to know if the kitten is getting heavier. Which tool is it?'),perban:L('Kaki domba tergores dan sudah dibersihkan. Apa yang menutup lukanya?','The sheep has a scratch on its leg and it is clean now. What covers it?'),sisir:L('Bulu kucing kusut dan banyak yang rontok. Alat apa yang merapikannya?','The cat\'s fur is tangled and lots of it is coming loose. Which tool tidies it?'),corong:L('Kucing tidak boleh menjilat lukanya. Apa yang dipasang di lehernya?','The cat must not lick its wound. What goes round its neck?')};
      const t2=tunjuk(U,G,card,{list:klinik.alat(),model:AL,nama:NA,task:'alat',color:CO,s:1,title:i=>L(`Alat dokter hewan ${i+1} dari 4`,`The vet's tools ${i+1} of 4`),body:q=>para(QT[q.id],'margin:0;font-weight:900'),hint:()=>rawat()[1],next:()=>q3.show()});
      /* part 3: the scale */
      const KG=(x,n)=>kiri(dec(x,n)+' kg');
      const naik=(q,jw)=>ps.tampil(h=>{const o=timbangan(h,q.j==='banding'?'kg':dec(q.j==='total'?(jw?q.n*q.b:q.b):q.a)+' kg',[0,0,0],tl?1.05:1.15),y=0.26;if(q.j==='gendong'){keranjang(o,[0,y,-0.02],0.9);hw(o,'kucing',[0,y+0.1,-0.02],0.62,0.1);}else if(q.j==='naik')hw(o,'kelinci',[-0.05,y,0],0.95,0.1);else if(q.j==='total')for(let i=0;i<(jw?q.n:1);i++)hw(o,'kucing',[jw?(i-(q.n-1)/2)*0.24:0,y,jw?(i%2?0.13:-0.13):0],0.42,0.1);else hw(o,'kucing',[-0.02,y,0],0.8,0.1);},{ry:0,r:tl?1.2:1.25,s:tl?1.05:1.2});
      const QB={gendong:q=>L(`Kucing di dalam keranjang: ${KG(q.a)}. Keranjang kosong: ${KG(q.b)}. Berapa berat kucingnya?`,`The cat in its basket: ${KG(q.a)}. The empty basket: ${KG(q.b)}. How heavy is the cat?`),naik:q=>L(`Bulan lalu berat kelinci ${KG(q.b)}. Sekarang ${KG(q.a)}. Naik berapa?`,`Last month the rabbit weighed ${KG(q.b)}. Now it weighs ${KG(q.a)}. How much did it gain?`),total:q=>L(`Satu anak kucing beratnya ${KG(q.b)}. Ada ${q.n} anak kucing yang sama berat. Berapa berat semuanya?`,`One kitten weighs ${KG(q.b)}. There are ${q.n} kittens of the same weight. How heavy are they together?`),banding:()=>L('Tiga kucing sudah ditimbang. Berat mana yang paling besar?','Three cats have been weighed. Which weight is the greatest?')};
      const q3=quiz(U,G,card,{list:klinik.timbang().map(q=>({...q,opsi:q.opsi.map(x=>KG(x,q.j==='banding'?2:1))})),task:'timbang',basis:28,title:i=>L(`Timbangan ${i+1} dari 4`,`The scale ${i+1} of 4`),hint:()=>rawat()[2],body:q=>para(QB[q.j](q),'margin:0;font-weight:900'),show:q=>naik(q,false),right:q=>naik(q,true),pos:()=>V(0,2,0.6),next:()=>wave(U,me)});
      q1.show();
    }
  },
  /* ---- examining ---- */
  {
    id:'kli2',unit:'u42',no:116,says:periksa,
    title:{id:'Dokter Hewan Cilik',en:'Young Vets'},color:CO,shade:SH,icon:'search',
    blurb:{id:'Di klinik hewan: bandingkan suhu tubuh, takar makanan, dan hitung detak jantung',en:'At the animal clinic: compare body temperatures, measure out food and count heartbeats'},time:245,max:372,
    goal:{id:'Pasien sudah menunggu, Dokter! Periksa suhu tubuhnya, takar makanannya dengan pas, lalu hitung detak jantungnya.',
          en:'Your patients are waiting, Doctor! Check their temperature, measure out exactly the right food, then count their heartbeats.'},
    how:{id:'Bandingkan dengan suhu normal · ketuk takaran sampai pas · hitung detak dalam 1 menit · salah mengurangi 15 poin',en:'Compare with the normal temperature · tap the scoops until it is right · work out the beats in 1 minute · a mistake costs 15 points'},
    build(G,R){
      const U=T.klinik(R),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Pak Guru: "Hewan kecil biasanya punya detak jantung yang lebih cepat."','Teacher: "Small animals usually have a faster heartbeat."'));
      G.task('suhu',L('Periksa suhu 4 hewan','Check 4 temperatures'),4,18);
      G.task('takar',L('Takar 3 porsi makanan','Measure out 3 meals'),3,27);
      G.task('detak',L('Hitung 4 detak jantung','Work out 4 heartbeats'),4,20);
      const card=U.card(''),{me}=orang(U,'guruL'),ps=pentas(U),N=NH(),tg=[];const lepas=()=>tg.splice(0).forEach(t=>t.remove());
      const DR=x=>kiri(dec(x)+' °C'),QS={normal:L('Suhunya normal','Its temperature is normal'),tinggi:L('Suhunya terlalu tinggi','Its temperature is too high'),rendah:L('Suhunya terlalu rendah','Its temperature is too low')};
      const ukur=q=>{lepas();ps.tampil(h=>{hw(h,q.id,[tl?-0.42:-0.5,0,0],0.98,0.1);const o=grp(h,tl?0.72:0.85,0.72,0.1);box(0.4,1.15,0.14,m.white,o,[0,0,0]);box(0.32,0.34,0.02,kacaD,o,[0,0.3,0.08],null,false);teks(o,dec(q.t),0.3,0.22,[0,0.3,0.095],null,'#8fe3a6');part(cyl(0.06,0.04),m.blue,o,[0,0.0,0.08],[PI/2,0,0]);part(cyl(0.07,0.3,0.04,18),teal2,o,[0,-0.68,0]);tg.push(U.tag(grp(o,0,0.62,0),DR(q.t),{dy:0.06,cls:'big',color:CO}));},{ry:0,r:tl?1.3:1.4,s:1.1});};
      const q1=quiz(U,G,card,{list:klinik.suhu().map(q=>({...q,k:q.opsi[0],opsi:q.opsi.map(x=>QS[x])})),task:'suhu',title:i=>L(`Suhu tubuh ${i+1} dari 4`,`Body temperature ${i+1} of 4`),hint:()=>periksa()[0],body:q=>big(N[q.id],20)+para(L(`Suhu normal: ${DR(q.a)} sampai ${DR(q.b)}.`,`Normal temperature: ${DR(q.a)} to ${DR(q.b)}.`))+para(L('Bagaimana suhu hewan ini?','What about the temperature of this animal?'),'margin:0;font-weight:900'),show:ukur,pos:()=>V(0,2,0.6),next:()=>{lepas();ps.hapus();p2();}});
      /* part 2: a bowl at the back, three scoops in front */
      const TK=klinik.takar(),GR=x=>kiri(x+' g');let n=0,isi=0,live=false,bk=null,gd=null,tb=null,hn=null;const cup=[],HT=['kucing','kelinci','kucing'];
      const isiKartu=()=>{const q=TK[n];card.set(para(q.dua?L(`Berat kucing ini ${kiri(q.w+' kg')}. Setiap 1 kg butuh ${GR(q.g)} makanan sehari, dibagi rata untuk 2 kali makan. Takar 1 kali makan.`,`This cat weighs ${kiri(q.w+' kg')}. Every 1 kg needs ${GR(q.g)} of food a day, shared equally between 2 meals. Measure out 1 meal.`):L(`Berat hewan ini ${kiri(q.w+' kg')}. Setiap 1 kg butuh ${GR(q.g)} makanan. Takar semuanya.`,`This animal weighs ${kiri(q.w+' kg')}. Every 1 kg needs ${GR(q.g)} of food. Measure out all of it.`))+para(L(`Di mangkuk: ${GR(isi)}. Ketuk takarannya.`,`In the bowl: ${GR(isi)}. Tap the scoops.`),'margin:0;font-weight:900'));};
      const gunung=()=>{const s=Math.min(1,isi/420);gd.visible=isi>0;gd.scale.set(0.5+s*0.5,0.3+s*0.9,0.5+s*0.5);tb.el.textContent=GR(isi);tb.w=0;};
      const p2=()=>{if(!bk){bk=panggung(U,0,-0.3,0.95);const o=grp(bk,0.0,0.08,0.1);part(lathe([[0,0],[0.45,0],[0.62,0.3],[0.57,0.3],[0.41,0.05],[0,0.05]],36),m.red,o).material.side=dua;gd=part(ell(0.5,0.34,0.5),pakanM,o,[0,0.2,0]);tb=U.tag(grp(bk,0,0.95,0),'',{dy:0,cls:'big',color:CO});
          klinik.SENDOK.forEach((q,i)=>{const s=[1,0.78,0.56][i],g=panggung(U,(i-1)*(tl?1.55:1.85),1.55,0.66),h=grp(g,0,0.08,0,-0.5);h.scale.setScalar(s);part(lathe([[0,0],[0.3,0],[0.42,0.42],[0.38,0.42],[0.28,0.04],[0,0.04]],30),[m.teal,m.yellow,m.blue][i],h).material.side=dua;part(ell(0.37,0.14,0.37),pakanM,h,[0,0.38,0]);batang(h,[0.38,0.34,0],[0.95,0.42,0],0.06,[m.teal,m.yellow,m.blue][i]);touch(g,[1.35,1.2,1.35],[0,0.5,0]);const t=U.tag(grp(g,0,0,0.6),GR(q),{dy:0.02,below:true,cls:'big',color:CO});cup.push([g,t]);
            g.userData.tap=()=>{if(!G.running||!live)return;const w=V(g.position.x,1.5,g.position.z);if(isi+q>TK[n].t){U.wrong(G,15,w);G.say(periksa()[1]);U.hop(g,0.08,240);return;}isi+=q;K.sfx('pick');U.hop(g,0.3,300);gunung();isiKartu();
              if(isi===TK[n].t){live=false;G.done('takar',V(0,2,-0.3));U.hop(bk,0.2);bk.userData.alas.material.color.setHex(0x8fdca6);U.after(1600,()=>{n++;isi=0;bk.userData.alas.material.color.setHex(0xffffff);if(n<3)p2();else{tb.remove();gone(U,bk);if(hn)gone(U,hn);cup.forEach(([a,b])=>{b.remove();gone(U,a);});q3.show();}});}};});}
        if(hn)gone(U,hn);hn=put(U,new THREE.Group(),tl?-1.5:-1.65,0,-0.3);hw(hn,HT[n],[0,0,0],0.95,0.1);
        live=true;card.title(L(`Takar makanan ${n+1} dari 3`,`Measure the food ${n+1} of 3`));gunung();isiKartu();card.fold(false);};
      /* part 3: heartbeats */
      const DT=x=>L(`${x} detik`,`${x} seconds`),lj=[];
      U.tick((dt,t)=>lj.forEach(([o,f])=>{const k=(t*f)%1;o.scale.setScalar(o.userData.s*(1+0.14*Math.exp(-k*7)));}));
      const jantung=q=>{lepas();lj.length=0;ps.tampil(h=>{const satu=(id,x,a,d,s)=>{hw(h,id,[x,0,0],s,0.1);const o=grp(h,x+(tl?0.05:0.1),1.42*s+0.12,0.1);const j=hati(o,1);j.userData.s=0.42;j.scale.setScalar(0.42);lj.push([j,Math.min(3,a/d)]);tg.push(U.tag(grp(h,x,0,0.62),L(`${a} / ${d} detik`,`${a} / ${d} s`),{dy:0,below:true,color:CO}));};
          if(q.j==='banding'){satu(q.id,tl?-0.62:-0.8,q.a,15,0.75);satu(q.id2,tl?0.62:0.8,q.b,30,0.75);}else satu(q.id,-0.05,q.a,q.d,0.95);},{ry:0,r:tl?1.4:1.5,s:1.1});};
      const q3=quiz(U,G,card,{list:klinik.detak().map(q=>({...q,opsi:q.opsi.map(x=>q.j==='banding'?(x==='sama'?L('Sama cepat','Equally fast'):N[x]):kiri(x))})),task:'detak',basis:28,title:i=>L(`Detak jantung ${i+1} dari 4`,`Heartbeat ${i+1} of 4`),hint:()=>periksa()[2],
        body:q=>q.j==='banding'?para(L('Lihat hitungan detaknya. Waktunya tidak sama!','Look at the number of beats. The times are not the same!'))+para(L('Jantung hewan mana yang berdetak lebih cepat?','Which animal\'s heart beats faster?'),'margin:0;font-weight:900'):para(L(`Jantung hewan ini berdetak ${q.a} kali dalam ${DT(q.d)}.`,`This animal's heart beats ${q.a} times in ${DT(q.d)}.`))+para(L('Berapa kali dalam 1 menit?','How many times is that in 1 minute?'),'margin:0;font-weight:900'),show:jantung,pos:()=>V(0,2.1,0.6),next:()=>{lepas();wave(U,me);}});
      q1.show();
    }
  },
  /* ---- running the clinic ---- */
  {
    id:'kli3',unit:'u42',no:117,says:atur,
    title:{id:'Mengatur Klinik',en:'Running the Clinic'},color:CO,shade:SH,icon:'home',
    blurb:{id:'Di klinik hewan: baca jadwal periksa, atur kandang dengan petunjuk, dan kelompokkan hewan',en:'At the animal clinic: read the appointments, use clues to fill the cages and sort animals into groups'},time:255,max:380,
    goal:{id:'Klinik sedang ramai! Baca jadwal periksanya, tempatkan setiap hewan di kandang yang tepat, lalu tentukan kelompok hewannya.',
          en:'The clinic is busy! Read the appointments, put every animal in the right cage, then decide which group each animal belongs to.'},
    how:{id:'Baca papan jadwal · ketuk hewan, lalu ketuk kandangnya · pilih kelompoknya · salah mengurangi 15 poin',en:'Read the board · tap an animal, then its cage · choose the group · a mistake costs 15 points'},
    build(G,R){
      const U=T.klinik(R),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Bu Guru: "Kalau jadwalnya rapi, tidak ada pasien yang menunggu terlalu lama."','Teacher: "With a good timetable, no patient has to wait too long."'));
      G.task('jadwal',L('Baca jadwal 5 kali','Read the timetable 5 times'),5,16);
      G.task('kandang',L('Atur 3 deret kandang','Fill 3 rows of cages'),3,28);
      G.task('golongan',L('Kelompokkan 5 hewan','Sort 5 animals'),5,15);
      const card=U.card(''),{me}=orang(U),ps=pentas(U),kp=simpan(U),N=NH(),MN=x=>L(`${x} menit`,`${x} min`);
      /* part 1: the board */
      const P=klinik.jadwal();
      const papan=()=>{const g=kp.keep(put(U,new THREE.Group(),0,0,0.45)),W=tl?2.5:3.1,HH=2.05,o=grp(g,0,0.12,0);o.rotation.x=tl?-0.55:-0.4;for(const s of [-1,1])box(0.12,0.2,0.7,besi,g,[s*W*0.4,0.1,0.1]);box(W+0.12,HH+0.12,0.1,teal2,o,[0,HH/2,-0.06]);box(W,HH,0.03,m.white,o,[0,HH/2,0],null,false);
        const K0=[-0.32,0.04,0.36],tx=(t,k,y,w,c,h=0.32)=>teks(o,t,w*W,h,[K0[k]*W,y,0.03],null,c);tx(L('Pukul','Time'),1,HH-0.2,0.34,'#5b7a78',0.26);tx(L('Menit','Minutes'),2,HH-0.2,0.27,'#5b7a78',0.26);
        P.baris.forEach((b,i)=>{const y=HH-0.6-i*0.4;box(W*0.96,0.012,0.01,M(0xc9dedb),o,[0,y+0.2,0.02],null,false);tx(N[b.id],0,y,0.32,'#17202b',0.27);tx(klinik.jam(b.b),1,y,0.32,'#17202b');tx(String(b.l),2,y,0.18,'#14776c');});U.hop(g,0.2);};
      const QP={selesai:q=>L(`${N[q.id]}: pukul berapa pemeriksaannya selesai?`,`${N[q.id]}: what time does the check-up end?`),lama:()=>L('Pemeriksaan hewan mana yang paling lama?','Which animal has the longest check-up?'),jeda:q=>L(`Berapa lama dokter bisa beristirahat di antara dua pasien ini: ${N[q.id]} dan ${N[q.id2]}?`,`How long can the vet rest between these two patients: ${N[q.id]} and ${N[q.id2]}?`),telat:q=>L(`${N[q.id]} datang terlambat ${MN(q.telat)}. Pukul berapa selesainya?`,`${N[q.id]} comes ${MN(q.telat)} late. What time does the check-up end?`),kontrol:q=>L(`Hari ini tanggal ${q.tg}. Kucing harus datang lagi ${7*q.mg} hari kemudian. Tanggal berapa?`,`Today is day ${q.tg} of the month. The cat has to come back ${7*q.mg} days later. Which day is that?`)};
      const q1=quiz(U,G,card,{list:P.list.map(q=>({...q,opsi:q.opsi.map(x=>q.j==='lama'?N[x]:q.j==='jeda'?MN(x):q.j==='kontrol'?kiri(x):jam(x))})),task:'jadwal',basis:28,title:i=>L(`Jadwal periksa ${i+1} dari 5`,`Appointments ${i+1} of 5`),hint:q=>q.j==='kontrol'?L('Belum tepat. Tambahkan jumlah harinya ke tanggal hari ini.','Not quite. Add the number of days to today\'s date.'):atur()[0],body:q=>para(QP[q.j](q),'margin:0;font-weight:900'),pos:()=>V(0,2.3,0.6),next:()=>{kp.clear();p2(0);}});
      /* part 2: four cages, four animals and the clues */
      const Q=klinik.kandang(),dx=tl?1.12:1.5;
      const CL=c=>{const a=N[c.a],b=N[c.b];return c.j==='kiri'?L(`${a} di kandang paling kiri.`,`${a}: the cage at the far left.`):c.j==='kanan'?L(`${a} di kandang paling kanan.`,`${a}: the cage at the far right.`):c.j==='sebelah'?L(`${a} tepat di sebelah kanan ${b}.`,`${a}: just to the right of the ${b}.`):c.j==='jauh'?L(`${a} tidak bersebelahan dengan ${b}.`,`${a}: not next to the ${b}.`):L(`${a} tidak di kandang ${c.n}.`,`${a}: not in cage ${c.n}.`);};
      const p2=n=>{kp.clear();if(n===3){q3.show();return;}const q=Q[n],isi=[null,null,null,null];let pilih=null,live=true;
        const kd=[0,1,2,3].map(i=>{const x=(i-1.5)*dx,o=kp.keep(put(U,new THREE.Group(),x,0,tl?0.05:-0.05)),w=dx*0.88;box(w,0.08,0.95,teal2,o,[0,0.04,0]);const al=box(w*0.94,0.02,0.88,M(0xf4e6cc),o,[0,0.09,0],null,false);for(const s of [-1,1])for(const z of [-0.45,0.45])box(0.05,1.15,0.05,teal2,o,[s*w*0.47,0.58,z]);for(const z of [-0.45,0.45])box(w,0.05,0.05,teal2,o,[0,1.15,z]);for(const s of [-1,1])box(0.05,0.05,0.95,teal2,o,[s*w*0.47,1.15,0]);for(let k=0;k<6;k++)box(0.016,1.08,0.016,steelD,o,[(k-2.5)*w*0.16,0.6,-0.45],null,false);touch(o,[dx*0.96,1.4,1.15],[0,0.6,0]);kp.keep(U.tag(grp(o,0,1.18,-0.4),String(i+1),{dy:0.12,cls:'q'}));
          o.userData.tap=()=>{if(!live||!G.running||isi[i])return;if(!pilih){U.hop(o,0.05,240);return;}const w0=V(x,1.6,0);if(q.p[i]!==pilih.id){U.wrong(G,15,w0);G.say(atur()[1]);U.hop(pilih.o,0.1,240);return;}
            const s=pilih;pilih=null;isi[i]=s.id;s.set=true;s.t.remove();s.cc.visible=false;K.sfx('pick');s.o.position.set(x-0.03,0.1,tl?0.05:-0.05);s.o.scale.setScalar(tl?0.72:0.9);al.material.color.setHex(0x8fdca6);U.hop(s.o,0.2);
            if(isi.every(Boolean)){live=false;G.done('kandang',V(0,2,0));U.after(1700,()=>p2(n+1));}};return o;});
        q.h.forEach((id,i)=>{const x=(i-1.5)*dx,z=tl?1.75:1.6,o=kp.keep(put(U,new THREE.Group(),x,0,z)),h=hw(o,id,[-0.03,0.05,0],tl?0.72:0.9,0.1),cc=grp(o);part(cyl(0.5,0.05,0.5,40),m.white,cc,[0,0.025,0]);const r=ring(cc,0.5,0.03,m.orange,[0,0.05,0],[PI/2,0,0]);r.visible=false;touch(o,[dx*0.95,1.2,1.1],[0,0.5,0]);const s={id,o,cc,r,t:kp.keep(U.tag(grp(o,0,0,0.5),N[id],{dy:0.02,below:true,color:CO}))};
          s.o.userData.tap=()=>{if(!live||!G.running||s.set)return;if(pilih)pilih.r.visible=false;pilih=s;r.visible=true;K.sfx('pick');U.hop(h,0.15,260);};});
        card.title(L(`Atur kandang ${n+1} dari 3`,`Fill the cages ${n+1} of 3`));card.set(q.c.map(c=>para('• '+CL(c),'margin:0 0 4px;font-weight:900')).join('')+para(L('Ketuk hewan, lalu ketuk kandangnya.','Tap an animal, then tap its cage.'),'margin:6px 0 0'));card.fold(false);};
      /* part 3: mammals, birds, reptiles, amphibians, fish */
      const NG={mamalia:L('Mamalia','Mammal'),burung:L('Burung','Bird'),reptil:L('Reptil','Reptile'),amfibi:L('Amfibi','Amphibian'),ikan:L('Ikan (pisces)','Fish')};
      const QG={kucing:L('Tubuhnya berambut dan ia menyusui anaknya.','It has hair and feeds its young with milk.'),sapi:L('Ia melahirkan dan menyusui anaknya.','It gives birth and feeds its young with milk.'),paus:L('Ia hidup di laut, tetapi bernapas dengan paru-paru dan menyusui anaknya.','It lives in the sea, but it breathes with lungs and feeds its young with milk.'),ayam:L('Tubuhnya tertutup bulu, bersayap, dan ia bertelur.','It is covered in feathers, has wings and lays eggs.'),pinguin:L('Ia tidak bisa terbang, tetapi tubuhnya tertutup bulu dan ia bertelur.','It cannot fly, but it is covered in feathers and lays eggs.'),bebek:L('Ia pandai berenang, bersayap, dan tubuhnya tertutup bulu.','It swims well, has wings and is covered in feathers.'),
        penyu:L('Kulitnya bersisik, bernapas dengan paru-paru, dan bertelur di pasir.','It has scaly skin, breathes with lungs and lays its eggs in the sand.'),ular:L('Kulitnya kering dan bersisik. Ia bernapas dengan paru-paru.','Its skin is dry and scaly. It breathes with lungs.'),kadal:L('Kulitnya kering dan bersisik. Ia suka berjemur di batu yang hangat.','Its skin is dry and scaly. It likes to sit on warm stones in the sun.'),katak:L('Waktu kecil ia hidup di air. Setelah besar ia bisa hidup di darat, dan kulitnya lembap.','When it is small it lives in water. Later it can live on land, and its skin is moist.'),ikan:L('Ia bernapas dengan insang dan berenang dengan sirip.','It breathes with gills and swims with fins.'),hiu:L('Ia besar dan bernapas dengan insang.','It is big and breathes with gills.')};
      const q3=quiz(U,G,card,{list:klinik.golongan().map(q=>({...q,opsi:q.opsi.map(x=>NG[x])})),task:'golongan',basis:28,title:i=>L(`Kelompok hewan ${i+1} dari 5`,`Groups of animals ${i+1} of 5`),hint:()=>atur()[2],body:q=>para(QG[q.id])+para(L('Termasuk kelompok apa hewan ini?','Which group does this animal belong to?'),'margin:0;font-weight:900'),show:q=>ps.tampil(h=>hw(h,q.id),{ry:-0.35,s:1.25}),pos:()=>V(0,2,0.6),next:()=>wave(U,me)});
      papan();q1.show();
    }
  }]
});
})();
