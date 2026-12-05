import { registerJiraResolvers } from './resolvers/jira.js';
import { registerScenarioResolvers } from './resolvers/scenarios.js';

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
        blackSwan: 'available',
        nexusCascade: 'available',
        nexusSim: 'planned',
        chronos: 'planned',
        nexusOptimize: 'planned',
        axiom: 'planned'
    },

    timestamp: new Date().toISOString()
}));

registerGraphResolvers(resolver);
registerScenarioResolvers(resolver);
registerJiraResolvers(resolver);

export const handler = resolver.getDefinitions();
