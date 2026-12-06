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
import { rovo } from '@forge/bridge';

const prompts = [
  {
    title: 'Organizational risk assessment',
    description: 'Identify high-impact dependencies.',
    prompt: 'Analyze structural risk and explain the evidence.'
  },
  {
    title: 'Adversarial failure discovery',
    description: 'Find disruptive failure combinations.',
    prompt: 'Discover the worst single and paired failure scenarios.'
  },
  {
    title: 'Executive resilience briefing',
    description: 'Summarize findings and limitations.',
    prompt: 'Prepare an executive briefing using calculated evidence.'
  },
  {
    title: 'Dependency bottlenecks',
    description: 'Explain concentrated organizational exposure.',
    prompt: 'Identify critical dependencies and affected components.'
  }
];

export default function AgentCenter() {
  const [projectKey, setProjectKey] = useState('DEMO');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function launch(prompt: string) {
    setLoading(true);
    setError('');

    try {
      const key = projectKey.trim().toUpperCase();

      if (!/^[A-Z][A-Z0-9_]{0,49}$/.test(key)) {
        throw new Error('Enter a valid project key or DEMO.');
      }

      if (!(await rovo.isEnabled())) {
        throw new Error('Atlassian reports that Rovo is not enabled in this site context. Open NexusTwin on your Rovo-enabled demo site (one-atlas-rikn.atlassian.net), or ask your site administrator to check Rovo access.');
      }

      await rovo.open({
        type: 'forge',
        agentName: 'NexusTwin Intelligence',
        agentKey: 'nexustwin-agent',
        prompt: `Use project key ${key}. ${prompt}`
      });
    } catch (err: unknown) {
      setError(err instanceof Error
        ? err.message : 'Unable to open Rovo');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="blackswan-page">
      <section className="overview-hero">
        <span className="eyebrow">
          NEXUSAGENTS / ATLASSIAN ROVO
        </span>

        <h1>Intelligence you can interrogate.</h1>

        <p>
          Ask questions about dependencies, organizational
          risks and calculated disruption scenarios.
        </p>

        <div className="scenario-controls">
          <label htmlFor="agent-project">
            Project key
          </label>

          <input
            id="agent-project"
            value={projectKey}
            disabled={loading}
            onChange={e => setProjectKey(e.target.value)}
          />

          <button
            className="primary-button"
            disabled={loading || !projectKey.trim()}
            onClick={() => launch(
              'Analyze organizational resilience.'
            )}
          >
            Open NexusTwin Rovo Agent
          </button>
        </div>
      </section>

      {error && <p role="alert">{error}</p>}

      <section className="agent-grid">
        {prompts.map((item, index) => (
          <article className="agent-card" key={item.title}>
            <span className="eyebrow">
              CAPABILITY / 0{index + 1}
            </span>

            <h3>{item.title}</h3>
            <p>{item.description}</p>

            <button
              className="primary-button"
              disabled={loading || !projectKey.trim()}
              onClick={() => launch(item.prompt)}
            >
              Investigate
            </button>
          </article>
        ))}
      </section>

      <section className="graph-panel">
        <h3>Governed agent capabilities</h3>

        <p>
          The agent invokes read-only NexusTwin analysis.
          It cannot approve recovery plans or write to Jira.
        </p>

        <p>
          Use Simulation Studio for recovery planning
          and Execution Center for explicit approval.
        </p>
      </section>
    </div>
  );
}
