import test from 'node:test';
import assert from 'node:assert/strict';
import { parseRecoveryRequest, calculateRecoveryPreview } from '../../src/core/intelligence/RecoveryPreview.js';
import { createAtlasPayGraph } from '../../src/core/scenarios/atlaspay.js';
import { NexusGraph } from '../../src/core/graph/NexusGraph.js';

const payload = { projectKey: 'DEMO', componentKeys: 'PAY-101', delayDays: 8,
    deadlineDays: 20, maxEffort: 10 };
const coverage = { truncated: false, omittedDependencies: 0 };
const run = (overrides = {}, graph = createAtlasPayGraph(), flags = coverage) =>
    calculateRecoveryPreview(graph, parseRecoveryRequest({ ...payload, ...overrides }), flags);

test('Recovery preview validates all required inputs without coercion', () => {
    for (const invalid of [{ projectKey: undefined }, { projectKey: 'A" OR' },
        { componentKeys: 'PAY-101,PAY-101' }, { componentKeys: 'PAY-101,CHK-201,FRD-301,QA-501' },
        { componentKeys: '__proto__' }, { delayDays: '8' }, { delayDays: -1 },
        { deadlineDays: Infinity }, { maxEffort: 101 }, { minProbability: 2 },
        { requireWorstCase: 'false' }]) {
        assert.throws(() => parseRecoveryRequest({ ...payload, ...invalid }));
    }
});

test('Recovery preview is reproducible, compact and explicitly synthetic', () => {
    const a = run(), b = run();
    assert.deepEqual(a, b);
    assert.equal(a.source, 'synthetic');
    assert.equal(a.evaluatedCandidates, 3);
    assert.equal(a.downstreamWorkItems.length, 5);
    assert.equal(a.feasibleWithinModel, true);
    assert.ok(a.recovery.completion.onTimeProbability >= 0.9);
    assert.equal('distribution' in a.disrupted, false);
});

test('Recovery preview rejects unknown work items and cycles', () => {
    assert.throws(() => run({ componentKeys: 'NO-1' }), /not present/);
    const graph = new NexusGraph().addNode({ id: 'PAY-101' }).addNode({ id: 'PAY-102' });
    graph.addDependency('PAY-101', 'PAY-102').addDependency('PAY-102', 'PAY-101');
    assert.throws(() => run({}, graph), /acyclic/);
});

test('Infeasible experiment never emits a recommended recovery', () => {
    const result = run({ deadlineDays: 1, maxEffort: 0, requireWorstCase: true });
    assert.equal(result.feasibleWithinModel, false);
    assert.equal(result.recovery, null);
    assert.ok(result.counterexamples.length > 0);
});

test('Live preview uses estimate coverage and warns about omitted dependencies', () => {
    const graph = new NexusGraph().addNode({ id: 'LIVE-1', remainingEstimateDays: 1 })
        .addNode({ id: 'LIVE-2' }).addDependency('LIVE-1', 'LIVE-2');
    const result = run({ projectKey: 'LIVE', componentKeys: 'LIVE-1' }, graph,
        { truncated: true, omittedDependencies: 2 });
    assert.equal(result.source, 'jira');
    assert.equal(result.coverage.completeWithinLoadedGraph, false);
    assert.equal(result.coverage.durationBasis.estimatedNodes, 1);
    assert.equal(result.coverage.durationBasis.fallbackNodes, 1);
    assert.ok(result.limitations.some(line => line.includes('incomplete')));
});

test('Three simultaneous disruptions use the bounded 27-candidate search', () => {
    const result = run({ componentKeys: 'PAY-101, CHK-201, FRD-301' });
    assert.equal(result.evaluatedCandidates, 27);
});
