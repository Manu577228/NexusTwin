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

export function analyzeCascade(graph, disruptedIds) {
    if (!Array.isArray(disruptedIds) ||
        disruptedIds.length === 0) {
        throw new Error('At least one disruption is required');
    }

    const sources = [...new Set(disruptedIds)];

    for (const id of sources) {
        if (!graph.getNode(id)) {
            throw new Error(`Unknown component: ${id}`);
        }
    }

    const disrupted = new Set(sources);
    const distances = new Map(
        sources.map(id => [id, 0])
    );

    const queue = [...sources];

    for (let i = 0; i < queue.length; i++) {
        const current = queue[i];

        for (const next of graph.getDependents(current)) {
            if (distances.has(next)) continue;

            distances.set(
                next,
                distances.get(current) + 1
            );

            queue.push(next);
        }
    }

    const affected = queue
        .filter(id => !disrupted.has(id))
        .map(id => ({
            ...graph.getNode(id),
            distance: distances.get(id)
        }));

    const totalNodes = graph.toJSON().nodes.length;
    const totalImpacted = sources.length + affected.length;

    const affectedTeams = [...new Set(
        queue.map(id => graph.getNode(id).team)
            .filter(Boolean)
    )].sort();

    return {
        sources,
        affected,
        affectedTeams,
        metrics: {
            disruptedCount: sources.length,
            blastRadius: affected.length,
            totalImpacted,
            cascadeDepth: Math.max(0, ...distances.values()),
            impactPercentage: Number(
                (totalImpacted / totalNodes * 100).toFixed(2)
            )
        }
    };
}
