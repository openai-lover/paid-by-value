// Read-only. No wallet, credentials, local node or private decryption required.
import {readFileSync} from 'node:fs'
import {createPublicClient, http, keccak256, parseAbi, parseEventLogs, isAddressEqual} from 'viem'
import {bscTestnet} from 'viem/chains'
import {strict as assert} from 'node:assert'
import {createHash} from 'node:crypto'

const hash=createHash('sha256').update(readFileSync(new URL('../contracts/PaidByValue.sol',import.meta.url))).digest('hex')

const c=createPublicClient({chain:bscTestnet,transport:http('https://bsc-testnet-rpc.publicnode.com')})
assert.equal(await c.getChainId(),97)
const head=await c.getBlock({blockTag:'latest'})
const blockNumber=head.number
const seen=new Set()
for(const [dir,count,omitted] of [['live97',68,3],['live97-899',67,0]]){
const r=JSON.parse(readFileSync(new URL('../evidence/'+dir+'/round.json', import.meta.url)))
assert.equal(hash,r.sourceSha256)
assert.deepEqual(r.transactions.filter(x=>x.action==='pay').map(x=>x.slot),Array.from({length:10},(_,i)=>i).filter(i=>i!==omitted))
for(const row of r.transactions)seen.add(row.hash)
for(const [address,expected] of [[r.registry,r.registryCode],[r.book,r.bookCode]])assert.equal(keccak256(await c.getCode({address,blockNumber})),expected)
const abi=parseAbi(['function rosterHash() view returns (bytes32)','function phase() view returns (uint8)','function closeIndex() view returns (uint8)','function decision() view returns (bytes32)','function isAllowed(bytes32,address) view returns(bool)','function isOperator(address,address) view returns(bool)','event Received(uint8 indexed slot,bytes32 indexed nonce)','event ConfidentialTransfer(address indexed from,address indexed to,bytes32 indexed amount)','event Completed(bytes32 indexed handle)'])
const at=(address,functionName,args=[])=>c.readContract({address,abi,functionName,args,blockNumber})
for(const [key,value] of Object.entries({rosterHash:r.rosterHash,phase:4,closeIndex:30,decision:r.completed.handle}))assert.equal(await at(r.book,key),value)
assert.equal(await at(r.token,'isOperator',[r.buyer,r.book]),false)
for(const a of [r.book,r.reviewer,r.buyer,...r.vendors])assert.equal(await at(r.acl.address,'isAllowed',[r.completed.handle,a]),a===r.book||a===r.reviewer)
assert.equal(new Set(r.transactions.map(x=>x.hash)).size,count)
let payments=0,completed=0
for(const entry of r.transactions){
 const receipt=await c.getTransactionReceipt({hash:entry.hash})
 assert.equal(receipt.status,'success')
 assert.equal(receipt.blockHash,entry.blockHash)
 assert.equal(receipt.blockNumber,BigInt(entry.block))
 assert.equal(receipt.gasUsed,BigInt(entry.gasUsed))
 const events=(address,eventName)=>parseEventLogs({abi,eventName,strict:true,logs:receipt.logs.filter(l=>isAddressEqual(l.address,address))})
 if(entry.action==='pay'){
  assert.equal(events(r.book,'Received')[0].args.slot,entry.slot)
  const rows=events(r.token,'ConfidentialTransfer').filter(e=>isAddressEqual(e.args.from,r.buyer)&&isAddressEqual(e.args.to,r.vendors[entry.slot%3]))
  assert.equal(rows.length,1)
  assert.equal(rows[0].args.amount,entry.encryptedTransferHandle)
  payments++
 }
 if(entry.hash===r.completed.hash){
  assert.equal(events(r.book,'Completed')[0].args.handle,r.completed.handle)
  completed++
 }
}
assert.equal(payments,9)
assert.equal(completed,1)
assert.equal((await c.getBlock({blockNumber})).hash,head.hash)
console.log(dir,r.book,payments,'payments matched',count,'receipts')
}
assert.equal(seen.size,135)
console.log('BSC 97',String(blockNumber),'135 distinct receipts, 18 payments, both handles and ACLs verified. Plaintext reads are separate.')
