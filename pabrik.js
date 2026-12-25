/* Episode pack: Unit "Pabrik Daur Ulang" (pbr1-pbr3): sorting by material and how machines do it, new paper from old; machines with a rule, checking products, how fast it goes; a bar chart, a pipe puzzle, wise habits.
   Needs tempat.js to tempat5.js (pabrik, daur) before it in index.json. alam.js already has the three kinds of rubbish, the 3 Rs and rotting: not repeated here.
   Everything is picked at random by K.pabrik, plain data without 3D, checked by test/pabrik.mjs. */
(function(){
const rnd=n=>Math.floor(Math.random()*n);
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};
const lain=(b,s)=>shuffle([...new Set(s)].filter(x=>x!==b&&(typeof x!=='number'||x>0))).slice(0,2);

const pabrik={
  BAHAN:['plastik','kertas','kaca','logam'],
  BARANG:{botol:'plastik',ember:'plastik',wadah:'plastik',koran:'kertas',kardus:'kertas',buku:'kertas',stoples:'kaca',sirop:'kaca',kaleng:'logam',minuman:'logam',tutup:'logam'},
  pilah(){const s=shuffle(Object.keys(pabrik.BARANG)),satu=pabrik.BAHAN.map(b=>s.find(x=>pabrik.BARANG[x]===b));return shuffle([...satu,...s.filter(x=>!satu.includes(x)).slice(0,2)]);},
  SIFAT:['magnet','angin','ayak','air','cuci','cacah'],sifat:()=>shuffle(pabrik.SIFAT).slice(0,4), // the first answer is right
  KERTAS:['kumpul','bubur','saring','tekan','gulung'],
  // a machine that does the same to every number: two examples, then a question; balik: what went in?
  mesin(){return ['tambah','kali','gabung','balik'].map(j=>{const a=j==='tambah'?4+rnd(15):2+rnd(j==='gabung'?3:5),b=j==='gabung'?1+rnd(5):0,f=x=>j==='tambah'?x+a:x*a+b,[p,q,x]=shuffle([2,3,4,5,6,7,8,9]),y=f(x);
      return {j,a,b,contoh:[[p,f(p)],[q,f(q)]],x,y,opsi:j==='balik'?[x,...lain(x,[x+1,x-1,x+a,y-a])]:[y,...lain(y,{tambah:[y+1,y-2,y+10,x*2],kali:[y+a,y-a,x+a,y+1],gabung:[y-b,y+a,y+1,x+a+b]}[j])]};});},
  // products: colour of the bottle, colour of the cap, number of stripes; every faulty one has exactly one thing wrong
  BENTUK:{badan:['biru','hijau','ungu'],tutup:['merah','kuning','putih'],garis:[1,2,3]},
  periksa(){return [2,2,3].map(k=>{const S=pabrik.BENTUK,r=a=>a[rnd(a.length)],s={badan:r(S.badan),tutup:r(S.tutup),garis:r(S.garis)},f=Object.keys(S),cacat=[];while(cacat.length<k){const q=f[(cacat.length+rnd(3))%3],x=r(S[q].filter(y=>y!==s[q])),o={...s,[q]:x};if(!cacat.some(c=>f.every(y=>c[y]===o[y])))cacat.push(o);}
      return {s,k,isi:shuffle([...cacat.map(o=>({...o,rusak:true})),...Array.from({length:6-k},()=>({...s}))])};});},
  laju(){return shuffle(['menit','kemas','dua','lama']).map(j=>{const a=(j==='dua'?10:15)+5*rnd(5),b=a+5+5*rnd(3),m=3+rnd(4),k=[6,8,10,12][rnd(4)],n=4+rnd(6),x={menit:a*m,kemas:n,dua:(a+b)*m,lama:m}[j];
      return {j,a,b,m,k,t:j==='kemas'?k*n:a*m,opsi:[x,...lain(x,{menit:[a*(m+1),a+m,a*m+10,a*(m-1)],kemas:[n+1,n-1,n+2,k],dua:[a*m+b,b*m,(a+b)*(m-1),(a+b)*m+10],lama:[m+1,m-1,m+2,a]}[j])]};});},
  // the chart: kilograms of every material on one day, all different, in tens
  data(){const v=shuffle([20,30,40,50,60,70,80,90]).slice(0,4),B=pabrik.BAHAN,u=B.map((b,i)=>[b,v[i]]).sort((x,y)=>y[1]-x[1]),t=v.reduce((a,b)=>a+b,0),s=u[0][1]-u[3][1],T=t+10+10*rnd(6),p=shuffle([0,1,2,3]).slice(0,2),g=v[p[0]]+v[p[1]];
    return {v,list:[{j:'kedua',opsi:[u[1][0],u[0][0],u[2][0]]},{j:'selisih',opsi:[s,...lain(s,[s+10,s-10,u[0][1],u[0][1]-u[2][1]])]},{j:'gabung',p:p.map(i=>B[i]),opsi:[g,...lain(g,[g+10,g-10,g+20,Math.abs(v[p[0]]-v[p[1]])])]},{j:'target',T,opsi:[T-t,...lain(T-t,[T-t+10,T-t-10,T-t+20,t])]}]};},
  /* pipes on a field w wide and h deep: I (straight) or L (bend), r quarter turns to the right; sides 0 back, 1 right, 2 front, 3 left.
     The water comes in from the left at row 'dari' and has to leave on the right at row 'ke'. */
  ujung:(t,r)=>t==='I'?[r%2,r%2+2]:[r%4,(r+1)%4],
  alir(q,r){let x=0,y=q.dari,masuk=3;const lewat=[];for(let n=0;n<=q.w*q.h;n++){if(x===q.w&&y===q.ke)return {ok:true,lewat};if(x<0||y<0||x>=q.w||y>=q.h)return {ok:false,lewat};const i=y*q.w+x,u=pabrik.ujung(q.t[i],r[i]);if(!u.includes(masuk))return {ok:false,lewat};lewat.push(i);const k=u.find(s=>s!==masuk);x+=[0,1,0,-1][k];y+=[-1,0,1,0][k];masuk=(k+2)%4;}return {ok:false,lewat};},
  pipa(){return [[3,3,4],[4,3,6],[4,3,8]].map(([w,h,min])=>{for(;;){const dari=rnd(h),ke=rnd(h),jalan=[];let x=0,y=dari,masuk=3,ok=false;const pakai=new Set(),t=Array(w*h).fill(null),jawab=Array(w*h).fill(0);
      for(let n=0;n<w*h;n++){const i=y*w+x;pakai.add(i);jalan.push(i);const arah=shuffle([0,1,2,3]).filter(k=>{if(k===masuk)return false;const a=x+[0,1,0,-1][k],b=y+[-1,0,1,0][k];return a===w&&b===ke&&k===1||a>=0&&b>=0&&a<w&&b<h&&!pakai.has(b*w+a);});if(!arah.length)break;const k=arah[0];if((k+2)%4===masuk){t[i]='I';jawab[i]=k%2;}else{t[i]='L';jawab[i]=[0,1,2,3].find(r=>pabrik.ujung('L',r).includes(k)&&pabrik.ujung('L',r).includes(masuk));}x+=[0,1,0,-1][k];y+=[-1,0,1,0][k];masuk=(k+2)%4;if(x===w){ok=true;break;}}
      if(!ok||jalan.length<min)continue;for(let i=0;i<w*h;i++)if(!t[i]){t[i]='IL'[rnd(2)];jawab[i]=rnd(4);}const q={w,h,dari,ke,t,jawab,jalan},r=t.map(()=>rnd(4));if(pabrik.alir(q,r).ok||pabrik.alir(q,r).lewat.length>1)continue;return {...q,r};}});},
  BIJAK:['duasisi','pecah','lipat','minyak','mainan','minum'],bijak:()=>shuffle(pabrik.BIJAK).slice(0,4)
};
K.pabrik=pabrik;
if(!K.kit||!K.tempat||!K.tempat.pabrik)return; // plain data only (tests)

const {m,PI,V}=K.kit,L=K.kit.L||((id)=>id),T=K.tempat,{box,part,ell,lathe,M}=K,X=T.mat;
const {put,grp,wave,para,big,cyl,ball,cone,quiz,urut,touch,panggung,simpan,gone,kisiL}=T.alat,{tall,glow,ring,keliling,batang,tabung,tulis,orang,pentas}=T.alat2;
const CO='#2b7a4b',SH='#1b5533',dua=THREE.DoubleSide;
const besi=M(0x5f6871),steelD=M(0x8f9aa4,{rough:0.45}),hijau=M(0x3f9a63),kardusM=M(0xc49a68),kardusD=M(0xa67c4c),kertasM=M(0xf0ead9),bening=M(0xa9dcef,{opacity:0.6}),kacaH=M(0x7cc3a0,{opacity:0.65}),buburM=M(0xd9dccf),airM=M(0x5fbfe6,{opacity:0.7}),kacaD=M(0x33424f),lantaiM=M(0xe3e8ea);
const WM={plastik:m.blue,kertas:m.yellow,kaca:m.green,logam:m.red},WB={biru:m.blue,hijau:m.green,ungu:m.purple,merah:m.red,kuning:m.yellow,putih:m.white};
const kiri=t=>'\u2066'+t+'\u2069';
const teks=(g,t,w,h,p,rot,c='#17202b')=>{const o=tulis(t,w,h,c);o.position.set(...p);if(rot)o.rotation.set(...rot);g.add(o);return o;};

/* ---------- things for the bins ---------- */
const kaleng=(g,p,mt,r=0.22,h=0.55)=>{const o=grp(g,...p);part(cyl(r,h),mt,o,[0,h/2,0]);for(const y of [0.02,h-0.02])ring(o,r,0.016,X.steel,[0,y,0],[PI/2,0,0]);part(cyl(r*0.92,0.015),X.steel,o,[0,h,0],null,false);return o;};
const gelas=(g,p,mt,tp,s=1)=>{const o=grp(g,...p);o.scale.setScalar(s);part(lathe([[0,0],[0.2,0],[0.22,0.05],[0.22,0.55],[0.08,0.74],[0.08,0.84],[0,0.84]],28),mt,o);if(tp)part(cyl(0.1,0.1),tp,o,[0,0.88,0]);return o;};
const BR={
  botol(g){const o=gelas(g,[0,0,0],bening,m.blue,1.1);box(0.02,0.02,0.02,m.white,o,[0,0.3,0]);part(cyl(0.224,0.17),m.blue,o,[0,0.32,0],null,false);},
  ember(g){part(new THREE.CylinderGeometry(0.42,0.31,0.62,30,1,true),m.orange,g,[0,0.31,0]).material.side=dua;part(cyl(0.31,0.03),m.orange,g,[0,0.02,0]);ring(g,0.42,0.03,m.orange,[0,0.62,0],[PI/2,0,0]);ring(g,0.42,0.018,X.steel,[0,0.62,0],[0.35,0,0],PI);batang(g,[0.02,0.5,0.4],[0.08,0.3,0.375],0.01,m.dark);batang(g,[0.08,0.3,0.375],[0.02,0.14,0.34],0.01,m.dark);},
  wadah(g){box(0.85,0.32,0.6,M(0xd9f0f7,{opacity:0.75}),g,[0,0.17,0]);box(0.92,0.07,0.67,m.teal,g,[0,0.37,0]);box(0.6,0.02,0.36,m.white,g,[0,0.41,0],null,false);},
  koran(g){for(let i=0;i<5;i++)box(0.8,0.055,0.58,i%2?kertasM:m.white,g,[0,0.04+i*0.06,0],[0,(i%3-1)*0.07,0]);const o=grp(g,0,0.31,0);box(0.5,0.012,0.08,m.dark,o,[-0.05,0.01,-0.18],null,false);for(let i=0;i<4;i++)box(0.3,0.01,0.02,steelD,o,[-0.2,0.01,-0.06+i*0.07],null,false);box(0.26,0.01,0.24,X.steel,o,[0.18,0.01,0.05],null,false);},
  kardus(g){box(0.8,0.55,0.62,kardusM,g,[0,0.28,0]);box(0.1,0.56,0.63,X.banana,g,[0,0.283,0],null,false);for(const s of [-1,1])box(0.4,0.02,0.62,kardusD,g,[s*0.52,0.64,0],[0,0,s*0.75]);},
  buku(g){const o=grp(g,0,0.45,0);o.rotation.set(-0.35,0.3,0);box(0.64,0.82,0.03,m.blue,o,[0,0,-0.05]);box(0.6,0.78,0.08,m.white,o,[0.01,0,0]);box(0.64,0.82,0.03,m.blue,o,[0,0,0.05]);box(0.4,0.18,0.01,m.white,o,[0,0.15,0.068],null,false);for(let i=0;i<7;i++)part(ball(0.025,8,6),X.steel,o,[-0.32,-0.33+i*0.11,0],null,false);},
  stoples(g){part(lathe([[0,0],[0.3,0],[0.34,0.06],[0.34,0.5],[0.26,0.62],[0.26,0.68],[0,0.68]],32),M(0xd4eef2,{opacity:0.55}),g);part(cyl(0.29,0.12),m.red,g,[0,0.73,0]);part(cyl(0.29,0.1),M(0xc23a55,{opacity:0.85}),g,[0,0.1,0],null,false);},
  sirop(g){part(lathe([[0,0],[0.2,0],[0.22,0.04],[0.22,0.5],[0.07,0.72],[0.07,0.98],[0.09,1.0],[0,1.0]],30),kacaH,g);part(cyl(0.085,0.09),m.gold,g,[0,1.03,0]);part(cyl(0.224,0.2),kertasM,g,[0,0.3,0],null,false);},
  kaleng(g){kaleng(g,[0,0,0],m.white,0.27,0.62);part(cyl(0.275,0.24),m.blue,g,[0,0.31,0],null,false);},
  minuman(g){const o=kaleng(g,[0,0,0],m.red,0.19,0.66);part(cyl(0.193,0.16),m.white,o,[0,0.34,0],null,false);ring(o,0.05,0.013,steelD,[0.05,0.675,0],[PI/2,0,0]);},
  tutup(g){for(const [x,y,z,a] of [[-0.12,0.08,0.1,0],[0.2,0.32,-0.05,1.15]]){const o=grp(g,x,y,z);o.rotation.x=a;part(cyl(0.32,0.12),m.gold,o);keliling(16,q=>box(0.03,0.12,0.03,X.banana,o,[Math.sin(q)*0.32,0,Math.cos(q)*0.32],[0,q,0],false));part(cyl(0.24,0.02),X.banana,o,[0,0.065,0],null,false);}}
};
// a sorting machine in small: a belt with things on it
const ban=(g,w=1.5,y=0.42)=>{box(w,0.08,0.55,m.dark,g,[0,y,0]);for(const z of [-0.3,0.3])box(w+0.05,0.13,0.05,hijau,g,[0,y,z]);for(const x of [-1,1])for(const z of [-0.25,0.25])box(0.07,y,0.07,besi,g,[x*w*0.42,y/2,z]);for(let i=0;i<5;i++)box(0.03,0.01,0.53,steelD,g,[(i-2)*w*0.2,y+0.045,0],null,false);return y+0.045;};
const SF={
  magnet(g){const y=ban(g);kaleng(g,[0.42,y,0],m.red,0.09,0.23);gelas(g,[-0.5,y,0.05],bening,m.blue,0.32);const o=grp(g,0,1.45,0);o.rotation.z=PI;ring(o,0.22,0.075,m.red,null,null,PI);for(const s of [-1,1]){part(cyl(0.075,0.16),m.red,o,[s*0.22,-0.08,0]);part(cyl(0.078,0.1),X.steel,o,[s*0.22,-0.2,0]);}o.position.y=1.12;o.rotation.z=0;kaleng(g,[-0.02,y+0.05,0.02],m.white,0.09,0.23);},
  angin(g){const f=grp(g,-0.6,0.55,0,0.9);ring(f,0.34,0.035,besi);for(let i=0;i<4;i++){const o=grp(f);o.rotation.z=i*PI/2+0.4;part(ell(0.1,0.16,0.02),X.steel,o,[0,0.17,0],[0,0.5,0],false);}part(ball(0.07),m.dark,f);batang(g,[-0.6,0,0],[-0.6,0.25,0],0.05,besi);for(const [x,y,r] of [[0.15,0.85,0.5],[0.5,1.05,-0.4],[0.62,0.7,0.9]])box(0.24,0.01,0.18,m.white,g,[x,y,0],[0.6,r,r],false);gelas(g,[0.2,0,0.15],kacaH,m.gold,0.5);for(const y of [0.42,0.58,0.74])batang(g,[-0.15,y,0.05],[0.05,y+0.03,0.05],0.01,m.blue);},
  ayak(g){for(const x of [-0.55,0.55])for(const z of [-0.3,0.3])batang(g,[x,0,z],[x,0.62,z],0.03,besi);const o=grp(g,0,0.66,0);o.rotation.z=-0.08;for(const z of [-0.36,0.36])box(1.3,0.16,0.05,m.wood,o,[0,0,z]);for(const x of [-0.64,0.64])box(0.05,0.16,0.72,m.wood,o,[x,0,0]);for(let i=0;i<13;i++)box(0.012,0.012,0.7,steelD,o,[-0.6+i*0.1,-0.03,0],null,false);for(let i=0;i<7;i++)box(1.25,0.012,0.012,steelD,o,[0,-0.03,-0.3+i*0.1],null,false);for(const [x,z] of [[-0.3,0.1],[0.05,-0.12],[0.35,0.14]])part(new THREE.DodecahedronGeometry(0.11,0),kacaH,o,[x,0.07,z],[x,z,0.4]);part(cone(0.42,0.24,26),M(0xe3c98d),g,[0,0.12,0]);},
  air(g){box(1.4,0.05,0.75,steelD,g,[0,0.03,0]);box(1.36,0.62,0.7,airM,g,[0,0.36,0],null,false);for(const x of [-0.7,0.7])for(const z of [-0.37,0.37])box(0.03,0.88,0.03,steelD,g,[x,0.44,z],null,false);for(let i=0;i<9;i++)box(0.12,0.025,0.1,[m.red,m.blue,m.yellow][i%3],g,[-0.55+i*0.135,0.68,(i%3-1)*0.2],[0,i,0],false);for(let i=0;i<9;i++)box(0.12,0.025,0.1,m.green,g,[-0.55+i*0.135,0.08+(i%2)*0.02,(i%3-1)*0.2],[0,i*2,0],false);},
  cuci(g){gelas(g,[-0.3,0,0.1],bening,null,0.85);kaleng(g,[0.35,0,0.15],m.red,0.17,0.42);tabung(g,[[0.1,0.9,-0.35],[0.1,1.25,-0.35],[0.05,1.3,-0.1],[0.02,1.1,0.05]],0.045,X.steel,false,20);for(let i=0;i<3;i++)part(ell(0.035,0.06,0.035),X.water,g,[0.02,0.95-i*0.17,0.07],null,false);for(const [x,y,z,r] of [[-0.55,0.1,0.35,0.09],[-0.4,0.07,0.45,0.06],[0.1,0.09,0.4,0.08],[0.58,0.07,0.35,0.06]])part(ball(r,14,10),M(0xe9f7fc,{opacity:0.8}),g,[x,y,z],null,false);},
  cacah(g){part(new THREE.CylinderGeometry(0.55,0.28,0.4,4,1),steelD,g,[0,1.1,0],[0,PI/4,0]);box(0.7,0.5,0.55,hijau,g,[0,0.66,0]);for(const s of [-1,1]){box(0.08,0.42,0.5,besi,g,[s*0.3,0.21,0]);}gelas(g,[-0.05,1.2,0],bening,m.blue,0.45);for(let i=0;i<16;i++)box(0.08,0.02,0.07,i%3?m.white:m.blue,g,[Math.sin(i*2.4)*0.03*i*0.8,0.03+(16-i)*0.012,0.1+Math.cos(i*2.4)*0.03*i*0.6],[0.3,i,0.2],false);}
};
const KT={
  kumpul(g){BR.koran(g);const o=grp(g,0.05,0.32,0,0.5);for(let i=0;i<3;i++)box(0.66,0.05,0.48,i%2?kertasM:m.white,o,[0,0.03+i*0.055,0]);},
  bubur(g){part(new THREE.CylinderGeometry(0.5,0.42,0.6,34,1,true),steelD,g,[0,0.3,0]).material.side=dua;part(cyl(0.42,0.03),steelD,g,[0,0.02,0]);part(cyl(0.48,0.03),buburM,g,[0,0.48,0],null,false);batang(g,[0.1,0.45,0],[0.35,1.15,0],0.03,m.wood);for(const [x,z] of [[-0.2,0.1],[-0.05,-0.22],[0.2,0.2]])box(0.13,0.015,0.1,m.white,g,[x,0.5,z],[0,x*5,0.1],false);},
  saring(g){box(1.05,0.09,0.8,m.woodD,g,[0,0.55,0]);box(0.9,0.1,0.65,buburM,g,[0,0.57,0],null,false);for(let i=0;i<9;i++)box(0.01,0.012,0.65,steelD,g,[-0.4+i*0.1,0.625,0],null,false);for(let i=0;i<7;i++)box(0.9,0.012,0.01,steelD,g,[0,0.625,-0.3+i*0.1],null,false);for(let i=0;i<7;i++)part(ell(0.025,0.06,0.025),X.water,g,[-0.36+i*0.12,0.38-(i%3)*0.11,0.1*(i%2)],null,false);part(cyl(0.4,0.04),airM,g,[0,0.03,0],null,false);},
  tekan(g){for(const [y,mt] of [[0.32,X.steel],[0.82,X.steel]])part(cyl(0.23,0.9),mt,g,[0,y,0],[PI/2,0,0]);for(const z of [-0.5,0.5])box(0.16,1.15,0.08,hijau,g,[0,0.57,z]);box(1.3,0.03,0.7,buburM,g,[0,0.57,0]);},
  gulung(g){part(cyl(0.38,0.8),m.white,g,[0,0.42,0],[0,0,PI/2]);part(cyl(0.11,0.82),m.wood,g,[0,0.42,0],[0,0,PI/2]);for(const r of [0.2,0.28])ring(g,r,0.007,kertasM,[0.403,0.42,0],[0,PI/2,0]);box(0.8,0.015,0.5,m.white,g,[0,0.05,0.42]);}
};
const BJ={
  duasisi(g){for(const [x,r,mt] of [[-0.36,0.15,1],[0.36,-0.15,0]]){const o=grp(g,x,0.55,0,r);o.rotation.x=-0.25;box(0.6,0.82,0.02,m.white,o);if(mt)for(let i=0;i<6;i++)box(0.42-(i%3)*0.06,0.03,0.01,m.blue,o,[-0.03,0.28-i*0.11,0.014],null,false);}},
  pecah(g){for(const [x,z,r,s] of [[-0.35,0.15,0.3,1],[-0.05,-0.1,1.3,0.8],[-0.2,0.35,2.4,0.6]]){const o=part(new THREE.CylinderGeometry(0.24*s,0.2*s,0.36*s,20,1,true,0,2.2),kacaH,g,[x,0.2*s,z],[0.3,r,0.2]);o.material.side=dua;}for(const [x,z] of [[0.05,0.3],[-0.5,-0.1],[-0.1,0.5]])part(cone(0.06,0.09,3),kacaH,g,[x,0.04,z],[0,x*9,0],false);box(0.42,0.5,0.3,kardusM,g,[0.5,0.25,-0.05]);box(0.28,0.16,0.01,m.white,g,[0.5,0.3,0.105],null,false);teks(g,'!',0.14,0.14,[0.5,0.3,0.115],null,'#c2333a');},
  lipat(g){BR.kardus(grp(g,-0.42,0,-0.1,0.3));const o=grp(g,0.48,0,0.1,-0.2);for(let i=0;i<4;i++)box(0.75,0.05,0.62,i%2?kardusD:kardusM,o,[0,0.03+i*0.055,0]);},
  minyak(g){box(0.9,0.12,0.9,kardusM,g,[0,0.06,0]);box(0.9,0.9,0.05,kardusM,g,[0,0.5,-0.46],[-0.15,0,0]);for(const [x,z,r] of [[-0.18,0.1,0.18],[0.2,-0.08,0.13],[0.1,0.28,0.1]])part(cyl(r,0.012),M(0x9c7038,{opacity:0.75}),g,[x,0.125,z],null,false);for(const [x,z] of [[0,0],[0.25,0.2],[-0.28,-0.15]])part(ball(0.035,8,6),X.banana,g,[x,0.14,z],null,false);},
  mainan(g){const o=grp(g,-0.1,0,0.05,0.3);box(0.95,0.28,0.45,m.red,o,[0,0.28,0]);box(0.5,0.26,0.4,m.blue,o,[-0.08,0.52,0]);box(0.4,0.16,0.41,M(0xd6eef8),o,[-0.08,0.53,0],null,false);for(const x of [-0.3,0.3])for(const z of [-0.24,0.24]){part(cyl(0.14,0.08),m.dark,o,[x,0.14,z],[PI/2,0,0]);part(cyl(0.06,0.09),X.steel,o,[x,0.14,z],[PI/2,0,0]);}},
  minum(g){part(cyl(0.21,0.72),m.teal,g,[0,0.36,0]);part(cyl(0.16,0.16,0.21,26),m.white,g,[0,0.8,0]);part(cyl(0.12,0.09),m.dark,g,[0,0.92,0]);ring(g,0.12,0.025,m.dark,[0,1.02,0],null,PI);T.daur(grp(g,0,0.4,0.215),0.1,m.white);}
};
// a bottle made here: body, cap, stripes
const produk=(g,o)=>{part(lathe([[0,0],[0.26,0],[0.29,0.05],[0.29,0.62],[0.14,0.8],[0.14,0.86],[0,0.86]],32),WB[o.badan],g);part(cyl(0.17,0.17),WB[o.tutup],g,[0,0.93,0]);for(let i=0;i<o.garis;i++)part(cyl(0.296,0.055),m.dark,g,[0,0.34+(i-(o.garis-1)/2)*0.15,0],null,false);};
const roda=(g,p,r,n,mt)=>{const o=grp(g,...p);part(cyl(r,0.08),mt,o,null,[PI/2,0,0]);keliling(n,a=>box(r*0.28,r*0.3,0.08,mt,o,[Math.sin(a)*r*1.08,Math.cos(a)*r*1.08,0],[0,0,-a]));part(cyl(r*0.3,0.1),m.dark,o,null,[PI/2,0,0]);return o;};

const pisah=()=>[L('Bukan ke situ. Baca petunjuk tentang bahannya sekali lagi.','Not there. Read the clue about the material once more.'),L('Belum tepat. Apa yang berbeda pada bahan-bahan itu?','Not quite. What is different about those materials?'),L('Belum urutannya. Apa yang harus terjadi sebelum itu?','Not in that order. What has to happen before that?')];
const jalan=()=>[L('Belum tepat. Cari aturan yang cocok untuk kedua contohnya.','Not quite. Look for a rule that fits both examples.'),L('Yang itu sudah sesuai pesanan. Bandingkan warna, tutup, dan garisnya.','That one matches the order. Compare the colour, the cap and the stripes.'),L('Belum tepat. Hitung dulu hasil untuk satu menit.','Not quite. First work out what happens in one minute.')];
const rapi=()=>[L('Belum tepat. Baca lagi tinggi batangnya pada garis angka.','Not quite. Read the height of the bars on the number lines again.'),'',L('Belum tepat. Pilih cara yang paling sedikit membuat sampah dan aman.','Not quite. Choose the way that is safe and makes the least rubbish.')];

K.addPack({
  units:[{id:'u44',premium:true,title:{id:'Pabrik Daur Ulang',en:'Recycling Factory'},color:CO,shade:SH}],
  episodes:[
  /* ---- materials ---- */
  {
    id:'pbr1',unit:'u44',no:121,says:pisah,
    title:{id:'Barang Lama, Bahan Baru',en:'Old Things, New Materials'},color:CO,shade:SH,icon:'bag',
    blurb:{id:'Di pabrik daur ulang: pilah menurut bahannya, kenali cara mesin memisahkan, dan buat kertas baru',en:'At the recycling factory: sort by material, see how machines separate things and make new paper'},time:240,max:370,
    goal:{id:'Barang bekas bisa menjadi bahan baru! Pilah menurut bahannya, cari tahu cara mesin memisahkannya, lalu ikuti perjalanan kertas.',
          en:'Used things can become new materials! Sort them by material, find out how machines separate them, then follow the journey of paper.'},
    how:{id:'Ketuk kotak yang tepat · pilih alat dan alasannya · ketuk langkah sesuai urutan · salah mengurangi 15 poin',en:'Tap the right box · choose the tool and the reason · tap the steps in order · a mistake costs 15 points'},
    build(G,R){
      const U=T.pabrik(R),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Pak Guru: "Mesin di belakang sedang bekerja. Kita tetap di dalam garis kuning."','Teacher: "The machines behind us are running. We stay inside the yellow lines."'));
      G.task('pilah',L('Pilah 6 barang bekas','Sort 6 used things'),6,12);
      G.task('sifat',L('Jawab 4 soal pemisah','Answer 4 separating questions'),4,20);
      G.task('kertas',L('Urutkan 5 langkah membuat kertas','Put 5 paper steps in order'),5,16);
      const card=U.card(''),{me}=orang(U,'guruL'),ps=pentas(U);
      const NB={plastik:L('Plastik','Plastic'),kertas:L('Kertas','Paper'),kaca:L('Kaca','Glass'),logam:L('Logam','Metal')};
      const NR={botol:[L('Botol air','Water bottle'),L('Ringan, bening, dan bisa ditekan.','Light, clear and easy to squeeze.')],ember:[L('Ember retak','Cracked bucket'),L('Ringan, kedap air, dan tidak berkarat.','Light, waterproof and it does not rust.')],wadah:[L('Wadah bekal','Lunch box'),L('Ringan dan lentur, tutupnya bisa ditekuk.','Light and bendy, and you can flex the lid.')],
        koran:[L('Koran lama','Old newspaper'),L('Bisa dilipat, disobek, dan menyerap air.','You can fold it and tear it, and it soaks up water.')],kardus:[L('Kotak kiriman','Parcel box'),L('Cokelat, bisa dilipat, dan rusak jika basah.','Brown, can be folded, and spoils when it gets wet.')],buku:[L('Buku tulis lama','Old exercise book'),L('Lembarannya tipis dan mudah disobek.','Its sheets are thin and easy to tear.')],
        stoples:[L('Stoples selai','Jam jar'),L('Bening, berat, dan bisa pecah.','Clear, heavy, and it can shatter.')],sirop:[L('Botol sirop','Syrup bottle'),L('Keras, licin, dan bisa pecah jika jatuh.','Hard, smooth, and it can shatter when it falls.')],
        kaleng:[L('Wadah susu bubuk','Milk powder tin'),L('Keras dan menempel pada magnet.','Hard, and it sticks to a magnet.')],minuman:[L('Wadah minuman','Drinks can'),L('Mengilap, ringan, dan bisa penyok.','Shiny, light, and it can be dented.')],tutup:[L('Tutup stoples','Jar lids'),L('Mengilap dan berdenting jika jatuh.','Shiny, and they clink when they fall.')]};
      const B6=pabrik.pilah(),kotak=[];let n=0,live=false,brg=null,al=null;
      const p1=()=>{if(!al){al=panggung(U,0,-0.35,0.72);pabrik.BAHAN.forEach((b,i)=>{const x=(i-1.5)*(tl?1.12:1.6),z=1.45,o=put(U,new THREE.Group(),x,0,z),w=tl?0.86:1.05;box(w,0.62,0.72,WM[b],o,[0,0.33,0]);box(w-0.12,0.02,0.6,m.dark,o,[0,0.645,0],null,false);for(const s of [-1,1]){box(0.05,0.07,0.76,m.white,o,[s*w/2,0.65,0],null,false);box(w,0.07,0.05,m.white,o,[0,0.65,s*0.36],null,false);}T.daur(grp(o,0,0.34,0.37),0.17,m.white);touch(o,[tl?1.08:1.4,1.0,1.1],[0,0.4,0]);const t=U.tag(grp(o,0,0,0.42),NB[b],{dy:0.02,below:true,cls:'big',color:CO});kotak.push([o,t]);
            o.userData.tap=()=>{if(!live||!G.running)return;const id=B6[n],w0=V(x,1.4,z);if(pabrik.BARANG[id]!==b){U.wrong(G,15,w0);G.say(pisah()[0]);U.hop(o,0.08,240);return;}live=false;K.sfx('pick');const q=brg,a=q.position.clone(),s=q.scale.x;K.tween(420,t=>{q.position.set(a.x+(x-a.x)*t,a.y+Math.sin(t*PI)*1.1+0.35*t,a.z+(z-a.z)*t);q.scale.setScalar(s*(1-0.55*t));});G.done('pilah',w0);
              U.after(900,()=>{gone(U,q);if(++n<6)p1();else{gone(U,al);kotak.forEach(([g,t])=>{t.remove();gone(U,g);});q2.show();}});};});}
        const id=B6[n];brg=put(U,new THREE.Group(),0,0.08,-0.35);BR[id](brg);brg.rotation.y=-0.25;brg.scale.setScalar(1.15);U.hop(brg,0.25);live=true;card.title(L(`Pilah barang ${n+1} dari 6`,`Sort the things ${n+1} of 6`));card.set(big(NR[id][0],19)+para(NR[id][1])+para(L('Terbuat dari apa barang ini? Ketuk kotaknya.','What is it made of? Tap the box.'),'margin:0;font-weight:900'));card.fold(false);};
      const QS={magnet:[L('Kaleng baja tercampur dengan botol plastik di ban berjalan. Alat apa yang hanya menarik kalengnya?','Steel cans are mixed with plastic bottles on the belt. Which tool pulls out only the cans?'),L('Magnet','A magnet'),L('Kipas angin','A fan'),L('Bak air','A water tank')],
        angin:[L('Kertas tipis tercampur dengan botol kaca. Cara apa yang cepat memisahkannya?','Thin paper is mixed with glass bottles. What separates them quickly?'),L('Meniupkan angin kencang','Blowing strong air'),L('Mendekatkan magnet','Holding a magnet near them'),L('Menyinarinya dengan lampu','Shining a lamp on them')],
        ayak:[L('Kepingan kaca besar tercampur dengan pasir halus. Alat apa yang memisahkannya?','Large pieces of glass are mixed with fine sand. Which tool separates them?'),L('Ayakan','A sieve'),L('Magnet','A magnet'),L('Timbangan','A scale')],
        air:[L('Cacahan tutup botol mengapung, tetapi cacahan botolnya tenggelam. Alat apa yang memisahkannya?','The bits of bottle caps float, but the bits of the bottles sink. Which tool separates them?'),L('Bak air','A water tank'),L('Magnet','A magnet'),L('Kipas angin','A fan')],
        cuci:[L('Mengapa botol dan kaleng dibilas dulu sebelum didaur ulang?','Why do we rinse bottles and cans before they are recycled?'),L('Supaya sisa makanan tidak mengotori bahan lain','So that leftover food does not spoil other materials'),L('Supaya menjadi lebih berat','To make them heavier'),L('Supaya warnanya berubah','To change their colour')],
        cacah:[L('Mengapa plastik bekas dicacah menjadi kepingan kecil?','Why is used plastic shredded into small pieces?'),L('Supaya mudah dicuci dan dilelehkan','So that it is easy to wash and melt'),L('Supaya cepat berkarat','So that it rusts quickly'),L('Supaya menjadi kertas','So that it turns into paper')]};
      const q2=quiz(U,G,card,{list:pabrik.sifat().map(id=>({id,opsi:QS[id].slice(1)})),task:'sifat',title:i=>L(`Cara memisahkan ${i+1} dari 4`,`How to separate ${i+1} of 4`),hint:()=>pisah()[1],body:q=>para(QS[q.id][0],'margin:0'),show:q=>ps.tampil(SF[q.id]),pos:()=>V(0,2,0.6),next:()=>{ps.hapus();p3();}});
      const NK={kumpul:L('Dikumpulkan','Collected'),bubur:L('Dijadikan bubur','Made into pulp'),saring:L('Disaring','Strained'),tekan:L('Ditekan tipis','Pressed thin'),gulung:L('Digulung','Rolled up')};
      const p3=()=>{card.title(L('Kertas baru dari kertas lama','New paper from old paper'));card.set(para(L('Ketuk kelima langkahnya dari yang pertama.','Tap the five steps, starting with the first.'),'margin:0;font-weight:900'));card.fold(false);urut(U,G,{ids:pabrik.KERTAS,nama:NK,model:KT,task:'kertas',color:CO,s:0.9,hint:()=>pisah()[2],next:()=>wave(U,me)});};
      p1();
    }
  },
  /* ---- machines ---- */
  {
    id:'pbr2',unit:'u44',no:122,says:jalan,
    title:{id:'Mesin Pintar',en:'Clever Machines'},color:CO,shade:SH,icon:'toggle',
    blurb:{id:'Di pabrik daur ulang: tebak aturan mesin angka, temukan produk yang keliru, dan hitung hasilnya',en:'At the recycling factory: guess the rule of the number machine, find the faulty products and work out how much is made'},time:240,max:372,
    goal:{id:'Mesinnya menyala! Temukan aturan mesin angka, periksa produk yang tidak sesuai pesanan, lalu hitung berapa banyak yang dihasilkan.',
          en:'The machines are on! Find the rule of the number machine, check which products do not match the order, then work out how many are made.'},
    how:{id:'Cari aturan dari dua contoh · ketuk produk yang keliru · hitung hasil per menit · salah mengurangi 15 poin',en:'Find the rule from two examples · tap the faulty products · work with amounts per minute · a mistake costs 15 points'},
    build(G,R){
      const U=T.pabrik(R),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Bu Guru: "Mesin selalu mengikuti aturan yang sama. Kalau aturannya ketemu, hasilnya bisa ditebak."','Teacher: "A machine always follows the same rule. Once you find it, you can tell what comes out."'));
      G.task('mesin',L('Pecahkan 4 mesin angka','Solve 4 number machines'),4,20);
      G.task('periksa',L('Periksa 3 pesanan','Check 3 orders'),3,25);
      G.task('laju',L('Hitung 4 hasil mesin','Work out 4 machine results'),4,20);
      const card=U.card(''),{me}=orang(U),ps=pentas(U),kp=simpan(U),tg=[];const lepas=()=>tg.splice(0).forEach(t=>t.remove()),PN=(a,b)=>kiri(`${a} → ${b}`);
      let gir=[];U.tick(dt=>gir.forEach(([o,v])=>{o.rotation.z+=dt*v;}));
      const mesin=(q,jw)=>{lepas();ps.tampil(h=>{box(1.15,0.95,0.7,hijau,h,[0,0.6,0]);box(1.25,0.12,0.8,besi,h,[0,0.06,0]);part(new THREE.CylinderGeometry(0.36,0.2,0.3,4,1),steelD,h,[-0.3,1.22,0],[0,PI/4,0]);const a=roda(h,[-0.2,0.72,0.38],0.22,10,m.yellow),b=roda(h,[0.22,0.55,0.38],0.15,8,m.orange);gir=[[a,1.2],[b,-1.75]];box(0.55,0.1,0.45,m.dark,h,[0.8,0.3,0]);for(const [x,y] of [[tl?-0.8:-0.95,1.05],[tl?0.88:1.0,0.55]]){const k=box(0.36,0.3,0.36,kardusM,h,[x,y,0.05]);k.castShadow=true;}
          tg.push(U.tag(grp(h,tl?-0.8:-0.95,1.25,0.05),q.j==='balik'&&!jw?'?':String(q.x),{dy:0,cls:'big',color:CO}),U.tag(grp(h,tl?0.88:1.0,0.75,0.05),q.j==='balik'||jw?String(q.y):'?',{dy:0,cls:'big',color:'#c2333a'}));},{ry:0,r:tl?1.25:1.35,s:1.15});};
      const q1=quiz(U,G,card,{list:pabrik.mesin().map(q=>({...q,opsi:q.opsi.map(x=>kiri(x))})),task:'mesin',basis:28,title:i=>L(`Mesin angka ${i+1} dari 4`,`Number machine ${i+1} of 4`),hint:()=>jalan()[0],body:q=>para(L('Mesin ini selalu melakukan hal yang sama pada setiap angka.','This machine always does the same thing to every number.'))+big(q.contoh.map(([a,b])=>PN(a,b)).join('   '),20)+para(q.j==='balik'?L(`Keluar ${q.y}. Berapa angka yang masuk?`,`${q.y} comes out. Which number went in?`):L(`Masuk ${q.x}. Berapa angka yang keluar?`,`${q.x} goes in. Which number comes out?`),'margin:0;font-weight:900'),show:q=>mesin(q,false),right:q=>mesin(q,true),pos:()=>V(0,2.1,0.6),next:()=>{lepas();gir=[];ps.hapus();p2(0);}});
      /* part 2: six bottles, some do not match the order */
      const Q=pabrik.periksa(),NB={biru:L('Botol biru','Blue bottle'),hijau:L('Botol hijau','Green bottle'),ungu:L('Botol ungu','Purple bottle')},NT={merah:L('Tutup merah','Red cap'),kuning:L('Tutup kuning','Yellow cap'),putih:L('Tutup putih','White cap')};
      const p2=n=>{kp.clear();if(n===3){q3.show();return;}const q=Q[n];let ada=0,live=true;
        const isi=()=>{card.set(para(L('Semua botol harus seperti ini:','Every bottle has to look like this:'))+para([NB[q.s.badan],NT[q.s.tutup],q.s.garis===1?L('1 garis','1 stripe'):L(`${q.s.garis} garis`,`${q.s.garis} stripes`)].join(' · '),'font-weight:900;font-size:17px')+para(L(`Ada ${q.k} yang keliru. Ketuk semuanya. Ditemukan: ${ada}`,`${q.k} of them are wrong. Tap them all. Found: ${ada}`),'margin:0;font-weight:900'));};
        q.isi.forEach((o,i)=>{const [x,z]=kisiL(i,6,tl),g=kp.keep(panggung(U,x,z,0.6)),h=grp(g,0,0.08,0);produk(h,o);touch(g,[1.3,1.4,1.3],[0,0.55,0]);
          g.userData.tap=()=>{if(!live||!G.running||g.userData.set)return;const w=V(x,1.4,z);if(!o.rusak){U.wrong(G,15,w);G.say(jalan()[1]);U.hop(g,0.08,240);return;}g.userData.set=true;ada++;K.sfx('pick');U.hop(g,0.3);g.userData.alas.material.color.setHex(0xf2a08f);h.rotation.z=0.3;isi();if(ada===q.k){live=false;G.done('periksa',w);U.after(1500,()=>p2(n+1));}};});
        card.title(L(`Periksa pesanan ${n+1} dari 3`,`Check the order ${n+1} of 3`));isi();card.fold(false);};
      /* part 3: per minute, per box */
      const hasil=q=>{lepas();ps.tampil(h=>{const k=q.j==='dua'?2:1;for(let r=0;r<k;r++){const o=grp(h,0,0,k===2?(r?0.42:-0.42):0);o.scale.setScalar(k===2?0.85:1.05);const y=ban(o,1.7);box(0.5,0.62,0.6,r?m.orange:hijau,o,[-0.7,y+0.26,0]);for(let i=0;i<4;i++)gelas(o,[-0.25+i*0.3,y,0],bening,r?m.orange:m.blue,0.4);}if(q.j==='kemas')box(0.5,0.42,0.5,kardusM,h,[0.95,0.21,0.35]);},{ry:-0.2,r:tl?1.35:1.45,s:tl?1.05:1.15});};
      const QL={menit:q=>[L(`Satu mesin membuat ${q.a} botol setiap menit.`,`One machine makes ${q.a} bottles every minute.`),L(`Berapa botol dalam ${q.m} menit?`,`How many bottles in ${q.m} minutes?`)],kemas:q=>[L(`Ada ${q.t} botol. Satu kardus berisi ${q.k} botol.`,`There are ${q.t} bottles. One box holds ${q.k} bottles.`),L('Berapa kardus yang dibutuhkan?','How many boxes are needed?')],
        dua:q=>[L(`Mesin hijau membuat ${q.a} botol per menit, mesin oranye ${q.b} botol per menit.`,`The green machine makes ${q.a} bottles per minute, the orange one ${q.b}.`),L(`Berapa botol dari kedua mesin dalam ${q.m} menit?`,`How many do both machines make in ${q.m} minutes?`)],lama:q=>[L(`Ada pesanan ${q.t} botol. Mesin membuat ${q.a} botol setiap menit.`,`There is an order for ${q.t} bottles. The machine makes ${q.a} every minute.`),L('Berapa menit sampai pesanannya selesai?','How many minutes until the order is ready?')]};
      const q3=quiz(U,G,card,{list:pabrik.laju().map(q=>({...q,opsi:q.opsi.map(x=>kiri(x))})),task:'laju',basis:28,title:i=>L(`Hasil mesin ${i+1} dari 4`,`What the machine makes ${i+1} of 4`),hint:q=>q.j==='kemas'?L('Belum tepat. Bagi semua botol dengan isi satu kardus.','Not quite. Divide all the bottles by what one box holds.'):jalan()[2],body:q=>para(QL[q.j](q)[0])+para(QL[q.j](q)[1],'margin:0;font-weight:900'),show:hasil,pos:()=>V(0,2,0.6),next:()=>wave(U,me)});
      q1.show();
    }
  },
  /* ---- running the factory ---- */
  {
    id:'pbr3',unit:'u44',no:123,says:()=>rapi().filter(Boolean),
    title:{id:'Pabrik Tanpa Sisa',en:'Nothing Goes to Waste'},color:CO,shade:SH,icon:'puzzle',
    blurb:{id:'Di pabrik daur ulang: baca diagram batang, sambungkan pipa air, dan pilih kebiasaan yang bijak',en:'At the recycling factory: read a bar chart, connect the water pipes and choose wise habits'},time:245,max:370,
    goal:{id:'Kini kamu kepala pabrik! Baca hasil hari ini di diagram, putar pipa sampai airnya mengalir, lalu pilih kebiasaan yang bijak.',
          en:'Now you are in charge of the factory! Read today\'s results in the chart, turn the pipes until the water flows, then choose wise habits.'},
    how:{id:'Baca tinggi batangnya · ketuk pipa untuk memutarnya · pilih yang paling bijak · salah mengurangi 15 poin',en:'Read the height of the bars · tap a pipe to turn it · choose what is wisest · a mistake costs 15 points'},
    build(G,R){
      const U=T.pabrik(R),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Pak Guru: "Air pencuci di pabrik ini disaring, lalu dipakai lagi."','Teacher: "The washing water in this factory is filtered and used again."'));
      G.task('data',L('Baca diagram 4 kali','Read the chart 4 times'),4,18);
      G.task('pipa',L('Sambungkan 3 saluran pipa','Connect 3 pipelines'),3,28);
      G.task('bijak',L('Pilih 4 kebiasaan bijak','Choose 4 wise habits'),4,19);
      const card=U.card(''),{me}=orang(U,'guruL'),ps=pentas(U),kp=simpan(U),KG=x=>kiri(x+' kg');
      const NB={plastik:L('Plastik','Plastic'),kertas:L('Kertas','Paper'),kaca:L('Kaca','Glass'),logam:L('Logam','Metal')};
      const P=pabrik.data();
      const papan=()=>{const g=kp.keep(put(U,new THREE.Group(),0,0,0.35)),W=tl?2.7:3.3,HH=2.0,o=grp(g,0,0.14,0);o.rotation.x=tl?-0.4:-0.28;for(const s of [-1,1])box(0.12,0.2,0.7,besi,g,[s*W*0.4,0.1,0.1]);box(W+0.12,HH+0.12,0.1,hijau,o,[0,HH/2,-0.06]);box(W,HH,0.03,m.white,o,[0,HH/2,0],null,false);
        const x0=-W/2+0.42,y0=0.3,s=(HH-0.45)/100,w=W-0.55;for(let v=0;v<=100;v+=10){box(w,v?0.008:0.02,0.008,v%20?M(0xdfe5e8):M(0xaab4ba),o,[x0+w/2,y0+v*s,0.02],null,false);if(v%20===0)teks(o,String(v),0.3,0.17,[x0-0.19,y0+v*s,0.03],null,'#4a5661');}
        pabrik.BAHAN.forEach((b,i)=>{const h=P.v[i]*s,x=x0+w*(i+0.5)/4;box(w*0.13,h,0.12,WM[b],o,[x,y0+h/2,0.08]);teks(o,NB[b],w*0.24,0.19,[x,0.14,0.03]);});U.hop(g,0.2);};
      const QD={kedua:()=>L('Bahan apa yang terbanyak kedua?','Which material is the second most?'),selisih:()=>L('Berapa selisih bahan yang paling banyak dan yang paling sedikit?','What is the difference between the most and the least?'),gabung:q=>L(`Berapa jumlah kedua bahan ini: ${NB[q.p[0]]} dan ${NB[q.p[1]]}?`,`How much are these two together: ${NB[q.p[0]]} and ${NB[q.p[1]]}?`),target:q=>L(`Target hari ini ${KG(q.T)} untuk semua bahan. Masih kurang berapa?`,`Today's target is ${KG(q.T)} for all the materials. How much is still missing?`)};
      const q1=quiz(U,G,card,{list:P.list.map(q=>({...q,opsi:q.opsi.map(x=>q.j==='kedua'?NB[x]:KG(x))})),task:'data',basis:28,title:i=>L(`Diagram batang ${i+1} dari 4`,`The bar chart ${i+1} of 4`),hint:()=>rapi()[0],body:q=>para(L('Diagram ini menunjukkan bahan yang diolah hari ini dalam kilogram.','The chart shows the materials handled today, in kilograms.'))+para(QD[q.j](q),'margin:0;font-weight:900'),pos:()=>V(0,2.3,0.6),next:()=>{kp.clear();p2(0);}});
      /* part 2: turn the pipes; the water shows how far it gets */
      const Q=pabrik.pipa(),kering=M(0xb4bec5),basah=M(0x3aa5dd);
      const p2=n=>{kp.clear();if(n===3){q3.show();return;}const q=Q[n],r=q.r.slice(),d=tl?(q.w===3?1.05:0.95):0.98,zc=tl?0.85:0.6,X0=x=>(x-(q.w-1)/2)*d,Z0=y=>zc+(y-(q.h-1)/2)*d;let live=true;
        const al=kp.keep(put(U,new THREE.Group(),0,0,zc));box(q.w*d+0.14,0.05,q.h*d+0.14,besi,al,[0,0.02,0]);
        const ujungP=(x,z,mt,s)=>{const o=kp.keep(put(U,new THREE.Group(),x,0,z));part(cyl(0.12,0.4),mt,o,[0,0.2,0],[0,0,PI/2]);part(cyl(0.17,0.07),steelD,o,[s*0.17,0.2,0],[0,0,PI/2]);return o;};ujungP(X0(0)-d*0.5-0.2,Z0(q.dari),basah,1);const akhir=ujungP(X0(q.w-1)+d*0.5+0.2,Z0(q.ke),kering,-1),mA=akhir.children[0];
        kp.keep(U.tag(kp.keep(put(U,new THREE.Group(),X0(0)-d*0.5-0.2,0.4,Z0(q.dari))),L('Air masuk','Water in'),{dy:0,cls:'big',color:CO}));kp.keep(U.tag(kp.keep(put(U,new THREE.Group(),X0(q.w-1)+d*0.5+0.2,0.4,Z0(q.ke))),L('Air keluar','Water out'),{dy:0,cls:'big',color:'#c2333a'}));
        const ub=q.t.map((t,i)=>{const o=kp.keep(put(U,new THREE.Group(),X0(i%q.w),0.05,Z0(Math.floor(i/q.w)))),h=grp(o),pj=[];box(d*0.95,0.04,d*0.95,lantaiM,o,[0,0.02,0]);if(t==='I'){pj.push(part(cyl(0.12,d*0.96),kering,h,[0,0.17,0],[PI/2,0,0]));}else{pj.push(tabung(h,[[0,0.17,-d*0.48],[0,0.17,-d*0.2],[d*0.06,0.17,-d*0.06],[d*0.2,0.17,0],[d*0.48,0.17,0]],0.12,kering,false,22));}
          for(const s of pabrik.ujung(t,0)){const a=s*PI/2;ring(h,0.125,0.03,steelD,[Math.sin(a)*d*0.45,0.17,-Math.cos(a)*d*0.45],[0,s%2?PI/2:0,0]);}h.rotation.y=-r[i]*PI/2;touch(o,[d*0.96,0.45,d*0.96],[0,0.15,0]);
          o.userData.tap=()=>{if(!live||!G.running)return;r[i]=(r[i]+1)%4;K.sfx('pick');const a=h.rotation.y;K.tween(180,k=>{h.rotation.y=a-PI/2*k;if(k===1)h.rotation.y=-r[i]*PI/2;});cek();};return pj;});
        const warna=(o,mt)=>{const f=x=>{if(x.isMesh)x.material=mt;};if(o&&o.traverse)o.traverse(f);};
        const cek=()=>{const a=pabrik.alir(q,r);ub.forEach((pj,i)=>pj.forEach(o=>warna(o,a.lewat.includes(i)?basah:kering)));if(a.ok&&live){live=false;warna(mA,basah);G.done('pipa',V(0,1.8,zc));U.after(1900,()=>p2(n+1));}};cek();
        card.title(L(`Saluran air ${n+1} dari 3`,`The water line ${n+1} of 3`));card.set(para(L('Air masuk dari kiri dan harus keluar di kanan.','The water comes in on the left and has to go out on the right.'))+para(L('Ketuk pipa untuk memutarnya. Pipa biru sudah berisi air.','Tap a pipe to turn it. Blue pipes already have water in them.'),'margin:0;font-weight:900'));card.fold(false);};
      const QB={duasisi:[L('Kertasmu baru terpakai satu sisi. Apa yang sebaiknya kamu lakukan?','Only one side of your paper has been used. What should you do?'),L('Memakai sisi yang masih kosong','Use the empty side'),L('Langsung membuangnya','Throw it away at once'),L('Membakarnya di halaman','Burn it in the yard')],
        pecah:[L('Ada gelas pecah. Bagaimana orang dewasa membuangnya supaya petugas sampah aman?','A glass is broken. How does a grown-up throw it away so that the collectors stay safe?'),L('Dibungkus tebal dan diberi tulisan','Wrapped thickly and labelled'),L('Dimasukkan begitu saja ke kantong tipis','Just dropped into a thin bag'),L('Ditinggalkan di pinggir jalan','Left at the side of the road')],
        lipat:[L('Kardus besar cepat memenuhi kotak daur ulang. Apa yang bisa kita lakukan?','Big boxes fill the recycling bin quickly. What can we do?'),L('Melipatnya sampai pipih','Fold them flat'),L('Membasahinya dengan air','Make them wet'),L('Mengisinya dengan batu','Fill them with stones')],
        minyak:[L('Kotak makanan ini penuh minyak. Bolehkah dicampur dengan kertas bersih?','This food box is full of oil. May it go in with the clean paper?'),L('Tidak, minyaknya merusak kertas lain','No, the oil spoils the other paper'),L('Boleh, minyak membuat kertas kuat','Yes, oil makes paper strong'),L('Boleh, semua kotak sama saja','Yes, all boxes are the same')],
        mainan:[L('Mainanmu masih bagus, tetapi sudah tidak kamu pakai. Apa yang paling baik?','Your toy is still good, but you do not use it any more. What is best?'),L('Memberikannya kepada yang membutuhkan','Give it to someone who needs it'),L('Membuangnya ke sungai','Throw it into the river'),L('Merusaknya supaya muat di tempat sampah','Break it so that it fits in the bin')],
        minum:[L('Kita akan jalan-jalan seharian. Bagaimana supaya tidak banyak sampah botol?','We are going out for the whole day. How do we avoid lots of empty bottles?'),L('Membawa botol minum sendiri','Bring our own drinking bottles'),L('Membeli botol kecil lebih banyak','Buy more small bottles'),L('Tidak minum sama sekali','Not drink at all')]};
      const q3=quiz(U,G,card,{list:pabrik.bijak().map(id=>({id,opsi:QB[id].slice(1)})),task:'bijak',title:i=>L(`Kebiasaan bijak ${i+1} dari 4`,`Wise habits ${i+1} of 4`),hint:()=>rapi()[2],body:q=>para(QB[q.id][0],'margin:0'),show:q=>ps.tampil(BJ[q.id]),pos:()=>V(0,2,0.6),next:()=>wave(U,me)});
      papan();q1.show();
    }
  }]
});
})();
