import type { ReactNode } from 'react';

export const navigation = [
  { id: 'overview', label: 'Mission Control', icon: '◈' },
  { id: 'graph', label: 'Digital Twin', icon: '⬡' },
  { id: 'risk', label: 'Risk Intelligence', icon: '△' },
  { id: 'blackswan', label: 'BlackSwan Lab', icon: 'ϟ' },
  { id: 'simulation', label: 'Simulation Studio', icon: '◎' },
  { id: 'chronos', label: 'Chronos', icon: '◷' },
  { id: 'optimization', label: 'Recovery Optimizer', icon: '⊕' },
  { id: 'verification', label: 'Axiom Verification', icon: '◇' },
  { id: 'contracts', label: 'Contract Intelligence', icon: '≡' },
  { id: 'agents', label: 'AI Command Center', icon: '✧' },
  { id: 'execution', label: 'Execution Center', icon: '▷' },
  { id: 'history', label: 'Decision History', icon: '◴' },
  { id: 'integrations', label: 'Integrations', icon: '∞' },
  { id: 'settings', label: 'Settings', icon: '⚙' }
] as const;

export type PageId = typeof navigation[number]['id'];

interface Props {
  page: PageId;
  onNavigate: (page: PageId) => void;
  children: ReactNode;
}

export default function AppShell({
  page,
  onNavigate,
  children
}: Props) {
  const active = navigation.find(item => item.id === page);

  return (
    <div className="app-shell">
      <aside className="app-sidebar">
        <div className="sidebar-brand">
          <div className="logo">N</div>
          <div>
            <strong>NEXUSTWIN</strong>
            <small>RESILIENCE INTELLIGENCE</small>
          </div>
        </div>

        <div className="workspace-label">WORKSPACE</div>

        <nav aria-label="NexusTwin navigation">
          {navigation.map(item => (
            <button
              key={item.id}
              className={
                page === item.id
                  ? 'nav-item active'
                  : 'nav-item'
              }
              aria-current={
                page === item.id ? 'page' : undefined
              }
              onClick={() => onNavigate(item.id)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <span className="status-dot" />
          Development environment
        </div>
      </aside>

      <div className="app-content">
        <header className="app-topbar">
          <div>
            <small>NEXUSTWIN / WORKSPACE</small>
            <h2>{active?.label}</h2>
          </div>
          <span className="environment-label">DEV</span>
        </header>

        <main className="page-content">
          {children}
        </main>
      </div>
    </div>
  );
}
