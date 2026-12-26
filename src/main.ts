import '@fontsource/ibm-plex-sans/latin-400.css'
import '@fontsource/ibm-plex-sans/latin-500.css'
import '@fontsource/ibm-plex-sans/latin-600.css'
import '@fontsource/ibm-plex-mono/latin-500.css'
import './style.css'
import {player} from './player.ts'
import {action,label,evaluate,identicalBook,boundary} from './rules.ts'
import chain from '../evidence/public/chain.json'
import sdk from '../evidence/public/sdk.json'
import log from '../evidence/public/fork.txt?raw'
const at=(s:string)=>document.querySelector<HTMLElement>(s)!
const handle=log.match(/SDK round final handle: (0x[a-fA-F0-9]{64})/)?.[1]||''
const short=(value:string)=>value.slice(0,9)+'…'+value.slice(-6)
const good=handle.length===66&&log.includes('[PASS] test_sdkRound()')
document.title='Paid by Value · Supplier review'
at('main').innerHTML=`
<header><div class="brand"><svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true"><rect width="36" height="36" fill="currentColor" rx="7"/><path d="M7 11h22M7 18h13M7 25h10M21 25l3 3 6-9" fill="none" stroke="white" stroke-width="3"/></svg>Paid by Value</div><span>Supplier review</span><button data-verify-now>Check both rounds ↗</button><button data-evidence>Inspect evidence</button></header>
<div class="title"><h1>Would you offer the same terms?</h1><span id="kind"></span></div>
<section id="sheet" aria-live="polite"></section>
<nav id="transport" aria-label="Review controls"></nav>
<div class="explore"><b>Explore the decision</b><button data-book>Public invoices</button><button data-access>Access check</button><button data-limit>Change one unit</button></div>
<footer>For the next supplier’s terms review. Only registered invoices count. Addresses and timing can remain public.</footer>`
const evidence=`<h2 id="modal">What ran on the earlier fork?</h2>
<p>Local execution on BSC testnet state at block ${chain.blockNumber}. Test balances and amounts are synthetic. The earlier fork used a separate book. Check both rounds for the public deployment.</p>
<h3>1. Agree on ten invoices</h3>
<p>Three suppliers and one buyer submitted separate Zama SDK inputs. The contract matched their amounts before payment. Unpaid invoices stay in the denominator.</p>
<dl><dt>Official cUSDCMock</dt><dd><a href="https://testnet.bscscan.com/address/${chain.token}" target="_blank" rel="noreferrer">${chain.token}</a></dd>
<dt>SDK input proof</dt><dd>${sdk.proofBytes} bytes · ${(sdk.ms/1000).toFixed(2)} seconds · one separate sample</dd></dl>
<h3>2. Use the token’s actual return</h3>
<pre>actual = TOKEN.confidentialTransferFrom(buyer, vendor, cap)
valid = FHE.le(actual, cap)
received = FHE.select(valid, actual, FHE.asEuint64(0))</pre>
<p>Only confirmed returns up to the remaining balance add value. Code excerpt simplified. Thirty closing steps produced one encrypted result on the fork.</p>
<h3>3. Check access to the same handle</h3>
<code>${handle}</code>
<p>Contract and designated supplier allowed. Unrelated wallet excluded. This earlier fork tested permissions only.</p>
<details><summary>Reproduce the tests</summary><p>Run <code>npm run verify:case</code> for the public arithmetic and <code>npm run fork</code> with an archive RPC for encrypted execution.</p><pre>${log}</pre></details>`
function publicRows(reveal:boolean){
 return [false,true].map(b=>{
  const lines=identicalBook(b?4:1),out=evaluate(lines)
  const amount=Number(out.received)
  return `<article class="invoice"><div class="name"><b>Buyer ${b?'B':'A'}</b><strong>${out.count}<small> / 10</small></strong><span>paid in full</span></div>
  <div class="record"><div class="cells">${lines.map((line,i)=>`<div class="${!line.received?'unpaid':''} ${reveal&&!line.received?'big':''}"><span>${i+1}</span><b>${reveal?line.due:!line.received?'–':'✓'}</b></div>`).join('')}</div>
  <div class="track"><i style="width:${reveal?amount/10:0}%"></i></div></div>
  <div class="amount"><strong>${reveal?amount:'?'}</strong><span>${reveal?label[out.decision]:'Value paid'}</span></div></article>`
 }).join('')
}
function boundaryRows(){
 return `<div class="topic"><h2>One unit changes the decision.</h2><b>9 of 10 paid in full</b></div>
 <div class="duo">${[900,899].map(total=>{
  const out=evaluate(boundary(BigInt(total-810)))
  return `<article class="result ${total<900?'amber':''}"><b>Final receipt · ${total-810} of 190</b><div><strong>${out.received}</strong> / 1,000</div><h3>${label[out.decision]}</h3><p>${action[out.decision]}</p></article>`
 }).join('')}</div>
 <div class="note">Nine full invoices of 90 each. The last invoice adds value without raising the count.</div>`
}
function permissions(reveal:boolean){
 return `<div class="topic"><h2>One encrypted decision.</h2><b>10 invoices · 3 suppliers · cUSDCMock</b></div>
 <div class="handle">Final result <code>${good?handle:'Evidence pending'}</code></div>
 <div class="duo">${[true,false].map(a=>`<article class="role ${a?'':'amber'}"><b>${a?'Designated supplier':'Unrelated wallet'} &nbsp; <code>…${a?'411700':'411701'}</code></b>
 <h3>${good?(reveal?a?'Read permission granted':'Read permission denied':'Access check pending'):'Evidence pending'}</h3>
 <p>${reveal?'Same handle · '+short(handle):'Encrypted amounts stay inside the contract.'}</p></article>`).join('')}</div>
 <div class="note">Earlier fork · Access permissions only. Neither account gets a running total.</div>`
}
function render(n:number){
 at('[data-fault]').textContent='Test missing evidence'
 at('#kind').textContent=n===0||n===1||n===4?'Public example · synthetic':n<0?'Fault injection':'Earlier fork · BSC 97 · synthetic inputs'
 at('#sheet').innerHTML=n<0?`<div class="topic"><h2>Decryption evidence missing.</h2><b>Local failure test</b></div><article class="role amber"><h3>Decision unavailable</h3><p>A cancelled signature or a relayer timeout cannot prove permission was denied.</p><p>Check the existing result handle before retrying. Never repeat a payment.</p></article><div class="note">No decision is shown. The original fork record is unchanged.</div>`:n===4?boundaryRows():n>1?permissions(n>=3):`<div class="legend"><b>Invoices 1–10</b><span>Blue means paid on time. Amber means unpaid.</span></div>${publicRows(n===1)}<div class="note">${n===0?'One book of 1,000. Both paid nine invoices. Which buyer reached 90%?':'Same supplier, same book. Missing invoice 1 costs 101. Missing invoice 4 costs 100. The cutoff is 900.'}</div>`
}
const show=player('Compare payment records',[0,8,10,15,10],render,evidence)
at('[data-book]').onclick=()=>show(1)
at('[data-limit]').onclick=()=>show(4)
at('[data-access]').onclick=()=>show(5)

