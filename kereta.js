/* Episode pack: Unit "Stasiun & Kereta" (krt1-krt3): safe on the platform and the departure board; distance, speed and seats; switches, cargo and a single track.
   Needs tempat.js to tempat4.js (stasiun, gerbong, kereta) before it in index.json. Not about one country: trains and stations have colours and letters.
   Everything is picked at random by K.kereta, plain data without 3D, checked by test/kereta.mjs. */
(function(){
const rnd=n=>Math.floor(Math.random()*n);
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};
const lain=(b,s)=>shuffle([...new Set(s)].filter(x=>x!==b)).slice(0,2);

const kereta={
  AMAN:['garis','jatuh','naik','pintu','palang','tas'],aman:()=>shuffle(kereta.AMAN).slice(0,4), // the first answer is right
  WARNA:['merah','biru','kuning','hijau'],
  jam:x=>{x=(x%1440+1440)%1440;return String(Math.floor(x/60)).padStart(2,'0')+':'+String(x%60).padStart(2,'0');},
  // the departure board: one train has just left, three are still to come
  papan(){const kini=(7+rnd(10))*60+[5,10,20,25,35,40,50][rnd(7)],p=[-(3+rnd(9)),4+rnd(9),18+rnd(12),36+rnd(20)],w=shuffle(kereta.WARNA),j=shuffle([1,2,3,4]),l=shuffle([25,40,55,70,85,95]).slice(0,4);
    const baris=p.map((d,i)=>({w:w[i],b:kini+d,jalur:j[i],lama:l[i]})),c=2+rnd(2),t=1+rnd(3),h=rnd(4),x=baris.slice().sort((a,b)=>a.lama-b.lama);
    return {kini,baris,list:[{j:'dulu',opsi:[baris[1].w,baris[0].w,baris[2].w]},{j:'jalur',w:baris[h].w,opsi:[baris[h].jalur,...lain(baris[h].jalur,[1,2,3,4])]},{j:'tunggu',w:baris[c].w,opsi:[p[c],...lain(p[c],[p[c]+10,p[c]-10,p[c]+5,baris[c].lama])]},{j:'cepat',opsi:[x[0].w,x[1].w,x[3].w]},{j:'tiba',w:baris[t].w,opsi:(b=>[b,...lain(b,[b+10,b-10,b+60,b-60])])(baris[t].b+baris[t].lama)}]};},
  // a pattern on five wagons, counted from the locomotive
  pola(){return ['tambah','kurang','kali','selang'].map(j=>{const n=[],d=2+rnd(7),e=1+rnd(4);let a=j==='kurang'?50+rnd(40):j==='kali'?2+rnd(4):2+rnd(18);for(let i=0;i<5;i++){n.push(a);a=j==='kurang'?a-d:j==='kali'?a*2:j==='selang'?a+(i%2?e:d+e):a+d;}
      const k=j==='selang'?3+rnd(2):1+rnd(4),b=n[k];return {j,n,k,opsi:[b,...lain(b,[b+1,b-1,b+d,b-d,b+2].filter(x=>x>0&&!n.includes(x)))]};});},
  // distance, time and speed
  laju(){return shuffle(['jarak','waktu','laju','beda']).map(j=>{const v=[60,70,80,90,100,120][rnd(6)],t=2+rnd(4),s=v*t,u=v-[10,20,30][rnd(3)],b={jarak:s,waktu:t,laju:v,beda:(v-u)*t}[j];
      return {j,v,t,s,u,opsi:[b,...lain(b,j==='jarak'?[s+v,s-v,v+t,s+10]:j==='waktu'?[t+1,t-1,t+2]:j==='laju'?[v+10,v-10,v+20,s-t]:[v-u,b+10,b+(v-u),u*t])]};});},
  // four stations on one line, with their distance from the start in km
  rute(){const km=[0];for(let i=0;i<3;i++)km.push(km[i]+(6+rnd(8))*5);const S=['A','B','C','D'];
    return {km,list:shuffle(['jarak','sisa','dekat','antara']).map(j=>{if(j==='jarak'){const a=1+rnd(2),b=a+1+(a===1?rnd(2):0),x=km[b]-km[a];return {j,a:S[a],b:S[b],opsi:[x,...lain(x,[km[b],km[a],km[b]+km[a],x+10])]};}
      if(j==='sisa'){const p=km[1]+5*(1+rnd((km[2]-km[1])/5-1)),x=km[3]-p;return {j,p,opsi:[x,...lain(x,[p,x+10,x-5,km[3]])]};}
      const i=rnd(3),d=km[i+1]-km[i],k=1+rnd(Math.ceil(d/10)-1),dkt=rnd(2),p=dkt?km[i]+5*k:km[i+1]-5*k;
      if(j==='dekat'){const b=S[dkt?i:i+1];return {j,p,opsi:[b,S[dkt?i+1:i],S.filter(x=>x!==S[i]&&x!==S[i+1])[rnd(2)]]};}
      return {j,p,opsi:[S[i]+S[i+1],...lain(S[i]+S[i+1],['AB','BC','CD'])]};})};},
  // seats: n in rows of four, a part of them taken
  PECAH:[[1,2],[1,4],[3,4],[1,5],[2,5],[3,5],[4,5],[1,3],[2,3]],
  kursi(){let l=[];return ['isi','isi','kosong','banyak'].map(j=>{for(;;){const [a,b]=kereta.PECAH[rnd(9)],n=[12,16,20,24][rnd(4)];if(n%b||l.includes(a+'/'+b)||n*a/b<3)continue;l.push(a+'/'+b);const x=n*a/b,F=kereta.PECAH.map(p=>p.join('/'));
      if(j==='banyak')return {j,n,a,b,x,opsi:[x,...lain(x,[n-x,n/b,x+2,x-2].filter(y=>y>0))]};const r=j==='isi'?a+'/'+b:(b-a)+'/'+b,s=j==='isi'?(b-a)+'/'+b:a+'/'+b;return {j,n,a,b,x,opsi:[r,...(s===r?lain(r,F):[s,lain(r,F.filter(y=>y!==s))[0]])]};}});},
  /* switches: a train comes in at the front; switch 0 leads to switch 1 (left) or 2 (right), and these to the depots 0,1 or 2,3.
     w: which way every switch stands (0 left, 1 right). 'atur': set them for the depot `ke`; 'tebak': where does the train end up? */
  sampai:w=>w[0]?2+w[2]:w[1],
  rel(){let z=-1;return ['atur','atur','tebak','tebak'].map(j=>{let w,ke;do{w=[rnd(2),rnd(2),rnd(2)];ke=rnd(4);}while(j==='atur'?(ke===z||kereta.sampai(w)===ke||(w[0]!==(ke>>1))+(w[1+(ke>>1)]!==(ke&1))<(z<0?1:2)):kereta.sampai(w)===z);if(j==='tebak')ke=kereta.sampai(w);z=ke;return {j,w,ke,warna:shuffle(kereta.WARNA)};});},
  // cargo: six crates; some of them weigh exactly `tot` tonnes together. jawab: one way to do it
  muat(){return [2,3,3].map((k,n)=>{for(;;){const t=[];while(t.length<6){const x=2+rnd(n?14:9);if(!t.includes(x))t.push(x);}const jawab=shuffle([0,1,2,3,4,5]).slice(0,k),tot=jawab.reduce((a,i)=>a+t[i],0);if(t.includes(tot)||tot<9)continue;let c=0;for(let m=1;m<64;m++){let s=0;for(let i=0;i<6;i++)if(m>>i&1)s+=t[i];if(s===tot)c++;}if(c<=3)return {t,tot,jawab};}});},
  // one track for two trains: the first goes in at a and needs d minutes, the other comes m minutes later
  tunggal(){return shuffle(['siapa','tunggu','kosong','tunggu']).map((j,i)=>{const a=(7+rnd(10))*60+5*rnd(11),d=8+rnd(3)*3+rnd(3),m=2+rnd(d-4),w=shuffle(kereta.WARNA).slice(0,2),b=j==='tunggu'?d-m:a+d;return {j,a,d,m,w,opsi:j==='siapa'?[1,0,2]:[b,...lain(b,j==='tunggu'?[m,d,d+m,b+1]:[a+m,a+d+m,a+d+10,a+m+d+5])]};});}
};
K.kereta=kereta;
if(!K.kit||!K.tempat||!K.tempat.kereta)return; // plain data only (tests)

const {m,PI,V}=K.kit,L=K.kit.L||((id)=>id),T=K.tempat,{box,part,ell,lathe,M}=K,X=T.mat;
const {put,grp,wave,para,cyl,ball,cone,quiz,touch,panggung,simpan,shuffle:acak}=T.alat,{tall,glow,ring,keliling,batang,tabung,tulis,orang,pentas}=T.alat2;
const CO='#2b6a3f',SH='#1b472a';
const besi=M(0x5f6871),krikil=M(0xa7a29a),semen=M(0xc9cfd3),kaca=M(0x33424f),lantaiM=M(0xdde2e5),WM={merah:M(0xd8434a),biru:M(0x3478cf),kuning:M(0xf0bd31),hijau:M(0x3a9d5d)};
const kiri=t=>'\u2066'+t+'\u2069',jam=x=>kiri(kereta.jam(x));
const teks=(g,t,w,h,p,rot,c='#17202b')=>{const o=tulis(t,w,h,c);o.position.set(...p);if(rot)o.rotation.set(...rot);g.add(o);return o;};
// a train on its rails: one locomotive (nose to the right) and n cars behind it
const kr=(g,mt,s=0.6,n=1,p=[0,0,0],ry=0,garis=m.white)=>{const o=grp(g,...p,ry);o.scale.setScalar(s);for(let i=0;i<=n;i++)T.kereta(grp(o,-i*2.06,0,0),{badan:mt,garis,jenis:i?'gerbong':'loko'});return o;};
const rels=(g,w,z=0,s=1,y=0)=>{const o=grp(g,0,y,z);box(w,0.04,0.95*s,krikil,o,[0,0.02,0],null,false);for(let i=0;i<Math.round(w/0.26);i++)box(0.09,0.03,0.8*s,m.woodD,o,[-w/2+0.13+i*0.26,0.05,0],null,false);for(const a of [-1,1])box(w,0.045,0.04,besi,o,[0,0.085,a*0.27*s],null,false);return o;};

/* ---------- on the platform ---------- */
const AM={
  garis(g){rels(g,1.7,-0.45,0.7);kr(g,WM.hijau,0.42,1,[0.42,0.1,-0.45]);box(1.7,0.24,0.85,lantaiM,g,[0,0.12,0.35]);box(1.7,0.012,0.12,m.yellow,g,[0,0.25,0.06],null,false);for(let i=0;i<2;i++){const o=part(ell(0.07,0.012,0.13),m.blue,g,[-0.1+i*0.18,0.26,0.5],null,false);o.castShadow=false;}},
  jatuh(g){rels(g,1.7,-0.1,1.15);box(1.7,0.3,0.45,lantaiM,g,[0,0.15,0.75]);box(1.7,0.012,0.1,m.yellow,g,[0,0.31,0.6],null,false);part(ball(0.2),m.orange,g,[0.2,0.28,-0.1]);ring(g,0.2,0.014,m.white,[0.2,0.28,-0.1],[0.4,0.3,0]);const t=grp(g,-0.45,0.16,-0.1,0.5);box(0.16,0.05,0.28,m.dark,t);},
  naik(g){box(1.7,0.12,0.7,lantaiM,g,[0,0.06,0.5]);const o=grp(g,0,0,-0.25);box(1.7,1.25,0.4,WM.biru,o,[0,0.7,0]);box(1.72,0.1,0.42,m.white,o,[0,0.38,0],null,false);box(0.55,0.98,0.02,M(0xf5e9c8),o,[0,0.62,0.205],null,false);for(const s of [-1,1]){box(0.05,1.0,0.03,X.steel,o,[s*0.3,0.62,0.21]);box(0.36,0.32,0.02,kaca,o,[s*0.6,0.85,0.205],null,false);}for(const [x,z,ry,mt] of [[0,0.5,-PI/2,m.green],[-0.6,0.62,0.5,m.orange],[0.6,0.62,PI-0.5,m.orange]]){const a=grp(g,x,0.15,z,ry);box(0.24,0.03,0.09,mt,a,[-0.06,0,0],null,false);part(cone(0.12,0.17,3),mt,a,[0.13,0,0],[0,0,-PI/2],false).scale.z=1;}},
  pintu(g){box(1.6,0.1,0.6,lantaiM,g,[0,0.05,0.35]);const o=grp(g,0,0.1,-0.1);box(1.7,1.35,0.12,WM.merah,o,[0,0.68,-0.1]);box(0.86,1.12,0.03,M(0xf5e9c8),o,[0,0.6,-0.03],null,false);for(const s of [-1,1]){box(0.36,1.12,0.05,X.steel,o,[s*0.27,0.6,0]);box(0.22,0.4,0.02,kaca,o,[s*0.27,0.8,0.03],null,false);const a=grp(o,s*0.7,0.6,0.05,s>0?PI:0);box(0.14,0.06,0.02,m.yellow,a,[-0.03,0,0],null,false);part(cone(0.08,0.12,3),m.yellow,a,[0.09,0,0],[0,0,-PI/2],false).scale.z=0.2;}part(ball(0.07),glow(0xff5a4a),o,[0,1.27,0.0],null,false);},
  palang(g){box(0.75,0.02,1.7,M(0x737c86),g,[0,0.01,0],null,false);rels(g,1.75,-0.35,0.7);kr(g,WM.kuning,0.36,1,[0.5,0.1,-0.35]);const o=grp(g,-0.62,0,0.4);box(0.14,0.66,0.14,m.white,o,[0,0.33,0]);for(let i=0;i<6;i++)box(0.21,0.08,0.06,i%2?m.dark:m.yellow,o,[0.1+i*0.21,0.55,0.08]);for(const s of [-1,1])part(ball(0.06),s<0?glow(0xff4a3d):M(0x7a2a26),o,[s*0.08,0.78,0.02],null,false);box(0.3,0.16,0.04,m.dark,o,[0,0.78,-0.02]);},
  tas(g){box(1.6,1.45,0.06,M(0xf4ecd9),g,[0,0.73,-0.4]);box(0.9,0.42,0.03,M(0x9fd6ee),g,[0,0.62,-0.36],null,false);for(let i=0;i<3;i++)box(1.4,0.03,0.03,m.gold,g,[0,1.05,-0.32+i*0.13],null,false);box(0.5,0.28,0.32,m.blue,g,[-0.3,1.22,-0.18]);box(0.24,0.03,0.03,m.dark,g,[-0.3,1.38,-0.18]);const o=grp(g,0.4,0,0.2);box(0.44,0.6,0.26,m.orange,o,[0,0.36,0]);for(const s of [-1,1])part(cyl(0.05,0.05),m.dark,o,[s*0.16,0.05,0],[PI/2,0,0]);tabung(o,[[-0.12,0.66,0],[-0.12,0.86,0],[0.12,0.86,0],[0.12,0.66,0]],0.02,X.steel,false,16);}
};

const peron=()=>[L('Belum tepat. Kereta sangat cepat dan sulit berhenti. Pilih yang paling aman.','Not quite. Trains are very fast and hard to stop. Choose the safest way.'),L('Belum tepat. Baca lagi baris keretanya di papan jadwal.','Not quite. Read the line of that train on the board again.'),L('Belum tepat. Cari dulu selisih dua angka yang berdekatan.','Not quite. First find the difference between two numbers next to each other.')];
const jalan=()=>[L('Belum tepat. Jarak sama dengan kecepatan dikali waktu.','Not quite. Distance is speed times time.'),L('Belum tepat. Lihat angka kilometer di setiap stasiun.','Not quite. Look at the number of kilometres at every station.'),L('Belum tepat. Hitung kursinya, lalu bandingkan dengan semua kursi.','Not quite. Count the seats, then compare them with all the seats.')];
const atur=()=>[L('Belum tepat. Ikuti jalurnya dari depan, belokan demi belokan.','Not quite. Follow the track from the front, one turn after another.'),L('Beratnya belum pas. Coba tukar salah satu peti.','The weight is not right yet. Try swapping one of the crates.'),L('Belum tepat. Kapan kereta pertama keluar dari rel tunggal?','Not quite. When does the first train leave the single track?')];

K.addPack({
  units:[{id:'u39',premium:true,title:{id:'Stasiun & Kereta',en:'Stations & Trains'},color:CO,shade:SH}],
  episodes:[
  /* ---- the station ---- */
  {
    id:'krt1',unit:'u39',no:106,says:peron,
    title:{id:'Di Stasiun',en:'At the Station'},color:CO,shade:SH,icon:'stopwatch',
    blurb:{id:'Di stasiun: tunggu dengan aman, baca papan jadwal, dan cari angka gerbong yang hilang',en:'At the station: wait safely, read the departure board and find the missing number on the wagon'},time:240,max:372,
    goal:{id:'Selamat datang di stasiun! Pilih cara yang aman di peron, baca papan jadwal kereta, lalu lengkapi angka di gerbong.',
          en:'Welcome to the station! Choose what is safe on the platform, read the departure board, then fill in the number on the wagon.'},
    how:{id:'Pilih yang paling aman · baca papan jadwal · cari pola angkanya · salah mengurangi 15 poin',en:'Choose what is safest · read the board · find the pattern in the numbers · a mistake costs 15 points'},
    build(G,R){
      const U=T.stasiun(R),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Bu Guru: "Datang lebih awal, supaya kita tidak perlu berlari."','Teacher: "Let us be early, so we do not have to run."'));
      G.task('aman',L('Jawab 4 soal aman','Answer 4 safety questions'),4,16);
      G.task('papan',L('Baca papan jadwal 5 kali','Read the board 5 times'),5,18);
      G.task('pola',L('Lengkapi 4 rangkaian','Complete 4 trains'),4,20);
      const card=U.card(''),{me}=orang(U),ps=pentas(U),kp=simpan(U),tg=[];const lepas=()=>tg.splice(0).forEach(t=>t.remove());
      const NW={merah:L('Kereta merah','The red train'),biru:L('Kereta biru','The blue train'),kuning:L('Kereta kuning','The yellow train'),hijau:L('Kereta hijau','The green train')},MN=x=>L(`${x} menit`,`${x} min`);
      const QA={garis:[L('Di mana kita menunggu kereta?','Where do we wait for the train?'),L('Di belakang garis kuning','Behind the yellow line'),L('Di atas garis kuning','On the yellow line'),L('Di tepi rel','At the edge of the track')],
        jatuh:[L('Bolamu jatuh ke rel. Apa yang kamu lakukan?','Your ball falls onto the track. What do you do?'),L('Melapor kepada petugas','Tell the station staff'),L('Turun mengambilnya','Climb down to get it'),L('Meraihnya dengan payung','Reach for it with an umbrella')],
        naik:[L('Kereta berhenti dan pintunya terbuka. Siapa yang lebih dulu?','The train stops and the doors open. Who goes first?'),L('Penumpang yang turun','The people getting off'),L('Penumpang yang naik','The people getting on'),L('Yang paling kuat mendorong','Whoever pushes hardest')],
        pintu:[L('Pintu kereta sudah mulai menutup. Apa yang kamu lakukan?','The train doors are starting to close. What do you do?'),L('Menunggu kereta berikutnya','Wait for the next train'),L('Menahan pintu dengan tangan','Hold the door with your hand'),L('Melompat masuk','Jump in')],
        palang:[L('Palang pintu kereta sudah turun, tetapi keretanya belum terlihat. Apa yang kamu lakukan?','The barrier at the crossing is down, but you cannot see a train yet. What do you do?'),L('Berhenti sampai palang terbuka','Stop until the barrier opens'),L('Menyeberang cepat-cepat','Cross quickly'),L('Lewat di bawah palang','Go under the barrier')],
        tas:[L('Tasmu besar. Di mana kamu menaruhnya di kereta?','You have a big bag. Where do you put it on the train?'),L('Di rak bagasi','On the luggage rack'),L('Di depan pintu','In front of the door'),L('Di tengah lorong','In the middle of the aisle')]};
      const q1=quiz(U,G,card,{list:kereta.aman().map(id=>({id,opsi:QA[id].slice(1)})),task:'aman',title:i=>L(`Aman di stasiun ${i+1} dari 4`,`Safe at the station ${i+1} of 4`),hint:()=>peron()[0],body:q=>para(QA[q.id][0],'margin:0'),show:q=>ps.tampil(AM[q.id]),pos:()=>V(0,2,0.6),next:()=>{ps.hapus();papan();q2.show();}});
      /* part 2: the board */
      const P=kereta.papan();
      const papan=()=>{const g=kp.keep(put(U,new THREE.Group(),0,0,0.45)),W=tl?2.5:3.3,H=2.05,o=grp(g,0,0.12,0);o.rotation.x=tl?-0.55:-0.4;for(const s of [-1,1])box(0.12,0.2,0.7,besi,g,[s*W*0.4,0.1,0.1]);box(W+0.12,H+0.12,0.1,besi,o,[0,H/2,-0.06]);box(W,H,0.03,M(0x17252c),o,[0,H/2,0.0],null,false);
        const K0=[-0.36,-0.06,0.2,0.4],tx=(t,k,y,w,c,h=0.34)=>teks(o,t,w*W,h,[K0[k]*W,y,0.03],null,c);tx(L('Pukul','Time'),1,H-0.2,0.32,'#9fc4cf',0.26);tx(L('Jalur','Platform'),2,H-0.2,0.2,'#9fc4cf',0.26);tx(L('Menit','Minutes'),3,H-0.2,0.19,'#9fc4cf',0.26);
        P.baris.forEach((b,i)=>{const y=H-0.6-i*0.4;box(W*0.96,0.012,0.01,M(0x3a4d57),o,[0,y+0.2,0.02],null,false);const t=grp(o,K0[0]*W,y-0.12,0.05);t.scale.set(0.27,0.27,0.05);T.kereta(t,{badan:WM[b.w],garis:m.white});tx(kereta.jam(b.b),1,y,0.3,'#ffd34d');tx(String(b.jalur),2,y,0.12,'#ffffff');tx(String(b.lama),3,y,0.16,'#8fe3a6');});U.hop(g,0.2);};
      const QP={dulu:L('Kereta mana yang berangkat berikutnya?','Which train leaves next?'),cepat:L('Kereta mana yang perjalanannya paling singkat?','Which train has the shortest trip?'),jalur:w=>L(`${NW[w]} berangkat dari jalur berapa?`,`Which platform? ${NW[w]}`),tunggu:w=>L(`${NW[w]} berangkat berapa menit lagi?`,`How many minutes until it leaves? ${NW[w]}`),tiba:w=>L(`${NW[w]} tiba pukul berapa?`,`What time does it arrive? ${NW[w]}`)};
      const q2=quiz(U,G,card,{list:P.list.map(q=>({...q,opsi:q.opsi.map(x=>q.j==='dulu'||q.j==='cepat'?NW[x]:q.j==='tunggu'?MN(x):q.j==='tiba'?jam(x):kiri(x))})),task:'papan',basis:28,title:i=>L(`Papan jadwal ${i+1} dari 5`,`Departure board ${i+1} of 5`),hint:()=>peron()[1],body:q=>para(L(`Sekarang pukul ${jam(P.kini)}.`,`It is ${jam(P.kini)} now.`))+para(q.w?QP[q.j](q.w):QP[q.j],'margin:0;font-weight:900'),pos:()=>V(0,2.3,0.6),next:()=>{kp.clear();q3.show();}});
      /* part 3: numbers on the wagons, counted from the locomotive (at the left, or at the back when the screen stands upright) */
      let kini=null;const rangkai=(q,jw)=>{lepas();if(kini)T.alat.gone(U,kini);kini=put(U,new THREE.Group(),0,0,tl?0.7:0.7,tl?PI/2:PI);const s=tl?0.36:0.42,dx=s*2.02;const o=grp(kini,0,0,0);rels(o,dx*6+0.3,0,0.8);q.n.concat(0).forEach((_,i)=>{const g=grp(o,(2.5-i)*dx,0.1,0);g.scale.setScalar(s);T.kereta(g,i?{badan:[WM.biru,WM.hijau,WM.merah,WM.kuning,m.purple][i-1],jenis:'bak'}:{badan:WM.hijau,garis:m.yellow});if(i){const h=i-1===q.k,b=h&&!jw;for(const [x,z] of [[-0.4,0.05],[0.35,-0.05]])box(0.5,0.4,0.4,m.wood,g,[x,0.6,z]);tg.push(U.tag(grp(g,0,1.0,0),b?'?':kiri(q.n[i-1]),{dy:0.1,cls:b?'big q':'big',color:h?'#2f9e5b':CO}));}});U.hop(kini,0.12);};
      const q3=quiz(U,G,card,{list:kereta.pola().map(q=>({...q,opsi:q.opsi.map(x=>kiri(x))})),task:'pola',basis:28,title:i=>L(`Angka gerbong ${i+1} dari 4`,`Numbers on the wagons ${i+1} of 4`),hint:()=>peron()[2],body:()=>para(L('Angkanya berpola, mulai dari gerbong di belakang lokomotif.','The numbers follow a pattern, starting right behind the locomotive.'))+para(L('Berapa angka yang hilang?','Which number is missing?'),'margin:0;font-weight:900'),show:q=>rangkai(q,false),right:q=>rangkai(q,true),pos:()=>V(0,2,0.6),gap:1700,next:()=>{lepas();wave(U,me);}});
      q1.show();
    }
  },
  /* ---- on the way ---- */
  {
    id:'krt2',unit:'u39',no:107,says:jalan,
    title:{id:'Dalam Perjalanan',en:'On the Way'},color:CO,shade:SH,icon:'puzzle',
    blurb:{id:'Di dalam kereta: hitung jarak dan kecepatan, baca peta rute, dan pecahan kursi',en:'On the train: work out distance and speed, read the route map and find fractions of the seats'},time:245,max:372,
    goal:{id:'Keretanya sudah melaju! Hitung jarak dan kecepatannya, baca peta rute, lalu cari pecahan kursi yang terisi.',
          en:'The train is on its way! Work out distance and speed, read the route map, then find what fraction of the seats is taken.'},
    how:{id:'Jarak = kecepatan × waktu · baca angka kilometer · bandingkan kursinya · salah mengurangi 15 poin',en:'Distance = speed × time · read the kilometres · compare the seats · a mistake costs 15 points'},
    build(G,R){
      const U=T.gerbong(R),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Pak Guru: "Duduk yang tenang dan nikmati pemandangannya."','Teacher: "Sit quietly and enjoy the view."'));
      G.task('laju',L('Hitung 4 perjalanan','Work out 4 journeys'),4,20);
      G.task('rute',L('Baca peta rute 4 kali','Read the route map 4 times'),4,20);
      G.task('kursi',L('Hitung 4 soal kursi','Solve 4 seat questions'),4,18);
      const card=U.card(''),{me}=orang(U,'guruL'),ps=pentas(U),tg=[];const lepas=()=>tg.splice(0).forEach(t=>t.remove());
      const KM=x=>kiri(x+' km'),KJ=x=>L(`${x} km per jam`,`${x} km per hour`),JM=x=>L(`${x} jam`,`${x} h`);
      const lari=(q,jw)=>{lepas();ps.tampil(h=>{const w=tl?2.5:3.2;if(q.j==='beda'){rels(h,w,-0.32,0.55);rels(h,w,0.32,0.55);const a=kr(h,WM.merah,0.36,1,[jw?w*0.42:w*0.18,0.08,-0.32]),b=kr(h,WM.biru,0.36,1,[jw?0:w*0.18,0.08,0.32]);tg.push(U.tag(grp(a,0,1.3,0),kiri(q.v),{dy:0.1,color:'#c2333a'}),U.tag(grp(b,-2.2,1.1,0),kiri(q.u),{dy:0,color:'#2f6cbd'}));}
          else{rels(h,w,0,0.8);const a=kr(h,WM.hijau,0.5,1,[jw?w*0.32:w*0.12,0.1,0],0,m.yellow);tg.push(U.tag(grp(a,-0.8,1.3,0),jw?(q.j==='waktu'?JM(q.t):q.j==='laju'?KJ(q.v):KM(q.s)):'?',{dy:0.1,cls:jw?'big':'big q',color:jw?'#2f9e5b':CO}));}},{ry:0,r:tl?1.45:1.8,s:1});};
      const QL={jarak:q=>L(`Kereta melaju ${KJ(q.v)} selama ${JM(q.t)}. Berapa jaraknya?`,`The train goes at ${KJ(q.v)} for ${JM(q.t)}. How far does it travel?`),waktu:q=>L(`Jaraknya ${KM(q.s)}. Kereta melaju ${KJ(q.v)}. Berapa lama perjalanannya?`,`The distance is ${KM(q.s)}. The train goes at ${KJ(q.v)}. How long does it take?`),laju:q=>L(`Kereta menempuh ${KM(q.s)} dalam ${JM(q.t)}. Berapa kecepatannya?`,`The train travels ${KM(q.s)} in ${JM(q.t)}. How fast does it go?`),
        beda:q=>L(`Dua kereta berangkat bersama. Kereta merah melaju ${KJ(q.v)}, kereta biru ${KJ(q.u)}. Berapa jarak di antara keduanya setelah ${JM(q.t)}?`,`Two trains leave together. The red one goes at ${KJ(q.v)} and the blue one at ${KJ(q.u)}. How far apart are they after ${JM(q.t)}?`)};
      const q1=quiz(U,G,card,{list:kereta.laju().map(q=>({...q,opsi:q.opsi.map(x=>q.j==='waktu'?JM(x):q.j==='laju'?L(`${x} km/jam`,`${x} km/h`):KM(x))})),task:'laju',basis:28,title:i=>L(`Perjalanan ${i+1} dari 4`,`Journey ${i+1} of 4`),hint:()=>jalan()[0],body:q=>para(QL[q.j](q),'margin:0'),show:q=>lari(q,false),right:q=>lari(q,true),pos:()=>V(0,2,0.6),gap:1700,next:()=>{lepas();q2.show();}});
      /* part 2: the map of the line */
      const Q=kereta.rute(),N='ABCD',SW=[WM.merah,WM.kuning,WM.hijau,WM.biru];
      const peta=q=>{lepas();ps.tampil(h=>{const w=tl?2.35:3.6,x=k=>(k/Q.km[3]-0.5)*w;rels(h,w+0.35,0,0.6);Q.km.forEach((k,i)=>{const s=grp(h,x(k),0,-0.42);box(0.42,0.34,0.3,X.cream,s,[0,0.17,0]);part(cone(0.36,0.2,4),SW[i],s,[0,0.44,0],[0,PI/4,0]);tg.push(U.tag(grp(s,0,0.55,0),N[i],{dy:0.05,cls:'big',color:CO}));tg.push(U.tag(grp(h,x(k),0,0.3),kiri(k),{dy:i%2?-0.3:0,below:true,color:'#5a6672'}));});if(q.p!=null){const a=kr(h,WM.merah,0.24,0,[x(q.p),0.08,0]);tg.push(U.tag(grp(a,0,1.0,0),KM(q.p),{dy:0.02,color:'#c2333a'}));}},{ry:0,r:tl?1.45:2.05,s:1});};
      const QR={jarak:q=>L(`Berapa jarak dari stasiun ${q.a} ke stasiun ${q.b}?`,`How far is it from station ${q.a} to station ${q.b}?`),sisa:q=>L(`Kereta ada di kilometer ${kiri(q.p)}. Berapa jarak lagi ke stasiun D?`,`The train is at kilometre ${kiri(q.p)}. How far is it to station D?`),dekat:q=>L(`Kereta ada di kilometer ${kiri(q.p)}. Stasiun mana yang paling dekat?`,`The train is at kilometre ${kiri(q.p)}. Which station is nearest?`),antara:q=>L(`Kereta ada di kilometer ${kiri(q.p)}. Di antara stasiun mana?`,`The train is at kilometre ${kiri(q.p)}. Between which stations is it?`)};
      const q2=quiz(U,G,card,{list:Q.list.map(q=>({...q,opsi:q.opsi.map(x=>q.j==='dekat'?x:q.j==='antara'?kiri(x[0]+' – '+x[1]):KM(x))})),task:'rute',basis:28,title:i=>L(`Peta rute ${i+1} dari 4`,`Route map ${i+1} of 4`),hint:()=>jalan()[1],body:q=>para(L('Angka di bawah stasiun: jaraknya dari stasiun A dalam kilometer.','The number under a station: how many kilometres it is from station A.'))+para(QR[q.j](q),'margin:0;font-weight:900'),show:q=>peta(q.j==='dekat'||q.j==='antara'?{}:q),right:q=>peta(q),pos:()=>V(0,2,0.6),gap:1700,next:()=>{lepas();q3.show();}});
      /* part 3: seats seen from above */
      const isiM=M(0x2f9e5b),kosM=M(0xcfd6da);
      const denah=(q,jw)=>{ps.tampil(h=>{const b=q.n/4,o=grp(h,0,0,0);const w=b*0.42+0.3;box(w,0.1,1.75,m.wood,o,[0,0.05,0]);for(const s of [-1,1])box(w,0.26,0.05,WM.hijau,o,[0,0.13,s*0.87]);for(const s of [-1,1])box(0.05,0.26,1.75,WM.hijau,o,[s*w/2,0.13,0]);const pakai=q.j!=='banyak'||jw;for(let i=0;i<q.n;i++){const k=i%4,x=(Math.floor(i/4)-(b-1)/2)*0.42,z=[-0.62,-0.28,0.28,0.62][k],mt=pakai&&i<q.x?isiM:kosM;box(0.29,0.13,0.27,mt,o,[x,0.17,z]);box(0.07,0.27,0.27,mt,o,[x-0.13,0.23,z]);}},{ry:0,r:tl?1.45:1.7,s:tl?0.95:1.1});};
      const PC=(a,b)=>kiri(a+'/'+b);
      const QK={isi:()=>L('Kursi hijau sudah terisi. Berapa bagian yang terisi?','The green seats are taken. What fraction of the seats is that?'),kosong:()=>L('Kursi hijau sudah terisi. Berapa bagian yang masih kosong?','The green seats are taken. What fraction is still free?'),banyak:q=>L(`Ada ${q.n} kursi. Sebanyak ${PC(q.a,q.b)} bagian sudah terisi. Berapa kursi yang terisi?`,`There are ${q.n} seats and ${PC(q.a,q.b)} of them are taken. How many seats are taken?`)};
      const q3=quiz(U,G,card,{list:kereta.kursi().map(q=>({...q,opsi:q.opsi.map(x=>kiri(x))})),task:'kursi',basis:28,title:i=>L(`Kursi kereta ${i+1} dari 4`,`Seats on the train ${i+1} of 4`),hint:()=>jalan()[2],body:q=>para(QK[q.j](q),'margin:0;font-weight:900'),show:q=>denah(q,false),right:q=>denah(q,true),pos:()=>V(0,2,0.6),gap:1700,next:()=>wave(U,me)});
      q1.show();
    }
  },
  /* ---- the person who runs the lines ---- */
  {
    id:'krt3',unit:'u39',no:108,says:atur,
    title:{id:'Pengatur Perjalanan Kereta',en:'The Train Controller'},color:CO,shade:SH,icon:'toggle',
    blurb:{id:'Di stasiun: atur arah rel, muat peti dengan berat yang pas, dan bagi giliran di rel tunggal',en:'At the station: set the switches, load crates with exactly the right weight and share a single track'},time:255,max:380,
    goal:{id:'Sekarang kamu pengatur perjalanan! Arahkan kereta ke garasinya, muat peti dengan berat yang pas, lalu atur giliran di rel tunggal.',
          en:'Now you are the train controller! Send every train to its shed, load crates with exactly the right weight, then decide who waits at the single track.'},
    how:{id:'Ketuk panah untuk mengubah arah rel, lalu tekan Jalan · pilih petinya · hitung waktu tunggunya · salah mengurangi 15 poin',en:'Tap an arrow to turn the switch, then press Go · choose the crates · work out the waiting time · a mistake costs 15 points'},
    build(G,R){
      const U=T.stasiun(R),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);
      G.say(L('Bu Guru: "Pengatur perjalanan selalu memeriksa dua kali sebelum memberi tanda jalan."','Teacher: "A train controller always checks twice before giving the signal to go."'));
      G.task('rel',L('Arahkan 4 kereta','Guide 4 trains'),4,22);
      G.task('muat',L('Muat 3 gerbong','Load 3 wagons'),3,26);
      G.task('tunggal',L('Atur 4 giliran','Decide 4 turns'),4,17);
      const card=U.card(''),{me}=orang(U),ps=pentas(U),kp=simpan(U),tg=[];const lepas=()=>tg.splice(0).forEach(t=>t.remove());
      const tombol=(t,on=true)=>`<div class="opts"><button type="button" data-go="1"${on?'':' disabled'} style="flex-basis:100%;min-height:46px">${T.esc(t)}</button></div>`;
      const NW={merah:L('Merah','Red'),biru:L('Biru','Blue'),kuning:L('Kuning','Yellow'),hijau:L('Hijau','Green')};
      let klik=null;const tekan=b=>{if(b.dataset.go&&klik&&G.running)klik();};
      /* part 1: the switches. Places: S the start, W the three switches, D the four sheds */
      const D=(tl?[-1.4,-0.48,0.48,1.4]:[-2.2,-0.75,0.75,2.2]).map(x=>[x,-0.55]),W=[[0,1.55],[(D[0][0]+D[1][0])/2,0.55],[(D[2][0]+D[3][0])/2,0.55]],S=[0,tl?2.75:2.45],Q=kereta.rel();
      const lengkung=(a,b)=>new THREE.CatmullRomCurve3([[a[0],a[1]],[a[0]+(b[0]-a[0])*0.12,a[1]+(b[1]-a[1])*0.32],[b[0]-(b[0]-a[0])*0.12,b[1]-(b[1]-a[1])*0.32],[b[0],b[1]]].map(p=>V(p[0],0,p[1])));
      const spur=(g,c)=>{const n=Math.max(4,Math.round(c.getLength()/0.17)),a=[[],[]];for(let i=0;i<=n;i++){const p=c.getPoint(i/n),t=c.getTangent(i/n),r=Math.atan2(t.x,t.z);box(0.34,0.025,0.07,m.woodD,g,[p.x,0.03,p.z],[0,r,0],false);for(const s of [0,1])a[s].push([p.x+Math.cos(r)*0.11*(s?1:-1),0.06,p.z-Math.sin(r)*0.11*(s?1:-1)]);}for(const l of a)tabung(g,l,0.018,besi,false,40);};
      const p1=n=>{kp.clear();lepas();if(n===4){p2(0);return;}const q=Q[n],w=q.w.slice(),g=kp.keep(put(U,new THREE.Group(),0,0.02,0)),me0=q.j==='atur';let live=true;
        const kaki=[[S,W[0]],[W[0],W[1]],[W[0],W[2]],[W[1],D[0]],[W[1],D[1]],[W[2],D[2]],[W[2],D[3]]].map(([a,b])=>lengkung(a,b));kaki.forEach(c=>spur(g,c));
        // the way a switch stands: an arrow on a disc, and in the first two rounds the piece of track that is open is lit
        const nyala=[0,1,2].map(i=>[0,1].map(k=>{const c=kaki[1+i*2+k],o=grp(g);const l=[];for(let j=0;j<=10;j++){const p=c.getPoint(0.12+j*0.08);l.push([p.x,0.05,p.z]);}tabung(o,l,0.035,glow(0xffc93a),false,30);return o;}));
        const panah=W.map((p,i)=>{const o=kp.keep(put(U,new THREE.Group(),p[0],0,p[1]));part(cyl(0.3,0.07),me0?m.white:M(0xd5dbe0),o,[0,0.09,0]);ring(o,0.3,0.025,me0?m.orange:m.grey,[0,0.13,0],[PI/2,0,0]);const a=grp(o,0,0.15,0);box(0.09,0.03,0.24,m.green,a,[0,0,0.05],null,false);const k=part(cone(0.13,0.18,3),m.green,a,[0,0,-0.14],[-PI/2,0,0],false);k.scale.z=0.25;touch(o,[0.95,0.6,0.85],[0,0.25,0]);
          o.userData.tap=()=>{if(!me0||!G.running||!live)return;w[i]^=1;K.sfx('pick');pasang();};return a;});
        const pasang=()=>{for(let i=0;i<3;i++){const t=i?D[(i-1)*2+w[i]]:W[1+w[0]],dx=t[0]-W[i][0],dz=t[1]-W[i][1];panah[i].rotation.y=Math.atan2(-dx,-dz);nyala[i].forEach((o,k)=>{o.visible=me0&&w[i]===k;});}};pasang();
        const gar=D.map((d,i)=>{const o=kp.keep(put(U,new THREE.Group(),d[0],0,d[1]-0.1)),mt=WM[q.warna[i]];for(const s of [-1,1])box(0.07,0.55,0.62,mt,o,[s*0.31,0.28,-0.2]);box(0.7,0.5,0.06,mt,o,[0,0.25,-0.5]);const s=new THREE.Shape();s.moveTo(-0.4,0);s.lineTo(0,0.24);s.lineTo(0.4,0);part(new THREE.ExtrudeGeometry(s,{depth:0.72,bevelEnabled:false}),mt,o,[0,0.55,-0.55]);touch(o,[0.95,1.1,1.0],[0,0.45,0]);if(!me0)kp.keep(U.tag(grp(o,0,0.85,-0.2),NW[q.warna[i]],{dy:0.02,color:CO}));
          o.userData.tap=()=>{if(me0||!G.running||!live)return;if(i!==q.ke){U.wrong(G,15,V(d[0],1.4,d[1]));G.say(atur()[0]);U.hop(o,0.08,240);return;}jalankan();};return o;});
        const L0=kp.keep(put(U,new THREE.Group(),0,0.07,0));L0.scale.setScalar(0.33);T.kereta(L0,{badan:me0?WM[q.warna[q.ke]]:m.purple,garis:m.white});
        const taruh=(c,k)=>{const p=c.getPoint(k),t=c.getTangent(k);L0.position.set(p.x,0.07,p.z);L0.rotation.y=Math.atan2(-t.z,t.x);};taruh(kaki[0],0.12);
        const jalankan=async()=>{live=false;klik=null;const ke=kereta.sampai(w),j=[kaki[0],kaki[1+w[0]],kaki[3+ke]];gambar(false);for(let i=0;i<3;i++)await K.tween(520,k=>taruh(j[i],i?k:0.12+k*0.88));const d=D[ke];
          if(ke!==q.ke){U.wrong(G,15,V(d[0],1.4,d[1]));G.say(atur()[0]);U.after(700,()=>{taruh(kaki[0],0.12);live=true;klik=jalankan;gambar(true);});return;}
          U.hop(gar[ke],0.2);G.done('rel',V(d[0],1.4,d[1]));U.after(1500,()=>p1(n+1));};
        const gambar=on=>card.set(para(me0?L(`Antar kereta ini ke garasi ${NW[q.warna[q.ke]].toLowerCase()}.`,`Send this train to the ${NW[q.warna[q.ke]].toLowerCase()} shed.`):L('Panah menunjukkan arah rel. Ketuk garasi yang akan dicapai kereta ungu.','The arrows show which way the switches stand. Tap the shed that the purple train will reach.'),me0?'':'margin:0;font-weight:900')+(me0?para(L('Ketuk panah untuk mengubah arah, lalu tekan Jalan.','Tap the arrows to change the way, then press Go.'),'font-weight:900')+tombol(L('Jalan!','Go!'),on):''));
        card.title(L(`Arah rel ${n+1} dari 4`,`Which way ${n+1} of 4`));gambar(true);card.fold(false);klik=me0?jalankan:null;};
      /* part 2: the cargo */
      const B=kereta.muat(),TN=x=>L(`${x} ton`,`${x} t`),PM=[M(0xc58a4a),WM.biru,WM.merah,WM.hijau,WM.kuning,m.purple];
      const p2=n=>{kp.clear();lepas();klik=null;if(n===3){q3.show();return;}const q=B[n],isi=[];let live=true;const zg=tl?-0.75:-0.6,s=tl?0.95:1.05;const g=kp.keep(put(U,new THREE.Group(),0,0,zg));rels(g,tl?2.6:3.4,0,0.85);const b=grp(g,0,0.1,0);b.scale.setScalar(s);T.kereta(b,{badan:besi,garis:m.yellow,jenis:'bak'});const tt=kp.keep(U.tag(grp(b,0,1.3,0),'',{dy:0.12,cls:'big',color:CO}));
        const jml=()=>isi.reduce((a,i)=>a+q.t[i],0),segar=()=>{const x=jml();tt.el.textContent=kiri(x+' / '+q.tot);tt.w=0;tt.el.style.setProperty('--c',x>q.tot?'#d7262e':CO);};
        const peti=q.t.map((t,i)=>{const [x,z0]=T.alat.kisi(i,6,tl),z=z0+(tl?0.75:0.55),o=kp.keep(put(U,new THREE.Group(),x*(tl?0.72:0.8),0,z)),h=grp(o),u=0.3+t*0.014;box(u,u,u,PM[i],h,[0,u/2,0]);for(const a of [-1,1])box(u+0.02,0.04,u+0.02,m.dark,h,[0,u/2+a*u*0.32,0],null,false);touch(o,[0.95,0.9,0.9],[0,0.35,0]);const e=kp.keep(U.tag(grp(h,0,u,0),TN(t),{dy:0.04,color:CO}));const rumah=o.position.clone();
          const atur0=()=>isi.forEach((k,j)=>{const p=peti[k];p.o.position.set((((j%3)-1)*0.52)*s,(0.42+Math.floor(j/3)*0.36)*s,zg);p.o.scale.setScalar(0.85);p.e.el.style.visibility='hidden';});
          o.userData.tap=()=>{if(!G.running||!live)return;const k=isi.indexOf(i);K.sfx('pick');if(k>=0){isi.splice(k,1);o.position.copy(rumah);o.scale.setScalar(1);e.el.style.visibility='';}else{if(isi.length===5){U.hop(o,0.08,240);return;}isi.push(i);}atur0();segar();};return {o,e};});
        const gambar=on=>card.set(para(L(`Isi gerbong tepat ${TN(q.tot)}. Tidak kurang dan tidak lebih.`,`Load exactly ${TN(q.tot)}. No less and no more.`))+para(L('Ketuk peti untuk memuat atau menurunkannya.','Tap a crate to load it or take it off.'),'font-weight:900')+tombol(L('Berangkat!','Off we go!'),on));
        card.title(L(`Muat gerbong ${n+1} dari 3`,`Load the wagon ${n+1} of 3`));gambar(true);card.fold(false);segar();
        klik=()=>{if(!live)return;const w=V(0,1.9,zg);if(jml()!==q.tot){U.wrong(G,15,w);G.say(atur()[1]);U.hop(b,0.06,240);return;}live=false;gambar(false);tt.el.style.setProperty('--c','#2f9e5b');G.done('muat',w);U.hop(b,0.15);U.after(1700,()=>p2(n+1));};};
      /* part 3: two trains, one track */
      const NK={merah:L('Kereta merah','The red train'),biru:L('Kereta biru','The blue train'),kuning:L('Kereta kuning','The yellow train'),hijau:L('Kereta hijau','The green train')},MN=x=>L(`${x} menit`,`${x} min`);
      const satu=q=>{lepas();ps.tampil(h=>{const w=tl?2.5:3.4;rels(h,w,0,0.7);const t=grp(h,0,0,0);for(const s of [-1,1])box(0.9,0.75,0.1,M(0x9c8f7d),t,[0,0.4,s*0.42]);part(new THREE.CylinderGeometry(0.47,0.47,0.9,28,1,false,0,PI),M(0xb0a390),t,[0,0.72,0],[0,0,PI/2]);const a=kr(h,WM[q.w[0]],0.34,0,[-w*0.33,0.09,0]),b=kr(h,WM[q.w[1]],0.34,0,[w*0.36,0.09,0],PI);
          tg.push(U.tag(grp(a,0,1.2,0),jam(q.a),{dy:0.06,color:CO}),U.tag(grp(b,0,1.2,0),jam(q.a+q.m),{dy:0.06,color:CO}));},{ry:0,r:tl?1.45:1.9,s:1});};
      const q3=quiz(U,G,card,{list:kereta.tunggal().map(q=>({...q,opsi:q.j==='siapa'?[NK[q.w[1]],NK[q.w[0]],L('Tidak ada','Neither of them')]:q.opsi.map(q.j==='tunggu'?MN:jam)})),task:'tunggal',basis:28,title:i=>L(`Rel tunggal ${i+1} dari 4`,`Single track ${i+1} of 4`),hint:()=>atur()[2],
        body:q=>para(L(`Terowongan ini hanya muat satu kereta. ${NK[q.w[0]]} masuk pukul ${jam(q.a)} dan butuh ${MN(q.d)}. ${NK[q.w[1]]} datang dari arah lain pukul ${jam(q.a+q.m)}.`,`Only one train fits in this tunnel. ${NK[q.w[0]]} goes in at ${jam(q.a)} and needs ${MN(q.d)}. ${NK[q.w[1]]} comes from the other side at ${jam(q.a+q.m)}.`))+para(q.j==='siapa'?L('Siapa yang harus menunggu?','Who has to wait?'):q.j==='tunggu'?L(`Berapa lama ${NK[q.w[1]].toLowerCase()} menunggu?`,`How long does ${NK[q.w[1]].toLowerCase()} wait?`):L('Pukul berapa terowongannya kosong lagi?','What time is the tunnel empty again?'),'margin:0;font-weight:900'),
        show:satu,pos:()=>V(0,2,0.6),next:()=>{lepas();wave(U,me);}});
      card.on(tekan);p1(0);
    }
  }]
});
})();
