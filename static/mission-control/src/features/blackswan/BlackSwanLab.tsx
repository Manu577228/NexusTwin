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

import { useState } from 'react';
import { invoke } from '@forge/bridge';

import type { GraphNode } from '../../types/graph';

interface Scenario {
  id: string;
  sources: string[];
  disrupted: GraphNode[];
  affected: (GraphNode & { distance: number })[];
  affectedTeams: string[];
  incrementalImpact: number;
  metrics: {
    disruptedCount: number;
    blastRadius: number;
    totalImpacted: number;
    cascadeDepth: number;
    impactPercentage: number;
  };
}

interface DiscoveryResult {
  source: string;
  totalScenarios: number;
  singleFailures: number;
  pairedFailures: number;
  worstCase: Scenario | null;
  scenarios: Scenario[];
}

export default function BlackSwanLab() {
  const [result, setResult] =
    useState<DiscoveryResult | null>(null);

  const [selected, setSelected] =
    useState<Scenario | null>(null);

  const [maxFailures, setMaxFailures] = useState(2);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function discover() {
    setLoading(true);
    setError('');
    setResult(null);
    setSelected(null);

    try {
      const response = await invoke<DiscoveryResult>(
        'blackswan:discover',
        { maxFailures }
      );

      const data = 'body' in response
        ? response.body
        : response;

      setResult(data);
      setSelected(data.worstCase);
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : 'Scenario discovery failed'
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="blackswan-page">
      <section className="overview-hero">
        <span className="eyebrow">
          BLACKSWAN / ADVERSARIAL INTELLIGENCE
        </span>

        <h1>Discover hidden failure scenarios.</h1>

        <p>
          Exhaustively evaluate bounded disruption combinations
          and identify organizational vulnerabilities.
        </p>

        <p className="eyebrow">
          DATA SOURCE: SYNTHETIC ATLASPAY
        </p>

        <div className="scenario-controls">
          <label htmlFor="failure-count">
            Maximum simultaneous disruptions
          </label>

          <select
            id="failure-count"
            value={maxFailures}
            disabled={loading}
            onChange={e =>
              setMaxFailures(Number(e.target.value))
            }
          >
            <option value={1}>Single component</option>
            <option value={2}>Up to two components</option>
          </select>

          <button
            className="primary-button"
            disabled={loading}
            onClick={discover}
          >
            {loading
              ? 'Evaluating scenarios...'
              : 'Run BlackSwan discovery'}
          </button>
        </div>
      </section>

      {error && <p role="alert">{error}</p>}

      {result && (
        <>
          <div className="metric-grid">
            {[
              ['Scenarios evaluated', result.totalScenarios],
              ['Single failures', result.singleFailures],
              ['Paired failures', result.pairedFailures],
              ['Maximum reach',
                `${result.worstCase?.metrics.impactPercentage ?? 0}%`]
            ].map(([label, value]) => (
              <article className="metric" key={label}>
                <span>{label}</span>
                <strong>{value}</strong>
              </article>
            ))}
          </div>

          <section className="graph-panel">
            <h3>Ranked disruption scenarios</h3>

            {result.scenarios.map(scenario => (
              <button
                key={scenario.id}
                className={
                  selected?.id === scenario.id
                    ? 'scenario-row selected'
                    : 'scenario-row'
                }
                onClick={() => setSelected(scenario)}
              >
                <span>
                  {scenario.disrupted
                    .map(node => node.label).join(' + ')}
                </span>

                <span>
                  {scenario.metrics.totalImpacted} impacted
                </span>

                <strong>
                  {scenario.metrics.impactPercentage}%
                </strong>
              </button>
            ))}
          </section>
        </>
      )}

      {selected && (
        <section className="graph-panel impact-panel">
          <span className="eyebrow">
            NEXUSCASCADE / SCENARIO ANALYSIS
          </span>

          <h2>
            {selected.disrupted
              .map(node => node.label).join(' + ')}
          </h2>

          <div className="metric-grid">
            {[
              ['Direct disruptions',
                selected.metrics.disruptedCount],
              ['Downstream impact',
                selected.metrics.blastRadius],
              ['Total impacted',
                selected.metrics.totalImpacted],
              ['Cascade depth',
                selected.metrics.cascadeDepth],
              ['Additional reach',
                selected.incrementalImpact]
            ].map(([label, value]) => (
              <article className="metric" key={label}>
                <span>{label}</span>
                <strong>{value}</strong>
              </article>
            ))}
          </div>

          <h3>Downstream components</h3>

          {selected.affected.map(node => (
            <div className="ranking-row" key={node.id}>
              <span>{node.label}</span>
              <span>{node.team}</span>
              <span>Depth {node.distance}</span>
            </div>
          ))}

          {selected.affected.length === 0 && (
            <p>No downstream components affected.</p>
          )}

          <p>
            Impacted teams:
            {' '}
            {selected.affectedTeams.join(', ')}
          </p>

          <small>
            Reachability-based analysis, not a predicted
            probability of real-world failure.
          </small>
        </section>
      )}
    </div>
  );
}