const lab=document.createElement('dialog')
lab.className='rpc'
lab.setAttribute('aria-label','Check both public books and the encrypted input')
lab.innerHTML='<button data-verify-close>Close ×</button><b>Zama · BSC testnet 97</b><div id="lab" aria-live="polite"></div><button data-repeat>Check again ↻</button>'
document.body.append(lab)
const retry=lab.querySelector<HTMLButtonElement>('[data-repeat]')!
lab.querySelector('button')!.onclick=()=>lab.close()
async function testnet(){
 if(retry.disabled)return
 if(at('[data-run]').textContent==='Pause')at('[data-run]').click()
 const report=at('#lab')
 retry.disabled=true
 report.innerHTML='<h2>Checking two books and their access rules…</h2><p>Reading BSC 97 via PublicNode. No wallet needed.</p>'
 if(!lab.open)lab.showModal()

 try{
  const {checkInput}=await import('./executor.ts')
  const r=await checkInput(fetch,'pair')
  if(!r.pair)throw Error('Two rounds required')
  report.innerHTML=`<div data-verify-result data-state="measured">
  <h2>Two books. One unit apart.</h2>
  <p>9 of 10 paid in each trial · Synthetic invoices · 90% required</p>
  <div class="scores pair-scores">${r.pair.map(row=>`<div><span>Invoice ${row.missed} unpaid</span>
    <b><strong>${row.amount}</strong> / 1,000</b>
    <b>${row.verdict===2?'Criteria met':'Below threshold'} · ${row.verdict}</b>
    <a href="https://testnet.bscscan.com/address/${row.book}" target="_blank" rel="noreferrer">Book ↗</a>
    <a href="https://testnet.bscscan.com/tx/${row.closing}" target="_blank" rel="noreferrer">Final event ↗</a></div>`).join('')}</div>
  <p>Signed SDK observations · Buyer read the amounts. The reviewer read each verdict. Public RPC does not expose these values.</p>
  <div class="rpc-row">Live checks · Both books <strong>30 / 30 closed</strong></div>
  <div class="rpc-row">Code, roster and final handles <strong>Matched</strong></div>
  <div class="rpc-row">Decision access <strong>Reviewer yes · Buyer no</strong></div>
  <div class="rpc-row">Changed sender or target <strong>Both rejected</strong></div>
  <small><a target="_blank" rel="noreferrer" href="https://testnet.bscscan.com/block/${r.block}">Block ${r.block} ↗</a> · Hash rechecked · ${r.ms} ms · Read only</small></div>`
 }catch{
  report.innerHTML='<div data-verify-result data-state="inconclusive"><h2>Testnet check inconclusive.</h2><p>One or more public checks failed. No recorded result was substituted.</p></div>'
 }finally{retry.disabled=false}
}
at('[data-verify-now]').onclick=testnet
retry.onclick=testnet
