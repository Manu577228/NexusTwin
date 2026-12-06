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

import { kvs, WhereConditions } from '@forge/kvs';

function prefix(owner) {
    if (typeof owner !== 'string' || !owner) {
        throw new Error('Authentication required');
    }

    return `decision:${owner}:`;
}

function key(owner, id) {
    if (typeof id !== 'string' ||
        !/^[a-f0-9-]{36}$/.test(id)) {
        throw new Error('Invalid decision ID');
    }

    return `${prefix(owner)}${id}`;
}

export async function saveDecision(record) {
    await kvs.set(
        key(record.owner, record.id),
        record
    );

    return record;
}

export async function getDecision(owner, id) {
    return kvs.get(key(owner, id));
}

export async function listDecisions(owner, cursor) {
    let query = kvs.query()
        .where(
            'key',
            WhereConditions.beginsWith(prefix(owner))
        )
        .limit(20);

    if (cursor) {
        query = query.cursor(cursor);
    }

    const result = await query.getMany();

    return {
        records: result.results
            .map(item => item.value)
            .sort((a, b) =>
                b.createdAt.localeCompare(a.createdAt)
            ),
        cursor: result.nextCursor ?? null
    };
}

export async function claimExecution(record) {
    await kvs.set(
        `execution:${record.owner}:${record.id}`,
        {
            claimedAt: new Date().toISOString()
        },
        {
            keyPolicy: 'FAIL_IF_EXISTS'
        }
    );
}
