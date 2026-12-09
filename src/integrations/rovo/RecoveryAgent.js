import { createAtlasPayGraph } from '../../core/scenarios/atlaspay.js';
import { parseRecoveryRequest, calculateRecoveryPreview } from '../../core/intelligence/RecoveryPreview.js';
import { fetchJiraIssues } from '../jira/JiraClient.js';
import { buildJiraGraph } from '../jira/JiraGraphAdapter.js';

// JiraClient uses api.asUser(), preserving the invoking user's Jira permissions.
// DEMO is explicit; a live fetch failure must never fall back to synthetic data.
export async function previewRecovery(payload) {
    const request = parseRecoveryRequest(payload);
    if (request.projectKey === 'DEMO') {
        return calculateRecoveryPreview(createAtlasPayGraph(), request, {
            truncated: false, omittedDependencies: 0
        });
    }
    const result = await fetchJiraIssues(request.projectKey);
    const { graph, omittedDependencies } = buildJiraGraph(result.issues);
    return calculateRecoveryPreview(graph, request, {
        truncated: result.truncated, omittedDependencies
    });
}
