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
    analyzeCascade
} from '../cascade/NexusCascade.js';

export function discoverScenarios(graph, maxFailures = 2) {
    if (![1, 2].includes(maxFailures)) {
        throw new Error('Supported failure counts are 1 and 2');
    }

    const nodes = graph.toJSON().nodes;

    if (nodes.length > 100) {
        throw new Error('Scenario discovery supports up to 100 nodes');
    }

    const singles = new Map();
    const scenarios = [];

    function buildScenario(ids) {
        const cascade = analyzeCascade(graph, ids);

        const strongestSingle = Math.max(
            ...ids.map(id =>
                singles.get(id)?.metrics.totalImpacted ??
                cascade.metrics.totalImpacted
            )
        );

        return {
            id: ids.join('+'),
            disrupted: ids.map(id => graph.getNode(id)),
            ...cascade,
            incrementalImpact:
                cascade.metrics.totalImpacted - strongestSingle
        };
    }

    for (const node of nodes) {
        const scenario = buildScenario([node.id]);

        singles.set(node.id, scenario);
        scenarios.push(scenario);
    }

    if (maxFailures === 2) {
        for (let i = 0; i < nodes.length; i++) {
            for (let j = i + 1; j < nodes.length; j++) {
                scenarios.push(buildScenario([
                    nodes[i].id,
                    nodes[j].id
                ]));
            }
        }
    }

    scenarios.sort((a, b) =>
        b.metrics.totalImpacted - a.metrics.totalImpacted ||
        a.sources.length - b.sources.length ||
        b.incrementalImpact - a.incrementalImpact ||
        a.id.localeCompare(b.id)
    );

    return {
        source: 'synthetic',
        totalScenarios: scenarios.length,
        singleFailures: nodes.length,
        pairedFailures: scenarios.length - nodes.length,
        worstCase: scenarios[0] ?? null,
        scenarios
    };
}
