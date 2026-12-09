import api from '@forge/api';
import { fetchJiraIssues } from '../jira/JiraClient.js';
import { buildJiraGraph } from '../jira/JiraGraphAdapter.js';
import { parseRecoveryRequest } from '../../core/intelligence/RecoveryPreview.js';
import { prepareGoalLookups, parseGoalConnection, summarizeGoalExposure } from '../../core/intelligence/GoalExposure.js';

const QUERY = `query NexusTwinGoalExposure($id: ID!) {
    jiraWorkItemGoals(id: $id, first: 25) {
        edges { node { ... on AtlassianGoal { id key name archived dueDateEndedAt } } }
        pageInfo { hasNextPage }
    }
}`;

export async function analyzeGoalImpact(payload, context) {
    const request = parseRecoveryRequest({ projectKey: payload?.projectKey,
        componentKeys: payload?.componentKeys, delayDays: 0, deadlineDays: 20, maxEffort: 0 });
    if (request.projectKey === 'DEMO') {
        throw new Error('Goal exposure requires a live Jira project');
    }
    // Only platform-provided invocation context is used for site selection.
    // The Graph API also enforces the invoking user's access and installed scopes.
    const cloudId = context?.cloudId;
    if (!cloudId) throw new Error('Jira site context unavailable for goal analysis');
    const jira = await fetchJiraIssues(request.projectKey);
    const { graph, omittedDependencies } = buildJiraGraph(jira.issues);
    const plan = prepareGoalLookups(graph, jira.issues, request.ids, cloudId);
    const results = [];
    // Bounded batches keep request fan-out predictable. Individual failures do
    // not turn into false claims that an item has no linked goals.
    for (let i = 0; i < plan.targets.length; i += 4) {
        const batch = await Promise.all(plan.targets.slice(i, i + 4).map(async target => {
            const unavailable = { key: target.key, status: 'unavailable', goals: [], truncated: false };
            if (!target.ari) return unavailable;
            try {
                const response = await api.asUser().requestTeamworkGraph(QUERY, { id: target.ari });
                if (!response.ok) return unavailable;
                return { key: target.key, ...parseGoalConnection(await response.json()) };
            } catch {
                return unavailable;
            }
        }));
        results.push(...batch);
    }
    return { source: 'jira_and_teamwork_graph', projectKey: request.projectKey,
        jiraCoverage: { truncated: jira.truncated, omittedDependencies },
        ...summarizeGoalExposure(plan, results) };
}
