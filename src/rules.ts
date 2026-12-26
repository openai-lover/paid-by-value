export type Line={vendor:number,due:bigint,received:bigint,agreed?:boolean,dispute?:boolean}
export function evaluate(lines:Line[]){
 const sum=new Map<number,bigint>(),slots=new Map<number,number>()
 let due=0n,received=0n,count=0,valid=lines.length===10
 for(const l of lines){
  valid=valid&&l.due>=1n&&l.due<=10n**12n&&l.received>=0n&&l.received<=l.due&&l.agreed!==false&&!l.dispute
  sum.set(l.vendor,(sum.get(l.vendor)??0n)+l.due)
  slots.set(l.vendor,(slots.get(l.vendor)??0)+1)
  due+=l.due;received+=l.received
  if(l.received===l.due)++count
 }
 valid=valid&&slots.size>=3&&Math.max(...slots.values())<=4&&[...sum.values()].every(x=>x*2n<=due)
 const criteria=count>=9&&received*10n>=due*9n
 return {count,due,received,decision:!valid?0:criteria?2:1,criteria}
}
export const example=(b:boolean)=>Array.from({length:10},(_,i)=>{
 const due=i===(b?8:9)?910n:10n
 return {vendor:i%3,due,received:i===9?0n:due}
})
export const boundary=(partial:bigint,mask=511)=>Array.from({length:10},(_,i)=>({vendor:i%3,due:i===9?190n:90n,received:i===9?partial:(mask>>i)&1?90n:0n}))
export const action=['Request better records','Discuss prepayment','Continue terms review']
export const label=['Review required','Below threshold','Criteria met']

// Keep obligations, supplier assignment, concentration and invoice count fixed.
// The one missed invoice belongs to supplier 0 in both counterfactuals.
export function identicalBook(missed:1|4):Line[]{
 return Array.from({length:10},(_,i)=>{
  const due=i===0?101n:i===9?99n:100n
  return {vendor:i%3,due,received:i+1===missed?0n:due}
 })
}
