import Resolver from '@forge/resolver';

import {
    registerGraphResolvers
} from './resolvers/graph.js';

const resolver = new Resolver();

resolver.define('getText', () => {
    return 'NexusTwin Intelligence Engine';
});

resolver.define('system:health', () => ({
    application: 'NexusTwin',
    status: 'operational',
    version: '0.2.0',

    engines: {
        nexusGraph: 'available',
        nexusState: 'planned',
        blackSwan: 'planned',
        nexusCascade: 'planned',
        nexusSim: 'planned',
        chronos: 'planned',
        nexusOptimize: 'planned',
        axiom: 'planned'
    },

    timestamp: new Date().toISOString()
}));

registerGraphResolvers(resolver);

export const handler = resolver.getDefinitions();
