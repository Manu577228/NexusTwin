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

export async function fetchJiraIssues(projectKey) {
    if (
        typeof projectKey !== 'string' ||
        !/^[A-Z][A-Z0-9_]{0,49}$/.test(projectKey)
    ) {
        throw new Error('Invalid Jira project key');
    }

    const limit = 100;
    const issues = [];
    const seenTokens = new Set();

    let nextPageToken;
    let truncated = false;

    do {
        const body = {
            jql: `project = "${projectKey}" ORDER BY key ASC`,
            maxResults: Math.min(50, limit - issues.length),
            fields: [
                'summary',
                'project',
                'issuetype',
                'status',
                'priority',
                'issuelinks',
                'timetracking'
            ]
        };

        if (nextPageToken) {
            body.nextPageToken = nextPageToken;
        }

        const response = await api.asUser().requestJira(
            route`/rest/api/3/search/jql`,
            {
                method: 'POST',
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(body)
            }
        );

        if (!response.ok) {
            throw new Error(
                `Jira search failed (${response.status})`
            );
        }

        const data = await response.json();

        issues.push(...(data.issues ?? []));
        nextPageToken = data.nextPageToken;

        if (data.isLast === true) {
            nextPageToken = undefined;
        }

        if (issues.length >= limit) {
            truncated = Boolean(nextPageToken) ||
                issues.length > limit;
            break;
        }

        if (nextPageToken) {
            if (seenTokens.has(nextPageToken)) {
                throw new Error('Invalid Jira pagination response');
            }

            seenTokens.add(nextPageToken);
        }

    } while (nextPageToken);

    return {
        issues: issues.slice(0, limit),
        truncated
    };
}
