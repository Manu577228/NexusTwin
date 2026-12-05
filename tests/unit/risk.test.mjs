import test from 'node:test';
import assert from 'node:assert/strict';

import {
    createAtlasPayGraph
} from '../../src/core/scenarios/atlaspay.js';

import {
    NexusGraph
} from '../../src/core/graph/NexusGraph.js';

import {
    analyzeRisk
} from '../../src/core/risk/NexusRisk.js';

import {
    verifyRecovery
} from '../../src/core/verification/Axiom.js';

test('Risk analysis evaluates every component', () => {
    const result = analyzeRisk(createAtlasPayGraph());

    assert.equal(result.risks.length, 7);
    assert.equal(result.dependencies, 9);
});

test('Payment API is ranked as high structural risk', () => {
    const result = analyzeRisk(createAtlasPayGraph());

    const payment = result.risks.find(
        r => r.id === 'PAY-101'
    );

    assert.equal(payment.downstream, 5);
    assert.ok(payment.score >= 70);
});

test('Release leaf has zero downstream risk', () => {
    const result = analyzeRisk(createAtlasPayGraph());

    const release = result.risks.find(
        r => r.id === 'REL-601'
    );

    assert.equal(release.score, 0);
});

test('Risk evidence identifies affected dependencies', () => {
    const result = analyzeRisk(createAtlasPayGraph());

    const payment = result.risks.find(
        r => r.id === 'PAY-101'
    );

    assert.ok(payment.evidence.affected.includes('REL-601'));
});

test('Empty graph produces zero structural risk', () => {
    const result = analyzeRisk(new NexusGraph());

    assert.equal(result.averageRisk, 0);
    assert.equal(result.risks.length, 0);
});

test('Risk analysis identifies dependency cycles', () => {
    const graph = new NexusGraph();

    graph.addNode({ id: 'A' });
    graph.addNode({ id: 'B' });
    graph.addDependency('A', 'B');
    graph.addDependency('B', 'A');

    assert.equal(analyzeRisk(graph).hasCycle, true);
});

test('Axiom rejects missing probability evidence', () => {
    assert.throws(() => verifyRecovery({
        cost: 1,
        simulation: { worstCase: 10 }
    }, {
        maxCost: 10,
        deadline: 20
    }));
});

test('Axiom rejects non-finite verification evidence', () => {
    assert.throws(() => verifyRecovery({
        cost: NaN,
        simulation: {
            worstCase: 10,
            onTimeProbability: 1
        }
    }, {
        maxCost: 10,
        deadline: 20
    }));
});

test('Axiom rejects invalid constraints', () => {
    assert.throws(() => verifyRecovery({
        cost: 1,
        simulation: {
            worstCase: 10,
            onTimeProbability: 1
        }
    }, {
        maxCost: 10,
        deadline: 20,
        minProbability: 2
    }));
});
