/* Episode pack: Unit "Bahasa Inggris Lanjutan" (inl1-inl3): my day, clocks and timetables, longer sentences and small talk.
   Goes on from inggris.js and uses its helpers (K.inggris.bicara): list that file, and tempat.js, before this one in index.json.
   The English that is being learned is never translated; tools/voice.mjs records it from `saysEn`. Only explanations and hints go through L().
   What is asked is picked at random by K.inggris2, plain data without 3D, checked by test/inggris2.mjs. */
(function(){
const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};

const inggris2={
  // --- what I do every day ---
  HARI:{bangun:'I wake up',mandi:'I take a bath',gigi:'I brush my teeth',sarapan:'I eat breakfast',sekolah:'I go to school',pr:'I do my homework',sapu:'I sweep the floor',salat:'I pray',tidur:'I go to bed'},
  kegiatan:()=>shuffle(Object.keys(inggris2.HARI)).slice(0,6).map(id=>({id,ids:[id,...shuffle(Object.keys(inggris2.HARI).filter(x=>x!==id)).slice(0,3)]})),
  URUT:['bangun','sarapan','sekolah','pr','tidur'],
  // question words: the answers are so different that only one fits
  TANYA:[['Where do you study?','I study at school.'],['When do you go to bed?',"I go to bed at nine o'clock."],['How do you go to school?','I go by bicycle.'],['Who helps you with your homework?','My father helps me.'],['What do you drink in the morning?','I drink a glass of milk.'],['Why do you wash your hands?','Because they are dirty.']],
  // --- clocks: [hour, minutes]; the wrong clocks show the usual mistakes ---
  JAM:['','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve'],
  WAKTU:[[7,0],[3,0],[10,0],[6,30],[8,30],[1,30],[5,15],[9,15],[11,15],[4,45],[7,45],[2,45]],
  teksJam:([h,m])=>`It is ${m===0?inggris2.JAM[h]+" o'clock":m===30?'half past '+inggris2.JAM[h]:m===15?'a quarter past '+inggris2.JAM[h]:'a quarter to '+inggris2.JAM[h%12+1]}.`,
  jam:()=>{const l=[0,15,30,45].map(m=>pick(inggris2.WAKTU.filter(w=>w[1]===m)));l.push(pick(inggris2.WAKTU.filter(w=>w[1]!==0&&!l.includes(w))));
    return shuffle(l).map(([h,m])=>{const n=h%12+1;return {w:[h,m],opsi:[[h,m],...(m===0?[[n,0],[h,30]]:m===30?[[n,30],[h,0]]:m===15?[[h,45],[n,15]]:[[n,45],[h,15]])]};});},
  // --- the timetable: one lesson a day ---
  MINGGU:['Monday','Tuesday','Wednesday','Thursday','Friday'],PELAJARAN:['Maths','Science','Art','Sports','Reading'],
  tanyaHari:d=>`What lesson do we have on ${d}?`,tanyaPelajaran:p=>`When do we have ${p}?`,
  jadwal(){const isi=shuffle(inggris2.PELAJARAN),h=shuffle([0,1,2,3,4]);
    return {isi,tanya:shuffle([0,1,0,1]).map((j,n)=>{const i=h[n],l=shuffle([0,1,2,3,4].filter(x=>x!==i)).slice(0,2);return j?{j,i,q:inggris2.tanyaPelajaran(isi[i]),opsi:[i,...l].map(x=>`On ${inggris2.MINGGU[x]}.`)}:{j,i,q:inggris2.tanyaHari(inggris2.MINGGU[i]),opsi:[i,...l].map(x=>`We have ${isi[x]}.`)};})};},
  SEMUA:['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],
  teksHari:(i,d)=>d>0?`Today is ${inggris2.SEMUA[i]}. What day is it tomorrow?`:`Today is ${inggris2.SEMUA[i]}. What day was it yesterday?`,
  hari:()=>{const s=shuffle([0,1,2,3,4,5,6]);return shuffle([1,1,-1]).map((d,n)=>{const i=s[n],f=x=>inggris2.SEMUA[(i+x+7)%7];return {i,d,q:inggris2.teksHari(i,d),opsi:[f(d),f(-d),f(2*d)]};});},
  // --- sentences: only one order of the words is right; the first word has a capital letter ---
  KALIMAT:['There are four books on the table.','She does not like spicy food.','My father goes to work by bus.','Where do you play football?','He wants to be a doctor.','We are going to the library.','Can you open the window?','My sister is taller than me.'],
  kalimat:()=>shuffle(inggris2.KALIMAT).slice(0,3).map(k=>{const t=k.slice(-1),w=k.slice(0,-1).split(' ');let order;do order=shuffle(w.map((_,i)=>i));while(order.every((v,i)=>v===i));return {w,t,order};}),
  // --- where is the ball? ---
  LETAK:{dalam:'The ball is in the box.',atasmeja:'The ball is on the table.',bawahmeja:'The ball is under the table.',belakang:'The ball is behind the box.',samping:'The ball is next to the box.',antara:'The ball is between the boxes.'},
  letak:()=>shuffle(Object.keys(inggris2.LETAK)).slice(0,4).map(id=>({id,ids:[id,...shuffle(Object.keys(inggris2.LETAK).filter(x=>x!==id)).slice(0,2)]})),
  // --- small talk; pairs of answers that could both fit are never offered together ---
  OBROLAN:[['Can you help me, please?','Sure! What can I do?'],['I am sorry I am late.','That is okay. Please sit down.'],['Would you like some tea?','Yes, please. Thank you!'],['Can I borrow your pencil?','Of course. Here you are.'],['I feel sick today.','Oh no! I hope you feel better soon.'],['See you tomorrow!','See you! Take care!']],
  MIRIP:[[0,3],[0,4],[1,4],[1,0],[1,5]],
  obrol:()=>shuffle([0,1,2,3,4,5]).slice(0,4).map(i=>({q:inggris2.OBROLAN[i][0],opsi:[i,...shuffle([0,1,2,3,4,5].filter(x=>x!==i&&!inggris2.MIRIP.some(p=>p.includes(x)&&p.includes(i)))).slice(0,2)].map(x=>inggris2.OBROLAN[x][1])})),
  tanya:(list,n)=>shuffle(list).slice(0,n).map(([q,a])=>({q,opsi:[a,...shuffle(list.filter(x=>x[1]!==a)).slice(0,2).map(x=>x[1])]}))
};
K.inggris2=inggris2;
if(!K.kit||!K.tempat||!K.inggris||!K.inggris.bicara)return; // plain data only (tests)

const {P,m,PI,V}=K.kit,L=K.kit.L||((id)=>id),T=K.tempat,{box,part,ell,lathe,M}=K,esc=T.esc,X=T.mat,{talk,EN,again}=K.inggris.bicara;
const {put,grp,kid,me:player,teman,wave,para,cyl,ball,cone,quiz,gone,panggung,urut,tunjuk}=T.alat;
const CO='#4453c9',SH='#2c3799',v3=(x,y,z)=>new THREE.Vector3(x,y,z),tall=()=>K.camera.aspect<0.9;
const glow=c=>new THREE.MeshBasicMaterial({color:c,toneMapped:false});
const steel=M(0xaab3bc,{rough:0.35}),krem=M(0xf1dfbd),kardus=M(0xc9985f),kardusT=M(0x9a6b3c);
const ring=(g,r,t,mt,p,rot,arc=PI*2)=>part(new THREE.TorusGeometry(r,t,10,36,arc),mt,g,p,rot);
// English inside an Arabic page keeps its own direction
const en=t=>'\u2066'+t+'\u2069';

/* ---------- things ---------- */
// a crescent moon with the radius r
const sabit=(g,r,mt,p)=>{const s=new THREE.Shape(),i=r*0.85,d=r*0.5,a=Math.acos((d*d+r*r-i*i)/(2*d*r)),b=Math.atan2(r*Math.sin(a),r*Math.cos(a)-d);s.absarc(0,0,r,a,PI*2-a,false);s.absarc(d,0,i,-b,b,true);const o=part(new THREE.ExtrudeGeometry(s,{depth:0.05,bevelEnabled:false}),mt,g,p,[0,0,0.45],false);return o;};
const MD={
  bangun(g){part(cyl(0.36,0.14,0.36,40),m.red,g,[0,0.52,0],[PI/2,0,0]);part(cyl(0.3,0.145,0.3,40),m.white,g,[0,0.52,0],[PI/2,0,0],false);box(0.03,0.17,0.012,m.dark,g,[-0.04,0.45,0.078],[0,0,2.62],false);box(0.022,0.24,0.012,m.dark,g,[0,0.63,0.078],null,false);for(const s of [-1,1]){part(cyl(0.035,0.2),m.red,g,[s*0.2,0.13,0],[0,0,s*0.4]);part(new THREE.SphereGeometry(0.13,18,10,0,PI*2,0,PI/2),m.yellow,g,[s*0.23,0.86,0],[0,0,-s*0.5]);for(const k of [0,1])ring(g,0.2+k*0.1,0.013,m.orange,[s*0.38,0.95,0],[0,0,s>0?-0.35:PI-0.45],0.8);}},
  mandi(g){part(lathe([[0,0.05],[0.42,0.06],[0.55,0.45],[0.58,0.45],[0.46,0.02],[0,0]],40),m.white,g,[0,0,0]).scale.set(1.2,1,0.8);part(cyl(0.6,0.02,0.6,40),X.water,g,[0,0.38,0],null,false).scale.set(1.06,1,0.7);for(let i=0;i<9;i++)part(ball(0.08+(i%3)*0.025,12,8),m.white,g,[-0.4+i*0.1,0.43,(i%2?0.12:-0.1)],null,false);part(cyl(0.025,0.75),steel,g,[-0.6,0.75,-0.15]);part(cyl(0.025,0.25),steel,g,[-0.49,1.12,-0.15],[0,0,PI/2]);part(cone(0.12,0.1,20),steel,g,[-0.37,1.06,-0.15]);for(const [x,y] of [[-0.4,0.9],[-0.33,0.78],[-0.41,0.66]])part(ell(0.018,0.04,0.018,8,6),X.water,g,[x,y,-0.12],null,false);part(ell(0.1,0.08,0.08),m.yellow,g,[0.25,0.48,0.05]);part(ball(0.055,12,8),m.yellow,g,[0.32,0.57,0.05]);part(cone(0.025,0.05,8),m.orange,g,[0.39,0.57,0.05],[0,0,-PI/2]);},
  gigi(g){const o=grp(g,0,0.45,0);o.rotation.z=0.5;box(1.0,0.08,0.09,m.blue,o);box(0.28,0.05,0.09,m.white,o,[0.42,0.06,0]);for(let i=0;i<5;i++)box(0.035,0.12,0.075,i%2?X.sky:m.white,o,[0.32+i*0.05,0.13,0],null,false);part(ell(0.13,0.045,0.04),m.teal,o,[0.42,0.21,0]);const t=grp(g,0.1,0.1,0.3,0.3);box(0.5,0.12,0.16,m.red,t);part(cyl(0.05,0.1),m.white,t,[0.3,0,0],[0,0,PI/2]);},
  sarapan(g){part(cyl(0.45,0.04,0.38,40),m.white,g,[-0.1,0.05,0]);part(cyl(0.2,0.03,0.2,28),m.white,g,[-0.2,0.1,0.05],null,false);part(ell(0.09,0.06,0.09),m.yellow,g,[-0.2,0.12,0.05]);box(0.3,0.06,0.3,m.gold,g,[0.12,0.1,-0.05],[0,0.4,0]);part(cyl(0.12,0.42,0.1),m.glass||X.sky,g,[0.5,0.23,0.15]);part(cyl(0.105,0.3,0.09),m.white,g,[0.5,0.18,0.15],null,false);box(0.03,0.02,0.5,steel,g,[-0.65,0.04,0]);},
  sekolah(g){box(1.1,0.6,0.6,X.cream,g,[0,0.3,0]);box(1.2,0.08,0.78,X.roof,g,[0,0.66,0.02],[0.12,0,0]);box(0.22,0.36,0.02,m.woodD,g,[0,0.18,0.305],null,false);for(const x of [-0.36,0.36])box(0.24,0.2,0.02,X.sky,g,[x,0.36,0.305],null,false);part(cyl(0.012,0.8),steel,g,[-0.48,0.95,0.1]);box(0.26,0.08,0.012,m.red,g,[-0.35,1.3,0.1]);box(0.26,0.08,0.012,m.white,g,[-0.35,1.22,0.1]);part(cyl(0.1,0.02,0.1,24),m.white,g,[0,0.78,0.3],[PI/2,0,0]);},
  pr(g){for(const s of [-1,1]){box(0.46,0.04,0.6,m.blue,g,[s*0.22,0.06,0],[0,0,s*0.12]);box(0.42,0.04,0.55,m.white,g,[s*0.215,0.09,0],[0,0,s*0.12],false);for(let i=0;i<4;i++)box(0.3,0.006,0.02,m.grey,g,[s*0.22,0.117,-0.17+i*0.11],[0,0,s*0.12],false);}const p=grp(g,0.3,0.32,0.1,0.5);p.rotation.x=0.7;part(cyl(0.045,0.6,0.045,6),m.yellow,p,null,[PI/2,0,0]);part(cone(0.045,0.12,6),krem,p,[0,0,0.36],[PI/2,0,0]);part(cyl(0.046,0.08,0.046,10),m.pink,p,[0,0,-0.33],[PI/2,0,0]);},
  sapu(g){const o=grp(g,-0.05,0.1,0);o.rotation.z=-0.3;part(cyl(0.03,0.95),m.wood,o,[0,0.8,0]);part(cone(0.17,0.2,18),m.red,o,[0,0.34,0]);for(let i=0;i<9;i++)part(cyl(0.014,0.3),m.yellow,o,[(i-4)*0.035,0.13,0],[0,0,(i-4)*0.07],false);const d=grp(g,0.5,0.05,0.15,-0.4);box(0.4,0.03,0.32,m.blue,d);box(0.4,0.12,0.03,m.blue,d,[0,0.05,-0.15]);box(0.05,0.03,0.3,m.blue,d,[0,0.09,-0.3]);for(const [x,z] of [[-0.05,0.4],[0.1,0.45],[0.15,0.32]])part(ball(0.025,8,6),m.grey,g,[x,0.03,z]);},
  salat(g){const o=grp(g,0,0.05,0,0.35);box(0.75,0.025,1.15,m.green,o);box(0.62,0.028,1.0,m.teal,o,[0,0.002,0],null,false);const a=new THREE.Shape();a.moveTo(-0.22,-0.38);a.lineTo(0.22,-0.38);a.lineTo(0.22,0.12);a.quadraticCurveTo(0.2,0.3,0,0.4);a.quadraticCurveTo(-0.2,0.3,-0.22,0.12);a.closePath();part(new THREE.ExtrudeGeometry(a,{depth:0.006,bevelEnabled:false}),m.gold,o,[0,0.017,0],[-PI/2,0,0],false);for(const z of [-0.6,0.6])for(let i=0;i<9;i++)box(0.015,0.01,0.07,m.white,o,[-0.34+i*0.085,0,z],null,false);},
  tidur(g){box(1.15,0.2,0.7,m.wood,g,[0,0.15,0]);box(0.07,0.6,0.7,m.woodD,g,[-0.58,0.32,0]);box(1.1,0.12,0.65,X.sheet,g,[0,0.3,0]);part(ell(0.15,0.07,0.24),m.white,g,[-0.38,0.4,0]);box(0.7,0.09,0.68,X.quilt,g,[0.2,0.37,0]);sabit(g,0.2,glow(0xffe28a),[0.3,1.0,-0.1]);for(const [x,y] of [[-0.1,1.15],[0.62,1.2]])part(new THREE.OctahedronGeometry(0.05),glow(0xffe28a),g,[x,y,-0.1],null,false);}
};
const jamM=([h,mn])=>g=>{part(cyl(0.6,0.1,0.6,48),m.blue,g,[0,0.72,0],[PI/2,0,0]);const f=new THREE.Mesh(new THREE.CircleGeometry(0.54,48),new THREE.MeshBasicMaterial({map:K.canvasTex(256,256,x=>{x.direction='ltr';x.fillStyle='#fff';x.fillRect(0,0,256,256);x.fillStyle='#17202b';x.font='900 36px Nunito, sans-serif';x.textAlign='center';x.textBaseline='middle';for(let i=1;i<=12;i++){const a=i*PI/6;x.fillText(String(i),128+Math.sin(a)*98,130-Math.cos(a)*98);}for(let i=0;i<60;i++){const a=i*PI/30,r=i%5?123:119;x.fillRect(127+Math.sin(a)*r,127-Math.cos(a)*r,i%5?2:4,i%5?2:4);}})}));f.position.set(0,0.72,0.052);g.add(f);
  const jarum=(a,l,w,c,z)=>{const o=grp(g,0,0.72,z);o.rotation.z=-a;box(w,l,0.014,c,o,[0,l/2-0.05,0],null,false);};jarum((h%12+mn/60)*PI/6,0.33,0.055,m.red,0.062);jarum(mn*PI/30,0.46,0.035,m.dark,0.076);part(cyl(0.04,0.04),m.gold,g,[0,0.72,0.08],[PI/2,0,0]);for(const s of [-1,1])part(cyl(0.04,0.2),m.blue,g,[s*0.3,0.13,0],[0,0,s*0.4]);};
const JM={};for(let h=1;h<13;h++)for(const mn of [0,15,30,45])JM[`j${h}_${mn}`]=jamM([h,mn]);
const kotak=(g,x,z,s=0.5)=>{const o=grp(g,x,0,z);box(s,0.04,s,kardus,o,[0,0.02,0]);for(const a of [-1,1]){box(0.03,s*0.8,s,kardus,o,[a*s/2,s*0.4,0]);box(s,s*0.8,0.03,kardus,o,[0,s*0.4,a*s/2]);box(s*0.28,0.02,s,kardusT,o,[a*s*0.62,s*0.79,0],[0,0,-a*0.35]);}return o;};
const meja=g=>{box(0.95,0.06,0.65,m.wood,g,[0,0.62,0]);for(const x of [-0.42,0.42])for(const z of [-0.27,0.27])box(0.06,0.6,0.06,m.woodD,g,[x,0.31,z]);};
const bolaM=(g,x,y,z,r=0.16)=>{const o=grp(g,x,y,z);part(ball(r),m.red,o);for(const a of [0,PI/2])ring(o,r*1.005,0.013,m.white,null,[0,a,0.3]);return o;};
const LT={
  dalam(g){kotak(g,0,0,0.55);bolaM(g,0,0.42,0,0.2);},
  atasmeja(g){meja(g);bolaM(g,0,0.82,0.05,0.17);},
  bawahmeja(g){meja(g);bolaM(g,0,0.18,0.1,0.17);},
  belakang(g){kotak(g,-0.05,0.28,0.5);bolaM(g,0.12,0.25,-0.3,0.25);},
  samping(g){kotak(g,-0.22,0,0.5);bolaM(g,0.42,0.18,0.05,0.18);},
  antara(g){kotak(g,-0.5,0,0.4);kotak(g,0.5,0,0.4);bolaM(g,0,0.17,0.05,0.17);}
};

const hariku=()=>[L('Belum tepat. Dengarkan kalimatnya sekali lagi.','Not quite. Listen to the sentence once more.'),L('Belum tepat. Apa yang kamu lakukan lebih dulu setiap hari?','Not quite. What do you do first every day?'),L('Where menanyakan tempat, when waktu, who orang, how cara, dan why alasan.','Where asks for a place, when for a time, who for a person, how for a way and why for a reason.')];
const jamku=()=>[L('Half past artinya lewat 30 menit. Quarter past lewat 15 menit, dan quarter to kurang 15 menit.','Half past is 30 minutes after the hour, quarter past is 15 minutes after, quarter to is 15 minutes before.'),L('Belum tepat. Cari harinya di papan jadwal, lalu lihat pelajarannya.','Not quite. Find the day on the timetable, then look at the lesson.'),L('Tomorrow artinya besok, dan yesterday artinya kemarin.','Tomorrow is the day after today, yesterday is the day before.')];
const ngobrol=()=>[L('Belum tepat. Kata apa yang datang berikutnya?','Not quite. Which word comes next?'),L('In artinya di dalam, on di atas, under di bawah, dan behind di belakang.','In is inside, on is on top, under is below and behind is at the back.'),L('Belum tepat. Jawaban mana yang paling sopan dan nyambung?','Not quite. Which answer is polite and fits what was said?')];

K.addPack({
  units:[{id:'u31',premium:true,title:{id:'Bahasa Inggris Lanjutan',en:'More English'},color:CO,shade:SH}],
  episodes:[
  /* ---- my day ---- */
  {
    id:'inl1',unit:'u31',no:82,says:hariku,saysEn:()=>[...Object.values(inggris2.HARI).map(t=>t+'.'),...inggris2.TANYA.flat()],
    title:{id:'Hariku',en:'My Day'},color:CO,shade:SH,icon:'home',
    blurb:{id:'Di rumah: kenali kegiatan sehari-hari, urutkan, lalu jawab pertanyaan dalam bahasa Inggris',en:'At home: learn what we do every day, put it in order, then answer questions in English'},time:240,max:385,
    goal:{id:'Ceritakan harimu dalam bahasa Inggris! Dengarkan kalimatnya, ketuk gambarnya, urutkan kegiatanmu, lalu jawab pertanyaannya.',
          en:'Tell us about your day in English! Listen to the sentence, tap the picture, put your day in order, then answer the questions.'},
    how:{id:'Dengarkan lalu ketuk gambarnya · ketuk kegiatan dari pagi sampai malam · pilih jawaban yang cocok · salah mengurangi 15 poin',en:'Listen, then tap the picture · tap your day from morning to night · choose the answer that fits · a mistake costs 15 points'},
    build(G,R){
      const U=T.keluarga(R),tl=tall();U.view(tl?2.4:3.4,0.6,1.9);U.bantal.visible=false;const S=talk(G,U);
      G.say(L('Bu Guru: "Pagi, siang, malam, semua kegiatan ada bahasa Inggrisnya!"','Teacher: "Morning, noon and night, you can say it all in English!"'));
      G.task('dengar',L('Kenali 6 kegiatan','Learn 6 activities'),6,15);
      G.task('urut',L('Urutkan 5 kegiatan','Put 5 activities in order'),5,12);
      G.task('jawab',L('Jawab 4 pertanyaan','Answer 4 questions'),4,22);
      const card=U.card('');card.on(b=>{if(b.dataset.d&&G.running)S.again();});const me=player(U,tl?-1.8:-2.9,-1.7,0.5);let awal=true;
      const q1=tunjuk(U,G,card,{list:inggris2.kegiatan(),model:MD,task:'dengar',color:CO,title:i=>L(`Kegiatan ${i+1} dari 6`,`Activity ${i+1} of 6`),hint:()=>S.lagi(hariku()[0]),body:q=>EN(inggris2.HARI[q.id]+'.',24)+para(L('Ketuk gambar yang sesuai.','Tap the picture that fits.'),'margin:0;text-align:center')+again(),
        show:q=>{S.say(inggris2.HARI[q.id]+'.',900,awal);awal=false;},right:()=>S.hush(),next:p2});
      function p2(){S.hush();const nama={};for(const id of inggris2.URUT)nama[id]=en(inggris2.HARI[id]);card.title(L('Dari pagi sampai malam','From morning to night'));card.set(para(L('Ketuk kegiatan sesuai urutannya dalam sehari.','Tap the activities in the order of the day.'),'margin:0'));card.fold(false);urut(U,G,{ids:inggris2.URUT,nama,model:MD,task:'urut',hint:()=>hariku()[1],color:CO,next:()=>{if(!tl)me.position.x=-1.6;q3.show();}});}
      const q3=quiz(U,G,card,{list:inggris2.tanya(inggris2.TANYA,4).map(q=>({q:q.q,opsi:q.opsi.map(en)})),task:'jawab',title:i=>L(`Pertanyaan ${i+1} dari 4`,`Question ${i+1} of 4`),hint:()=>S.lagi(hariku()[2]),body:q=>EN(`“${q.q}”`,20)+again(),show:q=>S.say(q.q,700),right:()=>{S.hush();wave(U,me,1200);},pos:()=>V(0,2,0.6),next:()=>wave(U,me)});
      q1.show();
    }
  },
  /* ---- clocks and days ---- */
  {
    id:'inl2',unit:'u31',no:83,says:jamku,saysEn:()=>[...inggris2.WAKTU.map(inggris2.teksJam),...inggris2.MINGGU.map(inggris2.tanyaHari),...inggris2.PELAJARAN.map(inggris2.tanyaPelajaran),...inggris2.SEMUA.flatMap((_,i)=>[1,-1].map(d=>inggris2.teksHari(i,d)))],
    title:{id:'Jam Berapa Sekarang?',en:'What Time Is It?'},color:CO,shade:SH,icon:'ring',
    blurb:{id:'Di perpustakaan: cari jam yang tepat, baca jadwal pelajaran, dan sebutkan nama hari',en:'In the library: find the right clock, read a timetable and name the days in English'},time:240,max:385,
    goal:{id:'Tepat waktu itu keren! Cari jam yang disebut dalam bahasa Inggris, baca jadwal pelajaran, lalu tebak hari kemarin dan besok.',
          en:'Being on time is cool! Find the clock you hear about, read the timetable, then name yesterday and tomorrow.'},
    how:{id:'Dengarkan lalu ketuk jamnya · baca jadwal dan pilih jawaban · pilih nama hari · salah mengurangi 15 poin',en:'Listen, then tap the clock · read the timetable and choose · choose the name of the day · a mistake costs 15 points'},
    build(G,R){
      const U=T.perpus(R),tl=tall();U.view(tl?2.4:3.4,0.6,1.9);const S=talk(G,U);
      G.say(L('Pak Guru: "Jarum merah menunjuk jam, jarum hitam menunjuk menit!"','Teacher: "The red hand shows the hour, the black hand shows the minutes!"'));
      G.task('jam',L('Temukan 5 jam','Find 5 clocks'),5,18);
      G.task('jadwal',L('Baca jadwal 4 kali','Read the timetable 4 times'),4,20);
      G.task('hari',L('Sebutkan 3 hari','Name 3 days'),3,22);
      const card=U.card('');card.on(b=>{if(b.dataset.d&&G.running)S.again();});const me=player(U,tl?-1.8:-2.9,-1.7,0.5);kid(U,'guruL',tl?1.8:2.9,-1.8,-0.5);let awal=true,papan=null;
      const kunci=([h,mn])=>`j${h}_${mn}`;
      const q1=tunjuk(U,G,card,{list:inggris2.jam().map(q=>({w:q.w,ids:q.opsi.map(kunci)})),model:JM,task:'jam',color:CO,s:1.0,title:i=>L(`Jam ${i+1} dari 5`,`Clock ${i+1} of 5`),hint:()=>S.lagi(jamku()[0]),body:q=>EN(inggris2.teksJam(q.w),23)+para(L('Ketuk jam yang menunjukkan waktu ini.','Tap the clock that shows this time.'),'margin:0;text-align:center')+again(),
        show:q=>{S.say(inggris2.teksJam(q.w),900,awal);awal=false;},right:()=>S.hush(),next:()=>{pasang();q2.show();}});
      /* part 2: a board with the lessons of the week */
      const jd=inggris2.jadwal(),W=['#d7262e','#2f8a4c','#b8541a','#2f6ea8','#7a55a8'];
      const papanM=(judul,baris,w,h)=>{if(papan)gone(U,papan);const g=papan=put(U,new THREE.Group(),0,0,0.2);box(w+0.12,h+0.12,0.07,m.woodD,g,[0,h/2+0.45,0]);for(const s of [-1,1])box(0.08,0.5,0.3,m.woodD,g,[s*w*0.38,0.25,0]);const n=baris.length+1,p=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:K.canvasTex(640,Math.round(640*h/w),(x,cw,ch)=>{x.direction='ltr';x.fillStyle='#fff';x.fillRect(0,0,cw,ch);const r=ch/n;x.fillStyle=SH;x.fillRect(0,0,cw,r);x.textBaseline='middle';x.font=`900 ${r*0.58}px Nunito, sans-serif`;x.fillStyle='#fff';x.textAlign='center';x.fillText(judul,cw/2,r*0.54);baris.forEach(([a,b,c],i)=>{const y=r*(i+1);if(i%2){x.fillStyle='#eef0fc';x.fillRect(0,y,cw,r);}x.fillStyle='#17202b';x.textAlign='left';x.fillText(a,cw*0.06,y+r*0.54);x.fillStyle=c;x.fillText(b,cw*0.56,y+r*0.54);});})}));p.position.set(0,h/2+0.45,0.037);g.add(p);U.hop(g,0.12);};
      const pasang=()=>papanM('My Timetable',jd.isi.map((l,i)=>[inggris2.MINGGU[i],l,W[inggris2.PELAJARAN.indexOf(l)]]),tl?3.0:3.3,2.0);
      const q2=quiz(U,G,card,{list:jd.tanya.map(q=>({q:q.q,opsi:q.opsi.map(en)})),task:'jadwal',title:i=>L(`Jadwal pelajaran ${i+1} dari 4`,`The timetable ${i+1} of 4`),hint:()=>S.lagi(jamku()[1]),body:q=>EN(`“${q.q}”`,19)+again(),show:q=>S.say(q.q,900),right:()=>S.hush(),pos:()=>V(0,2.4,0.6),next:()=>{const n=inggris2.SEMUA;papanM('Days of the Week',n.map((h,i)=>[h,String(i+1),'#4453c9']),tl?2.8:3.0,2.15);q3.show();}});
      const q3=quiz(U,G,card,{list:inggris2.hari().map(q=>({q:q.q,opsi:q.opsi.map(en)})),task:'hari',basis:28,title:i=>L(`Nama hari ${i+1} dari 3`,`Days of the week ${i+1} of 3`),hint:()=>S.lagi(jamku()[2]),body:q=>EN(q.q,20)+again(),show:q=>S.say(q.q,900),right:()=>S.hush(),pos:()=>V(0,2.4,0.6),next:()=>wave(U,me)});
      q1.show();
    }
  },
  /* ---- sentences and small talk ---- */
  {
    id:'inl3',unit:'u31',no:84,says:ngobrol,saysEn:()=>[...inggris2.KALIMAT,...Object.values(inggris2.LETAK),...inggris2.OBROLAN.flat()],
    title:{id:'Ayo Mengobrol!',en:"Let's Talk!"},color:CO,shade:SH,icon:'chat',
    blurb:{id:'Di taman: susun kalimat, cari letak bola, dan mengobrol dalam bahasa Inggris',en:'In the park: make sentences, find the ball and have a chat in English'},time:250,max:400,
    goal:{id:'Saatnya mengobrol dalam bahasa Inggris! Susun kata menjadi kalimat, cari letak bola, lalu jawab temanmu dengan sopan.',
          en:'Time to chat in English! Put the words in order, find out where the ball is, then answer your friend politely.'},
    how:{id:'Ketuk kata sesuai urutan · dengarkan lalu ketuk letak bolanya · pilih jawaban yang sopan · salah mengurangi 15 poin',en:'Tap the words in order · listen, then tap where the ball is · choose the polite answer · a mistake costs 15 points'},
    build(G,R){
      const U=T.taman(R),tl=tall();U.view(tl?2.4:3.5,0.6,1.9);const S=talk(G,U);
      G.say(L('Bu Guru: "Jangan takut salah. Makin sering bicara, makin lancar!"','Teacher: "Do not be afraid of mistakes. The more you talk, the better you get!"'));
      G.task('susun',L('Susun 3 kalimat','Make 3 sentences'),3,30);
      G.task('letak',L('Temukan 4 letak bola','Find the ball 4 times'),4,19);
      G.task('obrol',L('Jawab 4 ucapan','Give 4 answers'),4,20);
      const card=U.card('');let phase='susun',n=0,k=0;const me=player(U,tl?-1.0:-1.3,0.3,0.5,1.15);
      const ks=inggris2.kalimat(),gambar=()=>{const q=ks[n];card.set(EN(q.w.slice(0,k).join(' ')+(k<q.w.length?' …':q.t),20)+(k?'':para(L('Ketuk kata-katanya sesuai urutan. Kata pertama memakai huruf besar.','Tap the words in the right order. The first word has a capital letter.')))+`<div class="opts" dir="ltr">${q.order.map(i=>`<button type="button" lang="en" data-k="${i}"${i<k?' disabled':''} style="flex:0 1 auto;min-width:60px;padding:0 14px;min-height:46px">${esc(q.w[i])}</button>`).join('')}</div>`);};
      const p1=()=>{phase='susun';k=0;card.title(L(`Kalimat ${n+1} dari 3`,`Sentence ${n+1} of 3`));gambar();card.fold(false);};
      card.on(b=>{if(!G.running)return;if(b.dataset.d){S.again();return;}if(b.dataset.k==null||phase!=='susun')return;const q=ks[n],i=+b.dataset.k,w=V(0,2,0.6);if(q.w[i]!==q.w[k]){U.wrong(G,15,w);G.say(ngobrol()[0]);return;}
        k++;K.sfx('pick');gambar();if(k<q.w.length)return;phase='';G.done('susun',w);S.say(q.w.join(' ')+q.t,900);wave(U,me,1500);n++;U.after(4000,()=>{S.hush();if(n<3)p1();else{me.visible=false;q2.show();}});});
      const q2=tunjuk(U,G,card,{list:inggris2.letak(),model:LT,task:'letak',color:CO,s:1.0,title:i=>L(`Di mana bolanya? ${i+1} dari 4`,`Where is the ball? ${i+1} of 4`),hint:()=>S.lagi(ngobrol()[1]),body:q=>EN(inggris2.LETAK[q.id],22)+para(L('Ketuk gambar yang sesuai.','Tap the picture that fits.'),'margin:0;text-align:center')+again(),show:q=>S.say(inggris2.LETAK[q.id],900),right:()=>S.hush(),next:p3});
      let adam=null;
      function p3(){me.visible=true;me.position.set(tl?-0.75:-0.9,0,0.6);me.rotation.y=0.7;const nm=(K.player&&K.player()||{}).kind==='p'?'Aisyah':'Adam';adam=teman(U,tl?0.75:0.9,0.6,-0.7,1.15);U.tag(adam,nm,{dy:1.5,color:CO});wave(U,adam,1500);q3.show();}
      const q3=quiz(U,G,card,{list:inggris2.obrol().map(q=>({q:q.q,opsi:q.opsi.map(en)})),task:'obrol',title:i=>L(`Mengobrol ${i+1} dari 4`,`Small talk ${i+1} of 4`),hint:()=>S.lagi(ngobrol()[2]),body:q=>EN(`“${q.q}”`,20)+again(),show:q=>S.say(q.q,1100),right:()=>{S.hush();wave(U,me,1200);},pos:()=>V(0,2,0.6),next:()=>{wave(U,me);wave(U,adam);}});
      p1();
    }
  }]
});
})();
