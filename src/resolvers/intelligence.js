import {
    createAtlasPayGraph
} from '../core/scenarios/atlaspay.js';

import {
    fetchJiraIssues
} from '../integrations/jira/JiraClient.js';

import {
    buildJiraGraph
} from '../integrations/jira/JiraGraphAdapter.js';

import {
    createSnapshot
} from '../core/state/NexusState.js';

import {
    optimizeRecovery
} from '../core/optimization/NexusOptimize.js';

import {
    compareTimelines
} from '../core/simulation/Chronos.js';

export function registerIntelligenceResolvers(resolver) {
    resolver.define('intelligence:run', async ({ payload }) => {
        const {
            nodeIds,
            delay = 8,
            deadline = 20,
            maxCost = 10,
            seed = 42,
            minProbability = 0.9,
            requireWorstCase = false,
            projectKey
        } = payload ?? {};

        if (!Array.isArray(nodeIds) ||
            nodeIds.length < 1 ||
            nodeIds.length > 3 ||
            nodeIds.some(id => typeof id !== 'string') ||
            !Number.isFinite(delay) ||
            delay < 0 || delay > 30 ||
            !Number.isFinite(deadline) ||
            deadline < 1 || deadline > 365 ||
            !Number.isFinite(maxCost) ||
            maxCost < 0 || maxCost > 100 ||
            typeof requireWorstCase !== 'boolean') {
            throw new Error('Invalid intelligence request');
        }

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

        const disruptions = {};

        for (const id of new Set(nodeIds)) {
            if (!graph.getNode(id)) {
                throw new Error(`Unknown component: ${id}`);
            }

            disruptions[id] = delay;
        }

        const snapshot = createSnapshot(graph, source);

        const optimization = optimizeRecovery(graph, {
            disruptions,
            deadline,
            maxCost,
            seed,
            minProbability,
            requireWorstCase,
            iterations: 500
        });

        const timelines = compareTimelines(graph, {
            disruptions,
            reductions: optimization.best?.reductions ?? {},
            deadline,
            seed,
            iterations: 500
        });

        return {
            snapshot,
            optimization,
            timelines,
            truncated,
            omittedDependencies
        };
    });
}
