import {test} from 'node:test'
import assert from 'node:assert/strict'
import type {ZamaSDK} from '@zama-fhe/sdk'
import {Session} from '../src/adapter.ts'
const context={account:'0x1234',contract:'0x9876',chainId:97} as const
const handle='0x1111111111111111111111111111111111111111111111111111111111111111'
function session(decryptValues:()=>Promise<object>){
 return new Session({decryption:{decryptValues}} as unknown as ZamaSDK,context)
}
test('synthetic SDK transport distinguishes ACL failure, cancellation and stale wallet response',async()=>{
 const s=session(async()=>{throw Error('cancelled')})
 assert.deepEqual(await s.read(handle,async(_,who)=>who===context.contract),{status:'denied at ACL precheck'})
 await assert.rejects(s.read(handle,async()=>true),/cancelled/)
 const stale=session(async()=>({[handle]:2n}))
 const response=stale.read(handle,async()=>true);stale.close()
 await assert.rejects(response,/session changed/)
 assert.throws(()=>new Session({} as ZamaSDK,{...context,chainId:56}))
})
test('euint8 decisions accept bounded SDK integers and never coerce unexpected responses',async()=>{
 for(const value of [0,1,2,0n,1n,2n]){
  const reader=session(async()=>({[handle]:value}))
  assert.deepEqual(await reader.read(handle,async()=>true),{status:'decrypted',decision:Number(value)})
 }
 for(const value of [false,null,undefined,'2',-1,3,3n,NaN,1.5,Infinity]){
  const reader=session(async()=>({[handle]:value}))
  await assert.rejects(reader.read(handle,async()=>true),/Unexpected result/)
 }
})
