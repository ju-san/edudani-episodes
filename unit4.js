/* Episode pack: Unit 4 "Petualangan Matematika" (Episode 10-12) and Unit 13 of part 2, made in bagian2.js (Episode 35-36): maths for grade 4 in five places: money, fractions, area and
   perimeter, time, and data. Needs tempat.js (places, labels, cards) listed before it in index.json.
   All exercises are made at random by K.hitung, plain arithmetic without 3D, checked by test/hitung.mjs. */
(function(){
/* ---------- exercise makers ---------- */
const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};
// the right answer and two wrong ones, never two the same; the right one comes first
const tiga=(right,wrong)=>{const w=[...new Set(wrong)].filter(v=>v!==right&&v>0);return [right,...shuffle(w).slice(0,2)];};

const hitung={
  // --- money ---  always counted in rupiah; other countries see their own money: value*kali, dp decimals, koin: round coins
  MATA:{id:{kali:1,tulis:'Rp{n}',koin:[500]},en:{kali:0.001,dp:2,tulis:'${n}',koin:[500]},ja:{kali:0.1,tulis:'{n}円',koin:[500,1000,5000]},ko:{kali:1,tulis:'{n}원',koin:[500]},
    zh:{kali:0.001,tulis:'{n}元',koin:[500,1000]},ar:{kali:0.001,tulis:'{n} ريال',koin:[500,1000,2000]}},
  // what lies on the table; Japan and Korea have no money worth 2 of something in use
  UANG:[500,500,1000,1000,1000,2000,2000,2000,5000,5000,10000],UANG5:[500,500,1000,1000,1000,1000,1000,1000,5000,5000,10000],
  uang:l=>l==='ja'||l==='ko'?hitung.UANG5:hitung.UANG,
  HARGA:{hapus:[1000,1500,2000],buku:[3500,4000,5000],krayon:[6000,6500,7500],botol:[8000,9000,9500],topi:[7000,8500,10000]},
  harga:()=>Object.fromEntries(Object.entries(hitung.HARGA).map(([k,v])=>[k,pick(v)])),
  // every shopping list of k things (1 to 3 of each, at least one of them more than once) that costs lo to hi
  daftar(h,k,lo,hi){
    const ids=Object.keys(h),out=[],add=(i,l)=>{if(l.length===k){const t=hitung.total(h,l);if(t>=lo&&t<=hi&&l.some(x=>x[1]>1))out.push(l);return;}for(;i<ids.length;i++)for(let n=1;n<4;n++)add(i+1,[...l,[ids[i],n]]);};
    add(0,[]);return out;},
  BATAS:[[2,4000,13000],[3,9000,20000],[2,3000,9500],[2,10500,18500]],
  total:(h,l)=>l.reduce((s,[id,n])=>s+h[id]*n,0),
  belanja(){
    const h=hitung.harga(),[a,b,c,d]=hitung.BATAS.map(x=>pick(hitung.daftar(h,...x)));
    return {harga:h,ronde:[{list:a,goal:hitung.total(h,a)},{list:b,goal:hitung.total(h,b)},
      {list:c,pay:10000,total:hitung.total(h,c),goal:10000-hitung.total(h,c),tell:true},{list:d,pay:20000,total:hitung.total(h,d),goal:20000-hitung.total(h,d)}]};
  },
  // --- fractions: a round martabak cut in n equal pieces; the order is p/q of it ---
  pesanan(){
    const from=l=>{const [n,p,q]=pick(l);return {n,p,q,need:n*p/q};};
    return [from([[4,3,4],[4,1,4],[6,5,6]]),from([[8,1,2],[6,1,2],[8,1,4]]),from([[6,2,3],[6,1,3],[8,3,4]]),from([[12,2,3],[12,3,4],[12,5,6],[12,1,4]])];
  },
  // two fractions to compare; answer 0 = the first is bigger, 1 = the second, 2 = the same
  banding(){
    const beda=pick([[3,4,5,8],[2,3,1,2],[1,3,1,4],[5,6,2,3],[3,8,1,2],[2,5,1,2],[3,4,5,6]]),sama=pick([[1,2,3,6],[2,3,4,6],[3,4,6,8],[1,3,2,6],[1,2,4,8]]);
    return shuffle([beda,sama]).map(f=>{const [a,b,c,d]=rnd(2)?f:[f[2],f[3],f[0],f[1]],x=a*d-c*b;return {a,b,c,d,answer:x>0?0:x<0?1:2};});
  },
  // --- garden beds: length up to 8 m, width up to 6 m ---
  MAXP:8,MAXL:6,
  petakOk(q,p,l){
    if(p*l!==q.luas)return false;
    return q.t==='sisi'?p===q.sisi||l===q.sisi:q.t==='bagi'?p===q.baris||l===q.baris:q.t==='keliling'?2*(p+l)===q.kel:hitung.hemat(q.luas)===2*(p+l);
  },
  petak(luas){const r=[];for(let p=1;p<=hitung.MAXP;p++)for(let l=1;l<=hitung.MAXL;l++)if(p*l===luas)r.push([p,l]);return r;},
  hemat:luas=>Math.min(...hitung.petak(luas).map(([p,l])=>2*(p+l))),
  kebun(){
    const a=[4+rnd(5),3+rnd(4)],b=[4+rnd(5),3+rnd(4)],c=pick([[6,4],[8,3],[7,5],[8,4],[6,5],[7,4],[5,4]]),d=pick([12,16,20,24,30]);
    const kel=(p,l)=>tiga(2*(p+l),[p*l,p+l,2*(p+l)+2,2*(p+l)-2,2*p+l]),air=pick([3,4,5]);
    const h=hitung.petak(d).find(([p,l])=>2*(p+l)===hitung.hemat(d));
    return [{t:'sisi',sisi:a[0],luas:a[0]*a[1],tanya:'kel',opsi:kel(...a)},{t:'bagi',baris:b[1],luas:b[0]*b[1],tanya:'kel',opsi:kel(...b)},
      {t:'keliling',luas:c[0]*c[1],kel:2*(c[0]+c[1]),tanya:'air',per:air,opsi:tiga(c[0]*c[1]*air,[2*(c[0]+c[1])*air,c[0]*c[1]+air,c[0]*c[1]*(air+1),c[0]*c[1]*(air-1)])},
      {t:'hemat',luas:d,tanya:'kel',opsi:kel(...h)}];
  },
  // --- time, in minutes after midnight, always on a 5-minute mark ---
  jam(){
    const masuk=pick([420,435,450]),jalan=pick([20,25,35,40]),mulai=15*60+pick([20,35,40,50]),lama=pick([35,40,45,50]),bangun=pick([300,315,330]),tidur=pick([8,9]),
      lari=360+pick([10,15,20]),r1=pick([25,30,35]),r2=pick([20,25]),sore=13*60+pick([35,60+15,60+45,120+25,180+10,180+55]);
    return [{t:'berangkat',masuk,jalan,jawab:masuk-jalan},{t:'selesai',mulai,lama,jawab:mulai+lama},{t:'sore',sore,jawab:sore},
      {t:'dua',lari,r1,r2,jawab:lari+r1+r2},{t:'tidur',bangun,tidur,jawab:bangun+1440-tidur*60}];
  },
  jamOk:(q,h,min)=>(h%12)*60+min===q.jawab%720,
  // --- data: balls of four colours, then three questions about the chart ---
  data(){
    for(;;){const n=shuffle([2,3,4,5,6,7,8]).slice(0,4),s=n.reduce((a,b)=>a+b,0);if(s<14||s>20)continue;
      const hi=Math.max(...n),lo=Math.min(...n);let i,j;do{i=rnd(4);j=rnd(4);}while(i===j);if((n[i]+n[j])%2)continue;
      return {n,tanya:[{t:'selisih',opsi:tiga(hi-lo,[hi+lo,hi,lo,hi-lo+1,hi-lo-1])},{t:'jumlah',opsi:tiga(s,[s+1,s-1,s-lo,s+2])},{t:'regu',i,j,opsi:tiga((n[i]+n[j])/2,[n[i]+n[j],Math.abs(n[i]-n[j]),(n[i]+n[j])/2+1,(n[i]+n[j])/2-1])}]};}
  },
  // long jump: four lengths in cm, written in three ways (cm, m and cm, decimal metres)
  lompat(){
    for(;;){const v=[0,0,0,0].map(()=>105+rnd(50)),s=v.slice().sort((a,b)=>b-a);if(s.some((x,i)=>i&&s[i-1]-x<4))continue;
      const f=shuffle(['cm','mcm','m',pick(['cm','mcm','m'])]);return v.map((cm,i)=>({cm,f:f[i],rank:s.indexOf(cm)+1}));}
  }
};
K.hitung=hitung;
if(!K.kit||!K.tempat)return; // Node test: only the arithmetic

/* ---------- shared helpers ---------- */
const {P,m,PI,V}=K.kit,L=K.kit.L||((id)=>id),T=K.tempat,I=T.items,esc=T.esc;
const li=(mark,text,cls='')=>`<li class="${cls}"><b>${mark}</b><span>${text}</span></li>`;
const para=(t,st='')=>`<p${st?` style="${st}"`:''}>${t}</p>`;
const put=(U,o,x,y,z,ry=0)=>{o.position.set(x,y,z);o.rotation.y=ry;U.W.add(o);return o;};
function kid(U,id,name,color,x,z,ry=0){const c=K.makeChar(id,'diri');put(U,c,x,0,z,ry);K.snapPose(c);if(name){c.userData.nm=name;c.userData.tag=U.tag(c,name,{dy:1.22,color});}return c;}
const wave=(U,c,ms=2200)=>{c.userData.pose='lambai';U.after(ms,()=>{if(c.userData.pose==='lambai')c.userData.pose='diri';});};
const wait=(U,ms)=>new Promise(r=>U.after(ms,r));
const KIDS=[['murL','Budi','#2f6ea8'],['murJ','Sari','#d7262e'],['murL','Umar','#3d9a62'],['murJ2','Aisyah','#7a55a8'],['murJ','Dina','#e98a2c']];
const CO='#14a39a',SH='#0d7d76';
const mata=()=>hitung.MATA[K.lang]||hitung.MATA.id;
const num=n=>{const c=mata(),v=Math.round(n*c.kali*100)/100;return v.toLocaleString(K.locale?K.locale():'id-ID',c.dp&&v%1?{minimumFractionDigits:c.dp}:undefined);},rp=n=>mata().tulis.replace('{n}',()=>num(n));
// 3/4 in a sentence becomes a proper fraction, one number above the other
const frac=h=>h.replace(/(\d+)\/(\d+)/g,'<span style="display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:900;margin:0 3px"><span style="border-bottom:2px solid currentColor;padding:0 3px">$1</span><span>$2</span></span>');
const setTag=(t,text)=>{t.el.textContent=text;t.w=0;};
// answer buttons; opts are texts, the first one is right
function quiz(opts){const order=shuffle(opts.map((_,i)=>i)),out=new Set();
  return {out,html:()=>`<div class="opts">${order.map(i=>`<button type="button" data-a="${i}"${out.has(i)?' disabled':''} style="flex-basis:28%;min-height:50px">${opts[i]}</button>`).join('')}</div>`};}
const bigBtn=t=>`<div class="opts"><button type="button" data-go="1" style="flex-basis:100%">${esc(t)}</button></div>`;
// ▲ number ▼ columns; `show` false hides the number (the clock must be read from its hands)
const wheels=(labels,vals,show=true,w=54)=>`<div class="wheels">${labels.map((t,i)=>`<div><span style="font-size:13px;line-height:1.15;text-align:center;max-width:${w+36}px">${t}</span><button type="button" style="width:${w}px" data-w="${i}" data-d="1" aria-label="${esc(L('Tambah','Up'))}">▲</button>${show?`<output style="width:${w}px;font-size:24px">${vals[i]}</output>`:''}<button type="button" style="width:${w}px" data-w="${i}" data-d="-1" aria-label="${esc(L('Kurang','Down'))}">▼</button></div>`).join('')}</div>`;
const flat=(w,h,draw)=>{const p=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:K.canvasTex(256,Math.round(256*h/w),draw),transparent:true}));p.rotation.x=-PI/2;return p;};

