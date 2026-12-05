export function verifyRecovery(candidate, constraints) {
    const {
        maxCost,
        deadline,
        minProbability = 0.9,
        requireWorstCase = false
    } = constraints;

    const violations = [];

    if (candidate.cost > maxCost) {
        violations.push({
            rule: 'RECOVERY_BUDGET',
            actual: candidate.cost,
            limit: maxCost,
            message: 'Recovery budget exceeded'
        });
    }

    if (candidate.simulation.onTimeProbability <
        minProbability) {
        violations.push({
            rule: 'MODEL_DEADLINE_PROBABILITY',
            actual: candidate.simulation.onTimeProbability,
            limit: minProbability,
            message: 'Modeled on-time probability is too low'
        });
    }

    if (requireWorstCase &&
        candidate.simulation.worstCase > deadline) {
        violations.push({
            rule: 'BOUNDED_WORST_CASE_DEADLINE',
            actual: candidate.simulation.worstCase,
            limit: deadline,
            message: 'Worst-case modeled completion exceeds deadline'
        });
    }

    return {
        verified: violations.length === 0,
        violations,
        constraintCount: requireWorstCase ? 3 : 2,
        scope: 'Encoded constraints under simulation assumptions'
    };
}
