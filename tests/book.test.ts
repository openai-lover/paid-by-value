import {test} from 'node:test'
import assert from 'node:assert/strict'
import {zeroHash,toHex} from 'viem'
import {book,decodeState,inspectBook,rosterHash} from '../src/book.ts'
import {checkInput,sample} from '../src/executor.ts'

const word=(n:number)=>toHex(n,{size:32})
const handle=word(101)
test('A final encrypted handle is distinct from a plaintext outcome',()=>{
 for(const [i,phase] of ['Enroll','Locked','Paying','Closing','Finalized'].entries()){
  const step=i<3?0:i===3?29:30
  const expected=i===4?handle:null
  assert.deepEqual(decodeState(rosterHash,word(i),word(step),expected??zeroHash),{phase,step,decision:expected})
 }
})
test('Wrong roster, invalid ABI word, premature handle or missing final handle is inconclusive',()=>{
 assert.throws(()=>decodeState(zeroHash,word(0),word(0),zeroHash))
 assert.throws(()=>decodeState(rosterHash,'0x00',word(0),zeroHash))
 for(const [phase,step,decision] of [[2,1,zeroHash],[3,0,zeroHash],[3,30,zeroHash],[3,5,handle],[4,29,handle],[4,30,zeroHash],[5,0,zeroHash]] as const)
  assert.throws(()=>decodeState(rosterHash,word(phase),word(step),decision))
})
test('Never contact the book at heights before the final recorded enrollment',async()=>{
 let calls=0
 await assert.rejects(inspectBook(toHex(150672154),async()=>++calls))
 assert.equal(calls,0)
})
test('Eleven read-only RPCs share a block. Unknown runtime holds the book even if controls pass.',async()=>{
 const height=toHex(150672875)
 let calls=0
 const mock:typeof fetch=async(_,opts)=>{
  const {id,method,params}=JSON.parse(String(opts?.body))
  calls++
  if(method==='eth_chainId')return Response.json({jsonrpc:'2.0',id,result:'0x61'})
  if(method==='eth_getBlockByNumber')return Response.json({jsonrpc:'2.0',id,result:{number:height,hash:word(55)}})
  assert.equal(params[1],height)
  if(id===4||id===5)return Response.json({jsonrpc:'2.0',id,error:{message:'execution reverted',data:'0xbf18af43'}})
  if(id>=6){
   assert.equal(method,id===6?'eth_getCode':'eth_call')
   assert.equal(id===6?params[0]:params[0].to,book)
  }
  return Response.json({jsonrpc:'2.0',id,result:id===3?sample:id===6?'0x1234':id===7?rosterHash:zeroHash})
 }
 const sampleOnly=await checkInput(mock,true)
 assert.equal(calls,11)
 assert.equal(sampleOnly.handle,sample)
 assert.equal(sampleOnly.book,null)
})
