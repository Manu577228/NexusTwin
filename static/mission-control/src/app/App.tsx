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
  lazy,
  Suspense,
  useState
} from 'react';

import AppShell, { navigation } from
  '../components/layout/AppShell';

import type { PageId } from
  '../components/layout/AppShell';

import Overview from
  '../features/dashboard/Overview';

const GraphDashboard = lazy(() =>
  import('../features/graph/GraphDashboard')
);

const BlackSwanLab = lazy(() =>
  import('../features/blackswan/BlackSwanLab')
);

const JiraIntelligence = lazy(() =>
  import('../features/integrations/JiraIntelligence')
);

const IntelligenceStudio = lazy(() =>
  import('../features/intelligence/IntelligenceStudio')
);

const RiskIntelligence = lazy(() =>
  import('../features/risk/RiskIntelligence')
);

const DecisionCenter = lazy(() =>
  import('../features/decisions/DecisionCenter')
);

const AgentCenter = lazy(() =>
  import('../features/agents/AgentCenter')
);

const ContractStudio = lazy(() =>
  import('../features/contracts/ContractStudio')
);

export default function App() {
  const [page, setPage] = useState<PageId>('overview');

  const current = navigation.find(
    item => item.id === page
  );

  const isIntelligence = page === 'simulation' || page === 'chronos' ||
    page === 'optimization' || page === 'verification';

  return (
    <AppShell page={page} onNavigate={setPage}>
      <Suspense fallback={
        <section className="graph-panel" role="status">
          Initializing intelligence module...
        </section>
      }>
        {page === 'overview' ? (
          <Overview onNavigate={setPage} />
        ) : page === 'graph' ? (
          <GraphDashboard />
        ) : page === 'blackswan' ? (
          <BlackSwanLab />
        ) : page === 'integrations' ? (
          <JiraIntelligence />
        ) : page === 'risk' ? (
          <RiskIntelligence />
        ) : page === 'execution' || page === 'history' ? (
          <DecisionCenter />
        ) : page === 'agents' ? (
          <AgentCenter />
        ) : page === 'contracts' ? (
          <ContractStudio />
        ) : isIntelligence ? (
          <IntelligenceStudio mode={page} onNavigate={setPage} />
        ) : (
          <section className="graph-panel">
            <span className="eyebrow">PLANNED MODULE</span>
            <h2>{current?.label}</h2>
            <p>This module is not implemented yet.</p>
            <button onClick={() => setPage('overview')}>
              Return to Mission Control
            </button>
          </section>
        )}
      </Suspense>
    </AppShell>
  );
}
