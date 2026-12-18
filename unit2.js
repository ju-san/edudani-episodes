/* Episode pack: Unit 2 "Gemar Membaca". Same format as www/js/episodes.js.
   Helpers: K.kit = {cast, stand, put, P (props), m (materials), PI, V, L}.
   Text in two languages: titles etc. as {id:'…', en:'…'}; inside build() use L('teks','text').
   icon: one of abc, chat, chest, doc, fire, gem, home, lock, more, pencil, people, ring, search,
         sound, star, star-badge, star-round, toggle, trash, trophy (www/img/ic). */
(function(){
const {cast,stand,put,P,m,PI,V}=K.kit;
const L=K.kit.L||((id)=>id); // older apps without languages just get Indonesian

K.addPack({
  units:[{id:'u2',premium:true,title:{id:'Gemar Membaca',en:'Love Reading'},color:'#3fa5f5',shade:'#1f7fd1'}],
  episodes:[{
    id:'ep4',unit:'u2',no:4,title:{id:'Ayo Membaca',en:'Let\'s Read'},color:'#3fa5f5',shade:'#1f7fd1',icon:'abc',
    blurb:{id:'Kembalikan buku ke rak & buang sampah',en:'Return books to the shelf & throw away rubbish'},time:120,max:500,
    goal:{id:'Pojok baca berantakan! Kembalikan 4 buku ke rak buku dan buang sampah kertas ke tempat sampah sebelum jam membaca dimulai.',
          en:'The reading corner is a mess! Return 4 books to the bookshelf and throw the paper rubbish in the bin before reading time starts.'},
    how:{id:'Seret buku ke rak buku · seret sampah ke tempat sampah',en:'Drag books to the bookshelf · drag rubbish to the bin'},
    build(G,R){
      cast(R,[0,2,4]);
      stand(R,'guruL',3.3,-2.6,-0.5);
      R.board.write(L(['Ayo Membaca!','Kembalikan buku ke rak','Buang sampah pada tempatnya'],['Let\'s Read!','Return books to the shelf','Put rubbish in the bin']));
      G.say(L('Pak Guru: "Sebelum membaca, kita rapikan pojok baca dulu, ya!"','Teacher: "Before we read, let\'s tidy the reading corner!"'));

      G.task('buku',L('Kembalikan buku ke rak buku','Return books to the bookshelf'),4,60);
      G.task('sampah',L('Buang sampah ke tempat sampah','Throw rubbish in the bin'),2,50);

      [[P.book(m.red),-2.6,1.6,0.4],[P.book(m.blue),0.9,2.3,-0.6],[P.book(m.green),2.6,0.3,1.1],[P.book(m.yellow),-0.5,-0.6,0.2]]
        .forEach(([b,x,z,r])=>{put(R,b,x,0,z,r);G.draggable(b,'buku');});
      const slots=R.shelfSlots.slice();
      G.zone({kinds:['buku'],pos:V(3.85,0,-3.4),r:1.05,label:L('Rak buku','Bookshelf'),
        accept(b){const s=slots.shift();if(!s)return false;const w=R.shelf.localToWorld(V(s[0],s[1],0.02));
          G.settle(b,w,0,1,null,(o)=>{o.rotation.set(0,0,PI/2);o.position.y+=0.13;});return true;},
        wrong:{sampah:L('Sampah dibuang ke tempat sampah, bukan ke rak buku.','Rubbish goes in the bin, not on the bookshelf.')}});

      [[-1.5,2.6],[1.8,-0.9]].forEach(([x,z])=>{const p=put(R,P.paper(),x,0,z);G.draggable(p,'sampah');});
      G.zone({kinds:['sampah'],pos:V(4.35,0,-1.2),r:0.85,label:L('Tempat sampah','Bin'),
        accept(p){G.settle(p,V(4.35,0.35,-1.2),0,0.7,()=>{p.visible=false;});return true;},
        wrong:{buku:L('Buku jangan dibuang! Kembalikan ke rak buku.','Don\'t throw books away! Return them to the bookshelf.')}});
    }
  }]
});
})();
