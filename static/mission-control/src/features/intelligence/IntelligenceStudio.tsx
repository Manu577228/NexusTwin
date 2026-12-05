import { useState } from 'react';
import { invoke } from '@forge/bridge';

import type { GraphNode, GraphSnapshot } from
  '../../types/graph';

import { getGraphSnapshot } from
  '../../lib/forge/graphApi';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from 'recharts';

interface Simulation {
  mean: number;
  p50: number;
  p90: number;
  p95: number;
  worstCase: number;
  onTimeProbability: number;
  iterations: number;
}

interface Action {
  component: string;
  action: string;
  reduction: number;
  cost: number;
}

interface Violation {
  rule: string;
  actual: number;
  limit: number;
  message: string;
}

interface IntelligenceResult {
  decisionId: string | null;
  snapshot: {
    snapshotId: string;
    source: string;
  };
  truncated: boolean;
  omittedDependencies: number;
  timelines: {
    baseline: Simulation;
    disrupted: Simulation;
    recovered: Simulation;
    improvement: {
      recoveredDays: number;
      probabilityGain: number;
    };
  };
  optimization: {
    evaluatedCandidates: number;
    rejectedBeforeSelection: number;
    feasible: boolean;
    best: {
      actions: Action[];
      cost: number;
      verification: {
        verified: boolean;
      };
    } | null;
    counterexamples: {
      cost: number;
      violations: Violation[];
    }[];
  };
}

