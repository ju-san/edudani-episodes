// Shared by the unit tests: adds up the points of G.task(..., count, points) per episode and checks that 3 stars need some time left, but not too much.
import assert from 'node:assert/strict';
export function bintang(src,ids){
  ids.forEach((id,i)=>{const a=src.indexOf(`id:'${id}'`),b=i+1<ids.length?src.indexOf(`id:'${ids[i+1]}'`):src.length,ep=src.slice(a,b);
    const base=[...ep.matchAll(/G\.task\('\w+',L\([^\n]*\),(\d+),(\d+)\);/g)].reduce((s,m)=>s+m[1]*m[2],0),[,time,max]=/time:(\d+),max:(\d+)/.exec(ep).map(Number),left=(max*0.85-base)/2;
    assert.ok(a>0&&base>0&&left>0&&left<time*0.35,`${id}: poin ${base}, sisa ${left}`);console.log(id,`poin ${base}, waktu ${time} dtk, bintang 3 bila sisa waktu >= ${Math.ceil(left)} dtk tanpa salah`);});
}
