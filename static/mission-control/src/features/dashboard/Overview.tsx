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

import {
  ArrowUpRight, ArrowRight, Network, ShieldAlert,
  Radar, Activity, Workflow, ShieldCheck,
  Database, Layers, GitBranch, Sparkles
} from 'lucide-react';

import type { PageId } from '../../components/layout/AppShell';
import type { GraphSnapshot } from '../../types/graph';

import { getGraphSnapshot } from '../../lib/forge/graphApi';

interface Props {
  onNavigate: (page: PageId) => void;
}

const workflows = [
  {
    number: '01',
    title: 'Discover',
    description: 'Map dependencies and organizational exposure.',
    page: 'graph',
    icon: Network
  },
  {
    number: '02',
    title: 'Stress-test',
    description: 'Discover high-impact disruption combinations.',
    page: 'blackswan',
    icon: Radar
  },
  {
    number: '03',
    title: 'Simulate',
    description: 'Model alternative organizational outcomes.',
    page: 'simulation',
    icon: Activity
  },
  {
    number: '04',
    title: 'Recover',
    description: 'Search recovery plans under constraints.',
    page: 'optimization',
    icon: Workflow
  },
  {
    number: '05',
    title: 'Verify',
    description: 'Inspect constraint compliance and evidence.',
    page: 'verification',
    icon: ShieldCheck
  }
] as const;

