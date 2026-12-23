// Checks that every random puzzle in unit3.js has exactly one answer.   node test/teka.mjs
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const K={};new Function('K','THREE',readFileSync(new URL('../unit3.js',import.meta.url),'utf8'))(K,{});
const T=K.teka,N=2000;
const perms=a=>a.length?a.flatMap((x,i)=>perms([...a.slice(0,i),...a.slice(i+1)]).map(p=>[x,...p])):[[]];
const all5=perms([0,1,2,3,4]);

let slow=0;
for(let i=0;i<N;i++){
  const t=performance.now(),q=T.antre(5);slow=Math.max(slow,performance.now()-t);
  const fits=all5.filter(p=>q.clues.every(c=>T.clueOk(c,p)));
  assert.equal(fits.length,1,'queue: one order');assert.deepEqual(fits[0],q.sol);assert.ok(q.clues.length>=4&&q.clues.length<=5);

  for(const n of [3,4]){
    const s=T.saksi(n),c=s.says.filter(Boolean);
    assert.equal(s.says[s.who],null,'the one who did it says: not me');assert.equal(c.length,n-1);assert.equal(new Set(c).size,n-1);
    assert.deepEqual([...Array(n).keys()].filter(i=>c.every(x=>x[1].includes(i))),[s.who],'the true clues fit one child');
    assert.ok(s.says.every((x,k)=>!x||x[1].length>=2&&x[1].length<n&&x[2]!==k),'a clue fits at least two children and never names the speaker');
  }
  const m=T.nomor();assert.equal(new Set(m.nums).size,4);
  assert.deepEqual(m.nums.filter((_,k)=>m.conds.every(c=>T.condOk(c,m.nums,k))),[m.answer],'numbers: one child');

  const [seq,next]=T.urut();assert.ok(next>=0&&next<=9&&seq.every(v=>v>=0&&v<=9));

  const d=T.jadwal().map(T.perlu);assert.equal(d[0].size,3);assert.equal(d[1].size,4);assert.equal(d[2].size,5);
  assert.ok(d.every(s=>s.has('botol')&&!s.has('robot')));assert.ok(d[2].has('topi')!==d[2].has('payung'));

  for(const r of T.pola()){assert.ok(r.gaps.every(g=>g<r.seq.length));const seen=new Set(r.seq.filter((_,k)=>!r.gaps.includes(k)));assert.equal(seen.size,2);}
}
// every [max, points] pair: 3 stars must be possible, but not without any time left
const src=readFileSync(new URL('../unit3.js',import.meta.url),'utf8');
const pts={ep5:8*60,ep6:50+5*80+3*50,ep7:120+200+280,ep8:50+12*40+50,ep9:3*60+300+3*50};
for(const [id,base] of Object.entries(pts)){
  const m=new RegExp(`id:'${id}'[\\s\\S]*?time:(\\d+),max:(\\d+)`).exec(src),time=+m[1],max=+m[2],left=(max*0.85-base)/2;
  assert.ok(left>0&&left<time*0.35,`${id}: ${left}`);console.log(id,`poin ${base}, waktu ${time} dtk, bintang 3 bila sisa waktu >= ${Math.ceil(left)} dtk tanpa salah`);
}
console.log(`OK: ${N} putaran, teka-teki antre paling lama ${slow.toFixed(0)} ms`);
