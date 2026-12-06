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
    createAtlasPayGraph
} from '../core/scenarios/atlaspay.js';

export function registerGraphResolvers(resolver) {

    resolver.define('graph:getSnapshot', () => {
        const graph = createAtlasPayGraph();
        const snapshot = graph.toJSON();
        const topology = graph.topologicalSort();

        return {
            schemaVersion: '1.0',
            source: 'synthetic',
            organization: 'AtlasPay Engineering',
            generatedAt: new Date().toISOString(),

            nodes: snapshot.nodes,
            edges: snapshot.edges,

            metrics: {
                totalNodes: snapshot.nodes.length,
                totalDependencies: snapshot.edges.length,
                hasCycle: topology.hasCycle,
                totalTeams: new Set(
                    snapshot.nodes.map(node => node.team)
                ).size
            },

            topology,
            impactRanking: graph.rankByImpact()
        };
    });

    resolver.define('graph:analyzeImpact', ({ payload }) => {
        const nodeId = payload?.nodeId;

        if (
            typeof nodeId !== 'string' ||
            nodeId.length === 0 ||
            nodeId.length > 128
        ) {
            throw new Error('Invalid node ID');
        }

        const graph = createAtlasPayGraph();
        const source = graph.getNode(nodeId);

        if (!source) {
            throw new Error('Unknown graph node');
        }

        const affected = graph.blastRadius(nodeId);
        const snapshot = graph.toJSON();

        const affectedTeams = [
            ...new Set(affected.map(node => node.team))
        ].sort();

        const totalPossible = Math.max(
            1, snapshot.nodes.length - 1
        );

        return {
            source,
            affected,
            affectedTeams,

            metrics: {
                directDependents:
                    graph.getDependents(nodeId).length,

                blastRadius: affected.length,

                cascadeDepth: Math.max(
                    0,
                    ...affected.map(node => node.distance)
                ),

                impactPercentage: Number(
                    (
                        affected.length /
                        totalPossible * 100
                    ).toFixed(2)
                )
            },

            interpretation: 'Potential dependency impact',
            sourceType: 'synthetic'
        };
    });
}
