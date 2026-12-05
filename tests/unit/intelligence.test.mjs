import test from 'node:test';
import assert from 'node:assert/strict';

import {
    createAtlasPayGraph
} from '../../src/core/scenarios/atlaspay.js';

import {
    NexusGraph
} from '../../src/core/graph/NexusGraph.js';

import {
    createSnapshot
} from '../../src/core/state/NexusState.js';

import {
    simulate
} from '../../src/core/simulation/NexusSim.js';

import {
    compareTimelines
} from '../../src/core/simulation/Chronos.js';

import {
    optimizeRecovery
} from '../../src/core/optimization/NexusOptimize.js';

import {
    verifyRecovery
} from '../../src/core/verification/Axiom.js';

const options = {
    disruptions: { 'PAY-101': 8 },
    deadline: 20,
    seed: 42,
    iterations: 200,
    maxCost: 10
};

test('Identical graph snapshots produce identical hashes', () => {
    const graph = createAtlasPayGraph();

    assert.equal(
        createSnapshot(graph).snapshotId,
        createSnapshot(graph).snapshotId
    );
});

test('Graph modifications change snapshot hash', () => {
    const graph = createAtlasPayGraph();
    const before = createSnapshot(graph).snapshotId;

    graph.addNode({ id: 'NEW-1', label: 'New' });

    assert.notEqual(
        before,
        createSnapshot(graph).snapshotId
    );
});

test('Monte Carlo simulation is deterministic by seed', () => {
    const graph = createAtlasPayGraph();

    assert.deepEqual(
        simulate(graph, options),
        simulate(graph, options)
    );
});

test('Disruption increases modeled completion duration', () => {
    const graph = createAtlasPayGraph();

    const baseline = simulate(graph, {
        ...options,
        disruptions: {}
    });

    const disrupted = simulate(graph, options);

    assert.ok(disrupted.mean > baseline.mean);
});

test('Full mitigation restores baseline distribution', () => {
    const graph = createAtlasPayGraph();

    const baseline = simulate(graph, {
        ...options,
        disruptions: {}
    });

    const recovered = simulate(graph, {
        ...options,
        reductions: { 'PAY-101': 8 }
    });

    assert.deepEqual(
        baseline.distribution,
        recovered.distribution
    );
});

test('Simulation percentiles are ordered', () => {
    const result = simulate(createAtlasPayGraph(), options);

    assert.ok(result.p50 <= result.p90);
    assert.ok(result.p90 <= result.p95);
    assert.ok(result.p95 <= result.worstCase);
});

test('Simulation rejects cyclic graphs', () => {
    const graph = new NexusGraph();

    graph.addNode({ id: 'A' });
    graph.addNode({ id: 'B' });

    graph.addDependency('A', 'B');
    graph.addDependency('B', 'A');

    assert.throws(() => simulate(graph));
});

test('Simulation rejects unknown disruption components', () => {
    assert.throws(() =>
        simulate(createAtlasPayGraph(), {
            disruptions: { UNKNOWN: 5 }
        })
    );
});

test('Chronos compares all three timelines', () => {
    const result = compareTimelines(
        createAtlasPayGraph(),
        {
            ...options,
            reductions: { 'PAY-101': 8 }
        }
    );

    assert.ok(result.improvement.recoveredDays > 0);

    assert.equal(
        result.baseline.mean,
        result.recovered.mean
    );
});

test('Axiom rejects a budget violation', () => {
    const result = verifyRecovery(
        {
            cost: 12,
            simulation: {
                onTimeProbability: 1,
                worstCase: 15
            }
        },
        {
            maxCost: 10,
            deadline: 20
        }
    );

    assert.equal(result.verified, false);

    assert.equal(
        result.violations[0].rule,
        'RECOVERY_BUDGET'
    );
});

test('Axiom verifies bounded worst-case constraint', () => {
    const result = verifyRecovery(
        {
            cost: 2,
            simulation: {
                onTimeProbability: 1,
                worstCase: 25
            }
        },
        {
            maxCost: 10,
            deadline: 20,
            requireWorstCase: true
        }
    );

    assert.equal(result.verified, false);
});

test('Optimizer evaluates all bounded recovery combinations', () => {
    const result = optimizeRecovery(
        createAtlasPayGraph(),
        {
            ...options,
            disruptions: {
                'PAY-101': 8,
                'INF-401': 8
            }
        }
    );

    assert.equal(result.evaluatedCandidates, 9);
});

test('Optimizer selects a verified recovery plan', () => {
    const result = optimizeRecovery(
        createAtlasPayGraph(),
        {
            ...options,
            deadline: 15
        }
    );

    assert.equal(result.feasible, true);
    assert.equal(result.best.verification.verified, true);
});

test('Optimizer reports infeasible recovery constraints', () => {
    const result = optimizeRecovery(
        createAtlasPayGraph(),
        {
            ...options,
            deadline: 1,
            maxCost: 0
        }
    );

    assert.equal(result.feasible, false);
    assert.equal(result.best, null);
    assert.equal(result.counterexamples.length, 3);
});

test('Rejected recovery candidates contain counterexamples', () => {
    const result = optimizeRecovery(
        createAtlasPayGraph(),
        {
            ...options,
            deadline: 15
        }
    );

    assert.ok(result.counterexamples.length > 0);

    for (const candidate of result.counterexamples) {
        assert.ok(candidate.violations.length > 0);
    }
});
