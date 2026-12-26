import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {toHex} from 'viem'
import rows from '../src/observations.json'
import {inspectPair,validatePair} from '../src/pair.ts'
import {identicalBook,evaluate} from '../src/rules.ts'
const copy=()=>structuredClone(rows)
test('observed rounds reconcile to two distinct receipt sets and two signed role reads',()=>{
 validatePair(rows)
 const seen=new Set<string>()
 rows.forEach((row,i)=>{
  const data=JSON.parse(readFileSync('evidence/live97'+(i?'':'-899')+'/round.json','utf8'))
  assert.equal(data.book,row.book)
  assert.equal(data.completed.handle,row.decision)
  assert.equal(data.completed.hash,row.closing)
  assert.equal(data.testBuyerRead.signed,true)
  assert.equal(data.reviewerRead.permitSigned,true)
  assert.equal(data.reviewerRead.decision,row.verdict)
  assert.equal(data.acl.verified,true)
  assert.equal(data.operatorAfter,false)
  assert.deepEqual(data.transactions.filter((x:{action:string})=>x.action==='pay').map((x:{slot:number})=>x.slot),Array.from({length:10},(_,i)=>i).filter(n=>n!==row.missed-1))
  for(const tx of data.transactions)seen.add(tx.hash)
  const model=identicalBook(i?4:1)
  assert.deepEqual(model.filter(l=>l.received).map(l=>Number(l.received)),data.testBuyerRead.amounts)
  assert.equal(Number(evaluate(model).received),row.amount)
  assert.equal(evaluate(model).decision,row.verdict)
 })
 assert.equal(seen.size,135)
})
test('reusing a contract or decision and substituting a reported value are rejected',()=>{
 for(const key of ['book','decision','verdict','amount','missed'] as const){
  const bad=copy()
  Object.assign(bad[0],{[key]:bad[1][key]})
  assert.throws(()=>validatePair(bad))
 }
})
test('no results before both closings or when public contract code is unavailable',async()=>{
 let calls=0
 await assert.rejects(inspectPair(toHex(rows[0].block-1),async()=>++calls))
 assert.equal(calls,0)
 await assert.rejects(inspectPair(toHex(rows[0].block+1),async()=>toHex(0,{size:32})))
})
