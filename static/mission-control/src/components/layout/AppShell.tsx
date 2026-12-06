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
import type { ReactNode } from 'react';

import {
  LayoutDashboard, Network, ShieldAlert, Radar,
  Activity, GitBranch, Workflow, ShieldCheck,
  FileCode2, Sparkles, Zap, History, Plug,
  Settings, PanelLeftClose, PanelLeftOpen,
  ChevronRight, Command, BookOpen
} from 'lucide-react';

export type PageId =
  | 'overview' | 'graph' | 'risk' | 'blackswan'
  | 'simulation' | 'chronos' | 'optimization'
  | 'verification' | 'contracts' | 'agents'
  | 'execution' | 'history' | 'integrations'
  | 'settings';

export const navigation = [
  { id: 'overview', label: 'Mission Control', icon: LayoutDashboard },
  { id: 'graph', label: 'Digital Twin', icon: Network },
  { id: 'risk', label: 'Risk Intelligence', icon: ShieldAlert },
  { id: 'blackswan', label: 'BlackSwan Lab', icon: Radar },
  { id: 'simulation', label: 'Simulation Studio', icon: Activity },
  { id: 'chronos', label: 'Chronos', icon: GitBranch },
  { id: 'optimization', label: 'Recovery Optimizer', icon: Workflow },
  { id: 'verification', label: 'Axiom Verification', icon: ShieldCheck },
  { id: 'contracts', label: 'Contract Intelligence', icon: FileCode2 },
  { id: 'agents', label: 'AI Command Center', icon: Sparkles },
  { id: 'execution', label: 'Execution Center', icon: Zap },
  { id: 'history', label: 'Decision History', icon: History },
  { id: 'integrations', label: 'Integrations', icon: Plug },
  { id: 'settings', label: 'Settings', icon: Settings }
] as const;

const groups = [
  { label: 'WORKSPACE', ids: ['overview'] },
  { label: 'DISCOVER', ids: ['graph', 'risk', 'blackswan'] },
  { label: 'INTELLIGENCE', ids: [
    'simulation', 'chronos', 'optimization',
    'verification', 'contracts'
  ] },
  { label: 'OPERATIONS', ids: [
    'agents', 'execution', 'history'
  ] },
  { label: 'PLATFORM', ids: ['integrations'] }
];

interface Props {
  page: PageId;
  onNavigate: (page: PageId) => void;
  children: ReactNode;
}

export default function AppShell({
  page, onNavigate, children
}: Props) {
  const [collapsed, setCollapsed] = useState(
    () => window.innerWidth < 950
  );

  const current = navigation.find(item => item.id === page);

  useEffect(() => {
    function keyboard(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) &&
          event.key.toLowerCase() === 'b') {
        event.preventDefault();
        setCollapsed(value => !value);
      }
    }

    window.addEventListener('keydown', keyboard);

    return () =>
      window.removeEventListener('keydown', keyboard);
  }, []);

  return (
    <div className={`app-shell ${collapsed ? 'is-collapsed' : ''}`}>
      <aside className="app-sidebar">
        <div className="sidebar-brand">
          <div className="nexus-mark">
            <svg viewBox="0 0 40 40" aria-hidden="true">
              <path d="M10 30V10L30 30V10"
                fill="none"
                stroke="currentColor"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="30" cy="10" r="3" fill="#e85454"/>
            </svg>
          </div>

          <div className="brand-copy">
            <strong>NexusTwin</strong>
            <small>RESILIENCE INTELLIGENCE</small>
          </div>
        </div>

        <button
          className="sidebar-toggle"
          title="Toggle sidebar (Ctrl/Cmd+B)"
          aria-label="Toggle sidebar"
          aria-expanded={!collapsed}
          onClick={() => setCollapsed(value => !value)}
        >
          {collapsed
            ? <PanelLeftOpen size={18}/>
            : <PanelLeftClose size={18}/>}
          {!collapsed && <span>Collapse sidebar</span>}
        </button>

        <nav aria-label="Application navigation">
          {groups.map(group => (
            <section className="nav-group" key={group.label}>
              <div className="workspace-label">
                {group.label}
              </div>

              {navigation.filter(
                item => group.ids.includes(item.id)
              ).map(item => {
                const Icon = item.icon;

                return (
                  <button
                    key={item.id}
                    title={item.label}
                    aria-label={item.label}
                    aria-current={
                      page === item.id ? 'page' : undefined
                    }
                    className={`nav-item ${
                      page === item.id ? 'active' : ''
                    }`}
                    onClick={() => onNavigate(item.id)}
                  >
                    <span className="nav-symbol" aria-hidden="true"><Icon size={19} strokeWidth={1.65}/></span>
                    <span className="nav-label">
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </section>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="platform-indicator">
            <span className="status-dot"/>
          </div>
          <div className="brand-copy">
            <strong>Forge Platform</strong>
            <small>ATLASSIAN NATIVE</small>
          </div>
        </div>
      </aside>

      <div className="app-content">
        <header className="app-topbar">
          <div className="breadcrumb">
            <span>NexusTwin</span>
            <ChevronRight size={14}/>
            <strong>{current?.label}</strong>
            <span className="chapter-index" aria-hidden="true">/ {String(navigation.findIndex(item => item.id === page) + 1).padStart(2, '0')}</span>
          </div>

          <div className="topbar-actions">
            <span className="environment-label">
              <span className="status-dot"/>
              Forge workspace · UI 03
            </span>
            <span className="keyboard-hint" title="Toggle sidebar">
              <Command size={13}/> B
            </span>
          </div>
        </header>

        <main className="page-content" data-page={page}>
          <div className="atlas-kicker" aria-hidden="true"><BookOpen size={14}/> FIELD GUIDE <span>·</span> ORGANIZATIONAL RESILIENCE</div>
          {children}
        </main>
      </div>
    </div>
  );
}
