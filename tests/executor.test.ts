import {test} from 'node:test'
import {strict as assert} from 'node:assert'
import {evaluate,identicalBook} from '../src/rules.ts'
import {checkInput,sample} from '../src/executor.ts'
test('one fixed book, one supplier, two decisions at 899 and 900',()=>{
 const [a,b]=[identicalBook(1),identicalBook(4)]
 for(const book of [a,b]){
  assert.deepEqual([0,1,2].map(v=>book.reduce((x,r)=>x+(r.vendor===v?r.due:0n),0n)),[400n,300n,300n])
  assert.equal(book.find(x=>!x.received)?.vendor,0)
 }
 assert.deepEqual(a.map(({vendor,due})=>[vendor,due]),b.map(({vendor,due})=>[vendor,due]))
 assert.deepEqual([a,b].map(evaluate),[
  {count:9,due:1000n,received:899n,decision:1,criteria:false},
  {count:9,due:1000n,received:900n,decision:2,criteria:true}
 ])
})
function simulated(fault=''):typeof fetch{
 let index=0,first:{from:string,data:string}|undefined
 return async (url,options)=>{
  assert.equal(url,'https://bsc-testnet-rpc.publicnode.com')
  assert.equal(options?.credentials,'omit')
  const {id,method,params}=JSON.parse(String(options?.body))
  ++index
  let result:unknown
  let error:unknown
  if(method==='eth_chainId')result=fault==='chain'?'0x38':'0x61'
  else if(method==='eth_getBlockByNumber')result={number:'0x1234',hash:'0x'+(fault==='reorg'&&index===6?'aa':'ee').repeat(32)}
  else{
    assert.equal(method,'eth_call')
    assert.equal(params[1],'0x1234')
    if(index===3){first=params[0];result=fault==='wrong'?'0x':sample}
    else{
      assert.equal(first?.from===params[0].from,index===4)
      assert.equal(first?.data===params[0].data,index===5)
      if(fault==='allowed')result=sample
      else error={message:'execution reverted',data:fault==='unrelated'?'0x12345678':'0xbf18af43'}
    }
  }
  return Response.json({id,jsonrpc:'2.0',result,error})
 }
}
test('mock RPC verifies the pair of binding controls and the block twice',async()=>{
 const result=await checkInput(simulated())
 assert.equal(result.block,4660)
 assert.equal(result.handle,sample)
})
for(const fault of ['chain','reorg','wrong','allowed','unrelated'])test(fault+' response is inconclusive',()=>assert.rejects(checkInput(simulated(fault))))

import observed from '../evidence/testnet/browser-input.json'
test('stored independent read agrees with the public SDK sample and rechecked block',()=>{
 const r=observed.independentNodeRun
 assert.equal(r.returnedHandle,sample)
 assert.equal(r.blockHashBefore,r.blockHashAfter)
 assert.equal(r.changedSenderRevert,'0xbf18af43')
 assert.equal(r.changedTargetRevert,'0xbf18af43')
 assert.equal(observed.callsPerCheck,6)
})
