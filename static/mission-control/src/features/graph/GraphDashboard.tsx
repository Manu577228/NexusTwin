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
  useEffect,
  useRef,
  useState
} from 'react';

import DependencyGraph from './DependencyGraph';

import {
  getGraphSnapshot,
  analyzeImpact
} from '../../lib/forge/graphApi';

import type {
  GraphSnapshot,
  ImpactResult
} from '../../types/graph';

export default function GraphDashboard() {
  const [snapshot, setSnapshot] =
    useState<GraphSnapshot | null>(null);

  const [impact, setImpact] =
    useState<ImpactResult | null>(null);

  const [selectedId, setSelectedId] =
    useState<string | null>(null);

  const [loading, setLoading] = useState(true);
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState('');

  const requestId = useRef(0);

  useEffect(() => {
    let active = true;

    getGraphSnapshot()
      .then(result => {
        if (active) setSnapshot(result);
      })
      .catch((err: unknown) => {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : 'Unable to load dependency graph'
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
      requestId.current++;
    };
  }, []);

  async function selectNode(nodeId: string) {
    const current = ++requestId.current;

    setSelectedId(nodeId);
    setImpact(null);
    setAnalyzing(true);
    setError('');

    try {
      const result = await analyzeImpact(nodeId);

      if (current === requestId.current) {
        setImpact(result);
      }
    } catch (err: unknown) {
      if (current === requestId.current) {
        setError(
          err instanceof Error
            ? err.message
            : 'Impact analysis failed'
        );
      }
    } finally {
      if (current === requestId.current) {
        setAnalyzing(false);
      }
    }
  }

  function reset() {
    requestId.current++;
    setImpact(null);
    setSelectedId(null);
    setAnalyzing(false);
    setError('');
  }

  if (loading) {
    return (
      <section className="graph-panel">
        Initializing NexusGraph...
      </section>
    );
  }

  if (!snapshot) {
    return (
      <section className="graph-panel" role="alert">
        {error || 'Graph unavailable'}
      </section>
    );
  }

  return (
    <section className="graph-dashboard">
      <header className="graph-heading">
        <div>
          <span className="eyebrow">
            NEXUSGRAPH / DEPENDENCY INTELLIGENCE
          </span>
          <h2>{snapshot.organization}</h2>
        </div>

        <span className="status">
          {snapshot.source === 'synthetic'
            ? 'Synthetic demonstration'
            : snapshot.source}
        </span>
      </header>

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

      <div className="graph-panel">
        <div className="graph-heading">
          <div>
            <h3>Organizational Digital Twin</h3>
            <p>Select any component to analyze disruption.</p>
          </div>

          <button onClick={reset}>Reset analysis</button>
        </div>

        <DependencyGraph
          snapshot={snapshot}
          impact={impact}
          selectedId={selectedId}
          onSelect={selectNode}
        />
      </div>

      {error && (
        <p className="analysis-error" role="alert">
          {error}
        </p>
      )}

      {analyzing && (
        <p role="status">Calculating downstream impact...</p>
      )}

      {impact && (
        <section className="graph-panel impact-panel">
          <span className="eyebrow">DISRUPTION ANALYSIS</span>

          <h2>{impact.source.label}</h2>

          <div className="metric-grid">
            {[
              ['Blast radius', impact.metrics.blastRadius],
              ['Direct dependents', impact.metrics.directDependents],
              ['Cascade depth', impact.metrics.cascadeDepth],
              ['Impact reach', `${impact.metrics.impactPercentage}%`]
            ].map(([label, value]) => (
              <article className="metric" key={label}>
                <span>{label}</span>
                <strong>{value}</strong>
              </article>
            ))}
          </div>

          <h3>Potentially affected components</h3>

          {impact.affected.length === 0 && (
            <p>No downstream components affected.</p>
          )}

          {impact.affected.map(node => (
            <div className="ranking-row" key={node.id}>
              <span>{node.label}</span>
              <span>{node.team}</span>
              <span>Depth {node.distance}</span>
            </div>
          ))}

          <p>
            Affected teams:
            {' '}
            {impact.affectedTeams.join(', ') || 'None'}
          </p>

          <small>
            Dependency reachability, not a calibrated
            probability of failure.
          </small>
        </section>
      )}

      <section className="graph-panel">
        <h3>Critical Dependency Ranking</h3>

        {snapshot.impactRanking.map((node, index) => (
          <div className="ranking-row" key={node.id}>
            <span>{index + 1}. {node.label}</span>
            <span>{node.directDependents} direct</span>
            <strong>{node.affectedNodes} downstream</strong>
          </div>
        ))}
      </section>
    </section>
  );
}
