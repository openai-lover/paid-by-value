import fs from 'node:fs'
import {boundary,evaluate} from '../src/rules.ts'
const file=process.argv[2]||'fixtures/public.json'
function stop(status:'rejected'|'inconclusive',reason:string):never{
 console.error({status,reason});process.exit(status==='rejected'?1:2)
}
if(!fs.existsSync(file))stop('inconclusive','missing document')
let d
try{d=JSON.parse(fs.readFileSync(file,'utf8'))}catch{stop('rejected','malformed record')}
if(d?.environment!=='synthetic'||d?.policy!=='paid-by-value/v1')stop('rejected','unexpected environment or policy')
if(!Array.isArray(d.cases)||d.cases.length!==3)stop('inconclusive','expected three public records')
const ids=['count-low','one-short','exact']
for(const [i,row] of d.cases.entries()){
 if(!row||['id','full','partial','mask','decision','received'].some(key=>row[key]===undefined))stop('inconclusive','missing inputs')
 if(row.id!==ids[i]||row.mask!==[255,511,511][i]||row.partial!==[180,89,90][i])stop('rejected','case attribution mismatch')
 if(['received','full','decision'].some(key=>!Number.isSafeInteger(row[key])))stop('rejected','invalid integer')
 const out=evaluate(boundary(BigInt(row.partial),row.mask))
 if(out.received!==BigInt(row.received)||out.count!==row.full||out.decision!==row.decision)stop('rejected','arithmetic mismatch')
 console.log({status:'verified',scope:'public synthetic arithmetic',case:row.id,calculated:out})
}
console.log('Local arithmetic only. Run node scripts/check-live97.mjs to verify public receipts or npm run fork for the earlier fork.')
