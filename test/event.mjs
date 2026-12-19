// Checks the timed events: dates, languages, pieces and the prize.   node test/event.mjs
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const packs=[],K={addPack:p=>packs.push(p)};new Function('K','THREE',readFileSync(new URL('../event.js',import.meta.url),'utf8'))(K,{});
const events=packs.flatMap(p=>p.events||[]),items=packs.flatMap(p=>p.items||[]),LANGS=['id','en','ar','ja','ko','zh'],SLOTS=['baju','luar','leher','tutup','topi','kaki','sepatu','kepala','wajah','dada','punggung','tangan','genggam'];
const date=d=>{assert.match(d,/^\d{4}-\d{2}-\d{2}$/);const t=new Date(d+'T00:00Z');assert.equal(t.toISOString().slice(0,10),d,'not a real date: '+d);return t;};
assert.equal(new Set(events.map(e=>e.id)).size,events.length,'event ids must differ');
for(const e of events){
  assert.match(e.id,/^\w+$/);assert.ok(date(e.start)<=date(e.end),e.id+': ends before it starts');
  for(const f of ['title','text'])for(const l of LANGS)assert.ok(e[f][l]&&e[f][l].trim(),`${e.id}: ${f} has no ${l}`);
  assert.ok(Number.isInteger(e.pieces)&&e.pieces>=1&&e.pieces<=30,e.id+': 1 to 30 pieces');
  const days=(date(e.end)-date(e.start))/864e5+1;assert.ok(e.pieces<=days*5,`${e.id}: ${e.pieces} pieces in ${days} days is too much for 5 free games a day`);
  assert.ok(e.reward&&(e.reward.gems>0||e.reward.item),e.id+': no prize');
  if(e.reward.item)assert.ok(items.some(i=>i.id===e.reward.item),`${e.id}: the prize ${e.reward.item} is not in items`);
  assert.ok(/^<svg[\s\S]*<\/svg>$/.test(e.art.trim()),e.id+': art must be one svg');
  console.log('OK',e.id,e.start,'-',e.end,`${days} hari, ${e.pieces} keping`);
}
for(const i of items){assert.ok(SLOTS.includes(i.slot),i.id+': unknown slot');assert.ok(i.make||i.fit,i.id+': no model');assert.ok(i.icon&&i.name.length===2);}
