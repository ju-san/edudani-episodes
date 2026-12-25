/* Episode pack: Unit "Penulis Cilik" (tul1-tul3): opposites, words that mean the same, kinds of words; punctuation, linking words, a sentence that does not belong;
   making a book, the parts of a letter, the main idea of a paragraph.
   Needs tempat.js to tempat4.js (penerbit) before it in index.json. Works in every language of the app: nothing here depends on capitals, spelling or the order of words.
   Everything is picked at random by K.penulis, plain data without 3D, checked by test/penulis.mjs. */
(function(){
const rnd=n=>Math.floor(Math.random()*n);
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};

const penulis={
  // opposites that can be shown; words about size are never offered together (big, high and thick have opposites that are alike)
  LAWAN:[['penuh','kosong'],['panas','dingin'],['terang','gelap'],['berat','ringan'],['besar','kecil'],['tinggi','rendah'],['tebal','tipis']],
  UKURAN:['besar','kecil','tinggi','rendah','tebal','tipis'],
  lawan(){return shuffle(penulis.LAWAN).slice(0,5).map(p=>{const [a,b]=shuffle(p),u=penulis.UKURAN,s=shuffle(penulis.LAWAN.filter(x=>x!==p).flat()),o=[];for(const x of s){if(u.includes(x)&&[a,b,...o].some(y=>u.includes(y)))continue;if(o.some(y=>penulis.LAWAN.some(z=>z.includes(x)&&z.includes(y))))continue;o.push(x);if(o.length===2)break;}return {kata:a,ids:[b,...o]};});},
  SAMA:['senang','pintar','cepat','indah','benar','lelah'],sama:()=>shuffle(penulis.SAMA).slice(0,4), // the first answer is right
  JENIS:{benda:['buku','gunung','pensil'],kerja:['menulis','berlari','melompat'],sifat:['rajin','tebal','manis']},
  jenis(){const J=penulis.JENIS,k=Object.keys(J),a=k.map(j=>[j,shuffle(J[j])]);const l=a.map(([j,w])=>({j,kata:w[0]}));for(const [j,w] of shuffle(a).slice(0,2))l.push({j,kata:w[1]});return shuffle(l).map(q=>({...q,opsi:[q.j,...k.filter(x=>x!==q.j)]}));},
  TANDA:{titik:['taman','pagi'],tanya:['siapa','mana','kapan'],seru:['awas','wah']},
  tanda(){const T=penulis.TANDA,k=Object.keys(T);return shuffle([...T.titik.map(id=>({t:'titik',id})),...shuffle(T.tanya).slice(0,2).map(id=>({t:'tanya',id})),...shuffle(T.seru).slice(0,1).map(id=>({t:'seru',id}))]).map(q=>({...q,opsi:[q.t,...k.filter(x=>x!==q.t)]}));},
  // linking words, with wrong ones that can never fit
  SAMBUNG:{karena:['tetapi','atau'],tetapi:['karena','atau'],atau:['karena','sehingga'],sehingga:['tetapi','atau'],lalu:['karena','tetapi']},
  sambung:()=>shuffle(Object.keys(penulis.SAMBUNG)).slice(0,4).map(id=>({id,opsi:[id,...penulis.SAMBUNG[id]]})),
  TOPIK:['hujan','kebun','perpus','pasar','laut','sarapan'],topik:()=>shuffle(penulis.TOPIK).slice(0,4),
  BUKU:['ide','kerangka','draf','sunting','cetak'],SURAT:['salam','kabar','isi','penutup','nama'],
  GAGASAN:['lebah','air','pohon','tidur','sepeda','sampah'],gagasan:()=>shuffle(penulis.GAGASAN).slice(0,4)
};
K.penulis=penulis;
if(!K.kit||!K.tempat||!K.tempat.penerbit)return; // plain data only (tests)

const {m,PI,V}=K.kit,L=K.kit.L||((id)=>id),T=K.tempat,{box,part,ell,lathe,M}=K,X=T.mat;
const {grp,wave,para,big,cyl,ball,cone,quiz,urut,tunjuk}=T.alat,{tall,glow,ring,keliling,batang,tabung,tulis,orang,pentas}=T.alat2;
const CO='#6a3d8f',SH='#462660',dua=THREE.DoubleSide;
const kertas=M(0xfbf8ef),ungu=M(0x7a55a8),abuG=M(0xc3cad0),kacaM=M(0xd6eef8,{opacity:0.4}),airM=M(0x6fc0e6,{opacity:0.8}),besi=M(0x5f6871),daunM=M(0x4fa84f),oranye=M(0xf08a24);
const teks=(g,t,w,h,p,rot,c='#17202b')=>{const o=tulis(t,w,h,c);o.position.set(...p);if(rot)o.rotation.set(...rot);g.add(o);return o;};
const garis=(g,x,y,w,z,mt=abuG)=>box(w,0.035,0.012,mt,g,[x,y,z],null,false);
const pena=(g,p,rz=-0.6,mt=m.blue,s=1)=>{const o=grp(g,...p);o.rotation.z=rz;o.scale.setScalar(s);part(cyl(0.035,0.46),mt,o,[0,0.28,0]);part(cone(0.035,0.1,14),m.dark,o,[0,0,0],[PI,0,0]);part(cyl(0.037,0.05),m.gold,o,[0,0.08,0]);return o;};
const bukuT=(g,mt,p=[0,0,0],r=0,s=1)=>{const o=grp(g,...p,r);o.scale.setScalar(s);box(0.62,0.12,0.84,mt,o,[0,0.06,0]);box(0.58,0.085,0.8,kertas,o,[0.03,0.06,0.01],null,false);box(0.62,0.02,0.84,mt,o,[0,0.12,0]);return o;};
const lembar=(g,w=0.78,h=1.02)=>{const o=grp(g,0,0.04,0);o.rotation.x=-0.22;box(w,h,0.035,kertas,o,[0,h/2,0]);return o;};
// a card that stands up with a word on it
const kartuK=(g,t,x,mt,w=1.25)=>{const o=grp(g,x,0.02,0);o.rotation.x=-0.25;box(w,0.72,0.07,mt,o,[0,0.4,0]);box(w-0.1,0.62,0.02,m.white,o,[0,0.4,0.035],null,false);if(t)teks(o,t,w-0.16,0.44,[0,0.4,0.05]);return o;};

/* ---------- opposites ---------- */
const gelasA=(g,f)=>{if(f)part(cyl(0.25,f,0.225),airM,g,[0,0.05+f/2,0],null,false);const o=part(new THREE.CylinderGeometry(0.3,0.25,0.86,30,1,true),kacaM,g,[0,0.45,0],null,false);o.renderOrder=2;o.material.side=dua;part(cyl(0.25,0.04),kacaM,g,[0,0.03,0],null,false);ring(g,0.3,0.016,X.steel,[0,0.88,0],[PI/2,0,0]);};
const cangkir=(g,mt)=>{part(lathe([[0,0],[0.24,0],[0.34,0.44],[0.31,0.44],[0.22,0.05],[0,0.05]],32),mt,g,[0,0.05,0]).material.side=dua;ring(g,0.13,0.035,mt,[0.38,0.29,0]);part(cyl(0.45,0.03),m.white,g,[0,0.03,0]);};
const lampu=(g,on)=>{part(cyl(0.26,0.06),m.dark,g,[0,0.03,0]);batang(g,[0,0.05,0],[0,0.62,0],0.035,X.steel);part(new THREE.CylinderGeometry(0.18,0.4,0.36,30,1,true),on?glow(0xffe08a):M(0x6d7580),g,[0,0.78,0],null,false).material.side=dua;part(ball(0.1),on?glow(0xfff6cf):M(0x9aa3ab),g,[0,0.7,0],null,false);if(on)keliling(8,a=>batang(g,[Math.sin(a)*0.5,0.8+Math.cos(a)*0.34,-0.05],[Math.sin(a)*0.62,0.8+Math.cos(a)*0.46,-0.05],0.016,glow(0xffc93a)));};
const LW={
  penuh(g){gelasA(g,0.76);},kosong(g){gelasA(g,0);},
  panas(g){cangkir(g,m.red);part(cyl(0.29,0.02),M(0x8a5a35),g,[0,0.44,0],null,false);for(let i=0;i<3;i++)tabung(g,[[-0.15+i*0.15,0.55,0],[-0.08+i*0.15,0.72,0],[-0.19+i*0.15,0.88,0],[-0.11+i*0.15,1.05,0]],0.024,m.white,false,14);},
  dingin(g){cangkir(g,m.blue);part(cyl(0.29,0.02),airM,g,[0,0.42,0],null,false);for(const [x,z,r] of [[-0.09,0.06,0.3],[0.12,-0.03,0.8],[0,-0.14,0.1]])box(0.17,0.17,0.17,M(0xeaf8ff),g,[x,0.48,z],[0.2,r,0.1]);},
  terang(g){lampu(g,true);},gelap(g){lampu(g,false);},
  berat(g){part(lathe([[0,0],[0.42,0],[0.36,0.58],[0,0.58]],30),m.dark,g);ring(g,0.17,0.05,m.dark,[0,0.7,0]);for(const s of [-1,1])box(0.22,0.05,0.02,X.steel,g,[s*0.0,0.3+s*0.06,0.395],[-0.1,0,0],false);},
  ringan(g){const o=grp(g,0,0.62,0);o.rotation.z=-0.6;batang(o,[0,-0.55,0],[0,0.5,0],0.014,m.woodD);part(ell(0.15,0.42,0.02),m.white,o,[0,0.1,0]);for(let i=0;i<5;i++)for(const s of [-1,1])batang(o,[0,-0.15+i*0.12,0.025],[s*0.1,-0.06+i*0.12,0.025],0.006,abuG);},
  besar(g){part(ball(0.52,34,24),m.orange,g,[0,0.53,0]);ring(g,0.52,0.018,m.white,[0,0.53,0],[0.3,0.4,0]);},
  kecil(g){part(ball(0.14),m.orange,g,[0,0.15,0]);ring(g,0.14,0.008,m.white,[0,0.15,0],[0.3,0.4,0]);},
  tinggi(g){for(let i=0;i<6;i++)box(0.3,0.2,0.3,[m.red,m.yellow,m.blue][i%3],g,[0,0.11+i*0.21,0],[0,i*0.12,0]);},
  rendah(g){box(0.3,0.2,0.3,m.red,g,[0,0.11,0]);},
  tebal(g){box(0.72,0.5,0.9,ungu,g,[0,0.25,0],[0,0.3,0]);box(0.66,0.42,0.86,kertas,g,[0.035,0.25,0.03],[0,0.3,0],false);box(0.74,0.035,0.92,ungu,g,[0,0.5,0],[0,0.3,0]);},
  tipis(g){box(0.72,0.07,0.9,ungu,g,[0,0.035,0],[0,0.3,0]);box(0.66,0.045,0.86,kertas,g,[0.035,0.035,0.03],[0,0.3,0],false);box(0.74,0.015,0.92,ungu,g,[0,0.075,0],[0,0.3,0]);}
};
/* ---------- marks at the end of a sentence ---------- */
const TD={
  titik(g){part(ball(0.2),ungu,g,[0,0.22,0]);},
  tanya(g){tabung(g,[[-0.27,0.98,0],[-0.17,1.2,0],[0.1,1.25,0],[0.27,1.03,0],[0.17,0.82,0],[0.0,0.68,0],[0,0.46,0]],0.085,ungu,false,40);part(ball(0.12),ungu,g,[0,0.17,0]);},
  seru(g){part(cyl(0.13,0.75,0.07),ungu,g,[0,0.85,0]);part(ball(0.12),ungu,g,[0,0.2,0]);}
};
/* ---------- topics ---------- */
const TP={
  hujan(g){for(const [x,y,r] of [[0,1.05,0.27],[-0.27,0.99,0.2],[0.28,1.0,0.21]])part(ball(r),abuG,g,[x,y,0]);for(let i=0;i<9;i++)part(ell(0.025,0.07,0.025),m.blue,g,[-0.36+(i%5)*0.18,0.62-(i%3)*0.14,((i*3)%5-2)*0.06],null,false);part(cyl(0.5,0.015),airM,g,[0,0.012,0],null,false);},
  kebun(g){box(0.95,0.2,0.42,m.wood,g,[0,0.1,0]);box(0.85,0.03,0.34,M(0x7a5236),g,[0,0.21,0],null,false);for(let i=0;i<3;i++){const x=-0.3+i*0.3;batang(g,[x,0.2,0],[x,0.72,0],0.02,daunM);for(const [a,b] of [[-0.09,0.4],[0.09,0.52],[-0.07,0.64]])part(ell(0.09,0.03,0.06),daunM,g,[x+a,b,0.02],[0,0,a*4],false);part(ball(0.075),m.red,g,[x+0.05,0.44,0.08]);part(ball(0.065),i%2?m.red:oranye,g,[x-0.06,0.58,0.07]);}},
  perpus(g){box(1.0,1.15,0.06,m.wood,g,[0,0.58,-0.16]);for(const s of [-1,1])box(0.05,1.15,0.34,m.wood,g,[s*0.5,0.58,0]);for(let y=0;y<4;y++)box(1.0,0.04,0.34,m.wood,g,[0,0.03+y*0.36,0]);for(let y=0;y<3;y++)for(let i=0;i<7;i++)box(0.1,0.22+((i*5+y)%3)*0.03,0.22,[m.red,m.blue,m.yellow,m.green,ungu,oranye][(i+y*2)%6],g,[-0.39+i*0.125,0.17+y*0.36,0.02]);},
  pasar(g){part(lathe([[0,0],[0.36,0],[0.48,0.34],[0.45,0.34],[0.34,0.04],[0,0.04]],30),m.wood,g,[0,0.03,0]).material.side=dua;for(const [x,y,z,mt] of [[-0.2,0.38,0.08,m.red],[0.08,0.4,0.18,oranye],[0.24,0.38,-0.05,m.red],[-0.04,0.42,-0.16,m.yellow],[0.02,0.55,0.03,oranye]])part(ball(0.15),mt,g,[x,y,z]);for(const s of [-1,1])part(ell(0.07,0.2,0.05),daunM,g,[-0.36+s*0.05,0.5,-0.05],[0,0,s*0.3]);},
  laut(g){part(cyl(0.62,0.05),airM,g,[0,0.03,0],null,false);for(let i=0;i<3;i++)part(new THREE.TorusGeometry(0.17,0.035,10,20,PI),m.blue,g,[-0.34+i*0.34,0.05,0.3-(i%2)*0.1]);part(ell(0.2,0.12,0.07),oranye,g,[-0.12,0.42,0]);part(cone(0.11,0.17,4),oranye,g,[-0.35,0.42,0],[0,0,-PI/2]).scale.z=0.4;for(const [x,h] of [[0.3,0.55],[0.42,0.38],[0.2,0.32]])batang(g,[x,0.03,-0.15],[x+0.03,h,-0.15],0.045,m.pink);},
  sarapan(g){part(cyl(0.44,0.04),m.white,g,[0,0.03,0]);part(new THREE.SphereGeometry(0.24,26,12,0,PI*2,0,PI/2).scale(1,0.8,1),kertas,g,[-0.12,0.05,0]);part(ell(0.17,0.025,0.15),m.white,g,[0.2,0.07,0.12]);part(ball(0.07),m.yellow,g,[0.2,0.09,0.12]).scale.y=0.6;for(let i=0;i<3;i++)part(cyl(0.06,0.02),m.green,g,[0.12+i*0.08,0.07,-0.18],null,false);const o=grp(g,0.55,0,-0.1);part(cyl(0.12,0.36,0.1),m.white,o,[0,0.2,0]);for(let i=0;i<2;i++)tabung(g,[[-0.17+i*0.1,0.32,0],[-0.11+i*0.1,0.44,0],[-0.2+i*0.1,0.56,0]],0.018,m.white,false,12);}
};
const GG={
  lebah(g){part(cyl(0.02,0.55),daunM,g,[-0.36,0.28,0.05]);keliling(6,a=>part(ell(0.1,0.03,0.07),m.pink,g,[-0.36+Math.sin(a)*0.13,0.58,0.05+Math.cos(a)*0.13],[0,a,0],false));part(ball(0.08),m.yellow,g,[-0.36,0.6,0.05]);const o=grp(g,0.2,0.72,0,-0.3);part(ell(0.27,0.19,0.19),m.yellow,o);for(const x of [-0.1,0.02,0.14])ring(o,x===0.02?0.187:0.165,0.028,m.dark,[x,0,0],[0,PI/2,0]);for(const s of [-1,1])part(ell(0.11,0.02,0.2),kacaM,o,[0.02,0.2,s*0.18],[s*-0.5,0,0],false);for(const s of [-1,1])tabung(o,[[-0.24,0.08,s*0.05],[-0.32,0.2,s*0.07],[-0.38,0.22,s*0.08]],0.012,m.dark,false,8);},
  air(g){tabung(g,[[-0.4,0.8,0],[-0.05,0.8,0],[0.1,0.75,0],[0.12,0.62,0]],0.075,X.steel,false,20);part(cyl(0.1,0.12),X.steel,g,[-0.4,0.8,0],[0,0,PI/2]);batang(g,[-0.15,0.85,0],[-0.15,1.0,0],0.03,X.steel);box(0.3,0.05,0.06,m.red,g,[-0.15,1.02,0]);part(ell(0.055,0.08,0.055),m.blue,g,[0.12,0.45,0],null,false);part(lathe([[0,0],[0.24,0],[0.34,0.3],[0.31,0.3],[0.22,0.03],[0,0.03]],30),m.teal,g,[0.12,0.02,0]).material.side=dua;part(cyl(0.28,0.02),airM,g,[0.12,0.22,0],null,false);},
  pohon(g){part(cyl(0.09,0.6,0.13),m.woodD,g,[0,0.3,0]);for(const [x,y,z,r] of [[0,0.95,0,0.34],[-0.27,0.78,0.05,0.24],[0.28,0.8,0,0.25]])part(ball(r),daunM,g,[x,y,z]);keliling(5,a=>batang(g,[0,0.05,0],[Math.sin(a)*0.32,0.015,Math.cos(a)*0.32],0.035,m.woodD));},
  tidur(g){box(0.62,0.2,1.1,m.wood,g,[0,0.14,0]);box(0.58,0.12,1.04,m.white,g,[0,0.28,0]);box(0.66,0.55,0.07,m.wood,g,[0,0.36,-0.56]);part(ell(0.22,0.07,0.13),m.white,g,[0,0.38,-0.36]);box(0.62,0.09,0.66,m.blue,g,[0,0.35,0.17]);const o=grp(g,0.42,1.0,-0.4);const b=new THREE.Shape();b.absarc(0,0,0.18,0.6,PI*2-0.6,false);b.quadraticCurveTo(-0.02,0,0.148,0.1);part(new THREE.ExtrudeGeometry(b,{depth:0.04,bevelEnabled:false}),glow(0xffe08a),o,null,null,false);},
  sepeda(g){for(const x of [-0.36,0.36]){ring(g,0.25,0.028,m.dark,[x,0.28,0]);keliling(6,a=>batang(g,[x,0.28,0],[x+Math.cos(a)*0.24,0.28+Math.sin(a)*0.24,0],0.006,X.steel));}for(const [a,b] of [[[-0.36,0.28],[-0.14,0.66]],[[-0.36,0.28],[0.02,0.28]],[[0.02,0.28],[-0.16,0.74]],[[0.02,0.28],[0.27,0.68]],[[-0.14,0.64],[0.27,0.68]],[[0.36,0.28],[0.24,0.84]]])batang(g,[...a,0],[...b,0],0.028,m.teal);part(ell(0.13,0.035,0.06),m.dark,g,[-0.17,0.77,0]);tabung(g,[[0.24,0.84,-0.17],[0.22,0.88,0],[0.24,0.84,0.17]],0.022,m.dark,false,12);},
  sampah(g){[[m.green,-0.33],[m.blue,0.33]].forEach(([mt,x])=>{part(lathe([[0,0],[0.2,0],[0.26,0.56],[0,0.56]],26),mt,g,[x,0,-0.1]);part(cyl(0.28,0.05),mt,g,[x,0.59,-0.1]);const o=grp(g,x,0.3,0.15);ring(o,0.09,0.02,m.white,null,null,4.9);part(cone(0.045,0.08,3),m.white,o,[0.085,-0.02,0],[PI,0,0],false);});part(cyl(0.07,0.26),kacaM,g,[0,0.13,0.32]);part(cyl(0.035,0.07),m.blue,g,[0,0.29,0.32]);}
};
/* ---------- making a book, writing a letter ---------- */
const BK={
  ide(g){part(ball(0.33,28,20),glow(0xffe27a),g,[0,0.78,0],null,false);part(cyl(0.15,0.16,0.13),X.steel,g,[0,0.42,0]);part(cyl(0.12,0.05),m.dark,g,[0,0.31,0]);keliling(8,a=>{if(Math.cos(a)>-0.9)batang(g,[Math.sin(a)*0.43,0.78+Math.cos(a)*0.43,0],[Math.sin(a)*0.55,0.78+Math.cos(a)*0.55,0],0.02,glow(0xffc93a));});},
  kerangka(g){const o=lembar(g);[m.red,m.blue,m.green,oranye].forEach((mt,i)=>{const y=0.84-i*0.21;part(cyl(0.05,0.02),mt,o,[-0.27,y,0.025],[PI/2,0,0],false);garis(o,0.05,y,0.42-(i%2)*0.1,0.022,besi);});},
  draf(g){const o=lembar(g);for(let i=0;i<8;i++)garis(o,i===7?-0.12:0,0.9-i*0.11,i===7?0.36:0.6,0.022);pena(g,[0.3,0.22,0.22],-0.55,m.blue,1.25);},
  sunting(g){const o=lembar(g);for(let i=0;i<8;i++)garis(o,0,0.9-i*0.11,0.6,0.022);batang(o,[-0.25,0.68,0.035],[0.1,0.68,0.035],0.014,m.red);ring(o,0.11,0.014,m.red,[0.16,0.45,0.035]);batang(o,[-0.28,0.23,0.035],[-0.2,0.15,0.035],0.014,m.red);batang(o,[-0.2,0.15,0.035],[-0.04,0.32,0.035],0.014,m.red);pena(g,[0.34,0.3,0.2],-0.55,m.red,1.2);},
  cetak(g){for(let i=0;i<4;i++)bukuT(g,[ungu,m.teal,oranye,m.red][i],[-0.18,i*0.14,0],0.1*(i%2?1:-1),0.95);const o=grp(g,0.38,0,0.15,-0.4);box(0.5,0.72,0.1,ungu,o,[0,0.37,0]);box(0.46,0.68,0.075,kertas,o,[0.03,0.37,0],null,false);part(new THREE.OctahedronGeometry(0.12).scale(1,1,0.2),m.yellow,o,[0,0.46,0.055],null,false);}
};
// a letter: the part that is meant is written in purple
const SR=k=>g=>{const o=lembar(g,0.82,1.14),P=[[[-0.12,0.98,0.4]],[[0,0.83,0.64]],[[0,0.68,0.64],[0,0.59,0.64],[0,0.5,0.64],[-0.1,0.41,0.44]],[[0.0,0.26,0.64]],[[0.16,0.12,0.3]]];P.forEach((l,i)=>l.forEach(([x,y,w])=>garis(o,x,y,w,0.024,i===k?ungu:abuG)));const a=P[k],y0=a[0][1],y1=a[a.length-1][1];box(0.76,y0-y1+0.11,0.008,M(0xe8dcf5),o,[0,(y0+y1)/2,0.018],null,false);};
const MS=Object.fromEntries(penulis.SURAT.map((id,i)=>[id,SR(i)]));

const katak=()=>[L('Belum tepat. Cari kata yang artinya berlawanan.','Not quite. Look for the word that means the opposite.'),L('Belum tepat. Cari kata yang artinya hampir sama.','Not quite. Look for the word that means nearly the same.'),L('Belum tepat. Apakah kata itu nama benda, perbuatan, atau ciri?','Not quite. Does the word name a thing, an action, or what something is like?')];
const kalim=()=>[L('Belum tepat. Baca dengan suara. Apakah kalimat itu bertanya, berseru, atau memberi tahu?','Not quite. Read it aloud. Does it ask, call out or tell?'),L('Belum tepat. Baca seluruh kalimat dengan kata itu. Apakah artinya cocok?','Not quite. Read the whole sentence with that word. Does it make sense?'),L('Kalimat itu cocok dengan topiknya. Cari yang membicarakan hal lain.','That sentence fits the topic. Look for the one about something else.')];
const naskah=()=>[L('Belum waktunya. Apa yang dikerjakan penulis sebelum itu?','Not yet. What does a writer do before that?'),L('Belum waktunya. Bayangkan kamu membaca surat dari atas ke bawah.','Not yet. Imagine reading a letter from top to bottom.'),L('Belum tepat. Cari judul yang cocok untuk semua kalimatnya.','Not quite. Look for the title that fits all of the sentences.')];

K.addPack({
  units:[{id:'u41',premium:true,title:{id:'Penulis Cilik',en:'Young Writers'},color:CO,shade:SH}],
  episodes:[
  /* ---- words ---- */
  {
    id:'tul1',unit:'u41',no:112,says:katak,
    title:{id:'Bermain Kata',en:'Playing with Words'},color:CO,shade:SH,icon:'abc',
    blurb:{id:'Di penerbit buku: cari lawan kata, kata yang artinya sama, dan jenis kata',en:'At the book publisher: find opposites, words that mean the same and kinds of words'},time:240,max:370,
    goal:{id:'Penulis yang hebat punya banyak kata. Cari lawan katanya, temukan kata yang artinya sama, lalu tentukan jenis katanya.',
          en:'Great writers know lots of words. Find the opposites, spot the words that mean the same, then decide what kind of word it is.'},
    how:{id:'Ketuk lawan katanya · pilih kata yang artinya sama · tentukan jenis katanya · salah mengurangi 15 poin',en:'Tap the opposite · choose the word that means the same · decide the kind of word · a mistake costs 15 points'},
    build(G,R){
      const U=T.penerbit(R),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Bu Guru: "Di sini naskah berubah menjadi buku. Ayo mulai dari kata!"','Teacher: "This is where stories turn into books. Let us start with words!"'));
      G.task('lawan',L('Cari 5 lawan kata','Find 5 opposites'),5,16);
      G.task('sama',L('Cari 4 kata yang artinya sama','Find 4 words that mean the same'),4,18);
      G.task('jenis',L('Tentukan 5 jenis kata','Decide 5 kinds of words'),5,15);
      const card=U.card(''),{me}=orang(U),ps=pentas(U);
      const NL={penuh:L('Penuh','Full'),kosong:L('Kosong','Empty'),panas:L('Panas','Hot'),dingin:L('Dingin','Cold'),terang:L('Terang','Bright'),gelap:L('Gelap','Dark'),berat:L('Berat','Heavy'),ringan:L('Ringan','Light (not heavy)'),besar:L('Besar','Big'),kecil:L('Kecil','Small'),tinggi:L('Tinggi','High'),rendah:L('Rendah','Low'),tebal:L('Tebal','Thick'),tipis:L('Tipis','Thin')};
      const t1=tunjuk(U,G,card,{list:penulis.lawan(),model:LW,nama:NL,task:'lawan',color:CO,s:1,title:i=>L(`Lawan kata ${i+1} dari 5`,`Opposites ${i+1} of 5`),body:q=>para(L('Ketuk lawan kata dari:','Tap the opposite of:'))+big(NL[q.kata],24),hint:()=>katak()[0],next:()=>q2.show()});
      const QS={senang:[L('Senang','Happy'),L('Gembira','Glad'),L('Sedih','Sad'),L('Marah','Angry')],pintar:[L('Pintar','Clever'),L('Cerdas','Smart'),L('Malas','Lazy'),L('Ceroboh','Careless')],cepat:[L('Cepat','Quick'),L('Lekas','Fast'),L('Lambat','Slow'),L('Berat','Heavy')],indah:[L('Indah','Beautiful'),L('Cantik','Pretty'),L('Jelek','Ugly'),L('Kotor','Dirty')],benar:[L('Benar','Correct'),L('Betul','Right'),L('Salah','Wrong'),L('Bohong','Untrue')],lelah:[L('Lelah','Tired'),L('Capek','Worn out'),L('Segar','Fresh'),L('Lapar','Hungry')]};
      const setara=(a,b)=>ps.tampil(h=>{const x=tl?0.68:0.82;kartuK(h,a,-x,ungu);kartuK(h,b||'?',x,b?m.green:oranye);for(const y of [0.36,0.52])box(0.17,0.05,0.04,m.dark,h,[0,y,0.02],null,false);},{ry:0,r:tl?1.45:1.7,s:tl?0.95:1.1});
      const q2=quiz(U,G,card,{list:penulis.sama().map(id=>({id,opsi:QS[id].slice(1)})),task:'sama',title:i=>L(`Kata yang artinya sama ${i+1} dari 4`,`Words that mean the same ${i+1} of 4`),hint:()=>katak()[1],body:q=>para(L('Kata mana yang artinya sama dengan:','Which word means the same as:'))+big(QS[q.id][0],24),show:q=>setara(QS[q.id][0]),right:q=>setara(QS[q.id][0],QS[q.id][1]),pos:()=>V(0,1.9,0.6),gap:1500,next:()=>q3.show()});
      const NJ={benda:L('Kata benda','Noun (a thing)'),kerja:L('Kata kerja','Verb (an action)'),sifat:L('Kata sifat','Adjective (what it is like)')},NK={buku:L('Buku','Book'),gunung:L('Gunung','Mountain'),pensil:L('Pensil','Pencil'),menulis:L('Menulis','To write'),berlari:L('Berlari','To run'),melompat:L('Melompat','To jump'),rajin:L('Rajin','Hard-working'),tebal:L('Tebal','Thick'),manis:L('Manis','Sweet')};
      const q3=quiz(U,G,card,{list:penulis.jenis().map(q=>({...q,opsi:q.opsi.map(x=>NJ[x])})),task:'jenis',title:i=>L(`Jenis kata ${i+1} dari 5`,`Kinds of words ${i+1} of 5`),hint:()=>katak()[2],body:q=>para(L('Termasuk jenis kata apakah ini?','What kind of word is this?'))+big(NK[q.kata],24),show:q=>ps.tampil(h=>kartuK(h,NK[q.kata],0,ungu,1.7),{ry:0,r:1.2,s:1.15}),pos:()=>V(0,1.9,0.6),next:()=>wave(U,me)});
      t1.show();
    }
  },
  /* ---- sentences ---- */
  {
    id:'tul2',unit:'u41',no:113,says:kalim,
    title:{id:'Merangkai Kalimat',en:'Building Sentences'},color:CO,shade:SH,icon:'chat',
    blurb:{id:'Di penerbit buku: pilih tanda baca, pasang kata sambung, dan temukan kalimat yang tidak cocok',en:'At the book publisher: choose the punctuation, add the linking word and find the sentence that does not belong'},time:245,max:372,
    goal:{id:'Naskah ini belum selesai! Beri tanda baca yang tepat, sambungkan kalimatnya, lalu coret kalimat yang tidak cocok.',
          en:'This text is not finished yet! Add the right punctuation, join the sentences, then cross out the sentence that does not belong.'},
    how:{id:'Pilih tanda bacanya · pilih kata sambungnya · pilih kalimat yang tidak cocok · salah mengurangi 15 poin',en:'Choose the punctuation · choose the linking word · choose the sentence that does not belong · a mistake costs 15 points'},
    build(G,R){
      const U=T.penerbit(R),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Pak Guru: "Kalimat yang jelas membuat pembaca senang."','Teacher: "Clear sentences make readers happy."'));
      G.task('tanda',L('Beri 5 tanda baca','Add 5 punctuation marks'),5,14);
      G.task('sambung',L('Pasang 4 kata sambung','Add 4 linking words'),4,18);
      G.task('topik',L('Temukan 4 kalimat','Find 4 sentences'),4,22);
      const card=U.card(''),{me}=orang(U,'guruL'),ps=pentas(U);
      const NT={titik:L('Titik','Full stop'),tanya:L('Tanda tanya','Question mark'),seru:L('Tanda seru','Exclamation mark')};
      const QT={taman:L('Adik membaca buku di taman','My little sister is reading a book in the park'),pagi:L('Hujan turun sejak pagi','It has been raining since this morning'),siapa:L('Siapa penulis buku ini','Who wrote this book'),mana:L('Di mana kamu menyimpan pensil','Where do you keep your pencils'),kapan:L('Kapan perpustakaan dibuka','When does the library open'),awas:L('Awas, lantainya licin','Watch out, the floor is slippery'),wah:L('Wah, indah sekali gambar ini','Wow, what a beautiful picture')};
      const halaman=t=>ps.tampil(h=>{const o=grp(h,-0.42,0.04,0);o.rotation.x=-0.25;box(1.0,0.95,0.04,kertas,o,[0,0.48,0]);for(let i=0;i<5;i++)garis(o,i===4?-0.12:0,0.8-i*0.16,i===4?0.52:0.76,0.026);const a=grp(h,0.55,0,0.1);if(t){a.scale.setScalar(0.85);TD[t](a);}else{box(0.52,0.62,0.08,oranye,a,[0,0.4,0],[-0.25,0,0]);teks(a,'…',0.42,0.42,[0,0.44,0.05],[-0.25,0,0],'#ffffff');}},{ry:0,r:1.3,s:1.1});
      const q1=quiz(U,G,card,{list:penulis.tanda().map(q=>({...q,opsi:q.opsi.map(x=>NT[x])})),task:'tanda',title:i=>L(`Tanda baca ${i+1} dari 5`,`Punctuation ${i+1} of 5`),hint:()=>kalim()[0],body:q=>para(L('Tanda apa di akhir kalimat ini?','Which mark goes at the end of this sentence?'))+para(QT[q.id]+' …','margin:0;font-weight:900'),show:()=>halaman(),right:q=>halaman(q.t),pos:()=>V(0,1.9,0.6),gap:1500,next:()=>q2.show()});
      const NS={karena:L('karena','because'),tetapi:L('tetapi','but'),atau:L('atau','or'),sehingga:L('sehingga','so'),lalu:L('lalu','then')};
      const QS={karena:L('Rina memakai payung … hari hujan.','Rina uses an umbrella … it is raining.'),tetapi:L('Soalnya sulit, … Budi tidak menyerah.','The problem is hard, … Budi does not give up.'),atau:L('Kamu mau membaca … menggambar?','Do you want to read … draw?'),sehingga:L('Dia berlatih setiap hari … tulisannya makin rapi.','He practises every day, … his writing gets neater.'),lalu:L('Cuci tanganmu, … makanlah.','Wash your hands, … eat.')};
      const rantai=t=>ps.tampil(h=>{const y=0.45;for(const s of [-1,1]){const o=grp(h,s*(tl?0.95:1.1),0.02,0);o.rotation.x=-0.25;box(0.72,0.62,0.08,ungu,o,[0,y-0.05,0]);for(let i=0;i<3;i++)garis(o,0,y+0.12-i*0.16,0.5,0.045,m.white);}kartuK(h,t||'…',0,t?m.green:oranye,tl?1.02:1.2);},{ry:0,r:tl?1.45:1.7,s:tl?0.95:1.1});
      const q2=quiz(U,G,card,{list:penulis.sambung().map(q=>({...q,opsi:q.opsi.map(x=>NS[x])})),task:'sambung',basis:28,title:i=>L(`Kata sambung ${i+1} dari 4`,`Linking words ${i+1} of 4`),hint:()=>kalim()[1],body:q=>para(L('Kata apa yang cocok di antara keduanya?','Which word fits in the gap?'))+para(QS[q.id],'margin:0;font-weight:900'),show:()=>rantai(),right:q=>rantai(NS[q.id]),pos:()=>V(0,1.9,0.6),gap:1500,next:()=>q3.show()});
      const QO={hujan:[L('Hujan','Rain'),L('Pensilku berwarna merah.','My pencil is red.'),L('Awan menjadi gelap.','The clouds turn dark.'),L('Tanah menjadi basah.','The ground gets wet.')],
        kebun:[L('Berkebun','Gardening'),L('Kereta berangkat pukul tujuh.','The train leaves at seven.'),L('Kami menyiram tanaman.','We water the plants.'),L('Tomatnya mulai memerah.','The tomatoes are turning red.')],
        perpus:[L('Perpustakaan','The library'),L('Sepatuku kekecilan.','My shoes are too small.'),L('Kita membaca dengan tenang.','We read quietly there.'),L('Buku dikembalikan tepat waktu.','Books are returned on time.')],
        pasar:[L('Pasar','The market'),L('Bintang muncul malam hari.','Stars come out at night.'),L('Pedagang menimbang buah.','The seller weighs the fruit.'),L('Ibu membeli sayur segar.','Mum buys fresh vegetables.')],
        laut:[L('Laut','The sea'),L('Gunting disimpan di laci.','The scissors are in the drawer.'),L('Ombak bergulung ke pantai.','Waves roll onto the beach.'),L('Ikan berenang di karang.','Fish swim around the coral.')],
        sarapan:[L('Sarapan','Breakfast'),L('Bolanya masuk ke gawang.','The ball goes into the goal.'),L('Nasi dan telurnya hangat.','The rice and egg are warm.'),L('Kami makan sebelum sekolah.','We eat before school.')]};
      const q3=quiz(U,G,card,{list:penulis.topik().map(id=>({id,opsi:QO[id].slice(1)})),task:'topik',title:i=>L(`Kalimat yang tidak cocok ${i+1} dari 4`,`Which does not belong ${i+1} of 4`),hint:()=>kalim()[2],body:q=>para(L(`Topiknya: ${QO[q.id][0]}. Kalimat mana yang tidak cocok?`,`The topic is: ${QO[q.id][0]}. Which sentence does not belong?`),'margin:0'),show:q=>ps.tampil(TP[q.id]),pos:()=>V(0,2,0.6),next:()=>wave(U,me)});
      q1.show();
    }
  },
  /* ---- the whole text ---- */
  {
    id:'tul3',unit:'u41',no:114,says:naskah,
    title:{id:'Buku Pertamaku',en:'My First Book'},color:CO,shade:SH,icon:'pencil',
    blurb:{id:'Di penerbit buku: urutkan cara membuat buku, susun bagian surat, dan cari judul paragraf',en:'At the book publisher: put the steps of making a book in order, arrange the parts of a letter and find the title of a paragraph'},time:250,max:374,
    goal:{id:'Saatnya membuat buku! Urutkan langkahnya, susun bagian-bagian surat untuk pembaca, lalu cari judul yang tepat.',
          en:'Time to make a book! Put the steps in order, arrange the parts of a letter to the readers, then find the right titles.'},
    how:{id:'Ketuk langkahnya secara berurutan · ketuk bagian surat dari atas · pilih judul yang tepat · salah mengurangi 15 poin',en:'Tap the steps in order · tap the parts of the letter from the top · choose the right title · a mistake costs 15 points'},
    build(G,R){
      const U=T.penerbit(R),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Bu Guru: "Semua penulis hebat memulai dari satu kalimat."','Teacher: "Every great writer started with one sentence."'));
      G.task('buku',L('Urutkan 5 langkah','Put 5 steps in order'),5,16);
      G.task('surat',L('Susun 5 bagian surat','Arrange 5 parts of a letter'),5,14);
      G.task('gagasan',L('Pilih 4 judul','Choose 4 titles'),4,20);
      const card=U.card(''),{me}=orang(U),ps=pentas(U);
      const NB={ide:L('Cari ide','Find an idea'),kerangka:L('Buat kerangka','Make an outline'),draf:L('Tulis naskah','Write the text'),sunting:L('Perbaiki naskah','Correct the text'),cetak:L('Cetak buku','Print the book')};
      const NS={salam:L('Salam pembuka','Greeting'),kabar:L('Tanya kabar','How are you?'),isi:L('Isi surat','Your news'),penutup:L('Salam penutup','Goodbye'),nama:L('Nama pengirim','Your name')};
      const p1=()=>{card.title(L('Membuat buku','Making a book'));card.set(para(L('Ketuk langkah membuat buku dari yang pertama.','Tap the steps of making a book, starting with the first.'),'margin:0;font-weight:900'));card.fold(false);urut(U,G,{ids:penulis.BUKU,nama:NB,model:BK,task:'buku',color:CO,s:0.95,hint:()=>naskah()[0],next:()=>p2()});};
      const p2=()=>{card.title(L('Surat untuk sahabat','A letter to a friend'));card.set(para(L('Bagian yang ungu adalah bagian surat itu. Ketuk dari yang paling atas.','The purple lines are that part of the letter. Tap the parts, starting at the top.'),'margin:0;font-weight:900'));card.fold(false);urut(U,G,{ids:penulis.SURAT,nama:NS,model:MS,task:'surat',color:CO,s:0.95,hint:()=>naskah()[1],next:()=>q3.show()});};
      const QG={lebah:[L('Lebah terbang dari bunga ke bunga. Kakinya membawa serbuk sari. Berkat lebah, banyak tanaman bisa berbuah.','Bees fly from flower to flower. Their legs carry pollen. Thanks to bees, many plants can bear fruit.'),L('Lebah membantu tanaman','Bees help plants'),L('Lebah suka tidur','Bees love to sleep'),L('Warna-warna bunga','The colours of flowers')],
        air:[L('Tutup keran saat menyikat gigi. Siram tanaman dengan air bekas mencuci sayur. Perbaiki keran yang bocor.','Turn off the tap while you brush your teeth. Water the plants with water from washing vegetables. Mend a dripping tap.'),L('Cara menghemat air','How to save water'),L('Cara menyikat gigi','How to brush your teeth'),L('Cara menanam sayur','How to grow vegetables')],
        pohon:[L('Pohon memberi kita udara segar. Akarnya menahan tanah. Banyak hewan tinggal di dahannya.','Trees give us fresh air. Their roots hold the soil. Many animals live in their branches.'),L('Manfaat pohon','Why trees are useful'),L('Cara menebang pohon','How to cut down a tree'),L('Nama-nama hewan','Names of animals')],
        tidur:[L('Saat kita tidur, tubuh beristirahat. Otak menyimpan pelajaran hari itu. Esok paginya kita segar kembali.','While we sleep, our body rests. Our brain stores what we learned that day. In the morning we feel fresh again.'),L('Pentingnya tidur cukup','Why sleep matters'),L('Cara merapikan kasur','How to make your bed'),L('Pelajaran yang sulit','Difficult lessons')],
        sepeda:[L('Bersepeda membuat kaki kuat. Sepeda tidak memakai bensin. Udara pun tetap bersih.','Cycling makes your legs strong. A bicycle does not use petrol. The air stays clean, too.'),L('Manfaat bersepeda','Why cycling is good'),L('Cara mengecat sepeda','How to paint a bicycle'),L('Harga bensin','The price of petrol')],
        sampah:[L('Kertas bekas bisa menjadi buku baru. Botol bisa menjadi pot. Sisa makanan bisa menjadi pupuk.','Old paper can become a new book. A bottle can become a flowerpot. Leftover food can become compost.'),L('Sampah bisa berguna lagi','Rubbish can be useful again'),L('Cara menulis buku','How to write a book'),L('Makanan yang lezat','Delicious food')]};
      const q3=quiz(U,G,card,{list:penulis.gagasan().map(id=>({id,opsi:QG[id].slice(1)})),task:'gagasan',title:i=>L(`Judul yang tepat ${i+1} dari 4`,`The right title ${i+1} of 4`),hint:()=>naskah()[2],body:q=>para(QG[q.id][0],'margin:0'),show:q=>ps.tampil(GG[q.id]),pos:()=>V(0,2,0.6),next:()=>wave(U,me)});
      p1();
    }
  }]
});
})();
