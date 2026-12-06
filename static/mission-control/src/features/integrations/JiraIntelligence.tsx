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

import DependencyGraph from
  '../graph/DependencyGraph';

import type { GraphSnapshot } from
  '../../types/graph';

interface Scenario {
  id: string;
  disrupted: { id: string; label: string }[];
  metrics: {
    totalImpacted: number;
    blastRadius: number;
    cascadeDepth: number;
    impactPercentage: number;
  };
}

interface JiraAnalysis {
  source: string;
  projectKey: string;
  generatedAt: string;
  truncated: boolean;
  omittedDependencies: number;
  snapshot: GraphSnapshot;
  discovery: {
    totalScenarios: number;
    scenarios: Scenario[];
    worstCase: Scenario | null;
  };
}

export default function JiraIntelligence() {
  const [projectKey, setProjectKey] = useState('ATLAS');
  const [data, setData] = useState<JiraAnalysis | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function analyze() {
    setLoading(true);
    setError('');
    setData(null);
    setSelected(null);

    try {
      const response = await invoke<JiraAnalysis>(
        'jira:analyzeProject',
        {
          projectKey: projectKey.trim().toUpperCase(),
          maxFailures: 2
        }
      );

      setData('body' in response
        ? response.body
        : response);

    } catch (err: unknown) {
      setError(err instanceof Error
        ? err.message
        : 'Jira analysis failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="blackswan-page">
      <section className="overview-hero">
        <span className="eyebrow">
          ATLASSIAN / LIVE INTELLIGENCE
        </span>

        <h1>Connect your organization.</h1>

        <p>
          Discover real Jira dependencies and evaluate
          organizational disruption scenarios.
        </p>

        <div className="scenario-controls">
          <label htmlFor="project-key">
            Jira project key
          </label>

          <input
            id="project-key"
            value={projectKey}
            disabled={loading}
            onChange={e => setProjectKey(e.target.value)}
            placeholder="ATLAS"
            maxLength={50}
          />

          <button
            className="primary-button"
            disabled={loading || !projectKey.trim()}
            onClick={analyze}
          >
            {loading
              ? 'Analyzing Jira...'
              : 'Analyze live project'}
          </button>
        </div>
      </section>

      {error && (
        <p className="analysis-error" role="alert">
          {error}
        </p>
      )}

      {data && (
        <>
          <span className="eyebrow">
            LIVE JIRA DATA / {data.projectKey}
          </span>

          {data.truncated && (
            <p role="status">
              Analysis limited to the first 100 work items.
            </p>
          )}

          {data.omittedDependencies > 0 && (
            <p role="status">
              {data.omittedDependencies} dependencies extend
              beyond the loaded graph.
            </p>
          )}

          <div className="metric-grid">
            {[
              ['Work items', data.snapshot.metrics.totalNodes],
              ['Blocking links',
                data.snapshot.metrics.totalDependencies],
              ['Scenarios evaluated',
                data.discovery.totalScenarios],
              ['Maximum reach',
                `${data.discovery.worstCase?.metrics.impactPercentage ?? 0}%`]
            ].map(([label, value]) => (
              <article className="metric" key={label}>
                <span>{label}</span>
                <strong>{value}</strong>
              </article>
            ))}
          </div>

          <section className="graph-panel">
            <h3>Live organizational digital twin</h3>

            {data.snapshot.nodes.length > 0 ? (
              <DependencyGraph
                snapshot={data.snapshot}
                impact={null}
                selectedId={selected}
                onSelect={setSelected}
              />
            ) : (
              <p>No accessible work items were found.</p>
            )}

            {selected && (
              <p>Selected work item: {selected}</p>
            )}
          </section>

          <section className="graph-panel">
            <h3>Critical Jira dependencies</h3>

            {data.snapshot.impactRanking.slice(0, 20)
              .map(node => (
                <div className="ranking-row" key={node.id}>
                  <span>{node.label}</span>
                  <span>{node.directDependents} direct</span>
                  <strong>
                    {node.affectedNodes} downstream
                  </strong>
                </div>
              ))}
          </section>

          <section className="graph-panel">
            <h3>BlackSwan — Top 25 live scenarios</h3>

            {data.discovery.scenarios.map(scenario => (
              <div className="ranking-row" key={scenario.id}>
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
              </div>
            ))}

            <small>
              Impact represents dependency reachability
              within the loaded Jira graph.
              Project keys are used as ownership groups.
            </small>
          </section>
        </>
      )}
    </div>
  );
}
