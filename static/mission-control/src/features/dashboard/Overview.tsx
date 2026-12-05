import { useEffect, useState } from 'react';

import { getGraphSnapshot } from
  '../../lib/forge/graphApi';

import type { GraphSnapshot } from
  '../../types/graph';

import type { PageId } from
  '../../components/layout/AppShell';

interface Props {
  onNavigate: (page: PageId) => void;
}

export default function Overview({ onNavigate }: Props) {
  const [snapshot, setSnapshot] =
    useState<GraphSnapshot | null>(null);

  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    getGraphSnapshot()
      .then(data => {
        if (active) setSnapshot(data);
      })
      .catch((err: unknown) => {
        if (active) {
          setError(err instanceof Error
            ? err.message
            : 'Graph unavailable');
        }
      });

    return () => { active = false; };
  }, []);

  return (
    <div className="overview-page">
      <section className="overview-hero">
        <span className="eyebrow">
          ORGANIZATIONAL RESILIENCE INTELLIGENCE
        </span>

        <h1>
          Break the simulation.<br />
          Not the organization.
        </h1>

        <p>
          Discover dependencies, anticipate disruptions,
          and engineer resilient recovery strategies.
        </p>

        <button
          className="primary-button"
          onClick={() => onNavigate('graph')}
        >
          Explore Digital Twin →
        </button>
      </section>

      {error && <p role="alert">{error}</p>}

      {!snapshot && !error && (
        <p role="status">Loading intelligence...</p>
      )}

      {snapshot && (
        <>
          <p className="eyebrow">
            DATA SOURCE: {snapshot.source.toUpperCase()}
          </p>

          <div className="metric-grid">
            {[
              ['Components', snapshot.metrics.totalNodes],
              ['Dependencies', snapshot.metrics.totalDependencies],
              ['Teams', snapshot.metrics.totalTeams],
              ['Cycles', snapshot.metrics.hasCycle
                ? 'Detected' : 'None']
            ].map(([label, value]) => (
              <article className="metric" key={label}>
                <span>{label}</span>
                <strong>{value}</strong>
              </article>
            ))}
          </div>

          <section className="graph-panel">
            <h3>Critical organizational dependencies</h3>

            {snapshot.impactRanking.slice(0, 5).map(node => (
              <div className="ranking-row" key={node.id}>
                <span>{node.label}</span>
                <span>{node.directDependents} direct</span>
                <strong>
                  {node.affectedNodes} downstream
                </strong>
              </div>
            ))}
          </section>
        </>
      )}

      <section className="engine-grid">
        {([
          ['graph', 'NexusGraph',
            'Explore organizational dependencies.'],
          ['blackswan', 'BlackSwan',
            'Discover disruptive failure scenarios.'],
          ['simulation', 'NexusSim',
            'Model organizational disruptions.'],
          ['optimization', 'NexusOptimize',
            'Compare recovery strategies.'],
          ['verification', 'Axiom',
            'Verify recovery constraints.'],
          ['agents', 'NexusAgents',
            'Context-aware organizational intelligence.']
        ] as const).map(([id, name, description]) => (
          <button
            className="engine engine-link"
            key={id}
            onClick={() => onNavigate(id)}
          >
            <span className="engine-status">
              {(id === 'graph' || id === 'blackswan') ? 'IMPLEMENTED' : 'PLANNED'}
            </span>
            <h3>{name}</h3>
            <p>{description}</p>
          </button>
        ))}
      </section>
    </div>
  );
}
