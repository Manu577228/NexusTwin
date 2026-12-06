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

export function analyzeRisk(graph) {
    const { nodes, edges } = graph.toJSON();
    const topology = graph.topologicalSort();

    const risks = nodes.map(node => {
        const incoming = graph.getDependencies(node.id);
        const outgoing = graph.getDependents(node.id);
        const affected = graph.blastRadius(node.id);

        const reach = affected.length /
            Math.max(1, nodes.length - 1);

        const concentration = outgoing.length /
            Math.max(1, nodes.length - 1);

        const score = Math.round(
            100 * (0.75 * reach + 0.25 * concentration)
        );

        return {
            id: node.id,
            label: node.label,
            team: node.team,
            score,
            incoming: incoming.length,
            outgoing: outgoing.length,
            downstream: affected.length,
            severity:
                score >= 70 ? 'critical' :
                score >= 40 ? 'high' :
                score >= 20 ? 'medium' : 'low',
            evidence: {
                dependencies: incoming,
                dependents: outgoing,
                affected: affected.map(n => n.id)
            }
        };
    }).sort((a, b) =>
        b.score - a.score || a.id.localeCompare(b.id)
    );

    return {
        components: nodes.length,
        dependencies: edges.length,
        critical: risks.filter(
            r => r.severity === 'critical'
        ).length,
        high: risks.filter(
            r => r.severity === 'high'
        ).length,
        averageRisk: risks.length
            ? Number((
                risks.reduce((sum, r) => sum + r.score, 0) /
                risks.length
            ).toFixed(2))
            : 0,
        hasCycle: topology.hasCycle,
        unresolved: topology.unresolved,
        bottlenecks: risks.filter(
            r => r.incoming >= 2 && r.outgoing > 0
        ),
        risks,
        methodology: {
            reachWeight: 0.75,
            directDependentsWeight: 0.25,
            classification: 'Structural risk heuristic',
            calibrated: false
        }
    };
}
