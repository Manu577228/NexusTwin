import test from 'node:test';
import assert from 'node:assert/strict';
import { NexusGraph } from '../../src/core/graph/NexusGraph.js';
import { simulate } from '../../src/core/simulation/NexusSim.js';
import { compareTimelines } from '../../src/core/simulation/Chronos.js';
import { optimizeRecovery } from '../../src/core/optimization/NexusOptimize.js';
import { verifyRecovery } from '../../src/core/verification/Axiom.js';
import { remainingEstimateDays, resolveDurations } from '../../src/core/simulation/DurationModel.js';
import { buildJiraGraph } from '../../src/integrations/jira/JiraGraphAdapter.js';
import { createSnapshot } from '../../src/core/state/NexusState.js';
import { createDecisionRecord, validateDecision } from '../../src/core/execution/DecisionRecord.js';
import { createHash } from 'node:crypto';

function graph(ids = ['A', 'B', 'C'], reversed = false) {
    const g = new NexusGraph();
    for (const id of ids) g.addNode({ id });
    for (const id of reversed ? ['B', 'A'] : ['A', 'B']) g.addDependency(id, 'C');
    return g;
}

test('Equivalent graph insertion orders produce identical simulated evidence', () => {
    const a = graph();
    const b = graph(['C', 'B', 'A'], true);
    const options = { durations: { A: 2, B: 5, C: 1 }, disruptions: { A: 3 }, iterations: 100 };
    assert.equal(createSnapshot(a).snapshotId, createSnapshot(b).snapshotId);
    assert.deepEqual(simulate(a, options), simulate(b, options));
});

test('Strict deadline rejects a bound that rounds down to the deadline', () => {
    const g = new NexusGraph().addNode({ id: 'A' });
    const simulation = simulate(g, { durations: { A: 0.8001 }, deadline: 1, iterations: 10 });
    assert.ok(simulation.worstCase > 1);
    assert.equal(verifyRecovery({ cost: 0, simulation }, {
        maxCost: 0, deadline: 1, minProbability: 0, requireWorstCase: true
    }).verified, false);
});

test('Jira estimate conversion preserves zero and rejects invalid values', () => {
    assert.equal(remainingEstimateDays(28800), 1);
    assert.equal(remainingEstimateDays(0), 0);
    for (const x of [null, undefined, -1, NaN, Infinity, '28800', 366 * 28800]) {
        assert.equal(remainingEstimateDays(x), null);
    }
});

test('Jira adapter preserves available estimates and reports fallback coverage', () => {
    const { graph: g } = buildJiraGraph([
        { key: 'A-1', fields: { timetracking: { remainingEstimateSeconds: 57600 } } },
        { key: 'A-2', fields: { timetracking: { remainingEstimateSeconds: 0 } } },
        { key: 'A-3', fields: {} }
    ]);
    const model = resolveDurations(g, 'jira');
    assert.deepEqual(model.durations, { 'A-1': 2, 'A-2': 0 });
    assert.deepEqual(model.basis, { estimatedNodes: 2, fallbackNodes: 1, hoursPerDay: 8, fallbackDays: 3 });
    assert.deepEqual(resolveDurations(g, 'synthetic').durations, {});
});

test('Estimate changes invalidate graph snapshot fingerprints', () => {
    const build = seconds => buildJiraGraph([{ key: 'A-1', fields: { timetracking: { remainingEstimateSeconds: seconds } } }]).graph;
    assert.notEqual(createSnapshot(build(28800), 'jira').snapshotId, createSnapshot(build(57600), 'jira').snapshotId);
});

test('Recovery optimization and comparison use the same explicit durations', () => {
    const g = graph();
    const options = { durations: { A: 2, B: 3, C: 1 }, disruptions: { A: 3 }, deadline: 20, maxCost: 5, iterations: 50, seed: 11 };
    const result = optimizeRecovery(g, options);
    assert.ok(result.feasible);
    const timelines = compareTimelines(g, { ...options, reductions: result.best.reductions });
    assert.deepEqual(result.best.simulation, timelines.recovered);
    assert.deepEqual(timelines.baseline.model.inputs.durations, options.durations);
});

test('New decisions persist replay inputs and validate with full precision', () => {
    const g = graph();
    const constraints = { deadline: 20, maxCost: 5, minProbability: 0, requireWorstCase: true };
    const optimization = optimizeRecovery(g, { ...constraints, disruptions: { A: 3 }, durations: { A: 2 }, iterations: 20, seed: 12 });
    const record = createDecisionRecord({ owner: 'user', projectKey: 'A', snapshot: createSnapshot(g, 'jira'), optimization, constraints });
    assert.equal(record.evidence.simulation.model.version, '2.0');
    assert.deepEqual(record.evidence.simulation.model.inputs.durations, { A: 2 });
    assert.equal(validateDecision(record, 'user').id, record.id);
});

test('Legacy strict decisions must be recomputed even with a valid digest', () => {
    const g = graph();
    const constraints = { deadline: 20, maxCost: 5, minProbability: 0, requireWorstCase: true };
    const optimization = optimizeRecovery(g, { ...constraints, disruptions: { A: 3 }, iterations: 20 });
    const record = createDecisionRecord({ owner: 'user', projectKey: 'A', snapshot: createSnapshot(g, 'jira'), optimization, constraints });
    delete record.evidence.simulation.model;
    record.digest = createHash('sha256').update(JSON.stringify(record.evidence)).digest('hex');
    assert.throws(() => validateDecision(record, 'user'), /Legacy strict decision/);
});
