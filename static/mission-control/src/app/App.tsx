import { useState } from 'react';

import AppShell, { navigation } from
  '../components/layout/AppShell';

import type { PageId } from
  '../components/layout/AppShell';

import Overview from
  '../features/dashboard/Overview';

import GraphDashboard from
  '../features/graph/GraphDashboard';

import BlackSwanLab from
  '../features/blackswan/BlackSwanLab';

import JiraIntelligence from
  '../features/integrations/JiraIntelligence';

import IntelligenceStudio from
  '../features/intelligence/IntelligenceStudio';

export default function App() {
  const [page, setPage] = useState<PageId>('overview');

  const current = navigation.find(
    item => item.id === page
  );

  const intelligencePages: PageId[] = [
    'simulation',
    'chronos',
    'optimization',
    'verification'
  ];

  return (
    <AppShell page={page} onNavigate={setPage}>
      {page === 'overview' ? (
        <Overview onNavigate={setPage} />
      ) : page === 'graph' ? (
        <GraphDashboard />
      ) : page === 'blackswan' ? (
        <BlackSwanLab />
      ) : page === 'integrations' ? (
        <JiraIntelligence />
      ) : intelligencePages.includes(page) ? (
        <IntelligenceStudio />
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
    </AppShell>
  );
}
