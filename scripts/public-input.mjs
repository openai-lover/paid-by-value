// node --import tsx scripts/public-input.mjs
// Same six public RPC reads as the on-demand browser check. Never writes a file.
import {checkInput} from '../src/executor.ts'
const started=new Date().toISOString()
const calls=[]
try{
 const output=await checkInput(async (endpoint,options)=>{
  const request=JSON.parse(options.body)
  const response=await fetch(endpoint,options)
  const reply=await response.clone().json()
  calls.push({
    id:request.id,method:request.method,
    ...(request.method==='eth_call'?{
      executor:request.params[0].to,simulatedCaller:request.params[0].from,
      block:request.params[1],selector:request.params[0].data.slice(0,10),
      result:reply.result??null,revertSelector:reply.error?.data?.slice(0,10)??null
    }:request.method==='eth_chainId'?{chain:reply.result}:{hash:reply.result?.hash})
  })
  return response
 })
 console.log(JSON.stringify({started,scope:'Unsigned Zama input binding only. Public synthetic sample. No invoice decision or transaction.',calls,...output},null,2))
}catch{
 console.error('Public input verification inconclusive.')
 process.exitCode=2
}
