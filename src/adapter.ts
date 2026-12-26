// Kept outside the replay bundle. Instantiate a fresh client for each wallet session.
import type {ZamaSDK} from '@zama-fhe/sdk'
import {bscTestnet} from '@zama-fhe/sdk/chains'
import type {Address,Hex} from 'viem'
type Context={account:Address,contract:Address,chainId:number}
export class Session {
 private closed=false
 constructor(private sdk:ZamaSDK,private context:Context){
  if(context.chainId!==bscTestnet.id)throw Error('Unsupported chain')
 }
 close(){this.closed=true}
 private active(){if(this.closed)throw Error('Wallet session changed')}
 async input(value:bigint){
  this.active()
  if(value<0n||value>10n**12n)throw RangeError('Amount outside policy')
  const {account,contract}=this.context
  const {encryptedValues,inputProof}=await this.sdk.encrypt({values:[{type:'euint64',value}],contractAddress:contract,userAddress:account})
  this.active()
  if(encryptedValues.length!==1||inputProof==='0x')throw Error('Input proof missing')
  return {handle:encryptedValues[0],inputProof}
 }
 async read(handle:Hex,allowed:(h:Hex,a:Address)=>Promise<boolean>){
  this.active()
  const {account,contract}=this.context
  if(!/^0x[0-9a-f]{64}$/i.test(handle)||BigInt(handle)===0n)throw Error('Invalid handle')
  const [contractOk,userOk]=await Promise.all([allowed(handle,contract),allowed(handle,account)])
  this.active()
  if(!contractOk)throw Error('Missing contract permission')
  if(!userOk)return {status:'denied at ACL precheck'} as const
  const values=await this.sdk.decryption.decryptValues([{encryptedValue:handle,contractAddress:contract}])
  this.active()
  const value=values[handle]
  // SDK 3.10 returns euint8 decisions as numbers and euint64 transfers as bigint.
  const valid = typeof value==='number' ? Number.isSafeInteger(value)&&value>=0&&value<=2
   : typeof value==='bigint'&&value>=0n&&value<=2n
  if(!valid)throw Error('Unexpected result')
  return {status:'decrypted',decision:Number(value)} as const
 }
}