K.addPack({
  units:[{id:'u4',premium:true,title:{id:'Petualangan Matematika',en:'Maths Adventure'},color:CO,shade:SH}],
  episodes:[
  /* ---- 14: school shop, money ---- */
  {
    id:'mtk1',unit:'u4',no:10,title:{id:'Belanja di Koperasi',en:'The School Shop'},color:CO,shade:SH,icon:'gem',
    blurb:{id:'Di koperasi: hitung belanjaan dan uang kembalian',en:'In the shop: work out the bill and the change'},time:260,max:660,
    goal:{id:'Hari ini kamu menjaga koperasi sekolah! Hitung harga belanjaan, siapkan uang pas, lalu berikan uang kembalian yang benar untuk 4 pembeli.',
          en:'Today you look after the school shop! Work out the bill, put down the exact money, then give 4 customers the right change.'},
    how:{id:'Seret uang ke nampan · seret keluar kalau kelebihan · tekan SERAHKAN · salah hitung mengurangi 20 poin',en:'Drag money onto the tray · drag it off again if there is too much · press HAND OVER · a wrong amount costs 20 points'},
    build(G,R){
      const U=T.koperasi(R);U.view(4.3,0.35,2.9);
      kid(U,'guruP','',0,0,-2.75,0);
      G.say(L('Bu Guru: "Hitung dulu, baru serahkan uangnya. Teliti, ya!"','Teacher: "Work it out first, then hand over the money. Be careful!"'));
      G.task('beli',L('Siapkan uang pas','Put down the exact money'),2,100);
      G.task('kembali',L('Berikan uang kembalian','Give the right change'),2,130);
      const q=hitung.belanja(),NM={hapus:L('Penghapus','Eraser'),buku:L('Buku','Book'),krayon:L('Krayon','Crayons'),botol:L('Botol minum','Water bottle'),topi:L('Topi','Cap')};
      const MODEL={hapus:()=>P.eraser(),buku:()=>I.bookUp(m.red,'★'),krayon:()=>I.crayons(),botol:()=>I.bottle(),topi:()=>I.hat()};
      Object.keys(q.harga).forEach((id,i)=>{const o=put(U,MODEL[id](),-2.9+i*1.45,0.83,-1.95);o.scale.setScalar(id==='hapus'?1.9:1.3);U.tag(o,num(q.harga[id]),{dy:-0.3,below:true,color:CO});});
      const card=U.card('');card.el.classList.add('tall');

      // the tray, and the money lying in front of it (made-up notes, one colour for each value)
      const TX=0.3,TZ=0.5,tray=put(U,new THREE.Group(),TX,0,TZ);K.part(new THREE.CylinderGeometry(1.05,1.0,0.06,44),m.woodD,tray,[0,0.03,0]);K.part(new THREE.CylinderGeometry(0.95,0.95,0.02,44),m.wood,tray,[0,0.06,0],null,false);
      const COL={500:'#b8bec6',1000:'#8fa35a',2000:'#8d97a6',5000:'#c98a4b',10000:'#8a5fb0'},SPOT={500:-3.25,1000:-1.75,2000:-0.1,5000:1.6,10000:3.2},coins=hitung.uang(K.lang),more=!coins.includes(2000);for(const k of Object.keys(SPOT))if(coins.includes(+k))U.tag(put(U,new THREE.Group(),SPOT[k]+0.08+(more&&+k===1000?0.82:0),0,3.25),num(k),{dy:0,below:true,color:COL[k]});
      const note=v=>{const g=new THREE.Group(),c=K.M(new THREE.Color(COL[v]).getHex());
        if(mata().koin.includes(v)){K.part(new THREE.CylinderGeometry(0.26,0.26,0.05,28),c,g,[0,0.02,0]);const f=flat(0.46,0.46,(x,w,h)=>{x.fillStyle='#2b3138';const t=num(v);x.font=`900 ${t.length>3?84:104}px Nunito, sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText(t,w/2,h/2+6);});f.position.y=0.053;g.add(f);}
        else{K.box(0.95,0.02,0.48,c,g,[0,0.012,0]);const f=flat(0.92,0.45,(x,w,h)=>{x.strokeStyle='#ffffffaa';x.lineWidth=6;x.strokeRect(8,8,w-16,h-16);x.fillStyle='#fff';x.font=`900 ${v>=10000?66:74}px Nunito, sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText(num(v),w/2,h/2+4);});f.position.y=0.026;g.add(f);}
        return g;};
      const cnt={},money=coins.map(v=>{const k=cnt[v]=(cnt[v]||0)+1,two=more&&v===1000&&k>3,r=two?k-4:k-1,o=put(U,note(v),(two?SPOT[2000]:SPOT[v])+r*0.08,0.004*k,2.1+r*0.46);o.userData.v=v;o.userData.in=false;G.draggable(o,'uang');return o;});
      const inTray=()=>money.filter(o=>o.userData.in),sum=()=>inTray().reduce((s,o)=>s+o.userData.v,0);
      const lay=()=>inTray().forEach((o,i,a)=>{const c=2,r=Math.floor(i/c),rows=Math.ceil(a.length/c);o.position.set(TX-0.45+(i%c)*0.9,0.075+i*0.004,TZ+(r-(rows-1)/2)*Math.min(0.5,1.35/rows));});
      let round=-1,busy=false,buyer=null;
      G.zone({kinds:['uang'],pos:V(TX,0,TZ),r:1.1,label:'',wrong:{uang:L('Tunggu pembeli berikutnya, ya.','Wait for the next customer.')},accept(o){if(busy)return false;o.userData.in=true;K.sfx('drop');lay();return true;}});
      U.tick(()=>{for(const o of money)if(o.userData.in&&o.position.y>0.2){o.userData.in=false;lay();}}); // lifted off the tray
      const home=()=>money.forEach(o=>{o.userData.in=false;const f=o.position.clone(),h=o.userData.drag.home;K.tween(380,k=>o.position.lerpVectors(f,h,k));});
      const who=shuffle([0,1,2,3,4]).slice(0,4);
      async function next(){
        round++;if(round>3)return;
        const r=q.ronde[round],[id,nm,col]=KIDS[who[round]];busy=true;
        card.title(L(`Pembeli ${round+1} dari 4`,`Customer ${round+1} of 4`));card.fold(false);
        const list='<ul>'+r.list.map(([g,n])=>li(n+'×',esc(NM[g]))).join('')+'</ul>';
        card.set((r.pay?para(esc(L(`${nm} membayar ${rp(r.pay)}.`,`${nm} pays ${rp(r.pay)}.`))):para(esc(L(`${nm} membeli:`,`${nm} buys:`))))+(r.tell?para(esc(L(`Total belanjanya ${rp(r.total)}.`,`The bill is ${rp(r.total)}.`))):list)
          +para(esc(r.pay?L('Berapa kembaliannya? Taruh uangnya di nampan.','How much change? Put the money on the tray.'):L('Berapa semuanya? Taruh uang pas di nampan.','How much is it altogether? Put the exact money on the tray.')),'margin:8px 0 0')+bigBtn(L('SERAHKAN','HAND OVER')));
        buyer=kid(U,id,nm,col,-4.5,0.5,PI/2);await T.walk(buyer,-2.1,0.5,{face:0.6});busy=false;
      }
      card.on(b=>{
        if(!b.dataset.go||busy||!G.running||round>3)return;
        const r=q.ronde[round],s=sum();
        if(!s){G.say(L('Nampannya masih kosong. Seret uang ke nampan dulu.','The tray is empty. Drag some money onto it first.'));return;}
        if(s!==r.goal){U.wrong(G,20,V(TX,0.9,TZ));G.say(s<r.goal?L(`Di nampan ada ${rp(s)}. Masih kurang.`,`There is ${rp(s)} on the tray. That is not enough.`):L(`Di nampan ada ${rp(s)}. Itu kelebihan.`,`There is ${rp(s)} on the tray. That is too much.`));return;}
        busy=true;wave(U,buyer,1000);G.done(r.pay?'kembali':'beli',V(TX,1,TZ));const c=buyer;
        U.after(900,home);U.after(1100,async()=>{T.walk(c,-4.9,0.2).then(()=>{c.visible=false;});await wait(U,500);next();});
      });
      next();
    }
  },
  /* ---- 15: canteen, fractions ---- */
  {
    id:'mtk2',unit:'u4',no:11,title:{id:'Martabak Pecahan',en:'Fraction Pancakes'},color:CO,shade:SH,icon:'star-round',
    blurb:{id:'Di kantin: sajikan martabak sesuai pesanan pecahan',en:'At the canteen: serve the right fraction of a pancake'},time:230,max:620,
    goal:{id:'Martabak hangat sudah matang! Baca pesanan teman-temanmu, misalnya tiga perempat martabak, lalu taruh jumlah potongan yang tepat di piring.',
          en:'The warm martabak pancake is ready! Read what your friends order, for example three quarters of a pancake, then put the right number of pieces on the plate.'},
    how:{id:'Seret potongan martabak ke piring · tekan SAJIKAN · salah menyajikan mengurangi 20 poin',en:'Drag pancake pieces onto the plate · press SERVE · a wrong order costs 20 points'},
    build(G,R){
      const U=T.kantin(R);U.view(4.2,0.35,2.8);
      kid(U,'guruP','',0,4.2,0.85,-PI/2);
      G.say(L('Ibu Kantin: "Lihat dulu, loyangnya dipotong menjadi berapa bagian!"','Canteen lady: "First look how many pieces the pancake is cut into!"'));
      G.task('saji',L('Sajikan 4 pesanan','Serve 4 orders'),4,90);
      G.task('banding',L('Bandingkan pecahan','Compare the fractions'),2,60);
      const orders=hitung.pesanan(),cmp=hitung.banding(),card=U.card('');card.el.classList.add('tall');
      const PX=-1.35,PLX=1.25,Z=1.15,RR=1.0,crust=K.M(0xc98a45),fill=K.M(0xf0c66e),egg=K.M(0x7fae55);
      const pan=put(U,new THREE.Group(),PX,0,Z);K.part(new THREE.CylinderGeometry(1.2,1.15,0.08,48),m.dark,pan,[0,0.04,0]);K.box(0.75,0.06,0.16,m.dark,pan,[-1.45,0.06,0]);
      const plate=put(U,new THREE.Group(),PLX,0,Z);K.part(K.lathe([[0,0],[0.95,0.02],[1.12,0.09],[1.14,0.1],[0.95,0.05],[0,0.04]],48),m.white,plate);
      U.tag(put(U,new THREE.Group(),PX,0,Z+1.2),L('Loyang','Pan'),{dy:0.1,below:true,color:'#5d6670'});U.tag(put(U,new THREE.Group(),PLX,0,Z+1.2),L('Piring','Plate'),{dy:0.1,below:true,color:CO});
      // a piece: its middle is the group's origin, so it hangs from the finger in a natural way
      const RC=0.6,wedge=n=>{const a=PI*2/n,sh=r=>{const s=new THREE.Shape();s.moveTo(0,0);s.lineTo(r*Math.cos(a/2-0.025),-r*Math.sin(a/2-0.025));s.absarc(0,0,r,-a/2+0.025,a/2-0.025,false);s.closePath();return s;},geo=(r,h)=>{const g=new THREE.ExtrudeGeometry(sh(r),{depth:h,bevelEnabled:false,curveSegments:14});g.rotateX(-PI/2);g.translate(-RC,0,0);return g;};
        const g=new THREE.Group();K.part(geo(RR,0.1),crust,g);K.part(geo(RR*0.9,0.02),fill,g,[0,0.1,0]);for(const [d,t] of [[0.45,0.2],[0.72,-0.5],[0.75,0.55]])K.part(K.ell(0.05,0.02,0.04,10,8),egg,g,[d*Math.cos(t*a/2)-RC,0.125,-d*Math.sin(t*a/2)],[0,d*5,0],false);return g;};
      const place=(o,cx,y,i,n)=>{const t=PI/2-(i+0.5)*PI*2/n;o.rotation.y=t;return V(cx+Math.cos(t)*RC,y,Z-Math.sin(t)*RC);}; // clockwise from the top
      let pieces=[],round=-1,busy=false,eater=null;
      const onPlate=()=>pieces.filter(o=>o.userData.in!=null).sort((a,b)=>a.userData.in-b.userData.in);
      const lay=()=>onPlate().forEach((o,i)=>{o.userData.in=i;o.position.copy(place(o,PLX,0.06,i,o.userData.n));});
      G.zone({kinds:['potong'],pos:V(PLX,0,Z),r:1.15,label:'',wrong:{potong:L('Tunggu pesanan berikutnya, ya.','Wait for the next order.')},accept(o){if(busy)return false;o.userData.in=99;K.sfx('drop');lay();return true;}});
      G.zone({kinds:['potong'],pos:V(PX,0,Z),r:1.15,label:'',wrong:{},accept(o){const f=o.position.clone();K.tween(200,k=>o.position.lerpVectors(f,o.userData.drag.home,k));o.rotation.y=o.userData.ry;K.sfx('drop');return true;}}); // put back in the pan
      U.tick(()=>{for(const o of pieces)if(o.userData.in!=null&&o.position.y>0.25){o.userData.in=null;lay();}});
      const who=shuffle([0,1,2,3,4]).slice(0,4);
      async function next(){
        round++;if(round>3){compare(0);return;}
        busy=true;const r=orders[round],[id,nm,col]=KIDS[who[round]];
        pieces.forEach(o=>{o.visible=false;G.drag=G.drag.filter(x=>x!==o);});
        pieces=Array.from({length:r.n},(_,i)=>{const o=wedge(r.n);U.W.add(o);o.position.copy(place(o,PX,0.085,i,r.n));Object.assign(o.userData,{n:r.n,in:null,ry:o.rotation.y});G.draggable(o,'potong');return o;});
        card.title(L(`Pesanan ${round+1} dari 4`,`Order ${round+1} of 4`));card.fold(false);
        card.set(para(`<span style="font-size:18px">${frac(esc(L(`${nm} memesan ${r.p}/${r.q} martabak.`,`${nm} orders ${r.p}/${r.q} of a pancake.`)))}</span>`)+para(esc(L(`Martabaknya dipotong menjadi ${r.n} bagian sama besar.`,`The pancake is cut into ${r.n} equal pieces.`)))+bigBtn(L('SAJIKAN','SERVE')));
        eater=kid(U,id,nm,col,-4.2,-1.2,PI/2);await T.walk(eater,PLX,-0.75,{face:0});busy=false;
      }
      let choose=()=>{};
      card.on(b=>{
        if(!G.running)return;if(b.dataset.a!=null){choose(+b.dataset.a);return;}
        if(!b.dataset.go||busy||round>3)return;const r=orders[round],n=onPlate().length;
        if(!n){G.say(L('Piringnya masih kosong. Seret potongan martabak ke piring.','The plate is empty. Drag pancake pieces onto it.'));return;}
        if(n!==r.need){U.wrong(G,20,V(PLX,0.9,Z));G.say(n<r.need?L(`Di piring baru ${n} dari ${r.n} potong. Masih kurang.`,`There are only ${n} of ${r.n} pieces on the plate. Not enough yet.`):L(`Di piring ada ${n} dari ${r.n} potong. Itu terlalu banyak.`,`There are ${n} of ${r.n} pieces on the plate. That is too many.`));return;}
        busy=true;wave(U,eater,1200);G.done('saji',V(PLX,1,Z));const c=eater;
        if(r.n!==r.q)U.after(700,()=>G.say(L(`Tepat! ${r.need}/${r.n} sama besar dengan ${r.p}/${r.q}.`,`Right! ${r.need}/${r.n} is the same as ${r.p}/${r.q}.`)));
        U.after(1900,async()=>{onPlate().forEach(o=>{o.visible=false;});T.walk(c,-2.8+round*1.1,-2.35,{face:PI});await wait(U,500);next();});
      });
      // two fractions side by side; after a wrong answer their pictures show up
      const pie=(a,b)=>`<span style="flex:none;width:74px;height:74px;border-radius:50%;border:3px solid #8a5a2e;background:repeating-conic-gradient(#8a5a2e 0 1.2deg,transparent 1.2deg ${360/b}deg),conic-gradient(#f0c66e 0 ${a/b*360}deg,#fff 0)"></span>`;
      function compare(i){
        pieces.forEach(o=>{o.visible=false;});G.drag.length=0;
        const c=cmp[i],o=[`${c.a}/${c.b}`,`${c.c}/${c.d}`,L('Sama besar','They are equal')],order=[c.answer,...[0,1,2].filter(x=>x!==c.answer)],z=quiz(order.map(x=>frac(esc(o[x]))));let pics=false,over=false;
        const draw=()=>card.set(para(esc(L('Pecahan mana yang lebih besar?','Which fraction is bigger?')))+(pics?`<div style="display:flex;justify-content:center;gap:26px;margin:6px 0">${pie(c.a,c.b)}${pie(c.c,c.d)}</div>`:'')+z.html());
        card.title(L(`Bandingkan ${i+1} dari 2`,`Compare ${i+1} of 2`));card.fold(false);draw();
        choose=k=>{if(over)return;
          if(k){z.out.add(k);pics=true;U.wrong(G,20,V(0,1.4,Z));G.say(L('Belum tepat. Bandingkan gambarnya: bagian mana yang lebih luas?','Not quite. Compare the pictures: which part is larger?'));draw();return;}
          over=true;pics=true;draw();G.done('banding',V(0,1.4,Z));if(i<1)U.after(1800,()=>compare(1));};
      }
      next();
    }
  },
  /* ---- 16: garden, area and perimeter ---- */
  {
    id:'mtk3',unit:'u4',no:12,title:{id:'Kebun Sekolah',en:'The School Garden'},color:CO,shade:SH,icon:'pencil',
    blurb:{id:'Di kebun: ukur luas petak dan keliling pagarnya',en:'In the garden: measure the beds and their fences'},time:260,max:660,
    goal:{id:'Kelas 4A membuat kebun sayur! Atur panjang dan lebar petak sesuai petunjuk, tanami bibitnya, lalu hitung pagar yang diperlukan.',
          en:'Class 4A is making a vegetable garden! Set the length and width of each bed by the clues, plant it, then work out the fence you need.'},
    how:{id:'Atur panjang dan lebar dengan ▲▼ · satu kotak tanah = 1 meter persegi · salah hitung mengurangi 20 poin',en:'Set length and width with ▲▼ · one square of soil = 1 square metre · a wrong answer costs 20 points'},
    build(G,R){
      const U=T.kebun(R);U.view(4.3,0.3,3.1);
      const guru=kid(U,'guruL','',0,-3.1,-1.6,0.4),kids=[kid(U,'murJ2','',0,3.3,-1.4,-0.4),kid(U,'murL','',0,2.5,-1.8,-0.2)];
      G.say(L('Pak Guru: "Luas itu isi petaknya, keliling itu panjang pagarnya."','Teacher: "Area is what is inside the bed, perimeter is how long the fence is."'));
      G.task('petak',L('Buat 4 petak sayur','Make 4 vegetable beds'),4,70);
      G.task('soal',L('Jawab soal kebun','Answer the garden questions'),4,50);
      const qs=hitung.kebun(),card=U.card('');card.el.classList.add('tall');
      const S=0.62,ZC=0.75,MP=hitung.MAXP,ML=hitung.MAXL,v=[3,2],bed=put(U,new THREE.Group(),0,0,ZC),soilA=K.M(0x7a5233),soilB=K.M(0x6b4629),wood=m.white;
      const cells=[],posts=[];
      for(let i=0;i<MP*ML;i++){const g=new THREE.Group();bed.add(g);K.box(S*0.96,0.07,S*0.96,(i+Math.floor(i/MP))%2?soilA:soilB,g,[0,0.035,0]);const pl=new THREE.Group();g.add(pl);for(const a of [0,2.1,4.2])K.part(K.ell(0.07,0.13,0.035,10,8),m.leaf,pl,[Math.cos(a)*0.06,0.2,Math.sin(a)*0.06],[0.45*Math.sin(a),-a,-0.45*Math.cos(a)]);
        K.part(new THREE.SphereGeometry(0.06,10,8),i%3?m.red:m.orange,pl,[0.02,0.16,0.07]);pl.visible=false;cells.push({g,pl});}
      for(let i=0;i<2*(MP+ML);i++){const g=new THREE.Group();bed.add(g);K.box(S*0.98,0.05,0.04,wood,g,[0,0.26,0]);K.box(S*0.98,0.05,0.04,wood,g,[0,0.14,0]);K.box(0.06,0.36,0.06,wood,g,[-S/2,0.18,0]);posts.push(g);} // one piece of fence = 1 metre
      const aP=new THREE.Group(),aL=new THREE.Group();bed.add(aP,aL);const tP=U.tag(aP,'',{dy:0,below:true,cls:'big',color:CO}),tL=U.tag(aL,'',{dy:0.2,cls:'big',color:CO});
      function draw3(){
        const [p,l]=v,x0=-(p-1)/2*S,z0=-(l-1)/2*S;
        cells.forEach((c,i)=>{const a=i%MP,b=Math.floor(i/MP);c.g.visible=a<p&&b<l;c.g.position.set(x0+a*S,0,z0+b*S);});
        posts.forEach((g,i)=>{g.visible=i<2*(p+l);if(!g.visible)return;
          if(i<p){g.position.set(x0+i*S,0,z0-S/2);g.rotation.y=0;}else if(i<2*p){g.position.set(x0+(i-p)*S,0,-z0+S/2);g.rotation.y=PI;}
          else if(i<2*p+l){g.position.set(x0-S/2,0,z0+(i-2*p)*S);g.rotation.y=PI/2;}else{g.position.set(-x0+S/2,0,z0+(i-2*p-l)*S);g.rotation.y=-PI/2;}});
        aP.position.set(0,0,-z0+S/2+0.1);aL.position.set(x0-S/2-0.85,0,0);setTag(tP,L(`${p} meter`,`${p} metres`));setTag(tL,L(`${l} meter`,`${l} metres`));
      }
      let n=-1,phase='',z=null;
      const ask=q=>({sisi:()=>L(`Luas petak ${q.luas} meter persegi. Salah satu sisinya ${q.sisi} meter.`,`The bed has an area of ${q.luas} square metres. One side is ${q.sisi} metres.`),
        bagi:()=>L(`Tanam ${q.luas} bibit dalam ${q.baris} baris sama banyak, 1 bibit di setiap kotak.`,`Plant ${q.luas} seedlings in ${q.baris} equal rows, 1 seedling in every square.`),
        keliling:()=>L(`Luas petak ${q.luas} meter persegi, kelilingnya ${q.kel} meter.`,`The bed has an area of ${q.luas} square metres and a perimeter of ${q.kel} metres.`),
        hemat:()=>L(`Buat petak seluas ${q.luas} meter persegi dengan pagar sependek mungkin.`,`Make a bed of ${q.luas} square metres with the shortest fence you can.`)}[q.t]());
      const show=()=>card.set(para(esc(ask(qs[n])))+wheels([esc(L('Panjang','Length')),esc(L('Lebar','Width'))],v)+bigBtn(L('TANAM','PLANT')));
      function showQ(){const q=qs[n];card.set(para(esc(q.tanya==='kel'?L('Berapa meter pagar yang mengelilingi petak ini?','How many metres of fence go around this bed?'):L(`Setiap meter persegi perlu ${q.per} liter air. Berapa liter air untuk seluruh petak?`,`Every square metre needs ${q.per} litres of water. How many litres does the whole bed need?`)))+z.html());}
      function next(){n++;if(n>3){kids.forEach(k=>wave(U,k,4000));return;}phase='atur';cells.forEach(c=>{c.pl.visible=false;});v[0]=3;v[1]=2;card.title(L(`Petak ${n+1} dari 4`,`Bed ${n+1} of 4`));card.fold(false);draw3();show();}
      card.on(b=>{
        if(!G.running)return;
        if(phase==='atur'&&b.dataset.w!=null){const i=+b.dataset.w,max=i?ML:MP;v[i]=Math.min(max,Math.max(1,v[i]+ +b.dataset.d));K.sfx('pick');draw3();card.el.querySelectorAll('output')[i].textContent=v[i];return;}
        if(phase==='atur'&&b.dataset.go){const q=qs[n],[p,l]=v;
          if(!hitung.petakOk(q,p,l)){U.wrong(G,20,V(0,1,ZC));
            G.say(p*l!==q.luas?(q.t==='bagi'?L(`Petak ini baru cukup untuk ${p*l} bibit.`,`This bed has room for ${p*l} seedlings.`):L(`Luas petak ini ${p*l} meter persegi.`,`The area of this bed is ${p*l} square metres.`))
              :q.t==='hemat'?L(`Luasnya tepat, tetapi pagarnya ${2*(p+l)} meter. Ada bentuk yang lebih hemat.`,`The area is right, but the fence is ${2*(p+l)} metres. There is a shape that needs less.`)
              :q.t==='keliling'?L(`Luasnya tepat, tetapi kelilingnya ${2*(p+l)} meter.`,`The area is right, but the perimeter is ${2*(p+l)} metres.`):L('Luasnya tepat, tetapi ukuran sisinya belum sesuai petunjuk.','The area is right, but the sides do not match the clue yet.'));return;}
          phase='tumbuh';K.sfx('rub');G.done('petak',V(0,1.1,ZC));wave(U,guru,1400);
          const on=cells.filter(c=>c.g.visible);on.forEach((c,i)=>U.after(i*25,()=>{c.pl.visible=true;K.tween(420,k=>c.pl.scale.setScalar(Math.max(0.01,k)));}));
          z=quiz(q.opsi.map(x=>esc(q.tanya==='kel'?L(`${x} meter`,`${x} metres`):L(`${x} liter`,`${x} litres`))));U.after(1300,()=>{phase='soal';showQ();});return;}
        if(phase==='soal'&&b.dataset.a!=null){const i=+b.dataset.a,q=qs[n];
          if(i){z.out.add(i);U.wrong(G,20,V(0,1,ZC));G.say(q.tanya==='kel'?L('Belum tepat. Jumlahkan panjang keempat sisinya.','Not quite. Add up all four sides.'):L('Belum tepat. Kalikan luas petak dengan air untuk setiap meter persegi.','Not quite. Multiply the area by the water for every square metre.'));showQ();return;}
          phase='';G.done('soal',V(0,1.1,ZC));U.after(1500,next);}
      });
      next();
    }
  },
  /* ---- 17: home, telling and working out the time ---- */
  {
    id:'mtk4',unit:'u13',no:107,title:{id:'Tepat Waktu',en:'Right on Time'},color:CO,shade:SH,icon:'ring',
    blurb:{id:'Di rumah: atur jarum jam supaya tidak terlambat',en:'At home: set the clock so nobody is late'},time:230,max:600,
    goal:{id:'Anak disiplin pandai mengatur waktu! Hitung kapan harus berangkat, belajar, dan tidur, lalu putar jarum jam besar ke waktu yang tepat.',
          en:'Good planners are never late! Work out when to leave, to study and to sleep, then turn the hands of the big clock to the right time.'},
    how:{id:'Putar jarum pendek (jam) dan jarum panjang (menit) dengan ▲▼ · jawaban salah mengurangi 20 poin',en:'Turn the short hand (hours) and the long hand (minutes) with ▲▼ · a wrong answer costs 20 points'},
    build(G,R){
      const U=T.rumah(R);U.view(3.9,0.1,2.7);
      U.quilt.position.set(0.35,0.5,0);U.quilt.rotation.y=0;U.lump.visible=false;U.pillow.position.set(-0.95,0.52,0);U.pillow.rotation.y=0; // the bed is made
      const me=kid(U,'murL','',0,-1.75,0.9,0.5);
      G.say(L('Budi: "Aku mau mengatur waktuku sendiri. Bantu aku memutar jam, ya!"','Budi: "I want to plan my own time. Help me set the clock!"'));
      G.task('jam',L('Atur 5 waktu dengan tepat','Set 5 times correctly'),5,90);
      const tm=t=>{t=((t%1440)+1440)%1440;return String(Math.floor(t/60)).padStart(2,'0')+((K.lang||'id')==='id'?'.':':')+String(t%60).padStart(2,'0');};
      // a big clock on a stand, leaning back a little towards the camera
      const ck=put(U,new THREE.Group(),0.5,0,0.45),hd=new THREE.Group();ck.scale.setScalar(1.28);ck.add(hd);hd.position.set(0,1.22,0);hd.rotation.x=-0.42;
      for(const s of [-1,1])K.box(0.09,1.25,0.09,m.woodD,ck,[s*0.6,0.55,-0.22],[-0.12,0,s*0.16]);K.box(1.5,0.08,0.5,m.woodD,ck,[0,0.04,-0.1]);
      K.part(new THREE.CylinderGeometry(1.14,1.14,0.12,56),m.teal,hd,[0,0,-0.06],[PI/2,0,0]);
      const face=new THREE.Mesh(new THREE.CircleGeometry(1.03,56),new THREE.MeshBasicMaterial({map:K.canvasTex(512,512,(x)=>{x.direction='ltr';x.fillStyle='#fffdf6';x.fillRect(0,0,512,512);x.translate(256,256);
        for(let i=0;i<60;i++){const b=i%5===0;x.save();x.rotate(i*PI/30);x.fillStyle=b?'#17485a':'#9aa9b2';x.fillRect(b?-4:-1.5,-246,b?8:3,b?24:13);x.restore();}
        x.fillStyle='#17202b';x.font='900 54px Nunito, sans-serif';x.textAlign='center';x.textBaseline='middle';for(let i=1;i<=12;i++)x.fillText(i,Math.sin(i*PI/6)*188,-Math.cos(i*PI/6)*188+4);})}));face.position.z=0.005;hd.add(face);
      const hand=(len,w,mt,y)=>{const g=new THREE.Group();g.position.z=y;hd.add(g);K.box(w,len,0.03,mt,g,[0,len/2-0.08,0]);return g;};
      const hH=hand(0.58,0.095,m.red,0.04),hM=hand(0.86,0.06,m.blue,0.08);K.part(new THREE.CylinderGeometry(0.07,0.07,0.06,20),m.dark,hd,[0,0,0.1],[PI/2,0,0]);
      const t=[12,0],aim=()=>[-((t[0]%12)+t[1]/60)*PI/6,-t[1]*PI/30],near=(c,a)=>{let d=(a-c)%(PI*2);if(d>PI)d-=PI*2;if(d<-PI)d+=PI*2;return d;};
      U.tick(dt=>{const [a,b]=aim(),k=Math.min(1,dt*12);hH.rotation.z+=near(hH.rotation.z,a)*k;hM.rotation.z+=near(hM.rotation.z,b)*k;});
      const qs=hitung.jam(),card=U.card('');card.el.classList.add('tall');let n=-1,busy=false;
      const ask=q=>({berangkat:()=>L(`Sekolah mulai pukul ${tm(q.masuk)}. Perjalanan ke sekolah ${q.jalan} menit. Pukul berapa Budi harus berangkat supaya tiba tepat waktu?`,`School starts at ${tm(q.masuk)}. The walk takes ${q.jalan} minutes. When must Budi leave to arrive on time?`),
        selesai:()=>L(`Budi mulai belajar pukul ${tm(q.mulai)} selama ${q.lama} menit. Pukul berapa ia selesai?`,`Budi starts studying at ${tm(q.mulai)} and studies for ${q.lama} minutes. When does he finish?`),
        sore:()=>L(`Latihan pramuka mulai pukul ${tm(q.sore)}. Tunjukkan waktunya di jam jarum.`,`Scout practice starts at ${tm(q.sore)}. Show that time on the clock.`),
        dua:()=>L(`Pukul ${tm(q.lari)} Budi berolahraga ${q.r1} menit, lalu mandi dan sarapan ${q.r2} menit. Pukul berapa semuanya selesai?`,`At ${tm(q.lari)} Budi exercises for ${q.r1} minutes, then washes and has breakfast for ${q.r2} minutes. When is he done?`),
        tidur:()=>L(`Budi bangun pukul ${tm(q.bangun)}. Ia perlu tidur ${q.tidur} jam. Pukul berapa ia harus tidur?`,`Budi gets up at ${tm(q.bangun)}. He needs ${q.tidur} hours of sleep. When must he go to bed?`)}[q.t]());
      const HINT={berangkat:L('Belum tepat. Hitung mundur dari waktu masuk sekolah.','Not quite. Count back from the time school starts.'),selesai:L('Belum tepat. Hitung maju. Ingat, 60 menit sama dengan 1 jam.','Not quite. Count forward. Remember, 60 minutes make 1 hour.'),
        sore:L('Belum tepat. Setelah pukul 12 siang, kurangi jamnya dengan 12.','Not quite. After 12 noon, take 12 away from the hours.'),dua:L('Belum tepat. Jumlahkan dulu kedua lamanya, baru hitung maju.','Not quite. Add the two lengths of time first, then count forward.'),tidur:L('Belum tepat. Hitung mundur, melewati tengah malam.','Not quite. Count back, past midnight.')};
      const GO={berangkat:[2.9,1.6,0.9],selesai:[2.3,-2.5,PI],sore:[-1.75,2.2,0.4],dua:[-1.75,0.9,0.5],tidur:[-2.4,-1.4,-2.2]};
      const dot=c=>`<i style="display:inline-block;width:11px;height:11px;border-radius:50%;background:${c};margin-inline-end:4px"></i>`;
      function next(){n++;if(n>4)return;busy=false;card.title(L(`Waktu ${n+1} dari 5`,`Time ${n+1} of 5`));card.fold(false);
        card.set(para(esc(ask(qs[n])))+wheels([dot('#d7262e')+esc(L('Jarum pendek','Short hand')),dot('#2f6ea8')+esc(L('Jarum panjang','Long hand'))],t,false,86)+bigBtn(L('PERIKSA','CHECK')));}
      card.on(b=>{
        if(!G.running||busy||n>4)return;
        if(b.dataset.w!=null){const d=+b.dataset.d;if(+b.dataset.w)t[1]=(t[1]+d*5+60)%60;else t[0]=(t[0]-1+d+12)%12+1;K.sfx('pick');return;}
        if(!b.dataset.go)return;const q=qs[n];
        if(!hitung.jamOk(q,t[0],t[1])){U.wrong(G,20,V(0.35,2.1,0.1));G.say(HINT[q.t]);return;}
        busy=true;G.done('jam',V(0.35,2.2,0.1));U.after(700,()=>G.say(L(`Benar, pukul ${tm(q.jawab)}.`,`Right, ${tm(q.jawab)}.`)));
        const [x,z,f]=GO[q.t];T.walk(me,x,z,{face:f,speed:1.6}).then(()=>wave(U,me,1200));U.after(2600,next);
      });
      next();
    }
  },
  /* ---- 18: field, data and lengths (boss) ---- */
  {
    id:'mtk5',unit:'u13',no:108,title:{id:'Hari Olahraga',en:'Sports Day'},color:CO,shade:SH,icon:'trophy',
    blurb:{id:'Di lapangan: buat diagram batang dan tentukan juara lompat jauh',en:'On the field: build a bar chart and find the long jump winners'},time:290,max:700,
    goal:{id:'Hari Olahraga tiba! Hitung bola di lapangan, buat diagram batangnya, jawab pertanyaan Pak Guru, lalu tentukan juara lompat jauh.',
          en:'It is Sports Day! Count the balls on the field, build the bar chart, answer the teacher\'s questions, then find the winners of the long jump.'},
    how:{id:'Atur tinggi batang dengan ▲▼ · seret anak ke podium · jawaban salah mengurangi 20 poin',en:'Set the bars with ▲▼ · drag the children to the podium · a wrong answer costs 20 points'},
    build(G,R){
      const U=T.lapangan(R);U.view(4.3,0.3,3.3);
      const guru=kid(U,'guruL','',0,-3.5,-1.7,0.5);
      G.say(L('Pak Guru: "Hitung bolanya dengan teliti, lalu buat diagram batangnya!"','Teacher: "Count the balls carefully, then build the bar chart!"'));
      G.task('batang',L('Buat diagram batang bola','Build the bar chart of the balls'),4,40);
      G.task('soal',L('Jawab pertanyaan tentang data','Answer the questions about the data'),3,60);
      G.task('podium',L('Tentukan juara lompat jauh','Find the long jump winners'),3,50);
      const q=hitung.data(),card=U.card('');card.el.classList.add('tall');
      const COLS=[[m.red,'#d7262e',L('Merah','Red'),L('merah','red')],[m.blue,'#2f6ea8',L('Biru','Blue'),L('biru','blue')],[m.yellow,'#d9a514',L('Kuning','Yellow'),L('kuning','yellow')],[m.white,'#6b7680',L('Putih','White'),L('putih','white')]];
      // the balls, spread over the field without touching each other
      const spots=[];for(let r=0;r<4;r++)for(let c=0;c<6;c++)spots.push([-3.25+c*1.3+(r%2?0.35:-0.1)+(Math.random()-0.5)*0.4,-0.15+r*0.95+(Math.random()-0.5)*0.3]);
      const list=shuffle(q.n.flatMap((k,i)=>Array(k).fill(i))),sp=shuffle(spots),balls=list.map((c,i)=>{const b=put(U,P.ball(),sp[i][0],0,sp[i][1]);b.children[0].material=COLS[c][0];b.scale.setScalar(1.2);return b;});
      // the chart at the back of the field: one block for every ball
      const chart=put(U,new THREE.Group(),0,0,-1.75),BH=0.19,v=[0,0,0,0];K.box(5.4,0.06,0.8,m.teal,chart,[0,0.03,0]);
      const bars=COLS.map(([mt],i)=>{const g=new THREE.Group();g.position.set(-1.95+i*1.3,0.06,0);chart.add(g);const b=Array.from({length:10},(_,k)=>{const x=K.box(0.78,BH*0.92,0.5,mt,g,[0,BH*(k+0.5),0]);x.visible=false;return x;}),top=new THREE.Group();g.add(top);return {b,top,tag:U.tag(top,'0',{dy:0.06,cls:'big',color:COLS[i][1]})};});
      const drawB=i=>{bars[i].b.forEach((x,k)=>{x.visible=k<v[i];});bars[i].top.position.y=v[i]*BH;setTag(bars[i].tag,String(v[i]));};COLS.forEach((_,i)=>drawB(i));
      let phase='batang',n=-1,z=null;const bad=new Set(),good=new Set();
      const show=()=>card.set(para(esc(L('Berapa bola untuk setiap warna? Atur tinggi batangnya.','How many balls of each colour? Set the height of the bars.')))+wheels(COLS.map((c,i)=>`<b style="color:${bad.has(i)?'#d7262e':c[1]}">${esc(c[2])}${good.has(i)?' ✓':bad.has(i)?' ✗':''}</b>`),v,true,50)+bigBtn(L('PERIKSA','CHECK')));
      card.title(L('Diagram batang','Bar chart'));show();
      const text=k=>({selisih:()=>L('Berapa selisih bola yang paling banyak dan paling sedikit?','What is the difference between the most and the fewest balls?'),jumlah:()=>L('Berapa jumlah semua bola?','How many balls are there altogether?'),
        regu:()=>L(`Bola ${COLS[k.i][3]} dan ${COLS[k.j][3]} dibagi rata untuk 2 regu. Berapa bola untuk setiap regu?`,`The ${COLS[k.i][3]} and ${COLS[k.j][3]} balls are shared equally by 2 teams. How many does each team get?`)}[k.t]());
      const showQ=()=>card.set(para(esc(text(q.tanya[n])))+z.html());
      function nextQ(){n++;if(n>2){jump();return;}phase='soal';z=quiz(q.tanya[n].opsi.map(num));card.title(L(`Pertanyaan ${n+1} dari 3`,`Question ${n+1} of 3`));card.fold(false);showQ();}
      card.on(b=>{
        if(!G.running)return;
        if(phase==='batang'&&b.dataset.w!=null){const i=+b.dataset.w;if(good.has(i))return;v[i]=Math.min(10,Math.max(0,v[i]+ +b.dataset.d));bad.delete(i);K.sfx('pick');drawB(i);card.el.querySelectorAll('output')[i].textContent=v[i];return;}
        if(phase==='batang'&&b.dataset.go){bad.clear();let w=0;v.forEach((x,i)=>{if(good.has(i))return;if(x===q.n[i]){good.add(i);G.done('batang',V(-1.95+i*1.3,2,-1.75));}else{bad.add(i);w++;}});show();
          if(w){U.wrong(G,20,V(0,1.6,-1.2));G.say(L('Ada batang yang belum cocok. Hitung lagi bola dengan warna itu.','Some bars do not match yet. Count the balls of that colour again.'));return;}
          phase='';wave(U,guru,1600);U.after(1700,nextQ);return;}
        if(phase==='soal'&&b.dataset.a!=null){const i=+b.dataset.a;
          if(i){z.out.add(i);U.wrong(G,20,V(0,1.8,-1.4));G.say(L('Belum tepat. Baca lagi angka di atas setiap batang.','Not quite. Read the numbers above the bars again.'));showQ();return;}
          phase='';G.done('soal',V(0,2,-1.4));U.after(1500,nextQ);}
      });
      // the long jump: the same length can be written in cm, in m and cm, or as a decimal
      function jump(){
        phase='podium';balls.forEach(b=>{b.visible=false;});chart.visible=false;wave(U,guru,1600);
        const len=j=>j.f==='cm'?`${j.cm} cm`:j.f==='mcm'?`1 m ${j.cm-100} cm`:`${(j.cm/100).toLocaleString(K.locale?K.locale():'id-ID',{minimumFractionDigits:2})} m`;
        card.title(L('Juara lompat jauh','Long jump winners'));card.fold(false);
        card.set(para(esc(L('Siapa yang lompatannya paling jauh? Seret anak ke podium juara 1, 2, dan 3.','Who jumped the furthest? Drag the children to places 1, 2 and 3 on the podium.')))+para(esc(L('Ingat: 1 m = 100 cm.','Remember: 1 m = 100 cm.')),'margin:0;color:#1d4f91'));
        const H={1:0.6,2:0.42,3:0.26},X={1:0,2:-1.4,3:1.4},PZ=-0.55;
        for(const k of [1,2,3]){const b=put(U,new THREE.Group(),X[k],0,PZ);K.box(1.35,H[k],0.9,[0,m.gold,m.grey,m.orange][k],b,[0,H[k]/2,0]);const f=new THREE.Group();f.position.set(0,H[k]*0.5+0.06,0.47);b.add(f);U.tag(f,String(k),{dy:0.12,cls:'big',color:CO});}
        const js=hitung.lompat(),who=shuffle([0,1,2,3,4]).slice(0,4);
        js.forEach((j,i)=>{const [id,nm,col]=KIDS[who[i]],c=kid(U,id,`${nm} · ${len(j)}`,col,-2.7+i*1.8,i%2?2.55:1.75);Object.assign(c.userData,{rank:j.rank,plain:nm});G.draggable(c,'anak');});
        for(const k of [1,2,3]){const zn={kinds:['anak'],pos:V(X[k],0,PZ),r:0.56,label:'',wrong:{anak:L('Belum tepat. Ubah semuanya ke cm dulu, lalu bandingkan.','Not quite. Change them all to cm first, then compare.')},accept(c){
          if(c.userData.rank!==k){U.wrong(G,20,V(X[k],1.7,PZ));return false;}
          G.zones.splice(G.zones.indexOf(zn),1);zn.ring.visible=false;setTag(c.userData.tag,c.userData.plain);G.settle(c,V(X[k],H[k],PZ),0,1,()=>wave(U,c,9000));G.done('podium',V(X[k],1.9,PZ));return true;}};G.zone(zn);}
      }
    }
  }]
});
})();
