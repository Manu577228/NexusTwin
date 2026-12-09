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

import { randomUUID, createHash } from 'node:crypto';
import { verifyRecovery } from '../verification/Axiom.js';

export function createDecisionRecord({
    owner,
    projectKey,
    snapshot,
    optimization,
    constraints
}) {
    if (typeof owner !== 'string' || !owner) {
        throw new Error('Authenticated owner required');
    }

    if (!optimization?.feasible || !optimization.best) {
        throw new Error('No feasible recovery strategy');
    }

    const candidate = optimization.best;
    const verification = verifyRecovery(candidate, constraints);

    if (!verification.verified) {
        throw new Error('Recovery strategy violates constraints');
    }

    const evidence = {
        snapshotId: snapshot.snapshotId,
        source: snapshot.source,
        projectKey: projectKey || null,
        constraints,
        actions: candidate.actions,
        cost: candidate.cost,
        simulation: {
            mean: candidate.simulation.mean,
            p90: candidate.simulation.p90,
            worstCase: candidate.simulation.worstCase,
            onTimeProbability:
                candidate.simulation.onTimeProbability,
            ...(candidate.simulation.model ? { model: candidate.simulation.model } : {})
        },
        verification
    };

    const digest = createHash('sha256')
        .update(JSON.stringify(evidence))
        .digest('hex');

    return {
        id: randomUUID(),
        owner,
        status: 'pending_approval',
        createdAt: new Date().toISOString(),
        evidence,
        digest,
        execution: null
    };
}

export function validateDecision(record, owner) {
    if (!record || record.owner !== owner) {
        throw new Error('Decision unavailable');
    }

    const digest = createHash('sha256')
        .update(JSON.stringify(record.evidence))
        .digest('hex');

    if (digest !== record.digest) {
        throw new Error('Decision evidence integrity failure');
    }

    // Pre-v2 strict decisions stored a rounded worst-case value. They must
    // be recomputed before approval rather than trusted at a close boundary.
    if (record.evidence.constraints.requireWorstCase &&
        record.evidence.simulation.model?.version !== '2.0') {
        throw new Error('Legacy strict decision requires a new experiment');
    }

    const verification = verifyRecovery({
        cost: record.evidence.cost,
        simulation: record.evidence.simulation
    }, record.evidence.constraints);

    if (!verification.verified) {
        throw new Error('Decision constraints no longer satisfied');
    }

    return record;
}

export function buildRecoveryTask(record) {
    const evidence = record.evidence;

    const actions = evidence.actions
        .filter(action => action.reduction > 0);

    if (!actions.length) {
        throw new Error('No recovery intervention required');
    }

    const lines = [
        'NexusTwin verified recovery proposal',
        `Decision ID: ${record.id}`,
        `Snapshot: ${evidence.snapshotId}`,
        `Recovery effort: ${evidence.cost} points`,
        `Modeled completion: ${evidence.simulation.mean} days`,
        `Modeled on-time rate: ${
            (evidence.simulation.onTimeProbability * 100).toFixed(1)
        }%`,
        '',
        ...actions.map(action =>
            `${action.component}: ${action.action}; ` +
            `modeled reduction ${action.reduction} days`
        ),
        '',
        'Human-approved proposal. Implementation requires engineering review.',
        'Simulation estimates are based on illustrative assumptions.'
    ];

    return {
        summary: `NexusTwin recovery plan ${record.id.slice(0, 8)}`,
        description: {
            type: 'doc',
            version: 1,
            content: lines.map(line => ({
                type: 'paragraph',
                content: line
                    ? [{ type: 'text', text: line }]
                    : []
            }))
        }
    };
}
