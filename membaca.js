/* Episode pack: more reading episodes for Unit 2 "Gemar Membaca" (Episode 5-6) and Unit 11 "Jago Membaca" (Episode 31-32).
   Unit 2 itself is made in unit2.js, Unit 11 in bagian2.js.
   Needs tempat.js (places, labels, cards) listed before it in index.json.
   All reading texts are in K.baca as [Indonesian, English], so they can be changed without touching the episodes.
   In every list of answers the FIRST one is right; the game shuffles them. Checked by test/membaca.mjs. */
(function(){
const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};
const mixed=n=>{const a=[...Array(n).keys()];let b;do b=shuffle(a);while(b.every((v,i)=>v===i));return b;}; // never already in order

const baca={
  // what a child asks for, and the title that fits; the request never gives the title away
  buku:[
    [['Mengapa lava panas bisa keluar dari dalam bumi?','Why does hot lava come out of the ground?'],['Rahasia Gunung Api','Secrets of Volcanoes']],
    [['Aku suka hewan yang hidup di air asin.','I like animals that live in salt water.'],['Penghuni Laut Dalam','Life in the Deep Sea']],
    [['Adik ingin camilan sehat. Aku mau membuatnya sendiri.','My little brother wants a healthy snack. I want to make it myself.'],['Resep Mudah untuk Anak','Easy Recipes for Kids']],
    [['Siapa saja yang berjuang merebut kemerdekaan?','Who fought for our independence?'],['Pahlawan Indonesia','Heroes of America']],
    [['Aku suka dongeng tentang hewan yang bisa bicara.','I like tales about animals that can talk.'],['Kumpulan Fabel','A Book of Fables']],
    [['Aku menemukan kata “gigih”. Apa artinya, ya?','I found the word “diligent”. What does it mean?'],['Kamus Bahasa','Dictionary']],
    [['Malam ini langit cerah. Apa yang berkilau di atas sana?','The sky is clear tonight. What is twinkling up there?'],['Bintang dan Planet','Stars and Planets']],
    [['Aku punya bibit cabai. Bagaimana cara merawatnya?','I have chilli seedlings. How do I look after them?'],['Ayo Berkebun','Let\'s Garden']],
    [['Pulau mana yang paling dekat dengan Bali?','Which state is bigger, Texas or California?'],['Atlas Indonesia','Atlas of the United States']]
  ],
  // chapters of one book, and what you would look up in them
  bab:[
    [['Hewan Laut','Sea Animals'],['Kamu ingin tahu cara paus bernapas.','You want to know how whales breathe.']],
    [['Hewan Gurun','Desert Animals'],['Kamu ingin tahu mengapa unta tahan haus.','You want to know why camels can go without water.']],
    [['Hewan Kutub','Polar Animals'],['Kamu ingin tahu cara penguin tetap hangat di es.','You want to know how penguins stay warm on the ice.']],
    [['Hewan Hutan','Forest Animals'],['Kamu ingin tahu cara orang utan membuat sarang.','You want to know how orangutans build their nests.']],
    [['Hewan Ternak','Farm Animals'],['Kamu ingin tahu cara memerah susu sapi.','You want to know how cows are milked.']]
  ],
  // four pages in the right order, then titles (first one fits best)
  cerita:[
    {hal:[['Dina meletakkan biji kacang hijau di atas kapas basah.','Dina puts a mung bean on wet cotton wool.'],['Dua hari kemudian, muncul akar kecil dari biji itu.','Two days later, a tiny root comes out of the bean.'],['Akar itu makin panjang, lalu tumbuh dua helai daun.','The root gets longer, then two leaves grow.'],['Karena sudah besar, tanaman itu dipindahkan ke pot.','Now that it is big, the plant is moved to a pot.']],
     judul:[['Kacang Hijau Dina','Dina\'s Bean Plant'],['Pot yang Pecah','The Broken Pot'],['Dina Pergi ke Pasar','Dina Goes to the Market']]},
    {hal:[['Budi membuat layang-layang dari kertas dan bambu.','Budi makes a kite from paper and bamboo.'],['Setelah jadi, ia menerbangkannya di lapangan.','When it is finished, he flies it on the field.'],['Tiba-tiba angin kencang datang dan layang-layang itu tersangkut di pohon.','Suddenly a strong wind blows and the kite gets stuck in a tree.'],['Ayah menurunkannya dengan tangga, dan Budi tersenyum lagi.','Dad gets it down with a ladder, and Budi smiles again.']],
     judul:[['Layang-Layang yang Tersangkut','The Stuck Kite'],['Ayah Memanjat Gunung','Dad Climbs a Mountain'],['Cara Menanam Bambu','How to Plant Bamboo']]},
    {hal:[['Pagi itu langit mendung, jadi Sari membawa payung.','The morning sky is cloudy, so Sari takes an umbrella.'],['Benar saja, hujan turun saat sekolah usai.','Sure enough, it is raining when school ends.'],['Di gerbang, Aisyah berteduh karena tidak membawa payung.','At the gate, Aisyah is waiting because she has no umbrella.'],['Akhirnya, mereka pulang berdua di bawah payung Sari.','In the end, they walk home together under Sari\'s umbrella.']],
     judul:[['Satu Payung Berdua','One Umbrella for Two'],['Payung yang Hilang','The Lost Umbrella'],['Aisyah Lupa Mengerjakan PR','Aisyah Forgets Her Homework']]},
    {hal:[['Seekor semut terjatuh ke sungai saat sedang minum.','An ant falls into the river while it is drinking.'],['Merpati melihatnya dan segera menjatuhkan sehelai daun.','A dove sees this and quickly drops a leaf.'],['Semut naik ke daun itu dan selamat sampai ke tepi.','The ant climbs onto the leaf and gets safely to the bank.'],['Esoknya, semut membalas: ia menggigit kaki pemburu yang mengincar merpati.','The next day the ant pays it back: it bites a hunter who is after the dove.']],
     judul:[['Semut dan Merpati Saling Menolong','The Ant and the Dove Help Each Other'],['Pemburu yang Baik Hati','The Kind Hunter'],['Mengapa Daun Bisa Gugur','Why Leaves Fall']]},
    {hal:[['Aisyah mendengar suara mengeong dari balik semak.','Aisyah hears something meowing behind a bush.'],['Ternyata di sana ada anak kucing yang kakinya terluka.','It turns out to be a kitten with a hurt leg.'],['Ia membersihkan luka itu, lalu membalutnya.','She cleans the wound and puts a bandage on it.'],['Seminggu kemudian, anak kucing itu sudah bisa berlari.','A week later, the kitten can run again.']],
     judul:[['Aisyah Merawat Anak Kucing','Aisyah Cares for a Kitten'],['Kucing Pencuri Ikan','The Cat That Stole a Fish'],['Semak Berduri di Sekolah','The Thorny Bush at School']]}
  ],
  // riddles about things in the school yard
  teka:{
    pohon:['Kakiku tertanam di tanah. Makin tua, aku makin tinggi. Saat panas, kamu berteduh di bawahku.','My feet are in the ground. I get taller as I get older. On hot days you rest in my shade.'],
    pot:['Aku hijau dan kecil. Rumahku sebuah wadah, dan aku haus kalau lupa disiram.','I am green and small. I live in a container, and I get thirsty if you forget to water me.'],
    bangku:['Aku punya kaki, tetapi tidak bisa berjalan. Orang yang lelah senang datang kepadaku.','I have legs but cannot walk. Tired people like to come to me.'],
    pintu:['Aku sering dibuka dan ditutup. Semua murid melewatiku sebelum belajar.','I am often opened and closed. Every pupil goes through me before class.'],
    keran:['Putar kepalaku, keluarlah air. Tutup aku lagi supaya tidak boros.','Turn my head and water comes out. Close me again so nothing is wasted.'],
    bola:['Aku bulat dan sering ditendang, tetapi aku tidak pernah marah.','I am round and often kicked, but I never get angry.'],
    tas:['Perutku berisi buku dan pensil. Setiap pagi aku menumpang di punggungmu.','My tummy is full of books and pencils. Every morning I ride on your back.']
  },
  // five different letters each; [word, meaning]
  kata:[
    [['RAJIN','Suka belajar dan bekerja, tidak malas.'],['SMART','Clever and quick to learn.']],
    [['SOPAN','Bersikap hormat dan berbahasa baik.'],['BRAVE','Not giving up even when you are afraid.']],
    [['HEMAT','Memakai uang atau barang seperlunya, tidak boros.'],['CLEAN','Not dirty.']],
    [['TEKUN','Bersungguh-sungguh dan tidak mudah menyerah.'],['THINK','What you do with your brain to find an answer.']]
  ],
  // news with questions (first answer is right), two facts and two opinions
  berita:[
    {judul:['Lomba Estafet','The Relay Race'],
     isi:['Sabtu pagi, kelas 4A mengikuti lomba estafet di lapangan sekolah. Budi menjadi pelari terakhir. Di tengah lomba, tongkat Sari terjatuh. Ia mengambilnya, lalu terus berlari. Kelas 4A meraih juara dua. Mereka tetap gembira karena sudah bekerja sama.',
          'On Saturday morning, class 4A ran a relay race on the school field. Budi was the last runner. During the race, Sari dropped the baton. She picked it up and kept running. Class 4A came second. They were still happy because they had worked together.'],
     tanya:[[['Kapan lomba diadakan?','When was the race?'],[['Sabtu pagi','Saturday morning'],['Sabtu sore','Saturday afternoon'],['Senin pagi','Monday morning']]],
       [['Siapa pelari terakhir?','Who was the last runner?'],[['Budi','Budi'],['Sari','Sari'],['Pak Guru','The teacher']]],
       [['Apa yang dilakukan Sari saat tongkatnya jatuh?','What did Sari do when she dropped the baton?'],[['Mengambilnya dan terus berlari','Picked it up and kept running'],['Berhenti berlari','Stopped running'],['Meminta tongkat baru','Asked for a new baton']]],
       [['Mengapa mereka tetap gembira?','Why were they still happy?'],[['Karena sudah bekerja sama','Because they had worked together'],['Karena juara satu','Because they came first'],['Karena sekolah libur','Because school was closed']]]],
     fakta:[['Kelas 4A meraih juara dua.','Class 4A came second.'],['Lomba diadakan di lapangan sekolah.','The race was on the school field.']],
     pendapat:[['Estafet adalah lomba paling seru.','Relay is the most exciting race.'],['Baju tim 4A paling bagus.','Team 4A has the nicest shirts.']]},
    {judul:['Belajar Main Egrang','Learning to Walk on Stilts'],
     isi:['Hari Jumat, kakek Dina datang ke sekolah. Beliau mengajarkan permainan egrang, yaitu berjalan dengan dua tongkat bambu. Umar jatuh tiga kali. Ia tidak menyerah dan terus berlatih saat istirahat. Akhirnya, Umar bisa berjalan sepuluh langkah.',
          'On Friday, Dina\'s grandfather came to school. He taught the children egrang, walking on two bamboo stilts. Umar fell three times. He did not give up and kept practising at break time. In the end, Umar could walk ten steps.'],
     tanya:[[['Siapa yang mengajarkan egrang?','Who taught the children egrang?'],[['Kakek Dina','Dina\'s grandfather'],['Ayah Umar','Umar\'s father'],['Pak Guru','The teacher']]],
       [['Egrang dibuat dari apa?','What are the stilts made of?'],[['Bambu','Bamboo'],['Besi','Iron'],['Plastik','Plastic']]],
       [['Berapa langkah Umar akhirnya?','How many steps could Umar walk in the end?'],[['Sepuluh','Ten'],['Tiga','Three'],['Dua','Two']]],
       [['Mengapa Umar akhirnya berhasil?','Why did Umar succeed in the end?'],[['Karena ia terus berlatih','Because he kept practising'],['Karena ia tidak pernah jatuh','Because he never fell'],['Karena ia digendong kakek','Because the grandfather carried him']]]],
     fakta:[['Umar jatuh tiga kali.','Umar fell three times.'],['Kakek Dina datang hari Jumat.','Dina\'s grandfather came on Friday.']],
     pendapat:[['Egrang lebih seru daripada sepak bola.','Egrang is more fun than football.'],['Belajar egrang itu menyebalkan.','Learning egrang is annoying.']]},
    {judul:['Pohon Mangga Kelas 4A','The Mango Tree of Class 4A'],
     isi:['Rabu pagi, murid kelas 4A menanam bibit mangga di tepi lapangan. Pak Guru menggali lubang, lalu Aisyah memasukkan bibitnya. Karena cuaca panas, dua murid bertugas menyiramnya setiap hari. Sebulan kemudian, tumbuh tujuh daun baru.',
          'On Wednesday morning, class 4A planted a young mango tree at the edge of the field. The teacher dug a hole, then Aisyah put the tree in. Because the weather was hot, two pupils watered it every day. A month later, it had seven new leaves.'],
     tanya:[[['Di mana bibit mangga ditanam?','Where was the mango tree planted?'],[['Di tepi lapangan','At the edge of the field'],['Di depan kantin','In front of the canteen'],['Di rumah Aisyah','At Aisyah\'s home']]],
       [['Siapa yang menggali lubang?','Who dug the hole?'],[['Pak Guru','The teacher'],['Aisyah','Aisyah'],['Dua murid','Two pupils']]],
       [['Berapa daun baru yang tumbuh?','How many new leaves were there?'],[['Tujuh','Seven'],['Dua','Two'],['Empat','Four']]],
       [['Mengapa bibit disiram setiap hari?','Why was the tree watered every day?'],[['Karena cuaca panas','Because the weather was hot'],['Karena sering hujan','Because it often rained'],['Karena daunnya kotor','Because its leaves were dirty']]]],
     fakta:[['Bibit ditanam hari Rabu.','The tree was planted on Wednesday.'],['Dua murid bertugas menyiram.','Two pupils did the watering.']],
     pendapat:[['Mangga adalah buah paling enak.','Mango is the tastiest fruit.'],['Menyiram tanaman itu membosankan.','Watering plants is boring.']]}
  ],
  // contents page: five chapters in random order with rising page numbers
  daftar(){let p=2+rnd(4);return shuffle(baca.bab).map(([judul,cari])=>{const r={judul,cari,hal:p};p+=6+rnd(9);return r;});},
  mixed,shuffle
};
K.baca=baca;
if(!K.kit||!K.tempat)return; // Node test: only the texts

const {P,m,V}=K.kit,L=K.kit.L||((id)=>id),T=K.tempat,I=T.items,esc=T.esc,PI=Math.PI;
const tx=p=>L(p[0],p[1]);
const li=(mark,text,cls='')=>`<li class="${cls}"><b>${mark}</b><span>${esc(text)}</span></li>`;
const para=t=>`<p>${esc(t)}</p>`;
const put=(U,o,x,y,z,ry=0)=>{o.position.set(x,y,z);o.rotation.y=ry;U.W.add(o);return o;};
function kid(U,id,name,color,x,z,ry=0){const c=K.makeChar(id,'diri');put(U,c,x,0,z,ry);K.snapPose(c);if(name){c.userData.nm=name;U.tag(c,name,{dy:1.22,color});}return c;} // nm: a named child keeps its own look (not the player's accessories)
const wave=(U,c,ms=2200)=>{c.userData.pose='lambai';U.after(ms,()=>{if(c.userData.pose==='lambai')c.userData.pose='diri';});};
const KIDS=[['murL','Budi','#2f6ea8'],['murJ','Sari','#d7262e'],['murL','Umar','#3d9a62'],['murJ2','Aisyah','#7a55a8']];
const CO='#3fa5f5',SH='#1f7fd1',ABC=['A','B','C','D'],MATS=[m.red,m.blue,m.green,m.purple];
// answer buttons: opts = [[id,en],…] with the right one first; wrong ones are greyed out after a try
function quiz(opts){
  const order=shuffle(opts.map((_,i)=>i)),out=new Set();
  return {out,html:wide=>`<div class="opts">${order.map(i=>`<button type="button"${wide?' style="flex-basis:100%"':''} data-a="${i}"${out.has(i)?' disabled':''}>${esc(tx(opts[i]))}</button>`).join('')}</div>`};
}

K.addPack({units:[],episodes:[
  /* ---- 5: library, which book fits? then the contents page ---- */
  {
    id:'ep4b',unit:'u2',no:5,title:{id:'Detektif Buku',en:'Book Detective'},color:CO,shade:SH,icon:'search',
    blurb:{id:'Di perpustakaan: carikan buku yang tepat untuk teman',en:'In the library: find the right book for each friend'},time:190,max:680,
    goal:{id:'Empat teman mencari buku, tetapi mereka tidak tahu judulnya. Baca keinginan mereka, lalu tebak buku mana yang cocok dari judulnya. Setelah itu, pakai daftar isi untuk menemukan halaman yang tepat!',
          en:'Four friends want a book, but they do not know the title. Read what they want and work out which title fits. Then use the contents page to find the right page!'},
    how:{id:'Seret buku ke teman yang mencarinya · salah buku mengurangi 20 poin, salah halaman 30 poin',en:'Drag a book to the friend who needs it · a wrong book costs 20 points, a wrong page 30 points'},
    build(G,R){
      const U=T.perpus(R);U.view(4.1,0.35,2.6);
      const guru=kid(U,'guruP','',0,0,-2.75,0);
      G.say(L('Bu Guru: "Judul buku memberi tahu isinya. Ayo bantu teman-temanmu!"','Teacher: "A title tells you what is inside. Let\'s help your friends!"'));
      G.task('cocok',L('Carikan buku untuk 4 teman','Find a book for 4 friends'),4,70);
      G.task('isi',L('Temukan halaman lewat daftar isi','Find the page on the contents page'),3,70);
      const want=shuffle(baca.buku).slice(0,6),got=new Set(),card=U.card(L('Aku mencari buku…','I am looking for a book…'));
      const show=()=>card.set('<ul>'+KIDS.map((k,i)=>li(got.has(i)?'✓':'?',k[1]+': '+tx(want[i][0]),got.has(i)?'ok':'')).join('')+'</ul>');
      const cast=KIDS.map(([id,n,c],i)=>{
        const x=-2.85+i*1.9,k=kid(U,id,n,c,x,-1.3),z={kinds:['buku'],pos:V(x,0,-1.0),r:0.8,label:'',wrong:{buku:''},
          accept(b){
            if(b.userData.i!==i){U.wrong(G,20,V(x,1.5,-1.3));z.wrong.buku=L(`Judul itu belum cocok. Baca lagi keinginan ${n}.`,`That title does not fit. Read again what ${n} wants.`);return false;}
            G.zones.splice(G.zones.indexOf(z),1);z.ring.visible=false;got.add(i);show();b.userData.label.remove();
            G.settle(b,V(x,0.55,-1.15),0,0.6,()=>{b.visible=false;});wave(U,k,1000);G.done('cocok',V(x,1.5,-1.3));
            U.after(1100,()=>T.walk(k,x*0.75,-2.35,{face:PI}));
            if(got.size===4)U.after(1800,contents);return true;}};
        G.zone(z);return k;});
      const spots=[[-2,0.15],[2,0.15],[-2,1.5],[2,1.5],[-2,2.85],[2,2.85]],col=shuffle([m.red,m.blue,m.green,m.purple,m.yellow,m.teal]);
      const books=shuffle([0,1,2,3,4,5]).map((i,k)=>{const b=put(U,I.bookUp(col[k]),spots[k][0],0,spots[k][1]);b.scale.setScalar(1.25);b.userData.i=i;b.userData.label=U.tag(b,tx(want[i][1]),{dy:0,below:true});G.draggable(b,'buku');return b;});
      show();

      // second part: look it up in the contents page
      function contents(){
        books.forEach(b=>{if(b.userData.i>3){b.visible=false;G.drag=G.drag.filter(o=>o!==b);}});wave(U,guru);
        G.say(L('Bu Guru: "Tidak perlu membuka semua halaman. Pakai daftar isi!"','Teacher: "No need to turn every page. Use the contents page!"'));
        const big=put(U,I.bookUp(m.teal),0,0,1.2);big.scale.setScalar(2.4);U.tag(big,L('Ensiklopedia Hewan','Animal Encyclopedia'),{dy:0,below:true,color:CO});U.hop(big);
        const toc=baca.daftar(),ask=shuffle([0,1,2,3,4]).slice(0,3);let n=0,out=new Set();
        const draw=()=>card.set(`<ul style="gap:2px">${toc.map(c=>`<li style="justify-content:space-between"><span>${esc(tx(c.judul))}</span><span>${c.hal}</span></li>`).join('')}</ul><p style="margin:10px 0 0">${esc(tx(toc[ask[n]].cari))} ${esc(L('Buka halaman berapa?','Which page do you open?'))}</p>
          <div class="opts">${toc.map((c,i)=>`<button type="button" style="flex-basis:26%" data-p="${i}"${out.has(i)?' disabled':''}>${c.hal}</button>`).join('')}</div>`);
        let busy=false;card.title(L('Daftar isi','Contents'));card.el.classList.add('tall');card.fold(false);draw();
        card.on(b=>{
          if(busy||!G.running||b.dataset.p==null)return;const i=+b.dataset.p;
          if(i!==ask[n]){out.add(i);U.wrong(G,30,V(0,1.5,1.2));G.say(L(`Halaman ${toc[i].hal} berisi ${tx(toc[i].judul)}. Cari bab yang lebih cocok.`,`Page ${toc[i].hal} is about ${tx(toc[i].judul)}. Look for a better chapter.`));draw();return;}
          busy=true;U.hop(big,0.2);G.done('isi',V(0,1.6,1.2));n++;out=new Set();
          if(n<3)U.after(900,()=>{busy=false;draw();});else cast.forEach(k=>wave(U,k));
        });
      }
    }
  },
  /* ---- 6: home, put the story in order ---- */
  {
    id:'ep4c',unit:'u2',no:6,title:{id:'Dongeng yang Berantakan',en:'The Mixed-Up Story'},color:CO,shade:SH,icon:'doc',
    blurb:{id:'Di rumah: susun halaman cerita yang tercecer',en:'At home: put the loose pages of the story in order'},time:210,max:620,
    goal:{id:'Halaman buku cerita Sari lepas dan tercampur! Baca setiap halaman, susun urutannya dari awal sampai akhir, lalu pilih judul yang paling cocok. Ada 2 cerita.',
          en:'The pages of Sari\'s story book came loose and got mixed up! Read each page, put them in order from beginning to end, then choose the title that fits best. There are 2 stories.'},
    how:{id:'Seret halaman A–D ke nomor 1–4 · salah urutan mengurangi 20 poin, salah judul 30 poin',en:'Drag pages A–D to numbers 1–4 · a wrong place costs 20 points, a wrong title 30 points'},
    build(G,R){
      const U=T.rumah(R);U.view(3.7,0.35,3.1);
      U.quilt.position.set(0.35,0.5,0);U.quilt.rotation.y=0;U.lump.visible=false;U.pillow.position.set(-0.95,0.52,0);U.pillow.rotation.y=0; // the bed is already made
      const sari=kid(U,'murJ','',0,-0.7,-1.3,0.15),ibu=kid(U,'guruP','',0,0.75,-1.5,-0.15);
      G.say(L('Ibu: "Cari kata petunjuk seperti kemudian, karena, dan akhirnya."','Mum: "Look for clue words like then, because and in the end."'));
      const two=shuffle(baca.cerita).slice(0,2);
      two.forEach((_,s)=>{G.task('urut'+s,L(`Susun halaman cerita ${s+1}`,`Put story ${s+1} in order`),4,40);G.task('judul'+s,L(`Pilih judul cerita ${s+1}`,`Choose a title for story ${s+1}`),1,60);});
      const card=U.card('');card.el.classList.add('tall');let choose=()=>{};card.on(b=>{if(b.dataset.a!=null&&G.running)choose(+b.dataset.a);});
      const X=i=>-2.1+i*1.4,Z=0.15;
      for(let i=0;i<4;i++){const mk=put(U,new THREE.Group(),X(i),0,Z);K.box(0.8,0.02,0.5,m.yellow,mk,[0,0.03,0],null,false);const g=new THREE.Group();g.position.z=0.25;mk.add(g);U.tag(g,String(i+1),{dy:0,below:true,cls:'big',color:CO});}
      function story(s){
        const st=two[s],order=mixed(4),placed=new Set(); // order[letter] = page number
        card.title(L(`Cerita ${s+1} dari 2`,`Story ${s+1} of 2`));card.fold(false);
        const show=()=>card.set('<ul>'+order.map((p,k)=>li(placed.has(k)?'✓':ABC[k],(placed.has(k)?`(${p+1}) `:'')+tx(st.hal[p]),placed.has(k)?'ok':'')).join('')+'</ul>');
        const pages=order.map((p,k)=>{const o=put(U,I.bookUp(MATS[k],ABC[k]),X(k),0,2.3);o.scale.setScalar(1.35);o.userData.p=p;o.userData.k=k;G.draggable(o,'halaman');return o;});
        for(let i=0;i<4;i++){
          const z={kinds:['halaman'],pos:V(X(i),0,Z),r:0.62,label:'',wrong:{halaman:L('Belum pas. Apa yang terjadi sebelum dan sesudahnya?','Not quite. What happens before and after it?')},
            accept(o){
              if(o.userData.p!==i){U.wrong(G,20,V(X(i),1,Z));return false;}
              G.zones.splice(G.zones.indexOf(z),1);z.ring.visible=false;placed.add(o.userData.k);show();
              G.settle(o,V(X(i),0.04,Z),0,1.35);G.done('urut'+s,V(X(i),1.1,Z));
              if(placed.size===4)U.after(1100,title);return true;}};
          G.zone(z);
        }
        function title(){
          pages.slice().sort((a,b)=>a.userData.p-b.userData.p).forEach((o,i)=>U.after(i*110,()=>U.hop(o,0.2,320)));
          const q=quiz(st.judul);let over=false;
          const draw=()=>card.set(`<p>${st.hal.map(h=>esc(tx(h))).join(' ')}</p><p style="margin:0">${esc(L('Judul mana yang paling cocok?','Which title fits best?'))}</p>${q.html(true)}`);
          draw();
          choose=i=>{
            if(over)return;
            if(i){q.out.add(i);U.wrong(G,30,V(0,1.6,Z));G.say(L('Judul harus sesuai dengan isi seluruh cerita. Baca lagi, ya.','The title must fit the whole story. Read it again.'));draw();return;}
            over=true;wave(U,sari);wave(U,ibu);G.done('judul'+s,V(0,1.6,Z));
            if(s===0)U.after(1700,()=>{pages.forEach(o=>{o.visible=false;});story(1);});
          };
        }
        show();
      }
      story(0);
    }
  },
  /* ---- 7: school yard, riddles and a secret word ---- */
  {
    id:'ep4d',unit:'u11',no:103,title:{id:'Berburu Huruf',en:'Letter Hunt'},color:CO,shade:SH,icon:'gem',
    blurb:{id:'Di halaman sekolah: pecahkan teka-teki, susun kata rahasia',en:'In the school yard: solve riddles, spell the secret word'},time:190,max:620,
    goal:{id:'Ada 5 huruf tersembunyi di halaman sekolah. Baca teka-tekinya, temukan benda yang dimaksud, lalu susun hurufnya menjadi kata rahasia!',
          en:'Five letters are hidden in the school yard. Read the riddles, find the things they describe, then put the letters together to spell the secret word!'},
    how:{id:'Ketuk benda yang cocok dengan teka-teki · salah benda mengurangi 20 poin, salah kata 30 poin',en:'Tap the thing that fits the riddle · a wrong thing costs 20 points, a wrong word 30 points'},
    build(G,R){
      const U=T.halaman(R);U.view(4.5,0.2,2.6);
      const kids=[kid(U,'murL','',0,-1.2,0.2,0.2),kid(U,'murJ2','',0,0.1,0.0,-0.1)];kid(U,'guruP','',0,1.25,-0.5,-0.25); // the teacher is with them: a boy and a girl are never alone together
      G.say(L('Budi: "Benda apa yang dimaksud? Kita baca pelan-pelan!"','Budi: "What could it be? Let\'s read it slowly!"'));
      G.task('teka',L('Pecahkan 5 teka-teki','Solve 5 riddles'),5,60);
      G.task('kata',L('Susun kata rahasia','Spell the secret word'),1,150);
      const pot=put(U,P.plant(false),-2.4,0,-2.4);pot.scale.setScalar(1.5);
      const ball=put(U,P.ball(),2.2,0,1.9);ball.scale.setScalar(1.7);
      const bag=put(U,P.bag(m.blue),-2.5,0,2.2,0.3);bag.scale.setScalar(1.8);U.tap.scale.setScalar(1.5);
      const thing={pohon:U.tree,pot,bangku:U.bench,pintu:U.door,keran:U.tap,bola:ball,tas:bag};
      const [word,mean]=tx(pick(baca.kata)),letters=mixed(5).map(i=>word[i]),ask=shuffle(Object.keys(thing)).slice(0,5),card=U.card('');
      let n=0,busy=false,typed=[];
      const chips=l=>`<p style="font-size:22px;font-weight:900;letter-spacing:6px;margin:8px 0 0;color:#1d4f91" dir="ltr">${[0,1,2,3,4].map(i=>l[i]||'_').join('')}</p>`;
      const riddle=()=>{card.title(L(`Teka-teki ${n+1} dari 5`,`Riddle ${n+1} of 5`));card.set(para(tx(baca.teka[ask[n]]))+`<p style="margin:0">${esc(L('Huruf yang ditemukan:','Letters found:'))}</p>`+chips(letters.slice(0,n)));};
      Object.entries(thing).forEach(([id,o])=>G.tappable(o,()=>{
        if(busy||n>4)return;
        const at=new THREE.Vector3();o.getWorldPosition(at);at.y=1.3;
        if(id!==ask[n]){U.wrong(G,20,at);G.say(L('Bukan itu. Baca lagi setiap kalimatnya, semuanya harus cocok.','Not that one. Read every sentence again, they must all fit.'));return;}
        busy=true;if(id==='keran'){U.drip.visible=true;U.after(1200,()=>{U.drip.visible=false;});}else if(id==='pintu')K.tween(500,k=>{o.rotation.y=-1.3*k;});else U.hop(o);
        const t=U.tag(o,letters[n],{dy:id==='pohon'?2.4:1,cls:'q'});n++;G.done('teka',at);
        card.set(chips(letters.slice(0,n)));U.after(1500,()=>{t.remove();busy=false;if(n<5)riddle();else spell();});
      }));
      function spell(){
        Object.values(thing).forEach(o=>G.untap(o));card.title(L('Kata rahasia','The secret word'));card.fold(false);
        G.say(L('Budi: "Semua huruf terkumpul! Kata apa, ya?"','Budi: "We have all the letters! What is the word?"'));draw();
      }
      const draw=()=>card.set(para(L('Artinya: ','Meaning: ')+mean)+chips(typed.map(i=>letters[i]))+
        `<div class="opts">${letters.map((c,i)=>`<button type="button" style="flex-basis:15%;font-size:20px" data-l="${i}"${typed.includes(i)?' disabled':''}>${c}</button>`).join('')}<button type="button" style="flex-basis:100%" data-del="1"${typed.length?'':' disabled'}>${esc(L('Hapus','Delete'))}</button></div>`);
      card.on(b=>{
        if(!G.running||n<5||busy)return;
        if(b.dataset.del){typed.pop();draw();return;}
        if(b.dataset.l==null)return;typed.push(+b.dataset.l);K.sfx('pick');draw();
        if(typed.length<5)return;
        if(typed.map(i=>letters[i]).join('')===word){busy=true;card.set(para(L('Artinya: ','Meaning: ')+mean)+chips([...word]));kids.forEach(k=>{wave(U,k,4000);U.hop(k);});G.done('kata',V(-0.5,1.7,0.1));return;}
        U.wrong(G,30,V(-0.5,1.7,0.1));G.say(L('Belum tepat. Baca lagi artinya, lalu coba susunan lain.','Not yet. Read the meaning again and try another order.'));typed=[];draw();
      });
      riddle();
    }
  },
  /* ---- 8: field, the news: questions, then fact or opinion ---- */
  {
    id:'ep4e',unit:'u11',no:104,title:{id:'Wartawan Cilik',en:'Young Reporter'},color:CO,shade:SH,icon:'chat',
    blurb:{id:'Di lapangan: baca berita, jawab pertanyaan, pilah fakta',en:'On the field: read the news, answer questions, sort the facts'},time:250,max:720,
    goal:{id:'Ada berita baru di papan mading! Baca dengan teliti, jawab pertanyaan 4 teman, lalu bedakan mana fakta dan mana pendapat.',
          en:'There is news on the school board! Read it carefully, answer the questions of 4 friends, then tell facts from opinions.'},
    how:{id:'Ketuk teman yang bertanda “?” · jawabannya ada di berita · salah jawab mengurangi 30 poin, salah kotak 20 poin',en:'Tap the friends with a “?” · the answers are in the news · a wrong answer costs 30 points, a wrong box 20 points'},
    build(G,R){
      const U=T.lapangan(R);U.view(3.9,0.3,4.1);
      const news=pick(baca.berita),asked=shuffle([0,1,2,3]),done=new Set();
      const bd=put(U,new THREE.Group(),-0.9,0,-3.0);for(const s of [-1,1])K.box(0.08,1.7,0.08,m.woodD,bd,[s*1.15,0.85,0]);K.box(2.5,1.15,0.08,m.wood,bd,[0,1.3,0]);
      const hd=T.sign(2.3,0.34,L('MADING KELAS 4A','CLASS 4A NEWS'));hd.position.set(0,1.65,0.05);bd.add(hd);const tl=T.sign(2.3,0.5,tx(news.judul),'#fff7d6','#b3212c');tl.position.set(0,1.15,0.05);bd.add(tl);
      const guru=kid(U,'guruL','',0,-3.1,-2.3,0.4);
      G.say(L('Pak Guru: "Wartawan yang baik membaca dengan teliti sebelum menjawab."','Teacher: "A good reporter reads carefully before answering."'));
      G.task('tanya',L('Jawab pertanyaan 4 teman','Answer the questions of 4 friends'),4,80);
      G.task('pilah',L('Pilah fakta dan pendapat','Sort facts and opinions'),4,50);
      const card=U.card(tx(news.judul));card.el.classList.add('tall');
      let now=-1,q=null,part=1;const qs=news.tanya.map(t=>quiz(t[1]));
      const body=para(tx(news.isi));
      const show=()=>card.set(body+(now<0?`<p style="margin:0;color:#1d4f91">${esc(L('Ketuk teman yang bertanda “?”.','Tap a friend with a “?”.'))}</p>`:`<p style="margin:0;color:#1d4f91">${esc(KIDS[now][1]+': '+tx(news.tanya[q][0]))}</p>${qs[q].html(true)}`));
      const marks=[],cast=KIDS.map(([id],i)=>{const c=kid(U,id,'',0,-2.4+i*1.6,-0.9);marks[i]=U.tag(c,'?',{dy:1.22,cls:'q'});
        G.tappable(c,()=>{if(part>1||done.has(i))return;K.sfx('pick');cast.forEach(o=>{if(o.userData.pose==='tanya')o.userData.pose='diri';});c.userData.pose='tanya';now=i;q=asked[i];card.fold(false);show();const bd=card.el.querySelector('.bd');bd.scrollTop=bd.scrollHeight;});return c;});
      card.on(b=>{
        if(b.dataset.a==null||now<0||!G.running||part>1)return;const i=+b.dataset.a,c=cast[now],now0=now,at=c.position.clone().setY(1.6);
        if(i){qs[q].out.add(i);U.wrong(G,30,at);G.say(L('Belum tepat. Cari kalimat yang menjawabnya di dalam berita.','Not quite. Find the sentence in the news that answers it.'));show();return;}
        done.add(now);marks[now].remove();G.untap(c);wave(U,c,900);const hx=c.position.x;U.after(950,async()=>{await T.walk(c,-1.6+now0*0.55,-2.35,{face:PI});await new Promise(r=>U.after(1400,r));await T.walk(c,hx,-0.9,{face:0});});now=-1;show();card.el.querySelector('.bd').scrollTop=0;G.done('tanya',at);
        if(done.size===4){part=2;U.after(1800,sort);}
      });
      show();

      function sort(){
        wave(U,guru);G.say(L('Pak Guru: "Fakta bisa dibuktikan. Pendapat adalah perasaan atau penilaian seseorang."','Teacher: "A fact can be proved. An opinion is what somebody feels or thinks."'));
        const list=shuffle([...news.fakta.map(t=>[t,'fakta']),...news.pendapat.map(t=>[t,'pendapat'])]),put2=new Set();
        card.title(L('Fakta atau pendapat?','Fact or opinion?'));card.fold(false);
        const draw=()=>card.set('<ul>'+list.map(([t],k)=>li(put2.has(k)?'✓':ABC[k],tx(t),put2.has(k)?'ok':'')).join('')+'</ul>');draw();
        list.forEach(([,kd],k)=>{const o=put(U,I.bookUp(MATS[k],ABC[k]),-1.8+k*1.2,0,2.7);o.scale.setScalar(1.35);o.userData.kd=kd;o.userData.k=k;G.draggable(o,'kalimat');});
        for(const [kd,x,nm,col,why] of [['fakta',-2.1,L('Fakta','Fact'),'#3d9a62',L('Itu penilaian seseorang. Orang lain bisa tidak setuju, jadi bukan fakta.','That is what somebody thinks. Others may disagree, so it is not a fact.')],['pendapat',2.1,L('Pendapat','Opinion'),'#e98a2c',L('Itu bisa dicek di berita, jadi bukan pendapat.','You can check that in the news, so it is not an opinion.')]]){
          const b=put(U,P.carton(0.95,0.5,0.7),x,0,0.7);U.tag(b,nm,{dy:0.15,cls:'big',below:true,color:col});
          G.zone({kinds:['kalimat'],pos:V(x,0,0.7),r:0.95,label:'',wrong:{kalimat:why},accept(o){
            if(o.userData.kd!==kd){U.wrong(G,20,V(x,1.2,0.7));return false;}
            put2.add(o.userData.k);draw();G.settle(o,V(x,0.4,0.7),0,0.5,()=>{o.visible=false;U.hop(b,0.12,260);});G.done('pilah',V(x,1.2,0.7));
            if(put2.size===4)cast.forEach(c=>wave(U,c));return true;}});
        }
      }
    }
  }
]});
})();
