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

export class NexusGraph {
    constructor() {
        this.nodes = new Map();
        this.outgoing = new Map();
        this.incoming = new Map();
    }

    addNode(node) {
        if (!node || typeof node.id !== 'string' || !node.id) {
            throw new Error('Invalid node ID');
        }

        if (this.nodes.has(node.id)) {
            throw new Error(`Duplicate node: ${node.id}`);
        }

        this.nodes.set(node.id, { ...node });
        this.outgoing.set(node.id, new Set());
        this.incoming.set(node.id, new Set());

        return this;
    }

    addDependency(source, target) {
        if (!this.nodes.has(source) ||
            !this.nodes.has(target)) {
            throw new Error('Dependency references unknown node');
        }

        if (source === target) {
            throw new Error('Self-dependency is not allowed');
        }

        this.outgoing.get(source).add(target);
        this.incoming.get(target).add(source);

        return this;
    }

    getNode(id) {
        const node = this.nodes.get(id);
        return node ? { ...node } : null;
    }

    getDependencies(id) {
        return [...(this.incoming.get(id) || [])];
    }

    getDependents(id) {
        return [...(this.outgoing.get(id) || [])];
    }

    blastRadius(source) {
        if (!this.nodes.has(source)) {
            throw new Error(`Unknown node: ${source}`);
        }

        const visited = new Set([source]);
        const queue = [source];
        const distances = new Map([[source, 0]]);

        for (let i = 0; i < queue.length; i++) {
            const current = queue[i];

            for (const next of this.outgoing.get(current)) {
                if (visited.has(next)) continue;

                visited.add(next);
                distances.set(
                    next,
                    distances.get(current) + 1
                );

                queue.push(next);
            }
        }

        return queue.slice(1).map(id => ({
            ...this.getNode(id),
            distance: distances.get(id)
        }));
    }

    topologicalSort() {
        const degree = new Map();
        const queue = [];

        for (const id of this.nodes.keys()) {
            const count = this.incoming.get(id).size;

            degree.set(id, count);

            if (count === 0) queue.push(id);
        }

        for (let i = 0; i < queue.length; i++) {
            for (const next of this.outgoing.get(queue[i])) {
                const count = degree.get(next) - 1;

                degree.set(next, count);

                if (count === 0) queue.push(next);
            }
        }

        return {
            order: queue,
            hasCycle: queue.length !== this.nodes.size,
            unresolved: [...this.nodes.keys()]
                .filter(id => degree.get(id) > 0)
        };
    }

    rankByImpact() {
        return [...this.nodes.keys()]
            .map(id => ({
                id,
                label: this.nodes.get(id).label,
                directDependents: this.outgoing.get(id).size,
                affectedNodes: this.blastRadius(id).length
            }))
            .sort((a, b) =>
                b.affectedNodes - a.affectedNodes ||
                a.id.localeCompare(b.id)
            );
    }

    toJSON() {
        const edges = [];

        for (const [source, targets] of this.outgoing) {
            for (const target of targets) {
                edges.push({ source, target });
            }
        }

        return {
            nodes: [...this.nodes.values()]
                .map(node => ({ ...node })),
            edges
        };
    }
}
