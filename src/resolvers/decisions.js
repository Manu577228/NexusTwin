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

import api, { route } from '@forge/api';

import {
    getDecision,
    listDecisions,
    saveDecision,
    claimExecution
} from '../storage/DecisionRepository.js';

import {
    validateDecision,
    buildRecoveryTask
} from '../core/execution/DecisionRecord.js';

import {
    fetchJiraIssues
} from '../integrations/jira/JiraClient.js';

import {
    buildJiraGraph
} from '../integrations/jira/JiraGraphAdapter.js';

import {
    createSnapshot
} from '../core/state/NexusState.js';

function ownerOf(context) {
    if (!context?.accountId) {
        throw new Error('Authentication required');
    }

    return context.accountId;
}

export function registerDecisionResolvers(resolver) {
    resolver.define('decisions:list',
        async ({ context, payload }) => {
            return listDecisions(
                ownerOf(context),
                payload?.cursor
            );
        }
    );

    resolver.define('decisions:execute',
        async ({ context, payload }) => {

            const owner = ownerOf(context);

            if (payload?.confirmed !== true) {
                throw new Error('Explicit approval required');
            }

            const record = validateDecision(
                await getDecision(owner, payload.decisionId),
                owner
            );

            if (record.status !== 'pending_approval') {
                throw new Error('Decision already processed');
            }

            if (record.evidence.source !== 'jira') {
                throw new Error(
                    'Synthetic experiments cannot modify Jira'
                );
            }

            const projectKey = record.evidence.projectKey;

            const result = await fetchJiraIssues(projectKey);
            const { graph, omittedDependencies } =
                buildJiraGraph(result.issues);

            if (result.truncated || omittedDependencies > 0) {
                throw new Error(
                    'Incomplete dependency graph. Execution blocked.'
                );
            }

            const current = createSnapshot(graph, 'jira');

            if (current.snapshotId !== record.evidence.snapshotId) {
                throw new Error(
                    'Organizational state changed. Run a new experiment.'
                );
            }

            const task = buildRecoveryTask(record);

            const issueTypeId = payload?.issueTypeId;

            if (typeof issueTypeId !== 'string' ||
                !/^\d{1,20}$/.test(issueTypeId)) {
                throw new Error('Valid Jira issue type ID required');
            }

            await claimExecution(record);

            record.status = 'executing';
            record.approvedAt = new Date().toISOString();

            await saveDecision(record);

            try {
                const response = await api.asUser().requestJira(
                    route`/rest/api/3/issue`,
                    {
                        method: 'POST',
                        headers: {
                            Accept: 'application/json',
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({
                            fields: {
                                project: { key: projectKey },
                                issuetype: { id: issueTypeId },
                                summary: task.summary,
                                description: task.description
                            }
                        })
                    }
                );

                if (!response.ok) {
                    throw new Error(
                        `Jira creation failed (${response.status})`
                    );
                }

                const created = await response.json();

                record.status = 'executed';
                record.execution = {
                    issueKey: created.key,
                    executedAt: new Date().toISOString()
                };

                await saveDecision(record);

                return record;
            } catch (error) {
                record.status = 'reconciliation_required';

                record.execution = {
                    failedAt: new Date().toISOString(),
                    message: 'Check Jira before attempting another execution.'
                };

                await saveDecision(record);

                throw error;
            }
        }
    );
}
