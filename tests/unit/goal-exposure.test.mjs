import test from 'node:test';
import assert from 'node:assert/strict';
import { NexusGraph } from '../../src/core/graph/NexusGraph.js';
import { prepareGoalLookups, parseGoalConnection, summarizeGoalExposure } from '../../src/core/intelligence/GoalExposure.js';

const cloud = '00000000-0000-4000-8000-000000000001';
const graph = new NexusGraph();
const issues = [];
for (let i = 1; i <= 10; i++) {
    graph.addNode({ id: 'A-' + i });
    issues.push({ key: 'A-' + i, id: String(i) });
    if (i > 1) graph.addDependency('A-1', 'A-' + i);
}

test('Goal lookups prioritize selected disruptions, bound fan-out and use Jira numeric IDs', () => {
    const plan = prepareGoalLookups(graph, issues, ['A-1'], cloud);
    assert.equal(plan.totalAffected, 10);
    assert.equal(plan.capped, true);
    assert.equal(plan.targets.length, 8);
    assert.equal(plan.targets[0].ari, 'ari:cloud:jira:' + cloud + ':issue/1');
    assert.throws(() => prepareGoalLookups(graph, issues, ['A-11'], cloud), /not present/);
    assert.throws(() => prepareGoalLookups(graph, issues, ['A-1'], 'untrusted'), /context/);
});

test('Missing issue IDs cannot become arbitrary graph requests', () => {
    const plan = prepareGoalLookups(graph, [{ key: 'A-1', id: 'bad/path' }], ['A-1'], cloud);
    assert.equal(plan.targets[0].ari, null);
});

test('Graph errors and empty permission-filtered results are not false assurances', () => {
    assert.equal(parseGoalConnection({ errors: [{ message: 'denied' }] }).status, 'unavailable');
    assert.equal(parseGoalConnection({}).status, 'unavailable');
    const empty = { data: { jiraWorkItemGoals: { edges: [], pageInfo: { hasNextPage: false } } } };
    assert.equal(parseGoalConnection(empty).status, 'empty_or_filtered');
});

test('Goal exposure deduplicates goals and retains work item lineage and query caps', () => {
    const goal = { id: 'goal-1', name: 'Release' };
    const connection = parseGoalConnection({ data: { jiraWorkItemGoals: {
        edges: [{ node: goal }], pageInfo: { hasNextPage: true }
    } } });
    const plan = prepareGoalLookups(graph, issues, ['A-1'], cloud);
    const result = summarizeGoalExposure(plan, [{ key: 'A-1', ...connection }, { key: 'A-2', ...connection }]);
    assert.equal(result.linkedGoals.length, 1);
    assert.deepEqual(result.linkedGoals[0].workItems, ['A-1', 'A-2']);
    assert.equal(result.queriedWorkItems[0].truncated, true);
    assert.equal(result.capped, true);
});
