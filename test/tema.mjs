// Checks the home page themes (tema.js, gerakan.js to gerakan4.js): every month, theme and move fits together.   node test/tema.mjs
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const read=f=>readFileSync(new URL('../'+f,import.meta.url),'utf8'),run=(f,K)=>{const p=[];K.addPack=d=>p.push(d);new Function('K','THREE',read(f))(K,{});return p[0];};
const MOVES=['gerakan.js','gerakan2.js','gerakan3.js','gerakan4.js'];
for(const f of MOVES){assert.equal(run(f,{}),undefined,f+': apps before 1.34 must get nothing');if(f!==MOVES[0])assert.equal(run(f,{gerak:{}}),undefined,f+': must do nothing without the file before it');}
const any=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>0:any,apply:()=>any,construct:()=>any});
const own={},gerak=new Proxy(own,{get:(t,k)=>k in t?t[k]:any}); // keeps the helpers (kit) that one file leaves for the next
const moves={};for(const f of MOVES)for(const [id,m] of Object.entries(run(f,{gerak,canvasTex:any,lathe:any,boxG:any}).moves)){assert.ok(!moves[id],id+': this name is used twice');moves[id]=m;}
const {themes,schedule,hijriShift}=run('tema.js',{});
const HIJRI=['muharram','safar','rabiulawal','rabiulakhir','jumadilawal','jumadilakhir','rajab','syaban','ramadan','syawal','zulkaidah','zulhijah'];
assert.ok([-2,-1,0,1,2].includes(hijriShift),'hijriShift: tulis angka -2 sampai 2');
const files=JSON.parse(read('index.json')).files;const at=[...MOVES,'tema.js'].map(f=>files.indexOf(f));assert.ok(at.every((n,i)=>n>=0&&(!i||n>at[i-1])),'index.json: gerakan.js, gerakan2.js, gerakan3.js, gerakan4.js, tema.js harus ada dan berurutan');
const BUILT_IN=['dadah','futsal','baca','badminton','peace','berkuda','laptop','panah','tenis','renang','basket','padel'];
for(const [id,m] of Object.entries(moves)){assert.match(id,/^\w+$/);assert.ok(!BUILT_IN.includes(id),id+': this name belongs to the app');assert.ok(Number.isInteger(m.n)&&m.n>=4&&m.n<=48,id+': n must be 4 to 48');assert.equal(typeof m.pose,'function',id+': no pose');}
for(const [t,list] of Object.entries(themes)){assert.ok(Array.isArray(list)&&list.length>=2,t+': at least 2 moves');assert.equal(new Set(list).size,list.length,t+': a move is listed twice');for(const id of list)assert.ok(BUILT_IN.includes(id)||moves[id],`tema ${t}: gerakan "${id}" tidak ada`);}
for(const [m,t] of Object.entries(schedule)){assert.ok(HIJRI.includes(m)||/^(20\d\d-)?(0[1-9]|1[0-2])$/.test(m),`jadwal "${m}": tulis '01'-'12', nama bulan Hijriah, atau '2027-03'`);assert.ok(themes[t],`jadwal ${m}: tema "${t}" tidak ada`);}
const F=new Intl.DateTimeFormat('en-u-ca-islamic-umalqura',{month:'numeric'}),hm=d=>HIJRI[parseInt(F.format(new Date(d.getTime()+hijriShift*864e5)),10)-1],key=d=>String(d.getMonth()+1).padStart(2,'0');
const now=new Date(),pick=d=>schedule[d.getFullYear()+'-'+key(d)]||schedule[hm(d)]||schedule[key(d)]||'campuran bawaan';
console.log('OK',Object.keys(moves).length,'gerakan,',Object.keys(themes).length,'tema. Bulan ini:',pick(now));
// the coming year, day by day, so that a wrong date is easy to see
let last='';for(let i=0;i<400;i++){const d=new Date(now.getFullYear(),now.getMonth(),now.getDate()+i,12),t=pick(d);if(t!==last)console.log(' ',d.toLocaleDateString('id-ID',{day:'2-digit',month:'short',year:'numeric'}),t);last=t;}
