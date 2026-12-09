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
    NexusGraph
} from '../../core/graph/NexusGraph.js';
import { remainingEstimateDays } from '../../core/simulation/DurationModel.js';

export function buildJiraGraph(issues) {
    const graph = new NexusGraph();
    const known = new Set();
    const omitted = new Set();

    for (const issue of issues) {
        if (!issue.key || known.has(issue.key)) continue;

        const fields = issue.fields ?? {};
        const remainingDays = remainingEstimateDays(fields.timetracking?.remainingEstimateSeconds);

        graph.addNode({
            id: issue.key,
            label: fields.summary ?? issue.key,
            team: fields.project?.key ?? 'Unknown',
            type: fields.issuetype?.name ?? 'Unknown',
            status: fields.status?.name ?? 'Unknown',
            priority: fields.priority?.name ?? 'Unknown',
            source: 'jira',
            ...(remainingDays === null ? {} : { remainingEstimateDays: remainingDays })
        });

        known.add(issue.key);
    }

    for (const issue of issues) {
        if (!known.has(issue.key)) continue;

        for (const link of issue.fields?.issuelinks ?? []) {
            const outward = link.type?.outward?.toLowerCase();
            const inward = link.type?.inward?.toLowerCase();

            if (outward !== 'blocks' ||
                inward !== 'is blocked by') {
                continue;
            }

            let source;
            let target;

            if (link.outwardIssue) {
                source = issue.key;
                target = link.outwardIssue.key;
            } else if (link.inwardIssue) {
                source = link.inwardIssue.key;
                target = issue.key;
            }

            if (!source || !target || source === target) {
                continue;
            }

            if (!known.has(source) || !known.has(target)) {
                omitted.add(`${source}->${target}`);
                continue;
            }

            graph.addDependency(source, target);
        }
    }

    return {
        graph,
        omittedDependencies: omitted.size
    };
}
