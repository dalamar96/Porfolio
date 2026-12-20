// Run from the repository root: node --test scripts/test-retrieval-lab.cjs
const {test}=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
const source=fs.readFileSync(path.join(__dirname,"../public/labs/retrieval.html"),"utf8");
const script=source.match(/<script id="retrieval-engine">([\s\S]*?)<\/script>/)[1];
const sandbox={module:{exports:{}}};
vm.runInNewContext(script,sandbox);
const {run,measure,scenarios}=sandbox.module.exports;
for(const scenario of scenarios) for(const k of [2,3,5,8]) test(scenario.id+" shortlist "+k,()=>{
  const {initial,reranked}=run(scenario.q,k);
  assert.equal(initial.map(d=>d.id).sort().join(","),reranked.map(d=>d.id).sort().join(","));
  assert(initial.length<=k);
  assert(initial.every(d=>d.cosine>0&&d.cosine<=1.000001));
  assert(reranked.every(d=>d.rerank>=0&&d.rerank<=1.000001));
  const before=measure(initial,scenario.relevant),after=measure(reranked,scenario.relevant);
  assert.equal(before.recall,after.recall);
  if(!scenario.relevant.length){assert.equal(initial.length,0);assert.equal(before.ndcg,null);}
  else for(const metric of Object.values(before).concat(Object.values(after))) assert(metric>=0&&metric<=1.000001);
});
test("reranking can improve or worsen the same candidates",()=>{
  const [paging,retry]=scenarios;
  for(const [s,direction] of [[paging,1],[retry,-1]]){
    const r=run(s.q,5);
    const delta=measure(r.reranked,s.relevant).ndcg-measure(r.initial,s.relevant).ndcg;
    assert.equal(Math.sign(delta),direction);
  }
});
