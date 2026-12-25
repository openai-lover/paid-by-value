// Public-node simulation only. There is no wallet, signer, transaction sender or broadcast path.
import {createRequire} from 'node:module'
import {readFileSync,writeFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {resolve,join} from 'node:path'
import {fileURLToPath} from 'node:url'
import assert from 'node:assert/strict'
const here=fileURLToPath(new URL('.',import.meta.url))
const root=resolve(process.argv[2]||'.')
const req=createRequire(join(root,'package.json'))
const {zeroAddress,toHex,getAddress,decodeAbiParameters,parseAbiParameters,keccak256,encodeFunctionData,decodeFunctionResult,parseAbi}=req('viem')
const readJSON=f=>JSON.parse(readFileSync(join(root,f)))
const manifest=readJSON('evidence/public/manifest.json')
const digest=file=>createHash('sha256').update(readFileSync(file)).digest('hex')
const previous=readJSON('evidence/public/chain.json')
const output={project:readJSON('package.json').name,startedAt:new Date().toISOString(),node:process.version,viem:readJSON('node_modules/viem/package.json').version,status:'inconclusive',scriptSha256:digest(join(here,'read-only.mjs')),chainId:97,rpc:'https://bsc-testnet-rpc.publicnode.com',rpcCount:0,measurements:[],limitations:['Unsigned public RPC queries. The node may observe public fixture inputs and connection metadata.','No deployment, persistent writes, signed transactions, ownership proof, or fees. An eth_call response is a simulation at a specified block.']}
const record=()=>writeFileSync(join(here,'observed.json'),JSON.stringify(output,(_,v)=>typeof v==='bigint'?String(v):v,2)+'\n')
const rpc=async(method,params=[])=>{
 assert(['eth_chainId','eth_getBlockByNumber','eth_call','eth_getCode','eth_getStorageAt'].includes(method))
 const id=++output.rpcCount
 const r=await fetch(output.rpc,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({id,jsonrpc:'2.0',method,params}),signal:AbortSignal.timeout(10000),redirect:'error'})
 if(!r.ok)throw Error('HTTP')
 const x=await r.json()
 if(x.id!==id||x.jsonrpc!=='2.0')throw Error('RPC')
 if(x.error){
  const err=new Error('RPC')
  err.revert=/execution reverted/i.test(x.error.message)
  err.code=x.error.code
  err.selector=/^0x[a-f0-9]{8}/i.test(x.error.data)?x.error.data.slice(0,10):null
  throw err
 }
 if(x.result==null)throw Error('Unavailable')
 return x.result
}
let block
const measure=async(name,task)=>{
 const t=performance.now()
 let entry={name}
 try{
  entry.result=await task()
  return entry.result
 }catch(e){
  entry.error=e.revert?'EVM revert':'unavailable or invalid response'
  if(e.code!=null&&Number.isInteger(e.code))entry.code=e.code
  if(e.selector)entry.selector=e.selector
  throw e
 }finally{
  entry.ms=+(performance.now()-t).toFixed(1)
  output.measurements.push(entry)
  record()
 }
}
const call=async(to,sig,args=[],from)=>{
 const functionName=sig.split('(')[0]
 const abi=parseAbi(['function '+sig])
 const data=encodeFunctionData({functionName,abi,args})
 const raw=await rpc('eth_call',[{to,data,...(from?{from}:{})},block])
 return decodeFunctionResult({abi,functionName,data:raw})
}
async function fingerprint(alias,addr){
 const result=await measure(alias+' bytecode',async()=>{
  const code=await rpc('eth_getCode',[addr,block])
  return code==='0x'?null:keccak256(code)
 })
 const saved=previous.records.find(x=>x.label.toLowerCase()===('codeHash '+addr).toLowerCase())
 if(saved)assert.equal(result,saved.result)
 return result
}
async function proxy(alias,addr){
 assert(await fingerprint(alias,addr))
 const impl=await measure(alias+' EIP-1967 implementation',async()=>getAddress('0x'+(await rpc('eth_getStorageAt',[addr,'0x360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc',block])).slice(-40)))
 assert.notEqual(impl,zeroAddress)
 assert(await fingerprint(alias+' implementation',impl))
 return impl
}
async function run(){
 assert.equal(await rpc('eth_chainId'),'0x61')
 const wanted=process.argv[3]||'latest'
 assert(wanted==='latest'||/^[0-9]{1,11}$/.test(wanted))
 const b=await rpc('eth_getBlockByNumber',[wanted==='latest'?wanted:toHex(BigInt(wanted)),false])
 block=b.number
 output.blockNumber=Number(BigInt(block))
 output.blockHash=b.hash
 output.blockTimestamp=new Date(Number(BigInt(b.timestamp))*1000).toISOString()
 output.referenceBlock=previous.blockNumber
 if(process.argv[4])assert.equal(b.hash,process.argv[4])
 await checks()
 assert.equal((await rpc('eth_getBlockByNumber',[block,false])).hash,output.blockHash)
 output.frozenBlockRechecked=true
 output.status='verified in the stated read-only scope'
}
async function checks(){
 assert.equal(output.project,'paid-by-value')
 output.scope='BSC testnet. Registered FHEVM executor input checks using the preexisting synthetic SDK fixture. No input generation.'
 output.limitations.push('The from field in a simulation is a synthetic address parameter. It neither asserts control of an account nor creates a contract.','Input verification does not transfer value, close an invoice round or decrypt an output.')
 const executor='0x24f6bBCd97E2FE90E43cb9C32B89A9828d8Ece08'
 output.contracts={executor,token:previous.token,acl:previous.acl}
 await proxy('FHEVM executor',executor)
 await proxy('wrapper',previous.token)
 await proxy('ACL',previous.acl)
 const fixture=name=>{
  const f='fixtures/'+name+'.json'
  assert.equal(digest(join(root,f)),manifest.sha256[f])
  return readJSON(f)
 }
 const {inputProof,handle}=fixture('challenge')
 const {account:buyer,contractAddress:book}=readJSON('evidence/public/round.json')
 assert.equal(book,manifest.localBook)
 assert.equal(await fingerprint('local-only book',book),null)
 const check=(h,sender,proof,target=book)=>call(executor,'verifyInput(bytes32,address,bytes,uint8) returns (bytes32)',[h,sender,proof,5],target)
 output.fixtureHashes=Object.fromEntries(['challenge','round'].map(n=>[n,manifest.sha256['fixtures/'+n+'.json']]))
 const single=await measure('one-receipt input handle',()=>check(handle,buyer,inputProof))
 assert.equal(single,handle)
 const [bundles]=decodeAbiParameters(parseAbiParameters('(bytes32[],bytes)[]'),fixture('round').vectors)
 assert.deepEqual(bundles.map(b=>b[0].length),[20,4,3,3])
 let matches=0
 for(const [i,[handles,proof]] of bundles.entries()){
  const user=i===0?buyer:toHex(0x411702+i-1,{size:20})
  for(const [j,h] of handles.entries()){
   const out=await measure('batch '+i+' input '+j,()=>check(h,user,proof))
   assert.equal(out,h)
   matches++
  }
 }
 output.roundInputsMatched=matches
 for(const [name,sender,target] of [['different synthetic submitting party',manifest.permissionCheck.outsiderDenied,book],['different synthetic target',buyer,manifest.permissionCheck.outsiderDenied]]){
   let reverted=false
   try{await measure(name,()=>check(handle,sender,inputProof,target))}
   catch(e){if(!e.revert||!e.selector)throw e;reverted=true}
   assert(reverted)
 }
 output.expectedReverts=2
 for(const [role,who] of [['designated reviewer',manifest.permissionCheck.reviewerAllowed],['unrelated wallet',manifest.permissionCheck.outsiderDenied]]){
  const ok=await measure('public ACL for fork result and '+role,()=>call(previous.acl,'isAllowed(bytes32,address) view returns (bool)',[manifest.permissionCheck.handle,who]))
  assert.equal(ok,false)
 }
 const op=await measure('public operator approval for local book',()=>call(previous.token,'isOperator(address,address) view returns (bool)',[buyer,book]))
 assert.equal(op,false)
}
run().catch(e=>{
 output.status=e.code==='ERR_ASSERTION'?'rejected — reference or expected behavior changed':'inconclusive — missing or unavailable evidence'
 output.atLine=e.stack?.match(/read-only\.mjs:(\d+)/)?.[1]
 process.exitCode=1
}).finally(()=>{
 output.finishedAt=new Date().toISOString()
 record()
 console.log(output.project,output.status,output.blockNumber,output.rpcCount,output.atLine||'')
})
