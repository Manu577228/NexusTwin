import test from 'node:test';
import assert from 'node:assert/strict';

import {
    compareContracts
} from '../../src/core/contracts/SpecSync.js';

function spec(paths = {}) {
    return {
        openapi: '3.0.3',
        info: {
            title: 'AtlasPay API',
            version: '1.0.0'
        },
        paths
    };
}

const operation = {
    responses: {
        '200': { description: 'Success' }
    }
};

test('Removed endpoint is detected as breaking', () => {
    const result = compareContracts(
        spec({ '/payments': { get: operation } }),
        spec()
    );

    assert.equal(result.breaking, 1);
    assert.equal(result.changes[0].rule, 'ENDPOINT_REMOVED');
});

test('Added endpoint is compatible', () => {
    const result = compareContracts(
        spec(),
        spec({ '/payments': { get: operation } })
    );

    assert.equal(result.breaking, 0);
    assert.equal(result.changes[0].rule, 'ENDPOINT_ADDED');
});

test('New required parameter is detected', () => {
    const result = compareContracts(
        spec({ '/payments': { get: operation } }),
        spec({
            '/payments': {
                get: {
                    ...operation,
                    parameters: [{
                        name: 'merchantId',
                        in: 'query',
                        required: true
                    }]
                }
            }
        })
    );

    assert.equal(result.breaking, 1);
});

test('Parameter type change is detected', () => {
    function contract(type) {
        return spec({
            '/payments': {
                get: {
                    ...operation,
                    parameters: [{
                        name: 'amount',
                        in: 'query',
                        schema: { type }
                    }]
                }
            }
        });
    }

    assert.equal(
        compareContracts(
            contract('integer'),
            contract('string')
        ).breaking,
        1
    );
});

test('Identical contracts produce no changes', () => {
    const contract = spec({
        '/payments': { get: operation }
    });

    assert.equal(
        compareContracts(contract, contract).changes.length,
        0
    );
});

test('Invalid OpenAPI documents are rejected', () => {
    assert.throws(() => compareContracts({}, spec()));
});

test('Removed documented responses require review', () => {
    const result = compareContracts(
        spec({ '/payments': { get: operation } }),
        spec({
            '/payments': {
                get: {
                    responses: {
                        '201': { description: 'Created' }
                    }
                }
            }
        })
    );

    assert.equal(result.potential, 1);
});

test('New mandatory request body is detected', () => {
    const result = compareContracts(
        spec({ '/payments': { post: operation } }),
        spec({
            '/payments': {
                post: {
                    ...operation,
                    requestBody: {
                        required: true,
                        content: {}
                    }
                }
            }
        })
    );

    assert.equal(result.breaking, 1);
});
