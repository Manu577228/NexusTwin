// The graph API is supplementary evidence, never a replacement for the Jira twin.
export const GOAL_LOOKUP_LIMIT = 8;
const CLOUD_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function prepareGoalLookups(graph, issueRows, selected, cloudId) {
    if (typeof cloudId !== 'string' || !CLOUD_ID.test(cloudId)) {
        throw new Error('Trusted Jira cloud context unavailable');
    }
    for (const id of selected) {
        if (!graph.getNode(id)) throw new Error('Work item not present in loaded project: ' + id);
    }
    const affected = new Set(selected);
    for (const id of selected) {
        for (const node of graph.blastRadius(id)) affected.add(node.id);
    }
    const unique = new Set(selected);
    // Direct disruptions first, then downstream components in stable order.
    const ordered = [...unique, ...[...affected].filter(id => !unique.has(id)).sort()];
    const issueIds = new Map(issueRows.filter(issue => typeof issue.id === 'string' &&
        /^[0-9]+$/.test(issue.id)).map(issue => [issue.key, issue.id]));
    const targets = ordered.slice(0, GOAL_LOOKUP_LIMIT).map(key => ({
        key, ari: issueIds.has(key) ? 'ari:cloud:jira:' + cloudId + ':issue/' + issueIds.get(key) : null
    }));
    return { totalAffected: ordered.length, capped: ordered.length > GOAL_LOOKUP_LIMIT, targets };
}

export function parseGoalConnection(document) {
    const connection = document?.data?.jiraWorkItemGoals;
    if (document?.errors?.length || !Array.isArray(connection?.edges) ||
        typeof connection.pageInfo?.hasNextPage !== 'boolean') {
        return { status: 'unavailable', goals: [], truncated: false };
    }
    const goals = connection.edges.flatMap(edge => {
        const node = edge?.node;
        if (typeof node?.id !== 'string') return [];
        return [{ id: node.id, key: node.key ?? null, name: node.name ?? null,
            archived: node.archived ?? null, dueDateEndedAt: node.dueDateEndedAt ?? null }];
    });
    return { status: goals.length ? 'linked' : 'empty_or_filtered', goals,
        truncated: connection.pageInfo.hasNextPage || goals.length !== connection.edges.length };
}

export function summarizeGoalExposure(plan, results) {
    const goals = new Map();
    for (const result of results) {
        for (const goal of result.goals) {
            if (!goals.has(goal.id)) goals.set(goal.id, { ...goal, workItems: [] });
            const linked = goals.get(goal.id).workItems;
            if (!linked.includes(result.key)) linked.push(result.key);
        }
    }
    return {
        affectedWorkItems: plan.totalAffected,
        lookupLimit: GOAL_LOOKUP_LIMIT,
        capped: plan.capped,
        queriedWorkItems: results.map(({ key, status, truncated }) => ({ key, status, truncated })),
        linkedGoals: [...goals.values()].sort((a, b) => a.id.localeCompare(b.id)),
        limitations: [
            'Linked goals indicate dependency exposure, not predicted goal failure.',
            'Empty results may mean no visible linked goals, missing grants, or unsynchronized graph data.',
            'Results are permission-filtered and limited to eight affected items and 25 goals per item.',
            'No Jira or goal changes were performed.'
        ]
    };
}
