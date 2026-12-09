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
import { Activity, GitBranch, Workflow, ShieldCheck, ArrowRight } from 'lucide-react';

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
  durationBasis?: { estimatedNodes: number; fallbackNodes: number; hoursPerDay: number; fallbackDays: number };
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

type Mode = 'simulation' | 'chronos' | 'optimization' | 'verification';
const views = {
  simulation: { title: 'Rehearse the impossible.', label: 'NEXUSSIM / SIMULATION STUDIO', description: 'Model disruption and estimate release outcomes under illustrative uncertainty.', icon: Activity },
  chronos: { title: 'Compare alternate futures.', label: 'CHRONOS / COUNTERFACTUAL TIMELINES', description: 'Compare baseline, disrupted and recovered release timelines using the same experiment.', icon: GitBranch },
  optimization: { title: 'Engineer the recovery.', label: 'NEXUSOPTIMIZE / RECOVERY OPTIMIZER', description: 'Search mitigation combinations under your effort budget and deadline constraints.', icon: Workflow },
  verification: { title: 'Verify before you act.', label: 'AXIOM / CONSTRAINT VERIFICATION', description: 'Inspect modeled constraint compliance and rejected candidate evidence.', icon: ShieldCheck }
} as const;
export default function IntelligenceStudio({ mode, onNavigate }: { mode: Mode; onNavigate: (mode: Mode) => void }) {
  const view = views[mode];
  const Icon = view.icon;
  const [projectKey, setProjectKey] = useState('DEMO');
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

  async function runDemo() {
    setLoading(true);
    setError('');
    setResult(null);
    try {
      const snapshot = await getGraphSnapshot();
      const id = snapshot.nodes.find(node => node.id === 'PAY-101')?.id ?? snapshot.nodes[0]?.id;
      if (!id) throw new Error('Demo graph contains no components.');
      setProjectKey('DEMO');
      setLoadedProject('');
      setNodes(snapshot.nodes);
      setSelected([id]);
      setDelay(8); setDeadline(15); setBudget(10); setProbability(90);
      setStrict(false); setSaveExperiment(false);
      const response = await invoke<IntelligenceResult>('intelligence:run', {
        nodeIds: [id], delay: 8, deadline: 15, maxCost: 10,
        minProbability: .9, requireWorstCase: false, saveDecision: false
      });
      setResult('body' in response ? response.body : response);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Demo experiment failed');
    } finally { setLoading(false); }
  }

  async function loadGraph() {
    setLoading(true);
    setError('');
    setResult(null);
    setSelected([]);
    setNodes([]);

    try {
      const requested = projectKey.trim().toUpperCase();
      const key = requested === 'DEMO' ? '' : requested;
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
      setSelected(snapshot.nodes.length ? [snapshot.nodes.find(node => node.id === 'PAY-101')?.id ?? snapshot.nodes[0].id] : []);
      setLoadedProject(key);
      if (!snapshot.nodes.length) setError('The selected project contains no available components.');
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
          {view.label}
        </span>
        <div className="studio-title"><h1>{view.title}</h1><Icon size={38} strokeWidth={1.3}/></div>
        <p>{view.description}</p>

        <div className="scenario-controls">
          <input
            aria-label="Jira project key"
            placeholder="DEMO or Jira project key"
            disabled={loading}
            value={projectKey}
            onChange={e => setProjectKey(e.target.value)}
          />

          <button
            className="primary-button"
            disabled={loading}
            onClick={loadGraph}
          >
            {loading ? "Working…" : "Load organizational graph"}
          </button>
          <button className="secondary-action" disabled={loading} onClick={runDemo}>Run sample experiment <ArrowRight size={15}/></button>
        </div>
      </section>

      <nav className="studio-tabs" aria-label="Experiment workspaces">
        {(Object.keys(views) as Mode[]).map(id => {
          const TabIcon = views[id].icon;
          return <button key={id} className={mode === id ? 'active' : ''} aria-current={mode === id ? 'page' : undefined} onClick={() => onNavigate(id)}><TabIcon size={17}/>{views[id].label.split(' / ')[0]}</button>;
        })}
      </nav>
      {!result && !loading && <section className="graph-panel"><Icon size={28}/><h3>{mode === 'chronos' ? 'No timeline calculated yet' : mode === 'optimization' ? 'No recovery search executed yet' : mode === 'verification' ? 'No verification evidence yet' : 'Start with an experiment'}</h3><p>Run the synthetic AtlasPay sample to see actual calculated evidence immediately, or configure a custom experiment below. No decision is saved by the sample.</p><button className="primary-button" onClick={runDemo}>Run sample experiment <ArrowRight size={15}/></button></section>}
      {loading && <p role="status">Calculating or loading experiment evidence…</p>}
      {nodes.length > 0 && (
        <section className="graph-panel">
          <h3>{mode === 'simulation' ? 'Configure disruption experiment' : 'Shared experiment configuration'}</h3>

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
            {result.durationBasis && <p>Duration basis: {result.durationBasis.estimatedNodes} components with Jira remaining estimates · {result.durationBasis.fallbackNodes} using the {result.durationBasis.fallbackDays}-day illustrative default. Estimates use {result.durationBasis.hoursPerDay} work hours per modeled day; not historical forecasts.</p>}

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

          {(mode === 'simulation' || mode === 'chronos') && <section className="graph-panel">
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

            <p>Graphite: mean · Red: P90 · Units: days</p>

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
          </section>}

          {(mode === 'optimization' || mode === 'verification') && <section className="graph-panel">
            <span className="eyebrow">
              {mode === 'optimization' ? 'NEXUSOPTIMIZE' : 'AXIOM'}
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

            {mode === 'verification' && <div className="verification-banner">{result.optimization.best?.verification.verified ? 'Selected strategy satisfies the encoded constraints.' : 'No verified strategy was selected.'}</div>}
            <h3>Rejected strategy evidence</h3>
            {result.optimization.counterexamples.length === 0 && <p>No rejected candidates were recorded before selection.</p>}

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
              model constraints. Results use available Jira remaining estimates or illustrative defaults, with illustrative uncertainty and mitigation costs. They are not calibrated historical forecasts.
            </small>
          </section>}
        </>
      )}
    </div>
  );
}
