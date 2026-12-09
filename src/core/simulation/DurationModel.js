// A workday conversion is an explicit model assumption, not a calendar forecast.
export const HOURS_PER_DAY = 8;
export const FALLBACK_DAYS = 3;
const SECONDS_PER_DAY = HOURS_PER_DAY * 3600;

export function remainingEstimateDays(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0 || seconds > 365 * SECONDS_PER_DAY) {
        return null;
    }
    return seconds / SECONDS_PER_DAY;
}

export function resolveDurations(graph, source) {
    const nodes = graph.toJSON().nodes;
    const entries = [];
    for (const node of nodes) {
        const days = node.remainingEstimateDays;
        if (source === 'jira' && Number.isFinite(days) && days >= 0 && days <= 365) {
            entries.push([node.id, days]);
        }
    }
    return {
        durations: Object.fromEntries(entries),
        basis: {
            estimatedNodes: entries.length,
            fallbackNodes: nodes.length - entries.length,
            hoursPerDay: HOURS_PER_DAY,
            fallbackDays: FALLBACK_DAYS
        }
    };
}
