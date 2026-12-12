// Reproduction of the 13 Dec 2026 AI-assisted source checks.
// No credentials, Forge deployment, network calls or Jira writes.
import assert from 'node:assert/strict';
import test from 'node:test';
import { readFile } from 'node:fs/promises';
import { NexusGraph } from '../../src/core/graph/NexusGraph.js';
import { createAtlasPayGraph } from '../../src/core/scenarios/atlaspay.js';
import { discoverScenarios } from '../../src/core/scenarios/BlackSwan.js';
import { analyzeCascade } from '../../src/core/cascade/NexusCascade.js';
import { analyzeRisk } from '../../src/core/risk/NexusRisk.js';
import { buildJiraGraph } from '../../src/integrations/jira/JiraGraphAdapter.js';
import { simulate } from '../../src/core/simulation/NexusSim.js';
import { compareTimelines } from '../../src/core/simulation/Chronos.js';
import { optimizeRecovery } from '../../src/core/optimization/NexusOptimize.js';
import { verifyRecovery } from '../../src/core/verification/Axiom.js';

const g = createAtlasPayGraph();
const issue = (i, links = [], secs = 28800) => ({
  key: 'TEST-' + i, fields: { summary: 'Example ' + i, project: {key:'TEST'},
    issuetype: {name:'Task'}, issuelinks:links, timetracking:{remainingEstimateSeconds:secs} }
});
const link = key => ({type:{outward:'blocks',inward:'is blocked by'},outwardIssue:{key}});
test('01 AtlasPay topology', () => {
  assert.equal(g.toJSON().nodes.length, 7); assert.equal(g.toJSON().edges.length, 9);
});
test('02 AtlasPay scenario enumeration', () => {
  const x = discoverScenarios(g,2);
  assert.deepEqual([x.totalScenarios,x.singleFailures,x.pairedFailures],[28,7,21]);
});
test('03 Payment API cascade', () => {
  const x=analyzeCascade(g,['PAY-101']).metrics;
  assert.deepEqual([x.blastRadius,x.cascadeDepth],[5,3]);
});
test('04 Structural risk methodology', () => {
  const x=analyzeRisk(g);
  assert.deepEqual([x.components,x.dependencies,x.averageRisk,x.methodology.calibrated],[7,9,35.86,false]);
});
test('05 100 generated Jira-shaped items, no links (not private FAC data)', () => {
  const a=buildJiraGraph(Array.from({length:100},(_,i)=>issue(i+1)));
  const x=discoverScenarios(a.graph);
  assert.deepEqual([x.totalScenarios,x.worstCase.metrics.impactPercentage,a.omittedDependencies],[5050,2,0]);
});
test('06 Jira chain and estimate conversion including zero', () => {
  const a=buildJiraGraph([issue(1,[link('TEST-2')],57600),issue(2,[link('TEST-3')],0),issue(3)]);
  const m=analyzeCascade(a.graph,['TEST-1']).metrics;
  assert.deepEqual([m.totalImpacted,m.cascadeDepth],[3,2]);
  assert.deepEqual(a.graph.toJSON().nodes.map(n=>n.remainingEstimateDays),[2,0,1]);
});
test('07 External edge coverage', () => {
  assert.equal(buildJiraGraph([issue(1,[link('OUT-1')])]).omittedDependencies,1);
});
test('08 Unknown disruption rejected', () => assert.throws(()=>analyzeCascade(g,['MISSING']),/Unknown component/));

const o={disruptions:{'PAY-101':8},deadline:15,seed:42,iterations:500,maxCost:10};
const b=simulate(g,{...o,disruptions:{}}), d=simulate(g,o);
const recovery={...o,reductions:{'PAY-101':8}};
const r=simulate(g,recovery);
test('09 Seed reproducibility',()=>assert.deepEqual(d,simulate(g,o)));
test('10 Disruption increases modeled duration',()=>assert.ok(d.mean>b.mean));
test('11 Full mitigation restores baseline',()=>assert.deepEqual(b.distribution,r.distribution));
test('12 Percentiles and bound ordered',()=>assert.ok(d.p50<=d.p90&&d.p90<=d.p95&&d.p95<=d.worstCase));
test('13 Chronos compares three timelines',()=>{
  const x=compareTimelines(g,recovery);
  assert.deepEqual([x.baseline.mean,x.disrupted.mean,x.recovered.mean,x.improvement.recoveredDays],[12.728,20.481,12.728,7.753]);
});
test('14 Feasible recovery selected',()=>{
  const x=optimizeRecovery(g,o);
  assert.ok(x.feasible&&x.best.verification.verified); assert.equal(x.evaluatedCandidates,3);
  assert.equal(x.best.cost,5); assert.equal(x.best.simulation.onTimeProbability,1);
});
test('15 All 27 infeasible candidates rejected',()=>{
  const x=optimizeRecovery(g,{...o,disruptions:{'PAY-101':8,'INF-401':8,'CHK-201':8},deadline:1,maxCost:0});
  assert.equal(x.feasible,false); assert.equal(x.best,null); assert.equal(x.counterexamples.length,27);
});
test('16 Axiom budget and strict deadline violations',()=>{
  const x=verifyRecovery({cost:12,simulation:{onTimeProbability:1,worstCase:25}},{maxCost:10,deadline:20,requireWorstCase:true});
  assert.equal(x.verified,false); assert.deepEqual(x.violations.map(v=>v.rule),['RECOVERY_BUDGET','BOUNDED_WORST_CASE_DEADLINE']);
});
test('17 Cyclic graph rejected',()=>{
  const x=new NexusGraph();x.addNode({id:'A'});x.addNode({id:'B'});x.addDependency('A','B');x.addDependency('B','A');
  assert.throws(()=>simulate(x),/acyclic/);
});

