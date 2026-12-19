/* Timed events (needs the app with www/js/sosial.js; older apps ignore this file). To make a new event: copy the block, give it a
   new id and new dates, raise "version" in index.json. How every field works: README.md, "Membuat event".
   start and end are the first and last day. The prize item is a wardrobe item that cannot be bought. */
(function(){
const ART=`<svg viewBox="0 0 500 300" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
<defs><linearGradient id="evSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f9cf0"/><stop offset="1" stop-color="#c9ecff"/></linearGradient></defs>
<rect width="500" height="300" fill="url(#evSky)"/><circle cx="430" cy="58" r="34" fill="#ffd84d"/><circle cx="430" cy="58" r="46" fill="#ffd84d" opacity=".28"/>
<g fill="#fff" opacity=".92"><path d="M40 92a22 22 0 0 1 40-12a26 26 0 0 1 48 8a18 18 0 0 1 2 36H50a18 18 0 0 1-10-32z"/><path d="M330 130a16 16 0 0 1 29-9a20 20 0 0 1 36 6a13 13 0 0 1 1 26h-60a13 13 0 0 1-6-23z"/></g>
<path d="M0 236Q120 190 250 226T500 212V300H0z" fill="#8fd17a"/><path d="M0 262Q140 224 290 254T500 246V300H0z" fill="#5fb35a"/>
<g transform="translate(245 118) rotate(14)"><path d="M0-92L66-8L0 88L-66-8z" fill="#fff"/><path d="M0-84L0-8L-59-8z" fill="#ef4f4f"/><path d="M0-84L59-8L0-8z" fill="#ffc83d"/><path d="M0 80L0-4L-58-4z" fill="#36b37e"/><path d="M0 80L58-4L0-4z" fill="#7b61d9"/></g>
<path d="M224 204q-30 18-12 34t-14 34" fill="none" stroke="#fff" stroke-width="4"/><g fill="#ef4f4f"><path d="M214 216l-16-8v18zM214 216l16-8v18z"/></g><g fill="#ffc83d"><path d="M211 244l-16-8v18zM211 244l16-8v18z"/></g>
<g transform="translate(82 78) rotate(-16) scale(.42)"><path d="M0-84L59-8L0 80L-58-8z" fill="#ff8ab5"/><path d="M0-84V80M-58-8H59" stroke="#fff" stroke-width="6"/></g>
<g transform="translate(392 176) rotate(20) scale(.36)"><path d="M0-84L59-8L0 80L-58-8z" fill="#36b5d9"/><path d="M0-84V80M-58-8H59" stroke="#fff" stroke-width="6"/></g></svg>`;

K.addPack({
  events:[{
    id:'layang2026',start:'2026-12-20',end:'2027-01-04',color:'#2f86e8',sky:['#3f9cf0','#c9ecff'],art:ART,
    title:{id:'Festival Layang-Layang',en:'Kite Festival',ar:'مهرجان الطائرات الورقية',ja:'たこあげまつり',ko:'연날리기 축제',zh:'风筝节'},
    text:{id:'Selesaikan episode, kumpulkan 10 keping gambar, dan dapatkan layang-layang untuk karaktermu!',en:'Finish episodes, collect 10 picture pieces and get a kite for your character!',
      ar:'أكمل الحلقات واجمع 10 قطع من الصورة واحصل على طائرة ورقية لشخصيتك!',ja:'エピソードをクリアして絵のピースを10こ集めると、キャラクター用のたこがもらえるよ！',
      ko:'에피소드를 끝내고 그림 조각 10개를 모아 내 캐릭터의 연을 받으세요!',zh:'完成章节，集齐10块拼图，为你的角色赢得一只风筝！'},
    pieces:10,reward:{gems:300,item:'layang'}
  }],
  // a kite carried on the back: it stands out beside the head, so it shows from the front
  items:[{id:'layang',slot:'punggung',icon:'🪁',name:['Layang-layang','Kite'],chest:true,make(g,a){
    const k=new THREE.Group();k.position.set(0.4,0.4,a.backZ*0.6);k.rotation.set(0.05,0,-0.24);g.add(k);
    const W=0.25,T=0.34,B=0.38,c=[[0xef4f4f,-1,1],[0xffc83d,1,1],[0x36b37e,-1,-1],[0x7b61d9,1,-1]];
    for(const [col,sx,sy] of c){const s=new THREE.Shape();s.moveTo(0,0);s.lineTo(sx*W,0);s.lineTo(0,sy>0?T:-B);s.closePath();
      k.add(new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:0.012,bevelEnabled:false}),K.M(col,{side:THREE.DoubleSide})));}
    const w=K.M(0xfdf6e3);K.part(new THREE.CylinderGeometry(0.008,0.008,T+B,8),w,k,[0,(T-B)/2,0.016]);K.part(new THREE.CylinderGeometry(0.008,0.008,W*2,8),w,k,[0,0,0.016],[0,0,Math.PI/2]);
    for(let i=0;i<3;i++)K.part(K.ell(0.032,0.016,0.008),K.M(c[i][0]),k,[Math.sin(i*1.7)*0.03,-B-0.06-i*0.075,0.006],[0,0,i%2?0.5:-0.5]);
  }}]
});
// the kite's name in the other languages
for(const [d,t] of [['AR','طائرة ورقية'],['JA','たこ'],['KO','연'],['ZH','风筝']])Object.assign(K[d]||(K[d]={}),{'Layang-layang':t});
})();
