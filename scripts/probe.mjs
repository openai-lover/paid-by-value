import {createPublicClient,http,parseAbi,keccak256,zeroAddress} from "viem";
import {bscTestnet} from "viem/chains";
import {writeFileSync} from "node:fs";
import assert from "node:assert/strict";
const client=createPublicClient({chain:bscTestnet,transport:http(process.env.BSC_TESTNET_RPC_URL||'https://bsc-testnet-rpc.publicnode.com',{retryCount:1,timeout:10000})});
const observedAt=new Date().toISOString(), chainId=await client.getChainId()
assert.equal(chainId,97)
const {number:blockNumber,hash}=await client.getBlock({blockTag:'latest'})
const records=[], data={observedAt,chainId,blockNumber,hash,kind:'BSC testnet read only',records};
async function tx(label,request){
 const started=performance.now()
 try {
  const result=await request();
  records.push({label,result,elapsedMs:+(performance.now()-started).toFixed(1)})
  return result
 } catch(e) {
  records.push({label,error:e.name,elapsedMs:+(performance.now()-started).toFixed(1)})
 }
}
async function code(address){
 return tx('codeHash '+address,async()=>keccak256(await client.getCode({address,blockNumber})))
}
const read=(address,sig,args=[])=>tx(sig,()=>client.readContract({address,abi:parseAbi(['function '+sig]),functionName:sig.split('(')[0],args,blockNumber}))
const proxyAddress=(address)=>tx('EIP1967 implementation slot '+address,()=>client.getStorageAt({address,slot:'0x360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc',blockNumber}))
import {bscTestnet as fhe} from '@zama-fhe/sdk/chains'
const token='0xbD875FBC6048461f703691793049Da082CeF9e78',hcu='0x7bDfa66E82659de3e47C6bc69E97B82f7142441E'
assert.equal(fhe.id,chainId)
data.token=token;data.hcu=hcu;data.acl=fhe.aclContractAddress;data.kms=fhe.kmsContractAddress
for (const addr of [token,hcu,data.acl,data.kms,fhe.registryAddress,fhe.inputVerifierContractAddress,'0x24f6bBCd97E2FE90E43cb9C32B89A9828d8Ece08'])await code(addr)
const slot=await proxyAddress(token)
if(BigInt(slot||'0'))await code('0x'+slot.slice(-40))
for(const sig of ['name() view returns (string)','symbol() view returns (string)','decimals() view returns (uint8)','rate() view returns (uint256)'])await read(token,sig)
const underlying=data.underlying=await read(token,'underlying() view returns (address)')
if(underlying)await read(underlying,'decimals() view returns (uint8)')
for(const f of ['getMaxHCUPerTx','getMaxHCUDepthPerTx','getGlobalHCUCapPerBlock'])await read(hcu,f+'() view returns (uint256)')
await read(hcu,'getBlockMeter() view returns (uint256,uint256)')
assert.equal((await client.getBlock({blockNumber})).hash,hash)
const json=JSON.stringify(data,(_,v)=>typeof v==='bigint'?v.toString():v,2)
writeFileSync('evidence/public/chain.json',json+'\n')
console.log(json)
