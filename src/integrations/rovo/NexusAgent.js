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
} from '../../core/scenarios/atlaspay.js';

import {
    fetchJiraIssues
} from '../jira/JiraClient.js';

import {
    buildJiraGraph
} from '../jira/JiraGraphAdapter.js';

import {
    analyzeRisk
} from '../../core/risk/NexusRisk.js';

import {
    discoverScenarios
} from '../../core/scenarios/BlackSwan.js';

import {
    createSnapshot
} from '../../core/state/NexusState.js';

export async function analyzeOrganization(payload) {
    const projectKey = payload?.projectKey;

    if (
        typeof projectKey !== 'string' ||
        !/^[A-Z][A-Z0-9_]{0,49}$/.test(projectKey)
    ) {
        throw new Error('A valid project key or DEMO is required');
    }

    let graph = createAtlasPayGraph();
    let source = 'synthetic';
    let truncated = false;
    let omittedDependencies = 0;

    if (projectKey !== 'DEMO') {
        const result = await fetchJiraIssues(projectKey);
        const adapted = buildJiraGraph(result.issues);

        graph = adapted.graph;
        source = 'jira';
        truncated = result.truncated;
        omittedDependencies = adapted.omittedDependencies;
    }

    const risk = analyzeRisk(graph);
    const discovery = discoverScenarios(graph, 2);

    return {
        source,
        projectKey,
        snapshotId: createSnapshot(graph, source).snapshotId,

        coverage: {
            components: risk.components,
            dependencies: risk.dependencies,
            truncated,
            omittedDependencies
        },

        risk: {
            critical: risk.critical,
            high: risk.high,
            averageRisk: risk.averageRisk,
            hasCycle: risk.hasCycle,
            criticalComponents: risk.risks.slice(0, 5)
        },

        discovery: {
            evaluatedScenarios: discovery.totalScenarios,
            worstCase: discovery.worstCase,
            topScenarios: discovery.scenarios.slice(0, 5)
        },

        limitations: [
            'Risk scores are structural heuristics.',
            'Failure scenarios measure dependency reachability.',
            'Results do not establish actual failure probabilities.',
            'No Jira changes have been performed.'
        ]
    };
}
