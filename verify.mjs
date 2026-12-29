import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const read=name=>readFileSync(new URL(name,import.meta.url),'utf8').replaceAll('\r','').trim()
const kit=JSON.parse(read('research.json'))
const {evaluations,differences,timeline,recovery}=kit
for(const [name,data] of Object.entries(kit)){
 const rows=Array.isArray(data)?data:[data]
 const csv=[Object.keys(rows[0]).join(','),...rows.map(row=>Object.values(row).map(v=>typeof v==='string'?'"'+v.replaceAll('"','""')+'"':v).join(','))].join('\n')
 assert.equal(csv,read(name+'.csv'))
}
let calls=0,eligible=0,paired=0,agree=0,total=0,bill=0
const report=evaluations.map(e=>{
 const {version,attempts,valid,input,output,reasoning,cacheRead,billedUSD}=e
 const tokens=input+output+reasoning+cacheRead
 const disputed=differences.filter(d=>d.version===version)
 assert.equal(disputed.length,e.paired-e.agree)
 assert(disputed.every(d=>d.claude!==d.codex))
 calls+=attempts;eligible+=valid;paired+=e.paired;agree+=e.agree;total+=tokens;bill+=Math.round(billedUSD*1e9)
 return {version,tokens,validity:valid/attempts,agreement:e.agree/e.paired,costPerValidUSD:billedUSD/valid,cacheShare:cacheRead/(input+cacheRead)}
})
assert.deepEqual([calls,eligible,paired,agree,total,bill],[36,23,152,133,357948,492809309])
assert.equal(recovery.completed+recovery.pending,recovery.defined)
const minutes=s=>60*Number(s.slice(0,2))+Number(s.slice(3))
assert.equal(minutes(timeline[10].time)-minutes(timeline[0].time),87)
console.table(report)
console.log({calls,eligible,paired,agree,total,billedUSD:bill/1e9})
console.log('All cross-checks passed. These checks confirm arithmetic and file consistency only.')