export default function Overview({ onNavigate }: Props) {
  const [snapshot, setSnapshot] =
    useState<GraphSnapshot | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function load() {
    setLoading(true);
    setError('');

    try {
      setSnapshot(await getGraphSnapshot());
    } catch (err: unknown) {
      setError(err instanceof Error
        ? err.message : 'Unable to load organizational graph');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void load();
  }, []);

  const metrics = [
    {
      label: 'Mapped components',
      value: snapshot?.metrics.totalNodes,
      icon: Layers
    },
    {
      label: 'Dependency links',
      value: snapshot?.metrics.totalDependencies,
      icon: GitBranch
    },
    {
      label: 'Represented teams',
      value: snapshot?.metrics.totalTeams,
      icon: Network
    },
    {
      label: 'Largest blast radius',
      value: snapshot ? Math.max(
        0, ...snapshot.impactRanking.map(n => n.affectedNodes)
      ) : undefined,
      icon: ShieldAlert
    }
  ];

  return (
    <div className="overview-page">
      <section className="overview-hero mission-hero">
        <div className="mission-hero-copy">
          <span className="eyebrow">
            VOL. 01 / ORGANIZATIONAL RESILIENCE INTELLIGENCE
          </span>

          <h1>
            Break the simulation.<br/>
            <span>Not the organization.</span>
          </h1>

          <p>
            Discover hidden dependencies, rehearse disruption
            and engineer recovery before uncertainty becomes
            organizational failure.
          </p>

          <div className="mission-actions">
            <button
              className="primary-button"
              onClick={() => onNavigate('graph')}
            >
              Explore digital twin <ArrowRight size={16}/>
            </button>

            <button
              className="secondary-action"
              onClick={() => onNavigate('simulation')}
            >
              <Activity size={16}/>
              Run simulation
            </button>
          </div>

          <div className="mission-source">
            <Database size={13}/>
            {snapshot
              ? `Source: ${snapshot.organization} · ${snapshot.source}`
              : 'Loading graph context'}
          </div>
        </div>

        <svg
          className="mission-orb"
          viewBox="0 0 280 280"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="orbGlow">
              <stop offset="0" stopColor="#bf3030" stopOpacity=".3"/>
              <stop offset="1" stopColor="#bf3030" stopOpacity="0"/>
            </radialGradient>
          </defs>

          <circle cx="140" cy="140" r="138" fill="url(#orbGlow)"/>

          {[45, 80, 112, 137].map(r => (
            <circle key={r} cx="140" cy="140" r={r}
              fill="none" stroke="#8b8982" strokeOpacity=".27"/>
          ))}

          <g className="orb-connections" stroke="#c9c7bf" strokeOpacity=".65" fill="none">
            <path d="M140 28L237 84L237 196L140 252L43 196L43 84Z"/>
            <path d="M140 28L140 140L237 84M140 140L237 196"/>
            <path d="M140 252L140 140L43 196M43 84L140 140"/>
            <path d="M43 84L237 196M237 84L43 196"/>
          </g>

          {[
            [140, 28], [237, 84], [237, 196],
            [140, 252], [43, 196], [43, 84]
          ].map(([x, y], index) => (
            <g key={index}>
              <circle cx={x} cy={y} r="12" fill="#ffffff12"
                stroke="#c9c7bf" strokeOpacity=".6"/>
              <circle className="orb-signal" cx={x} cy={y} r="5" fill="#f3eee3" style={{ animationDelay: `${index * 240}ms` }}/>
            </g>
          ))}

          <circle className="orb-core" cx="140" cy="140" r="28"
            fill="#1b1b1b" stroke="#c9c7bf"/>
          <path d="M128 155V125L152 155V125"
            stroke="#fffefa" strokeWidth="5"
            fill="none" strokeLinecap="round"/>
        </svg>
      </section>

      {error && (
        <section className="graph-panel">
          <p role="alert">{error}</p>
          <button onClick={load}>Retry graph loading</button>
        </section>
      )}

      <div className="metric-grid">
        {metrics.map(metric => {
          const Icon = metric.icon;

          return (
            <article className="metric mission-metric" key={metric.label}>
              <div className="metric-title">
                <span>{metric.label}</span>
                <Icon size={16}/>
              </div>
              <strong>
                {loading ? '—' : metric.value ?? '—'}
              </strong>
            </article>
          );
        })}
      </div>

      <section className="graph-panel">
        <div className="section-heading">
          <div>
            <span className="eyebrow">INTELLIGENCE PIPELINE</span>
            <h2>From context to recovery</h2>
          </div>
          <Workflow size={22}/>
        </div>

        <div className="mission-workflow">
          {workflows.map(step => {
            const Icon = step.icon;

            return (
              <button
                className="workflow-card"
                key={step.number}
                onClick={() => onNavigate(step.page)}
              >
                <div className="workflow-card-top">
                  <Icon size={21}/>
                  <span>{step.number}</span>
                </div>
                <strong>{step.title}</strong>
                <small>{step.description}</small>
                <ArrowRight size={14}/>
              </button>
            );
          })}
        </div>
      </section>

      <div className="mission-lower">
        <section className="graph-panel">
          <div className="section-heading">
            <div>
              <span className="eyebrow">DEPENDENCY EXPOSURE</span>
              <h2>Critical components</h2>
            </div>
            <ShieldAlert size={21}/>
          </div>

          {loading && <p role="status">Loading intelligence...</p>}

          {!loading && snapshot?.impactRanking.length === 0 && (
            <p>No dependency components found.</p>
          )}

          {snapshot?.impactRanking.slice(0, 5).map(item => {
            const percentage =
              100 * item.affectedNodes /
              Math.max(1, snapshot.nodes.length - 1);

            return (
              <div className="mission-risk-row" key={item.id}>
                <div>
                  <strong>{item.label}</strong>
                  <small>{item.id}</small>
                </div>
                <div className="risk-track">
                  <div className="risk-fill"
                    style={{
                      width: `${percentage}%`,
                      background: percentage >= 70
                        ? '#a82024' : '#55534f'
                    }}
                  />
                </div>
                <span>{item.affectedNodes} affected</span>
              </div>
            );
          })}

          <button
            className="secondary-action"
            onClick={() => onNavigate('risk')}
          >
            Open risk intelligence <ArrowUpRight size={14}/>
          </button>
        </section>

        <section className="graph-panel mission-rovo">
          <Sparkles size={26}/>
          <span className="eyebrow">NEXUSAGENTS</span>
          <h2>Interrogate your organization.</h2>
          <p>
            Use native Atlassian Rovo to investigate
            dependency risks and calculated failure scenarios.
          </p>
          <button className="primary-button"
            onClick={() => onNavigate('agents')}
          >
            AI Command Center <ArrowUpRight size={15}/>
          </button>
        </section>
      </div>
    </div>
  );
}
