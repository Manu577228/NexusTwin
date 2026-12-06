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

import { createHash } from 'node:crypto';

export function createSnapshot(graph, source = 'synthetic') {
    const data = graph.toJSON();

    const nodes = data.nodes
        .map(node => Object.fromEntries(
            Object.entries(node).sort(([a], [b]) =>
                a.localeCompare(b)
            )
        ))
        .sort((a, b) => a.id.localeCompare(b.id));

    const edges = data.edges.sort((a, b) =>
        a.source.localeCompare(b.source) ||
        a.target.localeCompare(b.target)
    );

    const content = {
        schemaVersion: '1.0',
        source,
        nodes,
        edges
    };

    const hash = createHash('sha256')
        .update(JSON.stringify(content))
        .digest('hex');

    return {
        ...content,
        snapshotId: hash,
        createdAt: new Date().toISOString()
    };
}
