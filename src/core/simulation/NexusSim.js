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

function randomGenerator(seed) {
    let state = seed >>> 0;

    return () => {
        state = (
            Math.imul(1664525, state) + 1013904223
        ) >>> 0;

        return state / 4294967296;
    };
}

function percentile(sorted, p) {
    if (!sorted.length) return 0;

    const index = Math.max(
        0,
        Math.ceil(sorted.length * p) - 1
    );

    return sorted[index];
}

export function simulate(graph, options = {}) {
    const {
        disruptions = {},
        reductions = {},
        durations = {},
        iterations = 500,
        seed = 42,
        deadline = 20
    } = options;

    if (!Number.isInteger(iterations) ||
        iterations < 1 || iterations > 2000) {
        throw new Error('Invalid iteration count');
    }

    if (!Number.isInteger(seed) ||
        !Number.isFinite(deadline) || deadline <= 0) {
        throw new Error('Invalid simulation parameters');
    }

    const topology = graph.topologicalSort();

    if (topology.hasCycle) {
        throw new Error(
            'Simulation requires an acyclic dependency graph'
        );
    }

    const order = topology.order;
    const known = new Set(order);

    for (const values of [
        disruptions, reductions, durations
    ]) {
        for (const [id, value] of Object.entries(values)) {
            if (!known.has(id) ||
                !Number.isFinite(value) ||
                value < 0 || value > 365) {
                throw new Error('Invalid component parameter');
            }
        }
    }

    const random = randomGenerator(seed);
    // Assign random draws by stable ID, not graph insertion order. Equivalent
    // graph snapshots must produce the same simulated experiment.
    const sampleOrder = [...order].sort();

    const dependencies = new Map(
        order.map(id => [id, graph.getDependencies(id)])
    );

    function calculate(mode) {
        const finish = new Map();
        const factors = mode === 'worst' ? null : new Map(
            sampleOrder.map(id => [id, 0.75 + random() * 0.5])
        );
        let completion = 0;

        for (const id of order) {
            let start = 0;

            for (const dependency of dependencies.get(id)) {
                start = Math.max(
                    start,
                    finish.get(dependency) ?? 0
                );
            }

            const base = durations[id] ?? 3;

            const factor = mode === 'worst'
                ? 1.25
                : factors.get(id);

            const disruption = Math.max(
                0,
                (disruptions[id] ?? 0) -
                (reductions[id] ?? 0)
            );

            const end = start + base * factor + disruption;

            finish.set(id, end);
            completion = Math.max(completion, end);
        }

        return completion;
    }

    const samples = [];

    let onTime = 0;
    let total = 0;

    for (let i = 0; i < iterations; i++) {
        const completion = calculate('sample');

        samples.push(completion);
        total += completion;

        if (completion <= deadline) onTime++;
    }

    samples.sort((a, b) => a - b);

    const round = value => Number(value.toFixed(3));

    return {
        iterations,
        seed,
        deadline,
        mean: round(total / iterations),
        p50: round(percentile(samples, 0.50)),
        p90: round(percentile(samples, 0.90)),
        p95: round(percentile(samples, 0.95)),
        // Keep the actual bound for verification; rounding is presentation only.
        worstCase: calculate('worst'),
        onTimeProbability: onTime / iterations,
        distribution: samples.map(round),
        model: {
            version: '2.0',
            inputs: {
                disruptions: Object.fromEntries(Object.entries(disruptions).sort()),
                reductions: Object.fromEntries(Object.entries(reductions).sort()),
                durations: Object.fromEntries(Object.entries(durations).sort()),
                iterations,
                seed,
                deadline
            }
        },
        assumptions: {
            unit: 'days',
            defaultDuration: 3,
            durationUncertainty: 'Uniform multiplier 0.75–1.25',
            dependencyRule: 'Finish-to-start',
            unlimitedParallelCapacity: true,
            calibratedFromHistory: false
        }
    };
}
