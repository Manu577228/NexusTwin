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

import { NexusGraph } from '../graph/NexusGraph.js';

export function createAtlasPayGraph() {
    const graph = new NexusGraph();

    const nodes = [
        {
            id: 'PAY-101',
            label: 'Payment API',
            team: 'Payments',
            type: 'service'
        },
        {
            id: 'CHK-201',
            label: 'Checkout Service',
            team: 'Checkout',
            type: 'service'
        },
        {
            id: 'FRD-301',
            label: 'Fraud Detection',
            team: 'Risk',
            type: 'service'
        },
        {
            id: 'INF-401',
            label: 'API Gateway',
            team: 'Infrastructure',
            type: 'service'
        },
        {
            id: 'QA-501',
            label: 'Integration Tests',
            team: 'Quality',
            type: 'task'
        },
        {
            id: 'QA-502',
            label: 'Regression Tests',
            team: 'Quality',
            type: 'task'
        },
        {
            id: 'REL-601',
            label: 'Production Release',
            team: 'Release Engineering',
            type: 'milestone'
        }
    ];

    for (const node of nodes) {
        graph.addNode(node);
    }

    const dependencies = [
        ['PAY-101', 'CHK-201'],
        ['PAY-101', 'FRD-301'],
        ['INF-401', 'CHK-201'],
        ['INF-401', 'FRD-301'],
        ['CHK-201', 'QA-501'],
        ['FRD-301', 'QA-501'],
        ['CHK-201', 'QA-502'],
        ['QA-501', 'REL-601'],
        ['QA-502', 'REL-601']
    ];

    for (const [source, target] of dependencies) {
        graph.addDependency(source, target);
    }

    return graph;
}
