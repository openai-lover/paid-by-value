// Explicitly synthetic. Public test addresses. This program has no private keys.
import {ZamaSDK} from '@zama-fhe/sdk'
import {node} from '@zama-fhe/sdk/node'
import {bscTestnet} from '@zama-fhe/sdk/chains'
import {createConfig} from '@zama-fhe/sdk/viem'
import {createPublicClient,createWalletClient,http,getContractAddress,toHex,encodeAbiParameters,parseAbiParameters} from 'viem'
import {bscTestnet as chain} from 'viem/chains'
import {writeFileSync} from 'node:fs'
const network=process.env.BSC_TESTNET_RPC_URL||'https://bsc-testnet-rpc.publicnode.com'
const account=toHex(0x41aa001n,{size:20}), contractAddress=getContractAddress({from:account,nonce:0n})
const cfg={chain,transport:http(network,{retryCount:0})}
const publicClient=createPublicClient(cfg)
if(await publicClient.getChainId()!==97)throw Error('Unexpected chain')
const stats={at:new Date().toISOString(),chainId:97,account,contractAddress,kind:'Synthetic SDK input proofs for local fork only',ms:[]}
const due=Array.from({length:10},(_,i)=>BigInt(i+115))
const inputs=[]
try{
 for(let i=-1;i<3;i++){
  const userAddress=i===-1?account:toHex(0x411702+i,{size:20})
  const walletClient=createWalletClient({...cfg,account:userAddress})
  const sdk=new ZamaSDK(createConfig({chains:[{...bscTestnet,network}],publicClient,walletClient,relayers:{97:node()}}))
  const t=performance.now();
  const {inputProof,encryptedValues}=await sdk.encrypt({values:(i===-1?[...due,...due]:due.filter((_,j)=>j%3===i)).map(value=>({type:'euint64',value})),contractAddress,userAddress})
  stats.ms.push(Math.round(performance.now()-t))
  inputs.push([encryptedValues,inputProof])
 }
 const vectors=encodeAbiParameters(parseAbiParameters('(bytes32[],bytes)[]'),[inputs])
 writeFileSync('fixtures/round.json',JSON.stringify({vectors}))
}catch(e){
 stats.error=e.name
 console.error(e.message.slice(0,200))
 process.exitCode=1
}
console.log(stats)
writeFileSync('evidence/public/round.json',JSON.stringify(stats,null,2))
process.exit(process.exitCode||0)
