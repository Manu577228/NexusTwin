import test from 'node:test';
import assert from 'node:assert/strict';

import {
    registerGraphResolvers
} from '../../src/resolvers/graph.js';

function createMockResolver() {
    const handlers = new Map();

    registerGraphResolvers({
        define(name, handler) {
            handlers.set(name, handler);
        }
    });

    return handlers;
}

test('Graph snapshot contains valid metrics', () => {
    const handlers = createMockResolver();
    const result = handlers.get('graph:getSnapshot')();

    assert.equal(result.source, 'synthetic');
    assert.equal(result.metrics.totalNodes, 7);
    assert.equal(result.metrics.totalDependencies, 9);
    assert.equal(result.metrics.hasCycle, false);
    assert.equal(result.impactRanking.length, 7);
});

test('Payment API disruption affects five components', () => {
    const handlers = createMockResolver();

    const result = handlers.get('graph:analyzeImpact')({
        payload: { nodeId: 'PAY-101' }
    });

    assert.equal(result.metrics.blastRadius, 5);
    assert.equal(result.metrics.directDependents, 2);
    assert.equal(result.metrics.cascadeDepth, 3);
    assert.equal(result.metrics.impactPercentage, 83.33);
});

test('Release disruption has zero downstream impact', () => {
    const handlers = createMockResolver();

    const result = handlers.get('graph:analyzeImpact')({
        payload: { nodeId: 'REL-601' }
    });

    assert.equal(result.metrics.blastRadius, 0);
    assert.equal(result.metrics.cascadeDepth, 0);
    assert.equal(result.metrics.impactPercentage, 0);
});

test('Unknown nodes are rejected', () => {
    const handlers = createMockResolver();

    assert.throws(() =>
        handlers.get('graph:analyzeImpact')({
            payload: { nodeId: 'UNKNOWN' }
        })
    );
});

test('Missing payload is rejected', () => {
    const handlers = createMockResolver();

    assert.throws(() =>
        handlers.get('graph:analyzeImpact')({})
    );
});

test('Invalid node ID types are rejected', () => {
    const handlers = createMockResolver();

    assert.throws(() =>
        handlers.get('graph:analyzeImpact')({
            payload: { nodeId: 123 }
        })
    );
});
