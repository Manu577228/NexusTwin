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

import { useEffect, useState } from 'react';
import { invoke } from '@forge/bridge';

interface Decision {
  id: string;
  status: string;
  createdAt: string;
  digest: string;
  evidence: {
    snapshotId: string;
    source: string;
    projectKey: string | null;
    cost: number;
    actions: {
      component: string;
      action: string;
      reduction: number;
      cost: number;
    }[];
    simulation: {
      mean: number;
      p90: number;
      onTimeProbability: number;
    };
    verification: {
      verified: boolean;
    };
  };
  execution: {
    issueKey?: string;
  } | null;
}

interface DecisionList {
  records: Decision[];
  cursor: string | null;
}

export default function DecisionCenter() {
  const [records, setRecords] = useState<Decision[]>([]);
  const [selected, setSelected] =
    useState<Decision | null>(null);

  const [cursor, setCursor] = useState<string | null>(null);
  const [issueTypeId, setIssueTypeId] = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function load(next?: string) {
    setLoading(true);
    setError('');

    try {
      const response = await invoke<DecisionList>(
        'decisions:list',
        { cursor: next }
      );

      const data = 'body' in response
        ? response.body : response;

      setRecords(old =>
        next ? [...old, ...data.records] : data.records
      );

      setCursor(data.cursor);
    } catch (err: unknown) {
      setError(err instanceof Error
        ? err.message : 'Unable to load decisions');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void load();
  }, []);

  function select(record: Decision) {
    setSelected(record);
    setConfirmed(false);
    setError('');
  }

  async function execute() {
    if (!selected || !confirmed) return;

    setLoading(true);
    setError('');
    setConfirmed(false);

    try {
      const response = await invoke<Decision>(
        'decisions:execute',
        {
          decisionId: selected.id,
          issueTypeId,
          confirmed: true
        }
      );

      const record = 'body' in response
        ? response.body : response;

      setSelected(record);

      setRecords(old => old.map(item =>
        item.id === record.id ? record : item
      ));
    } catch (err: unknown) {
      setError(err instanceof Error
        ? err.message : 'Execution failed');

      setSelected(null);
      await load();
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="decision-page">
      <section className="overview-hero">
        <span className="eyebrow">
          NEXUSACT / GOVERNED EXECUTION
        </span>

        <h1>Intelligence into action.</h1>

        <p>
          Inspect verified recovery decisions, review their
          evidence and approve Jira recovery planning tasks.
        </p>

        <button
          className="primary-button"
          disabled={loading}
          onClick={() => load()}
        >
          Refresh decision ledger
        </button>
      </section>

      {error && <p role="alert">{error}</p>}

      <div className="decision-workspace">
        <section className="graph-panel">
          <div className="graph-heading">
            <h3>Decision ledger</h3>
            <span>{records.length} loaded</span>
          </div>

          {loading && <p role="status">Processing...</p>}

          {!loading && records.length === 0 && (
            <p>
              No saved decisions yet. Run an experiment
              in Simulation Studio and enable persistence.
            </p>
          )}

          {records.map(record => (
            <button
              className={
                selected?.id === record.id
                  ? 'decision-item selected'
                  : 'decision-item'
              }
              key={record.id}
              onClick={() => select(record)}
              disabled={loading}
            >
              <strong>
                Recovery #{record.id.slice(0, 8)}
              </strong>
              <small>
                {record.evidence.projectKey || 'AtlasPay demo'}
              </small>
              <span className="decision-status">
                {record.status.replaceAll('_', ' ')}
              </span>
              <small>
                {new Date(record.createdAt).toLocaleString()}
              </small>
            </button>
          ))}

          {cursor && (
            <button
              disabled={loading}
              onClick={() => load(cursor)}
            >
              Load more decisions
            </button>
          )}
        </section>

        <section className="graph-panel">
          {!selected ? (
            <div className="decision-empty">
              <h3>Decision inspection</h3>
              <p>Select a decision to inspect its evidence.</p>
            </div>
          ) : (
            <>
              <span className="eyebrow">DECISION EVIDENCE</span>

              <h2>Recovery #{selected.id.slice(0, 8)}</h2>

              <div className="verification-banner">
                Axiom constraints satisfied
              </div>

              <div className="metric-grid">
                {[
                  ['Recovery effort', selected.evidence.cost],
                  ['Mean duration',
                    `${selected.evidence.simulation.mean}d`],
                  ['On-time rate',
                    `${(
                      selected.evidence.simulation.onTimeProbability *
                      100
                    ).toFixed(1)}%`]
                ].map(([label, value]) => (
                  <article className="metric" key={label}>
                    <span>{label}</span>
                    <strong>{value}</strong>
                  </article>
                ))}
              </div>

              <h3>Proposed recovery actions</h3>

              {selected.evidence.actions.map(action => (
                <div className="ranking-row" key={action.component}>
                  <span>{action.component}</span>
                  <span>{action.action}</span>
                  <strong>{action.reduction}d reduced</strong>
                </div>
              ))}

              <h3>Evidence fingerprint</h3>
              <code className="snapshot-hash">
                {selected.digest}
              </code>

              {selected.status === 'executed' && (
                <div className="verification-banner">
                  Jira recovery task created:
                  {' '}{selected.execution?.issueKey}
                </div>
              )}

              {selected.status === 'pending_approval' &&
                selected.evidence.source === 'jira' && (
                <div className="approval-panel">
                  <h3>Human approval required</h3>

                  <p>
                    This creates a recovery planning task
                    in the source Jira project.
                  </p>

                  <label>
                    Jira issue type ID
                    <input
                      value={issueTypeId}
                      onChange={e =>
                        setIssueTypeId(e.target.value)
                      }
                      placeholder="Task issue type ID"
                      disabled={loading}
                    />
                  </label>

                  <label className="studio-check">
                    <input
                      type="checkbox"
                      checked={confirmed}
                      onChange={e =>
                        setConfirmed(e.target.checked)
                      }
                      disabled={loading}
                    />
                    I approve creation of this recovery task.
                  </label>

                  <button
                    className="primary-button"
                    disabled={
                      loading ||
                      !confirmed ||
                      !/^\d{1,20}$/.test(issueTypeId)
                    }
                    onClick={execute}
                  >
                    Approve and create Jira task
                  </button>
                </div>
              )}

              {selected.evidence.source === 'synthetic' && (
                <p>
                  Demonstration record. Jira execution disabled.
                </p>
              )}

              {selected.status === 'reconciliation_required' && (
                <p role="alert">
                  Execution outcome requires reconciliation.
                  Inspect Jira before creating another decision.
                </p>
              )}
            </>
          )}
        </section>
      </div>
    </div>
  );
}
