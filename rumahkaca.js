/* Episode pack: Unit "Rumah Kaca Pintar" (rkc1-rkc3): growing without soil, sensors and mixing plant food; IF-THEN rules, a temperature graph and pump times; fractions of a bed, growth and the way to the harvest.
   Needs tempat.js to tempat5.js (rumahKaca, selada) before it in index.json. tumbuhan.js already has the parts of a plant and photosynthesis: not repeated here.
   Everything is picked at random by K.rumahkaca, plain data without 3D, checked by test/rumahkaca.mjs. */
(function(){
const rnd=n=>Math.floor(Math.random()*n);
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};
const lain=(b,s)=>shuffle([...new Set(s)].filter(x=>x!==b&&(typeof x!=='number'||x>0))).slice(0,2);

const rumahkaca={
  BUTUH:['akar','udara','hangat','buka','hemat','lebah'],butuh:()=>shuffle(rumahkaca.BUTUH).slice(0,4), // the first answer is right
  SENSOR:['suhu','lembap','cahaya','air','waktu'],
  sensor:()=>shuffle(rumahkaca.SENSOR).slice(0,4).map(id=>({id,ids:[id,...shuffle(rumahkaca.SENSOR.filter(x=>x!==id)).slice(0,2)]})),
  // plant food: a ml for every litre of water
  campur(){return ['kali','balik','banding','isi'].map(j=>{const a=2+rnd(5),n=5+rnd(8),p=2+rnd(2),k=3+rnd(4),q=10+5*rnd(3),s=3+rnd(6),x={kali:a*n,balik:n,banding:a*k,isi:a*(q-s)}[j];
      return {j,a,n,p,k,q,s,opsi:[x,...lain(x,{kali:[a+n,a*(n+1),a*(n-1),a*n+10],balik:[n+1,n-1,n+2,a*n-a],banding:[a+k,a*p*k,a*(k+1),a*(k-1)],isi:[a*q,a*s,a*(q-s)+a,q-s]}[j])]};});},
  /* rules for the computer. k: conditions [sensor, '>' or '<', number], h: 'dan' (all of them) or 'atau' (at least one) */
  ALAT:['kipas','pompa','lampu'],
  benar:(k,b)=>k[1]==='>'?b[k[0]]>k[2]:b[k[0]]<k[2],
  nyala:(r,b)=>r.h==='atau'?r.k.some(k=>rumahkaca.benar(k,b)):r.k.every(k=>rumahkaca.benar(k,b)),
  aturan(){return [0,0,1,2].map(no=>{const S=[['suhu','>',28+rnd(4)],['lembap','<',40+5*rnd(3)],['cahaya','<',30+5*rnd(3)]],A=rumahkaca.ALAT,r=A.map((alat,i)=>({alat,h:'dan',k:[S[i]]}));
      if(no){const i=rnd(3),x=[1,2,0][i];r[i]={alat:A[i],h:no===1?'dan':'atau',k:[S[i],no===1&&i===2?['suhu','<',S[0][2]]:S[x]]};}
      for(;;){const b={suhu:20+rnd(19),lembap:20+5*rnd(13),cahaya:10+5*rnd(17)},j=r.map(q=>rumahkaca.nyala(q,b)),n=j.filter(Boolean).length;if(!n||n===3||S.some(([s,,v])=>Math.abs(b[s]-v)<2))continue;
        const w=r.find(q=>q.k.length>1);if(w){const u=w.k.map(k=>rumahkaca.benar(k,b));if(u[0]===u[1])continue;}return {r,b,jawab:j};}});},
  JAM:[6,8,10,12,14,16],
  // the temperature on one day: up to one highest point, then down; even numbers
  grafik(){for(;;){const p=2+rnd(3),t=[18+2*rnd(3)];for(let i=1;i<6;i++)t.push(t[i-1]+(i<=p?1:-1)*2*(1+rnd(3)));if(Math.min(...t)<16||Math.max(...t)>36)continue;const B=[26,28,30][rnd(3)],n=t.filter(x=>x>B).length;if(n<1||n>4||t.includes(B))continue;
      const a=rnd(6),u=1+rnd(p),d=t[u]-t[u-1];return {t,list:[{j:'baca',i:a,opsi:[t[a],...lain(t[a],[t[a]+2,t[a]-2,t[a]+4])]},{j:'puncak',opsi:[p,p-1,p+1]},{j:'naik',i:u-1,i2:u,opsi:[d,...lain(d,[d+2,d-2,d+4,t[u]])]},{j:'atas',B,opsi:[n,...lain(n,[n+1,n-1,n+2,6-n])]}]};}},
  jam:x=>String(Math.floor(x/60)).padStart(2,'0')+':'+String(x%60).padStart(2,'0'),
  // the pump: on for a minutes at the start of every c minutes
  pompa(){return shuffle(['kali','menit','jam','air']).map(j=>{const c=[10,12,15,20,30][rnd(5)],a=2+rnd(4),z=3+rnd(3),m=60*(7+rnd(4)),n=3+rnd(2),v=3+rnd(6),x={kali:60/c,menit:a*60/c,jam:m+(n-1)*c,air:v*60/c}[j];
      return {j,c,a,m,n,v,z,opsi:[x,...lain(x,{kali:[60/c+1,60/c+2,c,60/c-1],menit:[a*60/c+a,a*60/c-a,a+c,60-a],jam:[m+n*c,m+(n-2)*c,m+(n-1)*c+5],air:[v*60/c+v,v*60/c-v,v+c,v*c]}[j])]};});},
  // a bed of 12 cells; sisa: the fraction is of what is left
  LAHAN:12,PETAK:['selada','tomat','cabai'],
  lahan(){const N=12,f=s=>{const [a,b]=s[rnd(s.length)];return {a,b};},P=()=>shuffle(rumahkaca.PETAK),h=(p,a,b,n,sisa)=>({id:p,a,b,n,sisa:!!sisa});
    const x=f([[1,4],[1,3],[1,6],[2,6],[2,4]]),A=P();let y,z;do{y=f([[1,4],[1,3],[1,6],[5,12]]);z=f([[1,4],[1,3],[2,6],[1,2]]);}while(y.b===z.b||y.a*N/y.b+z.a*N/z.b>10);const B=P(),u=f([[1,3],[1,2],[1,4]]),s=N-u.a*N/u.b,w=f([[1,2],[1,3],[1,4],[2,3]].filter(q=>s*q[0]%q[1]===0)),C=P();
    return [[h(A[0],x.a,x.b,x.a*N/x.b)],[h(B[0],y.a,y.b,y.a*N/y.b),h(B[1],z.a,z.b,z.a*N/z.b)],[h(C[0],u.a,u.b,u.a*N/u.b),h(C[1],w.a,w.b,s*w.a/w.b,true)]];},
  // five weeks of growth, in centimetres
  tumbuh(){for(;;){const t=[2+rnd(4)];for(let i=1;i<5;i++)t.push(t[i-1]+2+rnd(8));const d=t.slice(1).map((x,i)=>x-t[i]),mx=Math.max(...d),i=rnd(3),g=t[i+2]-t[i];if(d.filter(x=>x===mx).length>1)continue;const c=d.indexOf(mx),e=2+rnd(4),s=4+rnd(6),w=5+rnd(4),r=6+rnd(6),k=1+rnd(3),o=shuffle([0,1,2,3].filter(x=>x!==c)).slice(0,2),p=s+e*(w-1);
      return {t,list:[{j:'tambah',i,i2:i+2,opsi:[g,...lain(g,[g+1,g-1,g+2,t[i+2]])]},{j:'cepat',opsi:[c,...o]},{j:'duga',s,e,w,opsi:[p,...lain(p,[s+e*w,p-e,e*w,p+2])]},{j:'rata',v:shuffle([r-k,r,r+k]),opsi:[r,...lain(r,[r+1,r-1,r+k,3*r])]}]};}},
  PANEN:['semai','daun','pindah','besar','panen']
};
K.rumahkaca=rumahkaca;
if(!K.kit||!K.tempat||!K.tempat.rumahKaca)return; // plain data only (tests)

const {m,PI,V}=K.kit,L=K.kit.L||((id)=>id),T=K.tempat,{box,part,ell,lathe,M}=K,X=T.mat;
const {put,grp,wave,para,big,cyl,ball,cone,quiz,tunjuk,urut,touch,panggung,simpan}=T.alat,{tall,glow,ring,keliling,batang,tabung,tulis,orang,pentas}=T.alat2;
const CO='#3d7d2f',SH='#28561e',dua=THREE.DoubleSide;
const besi=M(0x5f6871),steelD=M(0x8f9aa4,{rough:0.45}),daunM=M(0x57a846),daunT=M(0x3f8a3a),akarM=M(0xf0e6cf),tanahM=M(0x6b4a30),airM=M(0x6cc4ea,{opacity:0.6}),kacaM=M(0xcfeefa,{opacity:0.4}),kacaD=M(0x33424f),spons=M(0xf1d98b);
const kiri=t=>'\u2066'+t+'\u2069',jam=x=>kiri(rumahkaca.jam(x));
const teks=(g,t,w,h,p,rot,c='#17202b')=>{const o=tulis(t,w,h,c);o.position.set(...p);if(rot)o.rotation.set(...rot);g.add(o);return o;};
const tombol=(t,on=true)=>`<div class="opts"><button type="button" data-go="1"${on?'':' disabled'} style="flex-basis:100%;min-height:46px">${T.esc(t)}</button></div>`;

/* ---------- plants and things ---------- */
const akar=(g,p,s=1)=>{for(let i=0;i<6;i++){const a=i*PI/3;tabung(g,[[p[0],p[1],p[2]],[p[0]+Math.sin(a)*0.07*s,p[1]-0.14*s,p[2]+Math.cos(a)*0.07*s],[p[0]+Math.sin(a+0.5)*0.05*s,p[1]-0.32*s,p[2]+Math.cos(a+0.5)*0.05*s]],0.01*s,akarM,false,10);}};
const buah=(g,mt,h=0.85)=>{batang(g,[0,0,0],[0,h,0],0.03,daunT);for(let i=0;i<6;i++){const s=i%2?1:-1;part(ell(0.17,0.03,0.09,14,8),i%3?daunM:daunT,g,[s*0.14,0.18+i*h*0.14,0.03],[0,i,s*0.35]);}for(const [x,y,z] of [[0.12,0.35,0.12],[-0.12,0.52,0.1],[0.1,0.68,0.08]])part(mt===m.orange?ell(0.045,0.12,0.045):ball(0.09,18,14),mt,g,[x,y*h/0.85,z]);};
const TN={selada:g=>T.selada(g,[0,0,0],1.9),tomat:g=>buah(g,m.red,0.62),cabai:g=>buah(g,m.orange,0.58)};
const tangki=(g,w=1.3,y=0.55)=>{box(w,0.05,0.7,steelD,g,[0,0.03,0]);box(w*0.98,y-0.05,0.67,airM,g,[0,y/2+0.02,0],null,false);for(const x of [-1,1])for(const z of [-1,1])box(0.03,0.8,0.03,steelD,g,[x*w/2,0.4,z*0.35],null,false);for(const z of [-1,1])box(w,0.03,0.03,steelD,g,[0,0.8,z*0.35],null,false);for(const x of [-1,1])box(0.03,0.03,0.7,steelD,g,[x*w/2,0.8,0],null,false);};
const rumah=(g,buka)=>{for(const x of [-0.6,0.6])for(const z of [-0.35,0.35])box(0.04,0.7,0.04,m.white,g,[x,0.35,z]);box(1.2,0.7,0.7,kacaM,g,[0,0.35,0],null,false);for(const s of [-1,1]){const o=grp(g,0,1.06,s*0.02);o.rotation.x=s*(buka&&s>0?0.35:0.82);const p=box(1.24,0.02,0.55,kacaM,o,[0,0,s*0.27],null,false);p.renderOrder=2;for(const x of [-0.6,0,0.6])box(0.03,0.03,0.55,m.white,o,[x,0,s*0.27]);box(1.24,0.03,0.03,m.white,o,[0,0,s*0.54]);}for(const x of [-0.35,0,0.35])T.selada(g,[x,0.03,0],1.4);};
const BT={
  akar(g){tangki(g);box(1.3,0.07,0.68,m.white,g,[0,0.62,0]);for(const x of [-0.38,0,0.38]){T.selada(g,[x,0.66,0],1.6);akar(g,[x,0.58,0],1.1);}},
  udara(g){tangki(g);box(1.3,0.07,0.68,m.white,g,[0,0.62,0]);for(const x of [-0.3,0.3]){T.selada(g,[x,0.66,0],1.6);akar(g,[x,0.58,0],0.8);}box(0.4,0.07,0.12,m.blue,g,[0,0.09,0.1]);tabung(g,[[0.2,0.1,0.1],[0.55,0.15,0.1],[0.62,0.6,0.1],[0.85,0.75,0.1]],0.02,m.dark,false,18);for(let i=0;i<14;i++)part(ball(0.025+(i%3)*0.01,10,8),glow(0xf2fbff),g,[-0.17+(i%5)*0.085,0.16+(i%7)*0.055,0.1+(i%2)*0.08],null,false);},
  hangat(g){rumah(g);part(ball(0.17),glow(0xffd24a),g,[-0.75,1.45,-0.2],null,false);keliling(8,a=>batang(g,[-0.75+Math.sin(a)*0.22,1.45+Math.cos(a)*0.22,-0.2],[-0.75+Math.sin(a)*0.31,1.45+Math.cos(a)*0.31,-0.2],0.014,glow(0xffd24a)));for(const x of [-0.25,0.15])batang(g,[x-0.35,1.35,0.1],[x,0.95,0.1],0.014,glow(0xffd24a));},
  buka(g){rumah(g,true);const o=grp(g,0.85,0.75,0.2);part(cyl(0.05,0.6),m.white,o);part(ball(0.09),m.red,o,[0,-0.33,0]);box(0.03,0.52,0.02,m.red,o,[0,0,0.05],null,false);},
  hemat(g){part(cyl(0.3,0.5),M(0x3f86c2),g,[-0.55,0.25,0]);part(cyl(0.1,1.1),m.white,g,[0.15,0.95,0],[0,0,PI/2]);for(let i=0;i<3;i++)T.selada(g,[-0.2+i*0.35,1.04,0],1.3);tabung(g,[[-0.55,0.5,0],[-0.62,0.8,0],[-0.55,0.97,0],[-0.4,0.95,0]],0.035,m.blue,false,20);tabung(g,[[0.7,0.95,0],[0.85,0.85,0],[0.8,0.2,0],[0.4,0.1,0],[-0.25,0.12,0]],0.035,m.blue,false,30);for(const [x,y,r] of [[-0.6,0.68,0],[0.83,0.5,PI],[0.2,0.1,PI/2]])part(cone(0.08,0.14,14),m.yellow,g,[x,y,0.06],[0,0,r],false);},
  lebah(g){const o=grp(g,-0.2,0,0);batang(o,[0,0,0],[0,0.62,0],0.03,daunT);for(const s of [-1,1])part(ell(0.2,0.03,0.1),daunM,o,[s*0.18,0.28,0],[0,0,s*0.4]);const b=grp(o,0,0.7,0.05);b.rotation.x=0.9;keliling(5,a=>part(ell(0.07,0.03,0.17),m.yellow,b,[Math.sin(a)*0.17,0,Math.cos(a)*0.17],[0,a,0]));part(cone(0.06,0.16,12),m.orange,b,[0,0.07,0]);const l=grp(g,0.32,1.0,0.12,0.3);l.rotation.z=0.25;part(ell(0.17,0.11,0.11),m.yellow,l);for(const x of [-0.08,0.02])ring(l,0.105,0.02,m.dark,[x,0,0],[0,PI/2,0]);part(ball(0.08),m.dark,l,[-0.2,0.01,0]);for(const s of [-1,1])part(ell(0.07,0.015,0.13),M(0xeaf6fc,{opacity:0.8}),l,[0.02,0.12,s*0.1],[s*0.5,0,0],false);}
};
const layar=(g,p,t,c)=>{const o=grp(g,...p);box(0.6,0.38,0.09,m.white,o);box(0.5,0.28,0.02,kacaD,o,[0,0,0.05],null,false);teks(o,t,0.44,0.2,[0,0,0.063],null,c);return o;};
const SN={
  suhu(g){part(cyl(0.1,0.95),m.white,g,[0,0.65,0]);part(ball(0.17),m.red,g,[0,0.17,0]);box(0.05,0.55,0.03,m.red,g,[0,0.5,0.095],null,false);for(let i=0;i<6;i++)box(0.09,0.012,0.02,m.dark,g,[0.05,0.45+i*0.11,0.09],null,false);part(ball(0.1),m.white,g,[0,1.12,0]);},
  lembap(g){part(new THREE.CylinderGeometry(0.4,0.3,0.42,30),M(0xc8693d),g,[0,0.21,0]);part(cyl(0.36,0.03),tanahM,g,[0,0.42,0],null,false);T.selada(g,[-0.14,0.43,0],1.2);for(const x of [0.12,0.22])batang(g,[x,0.4,0.05],[x,0.75,0.05],0.018,X.steel);box(0.2,0.25,0.08,m.blue,g,[0.17,0.85,0.05]);part(ball(0.05),X.water,g,[0.17,0.87,0.11],null,false);},
  cahaya(g){part(cyl(0.3,0.12),m.dark,g,[0,0.06,0]);part(cyl(0.05,0.5),steelD,g,[0,0.35,0]);part(cyl(0.25,0.1),m.white,g,[0,0.62,0]);part(new THREE.SphereGeometry(0.2,24,12,0,PI*2,0,PI/2),kacaM,g,[0,0.67,0],null,false);part(cyl(0.13,0.03),m.orange,g,[0,0.69,0],null,false);const o=grp(g,0.38,1.15,0);part(ball(0.1),glow(0xffd24a),o,null,null,false);keliling(8,a=>batang(o,[Math.sin(a)*0.14,Math.cos(a)*0.14,0],[Math.sin(a)*0.2,Math.cos(a)*0.2,0],0.012,glow(0xffd24a)));},
  air(g){part(new THREE.CylinderGeometry(0.4,0.4,0.85,34,1,true),kacaM,g,[0,0.43,0],null,false).material.side=dua;part(cyl(0.385,0.42),airM,g,[0,0.22,0],null,false);ring(g,0.4,0.02,X.steel,[0,0.85,0],[PI/2,0,0]);batang(g,[0.12,0.1,0],[0.12,1.1,0],0.02,X.steel);part(cyl(0.13,0.12),m.red,g,[0.12,0.46,0]);box(0.24,0.16,0.14,m.white,g,[0.12,1.12,0]);},
  waktu(g){part(cyl(0.42,0.12),m.white,g,[0,0.55,0],[PI/2,0,0]);ring(g,0.42,0.045,m.orange,[0,0.55,0]);keliling(12,a=>box(0.02,0.07,0.01,m.dark,g,[Math.sin(a)*0.34,0.55+Math.cos(a)*0.34,0.065],[0,0,-a],false));batang(g,[0,0.55,0.08],[0,0.8,0.08],0.018,m.dark);batang(g,[0,0.55,0.08],[0.16,0.48,0.08],0.018,m.red);box(0.5,0.08,0.3,m.orange,g,[0,0.06,0]);}
};
const PN={
  semai(g){box(1.0,0.16,0.7,m.dark,g,[0,0.1,0]);for(let i=0;i<6;i++){const x=-0.32+(i%3)*0.32,z=-0.16+Math.floor(i/3)*0.32;box(0.24,0.12,0.24,spons,g,[x,0.2,z]);part(ell(0.035,0.02,0.02),m.woodD,g,[x,0.27,z],[0,i,0],false);}},
  daun(g){box(0.4,0.26,0.4,spons,g,[0,0.14,0]);batang(g,[0,0.27,0],[0,0.55,0],0.022,M(0x9bd46a));for(const s of [-1,1])part(ell(0.14,0.03,0.08),daunM,g,[s*0.12,0.58,0],[0,0,s*0.35]);},
  pindah(g){part(cyl(0.14,1.25),m.white,g,[0,0.35,0],[0,0,PI/2]);for(const x of [-0.38,0,0.38])part(cyl(0.09,0.05),m.dark,g,[x,0.48,0],null,false);T.selada(g,[-0.38,0.5,0],0.8);const o=grp(g,0.02,0.85,0);part(new THREE.CylinderGeometry(0.1,0.07,0.16,20),m.dark,o);T.selada(o,[0,0.08,0],0.8);akar(o,[0,-0.06,0],0.5);part(cone(0.07,0.12,14),m.yellow,g,[0.32,0.85,0],[PI,0,0],false);},
  besar(g){part(cyl(0.14,1.25),m.white,g,[0,0.35,0],[0,0,PI/2]);for(const x of [-0.38,0.03,0.43])T.selada(g,[x,0.47,0],2.1);},
  panen(g){const o=grp(g);part(lathe([[0,0],[0.42,0],[0.54,0.38],[0.5,0.38],[0.39,0.04],[0,0.04]],34),m.wood,o).material.side=dua;for(const y of [0.12,0.24,0.36])ring(o,0.43+y*0.29,0.018,m.woodD,[0,y,0],[PI/2,0,0]);for(const [x,z] of [[-0.2,0.05],[0.2,0.1],[0,-0.2],[0,0.25]])T.selada(o,[x,0.33,z],1.7);ring(o,0.5,0.025,m.woodD,[0,0.36,0],null,PI);}
};

const tanam=()=>[L('Belum tepat. Pikirkan apa yang dibutuhkan akar, daun, dan bunga.','Not quite. Think about what roots, leaves and flowers need.'),L('Belum tepat. Apa yang ingin diketahui komputernya?','Not quite. What does the computer want to know?'),L('Belum tepat. Hitung dulu nutrisi untuk satu liter air.','Not quite. First work out the plant food for one litre of water.')];
const logika=()=>[L('Ada alat yang belum sesuai. Bandingkan angkanya dengan setiap aturan.','One of the devices is not right yet. Compare the numbers with every rule.'),L('Belum tepat. Cari jamnya di bawah, lalu lihat tinggi titiknya.','Not quite. Find the time at the bottom, then look how high the dot is.'),L('Belum tepat. Berapa kali pompanya menyala dalam 60 menit?','Not quite. How many times does the pump come on in 60 minutes?')];
const kebun=()=>[L('Jumlah petaknya belum tepat. Bagi dulu petaknya menjadi bagian yang sama besar.','That is not the right number of squares. First divide them into equal parts.'),L('Belum tepat. Bandingkan tinggi tanaman dari minggu ke minggu.','Not quite. Compare the height of the plant from week to week.'),L('Belum urutannya. Tanaman kecil harus tumbuh dulu sebelum dipanen.','Not in that order. A small plant has to grow before the harvest.')];

K.addPack({
  units:[{id:'u45',premium:true,title:{id:'Rumah Kaca Pintar',en:'Smart Greenhouse'},color:CO,shade:SH}],
  episodes:[
  /* ---- growing ---- */
  {
    id:'rkc1',unit:'u45',no:124,says:tanam,
    title:{id:'Menanam Tanpa Tanah',en:'Growing Without Soil'},color:CO,shade:SH,icon:'tetes',
    blurb:{id:'Di rumah kaca: pahami tanaman yang tumbuh di air, pilih sensornya, dan campur nutrisinya',en:'In the greenhouse: understand plants that grow in water, choose the sensors and mix the plant food'},time:240,max:370,
    goal:{id:'Selada ini tumbuh tanpa tanah! Cari tahu rahasianya, pilih sensor yang tepat, lalu campur nutrisi untuk tanamannya.',
          en:'This lettuce grows without soil! Find out its secrets, choose the right sensors, then mix the food for the plants.'},
    how:{id:'Pilih jawaban yang benar · ketuk sensor yang tepat · hitung nutrisinya · salah mengurangi 15 poin',en:'Choose the right answer · tap the right sensor · work out the plant food · a mistake costs 15 points'},
    build(G,R){
      const U=T.rumahKaca(R),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Bu Guru: "Menanam di air bernutrisi disebut hidroponik."','Teacher: "Growing plants in water with plant food is called hydroponics."'));
      G.task('butuh',L('Jawab 4 rahasia tanaman','Solve 4 plant secrets'),4,20);
      G.task('sensor',L('Pilih 4 sensor','Choose 4 sensors'),4,18);
      G.task('campur',L('Hitung 4 campuran nutrisi','Work out 4 plant food mixes'),4,20);
      const card=U.card(''),{me}=orang(U),ps=pentas(U),ML=x=>kiri(x+' ml'),LT=x=>L(`${x} liter`,`${x} litres`);
      const QT={akar:[L('Selada hidroponik tumbuh tanpa tanah. Dari mana akarnya mendapat mineral?','Hydroponic lettuce grows without soil. Where do its roots get minerals from?'),L('Dari air yang diberi nutrisi','From water with plant food in it'),L('Dari kaca atap','From the glass roof'),L('Dari kipas angin','From the fan')],
        udara:[L('Mengapa air di dalam bak diberi gelembung udara?','Why are air bubbles blown into the water tank?'),L('Akar juga membutuhkan oksigen','Roots need oxygen too'),L('Supaya airnya berwarna','To give the water a colour'),L('Supaya tanamannya mengantuk','To make the plants sleepy')],
        hangat:[L('Mengapa di dalam rumah kaca lebih hangat daripada di luar?','Why is it warmer inside a greenhouse than outside?'),L('Cahaya masuk dan panasnya tertahan','Light comes in and the heat is held inside'),L('Tanamannya menyalakan api','The plants light a fire'),L('Kacanya terbuat dari es','The glass is made of ice')],
        buka:[L('Siang ini rumah kaca terlalu panas. Apa yang sebaiknya dilakukan?','The greenhouse is too hot at noon. What should be done?'),L('Membuka jendela atapnya','Open the roof windows'),L('Menutup semua lubang udara','Close all the air vents'),L('Mematikan air untuk akar','Turn off the water for the roots')],
        hemat:[L('Mengapa hidroponik bisa menghemat air?','Why can hydroponics save water?'),L('Airnya berputar dan dipakai lagi','The water goes round and is used again'),L('Tanamannya tidak minum','The plants do not drink'),L('Airnya langsung dibuang','The water is thrown away at once')],
        lebah:[L('Ada lebah di antara bunga tomat. Apa gunanya?','There are bees among the tomato flowers. How do they help?'),L('Membantu penyerbukan supaya berbuah','They pollinate the flowers so that fruit can grow'),L('Memakan akar tanaman','They eat the roots'),L('Mendinginkan airnya','They cool the water')]};
      const q1=quiz(U,G,card,{list:rumahkaca.butuh().map(id=>({id,opsi:QT[id].slice(1)})),task:'butuh',title:i=>L(`Rahasia tanaman ${i+1} dari 4`,`Secrets of plants ${i+1} of 4`),hint:()=>tanam()[0],body:q=>para(QT[q.id][0],'margin:0'),show:q=>ps.tampil(BT[q.id]),pos:()=>V(0,2,0.6),next:()=>{ps.hapus();t2.show();}});
      const NS={suhu:L('Sensor suhu','Temperature sensor'),lembap:L('Sensor kelembapan tanah','Soil moisture sensor'),cahaya:L('Sensor cahaya','Light sensor'),air:L('Sensor tinggi air','Water level sensor'),waktu:L('Pengatur waktu','Timer')};
      const QS={suhu:L('Komputer ingin tahu apakah udaranya terlalu panas.','The computer wants to know if the air is too hot.'),lembap:L('Komputer ingin tahu apakah tanah di dalam pot sudah kering.','The computer wants to know if the soil in the pot is dry.'),cahaya:L('Langit mendung. Komputer ingin tahu apakah tanaman mendapat cukup sinar.','The sky is cloudy. The computer wants to know if the plants get enough light.'),air:L('Komputer ingin tahu apakah isi tangkinya hampir habis.','The computer wants to know if the tank is almost empty.'),waktu:L('Pompanya harus menyala setiap 15 menit.','The pump has to come on every 15 minutes.')};
      const t2=tunjuk(U,G,card,{list:rumahkaca.sensor(),model:SN,nama:NS,task:'sensor',color:CO,s:1,title:i=>L(`Pilih sensor ${i+1} dari 4`,`Choose the sensor ${i+1} of 4`),body:q=>para(QS[q.id])+para(L('Ketuk alat yang dibutuhkan.','Tap the device it needs.'),'margin:0;font-weight:900'),hint:()=>tanam()[1],next:()=>q3.show()});
      let sudah=false;const campur=()=>ps.tampil(h=>{part(cyl(0.42,0.85),M(0x3f86c2),h,[-0.3,0.43,0]);for(const y of [0.2,0.45,0.7])ring(h,0.422,0.018,M(0x2f6ea8),[-0.3,y,0],[PI/2,0,0]);part(cyl(0.38,0.02),airM,h,[-0.3,0.87,0],null,false);T.selada(h,[-0.3,0.88,0],1.5);const o=grp(h,0.55,0,0.1);part(lathe([[0,0],[0.25,0],[0.25,0.6],[0.27,0.62],[0.24,0.62],[0.23,0.03],[0,0.03]],30),kacaM,o,null,null,false).material.side=dua;part(cyl(0.22,0.33),M(0x9bd46a,{opacity:0.85}),o,[0,0.19,0],null,false);for(let i=0;i<5;i++)box(0.09,0.012,0.02,m.dark,o,[0,0.12+i*0.1,0.245],null,false);},{ry:-0.1,s:1.2});
      const QC={kali:q=>[L(`Setiap 1 liter air membutuhkan ${ML(q.a)} nutrisi.`,`Every 1 litre of water needs ${ML(q.a)} of plant food.`),L(`Berapa nutrisi untuk ${LT(q.n)} air?`,`How much plant food for ${LT(q.n)} of water?`)],balik:q=>[L(`Setiap 1 liter air membutuhkan ${ML(q.a)} nutrisi. Kita punya ${ML(q.a*q.n)}.`,`Every 1 litre of water needs ${ML(q.a)} of plant food. We have ${ML(q.a*q.n)}.`),L('Cukup untuk berapa liter air?','For how many litres of water is that enough?')],
        banding:q=>[L(`Untuk ${LT(q.p)} air dibutuhkan ${ML(q.a)} nutrisi.`,`${LT(q.p)} of water need ${ML(q.a)} of plant food.`),L(`Berapa nutrisi untuk ${LT(q.p*q.k)} air?`,`How much plant food for ${LT(q.p*q.k)} of water?`)],isi:q=>[L(`Tangki muat ${LT(q.q)} air, sekarang tersisa ${LT(q.s)}. Setiap 1 liter air baru membutuhkan ${ML(q.a)} nutrisi.`,`The tank holds ${LT(q.q)}, and ${LT(q.s)} are left. Every 1 litre of new water needs ${ML(q.a)} of plant food.`),L('Tangkinya diisi sampai penuh. Berapa nutrisi yang ditambahkan?','The tank is filled up. How much plant food do we add?')]};
      const q3=quiz(U,G,card,{list:rumahkaca.campur().map(q=>({...q,opsi:q.opsi.map(x=>q.j==='balik'?LT(x):ML(x))})),task:'campur',basis:28,title:i=>L(`Campur nutrisi ${i+1} dari 4`,`Mix the plant food ${i+1} of 4`),hint:q=>q.j==='banding'?L('Belum tepat. Airnya menjadi berapa kali lipat? Nutrisinya juga.','Not quite. How many times as much water is it? The plant food goes up in the same way.'):tanam()[2],body:q=>para(QC[q.j](q)[0])+para(QC[q.j](q)[1],'margin:0;font-weight:900'),show:()=>{if(!sudah){sudah=true;campur();}},pos:()=>V(0,2,0.6),next:()=>wave(U,me)});
      q1.show();
    }
  },
  /* ---- the computer ---- */
  {
    id:'rkc2',unit:'u45',no:125,says:logika,
    title:{id:'Jika, Maka!',en:'If, Then!'},color:CO,shade:SH,icon:'toggle',
    blurb:{id:'Di rumah kaca: jalankan aturan jika-maka, baca grafik suhu, dan atur waktu pompa',en:'In the greenhouse: run if-then rules, read a temperature graph and set the pump times'},time:250,max:374,
    goal:{id:'Komputer rumah kaca mengikuti aturan. Nyalakan alat yang tepat, baca grafik suhunya, lalu hitung jadwal pompanya.',
          en:'The greenhouse computer follows rules. Turn on the right devices, read the temperature graph, then work out the pump times.'},
    how:{id:'Bandingkan angka dengan aturannya · ketuk alat untuk menyalakannya · baca titik di grafik · salah mengurangi 15 poin',en:'Compare the numbers with the rules · tap a device to turn it on · read the dots on the graph · a mistake costs 15 points'},
    build(G,R){
      const U=T.rumahKaca(R),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Pak Guru: "Komputer tidak menebak. Ia hanya memeriksa: aturannya terpenuhi atau tidak?"','Teacher: "A computer does not guess. It only checks: is the rule met or not?"'));
      G.task('aturan',L('Jalankan 4 aturan','Run 4 sets of rules'),4,23);
      G.task('grafik',L('Baca grafik 4 kali','Read the graph 4 times'),4,17);
      G.task('pompa',L('Hitung 4 jadwal pompa','Work out 4 pump times'),4,18);
      const card=U.card(''),{me}=orang(U,'guruL'),kp=simpan(U),ps=pentas(U),DR=x=>kiri(x+' °C'),PS=x=>kiri(x+'%');let klik=null;
      const NA={kipas:L('Kipas','Fan'),pompa:L('Pompa','Pump'),lampu:L('Lampu','Lamp')},NB={suhu:L('suhu','temperature'),lembap:L('kelembapan','moisture'),cahaya:L('cahaya','light')},NL=(s,v)=>s==='suhu'?DR(v):PS(v);
      const syarat=([s,o,v])=>o==='>'?L(`${NB[s]} di atas ${NL(s,v)}`,`${NB[s]} is above ${NL(s,v)}`):L(`${NB[s]} di bawah ${NL(s,v)}`,`${NB[s]} is below ${NL(s,v)}`);
      const kalimat=r=>{const a=syarat(r.k[0]),c=NA[r.alat].toLowerCase();if(r.k.length===1)return L(`JIKA ${a}, MAKA ${c} menyala.`,`IF the ${a}, THEN the ${c} is on.`);const b=syarat(r.k[1]);return r.h==='dan'?L(`JIKA ${a} DAN ${b}, MAKA ${c} menyala.`,`IF the ${a} AND the ${b}, THEN the ${c} is on.`):L(`JIKA ${a} ATAU ${b}, MAKA ${c} menyala.`,`IF the ${a} OR the ${b}, THEN the ${c} is on.`);};
      const Q=rumahkaca.aturan();
      const alat3={kipas(h){const o=grp(h,0,0.72,0);ring(o,0.42,0.04,besi);const k=grp(o);for(let i=0;i<4;i++){const q=grp(k);q.rotation.z=i*PI/2;part(ell(0.12,0.2,0.02),m.blue,q,[0,0.21,0],[0,0.5,0],false);}part(ball(0.08),m.dark,o,[0,0,0.03]);batang(h,[0,0.05,0],[0,0.3,0],0.05,besi);part(cyl(0.3,0.06),besi,h,[0,0.04,0]);let v=0;return (on,dt)=>{v+=((on?9:0)-v)*Math.min(1,dt*4);k.rotation.z-=dt*v;};},
        pompa(h){part(cyl(0.28,0.42),m.blue,h,[-0.15,0.25,0]);tabung(h,[[-0.15,0.45,0],[-0.15,0.95,0],[0.15,1.02,0],[0.35,0.85,0]],0.05,X.steel,false,22);part(new THREE.CylinderGeometry(0.22,0.16,0.26,24),M(0xc8693d),h,[0.35,0.14,0]);T.selada(h,[0.35,0.27,0],1.1);const t=[0,1,2,3].map(i=>part(ell(0.035,0.055,0.035),X.water,h,[0.36,0.5,0],null,false));return (on,dt,w)=>t.forEach((o,i)=>{o.visible=on;o.position.y=0.82-((w*0.9+i*0.25)%1)*0.42;});},
        lampu(h){batang(h,[-0.4,0.03,0],[-0.4,1.1,0],0.04,besi);batang(h,[-0.4,1.1,0],[0.1,1.1,0],0.04,besi);part(cyl(0.25,0.05),besi,h,[-0.4,0.03,0]);part(cone(0.3,0.24,28),m.orange,h,[0.1,1.03,0]);const g=glow(0xffe9a0),b=part(ball(0.11),g,h,[0.1,0.9,0],null,false),s=part(new THREE.ConeGeometry(0.42,0.75,28,1,true),new THREE.MeshBasicMaterial({color:0xffe99a,transparent:true,opacity:0.35,depthWrite:false,side:dua,toneMapped:false}),h,[0.1,0.5,0],null,false);T.selada(h,[0.1,0.03,0],1.6);return on=>{s.visible=on;b.material.color.setHex(on?0xffe27a:0x8b9298);};}};
      const p1=n=>{kp.clear();klik=null;if(n===4){papan();q2.show();return;}const q=Q[n],on=[false,false,false];let live=true;
        const g=kp.keep(put(U,new THREE.Group(),0,0,-0.45)),W=tl?2.9:3.4;box(W,0.75,0.12,m.white,g,[0,1.05,0]);for(const s of [-1,1])box(0.09,0.7,0.09,besi,g,[s*W*0.42,0.35,0]);['suhu','lembap','cahaya'].forEach((s,i)=>{const x=(i-1)*W*0.325;box(W*0.3,0.62,0.02,kacaD,g,[x,1.05,0.065],null,false);teks(g,{suhu:L('Suhu','Heat'),lembap:L('Lembap','Moisture'),cahaya:L('Cahaya','Light')}[s],W*0.26,0.17,[x,1.24,0.08],null,'#d5e2ea');teks(g,q.b[s]+(s==='suhu'?'°C':'%'),W*0.26,0.29,[x,0.98,0.08],null,['#ffb070','#7fd0ff','#ffe27a'][i]);});
        const w0=tl?1.4:1.75;rumahkaca.ALAT.forEach((a,i)=>{const o=kp.keep(panggung(U,(i-1)*w0,1.25,tl?0.5:0.62)),h=grp(o,0,0.08,0);if(tl)h.scale.setScalar(0.85);const f=alat3[a](h);touch(o,[w0*0.95,1.5,1.2],[0,0.6,0]);let tg=null;const tanda=()=>{if(tg)tg.remove();tg=kp.keep(U.tag(grp(o,0,0,0.5),NA[a]+(on[i]?' ✓':''),{dy:0.02,below:true,cls:'big',color:on[i]?CO:'#6b7680'}));o.userData.alas.material.color.setHex(on[i]?0xa7e29b:0xffffff);};tanda();U.tick((dt,t)=>{if(o.parent)f(on[i],dt,t);});o.userData.tap=()=>{if(!live||!G.running)return;on[i]=!on[i];K.sfx('pick');U.hop(o,0.12,240);tanda();};});
        const gambar=b=>card.set(q.r.map(r=>para(kalimat(r),'margin:0 0 4px;font-weight:900')).join('')+para(L('Ketuk alat yang harus menyala. Alat yang lain harus mati.','Tap the devices that have to be on. The others have to be off.'),'margin:5px 0')+tombol(L('Jalankan','Run'),b));
        card.title(L(`Aturan komputer ${n+1} dari 4`,`The computer's rules ${n+1} of 4`));gambar(true);card.fold(false);
        klik=()=>{if(!live)return;const w=V(0,1.8,0.4);if(on.some((x,i)=>x!==q.jawab[i])){U.wrong(G,15,w);G.say(n===2?L('Belum tepat. DAN berarti kedua syaratnya harus terpenuhi.','Not quite. AND means that both conditions must be met.'):n===3?L('Belum tepat. ATAU berarti satu syarat saja sudah cukup.','Not quite. OR means that one condition is enough.'):logika()[0]);return;}live=false;gambar(false);G.done('aturan',w);U.after(1500,()=>p1(n+1));};};
      card.on(b=>{if(b.dataset.go&&klik&&G.running)klik();});
      /* part 2: one day of temperatures */
      const P=rumahkaca.grafik(),JM=i=>jam(rumahkaca.JAM[i]*60);
      const papan=()=>{const g=kp.keep(put(U,new THREE.Group(),0,0,0.35)),W=tl?2.7:3.3,HH=2.0,o=grp(g,0,0.14,0);o.rotation.x=tl?-0.4:-0.28;for(const s of [-1,1])box(0.12,0.2,0.7,besi,g,[s*W*0.4,0.1,0.1]);box(W+0.12,HH+0.12,0.1,daunT,o,[0,HH/2,-0.06]);box(W,HH,0.03,m.white,o,[0,HH/2,0],null,false);
        const x0=-W/2+0.45,y0=0.32,w=W-0.6,s=(HH-0.5)/20,X1=i=>x0+w*(i+0.4)/5.8,Y=t=>y0+(t-16)*s;for(let v=16;v<=36;v+=2){box(w,v%4?0.008:0.018,0.008,v%4?M(0xdfe8dc):M(0xa9b8a6),o,[x0+w/2,Y(v),0.02],null,false);if(v%4===0)teks(o,v+'°',0.3,0.17,[x0-0.2,Y(v),0.03],null,'#4a5a48');}
        P.t.forEach((t,i)=>{box(0.008,HH-0.5,0.006,M(0xe6ede4),o,[X1(i),y0+(HH-0.5)/2,0.02],null,false);teks(o,rumahkaca.jam(rumahkaca.JAM[i]*60),w*0.15,0.16,[X1(i),0.15,0.03]);if(i)batang(o,[X1(i-1),Y(P.t[i-1]),0.05],[X1(i),Y(t),0.05],0.02,m.orange);part(ball(0.06),m.red,o,[X1(i),Y(t),0.06]);});U.hop(g,0.2);};
      const QG={baca:q=>L(`Berapa suhu pada pukul ${JM(q.i)}?`,`What was the temperature at ${JM(q.i)}?`),puncak:()=>L('Pukul berapa suhunya paling tinggi?','At what time was it warmest?'),naik:q=>L(`Berapa derajat suhunya naik dari pukul ${JM(q.i)} sampai ${JM(q.i2)}?`,`By how many degrees did it rise from ${JM(q.i)} to ${JM(q.i2)}?`),atas:q=>L(`Kipas menyala jika suhunya di atas ${DR(q.B)}. Berapa titik yang membuat kipas menyala?`,`The fan is on when it is above ${DR(q.B)}. How many dots turn the fan on?`)};
      const q2=quiz(U,G,card,{list:P.list.map(q=>({...q,opsi:q.opsi.map(x=>q.j==='puncak'?JM(x):q.j==='atas'?kiri(x):DR(x))})),task:'grafik',basis:28,title:i=>L(`Grafik suhu ${i+1} dari 4`,`Temperature graph ${i+1} of 4`),hint:()=>logika()[1],body:q=>para(QG[q.j](q),'margin:0;font-weight:900'),pos:()=>V(0,2.3,0.6),next:()=>{kp.clear();q3.show();}});
      /* part 3: the pump comes and goes */
      const MN=x=>L(`${x} menit`,`${x} min`),LT=x=>L(`${x} liter`,`${x} litres`);let ada=false;
      const pompa=()=>{if(ada)return;ada=true;ps.tampil(h=>{SN.waktu(grp(h,-0.62,0,0));const o=grp(h,0.5,0,0),f=alat3.pompa(o);o.scale.setScalar(1.05);U.tick((dt,t)=>{if(o.parent)f(t%3<1.5,dt,t);});},{ry:0,r:tl?1.25:1.35,s:1.15});};
      const QP={kali:q=>[L(`Pompa menyala sekali setiap ${MN(q.c)}.`,`The pump comes on once every ${MN(q.c)}.`),L('Berapa kali ia menyala dalam 1 jam?','How many times does it come on in 1 hour?')],menit:q=>[L(`Setiap ${MN(q.c)}, pompa menyala selama ${MN(q.a)}.`,`Every ${MN(q.c)}, the pump runs for ${MN(q.a)}.`),L('Berapa menit ia menyala dalam 1 jam?','How many minutes does it run in 1 hour?')],
        jam:q=>[L(`Pompa menyala pertama kali pukul ${jam(q.m)}, lalu setiap ${MN(q.c)}.`,`The pump first comes on at ${jam(q.m)}, then every ${MN(q.c)}.`),L(`Pukul berapa ia menyala untuk kali ke-${q.n}?`,`At what time does it come on for time number ${q.n}?`)],air:q=>[L(`Pompa menyala setiap ${MN(q.c)}. Sekali menyala, ia mengalirkan ${LT(q.v)} air.`,`The pump comes on every ${MN(q.c)}. Each time it moves ${LT(q.v)} of water.`),L('Berapa liter air dalam 1 jam?','How many litres of water in 1 hour?')]};
      const q3=quiz(U,G,card,{list:rumahkaca.pompa().map(q=>({...q,opsi:q.opsi.map(x=>q.j==='kali'?kiri(x):q.j==='menit'?MN(x):q.j==='jam'?jam(x):LT(x))})),task:'pompa',basis:28,title:i=>L(`Jadwal pompa ${i+1} dari 4`,`Pump times ${i+1} of 4`),hint:q=>q.j==='jam'?L('Belum tepat. Nyala yang pertama sudah dihitung satu kali.','Not quite. The first time already counts as one.'):logika()[2],body:q=>para(QP[q.j](q)[0])+para(QP[q.j](q)[1],'margin:0;font-weight:900'),show:pompa,pos:()=>V(0,2,0.6),next:()=>wave(U,me)});
      p1(0);
    }
  },
  /* ---- the harvest ---- */
  {
    id:'rkc3',unit:'u45',no:126,says:kebun,
    title:{id:'Hari Panen',en:'Harvest Day'},color:CO,shade:SH,icon:'bag',
    blurb:{id:'Di rumah kaca: bagi lahan dengan pecahan, baca pertumbuhan tanaman, dan urutkan sampai panen',en:'In the greenhouse: share out a bed with fractions, read how plants grow and follow the way to the harvest'},time:245,max:372,
    goal:{id:'Sebentar lagi panen! Tanami lahannya sesuai pecahan, baca catatan pertumbuhannya, lalu urutkan perjalanan selada.',
          en:'The harvest is coming! Plant the bed by fractions, read the growth notes, then put the journey of the lettuce in order.'},
    how:{id:'Ketuk petak untuk menanam · bandingkan tingginya tiap minggu · ketuk langkah sesuai urutan · salah mengurangi 15 poin',en:'Tap the squares to plant · compare the heights of the weeks · tap the steps in order · a mistake costs 15 points'},
    build(G,R){
      const U=T.rumahKaca(R),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Bu Guru: "Petani mencatat setiap minggu, supaya tahu kapan waktunya panen."','Teacher: "Growers write things down every week, so they know when it is time to harvest."'));
      G.task('lahan',L('Tanami 3 lahan','Plant 3 beds'),3,27);
      G.task('tumbuh',L('Baca pertumbuhan 4 kali','Read the growth 4 times'),4,20);
      G.task('panen',L('Urutkan 5 langkah panen','Put 5 harvest steps in order'),5,15);
      const card=U.card(''),{me}=orang(U),kp=simpan(U),CM=x=>kiri(x+' cm');let klik=null;
      const NP={selada:L('bibit selada','lettuce'),tomat:L('bibit tomat','tomatoes'),cabai:L('bibit cabai','chillies')},PC=q=>kiri(q.a+'/'+q.b);
      const Q=rumahkaca.lahan(),kol=tl?3:4,bar=tl?4:3;
      const p1=n=>{kp.clear();klik=null;if(n===3){papan();q2.show();return;}const q=Q[n],d=tl?0.82:0.8,zc=tl?0.7:0.7,isi=Array(12).fill(null);let k=0,live=true;
        const g=kp.keep(put(U,new THREE.Group(),0,0,zc));box(kol*d+0.24,0.22,bar*d+0.24,m.woodD,g,[0,0.11,0]);box(kol*d+0.06,0.03,bar*d+0.06,m.wood,g,[0,0.225,0],null,false);
        const ada=()=>isi.filter(x=>x&&x.k===k).length;
        const gambar=b=>{const s=q[k];card.set(para(L('Lahan ini punya 12 petak yang sama besar.','This bed has 12 squares of the same size.'))+para(s.sisa?L(`Tanam ${NP[s.id]} di ${PC(s)} dari petak yang masih kosong.`,`Plant ${NP[s.id]} on ${PC(s)} of the squares that are still empty.`):L(`Tanam ${NP[s.id]} di ${PC(s)} dari seluruh lahan.`,`Plant ${NP[s.id]} on ${PC(s)} of the whole bed.`),'font-weight:900')+para(L(`Ketuk petaknya. Sudah ditanam: ${ada()}`,`Tap the squares. Planted so far: ${ada()}`),'margin:0 0 6px')+tombol(L('Selesai menanam','Done planting'),b));};
        for(let i=0;i<12;i++){const x=(i%kol-(kol-1)/2)*d,z=zc+(Math.floor(i/kol)-(bar-1)/2)*d,o=kp.keep(put(U,new THREE.Group(),x,0.23,z));box(d*0.9,0.03,d*0.9,tanahM,o,[0,0.015,0]);for(const a of [-0.2,0.05,0.28])box(d*0.8,0.015,0.05,M(0x7d5839),o,[0,0.035,a*d],null,false);touch(o,[d*0.96,0.5,d*0.96],[0,0.15,0]);
          o.userData.tap=()=>{if(!live||!G.running)return;const s=isi[i];if(s&&s.k!==k){U.hop(s.o,0.06,220);return;}K.sfx('pick');if(s){o.remove(s.o);isi[i]=null;}else{const t=grp(o,0,0.03,0);TN[q[k].id](t);t.scale.setScalar(tl?0.78:0.82);isi[i]={k,o:t};U.hop(t,0.2,260);}gambar(true);};}
        card.title(L(`Tanami lahan ${n+1} dari 3`,`Plant the bed ${n+1} of 3`));gambar(true);card.fold(false);
        klik=()=>{if(!live)return;const w=V(0,1.7,zc);if(ada()!==q[k].n){U.wrong(G,15,w);G.say(kebun()[0]);return;}if(k+1<q.length){k++;K.sfx('pick');gambar(true);return;}live=false;gambar(false);G.done('lahan',w);U.after(1500,()=>p1(n+1));};};
      card.on(b=>{if(b.dataset.go&&klik&&G.running)klik();});
      /* part 2: the same plant in five weeks, next to a board with its height */
      const P=rumahkaca.tumbuh();
      const papan=()=>{const g=kp.keep(put(U,new THREE.Group(),0,0,0.5)),dx=tl?0.74:0.82,W=dx*5+0.2;box(W,0.36,0.6,m.woodD,g,[0,0.18,0]);box(W-0.08,0.03,0.52,tanahM,g,[0,0.37,0],null,false);const s=1.25/Math.max(...P.t);
        P.t.forEach((t,i)=>{const x=(i-2)*dx,h=t*s,o=grp(g,x,0.38,0);batang(o,[0,0,0],[0,h,0],0.03,daunT);box(dx*0.6,0.28,0.02,m.white,g,[x,0.18,0.305],null,false);teks(g,String(i+1),dx*0.5,0.25,[x,0.18,0.32]);const n=2+i;for(let k=0;k<n;k++){const a=k%2?1:-1,y=h*(k+0.8)/n;part(ell(0.15,0.025,0.08,14,8),k%3?daunM:daunT,o,[a*0.12,y,0.02],[0,k*0.7,a*0.4]);}part(ell(0.06,0.09,0.04),M(0x9bd46a),o,[0,h+0.03,0]);teks(g,t+' cm',dx*0.95,0.26,[x,0.38+h+0.3,0.02],null,'#1f5a17');});U.hop(g,0.15);};
      const QT={tambah:q=>L(`Berapa tinggi tanaman bertambah dari minggu ${q.i+1} sampai minggu ${q.i2+1}?`,`How much did the plant grow from week ${q.i+1} to week ${q.i2+1}?`),cepat:()=>L('Kapan tanaman bertambah tinggi paling banyak?','When did the plant grow the most?'),duga:q=>L(`Tanaman lain tingginya ${CM(q.s)} di minggu 1, lalu tumbuh ${CM(q.e)} setiap minggu. Berapa tingginya di minggu ${q.w}?`,`Another plant is ${CM(q.s)} tall in week 1, then grows ${CM(q.e)} every week. How tall is it in week ${q.w}?`),rata:q=>L(`Tinggi tiga selada: ${q.v.map(CM).join(', ')}. Berapa rata-ratanya?`,`The heights of three lettuces: ${q.v.map(CM).join(', ')}. What is the average?`)};
      const q2=quiz(U,G,card,{list:P.list.map(q=>({...q,opsi:q.opsi.map(x=>q.j==='cepat'?L(`Minggu ${x+1} ke ${x+2}`,`Week ${x+1} to ${x+2}`):CM(x))})),task:'tumbuh',basis:28,title:i=>L(`Catatan tumbuh ${i+1} dari 4`,`Growth notes ${i+1} of 4`),hint:q=>q.j==='rata'?L('Belum tepat. Jumlahkan ketiganya, lalu bagi tiga.','Not quite. Add the three together, then divide by three.'):q.j==='duga'?L('Belum tepat. Di minggu 1 ia belum bertambah tinggi.','Not quite. In week 1 it has not grown any taller yet.'):kebun()[1],body:q=>para(L('Tanaman yang sama diukur selama 5 minggu. Angka di bak adalah nomor minggunya.','The same plant was measured for 5 weeks. The numbers on the bed are the weeks.'))+para(QT[q.j](q),'margin:0;font-weight:900'),pos:()=>V(0,2.2,0.6),next:()=>{kp.clear();p3();}});
      const NL={semai:L('Benih disemai','Seeds are sown'),daun:L('Daun pertama muncul','The first leaves appear'),pindah:L('Dipindah ke pipa','Moved into the pipe'),besar:L('Tumbuh besar','Growing big'),panen:L('Dipanen','Harvested')};
      const p3=()=>{card.title(L('Perjalanan selada','The journey of a lettuce'));card.set(para(L('Ketuk kelima langkahnya dari yang pertama.','Tap the five steps, starting with the first.'),'margin:0;font-weight:900'));card.fold(false);urut(U,G,{ids:rumahkaca.PANEN,nama:NL,model:PN,task:'panen',color:CO,s:0.95,hint:()=>kebun()[2],next:()=>wave(U,me)});};
      p1(0);
    }
  }]
});
})();
