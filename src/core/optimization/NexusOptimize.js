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

import { simulate } from '../simulation/NexusSim.js';
import { verifyRecovery } from '../verification/Axiom.js';

export function optimizeRecovery(graph, options) {
    const {
        disruptions,
        deadline,
        maxCost,
        minProbability = 0.9,
        requireWorstCase = false,
        seed = 42,
        iterations = 500,
        durations = {}
    } = options;

    const ids = Object.keys(disruptions).sort();

    if (ids.length < 1 || ids.length > 3) {
        throw new Error('Select one to three disruptions');
    }

    if (!Number.isFinite(maxCost) || maxCost < 0 ||
        !Number.isFinite(minProbability) ||
        minProbability < 0 || minProbability > 1) {
        throw new Error('Invalid recovery constraints');
    }

    const candidates = [];

    const levels = [
        { fraction: 0, cost: 0, label: 'No intervention' },
        { fraction: 0.5, cost: 2, label: 'Partial mitigation' },
        { fraction: 1, cost: 5, label: 'Full mitigation' }
    ];

    function search(index, actions, reductions, cost) {
        if (index === ids.length) {
            const simulation = simulate(graph, {
                disruptions,
                reductions,
                durations,
                deadline,
                seed,
                iterations
            });

            candidates.push({
                actions,
                reductions,
                cost,
                simulation
            });

            return;
        }

        const id = ids[index];

        for (const level of levels) {
            const reduction =
                disruptions[id] * level.fraction;

            search(
                index + 1,
                [...actions, {
                    component: id,
                    action: level.label,
                    reduction,
                    cost: level.cost
                }],
                { ...reductions, [id]: reduction },
                cost + level.cost
            );
        }
    }

    search(0, [], {}, 0);

    candidates.sort((a, b) =>
        a.cost - b.cost ||
        a.simulation.mean - b.simulation.mean
    );

    const counterexamples = [];
    let best = null;

    for (const candidate of candidates) {
        const verification = verifyRecovery(candidate, {
            maxCost,
            deadline,
            minProbability,
            requireWorstCase
        });

        if (verification.verified) {
            best = { ...candidate, verification };
            break;
        }

        counterexamples.push({
            cost: candidate.cost,
            actions: candidate.actions,
            violations: verification.violations
        });
    }

    return {
        evaluatedCandidates: candidates.length,
        rejectedBeforeSelection: counterexamples.length,
        feasible: best !== null,
        best,
        counterexamples,
        costUnit: 'Illustrative recovery effort points',
        searchMethod: 'Bounded exhaustive search with constraint filtering'
    };
}
