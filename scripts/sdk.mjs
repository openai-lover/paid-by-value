// Standalone synthetic challenge. No wallet access, broadcasts or signing.
import {ZamaSDK} from '@zama-fhe/sdk'
import {node} from '@zama-fhe/sdk/node'
import {bscTestnet} from '@zama-fhe/sdk/chains'
import {createConfig} from '@zama-fhe/sdk/viem'
import {createPublicClient,createWalletClient,http,getContractAddress,toHex} from 'viem'
import {bscTestnet as chain} from 'viem/chains'
import {writeFileSync} from 'node:fs'
const network=process.env.BSC_TESTNET_RPC_URL||'https://bsc-testnet-rpc.publicnode.com'
const account=toHex(0x41aa001n,{size:20}), contractAddress=getContractAddress({from:account,nonce:0n})
const cfg={chain,transport:http(network,{retryCount:0})}
const publicClient=createPublicClient(cfg)
if(await publicClient.getChainId()!==97)throw Error('Unexpected chain')
const walletClient=createWalletClient({...cfg,account})
const sdk=new ZamaSDK(createConfig({chains:[{...bscTestnet,network}],publicClient,walletClient,relayers:{97:node()}}))
const t=performance.now(),stats={at:new Date().toISOString(),chainId:97,account,contractAddress,kind:'Synthetic challenge on the public SDK. No contract broadcast.'}
try{
 const {inputProof,encryptedValues}=await sdk.encrypt({values:[{type:'euint64',value:125n}],contractAddress,userAddress:account})
 stats.ms=Math.round(performance.now()-t)
 stats.proofBytes=(inputProof.length-2)/2
 stats.handles=encryptedValues.length
 if(stats.proofBytes>0&&stats.handles===1)writeFileSync('fixtures/challenge.json',JSON.stringify({inputProof,handle:encryptedValues[0]}))
}catch(e){
 stats.ms=Math.round(performance.now()-t)
 stats.error=e.name
 console.error(e.message.slice(0,260))
 process.exitCode=1
}
console.log(stats)
writeFileSync('evidence/public/sdk.json',JSON.stringify(stats,null,2))
process.exit(process.exitCode||0)
