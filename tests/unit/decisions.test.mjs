import test from 'node:test';
import assert from 'node:assert/strict';

import {
    createAtlasPayGraph
} from '../../src/core/scenarios/atlaspay.js';

import {
    createSnapshot
} from '../../src/core/state/NexusState.js';

import {
    optimizeRecovery
} from '../../src/core/optimization/NexusOptimize.js';

import {
    createDecisionRecord,
    validateDecision,
    buildRecoveryTask
} from '../../src/core/execution/DecisionRecord.js';

function createRecord() {
    const graph = createAtlasPayGraph();

    const constraints = {
        deadline: 15,
        maxCost: 10,
        minProbability: 0.9,
        requireWorstCase: false
    };

    const optimization = optimizeRecovery(graph, {
        ...constraints,
        disruptions: { 'PAY-101': 8 },
        iterations: 200,
        seed: 42
    });

    return createDecisionRecord({
        owner: 'test-user',
        projectKey: 'ATLAS',
        snapshot: createSnapshot(graph, 'jira'),
        optimization,
        constraints
    });
}

test('Verified plans create pending decision records', () => {
    const record = createRecord();

    assert.equal(record.status, 'pending_approval');
    assert.equal(record.evidence.verification.verified, true);
    assert.equal(record.digest.length, 64);
});

test('Decision ownership is enforced', () => {
    const record = createRecord();

    assert.throws(() =>
        validateDecision(record, 'different-user')
    );
});

test('Modified recovery evidence is rejected', () => {
    const record = createRecord();

    record.evidence.cost = 100;

    assert.throws(() =>
        validateDecision(record, 'test-user')
    );
});

test('Unmodified decision evidence validates', () => {
    const record = createRecord();

    assert.equal(
        validateDecision(record, 'test-user').id,
        record.id
    );
});

test('Infeasible recovery cannot be recorded for approval', () => {
    assert.throws(() => createDecisionRecord({
        owner: 'test-user',
        optimization: {
            feasible: false,
            best: null
        }
    }));
});

test('Recovery task contains decision evidence', () => {
    const record = createRecord();
    const task = buildRecoveryTask(record);

    assert.ok(task.summary.includes('NexusTwin'));
    assert.equal(task.description.type, 'doc');

    const text = JSON.stringify(task.description);

    assert.ok(text.includes(record.id));
    assert.ok(text.includes(record.evidence.snapshotId));
});

test('Recovery tasks reject empty interventions', () => {
    const record = createRecord();

    record.evidence.actions = [];

    assert.throws(() => buildRecoveryTask(record));
});
