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

interface Risk {
  id: string;
  label: string;
  team: string;
  score: number;
  severity: string;
  incoming: number;
  outgoing: number;
  downstream: number;
  evidence: {
    dependencies: string[];
    dependents: string[];
    affected: string[];
  };
}

interface RiskResult {
  source: string;
  components: number;
  dependencies: number;
  critical: number;
  high: number;
  averageRisk: number;
  hasCycle: boolean;
  unresolved: string[];
  truncated: boolean;
  omittedDependencies: number;
  snapshotId: string;
  bottlenecks: Risk[];
  risks: Risk[];
}

export default function RiskIntelligence() {
  const [projectKey, setProjectKey] = useState('');
  const [result, setResult] = useState<RiskResult | null>(null);
  const [selected, setSelected] = useState<Risk | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function analyze() {
    setLoading(true);
    setError('');
    setResult(null);
    setSelected(null);

    try {
      const response = await invoke<RiskResult>(
        'risk:analyze',
        {
          projectKey: projectKey.trim().toUpperCase() ||
            undefined
        }
      );

      const data = 'body' in response
        ? response.body
        : response;

      setResult(data);
      setSelected(data.risks[0] ?? null);
    } catch (err: unknown) {
      setError(err instanceof Error
        ? err.message : 'Risk analysis failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="blackswan-page">
      <section className="overview-hero">
        <span className="eyebrow">
          NEXUSRISK / STRUCTURAL INTELLIGENCE
        </span>
        <h1>See risk before it becomes failure.</h1>
        <p>
          Identify concentrated dependencies, structural
          bottlenecks and critical components.
        </p>

        <div className="scenario-controls">
          <input
            aria-label="Jira project key"
            placeholder="Empty = AtlasPay demo"
            value={projectKey}
            disabled={loading}
            onChange={e => setProjectKey(e.target.value)}
          />
          <button
            className="primary-button"
            disabled={loading}
            onClick={analyze}
          >
            {loading ? 'Analyzing...' : 'Analyze organizational risk'}
          </button>
        </div>
      </section>

      {error && <p role="alert">{error}</p>}

      {result && (
        <>
          <span className="eyebrow">
            SOURCE: {result.source.toUpperCase()}
          </span>

          <div className="metric-grid">
            {[
              ['Components', result.components],
              ['Critical risk', result.critical],
              ['High risk', result.high],
              ['Bottlenecks', result.bottlenecks.length],
              ['Average risk index', result.averageRisk]
            ].map(([label, value]) => (
              <article className="metric" key={label}>
                <span>{label}</span>
                <strong>{value}</strong>
              </article>
            ))}
          </div>

          {result.hasCycle && (
            <section className="graph-panel impact-panel">
              <h3>Dependency cycle detected</h3>
              <p>
                Topologically unresolved components:
                {' '}{result.unresolved.join(', ')}
              </p>
            </section>
          )}

          {(result.truncated ||
            result.omittedDependencies > 0) && (
            <p role="status">
              Analysis covers a limited graph.
              Omitted dependencies:
              {' '}{result.omittedDependencies}.
            </p>
          )}

          <section className="graph-panel">
            <h3>Organizational risk exposure</h3>

            {result.risks.map(risk => (
              <button
                className={
                  selected?.id === risk.id
                    ? 'risk-row risk-selected'
                    : 'risk-row'
                }
                key={risk.id}
                onClick={() => setSelected(risk)}
              >
                <div>
                  <strong>{risk.label}</strong>
                  <small>{risk.id} · {risk.team}</small>
                </div>

                <div className="risk-track">
                  <div
                    className={`risk-fill ${risk.severity}`}
                    style={{ width: `${risk.score}%` }}
                  />
                </div>

                <strong>{risk.score}/100</strong>
              </button>
            ))}
          </section>

          {selected && (
            <section className="graph-panel">
              <span className="eyebrow">RISK EVIDENCE</span>
              <h2>{selected.label}</h2>
              <p>Severity: {selected.severity}</p>
              <p>Prerequisites: {selected.incoming}</p>
              <p>Direct dependents: {selected.outgoing}</p>
              <p>Downstream components: {selected.downstream}</p>
              <p>
                Affected:
                {' '}
                {selected.evidence.affected.join(', ') || 'None'}
              </p>
            </section>
          )}

          <section className="graph-panel">
            <h3>Analysis methodology</h3>
            <p>
              Risk index = 75% downstream reach +
              25% direct dependency concentration.
            </p>
            <small>
              This is an explainable structural heuristic,
              not a calibrated failure probability.
            </small>
            <p className="snapshot-hash">
              {result.snapshotId}
            </p>
          </section>
        </>
      )}
    </div>
  );
}
