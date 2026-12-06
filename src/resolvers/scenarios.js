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

import {
    createAtlasPayGraph
} from '../core/scenarios/atlaspay.js';

import {
    discoverScenarios
} from '../core/scenarios/BlackSwan.js';

import {
    analyzeCascade
} from '../core/cascade/NexusCascade.js';

export function registerScenarioResolvers(resolver) {
    resolver.define('blackswan:discover', ({ payload }) => {
        const maxFailures = payload?.maxFailures ?? 2;

        return discoverScenarios(
            createAtlasPayGraph(),
            maxFailures
        );
    });

    resolver.define('cascade:analyze', ({ payload }) => {
        const ids = payload?.nodeIds;

        if (!Array.isArray(ids) ||
            ids.length < 1 ||
            ids.length > 10 ||
            ids.some(id => typeof id !== 'string')) {
            throw new Error('Invalid disruption selection');
        }

        return analyzeCascade(
            createAtlasPayGraph(),
            ids
        );
    });
}
