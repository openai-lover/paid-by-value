import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {createRequire} from 'node:module'
import {resolve,join} from 'node:path'
import {fileURLToPath} from 'node:url'
import assert from 'node:assert/strict'

const here=fileURLToPath(new URL('.',import.meta.url))
const root=resolve(process.argv[2]||'.')
const digest=path=>createHash('sha256').update(readFileSync(path)).digest('hex')
const json=path=>JSON.parse(readFileSync(path,'utf8'))
const record=()=>json(process.argv[3]||join(here,'observed.json'))
const expected=()=>json(join(root,'evidence/public/manifest.json'))
const local=jsonPath=>json(join(root,jsonPath))
function assess(d){
 assert.equal(d.project,local('package.json').name)
 assert.equal(d.chainId,97)
 assert.equal(d.scriptSha256,digest(join(here,'read-only.mjs')))
 assert.equal(d.frozenBlockRechecked,true)
 assert.equal(d.rpc,'https://bsc-testnet-rpc.publicnode.com')
 assert.equal(d.rpcCount,d.measurements.length+3)
 assert.equal(String(d.referenceBlock),expected().block)
 assert(Date.parse(d.finishedAt)>Date.parse(d.startedAt))
 assert.equal(d.status,'verified in the stated read-only scope')
 assert.match(d.blockHash,/^0x[0-9a-f]{64}$/)
 assert.equal(new Set(d.measurements.map(m=>m.name)).size,d.measurements.length)
 for(const m of d.measurements)assert(Number.isFinite(m.ms)&&m.ms>=0)
 const entry=name=>{const e=d.measurements.find(m=>m.name===name);assert(e);return e}
 const value=name=>{const row=entry(name);assert.equal(row.error,undefined);return row.result}
 // Bind the recorded observations to their historical on-chain implementations.
 const codeIdentity={
  "FHEVM executor bytecode": "0x864cc9ad53b338b82da1f7cab85ab0b3d5c8861acb422b6fec63cf36234f36a6",
  "FHEVM executor EIP-1967 implementation": "0xe2A3b0d4B711972AF0bDf7C922843c6Bb85Ac784",
  "FHEVM executor implementation bytecode": "0x8cf7996c5ea0514849153aa1ba886ef9a781fc5becb92415165760c589d6ca66",
  "wrapper bytecode": "0x4dd1ec8423d73471628d29a7581964d9133e1b2ba7922f242d2a7466fc61af83",
  "wrapper EIP-1967 implementation": "0xc2200ccdB8900A7678F0223528536332c2496795",
  "wrapper implementation bytecode": "0x6d98842582269352d60edda8eb3537701b4efbbfcbbab4b4081e454d0a1908be",
  "ACL bytecode": "0x864cc9ad53b338b82da1f7cab85ab0b3d5c8861acb422b6fec63cf36234f36a6",
  "ACL EIP-1967 implementation": "0x6F0148BFe0c2591cbA9B2A4629CB478821Ee9165",
  "ACL implementation bytecode": "0x9353f86620bc1dc0a51bd0b9313d11646eca941da54c13628ccef4a751691559"
}
 for(const [name,result] of Object.entries(codeIdentity))assert.equal(value(name),result)
 assert.equal(d.project,'paid-by-value')
 assert.equal(d.blockNumber,150524499)
 assert.equal(d.blockHash,'0x9e88d112cad4b2a79ddb2dcd633f1f31912f6b1e1f8e4fbb7b6e88907bb9f229')
 assert.equal(d.contracts.executor,'0x24f6bBCd97E2FE90E43cb9C32B89A9828d8Ece08')
 assert.equal(d.measurements.length,46)
 const manifest=expected()
 const prior=local('evidence/public/chain.json')
 assert.equal(d.contracts.acl,prior.acl)
 assert.equal(d.contracts.token,prior.token)
 assert.equal(d.expectedReverts,2)
 for(const n of ['challenge','round']){
  const fn='fixtures/'+n+'.json'
  assert.equal(d.fixtureHashes[n],digest(join(root,fn)))
  assert.equal(d.fixtureHashes[n],manifest.sha256[fn])
 }
 const require=createRequire(join(root,'package.json'))
 const {decodeAbiParameters,parseAbiParameters}=require('viem')
 const [bundles]=decodeAbiParameters(parseAbiParameters('(bytes32[],bytes)[]'),local('fixtures/round.json').vectors)
 assert.deepEqual(bundles.map(b=>b[0].length),[20,4,3,3])
 assert.equal(value('one-receipt input handle'),local('fixtures/challenge.json').handle)
 for(const [i,[handles]] of bundles.entries())for(const [j,h] of handles.entries())assert.equal(value('batch '+i+' input '+j),h)
 for(const label of ['different synthetic submitting party','different synthetic target']){
  const e=entry(label)
  assert.equal(e.error,'EVM revert')
  assert.equal(e.code,3)
  assert.equal(e.selector,'0xbf18af43')
  assert(!('result' in e))
 }
 for(const role of ['designated reviewer','unrelated wallet'])assert.equal(value('public ACL for fork result and '+role),false)
 assert.equal(value('public operator approval for local book'),false)
 assert.equal(value('local-only book bytecode'),null)
 assert.equal(d.roundInputsMatched,30)
 return '31 synthetic SDK handles matched. Two expected EVM reverts. Public ACL for both roles was false.'
}
try{
 const summary=assess(record())
 console.log('verified — stored evidence consistency only.',summary)
}catch(e){
 const missing=['ENOENT','MODULE_NOT_FOUND'].includes(e.code)
 console.error(missing?'inconclusive — missing evidence or dependency':'rejected — stored result differs from the reference')
 process.exitCode=missing?2:1
}
