import test from 'node:test';
import assert from 'node:assert/strict';

import {
    buildJiraGraph
} from '../../src/integrations/jira/JiraGraphAdapter.js';

const type = {
    name: 'Blocks',
    outward: 'blocks',
    inward: 'is blocked by'
};

function issue(key, links = []) {
    return {
        key,
        fields: {
            summary: key,
            project: { key: 'ATLAS' },
            issuetype: { name: 'Task' },
            status: { name: 'To Do' },
            issuelinks: links
        }
    };
}

test('Jira work items become graph nodes', () => {
    const { graph } = buildJiraGraph([
        issue('ATLAS-1'),
        issue('ATLAS-2')
    ]);

    assert.equal(graph.toJSON().nodes.length, 2);
});

test('Outward blocking links preserve direction', () => {
    const { graph } = buildJiraGraph([
        issue('ATLAS-1', [{
            type,
            outwardIssue: { key: 'ATLAS-2' }
        }]),
        issue('ATLAS-2')
    ]);

    assert.deepEqual(
        graph.getDependents('ATLAS-1'),
        ['ATLAS-2']
    );
});

test('Inward blocking links preserve direction', () => {
    const { graph } = buildJiraGraph([
        issue('ATLAS-1'),
        issue('ATLAS-2', [{
            type,
            inwardIssue: { key: 'ATLAS-1' }
        }])
    ]);

    assert.deepEqual(
        graph.getDependents('ATLAS-1'),
        ['ATLAS-2']
    );
});

test('Mirrored links are deduplicated', () => {
    const { graph } = buildJiraGraph([
        issue('ATLAS-1', [{
            type,
            outwardIssue: { key: 'ATLAS-2' }
        }]),
        issue('ATLAS-2', [{
            type,
            inwardIssue: { key: 'ATLAS-1' }
        }])
    ]);

    assert.equal(graph.toJSON().edges.length, 1);
});

test('Unrelated links are ignored', () => {
    const { graph } = buildJiraGraph([
        issue('ATLAS-1', [{
            type: {
                outward: 'relates to',
                inward: 'relates to'
            },
            outwardIssue: { key: 'ATLAS-2' }
        }]),
        issue('ATLAS-2')
    ]);

    assert.equal(graph.toJSON().edges.length, 0);
});

test('External dependencies are reported', () => {
    const result = buildJiraGraph([
        issue('ATLAS-1', [{
            type,
            outwardIssue: { key: 'OTHER-1' }
        }])
    ]);

    assert.equal(result.omittedDependencies, 1);
    assert.equal(result.graph.toJSON().edges.length, 0);
});

test('Empty Jira project is handled', () => {
    const { graph } = buildJiraGraph([]);

    assert.equal(graph.toJSON().nodes.length, 0);
});

test('Duplicate Jira work items are ignored', () => {
    const { graph } = buildJiraGraph([
        issue('ATLAS-1'),
        issue('ATLAS-1')
    ]);

    assert.equal(graph.toJSON().nodes.length, 1);
});
