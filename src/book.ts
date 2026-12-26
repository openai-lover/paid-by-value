import {encodeFunctionData,keccak256,parseAbi,zeroHash,type Hex} from 'viem'

// BSC 97 deployment and the last of twenty confirmed enrollment receipts.
export const book='0x4E8222455607653ffAca8deDdA8b8a8379cb33e1'
export const bookUrl='https://testnet.bscscan.com/address/'+book
export const lastAgreement='https://testnet.bscscan.com/tx/0x26bbd80ae883f86ac041125979f4754ca6494b1ff0eaf95051feac6a8f3ebc94'
export const codeHash='0x51bbf61ec0c086f3723066ab3f4e20b4886303662ae7c77104113b00fdfd9fb8'
export const rosterHash='0xc4fcfbb33b8336cbb5b29fd30445f78de5598195adab6da465d009da38e9a7e9'
const phases=['Enroll','Locked','Paying','Closing','Finalized']
const abi=parseAbi([
 'function rosterHash() view returns (bytes32)',
 'function phase() view returns (uint8)',
 'function closeIndex() view returns (uint8)',
 'function decision() view returns (bytes32)'
])
export function decodeState(roster:string,phaseWord:string,stepWord:string,decision:string){
 if(![roster,phaseWord,stepWord,decision].every(w=>typeof w==='string'&&/^0x[0-9a-f]{64}$/i.test(w))||
    roster.toLowerCase()!==rosterHash)throw Error('Unverified book state')
 const phase=Number(BigInt(phaseWord)),step=Number(BigInt(stepWord))
 if(!phases[phase]||step>30||(phase<3&&step!==0)||(phase===3&&(step===0||step>=30))||
   (phase===4)!==(step===30)||(phase===4)!==(decision.toLowerCase()!==zeroHash))
   throw Error('Inconsistent closing state')
 return {phase:phases[phase],step,decision:phase===4?decision:null}
}
export async function inspectBook(block:Hex,request:(method:'eth_getCode'|'eth_call',params:unknown[])=>Promise<unknown>){
 if(BigInt(block)<150672155n)throw Error('Block before enrollment')
 async function query(functionName:'rosterHash'|'phase'|'closeIndex'|'decision'){
  const data=encodeFunctionData({abi,functionName})
  const output=await request('eth_call',[{to:book,data},block])
  if(typeof output!=='string')throw Error('Missing getter')
  return output
 }
 const [code,roster,phase,index,decision]=await Promise.all([
  request('eth_getCode',[book,block]),query('rosterHash'),query('phase'),query('closeIndex'),query('decision')])
 if(typeof code!=='string'||!/^0x(?:[a-f0-9]{2})+$/i.test(code)||keccak256(code as Hex)!==codeHash)
  throw Error('Different runtime')
 return {...decodeState(roster,phase,index,decision),codeHash,rosterHash}
}
