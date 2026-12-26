import {inspectBook} from './book.ts'
import {encodeFunctionData,parseAbi,type Hex} from 'viem'
import fixture from '../fixtures/challenge.json'
import round from '../evidence/public/round.json'
import record from '../evidence/public/manifest.json'

const endpoint='https://bsc-testnet-rpc.publicnode.com'
const executor='0x24f6bBCd97E2FE90E43cb9C32B89A9828d8Ece08'
const outsider=record.permissionCheck.outsiderDenied
const abi=parseAbi(['function verifyInput(bytes32,address,bytes,uint8) returns (bytes32)'])
export const sample=fixture.handle
export async function checkInput(send:typeof fetch=fetch,withBook:boolean|'pair'=false){
 const start=performance.now()
 const timeout=AbortSignal.timeout(11500)
 let seq=0
 async function request(method:'eth_chainId'|'eth_getBlockByNumber'|'eth_call'|'eth_getCode',params:unknown[],negative=false){
   const id=++seq
   const response=await send(endpoint,{
     method:'POST',headers:{'content-type':'application/json'},credentials:'omit',referrerPolicy:'no-referrer',
     signal:timeout,redirect:'error',cache:'no-store',body:JSON.stringify({id,method,jsonrpc:'2.0',params})
   })
   if(!response.ok)throw Error('Unavailable node')
   const payload=await response.json()
   if(payload?.jsonrpc!=='2.0'||payload.id!==id)throw Error('Unexpected reply')
   if(negative){
     if(!payload.result&&/execution reverted/i.test(payload.error?.message||'')&&
        /^0xbf18af43([a-f0-9]{2})*$/i.test(payload.error?.data||''))return 'reverted'
     throw Error('Unexpected control')
   }
   if(payload.error||payload.result==null)throw Error('Missing result')
   return payload.result
 }
 if(await request('eth_chainId',[])!=='0x61')throw Error('Wrong network')
 const block=await request('eth_getBlockByNumber',['latest',false])
 if(!/^0x[0-9a-f]{1,12}$/i.test(block.number)||!/^0x[0-9a-f]{64}$/i.test(block.hash))throw Error('Missing block')
 async function verify(user:string,from:string,negative=false){
   const data=encodeFunctionData({abi,functionName:'verifyInput',args:[sample as Hex,user as Hex,fixture.inputProof as Hex,5]})
   return request('eth_call',[{to:executor,from,data},block.number],negative)
 }
 const {account,contractAddress}=round
 const result=await verify(account,contractAddress)
 if(result!==sample)throw Error('Unexpected handle')
 await verify(outsider,contractAddress,true)
 await verify(account,outsider,true)
 const pair=withBook==='pair'?await (await import('./pair.ts')).inspectPair(block.number as Hex,request):null
 const book=withBook===true?await inspectBook(block.number as Hex,request).catch(()=>null):null
 const end=await request('eth_getBlockByNumber',[block.number,false])
 if(end.hash!==block.hash||end.number!==block.number)throw Error('Inconsistent block')
 return {pair,book,block:Number(BigInt(block.number)),hash:block.hash as Hex,handle:sample,ms:Math.round(performance.now()-start)}
}
