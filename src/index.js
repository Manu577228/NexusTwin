/*
 *  ╔══════════════════════════════════════════════════════════════════╗
 *  ║                                                                  ║
 *  ║   ███╗   ███╗ █████╗ ███╗   ██╗██╗   ██╗                         ║
 *  ║   ████╗ ████║██╔══██╗████╗  ██║██║   ██║                         ║
 *  ║   ██╔████╔██║███████║██╔██╗ ██║██║   ██║                         ║
 *  ║   ██║╚██╔╝██║██╔══██║██║╚██╗██║██║   ██║                         ║
 *  ║   ██║ ╚═╝ ██║██║  ██║██║ ╚████║╚██████╔╝                         ║
 *  ║   ╚═╝     ╚═╝╚═╝  ╚═╝╚═╝  ╚═══╝ ╚═════╝                          ║
 *  ║                                                                  ║
 *  ║                    PERSONAL PORTFOLIO                            ║
 *  ║                    Designed & Developed                          ║
 *  ║                                                                  ║
 *  ╠══════════════════════════════════════════════════════════════════╣
 *  ║                                                                  ║
 *  ║ AUTHOR    : Manu Bharadwaj                                       ║
 *  ║ GITHUB    : https://github.com/Manu577228                        ║
 *  ║ YOUTUBE   : https://www.youtube.com/@code-with-Bharadwaj         ║
 *  ║ PORTFOLIO : https://manu-bharadwaj-portfolio.vercel.app/         ║
 *  ║                                                                  ║
 *  ║ © 2026 Manu Bharadwaj. All rights reserved.                      ║
 *  ║                                                                  ║
 *  ╚══════════════════════════════════════════════════════════════════╝
 */

import { registerContractResolvers } from './resolvers/contracts.js';
import { registerDecisionResolvers } from './resolvers/decisions.js';
import { registerRiskResolvers } from './resolvers/risk.js';
import { registerIntelligenceResolvers } from './resolvers/intelligence.js';
import { registerJiraResolvers } from './resolvers/jira.js';
import { registerScenarioResolvers } from './resolvers/scenarios.js';

import ResolverModule from '@forge/resolver';

const Resolver =
    typeof ResolverModule === 'function'
        ? ResolverModule
        : ResolverModule.default;

if (typeof Resolver !== 'function') {
    throw new Error('Forge resolver initialization failed');
}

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
        nexusState: 'available',
        blackSwan: 'available',
        nexusCascade: 'available',
        nexusSim: 'available',
        chronos: 'available',
        nexusOptimize: 'available',
        axiom: 'available'
    },

    timestamp: new Date().toISOString()
}));

registerGraphResolvers(resolver);
registerScenarioResolvers(resolver);
registerJiraResolvers(resolver);
registerIntelligenceResolvers(resolver);
registerRiskResolvers(resolver);
registerDecisionResolvers(resolver);
registerContractResolvers(resolver);

export const handler = resolver.getDefinitions();

export { analyzeOrganization }
    from './integrations/rovo/NexusAgent.js';

export { previewRecovery }
    from './integrations/rovo/RecoveryAgent.js';

export { analyzeGoalImpact }
    from './integrations/rovo/GoalImpactAgent.js';
