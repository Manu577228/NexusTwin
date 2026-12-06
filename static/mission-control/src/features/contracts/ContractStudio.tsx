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

interface ContractResult {
  previousOperations: number;
  currentOperations: number;
  breaking: number;
  potential: number;
  status: string;
  changes: {
    severity: string;
    rule: string;
    operation: string;
    message: string;
  }[];
  limitations: string[];
}

function exampleContract(version: string, required: boolean) {
  return JSON.stringify({
    openapi: '3.0.3',
    info: {
      title: 'AtlasPay Payment API',
      version
    },
    paths: {
      '/payments': {
        post: {
          parameters: required ? [{
            name: 'merchantId',
            in: 'query',
            required: true,
            schema: { type: 'string' }
          }] : [],
          responses: {
            '200': { description: 'Success' }
          }
        }
      }
    }
  }, null, 2);
}

export default function ContractStudio() {
  const [before, setBefore] = useState('');
  const [after, setAfter] = useState('');
  const [result, setResult] =
    useState<ContractResult | null>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  function loadExample() {
    setBefore(exampleContract('1.0.0', false));
    setAfter(exampleContract('2.0.0', true));
    setResult(null);
    setError('');
  }

  async function compare() {
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const response = await invoke<ContractResult>(
        'contracts:compare',
        { before, after }
      );

      setResult('body' in response
        ? response.body : response);

    } catch (err: unknown) {
      setError(err instanceof Error
        ? err.message : 'Contract analysis failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="blackswan-page">
      <section className="overview-hero">
        <span className="eyebrow">
          SPECSYNC / CONTRACT INTELLIGENCE
        </span>

        <h1>Detect breaking changes before release.</h1>

        <p>
          Compare OpenAPI contracts using deterministic
          compatibility rules and inspect change evidence.
        </p>

        <button
          className="primary-button"
          onClick={loadExample}
          disabled={loading}
        >
          Load AtlasPay example
        </button>
      </section>

      <div className="contract-grid">
        <section className="graph-panel">
          <span className="eyebrow">BASELINE CONTRACT</span>
          <h3>Current API</h3>

          <textarea
            aria-label="Current OpenAPI JSON"
            value={before}
            onChange={e => {
              setBefore(e.target.value);
              setResult(null);
            }}
            disabled={loading}
            spellCheck={false}
            placeholder="Paste current OpenAPI JSON"
            maxLength={250000}
          />
        </section>

        <section className="graph-panel">
          <span className="eyebrow">PROPOSED CONTRACT</span>
          <h3>Proposed API</h3>

          <textarea
            aria-label="Proposed OpenAPI JSON"
            value={after}
            onChange={e => {
              setAfter(e.target.value);
              setResult(null);
            }}
            disabled={loading}
            spellCheck={false}
            placeholder="Paste proposed OpenAPI JSON"
            maxLength={250000}
          />
        </section>
      </div>

      <button
        className="primary-button"
        disabled={loading || !before.trim() || !after.trim()}
        onClick={compare}
      >
        {loading
          ? 'Analyzing contracts...'
          : 'Compare API contracts'}
      </button>

      {error && <p role="alert">{error}</p>}

      {result && (
        <>
          <div className="metric-grid">
            {[
              ['Baseline operations', result.previousOperations],
              ['Proposed operations', result.currentOperations],
              ['Breaking changes', result.breaking],
              ['Review required', result.potential]
            ].map(([label, value]) => (
              <article className="metric" key={label}>
                <span>{label}</span>
                <strong>{value}</strong>
              </article>
            ))}
          </div>

          <section className="graph-panel">
            <h3>Compatibility assessment</h3>

            <p>{result.status.replaceAll('_', ' ')}</p>

            {result.changes.length === 0 && (
              <p>No changes detected by the supported rules.</p>
            )}

            {result.changes.map((change, index) => (
              <article
                className={`contract-change ${change.severity}`}
                key={index}
              >
                <span className="eyebrow">
                  {change.severity} / {change.rule}
                </span>

                <h3>{change.operation}</h3>
                <p>{change.message}</p>
              </article>
            ))}

            <h3>Analysis coverage</h3>

            {result.limitations.map(item => (
              <p key={item}>{item}</p>
            ))}
          </section>
        </>
      )}
    </div>
  );
}
