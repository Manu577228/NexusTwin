import { optimizeRecovery } from '../optimization/NexusOptimize.js';
import { compareTimelines } from '../simulation/Chronos.js';
import { resolveDurations } from '../simulation/DurationModel.js';
import { createSnapshot } from '../state/NexusState.js';

// Rovo and MCP supply model-generated arguments. Validate before any Jira read.
export function parseRecoveryRequest(payload) {
    const { projectKey, componentKeys, delayDays, deadlineDays, maxEffort,
        minProbability = 0.9, requireWorstCase = false } = payload ?? {};
    if (typeof projectKey !== 'string' || !/^[A-Z][A-Z0-9_]{0,49}$/.test(projectKey)) {
        throw new Error('A valid project key or DEMO is required');
    }
    if (typeof componentKeys !== 'string' || componentKeys.length > 180) {
        throw new Error('One to three work item keys are required');
    }
    const ids = componentKeys.split(',').map(key => key.trim());
    if (ids.length < 1 || ids.length > 3 ||
        new Set(ids).size !== ids.length ||
        ids.some(key => !/^[A-Z][A-Z0-9_]{0,49}-[0-9]+$/.test(key))) {
        throw new Error('Provide one to three distinct work item keys');
    }
    if (![delayDays, deadlineDays, maxEffort, minProbability].every(Number.isFinite) ||
        delayDays < 0 || delayDays > 30 || deadlineDays < 1 || deadlineDays > 365 ||
        maxEffort < 0 || maxEffort > 100 || minProbability < 0 || minProbability > 1 ||
        typeof requireWorstCase !== 'boolean') {
        throw new Error('Invalid recovery constraints');
    }
    return { projectKey, ids, delayDays, deadlineDays, maxEffort, minProbability, requireWorstCase };
}

function summarize(simulation) {
    const { mean, p50, p90, p95, worstCase, onTimeProbability } = simulation;
    return { mean, p50, p90, p95, worstCase, onTimeProbability };
}

// Pure computation: no decision persistence, approvals, or Jira write access.
// Use the same seeded engine and remaining-estimate inputs as Simulation Studio.
export function calculateRecoveryPreview(graph, request, coverage) {
    const { projectKey, ids, delayDays, deadlineDays, maxEffort, minProbability, requireWorstCase } = request;
    for (const id of ids) {
        if (!graph.getNode(id)) throw new Error('Work item not present in the loaded project: ' + id);
    }
    const source = projectKey === 'DEMO' ? 'synthetic' : 'jira';
    const snapshot = createSnapshot(graph, source);
    const { durations, basis } = resolveDurations(graph, source);
    const disruptions = Object.fromEntries(ids.map(id => [id, delayDays]));
    const options = { disruptions, durations, deadline: deadlineDays, maxCost: maxEffort,
        minProbability, requireWorstCase, seed: 42, iterations: 500 };
    const optimization = optimizeRecovery(graph, options);
    const timelines = compareTimelines(graph, { ...options, reductions: optimization.best?.reductions ?? {} });
    const affected = [...new Set(ids.flatMap(id => graph.blastRadius(id).map(node => node.id)))].sort();
    const complete = !coverage.truncated && coverage.omittedDependencies === 0;
    return {
        source, projectKey, snapshotId: snapshot.snapshotId,
        coverage: { components: snapshot.nodes.length, dependencies: snapshot.edges.length,
            truncated: coverage.truncated, omittedDependencies: coverage.omittedDependencies,
            completeWithinLoadedGraph: complete, durationBasis: basis },
        experiment: { ids, delayDays, deadlineDays, maxEffort, minProbability, requireWorstCase,
            seed: options.seed, iterations: options.iterations },
        downstreamWorkItems: affected,
        baseline: summarize(timelines.baseline),
        disrupted: summarize(timelines.disrupted),
        recovery: optimization.feasible ? {
            actions: optimization.best.actions,
            effortPoints: optimization.best.cost,
            verification: optimization.best.verification,
            completion: summarize(timelines.recovered),
            improvement: timelines.improvement
        } : null,
        feasibleWithinModel: optimization.feasible,
        evaluatedCandidates: optimization.evaluatedCandidates,
        rejectedBeforeSelection: optimization.rejectedBeforeSelection,
        counterexamples: optimization.counterexamples.slice(0, 3),
        limitations: [
            'Probabilities are conditional on modeled durations and uncertainty, not calibrated forecasts.',
            'Effort points are illustrative, not money or person-hours.',
            'Only loaded Jira items and represented dependency links are considered.',
            ...(complete ? [] : ['Graph coverage is incomplete; do not interpret feasibility as project-wide assurance.']),
            'Read-only preview: no decisions were saved and no Jira changes were made.'
        ]
    };
}
