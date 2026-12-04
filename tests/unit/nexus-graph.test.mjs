import test from 'node:test';
import assert from 'node:assert/strict';

import { NexusGraph } from '../../src/core/graph/NexusGraph.js';

import {
    createAtlasPayGraph
} from '../../src/core/scenarios/atlaspay.js';

test('AtlasPay contains 7 nodes and 9 dependencies', () => {
    const graph = createAtlasPayGraph().toJSON();

    assert.equal(graph.nodes.length, 7);
    assert.equal(graph.edges.length, 9);
});

test('Payment API has five downstream dependencies', () => {
    const graph = createAtlasPayGraph();

    const affected = graph.blastRadius('PAY-101');

    assert.equal(affected.length, 5);

    assert.equal(
        affected.find(n => n.id === 'REL-601').distance,
        3
    );
});

test('Production Release has no downstream impact', () => {
    const graph = createAtlasPayGraph();

    assert.deepEqual(
        graph.blastRadius('REL-601'),
        []
    );
});

test('AtlasPay graph contains no dependency cycles', () => {
    const graph = createAtlasPayGraph();

    assert.equal(
        graph.topologicalSort().hasCycle,
        false
    );
});

test('Circular dependencies are detected', () => {
    const graph = new NexusGraph();

    graph.addNode({ id: 'A' });
    graph.addNode({ id: 'B' });

    graph.addDependency('A', 'B');
    graph.addDependency('B', 'A');

    assert.equal(
        graph.topologicalSort().hasCycle,
        true
    );

    assert.equal(
        graph.blastRadius('A').length,
        1
    );
});

test('Unknown dependencies are rejected', () => {
    const graph = new NexusGraph();

    graph.addNode({ id: 'A' });

    assert.throws(() =>
        graph.addDependency('A', 'UNKNOWN')
    );
});

test('Critical components are ranked by impact', () => {
    const graph = createAtlasPayGraph();

    const ranking = graph.rankByImpact();

    assert.equal(ranking[0].affectedNodes, 5);
    assert.equal(ranking.at(-1).affectedNodes, 0);
});