export default function IntelligenceStudio() {
  const [projectKey, setProjectKey] = useState('');
  const [loadedProject, setLoadedProject] = useState('');
  const [nodes, setNodes] = useState<GraphNode[]>([]);
  const [selected, setSelected] = useState<string[]>([]);

  const [delay, setDelay] = useState(8);
  const [deadline, setDeadline] = useState(18);
  const [budget, setBudget] = useState(10);
  const [probability, setProbability] = useState(90);
  const [strict, setStrict] = useState(false);
  const [saveExperiment, setSaveExperiment] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] =
    useState<IntelligenceResult | null>(null);

  async function loadGraph() {
    setLoading(true);
    setError('');
    setResult(null);
    setSelected([]);
    setNodes([]);

    try {
      const key = projectKey.trim().toUpperCase();
      let snapshot: GraphSnapshot;

      if (key) {
        const response = await invoke<{
          snapshot: GraphSnapshot;
        }>('jira:analyzeProject', {
          projectKey: key,
          maxFailures: 1
        });

        const data = 'body' in response
          ? response.body : response;

        snapshot = data.snapshot;
      } else {
        snapshot = await getGraphSnapshot();
      }

      setNodes(snapshot.nodes);
      setLoadedProject(key);
    } catch (err: unknown) {
      setError(err instanceof Error
        ? err.message : 'Unable to load graph');
    } finally {
      setLoading(false);
    }
  }

  async function run() {
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const response = await invoke<IntelligenceResult>(
        'intelligence:run',
        {
          nodeIds: selected,
          delay,
          deadline,
          maxCost: budget,
          minProbability: probability / 100,
          requireWorstCase: strict,
          saveDecision: saveExperiment,
          projectKey: loadedProject || undefined
        }
      );

      setResult('body' in response
        ? response.body : response);
    } catch (err: unknown) {
      setError(err instanceof Error
        ? err.message : 'Intelligence execution failed');
    } finally {
      setLoading(false);
    }
  }

  const chartData = result ? [
    {
      name: 'Baseline',
      mean: result.timelines.baseline.mean,
      p90: result.timelines.baseline.p90
    },
    {
      name: 'Disrupted',
      mean: result.timelines.disrupted.mean,
      p90: result.timelines.disrupted.p90
    },
    {
      name: 'Recovered',
      mean: result.timelines.recovered.mean,
      p90: result.timelines.recovered.p90
    }
  ] : [];

  return (
    <div className="blackswan-page">
      <section className="overview-hero">
        <span className="eyebrow">
          NEXUSSIM / CHRONOS / NEXUSOPTIMIZE / AXIOM
        </span>

        <h1>Rehearse the impossible.</h1>

        <p>
          Model disruption, evaluate recovery strategies
          and verify organizational constraints.
        </p>

        <div className="scenario-controls">
          <input
            aria-label="Jira project key"
            placeholder="Empty = AtlasPay demo"
            disabled={loading}
            value={projectKey}
            onChange={e => setProjectKey(e.target.value)}
          />

          <button
            className="primary-button"
            disabled={loading}
            onClick={loadGraph}
          >
            Load organizational graph
          </button>
        </div>
      </section>

      {nodes.length > 0 && (
        <section className="graph-panel">
          <h3>Configure disruption experiment</h3>

          <p>
            Source: {loadedProject || 'Synthetic AtlasPay'}
          </p>

          <p>Select up to three disrupted components.</p>

          <div className="component-selection">
            {nodes.map(node => (
              <label key={node.id}>
                <input
                  type="checkbox"
                  checked={selected.includes(node.id)}
                  disabled={loading || (
                    selected.length >= 3 &&
                    !selected.includes(node.id)
                  )}
                  onChange={e => setSelected(old =>
                    e.target.checked
                      ? [...old, node.id]
                      : old.filter(id => id !== node.id)
                  )}
                />
                {node.id} — {node.label}
              </label>
            ))}
          </div>

          <div className="studio-controls">
            {[
              {
                label: 'Disruption delay (days)',
                value: delay, set: setDelay,
                min: 0, max: 30
              },
              {
                label: 'Release deadline (days)',
                value: deadline, set: setDeadline,
                min: 1, max: 365
              },
              {
                label: 'Recovery effort budget',
                value: budget, set: setBudget,
                min: 0, max: 100
              },
              {
                label: 'Minimum on-time probability (%)',
                value: probability, set: setProbability,
                min: 0, max: 100
              }
            ].map(field => (
              <label key={field.label}>
                {field.label}
                <input
                  type="number"
                  min={field.min}
                  max={field.max}
                  value={field.value}
                  disabled={loading}
                  onChange={e =>
                    field.set(Number(e.target.value))
                  }
                />
              </label>
            ))}
          </div>

          <label className="studio-check">
            <input
              type="checkbox"
              checked={strict}
              disabled={loading}
              onChange={e => setStrict(e.target.checked)}
            />
            Require bounded worst-case deadline compliance
          </label>

          <label className="studio-check">
            <input
              type="checkbox"
              checked={saveExperiment}
              disabled={loading}
              onChange={e => setSaveExperiment(e.target.checked)}
            />
            Save verified strategy to Decision History
          </label>

          <button
            className="primary-button"
            disabled={loading || selected.length === 0}
            onClick={run}
          >
            {loading
              ? 'Running experiment...'
              : 'Simulate, optimize and verify'}
          </button>
        </section>
      )}

      {error && <p role="alert">{error}</p>}

      {result && (
        <>
          <section className="graph-panel">
            <span className="eyebrow">NEXUSSTATE</span>
            <h3>Experiment provenance</h3>

            {result.decisionId && (
              <div className="verification-banner">
                Decision saved: {result.decisionId}
              </div>
            )}

            <p>Source: {result.snapshot.source}</p>

            <code className="snapshot-hash">
              {result.snapshot.snapshotId}
            </code>

            {result.truncated && (
              <p>Analysis uses a truncated Jira graph.</p>
            )}

            {result.omittedDependencies > 0 && (
              <p>
                External dependencies omitted:
                {' '}{result.omittedDependencies}
              </p>
            )}
          </section>

          <div className="metric-grid">
            {[
              ['Simulations per strategy',
                result.timelines.baseline.iterations],
              ['Candidates evaluated',
                result.optimization.evaluatedCandidates],
              ['Rejected before selection',
                result.optimization.rejectedBeforeSelection],
              ['Modeled days recovered',
                result.timelines.improvement.recoveredDays]
            ].map(([label, value]) => (
              <article className="metric" key={label}>
                <span>{label}</span>
                <strong>{value}</strong>
              </article>
            ))}
          </div>

          <section className="graph-panel">
            <span className="eyebrow">CHRONOS</span>
            <h3>Counterfactual release timelines</h3>

            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid
                  stroke="#d3d0c5"
                  strokeDasharray="3 3"
                />
                <XAxis dataKey="name" stroke="#59564e" />
                <YAxis stroke="#59564e" />
                <Tooltip contentStyle={{ background: "#fffefa", border: "1px solid #bcb8ac", color: "#191919" }} labelStyle={{ color: "#191919" }} />
                <Bar dataKey="mean" fill="#292929" />
                <Bar dataKey="p90" fill="#a82024" />
              </BarChart>
            </ResponsiveContainer>

            <p>Violet: mean · Cyan: P90 · Units: days</p>

            {([
              ['Baseline', result.timelines.baseline],
              ['Disrupted', result.timelines.disrupted],
              ['Recovered', result.timelines.recovered]
            ] as const).map(([name, sim]) => (
              <div className="ranking-row" key={name}>
                <span>{name}</span>
                <span>P95: {sim.p95} days</span>
                <strong>
                  {(sim.onTimeProbability * 100).toFixed(1)}%
                  {' '}on time
                </strong>
              </div>
            ))}
          </section>

          <section className="graph-panel">
            <span className="eyebrow">
              NEXUSOPTIMIZE / AXIOM
            </span>

            <h3>
              {result.optimization.feasible
                ? 'Verified recovery strategy'
                : 'No feasible strategy found'}
            </h3>

            {result.optimization.best && (
              <>
                <p>
                  Recovery cost:
                  {' '}{result.optimization.best.cost}
                  {' '}effort points
                </p>

                {result.optimization.best.actions.map(action => (
                  <div
                    className="ranking-row"
                    key={action.component}
                  >
                    <span>{action.component}</span>
                    <span>{action.action}</span>
                    <strong>
                      {action.reduction} days reduced
                    </strong>
                  </div>
                ))}
              </>
            )}

            <h3>Rejected strategy evidence</h3>

            {result.optimization.counterexamples.map(
              (candidate, index) => (
                <article
                  className="counterexample"
                  key={index}
                >
                  <strong>
                    Candidate {index + 1} · Cost {candidate.cost}
                  </strong>

                  {candidate.violations.map(violation => (
                    <p key={violation.rule}>
                      {violation.message}
                      {' — '}
                      Actual: {violation.actual.toFixed(3)}
                      {' · '}
                      Limit: {violation.limit}
                    </p>
                  ))}
                </article>
              )
            )}

            <small>
              Verification applies only to the encoded
              model constraints. Results use illustrative
              task durations, uncertainty and mitigation costs,
              not calibrated historical forecasts.
            </small>
          </section>
        </>
      )}
    </div>
  );
}
