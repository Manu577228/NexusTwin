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

export function verifyRecovery(candidate, constraints) {
    const {
        maxCost,
        deadline,
        minProbability = 0.9,
        requireWorstCase = false
    } = constraints ?? {};

    const simulation = candidate?.simulation;

    const valid =
        Number.isFinite(maxCost) &&
        maxCost >= 0 &&
        Number.isFinite(deadline) &&
        deadline > 0 &&
        Number.isFinite(minProbability) &&
        minProbability >= 0 &&
        minProbability <= 1 &&
        typeof requireWorstCase === 'boolean' &&
        Number.isFinite(candidate?.cost) &&
        candidate.cost >= 0 &&
        Number.isFinite(simulation?.onTimeProbability) &&
        simulation.onTimeProbability >= 0 &&
        simulation.onTimeProbability <= 1 &&
        Number.isFinite(simulation?.worstCase) &&
        simulation.worstCase >= 0;

    if (!valid) {
        throw new Error('Invalid verification evidence');
    }

    const violations = [];

    function check(rule, actual, limit, passes, message) {
        if (!passes) {
            violations.push({
                rule,
                actual,
                limit,
                message
            });
        }
    }

    check(
        'RECOVERY_BUDGET',
        candidate.cost,
        maxCost,
        candidate.cost <= maxCost,
        'Recovery budget exceeded'
    );

    check(
        'MODEL_DEADLINE_PROBABILITY',
        simulation.onTimeProbability,
        minProbability,
        simulation.onTimeProbability >= minProbability,
        'Modeled on-time probability is too low'
    );

    if (requireWorstCase) {
        check(
            'BOUNDED_WORST_CASE_DEADLINE',
            simulation.worstCase,
            deadline,
            simulation.worstCase <= deadline,
            'Worst-case modeled completion exceeds deadline'
        );
    }

    return {
        verified: violations.length === 0,
        violations,
        constraintCount: requireWorstCase ? 3 : 2,
        scope: 'Encoded constraints under simulation assumptions'
    };
}