// Source-level control-flow harness. Only this fixed, repository-owned module
// is evaluated. Its static imports are replaced with explicit local test doubles.
// This does not exercise real Forge authorization, KVS atomicity or Jira APIs.
const raw=await readFile(new URL('../../src/resolvers/decisions.js',import.meta.url),'utf8');
const resolverSource=raw.replace(/^\s*import\s+[\s\S]*?\s+from\s+['"][^'"]+['"];?/gm,'').replace(/^export\s+/gm,'');
async function exercise(opts={}) {
  let writes=0,claims=0;const saves=[],handlers={};
  const rec={id:'d1',owner:'alice',status:'pending_approval',evidence:{source:opts.source||'jira',projectKey:'TEST',snapshotId:'snap'}};
  const deps={
    api:{asUser:()=>({requestJira:async()=>{writes++;return {ok:!opts.apiFail,status:400,json:async()=>({key:'TEST-1'})}}})},
    route:(s,...a)=>s.join(''),getDecision:async()=>rec,listDecisions:async()=>({}),
    saveDecision:async r=>saves.push(r.status),
    claimExecution:async()=>{claims++;if(opts.duplicate)throw Error('already claimed')},
    validateDecision:(r,owner)=>{if(r.owner!==owner)throw Error('owner mismatch');return r},
    buildRecoveryTask:()=>({summary:'test',description:{}}),
    fetchJiraIssues:async()=>({issues:[],truncated:!!opts.truncated}),
    buildJiraGraph:()=>({graph:{},omittedDependencies:opts.omitted||0}),
    createSnapshot:()=>({snapshotId:opts.changed?'changed':'snap'})
  };
  const register=Function(...Object.keys(deps),resolverSource+'\nreturn registerDecisionResolvers;')(...Object.values(deps));
  register({define:(n,f)=>handlers[n]=f});
  let error,result;
  try {result=await handlers['decisions:execute']({context:opts.noAuth?{}:{accountId:opts.owner||'alice'},payload:{confirmed:!opts.noConfirm,decisionId:'d1',issueTypeId:opts.badType?'x':'10001'}})}
  catch(e){error=e}
  return {writes,claims,saves,error,result};
}
const blocked=[
 ['18 Unauthenticated request',{noAuth:true},/Authentication required/],
 ['19 Missing human confirmation',{noConfirm:true},/Explicit approval/],
 ['20 Synthetic decision',{source:'synthetic'},/Synthetic experiments/],
 ['21 Truncated graph',{truncated:true},/Incomplete dependency/],
 ['22 Omitted links',{omitted:1},/Incomplete dependency/],
 ['23 Changed snapshot',{changed:true},/Organizational state changed/],
 ['24 Owner mismatch (mocked validator)',{owner:'bob'},/owner mismatch/],
 ['25 Duplicate claim (mocked KVS)',{duplicate:true},/already claimed/],
 ['26 Invalid issue type',{badType:true},/Valid Jira issue type/]
];
for(const [name,opts,expected] of blocked)test(name,async()=>{
  const x=await exercise(opts);assert.match(String(x.error),expected);assert.equal(x.writes,0);
});
test('27 Approved execution calls mock Jira once',async()=>{
  const x=await exercise();assert.equal(x.error,undefined);assert.equal(x.writes,1);assert.equal(x.claims,1);
  assert.equal(x.result.status,'executed');assert.equal(x.result.execution.issueKey,'TEST-1');assert.deepEqual(x.saves,['executing','executed']);
});
test('28 Failed mock Jira call records reconciliation',async()=>{
  const x=await exercise({apiFail:true});assert.match(String(x.error),/Jira creation failed/);
  assert.equal(x.writes,1);assert.deepEqual(x.saves,['executing','reconciliation_required']);
});
