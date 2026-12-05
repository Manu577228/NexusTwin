import test from 'node:test';
import assert from 'node:assert/strict';

import {
    createAtlasPayGraph
} from '../../src/core/scenarios/atlaspay.js';

import {
    analyzeCascade
} from '../../src/core/cascade/NexusCascade.js';

import {
    discoverScenarios
} from '../../src/core/scenarios/BlackSwan.js';

test('Combined disruptions do not double-count components', () => {
    const result = analyzeCascade(
        createAtlasPayGraph(),
        ['PAY-101', 'INF-401']
    );

    assert.equal(result.metrics.blastRadius, 5);
    assert.equal(result.metrics.totalImpacted, 7);
    assert.equal(result.metrics.impactPercentage, 100);
});

test('Duplicate disruption IDs are deduplicated', () => {
    const result = analyzeCascade(
        createAtlasPayGraph(),
        ['PAY-101', 'PAY-101']
    );

    assert.equal(result.metrics.disruptedCount, 1);
    assert.equal(result.metrics.totalImpacted, 6);
});

test('Unknown components are rejected', () => {
    assert.throws(() =>
        analyzeCascade(createAtlasPayGraph(), ['UNKNOWN'])
    );
});

test('Empty disruptions are rejected', () => {
    assert.throws(() =>
        analyzeCascade(createAtlasPayGraph(), [])
    );
});

test('BlackSwan evaluates all single and paired scenarios', () => {
    const result = discoverScenarios(createAtlasPayGraph());

    assert.equal(result.totalScenarios, 28);
    assert.equal(result.singleFailures, 7);
    assert.equal(result.pairedFailures, 21);
});

test('BlackSwan identifies full organizational reach', () => {
    const result = discoverScenarios(createAtlasPayGraph());

    assert.equal(result.worstCase.metrics.totalImpacted, 7);
    assert.equal(result.worstCase.metrics.impactPercentage, 100);
});

test('Single failure mode evaluates seven scenarios', () => {
    const result = discoverScenarios(createAtlasPayGraph(), 1);

    assert.equal(result.totalScenarios, 7);
    assert.equal(result.pairedFailures, 0);
});

test('Unsupported scenario depth is rejected', () => {
    assert.throws(() =>
        discoverScenarios(createAtlasPayGraph(), 3)
    );
});

test('Scenario discovery is deterministic', () => {
    assert.deepEqual(
        discoverScenarios(createAtlasPayGraph()),
        discoverScenarios(createAtlasPayGraph())
    );
});
