import {encodeFunctionData,parseAbi,keccak256,toHex,type Hex} from 'viem'
import rows from './observations.json'
const abi=parseAbi(['function rosterHash() view returns (bytes32)','function phase() view returns (uint8)','function closeIndex() view returns (uint8)','function decision() view returns (bytes32)','function isAllowed(bytes32,address) view returns(bool)'])
type Ask=(method:'eth_getCode'|'eth_call',params:unknown[])=>Promise<unknown>
export function validatePair(rowsToCheck:typeof rows){
 if(rowsToCheck.length!==2||rowsToCheck[0].book===rowsToCheck[1].book||rowsToCheck[0].decision===rowsToCheck[1].decision)throw Error('Two distinct rounds required')
 for(const [i,x] of rowsToCheck.entries()){
  if(x.amount!==899+i||x.verdict!==1+i||x.missed!==[1,4][i]||x.reviewer===x.buyer||
     x.buyer!==rowsToCheck[0].buyer||x.reviewer!==rowsToCheck[0].reviewer||
     ![x.book,x.reviewer,x.buyer,x.acl].every(s=>/^0x[a-f\d]{40}$/i.test(s))||
     ![x.code,x.roster,x.decision,x.closing].every(s=>/^0x[a-f\d]{64}$/i.test(s)&&BigInt(s)>0n))
     throw Error('Observation mismatch')
 }
}
export async function inspectPair(block:Hex,ask:Ask){
 validatePair(rows)
 if(rows.some(r=>BigInt(block)<BigInt(r.block)))throw Error('Block predates closing')
 for(const row of rows){
  const get=(functionName:'rosterHash'|'phase'|'closeIndex'|'decision')=>ask('eth_call',[{to:row.book,data:encodeFunctionData({abi,functionName})},block])
  const allowed=(addr:string)=>ask('eth_call',[{to:row.acl,data:encodeFunctionData({abi,functionName:'isAllowed',args:[row.decision as Hex,addr as Hex]})},block])
  const [runtime,roster,phase,steps,decision]=await Promise.all([ask('eth_getCode',[row.book,block]),get('rosterHash'),get('phase'),get('closeIndex'),get('decision')])
  if(typeof runtime!=='string'||!/^0x([0-9a-f]{2})+$/i.test(runtime)||keccak256(runtime as Hex)!==row.code||
    roster!==row.roster||phase!==toHex(4,{size:32})||steps!==toHex(30,{size:32})||decision!==row.decision)throw Error('Unconfirmed final state')
  const [reader,buyer]=await Promise.all([allowed(row.reviewer),allowed(row.buyer)])
  if(reader!==toHex(1,{size:32})||buyer!==toHex(0,{size:32}))throw Error('Unconfirmed access')
 }
 return rows
}
