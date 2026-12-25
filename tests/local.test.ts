import {test} from 'node:test'
import {strict as assert} from 'node:assert'
import {boundary,evaluate,example} from '../src/rules.ts'
test('97,792 public cases compared with an independent count and fraction',()=>{
 let met=0,below=0
 for(let mask=0;mask<512;++mask){
  const full=mask.toString(2).replaceAll('0','').length
  for(let p=0n;p<=190n;++p){
   const out=evaluate(boundary(p,mask))
   const expected=(full+Number(p===190n))/10>=.9&&(full*90+Number(p))/1000>=.9
   assert.equal(out.decision,expected?2:1)
   if(expected)++met;else ++below
  }
 }
 assert.deepEqual([met,below],[110,97682])
})
test('public extremes are both excluded by supplier concentration',()=>{
 for(const b of [false,true]){
  const out=evaluate(example(b))
  assert.equal(out.received,b?990n:90n)
  assert.equal(out.count,9)
  assert.equal(out.decision,0)
 }
})
test('880 vs 920, exact 900 vs 899, count of 8 with 900 received',()=>{
 for(const x of [80n,120n]){
  const out=evaluate([...Array(8).fill(100n),x,200n-x].map((due,i)=>({vendor:i%3,due,received:i===9?0n:due})))
  assert.equal(out.decision,x===80n?1:2);assert.equal(out.received,800n+x)
 }
 assert.equal(evaluate(boundary(90n)).decision,2)
 assert.equal(evaluate(boundary(89n)).decision,1)
 assert.deepEqual(evaluate(boundary(180n,255)),{due:1000n,received:900n,count:8,decision:1,criteria:false})
})
test('exactly half is allowed. Over half, missing, disagreements and excess transfers require review',()=>{
 for(const x of [100n,101n]){
  const lines=boundary(x);lines[9].due=270n+x-100n
  lines[9].received=lines[9].due
  assert.equal(evaluate(lines).decision,x===100n?2:0)
 }
 for(const change of [{agreed:false},{dispute:true},{due:0n},{due:1000000000001n},{received:91n}]){
  const lines=boundary(90n);Object.assign(lines[0],change)
  assert.equal(evaluate(lines).decision,0)
 }
 const short=boundary(90n);short.pop()
 assert.equal(evaluate(short).decision,0)
 const extra=boundary(90n);extra[1].vendor=0
 assert.equal(evaluate(extra).decision,0)
 assert.equal(evaluate(extra.map((l,i)=>({...l,vendor:i%2}))).decision,0)
})
test('amounts one through the asset cap stay within 64-bit arithmetic',()=>{
 for(const x of [1n,10n**12n]){
  const out=evaluate(boundary(0n).map(l=>({...l,due:x,received:x})))
  assert.equal(out.decision,2)
  assert(out.due*10n<2n**64n)
 }
})
