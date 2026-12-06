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
    createAtlasPayGraph
} from '../core/scenarios/atlaspay.js';

import {
    analyzeRisk
} from '../core/risk/NexusRisk.js';

import {
    fetchJiraIssues
} from '../integrations/jira/JiraClient.js';

import {
    buildJiraGraph
} from '../integrations/jira/JiraGraphAdapter.js';

import {
    createSnapshot
} from '../core/state/NexusState.js';

export function registerRiskResolvers(resolver) {
    resolver.define('risk:analyze', async ({ payload }) => {
        const projectKey = payload?.projectKey;

        let graph = createAtlasPayGraph();
        let source = 'synthetic';
        let truncated = false;
        let omittedDependencies = 0;

        if (projectKey) {
            const result = await fetchJiraIssues(projectKey);
            const adapted = buildJiraGraph(result.issues);

            graph = adapted.graph;
            source = 'jira';
            truncated = result.truncated;
            omittedDependencies = adapted.omittedDependencies;
        }

        return {
            source,
            projectKey: projectKey || null,
            snapshotId: createSnapshot(graph, source).snapshotId,
            truncated,
            omittedDependencies,
            ...analyzeRisk(graph)
        };
    });
}
