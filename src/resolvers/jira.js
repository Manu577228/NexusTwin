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

import {
    fetchJiraIssues
} from '../integrations/jira/JiraClient.js';

import {
    buildJiraGraph
} from '../integrations/jira/JiraGraphAdapter.js';

import {
    discoverScenarios
} from '../core/scenarios/BlackSwan.js';

import {
    analyzeCascade
} from '../core/cascade/NexusCascade.js';

export function registerJiraResolvers(resolver) {
    resolver.define('jira:analyzeProject', async ({ payload }) => {
        const projectKey = payload?.projectKey;
        const maxFailures = payload?.maxFailures ?? 2;

        if (![1, 2].includes(maxFailures)) {
            throw new Error('Invalid failure count');
        }

        const result = await fetchJiraIssues(projectKey);

        const {
            graph,
            omittedDependencies
        } = buildJiraGraph(result.issues);

        const snapshot = graph.toJSON();
        const topology = graph.topologicalSort();

        const discovery = discoverScenarios(
            graph,
            maxFailures
        );

        return {
            source: 'jira',
            projectKey,
            generatedAt: new Date().toISOString(),
            truncated: result.truncated,
            omittedDependencies,

            snapshot: {
                schemaVersion: '1.0',
                source: 'jira',
                organization: projectKey,
                generatedAt: new Date().toISOString(),
                ...snapshot,
                topology,

                metrics: {
                    totalNodes: snapshot.nodes.length,
                    totalDependencies: snapshot.edges.length,
                    hasCycle: topology.hasCycle,
                    totalTeams: new Set(
                        snapshot.nodes.map(node => node.team)
                    ).size
                },

                impactRanking: graph.rankByImpact()
            },

            discovery: {
                ...discovery,
                source: 'jira',
                scenarios: discovery.scenarios.slice(0, 25)
            }
        };
    });

    resolver.define('jira:analyzeCascade', async ({ payload }) => {
        const ids = payload?.nodeIds;

        if (!Array.isArray(ids) ||
            ids.length < 1 ||
            ids.length > 10 ||
            ids.some(id => typeof id !== 'string')) {
            throw new Error('Invalid disruption selection');
        }

        const result = await fetchJiraIssues(
            payload?.projectKey
        );

        const { graph } = buildJiraGraph(result.issues);

        return {
            source: 'jira',
            ...analyzeCascade(graph, ids)
        };
    });
}
